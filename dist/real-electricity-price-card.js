/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const t=globalThis,e=t.ShadowRoot&&(void 0===t.ShadyCSS||t.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,i=Symbol(),a=new WeakMap;let r=class{constructor(t,e,a){if(this._$cssResult$=!0,a!==i)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o;const i=this.t;if(e&&void 0===t){const e=void 0!==i&&1===i.length;e&&(t=a.get(i)),void 0===t&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),e&&a.set(i,t))}return t}toString(){return this.cssText}};const n=t=>new r("string"==typeof t?t:t+"",void 0,i),o=(t,...e)=>{const a=1===t.length?t[0]:e.reduce((e,i,a)=>e+(t=>{if(!0===t._$cssResult$)return t.cssText;if("number"==typeof t)return t;throw Error("Value passed to 'css' function must be a 'css' function result: "+t+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+t[a+1],t[0]);return new r(a,t,i)},s=e?t=>t:t=>t instanceof CSSStyleSheet?(t=>{let e="";for(const i of t.cssRules)e+=i.cssText;return n(e)})(t):t,{is:l,defineProperty:c,getOwnPropertyDescriptor:d,getOwnPropertyNames:h,getOwnPropertySymbols:m,getPrototypeOf:p}=Object,f=globalThis,u=f.trustedTypes,y=u?u.emptyScript:"",g=f.reactiveElementPolyfillSupport,v=(t,e)=>t,x={toAttribute(t,e){switch(e){case Boolean:t=t?y:null;break;case Object:case Array:t=null==t?t:JSON.stringify(t)}return t},fromAttribute(t,e){let i=t;switch(e){case Boolean:i=null!==t;break;case Number:i=null===t?null:Number(t);break;case Object:case Array:try{i=JSON.parse(t)}catch(t){i=null}}return i}},b=(t,e)=>!l(t,e),$={attribute:!0,type:String,converter:x,reflect:!1,useDefault:!1,hasChanged:b};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */Symbol.metadata??=Symbol("metadata"),f.litPropertyMetadata??=new WeakMap;let w=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=$){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){const i=Symbol(),a=this.getPropertyDescriptor(t,i,e);void 0!==a&&c(this.prototype,t,a)}}static getPropertyDescriptor(t,e,i){const{get:a,set:r}=d(this.prototype,t)??{get(){return this[e]},set(t){this[e]=t}};return{get:a,set(e){const n=a?.call(this);r?.call(this,e),this.requestUpdate(t,n,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??$}static _$Ei(){if(this.hasOwnProperty(v("elementProperties")))return;const t=p(this);t.finalize(),void 0!==t.l&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(v("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(v("properties"))){const t=this.properties,e=[...h(t),...m(t)];for(const i of e)this.createProperty(i,t[i])}const t=this[Symbol.metadata];if(null!==t){const e=litPropertyMetadata.get(t);if(void 0!==e)for(const[t,i]of e)this.elementProperties.set(t,i)}this._$Eh=new Map;for(const[t,e]of this.elementProperties){const i=this._$Eu(t,e);void 0!==i&&this._$Eh.set(i,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){const e=[];if(Array.isArray(t)){const i=new Set(t.flat(1/0).reverse());for(const t of i)e.unshift(s(t))}else void 0!==t&&e.push(s(t));return e}static _$Eu(t,e){const i=e.attribute;return!1===i?void 0:"string"==typeof i?i:"string"==typeof t?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),void 0!==this.renderRoot&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){const t=new Map,e=this.constructor.elementProperties;for(const i of e.keys())this.hasOwnProperty(i)&&(t.set(i,this[i]),delete this[i]);t.size>0&&(this._$Ep=t)}createRenderRoot(){const i=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return((i,a)=>{if(e)i.adoptedStyleSheets=a.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(const e of a){const a=document.createElement("style"),r=t.litNonce;void 0!==r&&a.setAttribute("nonce",r),a.textContent=e.cssText,i.appendChild(a)}})(i,this.constructor.elementStyles),i}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,i){this._$AK(t,i)}_$ET(t,e){const i=this.constructor.elementProperties.get(t),a=this.constructor._$Eu(t,i);if(void 0!==a&&!0===i.reflect){const r=(void 0!==i.converter?.toAttribute?i.converter:x).toAttribute(e,i.type);this._$Em=t,null==r?this.removeAttribute(a):this.setAttribute(a,r),this._$Em=null}}_$AK(t,e){const i=this.constructor,a=i._$Eh.get(t);if(void 0!==a&&this._$Em!==a){const t=i.getPropertyOptions(a),r="function"==typeof t.converter?{fromAttribute:t.converter}:void 0!==t.converter?.fromAttribute?t.converter:x;this._$Em=a;const n=r.fromAttribute(e,t.type);this[a]=n??this._$Ej?.get(a)??n,this._$Em=null}}requestUpdate(t,e,i,a=!1,r){if(void 0!==t){const n=this.constructor;if(!1===a&&(r=this[t]),i??=n.getPropertyOptions(t),!((i.hasChanged??b)(r,e)||i.useDefault&&i.reflect&&r===this._$Ej?.get(t)&&!this.hasAttribute(n._$Eu(t,i))))return;this.C(t,e,i)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(t,e,{useDefault:i,reflect:a,wrapped:r},n){i&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,n??e??this[t]),!0!==r||void 0!==n)||(this._$AL.has(t)||(this.hasUpdated||i||(e=void 0),this._$AL.set(t,e)),!0===a&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}const t=this.scheduleUpdate();return null!=t&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[t,e]of this._$Ep)this[t]=e;this._$Ep=void 0}const t=this.constructor.elementProperties;if(t.size>0)for(const[e,i]of t){const{wrapped:t}=i,a=this[e];!0!==t||this._$AL.has(e)||void 0===a||this.C(e,void 0,i,a)}}let t=!1;const e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(t=>t.hostUpdate?.()),this.update(e)):this._$EM()}catch(e){throw t=!1,this._$EM(),e}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(t){}firstUpdated(t){}};w.elementStyles=[],w.shadowRootOptions={mode:"open"},w[v("elementProperties")]=new Map,w[v("finalized")]=new Map,g?.({ReactiveElement:w}),(f.reactiveElementVersions??=[]).push("2.1.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const _=globalThis,k=t=>t,M=_.trustedTypes,A=M?M.createPolicy("lit-html",{createHTML:t=>t}):void 0,S="$lit$",C=`lit$${Math.random().toFixed(9).slice(2)}$`,E="?"+C,z=`<${E}>`,N=document,T=()=>N.createComment(""),F=t=>null===t||"object"!=typeof t&&"function"!=typeof t,P=Array.isArray,U="[ \t\n\f\r]",O=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,H=/-->/g,I=/>/g,L=RegExp(`>|${U}(?:([^\\s"'>=/]+)(${U}*=${U}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,"g"),D=/'/g,j=/"/g,R=/^(?:script|style|textarea|title)$/i,W=t=>(e,...i)=>({_$litType$:t,strings:e,values:i}),G=W(1),B=W(2),q=Symbol.for("lit-noChange"),V=Symbol.for("lit-nothing"),Z=new WeakMap,Y=N.createTreeWalker(N,129);function J(t,e){if(!P(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==A?A.createHTML(e):e}const K=(t,e)=>{const i=t.length-1,a=[];let r,n=2===e?"<svg>":3===e?"<math>":"",o=O;for(let e=0;e<i;e++){const i=t[e];let s,l,c=-1,d=0;for(;d<i.length&&(o.lastIndex=d,l=o.exec(i),null!==l);)d=o.lastIndex,o===O?"!--"===l[1]?o=H:void 0!==l[1]?o=I:void 0!==l[2]?(R.test(l[2])&&(r=RegExp("</"+l[2],"g")),o=L):void 0!==l[3]&&(o=L):o===L?">"===l[0]?(o=r??O,c=-1):void 0===l[1]?c=-2:(c=o.lastIndex-l[2].length,s=l[1],o=void 0===l[3]?L:'"'===l[3]?j:D):o===j||o===D?o=L:o===H||o===I?o=O:(o=L,r=void 0);const h=o===L&&t[e+1].startsWith("/>")?" ":"";n+=o===O?i+z:c>=0?(a.push(s),i.slice(0,c)+S+i.slice(c)+C+h):i+C+(-2===c?e:h)}return[J(t,n+(t[i]||"<?>")+(2===e?"</svg>":3===e?"</math>":"")),a]};class X{constructor({strings:t,_$litType$:e},i){let a;this.parts=[];let r=0,n=0;const o=t.length-1,s=this.parts,[l,c]=K(t,e);if(this.el=X.createElement(l,i),Y.currentNode=this.el.content,2===e||3===e){const t=this.el.content.firstChild;t.replaceWith(...t.childNodes)}for(;null!==(a=Y.nextNode())&&s.length<o;){if(1===a.nodeType){if(a.hasAttributes())for(const t of a.getAttributeNames())if(t.endsWith(S)){const e=c[n++],i=a.getAttribute(t).split(C),o=/([.?@])?(.*)/.exec(e);s.push({type:1,index:r,name:o[2],strings:i,ctor:"."===o[1]?at:"?"===o[1]?rt:"@"===o[1]?nt:it}),a.removeAttribute(t)}else t.startsWith(C)&&(s.push({type:6,index:r}),a.removeAttribute(t));if(R.test(a.tagName)){const t=a.textContent.split(C),e=t.length-1;if(e>0){a.textContent=M?M.emptyScript:"";for(let i=0;i<e;i++)a.append(t[i],T()),Y.nextNode(),s.push({type:2,index:++r});a.append(t[e],T())}}}else if(8===a.nodeType)if(a.data===E)s.push({type:2,index:r});else{let t=-1;for(;-1!==(t=a.data.indexOf(C,t+1));)s.push({type:7,index:r}),t+=C.length-1}r++}}static createElement(t,e){const i=N.createElement("template");return i.innerHTML=t,i}}function Q(t,e,i=t,a){if(e===q)return e;let r=void 0!==a?i._$Co?.[a]:i._$Cl;const n=F(e)?void 0:e._$litDirective$;return r?.constructor!==n&&(r?._$AO?.(!1),void 0===n?r=void 0:(r=new n(t),r._$AT(t,i,a)),void 0!==a?(i._$Co??=[])[a]=r:i._$Cl=r),void 0!==r&&(e=Q(t,r._$AS(t,e.values),r,a)),e}class tt{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){const{el:{content:e},parts:i}=this._$AD,a=(t?.creationScope??N).importNode(e,!0);Y.currentNode=a;let r=Y.nextNode(),n=0,o=0,s=i[0];for(;void 0!==s;){if(n===s.index){let e;2===s.type?e=new et(r,r.nextSibling,this,t):1===s.type?e=new s.ctor(r,s.name,s.strings,this,t):6===s.type&&(e=new ot(r,this,t)),this._$AV.push(e),s=i[++o]}n!==s?.index&&(r=Y.nextNode(),n++)}return Y.currentNode=N,a}p(t){let e=0;for(const i of this._$AV)void 0!==i&&(void 0!==i.strings?(i._$AI(t,i,e),e+=i.strings.length-2):i._$AI(t[e])),e++}}class et{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,e,i,a){this.type=2,this._$AH=V,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=i,this.options=a,this._$Cv=a?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode;const e=this._$AM;return void 0!==e&&11===t?.nodeType&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=Q(this,t,e),F(t)?t===V||null==t||""===t?(this._$AH!==V&&this._$AR(),this._$AH=V):t!==this._$AH&&t!==q&&this._(t):void 0!==t._$litType$?this.$(t):void 0!==t.nodeType?this.T(t):(t=>P(t)||"function"==typeof t?.[Symbol.iterator])(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==V&&F(this._$AH)?this._$AA.nextSibling.data=t:this.T(N.createTextNode(t)),this._$AH=t}$(t){const{values:e,_$litType$:i}=t,a="number"==typeof i?this._$AC(t):(void 0===i.el&&(i.el=X.createElement(J(i.h,i.h[0]),this.options)),i);if(this._$AH?._$AD===a)this._$AH.p(e);else{const t=new tt(a,this),i=t.u(this.options);t.p(e),this.T(i),this._$AH=t}}_$AC(t){let e=Z.get(t.strings);return void 0===e&&Z.set(t.strings,e=new X(t)),e}k(t){P(this._$AH)||(this._$AH=[],this._$AR());const e=this._$AH;let i,a=0;for(const r of t)a===e.length?e.push(i=new et(this.O(T()),this.O(T()),this,this.options)):i=e[a],i._$AI(r),a++;a<e.length&&(this._$AR(i&&i._$AB.nextSibling,a),e.length=a)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){const e=k(t).nextSibling;k(t).remove(),t=e}}setConnected(t){void 0===this._$AM&&(this._$Cv=t,this._$AP?.(t))}}class it{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,i,a,r){this.type=1,this._$AH=V,this._$AN=void 0,this.element=t,this.name=e,this._$AM=a,this.options=r,i.length>2||""!==i[0]||""!==i[1]?(this._$AH=Array(i.length-1).fill(new String),this.strings=i):this._$AH=V}_$AI(t,e=this,i,a){const r=this.strings;let n=!1;if(void 0===r)t=Q(this,t,e,0),n=!F(t)||t!==this._$AH&&t!==q,n&&(this._$AH=t);else{const a=t;let o,s;for(t=r[0],o=0;o<r.length-1;o++)s=Q(this,a[i+o],e,o),s===q&&(s=this._$AH[o]),n||=!F(s)||s!==this._$AH[o],s===V?t=V:t!==V&&(t+=(s??"")+r[o+1]),this._$AH[o]=s}n&&!a&&this.j(t)}j(t){t===V?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}}class at extends it{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===V?void 0:t}}class rt extends it{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==V)}}class nt extends it{constructor(t,e,i,a,r){super(t,e,i,a,r),this.type=5}_$AI(t,e=this){if((t=Q(this,t,e,0)??V)===q)return;const i=this._$AH,a=t===V&&i!==V||t.capture!==i.capture||t.once!==i.once||t.passive!==i.passive,r=t!==V&&(i===V||a);a&&this.element.removeEventListener(this.name,this,i),r&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){"function"==typeof this._$AH?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}}class ot{constructor(t,e,i){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=i}get _$AU(){return this._$AM._$AU}_$AI(t){Q(this,t)}}const st=_.litHtmlPolyfillSupport;st?.(X,et),(_.litHtmlVersions??=[]).push("3.3.3");const lt=globalThis;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */let ct=class extends w{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){const e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=((t,e,i)=>{const a=i?.renderBefore??e;let r=a._$litPart$;if(void 0===r){const t=i?.renderBefore??null;a._$litPart$=r=new et(e.insertBefore(T(),t),t,void 0,i??{})}return r._$AI(t),r})(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return q}};ct._$litElement$=!0,ct.finalized=!0,lt.litElementHydrateSupport?.({LitElement:ct});const dt=lt.litElementPolyfillSupport;dt?.({LitElement:ct}),(lt.litElementVersions??=[]).push("4.2.2");const ht=o`
  ${n("\n  :host {\n    display: block;\n    /* Chip styling variables */\n    --chip-padding: 2px 2px;\n    --chip-text-font-weight: 700;\n    --chip-text-font-size: var(--chip-font-size, 12px);\n    --chip-background-color: color-mix(in srgb, var(--primary-text-color) 9%, transparent);\n    --chip-border-radius: var(--ha-badge-border-radius, 999px);\n    --chip-gap: 6px;\n    --main-light-on-bg: linear-gradient(135deg,#ffcf57,#ffb200);\n    --main-light-off-bg: rgba(0,0,0,0.06);\n    --main-light-icon-on-color: #ffffff;\n    --main-light-icon-off-color: var(--secondary-text-color);\n    --switch-on-color: var(--switch-on-yellow, #ffc107);\n    --switch-smart-on-color: var(--switch-on-green, #00c853);\n    --switch-lock-unlocked-color: var(--switch-unlocked-red, #e53935);\n    --lock-spinner-color: var(--primary-text-color, #ffffff);\n    --switch-chip-bg: var(--chip-background-color, rgba(0,0,0,0.06));\n    --switch-icon-size: 28px;\n    --ac-chip-bg-off: rgba(158,158,158,0.95);\n    --ac-chip-bg-cool: #00aaff;\n    --ac-chip-bg-heat: #ff7043;\n    --ac-chip-bg-dry: #ffca28;\n    --ac-chip-bg-fan: #66bb6a;\n    --ac-chip-bg-auto: #26c6da;\n    --ac-chip-bg-default: rgba(0,0,0,0.06);\n    --ac-chip-icon-color: #ffffff;\n    --ac-chip-icon-off-color: #ffffff;\n    --ac-fan-color-off: gray;\n    --ac-fan-color-cool: #00aaff;\n    --ac-fan-color-heat: #ff7043;\n    --ac-fan-color-dry: #ffca28;\n    --ac-fan-color-fan: #66bb6a;\n    --ac-fan-color-auto: #26c6da;\n    --ac-fan-color-default: var(--paper-item-icon-color);\n    --thermostat-heating-color: #ff7043;\n    --thermostat-idle-color: #66bb6a;\n    --thermostat-off-color: gray;\n    --thermostat-pill-heating-bg: var(--state-climate-heat-color, #ff7043);\n    --thermostat-pill-heating-fg: var(--primary-background-color, #fff);\n    --thermostat-pill-idle-bg: var(--chip-background-color, rgba(0,0,0,0.06));\n    --thermostat-pill-idle-fg: var(--secondary-text-color);\n\n    /* Shared semantic status palette (single source of truth across cards) */\n    --status-on-color: #ffc107;\n    --status-active-color: #42a5f5;\n    --status-success-color: #66bb6a;\n    --status-alert-color: #e53935;\n    --status-warn-color: #ff9800;\n    --status-caution-color: #ffca28;\n    --status-cool-color: #00aaff;\n    --status-heat-color: #ff7043;\n    --status-dry-color: #ffca28;\n    --status-fan-color: #66bb6a;\n    --status-auto-color: #26c6da;\n    --status-smartplug-on-color: #ff9800;\n    --status-presence-color: #42a5f5;\n    --status-icon-on-color: #ffffff;\n\n    /* Positioning variables */\n    --tile-padding: 8px;\n    --tile-padding-large: 12px;\n    --chip-z-index: 3;\n    --tile-z-index: 2;\n    --glow-z-index: 1;\n\n    /* Tile shape control */\n    /* Rounder than a chip and tighter than the card around the tiles. */\n    --tile-border-radius: min(16px, var(--ha-card-border-radius, 16px));\n\n    /* Common gaps and spacing */\n    --small-gap: 2px;\n    --medium-gap: 6px;\n    --large-gap: 12px;\n    /* Between tiles, and between a tile and the row under it. */\n    --tile-gap: 8px;\n\n    /* Shadow variables */\n    /* Tiles are flat: the face separates them, and only a glow surrounds one. */\n    --tile-shadow-default: none;\n    --tile-shadow-hover: none;\n    --tile-shadow-active: 0 18px 40px var(--pulse-strong, rgba(0,0,0,0.18)), 0 6px 18px var(--pulse-weak, rgba(0,0,0,0.10));\n  }\n")}
`,mt={close:"mdi:close",settings:"mdi:cog-outline",details:"mdi:information-outline",history:"mdi:history",back:"mdi:arrow-left",next:"mdi:chevron-right",expand:"mdi:chevron-down",drag:"mdi:drag",add:"mdi:plus",remove:"mdi:minus",check:"mdi:check",edit:"mdi:pencil-outline",undo:"mdi:undo",search:"mdi:magnify"};const pt=o`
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
    --family-caution-text: color-mix(in srgb, var(--family-caution) 40%, var(--primary-text-color));
    --family-warning-text: color-mix(in srgb, var(--family-warning) 45%, var(--primary-text-color));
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
  .family-action[aria-busy="true"] {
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
  /* A large tile whose device is at work: the brighter face of a tile that is on, with its glow. */
  .family-surface.on {
    --secondary-text-color: var(--family-muted-active);
    background: var(--tile-face-active);
  }
  /* The fill of an icon disc while on, in a tile and in a row. */
  :is(.family-device-disc, .family-row-disc).on {
    background: var(--switch-on-color, #ffc107);
    color: var(--icon-on-fill);
  }
  :is(.family-device-disc, .family-row-disc).on[data-device-tone="power"] {
    background: var(--switch-smart-on-color, #00c853);
  }
  :is(.family-device-disc, .family-row-disc).on[data-device-tone="alert"] {
    background: var(--switch-lock-unlocked-color, #e53935);
    color: var(--status-icon-on-color, #ffffff);
  }
  :is(.family-device-disc, .family-row-disc).on[data-device-tone="heat"] {
    background: var(--status-heat-color, #ff7043);
  }
  :is(.family-device-disc, .family-row-disc).on[data-device-tone="active"] {
    background: var(--family-active);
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
    gap: 10px;
    padding: 4px 4px 4px;
  }
  /* The disc of a room in Space Hub, in its size and place. */
  .family-brand {
    width: 56px;
    height: 56px;
    flex: 0 0 56px;
    border-radius: 31%;
    display: grid;
    place-items: center;
    background: var(--disc-rest);
    color: var(--secondary-text-color);
    transition: background-color 0.16s ease, color 0.16s ease;
  }
  .family-brand ha-icon {
    width: 36px;
    height: 36px;
    --mdc-icon-size: 36px;
  }
  /* The device is at work: the disc lights up, as a room's does with its light. */
  .family-brand.on {
    background: var(--family-brand-fill, var(--family-active));
    color: var(--icon-on-fill);
  }
  .family-identity {
    min-width: 0;
    flex: 1;
  }
  /* The title with its state chip beside it. */
  .family-title-row {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 4px 8px;
    min-width: 0;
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
  @media (prefers-reduced-motion: reduce) {
    .family-brand { transition: none; }
  }
`;o`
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
  /* Small readings inside a tile, as in Space Hub's weather: the icon on the left of both lines,
   * and a fainter face of its own instead of a line between them. */
  .family-telemetry.icons {
    gap: 6px;
    padding: 0;
  }
  .family-telemetry.icons .family-telemetry-cell {
    display: grid;
    grid-template-columns: auto minmax(0, 1fr);
    grid-auto-rows: auto;
    align-content: center;
    align-items: center;
    justify-items: start;
    gap: 1px 7px;
    min-height: 44px;
    padding: 5px 8px;
    border: 0;
    border-radius: calc(var(--tile-border-radius, 12px) - 4px);
    background: color-mix(in srgb, var(--primary-text-color) 5%, transparent);
  }
  .family-telemetry.icons ha-icon {
    grid-row: 1 / span 2;
    display: flex;
    width: 20px;
    height: 20px;
    --mdc-icon-size: 20px;
    color: var(--secondary-text-color);
  }
  .family-telemetry.icons .on ha-icon {
    color: var(--family-active-text);
  }
  .family-telemetry.icons .on.heat ha-icon {
    color: var(--family-heat-text);
  }
  .family-telemetry.icons .family-telemetry-label {
    font-size: 11px;
    line-height: 1.3;
  }
  .family-telemetry.icons .family-telemetry-value {
    line-height: 1.3;
  }
  /* "Unavailable" stays one word in a third of a phone. */
  .family-telemetry.icons .family-telemetry-value.family-unavailable {
    font-size: 11px;
    font-weight: 400;
  }
  button.family-telemetry-cell {
    cursor: pointer;
  }
  button.family-telemetry-cell:focus-visible {
    outline: 3px solid var(--primary-color);
    outline-offset: -3px;
  }
  @container (max-width:340px) {
    .family-telemetry-cell {
      padding-inline: 10px;
    }
    .family-telemetry.icons {
      gap: 4px;
    }
    .family-telemetry.icons .family-telemetry-cell {
      column-gap: 5px;
      padding-inline: 5px;
    }
    .family-telemetry.icons .family-telemetry-value.family-unavailable {
      font-size: 10px;
    }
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
 */;const ut=2;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */class yt{constructor(t){}get _$AU(){return this._$AM._$AU}_$AT(t,e,i){this._$Ct=t,this._$AM=e,this._$Ci=i}_$AS(t,e){return this.update(t,e)}update(t,e){return this.render(...e)}}
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const gt=(t,e)=>{const i=t._$AN;if(void 0===i)return!1;for(const t of i)t._$AO?.(e,!1),gt(t,e);return!0},vt=t=>{let e,i;do{if(void 0===(e=t._$AM))break;i=e._$AN,i.delete(t),t=e}while(0===i?.size)},xt=t=>{for(let e;e=t._$AM;t=e){let i=e._$AN;if(void 0===i)e._$AN=i=new Set;else if(i.has(t))break;i.add(t),wt(e)}};function bt(t){void 0!==this._$AN?(vt(this),this._$AM=t,xt(this)):this._$AM=t}function $t(t,e=!1,i=0){const a=this._$AH,r=this._$AN;if(void 0!==r&&0!==r.size)if(e)if(Array.isArray(a))for(let t=i;t<a.length;t++)gt(a[t],!1),vt(a[t]);else null!=a&&(gt(a,!1),vt(a));else gt(this,t)}const wt=t=>{t.type==ut&&(t._$AP??=$t,t._$AQ??=bt)};class _t extends yt{constructor(){super(...arguments),this._$AN=void 0}_$AT(t,e,i){super._$AT(t,e,i),xt(this),this.isConnected=t._$AU}_$AO(t,e=!0){t!==this.isConnected&&(this.isConnected=t,t?this.reconnected?.():this.disconnected?.()),e&&(gt(this,t),vt(this))}setValue(t){if((t=>void 0===t.strings)(this._$Ct))this._$Ct._$AI(t,this);else{const e=[...this._$Ct._$AH];e[this._$Ci]=t,this._$Ct._$AI(e,this,0)}}disconnected(){}reconnected(){}}const kt=new WeakMap,Mt=(t=>(...e)=>({_$litDirective$:t,values:e}))(class extends _t{render(t){return V}update(t,[e]){const i=e!==this.G;return i&&this.rt(void 0),(i||this.lt!==this.ct)&&(this.G=e,this.ht=t.options?.host,this.rt(this.ct=t.element)),V}rt(t){if(void 0!==this.G)if(this.isConnected||(t=void 0),"function"==typeof this.G){const e=this.ht??globalThis;let i=kt.get(e);void 0===i&&(i=new WeakMap,kt.set(e,i)),void 0!==i.get(this.G)&&this.G.call(this.ht,void 0),i.set(this.G,t),void 0!==t&&this.G.call(this.ht,t)}else this.G.value=t}get lt(){return"function"==typeof this.G?kt.get(this.ht??globalThis)?.get(this.G):this.G?.value}disconnected(){this.lt===this.ct&&this.rt(void 0)}reconnected(){this.rt(this.ct)}}),At=t=>t??V,St=o`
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
`,Ct={accent:"mdi:information-outline",success:"mdi:check-circle-outline",caution:"mdi:alert-outline",warning:"mdi:alert-outline",error:"mdi:alert-circle-outline",unavailable:"mdi:help-circle-outline"};
/**
 * @license
 * Copyright 2018 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function Et(){return G`<span class="family-pending-indicator" aria-hidden="true"></span>`}function zt(t){return G`<button
    type="button"
    class="family-action ${function(t){return t.emphasis&&"secondary"!==t.emphasis?t.emphasis:[t.primary?"primary":"",t.destructive?"destructive":""].filter(Boolean).join(" ")}(t)} ${t.className||""}"
    title=${t.title||t.label}
    aria-label=${At(t.ariaLabel)}
    aria-haspopup=${At(t.hasPopup)}
    ?data-family-initial-focus=${!!t.initialFocus}
    ?disabled=${!!t.disabled&&!t.pending}
    aria-disabled=${t.disabled||t.pending?"true":"false"}
    aria-busy=${t.pending?"true":"false"}
    @click=${t.pending?V:t.onClick}
  >
    ${t.pending?Et():(e=t.icon,e?G`<ha-icon .icon=${e} aria-hidden="true"></ha-icon>`:V)}${t.pending?t.pendingLabel||"Saving…":t.label}
  </button>`;var e}function Nt(t){const e=t.tone||"neutral",i=!1===t.icon?void 0:t.icon||Ct[e],a=[...t.action?[t.action]:[],...t.actions||[]];return G`<div
    class="family-notice ${t.className||""}"
    data-tone=${e}
    role=${t.role||("error"===e?"alert":"status")}
  >
    ${i?G`<ha-icon class="family-notice-icon" .icon=${i} aria-hidden="true"></ha-icon>`:V}<div class="family-notice-content">
      ${t.title?G`<strong class="family-notice-title">${t.title}</strong>`:V}<span class="family-notice-message">${t.message}</span>${t.body?G`<div class="family-notice-body">${t.body}</div>`:V}
    </div>${a.length?G`<div class="family-notice-actions">${a.map(t=>zt(t))}</div>`:V}
  </div>`}function Tt(t){return G`<div class="family-async-state" role="status">
      <span>${t.message||"Nothing to show yet"}</span>
    </div>`}const Ft=o`
  ${St}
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
    .family-action.quiet:not([aria-disabled="true"]):not(:disabled):hover {
      background: color-mix(in srgb, var(--primary-text-color) 6%, transparent);
    }
  }
  .family-toggle[aria-pressed="true"] {
    background: color-mix(in srgb, var(--primary-color) 16%, transparent);
    box-shadow: inset 0 0 0 1px var(--family-accent-text);
    /* Forced colours drop the tint and the ring. */
    outline: 1px solid transparent;
    outline-offset: -1px;
  }
  .family-toggle[aria-pressed="true"]:focus-visible {
    outline: 3px solid var(--primary-color);
    outline-offset: 3px;
  }
  .family-toggle[aria-pressed="true"] ha-icon {
    color: var(--family-accent-text);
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
    /* An entity id has no spaces to wrap at. */
    overflow-wrap: anywhere;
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
  .family-disclosure.family-surface > .family-disclosure-toggle {
    min-height: 56px;
    padding: 10px 12px;
    border-radius: inherit;
  }
  .family-disclosure.family-surface > .family-disclosure-content {
    padding: 0 12px 10px;
  }

  /* A dialog page is a column of these: settings, facts or a note, each group on one tile face. */
  .family-group {
    display: grid;
    gap: 8px;
    min-width: 0;
    padding: 10px 12px;
  }
  .family-group > :is(h2, h3) {
    margin: 0;
    font-size: 13px;
    font-weight: 600;
    line-height: 1.4;
  }
  .family-facts {
    display: grid;
    min-width: 0;
  }
  /* A group of facts only: their own height is the space above and below. */
  .family-group:has(> .family-facts:only-child) {
    padding-block: 2px;
  }
  .family-fact {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    box-sizing: border-box;
    width: 100%;
    min-width: 0;
    min-height: 44px;
    margin: 0;
    padding: 6px 0;
    border: 0;
    color: var(--primary-text-color);
    background: transparent;
    font: inherit;
    font-size: 13px;
    line-height: 1.4;
    text-align: start;
  }
  .family-fact + .family-fact {
    border-top: 1px solid color-mix(in srgb, var(--primary-text-color) 7%, transparent);
  }
  .family-fact-label {
    flex: 1 1 auto;
    min-width: 0;
    color: var(--secondary-text-color);
    overflow-wrap: anywhere;
  }
  /* A number and its unit stay whole, the label wraps instead. Only a word longer than its share breaks. */
  .family-fact-value {
    flex: 0 1 auto;
    min-width: auto;
    max-width: 62%;
    font-weight: 600;
    font-variant-numeric: tabular-nums;
    text-align: end;
    overflow-wrap: break-word;
  }
  .family-fact-value.family-unavailable {
    font-weight: 400;
  }
  .family-fact-value small {
    color: var(--secondary-text-color);
    font-size: 12px;
    font-weight: 400;
  }
  .family-fact > .family-row-next {
    --family-row-icon-size: 18px;
    margin-inline-start: -4px;
  }
  /* Where one fact opens something, the values of the others end on the same line. */
  .family-facts:has(> button.family-fact) > :not(button).family-fact {
    padding-inline-end: 26px;
  }
  button.family-fact {
    cursor: pointer;
    touch-action: manipulation;
  }
  button.family-fact:focus-visible {
    border-radius: 8px;
    outline: 3px solid var(--primary-color);
    outline-offset: 2px;
  }
  /* An explanation under the group it belongs to. Its own layer: the glow of a lit row stays behind it. */
  .family-hint {
    position: relative;
    z-index: 1;
    margin: 0;
    padding-inline: 12px;
    color: var(--secondary-text-color);
    font-size: 12px;
    line-height: 1.5;
  }
  :is(.family-group, .family-disclosure-content, .family-notice-body) > .family-hint {
    padding-inline: 0;
  }
  /* What a dialog asks or explains in a sentence or two. */
  .family-message {
    margin: 0;
    font-size: 14px;
    line-height: 1.5;
  }
  /* The name of a grid of tiles in a dialog, in line with the text of a group. */
  .family-section-title {
    position: relative;
    z-index: 1;
    margin: 0;
    padding: 6px 12px 0;
    font-size: 13px;
    font-weight: 600;
    line-height: 1.4;
  }
  /* A group inside a folded list has that list's face and edges. */
  .family-disclosure-content > .family-group {
    padding: 0;
  }
  .family-dialog-header h2 {
    flex: 1;
  }
  .family-dialog [hidden] {
    display: none !important;
  }
`;const Pt="Unavailable",Ut=t=>t?.locale?.language||t?.language||"en";function Ot(t){const e=(new Intl.DateTimeFormat).resolvedOptions().timeZone;if("local"!==t?.locale?.time_zone||!e||"UTC"===e)return t?.config?.time_zone||void 0}const Ht=/^[+-]?(\d+\.?\d*|\.\d+)(e[+-]?\d+)?$/i;function It(t){if("number"==typeof t)return Number.isFinite(t)?t:void 0;if("string"!=typeof t||!Ht.test(t.trim()))return;const e=Number(t.trim());return Number.isFinite(e)?e:void 0}function Lt(t){try{return t()}catch{return Pt}}const Dt=t=>"none"!==t?.locale?.number_format;function jt(t){return void 0!==It(t)}function Rt(t,e,i={}){const a=It(e);if(void 0===a)return Pt;const r=Lt(()=>new Intl.NumberFormat(function(t){switch(t?.locale?.number_format){case"comma_decimal":case"none":return"en-US";case"decimal_comma":return"de";case"space_comma":return"fr";case"system":return;default:return Ut(t)}}(t),{minimumFractionDigits:i.digits??i.minimumFractionDigits,maximumFractionDigits:i.digits??i.maximumFractionDigits,signDisplay:i.signDisplay,useGrouping:Dt(t)}).format(a));return i.unit&&r!==Pt?`${r} ${i.unit}`:r}function Wt(t,e,i){const a=function(t){if(null==t||""===t)return;const e=t instanceof Date?t:new Date(t);return Number.isFinite(e.getTime())?e:void 0}(e);if(!a)return Pt;const r="hour"in i||"minute"in i?function(t){switch(t?.locale?.time_format){case"12":return!0;case"24":return!1;case"system":{const t=new Intl.DateTimeFormat(void 0,{hour:"numeric"}).resolvedOptions().hourCycle;return"h11"===t||"h12"===t}default:return}}(t):void 0,n=void 0===r?{}:{hourCycle:r?"h12":"h23"},o=e=>new Intl.DateTimeFormat(Ut(t),{...i,...n,timeZone:e}).format(a);return Lt(()=>{try{return o(Ot(t))}catch{return o(void 0)}})}function Gt(t,e,i={}){return Wt(t,e,{day:"numeric",month:"short",...!1===i.year?{}:{year:"numeric"},hour:"numeric",minute:"2-digit",...i.seconds?{second:"2-digit"}:{}})}function Bt(t){const e=!1===t.available,i=G`${function(t){const e=t.unavailable?"mdi:alert-circle-outline":t.icon,i=t.controlUnavailable&&!t.unavailable,a=t.controlUnavailableLabel||"Control unavailable",r=t.unavailable?Pt:t.state,n=(t.readings||[]).filter(Boolean).slice(0,2),o=["family-device-disc",t.on&&!t.unavailable?"on":"",t.unavailable?"unavailable":""].filter(Boolean).join(" "),s=void 0!==t.value,l=!t.status||"neutral"===t.status||t.on||t.unavailable?void 0:t.status;return G`<div
    class=${`family-device-tile ${s?"reading":""} ${t.className||""}`.replace(/\s+/g," ").trim()}
    style=${t.style||V}
  >
    <div class="family-device-layout">
      ${!t.disc||t.pending||t.unavailable?e||t.pending?G`<span class=${o} data-device-tone=${t.tone||"on"} data-tone=${At(l)}
            >${t.pending?Et():G`<ha-icon .icon=${e} aria-hidden="true"></ha-icon>`}</span
          >`:V:t.disc}
      <span class="family-device-text">
        ${t.name?t.shortName?G`<span class="family-device-name full">${t.name}</span
                ><span class="family-device-name short" aria-hidden="true">${t.shortName}</span>`:G`<span class="family-device-name">${t.name}</span>`:V}
        ${t.value&&!t.unavailable?G`<span class="family-device-value"
              >${t.value}${t.unit?G`<small>${t.unit}</small>`:V}</span
            >`:V}
        ${t.body??V}
        ${r||i?G`<span class="family-device-state"
              >${i?G`<ha-icon
                    .icon=${"mdi:alert-circle-outline"}
                    title=${a}
                    aria-hidden=${r?V:"true"}
                    role=${r?"img":V}
                    aria-label=${r?a:V}
                  ></ha-icon>`:V}<span>${r||a}</span></span
            >`:V}
      </span>
      ${n.length?G`<span class="family-device-readings"
            >${n.map(t=>G`<span>${t}</span>`)}</span
          >`:V}
    </div>
  </div>`}({name:t.label,shortName:t.shortLabel,icon:t.icon,disc:t.disc,value:t.value??"",unit:t.unit,state:t.note,status:t.tone,on:t.on,tone:t.activeTone,unavailable:e})}${!t.status||e||t.ariaLabel?V:G`<span class="family-visually-hidden">${t.status}</span>`}`,a=`family-device-face ${t.on&&!e?"on":""} ${t.className||""}`.replace(/\s+/g," ").trim();return t.onClick?G`<button
        type="button"
        class=${a}
        title=${At(e?void 0:t.status)}
        aria-label=${At(t.ariaLabel)}
        aria-haspopup=${At(t.hasPopup)}
        @click=${t.onClick}
      >${i}</button>`:G`<div class=${a} title=${At(e?void 0:t.status)}>${i}</div>`}const qt=o`
  /* Every tile of a card stands in this grid, so their edges line up. Three share a row; one or
   * two left over share theirs in halves, and four are two rows of two. Only a single tile takes
   * the whole width. */
  .family-tile-grid {
    display: grid;
    grid-template-columns: repeat(6, minmax(0, 1fr));
    gap: var(--tile-gap, 8px);
    min-width: 0;
  }
  .family-tile-grid > * { grid-column: span 2; min-width: 0; }
  .family-tile-grid > :nth-child(3n + 1):nth-last-child(4),
  .family-tile-grid > :nth-child(3n + 2):nth-last-child(3),
  .family-tile-grid > :nth-child(3n + 3):nth-last-child(2),
  .family-tile-grid > :nth-child(3n + 1):nth-last-child(1),
  .family-tile-grid > :nth-child(3n + 1):nth-last-child(2),
  .family-tile-grid > :nth-child(3n + 2):nth-last-child(1) { grid-column: span 3; }
  .family-tile-grid > :first-child:last-child:only-child { grid-column: 1 / -1; }

  /* Face for a card's own <button>; the wrapper around it needs a definite width. */
  .family-device-face {
    position: relative;
    z-index: 1;
    display: block;
    box-sizing: border-box;
    width: 100%;
    height: 100%;
    min-width: 0;
    min-height: var(--tile-h, 60px);
    margin: 0;
    padding: 0;
    border: 0;
    border-radius: var(--tile-border-radius);
    background: var(--tile-face);
    color: var(--primary-text-color);
    font: inherit;
    overflow: hidden;
    cursor: pointer;
    touch-action: manipulation;
    transition: background-color 0.16s ease;
  }
  div.family-device-face { cursor: default; }
  /* The transparent outline shows in high contrast, which drops fills and glows. */
  .family-device-face.on { background: var(--tile-face-active); outline: 1px solid transparent; outline-offset: -1px; }
  .family-device-face.on .family-device-state,
  .family-device-face.on .family-device-readings,
  .family-device-face.on .reading .family-device-name,
  .family-device-face.on .family-device-value small { color: var(--family-muted-active); }
  /* The one picked out of a few, when nothing is on or at work: the tint and outline of a pressed toggle, and no glow. */
  .family-device-face.chosen {
    background: color-mix(in srgb, var(--primary-color) 16%, var(--tile-face));
    box-shadow: inset 0 0 0 1px var(--family-accent-text);
    outline: 1px solid transparent;
    outline-offset: -1px;
  }
  .family-device-face.chosen .family-device-state,
  .family-device-face.chosen .family-device-readings,
  .family-device-face.chosen .reading .family-device-name,
  .family-device-face.chosen .family-device-value small { color: var(--family-muted-active); }
  /* Only the contents fade: a see-through face would show a neighbour's glow. */
  .family-device-face:disabled { cursor: default; opacity: 1; }
  .family-device-face:disabled:not([aria-busy="true"]) > .family-device-tile:not(:has(.family-device-disc.unavailable)) { opacity: 0.45; }
  /* A command on its way stays fully readable, also where the card dims its disabled buttons. */
  .family-device-face[aria-busy="true"]:disabled { opacity: 1; cursor: progress; }
  .family-device-face:focus-visible { outline: 3px solid var(--primary-color); outline-offset: -3px; }

  /* The container is inside the tile face, never on the tile wrapper: a container is a stacking
   * context in Safari, and a wrapper with its own would lift its glow above the next tile. */
  .family-device-tile {
    container: family-device-tile / inline-size;
    width: 100%;
    height: 100%;
  }
  .family-device-layout {
    width: 100%;
    height: 100%;
    display: grid;
    grid-template-columns: auto minmax(min-content, 1fr) fit-content(65%);
    align-items: center;
    align-content: center;
    gap: 2px 10px;
    padding: 6px 12px;
    box-sizing: border-box;
    text-align: start;
  }
  /* Without readings the text, or a bar in it, goes to the edge, and a long word breaks there. */
  .family-device-layout:has(> .family-device-text:last-child:not(:first-child)) { grid-template-columns: auto minmax(0, 1fr); }

  .family-device-disc {
    --disc: min(max(36px, calc(var(--family-device-icon-size, 20px) * 1.5)), calc(var(--tile-h, 60px) - 16px));
    width: var(--disc);
    height: var(--disc);
    display: grid;
    place-items: center;
    border-radius: 50%;
    background: var(--disc-rest);
    color: var(--secondary-text-color);
    transition: background-color 0.16s ease, color 0.16s ease;
  }
  .family-device-disc ha-icon {
    --glyph: min(var(--family-device-icon-size, 20px), calc(var(--disc) - 8px));
    display: flex;
    width: var(--glyph);
    height: var(--glyph);
    --mdc-icon-size: var(--glyph);
    color: inherit;
  }
  /* The main tile of a card: one size for its disc everywhere. */
  .family-device-disc.large { --disc: 52px; }
  .family-device-disc.large ha-icon { --glyph: 30px; }
  /* What stands beside it. */
  .family-main-reading { display: grid; gap: 2px; min-width: 0; }
  .family-main-label { font-size: 12px; font-weight: 400; line-height: 1.3; color: var(--secondary-text-color); }
  .family-main-value {
    font-size: 38px;
    font-weight: 600;
    line-height: 1.1;
    letter-spacing: -0.02em;
    font-variant-numeric: tabular-nums;
    color: var(--primary-text-color);
  }
  .family-main-value small {
    margin-inline-start: 3px;
    font-size: 18px;
    font-weight: 400;
    letter-spacing: normal;
    color: var(--secondary-text-color);
  }
  /* A missing reading is a word at a calm size, not a number. */
  .family-main-value.family-unavailable { font-size: 18px; font-weight: 400; line-height: 1.4; letter-spacing: normal; color: var(--secondary-text-color); }
  .family-device-disc[data-tone] {
    background: color-mix(in srgb, var(--family-tone) 18%, transparent);
    color: color-mix(in srgb, var(--family-tone) 70%, var(--primary-text-color));
  }
  .family-device-disc.unavailable {
    background: color-mix(in srgb, var(--family-error) 22%, transparent);
    color: var(--family-error);
  }
  .family-device-disc .family-pending-indicator { width: 18px; height: 18px; flex-basis: 18px; }

  .family-device-text { min-width: 0; display: flex; flex-direction: column; gap: 1px; }
  .family-device-name {
    font-size: var(--family-device-name-size, 14px);
    line-height: 1.25;
    font-weight: var(--family-device-name-weight, 600);
    color: var(--primary-text-color);
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2;
    overflow: hidden;
    overflow-wrap: break-word;
  }
  .family-device-name.short { display: none; }
  /* A reading: its name is the label, and the value is what one looks for. */
  .reading .family-device-name {
    font-size: 12px;
    font-weight: 400;
    color: var(--secondary-text-color);
  }
  .family-device-value {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    gap: 0 3px;
    font-size: var(--family-device-value-size, 18px);
    line-height: 22px;
    font-weight: 600;
    font-variant-numeric: tabular-nums;
    color: var(--primary-text-color);
    overflow-wrap: anywhere;
  }
  .family-device-value small {
    font-size: 12px;
    font-weight: 400;
    color: var(--secondary-text-color);
  }
  .family-device-state {
    display: flex;
    align-items: center;
    gap: 3px;
    min-width: 0;
    font-size: 12px;
    line-height: 16px;
    font-weight: 400;
    color: var(--secondary-text-color);
  }
  .family-device-state ha-icon {
    flex: none;
    display: flex;
    width: 14px;
    height: 14px;
    --mdc-icon-size: 14px;
    color: var(--family-error);
  }

  .family-device-readings {
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    text-align: end;
    font-size: 12px;
    line-height: 16px;
    font-weight: 400;
    font-variant-numeric: tabular-nums;
    color: var(--secondary-text-color);
  }
  .family-device-readings span:first-child { font-size: 13px; font-weight: 600; color: var(--primary-text-color); }

  /* Half a phone: readings go under the state. */
  @container family-device-tile (max-width: 210px) {
    .family-device-layout { grid-template-columns: auto minmax(0, 1fr); padding: 6px 10px; }
    .family-device-disc { grid-row: 1 / span 2; }
    .family-device-text:last-child { grid-row: 1 / span 2; }
    /* The disc is taller than both lines: keep them together instead of spreading them. */
    .family-device-text:not(:last-child) { align-self: end; }
    .family-device-readings { grid-column: 2; align-self: start; flex-flow: row wrap; gap: 0 6px; align-items: baseline; text-align: start; }
    .family-device-readings span:first-child { font-size: 12px; }
    /* No icon: the name and the readings share the whole width. */
    .family-device-text:first-child,
    .family-device-text:first-child + .family-device-readings { grid-column: 1 / -1; }
    .family-device-text:first-child:last-child { grid-row: auto; }
  }
  /* A third of a phone: the icon stays on the left, smaller, so the name keeps its room.
   * The text is centred in the space beside it, so the weight is not all on the left. */
  @container family-device-tile (max-width: 135px) {
    /* As far from the edge as in wider tiles, less where a long word needs the room. */
    .family-device-layout { column-gap: 5px; padding: 6px 4px 6px clamp(4px, calc(100cqi - 100px), 10px); }
    .family-device-disc { --disc: 28px; }
    .family-device-name { font-size: var(--family-device-name-size, 12px); }
    .family-device-name.short { display: -webkit-box; }
    .family-device-name.full:not(:last-child) { position: absolute; width: 1px; height: 1px; clip-path: inset(50%); }
    .family-device-value { justify-content: center; }
    .family-device-text { align-items: center; text-align: center; }
    .family-device-readings { justify-content: center; text-align: center; }
  }
  @container family-device-tile (max-width: 104px) {
    .family-device-layout { column-gap: 4px; padding: 6px 3px 6px clamp(3px, calc(100cqi - 94px), 8px); }
    .family-device-disc { --disc: 24px; }
    .family-device-name { -webkit-line-clamp: 3; -webkit-hyphens: auto; hyphens: auto; }
    /* "Unavailable" is just wider than the text column. */
    .family-device-disc.unavailable + .family-device-text .family-device-state { font-size: 11px; }
  }
  @media (prefers-reduced-motion: reduce) {
    .family-device-disc, .family-device-face { transition: none; }
  }
`,Vt=15,Zt=24,Yt=8,Jt=36,Kt=22,Xt=36e5,Qt=[9e5,18e5,Xt,72e5,108e5,144e5,216e5,288e5,432e5,576e5,864e5,1728e5,6048e5],te=[82,360],ee=.25,ie=(t,e,i)=>Math.min(i,Math.max(e,t)),ae=t=>"number"==typeof t&&Number.isFinite(t),re=t=>Number(t.toPrecision(12));function ne(t){return ie(Math.round(t)||0,te[0],te[1])}function oe(t,e){const[i,a]=t,[r,n]=e,o=a-i,s=t=>0===o?(r+n)/2:r+(t-i)/o*(n-r);return s.invert=t=>n===r||0===o?i:i+(t-r)/(n-r)*o,s.domain=[i,a],s.range=[r,n],s}const se=[1,2,2.5,3,4,5,6,8];function le(t,e={}){if(!(t>0&&Number.isFinite(t)))return 1;if(e.integer&&t<=1)return 1;const i=Math.pow(10,Math.floor(Math.log10(t))),a=t/i,r=e.integer&&i<10?se.filter(t=>2.5!==t):se,n=r.find(t=>t>=a-1e-9)??10;return re(n*i)}const ce=[1,1.2,1.25,1.5,2,2.5,3,4,5,6,7.5,8];function de(t){if(!(t>0&&Number.isFinite(t)))return 0;const e=ie(2-Math.floor(Math.log10(t)),0,12);let i=0;for(;i<e;){const e=t*Math.pow(10,i),a=Math.round(e);if(a>0&&Math.abs(e-a)<1e-6*e)break;i++}return i}const he=t=>ie(Math.round(t)||5,2,9);function me(t,e){const i=he(e.lines),a=i-1,r=ae(e.min)?e.min:void 0;let n=ae(e.max)?e.max:void 0;void 0===r||void 0===n||n>r||(n=void 0);const o=(t,e)=>{const r=Array.from({length:i},(i,a)=>{const r=re(t+e*a);return Math.abs(r)<1e-9*Math.abs(e)?0:r});return{min:r[0],max:r[a],step:re(e),ticks:r}};if(void 0!==r&&void 0!==n)return o(r,(n-r)/a);const s=t.filter(ae);let l=s.length?Math.min(...s):0,c=s.length?Math.max(...s):0;e.includeZero&&(l=Math.min(l,0),c=Math.max(c,0)),void 0!==r&&(l=r),void 0!==n&&(c=n);const d=ae(e.minSpan)&&e.minSpan>0?e.minSpan:0,h=Math.max(d,c>l?0:1),m=c-l<h;if(m)if(void 0!==r||0===l)c=l+h;else if(void 0!==n||0===c)l=c-h;else{const t=(l+c)/2;l=t-h/2,c=t+h/2}const p=l,f=c,u=m?0:(c-l)*(ae(e.pad)?Math.max(0,e.pad):.04);void 0===n&&0!==c&&(c=c<0?Math.min(0,c+u):c+u),void 0===r&&0!==l&&(l=l>0?Math.max(0,l-u):l-u);const y=le((f-p)/a,e),g=ae(e.decimals)?ie(Math.round(e.decimals),0,12):0,v=t=>void 0!==n?(p-t.min)/(t.max-t.min):(t.max-f)/(t.max-t.min),x=t=>o(void 0!==n?c-t*a:l,t),b=t=>{if(v(t)<=ee)return t;const i=Math.max(g,de(t.step)),r=t=>de(t.step)<=i&&!(void 0!==n?t.min<0&&p>=0:t.max>0&&f<=0);let o=t;const s=x(y);if(y<t.step&&v(s)>=-1e-9&&r(s)){if(v(s)<=ee)return s;o=s}const d=(c-l)/a,h=x(function(t,e,i){if(e)return Math.max(1,Math.ceil(t-1e-9));const a=Math.pow(10,Math.floor(Math.log10(t)));return ce.map(t=>re(t*a)).find(e=>e>=t-1e-9*a&&de(e)<=i)??re(10*a)}(d,e.integer,i));if(h.step<o.step&&v(h)<=ee&&r(h))return h;const m=x(d);return e.integer||!r(m)?o:m};if(void 0!==n){const t=le((c-l)/a,e);return b(l>=0&&c-t*a<0&&c>0?o(0,c/a):o(c-t*a,t))}if(void 0!==r){const t=le((c-l)/a,e);return b(o(l,c<=0&&l+t*a>0&&l<0?-l/a:t))}const $=(t,e,i)=>{const r=Math.floor(re(e/t));return(r+a)*t>=i-1e-9*Math.abs(t)?r:void 0},w=(t,r)=>{for(let n=0;n<40;n++){const n=(r?$(t,l,c):void 0)??$(t,p,f);if(void 0!==n){const e=Array.from({length:i},(e,i)=>re((n+i)*t));return{min:e[0],max:e[a],step:t,ticks:e}}t=le(1.000001*t,e)}},_=w(le((c-l)/a,e),!0);if(_){const t=_.max-_.min;if(t-(f-p)<=ee*t)return _;const e=w(y,!1);return e&&e.step<_.step&&de(e.step)<=Math.max(g,de(_.step))?e:_}const k=le((c-l)/4,e),M=[re(Math.floor(re(l/k))*k),re(Math.ceil(re(c/k))*k)];return{min:M[0],max:M[1],step:k,ticks:M}}function pe(t,e=5.8){return t.length*e}const fe=/[\u1100-\u115F\u2E80-\uA4CF\uAC00-\uD7A3\uF900-\uFAFF\uFE30-\uFE4F\uFF00-\uFF60\uFFE0-\uFFE6]/,ue=/\p{Extended_Pictographic}|\p{Regional_Indicator}/u,ye={emoji:[14,14],wide:[12,11.2],ellipsis:[11,11],capsWide:[10.4,9.8],caps:[7.6,7.2],lowerWide:[9.8,9],lower:[6,5.6],digit:[6.6,6.1],other:[4,3.2]};let ge;function ve(t){if(/^[\x20-\x7e]*$/.test(t))return t.split("");if(void 0===ge){const t=Intl.Segmenter;ge=t?new t(void 0,{granularity:"grapheme"}):null}return ge?Array.from(ge.segment(t),t=>t.segment):[...t]}function xe(t,e="reserve"){const i="typical"===e?1:0;let a=0;for(const e of ve(String(t??""))){const t=1===e.length&&e.charCodeAt(0)<128,r=!t&&ue.test(e)?"emoji":!t&&fe.test(e)?"wide":"…"===e?"ellipsis":/^[0-9]/.test(e)?"digit":e.toLowerCase()!==e?/^[MW]/.test(e)?"capsWide":"caps":e.toUpperCase()!==e?/^[mw]/.test(e)?"lowerWide":"lower":"other";a+=ye[r][i]}return a}const be=(t,e)=>`${t.toFixed(2)} ${e.toFixed(2)}`,$e=t=>`M ${be(t.x,t.y)} L ${be(t.x,t.y)}`;function we(t,e,i,a){return t?`${t} L ${be(i,a)} L ${be(e,a)} Z`:""}function _e(t,e,i,a,r="narrow"){const n=Math.max(0,e-t),o="interval"===r?Math.max(1,n-Math.min(2,.25*n)):ie(.9*n,2,14);return{x:t+Math.max(0,(n-o)/2),y:Math.min(i,a),width:o,height:Math.max(1,Math.abs(a-i))}}function ke(t){let e,i;for(const a of t)ae(a.v)&&((!e||a.v<e.v)&&(e=a),(!i||a.v>i.v)&&(i=a));return{min:e,max:i}}function Me(t,e){if(!t.length)return-1;let i=0;for(let a=1;a<t.length&&!(t[a].t>e);a++)i=a;return i}function Ae(t,e){let i=-1,a=Number.POSITIVE_INFINITY;return t.forEach((t,r)=>{const n=Math.abs(t.t-e);n<a&&(a=n,i=r)}),i}function Se(t){return String(t).replace(/[^a-z0-9_-]/gi,"-")}function Ce(t,e,i){return`family-chart-${Se(t)}-${Se(e)}-${function(t){let e=2166136261;for(let i=0;i<t.length;i++)e^=t.charCodeAt(i),e=Math.imul(e,16777619);return(e>>>0).toString(36)}(`${t}\0${e}`)}-${i}`}const Ee="var(--family-chart-series-1, var(--family-active, var(--primary-color)))";function ze(t){return t.color||("secondary"===t.emphasis?"var(--family-chart-series-2, color-mix(in srgb, var(--primary-text-color) 55%, transparent))":Ee)}const Ne=`var(--family-chart-period-planned, color-mix(in srgb, ${Ee} 75%, transparent))`,Te="var(--family-chart-period-active, var(--family-success, var(--success-color, #43a047)))",Fe={planned:Ne,active:Te,done:`var(--family-chart-period-done, color-mix(in srgb, ${Te} 48%, transparent))`,extra:`var(--family-chart-period-extra, color-mix(in srgb, ${Ne} 46%, transparent))`,warning:"var(--family-chart-period-warning, var(--family-warning, var(--warning-color, #ff9800)))",muted:"var(--family-chart-period-muted, color-mix(in srgb, var(--primary-text-color) 22%, transparent))"};function Pe(t,e){return t.muted?"muted":e.tone&&e.tone in Fe?e.tone:"planned"}const Ue=/^(?:[a-z]{3,32}|#[0-9a-f]{3,8}|(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color|color-mix|var)\([-\w\s.,%/#()+*]*\))$/i;function Oe(t){if("string"!=typeof t)return;const e=t.trim();if(!e||e.length>200||!Ue.test(e)||/url\s*\(/i.test(e))return;let i=0;for(const t of e)if("("===t)i++;else if(")"===t&&--i<0)return;return 0===i?e:void 0}function He(t="planned",e){return Oe(e)||Fe[t]||Fe.planned}function Ie(t,e){const i=e.label||Pe({},e),a=t.muted?t.mutedLabel||`${i} (paused)`:i;return`${t.label??""} ${a}`.trim()}const Le=t=>"bar"===t.kind||"step"===t.curve;function De(t,e,i,a=1/0){const r=e.filter(t=>ae(t.v));if(Le(t)){const e=r[Me(r,i)];return e&&i>=e.t&&i<e.t+t.intervalMs?e:void 0}const n=r[Ae(r,i)],o=void 0!==t.maxGapMs||void 0!==t.intervalMs?(t.maxGapMs??t.intervalMs??1/0)/2:a;if(!n||Math.abs(n.t-i)>o)return;const s=Math.abs(n.t-i);return e.some(t=>!ae(t.v)&&Math.abs(t.t-i)<=s)?void 0:n}function je(t){return e=>Gt(t,e,{year:!1})}function Re(t,e){const i=Math.max(120,Math.round(e.width)||0),a=ne(t.height),r=t.lanes??[],n=function(t,e=0){const i=Math.max(0,Math.floor(e)||0);return ne(t)+(i?i*Kt+6:0)}(t.height,r.length),o=he(t.lines??5),s=t.timeLabel??je(t.hass);for(const e of t.series)if(Le(e)&&!((e.intervalMs??0)>0))throw new Error(`Chart "${t.id}": series "${e.id}" needs intervalMs for a ${"bar"===e.kind?"bar":"step"} series.`);const l=t.series.map(t=>({series:t,points:[...t.points].filter(t=>Number.isFinite(t.t)).sort((t,e)=>t.t-e.t)})),c=Math.min(...l.map(({points:t})=>t.length?t[0].t:1/0)),d=Math.max(...l.map(({series:t,points:e})=>e.length?e[e.length-1].t+(Le(t)?t.intervalMs??0:0):-1/0)),h=Math.max(0,...t.series.map(t=>t.maxGapMs??0))/2||18e5,m=t.domain??(d===c&&Number.isFinite(c)?{start:c-h,end:d+h}:{start:c,end:d}),p=l.map(({series:t,points:e})=>({series:t,points:e.filter(e=>((t,e)=>Le(t)?e.t<m.end&&e.t+t.intervalMs>m.start:e.t>=m.start&&e.t<=m.end)(t,e))})),f=t.axes.secondary,u=t=>!!f&&"secondary"===t.axis,y=t=>p.filter(({series:e})=>u(e)===t).flatMap(({points:t})=>t.map(t=>t.v).filter(ae)),g=y(!1),v=y(!0),x=!(m.end>m.start)||!g.length&&!v.length,b=me(g,{...t.axes.primary,lines:o}),$=f&&v.length?me(v,{...f,lines:o}):void 0,w=g.length>0||!$,_=w?b.ticks.map(e=>t.axes.primary.format(e,b)):[],k=$&&f?$.ticks.map(t=>f.format(t,$)):void 0,M=t=>Math.max(Jt,function(t){return Math.max(0,...t.map(t=>pe(t)))}(t)+12),A=r.map(t=>function(t){const e=ve(String(t??""));return e.length>8?`${e.slice(0,7).join("")}…`:e.join("")}(t.label)),S=A.some(Boolean)?Math.max(Jt,Math.max(...A.map(t=>xe(t)))+12):0,C=Math.max(w?M(_):Yt,S),E={left:k?M(k):Yt,right:i-(x?Jt:C),top:Vt,bottom:a-Zt},z=oe(m.end>m.start?[m.start,m.end]:[0,1],[E.left,Math.max(E.left+1,E.right)]),N=oe([b.min,b.max],[E.bottom,E.top]),T=$?oe([$.min,$.max],[E.bottom,E.top]):void 0,F={width:i,height:a,totalHeight:n,plot:E,x:z,y:{primary:N,secondary:T},xPercent:t=>z(t)/i*100};if(x)return{...F,empty:!0,gridY:[],axisLabels:{primary:[]},ticks:[],series:[],extremes:[],lanes:[],bands:[],markers:[],selectable:[],intervalSelection:!1,hasGaps:!1};const P=!w&&$&&T?$.ticks.map(t=>T(t)):b.ticks.map(t=>N(t)),U={primary:w?b.ticks.map((t,e)=>({y:N(t),text:_[e]})):[],secondary:$&&T&&k?$.ticks.map((t,e)=>({y:T(t),text:k[e]})):void 0},O=function(t,e,i,a={}){const{start:r,end:n}=t;if(!(n>r))return Number.isFinite(r)?[r]:[];const o=n-r,s=a.charPx??5.8,l=a.gapPx??8,c=new Map,d=t=>{let e=c.get(t);return void 0===e&&(e=pe(i(t),s),c.set(t,e)),e},h=[...a.stepsMs??Qt].filter(t=>t>0).sort((t,e)=>t-e);for(const t of h){const i=Math.floor(o/t+1e-9)+1;if(i<2)continue;const a=t/o*e;if(a<l+s)continue;const c=Array.from({length:i},(e,i)=>r+i*t),h=c[i-1],m=Math.abs(n-h)<1,p=c.slice(1).every((t,e)=>(0===e?d(c[0]):d(c[e])/2)+(e+1===i-1&&m?d(t):d(t)/2)+l<=a),f=m||d(h)/2<=(n-h)/o*e+Jt;if(p&&f)return c}return d(r)+d(n)+l<=e?[r,n]:[r]}(m,E.right-E.left,s,{stepsMs:t.tickStepsMs}),H=O.map((t,e)=>({t:t,x:z(t),text:s(t),anchor:0===e?"start":e===O.length-1&&Math.abs(m.end-t)<1?"end":"middle"})),I=t=>u(t)&&T?T:N,L=(t,e)=>ie(t(e),E.top,E.bottom),D=(t,e)=>Math.min(e.t+t.intervalMs,m.end),j=(t,e)=>Le(t)?z((Math.max(e.t,m.start)+D(t,e))/2):z(e.t);let R=!1;const W=[],G=p.map(({series:t,points:e})=>{const i=I(t),a=Le(t),r=function(t,e={}){const i=[];let a=[];const r=()=>{a.length&&i.push(a),a=[]};for(const i of t){if(!ae(i.v)){r();continue}const t=a[a.length-1];if(t){const a=i.t-t.t,n=void 0!==e.intervalMs&&Math.abs(a-e.intervalMs)>=6e4,o=void 0!==e.maxGapMs&&a>e.maxGapMs;(n||o)&&r()}a.push(i)}return r(),i}(e,{intervalMs:a?t.intervalMs:void 0,maxGapMs:t.maxGapMs});(r.length>1||e.some(t=>!ae(t.v)))&&(R=!0);const n=r.flat(),o={series:t,segments:[]},s=t=>z(Math.max(t.t,m.start));if("bar"===t.kind){const e=i(ie(0,i.domain[0],i.domain[1])),a=ze(t);o.bars=n.map(r=>({..._e(s(r),z(D(t,r)),L(i,r.v),e,t.barFit),point:r,fill:t.colorAt?.(r)||a}))}else{const e=t.area??"secondary"!==t.emphasis;if(o.segments=r.map(r=>{const n=r.map(e=>({x:s(e),y:L(i,e.v),x1:a?z(D(t,e)):s(e)})),o=a?function(t){return t.map((t,e)=>`${e?"L":"M"} ${be(t.x,t.y)} L ${be(t.x1,t.y)}`).join(" ")}(n):"smooth"===t.curve?function(t){if(!t.length)return"";if(1===t.length)return $e(t[0]);let e=`M ${be(t[0].x,t[0].y)}`;for(let i=0;i<t.length-1;i++){const a=t[i],r=t[i+1],n=t[i-1]||a,o=t[i+2]||r,s=a.x+(r.x-n.x)/6,l=a.y+(r.y-n.y)/6,c=r.x-(o.x-a.x)/6,d=r.y-(o.y-a.y)/6;e+=` C ${be(s,l)}, ${be(c,d)}, ${be(r.x,r.y)}`}return e}(n):function(t){return 1===t.length?$e(t[0]):t.map((t,e)=>`${e?"L":"M"} ${be(t.x,t.y)}`).join(" ")}(n),l=a?n[n.length-1].x1:n[n.length-1].x;return e?{line:o,area:we(o,n[0].x,l,E.bottom)}:{line:o}}),t.colorAt){const e=t.colorBlend??(a?"hard":"smooth"),i=Math.max(1,E.right-E.left),r=t=>ie((t-E.left)/i,0,1);o.stops=n.flatMap((i,o)=>{const l=t.colorAt?.(i);if("smooth"===e)return[{offset:r(z(i.t)),color:l}];const c=n[o+1],d=a?z(D(t,i)):c?z(c.t):s(i);return[{offset:r(s(i)),color:l},{offset:r(d),color:l}]})}}if(t.extremes){const{min:e,max:a}=ke(n);if(e&&a&&e.v<a.v)for(const[r,n]of[[a,"H"],[e,"L"]]){const e=L(i,r.v),a="bar"===t.kind&&e>i(0);W.push({x:j(t,r),y:a?Math.min(e+9,E.bottom+9):Math.max(11,e-9),text:n})}}return o}),B=Math.max(0,E.right-E.left),q=r.map((t,e)=>{const r=a+6+e*Kt,n={x:E.left,y:r+6,width:B,height:10},o=(t.periods??[]).flatMap(e=>{const i=Math.max(e.start,m.start),a=Math.min(e.end,m.end);if(!(a>i))return[];const r=Math.min(B,Math.max(3,z(a)-z(i)));return[{period:e,tone:Pe(t,e),x:ie(z(i),E.left,E.left+B-r),width:r}]}),s=t.marker?.t,l=E.right+12-2;return{lane:t,y:r,track:n,label:{x:l,y:r+11,text:A[e],room:Math.max(0,i-l)},periods:o,marker:ae(s)&&s>=m.start&&s<=m.end?{x:z(s)}:void 0}}),V=(t.bands??[]).flatMap(t=>{const e=Math.max(t.start,m.start),i=Math.min(t.end,m.end);if(!(i>e))return[];const a=z(e),r=Math.max(0,Math.min(z(i),E.left+B)-a);return[{band:t,x:a,width:r,label:!!t.label&&r>=xe(t.label,"typical")+8?{x:a+4,y:E.top+8,text:t.label}:void 0}]}),Z=[],Y=(t.markers??[]).map((t,e)=>({marker:t,order:e})).filter(({marker:t})=>ae(t.t)&&t.t>=m.start&&t.t<=m.end).sort((t,e)=>t.marker.t-e.marker.t||t.order-e.order).map(({marker:t,order:e})=>{const i=z(t.t);let a;if(t.label){const e=xe(t.label),r=i-E.left<=E.right-i?"start":"end";for(const n of[r,"start"===r?"end":"start"]){const r="start"===n?i+4:i-4-e,o=r+e,s=Z.every(([t,e])=>o+8<=t||r>=e+8);if(r>=E.left&&o<=E.right&&s){Z.push([r,o]),a={x:"start"===n?r:o,y:Vt-7,text:t.label,anchor:n};break}}}return{order:e,entry:{marker:t,x:i,label:a}}}).sort((t,e)=>t.order-e.order).map(({entry:t})=>t),J=p.find(({series:t,points:e})=>!u(t)&&e.some(t=>ae(t.v)))??p.find(({points:t})=>t.some(t=>ae(t.v))),K=J?.series,X=(J?.points??[]).filter(t=>ae(t.v)),Q=Le(K),tt=!ae(e.selectedT),et=e.now;let it,at,rt,nt,ot,st,lt,ct,dt=1/0,ht=!1;if(r.length){const t=J?.points??[],i=tt?et:e.selectedT,a=K.intervalMs;if(Q)lt=function(t,e,i){const a=[],r=t=>{(!a.length||t>a[a.length-1])&&a.push(t)},n=(i.end-i.start)/e<=1500;let o=i.start;for(const i of t){if(n&&i.t>o)for(let t=Math.ceil((i.t-o)/e-1e-9);t>=1;t--)r(Math.max(o,i.t-t*e));r(i.t),o=Math.max(o,i.t+e)}if(n)for(let t=o;t<i.end;t+=e)r(t);return a}(X,a,m),dt=a/2;else{const t=function(t,e,i){const a=e.end-e.start,r=t.map(t=>t.t),n=r.slice(1).map((t,e)=>t-r[e]).filter(t=>t>0).sort((t,e)=>t-e),o=Math.max(1,a/1500,n.length?n[Math.floor(n.length/2)]:a/24),s=new Set(r),l=(t,e)=>{for(let i=t+o;i<e-o/2;i+=o)s.add(Math.round(i))};if(r.length){for(let t=r[0]-o;t>e.start+o/2;t-=o)s.add(Math.round(t));r.slice(1).forEach((t,e)=>{t-r[e]>1.5*o&&l(r[e],t)}),l(r[r.length-1],e.end)}else l(e.start,e.end);for(const t of[e.start,e.end,...i])Number.isFinite(t)&&t>=e.start&&t<=e.end&&s.add(t);return{steps:[...s].sort((t,e)=>t-e),spacing:o}}(X,m,q.flatMap(({lane:t,periods:e})=>[...e.flatMap(({period:t})=>[Math.max(t.start,m.start),Math.min(t.end,m.end)]),...ae(t.marker?.t)?[t.marker?.t]:[]]));lt=t.steps,dt=t.spacing/2}const r=lt.length-1,n=i<Math.min(m.start,lt[0])||(Q?i>=m.end:i>m.end);if(!tt&&n)it=i<m.start?0:r,at=i,rt=z(ie(i,m.start,m.end)),ot=st=i,ct={start:i,end:i},ht=!0;else if(Q){it=i<lt[0]?0:n?r:Me(lt.map(t=>({t:t})),i);const e=lt[it],o=Math.min(e+a,lt[it+1]??1/0,m.end),s=tt&&!n;at=s?et:e,rt=z(s?et:(Math.max(e,m.start)+o)/2),ot=at,st=e,ct=s?{start:et,end:et}:{start:e,end:o},nt=De(K,t,ot)}else it=Ae(lt.map(t=>({t:t})),ie(i,m.start,m.end)),at=lt[it],rt=z(at),ot=st=at,ct={start:at,end:at},nt=De(K,t,at,dt)}else{let t=!0;if(tt)if(et<m.start||et>m.end)it=et<m.start?0:X.length-1,at=X[it].t,rt=j(K,X[it]);else if(Q){it=Me(X,et);const t=X[it],e=et>=t.t&&et<t.t+K.intervalMs;at=e?et:t.t,rt=e?z(et):j(K,t)}else it=Ae(X,et),at=X[it].t,rt=z(at);else{const i=e.selectedT;it=Q?Me(X,i):Ae(X,i),De(K,J?.points??[],i)===X[it]?(at=X[it].t,rt=j(K,X[it])):(t=!1,at=i,rt=z(ie(i,m.start,m.end)))}nt=t?X[it]:void 0,ot=at,st=nt?.t??at}const mt=t=>{if(!ct||ht)return;let e,i=0;for(const{period:a}of t){const t=ct.end>ct.start?Math.min(a.end,ct.end)-Math.max(a.start,ct.start):ct.start>=a.start&&ct.start<a.end?1:0;t>0&&t>=i&&(e=a,i=t)}return e},pt={t:at,x:rt,index:it,followsNow:tt,values:p.map(({series:t,points:e})=>{let i;return i=t===K?nt:De(t,e,Le(t)?ot:st,dt),i?{series:t,point:i,y:L(I(t),i.v)}:{series:t}}),periods:q.map(({lane:t,periods:e})=>({lane:t,period:mt(e)})),...ct?{range:ct}:{}},ft=z(et),ut=!1!==t.nowMarker&&et>=m.start&&et<=m.end&&ft>=E.left&&ft<=E.right;return{...F,empty:!1,gridY:P,axisLabels:U,ticks:H,series:G,now:ut?{x:ft}:void 0,extremes:W,lanes:q,bands:V,markers:Y,selection:pt,selectable:X,selectableSeries:K,intervalSelection:Q,hasGaps:R,...lt?{steps:lt}:{}}}const We="No data";function Ge(t){const e=t.selection;if(!e)return[];const i=e.range??{start:e.t,end:e.t};return e.periods.flatMap(({lane:t,period:e})=>{const a=[];e&&a.push({laneId:t.id,kind:"period",tone:Pe(t,e),color:t.muted?void 0:e.color,text:Ie(t,e)});const r=t.marker;return r?.label&&(i.end>i.start?r.t>=i.start&&r.t<i.end:r.t===i.start)&&a.push({laneId:t.id,kind:"marker",text:`${t.label} ${r.label}`.trim()}),a})}function Be(t){const e=t.selection;if(!e)return[];const i=e.range??{start:e.t,end:e.t};return t.bands.flatMap(({band:t})=>t.label&&(t=>i.end>i.start?Math.min(t.end,i.end)>Math.max(t.start,i.start):i.start>=t.start&&i.start<t.end)(t)?[t.label]:[])}const qe="var(--family-chart-period-hatch, color-mix(in srgb, var(--primary-text-color) 50%, transparent))",Ve="var(--family-chart-band, color-mix(in srgb, var(--primary-text-color) 14%, transparent))",Ze="var(--family-chart-period-outline, color-mix(in srgb, var(--primary-text-color) 60%, transparent))";function Ye(t,e){const i=He(t,e);return"extra"===t?`repeating-linear-gradient(135deg, ${qe} 0 1px, transparent 1px 4px), ${i}`:"warning"===t?`repeating-linear-gradient(90deg, ${qe} 0 1.5px, transparent 1.5px 4px), ${i}`:i}class Je{constructor(t,e={}){this.host=t,this.widths=new Map,this.selections=new Map,this.previews=new Map,this.dragging=new Set,this.bodies=new Map,this.bodyIds=new WeakMap,this.refs=new Map,this.descriptions=new Map,this.clockWanted=!1,this.connected=!1,this.fallbackWidth=e.fallbackWidth??360,this.clockMs=e.clockMs??3e4,t.addController(this)}width(t){return this.widths.get(t)??this.fallbackWidth}setWidth(t,e){const i=Math.round(e);i>0&&this.widths.get(t)!==i&&(this.widths.set(t,i),this.host.requestUpdate())}selected(t){return this.previews.get(t)??this.selections.get(t)}select(t,e){(this.previews.delete(t)||this.selections.get(t)!==e)&&(void 0===e?this.selections.delete(t):this.selections.set(t,e),this.host.requestUpdate())}preview(t,e){this.previews.get(t)!==e&&(void 0===e?this.previews.delete(t):this.previews.set(t,e),this.host.requestUpdate())}hostConnected(){this.connected=!0,this.clockWanted&&this.host.requestUpdate(),this.observer||"undefined"==typeof ResizeObserver||(this.observer=new ResizeObserver(t=>{for(const e of t){const t=this.bodyIds.get(e.target);t&&this.setWidth(t,e.contentRect.width)}}),this.bodies.forEach(t=>this.observer?.observe(t)))}hostUpdate(){this.clockWanted=!1}hostUpdated(){this.clockWanted&&this.connected&&void 0===this.clock?this.clock=setInterval(()=>this.host.requestUpdate(),this.clockMs):this.clockWanted&&this.connected||void 0===this.clock||(clearInterval(this.clock),this.clock=void 0),this.fitLaneLabels()}fitLaneLabels(){for(const t of this.bodies.values())for(const e of t.querySelectorAll("text.family-chart-lane-label")){const t=`${e.dataset.room}|${e.textContent}`;if(e.dataset.fit===t||"function"!=typeof e.getComputedTextLength)continue;e.dataset.fit=t,e.removeAttribute("textLength"),e.removeAttribute("lengthAdjust");const i=Number(e.dataset.room);i>0&&e.getComputedTextLength()>i&&(e.setAttribute("textLength",String(i)),e.setAttribute("lengthAdjust","spacingAndGlyphs"))}}hostDisconnected(){this.connected=!1,this.observer?.disconnect(),this.observer=void 0,void 0!==this.clock&&clearInterval(this.clock),this.clock=void 0,this.dragging.clear(),this.previews.clear()}bodyRef(t){let e=this.refs.get(t);return e||(e=e=>{const i=this.bodies.get(t);i!==e&&(i&&this.observer?.unobserve(i),e?(this.bodies.set(t,e),this.bodyIds.set(e,t),this.observer?.observe(e)):this.bodies.delete(t))},this.refs.set(t,e)),e}describe(t,e,i){const[a,r]=e.x.domain,n=`${e.selectable.length} points from ${i(a)} to ${i(r)}.`;if(!e.lanes.length&&!e.markers.length&&!e.bands.length)return n;const o=JSON.stringify([n,e.lanes.map(({lane:t,periods:e,marker:i})=>[t.label,t.muted,t.mutedLabel,i?[t.marker?.t,t.marker?.label]:0,e.map(({period:t})=>[t.start,t.end,t.label,t.tone])]),e.markers.map(({marker:t})=>[t.t,t.label]),e.bands.map(({band:t})=>[t.start,t.end,t.label])]),s=this.descriptions.get(t);if(s?.key===o)return s.text;const l=(t,e)=>`${i(Math.max(t,a))}–${i(Math.min(e,r))}`,c=[n,...e.lanes.map(({lane:t,periods:e,marker:a})=>{const r=e.map(({period:e})=>`${Ie({...t,label:""},e)} ${l(e.start,e.end)}`);return a&&t.marker&&r.push(t.marker.label?`${t.marker.label} (${i(t.marker.t)})`:`marker at ${i(t.marker.t)}`),`${t.label}: ${r.join(", ")||"no periods"}.`}),...e.markers.flatMap(({marker:t})=>t.label?[`${t.label}: ${i(t.t)}.`]:[]),...e.bands.map(({band:t})=>`${t.label||"Shaded"}: ${l(t.start,t.end)}.`)].join(" ");return this.descriptions.set(t,{key:o,text:c}),c}render(t){const e=t.id,i=t.selectionGroup??e,a=t.timeLabel??je(t.hass),r=t.now??Date.now(),n=Re(t,{width:this.width(e),selectedT:this.selected(i),now:r}),[o,s]=n.x.domain;(n.now||!n.empty&&n.selection?.followsNow&&r>=o&&r<=s)&&(this.clockWanted=!0);const l=function(t,e={}){const i=t.selection;if(t.empty||!i)return V;const a=e.timeLabel??je(e.hass);return G`<div class="family-chart-readout">
    <span>${a(i.t)}</span>
    ${[...i.values.map(({series:e,point:i})=>{if(!i){const i=t.steps?function(t){const{min:e,max:i}=ke(t.points),a=[e,i].map(e=>e?t.format(e.v):"");return a[0].length>a[1].length?a[0]:a[1]}(e):"";return i?G`<strong class="family-chart-no-value family-chart-no-value-sized" data-series=${e.id} role="img" aria-label=${We}><b>–</b><i
              class="family-chart-value-sizer" aria-hidden="true">${i}</i></strong>`:G`<strong class="family-chart-no-value" data-series=${e.id} role="img" aria-label=${We}>–</strong>`}const a=("secondary"===e.emphasis||"secondary"===e.axis)&&!e.colorAt?Xe(e):void 0;return G`<strong data-series=${e.id} style=${a?`color:${a}`:V}>${e.format(i.v)}</strong>`}),...e.periods?Ge(t).map(Ke):[]]}
    ${e.extra??V}
  </div>`}(n,{timeLabel:a}),c=function(t,e={}){return G`<div class="family-chart-legend">
    ${[...t.map(t=>G`<span data-series=${t.id}><i style=${`background:${e.swatches?.[t.id]||function(t){if(!t.colorAt)return ze(t);const e=[],i=t.points.filter(t=>"number"==typeof t.v&&Number.isFinite(t.v));for(const a of i.sort((t,e)=>t.v-e.v)){const i=t.colorAt(a);i&&!e.includes(i)&&e.push(i)}if(e.length<2)return e[0]||ze(t);return`linear-gradient(90deg, ${(e.length<=Qe?e:Array.from({length:Qe},(t,i)=>e[Math.round(i*(e.length-1)/(Qe-1))])).join(", ")})`}(t)}`}></i>${t.label}</span>`),...(e.periods??[]).map(t=>G`<span data-period=${t.tone}><i class="family-chart-period-swatch"
          style=${`background:${Ye(t.tone,t.color)}`}></i>${t.label}</span>`),...(e.bands??[]).map(t=>G`<span data-band=${"tint"===t.pattern?"tint":"hatched"}><i class="family-chart-band-swatch"
          style=${`background:${function(t="hatched",e){const i=Oe(e)||Ve;return"tint"===t?`color-mix(in srgb, ${i} 55%, transparent)`:`repeating-linear-gradient(135deg, ${i} 0 1.5px, transparent 1.5px 4px)`}(t.pattern,t.color)}`}></i>${t.label}</span>`)]}
    ${e.gapNote&&!1!==e.show?G`<span class="family-chart-gap-note">${e.gapNote}</span>`:V}
  </div>`}(t.series),d=t.lanes?.length?function(t){return G`<div class="family-chart-periods">${Ge(t).map(Ke)}</div>`}(n):V;return n.empty?{model:n,readout:l,legend:c,periods:d,svg:(h=n.totalHeight,m={message:t.emptyMessage||"No data for this period"},p=this.bodyRef(e),G`<div
    class="family-chart-body family-chart-empty"
    style=${`min-height:${h}px`}
    ${p?Mt(p):V}
  >
    ${Tt(m)}
  </div>`)}:{model:n,readout:l,legend:c,periods:d,svg:this.renderSvg(t,n,i,a)};var h,m,p}renderSvg(t,e,i,a){const{id:r}=t,{plot:n,width:o,height:s,totalHeight:l}=e,c=e.selection,{selectable:d,intervalSelection:h}=e,m=e.steps?e.steps.map(t=>({t:t})):d,p=function(t,e){const i=t.selection;if(!i)return"";const a=i.values.length>1;return[e(i.t),...i.values.map(({series:t,point:e})=>{const i=e?t.format(e.v):We;return a?`${t.label} ${i}`:i}),...Ge(t).map(t=>t.text),...Be(t)].join(" · ")}(e,a),f=(t,e)=>Ce(r,t.id,e),u=(t,a=!1)=>{const r=t.currentTarget.getBoundingClientRect();if(!r.width||!m.length)return;const s=(t.clientX-r.left)/r.width*o,l=e.x.invert(Math.min(n.right,Math.max(n.left,s))),c=h?Me(m,l):Ae(m,l);c<0||(a?this.preview(i,m[c].t):this.select(i,m[c].t))},y=t=>{this.dragging.delete(r);try{const e=t.currentTarget;e.hasPointerCapture?.(t.pointerId)&&e.releasePointerCapture(t.pointerId)}catch{}},g=t=>{"Enter"!==t.key&&" "!==t.key||t.stopPropagation()},v=e.series.map(({series:t,stops:e,segments:i})=>i.some(t=>t.area)||e?B`
        ${e?B`<linearGradient id=${f(t,"stroke")} gradientUnits="userSpaceOnUse"
              x1=${n.left} x2=${n.right} y1="0" y2="0">
              ${e.map(t=>B`<stop offset=${`${(100*t.offset).toFixed(2)}%`} stop-color=${t.color}></stop>`)}
            </linearGradient>`:V}
        ${i.some(t=>t.area)?B`<linearGradient id=${f(t,"area")} gradientUnits="userSpaceOnUse"
              x1="0" x2="0" y1=${n.top} y2=${n.bottom}>
              <stop offset="0%" stop-color="white" stop-opacity="0.28"></stop>
              <stop offset="100%" stop-color="white" stop-opacity="0.04"></stop>
            </linearGradient>
            <mask id=${f(t,"fade")} maskUnits="userSpaceOnUse" x="0" y="0" width=${o} height=${s}>
              <rect x="0" y="0" width=${o} height=${s} fill=${`url(#${f(t,"area")})`}></rect>
            </mask>`:V}
      `:V),x=t=>Ce(r,String(t),"band"),b=(t,e)=>Ce(r,t,"warning"===e?"bars":"hatch"),$=[...e.bands.map(({band:t},e)=>{const i=Oe(t.color);return"tint"===t.pattern?V:B`<pattern id=${x(e)} patternUnits="userSpaceOnUse" width="6" height="6" patternTransform="rotate(45)">
              <line class="family-chart-band-line" x1="3" x2="3" y1="0" y2="6"
                style=${i?`stroke:${i}`:V}></line>
            </pattern>`}),...e.lanes.flatMap(({lane:t,periods:e})=>[e.some(t=>"extra"===t.tone)?B`<pattern id=${b(t.id,"extra")} patternUnits="userSpaceOnUse" width="4" height="4" patternTransform="rotate(45)">
              <line class="family-chart-period-hatch-line" x1="2" x2="2" y1="0" y2="4"></line>
            </pattern>`:V,e.some(t=>"warning"===t.tone)?B`<pattern id=${b(t.id,"warning")} patternUnits="userSpaceOnUse" width="5" height="5">
              <line class="family-chart-period-hatch-line family-chart-period-bars-line" x1="2.5" x2="2.5" y1="0" y2="5"></line>
            </pattern>`:V])],w=e.bands.map(({band:t,x:e,width:i,label:a},r)=>{const o="tint"===t.pattern,s=Oe(t.color);return B`<rect class="family-chart-band" data-pattern=${o?"tint":"hatched"}
          x=${e} y=${n.top} width=${i} height=${n.bottom-n.top}
          style=${o?s?`fill:${s}`:V:`fill:url(#${x(r)})`}></rect>
        ${a?B`<text class="family-chart-band-label" x=${a.x} y=${a.y}>${a.text}</text>`:V}`}),_=e.lanes.length?e.lanes[0].y:l,k=e.lanes.length?e.lanes[e.lanes.length-1].y+Kt:l,M=(t,i,a)=>e.lanes.length?B`<line class=${t} data-part="lanes" x1=${i} x2=${i} y1=${_} y2=${k}
            style=${a??V}></line>`:V,A=t=>"family-chart-marker"+(t?" family-chart-marker-dash":""),S=t=>{const e=Oe(t);return e?`stroke:${e}`:void 0},C=e.markers.map(({marker:t,x:e,label:i})=>B`<line class=${A(t.dash)} x1=${e} x2=${e} y1=${i?1:n.top} y2=${n.bottom}
          style=${S(t.color)??V}></line>
        ${i?B`<text class=${"family-chart-marker-label"+("end"===i.anchor?" family-chart-marker-label-end":"")}
              x=${i.x} y=${i.y}>${i.text}</text>`:V}`),E=e.lanes.length?e.markers.map(({marker:t,x:e})=>M(A(t.dash),e,S(t.color))):[],z=e.lanes.map(({lane:t,y:e,track:i,label:a,periods:r,marker:n})=>B`<g class="family-chart-lane" data-lane=${t.id} ?data-muted=${!!t.muted}>
        <title>${t.label}</title>
        <rect class="family-chart-lane-track" x=${i.x} y=${i.y} width=${i.width} height=${i.height}
          rx=${i.height/2}></rect>
        ${r.map(({period:e,tone:a,x:r,width:n})=>{const o="active"===a?12:"done"===a?6:i.height,s=i.y-(o-i.height)/2,l=Math.min(o,n)/2,c="muted"===a?void 0:Oe(e.color);return B`<rect class="family-chart-period" data-tone=${a} x=${r} y=${s} width=${n}
              height=${o} rx=${l}
              style=${c?`fill:${c}`:V}></rect>
            ${(t=>"extra"===t||"warning"===t)(a)?B`<rect class="family-chart-period-hatch" data-pattern=${"warning"===a?"bars":"hatch"}
                  x=${r} y=${s} width=${n} height=${o} rx=${l}
                  style=${`fill:url(#${b(t.id,a)})`}></rect>`:V}`})}
        ${n?B`<line class="family-chart-lane-marker" x1=${n.x} x2=${n.x} y1=${e+2} y2=${e+Kt-2}>${t.marker?.label?B`<title>${t.marker.label}</title>`:V}</line>`:V}
        <text class="family-chart-lane-label" x=${a.x} y=${a.y} data-room=${a.room.toFixed(1)}>${a.text}</text>
      </g>`),N=e.lanes.length?[e.now?M("family-chart-now",e.now.x):V,c?M("family-chart-cursor",c.x):V]:[],T=t.description??this.describe(r,e,a),F=new Set(c?.values.map(t=>t.point).filter(Boolean)),P=e.series.map(({series:t,segments:e,bars:i,stops:a})=>{if(i)return i.map(e=>B`<rect class=${"family-chart-bar"+(F.has(e.point)?" selected":"")}
            data-series=${t.id} x=${e.x} y=${e.y} width=${e.width} height=${e.height} rx="2.5"
            style=${`fill:${e.fill}`}></rect>`);const r="secondary"===t.emphasis?"secondary":"primary",n=((t,e)=>e?`url(#${f(t,"stroke")})`:ze(t))(t,a);return B`
        ${e.map(e=>e.area?B`<path class="family-chart-area" data-series=${t.id} d=${e.area}
                mask=${`url(#${f(t,"fade")})`}
                style=${`fill:${t.areaColor||n}`}></path>`:V)}
        ${"primary"===r?e.map(t=>B`<path class="family-chart-shadow" d=${t.line}></path>`):V}
        ${e.map(e=>B`<path class="family-chart-line" data-series=${t.id} data-emphasis=${r}
            d=${e.line} style=${`stroke:${n}`}></path>`)}
      `}),U=e.series.find(({series:t})=>"secondary"===t.axis)?.series,O=t.axes.secondary?.color??(U?Xe(U):void 0);return G`<div class="family-chart-body" ${Mt(this.bodyRef(r))}>
      <svg
        class="family-chart"
        data-chart-id=${r}
        viewBox=${`0 0 ${o} ${l}`}
        role="slider"
        tabindex="0"
        aria-label=${t.label}
        aria-valuemin="0"
        aria-valuemax=${Math.max(0,m.length-1)}
        aria-valuenow=${c?.index??0}
        aria-valuetext=${c&&t.valueText?t.valueText(c):p}
        @keydown=${t=>{if(g(t),!c)return;const e=function(t,e,i){if("Escape"===t)return"now";if(i<=0)return;const a=Math.max(1,Math.round(i/8)),r=ie(e,0,i-1);let n;switch(t){case"ArrowLeft":case"ArrowDown":n=r-1;break;case"ArrowRight":case"ArrowUp":n=r+1;break;case"PageDown":n=r-a;break;case"PageUp":n=r+a;break;case"Home":n=0;break;case"End":n=i-1;break;default:return}return ie(n,0,i-1)}(t.key,c.index,m.length);void 0!==e&&("now"===e&&c.followsNow||(t.preventDefault(),this.select(i,"now"===e?void 0:m[e].t)))}}
        @keyup=${g}
        @pointerdown=${t=>{t.stopPropagation(),this.dragging.add(r);try{t.currentTarget.setPointerCapture(t.pointerId)}catch{}"touch"!==t.pointerType&&t.preventDefault(),u(t)}}
        @pointermove=${e=>{const i=this.dragging.has(r);("mouse"===e.pointerType&&"press"!==t.selectOn||i)&&("touch"!==e.pointerType&&e.preventDefault(),u(e,!i))}}
        @pointerup=${y}
        @pointercancel=${y}
        @pointerleave=${t=>{y(t),"mouse"===t.pointerType&&this.preview(i,void 0)}}
        @click=${t=>t.stopPropagation()}
      >
        <title>${p}</title>
        <desc>${T}</desc>
        <defs>${[...v,...$]}</defs>
        ${[...w,...e.gridY.map(t=>B`<line class="family-chart-grid" x1=${n.left} x2=${n.right} y1=${t} y2=${t}></line>`)]}
        ${e.ticks.map(t=>B`<line class="family-chart-time-line" x1=${t.x} x2=${t.x} y1=${n.top} y2=${n.bottom}></line>`)}
        ${[...P,...C,...z,...E,...N]}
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
    </div>`}}function Ke(t){return G`<span class="family-chart-readout-period" data-lane=${t.laneId} data-kind=${t.kind} data-tone=${t.tone??V}><i
    class=${"marker"===t.kind?"family-chart-lane-marker-swatch":"family-chart-period-swatch"}
    style=${"marker"===t.kind?V:`background:${Ye(t.tone,t.color)}`}></i>${t.text}</span>`}function Xe(t){return t.color||("secondary"===t.emphasis?"var(--family-chart-series-2, var(--secondary-text-color))":ze(t))}const Qe=6;const ti=o`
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
    border: 1px solid ${n(Ze)};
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
    fill: ${n(Ve)};
    opacity: 0.55;
  }
  .family-chart-band-line {
    stroke: ${n(Ve)};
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
    fill: ${n(He("planned"))};
    stroke: ${n(Ze)};
    stroke-width: 1;
    vector-effect: non-scaling-stroke;
  }
  .family-chart-period[data-tone="active"] {
    fill: ${n(He("active"))};
    animation: family-chart-period-pulse var(--family-chart-period-active-duration, 2.4s) ease-in-out infinite;
  }
  .family-chart-period[data-tone="done"] {
    fill: ${n(He("done"))};
  }
  .family-chart-period[data-tone="extra"] {
    fill: ${n(He("extra"))};
  }
  .family-chart-period[data-tone="warning"] {
    fill: ${n(He("warning"))};
  }
  .family-chart-period[data-tone="muted"] {
    fill: ${n(He("muted"))};
  }
  .family-chart-period-hatch {
    stroke: none;
    pointer-events: none;
  }
  .family-chart-period-hatch-line {
    stroke: ${n(qe)};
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
`,ei="sensor.real_electricity_price_hourly_prices_yesterday",ii="sensor.real_electricity_price_hourly_prices_today",ai="sensor.real_electricity_price_hourly_prices_tomorrow",ri="sensor.real_electricity_price_current_price",ni="number.real_electricity_price_acceptable_price",oi="€/kWh",si=36e5,li=[6,8,12,16,24,48],ci={fill_color:["rgba(56, 199, 243, 0.18)"],marker_color:["#38c7f3"],grid_color:["rgba(255, 255, 255, 0.14)","var(--divider-color, rgba(127, 127, 127, 0.25))"],chart_background:["rgba(33, 52, 62, 0.88)","color-mix(in srgb, var(--card-background-color, #303446) 94%, var(--primary-color, #c39ce3))"]};function di(t,e,i){const a=Number(t);if(Number.isFinite(a))return Math.max(e,Math.min(i,a))}function hi(t){if("number"==typeof t&&Number.isFinite(t))return t;if("string"==typeof t){const e=Number(t);if(Number.isFinite(e))return e;const i=new Date(t).getTime();if(Number.isFinite(i))return i}}function mi(...t){for(const e of t){if(null==e||""===e)continue;const t=Number(e);if(Number.isFinite(t))return t}}function pi(t){const e=t?.attributes?.hourly_prices;return Array.isArray(e)?e.reduce((t,e)=>{const i=e,a=Array.isArray(i)?hi(i[0]):hi(i.start_time)??hi(i.x),r=Array.isArray(i)?mi(i[1]):mi(i.actual_price,i.price,i.y,i.nord_pool_price);return void 0===a||void 0===r||t.push({timestamp:a,value:r,sourceTimestamp:a}),t},[]).sort((t,e)=>t.timestamp-e.timestamp):[]}function fi(t){return"line"===(t.chart_type||t.graph_type)?"line":"bar"}function ui(t){return"click"===t.selector_mode?"click":"hover"}function yi(t,e){const i=t[e],a="string"==typeof i?i.trim():"",r=t=>t.replace(/\s+/g,"").toLowerCase();if(a&&!ci[e].some(t=>r(t)===r(a)))return a}function gi(t){return di(t.height,120,360)||190}function vi(t){return Math.round(di(t.horizontal_lines,2,9)||5)}function xi(t){return Math.round(di(t.price_decimals,0,6)??4)}function bi(t){return Math.round(di(t.axis_decimals,0,4)??2)}function $i(t){return t.unit||oi}function wi(t){return $i(t).split("/")[0].trim()||void 0}function _i(t,e,i){return new Intl.DateTimeFormat("en-US",{...i,timeZone:e}).formatToParts(new Date(t)).reduce((t,e)=>("literal"!==e.type&&(t[e.type]=e.value),t),{})}function ki(t,e){const i=_i(t,e,{year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",second:"2-digit",hourCycle:"h23"}),a=Number(i.year),r=Number(i.month),n=Number(i.day),o=Number(i.hour),s=Number(i.minute),l=Number(i.second);return[a,r,n,o,s,l].every(Number.isFinite)?Date.UTC(a,r-1,n,o,s,l)-t:0}function Mi(t){const e=function(t){return Ot(t)}(t);if(e)try{const t=_i(Date.now(),e,{year:"numeric",month:"2-digit",day:"2-digit"}),i=Number(t.year),a=Number(t.month),r=Number(t.day);if(![i,a,r].every(Number.isFinite))return;const n=Date.UTC(i,a-1,r,0,0,0,0),o=ki(n,e);return n-ki(n-o,e)}catch{return}}function Ai(t){const e={yesterday_entity:ei,today_entity:ii,tomorrow_entity:ai,current_price_entity:ri,cheap_price_entity:ni,chart_type:"bar",selector_mode:"hover",height:190,horizontal_lines:5,price_decimals:4,axis_decimals:2,unit:oi,show_current_marker:!0,show_extremes:!0,show_stats:!0,card_background:"var(--ha-card-background, var(--card-background-color, #1f1f1f))",...t};for(const t of Object.keys(ci)){const i=yi(e,t);i?e[t]=i:delete e[t]}return e}class Si extends ct{constructor(){super(...arguments),this._charts=new Je(this)}static async getConfigElement(){return await customElements.whenDefined("real-electricity-price-card-editor"),document.createElement("real-electricity-price-card-editor")}static getStubConfig(){return{type:"custom:real-electricity-price-card",yesterday_entity:ei,today_entity:ii,tomorrow_entity:ai,current_price_entity:ri,chart_type:"bar"}}setConfig(t){this._config=Ai(t||{})}getCardSize(){const t=gi(this._config||{});return Math.max(3,Math.ceil((t+150)/50))}render(){if(!this._config)return G``;const t=Ai(this._config),e=function(t){const e=new Date;e.setHours(0,0,0,0);const i=Mi(t)??e.getTime();return{start:i,end:i+1728e5}}(this.hass),i=function(t,e,i){const a=e.yesterday_entity||ei,r=e.today_entity||ii,n=e.tomorrow_entity||ai,o=t?.states[a],s=t?.states[r],l=t?.states[n],c=[...pi(o),...pi(s),...pi(l)].reduce((t,e)=>(e.timestamp>=i.start&&e.timestamp<i.end&&t.set(e.timestamp,e),t),new Map),d=[s?void 0:r,l?void 0:n].filter(t=>Boolean(t));return{points:[...c.values()].sort((t,e)=>t.timestamp-e.timestamp),moreInfoEntityId:s?r:l?n:void 0,missingEntityIds:d}}(this.hass,t,e);if(!i.points.length)return this._renderUnavailable(t,i);const a=i.points,r=a.reduce((t,e)=>e.value<t.value?e:t,a[0]),n=a.reduce((t,e)=>e.value>t.value?e:t,a[0]),o=function(t,e){const i=e.current_price_entity||ri,a=t?.states[i]?.state,r=Number(a);return Number.isFinite(r)?r:void 0}(this.hass,t),s=i.moreInfoEntityId||t.current_price_entity||ri,l=this._renderChart(t,a,e);return G`
      <ha-card class="price-card" style=${this._cardStyle(t)}>
        <div class="price-content">
          ${this._renderHeader(t,s)}

          ${!1===t.show_stats?V:this._renderStats(t,a,r,n,o)}

          ${l}
        </div>
      </ha-card>
    `}_renderHeader(t,e){const i="string"==typeof t.name?t.name.trim():"";return i?G`
      <header class="family-header">
        <div class="family-brand"><ha-icon .icon=${"mdi:lightning-bolt"} aria-hidden="true"></ha-icon></div>
        <div class="family-identity"><h2 class="family-title">${i}</h2></div>
        ${e?G`<button type="button" class="family-icon-button price-details" aria-haspopup="dialog" aria-label=${`${i}: details`} title="Details" @click=${()=>this._openMoreInfo(e)}>${a="details",G`<ha-icon .icon=${mt[a]} aria-hidden="true"></ha-icon>`}</button>`:V}
      </header>
    `:V;var a}_cardStyle(t){return[`--rep-card-bg:${t.card_background}`,t.chart_background&&`--family-chart-background:${t.chart_background}`,t.grid_color&&`--family-chart-grid:${t.grid_color}`,t.marker_color&&`--family-chart-now:${t.marker_color}`].filter(Boolean).join(";")}_renderUnavailable(t,{missingEntityIds:e,moreInfoEntityId:i}){const a=e.length>=2,r=e.length?` Missing: ${e.join(", ")}`:"";return G`
      <ha-card class="price-card">
        <div class="price-content">
          ${this._renderHeader(t,i)}
          ${Nt(a?{tone:"error",title:"Price entities not found",message:r.trim()}:{tone:"neutral",title:Pt,message:`No hourly prices are available yet.${r}`})}
        </div>
      </ha-card>
    `}_renderStats(t,e,i,a,r){return G`
      <div class="price-stats family-tile-grid" role="group" aria-label="Prices">
        ${this._renderStat("Now","mdi:clock-outline",r,t)}
        ${this._renderStat("Low","mdi:arrow-down",i.value,t)}
        ${this._renderStat("Average","mdi:approximately-equal",function(t){if(t.length)return t.reduce((t,e)=>t+e.value,0)/t.length}(e),t)}
        ${this._renderStat("High","mdi:arrow-up",a.value,t)}
      </div>
    `}_renderStat(t,e,i,a){return Bt({label:t,icon:e,value:Rt(this.hass,i,{digits:xi(a)}),unit:$i(a),available:jt(i)})}_renderChart(t,e,i){const a=Date.now(),r=function(t,e){const i=Number(e.cheap_threshold);if(Number.isFinite(i))return i;const a=e.cheap_price_entity||ni;return mi(t?.states[a]?.state)}(this.hass,t),n=e.map(t=>({t:t.timestamp,v:t.value,data:t})),o=this._charts.render({id:"price",label:"Electricity price interval",description:`${n.length} available hourly electricity price points in a fixed 48-hour chart window.`,series:[{id:"price",label:"Price",kind:fi(t),curve:"step",intervalMs:si,points:n,colorAt:e=>function(t,e,i,a){const r=t.sourceTimestamp??t.timestamp,n=a>=r&&a<r+si,o=r+si<=a,s=void 0!==i&&t.value<=i;return n&&s?e.cheap_current_color||"#22c55e":n?e.current_hour_color||"#3b82f6":o&&s?e.cheap_past_color||"#bbf7d0":o?e.past_color||"#bfdbfe":s?e.cheap_color||"#86efac":e.future_color||"#93c5fd"}(e.data,t,r,a),areaColor:t.fill_color,extremes:!1!==t.show_extremes,format:e=>function(t,e,i){return Rt(t,e,{digits:xi(i),unit:$i(i)})}(this.hass,e,t)}],domain:i,height:gi(t),lines:vi(t),axes:{primary:{min:mi(t.min),max:mi(t.max),includeZero:!0,decimals:bi(t),format:(e,i)=>function(t,e,i,a){return Rt(t,e,{digits:Math.max(bi(a),de(i)),unit:wi(a)})}(this.hass,e,i.step,t)}},hass:this.hass,timeLabel:t=>function(t,e){return Gt(t,e,{year:!1})}(this.hass,t),tickStepsMs:li.map(t=>t*si),now:a,nowMarker:!1!==t.show_current_marker,selectOn:"click"===ui(t)?"press":"hover"});return function(t){const e=null!=t.title&&t.title!==V&&""!==t.title,i=null!=t.readout&&t.readout!==V;return G`<div class="family-chart-frame ${t.className||""}">
    ${e||i?G`<div class="family-chart-head">
          ${e?G`<div class="family-chart-title">${t.title}</div>`:V}
          ${i?t.readout:V}
        </div>`:V}
    ${t.legend??V}
    ${t.above??V}
    ${null==t.below||t.below===V?t.body:[t.body,t.below]}
  </div>`}({readout:o.readout,body:o.svg})}_openMoreInfo(t){t&&function(t,e){t.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:e},bubbles:!0,composed:!0}))}(this,t)}}Si.properties={hass:{attribute:!1},_config:{state:!0}},Si.styles=[ht,pt,Ft,ft,qt,ti,o`
    :host {
      display: block;
      color: var(--primary-text-color);
    }

    ha-card.price-card {
      overflow: hidden;
      border-radius: var(--family-radius);
      background: var(--rep-card-bg, var(--family-surface));
      box-shadow: var(--ha-card-box-shadow, none);
    }

    .price-content {
      display: grid;
      grid-template-columns: minmax(0, 1fr);
      gap: var(--tile-gap);
      padding: var(--tile-padding-large);
      border-radius: inherit;
      box-sizing: border-box;
    }

    .price-card { container: price-card / inline-size; }
    /* No room for "-0.0500 €/kWh" on one line: the chart under the tiles names the unit once.
       It stays in the tile for a screen reader. */
    @container price-card (max-width:367px) {
      .price-stats small { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }
    }
    @media (prefers-reduced-motion:reduce) { *,*::before,*::after { animation:none!important;transition:none!important; } }
  `];class Ci extends ct{constructor(){super(...arguments),this._config=Si.getStubConfig()}setConfig(t){this._config=Ai(t||{})}render(){const t=Ai(this._config);return G`
      <div class="editor">
        ${this._textField("Name (optional)","name",t.name||"")}
        ${this._textField("Yesterday Prices Entity","yesterday_entity",t.yesterday_entity||ei)}
        <div class="grid">
          ${this._textField("Today Prices Entity","today_entity",t.today_entity||ii)}
          ${this._textField("Tomorrow Prices Entity","tomorrow_entity",t.tomorrow_entity||ai)}
        </div>
        ${this._textField("Current Price Entity","current_price_entity",t.current_price_entity||ri)}
        ${this._textField("Acceptable Price Entity","cheap_price_entity",t.cheap_price_entity||ni)}
        <label>
          <span>Chart Type</span>
          <select .value=${fi(t)} @change=${t=>this._setValue("chart_type",t.target.value)}>
            <option value="bar">Bars</option>
            <option value="line">Step line</option>
          </select>
        </label>
        <label>
          <span>Selector Mode</span>
          <select .value=${ui(t)} @change=${t=>this._setValue("selector_mode",t.target.value)}>
            <option value="hover">Hover</option>
            <option value="click">Click / tap</option>
          </select>
        </label>
        <div class="grid">
          ${this._numberField("Height","height",gi(t),120,360)}
          ${this._numberField("Horizontal Lines","horizontal_lines",vi(t),2,9)}
          ${this._numberField("Price Decimals","price_decimals",xi(t),0,6)}
          ${this._numberField("Axis Decimals","axis_decimals",bi(t),0,4)}
        </div>
        ${this._textField("Unit","unit",t.unit||oi)}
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
    `}_textField(t,e,i,a){return G`
      <label>
        <span>${t}</span>
        <input
          type="text"
          placeholder=${a??V}
          .value=${String(i??"")}
          @input=${t=>this._setValue(e,t.target.value||void 0)}
        />
      </label>
    `}_numberField(t,e,i,a,r,n=!1){return G`
      <label>
        <span>${t}</span>
        <input
          type="number"
          min=${a??V}
          max=${r??V}
          .value=${String(i??"")}
          @input=${t=>{const i=t.target.value,a=Number(i);this._setValue(e,n&&""===i?void 0:Number.isFinite(a)?a:void 0)}}
        />
      </label>
    `}_colorField(t,e,i){return G`
      <label>
        <span>${t}</span>
        <input
          type="color"
          .value=${i}
          @input=${t=>this._setValue(e,t.target.value)}
        />
      </label>
    `}_checkbox(t,e,i){return G`
      <label class="checkbox">
        <input
          type="checkbox"
          .checked=${i}
          @change=${t=>this._setValue(e,t.target.checked)}
        />
        <span>${t}</span>
      </label>
    `}_setValue(t,e){const i={...this._config};var a,r;void 0===e||""===e?delete i[t]:i[t]=e,this._config=i,a="config-changed",r={config:i},this.dispatchEvent(new CustomEvent(a,{detail:r,bubbles:!0,composed:!0}))}}Ci.properties={hass:{attribute:!1},_config:{state:!0}},Ci.styles=o`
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
  `,customElements.get("real-electricity-price-card")||customElements.define("real-electricity-price-card",Si),customElements.get("real-electricity-price-card-editor")||customElements.define("real-electricity-price-card-editor",Ci),window.customCards=window.customCards||[],window.customCards.push({type:"real-electricity-price-card",name:"Real Electricity Price Card",description:"Interactive electricity price chart for real-electricity-price",preview:!1,version:"0.5.0"});
