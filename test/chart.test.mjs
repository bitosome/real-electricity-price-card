import assert from 'node:assert/strict';
import { Window } from 'happy-dom';
const win=new Window({url:'http://localhost'});
for(const key of ['window','document','Document','HTMLElement','customElements','CSSStyleSheet','Event','KeyboardEvent','PointerEvent','CustomEvent','Node','getComputedStyle']) Object.defineProperty(globalThis,key,{value:win[key],configurable:true});
// How many time labels fit depends on the date ("30 Dec" is wider than "3 Nov"), so the clock starts on 3 November.
const RealDate=Date,shift=RealDate.UTC(2026,10,3,10)-RealDate.now();
globalThis.Date=class extends RealDate{constructor(...args){if(args.length)super(...args);else super(RealDate.now()+shift);}static now(){return RealDate.now()+shift;}};
await import('../dist/real-electricity-price-card.js');
const card=document.createElement('real-electricity-price-card');
const start=new Date();start.setUTCHours(0,0,0,0);
const items=[0,1,3,4].map((h,i)=>({x:start.getTime()+h*3600000,y:[-.05,.1,.25,.3][i]}));
card.setConfig({type:'custom:real-electricity-price-card',name:'Electricity',show_stats:true});
card.hass={locale:{language:'en-GB',time_format:'24'},config:{time_zone:'UTC'},states:{'sensor.real_electricity_price_hourly_prices_today':{state:'0.1',attributes:{hourly_prices:items}},'sensor.real_electricity_price_current_price':{state:'unavailable',attributes:{}}}};
document.body.append(card);await card.updateComplete;
let detailsEvent;
document.body.addEventListener('hass-more-info',event=>{detailsEvent=event;},{once:true});
// Header: the disc, the title, and one icon button at the end.
const header=card.shadowRoot.querySelector('.family-header');
assert.deepEqual([...header.children].map(child=>child.classList[0]),['family-brand','family-identity','family-icon-button']);
assert.equal(header.querySelector('.family-title').textContent,'Electricity');
assert.equal(header.querySelector('.family-brand ha-icon').icon,'mdi:lightning-bolt');
const details=header.querySelector('.family-icon-button');
assert.equal(details.getAttribute('aria-label'),'Electricity: details');assert.equal(details.getAttribute('aria-haspopup'),'dialog');assert.equal(details.querySelector('ha-icon').icon,'mdi:information-outline');
details.click();
assert.equal(detailsEvent?.detail.entityId,'sensor.real_electricity_price_hourly_prices_today','Details opens the native HA entity dialog for the actual price source');
assert.equal(card.shadowRoot.querySelectorAll('dialog').length,0,'Native entity details does not stack a second custom dialog');
let chart=card.shadowRoot.querySelector('[role=slider]');assert.ok(chart);
const key=async k=>{chart.dispatchEvent(new KeyboardEvent('keydown',{key:k,bubbles:true,cancelable:true}));await card.updateComplete;chart=card.shadowRoot.querySelector('[role=slider]');};
await key('Home');assert.equal(chart.getAttribute('aria-valuenow'),'0');assert.match(chart.getAttribute('aria-valuetext'),/-0.0500/);
await key('ArrowRight');assert.equal(chart.getAttribute('aria-valuenow'),'1');
await key('ArrowRight');assert.match(chart.getAttribute('aria-valuetext'),/\b3:00 /,'keyboard skips unavailable interval without inventing a price');
await key('End');assert.equal(chart.getAttribute('aria-valuenow'),'3');
await key('ArrowRight');assert.equal(chart.getAttribute('aria-valuenow'),'3');
await key('PageDown');assert.equal(chart.getAttribute('aria-valuenow'),'2','Page Down moves an eighth of the intervals, at least one');
// Now is pinned to 01:30 so following now (index 1) differs from the Page Down result (index 2).
const realNow=Date.now;Date.now=()=>start.getTime()+1.5*3600000;
await key('Escape');assert.equal(chart.getAttribute('aria-valuenow'),'1','Escape follows the current interval again');
assert.match(chart.getAttribute('aria-valuetext'),/\b1:30 · 0\.1000/,'following now selects the exact current time');
const readout=()=>card.shadowRoot.querySelector('.family-chart-readout').textContent.replace(/\s+/g,' ');
assert.match(readout(),/\b1:30 0\.1000 €\/kWh/,'the readout shows the selected time and formatted price');
Date.now=realNow;
assert.ok(card.shadowRoot.querySelector('.family-chart-now'),'the current-time marker is shown by default');
assert.equal(card.shadowRoot.querySelectorAll('.family-chart-extreme').length,2,'H and L marks are shown by default');
// Pointer input: the slider is measured 1:1 with its viewBox, so a bar's centre is its client x.
const barX=i=>{const bar=card.shadowRoot.querySelectorAll('.family-chart-bar')[i];return Number(bar.getAttribute('x'))+Number(bar.getAttribute('width'))/2;};
const pointer=async(type,i,pointerType='mouse')=>{chart.getBoundingClientRect=()=>({left:0,top:0,right:Number(chart.getAttribute('viewBox').split(' ')[2]),bottom:190,width:Number(chart.getAttribute('viewBox').split(' ')[2]),height:190,x:0,y:0});
  chart.dispatchEvent(new PointerEvent(type,{clientX:barX(i),clientY:50,pointerId:1,pointerType,bubbles:true,cancelable:true}));await card.updateComplete;chart=card.shadowRoot.querySelector('[role=slider]');};
await pointer('pointermove',3);assert.equal(chart.getAttribute('aria-valuenow'),'3','hover mode selects on mouse move');
await pointer('pointermove',0,'pen');assert.equal(chart.getAttribute('aria-valuenow'),'3','a hovering pen does not scrub');
// The four prices are tiles of one grid, each with its icon disc before the text.
const prices=()=>[...card.shadowRoot.querySelectorAll('.price-stats.family-tile-grid > .family-device-face')];
assert.deepEqual(prices().map(tile=>tile.querySelector('.family-device-name').textContent),['Now','Low','Average','High']);
assert.deepEqual(prices().slice(1).map(tile=>tile.querySelector('.family-device-layout').firstElementChild.querySelector('ha-icon').icon),['mdi:arrow-down','mdi:approximately-equal','mdi:arrow-up']);
assert.ok(prices().every(tile=>tile.querySelector('.family-device-layout').firstElementChild.classList.contains('family-device-disc')),'the disc is on the left');
const now=prices()[0];
assert.equal(now.querySelector('.family-device-state').textContent.trim(),'Unavailable','missing live price is not zero');assert.ok(now.querySelector('.family-device-disc.unavailable'));assert.equal(now.querySelector('.family-device-value'),null,'missing value hides its unit');
assert.match(prices()[1].querySelector('.family-device-value').textContent,/^-0\.0500/);assert.equal(prices()[1].querySelector('.family-device-value small').textContent,'€/kWh','available stats keep a separate unit');
card.hass={...card.hass,states:{...card.hass.states,'sensor.real_electricity_price_current_price':{state:'0.1345',attributes:{}}}};await card.updateComplete;
assert.equal(prices()[0].querySelector('ha-icon').icon,'mdi:clock-outline');assert.match(prices()[0].textContent,/0\.1345/);
// On a narrow phone the unit does not fit beside the value: it leaves the tiles for the eye only, by the
// width of the card (a tile is a container of its own), and the chart under them names it.
const own=card.constructor.styles.at(-1).cssText;
assert.match(own,/\.price-card\s*\{\s*container:\s*price-card \/ inline-size/);
assert.match(own,/@container price-card \(max-width:\s*367px\)\s*\{\s*\.price-stats small\s*\{[^}]*clip-path/);
assert.match(card.constructor.styles.map(sheet=>sheet.cssText).join(''),/\.family-notice-content\s*\{[^}]*overflow-wrap:\s*anywhere/,'a long entity id wraps inside its notice');
// Without a title and with show_stats: false the card is the chart alone.
card.setConfig({type:'custom:real-electricity-price-card',show_stats:false});await card.updateComplete;
assert.deepEqual([...card.shadowRoot.querySelector('.price-content').children].map(child=>child.classList[0]),['family-chart-frame'],'chart only');
card.setConfig({type:'custom:real-electricity-price-card',name:'Electricity',show_stats:true});await card.updateComplete;chart=card.shadowRoot.querySelector('[role=slider]');
const axis=()=>[...card.shadowRoot.querySelectorAll('.family-chart-axis')].map(t=>t.textContent);
const axisText=()=>axis().map(t=>t.replace(/\s/g,' ').replace('−','-'));
assert.deepEqual(axisText(),['-0.10 €','0.00 €','0.10 €','0.20 €','0.30 €'],'a day with negative prices keeps a tight axis');
assert.ok(axis().every(t=>/€$/.test(t)),'axis uses the configured unit');
assert.ok(axis().some(t=>/^[-−]/.test(t)),'negative prices keep a negative axis label');
assert.equal(new Set(axis()).size,axis().length,'axis labels never repeat');
const ticks=()=>card.shadowRoot.querySelectorAll('.family-chart-time').length;
const setWidth=async w=>{card._charts.setWidth('price',w);await card.updateComplete;};
const svgChart=()=>card.shadowRoot.querySelector('.family-chart');
assert.equal(ticks(),3,'default width keeps three time labels');
await setWidth(200);assert.equal(ticks(),2,'narrow charts reduce tick density');
await setWidth(280);assert.equal(svgChart().getAttribute('viewBox'),'0 0 280 190','the viewBox is the measured width, so text is never scaled');
await setWidth(720);assert.equal(ticks(),7,'wide charts show more time labels');
assert.equal(svgChart().getAttribute('viewBox'),'0 0 720 190','a wide card keeps the configured chart height');
// 11px/600 labels measure about 5.6 px per character ("Nov 3, 12:00 AM" is 84 px); edge labels extend inwards.
const labelSpans=()=>[...card.shadowRoot.querySelectorAll('.family-chart-time')].map(t=>{const x=Number(t.getAttribute('x')),w=t.textContent.length*5.6;return t.classList.contains('family-chart-time-start')?[x,x+w]:t.classList.contains('family-chart-time-end')?[x-w,x]:[x-w/2,x+w/2];});
card.hass={...card.hass,locale:{language:'en',time_format:'12'}};
for(const width of [280,300,340,360,400,415,480,720,1080]){await setWidth(width);const spans=labelSpans();assert.ok(spans.length>=2);
  spans.slice(1).forEach((span,i)=>assert.ok(span[0]>=spans[i][1],`12-hour time labels do not overlap at ${width}px`));}
await setWidth(360);assert.equal(ticks(),3,'12-hour labels fit three ticks at default width');
card.hass={...card.hass,locale:{language:'en-GB',time_format:'24'}};await setWidth(720);
card.setConfig({type:'custom:real-electricity-price-card',name:'Electricity',unit:'c/kWh',price_decimals:2,axis_decimals:1,height:240});await card.updateComplete;
assert.ok(axis().every(t=>/c$/.test(t)&&!t.includes('€')),'axis follows a non-euro unit');
assert.equal(svgChart().getAttribute('viewBox'),'0 0 720 240','rendered height equals the configured height at 720 px');
card.setConfig({type:'custom:real-electricity-price-card',min:-0.1,max:0.3});await card.updateComplete;
assert.deepEqual(axisText(),['-0.10 €','0.00 €','0.10 €','0.20 €','0.30 €'],'explicit min and max split evenly');
card.setConfig({type:'custom:real-electricity-price-card',min:-0.1});await card.updateComplete;
assert.deepEqual(axisText(),['-0.10 €','0.00 €','0.10 €','0.20 €','0.30 €'],'min alone steps up from the bound to the prices');
card.setConfig({type:'custom:real-electricity-price-card',max:0.4});await card.updateComplete;
assert.deepEqual(axisText(),['-0.08 €','0.04 €','0.16 €','0.28 €','0.40 €'],'max alone steps down to the prices within axis_decimals');
// Prices that end on a step: the shared headroom gives way, so -0.1…0.3 keeps a 0.1 step (not -0.2…0.6).
const hourly=card.hass.states['sensor.real_electricity_price_hourly_prices_today'];
card.setConfig({type:'custom:real-electricity-price-card'});
card.hass={...card.hass,states:{...card.hass.states,'sensor.real_electricity_price_hourly_prices_today':{...hourly,attributes:{hourly_prices:items.map((item,i)=>i?item:{...item,y:-.1})}}}};await card.updateComplete;
assert.deepEqual(axisText(),['-0.10 €','0.00 €','0.10 €','0.20 €','0.30 €'],'prices from -0.10 to 0.30 keep a 0.1 step');
card.hass={...card.hass,states:{...card.hass.states,'sensor.real_electricity_price_hourly_prices_today':hourly}};
card.setConfig({type:'custom:real-electricity-price-card',selector_mode:'click',show_current_marker:false,show_extremes:false});await card.updateComplete;
chart=card.shadowRoot.querySelector('[role=slider]');
assert.equal(card.shadowRoot.querySelector('.family-chart-now'),null,'show_current_marker: false hides the marker');
assert.equal(card.shadowRoot.querySelectorAll('.family-chart-extreme').length,0,'show_extremes: false hides H and L');
await pointer('pointerdown',0);await pointer('pointerup',0);assert.equal(chart.getAttribute('aria-valuenow'),'0','click mode selects on press');
await pointer('pointermove',3);assert.equal(chart.getAttribute('aria-valuenow'),'0','click mode ignores mouse hover');
// Without the marker, past and current hour colours still follow the time: the shared chart clock
// keeps re-rendering every 30 s while the selection follows now inside the window.
const fills=()=>[...card.shadowRoot.querySelectorAll('.family-chart-bar')].map(bar=>bar.getAttribute('style'));
Date.now=()=>start.getTime()+0.5*3600000;
await key('Escape');
const realSetInterval=globalThis.setInterval;let clock;
card.remove();
globalThis.setInterval=(tick,ms)=>{clock={tick,ms};return realSetInterval(()=>{},ms).unref();};
try{document.body.append(card);await card.updateComplete;}finally{globalThis.setInterval=realSetInterval;}
chart=card.shadowRoot.querySelector('[role=slider]');
assert.equal(card.shadowRoot.querySelector('.family-chart-now'),null);
assert.equal(clock?.ms,30000,'show_current_marker: false keeps the 30 s chart clock while the selection follows now');
assert.deepEqual(fills().slice(0,2),['fill:#3b82f6','fill:#93c5fd'],'00:00 is the current hour and 01:00 is still to come');
Date.now=()=>start.getTime()+1.5*3600000;
clock.tick();await card.updateComplete;
assert.deepEqual(fills().slice(0,2),['fill:#bfdbfe','fill:#3b82f6'],'a clock tick moves the current hour colour without a state update');
assert.equal(chart.getAttribute('aria-valuenow'),'1','the selection follows now on a clock tick');
Date.now=realNow;
card.setConfig({type:'custom:real-electricity-price-card'});await card.updateComplete;
assert.doesNotMatch(card.shadowRoot.querySelector('ha-card').getAttribute('style'),/--family-chart-/,'unset chart colours keep the shared family colours');
card.setConfig({type:'custom:real-electricity-price-card',marker_color:'#38C7F3',grid_color:'rgba(255,255,255,0.14)',chart_background:'color-mix(in srgb, var(--card-background-color, #303446) 94%, var(--primary-color, #c39ce3))'});await card.updateComplete;
assert.doesNotMatch(card.shadowRoot.querySelector('ha-card').getAttribute('style'),/--family-chart-/,'saved legacy chart colour defaults are treated as unset');
card.setConfig({type:'custom:real-electricity-price-card',marker_color:'#ff0000',grid_color:'#00ff00',chart_background:'#0000ff'});await card.updateComplete;
const cardStyle=card.shadowRoot.querySelector('ha-card').getAttribute('style');
assert.match(cardStyle,/--family-chart-now:#ff0000/,'marker_color sets the shared now-marker colour');
assert.match(cardStyle,/--family-chart-grid:#00ff00/);assert.match(cardStyle,/--family-chart-background:#0000ff/);
assert.equal(card.shadowRoot.querySelectorAll('.family-chart-bar').length,4,'bar mode draws one bar per available interval');
card.setConfig({type:'custom:real-electricity-price-card',chart_type:'line',fill_color:'rgba(56, 199, 243, 0.18)'});await card.updateComplete;
const area=()=>card.shadowRoot.querySelector('.family-chart-area').getAttribute('style');
assert.match(area(),/fill:url\(#family-chart-price-price-[0-9a-z]+-stroke\)/,'the legacy fill_color default follows the price colours');
assert.equal(card.shadowRoot.querySelectorAll('.family-chart-line').length,2,'a missing interval splits the step line');
card.setConfig({type:'custom:real-electricity-price-card',name:'Electricity',chart_type:'line',fill_color:'#123456'});await card.updateComplete;
assert.match(area(),/fill:#123456/,'a custom fill_color still paints the area');
const editor=document.createElement('real-electricity-price-card-editor');editor.setConfig({type:'custom:real-electricity-price-card',fill_color:'rgba(56,199,243,0.18)',marker_color:'#38c7f3',grid_color:'var(--divider-color, rgba(127, 127, 127, 0.25))',chart_background:'rgba(33, 52, 62, 0.88)'});document.body.append(editor);await editor.updateComplete;
const fill=[...editor.shadowRoot.querySelectorAll('label')].find(l=>l.textContent.includes('Area Fill Color')).querySelector('input');
assert.equal(fill.value,'');assert.equal(fill.getAttribute('placeholder'),'Follows price colours','editor explains the empty fill colour');
for(const name of ['Marker Color','Grid Color','Chart Background']){const input=[...editor.shadowRoot.querySelectorAll('label')].find(l=>l.textContent.includes(name)).querySelector('input');
  assert.equal(input.value,'',`${name} is empty by default`);assert.equal(input.getAttribute('placeholder'),'Follows theme');}
let saved;editor.addEventListener('config-changed',event=>{saved=event.detail.config;});
const unit=[...editor.shadowRoot.querySelectorAll('label')].find(l=>l.textContent.includes('Unit')).querySelector('input');
unit.value='c/kWh';unit.dispatchEvent(new Event('input'));
assert.equal(saved?.unit,'c/kWh');for(const key of ['fill_color','marker_color','grid_color','chart_background'])assert.ok(!(key in saved),`the next editor save drops the legacy ${key} default`);editor.remove();
const styles=card.constructor.styles.flat().map(s=>s.cssText).join('');assert.match(styles,/touch-action:\s*pan-y/);assert.match(styles,/@container/);
assert.doesNotMatch(styles,/Roboto/,'card follows the family font');assert.doesNotMatch(card.constructor.styles.at(-1).cssText,/font-size|border-radius:\s*\d/,'type sizes and corners come from the library');assert.doesNotMatch(styles,/--rep-text-scale/);
card.hass={...card.hass,states:{'sensor.real_electricity_price_hourly_prices_today':{state:'0',attributes:{hourly_prices:[]}}}};await card.updateComplete;
let state=card.shadowRoot.querySelector('.family-notice');
assert.equal(state?.dataset.tone,'neutral','existing entities without prices are unavailable, not an error');assert.equal(state.getAttribute('role'),'status');assert.match(state.textContent,/Unavailable/);
// The title stays while prices are missing. (Booleans: printing a happy-dom node in a failed assertion takes all memory.)
const has=selector=>!!card.shadowRoot.querySelector(selector);
assert.equal(card.shadowRoot.querySelector('.family-title').textContent,'Electricity');
assert.ok(has('.price-details'),'the entity that has no prices can be opened');
card.hass={...card.hass,states:{}};await card.updateComplete;
state=card.shadowRoot.querySelector('.family-notice');
assert.equal(state?.dataset.tone,'error');assert.equal(state.getAttribute('role'),'alert');assert.match(state.textContent,/sensor\.real_electricity_price_hourly_prices_tomorrow/);
assert.ok(has('.family-header'));assert.equal(has('.price-details'),false,'without an entity there is nothing to open');
card.setConfig({type:'custom:real-electricity-price-card'});await card.updateComplete;assert.equal(has('.family-header'),false,'no name, no header');
card.remove();await win.happyDOM.abort();console.log('Chart keyboard navigation, gaps, negative prices, missing telemetry, label density, chart height, colour options and unavailable states passed');
