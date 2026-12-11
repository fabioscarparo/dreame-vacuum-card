var Te=globalThis,He=Te.ShadowRoot&&(Te.ShadyCSS===void 0||Te.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,tt=Symbol(),Nt=new WeakMap,ue=class{constructor(o,e,t){if(this._$cssResult$=!0,t!==tt)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=o,this.t=e}get styleSheet(){let o=this.o,e=this.t;if(He&&o===void 0){let t=e!==void 0&&e.length===1;t&&(o=Nt.get(e)),o===void 0&&((this.o=o=new CSSStyleSheet).replaceSync(this.cssText),t&&Nt.set(e,o))}return o}toString(){return this.cssText}},Dt=i=>new ue(typeof i=="string"?i:i+"",void 0,tt),z=(i,...o)=>{let e=i.length===1?i[0]:o.reduce((t,n,r)=>t+(s=>{if(s._$cssResult$===!0)return s.cssText;if(typeof s=="number")return s;throw Error("Value passed to 'css' function must be a 'css' function result: "+s+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(n)+i[r+1],i[0]);return new ue(e,i,tt)},Lt=(i,o)=>{if(He)i.adoptedStyleSheets=o.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let e of o){let t=document.createElement("style"),n=Te.litNonce;n!==void 0&&t.setAttribute("nonce",n),t.textContent=e.cssText,i.appendChild(t)}},ot=He?i=>i:i=>i instanceof CSSStyleSheet?(o=>{let e="";for(let t of o.cssRules)e+=t.cssText;return Dt(e)})(i):i;var{is:Yo,defineProperty:Xo,getOwnPropertyDescriptor:Go,getOwnPropertyNames:Jo,getOwnPropertySymbols:Qo,getPrototypeOf:ei}=Object,Pe=globalThis,Vt=Pe.trustedTypes,ti=Vt?Vt.emptyScript:"",oi=Pe.reactiveElementPolyfillSupport,me=(i,o)=>i,it={toAttribute(i,o){switch(o){case Boolean:i=i?ti:null;break;case Object:case Array:i=i==null?i:JSON.stringify(i)}return i},fromAttribute(i,o){let e=i;switch(o){case Boolean:e=i!==null;break;case Number:e=i===null?null:Number(i);break;case Object:case Array:try{e=JSON.parse(i)}catch{e=null}}return e}},qt=(i,o)=>!Yo(i,o),Ut={attribute:!0,type:String,converter:it,reflect:!1,useDefault:!1,hasChanged:qt};Symbol.metadata??=Symbol("metadata"),Pe.litPropertyMetadata??=new WeakMap;var T=class extends HTMLElement{static addInitializer(o){this._$Ei(),(this.l??=[]).push(o)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(o,e=Ut){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(o)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(o,e),!e.noAccessor){let t=Symbol(),n=this.getPropertyDescriptor(o,t,e);n!==void 0&&Xo(this.prototype,o,n)}}static getPropertyDescriptor(o,e,t){let{get:n,set:r}=Go(this.prototype,o)??{get(){return this[e]},set(s){this[e]=s}};return{get:n,set(s){let a=n?.call(this);r?.call(this,s),this.requestUpdate(o,a,t)},configurable:!0,enumerable:!0}}static getPropertyOptions(o){return this.elementProperties.get(o)??Ut}static _$Ei(){if(this.hasOwnProperty(me("elementProperties")))return;let o=ei(this);o.finalize(),o.l!==void 0&&(this.l=[...o.l]),this.elementProperties=new Map(o.elementProperties)}static finalize(){if(this.hasOwnProperty(me("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(me("properties"))){let e=this.properties,t=[...Jo(e),...Qo(e)];for(let n of t)this.createProperty(n,e[n])}let o=this[Symbol.metadata];if(o!==null){let e=litPropertyMetadata.get(o);if(e!==void 0)for(let[t,n]of e)this.elementProperties.set(t,n)}this._$Eh=new Map;for(let[e,t]of this.elementProperties){let n=this._$Eu(e,t);n!==void 0&&this._$Eh.set(n,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(o){let e=[];if(Array.isArray(o)){let t=new Set(o.flat(1/0).reverse());for(let n of t)e.unshift(ot(n))}else o!==void 0&&e.push(ot(o));return e}static _$Eu(o,e){let t=e.attribute;return t===!1?void 0:typeof t=="string"?t:typeof o=="string"?o.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(o=>this.enableUpdating=o),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(o=>o(this))}addController(o){(this._$EO??=new Set).add(o),this.renderRoot!==void 0&&this.isConnected&&o.hostConnected?.()}removeController(o){this._$EO?.delete(o)}_$E_(){let o=new Map,e=this.constructor.elementProperties;for(let t of e.keys())this.hasOwnProperty(t)&&(o.set(t,this[t]),delete this[t]);o.size>0&&(this._$Ep=o)}createRenderRoot(){let o=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return Lt(o,this.constructor.elementStyles),o}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(o=>o.hostConnected?.())}enableUpdating(o){}disconnectedCallback(){this._$EO?.forEach(o=>o.hostDisconnected?.())}attributeChangedCallback(o,e,t){this._$AK(o,t)}_$ET(o,e){let t=this.constructor.elementProperties.get(o),n=this.constructor._$Eu(o,t);if(n!==void 0&&t.reflect===!0){let r=(t.converter?.toAttribute!==void 0?t.converter:it).toAttribute(e,t.type);this._$Em=o,r==null?this.removeAttribute(n):this.setAttribute(n,r),this._$Em=null}}_$AK(o,e){let t=this.constructor,n=t._$Eh.get(o);if(n!==void 0&&this._$Em!==n){let r=t.getPropertyOptions(n),s=typeof r.converter=="function"?{fromAttribute:r.converter}:r.converter?.fromAttribute!==void 0?r.converter:it;this._$Em=n;let a=s.fromAttribute(e,r.type);this[n]=a??this._$Ej?.get(n)??a,this._$Em=null}}requestUpdate(o,e,t,n=!1,r){if(o!==void 0){let s=this.constructor;if(n===!1&&(r=this[o]),t??=s.getPropertyOptions(o),!((t.hasChanged??qt)(r,e)||t.useDefault&&t.reflect&&r===this._$Ej?.get(o)&&!this.hasAttribute(s._$Eu(o,t))))return;this.C(o,e,t)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(o,e,{useDefault:t,reflect:n,wrapped:r},s){t&&!(this._$Ej??=new Map).has(o)&&(this._$Ej.set(o,s??e??this[o]),r!==!0||s!==void 0)||(this._$AL.has(o)||(this.hasUpdated||t||(e=void 0),this._$AL.set(o,e)),n===!0&&this._$Em!==o&&(this._$Eq??=new Set).add(o))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let o=this.scheduleUpdate();return o!=null&&await o,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[n,r]of this._$Ep)this[n]=r;this._$Ep=void 0}let t=this.constructor.elementProperties;if(t.size>0)for(let[n,r]of t){let{wrapped:s}=r,a=this[n];s!==!0||this._$AL.has(n)||a===void 0||this.C(n,void 0,r,a)}}let o=!1,e=this._$AL;try{o=this.shouldUpdate(e),o?(this.willUpdate(e),this._$EO?.forEach(t=>t.hostUpdate?.()),this.update(e)):this._$EM()}catch(t){throw o=!1,this._$EM(),t}o&&this._$AE(e)}willUpdate(o){}_$AE(o){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(o)),this.updated(o)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(o){return!0}update(o){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(o){}firstUpdated(o){}};T.elementStyles=[],T.shadowRootOptions={mode:"open"},T[me("elementProperties")]=new Map,T[me("finalized")]=new Map,oi?.({ReactiveElement:T}),(Pe.reactiveElementVersions??=[]).push("2.1.2");var dt=globalThis,jt=i=>i,Oe=dt.trustedTypes,Ft=Oe?Oe.createPolicy("lit-html",{createHTML:i=>i}):void 0,Xt="$lit$",P=`lit$${Math.random().toFixed(9).slice(2)}$`,Gt="?"+P,ii=`<${Gt}>`,j=document,ge=()=>j.createComment(""),fe=i=>i===null||typeof i!="object"&&typeof i!="function",pt=Array.isArray,ni=i=>pt(i)||typeof i?.[Symbol.iterator]=="function",nt=`[ 	
\f\r]`,he=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Kt=/-->/g,Bt=/>/g,U=RegExp(`>|${nt}(?:([^\\s"'>=/]+)(${nt}*=${nt}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),Zt=/'/g,Wt=/"/g,Jt=/^(?:script|style|textarea|title)$/i,ut=i=>(o,...e)=>({_$litType$:i,strings:o,values:e}),l=ut(1),y=ut(2),ln=ut(3),F=Symbol.for("lit-noChange"),u=Symbol.for("lit-nothing"),Yt=new WeakMap,q=j.createTreeWalker(j,129);function Qt(i,o){if(!pt(i)||!i.hasOwnProperty("raw"))throw Error("invalid template strings array");return Ft!==void 0?Ft.createHTML(o):o}var ri=(i,o)=>{let e=i.length-1,t=[],n,r=o===2?"<svg>":o===3?"<math>":"",s=he;for(let a=0;a<e;a++){let c=i[a],d,p,m=-1,f=0;for(;f<c.length&&(s.lastIndex=f,p=s.exec(c),p!==null);)f=s.lastIndex,s===he?p[1]==="!--"?s=Kt:p[1]!==void 0?s=Bt:p[2]!==void 0?(Jt.test(p[2])&&(n=RegExp("</"+p[2],"g")),s=U):p[3]!==void 0&&(s=U):s===U?p[0]===">"?(s=n??he,m=-1):p[1]===void 0?m=-2:(m=s.lastIndex-p[2].length,d=p[1],s=p[3]===void 0?U:p[3]==='"'?Wt:Zt):s===Wt||s===Zt?s=U:s===Kt||s===Bt?s=he:(s=U,n=void 0);let h=s===U&&i[a+1].startsWith("/>")?" ":"";r+=s===he?c+ii:m>=0?(t.push(d),c.slice(0,m)+Xt+c.slice(m)+P+h):c+P+(m===-2?a:h)}return[Qt(i,r+(i[e]||"<?>")+(o===2?"</svg>":o===3?"</math>":"")),t]},be=class i{constructor({strings:o,_$litType$:e},t){let n;this.parts=[];let r=0,s=0,a=o.length-1,c=this.parts,[d,p]=ri(o,e);if(this.el=i.createElement(d,t),q.currentNode=this.el.content,e===2||e===3){let m=this.el.content.firstChild;m.replaceWith(...m.childNodes)}for(;(n=q.nextNode())!==null&&c.length<a;){if(n.nodeType===1){if(n.hasAttributes())for(let m of n.getAttributeNames())if(m.endsWith(Xt)){let f=p[s++],h=n.getAttribute(m).split(P),g=/([.?@])?(.*)/.exec(f);c.push({type:1,index:r,name:g[2],strings:h,ctor:g[1]==="."?st:g[1]==="?"?at:g[1]==="@"?ct:J}),n.removeAttribute(m)}else m.startsWith(P)&&(c.push({type:6,index:r}),n.removeAttribute(m));if(Jt.test(n.tagName)){let m=n.textContent.split(P),f=m.length-1;if(f>0){n.textContent=Oe?Oe.emptyScript:"";for(let h=0;h<f;h++)n.append(m[h],ge()),q.nextNode(),c.push({type:2,index:++r});n.append(m[f],ge())}}}else if(n.nodeType===8)if(n.data===Gt)c.push({type:2,index:r});else{let m=-1;for(;(m=n.data.indexOf(P,m+1))!==-1;)c.push({type:7,index:r}),m+=P.length-1}r++}}static createElement(o,e){let t=j.createElement("template");return t.innerHTML=o,t}};function G(i,o,e=i,t){if(o===F)return o;let n=t!==void 0?e._$Co?.[t]:e._$Cl,r=fe(o)?void 0:o._$litDirective$;return n?.constructor!==r&&(n?._$AO?.(!1),r===void 0?n=void 0:(n=new r(i),n._$AT(i,e,t)),t!==void 0?(e._$Co??=[])[t]=n:e._$Cl=n),n!==void 0&&(o=G(i,n._$AS(i,o.values),n,t)),o}var rt=class{constructor(o,e){this._$AV=[],this._$AN=void 0,this._$AD=o,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(o){let{el:{content:e},parts:t}=this._$AD,n=(o?.creationScope??j).importNode(e,!0);q.currentNode=n;let r=q.nextNode(),s=0,a=0,c=t[0];for(;c!==void 0;){if(s===c.index){let d;c.type===2?d=new _e(r,r.nextSibling,this,o):c.type===1?d=new c.ctor(r,c.name,c.strings,this,o):c.type===6&&(d=new lt(r,this,o)),this._$AV.push(d),c=t[++a]}s!==c?.index&&(r=q.nextNode(),s++)}return q.currentNode=j,n}p(o){let e=0;for(let t of this._$AV)t!==void 0&&(t.strings!==void 0?(t._$AI(o,t,e),e+=t.strings.length-2):t._$AI(o[e])),e++}},_e=class i{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(o,e,t,n){this.type=2,this._$AH=u,this._$AN=void 0,this._$AA=o,this._$AB=e,this._$AM=t,this.options=n,this._$Cv=n?.isConnected??!0}get parentNode(){let o=this._$AA.parentNode,e=this._$AM;return e!==void 0&&o?.nodeType===11&&(o=e.parentNode),o}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(o,e=this){o=G(this,o,e),fe(o)?o===u||o==null||o===""?(this._$AH!==u&&this._$AR(),this._$AH=u):o!==this._$AH&&o!==F&&this._(o):o._$litType$!==void 0?this.$(o):o.nodeType!==void 0?this.T(o):ni(o)?this.k(o):this._(o)}O(o){return this._$AA.parentNode.insertBefore(o,this._$AB)}T(o){this._$AH!==o&&(this._$AR(),this._$AH=this.O(o))}_(o){this._$AH!==u&&fe(this._$AH)?this._$AA.nextSibling.data=o:this.T(j.createTextNode(o)),this._$AH=o}$(o){let{values:e,_$litType$:t}=o,n=typeof t=="number"?this._$AC(o):(t.el===void 0&&(t.el=be.createElement(Qt(t.h,t.h[0]),this.options)),t);if(this._$AH?._$AD===n)this._$AH.p(e);else{let r=new rt(n,this),s=r.u(this.options);r.p(e),this.T(s),this._$AH=r}}_$AC(o){let e=Yt.get(o.strings);return e===void 0&&Yt.set(o.strings,e=new be(o)),e}k(o){pt(this._$AH)||(this._$AH=[],this._$AR());let e=this._$AH,t,n=0;for(let r of o)n===e.length?e.push(t=new i(this.O(ge()),this.O(ge()),this,this.options)):t=e[n],t._$AI(r),n++;n<e.length&&(this._$AR(t&&t._$AB.nextSibling,n),e.length=n)}_$AR(o=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);o!==this._$AB;){let t=jt(o).nextSibling;jt(o).remove(),o=t}}setConnected(o){this._$AM===void 0&&(this._$Cv=o,this._$AP?.(o))}},J=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(o,e,t,n,r){this.type=1,this._$AH=u,this._$AN=void 0,this.element=o,this.name=e,this._$AM=n,this.options=r,t.length>2||t[0]!==""||t[1]!==""?(this._$AH=Array(t.length-1).fill(new String),this.strings=t):this._$AH=u}_$AI(o,e=this,t,n){let r=this.strings,s=!1;if(r===void 0)o=G(this,o,e,0),s=!fe(o)||o!==this._$AH&&o!==F,s&&(this._$AH=o);else{let a=o,c,d;for(o=r[0],c=0;c<r.length-1;c++)d=G(this,a[t+c],e,c),d===F&&(d=this._$AH[c]),s||=!fe(d)||d!==this._$AH[c],d===u?o=u:o!==u&&(o+=(d??"")+r[c+1]),this._$AH[c]=d}s&&!n&&this.j(o)}j(o){o===u?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,o??"")}},st=class extends J{constructor(){super(...arguments),this.type=3}j(o){this.element[this.name]=o===u?void 0:o}},at=class extends J{constructor(){super(...arguments),this.type=4}j(o){this.element.toggleAttribute(this.name,!!o&&o!==u)}},ct=class extends J{constructor(o,e,t,n,r){super(o,e,t,n,r),this.type=5}_$AI(o,e=this){if((o=G(this,o,e,0)??u)===F)return;let t=this._$AH,n=o===u&&t!==u||o.capture!==t.capture||o.once!==t.once||o.passive!==t.passive,r=o!==u&&(t===u||n);n&&this.element.removeEventListener(this.name,this,t),r&&this.element.addEventListener(this.name,this,o),this._$AH=o}handleEvent(o){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,o):this._$AH.handleEvent(o)}},lt=class{constructor(o,e,t){this.element=o,this.type=6,this._$AN=void 0,this._$AM=e,this.options=t}get _$AU(){return this._$AM._$AU}_$AI(o){G(this,o)}};var si=dt.litHtmlPolyfillSupport;si?.(be,_e),(dt.litHtmlVersions??=[]).push("3.3.3");var eo=(i,o,e)=>{let t=e?.renderBefore??o,n=t._$litPart$;if(n===void 0){let r=e?.renderBefore??null;t._$litPart$=n=new _e(o.insertBefore(ge(),r),r,void 0,e??{})}return n._$AI(i),n};var mt=globalThis,k=class extends T{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let o=super.createRenderRoot();return this.renderOptions.renderBefore??=o.firstChild,o}update(o){let e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(o),this._$Do=eo(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return F}};k._$litElement$=!0,k.finalized=!0,mt.litElementHydrateSupport?.({LitElement:k});var ai=mt.litElementPolyfillSupport;ai?.({LitElement:k});(mt.litElementVersions??=[]).push("4.2.2");var to=z`
  :host {
    display: block;
    --card-accent: var(--state-vacuum-active-color, var(--teal-color, #009688));
    --tile-color: var(--state-inactive-color, #9e9e9e);
    --radius: var(--ha-card-features-border-radius, var(--ha-border-radius-lg, 12px));
  }
  ha-card {
    height: 100%;
    overflow: hidden;
  }
  .card {
    display: flex;
    flex-direction: column;
    gap: var(--ha-space-3, 12px);
    padding: 0 var(--ha-space-3, 12px) var(--ha-space-3, 12px);
    container-type: inline-size;
    font-family: var(--ha-font-family-body, Roboto, Noto, sans-serif);
    color: var(--primary-text-color);
    -webkit-font-smoothing: antialiased;
  }
  button {
    font: inherit;
    color: inherit;
    background: none;
    border: none;
    margin: 0;
    padding: 0;
    cursor: pointer;
  }
  button:disabled {
    cursor: not-allowed;
  }
  .muted {
    color: var(--secondary-text-color);
  }
  .sr-only {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip: rect(0 0 0 0);
    white-space: nowrap;
  }
  [role="button"] {
    cursor: pointer;
    outline: none;
  }
  [role="button"]:focus-visible,
  button:focus-visible {
    outline: 2px solid var(--card-accent);
    outline-offset: 2px;
    border-radius: var(--ha-border-radius-md, 8px);
  }

  /* ---------------------------------------------------------- header (tile) */
  .tile {
    display: flex;
    align-items: center;
    gap: 10px;
    min-height: 64px;
    padding: var(--ha-space-3, 12px) var(--ha-space-1, 4px) 0;
    box-sizing: border-box;
  }
  .tile-main {
    flex: 1;
    min-width: 0;
    display: flex;
    align-items: center;
    gap: 10px;
    border-radius: var(--ha-border-radius-md, 8px);
  }
  .tile-icon {
    position: relative;
    flex: none;
    width: 36px;
    height: 36px;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: var(--ha-tile-icon-border-radius, var(--ha-border-radius-pill, 9999px));
    color: var(--tile-color);
    --mdc-icon-size: 24px;
  }
  .tile-icon::before {
    content: "";
    position: absolute;
    inset: 0;
    border-radius: inherit;
    background: var(--tile-color);
    opacity: 0.2;
    transition: opacity 180ms ease-in-out;
  }
  .tile-main:hover .tile-icon::before {
    opacity: 0.35;
  }
  .tile-icon > * {
    position: relative;
  }
  .tile-icon .badge {
    position: absolute;
    top: -3px;
    right: -3px;
    width: 16px;
    height: 16px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    background: var(--error-color, #db4437);
    color: var(--text-primary-color, #fff);
    --mdc-icon-size: 12px;
  }
  .tile-info {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
  }
  .primary,
  .secondary {
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .primary {
    font-size: var(--ha-font-size-m, 14px);
    font-weight: var(--ha-font-weight-medium, 500);
    line-height: 20px;
    letter-spacing: 0.1px;
  }
  .secondary {
    font-size: var(--ha-font-size-s, 12px);
    line-height: 16px;
    letter-spacing: 0.4px;
    color: var(--secondary-text-color);
  }
  .battery {
    flex: none;
    display: inline-flex;
    align-items: center;
    gap: 2px;
    height: 32px;
    padding: 0 10px 0 6px;
    border-radius: var(--ha-badge-border-radius, 16px);
    border: var(--ha-card-border-width, 1px) solid var(--ha-card-border-color, var(--divider-color, #e0e0e0));
    font-size: var(--ha-font-size-s, 12px);
    font-weight: var(--ha-font-weight-medium, 500);
    font-variant-numeric: tabular-nums;
    --mdc-icon-size: 18px;
  }
  .battery ha-icon {
    color: var(--battery-color, var(--secondary-text-color));
  }

  /* ---------------------------------------------------------- alerts */
  .alerts {
    display: flex;
    flex-direction: column;
    gap: var(--ha-space-2, 8px);
  }
  .alert {
    position: relative;
    display: flex;
    align-items: flex-start;
    gap: var(--ha-space-2, 8px);
    padding: var(--ha-space-3, 12px);
    border-radius: var(--ha-border-radius-lg, 12px);
    overflow: hidden;
    --alert-color: var(--info-color, #039be5);
  }
  .alert::before {
    content: "";
    position: absolute;
    inset: 0;
    background: var(--alert-color);
    opacity: 0.12;
    pointer-events: none;
  }
  .alert > * {
    position: relative;
  }
  .alert > ha-icon {
    flex: none;
    color: var(--alert-color);
  }
  .alert-text {
    flex: 1;
    min-width: 0;
    font-size: var(--ha-font-size-m, 14px);
    line-height: 20px;
  }
  .alert-title {
    font-weight: var(--ha-font-weight-medium, 500);
  }
  .alert.warning {
    --alert-color: var(--warning-color, #ffa600);
  }
  .alert.error {
    --alert-color: var(--error-color, #db4437);
  }
  .alert .text-button {
    align-self: center;
  }

  /* ---------------------------------------------------------- chips */
  .chips {
    display: flex;
    flex-wrap: wrap;
    gap: var(--ha-space-2, 8px);
  }
  .chip {
    position: relative;
    display: inline-flex;
    align-items: center;
    gap: 6px;
    height: 32px;
    padding: 0 12px 0 8px;
    box-sizing: border-box;
    border-radius: var(--ha-badge-border-radius, 16px);
    border: var(--ha-card-border-width, 1px) solid var(--ha-card-border-color, var(--divider-color, #e0e0e0));
    font-size: var(--ha-font-size-s, 12px);
    font-weight: var(--ha-font-weight-medium, 500);
    line-height: 1.2;
    white-space: nowrap;
    color: var(--primary-text-color);
    --mdc-icon-size: 18px;
    overflow: hidden;
  }
  .chip ha-icon {
    color: var(--chip-color, var(--secondary-text-color));
  }
  .chip .label {
    color: var(--secondary-text-color);
    font-weight: var(--ha-font-weight-normal, 400);
  }
  .chip.active,
  .chip[aria-pressed="true"] {
    border-color: var(--card-accent);
    --chip-color: var(--card-accent);
  }
  .chip.active::before,
  .chip[aria-pressed="true"]::before {
    content: "";
    position: absolute;
    inset: 0;
    background: var(--card-accent);
    opacity: 0.14;
  }
  .chip > * {
    position: relative;
  }
  button.chip:hover {
    background: color-mix(in srgb, var(--primary-text-color) 5%, transparent);
  }

  /* ---------------------------------------------------------- map */
  .map-wrap {
    position: relative;
    border-radius: var(--ha-border-radius-lg, 12px);
    overflow: hidden;
  }
  .map-wrap::before {
    content: "";
    position: absolute;
    inset: 0;
    background: var(--disabled-color, #bdbdbd);
    opacity: 0.12;
    pointer-events: none;
  }
  dreame-card-map {
    width: 100%;
    max-height: 70vh;
  }
  .map-hint {
    position: absolute;
    left: var(--ha-space-2, 8px);
    bottom: var(--ha-space-2, 8px);
    max-width: calc(100% - 16px);
    padding: 4px 10px;
    box-sizing: border-box;
    border-radius: var(--ha-border-radius-pill, 9999px);
    background: var(--card-background-color, #fff);
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.18);
    font-size: var(--ha-font-size-s, 12px);
    color: var(--secondary-text-color);
    pointer-events: none;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  /* Controls over the map: they keep the card's height the same in every mode */
  .map-tools {
    position: absolute;
    top: var(--ha-space-2, 8px);
    left: var(--ha-space-2, 8px);
    max-width: calc(100% - 64px);
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
  }
  .map-rooms {
    position: absolute;
    left: 0;
    right: 0;
    bottom: 0;
    display: flex;
    gap: 6px;
    padding: var(--ha-space-2, 8px);
    overflow-x: auto;
    overscroll-behavior-x: contain;
    scrollbar-width: none;
    /* Fade only on the sides that hide chips (see scroll.ts) */
    --fade-start: 0px;
    --fade-end: 0px;
    -webkit-mask-image: linear-gradient(to right, transparent 0, #000 var(--fade-start), #000 calc(100% - var(--fade-end)), transparent 100%);
    mask-image: linear-gradient(to right, transparent 0, #000 var(--fade-start), #000 calc(100% - var(--fade-end)), transparent 100%);
  }
  /* Mouse drag (see scroll.ts): no text selection, a closed hand while dragging */
  .map-rooms {
    user-select: none;
    -webkit-user-select: none;
  }
  .map-rooms[data-dragging],
  .map-rooms[data-dragging] * {
    cursor: grabbing;
  }
  .map-rooms[data-more-start] {
    --fade-start: 32px;
  }
  .map-rooms[data-more-end] {
    --fade-end: 32px;
  }
  .map-rooms::-webkit-scrollbar {
    display: none;
  }
  /* Floor: icon, name (cut when long) and chevron; the native select covers it without popovers */
  .chip.floor {
    /* Of the card, not of the tools row: that one is as wide as its chips */
    max-width: min(200px, 45cqw);
    padding-right: 6px;
    cursor: pointer;
  }
  span.chip.floor {
    padding-right: 12px;
    cursor: default;
  }
  .chip.floor .chip-value {
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .chip.floor ha-icon {
    flex: none;
  }
  .chip.floor select {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    margin: 0;
    opacity: 0;
    cursor: pointer;
    font-size: 16px;
  }
  .map-tools .chip,
  .map-rooms .chip {
    flex: none;
    border-color: transparent;
    background: var(--card-background-color, #fff);
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.18);
  }
  .map-rooms .chip[aria-pressed="true"],
  .map-rooms .chip[aria-current="true"] {
    background: var(--card-accent);
    color: var(--text-primary-color, #fff);
  }
  .map-rooms .chip[aria-pressed="true"]::before,
  .map-rooms .chip[aria-current="true"]::before {
    display: none;
  }
  .map-rooms .chip.done {
    color: var(--secondary-text-color);
  }
  .map-rooms .chip.done .order {
    background: var(--success-color, #43a047);
    color: var(--text-primary-color, #fff);
  }
  /* Icons inside the badge take its text color, not the chip's grey icon color */
  .chip .order ha-icon {
    color: inherit;
    --mdc-icon-size: 14px;
  }
  /* A badge with an icon is a circle: the side padding is only for two-digit numbers */
  .chip .order.check {
    width: 18px;
    padding: 0;
  }
  /* Title at the start of the order strip; just the icon on narrow cards */
  .strip-label {
    flex: none;
    display: inline-flex;
    align-items: center;
    gap: 4px;
    height: 32px;
    padding: 0 10px 0 8px;
    box-sizing: border-box;
    border-radius: var(--ha-badge-border-radius, 16px);
    background: var(--card-background-color, #fff);
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.18);
    font-size: var(--ha-font-size-s, 12px);
    color: var(--secondary-text-color);
    white-space: nowrap;
    --mdc-icon-size: 18px;
  }
  @container (max-width: 420px) {
    .strip-label {
      padding: 0 7px;
    }
    .strip-label span {
      display: none;
    }
  }
  .chip .order {
    flex: none;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    --mdc-icon-size: 12px;
    min-width: 18px;
    height: 18px;
    padding: 0 4px;
    box-sizing: border-box;
    border-radius: 9px;
    background: var(--card-accent);
    color: var(--text-primary-color, #fff);
    font-size: var(--ha-font-size-xs, 10px);
    line-height: 18px;
    text-align: center;
    font-variant-numeric: tabular-nums;
  }
  .map-rooms .chip[aria-pressed="true"] .order,
  .map-rooms .chip[aria-current="true"] .order {
    background: var(--text-primary-color, #fff);
    color: var(--card-accent);
  }
  .map-placeholder {
    position: relative;
    min-height: 160px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: var(--ha-space-2, 8px);
    padding: var(--ha-space-4, 16px);
    text-align: center;
    color: var(--secondary-text-color);
    font-size: var(--ha-font-size-s, 12px);
    --mdc-icon-size: 32px;
  }
  .map-note {
    font-size: var(--ha-font-size-s, 12px);
    color: var(--secondary-text-color);
  }

  /* ---------------------------------------------------------- segmented modes */
  .segmented {
    position: relative;
    display: flex;
    gap: 4px;
    padding: 4px;
    height: 42px;
    box-sizing: border-box;
    border-radius: var(--radius);
  }
  .segmented::before {
    content: "";
    position: absolute;
    inset: 0;
    border-radius: inherit;
    background: var(--disabled-color, #bdbdbd);
    opacity: 0.2;
  }
  .option {
    position: relative;
    flex: 1 1 auto;
    min-width: 0;
    padding: 0 6px;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    border-radius: calc(var(--radius) - 4px);
    font-size: var(--ha-font-size-s, 12px);
    font-weight: var(--ha-font-weight-medium, 500);
    color: var(--primary-text-color);
    --mdc-icon-size: 18px;
  }
  .option::before {
    content: "";
    position: absolute;
    inset: 0;
    border-radius: inherit;
    background: var(--card-accent);
    opacity: 0;
    transition: opacity 80ms ease-in-out;
  }
  .option:hover::before {
    opacity: 0.2;
  }
  .option[aria-checked="true"] {
    color: var(--text-primary-color, #fff);
  }
  .option[aria-checked="true"]::before {
    opacity: 1;
  }
  .option > * {
    position: relative;
  }
  .option span {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  @container (max-width: 420px) {
    .option span {
      display: none;
    }
  }

  /* ---------------------------------------------------------- quick settings */
  .quick {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: var(--ha-space-2, 8px);
  }
  @container (max-width: 280px) {
    .quick {
      grid-template-columns: minmax(0, 1fr);
    }
  }
  .quick-item {
    position: relative;
    display: flex;
    flex-direction: column;
    justify-content: center;
    min-width: 0;
    height: 48px;
    padding: 0 10px;
    box-sizing: border-box;
    border-radius: var(--radius);
    overflow: hidden;
  }
  .quick-item::before {
    content: "";
    position: absolute;
    inset: 0;
    background: var(--disabled-color, #bdbdbd);
    opacity: 0.2;
    pointer-events: none;
    transition: opacity 180ms ease-in-out;
  }
  .quick-item:hover::before {
    opacity: 0.3;
  }
  /* One ring, on the tile, and only for keyboard focus */
  .quick-item:has(:focus-visible) {
    box-shadow: 0 0 0 2px var(--card-accent);
  }
  .quick-item > * {
    position: relative;
  }
  .quick-label {
    font-size: var(--ha-font-size-xs, 10px);
    letter-spacing: 0.4px;
    color: var(--secondary-text-color);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .quick-item > .pill {
    position: static;
    max-width: 100%;
    height: 20px;
    padding: 0;
    justify-content: flex-start;
    text-align: start;
  }
  /* The whole tile opens the menu */
  .quick-item > .pill::after {
    content: "";
    position: absolute;
    inset: 0;
  }
  .quick-item > .pill:focus-visible,
  .quick-item > .pill:has(select:focus-visible) {
    outline: none;
    box-shadow: none;
  }
  .quick-item .pill::before {
    display: none;
  }
  .quick-item .pill-value {
    font-size: var(--ha-font-size-m, 14px);
    font-weight: var(--ha-font-weight-medium, 500);
  }
  .quick-item .stepper {
    height: 22px;
    background: none;
    justify-content: space-between;
  }
  .quick-item .stepper::before {
    display: none;
  }
  .quick-item .stepper button {
    width: 28px;
    height: 22px;
  }
  .quick-note {
    grid-column: 1 / -1;
  }

  /* ---------------------------------------------------------- action buttons */
  .actions {
    display: flex;
    gap: var(--ha-space-2, 8px);
  }
  .button {
    position: relative;
    overflow: hidden;
    z-index: 0;
    flex: 1 1 0;
    min-width: 0;
    height: 42px;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    padding: 0 12px;
    border-radius: var(--radius);
    font-size: var(--ha-font-size-m, 14px);
    font-weight: var(--ha-font-weight-medium, 500);
    color: var(--primary-text-color);
    --mdc-icon-size: 20px;
  }
  .button::before {
    content: "";
    position: absolute;
    inset: 0;
    background: var(--disabled-color, #bdbdbd);
    opacity: 0.2;
    transition: opacity 180ms ease-in-out;
    pointer-events: none;
    z-index: -1;
  }
  .button:hover:not(:disabled)::before {
    opacity: 0.3;
  }
  .button.primary {
    flex: 2 1 0;
    color: var(--text-primary-color, #fff);
  }
  .button.primary::before {
    background: var(--card-accent);
    opacity: 1;
  }
  .button.primary:hover:not(:disabled)::before {
    opacity: 0.9;
  }
  .button.icon {
    flex: 0 0 42px;
    padding: 0;
  }
  .button:disabled {
    color: var(--disabled-text-color, #bdbdbd);
  }
  .button.primary:disabled {
    color: var(--secondary-text-color);
  }
  .button.primary:disabled::before {
    background: var(--disabled-color, #bdbdbd);
    opacity: 0.35;
  }
  .button span {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  /* ---------------------------------------------------------- menu */
  .menu {
    display: grid;
    grid-template-columns: repeat(6, minmax(0, 1fr));
    gap: var(--ha-space-1, 4px);
  }
  @container (max-width: 420px) {
    .menu {
      grid-template-columns: repeat(3, minmax(0, 1fr));
    }
  }
  .menu-item {
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 2px;
    padding: 8px 2px 6px;
    border-radius: var(--radius);
    font-size: var(--ha-font-size-xs, 10px);
    font-weight: var(--ha-font-weight-medium, 500);
    letter-spacing: 0.2px;
    color: var(--secondary-text-color);
    --mdc-icon-size: 22px;
    overflow: hidden;
  }
  .menu-item span {
    max-width: 100%;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .menu-item ha-icon {
    color: var(--primary-text-color);
  }
  .menu-item:hover {
    background: color-mix(in srgb, var(--primary-text-color) 5%, transparent);
  }
  .menu-item .dot {
    position: absolute;
    top: 6px;
    right: calc(50% - 18px);
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: var(--warning-color, #ffa600);
  }

  /* ---------------------------------------------------------- dialog */
  dialog {
    width: min(580px, 95vw);
    max-height: min(85vh, 760px);
    padding: 0;
    border: none;
    overflow: hidden;
    border-radius: var(--ha-dialog-border-radius, var(--ha-border-radius-3xl, 24px));
    background: var(--ha-dialog-surface-background, var(--card-background-color, #fff));
    color: var(--primary-text-color);
    box-shadow: var(--ha-box-shadow-l, 0 16px 32px -6px rgba(0, 0, 0, 0.2));
    font-family: var(--ha-font-family-body, Roboto, Noto, sans-serif);
    -webkit-font-smoothing: antialiased;
  }
  /* Sheets with tabs keep one height, so switching tab doesn't make the dialog jump */
  dialog.tabbed {
    height: min(80vh, 720px);
  }
  dialog[open] {
    display: flex;
    flex-direction: column;
    animation: dialog-in var(--ha-animation-duration-normal, 250ms) ease-out;
  }
  dialog::backdrop {
    background: rgba(0, 0, 0, 0.32);
  }
  @keyframes dialog-in {
    from {
      opacity: 0;
      transform: scale(0.96);
    }
  }
  .dialog-header,
  .dialog-tabs {
    flex: none;
  }
  .dialog-header {
    display: flex;
    align-items: center;
    gap: var(--ha-space-2, 8px);
    padding: var(--ha-space-4, 16px) var(--ha-space-4, 16px) var(--ha-space-2, 8px) var(--ha-space-6, 24px);
  }
  /* The 40 px close button doesn't add height to the header: the title alone sets it,
     so the space under the title is the header's own padding */
  .dialog-header .icon-button {
    margin-block: -6px;
  }
  .dialog-title {
    flex: 1;
    margin: 0;
    font-size: var(--ha-font-size-2xl, 24px);
    line-height: 1.2;
    font-weight: var(--ha-font-weight-normal, 400);
  }
  .icon-button {
    width: 40px;
    height: 40px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--secondary-text-color);
    --mdc-icon-size: 24px;
  }
  .icon-button:hover {
    background: color-mix(in srgb, var(--primary-text-color) 8%, transparent);
  }
  .dialog-content {
    flex: 1;
    overflow: auto;
    padding: 0 var(--ha-space-6, 24px) var(--ha-space-6, 24px);
    overscroll-behavior: contain;
  }
  .dialog-tabs {
    position: relative;
    display: flex;
    gap: var(--ha-space-1, 4px);
    /* With the header's 8 px, 12 px above the chips and 12 px below, down to the divider */
    padding: var(--ha-space-1, 4px) var(--ha-space-4, 16px) var(--ha-space-3, 12px);
    overflow-x: auto;
    scrollbar-width: none;
    border-bottom: 1px solid var(--divider-color, rgba(0, 0, 0, 0.12));
  }
  .dialog-tabs .chip {
    flex: none;
  }
  @media (max-width: 870px), (max-height: 500px) {
    dialog {
      width: 100vw;
      max-width: 100vw;
      margin: auto 0 0;
      max-height: 90vh;
      border-radius: var(--ha-border-radius-2xl, 20px) var(--ha-border-radius-2xl, 20px) 0 0;
      padding-bottom: var(--safe-area-inset-bottom, 0px);
    }
    /* Bottom sheet: dvh follows the visible height when the browser bars come and go */
    dialog.tabbed {
      height: 85vh;
      height: 85dvh;
    }
    @keyframes dialog-in {
      from {
        transform: translateY(40px);
        opacity: 0;
      }
    }
  }

  /* ---------------------------------------------------------- sheet content */
  .group,
  .dialog-content > .alert {
    margin-top: var(--ha-space-4, 16px);
  }
  .group-title {
    margin: 0 0 var(--ha-space-1, 4px);
    font-size: var(--ha-font-size-s, 12px);
    font-weight: var(--ha-font-weight-medium, 500);
    letter-spacing: 0.4px;
    text-transform: uppercase;
    color: var(--secondary-text-color);
  }
  .group-rows {
    display: flex;
    flex-direction: column;
  }
  .row {
    display: flex;
    align-items: center;
    gap: var(--ha-space-3, 12px);
    min-height: 48px;
    border-bottom: 1px solid var(--divider-color, rgba(0, 0, 0, 0.12));
  }
  .group-rows > .row:last-child {
    border-bottom: none;
  }
  .row-head {
    flex: 1;
    min-width: 0;
    display: flex;
    align-items: center;
    gap: var(--ha-space-4, 16px);
    min-height: 40px;
  }
  .row-icon {
    flex: none;
    color: var(--state-icon-color, #44739e);
    --mdc-icon-size: 24px;
  }
  .row-name {
    font-size: var(--ha-font-size-m, 14px);
    line-height: 20px;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .row-value {
    flex: none;
    max-width: 50%;
    text-align: end;
    font-size: var(--ha-font-size-m, 14px);
    color: var(--secondary-text-color);
  }
  .note,
  .empty {
    margin: var(--ha-space-2, 8px) 0;
    font-size: var(--ha-font-size-s, 12px);
    line-height: 16px;
    color: var(--secondary-text-color);
  }

  /* select pill */
  .pill {
    position: relative;
    flex: none;
    max-width: 55%;
    height: 36px;
    display: inline-flex;
    align-items: center;
    gap: 2px;
    padding: 0 6px 0 12px;
    box-sizing: border-box;
    border-radius: var(--ha-border-radius-pill, 9999px);
    overflow: hidden;
    cursor: pointer;
    --mdc-icon-size: 20px;
  }
  .pill::before {
    content: "";
    position: absolute;
    inset: 0;
    background: var(--disabled-color, #bdbdbd);
    opacity: 0.2;
    pointer-events: none;
  }
  .pill:hover::before {
    opacity: 0.3;
  }
  .pill:focus {
    outline: none;
  }
  .pill:focus-visible,
  .pill:has(select:focus-visible) {
    box-shadow: 0 0 0 2px var(--card-accent);
  }
  .pill > * {
    position: relative;
  }
  .pill-value {
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    font-size: var(--ha-font-size-s, 12px);
    font-weight: var(--ha-font-weight-medium, 500);
  }
  .pill-chevron {
    flex: none;
    color: var(--secondary-text-color);
  }
  .pill select {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    margin: 0;
    opacity: 0;
    cursor: pointer;
    font-size: 16px;
  }

  /* toggle */
  .toggle {
    position: relative;
    flex: none;
    width: 36px;
    height: 20px;
    border-radius: 10px;
    background: var(--switch-unchecked-track-color, var(--disabled-color, #bdbdbd));
    transition: background 150ms ease-in-out;
  }
  .toggle-thumb {
    position: absolute;
    top: 2px;
    left: 2px;
    width: 16px;
    height: 16px;
    border-radius: 50%;
    background: var(--switch-unchecked-button-color, var(--card-background-color, #fff));
    box-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
    transition: transform 150ms ease-in-out;
  }
  .toggle.on {
    background: var(--switch-checked-track-color, var(--card-accent));
  }
  .toggle.on .toggle-thumb {
    transform: translateX(16px);
    background: var(--switch-checked-button-color, var(--text-primary-color, #fff));
  }

  /* stepper and slider */
  .stepper {
    position: relative;
    flex: none;
    display: flex;
    align-items: center;
    gap: 2px;
    height: 36px;
    border-radius: var(--ha-border-radius-pill, 9999px);
    overflow: hidden;
  }
  .stepper::before {
    content: "";
    position: absolute;
    inset: 0;
    background: var(--disabled-color, #bdbdbd);
    opacity: 0.2;
    pointer-events: none;
  }
  .stepper > * {
    position: relative;
  }
  .stepper button {
    width: 36px;
    height: 36px;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 50%;
    --mdc-icon-size: 18px;
  }
  .stepper button:hover:not(:disabled) {
    background: color-mix(in srgb, var(--primary-text-color) 8%, transparent);
  }
  .stepper button:disabled {
    color: var(--disabled-text-color, #bdbdbd);
  }
  .stepper-value {
    min-width: 40px;
    text-align: center;
    font-size: var(--ha-font-size-m, 14px);
    font-weight: var(--ha-font-weight-medium, 500);
    font-variant-numeric: tabular-nums;
  }
  .slider {
    flex: 0 1 220px;
    display: flex;
    align-items: center;
    gap: var(--ha-space-2, 8px);
  }
  .slider input {
    flex: 1;
    min-width: 80px;
    accent-color: var(--card-accent);
  }
  .slider-value {
    min-width: 44px;
    text-align: end;
    font-size: var(--ha-font-size-s, 12px);
    color: var(--secondary-text-color);
    font-variant-numeric: tabular-nums;
  }
  .time {
    font: inherit;
    font-size: 16px;
    color: var(--primary-text-color);
    background: color-mix(in srgb, var(--disabled-color, #bdbdbd) 20%, transparent);
    border: none;
    border-radius: var(--ha-border-radius-md, 8px);
    padding: 6px 8px;
    color-scheme: light dark;
  }

  /* text buttons */
  .text-button {
    flex: none;
    display: inline-flex;
    align-items: center;
    gap: 4px;
    min-height: 36px;
    min-width: 36px;
    justify-content: center;
    padding: 0 10px;
    border-radius: var(--ha-border-radius-pill, 9999px);
    font-size: var(--ha-font-size-s, 12px);
    font-weight: var(--ha-font-weight-medium, 500);
    color: var(--card-accent);
    --mdc-icon-size: 18px;
  }
  .text-button:hover {
    background: color-mix(in srgb, var(--card-accent) 12%, transparent);
  }
  a.text-button {
    text-decoration: none;
  }
  .text-button.strong {
    background: var(--card-accent);
    color: var(--text-primary-color, #fff);
  }
  .confirm,
  .confirm-line {
    display: flex;
    align-items: center;
    gap: var(--ha-space-1, 4px);
  }
  .confirm-line {
    flex-wrap: wrap;
    font-size: var(--ha-font-size-s, 12px);
  }
  .confirm-line span {
    flex: 1;
  }

  /* progress bar */
  .bar {
    position: relative;
    height: 8px;
    border-radius: 4px;
    overflow: hidden;
    --bar-color: var(--card-accent);
  }
  .bar::before {
    content: "";
    position: absolute;
    inset: 0;
    background: var(--bar-color);
    opacity: 0.2;
  }
  .bar-fill {
    position: relative;
    height: 100%;
    border-radius: inherit;
    background: var(--bar-color);
  }
  .bar.warning {
    --bar-color: var(--warning-color, #ffa600);
  }
  .bar.error {
    --bar-color: var(--error-color, #db4437);
  }
  .progress-row {
    display: flex;
    flex-direction: column;
    gap: var(--ha-space-1, 4px);
    font-size: var(--ha-font-size-s, 12px);
  }

  /* station action tiles */
  .action-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(120px, 1fr));
    gap: var(--ha-space-2, 8px);
    margin-top: var(--ha-space-1, 4px);
  }
  .action-tile {
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 6px;
    min-height: 72px;
    padding: 10px 12px;
    box-sizing: border-box;
    border-radius: var(--radius);
    text-align: start;
    font-size: var(--ha-font-size-s, 12px);
    font-weight: var(--ha-font-weight-medium, 500);
    line-height: 16px;
    overflow: hidden;
    --mdc-icon-size: 22px;
  }
  .action-tile::before {
    content: "";
    position: absolute;
    inset: 0;
    background: var(--disabled-color, #bdbdbd);
    opacity: 0.2;
    transition: opacity 180ms ease-in-out;
  }
  .action-tile:hover::before {
    opacity: 0.3;
  }
  .action-tile > * {
    position: relative;
  }
  .action-tile ha-state-icon {
    color: var(--card-accent);
  }

  /* maintenance: summary, ring gauges and consumable tiles */
  .ring {
    position: relative;
    flex: none;
    --tone: var(--success-color, #43a047);
  }
  .ring.warning {
    --tone: var(--warning-color, #ffa600);
  }
  .ring.error {
    --tone: var(--error-color, #db4437);
  }
  .ring svg {
    display: block;
    width: 100%;
    height: 100%;
  }
  .ring-track {
    fill: none;
    stroke: var(--tone);
    stroke-opacity: 0.18;
  }
  .ring-value {
    fill: none;
    stroke: var(--tone);
    stroke-linecap: round;
  }
  .ring-inner {
    position: absolute;
    inset: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--tone);
    --mdc-icon-size: 22px;
  }
  .mt-summary {
    position: relative;
    display: flex;
    align-items: center;
    gap: var(--ha-space-4, 16px);
    margin-top: var(--ha-space-3, 12px);
    padding: var(--ha-space-4, 16px);
    border-radius: var(--ha-border-radius-lg, 12px);
    overflow: hidden;
    --tone: var(--success-color, #43a047);
  }
  .mt-summary.warning {
    --tone: var(--warning-color, #ffa600);
  }
  .mt-summary.error {
    --tone: var(--error-color, #db4437);
  }
  .mt-summary::before {
    content: "";
    position: absolute;
    inset: 0;
    background: var(--tone);
    opacity: 0.1;
    pointer-events: none;
  }
  .mt-summary > * {
    position: relative;
  }
  .mt-summary-pct {
    font-size: var(--ha-font-size-xl, 20px);
    font-weight: var(--ha-font-weight-medium, 500);
    font-variant-numeric: tabular-nums;
    color: var(--primary-text-color);
  }
  .mt-summary-pct small {
    font-size: var(--ha-font-size-xs, 10px);
    color: var(--secondary-text-color);
  }
  .mt-summary-text {
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
    font-size: var(--ha-font-size-s, 12px);
    line-height: 16px;
  }
  .mt-summary-title {
    font-size: var(--ha-font-size-l, 16px);
    font-weight: var(--ha-font-weight-medium, 500);
    line-height: 22px;
  }
  .mt-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: var(--ha-space-2, 8px);
    margin-top: var(--ha-space-2, 8px);
  }
  .mt-tile {
    position: relative;
    display: flex;
    flex-direction: column;
    gap: var(--ha-space-2, 8px);
    padding: var(--ha-space-3, 12px);
    border: 1px solid var(--divider-color, rgba(0, 0, 0, 0.12));
    border-radius: var(--radius);
    overflow: hidden;
  }
  /* Worn parts stand out with a light tint of their tone */
  .mt-tile.warning::before,
  .mt-tile.error::before {
    content: "";
    position: absolute;
    inset: 0;
    background: var(--warning-color, #ffa600);
    opacity: 0.08;
    pointer-events: none;
  }
  .mt-tile.error::before {
    background: var(--error-color, #db4437);
  }
  .mt-tile > * {
    position: relative;
  }
  .mt-tile-head {
    display: flex;
    align-items: center;
    gap: var(--ha-space-3, 12px);
    border-radius: var(--ha-border-radius-md, 8px);
  }
  .mt-tile-text {
    display: flex;
    flex-direction: column;
    min-width: 0;
    font-size: var(--ha-font-size-s, 12px);
    line-height: 16px;
  }
  /* Long names ("Onboard dirty water tank") take two lines rather than an ellipsis */
  .mt-name {
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
    font-size: var(--ha-font-size-m, 14px);
    font-weight: var(--ha-font-weight-medium, 500);
    line-height: 20px;
  }
  .mt-pct {
    font-size: var(--ha-font-size-l, 16px);
    font-weight: var(--ha-font-weight-medium, 500);
    line-height: 22px;
    font-variant-numeric: tabular-nums;
  }
  .mt-reset {
    align-self: flex-end;
  }
  .mt-confirm {
    display: flex;
    flex-direction: column;
    gap: var(--ha-space-1, 4px);
    font-size: var(--ha-font-size-s, 12px);
  }
  .mt-confirm .confirm {
    justify-content: flex-end;
  }
  /* Percentage above the time left on tiles; side by side in the phone list */
  .mt-meta {
    display: flex;
    flex-direction: column;
  }
  /* Phones: one grouped list with dividers. Each row has a small ring, the name on one
     line, "33% · 10 h left" below it and an icon-only reset button; the confirm
     appears under the row. */
  @media (max-width: 480px) {
    .mt-summary {
      gap: var(--ha-space-3, 12px);
      padding: var(--ha-space-3, 12px);
    }
    .mt-summary .ring {
      width: 56px !important;
      height: 56px !important;
    }
    .mt-summary-pct {
      font-size: var(--ha-font-size-l, 16px);
    }
    .mt-summary-title {
      font-size: var(--ha-font-size-m, 14px);
      line-height: 20px;
    }
    .mt-grid {
      grid-template-columns: minmax(0, 1fr);
      gap: 0;
      border: 1px solid var(--divider-color, rgba(0, 0, 0, 0.12));
      border-radius: var(--radius);
      overflow: hidden;
    }
    .mt-tile {
      flex-direction: row;
      flex-wrap: wrap;
      align-items: center;
      gap: var(--ha-space-2, 8px);
      padding: var(--ha-space-2, 8px) var(--ha-space-1, 4px) var(--ha-space-2, 8px) var(--ha-space-3, 12px);
      border: none;
      border-radius: 0;
    }
    .mt-tile + .mt-tile {
      border-top: 1px solid var(--divider-color, rgba(0, 0, 0, 0.12));
    }
    .mt-tile-head {
      flex: 1;
      min-width: 0;
    }
    .mt-tile .ring {
      width: 40px !important;
      height: 40px !important;
      --mdc-icon-size: 18px;
    }
    .mt-tile .ring-inner {
      --mdc-icon-size: 18px;
    }
    .mt-name {
      -webkit-line-clamp: 1;
    }
    .mt-meta {
      flex-direction: row;
      align-items: baseline;
      gap: var(--ha-space-1, 4px);
      white-space: nowrap;
    }
    .mt-pct {
      font-size: var(--ha-font-size-s, 12px);
      line-height: 16px;
      color: var(--primary-text-color);
    }
    .mt-meta .mt-time::before {
      content: "· ";
    }
    .mt-reset {
      align-self: center;
      min-width: 40px;
      min-height: 40px;
      padding: 0;
    }
    .mt-reset-label {
      display: none;
    }
    .mt-confirm {
      flex-basis: 100%;
      padding-right: var(--ha-space-2, 8px);
    }
  }

  /* rooms */
  .room-list {
    display: flex;
    flex-direction: column;
    gap: var(--ha-space-2, 8px);
    margin-top: var(--ha-space-3, 12px);
  }
  .room-card {
    border: 1px solid var(--divider-color, rgba(0, 0, 0, 0.12));
    border-radius: var(--radius);
    padding: 0 var(--ha-space-3, 12px);
  }
  .room-head {
    display: flex;
    align-items: center;
    gap: var(--ha-space-3, 12px);
    min-height: 52px;
  }
  .room-dot {
    position: relative;
    flex: none;
    width: 32px;
    height: 32px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--room-color);
    --mdc-icon-size: 18px;
  }
  .room-dot::before {
    content: "";
    position: absolute;
    inset: 0;
    border-radius: inherit;
    background: var(--room-color);
    opacity: 0.2;
  }
  .room-dot > * {
    position: relative;
  }
  .room-name {
    flex: 1;
    min-width: 0;
    font-size: var(--ha-font-size-m, 14px);
    font-weight: var(--ha-font-weight-medium, 500);
  }
  .order-badge {
    flex: none;
    min-width: 22px;
    height: 22px;
    padding: 0 6px;
    box-sizing: border-box;
    border-radius: 11px;
    background: color-mix(in srgb, var(--disabled-color, #bdbdbd) 35%, transparent);
    font-size: var(--ha-font-size-s, 12px);
    line-height: 22px;
    text-align: center;
    font-variant-numeric: tabular-nums;
  }
  .chevron {
    flex: none;
    color: var(--secondary-text-color);
    transition: transform 150ms ease-in-out;
  }
  .room-card.open .chevron {
    transform: rotate(180deg);
  }
  .room-card .group-rows {
    border-top: 1px solid var(--divider-color, rgba(0, 0, 0, 0.12));
  }

  /* remote control pad: four directions around stop, like a game pad */
  .dpad {
    position: relative;
    display: grid;
    grid-template-columns: repeat(3, 64px);
    grid-template-rows: repeat(3, 64px);
    gap: var(--ha-space-2, 8px);
    justify-content: center;
    margin: var(--ha-space-4, 16px) auto;
    padding: var(--ha-space-3, 12px);
    width: max-content;
    border-radius: 50%;
    outline: none;
  }
  .dpad::before {
    content: "";
    position: absolute;
    inset: 0;
    border-radius: inherit;
    background: var(--disabled-color, #bdbdbd);
    opacity: 0.15;
  }
  .dpad:focus-visible {
    box-shadow: 0 0 0 2px var(--card-accent);
  }
  .dpad > * {
    position: relative;
  }
  .dpad-btn,
  .dpad-stop {
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 50%;
    touch-action: none;
    user-select: none;
    -webkit-user-select: none;
    -webkit-touch-callout: none;
    --mdc-icon-size: 28px;
  }
  .dpad-btn {
    background: var(--card-background-color, #fff);
    color: var(--primary-text-color);
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.18);
  }
  .dpad-btn.active {
    background: var(--card-accent);
    color: var(--text-primary-color, #fff);
  }
  .dpad-btn.forward {
    grid-area: 1 / 2;
  }
  .dpad-btn.left {
    grid-area: 2 / 1;
  }
  .dpad-stop {
    grid-area: 2 / 2;
    background: color-mix(in srgb, var(--error-color, #db4437) 14%, transparent);
    color: var(--error-color, #db4437);
  }
  .dpad-btn.right {
    grid-area: 2 / 3;
  }
  .dpad-btn.back {
    grid-area: 3 / 2;
  }
  .remote-row {
    display: flex;
    justify-content: center;
    gap: var(--ha-space-2, 8px);
  }

  /* history */
  .runs {
    display: flex;
    flex-direction: column;
  }
  .run {
    border-bottom: 1px solid var(--divider-color, rgba(0, 0, 0, 0.12));
    padding: var(--ha-space-2, 8px) 0;
  }
  .run:last-child {
    border-bottom: none;
  }
  .run-head {
    display: flex;
    align-items: center;
    gap: var(--ha-space-3, 12px);
  }
  .run-icon {
    flex: none;
    --mdc-icon-size: 22px;
  }
  .run-icon.ok {
    color: var(--success-color, #43a047);
  }
  .run-icon.ko {
    color: var(--warning-color, #ffa600);
  }
  .run-text {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
    font-size: var(--ha-font-size-s, 12px);
    line-height: 16px;
  }
  .run-date {
    font-size: var(--ha-font-size-m, 14px);
    line-height: 20px;
  }
  .run-map {
    display: block;
    width: 100%;
    margin-top: var(--ha-space-2, 8px);
    border-radius: var(--ha-border-radius-md, 8px);
    background: color-mix(in srgb, var(--disabled-color, #bdbdbd) 15%, transparent);
  }
  .obstacles {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
    gap: var(--ha-space-2, 8px);
    margin-top: var(--ha-space-1, 4px);
  }
  .obstacle {
    margin: 0;
    border-radius: var(--radius);
    overflow: hidden;
    border: 1px solid var(--divider-color, rgba(0, 0, 0, 0.12));
  }
  .obstacle img,
  .obstacle-ph {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 100%;
    aspect-ratio: 4 / 3;
    object-fit: cover;
    background: color-mix(in srgb, var(--disabled-color, #bdbdbd) 20%, transparent);
    color: var(--secondary-text-color);
  }
  .obstacle figcaption {
    display: flex;
    flex-direction: column;
    padding: 6px 8px;
    font-size: var(--ha-font-size-s, 12px);
    line-height: 16px;
  }

  @media (prefers-reduced-motion: reduce) {
    * {
      animation-duration: 1ms !important;
      transition-duration: 1ms !important;
    }
  }
`,Ie=z`
  /* ---------------------------------------------------------- option menu (like Home Assistant's menus) */
  .select-menu {
    position: fixed;
    inset: auto;
    margin: 0;
    padding: var(--ha-space-2, 8px) 0;
    box-sizing: border-box;
    min-width: 200px;
    border: 1px solid var(--divider-color, rgba(0, 0, 0, 0.12));
    border-radius: var(--ha-border-radius-lg, 12px);
    background: var(--card-background-color, #fff);
    color: var(--primary-text-color);
    box-shadow: var(--ha-box-shadow-m, 0 2px 6px rgba(0, 0, 0, 0.12), 0 8px 24px rgba(0, 0, 0, 0.16));
    overflow-y: auto;
    overscroll-behavior: contain;
    font-family: var(--ha-font-family-body, Roboto, Noto, sans-serif);
    -webkit-font-smoothing: antialiased;
  }
  /* Obstacle panel: same surface as the menus, photo on top */
  .obstacle-pop {
    position: fixed;
    inset: auto;
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    border: 1px solid var(--divider-color, rgba(0, 0, 0, 0.12));
    border-radius: var(--ha-border-radius-lg, 12px);
    background: var(--card-background-color, #fff);
    color: var(--primary-text-color);
    box-shadow: var(--ha-box-shadow-m, 0 2px 6px rgba(0, 0, 0, 0.12), 0 8px 24px rgba(0, 0, 0, 0.16));
    overflow: hidden;
    font-family: var(--ha-font-family-body, Roboto, Noto, sans-serif);
  }
  .obstacle-pop:popover-open {
    animation: menu-in var(--ha-animation-duration-fast, 150ms) ease-out;
  }
  .obstacle-photo {
    display: block;
    width: 100%;
    aspect-ratio: 4 / 3;
    object-fit: cover;
    background: color-mix(in srgb, var(--disabled-color, #bdbdbd) 20%, transparent);
  }
  .obstacle-photo.none {
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--secondary-text-color);
    --mdc-icon-size: 32px;
  }
  .obstacle-info {
    display: flex;
    flex-direction: column;
    gap: 2px;
    padding: var(--ha-space-3, 12px);
    font-size: var(--ha-font-size-s, 12px);
    line-height: 16px;
  }
  .obstacle-info strong {
    font-size: var(--ha-font-size-m, 14px);
    font-weight: var(--ha-font-weight-medium, 500);
    line-height: 20px;
  }
  .select-menu:popover-open {
    animation: menu-in var(--ha-animation-duration-fast, 150ms) ease-out;
  }
  @keyframes menu-in {
    from {
      opacity: 0;
      transform: translateY(-4px);
    }
  }
  .menu-option {
    display: flex;
    align-items: center;
    gap: var(--ha-space-3, 12px);
    width: 100%;
    min-height: 48px;
    padding: 0 var(--ha-space-4, 16px) 0 var(--ha-space-3, 12px);
    box-sizing: border-box;
    text-align: start;
    font-size: var(--ha-font-size-m, 14px);
    line-height: 20px;
    color: var(--primary-text-color);
    --mdc-icon-size: 20px;
  }
  .menu-option:hover {
    background: color-mix(in srgb, var(--primary-text-color) 6%, transparent);
  }
  .menu-option:focus-visible {
    outline: none;
    border-radius: 0;
    background: color-mix(in srgb, var(--primary-text-color) 10%, transparent);
  }
  .menu-option[aria-selected="true"] {
    color: var(--card-accent);
    font-weight: var(--ha-font-weight-medium, 500);
    background: color-mix(in srgb, var(--card-accent) 12%, transparent);
  }
  .menu-check {
    flex: none;
    visibility: hidden;
  }
  .menu-option[aria-selected="true"] .menu-check {
    visibility: visible;
  }
`;var ht={"mode.all":"Whole home","mode.rooms":"Rooms","mode.zone":"Zone","mode.spot":"Spot","mode.goto":"Go to","hint.all":"Cleans every room with the current settings","hint.rooms":"Tap the rooms to clean, in order","hint.zone":"Drag on the map to draw a zone","hint.zone_edit":"Drag a zone to move it, its corner to resize it","hint.spot":"Tap the spot to clean","hint.goto":"Tap where the robot should go","action.start":"Start","action.pause":"Pause","action.resume":"Resume","action.stop":"Stop","action.dock":"Dock","action.locate":"Locate","action.clean_rooms":"Clean {n} rooms","action.clean_room":"Clean 1 room","action.clean_zones":"Clean {n} zones","action.clean_zone":"Clean 1 zone","action.clean_spot":"Clean spot","action.go_here":"Go here","action.clear":"Clear","action.passes":"Passes","map.zoom_in":"Zoom in","map.zoom_out":"Zoom out","map.fit":"Fit map","map.loading":"Loading map","map.unavailable":"Map not available","map.static_hint":"Enable the Current map data camera for the interactive map","map.delete_zone":"Delete zone","map.edit_zone":"Resize zone (arrow keys, Shift + arrows to move)","map.max_zones":"Up to {n} zones","status.battery":"Battery","status.progress":"Progress","status.area":"Area","status.time":"Time","status.room":"Room","status.drying":"Drying","status.last_run":"Last cleaning","status.offline":"The robot is offline","sheet.cleaning":"Cleaning","sheet.rooms":"Rooms","sheet.station":"Station","sheet.maintenance":"Maintenance","sheet.settings":"Settings","sheet.history":"History","sheet.remote":"Remote control","remote.hint":"Hold an arrow to move the robot, let go to stop it.","remote.forward":"Forward","remote.back":"Back","remote.left":"Turn left","remote.right":"Turn right","remote.stop":"Stop","remote.fast":"Fast","sheet.close":"Close","group.mode":"Mode","group.suction":"Vacuuming","group.mopping":"Mopping","group.route":"Route","group.carpets":"Carpets","group.station_status":"Status","group.station_actions":"Actions","group.mop_washing":"Mop washing","group.drying":"Drying","group.emptying":"Emptying and water","group.obstacles":"Obstacles and AI","group.charging":"Charging","group.dnd":"Do not disturb","group.voice":"Voice and lights","group.map":"Map","group.system":"System","group.other":"Other","group.diagnostics":"Diagnostics","group.consumables":"Consumables","group.totals":"Totals","group.order":"Cleaning order","group.room_settings":"Room settings","group.shortcuts":"Shortcuts","group.schedule":"Schedule","group.runs":"Recent cleanings","group.obstacle_photos":"Obstacles","consumable.main_brush":"Main brush","consumable.side_brush":"Side brush","consumable.filter":"Filter","consumable.mop_pad":"Mop roller","consumable.sensor_dirty":"Sensors","consumable.wheel_dirty":"Wheel","consumable.water_outlet_filter_dirty":"Water outlet filter","consumable.onboard_dirty_water_tank":"Onboard dirty water tank","consumable.reset":"Reset","consumable.reset_name":"Reset {name}","consumable.confirm":"Reset {name}?","consumable.left":"{h} left","maint.all_good":"Everything in order","maint.replace_one":"Replace soon: {name}","maint.due_many":"{n} parts to replace soon","maint.next":"Next: {name}","maint.hours":"{n} h","maint.days":"about {n} days","rooms.customize":"Per-room settings","rooms.customize_off":"Turn on per-room settings to change mode, suction and water for each room.","rooms.hidden":"Hidden","rooms.order":"Order","rooms.none":"No rooms on this map","history.empty":"No cleanings yet","history.completed":"Completed","history.interrupted":"Interrupted","history.show_map":"Show map","history.hide_map":"Hide map","common.cancel":"Cancel","common.confirm":"Confirm","common.on":"On","common.off":"Off","common.none":"None","common.read_only":"Read only","common.more_info":"More information","error.no_device":"Pick your robot in the card editor","error.not_found":"No Dreame robot found for this device","error.service":"Action failed: {msg}","editor.device_id":"Robot","editor.name":"Name","editor.icon":"Icon","editor.color":"Color","editor.modes":"Cleaning modes","editor.default_mode":"Default mode","editor.rotate":"Extra map rotation","editor.map_height":"Map height (px, 0 = automatic)","editor.show_path":"Show cleaning path","editor.show_restrictions":"Show no-go zones and walls","editor.show_room_labels":"Show room names","editor.show_furniture":"Show furniture and carpets","editor.show_obstacles":"Show obstacles","editor.setting":"Setting","editor.station_actions":"Buttons","editor.station_actions_helper":"With none checked, the first four the robot has are shown.","group.about":"About","about.version":"Card version","about.debug":"Debug info for a bug report","about.download":"Download","about.copy":"Copy","about.copied":"Debug info copied","about.report":"Report a problem","about.debug_note":"The debug info lists the robot's entities, states and settings, without tokens, IP and MAC addresses, emails or serial numbers. It includes room names and their positions on the map: check it before attaching it to a report.","obstacle.unknown":"Obstacle","obstacle.confidence":"{n}% confidence","obstacle.ignored":"Ignored, the robot cleans over it","editor.hide":"Hidden sections","editor.map_options":"Map","editor.section.header":"Header","editor.section.alerts":"Alerts","editor.section.status":"Status chips","editor.section.map":"Map","editor.section.modes":"Mode selector","editor.section.quick":"Quick settings","editor.section.actions":"Buttons","editor.section.menu":"Menu"},ci={"mode.all":"Tutta la casa","mode.rooms":"Stanze","mode.zone":"Zona","mode.spot":"Punto","mode.goto":"Vai a","hint.all":"Pulisce tutte le stanze con le impostazioni attuali","hint.rooms":"Tocca le stanze da pulire, nell'ordine","hint.zone":"Trascina sulla mappa per disegnare una zona","hint.zone_edit":"Trascina una zona per spostarla, l'angolo per ridimensionarla","hint.spot":"Tocca il punto da pulire","hint.goto":"Tocca dove deve andare il robot","action.start":"Avvia","action.pause":"Pausa","action.resume":"Riprendi","action.stop":"Stop","action.dock":"Base","action.locate":"Localizza","action.clean_rooms":"Pulisci {n} stanze","action.clean_room":"Pulisci 1 stanza","action.clean_zones":"Pulisci {n} zone","action.clean_zone":"Pulisci 1 zona","action.clean_spot":"Pulisci qui","action.go_here":"Vai qui","action.clear":"Annulla selezione","action.passes":"Passaggi","map.zoom_in":"Ingrandisci","map.zoom_out":"Riduci","map.fit":"Adatta la mappa","map.loading":"Caricamento mappa","map.unavailable":"Mappa non disponibile","map.static_hint":"Attiva la camera Dati mappa attuale per la mappa interattiva","map.delete_zone":"Elimina zona","map.edit_zone":"Ridimensiona la zona (frecce, Maiusc + frecce per spostarla)","map.max_zones":"Al massimo {n} zone","status.battery":"Batteria","status.progress":"Avanzamento","status.area":"Area","status.time":"Tempo","status.room":"Stanza","status.drying":"Asciugatura","status.last_run":"Ultima pulizia","status.offline":"Il robot non \xE8 raggiungibile","sheet.cleaning":"Pulizia","sheet.rooms":"Stanze","sheet.station":"Stazione","sheet.maintenance":"Manutenzione","sheet.settings":"Impostazioni","sheet.history":"Cronologia","sheet.remote":"Telecomando","remote.hint":"Tieni premuta una freccia per muovere il robot, lasciala per fermarlo.","remote.forward":"Avanti","remote.back":"Indietro","remote.left":"Ruota a sinistra","remote.right":"Ruota a destra","remote.stop":"Ferma","remote.fast":"Veloce","sheet.close":"Chiudi","group.mode":"Modalit\xE0","group.suction":"Aspirazione","group.mopping":"Lavaggio pavimenti","group.route":"Percorso","group.carpets":"Tappeti","group.station_status":"Stato","group.station_actions":"Azioni","group.mop_washing":"Lavaggio del rullo","group.drying":"Asciugatura","group.emptying":"Svuotamento e acqua","group.obstacles":"Ostacoli e AI","group.charging":"Ricarica","group.dnd":"Non disturbare","group.voice":"Voce e luci","group.map":"Mappa","group.system":"Sistema","group.other":"Altro","group.diagnostics":"Diagnostica","group.consumables":"Materiali di consumo","group.totals":"Totali","group.order":"Ordine di pulizia","group.room_settings":"Impostazioni della stanza","group.shortcuts":"Scorciatoie","group.schedule":"Programmazione","group.runs":"Pulizie recenti","group.obstacle_photos":"Ostacoli","consumable.main_brush":"Spazzola principale","consumable.side_brush":"Spazzola laterale","consumable.filter":"Filtro","consumable.mop_pad":"Rullo lavante","consumable.sensor_dirty":"Sensori","consumable.wheel_dirty":"Ruota","consumable.water_outlet_filter_dirty":"Filtro uscita acqua","consumable.onboard_dirty_water_tank":"Serbatoio acqua sporca a bordo","consumable.reset":"Azzera","consumable.reset_name":"Azzera {name}","consumable.confirm":"Azzerare {name}?","consumable.left":"{h} rimanenti","maint.all_good":"Tutto in ordine","maint.replace_one":"Da sostituire: {name}","maint.due_many":"{n} pezzi da sostituire presto","maint.next":"Il prossimo: {name}","maint.hours":"{n} h","maint.days":"circa {n} giorni","rooms.customize":"Impostazioni per stanza","rooms.customize_off":"Attiva le impostazioni per stanza per scegliere modalit\xE0, aspirazione e acqua di ogni stanza.","rooms.hidden":"Nascosta","rooms.order":"Ordine","rooms.none":"Nessuna stanza in questa mappa","history.empty":"Ancora nessuna pulizia","history.completed":"Completata","history.interrupted":"Interrotta","history.show_map":"Mostra la mappa","history.hide_map":"Nascondi la mappa","common.cancel":"Annulla","common.confirm":"Conferma","common.on":"Acceso","common.off":"Spento","common.none":"Nessuno","common.read_only":"Sola lettura","common.more_info":"Altre informazioni","error.no_device":"Scegli il robot nell'editor della card","error.not_found":"Nessun robot Dreame trovato per questo dispositivo","error.service":"Azione non riuscita: {msg}","editor.device_id":"Robot","editor.name":"Nome","editor.icon":"Icona","editor.color":"Colore","editor.modes":"Modalit\xE0 di pulizia","editor.default_mode":"Modalit\xE0 iniziale","editor.rotate":"Rotazione aggiuntiva della mappa","editor.map_height":"Altezza della mappa (px, 0 = automatica)","editor.show_path":"Mostra il percorso di pulizia","editor.show_restrictions":"Mostra zone vietate e muri virtuali","editor.show_room_labels":"Mostra i nomi delle stanze","editor.show_furniture":"Mostra mobili e tappeti","editor.show_obstacles":"Mostra gli ostacoli","editor.setting":"Impostazione","editor.station_actions":"Pulsanti","editor.station_actions_helper":"Se non ne scegli nessuno, compaiono i primi quattro che il robot ha.","group.about":"Informazioni","about.version":"Versione della card","about.debug":"Info di debug per una segnalazione","about.download":"Scarica","about.copy":"Copia","about.copied":"Info di debug copiate","about.report":"Segnala un problema","about.debug_note":"Le info di debug elencano entit\xE0, stati e impostazioni del robot, senza token, indirizzi IP e MAC, email o numeri di serie. Contengono i nomi delle stanze e la loro posizione sulla mappa: controllale prima di allegarle a una segnalazione.","obstacle.unknown":"Ostacolo","obstacle.confidence":"Affidabilit\xE0 {n}%","obstacle.ignored":"Ignorato, il robot ci passa sopra","editor.hide":"Sezioni nascoste","editor.map_options":"Mappa","editor.section.header":"Intestazione","editor.section.alerts":"Avvisi","editor.section.status":"Stato","editor.section.map":"Mappa","editor.section.modes":"Selettore modalit\xE0","editor.section.quick":"Impostazioni rapide","editor.section.actions":"Pulsanti","editor.section.menu":"Menu"},li={"mode.all":"Ganzes Zuhause","mode.rooms":"R\xE4ume","mode.zone":"Zone","mode.spot":"Punkt","mode.goto":"Hinfahren","hint.all":"Reinigt alle R\xE4ume mit den aktuellen Einstellungen","hint.rooms":"Tippe die R\xE4ume in der gew\xFCnschten Reihenfolge an","hint.zone":"Ziehe auf der Karte, um eine Zone zu zeichnen","hint.zone_edit":"Ziehe eine Zone, um sie zu verschieben, oder ihre Ecke, um die Gr\xF6\xDFe zu \xE4ndern","hint.spot":"Tippe auf die Stelle, die gereinigt werden soll","hint.goto":"Tippe auf das Ziel des Roboters","action.start":"Starten","action.pause":"Pausieren","action.resume":"Fortsetzen","action.stop":"Stoppen","action.dock":"Zur Station","action.locate":"Orten","action.clean_rooms":"{n} R\xE4ume reinigen","action.clean_room":"1 Raum reinigen","action.clean_zones":"{n} Zonen reinigen","action.clean_zone":"1 Zone reinigen","action.clean_spot":"Stelle reinigen","action.go_here":"Hierhin fahren","action.clear":"Auswahl aufheben","action.passes":"Durchg\xE4nge","map.zoom_in":"Vergr\xF6\xDFern","map.zoom_out":"Verkleinern","map.fit":"Karte einpassen","map.loading":"Karte wird geladen","map.unavailable":"Karte nicht verf\xFCgbar","map.static_hint":"Aktiviere die Kamera \u201EAktuelle Kartendaten\u201C f\xFCr die interaktive Karte","map.delete_zone":"Zone l\xF6schen","map.edit_zone":"Zonengr\xF6\xDFe \xE4ndern (Pfeiltasten, Umschalt + Pfeiltasten zum Verschieben)","map.max_zones":"H\xF6chstens {n} Zonen","status.battery":"Akku","status.progress":"Fortschritt","status.area":"Fl\xE4che","status.time":"Dauer","status.room":"Raum","status.drying":"Trocknung","status.last_run":"Letzte Reinigung","status.offline":"Der Roboter ist offline","sheet.cleaning":"Reinigung","sheet.rooms":"R\xE4ume","sheet.station":"Station","sheet.maintenance":"Wartung","sheet.settings":"Einstellungen","sheet.history":"Verlauf","sheet.remote":"Fernsteuerung","remote.hint":"Halte einen Pfeil gedr\xFCckt, um den Roboter zu bewegen, und lass ihn los, um ihn anzuhalten.","remote.forward":"Vorw\xE4rts","remote.back":"R\xFCckw\xE4rts","remote.left":"Nach links drehen","remote.right":"Nach rechts drehen","remote.stop":"Anhalten","remote.fast":"Schnell","sheet.close":"Schlie\xDFen","group.mode":"Modus","group.suction":"Saugen","group.mopping":"Wischen","group.route":"Route","group.carpets":"Teppiche","group.station_status":"Status","group.station_actions":"Aktionen","group.mop_washing":"Moppw\xE4sche","group.drying":"Trocknung","group.emptying":"Entleerung und Wasser","group.obstacles":"Hindernisse und KI","group.charging":"Laden","group.dnd":"Nicht st\xF6ren","group.voice":"Stimme und Licht","group.map":"Karte","group.system":"System","group.other":"Sonstiges","group.diagnostics":"Diagnose","group.consumables":"Verbrauchsteile","group.totals":"Gesamt","group.order":"Reinigungsreihenfolge","group.room_settings":"Raumeinstellungen","group.shortcuts":"Kurzbefehle","group.schedule":"Zeitplan","group.runs":"Letzte Reinigungen","group.obstacle_photos":"Hindernisse","consumable.main_brush":"Hauptb\xFCrste","consumable.side_brush":"Seitenb\xFCrste","consumable.filter":"Filter","consumable.mop_pad":"Wischwalze","consumable.sensor_dirty":"Sensoren","consumable.wheel_dirty":"Rad","consumable.water_outlet_filter_dirty":"Wasserauslassfilter","consumable.onboard_dirty_water_tank":"Interner Schmutzwassertank","consumable.reset":"Zur\xFCcksetzen","consumable.reset_name":"{name} zur\xFCcksetzen","consumable.confirm":"{name} zur\xFCcksetzen?","consumable.left":"noch {h}","maint.all_good":"Alles in Ordnung","maint.replace_one":"Bald ersetzen: {name}","maint.due_many":"{n} Teile bald ersetzen","maint.next":"Als N\xE4chstes: {name}","maint.hours":"{n} h","maint.days":"etwa {n} Tage","rooms.customize":"Einstellungen pro Raum","rooms.customize_off":"Aktiviere die Einstellungen pro Raum, um Modus, Saugkraft und Wassermenge f\xFCr jeden Raum festzulegen.","rooms.hidden":"Ausgeblendet","rooms.order":"Reihenfolge","rooms.none":"Keine R\xE4ume auf dieser Karte","history.empty":"Noch keine Reinigungen","history.completed":"Abgeschlossen","history.interrupted":"Unterbrochen","history.show_map":"Karte anzeigen","history.hide_map":"Karte ausblenden","common.cancel":"Abbrechen","common.confirm":"Best\xE4tigen","common.on":"An","common.off":"Aus","common.none":"Keine","common.read_only":"Schreibgesch\xFCtzt","common.more_info":"Weitere Informationen","error.no_device":"W\xE4hle deinen Roboter im Karteneditor aus","error.not_found":"Kein Dreame-Roboter f\xFCr dieses Ger\xE4t gefunden","error.service":"Aktion fehlgeschlagen: {msg}","editor.device_id":"Roboter","editor.name":"Name","editor.icon":"Symbol","editor.color":"Farbe","editor.modes":"Reinigungsmodi","editor.default_mode":"Standardmodus","editor.rotate":"Zus\xE4tzliche Kartendrehung","editor.map_height":"Kartenh\xF6he (px, 0 = automatisch)","editor.show_path":"Reinigungsweg anzeigen","editor.show_restrictions":"Sperrzonen und virtuelle W\xE4nde anzeigen","editor.show_room_labels":"Raumnamen anzeigen","editor.show_furniture":"M\xF6bel und Teppiche anzeigen","editor.show_obstacles":"Hindernisse anzeigen","editor.setting":"Einstellung","editor.station_actions":"Schaltfl\xE4chen","editor.station_actions_helper":"Ohne Auswahl werden die ersten vier angezeigt, die der Roboter hat.","group.about":"Info","about.version":"Version der Karte","about.debug":"Debug-Infos","about.download":"Herunterladen","about.copy":"Kopieren","about.copied":"Debug-Infos kopiert","about.report":"Problem melden","about.debug_note":"Die Debug-Infos listen Entit\xE4ten, Zust\xE4nde und Einstellungen des Roboters auf, ohne Tokens, IP- und MAC-Adressen, E-Mail-Adressen oder Seriennummern. Sie enthalten die Raumnamen und ihre Position auf der Karte: Pr\xFCfe sie, bevor du sie an einen Bericht anh\xE4ngst.","obstacle.unknown":"Hindernis","obstacle.confidence":"{n} % Sicherheit","obstacle.ignored":"Ignoriert, der Roboter f\xE4hrt dar\xFCber","editor.hide":"Ausgeblendete Bereiche","editor.map_options":"Karte","editor.section.header":"Kopfzeile","editor.section.alerts":"Warnungen","editor.section.status":"Statusanzeigen","editor.section.map":"Karte","editor.section.modes":"Modusauswahl","editor.section.quick":"Schnelleinstellungen","editor.section.actions":"Schaltfl\xE4chen","editor.section.menu":"Men\xFC"},di={"mode.all":"Toute la maison","mode.rooms":"Pi\xE8ces","mode.zone":"Zone","mode.spot":"Point","mode.goto":"Aller \xE0","hint.all":"Nettoie toutes les pi\xE8ces avec les r\xE9glages actuels","hint.rooms":"Touchez les pi\xE8ces \xE0 nettoyer, dans l'ordre","hint.zone":"Faites glisser sur la carte pour dessiner une zone","hint.zone_edit":"Faites glisser une zone pour la d\xE9placer, son coin pour la redimensionner","hint.spot":"Touchez le point \xE0 nettoyer","hint.goto":"Touchez l'endroit o\xF9 le robot doit aller","action.start":"D\xE9marrer","action.pause":"Pause","action.resume":"Reprendre","action.stop":"Arr\xEAter","action.dock":"Base","action.locate":"Localiser","action.clean_rooms":"Nettoyer {n} pi\xE8ces","action.clean_room":"Nettoyer 1 pi\xE8ce","action.clean_zones":"Nettoyer {n} zones","action.clean_zone":"Nettoyer 1 zone","action.clean_spot":"Nettoyer ici","action.go_here":"Aller ici","action.clear":"Effacer la s\xE9lection","action.passes":"Passages","map.zoom_in":"Zoom avant","map.zoom_out":"Zoom arri\xE8re","map.fit":"Ajuster la carte","map.loading":"Chargement de la carte","map.unavailable":"Carte non disponible","map.static_hint":"Activez la cam\xE9ra \xAB\xA0Donn\xE9es de la carte actuelle\xA0\xBB pour la carte interactive","map.delete_zone":"Supprimer la zone","map.edit_zone":"Redimensionner la zone (fl\xE8ches, Maj + fl\xE8ches pour la d\xE9placer)","map.max_zones":"{n} zones au maximum","status.battery":"Batterie","status.progress":"Progression","status.area":"Surface","status.time":"Dur\xE9e","status.room":"Pi\xE8ce","status.drying":"S\xE9chage","status.last_run":"Dernier nettoyage","status.offline":"Le robot est hors ligne","sheet.cleaning":"Nettoyage","sheet.rooms":"Pi\xE8ces","sheet.station":"Station","sheet.maintenance":"Entretien","sheet.settings":"Param\xE8tres","sheet.history":"Historique","sheet.remote":"T\xE9l\xE9commande","remote.hint":"Maintenez une fl\xE8che pour d\xE9placer le robot, rel\xE2chez-la pour l'arr\xEAter.","remote.forward":"Avancer","remote.back":"Reculer","remote.left":"Tourner \xE0 gauche","remote.right":"Tourner \xE0 droite","remote.stop":"Arr\xEAter","remote.fast":"Rapide","sheet.close":"Fermer","group.mode":"Mode","group.suction":"Aspiration","group.mopping":"Lavage des sols","group.route":"Itin\xE9raire","group.carpets":"Tapis","group.station_status":"\xC9tat","group.station_actions":"Actions","group.mop_washing":"Lavage de la serpilli\xE8re","group.drying":"S\xE9chage","group.emptying":"Vidage et eau","group.obstacles":"Obstacles et IA","group.charging":"Recharge","group.dnd":"Ne pas d\xE9ranger","group.voice":"Voix et lumi\xE8res","group.map":"Carte","group.system":"Syst\xE8me","group.other":"Autres","group.diagnostics":"Diagnostic","group.consumables":"Consommables","group.totals":"Totaux","group.order":"Ordre de nettoyage","group.room_settings":"R\xE9glages de la pi\xE8ce","group.shortcuts":"Raccourcis","group.schedule":"Programmation","group.runs":"Nettoyages r\xE9cents","group.obstacle_photos":"Obstacles","consumable.main_brush":"Brosse principale","consumable.side_brush":"Brosse lat\xE9rale","consumable.filter":"Filtre","consumable.mop_pad":"Rouleau serpilli\xE8re","consumable.sensor_dirty":"Capteurs","consumable.wheel_dirty":"Roue","consumable.water_outlet_filter_dirty":"Filtre de sortie d'eau","consumable.onboard_dirty_water_tank":"R\xE9servoir d'eau sale embarqu\xE9","consumable.reset":"R\xE9initialiser","consumable.reset_name":"R\xE9initialiser\xA0: {name}","consumable.confirm":"R\xE9initialiser\xA0: {name}\xA0?","consumable.left":"encore {h}","maint.all_good":"Tout est en ordre","maint.replace_one":"\xC0 remplacer bient\xF4t\xA0: {name}","maint.due_many":"{n} \xE9l\xE9ments \xE0 remplacer bient\xF4t","maint.next":"\xC0 suivre\xA0: {name}","maint.hours":"{n} h","maint.days":"environ {n} jours","rooms.customize":"R\xE9glages par pi\xE8ce","rooms.customize_off":"Activez les r\xE9glages par pi\xE8ce pour choisir le mode, l'aspiration et l'eau de chaque pi\xE8ce.","rooms.hidden":"Masqu\xE9e","rooms.order":"Ordre","rooms.none":"Aucune pi\xE8ce sur cette carte","history.empty":"Aucun nettoyage pour l'instant","history.completed":"Termin\xE9","history.interrupted":"Interrompu","history.show_map":"Afficher la carte","history.hide_map":"Masquer la carte","common.cancel":"Annuler","common.confirm":"Confirmer","common.on":"Activ\xE9","common.off":"D\xE9sactiv\xE9","common.none":"Aucun","common.read_only":"Lecture seule","common.more_info":"Plus d'informations","error.no_device":"Choisissez votre robot dans l'\xE9diteur de la carte","error.not_found":"Aucun robot Dreame trouv\xE9 pour cet appareil","error.service":"\xC9chec de l'action\xA0: {msg}","editor.device_id":"Robot","editor.name":"Nom","editor.icon":"Ic\xF4ne","editor.color":"Couleur","editor.modes":"Modes de nettoyage","editor.default_mode":"Mode par d\xE9faut","editor.rotate":"Rotation suppl\xE9mentaire de la carte","editor.map_height":"Hauteur de la carte (px, 0 = automatique)","editor.show_path":"Afficher le trajet de nettoyage","editor.show_restrictions":"Afficher les zones interdites et les murs virtuels","editor.show_room_labels":"Afficher le nom des pi\xE8ces","editor.show_furniture":"Afficher les meubles et les tapis","editor.show_obstacles":"Afficher les obstacles","editor.setting":"R\xE9glage","editor.station_actions":"Boutons","editor.station_actions_helper":"Sans s\xE9lection, les quatre premiers dont dispose le robot sont affich\xE9s.","group.about":"\xC0 propos","about.version":"Version de la carte","about.debug":"Infos de d\xE9bogage","about.download":"T\xE9l\xE9charger","about.copy":"Copier","about.copied":"Infos de d\xE9bogage copi\xE9es","about.report":"Signaler un probl\xE8me","about.debug_note":"Les infos de d\xE9bogage listent les entit\xE9s, \xE9tats et r\xE9glages du robot, sans jetons, adresses IP et MAC, e-mails ni num\xE9ros de s\xE9rie. Elles contiennent le nom des pi\xE8ces et leur position sur la carte\xA0: v\xE9rifiez-les avant de les joindre \xE0 un rapport.","obstacle.unknown":"Obstacle","obstacle.confidence":"Fiabilit\xE9 {n}\xA0%","obstacle.ignored":"Ignor\xE9, le robot passe dessus","editor.hide":"Sections masqu\xE9es","editor.map_options":"Carte","editor.section.header":"En-t\xEAte","editor.section.alerts":"Alertes","editor.section.status":"Indicateurs d'\xE9tat","editor.section.map":"Carte","editor.section.modes":"S\xE9lecteur de mode","editor.section.quick":"R\xE9glages rapides","editor.section.actions":"Boutons","editor.section.menu":"Menu"},pi={"mode.all":"Toda la casa","mode.rooms":"Habitaciones","mode.zone":"Zona","mode.spot":"Punto","mode.goto":"Ir a","hint.all":"Limpia todas las habitaciones con los ajustes actuales","hint.rooms":"Toca las habitaciones que quieres limpiar, en orden","hint.zone":"Arrastra en el mapa para dibujar una zona","hint.zone_edit":"Arrastra una zona para moverla, o su esquina para cambiar su tama\xF1o","hint.spot":"Toca el punto que quieres limpiar","hint.goto":"Toca a d\xF3nde debe ir el robot","action.start":"Iniciar","action.pause":"Pausar","action.resume":"Reanudar","action.stop":"Detener","action.dock":"Base","action.locate":"Localizar","action.clean_rooms":"Limpiar {n} cuartos","action.clean_room":"Limpiar 1 cuarto","action.clean_zones":"Limpiar {n} zonas","action.clean_zone":"Limpiar 1 zona","action.clean_spot":"Limpiar aqu\xED","action.go_here":"Ir aqu\xED","action.clear":"Borrar selecci\xF3n","action.passes":"Pasadas","map.zoom_in":"Acercar","map.zoom_out":"Alejar","map.fit":"Ajustar el mapa","map.loading":"Cargando el mapa","map.unavailable":"Mapa no disponible","map.static_hint":"Activa la c\xE1mara \xABDatos del mapa actual\xBB para el mapa interactivo","map.delete_zone":"Eliminar zona","map.edit_zone":"Cambiar el tama\xF1o de la zona (flechas, May\xFAs + flechas para moverla)","map.max_zones":"Como m\xE1ximo {n} zonas","status.battery":"Bater\xEDa","status.progress":"Progreso","status.area":"\xC1rea","status.time":"Tiempo","status.room":"Habitaci\xF3n","status.drying":"Secado","status.last_run":"\xDAltima limpieza","status.offline":"El robot est\xE1 sin conexi\xF3n","sheet.cleaning":"Limpieza","sheet.rooms":"Habitaciones","sheet.station":"Estaci\xF3n","sheet.maintenance":"Mantenimiento","sheet.settings":"Ajustes","sheet.history":"Historial","sheet.remote":"Control remoto","remote.hint":"Mant\xE9n pulsada una flecha para mover el robot y su\xE9ltala para detenerlo.","remote.forward":"Adelante","remote.back":"Atr\xE1s","remote.left":"Girar a la izquierda","remote.right":"Girar a la derecha","remote.stop":"Detener","remote.fast":"R\xE1pido","sheet.close":"Cerrar","group.mode":"Modo","group.suction":"Aspiraci\xF3n","group.mopping":"Fregado","group.route":"Ruta","group.carpets":"Alfombras","group.station_status":"Estado","group.station_actions":"Acciones","group.mop_washing":"Lavado de la mopa","group.drying":"Secado","group.emptying":"Vaciado y agua","group.obstacles":"Obst\xE1culos e IA","group.charging":"Carga","group.dnd":"No molestar","group.voice":"Voz y luces","group.map":"Mapa","group.system":"Sistema","group.other":"Otros","group.diagnostics":"Diagn\xF3stico","group.consumables":"Consumibles","group.totals":"Totales","group.order":"Orden de limpieza","group.room_settings":"Ajustes de la habitaci\xF3n","group.shortcuts":"Atajos","group.schedule":"Programaci\xF3n","group.runs":"Limpiezas recientes","group.obstacle_photos":"Obst\xE1culos","consumable.main_brush":"Cepillo principal","consumable.side_brush":"Cepillo lateral","consumable.filter":"Filtro","consumable.mop_pad":"Rodillo de fregado","consumable.sensor_dirty":"Sensores","consumable.wheel_dirty":"Rueda","consumable.water_outlet_filter_dirty":"Filtro de salida de agua","consumable.onboard_dirty_water_tank":"Dep\xF3sito interno de agua sucia","consumable.reset":"Restablecer","consumable.reset_name":"Restablecer {name}","consumable.confirm":"\xBFRestablecer {name}?","consumable.left":"quedan {h}","maint.all_good":"Todo en orden","maint.replace_one":"Cambiar pronto: {name}","maint.due_many":"{n} piezas por cambiar pronto","maint.next":"Siguiente: {name}","maint.hours":"{n} h","maint.days":"unos {n} d\xEDas","rooms.customize":"Ajustes por habitaci\xF3n","rooms.customize_off":"Activa los ajustes por habitaci\xF3n para elegir el modo, la succi\xF3n y el agua de cada habitaci\xF3n.","rooms.hidden":"Oculta","rooms.order":"Orden","rooms.none":"No hay habitaciones en este mapa","history.empty":"Todav\xEDa no hay limpiezas","history.completed":"Completada","history.interrupted":"Interrumpida","history.show_map":"Mostrar el mapa","history.hide_map":"Ocultar el mapa","common.cancel":"Cancelar","common.confirm":"Confirmar","common.on":"Activado","common.off":"Desactivado","common.none":"Ninguno","common.read_only":"Solo lectura","common.more_info":"M\xE1s informaci\xF3n","error.no_device":"Elige tu robot en el editor de la tarjeta","error.not_found":"No se encontr\xF3 ning\xFAn robot Dreame para este dispositivo","error.service":"La acci\xF3n ha fallado: {msg}","editor.device_id":"Robot","editor.name":"Nombre","editor.icon":"Icono","editor.color":"Color","editor.modes":"Modos de limpieza","editor.default_mode":"Modo predeterminado","editor.rotate":"Rotaci\xF3n adicional del mapa","editor.map_height":"Altura del mapa (px, 0 = autom\xE1tica)","editor.show_path":"Mostrar el recorrido de limpieza","editor.show_restrictions":"Mostrar zonas prohibidas y paredes virtuales","editor.show_room_labels":"Mostrar los nombres de las habitaciones","editor.show_furniture":"Mostrar muebles y alfombras","editor.show_obstacles":"Mostrar obst\xE1culos","editor.setting":"Ajuste","editor.station_actions":"Botones","editor.station_actions_helper":"Sin selecci\xF3n, se muestran los cuatro primeros que tiene el robot.","group.about":"Acerca de","about.version":"Versi\xF3n de la tarjeta","about.debug":"Datos de depuraci\xF3n","about.download":"Descargar","about.copy":"Copiar","about.copied":"Informaci\xF3n de depuraci\xF3n copiada","about.report":"Informar de un problema","about.debug_note":"La informaci\xF3n de depuraci\xF3n incluye las entidades, los estados y los ajustes del robot, sin tokens, direcciones IP y MAC, correos electr\xF3nicos ni n\xFAmeros de serie. Incluye los nombres de las habitaciones y su posici\xF3n en el mapa: rev\xEDsala antes de adjuntarla a un informe.","obstacle.unknown":"Obst\xE1culo","obstacle.confidence":"Confianza del {n}%","obstacle.ignored":"Ignorado, el robot pasa por encima","editor.hide":"Secciones ocultas","editor.map_options":"Mapa","editor.section.header":"Encabezado","editor.section.alerts":"Alertas","editor.section.status":"Indicadores de estado","editor.section.map":"Mapa","editor.section.modes":"Selector de modo","editor.section.quick":"Ajustes r\xE1pidos","editor.section.actions":"Botones","editor.section.menu":"Men\xFA"},oo={en:ht,it:ci,de:li,fr:di,es:pi};function io(i){return i?.locale?.language||i?.language||"en"}function gt(i,o){return io(i).split("-")[0]==="de"?o:o.toLowerCase()}function w(i,o,e){let t=io(i),r=(oo[t]||oo[t.split("-")[0]]||ht)[o]??ht[o]??o;if(e)for(let[s,a]of Object.entries(e))r=r.replace(`{${s}}`,String(a));return r}var x="dreame_vacuum",ui=/_room_(\d+)_/,mi=new Set(["unavailable","unknown",""]),A=new Set(["cleaning","returning","paused"]);function Ne(i){let o=i?.attributes.selected_map_id??i?.attributes.selected_map;return o==null||o===""?void 0:String(o)}function b(i){return!!i&&!mi.has(i.state)}function Q(i){return i.charAt(0).toUpperCase()+i.slice(1).replace(/_/g," ")}function O(i){if(!b(i)||i.attributes.restored)return!1;let o=i.attributes.options;return!(Array.isArray(o)&&(o.length===0||o.length===1&&o[0]==="unavailable"))}function ft(i,o,e){let t=i.states[o],n=i.states[e],r=s=>s?(s.attributes.restored?1:0)+(b(s)?2:0):0;return r(t)>r(n)}function hi(i,o){if(o.device_id)return o.device_id;if(o.entity)return i.entities?.[o.entity]?.device_id??void 0}function ee(i,o){let e=hi(i,o),t=e?i.devices?.[e]:void 0,n={deviceId:e,deviceName:t?.name_by_user||t?.name||"",global:new Map,rooms:new Map,all:[]};if(!e)return o.entity&&(n.vacuum=o.entity),n;for(let r of Object.values(i.entities||{})){if(r.device_id!==e)continue;let s=r.entity_id;n.all.push(s);let a=s.split(".")[0],c=r.translation_key||(a==="vacuum"?"vacuum":void 0);if(a==="vacuum"){(!n.vacuum||ft(i,s,n.vacuum))&&(n.vacuum=s);continue}if(!c)continue;let d=`${a}.${c}`,p=a!=="camera"?ui.exec(s):null;if(p){let m=Number(p[1]),f=n.rooms.get(m);f||n.rooms.set(m,f=new Map),(!f.has(d)||ft(i,s,f.get(d)))&&f.set(d,s)}else(!n.global.has(d)||ft(i,s,n.global.get(d)))&&n.global.set(d,s)}return!n.vacuum&&o.entity&&(n.vacuum=o.entity),n.all.sort(),n}function no(i){return Object.values(i.entities||{}).find(e=>e.platform===x&&e.entity_id.startsWith("vacuum.")&&e.device_id)?.device_id??void 0}function ro(i){let o=/github\.com\/[^/]+\/dreame-vacuum(?:[/?#]|$)/i,t=Object.values(i.states).find(n=>n.entity_id.startsWith("update.")&&(String(n.attributes.entity_picture??"").includes(`/${x}/icon`)||o.test(String(n.attributes.release_url??""))))?.attributes.installed_version;return typeof t=="string"?t:void 0}function te(i,o,e){if(!i)return"";let t=String(i.attributes.friendly_name??i.entity_id),n=o.trim();return n&&t.startsWith(n)&&(t=t.slice(n.length).trim()),e&&t.endsWith(e)&&(t=t.slice(0,-e.length).trim()),t||(t=String(i.attributes.friendly_name??i.entity_id)),t.charAt(0).toUpperCase()+t.slice(1)}function oe(i,o,e){let t=(o.vacuum?i.states[o.vacuum]?.attributes:void 0)??{},n=t.rooms,r;return n&&typeof n=="object"&&!Array.isArray(n)?r=n[t.selected_map]??Object.values(n)[0]:Array.isArray(n)&&(r=n),!r?.length&&e&&(r=e),(r??[]).filter(s=>Number.isFinite(Number(s.id))).map(s=>{let a=Number(s.id),c=o.rooms.get(a)?.get("select.visibility");return{id:a,name:String(s.name??`#${a}`),icon:s.icon,hidden:c?i.states[c]?.state==="hidden":!1}})}function I(i,o,e){if(i.kind==="vector")return[(o+32768)/10,6554-(e+32768)/10];let[t,n,r,s,a,c]=i.affine;return[t*o+n*e+r,s*o+a*e+c]}function ie(i,o,e){if(i.kind==="vector")return[Math.round(o*10-32768),Math.round((6554-e)*10-32768)];let[t,n,r,s,a,c]=i.affine,d=t*a-n*s;if(!d)return[0,0];let p=o-r,m=e-c;return[Math.round((a*p-n*m)/d),Math.round((t*m-s*p)/d)]}function _t(i,o){return[[o[0],o[1]],[o[2],o[1]],[o[2],o[3]],[o[0],o[3]]].flatMap(([t,n])=>I(i,t,n))}function vt(i,o,e){let t=ie(i,o[0],o[1]),n=ie(i,e[0],e[1]);return[Math.min(t[0],n[0]),Math.min(t[1],n[1]),Math.max(t[0],n[0]),Math.max(t[1],n[1])]}function yt(i,o,e=0){let t=(s,a)=>Math.abs(a-s)>=e?a:s+(a>=s?e:-e),n=t(i[0],o[0]),r=t(i[1],o[1]);return[Math.min(i[0],n),Math.min(i[1],r),Math.max(i[0],n),Math.max(i[1],r)]}function so(i,o){for(let e=i.length-1;e>=0;e--){let t=i[e];if(o[0]>=t[0]&&o[0]<=t[2]&&o[1]>=t[1]&&o[1]<=t[3])return e}return-1}function gi(i){if(!Array.isArray(i)||i.length<3)return;let[o,e,t]=i,n=[[o.vacuum.x,o.vacuum.y,1],[e.vacuum.x,e.vacuum.y,1],[t.vacuum.x,t.vacuum.y,1]],r=g=>g[0][0]*(g[1][1]*g[2][2]-g[1][2]*g[2][1])-g[0][1]*(g[1][0]*g[2][2]-g[1][2]*g[2][0])+g[0][2]*(g[1][0]*g[2][1]-g[1][1]*g[2][0]),s=r(n);if(!s)return;let a=g=>[0,1,2].map(_=>r(n.map((v,$)=>v.map((E,V)=>V===_?g[$]:E)))/s),[c,d,p]=a([o.map.x,e.map.x,t.map.x]),[m,f,h]=a([o.map.y,e.map.y,t.map.y]);return[c,d,p,m,f,h]}function fi(i,o){let e=[137,80,78,71,13,10,26,10];for(let r=0;r<8;r++)if(i[r]!==e[r])throw new Error("Not a PNG image");let t=new DataView(i.buffer,i.byteOffset,i.byteLength),n=8;for(;n+8<=i.length;){let r=t.getUint32(n),s=String.fromCharCode(...i.subarray(n+4,n+8)),a=i.subarray(n+8,n+8+r);if(n+=12+r,s==="IEND")break;if(s!=="zTXt"&&s!=="tEXt")continue;let c=a.indexOf(0);if(!(c<0||String.fromCharCode(...a.subarray(0,c))!==o))return s==="zTXt"?{data:a.subarray(c+2),compressed:!0}:{data:a.subarray(c+1),compressed:!1}}}async function bi(i){let o=new Blob([i]).stream().pipeThrough(new DecompressionStream("deflate"));return new Uint8Array(await new Response(o).arrayBuffer())}async function ao(i){let o=fi(i,"ValetudoMap");if(!o)throw new Error("No ValetudoMap data in the image");let e=o.compressed?await bi(o.data):o.data;return vi(JSON.parse(new TextDecoder().decode(e)))}function _i(i){let o=[],e=i.compressedPixels;if(Array.isArray(e)&&e.length){for(let r=0;r+2<e.length;r+=3)e[r+2]>0&&o.push([e[r],e[r+1],e[r+2]]);return o}let t=i.pixels;if(!Array.isArray(t))return o;let n=[];for(let r=0;r+1<t.length;r+=2)n.push([t[r],t[r+1]]);n.sort((r,s)=>r[1]-s[1]||r[0]-s[0]);for(let[r,s]of n){let a=o[o.length-1];a&&a[1]===s&&a[0]+a[2]===r?a[2]++:a&&a[1]===s&&r<a[0]+a[2]||o.push([r,s,1])}return o}function bt(i){let o=[...i].sort((n,r)=>n[1]-r[1]||n[0]-r[0]),e=new Map,t=[];for(let[n,r,s]of o){let a=`${n}:${s}`,c=e.get(a);if(c&&c.y+c.h===r)c.h++;else{let d={x:n,y:r,n:s,h:1};e.set(a,d),t.push(d)}}return t.map(n=>`M${n.x} ${n.y}h${n.n}v${n.h}h${-n.n}z`).join("")}function vi(i){if(!i||!Array.isArray(i.layers))throw new Error("Invalid map data");let o=Number(i.pixelSize)||5,e={minX:1/0,minY:1/0,maxX:-1/0,maxY:-1/0},t=(h,g)=>{e.minX=Math.min(e.minX,h),e.minY=Math.min(e.minY,g),e.maxX=Math.max(e.maxX,h),e.maxY=Math.max(e.maxY,g)},n="",r="",s=[];for(let h of i.layers){let g=_i(h);if(g.length){for(let[_,v,$]of g)t(_*o,v*o),t((_+$)*o,(v+1)*o);if(h.type==="floor")n+=bt(g);else if(h.type==="wall")r+=bt(g);else if(h.type==="segment"){let _=Number(h.metaData?.segmentId);if(!Number.isFinite(_))continue;let v=new Map,$=0,E=0,V=0,Qe=1/0,Me=1/0,et=-1/0,Re=-1/0;for(let[X,C,H]of g){let pe=v.get(C);pe||v.set(C,pe=[]),pe.push([X,H]),$+=(X+H/2)*H,E+=(C+.5)*H,V+=H,Qe=Math.min(Qe,X),Me=Math.min(Me,C),et=Math.max(et,X+H),Re=Math.max(Re,C+1)}let Ce=[$/V*o,E/V*o];if(!lo(v,Ce[0]/o,Ce[1]/o)){let X=Math.round((Me+Re)/2),C=xi(v,X);if(C){let[H,pe]=C.runs.reduce((Ot,It)=>It[1]>Ot[1]?It:Ot);Ce=[(H+pe/2)*o,(C.y+.5)*o]}}s.push({id:_,name:h.metaData?.name??void 0,d:bt(g),rows:v,mid:Ce,size:[(et-Qe)*o,(Re-Me)*o]})}}}let a=h=>h&&h.points?.length>=2?{x:h.points[0],y:h.points[1],angle:Number(h.metaData?.angle)||0}:void 0,c=Array.isArray(i.entities)?i.entities:[],d=a(c.find(h=>h.type==="robot_position")),p=a(c.find(h=>h.type==="charger_location"));d&&t(d.x,d.y),p&&t(p.x,p.y);let m=(h,g=0)=>c.filter(_=>_.type===h&&Array.isArray(_.points)&&_.points.length>=g).map(_=>_.points),f=m("path").map(yi).filter(h=>h.length>=4);return Number.isFinite(e.minX)||Object.assign(e,{minX:0,minY:0,maxX:100,maxY:100}),s.sort((h,g)=>h.id-g.id),{kind:"vector",pixelSize:o,rotation:wi(360-(Number(i.metaData?.rotation)||0)),floor:n,walls:r,segments:s,robot:d,charger:p,paths:f,noGo:m("no_go_area",6),noMop:m("no_mop_area",6),virtualWalls:m("virtual_wall",4),activeZones:m("active_zone",6),bounds:e}}function yi(i){let o=[];for(let e=0;e+1<i.length;e+=2){let t=i[e],n=i[e+1];!Number.isFinite(t)||!Number.isFinite(n)||o.length>=2&&o[o.length-2]===t&&o[o.length-1]===n||o.push(t,n)}return o}function co(i){let o="";for(let e of i){let t=e.length&-2;if(!(t<4)){o+=`M${e[0]} ${e[1]}L`;for(let n=2;n<t;n+=2)o+=(n>2?" ":"")+`${e[n]} ${e[n+1]}`}}return o}function xi(i,o){let e;for(let[t,n]of i)(!e||Math.abs(t-o)<Math.abs(e.y-o))&&(e={y:t,runs:n});return e}function lo(i,o,e){return!!i.get(Math.floor(e))?.some(([n,r])=>o>=n&&o<n+r)}function po(i,o,e){if(i.kind==="vector"){let s=o/i.pixelSize,a=e/i.pixelSize;return i.segments.find(c=>lo(c.rows,s,a))?.id}let[t,n]=ie(i,o,e),r=i.rooms.filter(s=>t>=s.box[0]&&t<=s.box[2]&&n>=s.box[1]&&n<=s.box[3]);return r.sort((s,a)=>(s.box[2]-s.box[0])*(s.box[3]-s.box[1])-(a.box[2]-a.box[0])*(a.box[3]-a.box[1])),r[0]?.id}function wi(i){return(Math.round((Number(i)||0)/90)*90%360+360)%360}function uo(i,o,e,t){let n=gi(i.calibration_points);if(!n)return;let r={kind:"image",url:o,width:e,height:t,rotation:0,affine:n,rooms:[],bounds:{minX:0,minY:0,maxX:e,maxY:t}},s=i.rooms&&typeof i.rooms=="object"?Object.values(i.rooms):[];for(let c of s){let d=Number(c.room_id??c.id);if(!Number.isFinite(d)||![c.x0,c.y0,c.x1,c.y1].every(Number.isFinite))continue;let p=[Math.min(c.x0,c.x1),Math.min(c.y0,c.y1),Math.max(c.x0,c.x1),Math.max(c.y0,c.y1)],m=Number.isFinite(c.x)?c.x:(p[0]+p[2])/2,f=Number.isFinite(c.y)?c.y:(p[1]+p[3])/2;r.rooms.push({id:d,box:p,mid:I(r,m,f)})}let a=i.vacuum_position;if(a&&Number.isFinite(a.x)){let[c,d]=I(r,a.x,a.y);r.robot={x:c,y:d,angle:0}}return r}var M=i=>typeof i=="number"&&Number.isFinite(i)?i:Number(i);function mo(i,o,e,t,n){let r=n*Math.PI/180,s=Math.cos(r),a=Math.sin(r);return[[-e/2,-t/2],[e/2,-t/2],[e/2,t/2],[-e/2,t/2]].map(([c,d])=>[i+c*s-d*a,o+c*a+d*s])}function ho(i){return(Array.isArray(i?.furnitures)?i.furnitures:[]).map(e=>({x:M(e.x),y:M(e.y),w:M(e.width),h:M(e.height),angle:M(e.angle)||0,type:e.type?String(e.type):void 0})).filter(e=>[e.x,e.y,e.w,e.h].every(Number.isFinite)&&e.w>0&&e.h>0)}function go(i){return(Array.isArray(i?.carpets)?i.carpets:[]).map(e=>[e.x0,e.y0,e.x1,e.y1,e.x2,e.y2,e.x3,e.y3].map(M)).filter(e=>e.every(Number.isFinite))}function fo(i){let o=i?.obstacles&&typeof i.obstacles=="object"?Object.entries(i.obstacles):[],e=Object.entries(i?.obstacle_picture??{});return o.map(([t,n])=>({id:t,x:M(n.x),y:M(n.y),type:n.type?String(n.type):void 0,room:n.room?String(n.room):void 0,possibility:Number.isFinite(M(n.possibility))?M(n.possibility):void 0,ignored:/ignored/i.test(String(n.ignore_status??""))&&!/not ignored/i.test(String(n.ignore_status??"")),picture:e.find(([r])=>r.split(":")[0].trim()===t)?.[1]})).filter(t=>Number.isFinite(t.x)&&Number.isFinite(t.y))}function $i(i,o){if(i.segments.length!==o.segments.length)return!1;for(let e=0;e<i.segments.length;e++)if(i.segments[e].id!==o.segments[e].id)return!1;return Math.abs(i.bounds.minX-o.bounds.minX)<100&&Math.abs(i.bounds.maxY-o.bounds.maxY)<100}var De=class{constructor(o,e=2500,t=15e3,n=5e3){this.onChange=o;this.minInterval=e;this.fetchTimeout=t;this.retryDelay=n;this.loading=!1;this.keepPath=!1;this.inflight=!1;this.nextAllowed=0}update(o,e,t=e,n=!1){if(this.hass=o,this.keepPath=n,!e){this._cancelPending(),this.loadedKey=void 0,(this.map||this.error||this.loading)&&(this.map=void 0,this.error=void 0,this.loading=!1,this.onChange());return}let r=t||e;r===this.loadedKey||r===this.queued?.key||(this.queued={url:e,key:r},this.schedule())}dispose(){this._cancelPending(),this.loading=!1}_cancelPending(){this.timer!==void 0&&(clearTimeout(this.timer),this.timer=void 0),this.queued=void 0;let o=this.abort;this.abort=void 0,o?.abort(),this.inflight=!1}schedule(){if(this.inflight)return;this.timer!==void 0&&clearTimeout(this.timer);let o=Math.max(0,this.nextAllowed-Date.now());this.timer=setTimeout(()=>{this.timer=void 0,this.fetch()},o)}async fetch(){let o=this.queued,e=this.hass;if(!o||!e)return;this.queued=void 0,this.inflight=!0,this.nextAllowed=Date.now()+this.minInterval,this.map||(this.loading=!0,this.onChange());let t=new AbortController;this.abort=t;let n=setTimeout(()=>t.abort(),this.fetchTimeout);try{let{url:r}=o,a=!/[?&]token=/.test(r)&&e.fetchWithAuth?await e.fetchWithAuth(r,{signal:t.signal,cache:"no-store"}):await fetch(e.hassUrl?e.hassUrl(r):r,{credentials:"same-origin",cache:"no-store",signal:t.signal});if(!a.ok)throw new Error(`HTTP ${a.status}`);let c=await ao(new Uint8Array(await a.arrayBuffer()));if(this.abort!==t)return;!c.paths.length&&this.keepPath&&this.map?.paths.length&&$i(this.map,c)&&(c.paths=this.map.paths),this.map=c,this.loadedKey=o.key,this.error=void 0}catch(r){if(this.abort!==t)return;this.error=r?.name==="AbortError"?"Request timed out":r?.message??String(r),this.nextAllowed=Date.now()+this.retryDelay}finally{clearTimeout(n),this.abort===t&&(this.abort=void 0,this.loading=!1,this.inflight=!1,this.onChange(),this.queued&&this.schedule())}}};function K([i,o],e){switch((e%360+360)%360){case 90:return[-o,i];case 180:return[-i,-o];case 270:return[o,-i];default:return[i,o]}}function Le(i,o){let e=[K([i.minX,i.minY],o),K([i.maxX,i.minY],o),K([i.maxX,i.maxY],o),K([i.minX,i.maxY],o)];return{minX:Math.min(...e.map(t=>t[0])),minY:Math.min(...e.map(t=>t[1])),maxX:Math.max(...e.map(t=>t[0])),maxY:Math.max(...e.map(t=>t[1]))}}function bo(i,o,e,t=.04){let n=Math.max(1,i.maxX-i.minX),r=Math.max(1,i.maxY-i.minY),s=(i.minX+i.maxX)/2,a=(i.minY+i.maxY)/2,c=o>0&&e>0?o/e:n/r,d=n*(1+t*2),p=r*(1+t*2);return d/p>c?p=d/c:d=p*c,{x:s-d/2,y:a-p/2,w:d,h:p}}var ne=(i,o)=>o>0?o/i.w:1;function _o(i,o,e){let t=ne(i,o);return[(e[0]-i.x)*t,(e[1]-i.y)*t]}function xt(i,o,e){let t=ne(i,o);return[e[0]/t+i.x,e[1]/t+i.y]}function ve(i,o,e,t,n,r){let s=Math.min(r,Math.max(n,i.w/e)),a=s/i.w,c=xt(i,o,t);return{x:c[0]-(c[0]-i.x)*a,y:c[1]-(c[1]-i.y)*a,w:s,h:i.h*a}}function wt(i,o,e,t){let n=ne(i,o);return{...i,x:i.x-e/n,y:i.y-t/n}}function vo(i,o){let e=Math.min(o.maxX,Math.max(o.minX,i.x+i.w/2)),t=Math.min(o.maxY,Math.max(o.minY,i.y+i.h/2));return{...i,x:e-i.w/2,y:t-i.h/2}}function yo(i,o,e){if(!(o>0&&e>0))return i;let t=i.w*(e/o),n=i.y+i.h/2;return{...i,y:n-t/2,h:t}}var $t=["blue","green","amber","purple","cyan","deep-orange","pink","light-green","indigo","teal","lime","orange","light-blue","brown"],se=i=>`var(--${$t[(Math.abs(i)-1+$t.length)%$t.length]}-color)`,ki=8,zi=6,Ve=5,xo=200,wo=100,Si=i=>i.replace(/[^a-z0-9:_-]/gi,""),re=class extends k{constructor(){super();this._pointers=new Map;this._onDown=e=>{if(!this._view||!this.model||e.button>0||e.target.closest?.(".overlay-control"))return;e.currentTarget.setPointerCapture?.(e.pointerId);let t=this._local(e);if(this._pointers.set(e.pointerId,t),this._pointers.size===2){let[r,s]=[...this._pointers.values()];this._draft=void 0,this._gesture={kind:"pinch",start:t,last:[(r[0]+s[0])/2,(r[1]+s[1])/2],dist:Math.hypot(r[0]-s[0],r[1]-s[1]),moved:!0};return}if(this.mode==="zone"){let r=this._toMm(t),s=so(this.zones,r);if(s>=0){this._gesture={kind:"move",start:t,last:t,moved:!1,index:s,origin:this.zones[s],grab:r};return}}let n=this.mode==="zone"&&this.zones.length<Ve;this._gesture={kind:n?"draw":"tap",start:t,last:t,moved:!1}};this._onMove=e=>{let t=this._gesture;if(!t||!this._pointers.has(e.pointerId))return;let n=this._local(e);if(this._pointers.set(e.pointerId,n),t.kind==="pinch"&&this._pointers.size>=2){let[r,s]=[...this._pointers.values()],a=[(r[0]+s[0])/2,(r[1]+s[1])/2],c=Math.hypot(r[0]-s[0],r[1]-s[1]),d=wt(this._view,this._size[0],a[0]-t.last[0],a[1]-t.last[1]);t.dist&&c>0&&(d=ve(d,this._size[0],c/t.dist,a,...this._limits())),this._setView(d),t.last=a,t.dist=c,e.preventDefault();return}if(!(!t.moved&&Math.hypot(n[0]-t.start[0],n[1]-t.start[1])<zi)){if(t.moved=!0,t.kind==="move"&&t.origin&&t.grab&&t.index!==void 0){let r=this._toMm(n),s=r[0]-t.grab[0],a=r[1]-t.grab[1],c=t.origin;this._edit={index:t.index,zone:[c[0]+s,c[1]+a,c[2]+s,c[3]+a]}}else if(t.kind==="resize"&&t.fixed&&t.index!==void 0)this._edit={index:t.index,zone:yt(t.fixed,this._toMm(n),xo)};else if(t.kind==="draw")this._draft=[this._toContent(t.start),this._toContent(n)];else{if(t.kind==="tap"&&(t.kind="pan"),!this.zoomed&&e.pointerType==="touch")return;this._setView(wt(this._view,this._size[0],n[0]-t.last[0],n[1]-t.last[1]))}t.last=n}};this._onUp=e=>{let t=this._gesture;if(this._pointers.delete(e.pointerId),!!t){if(t.kind==="pinch"){if(this._pointers.size===0)this._gesture=void 0;else{let[n]=[...this._pointers.values()];this._gesture={kind:"pan",start:n,last:n,moved:!0}}return}if(this._gesture=void 0,e.type==="pointercancel"){this._draft=void 0,this._edit=void 0;return}if(t.kind==="move"||t.kind==="resize"){let n=this._edit;this._edit=void 0,t.moved&&n&&this._emit("zones-change",{zones:this.zones.map((r,s)=>s===n.index?n.zone:r)});return}if(t.kind==="draw"&&t.moved&&this._draft){let[n,r]=this._draft;this._draft=void 0;let s=vt(this.model,n,r);s[2]-s[0]>=200&&s[3]-s[1]>=200&&this._emit("zones-change",{zones:[...this.zones,s]});return}t.moved||this._tap(t.start)}};this._onWheel=e=>{if(!this._view||!(e.ctrlKey||e.metaKey))return;e.preventDefault();let t=Math.exp(-e.deltaY*(e.deltaMode===1?.05:.0025));this._setView(ve(this._view,this._size[0],t,this._local(e),...this._limits()))};this._onDblClick=e=>{!this._view||this.mode==="zone"||this._setView(ve(this._view,this._size[0],2,this._local(e),...this._limits()))};this.mode="all",this.rooms=[],this.selected=[],this.zones=[],this.extraRotation=0,this.insetBottom=0,this.showPath=!0,this.showRestrictions=!0,this.showLabels=!0,this.furniture=[],this.carpets=[],this.obstacles=[],this.labels={zoomIn:"+",zoomOut:"-",fit:"Fit",deleteZone:"x",editZone:"Zone"},this._size=[0,0],this.addEventListener("pointermove",this._onMove),this.addEventListener("pointerup",this._onUp),this.addEventListener("pointercancel",this._onUp)}connectedCallback(){super.connectedCallback(),this._ro=new ResizeObserver(([e])=>{let{width:t,height:n}=e.contentRect;if(t===this._size[0]&&n===this._size[1])return;let r=!(this._size[0]>0);this._size=[t,n],this._view&&!r?this._view=yo(this._view,t,n):this._fit()}),this._ro.observe(this)}disconnectedCallback(){super.disconnectedCallback(),this._ro?.disconnect()}get rotation(){return(((this.model?.rotation??0)+(this.extraRotation||0))%360+360)%360}get _world(){return this.model?Le(this.model.bounds,this.rotation):void 0}get preferredAspect(){let e=this._world;return e?Math.min(1.8,Math.max(.8,(e.maxX-e.minX)/Math.max(1,e.maxY-e.minY))):1.25}willUpdate(e){e.has("insetBottom")&&e.get("insetBottom")!==void 0&&this._fit(),(e.has("model")||e.has("extraRotation"))&&(this.model?`${this.model.kind}:${this.rotation}:${Math.round(this.model.bounds.minX/50)}:${Math.round(this.model.bounds.maxY/50)}`:"")!==this._fitted&&this._fit()}fit(){this._fit()}zoom(e){this._view&&this._setView(ve(this._view,this._size[0],e,[this._size[0]/2,this._size[1]/2],...this._limits()))}_fitView(){let e=this._world,[t,n]=this._size;if(!e||!(t>0))return;let r=Math.min(this.insetBottom||0,n*.4),s=bo(e,t,n-r);return{...s,h:n*(s.w/t)}}_fit(){let e=this._fitView();e&&(this._view=e,this._fitted=this.model?`${this.model.kind}:${this.rotation}:${Math.round(this.model.bounds.minX/50)}:${Math.round(this.model.bounds.maxY/50)}`:"")}_limits(){let e=this._fitView()?.w??this._view?.w??1;return[e/ki,e]}_setView(e){let t=this._world;this._view=t?vo(e,t):e}get zoomed(){return!this._view||!this._world?!1:this._view.w<this._limits()[1]*.98}_local(e){let t=this.getBoundingClientRect();return[e.clientX-t.left,e.clientY-t.top]}_toContent(e){return K(xt(this._view,this._size[0],e),-this.rotation)}_toScreen(e){return _o(this._view,this._size[0],K(e,this.rotation))}get _shownZones(){if(this.mode!=="zone")return[];let e=this._edit;return e?this.zones.map((t,n)=>n===e.index?e.zone:t):this.zones}_toMm(e){let t=this._toContent(e);return ie(this.model,t[0],t[1])}_corners(e){let t=[[e[0],e[1]],[e[2],e[1]],[e[2],e[3]],[e[0],e[3]]];return{mm:t,screen:t.map(n=>this._toScreen(I(this.model,n[0],n[1])))}}_handleCorner(e){return e.reduce((t,n,r)=>n[0]+n[1]>e[t][0]+e[t][1]?r:t,0)}_onHandleDown(e,t){if(e.button>0)return;e.stopPropagation(),e.preventDefault(),e.currentTarget.setPointerCapture?.(e.pointerId);let{mm:n,screen:r}=this._corners(this.zones[t]),s=n[(this._handleCorner(r)+2)%4],a=this._local(e);this._pointers.set(e.pointerId,a),this._gesture={kind:"resize",start:a,last:a,moved:!1,index:t,fixed:s}}_onHandleKey(e,t){let r={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];if(!r)return;e.preventDefault();let s=this.zones[t],{mm:a,screen:c}=this._corners(s),d=this._handleCorner(c),p=this._toMm(c[d]),m=this._toMm([c[d][0]+r[0]*20,c[d][1]+r[1]*20]),f=Math.hypot(m[0]-p[0],m[1]-p[1])||1,h=[Math.round((m[0]-p[0])/f*wo),Math.round((m[1]-p[1])/f*wo)],g=e.shiftKey?[s[0]+h[0],s[1]+h[1],s[2]+h[0],s[3]+h[1]]:yt(a[(d+2)%4],[a[d][0]+h[0],a[d][1]+h[1]],xo);this._emit("zones-change",{zones:this.zones.map((_,v)=>v===t?g:_)})}_tap(e){let t=this.model,n=this._toContent(e);if(this.mode==="spot"||this.mode==="goto"){this._emit("point-change",{point:ie(t,n[0],n[1])});return}if(this.mode==="zone")return;let r=po(t,n[0],n[1]);r!==void 0&&!this.rooms.find(s=>s.id===r)?.hidden&&this._emit("room-tap",{id:r})}_emit(e,t){this.dispatchEvent(new CustomEvent(e,{detail:t,bubbles:!0,composed:!0}))}updated(){this.setAttribute("mode",this.mode),this.toggleAttribute("interactive",this.mode==="zone"||this.mode==="spot"||this.mode==="goto"||this.zoomed)}render(){let e=this.model,t=this._view;if(!e||!t)return l``;let n=this.rotation;return l`
      <svg
        class="map"
        viewBox="${t.x} ${t.y} ${t.w} ${t.h}"
        preserveAspectRatio="xMidYMid meet"
        @pointerdown=${this._onDown}
        @wheel=${this._onWheel}
        @dblclick=${this._onDblClick}
        aria-hidden="true"
      >
        <g transform="rotate(${n})">${e.kind==="vector"?this._vector(e):this._image(e)}${this._overlays(e)}</g>
      </svg>
      ${this._labels(e)}
      <div class="controls overlay-control">
        <button @click=${()=>this.zoom(1.6)} aria-label=${this.labels.zoomIn} title=${this.labels.zoomIn}><ha-icon icon="mdi:plus"></ha-icon></button>
        <button @click=${()=>this.zoom(1/1.6)} aria-label=${this.labels.zoomOut} title=${this.labels.zoomOut}><ha-icon icon="mdi:minus"></ha-icon></button>
        <button @click=${()=>this.fit()} aria-label=${this.labels.fit} title=${this.labels.fit}><ha-icon icon="mdi:fit-to-screen-outline"></ha-icon></button>
      </div>
    `}_vector(e){let t=e.pixelSize,n=new Set(this.selected),r=new Set(this.rooms.filter(a=>a.hidden).map(a=>a.id)),s=a=>a.join(" ");return y`
      <g transform="scale(${t})" shape-rendering="crispEdges">
        <path class="floor" d=${e.floor}></path>
        ${e.segments.map(a=>y`<path class="room ${n.has(a.id)?"selected":""} ${r.has(a.id)?"hidden-room":""}" style="--room-color:${se(a.id)}" d=${a.d}></path>`)}
        <path class="walls" d=${e.walls}></path>
      </g>
      ${this._extras(e)}
      ${this.showRestrictions?y`
          ${e.noGo.map(a=>y`<polygon class="nogo" vector-effect="non-scaling-stroke" points=${s(a)}></polygon>`)}
          ${e.noMop.map(a=>y`<polygon class="nomop" vector-effect="non-scaling-stroke" points=${s(a)}></polygon>`)}
          ${e.virtualWalls.map(a=>y`<line class="vwall" vector-effect="non-scaling-stroke" x1=${a[0]} y1=${a[1]} x2=${a[2]} y2=${a[3]}></line>`)}`:u}
      ${e.activeZones.map(a=>y`<polygon class="active-zone" vector-effect="non-scaling-stroke" points=${s(a)}></polygon>`)}
      ${this.showPath&&e.paths.length?this._path(e.paths):u}
      ${e.charger?this._charger(e.charger.x,e.charger.y,this._markerScale(15,9)):u}
      ${e.robot?this._robot(e.robot.x,e.robot.y,e.robot.angle,this._markerScale(17,10)):u}
    `}_path(e){let t=co(e);return t?y`<path class="path" vector-effect="non-scaling-stroke" d=${t}></path>`:u}_extras(e){let t=n=>{let r=[];for(let s=0;s+1<n.length;s+=2)r.push(...I(e,n[s],n[s+1]));return r.join(" ")};return y`
      ${this.carpets.map(n=>y`<polygon class="carpet" vector-effect="non-scaling-stroke" points=${t(n)}></polygon>`)}
      ${this.furniture.map(n=>y`<polygon class="furniture" vector-effect="non-scaling-stroke" points=${t(mo(n.x,n.y,n.w,n.h,n.angle).flat())}>${n.type?y`<title>${n.type}</title>`:u}</polygon>`)}`}_image(e){return y`<image href=${e.url} x="0" y="0" width=${e.width} height=${e.height}></image>`}_markerScale(e,t){let n=e*ne(this._view,this._size[0]);return n>=t?1:t/Math.max(n,.001)}_charger(e,t,n){return y`
      <g transform="translate(${e} ${t}) rotate(${-this.rotation}) scale(${n})">
        <circle class="charger-base" vector-effect="non-scaling-stroke" r="15"></circle>
        <path class="charger-bolt" transform="translate(-9 -9) scale(0.75)" d="M7,2V13H10V22L17,10H13L17,2H7Z"></path>
      </g>`}_robot(e,t,n,r){return y`
      <g transform="translate(${e} ${t}) rotate(${n}) scale(${r})">
        <circle class="robot-body" vector-effect="non-scaling-stroke" r="17"></circle>
        <circle class="robot-lidar" cx="0" cy="-8" r="5.5"></circle>
      </g>`}_overlays(e){let t=this._shownZones.map((r,s)=>y`<polygon class="zone ${this._edit?.index===s?"editing":""}" vector-effect="non-scaling-stroke" points=${_t(e,r).join(" ")}></polygon>`),n=y``;if(this._draft){let r=vt(e,this._draft[0],this._draft[1]);n=y`<polygon class="zone draft" vector-effect="non-scaling-stroke" points=${_t(e,r).join(" ")}></polygon>`}return y`${t}${n}`}_labels(e){let t=this._view,n=ne(t,this._size[0]),r=new Map(this.selected.map((m,f)=>[m,f+1])),s=new Map;if(e.kind==="vector")for(let m of e.segments)s.set(m.id,{mid:m.mid,size:m.size});else for(let m of e.rooms)s.set(m.id,{mid:m.mid});let a=this.showLabels?this.rooms.map(m=>{let f=s.get(m.id);if(!f||m.hidden)return u;let[h,g]=this._toScreen(f.mid);if(h<-40||g<-20||h>this._size[0]+40||g>this._size[1]+20)return u;let _=r.get(m.id);if(e.kind==="image"&&!_)return u;let v=this.rotation%180?f.size?.[1]:f.size?.[0],E=(v?v*n:999)>70,V=m.icon&&/^mdi:[a-z0-9-]+$/.test(m.icon)?m.icon:"mdi:home-outline";return l`<div class="label ${E||_?"":"icon-only"}" style="left:${h}px;top:${g}px;--room-color:${se(m.id)}">
            ${_?l`<span class="order">${_}</span>`:l`<ha-icon icon=${Si(V)}></ha-icon>`}
            ${E?l`<span class="name">${m.name}</span>`:u}
          </div>`}):[],c=this._shownZones.map((m,f)=>{let{screen:h}=this._corners(m),g=h.reduce((v,$)=>$[0]-$[1]>v[0]-v[1]?$:v),_=h[this._handleCorner(h)];return l`<button
          class="zone-delete overlay-control"
          style="left:${g[0]}px;top:${g[1]}px"
          aria-label=${this.labels.deleteZone}
          title=${this.labels.deleteZone}
          @pointerdown=${v=>v.stopPropagation()}
          @click=${()=>this._emit("zones-change",{zones:this.zones.filter((v,$)=>$!==f)})}
        ><ha-icon icon="mdi:close"></ha-icon></button>
        <button
          class="zone-handle overlay-control"
          style="left:${_[0]}px;top:${_[1]}px"
          aria-label=${this.labels.editZone}
          title=${this.labels.editZone}
          @pointerdown=${v=>this._onHandleDown(v,f)}
          @keydown=${v=>this._onHandleKey(v,f)}
        ><ha-icon icon="mdi:arrow-top-left-bottom-right"></ha-icon></button>`}),d=l``;if(this.point&&(this.mode==="spot"||this.mode==="goto")){let[m,f]=this._toScreen(I(e,this.point[0],this.point[1]));d=l`<ha-icon class="pin" style="left:${m}px;top:${f}px" icon=${this.mode==="goto"?"mdi:map-marker":"mdi:map-marker-radius"}></ha-icon>`}let p=this.mode==="all"||this.mode==="rooms"?this.obstacles.map(m=>{let[f,h]=this._toScreen(I(e,m.x,m.y));if(f<0||h<0||f>this._size[0]||h>this._size[1])return u;let g=[m.type,m.room].filter(Boolean).join(", ");return l`<button
            class="obstacle overlay-control ${m.ignored?"ignored":""}"
            style="left:${f}px;top:${h}px"
            aria-label=${g}
            title=${g}
            @pointerdown=${_=>_.stopPropagation()}
            @click=${_=>this._emit("obstacle-tap",{id:m.id,anchor:_.currentTarget,keyboard:_.detail===0})}
          ><ha-icon icon=${m.picture?"mdi:camera-outline":"mdi:alert-outline"}></ha-icon></button>`}):[];return l`<div class="labels">${p}${a}${d}${c}</div>`}};re.properties={model:{attribute:!1},mode:{attribute:!1},rooms:{attribute:!1},selected:{attribute:!1},zones:{attribute:!1},point:{attribute:!1},extraRotation:{attribute:!1},insetBottom:{attribute:!1},showPath:{attribute:!1},showRestrictions:{attribute:!1},showLabels:{attribute:!1},furniture:{attribute:!1},carpets:{attribute:!1},obstacles:{attribute:!1},labels:{attribute:!1},_view:{state:!0},_draft:{state:!0},_edit:{state:!0},_size:{state:!0}},re.styles=z`
    :host {
      display: block;
      position: relative;
      overflow: hidden;
      user-select: none;
      -webkit-user-select: none;
      touch-action: pan-y;
      border-radius: var(--ha-border-radius-lg, 12px);
      --map-accent: var(--card-accent, var(--primary-color));
    }
    :host([interactive]) {
      touch-action: none;
    }
    svg.map {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      display: block;
    }
    .floor {
      fill: var(--disabled-color, #bdbdbd);
      opacity: 0.45;
    }
    .walls {
      fill: var(--primary-text-color);
      opacity: 0.55;
    }
    .room {
      fill: var(--room-color);
      opacity: 0.4;
      transition: opacity var(--ha-animation-duration-fast, 150ms) ease-in-out;
    }
    :host([mode="rooms"]) .room {
      opacity: 0.22;
    }
    :host([mode="rooms"]) .room.selected,
    .room.selected {
      opacity: 0.8;
    }
    .room.hidden-room {
      opacity: 0.08;
    }
    .room.current {
      opacity: 0.6;
    }
    /* Cleaning path: white, like the Dreame app; themes can change it with --dreame-card-path-color */
    .path {
      fill: none;
      stroke: var(--dreame-card-path-color, var(--dreame-vacuum-card-path-color, #fff));
      stroke-opacity: 0.9;
      stroke-width: 1.5;
      stroke-linejoin: round;
      stroke-linecap: round;
    }
    .carpet {
      fill: var(--primary-text-color);
      fill-opacity: 0.07;
      stroke: var(--primary-text-color);
      stroke-opacity: 0.3;
      stroke-width: 1;
      stroke-dasharray: 3 2;
    }
    .furniture {
      fill: var(--card-background-color, #fff);
      fill-opacity: 0.55;
      stroke: var(--primary-text-color);
      stroke-opacity: 0.35;
      stroke-width: 1;
      stroke-linejoin: round;
    }
    /* Obstacle markers: warning when the robot avoids them, grey when ignored */
    .obstacle {
      position: absolute;
      transform: translate(-50%, -50%);
      pointer-events: auto;
      width: 22px;
      height: 22px;
      padding: 0;
      border: 2px solid var(--card-background-color, #fff);
      border-radius: 50%;
      box-sizing: border-box;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      background: var(--warning-color, #ffa600);
      color: var(--text-primary-color, #fff);
      --mdc-icon-size: 12px;
      box-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
    }
    .obstacle.ignored {
      background: var(--state-inactive-color, #9e9e9e);
    }
    .obstacle::before {
      content: "";
      position: absolute;
      inset: -9px;
    }
    .obstacle:focus-visible {
      outline: 2px solid var(--map-accent);
      outline-offset: 2px;
    }
    .nogo {
      fill: var(--error-color, #db4437);
      fill-opacity: 0.14;
      stroke: var(--error-color, #db4437);
      stroke-width: 1.5;
    }
    .nomop {
      fill: var(--info-color, #039be5);
      fill-opacity: 0.14;
      stroke: var(--info-color, #039be5);
      stroke-width: 1.5;
    }
    .vwall {
      stroke: var(--error-color, #db4437);
      stroke-width: 2.5;
      stroke-linecap: round;
    }
    .active-zone {
      fill: var(--map-accent);
      fill-opacity: 0.12;
      stroke: var(--map-accent);
      stroke-width: 1.5;
      stroke-dasharray: 4 3;
    }
    .zone {
      fill: var(--map-accent);
      fill-opacity: 0.18;
      stroke: var(--map-accent);
      stroke-width: 2;
    }
    .zone.draft,
    .zone.editing {
      stroke-dasharray: 5 4;
    }
    :host([mode="zone"]) .zone {
      cursor: move;
    }
    .charger-base {
      fill: var(--card-background-color, #fff);
      stroke: var(--success-color, #43a047);
      stroke-width: 2;
    }
    .charger-bolt {
      fill: var(--success-color, #43a047);
    }
    .robot-body {
      fill: var(--card-background-color, #fff);
      stroke: var(--map-accent);
      stroke-width: 2.5;
    }
    .robot-lidar {
      fill: var(--map-accent);
    }
    .labels {
      position: absolute;
      inset: 0;
      pointer-events: none;
    }
    .label {
      position: absolute;
      transform: translate(-50%, -50%);
      display: flex;
      align-items: center;
      gap: 4px;
      max-width: 140px;
      padding: 2px 8px 2px 4px;
      box-sizing: border-box;
      border-radius: var(--ha-border-radius-pill, 9999px);
      background: var(--card-background-color, #fff);
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.18);
      font-size: var(--ha-font-size-xs, 10px);
      font-weight: var(--ha-font-weight-medium, 500);
      line-height: 16px;
      color: var(--primary-text-color);
      white-space: nowrap;
      --mdc-icon-size: 14px;
    }
    .label.icon-only {
      padding: 2px;
    }
    .label .name {
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .label ha-icon {
      flex: none;
      color: var(--room-color);
    }
    .label .order {
      flex: none;
      min-width: 16px;
      height: 16px;
      padding: 0 3px;
      box-sizing: border-box;
      border-radius: var(--ha-border-radius-pill, 9999px);
      background: var(--map-accent);
      color: var(--text-primary-color, #fff);
      text-align: center;
      font-size: 10px;
      line-height: 16px;
    }
    .pin {
      position: absolute;
      transform: translate(-50%, -100%);
      color: var(--map-accent);
      --mdc-icon-size: 32px;
      filter: drop-shadow(0 1px 2px rgba(0, 0, 0, 0.3));
    }
    .zone-delete {
      position: absolute;
      transform: translate(-50%, -50%);
      pointer-events: auto;
      width: 28px;
      height: 28px;
      border-radius: 50%;
      border: none;
      padding: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      background: var(--map-accent);
      color: var(--text-primary-color, #fff);
      --mdc-icon-size: 16px;
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.3);
    }
    /* Resize handle: 28 px visible, 44 px to touch */
    .zone-handle {
      position: absolute;
      transform: translate(-50%, -50%);
      pointer-events: auto;
      touch-action: none;
      width: 28px;
      height: 28px;
      border-radius: 50%;
      border: 2px solid var(--map-accent);
      padding: 0;
      box-sizing: border-box;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: nwse-resize;
      background: var(--card-background-color, #fff);
      color: var(--map-accent);
      --mdc-icon-size: 16px;
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.3);
    }
    .zone-handle::before,
    .zone-delete::before {
      content: "";
      position: absolute;
      inset: -8px;
    }
    .zone-handle:focus-visible,
    .zone-delete:focus-visible {
      outline: 2px solid var(--primary-text-color);
      outline-offset: 2px;
    }
    .controls {
      position: absolute;
      top: var(--ha-space-2, 8px);
      right: var(--ha-space-2, 8px);
      display: flex;
      flex-direction: column;
      gap: var(--ha-space-1, 4px);
    }
    .controls button {
      width: 36px;
      height: 36px;
      border-radius: var(--ha-border-radius-md, 8px);
      border: var(--ha-card-border-width, 1px) solid var(--ha-card-border-color, var(--divider-color, #e0e0e0));
      background: var(--card-background-color, #fff);
      color: var(--primary-text-color);
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      padding: 0;
      --mdc-icon-size: 20px;
    }
    .controls button:hover {
      background: color-mix(in srgb, var(--primary-text-color) 6%, var(--card-background-color, #fff));
    }
    .controls button:focus-visible {
      outline: 2px solid var(--map-accent);
      outline-offset: 1px;
    }
    @media (prefers-reduced-motion: reduce) {
      .room {
        transition: none;
      }
    }
  `;var S=typeof HTMLElement<"u"&&"showPopover"in HTMLElement.prototype;function Ei(i,o,e){let t=o.getBoundingClientRect(),n=8,r=4,s=Math.min(Math.max(t.width,e),window.innerWidth-n*2),a=Math.min(Math.max(n,t.right-s),window.innerWidth-s-n),c=window.innerHeight-t.bottom-r-n,d=t.top-r-n;i.style.left=`${Math.max(n,Math.min(a,t.left))}px`,i.style.width=`${s}px`,i.scrollHeight<=c||c>=d?(i.style.top=`${t.bottom+r}px`,i.style.bottom="auto",i.style.maxHeight=`${Math.max(120,c)}px`):(i.style.top="auto",i.style.bottom=`${window.innerHeight-t.top+r}px`,i.style.maxHeight=`${Math.max(120,d)}px`)}var B=class{constructor(o,e,t=260){this.host=o;this.cls=e;this.minWidth=t;this.closedAt=0;this.keyboard=!1;this.onToggle=o=>{o.newState==="closed"&&this.key&&this.closed()};this.onScroll=o=>{let e=this.el;e&&o.composedPath().includes(e)||this.close()};this.onResize=()=>this.close();this.onKey=o=>{this.keyboard=!0;let e=[...o.currentTarget.querySelectorAll('[role="option"]')],t=e.indexOf(this.host.renderRoot.activeElement),n=-1;o.key==="ArrowDown"?n=(t+1)%e.length:o.key==="ArrowUp"?n=(t-1+e.length)%e.length:o.key==="Home"?n=0:o.key==="End"?n=e.length-1:o.key==="Tab"&&this.close(),n>=0&&e.length&&(o.preventDefault(),e[n].focus())};o.addController(this)}get el(){return this.host.renderRoot.querySelector(`.${this.cls}`)}open(o,e,t){if(this.key===o){this.close();return}this.key=o,this.anchor=e,this.keyboard=t,this.host.requestUpdate()}close(){let o=this.el;o?.matches(":popover-open")&&o.hidePopover(),this.key&&this.closed()}hostUpdated(){let o=this.el;if(!o||!S)return;let e=o.matches(":popover-open");if(this.key&&this.anchor?.isConnected&&!e){o.showPopover(),Ei(o,this.anchor,this.minWidth);let t=o.querySelector('[aria-selected="true"]')??o.querySelector('[role="option"]');t?.focus({preventScroll:!0}),t?.scrollIntoView({block:"nearest"}),window.addEventListener("scroll",this.onScroll,!0),window.addEventListener("resize",this.onResize)}else!this.key&&e&&o.hidePopover()}hostDisconnected(){this.close()}render(o,e,t){return S?l`<div class=${this.cls} popover="auto" role=${e} aria-label=${t} @toggle=${this.onToggle} @keydown=${this.onKey}>${o}</div>`:u}closed(){window.removeEventListener("scroll",this.onScroll,!0),window.removeEventListener("resize",this.onResize);let o=this.anchor,e=this.host.renderRoot,t=!!e.activeElement?.closest?.(`.${this.cls}`);this.key=void 0,this.anchor=void 0,this.closedAt=Date.now(),this.host.requestUpdate(),t&&this.keyboard&&o?.isConnected?o.focus({preventScroll:!0}):t&&e.activeElement.blur()}};function Z(i){return o=>{(o.key==="Enter"||o.key===" ")&&(o.preventDefault(),i())}}function ae(i,o,e){let t=()=>i.moreInfo(o.entity_id);return l`<div class="row-head" role="button" tabindex="0" @click=${t} @keydown=${Z(t)} aria-label=${`${e}: ${i.t("common.more_info")}`}>
    <ha-state-icon class="row-icon" .hass=${i.hass} .stateObj=${o}></ha-state-icon>
    <span class="row-name">${e}</span>
  </div>`}function W(i,o,e={}){let t=i.st(o);if(!o||!t)return u;let n=o.split(".")[0],r=e.label??i.label(o,e.roomName);switch(n){case"select":return O(t)?l`<div class="row">${ae(i,t,r)}${kt(i,t,r)}</div>`:u;case"switch":return b(t)?l`<div class="row">${ae(i,t,r)}${Ai(i,t,r)}</div>`:u;case"number":return b(t)?l`<div class="row">${ae(i,t,r)}${zt(i,t,r)}</div>`:u;case"button":return t.state!=="unavailable"?l`<div class="row">${ae(i,t,r)}${Mi(i,t,r,!!e.confirm)}</div>`:u;case"time":return b(t)?l`<div class="row">${ae(i,t,r)}${Ri(i,t,r)}</div>`:u;case"sensor":case"binary_sensor":return b(t)?l`<div class="row">${ae(i,t,r)}<span class="row-value">${i.fmt(t)}</span></div>`:u;default:return u}}function $o(i,o,e=()=>({})){return o.map(t=>W(i,i.eid(t),e(t)))}function ko(i,o){return o.some(e=>{let t=i.st(i.eid(e));if(!t)return!1;let n=t.entity_id.split(".")[0];return n==="select"?O(t):n==="button"?t.state!=="unavailable":b(t)})}function kt(i,o,e,t="pill"){let n=i.value(o.entity_id)??o.state,r=o.attributes.options??[];if(S){let s=i.menuFor===o.entity_id;return l`<button
      class="${t}"
      aria-haspopup="listbox"
      aria-expanded=${s?"true":"false"}
      aria-label=${`${e}: ${i.fmt(o,n)}`}
      @click=${a=>i.openMenu(o.entity_id,a.currentTarget,a.detail===0)}
    >
      <span class="pill-value">${i.fmt(o,n)}</span>
      <ha-icon class="pill-chevron" icon=${s?"mdi:menu-up":"mdi:menu-down"}></ha-icon>
    </button>`}return l`<label class="${t}">
    <span class="pill-value">${i.fmt(o,n)}</span>
    <ha-icon class="pill-chevron" icon="mdi:menu-down"></ha-icon>
    <select
      aria-label=${e}
      .value=${n}
      @change=${s=>i.setOption(o.entity_id,s.target.value)}
    >
      ${r.map(s=>l`<option value=${s} ?selected=${s===n}>${i.fmt(o,s)}</option>`)}
    </select>
  </label>`}function Ai(i,o,e){let t=(i.value(o.entity_id)??o.state)==="on";return l`<button
    class="toggle ${t?"on":""}"
    role="switch"
    aria-checked=${t?"true":"false"}
    aria-label=${e}
    @click=${()=>i.setSwitch(o.entity_id,!t)}
  ><span class="toggle-thumb"></span></button>`}function zt(i,o,e){let t=Number(o.attributes.min??0),n=Number(o.attributes.max??100),r=Number(o.attributes.step??1)||1,s=Number(i.value(o.entity_id)??o.state),a=o.attributes.unit_of_measurement?` ${o.attributes.unit_of_measurement}`:"",c=String(r).split(".")[1]?.length??0,d=Number.isFinite(s)?`${s.toFixed(c)}${a}`:o.state;if((n-t)/r>40)return l`<div class="slider">
      <input
        type="range"
        min=${t}
        max=${n}
        step=${r}
        .value=${String(s)}
        aria-label=${e}
        @change=${m=>i.stepNumber(o.entity_id,Number(m.target.value))}
      />
      <span class="slider-value">${d}</span>
    </div>`;let p=m=>i.stepNumber(o.entity_id,Math.min(n,Math.max(t,Math.round(m/r)*r)));return l`<div class="stepper" role="group" aria-label=${e}>
    <button aria-label="-" ?disabled=${s<=t} @click=${()=>p(s-r)}><ha-icon icon="mdi:minus"></ha-icon></button>
    <span class="stepper-value">${d}</span>
    <button aria-label="+" ?disabled=${s>=n} @click=${()=>p(s+r)}><ha-icon icon="mdi:plus"></ha-icon></button>
  </div>`}function Mi(i,o,e,t){return t&&i.confirming===o.entity_id?l`<div class="confirm">
      <button class="text-button" @click=${()=>i.confirm(void 0)}>${i.t("common.cancel")}</button>
      <button class="text-button strong" @click=${()=>{i.confirm(void 0),i.press(o.entity_id)}}>${i.t("common.confirm")}</button>
    </div>`:l`<button class="text-button" aria-label=${e} @click=${()=>t?i.confirm(o.entity_id):i.press(o.entity_id)}>
    <ha-icon icon="mdi:play"></ha-icon>
  </button>`}function Ri(i,o,e){let t=(i.value(o.entity_id)??o.state).slice(0,5);return l`<input
    class="time"
    type="time"
    aria-label=${e}
    .value=${t}
    @change=${n=>i.setTime(o.entity_id,`${n.target.value}:00`)}
  />`}var Ci=/\b(?:\d{1,3}\.){3}\d{1,3}\b/g,Ti=/\b(?:[0-9a-f]{2}[:-]){5}[0-9a-f]{2}\b/gi,Hi=/[\w.+-]+@[\w-]+\.[\w.-]+/g,Pi=/([?&](?:token|access_token|authSig)=)[^&"\s]+/g,Oi=/^(serial(_number)?|sn|mac(_address)?|token|access_token|did|uid|ip(_address)?|ssid|bssid|password|api_key|host|username|email|cloud_.*|account.*)$/i;function ye(i){return typeof i=="string"?i.replace(Pi,"$1REDACTED").replace(Hi,"x@x").replace(Ci,"x.x.x.x").replace(Ti,"xx:xx:xx:xx:xx:xx"):Array.isArray(i)?i.map(ye):i&&typeof i=="object"?Object.fromEntries(Object.entries(i).map(([o,e])=>[o,Oi.test(o)?"REDACTED":ye(e)])):i}function zo(i,o,e,t,n,r){let s=e.deviceId?i.devices?.[e.deviceId]:void 0,a=[...e.vacuum&&!e.all.includes(e.vacuum)?[e.vacuum]:[],...e.all].map(d=>{let p=i.states[d],m=i.entities?.[d];return{entity_id:d,translation_key:m?.translation_key??null,entity_category:m?.entity_category??null,hidden:m?.hidden??!1,state:p?.state??null,attributes:p?ye(p.attributes):null}}),c=n.model;return{generated_at:new Date().toISOString(),card:{version:t,config:ye(o)},home_assistant:{version:i.config?.version,language:i.language,locale:i.locale,dark_mode:i.themes?.darkMode??null},client:{user_agent:navigator.userAgent,viewport:[window.innerWidth,window.innerHeight],device_pixel_ratio:window.devicePixelRatio,card_width:Math.round(r),popover_api:S},robot:{device_id:e.deviceId??null,manufacturer:s?.manufacturer??null,model:s?.model??null,vacuum:e.vacuum??null,integration:x,integration_version:ro(i)??null,services:Object.keys(i.services?.[x]??{}).sort(),entities_found:e.all.length,global_keys:[...e.global.keys()].sort(),rooms_with_entities:[...e.rooms.keys()].sort((d,p)=>d-p)},rooms:oe(i,e),map:{map_data_entity:n.mapData??null,map_data_state:n.mapData?i.states[n.mapData]?.state??null:null,map_camera_entity:n.mapCamera??null,loaded:n.loaded,loading:n.loading,error:n.error??null,uses_image_fallback:n.usesImage,model:c?{kind:c.kind,rotation:c.rotation,bounds:c.bounds,rooms:c.kind==="vector"?c.segments.map(d=>d.id):c.rooms.map(d=>d.id),robot:c.kind==="vector"?!!c.robot:null,charger:c.kind==="vector"?!!c.charger:null,paths:c.kind==="vector"?c.paths.length:null}:null},entities:a}}function So(i,o){let e=document.createElement("a");e.href=URL.createObjectURL(new Blob([JSON.stringify(i,null,2)],{type:"application/json"})),e.download=o,document.body.appendChild(e),e.click(),window.setTimeout(()=>{URL.revokeObjectURL(e.href),e.remove()},2e3)}function xe(i){let o=i.currentTarget;if(Math.abs(i.deltaY)<=Math.abs(i.deltaX)||o.scrollWidth<=o.clientWidth)return;let e=o.scrollWidth-o.clientWidth,t=Math.max(0,Math.min(e,o.scrollLeft+i.deltaY));t!==o.scrollLeft&&(i.preventDefault(),o.scrollLeft=t)}function we(i){if(!(i instanceof HTMLElement))return;let o=i.scrollWidth-i.clientWidth;i.toggleAttribute("data-more-start",i.scrollLeft>1),i.toggleAttribute("data-more-end",i.scrollLeft<o-1)}var $e=i=>we(i.currentTarget),Ue=new WeakMap;function ke(i){if(i.pointerType!=="mouse"||i.button!==0)return;let o=i.currentTarget;o.scrollWidth<=o.clientWidth||Ue.set(o,{pointerId:i.pointerId,startX:i.clientX,startLeft:o.scrollLeft,moved:!1})}function ze(i){let o=i.currentTarget,e=Ue.get(o);if(!e||e.pointerId!==i.pointerId)return;let t=i.clientX-e.startX;if(!e.moved){if(Math.abs(t)<5)return;e.moved=!0,o.setPointerCapture(i.pointerId),o.setAttribute("data-dragging","")}i.preventDefault(),o.scrollLeft=e.startLeft-t}function N(i){let o=i.currentTarget,e=Ue.get(o);if(!e||e.pointerId!==i.pointerId||(Ue.delete(o),o.removeAttribute("data-dragging"),!e.moved))return;let t=n=>{n.stopPropagation(),n.preventDefault()};o.addEventListener("click",t,{capture:!0,once:!0}),window.setTimeout(()=>o.removeEventListener("click",t,{capture:!0}),0)}var Y=[{key:"main_brush",reset:"button.reset_main_brush"},{key:"side_brush",reset:"button.reset_side_brush"},{key:"filter",reset:"button.reset_filter"},{key:"mop_pad",reset:"button.reset_mop_pad"},{key:"sensor_dirty",reset:"button.reset_sensor"},{key:"wheel_dirty",reset:"button.reset_wheel"},{key:"water_outlet_filter_dirty",reset:"button.reset_water_outlet_filter"},{key:"onboard_dirty_water_tank",reset:"button.reset_onboard_dirty_water_tank"}];function St(i,o){return{name:i.t(`consumable.${o.key}`),left:i.st(i.eid(`sensor.${o.key}_left`))}}function qe(i,o){let e=Y.find(n=>n.reset===`button.reset_${o}`);if(e)return St(i,e);let t=i.eid(`sensor.${o}_left`)??i.eid(`sensor.${o}_dirty_left`);return t?{name:i.label(t),left:i.st(t)}:{name:Q(o)}}function je(i){let o=new Set;return i.filter(e=>{let t=e.left?.entity_id??e.name;return o.has(t)?!1:(o.add(t),!0)})}function Fe(i,o){return b(o.left)?`${o.name} ${i.fmt(o.left)}`:o.name}var At=[{name:"cleaning",icon:"mdi:tune-variant"},{name:"rooms",icon:"mdi:floor-plan"},{name:"station",icon:"mdi:home-lightning-bolt-outline"},{name:"maintenance",icon:"mdi:wrench-outline"},{name:"settings",icon:"mdi:cog-outline"},{name:"history",icon:"mdi:history"}],Mt=["select.cleangenius","select.cleaning_mode","select.cleangenius_mode","select.suction_level","number.wetness_level","select.mop_pad_humidity","select.mop_pressure","select.cleaning_route"],Mo=[["group.mode",["select.cleangenius","select.cleangenius_mode","select.cleaning_mode","switch.customized_cleaning"]],["group.suction",["select.suction_level","switch.max_suction_power","switch.large_particles_boost"]],["group.mopping",["number.wetness_level","select.mop_pad_humidity","select.mop_pressure","switch.mopping_with_detergent","switch.mop_extend","select.mop_extend_frequency","switch.side_reach","switch.floor_direction_cleaning"]],["group.route",["select.cleaning_route","select.auto_recleaning","select.low_lying_area_frequency","switch.dynamic_obstacle_cleaning"]],["group.carpets",["select.carpet_cleaning","switch.carpet_boost","switch.intensive_carpet_cleaning","switch.clean_carpets_first","switch.lift_chassis_on_carpet","switch.side_brush_carpet_rotate"]]],Ro=["sensor.self_wash_base_status","sensor.auto_empty_status","sensor.drainage_status","sensor.station_drainage_status","sensor.dust_bag_drying_status","sensor.dust_bag_drying_left","sensor.clean_water_tank_status","sensor.dirty_water_tank_status","sensor.dust_bag_status","sensor.detergent_status","sensor.hot_water_status","sensor.mop_pad","sensor.dust_collection","sensor.low_water_warning"],ce=["button.self_clean","button.manual_drying","button.start_auto_empty","button.manual_dust_bag_drying","button.base_station_cleaning","button.empty_water_tank","button.water_tank_draining","button.base_station_self_repair"],Co=[["group.mop_washing",["switch.self_clean","select.self_clean_frequency","number.self_clean_area","number.self_clean_time","select.washing_mode","select.water_temperature","switch.smart_mop_washing","switch.mop_washing_with_detergent","select.auto_rewashing"]],["group.drying",["switch.auto_drying","select.drying_time","switch.silent_drying"]],["group.emptying",["select.auto_empty_mode","switch.dust_bag_drying","switch.auto_water_refilling"]]],To=[["group.obstacles",["switch.obstacle_avoidance","switch.ai_obstacle_detection","switch.ai_furniture_detection","switch.ai_pet_detection","switch.ai_fluid_detection","switch.fuzzy_obstacle_detection","switch.collision_avoidance","switch.stain_avoidance","switch.pet_focused_detection","switch.intelligent_recognition","switch.ai_obstacle_picture","switch.ai_obstacle_image_upload","switch.pet_picture","switch.obstacle_crossing","switch.active_suspension_crossing","select.auto_lds_coverage","switch.fill_light","switch.camera_light_brightness_auto","number.camera_light_brightness"]],["group.charging",["select.battery_charge_level","switch.resume_cleaning","switch.off_peak_charging","time.off_peak_charging_start","time.off_peak_charging_end"]],["group.dnd",["switch.dnd","time.dnd_start","time.dnd_end","switch.dnd_disable_auto_empty","switch.dnd_disable_resume_cleaning","switch.dnd_reduce_volume"]],["group.voice",["number.volume","switch.voice_assistant","select.voice_assistant_language","switch.streaming_voice_prompt","switch.ring_light_always_on"]],["group.map",["select.selected_map","select.map_rotation","switch.multi_floor_map","button.start_fast_mapping","button.start_mapping","button.backup_saved_map","button.reload_shortcuts"]],["group.system",["switch.child_lock","switch.human_follow","switch.lds_state","button.clear_warning"]]],Ho=["sensor.total_cleaned_area","sensor.total_cleaning_time","sensor.cleaning_count","sensor.first_cleaning_date","sensor.cleaning_history","sensor.cruising_history"],Eo=["select.order","select.name","select.visibility","select.floor_material","select.floor_material_direction"],Ii=["select.cleaning_mode","select.suction_level","number.wetness_level","select.mop_pad_humidity","select.mop_pressure","select.cleaning_times","select.cleaning_route"],Ni=["sensor.status","sensor.state","sensor.task_status","sensor.battery_level","sensor.charging_status","binary_sensor.charging_state","sensor.error","binary_sensor.problem","binary_sensor.maintenance","sensor.cleaned_area","sensor.cleaning_time","sensor.cleaning_progress","sensor.current_room","sensor.drying_progress","sensor.drying_left"];function Di(){let i=new Set([...Mt,...Ro,...ce,...Ho]);for(let[,o]of[...Mo,...Co,...To])o.forEach(e=>i.add(e));for(let o of Y)i.add(o.reset),i.add(`sensor.${o.key}_left`),i.add(`sensor.${o.key}_time_left`);return i}var Li=Di();function Se(i,o,e){return ko(i,e)?l`<section class="group">
    <h3 class="group-title">${i.t(o)}</h3>
    <div class="group-rows">${$o(i,e)}</div>
  </section>`:u}function Vi(i){let o=Math.max(0,Math.min(100,i)),e=o<=10?"error":o<=25?"warning":"";return l`<div class="bar ${e}" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow=${o}>
    <div class="bar-fill" style="width:${o}%"></div>
  </div>`}function Po(i){let o=Object.values(i.vacuum?.attributes.shortcuts??{});return l`
    ${o.length?l`<section class="group">
          <h3 class="group-title">${i.t("group.shortcuts")}</h3>
          <div class="chips">
            ${o.map(e=>l`<button class="chip ${e.running?"active":""}" @click=${()=>i.startShortcut(e.id)}>
              <ha-icon icon="mdi:play-circle-outline"></ha-icon><span>${e.name}</span>
            </button>`)}
          </div>
        </section>`:u}
    ${Mo.map(([e,t])=>Se(i,e,t))}
  `}function Oo(i){let o=i.value(i.eid("switch.customized_cleaning")??"")==="on",e=n=>Number(i.value(i.roomEntity(n.id,"select.order")??"")??NaN),t=[...i.rooms].sort((n,r)=>(e(n)||99)-(e(r)||99)||n.id-r.id);return t.length?l`
    <div class="group-rows">${W(i,i.eid("switch.customized_cleaning"))}</div>
    ${o?u:l`<p class="note">${i.t("rooms.customize_off")}</p>`}
    <div class="room-list">
      ${t.map(n=>{let r=o?[...Eo,...Ii]:Eo,s=`room-${n.id}`,a=i.expanded.has(s),c=e(n);return l`<div class="room-card ${a?"open":""}">
          <div class="room-head" role="button" tabindex="0" aria-expanded=${a?"true":"false"}
            @click=${()=>i.toggleExpanded(s)} @keydown=${Z(()=>i.toggleExpanded(s))}>
            <span class="room-dot" style="--room-color:${se(n.id)}"><ha-icon icon=${n.icon||"mdi:home-outline"}></ha-icon></span>
            <span class="room-name">${n.name}${n.hidden?l` <span class="muted">(${i.t("rooms.hidden")})</span>`:u}</span>
            ${Number.isFinite(c)?l`<span class="order-badge" title=${i.t("rooms.order")}>${c}</span>`:u}
            <ha-icon class="chevron" icon="mdi:chevron-down"></ha-icon>
          </div>
          ${a?l`<div class="group-rows">${r.map(d=>W(i,i.roomEntity(n.id,d),{roomName:n.name}))}</div>`:u}
        </div>`})}
    </div>
  `:l`<p class="empty">${i.t("rooms.none")}</p>`}function Io(i){let o=i.st(i.eid("sensor.drying_progress")),e=i.st(i.eid("sensor.drying_left")),t=ce.map(n=>i.eid(n)).filter(n=>!!n&&i.st(n)?.state!=="unavailable");return l`
    ${b(o)&&Number(o.state)>0?l`<section class="group">
          <h3 class="group-title">${i.t("status.drying")}</h3>
          <div class="progress-row">
            ${Vi(Number(o.state))}
            <span class="muted">${i.fmt(o)}${b(e)?l` · ${i.fmt(e)}`:u}</span>
          </div>
        </section>`:u}
    ${t.length?l`<section class="group">
          <h3 class="group-title">${i.t("group.station_actions")}</h3>
          <div class="action-grid">
            ${t.map(n=>{let r=i.st(n);return l`<button class="action-tile" @click=${()=>i.press(n)}>
                <ha-state-icon .hass=${i.hass} .stateObj=${r}></ha-state-icon>
                <span>${i.label(n)}</span>
              </button>`})}
          </div>
        </section>`:u}
    ${Se(i,"group.station_status",Ro)}
    ${Co.map(([n,r])=>Se(i,n,r))}
  `}var Et=i=>i<=10?"error":i<=25?"warning":"ok";function Ao(i,o,e,t,n,r){let s=(o-e)/2,a=2*Math.PI*s,c=Math.max(0,Math.min(100,i));return l`<div class="ring ${t}" style="width:${o}px;height:${o}px" role="img" aria-label=${r}>
    <svg viewBox="0 0 ${o} ${o}" aria-hidden="true">
      <circle class="ring-track" cx=${o/2} cy=${o/2} r=${s} stroke-width=${e}></circle>
      <circle class="ring-value" cx=${o/2} cy=${o/2} r=${s} stroke-width=${e}
        stroke-dasharray="${a*c/100} ${a}" transform="rotate(-90 ${o/2} ${o/2})"></circle>
    </svg>
    <div class="ring-inner">${n}</div>
  </div>`}function Ui(i,o){if(!b(o))return"";let e=Number(o.state),t=o.attributes.unit_of_measurement,n=t==="d"?e*24:t==="min"?e/60:t==="h"?e:NaN;if(!Number.isFinite(n))return i.t("consumable.left",{h:i.fmt(o)});let r=n<48?i.t("maint.hours",{n:Math.round(n)}):i.t("maint.days",{n:Math.round(n/24)});return i.t("consumable.left",{h:r})}function No(i){let o=Y.map(c=>{let d=i.st(i.eid(`sensor.${c.key}_left`));return{...c,left:d,time:i.st(i.eid(`sensor.${c.key}_time_left`)),resetId:i.eid(c.reset),pct:Number(d?.state)}}).filter(c=>b(c.left)&&Number.isFinite(c.pct)).sort((c,d)=>c.pct-d.pct),e=new Set(o.map(c=>c.left.entity_id)),t=je((i.st(i.eid("binary_sensor.maintenance"))?.attributes.items??[]).map(c=>qe(i,c))).filter(c=>!c.left||!e.has(c.left.entity_id)),n=c=>i.t(`consumable.${c}`),r=c=>Ui(i,c.time),s=o.filter(c=>c.pct<=25),a=o[0];return l`
    ${t.length?l`<div class="alert info"><ha-icon icon="mdi:wrench-clock"></ha-icon><div class="alert-text">${t.map(c=>l`<div>${Fe(i,c)}</div>`)}</div></div>`:u}
    ${a?l`<div class="mt-summary ${Et(a.pct)}">
          ${Ao(a.pct,72,7,Et(a.pct),l`<span class="mt-summary-pct">${Math.round(a.pct)}<small>%</small></span>`,`${n(a.key)} ${i.fmt(a.left)}`)}
          <div class="mt-summary-text">
            <span class="mt-summary-title">${s.length===0?i.t("maint.all_good"):s.length===1?i.t("maint.replace_one",{name:n(a.key)}):i.t("maint.due_many",{n:s.length})}</span>
            <span class="muted">${[s.length===1?"":i.t("maint.next",{name:n(a.key)}),i.fmt(a.left),r(a)].filter(Boolean).join(" \xB7 ")}</span>
          </div>
        </div>`:u}
    <section class="group">
      <h3 class="group-title">${i.t("group.consumables")}</h3>
      <div class="mt-grid">
        ${o.map(c=>{let d=n(c.key),p=Et(c.pct),m=()=>i.moreInfo(c.left.entity_id);return l`<div class="mt-tile ${p}">
            <div class="mt-tile-head" role="button" tabindex="0" aria-label=${`${d}: ${i.t("common.more_info")}`} @click=${m} @keydown=${Z(m)}>
              ${Ao(c.pct,48,4,p,l`<ha-state-icon .hass=${i.hass} .stateObj=${c.left}></ha-state-icon>`,i.fmt(c.left))}
              <div class="mt-tile-text">
                <span class="mt-name">${d}</span>
                <span class="mt-meta">
                  <span class="mt-pct">${i.fmt(c.left)}</span>
                  ${r(c)?l`<span class="mt-time muted">${r(c)}</span>`:u}
                </span>
              </div>
            </div>
            ${c.resetId?i.confirming===c.resetId?l`<div class="mt-confirm">
                    <span>${i.t("consumable.confirm",{name:gt(i.hass,d)})}</span>
                    <div class="confirm">
                      <button class="text-button" @click=${()=>i.confirm(void 0)}>${i.t("common.cancel")}</button>
                      <button class="text-button strong" @click=${()=>{i.confirm(void 0),i.press(c.resetId)}}>${i.t("consumable.reset")}</button>
                    </div>
                  </div>`:l`<button class="text-button mt-reset" aria-label=${i.t("consumable.reset_name",{name:gt(i.hass,d)})} @click=${()=>i.confirm(c.resetId)}>
                    <ha-icon icon="mdi:restore"></ha-icon><span class="mt-reset-label">${i.t("consumable.reset")}</span>
                  </button>`:u}
          </div>`})}
      </div>
    </section>
  `}function Do(i){let o=[],e=[];for(let[n,r]of i.res.global){if(Li.has(n))continue;let s=n.split(".")[0];s!=="camera"&&(s==="sensor"||s==="binary_sensor"?Ni.includes(n)||e.push(r):o.push(r))}let t=i.vacuum?.attributes.schedule??[];return l`
    ${To.map(([n,r])=>Se(i,n,r))}
    ${t.length?l`<section class="group">
          <h3 class="group-title">${i.t("group.schedule")} <span class="muted">· ${i.t("common.read_only")}</span></h3>
          <div class="group-rows">
            ${t.map(n=>l`<div class="row">
              <div class="row-head"><ha-icon class="row-icon" icon=${n.enabled?"mdi:calendar-clock":"mdi:calendar-remove-outline"}></ha-icon><span class="row-name">${n.time}</span></div>
              <span class="row-value">${ji(i,n.repeats)}</span>
            </div>`)}
          </div>
        </section>`:u}
    ${o.some(n=>W(i,n)!==u)?l`<section class="group"><h3 class="group-title">${i.t("group.other")}</h3><div class="group-rows">${o.map(n=>W(i,n))}</div></section>`:u}
    ${e.length?l`<section class="group"><h3 class="group-title">${i.t("group.diagnostics")}</h3><div class="group-rows">${e.map(n=>W(i,n))}</div></section>`:u}
    ${qi(i)}
  `}function qi(i){return l`<section class="group">
    <h3 class="group-title">${i.t("group.about")}</h3>
    <div class="group-rows">
      <div class="row">
        <div class="row-head"><ha-icon class="row-icon" icon="mdi:information-outline"></ha-icon><span class="row-name">${i.t("about.version")}</span></div>
        <span class="row-value">${i.version}</span>
      </div>
      <div class="row">
        <div class="row-head"><ha-icon class="row-icon" icon="mdi:bug-outline"></ha-icon><span class="row-name">${i.t("about.debug")}</span></div>
        <div class="confirm">
          ${i.canCopy?l`<button class="text-button" @click=${()=>i.copyDebug()}><ha-icon icon="mdi:content-copy"></ha-icon>${i.t("about.copy")}</button>`:u}
          <button class="text-button strong" @click=${()=>i.downloadDebug()}><ha-icon icon="mdi:download"></ha-icon>${i.t("about.download")}</button>
        </div>
      </div>
      <div class="row">
        <div class="row-head"><ha-icon class="row-icon" icon="mdi:github"></ha-icon><span class="row-name">${i.t("about.report")}</span></div>
        <a class="text-button" href=${i.issueUrl} target="_blank" rel="noopener noreferrer" aria-label=${i.t("about.report")}><ha-icon icon="mdi:open-in-new"></ha-icon></a>
      </div>
    </div>
    <p class="note">${i.t("about.debug_note")}</p>
  </section>`}function ji(i,o){if(!/^[01]{7}$/.test(o??""))return String(o??"");let e=new Intl.DateTimeFormat(i.hass.locale?.language||"en",{weekday:"short"});return[...o].map((t,n)=>t==="1"?e.format(new Date(2023,0,1+n)):"").filter(Boolean).join(", ")}function Lo(i){let o=i.st(i.eid("sensor.cleaning_history")),e=o?Object.entries(o.attributes).filter(([,a])=>a&&typeof a=="object"&&"timestamp"in a).map(([a,c])=>({key:a,...c})):[],t=Object.values(i.mapCamera?.attributes.cleaning_history_picture??{}),n=Object.entries(i.mapCamera?.attributes.obstacles??{}),r=Object.entries(i.mapCamera?.attributes.obstacle_picture??{}),s=a=>r.find(([c])=>c.split(":")[0]===a)?.[1];return l`
    ${Se(i,"group.totals",Ho.slice(0,4))}
    <section class="group">
      <h3 class="group-title">${i.t("group.runs")}</h3>
      ${e.length?l`<div class="runs">
            ${e.map((a,c)=>{let d=`run-${a.key}`,p=i.expanded.has(d),m=t[c];return l`<div class="run">
                <div class="run-head">
                  <ha-icon class="run-icon ${a.completed?"ok":"ko"}" icon=${a.completed?"mdi:check-circle-outline":"mdi:alert-circle-outline"}
                    title=${i.t(a.completed?"history.completed":"history.interrupted")}></ha-icon>
                  <div class="run-text">
                    <span class="run-date">${i.formatDate(Number(a.timestamp))}</span>
                    <span class="muted">${[a.cleaned_area,a.cleaning_time,a.status].filter(Boolean).join(" \xB7 ")}</span>
                  </div>
                  ${m?l`<button class="text-button" aria-expanded=${p?"true":"false"} @click=${()=>i.toggleExpanded(d)}>
                        <ha-icon icon=${p?"mdi:map-minus":"mdi:map-search-outline"}></ha-icon>
                        <span class="sr-only">${i.t(p?"history.hide_map":"history.show_map")}</span>
                      </button>`:u}
                </div>
                ${p&&m?l`<img class="run-map" src=${m} alt="" loading="lazy" />`:u}
              </div>`})}
          </div>`:l`<p class="empty">${i.t("history.empty")}</p>`}
    </section>
    ${n.length?l`<section class="group">
          <h3 class="group-title">${i.t("group.obstacle_photos")}</h3>
          <div class="obstacles">
            ${n.map(([a,c])=>{let d=s(a);return l`<figure class="obstacle">
                ${d?l`<img src=${d} alt=${c.type??""} loading="lazy" />`:l`<div class="obstacle-ph"><ha-icon icon="mdi:image-off-outline"></ha-icon></div>`}
                <figcaption><strong>${c.type??""}</strong><span class="muted">${[c.room,c.possibility?`${c.possibility}%`:""].filter(Boolean).join(" \xB7 ")}</span></figcaption>
              </figure>`})}
          </div>
        </section>`:u}
  `}function Vo(i){let o={ArrowUp:"forward",ArrowDown:"back",ArrowLeft:"left",ArrowRight:"right"},e=r=>s=>{s.preventDefault(),s.currentTarget.setPointerCapture?.(s.pointerId),i.remoteStart(r)},t=()=>i.remoteStop(),n=(r,s,a)=>l`<button
    class="dpad-btn ${r} ${i.remoteDir===r?"active":""}"
    aria-label=${i.t(a)}
    title=${i.t(a)}
    @pointerdown=${e(r)}
    @pointerup=${t}
    @pointercancel=${t}
    @lostpointercapture=${t}
    @keydown=${c=>(c.key===" "||c.key==="Enter")&&!c.repeat&&(c.preventDefault(),i.remoteStart(r))}
    @keyup=${c=>(c.key===" "||c.key==="Enter")&&i.remoteStop()}
    @contextmenu=${c=>c.preventDefault()}
  ><ha-icon icon=${s}></ha-icon></button>`;return l`
    <p class="note">${i.t("remote.hint")}</p>
    <div
      class="dpad"
      role="group"
      tabindex="0"
      aria-label=${i.t("sheet.remote")}
      @keydown=${r=>o[r.key]&&(r.preventDefault(),!r.repeat&&i.remoteStart(o[r.key]))}
      @keyup=${r=>o[r.key]&&i.remoteStop()}
    >
      ${n("forward","mdi:arrow-up-bold","remote.forward")}
      ${n("left","mdi:rotate-left","remote.left")}
      <button class="dpad-stop" aria-label=${i.t("remote.stop")} title=${i.t("remote.stop")} @click=${t}><ha-icon icon="mdi:stop"></ha-icon></button>
      ${n("right","mdi:rotate-right","remote.right")}
      ${n("back","mdi:arrow-down-bold","remote.back")}
    </div>
    <div class="remote-row">
      <button class="chip" aria-pressed=${i.remoteFast?"true":"false"} @click=${()=>i.setRemoteFast(!i.remoteFast)}>
        <ha-icon icon=${i.remoteFast?"mdi:speedometer":"mdi:speedometer-slow"}></ha-icon><span>${i.t("remote.fast")}</span>
      </button>
      <button class="chip" @click=${()=>i.dock()}><ha-icon icon="mdi:home-import-outline"></ha-icon><span>${i.t("action.dock")}</span></button>
    </div>
  `}var R=["all","rooms","zone","spot","goto"];var Ke="0.1.6",Be="dreame-card",Ct="dreame-card-editor",Fi="https://github.com/fabioscarparo/dreame-vacuum-card/issues/new?template=bug_report.yml",Ki=new Set(["primary","accent","red","pink","purple","deep-purple","indigo","blue","light-blue","cyan","teal","green","light-green","lime","yellow","amber","orange","deep-orange","brown","light-grey","grey","dark-grey","blue-grey","black","white","disabled"]),Bi=i=>Ki.has(i)?`var(--${i}-color)`:i,Zi={all:"mdi:home-outline",rooms:"mdi:floor-plan",zone:"mdi:selection-drag",spot:"mdi:target",goto:"mdi:map-marker-outline"},Uo=new Set(["no_error","none","0",""]),Wi=new Set(["idle","completed","complete","off","standby","no_task","not_performed","drying_complete"]),qo=new Set(["installed","enabled","normal","ok","sufficient","available","idle"]),jo=["sensor.clean_water_tank_status","sensor.dirty_water_tank_status","sensor.dust_bag_status","sensor.detergent_status"],Fo=5e3,Yi=400,Xi={forward:i=>({rotation:0,velocity:i?300:150}),back:i=>({rotation:0,velocity:i?-200:-100}),left:i=>({rotation:i?90:45,velocity:0}),right:i=>({rotation:i?-90:-45,velocity:0})},Rt=[],Ko=48,Gi=700;function Ji(i,o){if(!Number.isFinite(i))return"mdi:battery-unknown";let e=Math.round(i/10)*10;return o?e>=100?"mdi:battery-charging-100":e<=0?"mdi:battery-charging-outline":`mdi:battery-charging-${e}`:e>=100?"mdi:battery":e<=0?"mdi:battery-outline":`mdi:battery-${e}`}var Ee=class extends k{constructor(){super(...arguments);this.res={deviceName:"",global:new Map,rooms:new Map,all:[]};this.expanded=new Set;this._mode="all";this._selected=[];this._zones=[];this._repeats=1;this._pending=new Map;this._drafts=new Map;this._loader=new De(()=>this.requestUpdate());this._options=new B(this,"select-menu");this.remoteFast=!1;this._obstaclePop=new B(this,"obstacle-pop",240);this._onVisibility=()=>{document.visibilityState==="visible"&&this._syncMap()}}static getConfigElement(){return document.createElement(Ct)}static getStubConfig(e){let t=no(e);return t?{device_id:t}:{}}setConfig(e){if(!e)throw new Error("Invalid configuration");if(e.modes&&(!Array.isArray(e.modes)||e.modes.some(t=>!R.includes(t))))throw new Error(`modes must be a list of: ${R.join(", ")}`);this._config={...e},this._mode=e.default_mode&&R.includes(e.default_mode)?e.default_mode:e.modes?.[0]??"all",e.color?this.style.setProperty("--card-accent",Bi(e.color)):this.style.removeProperty("--card-accent"),this._hass&&(this.res=ee(this._hass,this._config),this._syncMap()),this.requestUpdate()}set hass(e){let t=this._hass;this._hass=e,this._config&&((!t||t.entities!==e.entities||t.devices!==e.devices)&&(this.res=ee(e,this._config)),this._followFloor(),this._dropSettledPending(),this._syncMap(),(!t||this._changed(t,e))&&this.requestUpdate())}_followFloor(){let e=Ne(this.vacuum);e!==void 0&&(this._floor!==void 0&&e!==this._floor&&this._clearSelection(),this._floor=e)}_syncMap(){let e=this._hass;if(!e||!this._config)return;let t=this.st(this.eid("camera.map_data")),n=b(t)?t.attributes.entity_picture:void 0,r=this.mapCamera?.attributes.frame_id,s=n?`${n}#${r??t?.last_updated??""}`:void 0,a=this.vacuum,c=Number(this.st(this.eid("sensor.cleaned_area"))?.state),d=!!a&&A.has(a.state)&&Number.isFinite(c)&&c>0;this._loader.update(e,n,s,d),this._usesImage()&&this._loadImage()}connectedCallback(){super.connectedCallback(),document.addEventListener("visibilitychange",this._onVisibility),this._syncMap()}get hass(){return this._hass}_changed(e,t){return e.entities!==t.entities||e.devices!==t.devices||e.locale!==t.locale||e.language!==t.language||e.themes!==t.themes?!0:this.res.all.some(n=>e.states[n]!==t.states[n])||!!this.res.vacuum&&e.states[this.res.vacuum]!==t.states[this.res.vacuum]}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("visibilitychange",this._onVisibility),this._remoteHalt(!0),this._loader.dispose(),this._imageLoading=void 0;for(let e of this._drafts.values())window.clearTimeout(e.timer)}getCardSize(){return 9}getGridOptions(){return{columns:12,min_columns:6}}t(e,t){return w(this._hass,e,t)}st(e){return e?this._hass?.states[e]:void 0}eid(e){return this.res.global.get(e)}roomEntity(e,t){return this.res.rooms.get(e)?.get(t)}get vacuum(){return this.st(this.res.vacuum)}get mapCamera(){return this.st(this.eid("camera.map"))}value(e){let t=this._drafts.get(e);if(t)return String(t.value);let n=this._pending.get(e);return n&&n.until>Date.now()?n.value:this.st(e)?.state}label(e,t){return te(this.st(e),this.res.deviceName,t)}fmt(e,t){try{return this._hass?.formatEntityState?.(e,t)??t??e.state}catch{return t??e.state}}setOption(e,t){this._optimistic(e,t),this._call("select","select_option",{entity_id:e,option:t})}setSwitch(e,t){this._optimistic(e,t?"on":"off"),this._call("switch",t?"turn_on":"turn_off",{entity_id:e})}stepNumber(e,t){let n=this._drafts.get(e);n&&window.clearTimeout(n.timer);let r=window.setTimeout(()=>{this._drafts.delete(e),this._optimistic(e,String(t)),this._call("number","set_value",{entity_id:e,value:t})},Gi);this._drafts.set(e,{value:t,timer:r}),this.requestUpdate()}press(e){this._call("button","press",{entity_id:e})}setTime(e,t){this._optimistic(e,t),this._call("time","set_value",{entity_id:e,time:t})}moreInfo(e){this.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:e},bubbles:!0,composed:!0}))}confirm(e){this.confirming=e,this.requestUpdate()}toggleExpanded(e){this.expanded.has(e)?this.expanded.delete(e):this.expanded.add(e),this.requestUpdate()}openMenu(e,t,n){this._options.open(e,t,n)}get menuFor(){return this._options.key}remoteStart(e){if(this.remoteDir===e)return;this._remoteHalt(!1),this.remoteDir=e;let t=()=>this._remoteSend(Xi[e](this.remoteFast));t(),this._remoteTimer=window.setInterval(t,Yi),this.requestUpdate()}remoteStop(){this._remoteHalt(!0)}setRemoteFast(e){this.remoteFast=e,this.requestUpdate()}dock(){this._call("vacuum","return_to_base",{entity_id:this.res.vacuum})}_remoteHalt(e){window.clearInterval(this._remoteTimer),this._remoteTimer=void 0,e&&this.remoteDir&&this._remoteSend({rotation:0,velocity:0}),this.remoteDir&&(this.remoteDir=void 0,this.requestUpdate())}async _remoteSend(e){try{await this._hass?.callService(x,"vacuum_remote_control_move_step",{entity_id:this.res.vacuum,...e})}catch(t){this._remoteHalt(!1),this.dispatchEvent(new CustomEvent("hass-notification",{detail:{message:this.t("error.service",{msg:t?.message??String(t)})},bubbles:!0,composed:!0}))}}get version(){return Ke}get issueUrl(){return Fi}get canCopy(){return!!navigator.clipboard?.writeText}_debugInfo(){return zo(this._hass,this._config,this.res,Ke,{mapData:this.eid("camera.map_data"),mapCamera:this.eid("camera.map"),loaded:!!this._loader.map,loading:this._loader.loading,error:this._loader.error,model:this._model(),usesImage:this._usesImage()},this.getBoundingClientRect().width)}downloadDebug(){let e=new Date().toISOString().slice(0,19).replace(/[:T]/g,"-");So(this._debugInfo(),`dreame-vacuum-card-debug-${e}.json`)}async copyDebug(){try{await navigator.clipboard.writeText(JSON.stringify(this._debugInfo(),null,2)),this.dispatchEvent(new CustomEvent("hass-notification",{detail:{message:this.t("about.copied")},bubbles:!0,composed:!0}))}catch(e){this.dispatchEvent(new CustomEvent("hass-notification",{detail:{message:this.t("error.service",{msg:e?.message??String(e)})},bubbles:!0,composed:!0}))}}startShortcut(e){this._call(x,"vacuum_start_shortcut",{entity_id:this.res.vacuum,shortcut_id:e})}formatDate(e){let t=this._hass;if(!t||!Number.isFinite(e))return"";let n=t.locale??{language:t.language},r=n.time_format==="12"?!0:n.time_format==="24"?!1:void 0,s=n.time_zone==="server"?t.config?.time_zone:void 0;try{return new Intl.DateTimeFormat(n.language||t.language,{day:"numeric",month:"short",hour:"numeric",minute:"2-digit",hour12:r,timeZone:s}).format(new Date(e*1e3))}catch{return new Date(e*1e3).toLocaleString()}}async _call(e,t,n){try{await this._hass?.callService(e,t,n)}catch(r){this.dispatchEvent(new CustomEvent("hass-notification",{detail:{message:this.t("error.service",{msg:r?.message??String(r)})},bubbles:!0,composed:!0}))}}_optimistic(e,t){this._pending.set(e,{value:t,until:Date.now()+Fo}),window.setTimeout(()=>{this._dropSettledPending(),this.requestUpdate()},Fo+50),this.requestUpdate()}_dropSettledPending(){let e=Date.now();for(let[t,n]of this._pending)(n.until<=e||this.st(t)?.state===n.value)&&this._pending.delete(t)}_modes(){let e=this._config?.modes?.length?this._config.modes:R,t=!!this._model();return e.filter(n=>t||n==="all"||n==="rooms")}get mode(){let e=this._modes();return e.includes(this._mode)?this._mode:e[0]??"all"}_setMode(e){this._mode=e,e!=="spot"&&e!=="goto"&&(this._point=void 0),this.requestUpdate()}_toggleRoom(e){if(this.mode!=="rooms"){if(!this._modes().includes("rooms"))return;this._mode="rooms",this._selected=[]}this._selected=this._selected.includes(e)?this._selected.filter(t=>t!==e):[...this._selected,e],this.requestUpdate()}_clearSelection(){this._selected=[],this._zones=[],this._point=void 0,this.requestUpdate()}get rooms(){let e=this._loader.map?.segments.map(t=>({id:t.id,name:t.name??`#${t.id}`}));return oe(this._hass,this.res,e)}_usesImage(){if(this._loader.map)return!1;let e=this.st(this.eid("camera.map_data"));return!b(e)||!!this._loader.error&&!this._loader.loading}_loadImage(){let e=this.mapCamera,t=b(e)?e.attributes.entity_picture:void 0;if(!t||t===this._image?.url||t===this._imageLoading||!Array.isArray(e?.attributes.calibration_points))return;this._imageLoading=t;let n=new Image;n.onload=()=>{this._imageLoading===t&&(this._image={url:t,width:n.naturalWidth,height:n.naturalHeight},this._imageLoading=void 0,this.requestUpdate())},n.onerror=()=>{this._imageLoading===t&&(this._imageLoading=void 0),this.requestUpdate()},n.src=this._hass?.hassUrl?this._hass.hassUrl(t):t}_model(){if(this._loader.map)return this._loader.map;if(!this._usesImage()||!this._image)return;let e=this.mapCamera;if(e)return(this._imageModel?.key!==e||this._imageModel.image!==this._image)&&(this._imageModel={key:e,image:this._image,model:uo(e.attributes,this._image.url,this._image.width,this._image.height)}),this._imageModel.model}_primary(){let e=this.vacuum,t=this.res.vacuum;if(!e||!b(e))return{label:this.t("action.start"),icon:"mdi:play"};let n=e.attributes;if(e.state==="cleaning"||e.state==="returning"&&!n.returning_paused)return{label:this.t("action.pause"),icon:"mdi:pause",run:()=>this._call("vacuum","pause",{entity_id:t})};if(e.state==="paused"||n.returning_paused)return{label:this.t("action.resume"),icon:"mdi:play",run:()=>this._call("vacuum","start",{entity_id:t})};let r=this._repeats;switch(this.mode){case"rooms":{let s=this._selected.length;return{label:s===1?this.t("action.clean_room"):s?this.t("action.clean_rooms",{n:s}):this.t("action.start"),icon:"mdi:play",run:s?()=>this._call(x,"vacuum_clean_segment",{entity_id:t,segments:this._selected,repeats:r}):void 0}}case"zone":{let s=this._zones.length;return{label:s===1?this.t("action.clean_zone"):s?this.t("action.clean_zones",{n:s}):this.t("action.start"),icon:"mdi:play",run:s?()=>this._call(x,"vacuum_clean_zone",{entity_id:t,zone:this._zones,repeats:r}):void 0}}case"spot":return{label:this.t("action.clean_spot"),icon:"mdi:play",run:this._point?()=>this._call(x,"vacuum_clean_spot",{entity_id:t,points:[this._point],repeats:r}):void 0};case"goto":return{label:this.t("action.go_here"),icon:"mdi:map-marker-right-outline",run:this._point?()=>this._call(x,"vacuum_goto",{entity_id:t,x:this._point[0],y:this._point[1]}):void 0};default:return{label:this.t("action.start"),icon:"mdi:play",run:()=>this._call("vacuum","start",{entity_id:t})}}}_hidden(e){return!!this._config?.hide?.includes(e)}render(){return!this._config||!this._hass?u:!this.res.deviceId&&!this.res.vacuum?l`<ha-card><div class="card"><div class="alert warning" style="margin-top:12px"><ha-icon icon="mdi:robot-vacuum"></ha-icon><div class="alert-text">${this.t("error.no_device")}</div></div></div></ha-card>`:this.vacuum?l`<ha-card>
      <div class="card">
        ${this._hidden("header")?u:this._header()}
        ${this._hidden("alerts")?u:this._alerts()}
        ${this._hidden("status")?u:this._status()}
        ${this._hidden("map")?u:this._map()}
        ${this._hidden("modes")?u:this._modesBar()}
        ${this._hidden("quick")?u:this._quick()}
        ${this._hidden("actions")?u:this._actions()}
        ${this._hidden("menu")?u:this._menu()}
      </div>
      ${this._sheet?u:this._selectMenu()}
      ${this._sheet?u:this._obstaclePanel()}
      ${this._dialog()}
    </ha-card>`:l`<ha-card><div class="card"><div class="alert warning" style="margin-top:12px"><ha-icon icon="mdi:robot-vacuum-alert"></ha-icon><div class="alert-text">${this.t("error.not_found")}</div></div></div></ha-card>`}_header(){let e=this.vacuum,t=this.st(this.eid("sensor.error")),n=e.state==="error"||b(t)&&!Uo.has(t.state),r=A.has(e.state)||!!e.attributes.washing||!!e.attributes.drying,s=n?"var(--error-color, #db4437)":r?"var(--card-accent)":"var(--state-inactive-color, #9e9e9e)",a=this.st(this.eid("sensor.state")),c=this.st(this.eid("sensor.status")),d=[b(a)?this.fmt(a):b(c)?this.fmt(c):this.fmt(e)],p=this.st(this.eid("sensor.cleaning_progress"));A.has(e.state)&&b(p)&&Number(p.state)>0&&d.push(this.fmt(p));let m=this.st(this.eid("sensor.current_room"));e.state==="cleaning"&&b(m)&&d.push(m.state);let f=this._config.name||this.res.deviceName||String(e.attributes.friendly_name??""),h=this.st(this.eid("sensor.battery_level")),g=b(h)?Number(h.state):Number(e.attributes.battery_level??e.attributes.battery),_=this.st(this.eid("binary_sensor.charging_state"))?.state==="on"||!!e.attributes.charging,v=g<=15?"var(--error-color, #db4437)":g<=30?"var(--warning-color, #ffa600)":_?"var(--success-color, #43a047)":"var(--secondary-text-color)",$=this._config.icon||(n?"mdi:robot-vacuum-alert":"mdi:robot-vacuum"),E=()=>this.moreInfo(e.entity_id);return l`<div class="tile" style="--tile-color:${s}">
      <div class="tile-main" role="button" tabindex="0" @click=${E} @keydown=${Z(E)}>
        <div class="tile-icon"><ha-icon icon=${$}></ha-icon>${n?l`<span class="badge"><ha-icon icon="mdi:exclamation-thick"></ha-icon></span>`:u}</div>
        <div class="tile-info">
          <span class="primary">${f}</span>
          <span class="secondary">${d.filter(Boolean).join(" \xB7 ")}</span>
        </div>
      </div>
      ${Number.isFinite(g)?l`<button class="battery" style="--battery-color:${v}" title=${this.t("status.battery")}
            @click=${()=>this.moreInfo(h?.entity_id??e.entity_id)}>
            <ha-icon icon=${Ji(g,_)}></ha-icon>${Math.round(g)}%
          </button>`:u}
    </div>`}_alerts(){let e=[],t=this.vacuum;b(t)||e.push({type:"warning",icon:"mdi:wifi-off",title:this.t("status.offline")});let n=this.st(this.eid("sensor.error")),r=this.eid("button.clear_warning");if(b(n)&&!Uo.has(n.state)){let p=String(n.attributes.description??"");e.push({type:"error",icon:"mdi:alert-circle-outline",title:this.fmt(n),text:p&&p!==this.fmt(n)?p:void 0,entity:n.entity_id,action:r&&this.st(r)?.state!=="unavailable"?{label:this.label(r),run:()=>this.press(r)}:void 0})}else{let p=this.st(this.eid("binary_sensor.problem"));p?.state==="on"&&e.push({type:"warning",icon:"mdi:alert-outline",title:this.label(p.entity_id),text:[p.attributes.type,p.attributes.code].filter(Boolean).join(" "),entity:p.entity_id})}let s=this.st(this.eid("sensor.low_water_warning"));b(s)&&s.state!=="no_warning"&&e.push({type:"warning",icon:"mdi:water-alert-outline",title:this.fmt(s),entity:s.entity_id});for(let p of jo){let m=this.st(this.eid(p));b(m)&&!qo.has(m.state)&&e.push({type:"warning",icon:"mdi:alert-outline",title:`${this.label(m.entity_id)}: ${this.fmt(m)}`,entity:m.entity_id})}let a=this.st(this.eid("binary_sensor.maintenance")),c=a?.state==="on"?a.attributes.items??[]:[],d=je([...Y.map(p=>St(this,p)).filter(({left:p})=>b(p)&&Number(p.state)<=5),...c.map(p=>qe(this,p))]);return d.length&&e.push({type:"info",icon:"mdi:wrench-clock",title:this.t("sheet.maintenance"),text:d.map(p=>Fe(this,p)).join(" \xB7 "),action:{label:this.t("common.more_info"),run:()=>this._openSheet("maintenance")}}),e.length?l`<div class="alerts">
      ${e.map(p=>l`<div class="alert ${p.type}" role=${p.type==="error"?"alert":"status"}>
        <ha-icon icon=${p.icon}></ha-icon>
        <div class="alert-text" role=${p.entity?"button":u} tabindex=${p.entity?"0":u}
          @click=${()=>p.entity&&this.moreInfo(p.entity)} @keydown=${Z(()=>p.entity&&this.moreInfo(p.entity))}>
          <div class="alert-title">${p.title}</div>
          ${p.text?l`<div>${p.text}</div>`:u}
        </div>
        ${p.action?l`<button class="text-button" @click=${p.action.run}>${p.action.label}</button>`:u}
      </div>`)}
    </div>`:u}_status(){let e=this.vacuum;if(!b(e))return u;let t=[],n=(a,c,d,p)=>{let m=this.st(this.eid(a));b(m)&&t.push(l`<button class="chip" @click=${()=>this.moreInfo(m.entity_id)}>
        <ha-icon icon=${c}></ha-icon>${p?l`<span class="label">${p}</span>`:u}<span>${d??this.fmt(m)}</span>
      </button>`)},r=A.has(e.state);if(r){let a=this.st(this.eid("sensor.cleaning_progress"));b(a)&&Number(a.state)>0&&n("sensor.cleaning_progress","mdi:progress-check"),n("sensor.cleaned_area","mdi:texture-box"),n("sensor.cleaning_time","mdi:timer-outline"),e.state==="cleaning"&&n("sensor.current_room","mdi:map-marker-outline")}for(let[a,c]of[["sensor.self_wash_base_status","mdi:water-sync"],["sensor.auto_empty_status","mdi:delete-empty-outline"],["sensor.drainage_status","mdi:water-pump"],["sensor.dust_bag_drying_status","mdi:sack"]]){let d=this.st(this.eid(a));b(d)&&!Wi.has(d.state)&&n(a,c)}let s=this.st(this.eid("sensor.drying_progress"));if(b(s)&&Number(s.state)>0){let a=this.st(this.eid("sensor.drying_left"));n("sensor.drying_progress","mdi:fan",`${this.fmt(s)}${b(a)?` \xB7 ${this.fmt(a)}`:""}`,this.t("status.drying"))}if(!r){let a=this.st(this.eid("sensor.cleaned_area")),c=this.st(this.eid("sensor.cleaning_time"));b(a)&&Number(a.state)>0&&n("sensor.cleaned_area","mdi:history",[this.fmt(a),b(c)?this.fmt(c):""].filter(Boolean).join(" \xB7 "),this.t("status.last_run"))}return t.length?l`<div class="chips">${t}</div>`:u}_map(){let e=this._model(),t=this.mode;if(e){let a=this._config,c=(((e.rotation??0)+(a.rotate??0))%360+360)%360,d=Le(e.bounds,c),p=Math.min(1.8,Math.max(.8,(d.maxX-d.minX)/Math.max(1,d.maxY-d.minY))),m=a.map_height?`height:${Number(a.map_height)}px`:`height:calc(100cqw / ${p.toFixed(3)} + ${Ko}px)`,f="";t==="zone"?f=this._zones.length>=Ve?this.t("map.max_zones",{n:Ve}):this.t(this._zones.length?"hint.zone_edit":"hint.zone"):t==="spot"&&!this._point?f=this.t("hint.spot"):t==="goto"&&!this._point&&(f=this.t("hint.goto"));let h=t==="rooms"?this._roomChips("map-rooms"):t==="all"?this._orderStrip():u,g=this._mapExtras();return l`<div class="map-wrap">
          <dreame-card-map
            style=${m}
            .model=${e}
            .mode=${t}
            .rooms=${this.rooms}
            .selected=${this._selected}
            .zones=${this._zones}
            .point=${this._point}
            .extraRotation=${a.rotate??0}
            .insetBottom=${Ko}
            .showPath=${a.show_path!==!1}
            .showRestrictions=${a.show_restrictions!==!1}
            .showLabels=${a.show_room_labels!==!1}
            .furniture=${a.show_furniture===!1?Rt:g.furniture}
            .carpets=${a.show_furniture===!1?Rt:g.carpets}
            .obstacles=${a.show_obstacles===!1?Rt:g.obstacles}
            @obstacle-tap=${_=>this._obstaclePop.open(_.detail.id,_.detail.anchor,_.detail.keyboard)}
            .labels=${{zoomIn:this.t("map.zoom_in"),zoomOut:this.t("map.zoom_out"),fit:this.t("map.fit"),deleteZone:this.t("map.delete_zone"),editZone:this.t("map.edit_zone")}}
            @room-tap=${_=>this._toggleRoom(_.detail.id)}
            @zones-change=${_=>{this._zones=_.detail.zones,this.requestUpdate()}}
            @point-change=${_=>{this._point=_.detail.point,this.requestUpdate()}}
          ></dreame-card-map>
          ${this._targetTools("map-tools")}
          ${h!==u?h:f?l`<div class="map-hint">${f}</div>`:u}
        </div>
        ${e.kind==="image"?l`<div class="map-note">${this.t("map.static_hint")}</div>`:u}`}let n=!!this.eid("camera.map_data")||!!this.eid("camera.map"),r=this._loader.loading||!!this._imageLoading,s=n?l`<div class="map-wrap"><div class="map-placeholder">
          <ha-icon icon=${r?"mdi:map-clock-outline":"mdi:map-marker-off-outline"}></ha-icon>
          <span>${this.t(r?"map.loading":"map.unavailable")}</span>
          ${!r&&!this.eid("camera.map_data")?l`<span>${this.t("map.static_hint")}</span>`:u}
        </div></div>`:u;return l`${s}${this._roomChips("chips")}`}_cleaningOrder(){let e=this.rooms.filter(r=>!r.hidden),t=r=>Number(this.value(this.roomEntity(r.id,"select.order")??""));if(e.every(r=>Number.isFinite(t(r))))return[...e].sort((r,s)=>t(r)-t(s));let n=this.vacuum?.attributes.cleaning_sequence;if(Array.isArray(n)&&n.length){let r=new Map(n.map((s,a)=>[Number(s),a]));return[...e].sort((s,a)=>(r.get(s.id)??99)-(r.get(a.id)??99))}return e}_orderStrip(){let e=this._cleaningOrder();if(e.length<2)return u;let t=this.vacuum,n=!!t&&A.has(t.state),r=n?Number(t.attributes.current_segment):NaN,s=new Set(n&&Array.isArray(t.attributes.completed_segments)?t.attributes.completed_segments.map(Number):[]),a=this.t("group.order");return l`<div class="map-rooms" role="group" aria-label=${a} @wheel=${xe} @scroll=${$e}
      @pointerdown=${ke} @pointermove=${ze} @pointerup=${N} @pointercancel=${N}>
      <span class="strip-label" title=${a}><ha-icon icon="mdi:sort-numeric-ascending"></ha-icon><span>${a}</span></span>
      ${e.map((c,d)=>{let p=s.has(c.id);return l`<button
          class="chip ${p?"done":""}"
          aria-current=${c.id===r?"true":u}
          title=${`${d+1}. ${c.name}`}
          @click=${()=>this._openRoom(c.id)}
        >
          <span class="order ${p?"check":""}">${p?l`<ha-icon icon="mdi:check"></ha-icon>`:d+1}</span><span>${c.name}</span>
        </button>`})}
    </div>`}_onSheetSwitched(){if(this._sheet===this._shownSheet||(this._shownSheet=this._sheet,!this._sheet))return;let e=this.renderRoot.querySelector(".dialog-content");e&&(e.scrollTop=0);let t=this.renderRoot.querySelector(".dialog-tabs"),n=t?.querySelector('[aria-selected="true"]');if(t&&n){let r=n.offsetLeft-(t.clientWidth-n.offsetWidth)/2;t.scrollTo({left:Math.max(0,r),behavior:"auto"})}}_scrollStripToCurrent(){let e=this.renderRoot.querySelector('.map-rooms .chip[aria-current="true"]'),t=e?.title;if(!e||t===this._stripRoom){e||(this._stripRoom=void 0);return}this._stripRoom=t;let n=e.parentElement,r=window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;n.scrollTo({left:e.offsetLeft-(n.clientWidth-e.offsetWidth)/2,behavior:r?"auto":"smooth"})}_openRoom(e){this.expanded.add(`room-${e}`),this._openSheet("rooms")}_mapExtras(){let e=this.mapCamera;if(!this._extrasCache||this._extrasCache.key!==e){let t=e?.attributes;this._extrasCache={key:e,furniture:ho(t),carpets:go(t),obstacles:fo(t)}}return this._extrasCache}_obstaclePanel(){let e=this._mapExtras().obstacles.find(n=>n.id===this._obstaclePop.key),t=e?l`${e.picture?l`<img class="obstacle-photo" src=${e.picture} alt=${e.type??""} />`:l`<div class="obstacle-photo none"><ha-icon icon="mdi:image-off-outline"></ha-icon></div>`}
          <div class="obstacle-info">
            <strong>${e.type??this.t("obstacle.unknown")}</strong>
            <span class="muted">${[e.room,e.possibility!==void 0?this.t("obstacle.confidence",{n:e.possibility}):""].filter(Boolean).join(" \xB7 ")}</span>
            ${e.ignored?l`<span class="muted">${this.t("obstacle.ignored")}</span>`:u}
          </div>`:u;return this._obstaclePop.render(t,"dialog",e?.type??this.t("obstacle.unknown"))}_roomChips(e){let t=this.rooms.filter(n=>!n.hidden);return this.mode!=="rooms"||!t.length?u:l`<div class=${e} role="group" aria-label=${this.t("mode.rooms")} @wheel=${xe} @scroll=${$e}
      @pointerdown=${ke} @pointermove=${ze} @pointerup=${N} @pointercancel=${N}>
      ${t.map(n=>{let r=this._selected.indexOf(n.id);return l`<button class="chip" aria-pressed=${r>=0?"true":"false"} style="--chip-color:${se(n.id)}" @click=${()=>this._toggleRoom(n.id)}>
          ${r>=0?l`<span class="order">${r+1}</span>`:l`<ha-icon icon=${n.icon||"mdi:home-outline"}></ha-icon>`}<span>${n.name}</span>
        </button>`})}
    </div>`}_floorChip(){let e=this.eid("select.selected_map"),t=this.st(e),n=t?.attributes.options??[];if(!e||!O(t)||n.length<2)return u;let r=this.label(e),s=this.value(e)??t.state,a=`${r}: ${this.fmt(t,s)}`,c=l`<ha-icon icon="mdi:layers-outline"></ha-icon><span class="chip-value">${this.fmt(t,s)}</span>`,d=this.vacuum;if(d&&A.has(d.state))return l`<span class="chip floor" title=${a}>${c}</span>`;if(!S)return l`<label class="chip floor" title=${a}>${c}<ha-icon class="chevron" icon="mdi:menu-down"></ha-icon>
        <select aria-label=${r} .value=${s} @change=${m=>this.setOption(e,m.target.value)}>
          ${n.map(m=>l`<option value=${m} ?selected=${m===s}>${this.fmt(t,m)}</option>`)}
        </select>
      </label>`;let p=this.menuFor===e;return l`<button class="chip floor" aria-haspopup="listbox" aria-expanded=${p?"true":"false"} aria-label=${a} title=${a}
      @click=${m=>this.openMenu(e,m.currentTarget,m.detail===0)}>
      ${c}<ha-icon class="chevron" icon=${p?"mdi:menu-up":"mdi:menu-down"}></ha-icon>
    </button>`}_targetTools(e){let t=this.mode,n=t==="rooms"||t==="zone"||t==="spot",r=this._selected.length||this._zones.length||this._point,s=this._floorChip();if(!n&&!r&&s===u)return u;let a=`${this.t("action.passes")} \xD7${this._repeats}`;return l`<div class=${e}>
      ${s}
      ${n?l`<button class="chip" aria-label=${a} title=${a} @click=${()=>{this._repeats=this._repeats%3+1,this.requestUpdate()}}>
            <ha-icon icon="mdi:repeat"></ha-icon><span>×${this._repeats}</span>
          </button>`:u}
      ${r?l`<button class="chip" aria-label=${this.t("action.clear")} title=${this.t("action.clear")} @click=${()=>this._clearSelection()}>
            <ha-icon icon="mdi:close-circle-outline"></ha-icon><span>${this.t("action.clear")}</span>
          </button>`:u}
    </div>`}_modesBar(){let e=this._modes();if(e.length<2)return u;let t=this.mode;return l`<div class="segmented" role="radiogroup">
        ${e.map(n=>l`<button class="option" role="radio" aria-checked=${t===n?"true":"false"} aria-label=${this.t(`mode.${n}`)} title=${this.t(`mode.${n}`)} @click=${()=>this._setMode(n)}>
          <ha-icon icon=${Zi[n]}></ha-icon><span>${this.t(`mode.${n}`)}</span>
        </button>`)}
      </div>
      ${this._model()?u:this._targetTools("chips")}`}_quick(){let e=Mt.map(n=>this.eid(n)).filter(n=>!!n&&O(this.st(n))),t=this.value(this.eid("switch.customized_cleaning")??"")==="on";return!e.length&&!t?u:l`<div class="quick">
      ${e.map(n=>{let r=this.st(n),s=this.label(n),a=n.startsWith("number.")?zt(this,r,s):kt(this,r,s);return l`<div class="quick-item"><span class="quick-label">${s}</span>${a}</div>`})}
      ${t?l`<button class="chip quick-note" @click=${()=>this._openSheet("rooms")}>
            <ha-icon icon="mdi:tune-vertical"></ha-icon><span>${this.t("rooms.customize")}</span>
          </button>`:u}
    </div>`}_actions(){let e=this.vacuum,t=this._primary(),n=this.res.vacuum,r=b(e),s=r&&A.has(e.state),a=r&&e.state!=="docked"&&e.state!=="returning";return l`<div class="actions">
      <button class="button primary" ?disabled=${!t.run} @click=${()=>t.run?.()}>
        <ha-icon icon=${t.icon}></ha-icon><span>${t.label}</span>
      </button>
      ${s?l`<button class="button icon" aria-label=${this.t("action.stop")} title=${this.t("action.stop")} @click=${()=>this._call("vacuum","stop",{entity_id:n})}>
            <ha-icon icon="mdi:stop"></ha-icon>
          </button>`:u}
      <button class="button icon" ?disabled=${!a} aria-label=${this.t("action.dock")} title=${this.t("action.dock")} @click=${()=>this._call("vacuum","return_to_base",{entity_id:n})}>
        <ha-icon icon="mdi:home-import-outline"></ha-icon>
      </button>
      <button class="button icon" ?disabled=${!r} aria-label=${this.t("action.locate")} title=${this.t("action.locate")} @click=${()=>this._call("vacuum","locate",{entity_id:n})}>
        <ha-icon icon="mdi:bell-ring-outline"></ha-icon>
      </button>
      ${this._hass?.services?.[x]?.vacuum_remote_control_move_step?l`<button class="button icon" ?disabled=${!r} aria-label=${this.t("sheet.remote")} title=${this.t("sheet.remote")} @click=${()=>this._openSheet("remote")}>
            <ha-icon icon="mdi:gamepad-round-outline"></ha-icon>
          </button>`:u}
    </div>`}_menu(){let e=Y.some(r=>{let s=this.st(this.eid(`sensor.${r.key}_left`));return b(s)&&Number(s.state)<=10}),t=jo.some(r=>{let s=this.st(this.eid(r));return b(s)&&!qo.has(s.state)}),n={maintenance:e||this.st(this.eid("binary_sensor.maintenance"))?.state==="on",station:t};return l`<div class="menu">
      ${At.map(r=>l`<button class="menu-item" @click=${()=>this._openSheet(r.name)}>
        ${n[r.name]?l`<span class="dot"></span>`:u}
        <ha-icon icon=${r.icon}></ha-icon><span>${this.t(`sheet.${r.name}`)}</span>
      </button>`)}
    </div>`}_openSheet(e){this._options.close(),e!=="remote"&&this._remoteHalt(!0),this._sheet=e,this.confirming=void 0,this.requestUpdate()}_closeSheet(){this._options.close(),this._remoteHalt(!0),this._sheet=void 0,this.confirming=void 0,this.requestUpdate()}updated(){this._scrollStripToCurrent(),this._onSheetSwitched(),this.renderRoot.querySelectorAll(".map-rooms").forEach(we);let e=this.renderRoot.querySelector("dialog");e&&(this._sheet&&!e.open?e.showModal():!this._sheet&&e.open&&e.close())}_selectMenu(){let e=this.menuFor,t=this.st(e),n=e?this.value(e):void 0,r=t?.attributes.options??[],s=t&&e?r.map(a=>l`<button
          class="menu-option"
          role="option"
          aria-selected=${a===n?"true":"false"}
          @click=${()=>{a!==n&&this.setOption(e,a),this._options.close()}}
        >
          <ha-icon class="menu-check" icon="mdi:check"></ha-icon><span>${this.fmt(t,a)}</span>
        </button>`):u;return this._options.render(s,"listbox",e?this.label(e):"")}_dialog(){let e=this._sheet,t=(()=>{switch(e){case"cleaning":return Po(this);case"rooms":return Oo(this);case"station":return Io(this);case"maintenance":return No(this);case"settings":return Do(this);case"history":return Lo(this);case"remote":return Vo(this);default:return u}})();return l`<dialog
      class=${e&&e!=="remote"?"tabbed":""}
      aria-labelledby="sheet-title"
      @close=${()=>this._sheet&&this._closeSheet()}
      @click=${n=>n.target===n.currentTarget&&Date.now()-this._options.closedAt>300&&this._closeSheet()}
    >
      ${e?l`<div class="dialog-header">
              <h2 class="dialog-title" id="sheet-title">${this.t(`sheet.${e}`)}</h2>
              <button class="icon-button" aria-label=${this.t("sheet.close")} @click=${()=>this._closeSheet()}><ha-icon icon="mdi:close"></ha-icon></button>
            </div>
            ${e==="remote"?u:l`<div class="dialog-tabs" role="tablist">
                  ${At.map(n=>l`<button class="chip" role="tab" aria-selected=${n.name===e?"true":"false"} aria-pressed=${n.name===e?"true":"false"} @click=${()=>this._openSheet(n.name)}>
                    <ha-icon icon=${n.icon}></ha-icon><span>${this.t(`sheet.${n.name}`)}</span>
                  </button>`)}
                </div>`}
            <div class="dialog-content">${t}</div>
            ${this._selectMenu()}`:u}
    </dialog>`}};Ee.styles=[to,Ie];var Qi=["header","alerts","status","map","modes","quick","actions","menu"],Bo={show_path:!0,show_restrictions:!0,show_room_labels:!0,show_furniture:!0,show_obstacles:!0,rotate:0,map_height:0};async function en(){if(customElements.get("ha-form"))return;await(await(await window.loadCardHelpers?.())?.createCardElement({type:"entities",entities:[]}))?.constructor?.getConfigElement?.()}function tn(i){let o=R.map(e=>({value:e,label:w(i,`mode.${e}`)}));return[{name:"device_id",required:!0,selector:{device:{filter:{integration:x}}}},{type:"grid",name:"",schema:[{name:"name",selector:{text:{}}},{name:"icon",selector:{icon:{}}}]},{name:"color",selector:{ui_color:{include_none:!1,include_state:!1}}},{name:"modes",selector:{select:{multiple:!0,mode:"list",options:o}}},{name:"default_mode",selector:{select:{mode:"dropdown",options:o}}},{type:"expandable",name:"",flatten:!0,title:w(i,"editor.map_options"),icon:"mdi:map-outline",schema:[{name:"show_room_labels",selector:{boolean:{}}},{name:"show_path",selector:{boolean:{}}},{name:"show_restrictions",selector:{boolean:{}}},{name:"show_furniture",selector:{boolean:{}}},{name:"show_obstacles",selector:{boolean:{}}},{name:"rotate",selector:{select:{mode:"dropdown",options:["0","90","180","270"].map(e=>({value:e,label:`${e}\xB0`}))}}},{name:"map_height",selector:{number:{min:0,max:1200,step:10,mode:"box",unit_of_measurement:"px"}}}]},{name:"hide",selector:{select:{multiple:!0,mode:"list",options:Qi.map(e=>({value:e,label:w(i,`editor.section.${e}`)}))}}}]}var Ze=class extends HTMLElement{setConfig(o){this._config=o,this._render()}set hass(o){this._hass=o,this._render()}connectedCallback(){en().then(()=>customElements.whenDefined("ha-form")).then(()=>this._render())}_render(){if(!this._hass||!this._config||!customElements.get("ha-form"))return;this._form||(this._form=document.createElement("ha-form"),this._form.addEventListener("value-changed",e=>this._changed(e.detail.value)),this.appendChild(this._form));let o=this._hass;this._form.hass=o,this._form.data={...Bo,modes:R,...this._config,rotate:String(this._config.rotate??0)},this._form.schema=tn(o),this._form.computeLabel=e=>w(o,`editor.${e.name}`)}_changed(o){let e={...o};e.rotate!==void 0&&(e.rotate=Number(e.rotate)||0),e.map_height!==void 0&&(e.map_height=Number(e.map_height)||0),Array.isArray(e.modes)&&R.every(t=>e.modes.includes(t))&&e.modes.length===R.length&&delete e.modes;for(let[t,n]of Object.entries(Bo))e[t]===n&&delete e[t];for(let t of Object.keys(e)){let n=e[t];(n===""||n===void 0||n===null||Array.isArray(n)&&!n.length)&&delete e[t]}this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:e},bubbles:!0,composed:!0}))}};var Xe="dreame-card-rooms-feature",Ge="dreame-card-setting-feature",Je="dreame-card-station-feature",Tt="dreame-card-setting-feature-editor",Ht="dreame-card-station-feature-editor",on=["cleaning_mode","suction_level","cleangenius","cleaning_route","mop_pad_humidity","mop_pressure","water_temperature","washing_mode","drying_time","auto_empty_mode","self_clean_frequency","carpet_cleaning","selected_map"],Pt=z`
  :host {
    display: flex;
    align-items: center;
    gap: var(--ha-space-2, 8px);
    height: var(--feature-height, 42px);
    --accent: var(--feature-color, var(--state-vacuum-active-color, var(--teal-color, #009688)));
    --radius: var(--feature-border-radius, var(--ha-border-radius-lg, 12px));
    font-family: var(--ha-font-family-body, Roboto, Noto, sans-serif);
    color: var(--primary-text-color);
    -webkit-font-smoothing: antialiased;
  }
  button {
    font: inherit;
    color: inherit;
    background: none;
    border: none;
    margin: 0;
    padding: 0;
    cursor: pointer;
  }
  button:disabled {
    cursor: not-allowed;
    color: var(--disabled-text-color, #bdbdbd);
  }
  button:focus-visible {
    outline: 2px solid var(--accent);
    outline-offset: 2px;
  }
  /* Neutral fill of the native features: --disabled-color at 0.2 */
  .tinted {
    position: relative;
    overflow: hidden;
  }
  .tinted::before {
    content: "";
    position: absolute;
    inset: 0;
    border-radius: inherit;
    background: var(--disabled-color, #bdbdbd);
    opacity: 0.2;
    transition: opacity 180ms ease-in-out;
    pointer-events: none;
  }
  .tinted:hover:not(:disabled)::before {
    opacity: 0.3;
  }
  .tinted > * {
    position: relative;
  }
`,D=class extends k{constructor(){super(...arguments);this._resKey=[]}setConfig(e){if(!e)throw new Error("Invalid configuration");this._config=e}get entityId(){return this.context?.entity_id??this.stateObj?.entity_id}get res(){let e=this.hass,t=[e.entities,e.devices,this.entityId];return(!this._res||t.some((n,r)=>n!==this._resKey[r]))&&(this._res=ee(e,{type:"custom:dreame-card",entity:this.entityId}),this._resKey=t),this._res}st(e){return e?this.hass?.states[e]:void 0}eid(e){return this.res.global.get(e)}fmt(e,t){try{return this.hass?.formatEntityState?.(e,t)??t??e.state}catch{return t??e.state}}async call(e,t,n){try{await this.hass?.callService(e,t,n)}catch(r){this.dispatchEvent(new CustomEvent("hass-notification",{detail:{message:w(this.hass,"error.service",{msg:r?.message??String(r)})},bubbles:!0,composed:!0}))}}shouldUpdate(e){if(!this.hass||!this.entityId)return!1;if(e.size!==1||!e.has("hass"))return!0;let t=e.get("hass");if(!t||t.entities!==this.hass.entities||t.locale!==this.hass.locale||t.language!==this.hass.language)return!0;let n=this.res;return[n.vacuum,...n.all].some(r=>!!r&&t.states[r]!==this.hass.states[r])}};D.properties={hass:{attribute:!1},context:{attribute:!1},stateObj:{attribute:!1},_config:{state:!0}};var le=class extends D{constructor(){super(),this._selected=[]}static getStubConfig(){return{type:`custom:${Xe}`}}willUpdate(){let o=this.hass&&this.entityId?Ne(this.st(this.res.vacuum)):void 0;o!==void 0&&(this._floor!==void 0&&o!==this._floor&&(this._selected=[]),this._floor=o)}updated(){we(this.renderRoot.querySelector(".rooms"))}toggle(o){this._selected=this._selected.includes(o)?this._selected.filter(e=>e!==o):[...this._selected,o]}clean(){!this._selected.length||!this.res.vacuum||(this.call(x,"vacuum_clean_segment",{entity_id:this.res.vacuum,segments:this._selected}),this._selected=[])}render(){let o=oe(this.hass,this.res).filter(n=>!n.hidden);if(!o.length)return u;let e=this._selected.length,t=e===1?w(this.hass,"action.clean_room"):e?w(this.hass,"action.clean_rooms",{n:e}):w(this.hass,"hint.rooms");return l`
      <div class="rooms" role="group" aria-label=${w(this.hass,"mode.rooms")} @wheel=${xe} @scroll=${$e}
        @pointerdown=${ke} @pointermove=${ze} @pointerup=${N} @pointercancel=${N}>
        ${o.map(n=>{let r=this._selected.indexOf(n.id);return l`<button class="room tinted ${r>=0?"on":""}" aria-pressed=${r>=0?"true":"false"} @click=${()=>this.toggle(n.id)}>
            ${r>=0?l`<span class="order">${r+1}</span>`:l`<ha-icon icon=${n.icon||"mdi:home-outline"}></ha-icon>`}<span>${n.name}</span>
          </button>`})}
      </div>
      <button class="play" ?disabled=${!e} aria-label=${t} title=${t} @click=${()=>this.clean()}><ha-icon icon="mdi:play"></ha-icon></button>
    `}};le.properties={...D.properties,_selected:{state:!0}},le.styles=[Pt,z`
      .rooms {
        flex: 1;
        min-width: 0;
        height: 100%;
        display: flex;
        gap: var(--ha-space-2, 8px);
        overflow-x: auto;
        scrollbar-width: none;
        overscroll-behavior-x: contain;
        /* Fade only on the sides that hide chips (see scroll.ts) */
        --fade-start: 0px;
        --fade-end: 0px;
        -webkit-mask-image: linear-gradient(to right, transparent 0, #000 var(--fade-start), #000 calc(100% - var(--fade-end)), transparent 100%);
        mask-image: linear-gradient(to right, transparent 0, #000 var(--fade-start), #000 calc(100% - var(--fade-end)), transparent 100%);
      }
      /* Mouse drag (see scroll.ts): no text selection, a closed hand while dragging */
      .rooms {
        user-select: none;
        -webkit-user-select: none;
      }
      .rooms[data-dragging],
      .rooms[data-dragging] * {
        cursor: grabbing;
      }
      .rooms[data-more-start] {
        --fade-start: 32px;
      }
      .rooms[data-more-end] {
        --fade-end: 32px;
      }
      .rooms::-webkit-scrollbar {
        display: none;
      }
      .room {
        flex: none;
        height: 100%;
        display: inline-flex;
        align-items: center;
        gap: 6px;
        padding: 0 12px 0 10px;
        border-radius: var(--radius);
        font-size: var(--ha-font-size-m, 14px);
        font-weight: var(--ha-font-weight-medium, 500);
        white-space: nowrap;
        --mdc-icon-size: 18px;
      }
      .room ha-icon {
        color: var(--secondary-text-color);
      }
      .room.on {
        color: var(--text-primary-color, #fff);
      }
      .room.on::before {
        background: var(--accent);
        opacity: 1;
      }
      .order {
        min-width: 18px;
        height: 18px;
        border-radius: 9px;
        background: var(--text-primary-color, #fff);
        color: var(--accent);
        font-size: var(--ha-font-size-xs, 10px);
        line-height: 18px;
        text-align: center;
      }
      .play {
        flex: none;
        width: 42px;
        height: 100%;
        border-radius: var(--radius);
        display: flex;
        align-items: center;
        justify-content: center;
        background: var(--accent);
        color: var(--text-primary-color, #fff);
        --mdc-icon-size: 22px;
      }
      .play:disabled {
        background: color-mix(in srgb, var(--disabled-color, #bdbdbd) 35%, transparent);
        color: var(--disabled-text-color, #bdbdbd);
      }
    `];var Ae=class extends D{constructor(){super(...arguments);this._menu=new B(this,"select-menu")}static getStubConfig(){return{type:`custom:${Ge}`,setting:"cleaning_mode"}}static getConfigElement(){return document.createElement(Tt)}get entity(){return this.st(this.eid(`select.${this._config?.setting||"cleaning_mode"}`))}render(){let e=this.entity;if(!O(e))return u;let t=te(e,this.res.deviceName),n=e.attributes.options??[],r=this._config?.setting==="selected_map"&&A.has(this.st(this.res.vacuum)?.state??""),s=c=>{c!==e.state&&this.call("select","select_option",{entity_id:e.entity_id,option:c}),this._menu.close()},a=l`<ha-state-icon .hass=${this.hass} .stateObj=${e}></ha-state-icon><span class="name">${t}</span><span class="value">${this.fmt(e)}</span><ha-icon class="chevron" icon="mdi:menu-down"></ha-icon>`;return S?l`
      <button class="select tinted" ?disabled=${r} aria-haspopup="listbox" aria-expanded=${this._menu.key?"true":"false"} aria-label=${`${t}: ${this.fmt(e)}`}
        @click=${c=>this._menu.open(e.entity_id,c.currentTarget,c.detail===0)}>${a}</button>
      ${this._menu.render(n.map(c=>l`<button class="menu-option" role="option" aria-selected=${c===e.state?"true":"false"} @click=${()=>s(c)}>
          <ha-icon class="menu-check" icon="mdi:check"></ha-icon><span>${this.fmt(e,c)}</span>
        </button>`),"listbox",t)}
    `:l`<label class="select tinted">${a}<select aria-label=${t} ?disabled=${r} .value=${e.state} @change=${c=>s(c.target.value)}>
        ${n.map(c=>l`<option value=${c} ?selected=${c===e.state}>${this.fmt(e,c)}</option>`)}
      </select></label>`}};Ae.styles=[Pt,Ie,z`
      :host {
        --card-accent: var(--accent);
      }
      .select {
        position: relative;
        flex: 1;
        min-width: 0;
        height: 100%;
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 0 8px 0 12px;
        border-radius: var(--radius);
        text-align: start;
        --mdc-icon-size: 20px;
      }
      .select ha-state-icon {
        flex: none;
        color: var(--accent);
      }
      .name {
        flex: 1;
        min-width: 0;
        font-size: var(--ha-font-size-s, 12px);
        color: var(--secondary-text-color);
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .value {
        flex: none;
        max-width: 55%;
        font-size: var(--ha-font-size-m, 14px);
        font-weight: var(--ha-font-weight-medium, 500);
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .chevron {
        flex: none;
        color: var(--secondary-text-color);
      }
      .select select {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        opacity: 0;
        font-size: 16px;
        cursor: pointer;
      }
    `];var de=class extends D{static getStubConfig(){return{type:`custom:${Je}`}}static getConfigElement(){return document.createElement(Ht)}get buttons(){let e=(this._config?.actions?.length?this._config.actions.map(t=>`button.${t}`):ce).map(t=>this.st(this.eid(t))).filter(t=>!!t&&t.state!=="unavailable");return this._config?.actions?.length?e:e.slice(0,4)}press(o){this.call("button","press",{entity_id:o.entity_id}),this._pressed=o.entity_id,window.clearTimeout(this._timer),this._timer=window.setTimeout(()=>this._pressed=void 0,1500)}disconnectedCallback(){super.disconnectedCallback(),window.clearTimeout(this._timer)}render(){let o=this.buttons;return!o.length||!b(this.st(this.res.vacuum))?u:l`${o.map(e=>{let t=te(e,this.res.deviceName);return l`<button class="action tinted ${this._pressed===e.entity_id?"pressed":""}" aria-label=${t} title=${t} @click=${()=>this.press(e)}>
        <ha-state-icon .hass=${this.hass} .stateObj=${e}></ha-state-icon>
      </button>`})}`}};de.properties={...D.properties,_pressed:{state:!0}},de.styles=[Pt,z`
      .action {
        flex: 1 1 0;
        min-width: 0;
        height: 100%;
        display: flex;
        align-items: center;
        justify-content: center;
        border-radius: var(--radius);
        --mdc-icon-size: 22px;
      }
      .action.pressed {
        color: var(--text-primary-color, #fff);
      }
      .action.pressed::before {
        background: var(--accent);
        opacity: 1;
      }
    `];var We=class extends HTMLElement{setConfig(o){this._config=o,this.render()}set hass(o){this._hass=o,this.render()}connectedCallback(){customElements.whenDefined("ha-form").then(()=>this.render())}render(){!this._hass||!this._config||!customElements.get("ha-form")||(this._form||(this._form=document.createElement("ha-form"),this._form.addEventListener("value-changed",o=>{let e={...this._config,...o.detail.value};this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:e},bubbles:!0,composed:!0}))}),this.appendChild(this._form)),this._form.hass=this._hass,this._form.data={setting:"cleaning_mode",...this._config},this._form.schema=[{name:"setting",required:!0,selector:{select:{mode:"dropdown",options:on.map(o=>({value:o,label:Q(o)}))}}}],this._form.computeLabel=()=>w(this._hass,"editor.setting"))}},Ye=class extends HTMLElement{constructor(){super(...arguments);this._optionsKey=[]}setConfig(e){this._config=e,this.render()}set hass(e){this._hass=e,this.render()}set context(e){this._context=e,this.render()}set stateObj(e){this._stateObj=e,this.render()}connectedCallback(){customElements.whenDefined("ha-form").then(()=>this.render())}get entityId(){return this._context?.entity_id??this._stateObj?.entity_id}get stationOptions(){let e=this._hass,t=[e.entities,e.devices,e.language,this.entityId];if(!this._options||t.some((n,r)=>n!==this._optionsKey[r])){let n=ee(e,{type:"custom:dreame-card",entity:this.entityId}),r=[];for(let s of ce){let a=e.states[n.global.get(s)??""];a&&r.push({value:s.slice(7),label:te(a,n.deviceName)})}this._options=r.length?r:ce.map(s=>({value:s.slice(7),label:Q(s.slice(7))})),this._optionsKey=t}return this._options}render(){if(!this._hass||!this._config||!customElements.get("ha-form"))return;this._form||(this._form=document.createElement("ha-form"),this._form.addEventListener("value-changed",n=>this.changed(n.detail.value?.actions)),this.appendChild(this._form));let e=this._config.actions??[],t=[...this.stationOptions];for(let n of e)t.some(r=>r.value===n)||t.push({value:n,label:Q(n)});this._form.hass=this._hass,this._form.data={actions:e},this._form.schema=[{name:"actions",selector:{select:{multiple:!0,mode:"list",options:t}}}],this._form.computeLabel=()=>w(this._hass,"editor.station_actions"),this._form.computeHelper=()=>w(this._hass,"editor.station_actions_helper")}changed(e){let t={...this._config},n=Array.isArray(e)?e.map(String):[];if(n.length){let r=[...this.stationOptions.map(s=>s.value),...this._config?.actions??[]];t.actions=n.sort((s,a)=>r.indexOf(s)-r.indexOf(a))}else delete t.actions;this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:t},bubbles:!0,composed:!0}))}};function Zo(i,o){let e=typeof i?.entity_id=="string"?i.entity_id:o?.entity_id;if(typeof e!="string"||!e.startsWith("vacuum."))return!1;let t=i?.entities?.[e]?.platform;return t===void 0||t===x}var nn="dreame-card-map";function Wo(){let i=window.customElements,o=[[nn,re],[Ct,Ze],[Xe,le],[Ge,Ae],[Tt,We],[Je,de],[Ht,Ye],[Be,Ee]];for(let[e,t]of o)i.get(e)||i.define(e,t)}window.customElements.get("home-assistant")||window.customElements.get("hc-main")?Wo():Promise.race([window.customElements.whenDefined("home-assistant"),window.customElements.whenDefined("hc-main"),new Promise(i=>setTimeout(i,3e4))]).then(Wo);var L=window;L.customCards=L.customCards||[];L.customCards.some(i=>i.type===Be)||L.customCards.push({type:Be,name:"Dreame Card",description:"Map, cleaning, station and maintenance of Dreame robots (dreame-vacuum integration).",preview:!0,documentationURL:"https://github.com/fabioscarparo/dreame-vacuum-card"});L.customCardFeatures=L.customCardFeatures||[];for(let i of[{type:Xe,name:"Dreame Card rooms",configurable:!1},{type:Ge,name:"Dreame Card setting",configurable:!0},{type:Je,name:"Dreame Card station",configurable:!0}])L.customCardFeatures.some(o=>o.type===i.type)||L.customCardFeatures.push({...i,supported:Zo});console.info(`%c DREAME-CARD %c ${Ke} `,"color: #fff; background: #009688; font-weight: 500","");
