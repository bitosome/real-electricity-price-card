/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const t=globalThis,e=t.ShadowRoot&&(void 0===t.ShadyCSS||t.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,r=Symbol(),i=new WeakMap;let a=class{constructor(t,e,i){if(this._$cssResult$=!0,i!==r)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o;const r=this.t;if(e&&void 0===t){const e=void 0!==r&&1===r.length;e&&(t=i.get(r)),void 0===t&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),e&&i.set(r,t))}return t}toString(){return this.cssText}};const n=t=>new a("string"==typeof t?t:t+"",void 0,r),o=(t,...e)=>{const i=1===t.length?t[0]:e.reduce((e,r,i)=>e+(t=>{if(!0===t._$cssResult$)return t.cssText;if("number"==typeof t)return t;throw Error("Value passed to 'css' function must be a 'css' function result: "+t+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(r)+t[i+1],t[0]);return new a(i,t,r)},s=e?t=>t:t=>t instanceof CSSStyleSheet?(t=>{let e="";for(const r of t.cssRules)e+=r.cssText;return n(e)})(t):t,{is:l,defineProperty:c,getOwnPropertyDescriptor:d,getOwnPropertyNames:h,getOwnPropertySymbols:p,getPrototypeOf:m}=Object,f=globalThis,u=f.trustedTypes,y=u?u.emptyScript:"",g=f.reactiveElementPolyfillSupport,x=(t,e)=>t,v={toAttribute(t,e){switch(e){case Boolean:t=t?y:null;break;case Object:case Array:t=null==t?t:JSON.stringify(t)}return t},fromAttribute(t,e){let r=t;switch(e){case Boolean:r=null!==t;break;case Number:r=null===t?null:Number(t);break;case Object:case Array:try{r=JSON.parse(t)}catch(t){r=null}}return r}},b=(t,e)=>!l(t,e),$={attribute:!0,type:String,converter:v,reflect:!1,useDefault:!1,hasChanged:b};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */Symbol.metadata??=Symbol("metadata"),f.litPropertyMetadata??=new WeakMap;let w=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=$){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){const r=Symbol(),i=this.getPropertyDescriptor(t,r,e);void 0!==i&&c(this.prototype,t,i)}}static getPropertyDescriptor(t,e,r){const{get:i,set:a}=d(this.prototype,t)??{get(){return this[e]},set(t){this[e]=t}};return{get:i,set(e){const n=i?.call(this);a?.call(this,e),this.requestUpdate(t,n,r)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??$}static _$Ei(){if(this.hasOwnProperty(x("elementProperties")))return;const t=m(this);t.finalize(),void 0!==t.l&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(x("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(x("properties"))){const t=this.properties,e=[...h(t),...p(t)];for(const r of e)this.createProperty(r,t[r])}const t=this[Symbol.metadata];if(null!==t){const e=litPropertyMetadata.get(t);if(void 0!==e)for(const[t,r]of e)this.elementProperties.set(t,r)}this._$Eh=new Map;for(const[t,e]of this.elementProperties){const r=this._$Eu(t,e);void 0!==r&&this._$Eh.set(r,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){const e=[];if(Array.isArray(t)){const r=new Set(t.flat(1/0).reverse());for(const t of r)e.unshift(s(t))}else void 0!==t&&e.push(s(t));return e}static _$Eu(t,e){const r=e.attribute;return!1===r?void 0:"string"==typeof r?r:"string"==typeof t?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),void 0!==this.renderRoot&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){const t=new Map,e=this.constructor.elementProperties;for(const r of e.keys())this.hasOwnProperty(r)&&(t.set(r,this[r]),delete this[r]);t.size>0&&(this._$Ep=t)}createRenderRoot(){const r=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return((r,i)=>{if(e)r.adoptedStyleSheets=i.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(const e of i){const i=document.createElement("style"),a=t.litNonce;void 0!==a&&i.setAttribute("nonce",a),i.textContent=e.cssText,r.appendChild(i)}})(r,this.constructor.elementStyles),r}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,r){this._$AK(t,r)}_$ET(t,e){const r=this.constructor.elementProperties.get(t),i=this.constructor._$Eu(t,r);if(void 0!==i&&!0===r.reflect){const a=(void 0!==r.converter?.toAttribute?r.converter:v).toAttribute(e,r.type);this._$Em=t,null==a?this.removeAttribute(i):this.setAttribute(i,a),this._$Em=null}}_$AK(t,e){const r=this.constructor,i=r._$Eh.get(t);if(void 0!==i&&this._$Em!==i){const t=r.getPropertyOptions(i),a="function"==typeof t.converter?{fromAttribute:t.converter}:void 0!==t.converter?.fromAttribute?t.converter:v;this._$Em=i;const n=a.fromAttribute(e,t.type);this[i]=n??this._$Ej?.get(i)??n,this._$Em=null}}requestUpdate(t,e,r,i=!1,a){if(void 0!==t){const n=this.constructor;if(!1===i&&(a=this[t]),r??=n.getPropertyOptions(t),!((r.hasChanged??b)(a,e)||r.useDefault&&r.reflect&&a===this._$Ej?.get(t)&&!this.hasAttribute(n._$Eu(t,r))))return;this.C(t,e,r)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(t,e,{useDefault:r,reflect:i,wrapped:a},n){r&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,n??e??this[t]),!0!==a||void 0!==n)||(this._$AL.has(t)||(this.hasUpdated||r||(e=void 0),this._$AL.set(t,e)),!0===i&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}const t=this.scheduleUpdate();return null!=t&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[t,e]of this._$Ep)this[t]=e;this._$Ep=void 0}const t=this.constructor.elementProperties;if(t.size>0)for(const[e,r]of t){const{wrapped:t}=r,i=this[e];!0!==t||this._$AL.has(e)||void 0===i||this.C(e,void 0,r,i)}}let t=!1;const e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(t=>t.hostUpdate?.()),this.update(e)):this._$EM()}catch(e){throw t=!1,this._$EM(),e}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(t){}firstUpdated(t){}};w.elementStyles=[],w.shadowRootOptions={mode:"open"},w[x("elementProperties")]=new Map,w[x("finalized")]=new Map,g?.({ReactiveElement:w}),(f.reactiveElementVersions??=[]).push("2.1.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const _=globalThis,k=t=>t,M=_.trustedTypes,A=M?M.createPolicy("lit-html",{createHTML:t=>t}):void 0,S="$lit$",C=`lit$${Math.random().toFixed(9).slice(2)}$`,E="?"+C,N=`<${E}>`,F=document,z=()=>F.createComment(""),T=t=>null===t||"object"!=typeof t&&"function"!=typeof t,P=Array.isArray,U="[ \t\n\f\r]",O=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,H=/-->/g,L=/>/g,I=RegExp(`>|${U}(?:([^\\s"'>=/]+)(${U}*=${U}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,"g"),D=/'/g,j=/"/g,R=/^(?:script|style|textarea|title)$/i,G=t=>(e,...r)=>({_$litType$:t,strings:e,values:r}),W=G(1),B=G(2),q=Symbol.for("lit-noChange"),V=Symbol.for("lit-nothing"),Z=new WeakMap,Y=F.createTreeWalker(F,129);function J(t,e){if(!P(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==A?A.createHTML(e):e}const K=(t,e)=>{const r=t.length-1,i=[];let a,n=2===e?"<svg>":3===e?"<math>":"",o=O;for(let e=0;e<r;e++){const r=t[e];let s,l,c=-1,d=0;for(;d<r.length&&(o.lastIndex=d,l=o.exec(r),null!==l);)d=o.lastIndex,o===O?"!--"===l[1]?o=H:void 0!==l[1]?o=L:void 0!==l[2]?(R.test(l[2])&&(a=RegExp("</"+l[2],"g")),o=I):void 0!==l[3]&&(o=I):o===I?">"===l[0]?(o=a??O,c=-1):void 0===l[1]?c=-2:(c=o.lastIndex-l[2].length,s=l[1],o=void 0===l[3]?I:'"'===l[3]?j:D):o===j||o===D?o=I:o===H||o===L?o=O:(o=I,a=void 0);const h=o===I&&t[e+1].startsWith("/>")?" ":"";n+=o===O?r+N:c>=0?(i.push(s),r.slice(0,c)+S+r.slice(c)+C+h):r+C+(-2===c?e:h)}return[J(t,n+(t[r]||"<?>")+(2===e?"</svg>":3===e?"</math>":"")),i]};class X{constructor({strings:t,_$litType$:e},r){let i;this.parts=[];let a=0,n=0;const o=t.length-1,s=this.parts,[l,c]=K(t,e);if(this.el=X.createElement(l,r),Y.currentNode=this.el.content,2===e||3===e){const t=this.el.content.firstChild;t.replaceWith(...t.childNodes)}for(;null!==(i=Y.nextNode())&&s.length<o;){if(1===i.nodeType){if(i.hasAttributes())for(const t of i.getAttributeNames())if(t.endsWith(S)){const e=c[n++],r=i.getAttribute(t).split(C),o=/([.?@])?(.*)/.exec(e);s.push({type:1,index:a,name:o[2],strings:r,ctor:"."===o[1]?it:"?"===o[1]?at:"@"===o[1]?nt:rt}),i.removeAttribute(t)}else t.startsWith(C)&&(s.push({type:6,index:a}),i.removeAttribute(t));if(R.test(i.tagName)){const t=i.textContent.split(C),e=t.length-1;if(e>0){i.textContent=M?M.emptyScript:"";for(let r=0;r<e;r++)i.append(t[r],z()),Y.nextNode(),s.push({type:2,index:++a});i.append(t[e],z())}}}else if(8===i.nodeType)if(i.data===E)s.push({type:2,index:a});else{let t=-1;for(;-1!==(t=i.data.indexOf(C,t+1));)s.push({type:7,index:a}),t+=C.length-1}a++}}static createElement(t,e){const r=F.createElement("template");return r.innerHTML=t,r}}function Q(t,e,r=t,i){if(e===q)return e;let a=void 0!==i?r._$Co?.[i]:r._$Cl;const n=T(e)?void 0:e._$litDirective$;return a?.constructor!==n&&(a?._$AO?.(!1),void 0===n?a=void 0:(a=new n(t),a._$AT(t,r,i)),void 0!==i?(r._$Co??=[])[i]=a:r._$Cl=a),void 0!==a&&(e=Q(t,a._$AS(t,e.values),a,i)),e}class tt{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){const{el:{content:e},parts:r}=this._$AD,i=(t?.creationScope??F).importNode(e,!0);Y.currentNode=i;let a=Y.nextNode(),n=0,o=0,s=r[0];for(;void 0!==s;){if(n===s.index){let e;2===s.type?e=new et(a,a.nextSibling,this,t):1===s.type?e=new s.ctor(a,s.name,s.strings,this,t):6===s.type&&(e=new ot(a,this,t)),this._$AV.push(e),s=r[++o]}n!==s?.index&&(a=Y.nextNode(),n++)}return Y.currentNode=F,i}p(t){let e=0;for(const r of this._$AV)void 0!==r&&(void 0!==r.strings?(r._$AI(t,r,e),e+=r.strings.length-2):r._$AI(t[e])),e++}}class et{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,e,r,i){this.type=2,this._$AH=V,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=r,this.options=i,this._$Cv=i?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode;const e=this._$AM;return void 0!==e&&11===t?.nodeType&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=Q(this,t,e),T(t)?t===V||null==t||""===t?(this._$AH!==V&&this._$AR(),this._$AH=V):t!==this._$AH&&t!==q&&this._(t):void 0!==t._$litType$?this.$(t):void 0!==t.nodeType?this.T(t):(t=>P(t)||"function"==typeof t?.[Symbol.iterator])(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==V&&T(this._$AH)?this._$AA.nextSibling.data=t:this.T(F.createTextNode(t)),this._$AH=t}$(t){const{values:e,_$litType$:r}=t,i="number"==typeof r?this._$AC(t):(void 0===r.el&&(r.el=X.createElement(J(r.h,r.h[0]),this.options)),r);if(this._$AH?._$AD===i)this._$AH.p(e);else{const t=new tt(i,this),r=t.u(this.options);t.p(e),this.T(r),this._$AH=t}}_$AC(t){let e=Z.get(t.strings);return void 0===e&&Z.set(t.strings,e=new X(t)),e}k(t){P(this._$AH)||(this._$AH=[],this._$AR());const e=this._$AH;let r,i=0;for(const a of t)i===e.length?e.push(r=new et(this.O(z()),this.O(z()),this,this.options)):r=e[i],r._$AI(a),i++;i<e.length&&(this._$AR(r&&r._$AB.nextSibling,i),e.length=i)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){const e=k(t).nextSibling;k(t).remove(),t=e}}setConnected(t){void 0===this._$AM&&(this._$Cv=t,this._$AP?.(t))}}class rt{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,r,i,a){this.type=1,this._$AH=V,this._$AN=void 0,this.element=t,this.name=e,this._$AM=i,this.options=a,r.length>2||""!==r[0]||""!==r[1]?(this._$AH=Array(r.length-1).fill(new String),this.strings=r):this._$AH=V}_$AI(t,e=this,r,i){const a=this.strings;let n=!1;if(void 0===a)t=Q(this,t,e,0),n=!T(t)||t!==this._$AH&&t!==q,n&&(this._$AH=t);else{const i=t;let o,s;for(t=a[0],o=0;o<a.length-1;o++)s=Q(this,i[r+o],e,o),s===q&&(s=this._$AH[o]),n||=!T(s)||s!==this._$AH[o],s===V?t=V:t!==V&&(t+=(s??"")+a[o+1]),this._$AH[o]=s}n&&!i&&this.j(t)}j(t){t===V?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}}class it extends rt{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===V?void 0:t}}class at extends rt{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==V)}}class nt extends rt{constructor(t,e,r,i,a){super(t,e,r,i,a),this.type=5}_$AI(t,e=this){if((t=Q(this,t,e,0)??V)===q)return;const r=this._$AH,i=t===V&&r!==V||t.capture!==r.capture||t.once!==r.once||t.passive!==r.passive,a=t!==V&&(r===V||i);i&&this.element.removeEventListener(this.name,this,r),a&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){"function"==typeof this._$AH?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}}class ot{constructor(t,e,r){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=r}get _$AU(){return this._$AM._$AU}_$AI(t){Q(this,t)}}const st=_.litHtmlPolyfillSupport;st?.(X,et),(_.litHtmlVersions??=[]).push("3.3.3");const lt=globalThis;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */let ct=class extends w{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){const e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=((t,e,r)=>{const i=r?.renderBefore??e;let a=i._$litPart$;if(void 0===a){const t=r?.renderBefore??null;i._$litPart$=a=new et(e.insertBefore(z(),t),t,void 0,r??{})}return a._$AI(t),a})(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return q}};ct._$litElement$=!0,ct.finalized=!0,lt.litElementHydrateSupport?.({LitElement:ct});const dt=lt.litElementPolyfillSupport;dt?.({LitElement:ct}),(lt.litElementVersions??=[]).push("4.2.2");const ht=o`
  ${n("\n  :host {\n    display: block;\n    /* Chip styling variables */\n    --chip-padding: 2px 2px;\n    --chip-text-font-weight: 700;\n    --chip-text-font-size: var(--chip-font-size, 12px);\n    --chip-background-color: color-mix(in srgb, var(--primary-text-color) 9%, transparent);\n    --chip-border-radius: var(--ha-badge-border-radius, 999px);\n    --chip-gap: 6px;\n    --main-light-on-bg: linear-gradient(135deg,#ffcf57,#ffb200);\n    --main-light-off-bg: rgba(0,0,0,0.06);\n    --main-light-icon-on-color: #ffffff;\n    --main-light-icon-off-color: var(--secondary-text-color);\n    --switch-on-color: var(--switch-on-yellow, #ffc107);\n    --switch-smart-on-color: var(--switch-on-green, #00c853);\n    --switch-lock-unlocked-color: var(--switch-unlocked-red, #e53935);\n    --lock-spinner-color: var(--primary-text-color, #ffffff);\n    --switch-chip-bg: var(--chip-background-color, rgba(0,0,0,0.06));\n    --switch-icon-size: 28px;\n    --ac-chip-bg-off: rgba(158,158,158,0.95);\n    --ac-chip-bg-cool: #00aaff;\n    --ac-chip-bg-heat: #ff7043;\n    --ac-chip-bg-dry: #ffca28;\n    --ac-chip-bg-fan: #66bb6a;\n    --ac-chip-bg-auto: #26c6da;\n    --ac-chip-bg-default: rgba(0,0,0,0.06);\n    --ac-chip-icon-color: #ffffff;\n    --ac-chip-icon-off-color: #ffffff;\n    --ac-fan-color-off: gray;\n    --ac-fan-color-cool: #00aaff;\n    --ac-fan-color-heat: #ff7043;\n    --ac-fan-color-dry: #ffca28;\n    --ac-fan-color-fan: #66bb6a;\n    --ac-fan-color-auto: #26c6da;\n    --ac-fan-color-default: var(--paper-item-icon-color);\n    --thermostat-heating-color: #ff7043;\n    --thermostat-idle-color: #66bb6a;\n    --thermostat-off-color: gray;\n    --thermostat-pill-heating-bg: var(--state-climate-heat-color, #ff7043);\n    --thermostat-pill-heating-fg: var(--primary-background-color, #fff);\n    --thermostat-pill-idle-bg: var(--chip-background-color, rgba(0,0,0,0.06));\n    --thermostat-pill-idle-fg: var(--secondary-text-color);\n\n    /* Shared semantic status palette (single source of truth across cards) */\n    --status-on-color: #ffc107;\n    --status-active-color: #42a5f5;\n    --status-success-color: #66bb6a;\n    --status-alert-color: #e53935;\n    --status-warn-color: #ff9800;\n    --status-caution-color: #ffca28;\n    --status-cool-color: #00aaff;\n    --status-heat-color: #ff7043;\n    --status-dry-color: #ffca28;\n    --status-fan-color: #66bb6a;\n    --status-auto-color: #26c6da;\n    --status-smartplug-on-color: #ff9800;\n    --status-presence-color: #42a5f5;\n    --status-icon-on-color: #ffffff;\n\n    /* Positioning variables */\n    --tile-padding: 8px;\n    --tile-padding-large: 12px;\n    --chip-z-index: 3;\n    --tile-z-index: 2;\n    --glow-z-index: 1;\n\n    /* Tile shape control */\n    /* Rounder than a chip and tighter than the card around the tiles. */\n    --tile-border-radius: min(16px, var(--ha-card-border-radius, 16px));\n\n    /* Common gaps and spacing */\n    --small-gap: 2px;\n    --medium-gap: 6px;\n    --large-gap: 12px;\n    /* Between tiles, and between a tile and the row under it. */\n    --tile-gap: 8px;\n\n    /* Shadow variables */\n    /* Tiles are flat: the face separates them, and only a glow surrounds one. */\n    --tile-shadow-default: none;\n    --tile-shadow-hover: none;\n    --tile-shadow-active: 0 18px 40px var(--pulse-strong, rgba(0,0,0,0.18)), 0 6px 18px var(--pulse-weak, rgba(0,0,0,0.10));\n  }\n")}
`,pt="mdi:information-outline",mt=o`
  :host {
    --family-gap: 12px;
    --family-grid-gap: 8px;
    --family-surface: var(
      --ha-card-background,
      var(--card-background-color, #fff)
    );
    /* The Space Hub tile faces. Opaque, so a glow shows around a tile and never through it. */
    --tile-face: color-mix(in srgb, var(--family-surface) 91%, var(--primary-text-color) 9%);
    --tile-face-active: color-mix(in srgb, var(--family-surface) 86%, var(--primary-text-color) 14%);
    --family-tile: var(--tile-face);
    /* Secondary text on the brighter active face, where the plain secondary colour is too faint. */
    --family-muted-active: color-mix(in srgb, var(--secondary-text-color) 50%, var(--primary-text-color));
    /* Icon discs and status chips at rest, and a dark icon on the amber, green and blue
       fills: white is unreadable there in every theme. */
    --disc-rest: color-mix(in srgb, var(--primary-text-color) 9%, transparent);
    --icon-on-fill: rgba(0, 0, 0, 0.82);
    --family-muted: var(--secondary-text-color);
    --family-radius: var(--ha-card-border-radius, 24px);
    --family-font: var(
      --ha-font-family-body,
      var(--paper-font-body1_-_font-family, inherit)
    );
    font-family: var(--family-font);
    /* Semantic aliases: one resolution order for every card. The HA theme's
       --success/--warning/--error-color win, so user themes keep working; the
       family --status-* palette is the fallback. Card CSS uses these aliases. */
    --family-success: var(--success-color, var(--status-success-color, #66bb6a));
    --family-caution: var(--status-caution-color, #ffca28);
    --family-warning: var(--warning-color, var(--status-warn-color, #ff9800));
    --family-error: var(--error-color, var(--status-alert-color, #e53935));
    /* The same tones as words: at least 4.5:1 on a resting tile face in the owner's theme and in
       Home Assistant's own dark and light themes. */
    --family-accent-text: color-mix(in srgb, var(--primary-color) 55%, var(--primary-text-color));
    --family-active-text: color-mix(in srgb, var(--family-active) 55%, var(--primary-text-color));
    --family-heat-text: color-mix(in srgb, var(--status-heat-color, #ff7043) 45%, var(--primary-text-color));
    --family-success-text: color-mix(in srgb, var(--family-success) 60%, var(--primary-text-color));
    --family-caution-text: color-mix(in srgb, var(--family-caution) 45%, var(--primary-text-color));
    --family-warning-text: color-mix(in srgb, var(--family-warning) 50%, var(--primary-text-color));
    --family-error-text: color-mix(in srgb, var(--family-error) 55%, var(--primary-text-color));
    --family-active: var(--status-active-color, #42a5f5);
    /* Readable text colour for missing data; always paired with a text label. */
    --family-unavailable: var(--secondary-text-color);
  }
  .family-icon-button {
    display: inline-grid;
    place-items: center;
    min-width: 44px;
    min-height: 44px;
    width: 44px;
    height: 44px;
    padding: 0;
    border: 0;
    border-radius: 50%;
    background: transparent;
    color: var(--secondary-text-color);
    font: inherit;
    cursor: pointer;
    flex: 0 0 44px;
    touch-action: manipulation;
  }
  .family-icon-button ha-icon {
    width: 22px;
    height: 22px;
    --mdc-icon-size: 22px;
    flex: 0 0 22px;
  }
  .family-icon-button:focus-visible,
  .family-action:focus-visible,
  .family-chip:is(button):focus-visible {
    outline: 3px solid var(--primary-color);
    outline-offset: 3px;
  }
  .family-icon-button:disabled,
  .family-action:disabled {
    opacity: 0.45;
    cursor: default;
  }
  .family-action[aria-busy="true"]:disabled {
    opacity: 1;
    cursor: progress;
  }
  .family-visually-hidden {
    position: absolute;
    width: 1px;
    height: 1px;
    padding: 0;
    margin: -1px;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
    border: 0;
  }
  .family-action {
    min-width: 44px;
    box-sizing: border-box;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    min-height: 44px;
    padding: 8px 14px;
    border: 0;
    border-radius: var(--chip-border-radius, 999px);
    background: color-mix(in srgb, var(--primary-text-color) 7%, transparent);
    color: var(--primary-text-color);
    font: inherit;
    font-family: var(--family-font);
    font-size: 13px;
    font-weight: 600;
    line-height: 1.4;
    cursor: pointer;
    touch-action: manipulation;
  }
  .family-action ha-icon {
    width: 22px;
    height: 22px;
    --mdc-icon-size: 22px;
    flex: 0 0 22px;
  }
  .family-action.primary {
    background: var(--primary-color);
    color: var(--text-primary-color, var(--primary-background-color));
  }
  .family-chip {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    min-height: 28px;
    padding: 4px 8px;
    border-radius: var(--chip-border-radius, 999px);
    background: var(--chip-background-color);
    font: inherit;
    font-family: var(--family-font);
    font-size: 12px;
    font-weight: 500;
    line-height: 1.4;
    overflow-wrap: anywhere;
  }
  button.family-chip {
    min-height: 44px;
    cursor: pointer;
  }
  .family-surface {
    position: relative;
    z-index: 1;
    background: var(--family-tile);
    border-radius: var(--tile-border-radius, 12px);
    box-shadow: var(--tile-shadow-default);
  }
  @media (hover: hover) {
    .family-icon-button:not(:disabled):hover {
      background: color-mix(in srgb, var(--primary-text-color) 6%, transparent);
    }
  }
  @media (prefers-reduced-motion: reduce) {
    .family-action,
    .family-icon-button {
      transition: none !important;
      animation: none !important;
    }
  }
`,ft=o`
  .family-header {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 8px 8px 3px;
  }
  .family-brand {
    width: 46px;
    height: 46px;
    flex: 0 0 46px;
    border-radius: 14px;
    display: grid;
    place-items: center;
    background: var(--disc-rest);
    color: var(--secondary-text-color);
  }
  .family-brand ha-icon {
    width: 26px;
    height: 26px;
    --mdc-icon-size: 26px;
  }
  .family-identity {
    min-width: 0;
    flex: 1;
  }
  .family-title {
    font-size: 18px;
    font-weight: 700;
    line-height: 1.25;
    margin: 0;
    overflow-wrap: anywhere;
  }
  .family-subtitle {
    margin-top: 4px;
    color: var(--secondary-text-color);
    font-size: 12px;
    line-height: 1.4;
    overflow-wrap: anywhere;
  }
`;o`
  .family-metrics {
    display: grid;
    grid-template-columns: repeat(
      var(--family-metric-columns, 2),
      minmax(0, 1fr)
    );
    gap: 8px;
    align-items: stretch;
  }
  .family-metric {
    box-sizing: border-box;
    width: 100%;
    min-width: 0;
    text-align: start;
    padding: 12px;
    display: grid;
    grid-template-rows: 1fr auto;
    gap: 6px;
    min-height: var(--family-metric-height, 100px);
  }
  .family-metric-top {
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto;
    grid-template-rows: 18px auto;
    gap: 6px 4px;
    align-items: center;
    color: var(--secondary-text-color);
  }
  .family-metric-top ha-icon {
    width: 18px;
    height: 18px;
    --mdc-icon-size: 18px;
    grid-column: 1;
    grid-row: 1;
  }
  .family-metric-top .family-metric-trailing {
    width: 16px;
    height: 16px;
    --mdc-icon-size: 16px;
    grid-column: 2;
    opacity: 0.6;
  }
  .family-metric-label {
    grid-column: 1/-1;
    grid-row: 2;
    min-width: 0;
    font-size: 12px;
    line-height: 1.3;
    overflow-wrap: anywhere;
  }
  .family-metric-value {
    display: flex;
    align-items: baseline;
    flex-wrap: wrap;
    gap: 2px 3px;
    font-size: clamp(22px, 6.4cqw, 28px);
    font-weight: 600;
    letter-spacing: -0.01em;
    line-height: 1.1;
    font-variant-numeric: tabular-nums;
    overflow-wrap: anywhere;
  }
  .family-metric-value small {
    font-size: 12px;
    font-weight: 400;
    letter-spacing: 0;
    color: var(--secondary-text-color);
  }
  .family-metric-value.missing {
    font-size: 13px;
    line-height: 1.4;
    letter-spacing: 0;
    min-height: 28px;
    align-items: center;
  }
  @container (max-width:340px) {
    .family-metric {
      padding: 10px;
    }
  }
`;const ut=o`
  .family-telemetry {
    display: grid;
    grid-template-columns: repeat(
      var(--family-telemetry-columns, 3),
      minmax(0, 1fr)
    );
    padding: 8px 0;
  }
  .family-telemetry-cell {
    min-width: 0;
    min-height: 48px;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: center;
    gap: 5px;
    padding: 4px 12px;
    border: 0;
    border-inline-end: 1px solid
      color-mix(in srgb, var(--primary-text-color) 7%, transparent);
    background: transparent;
    text-align: start;
    color: inherit;
    font: inherit;
  }
  .family-telemetry-cell:last-child {
    border-inline-end: 0;
  }
  .family-telemetry-label {
    font-size: 12px;
    color: var(--secondary-text-color);
    line-height: 1.35;
    overflow-wrap: anywhere;
  }
  .family-telemetry-value {
    max-width: 100%;
    font-size: 13px;
    font-weight: 600;
    font-variant-numeric: tabular-nums;
    overflow-wrap: anywhere;
  }
  @container (max-width:340px) {
    .family-telemetry-cell {
      padding-inline: 10px;
    }
  }
`;o`
  .family-navigation {
    display: grid;
    grid-template-columns: repeat(var(--family-nav-columns, 4), minmax(0, 1fr));
    gap: 4px;
    padding: 5px;
    background: var(--family-tile);
    border-radius: var(--tile-border-radius, 12px);
    position: relative;
    z-index: 1;
  }
  .family-navigation button {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 5px;
    min-height: 56px;
    padding: 8px 4px;
    border: 0;
    background: transparent;
    border-radius: max(0px, calc(var(--tile-border-radius, 12px) - 3px));
    font: inherit;
    font-size: 12px;
    color: var(--secondary-text-color);
    cursor: pointer;
  }
  .family-navigation button[aria-current="page"] {
    background: var(--family-surface);
    color: var(--primary-text-color);
    box-shadow: 0 2px 8px #0001;
  }
  .family-navigation button:focus-visible {
    outline: 3px solid var(--primary-color);
    outline-offset: 1px;
  }
`,o`
  .family-dialog {
    --family-safe-top: var(
      --safe-area-inset-top,
      env(safe-area-inset-top, 0px)
    );
    --family-safe-bottom: var(
      --safe-area-inset-bottom,
      env(safe-area-inset-bottom, 0px)
    );
    --family-safe-left: var(
      --safe-area-inset-left,
      env(safe-area-inset-left, 0px)
    );
    --family-safe-right: var(
      --safe-area-inset-right,
      env(safe-area-inset-right, 0px)
    );
    --family-available-height: calc(
      100vh - 24px - var(--family-safe-top) - var(--family-safe-bottom)
    );
    position: fixed;
    inset: calc(12px + var(--family-safe-top))
      calc(12px + var(--family-safe-right))
      calc(12px + var(--family-safe-bottom))
      calc(12px + var(--family-safe-left));
    margin: auto;
    padding: 0;
    box-sizing: border-box;
    width: calc(
      100vw - 24px - var(--family-safe-left) - var(--family-safe-right)
    );
    max-width: var(--family-dialog-width, 480px);
    max-height: var(--family-available-height);
    border: 1px solid var(--divider-color, #8883);
    border-radius: var(--family-radius, 24px);
    color: var(--primary-text-color);
    background: var(--family-surface);
    box-shadow: 0 24px 90px #0005;
    overflow: hidden;
    font-family: var(--family-font);
  }
  .family-dialog[open] {
    display: grid;
    grid-template-rows: auto minmax(0, 1fr) auto;
  }
  .family-dialog.long {
    height: min(760px, var(--family-available-height));
  }
  .family-dialog::backdrop {
    background: #070a1480;
    backdrop-filter: blur(4px);
  }
  .family-dialog-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    padding: 12px 16px;
    border-bottom: 1px solid var(--divider-color, #8883);
  }
  .family-dialog-header h2,
  .family-dialog-header h3 {
    min-width: 0;
    margin: 0;
    font-size: 18px;
    font-weight: 650;
    line-height: 1.35;
    overflow-wrap: anywhere;
  }
  .family-dialog-body {
    min-width: 0;
    min-height: 0;
    padding: 16px;
    overflow-y: auto;
    overscroll-behavior: contain;
    -webkit-overflow-scrolling: touch;
  }
  .family-dialog-footer {
    display: flex;
    flex-wrap: wrap;
    justify-content: flex-end;
    gap: 8px;
    padding: 12px 16px;
    border-top: 1px solid var(--divider-color, #8883);
  }
  .family-dialog-footer.equal {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    align-items: stretch;
  }
  .family-dialog-footer.equal > .family-action {
    min-width: 0;
    width: 100%;
    min-height: 48px;
    white-space: normal;
    overflow-wrap: anywhere;
  }
  .family-dialog button:focus-visible,
  .family-dialog input:focus-visible,
  .family-dialog select:focus-visible {
    outline: 3px solid var(--primary-color);
    outline-offset: 2px;
  }
  .family-dialog input,
  .family-dialog select {
    font-size: 16px;
  }
  @supports (height: 100dvh) {
    .family-dialog {
      --family-available-height: calc(
        100dvh - 24px - var(--family-safe-top) - var(--family-safe-bottom)
      );
    }
  }
  @media (prefers-reduced-motion: reduce) {
    .family-dialog,
    .family-dialog * {
      animation: none !important;
      transition: none !important;
    }
  }
`
/**
 * @license
 * Copyright 2020 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */;const yt=2;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */class gt{constructor(t){}get _$AU(){return this._$AM._$AU}_$AT(t,e,r){this._$Ct=t,this._$AM=e,this._$Ci=r}_$AS(t,e){return this.update(t,e)}update(t,e){return this.render(...e)}}
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const xt=(t,e)=>{const r=t._$AN;if(void 0===r)return!1;for(const t of r)t._$AO?.(e,!1),xt(t,e);return!0},vt=t=>{let e,r;do{if(void 0===(e=t._$AM))break;r=e._$AN,r.delete(t),t=e}while(0===r?.size)},bt=t=>{for(let e;e=t._$AM;t=e){let r=e._$AN;if(void 0===r)e._$AN=r=new Set;else if(r.has(t))break;r.add(t),_t(e)}};function $t(t){void 0!==this._$AN?(vt(this),this._$AM=t,bt(this)):this._$AM=t}function wt(t,e=!1,r=0){const i=this._$AH,a=this._$AN;if(void 0!==a&&0!==a.size)if(e)if(Array.isArray(i))for(let t=r;t<i.length;t++)xt(i[t],!1),vt(i[t]);else null!=i&&(xt(i,!1),vt(i));else xt(this,t)}const _t=t=>{t.type==yt&&(t._$AP??=wt,t._$AQ??=$t)};class kt extends gt{constructor(){super(...arguments),this._$AN=void 0}_$AT(t,e,r){super._$AT(t,e,r),bt(this),this.isConnected=t._$AU}_$AO(t,e=!0){t!==this.isConnected&&(this.isConnected=t,t?this.reconnected?.():this.disconnected?.()),e&&(xt(this,t),vt(this))}setValue(t){if((t=>void 0===t.strings)(this._$Ct))this._$Ct._$AI(t,this);else{const e=[...this._$Ct._$AH];e[this._$Ci]=t,this._$Ct._$AI(e,this,0)}}disconnected(){}reconnected(){}}const Mt=new WeakMap,At=(t=>(...e)=>({_$litDirective$:t,values:e}))(class extends kt{render(t){return V}update(t,[e]){const r=e!==this.G;return r&&this.rt(void 0),(r||this.lt!==this.ct)&&(this.G=e,this.ht=t.options?.host,this.rt(this.ct=t.element)),V}rt(t){if(void 0!==this.G)if(this.isConnected||(t=void 0),"function"==typeof this.G){const e=this.ht??globalThis;let r=Mt.get(e);void 0===r&&(r=new WeakMap,Mt.set(e,r)),void 0!==r.get(this.G)&&this.G.call(this.ht,void 0),r.set(this.G,t),void 0!==t&&this.G.call(this.ht,t)}else this.G.value=t}get lt(){return"function"==typeof this.G?Mt.get(this.ht??globalThis)?.get(this.G):this.G?.value}disconnected(){this.lt===this.ct&&this.rt(void 0)}reconnected(){this.rt(this.ct)}}),St=t=>t??V,Ct=o`
  .family-level-meter {
    position: relative;
    height: 6px;
    border-radius: 999px;
    background: color-mix(in srgb, var(--primary-text-color) 12%, transparent);
    overflow: hidden;
  }
  /* Behind the fill: a level already above the range's start covers that part. */
  .family-level-range {
    position: absolute;
    top: 0;
    bottom: 0;
    background: repeating-linear-gradient(
      135deg,
      color-mix(in srgb, var(--primary-text-color) 38%, transparent) 0 1.5px,
      transparent 1.5px 4.5px
    );
  }
  .family-level-fill {
    position: relative;
    display: block;
    height: 100%;
    border-radius: inherit;
    background: var(--family-level-color, var(--family-tone, var(--primary-color)));
    transition: width 0.3s;
  }
  .family-level-target {
    position: absolute;
    top: 0;
    bottom: 0;
    width: 2px;
    transform: translateX(-1px);
    background: var(--primary-text-color);
    opacity: 0.6;
  }
  @media (prefers-reduced-motion: reduce) {
    .family-level-fill {
      transition: none;
    }
  }
`,Et={accent:"mdi:information-outline",success:"mdi:check-circle-outline",caution:"mdi:alert-outline",warning:"mdi:alert-outline",error:"mdi:alert-circle-outline",unavailable:"mdi:help-circle-outline"};
/**
 * @license
 * Copyright 2018 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function Nt(t){return W`<button
    type="button"
    class="family-action ${function(t){return t.emphasis&&"secondary"!==t.emphasis?t.emphasis:[t.primary?"primary":"",t.destructive?"destructive":""].filter(Boolean).join(" ")}(t)} ${t.className||""}"
    title=${t.title||t.label}
    aria-label=${St(t.ariaLabel)}
    aria-haspopup=${St(t.hasPopup)}
    ?data-family-initial-focus=${!!t.initialFocus}
    ?disabled=${t.disabled||t.pending}
    aria-busy=${t.pending?"true":"false"}
    @click=${t.onClick}
  >
    ${t.pending?W`<span class="family-pending-indicator" aria-hidden="true"></span>`:(e=t.icon,e?W`<ha-icon .icon=${e} aria-hidden="true"></ha-icon>`:V)}${t.pending?t.pendingLabel||"Saving…":t.label}
  </button>`;var e}function Ft(t){const e=t.tone||"neutral",r=!1===t.icon?void 0:t.icon||Et[e],i=[...t.action?[t.action]:[],...t.actions||[]];return W`<div
    class="family-notice ${t.className||""}"
    data-tone=${e}
    role=${t.role||("error"===e?"alert":"status")}
  >
    ${r?W`<ha-icon class="family-notice-icon" .icon=${r} aria-hidden="true"></ha-icon>`:V}<div class="family-notice-content">
      ${t.title?W`<strong class="family-notice-title">${t.title}</strong>`:V}<span class="family-notice-message">${t.message}</span>${t.body?W`<div class="family-notice-body">${t.body}</div>`:V}
    </div>${i.length?W`<div class="family-notice-actions">${i.map(t=>Nt(t))}</div>`:V}
  </div>`}function zt(t){return W`<div class="family-async-state" role="status">
      <span>${t.message||"Nothing to show yet"}</span>
    </div>`}const Tt=o`
  ${Ct}
  .family-pending-indicator {
    display: inline-block;
    width: 22px;
    height: 22px;
    flex: 0 0 22px;
    box-sizing: border-box;
    border: 2px solid color-mix(in srgb, currentColor 24%, transparent);
    border-top-color: currentColor;
    border-radius: 50%;
    animation: family-pending-spin 800ms linear infinite;
  }
  @keyframes family-pending-spin {
    to { transform: rotate(360deg); }
  }
  @media (prefers-reduced-motion: reduce) {
    .family-pending-indicator {
      animation: none;
    }
  }

  .family-actions {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    align-items: center;
  }
  .family-action.destructive {
    color: var(--family-error-text, var(--error-color, var(--status-alert-color, #e53935)));
    background: color-mix(in srgb, var(--family-error, var(--error-color, var(--status-alert-color, #e53935))) 10%, transparent);
  }
  .family-action.quiet {
    background: transparent;
    color: var(--family-accent-text, var(--primary-color));
  }
  @media (hover: hover) {
    .family-action.quiet:not(:disabled):hover {
      background: color-mix(in srgb, var(--primary-text-color) 6%, transparent);
    }
  }
  .family-toggle[aria-pressed="true"] {
    background: color-mix(in srgb, var(--primary-color) 16%, transparent);
    box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--primary-color) 40%, transparent);
  }
  .family-toggle[aria-pressed="true"] ha-icon {
    color: var(--primary-color);
  }
  /*
   * Unpressed, the check keeps its slot (so selecting never changes the pill's width,
   * whatever padding a card sets) and the label is shifted by half that slot
   * (22px icon + 8px gap) so it reads centred. translate does not affect layout.
   * Low specificity: a left-aligned option list can reset it with "translate: none".
   */
  .family-toggle[aria-pressed="false"] .family-toggle-check {
    visibility: hidden;
  }
  .family-toggle:where([aria-pressed="false"]:has(> .family-toggle-check)) > :where(:not(.family-toggle-check)) {
    translate: 15px 0;
  }
  .family-chip .family-visually-hidden {
    position: absolute;
    width: 1px;
    height: 1px;
    margin: -1px;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
  }
  .family-chip-text {
    display: inline-flex;
    flex-direction: column;
    min-width: 0;
  }
  .family-chip-secondary {
    color: color-mix(in srgb, var(--secondary-text-color) 70%, var(--primary-text-color));
    font-size: 12px;
    font-weight: 400;
  }
  .family-unavailable {
    color: var(--family-unavailable, var(--secondary-text-color));
  }
  .family-chip {
    border: 0;
    color: var(--primary-text-color);
  }
  .family-chip ha-icon {
    width: 18px;
    height: 18px;
    --mdc-icon-size: 18px;
    flex: 0 0 18px;
  }
  /* One resolution order for every tone: the family --family-* aliases from familyStyles. */
  [data-tone="accent"] {
    --family-tone: var(--primary-color);
  }
  [data-tone="success"] {
    --family-tone: var(--family-success, var(--success-color, var(--status-success-color, #66bb6a)));
  }
  [data-tone="caution"] {
    --family-tone: var(--family-caution, var(--status-caution-color, #ffca28));
  }
  [data-tone="warning"] {
    --family-tone: var(--family-warning, var(--warning-color, var(--status-warn-color, #ff9800)));
  }
  [data-tone="error"] {
    --family-tone: var(--family-error, var(--error-color, var(--status-alert-color, #e53935)));
  }
  [data-tone="unavailable"] {
    --family-tone: var(--family-unavailable, var(--secondary-text-color));
  }
  .family-chip[data-tone]:not([data-tone="neutral"]):not([data-tone="unavailable"]) {
    color: var(--primary-text-color);
    /* Over whatever is under the chip: the card surface in a header, a lighter face in a tile. */
    background: color-mix(in srgb, var(--family-tone) 14%, transparent);
  }
  .family-chip[data-tone="unavailable"] {
    color: var(--family-unavailable, var(--secondary-text-color));
    background: transparent;
    box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--secondary-text-color) 40%, transparent);
  }
  .family-metric-trailing[data-tone] {
    color: var(--family-tone, var(--secondary-text-color));
  }
  button.family-metric {
    font: inherit;
    color: inherit;
    border: 0;
    cursor: pointer;
  }
  button.family-metric:focus-visible {
    outline: 3px solid var(--primary-color);
    outline-offset: 3px;
  }
  .family-notice {
    position: relative;
    z-index: 1;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 8px;
    padding: 12px;
    border-radius: var(--tile-border-radius, 12px);
    font-size: 13px;
    line-height: 1.5;
    background: color-mix(
      in srgb,
      var(--family-tone, var(--primary-text-color)) 8%,
      var(--family-surface)
    );
  }
  .family-notice-icon {
    width: 22px;
    height: 22px;
    --mdc-icon-size: 22px;
    flex: 0 0 22px;
    align-self: flex-start;
    color: var(--family-tone, var(--secondary-text-color));
  }
  .family-notice-content {
    display: grid;
    gap: 2px;
    flex: 1 1 180px;
    min-width: 0;
  }
  .family-notice-title {
    font-weight: 600;
  }
  .family-notice-actions {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  }
  .family-async-state {
    display: flex;
    align-items: center;
    gap: 8px;
    min-height: 44px;
    color: var(--secondary-text-color);
    font-size: 13px;
    line-height: 1.5;
  }
  .family-disclosure-toggle {
    display: flex;
    align-items: center;
    gap: 8px;
    min-height: 44px;
    width: 100%;
    border: 0;
    background: transparent;
    color: inherit;
    text-align: start;
    font: inherit;
    cursor: pointer;
  }
  .family-disclosure-toggle > span:first-child {
    flex: 1;
  }
  .family-disclosure-toggle ha-icon {
    width: 22px;
    height: 22px;
    --mdc-icon-size: 22px;
  }
  .family-dialog-header h2 {
    flex: 1;
  }
  .family-dialog [hidden] {
    display: none !important;
  }
`;const Pt="Unavailable",Ut=t=>t?.locale?.language||t?.language||"en";function Ot(t){const e=(new Intl.DateTimeFormat).resolvedOptions().timeZone;if("local"!==t?.locale?.time_zone||!e||"UTC"===e)return t?.config?.time_zone||void 0}const Ht=/^[+-]?(\d+\.?\d*|\.\d+)(e[+-]?\d+)?$/i;function Lt(t){if("number"==typeof t)return Number.isFinite(t)?t:void 0;if("string"!=typeof t||!Ht.test(t.trim()))return;const e=Number(t.trim());return Number.isFinite(e)?e:void 0}function It(t){try{return t()}catch{return Pt}}const Dt=t=>"none"!==t?.locale?.number_format;function jt(t,e,r={}){const i=Lt(e);if(void 0===i)return Pt;const a=It(()=>new Intl.NumberFormat(function(t){switch(t?.locale?.number_format){case"comma_decimal":case"none":return"en-US";case"decimal_comma":return"de";case"space_comma":return"fr";case"system":return;default:return Ut(t)}}(t),{minimumFractionDigits:r.digits??r.minimumFractionDigits,maximumFractionDigits:r.digits??r.maximumFractionDigits,signDisplay:r.signDisplay,useGrouping:Dt(t)}).format(i));return r.unit&&a!==Pt?`${a} ${r.unit}`:a}function Rt(t,e,r){const i=function(t){if(null==t||""===t)return;const e=t instanceof Date?t:new Date(t);return Number.isFinite(e.getTime())?e:void 0}(e);if(!i)return Pt;const a="hour"in r||"minute"in r?function(t){switch(t?.locale?.time_format){case"12":return!0;case"24":return!1;case"system":{const t=new Intl.DateTimeFormat(void 0,{hour:"numeric"}).resolvedOptions().hourCycle;return"h11"===t||"h12"===t}default:return}}(t):void 0,n=void 0===a?{}:{hourCycle:a?"h12":"h23"},o=e=>new Intl.DateTimeFormat(Ut(t),{...r,...n,timeZone:e}).format(i);return It(()=>{try{return o(Ot(t))}catch{return o(void 0)}})}function Gt(t,e,r={}){return Rt(t,e,{day:"numeric",month:"short",...!1===r.year?{}:{year:"numeric"},hour:"numeric",minute:"2-digit",...r.seconds?{second:"2-digit"}:{}})}const Wt=15,Bt=24,qt=8,Vt=36,Zt=22,Yt=36e5,Jt=[9e5,18e5,Yt,72e5,108e5,144e5,216e5,288e5,432e5,576e5,864e5,1728e5,6048e5],Kt=[82,360],Xt=.25,Qt=(t,e,r)=>Math.min(r,Math.max(e,t)),te=t=>"number"==typeof t&&Number.isFinite(t),ee=t=>Number(t.toPrecision(12));function re(t){return Qt(Math.round(t)||0,Kt[0],Kt[1])}function ie(t,e){const[r,i]=t,[a,n]=e,o=i-r,s=t=>0===o?(a+n)/2:a+(t-r)/o*(n-a);return s.invert=t=>n===a||0===o?r:r+(t-a)/(n-a)*o,s.domain=[r,i],s.range=[a,n],s}const ae=[1,2,2.5,3,4,5,6,8];function ne(t,e={}){if(!(t>0&&Number.isFinite(t)))return 1;if(e.integer&&t<=1)return 1;const r=Math.pow(10,Math.floor(Math.log10(t))),i=t/r,a=e.integer&&r<10?ae.filter(t=>2.5!==t):ae,n=a.find(t=>t>=i-1e-9)??10;return ee(n*r)}const oe=[1,1.2,1.25,1.5,2,2.5,3,4,5,6,7.5,8];function se(t){if(!(t>0&&Number.isFinite(t)))return 0;const e=Qt(2-Math.floor(Math.log10(t)),0,12);let r=0;for(;r<e;){const e=t*Math.pow(10,r),i=Math.round(e);if(i>0&&Math.abs(e-i)<1e-6*e)break;r++}return r}const le=t=>Qt(Math.round(t)||5,2,9);function ce(t,e){const r=le(e.lines),i=r-1,a=te(e.min)?e.min:void 0;let n=te(e.max)?e.max:void 0;void 0===a||void 0===n||n>a||(n=void 0);const o=(t,e)=>{const a=Array.from({length:r},(r,i)=>{const a=ee(t+e*i);return Math.abs(a)<1e-9*Math.abs(e)?0:a});return{min:a[0],max:a[i],step:ee(e),ticks:a}};if(void 0!==a&&void 0!==n)return o(a,(n-a)/i);const s=t.filter(te);let l=s.length?Math.min(...s):0,c=s.length?Math.max(...s):0;e.includeZero&&(l=Math.min(l,0),c=Math.max(c,0)),void 0!==a&&(l=a),void 0!==n&&(c=n);const d=te(e.minSpan)&&e.minSpan>0?e.minSpan:0,h=Math.max(d,c>l?0:1),p=c-l<h;if(p)if(void 0!==a||0===l)c=l+h;else if(void 0!==n||0===c)l=c-h;else{const t=(l+c)/2;l=t-h/2,c=t+h/2}const m=l,f=c,u=p?0:(c-l)*(te(e.pad)?Math.max(0,e.pad):.04);void 0===n&&0!==c&&(c=c<0?Math.min(0,c+u):c+u),void 0===a&&0!==l&&(l=l>0?Math.max(0,l-u):l-u);const y=ne((f-m)/i,e),g=te(e.decimals)?Qt(Math.round(e.decimals),0,12):0,x=t=>void 0!==n?(m-t.min)/(t.max-t.min):(t.max-f)/(t.max-t.min),v=t=>o(void 0!==n?c-t*i:l,t),b=t=>{if(x(t)<=Xt)return t;const r=Math.max(g,se(t.step)),a=t=>se(t.step)<=r&&!(void 0!==n?t.min<0&&m>=0:t.max>0&&f<=0);let o=t;const s=v(y);if(y<t.step&&x(s)>=-1e-9&&a(s)){if(x(s)<=Xt)return s;o=s}const d=(c-l)/i,h=v(function(t,e,r){if(e)return Math.max(1,Math.ceil(t-1e-9));const i=Math.pow(10,Math.floor(Math.log10(t)));return oe.map(t=>ee(t*i)).find(e=>e>=t-1e-9*i&&se(e)<=r)??ee(10*i)}(d,e.integer,r));if(h.step<o.step&&x(h)<=Xt&&a(h))return h;const p=v(d);return e.integer||!a(p)?o:p};if(void 0!==n){const t=ne((c-l)/i,e);return b(l>=0&&c-t*i<0&&c>0?o(0,c/i):o(c-t*i,t))}if(void 0!==a){const t=ne((c-l)/i,e);return b(o(l,c<=0&&l+t*i>0&&l<0?-l/i:t))}const $=(t,e,r)=>{const a=Math.floor(ee(e/t));return(a+i)*t>=r-1e-9*Math.abs(t)?a:void 0},w=(t,a)=>{for(let n=0;n<40;n++){const n=(a?$(t,l,c):void 0)??$(t,m,f);if(void 0!==n){const e=Array.from({length:r},(e,r)=>ee((n+r)*t));return{min:e[0],max:e[i],step:t,ticks:e}}t=ne(1.000001*t,e)}},_=w(ne((c-l)/i,e),!0);if(_){const t=_.max-_.min;if(t-(f-m)<=Xt*t)return _;const e=w(y,!1);return e&&e.step<_.step&&se(e.step)<=Math.max(g,se(_.step))?e:_}const k=ne((c-l)/4,e),M=[ee(Math.floor(ee(l/k))*k),ee(Math.ceil(ee(c/k))*k)];return{min:M[0],max:M[1],step:k,ticks:M}}function de(t,e=5.8){return t.length*e}const he=/[\u1100-\u115F\u2E80-\uA4CF\uAC00-\uD7A3\uF900-\uFAFF\uFE30-\uFE4F\uFF00-\uFF60\uFFE0-\uFFE6]/,pe=/\p{Extended_Pictographic}|\p{Regional_Indicator}/u,me={emoji:[14,14],wide:[12,11.2],ellipsis:[11,11],capsWide:[10.4,9.8],caps:[7.6,7.2],lowerWide:[9.8,9],lower:[6,5.6],digit:[6.6,6.1],other:[4,3.2]};let fe;function ue(t){if(/^[\x20-\x7e]*$/.test(t))return t.split("");if(void 0===fe){const t=Intl.Segmenter;fe=t?new t(void 0,{granularity:"grapheme"}):null}return fe?Array.from(fe.segment(t),t=>t.segment):[...t]}function ye(t,e="reserve"){const r="typical"===e?1:0;let i=0;for(const e of ue(String(t??""))){const t=1===e.length&&e.charCodeAt(0)<128,a=!t&&pe.test(e)?"emoji":!t&&he.test(e)?"wide":"…"===e?"ellipsis":/^[0-9]/.test(e)?"digit":e.toLowerCase()!==e?/^[MW]/.test(e)?"capsWide":"caps":e.toUpperCase()!==e?/^[mw]/.test(e)?"lowerWide":"lower":"other";i+=me[a][r]}return i}const ge=(t,e)=>`${t.toFixed(2)} ${e.toFixed(2)}`,xe=t=>`M ${ge(t.x,t.y)} L ${ge(t.x,t.y)}`;function ve(t,e,r,i){return t?`${t} L ${ge(r,i)} L ${ge(e,i)} Z`:""}function be(t,e,r,i,a="narrow"){const n=Math.max(0,e-t),o="interval"===a?Math.max(1,n-Math.min(2,.25*n)):Qt(.9*n,2,14);return{x:t+Math.max(0,(n-o)/2),y:Math.min(r,i),width:o,height:Math.max(1,Math.abs(i-r))}}function $e(t){let e,r;for(const i of t)te(i.v)&&((!e||i.v<e.v)&&(e=i),(!r||i.v>r.v)&&(r=i));return{min:e,max:r}}function we(t,e){if(!t.length)return-1;let r=0;for(let i=1;i<t.length&&!(t[i].t>e);i++)r=i;return r}function _e(t,e){let r=-1,i=Number.POSITIVE_INFINITY;return t.forEach((t,a)=>{const n=Math.abs(t.t-e);n<i&&(i=n,r=a)}),r}function ke(t){return String(t).replace(/[^a-z0-9_-]/gi,"-")}function Me(t,e,r){return`family-chart-${ke(t)}-${ke(e)}-${function(t){let e=2166136261;for(let r=0;r<t.length;r++)e^=t.charCodeAt(r),e=Math.imul(e,16777619);return(e>>>0).toString(36)}(`${t}\0${e}`)}-${r}`}const Ae="var(--family-chart-series-1, var(--family-active, var(--primary-color)))";function Se(t){return t.color||("secondary"===t.emphasis?"var(--family-chart-series-2, color-mix(in srgb, var(--primary-text-color) 55%, transparent))":Ae)}const Ce=`var(--family-chart-period-planned, color-mix(in srgb, ${Ae} 75%, transparent))`,Ee="var(--family-chart-period-active, var(--family-success, var(--success-color, #43a047)))",Ne={planned:Ce,active:Ee,done:`var(--family-chart-period-done, color-mix(in srgb, ${Ee} 48%, transparent))`,extra:`var(--family-chart-period-extra, color-mix(in srgb, ${Ce} 46%, transparent))`,warning:"var(--family-chart-period-warning, var(--family-warning, var(--warning-color, #ff9800)))",muted:"var(--family-chart-period-muted, color-mix(in srgb, var(--primary-text-color) 22%, transparent))"};function Fe(t,e){return t.muted?"muted":e.tone&&e.tone in Ne?e.tone:"planned"}const ze=/^(?:[a-z]{3,32}|#[0-9a-f]{3,8}|(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color|color-mix|var)\([-\w\s.,%/#()+*]*\))$/i;function Te(t){if("string"!=typeof t)return;const e=t.trim();if(!e||e.length>200||!ze.test(e)||/url\s*\(/i.test(e))return;let r=0;for(const t of e)if("("===t)r++;else if(")"===t&&--r<0)return;return 0===r?e:void 0}function Pe(t="planned",e){return Te(e)||Ne[t]||Ne.planned}function Ue(t,e){const r=e.label||Fe({},e),i=t.muted?t.mutedLabel||`${r} (paused)`:r;return`${t.label??""} ${i}`.trim()}const Oe=t=>"bar"===t.kind||"step"===t.curve;function He(t,e,r,i=1/0){const a=e.filter(t=>te(t.v));if(Oe(t)){const e=a[we(a,r)];return e&&r>=e.t&&r<e.t+t.intervalMs?e:void 0}const n=a[_e(a,r)],o=void 0!==t.maxGapMs||void 0!==t.intervalMs?(t.maxGapMs??t.intervalMs??1/0)/2:i;if(!n||Math.abs(n.t-r)>o)return;const s=Math.abs(n.t-r);return e.some(t=>!te(t.v)&&Math.abs(t.t-r)<=s)?void 0:n}function Le(t){return e=>Gt(t,e,{year:!1})}function Ie(t,e){const r=Math.max(120,Math.round(e.width)||0),i=re(t.height),a=t.lanes??[],n=function(t,e=0){const r=Math.max(0,Math.floor(e)||0);return re(t)+(r?r*Zt+6:0)}(t.height,a.length),o=le(t.lines??5),s=t.timeLabel??Le(t.hass);for(const e of t.series)if(Oe(e)&&!((e.intervalMs??0)>0))throw new Error(`Chart "${t.id}": series "${e.id}" needs intervalMs for a ${"bar"===e.kind?"bar":"step"} series.`);const l=t.series.map(t=>({series:t,points:[...t.points].filter(t=>Number.isFinite(t.t)).sort((t,e)=>t.t-e.t)})),c=Math.min(...l.map(({points:t})=>t.length?t[0].t:1/0)),d=Math.max(...l.map(({series:t,points:e})=>e.length?e[e.length-1].t+(Oe(t)?t.intervalMs??0:0):-1/0)),h=Math.max(0,...t.series.map(t=>t.maxGapMs??0))/2||18e5,p=t.domain??(d===c&&Number.isFinite(c)?{start:c-h,end:d+h}:{start:c,end:d}),m=l.map(({series:t,points:e})=>({series:t,points:e.filter(e=>((t,e)=>Oe(t)?e.t<p.end&&e.t+t.intervalMs>p.start:e.t>=p.start&&e.t<=p.end)(t,e))})),f=t.axes.secondary,u=t=>!!f&&"secondary"===t.axis,y=t=>m.filter(({series:e})=>u(e)===t).flatMap(({points:t})=>t.map(t=>t.v).filter(te)),g=y(!1),x=y(!0),v=!(p.end>p.start)||!g.length&&!x.length,b=ce(g,{...t.axes.primary,lines:o}),$=f&&x.length?ce(x,{...f,lines:o}):void 0,w=g.length>0||!$,_=w?b.ticks.map(e=>t.axes.primary.format(e,b)):[],k=$&&f?$.ticks.map(t=>f.format(t,$)):void 0,M=t=>Math.max(Vt,function(t){return Math.max(0,...t.map(t=>de(t)))}(t)+12),A=a.map(t=>function(t){const e=ue(String(t??""));return e.length>8?`${e.slice(0,7).join("")}…`:e.join("")}(t.label)),S=A.some(Boolean)?Math.max(Vt,Math.max(...A.map(t=>ye(t)))+12):0,C=Math.max(w?M(_):qt,S),E={left:k?M(k):qt,right:r-(v?Vt:C),top:Wt,bottom:i-Bt},N=ie(p.end>p.start?[p.start,p.end]:[0,1],[E.left,Math.max(E.left+1,E.right)]),F=ie([b.min,b.max],[E.bottom,E.top]),z=$?ie([$.min,$.max],[E.bottom,E.top]):void 0,T={width:r,height:i,totalHeight:n,plot:E,x:N,y:{primary:F,secondary:z},xPercent:t=>N(t)/r*100};if(v)return{...T,empty:!0,gridY:[],axisLabels:{primary:[]},ticks:[],series:[],extremes:[],lanes:[],bands:[],markers:[],selectable:[],intervalSelection:!1,hasGaps:!1};const P=!w&&$&&z?$.ticks.map(t=>z(t)):b.ticks.map(t=>F(t)),U={primary:w?b.ticks.map((t,e)=>({y:F(t),text:_[e]})):[],secondary:$&&z&&k?$.ticks.map((t,e)=>({y:z(t),text:k[e]})):void 0},O=function(t,e,r,i={}){const{start:a,end:n}=t;if(!(n>a))return Number.isFinite(a)?[a]:[];const o=n-a,s=i.charPx??5.8,l=i.gapPx??8,c=new Map,d=t=>{let e=c.get(t);return void 0===e&&(e=de(r(t),s),c.set(t,e)),e},h=[...i.stepsMs??Jt].filter(t=>t>0).sort((t,e)=>t-e);for(const t of h){const r=Math.floor(o/t+1e-9)+1;if(r<2)continue;const i=t/o*e;if(i<l+s)continue;const c=Array.from({length:r},(e,r)=>a+r*t),h=c[r-1],p=Math.abs(n-h)<1,m=c.slice(1).every((t,e)=>(0===e?d(c[0]):d(c[e])/2)+(e+1===r-1&&p?d(t):d(t)/2)+l<=i),f=p||d(h)/2<=(n-h)/o*e+Vt;if(m&&f)return c}return d(a)+d(n)+l<=e?[a,n]:[a]}(p,E.right-E.left,s,{stepsMs:t.tickStepsMs}),H=O.map((t,e)=>({t:t,x:N(t),text:s(t),anchor:0===e?"start":e===O.length-1&&Math.abs(p.end-t)<1?"end":"middle"})),L=t=>u(t)&&z?z:F,I=(t,e)=>Qt(t(e),E.top,E.bottom),D=(t,e)=>Math.min(e.t+t.intervalMs,p.end),j=(t,e)=>Oe(t)?N((Math.max(e.t,p.start)+D(t,e))/2):N(e.t);let R=!1;const G=[],W=m.map(({series:t,points:e})=>{const r=L(t),i=Oe(t),a=function(t,e={}){const r=[];let i=[];const a=()=>{i.length&&r.push(i),i=[]};for(const r of t){if(!te(r.v)){a();continue}const t=i[i.length-1];if(t){const i=r.t-t.t,n=void 0!==e.intervalMs&&Math.abs(i-e.intervalMs)>=6e4,o=void 0!==e.maxGapMs&&i>e.maxGapMs;(n||o)&&a()}i.push(r)}return a(),r}(e,{intervalMs:i?t.intervalMs:void 0,maxGapMs:t.maxGapMs});(a.length>1||e.some(t=>!te(t.v)))&&(R=!0);const n=a.flat(),o={series:t,segments:[]},s=t=>N(Math.max(t.t,p.start));if("bar"===t.kind){const e=r(Qt(0,r.domain[0],r.domain[1])),i=Se(t);o.bars=n.map(a=>({...be(s(a),N(D(t,a)),I(r,a.v),e,t.barFit),point:a,fill:t.colorAt?.(a)||i}))}else{const e=t.area??"secondary"!==t.emphasis;if(o.segments=a.map(a=>{const n=a.map(e=>({x:s(e),y:I(r,e.v),x1:i?N(D(t,e)):s(e)})),o=i?function(t){return t.map((t,e)=>`${e?"L":"M"} ${ge(t.x,t.y)} L ${ge(t.x1,t.y)}`).join(" ")}(n):"smooth"===t.curve?function(t){if(!t.length)return"";if(1===t.length)return xe(t[0]);let e=`M ${ge(t[0].x,t[0].y)}`;for(let r=0;r<t.length-1;r++){const i=t[r],a=t[r+1],n=t[r-1]||i,o=t[r+2]||a,s=i.x+(a.x-n.x)/6,l=i.y+(a.y-n.y)/6,c=a.x-(o.x-i.x)/6,d=a.y-(o.y-i.y)/6;e+=` C ${ge(s,l)}, ${ge(c,d)}, ${ge(a.x,a.y)}`}return e}(n):function(t){return 1===t.length?xe(t[0]):t.map((t,e)=>`${e?"L":"M"} ${ge(t.x,t.y)}`).join(" ")}(n),l=i?n[n.length-1].x1:n[n.length-1].x;return e?{line:o,area:ve(o,n[0].x,l,E.bottom)}:{line:o}}),t.colorAt){const e=t.colorBlend??(i?"hard":"smooth"),r=Math.max(1,E.right-E.left),a=t=>Qt((t-E.left)/r,0,1);o.stops=n.flatMap((r,o)=>{const l=t.colorAt?.(r);if("smooth"===e)return[{offset:a(N(r.t)),color:l}];const c=n[o+1],d=i?N(D(t,r)):c?N(c.t):s(r);return[{offset:a(s(r)),color:l},{offset:a(d),color:l}]})}}if(t.extremes){const{min:e,max:i}=$e(n);if(e&&i&&e.v<i.v)for(const[a,n]of[[i,"H"],[e,"L"]]){const e=I(r,a.v),i="bar"===t.kind&&e>r(0);G.push({x:j(t,a),y:i?Math.min(e+9,E.bottom+9):Math.max(11,e-9),text:n})}}return o}),B=Math.max(0,E.right-E.left),q=a.map((t,e)=>{const a=i+6+e*Zt,n={x:E.left,y:a+6,width:B,height:10},o=(t.periods??[]).flatMap(e=>{const r=Math.max(e.start,p.start),i=Math.min(e.end,p.end);if(!(i>r))return[];const a=Math.min(B,Math.max(3,N(i)-N(r)));return[{period:e,tone:Fe(t,e),x:Qt(N(r),E.left,E.left+B-a),width:a}]}),s=t.marker?.t,l=E.right+12-2;return{lane:t,y:a,track:n,label:{x:l,y:a+11,text:A[e],room:Math.max(0,r-l)},periods:o,marker:te(s)&&s>=p.start&&s<=p.end?{x:N(s)}:void 0}}),V=(t.bands??[]).flatMap(t=>{const e=Math.max(t.start,p.start),r=Math.min(t.end,p.end);if(!(r>e))return[];const i=N(e),a=Math.max(0,Math.min(N(r),E.left+B)-i);return[{band:t,x:i,width:a,label:!!t.label&&a>=ye(t.label,"typical")+8?{x:i+4,y:E.top+8,text:t.label}:void 0}]}),Z=[],Y=(t.markers??[]).map((t,e)=>({marker:t,order:e})).filter(({marker:t})=>te(t.t)&&t.t>=p.start&&t.t<=p.end).sort((t,e)=>t.marker.t-e.marker.t||t.order-e.order).map(({marker:t,order:e})=>{const r=N(t.t);let i;if(t.label){const e=ye(t.label),a=r-E.left<=E.right-r?"start":"end";for(const n of[a,"start"===a?"end":"start"]){const a="start"===n?r+4:r-4-e,o=a+e,s=Z.every(([t,e])=>o+8<=t||a>=e+8);if(a>=E.left&&o<=E.right&&s){Z.push([a,o]),i={x:"start"===n?a:o,y:Wt-7,text:t.label,anchor:n};break}}}return{order:e,entry:{marker:t,x:r,label:i}}}).sort((t,e)=>t.order-e.order).map(({entry:t})=>t),J=m.find(({series:t,points:e})=>!u(t)&&e.some(t=>te(t.v)))??m.find(({points:t})=>t.some(t=>te(t.v))),K=J?.series,X=(J?.points??[]).filter(t=>te(t.v)),Q=Oe(K),tt=!te(e.selectedT),et=e.now;let rt,it,at,nt,ot,st,lt,ct,dt=1/0,ht=!1;if(a.length){const t=J?.points??[],r=tt?et:e.selectedT,i=K.intervalMs;if(Q)lt=function(t,e,r){const i=[],a=t=>{(!i.length||t>i[i.length-1])&&i.push(t)},n=(r.end-r.start)/e<=1500;let o=r.start;for(const r of t){if(n&&r.t>o)for(let t=Math.ceil((r.t-o)/e-1e-9);t>=1;t--)a(Math.max(o,r.t-t*e));a(r.t),o=Math.max(o,r.t+e)}if(n)for(let t=o;t<r.end;t+=e)a(t);return i}(X,i,p),dt=i/2;else{const t=function(t,e,r){const i=e.end-e.start,a=t.map(t=>t.t),n=a.slice(1).map((t,e)=>t-a[e]).filter(t=>t>0).sort((t,e)=>t-e),o=Math.max(1,i/1500,n.length?n[Math.floor(n.length/2)]:i/24),s=new Set(a),l=(t,e)=>{for(let r=t+o;r<e-o/2;r+=o)s.add(Math.round(r))};if(a.length){for(let t=a[0]-o;t>e.start+o/2;t-=o)s.add(Math.round(t));a.slice(1).forEach((t,e)=>{t-a[e]>1.5*o&&l(a[e],t)}),l(a[a.length-1],e.end)}else l(e.start,e.end);for(const t of[e.start,e.end,...r])Number.isFinite(t)&&t>=e.start&&t<=e.end&&s.add(t);return{steps:[...s].sort((t,e)=>t-e),spacing:o}}(X,p,q.flatMap(({lane:t,periods:e})=>[...e.flatMap(({period:t})=>[Math.max(t.start,p.start),Math.min(t.end,p.end)]),...te(t.marker?.t)?[t.marker?.t]:[]]));lt=t.steps,dt=t.spacing/2}const a=lt.length-1,n=r<Math.min(p.start,lt[0])||(Q?r>=p.end:r>p.end);if(!tt&&n)rt=r<p.start?0:a,it=r,at=N(Qt(r,p.start,p.end)),ot=st=r,ct={start:r,end:r},ht=!0;else if(Q){rt=r<lt[0]?0:n?a:we(lt.map(t=>({t:t})),r);const e=lt[rt],o=Math.min(e+i,lt[rt+1]??1/0,p.end),s=tt&&!n;it=s?et:e,at=N(s?et:(Math.max(e,p.start)+o)/2),ot=it,st=e,ct=s?{start:et,end:et}:{start:e,end:o},nt=He(K,t,ot)}else rt=_e(lt.map(t=>({t:t})),Qt(r,p.start,p.end)),it=lt[rt],at=N(it),ot=st=it,ct={start:it,end:it},nt=He(K,t,it,dt)}else{let t=!0;if(tt)if(et<p.start||et>p.end)rt=et<p.start?0:X.length-1,it=X[rt].t,at=j(K,X[rt]);else if(Q){rt=we(X,et);const t=X[rt],e=et>=t.t&&et<t.t+K.intervalMs;it=e?et:t.t,at=e?N(et):j(K,t)}else rt=_e(X,et),it=X[rt].t,at=N(it);else{const r=e.selectedT;rt=Q?we(X,r):_e(X,r),He(K,J?.points??[],r)===X[rt]?(it=X[rt].t,at=j(K,X[rt])):(t=!1,it=r,at=N(Qt(r,p.start,p.end)))}nt=t?X[rt]:void 0,ot=it,st=nt?.t??it}const pt=t=>{if(!ct||ht)return;let e,r=0;for(const{period:i}of t){const t=ct.end>ct.start?Math.min(i.end,ct.end)-Math.max(i.start,ct.start):ct.start>=i.start&&ct.start<i.end?1:0;t>0&&t>=r&&(e=i,r=t)}return e},mt={t:it,x:at,index:rt,followsNow:tt,values:m.map(({series:t,points:e})=>{let r;return r=t===K?nt:He(t,e,Oe(t)?ot:st,dt),r?{series:t,point:r,y:I(L(t),r.v)}:{series:t}}),periods:q.map(({lane:t,periods:e})=>({lane:t,period:pt(e)})),...ct?{range:ct}:{}},ft=N(et),ut=!1!==t.nowMarker&&et>=p.start&&et<=p.end&&ft>=E.left&&ft<=E.right;return{...T,empty:!1,gridY:P,axisLabels:U,ticks:H,series:W,now:ut?{x:ft}:void 0,extremes:G,lanes:q,bands:V,markers:Y,selection:mt,selectable:X,selectableSeries:K,intervalSelection:Q,hasGaps:R,...lt?{steps:lt}:{}}}const De="No data";function je(t){const e=t.selection;if(!e)return[];const r=e.range??{start:e.t,end:e.t};return e.periods.flatMap(({lane:t,period:e})=>{const i=[];e&&i.push({laneId:t.id,kind:"period",tone:Fe(t,e),color:t.muted?void 0:e.color,text:Ue(t,e)});const a=t.marker;return a?.label&&(r.end>r.start?a.t>=r.start&&a.t<r.end:a.t===r.start)&&i.push({laneId:t.id,kind:"marker",text:`${t.label} ${a.label}`.trim()}),i})}function Re(t){const e=t.selection;if(!e)return[];const r=e.range??{start:e.t,end:e.t};return t.bands.flatMap(({band:t})=>t.label&&(t=>r.end>r.start?Math.min(t.end,r.end)>Math.max(t.start,r.start):r.start>=t.start&&r.start<t.end)(t)?[t.label]:[])}const Ge="var(--family-chart-period-hatch, color-mix(in srgb, var(--primary-text-color) 50%, transparent))",We="var(--family-chart-band, color-mix(in srgb, var(--primary-text-color) 14%, transparent))",Be="var(--family-chart-period-outline, color-mix(in srgb, var(--primary-text-color) 60%, transparent))";function qe(t,e){const r=Pe(t,e);return"extra"===t?`repeating-linear-gradient(135deg, ${Ge} 0 1px, transparent 1px 4px), ${r}`:"warning"===t?`repeating-linear-gradient(90deg, ${Ge} 0 1.5px, transparent 1.5px 4px), ${r}`:r}class Ve{constructor(t,e={}){this.host=t,this.widths=new Map,this.selections=new Map,this.previews=new Map,this.dragging=new Set,this.bodies=new Map,this.bodyIds=new WeakMap,this.refs=new Map,this.descriptions=new Map,this.clockWanted=!1,this.connected=!1,this.fallbackWidth=e.fallbackWidth??360,this.clockMs=e.clockMs??3e4,t.addController(this)}width(t){return this.widths.get(t)??this.fallbackWidth}setWidth(t,e){const r=Math.round(e);r>0&&this.widths.get(t)!==r&&(this.widths.set(t,r),this.host.requestUpdate())}selected(t){return this.previews.get(t)??this.selections.get(t)}select(t,e){(this.previews.delete(t)||this.selections.get(t)!==e)&&(void 0===e?this.selections.delete(t):this.selections.set(t,e),this.host.requestUpdate())}preview(t,e){this.previews.get(t)!==e&&(void 0===e?this.previews.delete(t):this.previews.set(t,e),this.host.requestUpdate())}hostConnected(){this.connected=!0,this.clockWanted&&this.host.requestUpdate(),this.observer||"undefined"==typeof ResizeObserver||(this.observer=new ResizeObserver(t=>{for(const e of t){const t=this.bodyIds.get(e.target);t&&this.setWidth(t,e.contentRect.width)}}),this.bodies.forEach(t=>this.observer?.observe(t)))}hostUpdate(){this.clockWanted=!1}hostUpdated(){this.clockWanted&&this.connected&&void 0===this.clock?this.clock=setInterval(()=>this.host.requestUpdate(),this.clockMs):this.clockWanted&&this.connected||void 0===this.clock||(clearInterval(this.clock),this.clock=void 0),this.fitLaneLabels()}fitLaneLabels(){for(const t of this.bodies.values())for(const e of t.querySelectorAll("text.family-chart-lane-label")){const t=`${e.dataset.room}|${e.textContent}`;if(e.dataset.fit===t||"function"!=typeof e.getComputedTextLength)continue;e.dataset.fit=t,e.removeAttribute("textLength"),e.removeAttribute("lengthAdjust");const r=Number(e.dataset.room);r>0&&e.getComputedTextLength()>r&&(e.setAttribute("textLength",String(r)),e.setAttribute("lengthAdjust","spacingAndGlyphs"))}}hostDisconnected(){this.connected=!1,this.observer?.disconnect(),this.observer=void 0,void 0!==this.clock&&clearInterval(this.clock),this.clock=void 0,this.dragging.clear(),this.previews.clear()}bodyRef(t){let e=this.refs.get(t);return e||(e=e=>{const r=this.bodies.get(t);r!==e&&(r&&this.observer?.unobserve(r),e?(this.bodies.set(t,e),this.bodyIds.set(e,t),this.observer?.observe(e)):this.bodies.delete(t))},this.refs.set(t,e)),e}describe(t,e,r){const[i,a]=e.x.domain,n=`${e.selectable.length} points from ${r(i)} to ${r(a)}.`;if(!e.lanes.length&&!e.markers.length&&!e.bands.length)return n;const o=JSON.stringify([n,e.lanes.map(({lane:t,periods:e,marker:r})=>[t.label,t.muted,t.mutedLabel,r?[t.marker?.t,t.marker?.label]:0,e.map(({period:t})=>[t.start,t.end,t.label,t.tone])]),e.markers.map(({marker:t})=>[t.t,t.label]),e.bands.map(({band:t})=>[t.start,t.end,t.label])]),s=this.descriptions.get(t);if(s?.key===o)return s.text;const l=(t,e)=>`${r(Math.max(t,i))}–${r(Math.min(e,a))}`,c=[n,...e.lanes.map(({lane:t,periods:e,marker:i})=>{const a=e.map(({period:e})=>`${Ue({...t,label:""},e)} ${l(e.start,e.end)}`);return i&&t.marker&&a.push(t.marker.label?`${t.marker.label} (${r(t.marker.t)})`:`marker at ${r(t.marker.t)}`),`${t.label}: ${a.join(", ")||"no periods"}.`}),...e.markers.flatMap(({marker:t})=>t.label?[`${t.label}: ${r(t.t)}.`]:[]),...e.bands.map(({band:t})=>`${t.label||"Shaded"}: ${l(t.start,t.end)}.`)].join(" ");return this.descriptions.set(t,{key:o,text:c}),c}render(t){const e=t.id,r=t.selectionGroup??e,i=t.timeLabel??Le(t.hass),a=t.now??Date.now(),n=Ie(t,{width:this.width(e),selectedT:this.selected(r),now:a}),[o,s]=n.x.domain;(n.now||!n.empty&&n.selection?.followsNow&&a>=o&&a<=s)&&(this.clockWanted=!0);const l=function(t,e={}){const r=t.selection;if(t.empty||!r)return V;const i=e.timeLabel??Le(e.hass);return W`<div class="family-chart-readout">
    <span>${i(r.t)}</span>
    ${[...r.values.map(({series:e,point:r})=>{if(!r){const r=t.steps?function(t){const{min:e,max:r}=$e(t.points),i=[e,r].map(e=>e?t.format(e.v):"");return i[0].length>i[1].length?i[0]:i[1]}(e):"";return r?W`<strong class="family-chart-no-value family-chart-no-value-sized" data-series=${e.id} role="img" aria-label=${De}><b>–</b><i
              class="family-chart-value-sizer" aria-hidden="true">${r}</i></strong>`:W`<strong class="family-chart-no-value" data-series=${e.id} role="img" aria-label=${De}>–</strong>`}const i=("secondary"===e.emphasis||"secondary"===e.axis)&&!e.colorAt?Ye(e):void 0;return W`<strong data-series=${e.id} style=${i?`color:${i}`:V}>${e.format(r.v)}</strong>`}),...e.periods?je(t).map(Ze):[]]}
    ${e.extra??V}
  </div>`}(n,{timeLabel:i}),c=function(t,e={}){return W`<div class="family-chart-legend">
    ${[...t.map(t=>W`<span data-series=${t.id}><i style=${`background:${e.swatches?.[t.id]||function(t){if(!t.colorAt)return Se(t);const e=[],r=t.points.filter(t=>"number"==typeof t.v&&Number.isFinite(t.v));for(const i of r.sort((t,e)=>t.v-e.v)){const r=t.colorAt(i);r&&!e.includes(r)&&e.push(r)}if(e.length<2)return e[0]||Se(t);return`linear-gradient(90deg, ${(e.length<=Je?e:Array.from({length:Je},(t,r)=>e[Math.round(r*(e.length-1)/(Je-1))])).join(", ")})`}(t)}`}></i>${t.label}</span>`),...(e.periods??[]).map(t=>W`<span data-period=${t.tone}><i class="family-chart-period-swatch"
          style=${`background:${qe(t.tone,t.color)}`}></i>${t.label}</span>`),...(e.bands??[]).map(t=>W`<span data-band=${"tint"===t.pattern?"tint":"hatched"}><i class="family-chart-band-swatch"
          style=${`background:${function(t="hatched",e){const r=Te(e)||We;return"tint"===t?`color-mix(in srgb, ${r} 55%, transparent)`:`repeating-linear-gradient(135deg, ${r} 0 1.5px, transparent 1.5px 4px)`}(t.pattern,t.color)}`}></i>${t.label}</span>`)]}
    ${e.gapNote&&!1!==e.show?W`<span class="family-chart-gap-note">${e.gapNote}</span>`:V}
  </div>`}(t.series),d=t.lanes?.length?function(t){return W`<div class="family-chart-periods">${je(t).map(Ze)}</div>`}(n):V;return n.empty?{model:n,readout:l,legend:c,periods:d,svg:(h=n.totalHeight,p={message:t.emptyMessage||"No data for this period"},m=this.bodyRef(e),W`<div
    class="family-chart-body family-chart-empty"
    style=${`min-height:${h}px`}
    ${m?At(m):V}
  >
    ${zt(p)}
  </div>`)}:{model:n,readout:l,legend:c,periods:d,svg:this.renderSvg(t,n,r,i)};var h,p,m}renderSvg(t,e,r,i){const{id:a}=t,{plot:n,width:o,height:s,totalHeight:l}=e,c=e.selection,{selectable:d,intervalSelection:h}=e,p=e.steps?e.steps.map(t=>({t:t})):d,m=function(t,e){const r=t.selection;if(!r)return"";const i=r.values.length>1;return[e(r.t),...r.values.map(({series:t,point:e})=>{const r=e?t.format(e.v):De;return i?`${t.label} ${r}`:r}),...je(t).map(t=>t.text),...Re(t)].join(" · ")}(e,i),f=(t,e)=>Me(a,t.id,e),u=(t,i=!1)=>{const a=t.currentTarget.getBoundingClientRect();if(!a.width||!p.length)return;const s=(t.clientX-a.left)/a.width*o,l=e.x.invert(Math.min(n.right,Math.max(n.left,s))),c=h?we(p,l):_e(p,l);c<0||(i?this.preview(r,p[c].t):this.select(r,p[c].t))},y=t=>{this.dragging.delete(a);try{const e=t.currentTarget;e.hasPointerCapture?.(t.pointerId)&&e.releasePointerCapture(t.pointerId)}catch{}},g=t=>{"Enter"!==t.key&&" "!==t.key||t.stopPropagation()},x=e.series.map(({series:t,stops:e,segments:r})=>r.some(t=>t.area)||e?B`
        ${e?B`<linearGradient id=${f(t,"stroke")} gradientUnits="userSpaceOnUse"
              x1=${n.left} x2=${n.right} y1="0" y2="0">
              ${e.map(t=>B`<stop offset=${`${(100*t.offset).toFixed(2)}%`} stop-color=${t.color}></stop>`)}
            </linearGradient>`:V}
        ${r.some(t=>t.area)?B`<linearGradient id=${f(t,"area")} gradientUnits="userSpaceOnUse"
              x1="0" x2="0" y1=${n.top} y2=${n.bottom}>
              <stop offset="0%" stop-color="white" stop-opacity="0.28"></stop>
              <stop offset="100%" stop-color="white" stop-opacity="0.04"></stop>
            </linearGradient>
            <mask id=${f(t,"fade")} maskUnits="userSpaceOnUse" x="0" y="0" width=${o} height=${s}>
              <rect x="0" y="0" width=${o} height=${s} fill=${`url(#${f(t,"area")})`}></rect>
            </mask>`:V}
      `:V),v=t=>Me(a,String(t),"band"),b=(t,e)=>Me(a,t,"warning"===e?"bars":"hatch"),$=[...e.bands.map(({band:t},e)=>{const r=Te(t.color);return"tint"===t.pattern?V:B`<pattern id=${v(e)} patternUnits="userSpaceOnUse" width="6" height="6" patternTransform="rotate(45)">
              <line class="family-chart-band-line" x1="3" x2="3" y1="0" y2="6"
                style=${r?`stroke:${r}`:V}></line>
            </pattern>`}),...e.lanes.flatMap(({lane:t,periods:e})=>[e.some(t=>"extra"===t.tone)?B`<pattern id=${b(t.id,"extra")} patternUnits="userSpaceOnUse" width="4" height="4" patternTransform="rotate(45)">
              <line class="family-chart-period-hatch-line" x1="2" x2="2" y1="0" y2="4"></line>
            </pattern>`:V,e.some(t=>"warning"===t.tone)?B`<pattern id=${b(t.id,"warning")} patternUnits="userSpaceOnUse" width="5" height="5">
              <line class="family-chart-period-hatch-line family-chart-period-bars-line" x1="2.5" x2="2.5" y1="0" y2="5"></line>
            </pattern>`:V])],w=e.bands.map(({band:t,x:e,width:r,label:i},a)=>{const o="tint"===t.pattern,s=Te(t.color);return B`<rect class="family-chart-band" data-pattern=${o?"tint":"hatched"}
          x=${e} y=${n.top} width=${r} height=${n.bottom-n.top}
          style=${o?s?`fill:${s}`:V:`fill:url(#${v(a)})`}></rect>
        ${i?B`<text class="family-chart-band-label" x=${i.x} y=${i.y}>${i.text}</text>`:V}`}),_=e.lanes.length?e.lanes[0].y:l,k=e.lanes.length?e.lanes[e.lanes.length-1].y+Zt:l,M=(t,r,i)=>e.lanes.length?B`<line class=${t} data-part="lanes" x1=${r} x2=${r} y1=${_} y2=${k}
            style=${i??V}></line>`:V,A=t=>"family-chart-marker"+(t?" family-chart-marker-dash":""),S=t=>{const e=Te(t);return e?`stroke:${e}`:void 0},C=e.markers.map(({marker:t,x:e,label:r})=>B`<line class=${A(t.dash)} x1=${e} x2=${e} y1=${r?1:n.top} y2=${n.bottom}
          style=${S(t.color)??V}></line>
        ${r?B`<text class=${"family-chart-marker-label"+("end"===r.anchor?" family-chart-marker-label-end":"")}
              x=${r.x} y=${r.y}>${r.text}</text>`:V}`),E=e.lanes.length?e.markers.map(({marker:t,x:e})=>M(A(t.dash),e,S(t.color))):[],N=e.lanes.map(({lane:t,y:e,track:r,label:i,periods:a,marker:n})=>B`<g class="family-chart-lane" data-lane=${t.id} ?data-muted=${!!t.muted}>
        <title>${t.label}</title>
        <rect class="family-chart-lane-track" x=${r.x} y=${r.y} width=${r.width} height=${r.height}
          rx=${r.height/2}></rect>
        ${a.map(({period:e,tone:i,x:a,width:n})=>{const o="active"===i?12:"done"===i?6:r.height,s=r.y-(o-r.height)/2,l=Math.min(o,n)/2,c="muted"===i?void 0:Te(e.color);return B`<rect class="family-chart-period" data-tone=${i} x=${a} y=${s} width=${n}
              height=${o} rx=${l}
              style=${c?`fill:${c}`:V}></rect>
            ${(t=>"extra"===t||"warning"===t)(i)?B`<rect class="family-chart-period-hatch" data-pattern=${"warning"===i?"bars":"hatch"}
                  x=${a} y=${s} width=${n} height=${o} rx=${l}
                  style=${`fill:url(#${b(t.id,i)})`}></rect>`:V}`})}
        ${n?B`<line class="family-chart-lane-marker" x1=${n.x} x2=${n.x} y1=${e+2} y2=${e+Zt-2}>${t.marker?.label?B`<title>${t.marker.label}</title>`:V}</line>`:V}
        <text class="family-chart-lane-label" x=${i.x} y=${i.y} data-room=${i.room.toFixed(1)}>${i.text}</text>
      </g>`),F=e.lanes.length?[e.now?M("family-chart-now",e.now.x):V,c?M("family-chart-cursor",c.x):V]:[],z=t.description??this.describe(a,e,i),T=new Set(c?.values.map(t=>t.point).filter(Boolean)),P=e.series.map(({series:t,segments:e,bars:r,stops:i})=>{if(r)return r.map(e=>B`<rect class=${"family-chart-bar"+(T.has(e.point)?" selected":"")}
            data-series=${t.id} x=${e.x} y=${e.y} width=${e.width} height=${e.height} rx="2.5"
            style=${`fill:${e.fill}`}></rect>`);const a="secondary"===t.emphasis?"secondary":"primary",n=((t,e)=>e?`url(#${f(t,"stroke")})`:Se(t))(t,i);return B`
        ${e.map(e=>e.area?B`<path class="family-chart-area" data-series=${t.id} d=${e.area}
                mask=${`url(#${f(t,"fade")})`}
                style=${`fill:${t.areaColor||n}`}></path>`:V)}
        ${"primary"===a?e.map(t=>B`<path class="family-chart-shadow" d=${t.line}></path>`):V}
        ${e.map(e=>B`<path class="family-chart-line" data-series=${t.id} data-emphasis=${a}
            d=${e.line} style=${`stroke:${n}`}></path>`)}
      `}),U=e.series.find(({series:t})=>"secondary"===t.axis)?.series,O=t.axes.secondary?.color??(U?Ye(U):void 0);return W`<div class="family-chart-body" ${At(this.bodyRef(a))}>
      <svg
        class="family-chart"
        data-chart-id=${a}
        viewBox=${`0 0 ${o} ${l}`}
        role="slider"
        tabindex="0"
        aria-label=${t.label}
        aria-valuemin="0"
        aria-valuemax=${Math.max(0,p.length-1)}
        aria-valuenow=${c?.index??0}
        aria-valuetext=${c&&t.valueText?t.valueText(c):m}
        @keydown=${t=>{if(g(t),!c)return;const e=function(t,e,r){if("Escape"===t)return"now";if(r<=0)return;const i=Math.max(1,Math.round(r/8)),a=Qt(e,0,r-1);let n;switch(t){case"ArrowLeft":case"ArrowDown":n=a-1;break;case"ArrowRight":case"ArrowUp":n=a+1;break;case"PageDown":n=a-i;break;case"PageUp":n=a+i;break;case"Home":n=0;break;case"End":n=r-1;break;default:return}return Qt(n,0,r-1)}(t.key,c.index,p.length);void 0!==e&&("now"===e&&c.followsNow||(t.preventDefault(),this.select(r,"now"===e?void 0:p[e].t)))}}
        @keyup=${g}
        @pointerdown=${t=>{t.stopPropagation(),this.dragging.add(a);try{t.currentTarget.setPointerCapture(t.pointerId)}catch{}"touch"!==t.pointerType&&t.preventDefault(),u(t)}}
        @pointermove=${e=>{const r=this.dragging.has(a);("mouse"===e.pointerType&&"press"!==t.selectOn||r)&&("touch"!==e.pointerType&&e.preventDefault(),u(e,!r))}}
        @pointerup=${y}
        @pointercancel=${y}
        @pointerleave=${t=>{y(t),"mouse"===t.pointerType&&this.preview(r,void 0)}}
        @click=${t=>t.stopPropagation()}
      >
        <title>${m}</title>
        <desc>${z}</desc>
        <defs>${[...x,...$]}</defs>
        ${[...w,...e.gridY.map(t=>B`<line class="family-chart-grid" x1=${n.left} x2=${n.right} y1=${t} y2=${t}></line>`)]}
        ${e.ticks.map(t=>B`<line class="family-chart-time-line" x1=${t.x} x2=${t.x} y1=${n.top} y2=${n.bottom}></line>`)}
        ${[...P,...C,...N,...E,...F]}
        ${e.now?B`<line class="family-chart-now" x1=${e.now.x} x2=${e.now.x} y1=${n.top} y2=${n.bottom}></line>`:V}
        ${e.extremes.map(t=>B`<text class="family-chart-extreme" x=${t.x} y=${t.y}>${t.text}</text>`)}
        ${c?B`<line class="family-chart-cursor" x1=${c.x} x2=${c.x} y1=${n.top} y2=${n.bottom}></line>
            ${c.values.map(t=>void 0===t.y?V:B`<g class="family-chart-dot" data-series=${t.series.id} transform=${`translate(${c.x.toFixed(2)} ${t.y.toFixed(2)})`}>
                    <circle class="family-chart-dot-halo" r="8.5"></circle>
                    <circle class="family-chart-dot-ring" r="7"></circle>
                    <circle class="family-chart-dot-core" r="3.5"></circle>
                  </g>`)}`:V}
        ${e.axisLabels.primary.map(e=>B`<text class="family-chart-axis" x=${o-2} y=${e.y}
            style=${t.axes.primary.color?`fill:${t.axes.primary.color}`:V}>${e.text}</text>`)}
        ${(e.axisLabels.secondary??[]).map(t=>B`<text class="family-chart-axis family-chart-axis-left" x="2" y=${t.y}
            style=${O?`fill:${O}`:V}>${t.text}</text>`)}
        ${e.ticks.map(t=>B`<text class=${"family-chart-time"+("start"===t.anchor?" family-chart-time-start":"end"===t.anchor?" family-chart-time-end":"")}
            x=${t.x} y=${s-6}>${t.text}</text>`)}
      </svg>
    </div>`}}function Ze(t){return W`<span class="family-chart-readout-period" data-lane=${t.laneId} data-kind=${t.kind} data-tone=${t.tone??V}><i
    class=${"marker"===t.kind?"family-chart-lane-marker-swatch":"family-chart-period-swatch"}
    style=${"marker"===t.kind?V:`background:${qe(t.tone,t.color)}`}></i>${t.text}</span>`}function Ye(t){return t.color||("secondary"===t.emphasis?"var(--family-chart-series-2, var(--secondary-text-color))":Se(t))}const Je=6;const Ke=o`
  .family-chart-frame {
    position: relative;
    display: grid;
    gap: 5px;
    width: 100%;
    min-width: 0;
    box-sizing: border-box;
    padding: 7px 8px 6px;
    border-radius: var(--family-chart-radius, var(--tile-border-radius, 12px));
    background: var(
      --family-chart-background,
      var(--family-tile, color-mix(in srgb, var(--card-background-color, #fff) 91%, var(--primary-text-color, #212121)))
    );
    color: var(--secondary-text-color);
    overflow: hidden;
  }
  /* On a narrow card the readout moves to its own row instead of squeezing the title. */
  .family-chart-head {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: start;
    gap: 4px 8px;
    min-width: 0;
    min-height: 18px;
  }
  /* The title may hold a launcher button: it wraps rather than truncating, and nothing
     clips a focus ring. */
  .family-chart-title {
    min-width: 0;
    max-width: 100%;
    overflow-wrap: anywhere;
    color: var(--primary-text-color);
    font-size: 12px;
    font-weight: 700;
    line-height: 1.2;
  }
  .family-chart-readout {
    flex: 0 1 auto;
    display: inline-flex;
    flex-wrap: wrap;
    align-items: baseline;
    justify-content: flex-end;
    gap: 4px 8px;
    max-width: 100%;
    min-width: 0;
    margin-inline-start: auto;
    color: var(--secondary-text-color);
    font-size: 12px;
    font-weight: 500;
    line-height: 1.4;
    text-align: right;
  }
  .family-chart-readout span {
    min-width: 0;
    max-width: 100%;
    overflow-wrap: anywhere;
  }
  .family-chart-readout strong {
    flex-shrink: 0;
    color: var(--primary-text-color);
    font-size: 14px;
    font-weight: 600;
    line-height: 1;
    white-space: nowrap;
    font-variant-numeric: tabular-nums;
  }
  .family-chart-readout .family-chart-no-value {
    color: var(--secondary-text-color);
  }
  .family-chart-legend {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 4px 12px;
    color: var(--secondary-text-color);
    font-size: 11px;
    line-height: 1.4;
  }
  .family-chart-legend span {
    display: inline-flex;
    align-items: center;
    gap: 5px;
  }
  .family-chart-legend i {
    display: inline-block;
    width: 14px;
    height: 3px;
    border-radius: 999px;
  }
  .family-chart-legend i.family-chart-period-swatch,
  .family-chart-legend i.family-chart-band-swatch,
  .family-chart-readout-period .family-chart-period-swatch {
    flex: none;
    display: inline-block;
    box-sizing: border-box;
    width: 12px;
    height: 8px;
    border-radius: 4px;
    border: 1px solid ${n(Be)};
  }
  /* A done period is slimmer than the others, in the lanes and in its swatch. */
  .family-chart-legend [data-period="done"] i.family-chart-period-swatch,
  .family-chart-readout-period[data-tone="done"] .family-chart-period-swatch {
    height: 5px;
    border-radius: 2.5px;
  }
  .family-chart-legend i.family-chart-band-swatch {
    border-radius: 2px;
    border-color: var(--family-chart-grid, color-mix(in srgb, var(--primary-text-color) 13%, transparent));
  }
  .family-chart-readout-period .family-chart-lane-marker-swatch {
    flex: none;
    display: inline-block;
    width: 2px;
    height: 10px;
    border-radius: 1px;
    background: var(--family-chart-lane-marker, var(--primary-text-color));
  }
  /* Swatches carry the meaning of a tone: keep their paint in forced colours and in print. */
  .family-chart-legend i,
  .family-chart-period-swatch,
  .family-chart-band-swatch,
  .family-chart-lane-marker-swatch {
    forced-color-adjust: none;
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }
  .family-chart-readout .family-chart-readout-period {
    display: inline-flex;
    align-items: center;
    gap: 5px;
  }
  /* A missing value that keeps the width of a value (charts with lanes): the hidden text under
     the dash sizes it, and the dash comes first so the baseline is its own. */
  .family-chart-readout .family-chart-no-value-sized {
    display: inline-grid;
    justify-items: end;
  }
  .family-chart-value-sizer {
    display: block;
    height: 0;
    overflow: hidden;
    visibility: hidden;
    font-style: normal;
  }
  .family-chart-no-value-sized b {
    font-weight: inherit;
  }
  /* The period line under a chart with lanes: always one line of the same height, so the
     frame does not move while the selection passes over periods. */
  .family-chart-periods {
    box-sizing: border-box;
    height: 18px;
    min-width: 0;
    overflow: hidden;
    color: var(--secondary-text-color);
    font-size: 12px;
    font-weight: 500;
    line-height: 18px;
    white-space: nowrap;
    text-overflow: ellipsis;
  }
  .family-chart-periods .family-chart-readout-period + .family-chart-readout-period::before {
    content: "·";
    margin: 0 6px;
  }
  .family-chart-periods .family-chart-period-swatch,
  .family-chart-periods .family-chart-lane-marker-swatch {
    margin-inline-end: 5px;
    vertical-align: -0.5px;
  }
  .family-chart-periods .family-chart-lane-marker-swatch {
    vertical-align: -1.5px;
  }
  .family-chart-legend .family-chart-gap-note {
    margin-inline-start: auto;
    opacity: 0.75;
  }
  .family-chart-body {
    position: relative;
    width: 100%;
    min-width: 0;
  }
  .family-chart-empty {
    display: grid;
    align-content: center;
  }
  .family-chart {
    display: block;
    width: 100%;
    height: auto;
    min-width: 0;
    /* Marks are pinned inside the plot by the layout; this only lets the selection dot's
       halo pass the 8px edge margin. */
    overflow: visible;
    touch-action: pan-y;
    user-select: none;
    -webkit-user-select: none;
    -webkit-tap-highlight-color: transparent;
  }
  @media (hover: hover) {
    .family-chart {
      cursor: pointer;
    }
  }
  .family-chart:focus {
    outline: none;
  }
  .family-chart:focus-visible {
    outline: 3px solid var(--primary-color);
    outline-offset: -3px;
    border-radius: 8px;
  }
  .family-chart text {
    fill: var(--family-chart-text, var(--secondary-text-color));
    font-family: var(--family-font);
    font-size: 11px;
    font-weight: 600;
    text-anchor: middle;
    dominant-baseline: middle;
    pointer-events: none;
    user-select: none;
    -webkit-user-select: none;
  }
  .family-chart .family-chart-axis {
    text-anchor: end;
  }
  .family-chart .family-chart-axis-left {
    text-anchor: start;
  }
  .family-chart .family-chart-time-start {
    text-anchor: start;
  }
  .family-chart .family-chart-time-end {
    text-anchor: end;
  }
  .family-chart .family-chart-extreme {
    fill: var(--primary-text-color);
    font-weight: 700;
  }
  .family-chart-grid,
  .family-chart-time-line {
    stroke: var(--family-chart-grid, color-mix(in srgb, var(--primary-text-color) 13%, transparent));
    stroke-width: 1;
    vector-effect: non-scaling-stroke;
  }
  .family-chart-time-line {
    stroke-dasharray: 3 3;
  }
  .family-chart-area {
    stroke: none;
  }
  .family-chart-shadow,
  .family-chart-line {
    fill: none;
    stroke-linecap: round;
    stroke-linejoin: round;
    vector-effect: non-scaling-stroke;
  }
  .family-chart-shadow {
    stroke: var(--family-chart-shadow, rgba(0, 0, 0, 0.24));
    stroke-width: 7;
  }
  .family-chart-line {
    stroke-width: 4;
  }
  .family-chart-line[data-emphasis="secondary"] {
    stroke-width: 2;
    opacity: 0.9;
  }
  .family-chart-bar {
    opacity: 0.95;
    transition: opacity 120ms ease;
  }
  .family-chart-bar.selected {
    opacity: 1;
    stroke: color-mix(in srgb, var(--primary-text-color) 72%, transparent);
    stroke-width: 1;
    vector-effect: non-scaling-stroke;
  }
  .family-chart-now {
    stroke: var(--family-chart-now, var(--family-active, var(--primary-color)));
    stroke-width: 1.5;
    opacity: 0.62;
    vector-effect: non-scaling-stroke;
  }
  .family-chart-cursor {
    stroke: color-mix(in srgb, var(--primary-text-color) 36%, transparent);
    stroke-width: 1;
    vector-effect: non-scaling-stroke;
  }
  /* Bands: time ranges without data yet. Hatched by default so they do not read as a value. */
  .family-chart-band {
    stroke: none;
    pointer-events: none;
  }
  .family-chart-band[data-pattern="tint"] {
    fill: ${n(We)};
    opacity: 0.55;
  }
  .family-chart-band-line {
    stroke: ${n(We)};
    stroke-width: 1.5;
  }
  .family-chart .family-chart-band-label,
  .family-chart .family-chart-lane-label,
  .family-chart .family-chart-marker-label {
    text-anchor: start;
  }
  .family-chart .family-chart-marker-label-end {
    text-anchor: end;
  }
  .family-chart-marker {
    stroke: ${n("var(--family-chart-marker, color-mix(in srgb, var(--primary-text-color) 55%, transparent))")};
    stroke-width: 1.5;
    vector-effect: non-scaling-stroke;
  }
  .family-chart-marker-dash {
    stroke-dasharray: 3 3;
  }
  /* Lanes: rows of periods under the plot, flat fills on a quiet outlined track. */
  .family-chart-lane-track {
    fill: none;
    stroke: var(--family-chart-grid, color-mix(in srgb, var(--primary-text-color) 13%, transparent));
    stroke-width: 1;
    vector-effect: non-scaling-stroke;
  }
  /* Text anchors are laid out left to right, also inside a right-to-left document. */
  svg.family-chart {
    direction: ltr;
  }
  /* Every period has an outline that holds 3:1 against the chart background in light and dark
     themes, so a pale tone is still a visible shape. */
  .family-chart-period {
    fill: ${n(Pe("planned"))};
    stroke: ${n(Be)};
    stroke-width: 1;
    vector-effect: non-scaling-stroke;
  }
  .family-chart-period[data-tone="active"] {
    fill: ${n(Pe("active"))};
    animation: family-chart-period-pulse var(--family-chart-period-active-duration, 2.4s) ease-in-out infinite;
  }
  .family-chart-period[data-tone="done"] {
    fill: ${n(Pe("done"))};
  }
  .family-chart-period[data-tone="extra"] {
    fill: ${n(Pe("extra"))};
  }
  .family-chart-period[data-tone="warning"] {
    fill: ${n(Pe("warning"))};
  }
  .family-chart-period[data-tone="muted"] {
    fill: ${n(Pe("muted"))};
  }
  .family-chart-period-hatch {
    stroke: none;
    pointer-events: none;
  }
  .family-chart-period-hatch-line {
    stroke: ${n(Ge)};
    stroke-width: 1;
  }
  .family-chart-period-bars-line {
    stroke-width: 1.5;
  }
  .family-chart-lane-marker {
    stroke: var(--family-chart-lane-marker, var(--primary-text-color));
    stroke-width: 2;
    stroke-linecap: round;
    vector-effect: non-scaling-stroke;
  }
  .family-chart-lane[data-muted] .family-chart-lane-label,
  .family-chart-lane[data-muted] .family-chart-lane-marker {
    opacity: 0.6;
  }
  @keyframes family-chart-period-pulse {
    0%,
    100% {
      opacity: 1;
    }
    50% {
      opacity: 0.55;
    }
  }
  .family-chart-dot {
    pointer-events: none;
  }
  .family-chart-dot-halo {
    fill: none;
    stroke: color-mix(in srgb, var(--primary-text-color) 18%, transparent);
    stroke-width: 2;
  }
  .family-chart-dot-ring {
    fill: color-mix(in srgb, var(--family-surface, var(--card-background-color, #000)) 60%, transparent);
    stroke: color-mix(in srgb, var(--primary-text-color) 54%, transparent);
    stroke-width: 1;
  }
  .family-chart-dot-core {
    fill: var(--primary-text-color);
    stroke: color-mix(in srgb, var(--family-surface, var(--card-background-color, #000)) 40%, transparent);
    stroke-width: 1;
  }
  .family-chart-skeleton {
    border-radius: 10px;
    background: linear-gradient(
      100deg,
      color-mix(in srgb, var(--primary-text-color) 4%, transparent) 30%,
      color-mix(in srgb, var(--primary-text-color) 8%, transparent) 50%,
      color-mix(in srgb, var(--primary-text-color) 4%, transparent) 70%
    );
    background-size: 200% 100%;
    animation: family-chart-shimmer 1.6s ease-in-out infinite;
  }
  @keyframes family-chart-shimmer {
    0% {
      background-position: 130% 0;
    }
    100% {
      background-position: -30% 0;
    }
  }
  @media (prefers-reduced-motion: reduce) {
    .family-chart-bar {
      transition: none;
    }
    .family-chart-period[data-tone="active"] {
      animation: none;
    }
    .family-chart-skeleton {
      animation: none;
      background: color-mix(in srgb, var(--primary-text-color) 6%, transparent);
    }
  }
`,Xe="sensor.real_electricity_price_hourly_prices_yesterday",Qe="sensor.real_electricity_price_hourly_prices_today",tr="sensor.real_electricity_price_hourly_prices_tomorrow",er="sensor.real_electricity_price_current_price",rr="number.real_electricity_price_acceptable_price",ir="€/kWh",ar=36e5,nr=[6,8,12,16,24,48],or={fill_color:["rgba(56, 199, 243, 0.18)"],marker_color:["#38c7f3"],grid_color:["rgba(255, 255, 255, 0.14)","var(--divider-color, rgba(127, 127, 127, 0.25))"],chart_background:["rgba(33, 52, 62, 0.88)","color-mix(in srgb, var(--card-background-color, #303446) 94%, var(--primary-color, #c39ce3))"]};function sr(t,e,r){const i=Number(t);if(Number.isFinite(i))return Math.max(e,Math.min(r,i))}function lr(t){if("number"==typeof t&&Number.isFinite(t))return t;if("string"==typeof t){const e=Number(t);if(Number.isFinite(e))return e;const r=new Date(t).getTime();if(Number.isFinite(r))return r}}function cr(...t){for(const e of t){if(null==e||""===e)continue;const t=Number(e);if(Number.isFinite(t))return t}}function dr(t){const e=t?.attributes?.hourly_prices;return Array.isArray(e)?e.reduce((t,e)=>{const r=e,i=Array.isArray(r)?lr(r[0]):lr(r.start_time)??lr(r.x),a=Array.isArray(r)?cr(r[1]):cr(r.actual_price,r.price,r.y,r.nord_pool_price);return void 0===i||void 0===a||t.push({timestamp:i,value:a,sourceTimestamp:i}),t},[]).sort((t,e)=>t.timestamp-e.timestamp):[]}function hr(t){return"line"===(t.chart_type||t.graph_type)?"line":"bar"}function pr(t){return"click"===t.selector_mode?"click":"hover"}function mr(t,e){const r=t[e],i="string"==typeof r?r.trim():"",a=t=>t.replace(/\s+/g,"").toLowerCase();if(i&&!or[e].some(t=>a(t)===a(i)))return i}function fr(t){return sr(t.height,120,360)||190}function ur(t){return Math.round(sr(t.horizontal_lines,2,9)||5)}function yr(t){return Math.round(sr(t.price_decimals,0,6)??4)}function gr(t){return Math.round(sr(t.axis_decimals,0,4)??2)}function xr(t){return t.unit||ir}function vr(t){return xr(t).split("/")[0].trim()||void 0}function br(t,e,r){return new Intl.DateTimeFormat("en-US",{...r,timeZone:e}).formatToParts(new Date(t)).reduce((t,e)=>("literal"!==e.type&&(t[e.type]=e.value),t),{})}function $r(t,e){const r=br(t,e,{year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",second:"2-digit",hourCycle:"h23"}),i=Number(r.year),a=Number(r.month),n=Number(r.day),o=Number(r.hour),s=Number(r.minute),l=Number(r.second);return[i,a,n,o,s,l].every(Number.isFinite)?Date.UTC(i,a-1,n,o,s,l)-t:0}function wr(t){const e=function(t){return Ot(t)}(t);if(e)try{const t=br(Date.now(),e,{year:"numeric",month:"2-digit",day:"2-digit"}),r=Number(t.year),i=Number(t.month),a=Number(t.day);if(![r,i,a].every(Number.isFinite))return;const n=Date.UTC(r,i-1,a,0,0,0,0),o=$r(n,e);return n-$r(n-o,e)}catch{return}}function _r(t){const e={yesterday_entity:Xe,today_entity:Qe,tomorrow_entity:tr,current_price_entity:er,cheap_price_entity:rr,chart_type:"bar",selector_mode:"hover",height:190,horizontal_lines:5,price_decimals:4,axis_decimals:2,unit:ir,show_current_marker:!0,show_extremes:!0,show_stats:!0,card_background:"var(--ha-card-background, var(--card-background-color, #1f1f1f))",...t};for(const t of Object.keys(or)){const r=mr(e,t);r?e[t]=r:delete e[t]}return e}class kr extends ct{constructor(){super(...arguments),this._charts=new Ve(this)}static async getConfigElement(){return await customElements.whenDefined("real-electricity-price-card-editor"),document.createElement("real-electricity-price-card-editor")}static getStubConfig(){return{type:"custom:real-electricity-price-card",yesterday_entity:Xe,today_entity:Qe,tomorrow_entity:tr,current_price_entity:er,chart_type:"bar"}}setConfig(t){this._config=_r(t||{})}getCardSize(){const t=fr(this._config||{});return Math.max(3,Math.ceil((t+150)/50))}render(){if(!this._config)return W``;const t=_r(this._config),e=function(t){const e=new Date;e.setHours(0,0,0,0);const r=wr(t)??e.getTime();return{start:r,end:r+1728e5}}(this.hass),r=function(t,e,r){const i=e.yesterday_entity||Xe,a=e.today_entity||Qe,n=e.tomorrow_entity||tr,o=t?.states[i],s=t?.states[a],l=t?.states[n],c=[...dr(o),...dr(s),...dr(l)].reduce((t,e)=>(e.timestamp>=r.start&&e.timestamp<r.end&&t.set(e.timestamp,e),t),new Map),d=[s?void 0:a,l?void 0:n].filter(t=>Boolean(t));return{points:[...c.values()].sort((t,e)=>t.timestamp-e.timestamp),moreInfoEntityId:s?a:l?n:void 0,missingEntityIds:d}}(this.hass,t,e);if(!r.points.length)return this._renderUnavailable(r.missingEntityIds);const i="string"==typeof t.name?t.name.trim():"",a=r.points,n=a.reduce((t,e)=>e.value<t.value?e:t,a[0]),o=a.reduce((t,e)=>e.value>t.value?e:t,a[0]),s=function(t,e){const r=e.current_price_entity||er,i=t?.states[r]?.state,a=Number(i);return Number.isFinite(a)?a:void 0}(this.hass,t),l=r.moreInfoEntityId||t.current_price_entity||er,c=this._renderChart(t,a,e);return W`
      <ha-card class="price-card" style=${this._cardStyle(t)}>
        <div class="price-content">
          ${i?W`
            <div class="price-head">
              <button type="button" class="price-title family-title" aria-haspopup="dialog" aria-label=${`${i}: details`} title="Details" @click=${()=>this._openMoreInfo(l)}>
                <span>${i}</span>
                <ha-icon .icon=${pt} aria-hidden="true"></ha-icon>
              </button>
            </div>
          `:V}

          ${!1===t.show_stats?V:this._renderStats(t,a,n,o,s)}

          ${c}
        </div>
      </ha-card>
    `}_cardStyle(t){return[`--rep-card-bg:${t.card_background}`,t.chart_background&&`--family-chart-background:${t.chart_background}`,t.grid_color&&`--family-chart-grid:${t.grid_color}`,t.marker_color&&`--family-chart-now:${t.marker_color}`].filter(Boolean).join(";")}_renderUnavailable(t){const e=t.length>=2,r=t.length?` Missing: ${t.join(", ")}`:"";return W`
      <ha-card class="price-card">
        <div class="price-content">
          ${Ft(e?{tone:"error",title:"Price entities not found",message:r.trim()}:{tone:"neutral",title:Pt,message:`No hourly prices are available yet.${r}`})}
        </div>
      </ha-card>
    `}_renderStats(t,e,r,i,a){return W`
      <div class="price-stats family-telemetry">
        ${this._renderStat("Now",a,t)}
        ${this._renderStat("Low",r.value,t)}
        ${this._renderStat("Average",function(t){if(t.length)return t.reduce((t,e)=>t+e.value,0)/t.length}(e),t)}
        ${this._renderStat("High",i.value,t)}
      </div>
    `}_renderStat(t,e,r){return W`
      <div class="price-stat family-telemetry-cell">
        <span class="family-telemetry-label">${t}</span>
        ${function(t){return void 0!==Lt(t)}(e)?W`<span class="family-telemetry-value">${jt(this.hass,e,{digits:yr(r)})} <span class="price-unit">${xr(r)}</span></span>`:W`<span class="family-telemetry-value family-unavailable">${Pt}</span>`}
      </div>
    `}_renderChart(t,e,r){const i=Date.now(),a=function(t,e){const r=Number(e.cheap_threshold);if(Number.isFinite(r))return r;const i=e.cheap_price_entity||rr;return cr(t?.states[i]?.state)}(this.hass,t),n=e.map(t=>({t:t.timestamp,v:t.value,data:t})),o=this._charts.render({id:"price",label:"Electricity price interval",description:`${n.length} available hourly electricity price points in a fixed 48-hour chart window.`,series:[{id:"price",label:"Price",kind:hr(t),curve:"step",intervalMs:ar,points:n,colorAt:e=>function(t,e,r,i){const a=t.sourceTimestamp??t.timestamp,n=i>=a&&i<a+ar,o=a+ar<=i,s=void 0!==r&&t.value<=r;return n&&s?e.cheap_current_color||"#22c55e":n?e.current_hour_color||"#3b82f6":o&&s?e.cheap_past_color||"#bbf7d0":o?e.past_color||"#bfdbfe":s?e.cheap_color||"#86efac":e.future_color||"#93c5fd"}(e.data,t,a,i),areaColor:t.fill_color,extremes:!1!==t.show_extremes,format:e=>function(t,e,r){return jt(t,e,{digits:yr(r),unit:xr(r)})}(this.hass,e,t)}],domain:r,height:fr(t),lines:ur(t),axes:{primary:{min:cr(t.min),max:cr(t.max),includeZero:!0,decimals:gr(t),format:(e,r)=>function(t,e,r,i){return jt(t,e,{digits:Math.max(gr(i),se(r)),unit:vr(i)})}(this.hass,e,r.step,t)}},hass:this.hass,timeLabel:t=>function(t,e){return Gt(t,e,{year:!1})}(this.hass,t),tickStepsMs:nr.map(t=>t*ar),now:i,nowMarker:!1!==t.show_current_marker,selectOn:"click"===pr(t)?"press":"hover"});return function(t){const e=null!=t.title&&t.title!==V&&""!==t.title,r=null!=t.readout&&t.readout!==V;return W`<div class="family-chart-frame ${t.className||""}">
    ${e||r?W`<div class="family-chart-head">
          ${e?W`<div class="family-chart-title">${t.title}</div>`:V}
          ${r?t.readout:V}
        </div>`:V}
    ${t.legend??V}
    ${t.above??V}
    ${null==t.below||t.below===V?t.body:[t.body,t.below]}
  </div>`}({readout:o.readout,body:o.svg})}_openMoreInfo(t){t&&function(t,e){t.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:e},bubbles:!0,composed:!0}))}(this,t)}}kr.properties={hass:{attribute:!1},_config:{state:!0}},kr.styles=[ht,mt,Tt,ft,ut,Ke,o`
    :host {
      display: block;
      color: var(--primary-text-color);
    }

    ha-card.price-card {
      overflow: hidden;
      border-radius: var(--family-radius);
      background: var(--rep-card-bg);
      box-shadow: var(--ha-card-box-shadow, none);
    }

    .price-content {
      padding: var(--tile-padding-large);
      border-radius: inherit;
      box-sizing: border-box;
    }

    .price-head {
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: 16px;
      margin-bottom: var(--tile-gap);
    }

    .price-title {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      max-width: 100%;
      padding: 0;
      border: 0;
      background: transparent;
      color: var(--primary-text-color);
      font-family: inherit;
      min-height: 44px;
      text-align: left;
      cursor: pointer;
    }

    .price-title span { min-width: 0; overflow-wrap: anywhere; }
    .price-title ha-icon { width: 22px; height: 22px; --mdc-icon-size: 22px; flex: 0 0 22px; color: var(--secondary-text-color); }

    .price-title:focus {
      outline: none;
    }

    .price-title:focus-visible {
      outline: 3px solid var(--primary-color);
      outline-offset: 3px;
      border-radius: 4px;
    }

    .price-stats {
      --family-telemetry-columns: 4;
      margin-bottom: var(--tile-gap);
      border-radius: var(--tile-border-radius);
      background: var(--family-tile);
    }

    .price-unit {
      color: var(--secondary-text-color);
      font-size: 11px;
      font-weight: 500;
      white-space: nowrap;
    }

    .price-card { container-type:inline-size; }
    .price-stat .family-telemetry-value { line-height:1.4; }
    @media (prefers-reduced-motion:reduce) { *,*::before,*::after { animation:none!important;transition:none!important; } }
    @container (max-width: 480px) {
      .price-content {
        padding: var(--tile-padding-large);
      }

      .price-head {
        gap: 10px;
      }

      .price-title {
        max-width: 64%;
      }

      .price-stats {
        --family-telemetry-columns: 2;
      }

      .price-stat:nth-child(2n) {
        border-inline-end: 0;
      }
    }
  `];class Mr extends ct{constructor(){super(...arguments),this._config=kr.getStubConfig()}setConfig(t){this._config=_r(t||{})}render(){const t=_r(this._config);return W`
      <div class="editor">
        ${this._textField("Name (optional)","name",t.name||"")}
        ${this._textField("Yesterday Prices Entity","yesterday_entity",t.yesterday_entity||Xe)}
        <div class="grid">
          ${this._textField("Today Prices Entity","today_entity",t.today_entity||Qe)}
          ${this._textField("Tomorrow Prices Entity","tomorrow_entity",t.tomorrow_entity||tr)}
        </div>
        ${this._textField("Current Price Entity","current_price_entity",t.current_price_entity||er)}
        ${this._textField("Acceptable Price Entity","cheap_price_entity",t.cheap_price_entity||rr)}
        <label>
          <span>Chart Type</span>
          <select .value=${hr(t)} @change=${t=>this._setValue("chart_type",t.target.value)}>
            <option value="bar">Bars</option>
            <option value="line">Step line</option>
          </select>
        </label>
        <label>
          <span>Selector Mode</span>
          <select .value=${pr(t)} @change=${t=>this._setValue("selector_mode",t.target.value)}>
            <option value="hover">Hover</option>
            <option value="click">Click / tap</option>
          </select>
        </label>
        <div class="grid">
          ${this._numberField("Height","height",fr(t),120,360)}
          ${this._numberField("Horizontal Lines","horizontal_lines",ur(t),2,9)}
          ${this._numberField("Price Decimals","price_decimals",yr(t),0,6)}
          ${this._numberField("Axis Decimals","axis_decimals",gr(t),0,4)}
        </div>
        ${this._textField("Unit","unit",t.unit||ir)}
        <div class="grid">
          ${this._numberField("Y Min","min",t.min??"",void 0,void 0,!0)}
          ${this._numberField("Y Max","max",t.max??"",void 0,void 0,!0)}
          ${this._numberField("Cheap Threshold","cheap_threshold",t.cheap_threshold??"",void 0,void 0,!0)}
        </div>
        <div class="toggles">
          ${this._checkbox("Current Marker","show_current_marker",!1!==t.show_current_marker)}
          ${this._checkbox("Extremes","show_extremes",!1!==t.show_extremes)}
          ${this._checkbox("Stats","show_stats",!1!==t.show_stats)}
        </div>
        <h3>Color Overrides</h3>
        <div class="grid">
          ${this._colorField("Past","past_color",t.past_color||"#bfdbfe")}
          ${this._colorField("Current Hour","current_hour_color",t.current_hour_color||"#3b82f6")}
          ${this._colorField("Future","future_color",t.future_color||"#93c5fd")}
          ${this._colorField("Cheap Past","cheap_past_color",t.cheap_past_color||"#bbf7d0")}
          ${this._colorField("Cheap","cheap_color",t.cheap_color||"#86efac")}
          ${this._colorField("Cheap Current","cheap_current_color",t.cheap_current_color||"#22c55e")}
        </div>
        ${this._textField("Area Fill Color","fill_color",t.fill_color||"","Follows price colours")}
        ${this._textField("Marker Color","marker_color",t.marker_color||"","Follows theme")}
        ${this._textField("Grid Color","grid_color",t.grid_color||"","Follows theme")}
        ${this._textField("Chart Background","chart_background",t.chart_background||"","Follows theme")}
      </div>
    `}_textField(t,e,r,i){return W`
      <label>
        <span>${t}</span>
        <input
          type="text"
          placeholder=${i??V}
          .value=${String(r??"")}
          @input=${t=>this._setValue(e,t.target.value||void 0)}
        />
      </label>
    `}_numberField(t,e,r,i,a,n=!1){return W`
      <label>
        <span>${t}</span>
        <input
          type="number"
          min=${i??V}
          max=${a??V}
          .value=${String(r??"")}
          @input=${t=>{const r=t.target.value,i=Number(r);this._setValue(e,n&&""===r?void 0:Number.isFinite(i)?i:void 0)}}
        />
      </label>
    `}_colorField(t,e,r){return W`
      <label>
        <span>${t}</span>
        <input
          type="color"
          .value=${r}
          @input=${t=>this._setValue(e,t.target.value)}
        />
      </label>
    `}_checkbox(t,e,r){return W`
      <label class="checkbox">
        <input
          type="checkbox"
          .checked=${r}
          @change=${t=>this._setValue(e,t.target.checked)}
        />
        <span>${t}</span>
      </label>
    `}_setValue(t,e){const r={...this._config};var i,a;void 0===e||""===e?delete r[t]:r[t]=e,this._config=r,i="config-changed",a={config:r},this.dispatchEvent(new CustomEvent(i,{detail:a,bubbles:!0,composed:!0}))}}Mr.properties={hass:{attribute:!1},_config:{state:!0}},Mr.styles=o`
    :host {
      display: block;
    }

    .editor {
      display: grid;
      gap: 12px;
    }

    .grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 12px;
    }

    label {
      display: grid;
      gap: 5px;
      color: var(--primary-text-color);
      font-size: 12px;
      font-weight: 700;
    }

    input,
    select,
    textarea {
      width: 100%;
      box-sizing: border-box;
      border: 1px solid var(--divider-color, rgba(255, 255, 255, 0.16));
      border-radius: 8px;
      padding: 10px;
      background: var(--secondary-background-color, rgba(255, 255, 255, 0.04));
      color: var(--primary-text-color);
      font: inherit;
      /* 16px keeps iOS from zooming the dashboard when a field is focused. */
      font-size: 16px;
      font-weight: 500;
    }

    input[type="color"] {
      height: 42px;
      padding: 4px;
    }

    textarea {
      min-height: 96px;
      font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
    }

    h3 {
      margin: 8px 0 0;
      font-size: 14px;
    }

    .toggles {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 8px 12px;
    }

    .checkbox {
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .checkbox input {
      width: auto;
    }
  `,customElements.get("real-electricity-price-card")||customElements.define("real-electricity-price-card",kr),customElements.get("real-electricity-price-card-editor")||customElements.define("real-electricity-price-card-editor",Mr),window.customCards=window.customCards||[],window.customCards.push({type:"real-electricity-price-card",name:"Real Electricity Price Card",description:"Interactive electricity price chart for real-electricity-price",preview:!1,version:"0.4.0"});
