function Qh(e,t){for(var n=0;n<t.length;n++){const r=t[n];if(typeof r!="string"&&!Array.isArray(r)){for(const s in r)if(s!=="default"&&!(s in e)){const i=Object.getOwnPropertyDescriptor(r,s);i&&Object.defineProperty(e,s,i.get?i:{enumerable:!0,get:()=>r[s]})}}}return Object.freeze(Object.defineProperty(e,Symbol.toStringTag,{value:"Module"}))}(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))r(s);new MutationObserver(s=>{for(const i of s)if(i.type==="childList")for(const a of i.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&r(a)}).observe(document,{childList:!0,subtree:!0});function n(s){const i={};return s.integrity&&(i.integrity=s.integrity),s.referrerPolicy&&(i.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?i.credentials="include":s.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function r(s){if(s.ep)return;s.ep=!0;const i=n(s);fetch(s.href,i)}})();var lf=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};function ju(e){return e&&e.__esModule&&Object.prototype.hasOwnProperty.call(e,"default")?e.default:e}var Gh={exports:{}},xa={},Yh={exports:{}},H={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var bi=Symbol.for("react.element"),kx=Symbol.for("react.portal"),jx=Symbol.for("react.fragment"),Nx=Symbol.for("react.strict_mode"),_x=Symbol.for("react.profiler"),Sx=Symbol.for("react.provider"),Ex=Symbol.for("react.context"),Cx=Symbol.for("react.forward_ref"),Rx=Symbol.for("react.suspense"),zx=Symbol.for("react.memo"),Tx=Symbol.for("react.lazy"),cf=Symbol.iterator;function Ox(e){return e===null||typeof e!="object"?null:(e=cf&&e[cf]||e["@@iterator"],typeof e=="function"?e:null)}var Xh={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Jh=Object.assign,Zh={};function Xr(e,t,n){this.props=e,this.context=t,this.refs=Zh,this.updater=n||Xh}Xr.prototype.isReactComponent={};Xr.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};Xr.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function em(){}em.prototype=Xr.prototype;function Nu(e,t,n){this.props=e,this.context=t,this.refs=Zh,this.updater=n||Xh}var _u=Nu.prototype=new em;_u.constructor=Nu;Jh(_u,Xr.prototype);_u.isPureReactComponent=!0;var uf=Array.isArray,tm=Object.prototype.hasOwnProperty,Su={current:null},nm={key:!0,ref:!0,__self:!0,__source:!0};function rm(e,t,n){var r,s={},i=null,a=null;if(t!=null)for(r in t.ref!==void 0&&(a=t.ref),t.key!==void 0&&(i=""+t.key),t)tm.call(t,r)&&!nm.hasOwnProperty(r)&&(s[r]=t[r]);var l=arguments.length-2;if(l===1)s.children=n;else if(1<l){for(var c=Array(l),u=0;u<l;u++)c[u]=arguments[u+2];s.children=c}if(e&&e.defaultProps)for(r in l=e.defaultProps,l)s[r]===void 0&&(s[r]=l[r]);return{$$typeof:bi,type:e,key:i,ref:a,props:s,_owner:Su.current}}function Px(e,t){return{$$typeof:bi,type:e.type,key:t,ref:e.ref,props:e.props,_owner:e._owner}}function Eu(e){return typeof e=="object"&&e!==null&&e.$$typeof===bi}function Ax(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(n){return t[n]})}var df=/\/+/g;function nl(e,t){return typeof e=="object"&&e!==null&&e.key!=null?Ax(""+e.key):t.toString(36)}function uo(e,t,n,r,s){var i=typeof e;(i==="undefined"||i==="boolean")&&(e=null);var a=!1;if(e===null)a=!0;else switch(i){case"string":case"number":a=!0;break;case"object":switch(e.$$typeof){case bi:case kx:a=!0}}if(a)return a=e,s=s(a),e=r===""?"."+nl(a,0):r,uf(s)?(n="",e!=null&&(n=e.replace(df,"$&/")+"/"),uo(s,t,n,"",function(u){return u})):s!=null&&(Eu(s)&&(s=Px(s,n+(!s.key||a&&a.key===s.key?"":(""+s.key).replace(df,"$&/")+"/")+e)),t.push(s)),1;if(a=0,r=r===""?".":r+":",uf(e))for(var l=0;l<e.length;l++){i=e[l];var c=r+nl(i,l);a+=uo(i,t,n,c,s)}else if(c=Ox(e),typeof c=="function")for(e=c.call(e),l=0;!(i=e.next()).done;)i=i.value,c=r+nl(i,l++),a+=uo(i,t,n,c,s);else if(i==="object")throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.");return a}function Ui(e,t,n){if(e==null)return e;var r=[],s=0;return uo(e,r,"","",function(i){return t.call(n,i,s++)}),r}function Ix(e){if(e._status===-1){var t=e._result;t=t(),t.then(function(n){(e._status===0||e._status===-1)&&(e._status=1,e._result=n)},function(n){(e._status===0||e._status===-1)&&(e._status=2,e._result=n)}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var Ae={current:null},fo={transition:null},Lx={ReactCurrentDispatcher:Ae,ReactCurrentBatchConfig:fo,ReactCurrentOwner:Su};function sm(){throw Error("act(...) is not supported in production builds of React.")}H.Children={map:Ui,forEach:function(e,t,n){Ui(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return Ui(e,function(){t++}),t},toArray:function(e){return Ui(e,function(t){return t})||[]},only:function(e){if(!Eu(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};H.Component=Xr;H.Fragment=jx;H.Profiler=_x;H.PureComponent=Nu;H.StrictMode=Nx;H.Suspense=Rx;H.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Lx;H.act=sm;H.cloneElement=function(e,t,n){if(e==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+e+".");var r=Jh({},e.props),s=e.key,i=e.ref,a=e._owner;if(t!=null){if(t.ref!==void 0&&(i=t.ref,a=Su.current),t.key!==void 0&&(s=""+t.key),e.type&&e.type.defaultProps)var l=e.type.defaultProps;for(c in t)tm.call(t,c)&&!nm.hasOwnProperty(c)&&(r[c]=t[c]===void 0&&l!==void 0?l[c]:t[c])}var c=arguments.length-2;if(c===1)r.children=n;else if(1<c){l=Array(c);for(var u=0;u<c;u++)l[u]=arguments[u+2];r.children=l}return{$$typeof:bi,type:e.type,key:s,ref:i,props:r,_owner:a}};H.createContext=function(e){return e={$$typeof:Ex,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},e.Provider={$$typeof:Sx,_context:e},e.Consumer=e};H.createElement=rm;H.createFactory=function(e){var t=rm.bind(null,e);return t.type=e,t};H.createRef=function(){return{current:null}};H.forwardRef=function(e){return{$$typeof:Cx,render:e}};H.isValidElement=Eu;H.lazy=function(e){return{$$typeof:Tx,_payload:{_status:-1,_result:e},_init:Ix}};H.memo=function(e,t){return{$$typeof:zx,type:e,compare:t===void 0?null:t}};H.startTransition=function(e){var t=fo.transition;fo.transition={};try{e()}finally{fo.transition=t}};H.unstable_act=sm;H.useCallback=function(e,t){return Ae.current.useCallback(e,t)};H.useContext=function(e){return Ae.current.useContext(e)};H.useDebugValue=function(){};H.useDeferredValue=function(e){return Ae.current.useDeferredValue(e)};H.useEffect=function(e,t){return Ae.current.useEffect(e,t)};H.useId=function(){return Ae.current.useId()};H.useImperativeHandle=function(e,t,n){return Ae.current.useImperativeHandle(e,t,n)};H.useInsertionEffect=function(e,t){return Ae.current.useInsertionEffect(e,t)};H.useLayoutEffect=function(e,t){return Ae.current.useLayoutEffect(e,t)};H.useMemo=function(e,t){return Ae.current.useMemo(e,t)};H.useReducer=function(e,t,n){return Ae.current.useReducer(e,t,n)};H.useRef=function(e){return Ae.current.useRef(e)};H.useState=function(e){return Ae.current.useState(e)};H.useSyncExternalStore=function(e,t,n){return Ae.current.useSyncExternalStore(e,t,n)};H.useTransition=function(){return Ae.current.useTransition()};H.version="18.3.1";Yh.exports=H;var b=Yh.exports;const S=ju(b),Mx=Qh({__proto__:null,default:S},[b]);/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var $x=b,Dx=Symbol.for("react.element"),Fx=Symbol.for("react.fragment"),Ux=Object.prototype.hasOwnProperty,Bx=$x.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,Wx={key:!0,ref:!0,__self:!0,__source:!0};function im(e,t,n){var r,s={},i=null,a=null;n!==void 0&&(i=""+n),t.key!==void 0&&(i=""+t.key),t.ref!==void 0&&(a=t.ref);for(r in t)Ux.call(t,r)&&!Wx.hasOwnProperty(r)&&(s[r]=t[r]);if(e&&e.defaultProps)for(r in t=e.defaultProps,t)s[r]===void 0&&(s[r]=t[r]);return{$$typeof:Dx,type:e,key:i,ref:a,props:s,_owner:Bx.current}}xa.Fragment=Fx;xa.jsx=im;xa.jsxs=im;Gh.exports=xa;var o=Gh.exports,om={exports:{}},et={},am={exports:{}},lm={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(e){function t(A,$){var F=A.length;A.push($);e:for(;0<F;){var Y=F-1>>>1,oe=A[Y];if(0<s(oe,$))A[Y]=$,A[F]=oe,F=Y;else break e}}function n(A){return A.length===0?null:A[0]}function r(A){if(A.length===0)return null;var $=A[0],F=A.pop();if(F!==$){A[0]=F;e:for(var Y=0,oe=A.length,nt=oe>>>1;Y<nt;){var zn=2*(Y+1)-1,tl=A[zn],Tn=zn+1,Fi=A[Tn];if(0>s(tl,F))Tn<oe&&0>s(Fi,tl)?(A[Y]=Fi,A[Tn]=F,Y=Tn):(A[Y]=tl,A[zn]=F,Y=zn);else if(Tn<oe&&0>s(Fi,F))A[Y]=Fi,A[Tn]=F,Y=Tn;else break e}}return $}function s(A,$){var F=A.sortIndex-$.sortIndex;return F!==0?F:A.id-$.id}if(typeof performance=="object"&&typeof performance.now=="function"){var i=performance;e.unstable_now=function(){return i.now()}}else{var a=Date,l=a.now();e.unstable_now=function(){return a.now()-l}}var c=[],u=[],d=1,f=null,g=3,y=!1,h=!1,w=!1,k=typeof setTimeout=="function"?setTimeout:null,v=typeof clearTimeout=="function"?clearTimeout:null,x=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function m(A){for(var $=n(u);$!==null;){if($.callback===null)r(u);else if($.startTime<=A)r(u),$.sortIndex=$.expirationTime,t(c,$);else break;$=n(u)}}function p(A){if(w=!1,m(A),!h)if(n(c)!==null)h=!0,fe(j);else{var $=n(u);$!==null&&Ut(p,$.startTime-A)}}function j(A,$){h=!1,w&&(w=!1,v(C),C=-1),y=!0;var F=g;try{for(m($),f=n(c);f!==null&&(!(f.expirationTime>$)||A&&!B());){var Y=f.callback;if(typeof Y=="function"){f.callback=null,g=f.priorityLevel;var oe=Y(f.expirationTime<=$);$=e.unstable_now(),typeof oe=="function"?f.callback=oe:f===n(c)&&r(c),m($)}else r(c);f=n(c)}if(f!==null)var nt=!0;else{var zn=n(u);zn!==null&&Ut(p,zn.startTime-$),nt=!1}return nt}finally{f=null,g=F,y=!1}}var N=!1,_=null,C=-1,I=5,z=-1;function B(){return!(e.unstable_now()-z<I)}function O(){if(_!==null){var A=e.unstable_now();z=A;var $=!0;try{$=_(!0,A)}finally{$?P():(N=!1,_=null)}}else N=!1}var P;if(typeof x=="function")P=function(){x(O)};else if(typeof MessageChannel<"u"){var V=new MessageChannel,de=V.port2;V.port1.onmessage=O,P=function(){de.postMessage(null)}}else P=function(){k(O,0)};function fe(A){_=A,N||(N=!0,P())}function Ut(A,$){C=k(function(){A(e.unstable_now())},$)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(A){A.callback=null},e.unstable_continueExecution=function(){h||y||(h=!0,fe(j))},e.unstable_forceFrameRate=function(A){0>A||125<A?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):I=0<A?Math.floor(1e3/A):5},e.unstable_getCurrentPriorityLevel=function(){return g},e.unstable_getFirstCallbackNode=function(){return n(c)},e.unstable_next=function(A){switch(g){case 1:case 2:case 3:var $=3;break;default:$=g}var F=g;g=$;try{return A()}finally{g=F}},e.unstable_pauseExecution=function(){},e.unstable_requestPaint=function(){},e.unstable_runWithPriority=function(A,$){switch(A){case 1:case 2:case 3:case 4:case 5:break;default:A=3}var F=g;g=A;try{return $()}finally{g=F}},e.unstable_scheduleCallback=function(A,$,F){var Y=e.unstable_now();switch(typeof F=="object"&&F!==null?(F=F.delay,F=typeof F=="number"&&0<F?Y+F:Y):F=Y,A){case 1:var oe=-1;break;case 2:oe=250;break;case 5:oe=1073741823;break;case 4:oe=1e4;break;default:oe=5e3}return oe=F+oe,A={id:d++,callback:$,priorityLevel:A,startTime:F,expirationTime:oe,sortIndex:-1},F>Y?(A.sortIndex=F,t(u,A),n(c)===null&&A===n(u)&&(w?(v(C),C=-1):w=!0,Ut(p,F-Y))):(A.sortIndex=oe,t(c,A),h||y||(h=!0,fe(j))),A},e.unstable_shouldYield=B,e.unstable_wrapCallback=function(A){var $=g;return function(){var F=g;g=$;try{return A.apply(this,arguments)}finally{g=F}}}})(lm);am.exports=lm;var Vx=am.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Hx=b,Ze=Vx;function R(e){for(var t="https://reactjs.org/docs/error-decoder.html?invariant="+e,n=1;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var cm=new Set,Us={};function rr(e,t){Lr(e,t),Lr(e+"Capture",t)}function Lr(e,t){for(Us[e]=t,e=0;e<t.length;e++)cm.add(t[e])}var Xt=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Zl=Object.prototype.hasOwnProperty,qx=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,ff={},pf={};function Kx(e){return Zl.call(pf,e)?!0:Zl.call(ff,e)?!1:qx.test(e)?pf[e]=!0:(ff[e]=!0,!1)}function Qx(e,t,n,r){if(n!==null&&n.type===0)return!1;switch(typeof t){case"function":case"symbol":return!0;case"boolean":return r?!1:n!==null?!n.acceptsBooleans:(e=e.toLowerCase().slice(0,5),e!=="data-"&&e!=="aria-");default:return!1}}function Gx(e,t,n,r){if(t===null||typeof t>"u"||Qx(e,t,n,r))return!0;if(r)return!1;if(n!==null)switch(n.type){case 3:return!t;case 4:return t===!1;case 5:return isNaN(t);case 6:return isNaN(t)||1>t}return!1}function Ie(e,t,n,r,s,i,a){this.acceptsBooleans=t===2||t===3||t===4,this.attributeName=r,this.attributeNamespace=s,this.mustUseProperty=n,this.propertyName=e,this.type=t,this.sanitizeURL=i,this.removeEmptyString=a}var Se={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){Se[e]=new Ie(e,0,!1,e,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var t=e[0];Se[t]=new Ie(t,1,!1,e[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(e){Se[e]=new Ie(e,2,!1,e.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){Se[e]=new Ie(e,2,!1,e,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){Se[e]=new Ie(e,3,!1,e.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(e){Se[e]=new Ie(e,3,!0,e,null,!1,!1)});["capture","download"].forEach(function(e){Se[e]=new Ie(e,4,!1,e,null,!1,!1)});["cols","rows","size","span"].forEach(function(e){Se[e]=new Ie(e,6,!1,e,null,!1,!1)});["rowSpan","start"].forEach(function(e){Se[e]=new Ie(e,5,!1,e.toLowerCase(),null,!1,!1)});var Cu=/[\-:]([a-z])/g;function Ru(e){return e[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var t=e.replace(Cu,Ru);Se[t]=new Ie(t,1,!1,e,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var t=e.replace(Cu,Ru);Se[t]=new Ie(t,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(e){var t=e.replace(Cu,Ru);Se[t]=new Ie(t,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(e){Se[e]=new Ie(e,1,!1,e.toLowerCase(),null,!1,!1)});Se.xlinkHref=new Ie("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(e){Se[e]=new Ie(e,1,!1,e.toLowerCase(),null,!0,!0)});function zu(e,t,n,r){var s=Se.hasOwnProperty(t)?Se[t]:null;(s!==null?s.type!==0:r||!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")&&(Gx(t,n,s,r)&&(n=null),r||s===null?Kx(t)&&(n===null?e.removeAttribute(t):e.setAttribute(t,""+n)):s.mustUseProperty?e[s.propertyName]=n===null?s.type===3?!1:"":n:(t=s.attributeName,r=s.attributeNamespace,n===null?e.removeAttribute(t):(s=s.type,n=s===3||s===4&&n===!0?"":""+n,r?e.setAttributeNS(r,t,n):e.setAttribute(t,n))))}var tn=Hx.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,Bi=Symbol.for("react.element"),hr=Symbol.for("react.portal"),mr=Symbol.for("react.fragment"),Tu=Symbol.for("react.strict_mode"),ec=Symbol.for("react.profiler"),um=Symbol.for("react.provider"),dm=Symbol.for("react.context"),Ou=Symbol.for("react.forward_ref"),tc=Symbol.for("react.suspense"),nc=Symbol.for("react.suspense_list"),Pu=Symbol.for("react.memo"),on=Symbol.for("react.lazy"),fm=Symbol.for("react.offscreen"),hf=Symbol.iterator;function is(e){return e===null||typeof e!="object"?null:(e=hf&&e[hf]||e["@@iterator"],typeof e=="function"?e:null)}var ie=Object.assign,rl;function js(e){if(rl===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);rl=t&&t[1]||""}return`
`+rl+e}var sl=!1;function il(e,t){if(!e||sl)return"";sl=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(t)if(t=function(){throw Error()},Object.defineProperty(t.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(t,[])}catch(u){var r=u}Reflect.construct(e,[],t)}else{try{t.call()}catch(u){r=u}e.call(t.prototype)}else{try{throw Error()}catch(u){r=u}e()}}catch(u){if(u&&r&&typeof u.stack=="string"){for(var s=u.stack.split(`
`),i=r.stack.split(`
`),a=s.length-1,l=i.length-1;1<=a&&0<=l&&s[a]!==i[l];)l--;for(;1<=a&&0<=l;a--,l--)if(s[a]!==i[l]){if(a!==1||l!==1)do if(a--,l--,0>l||s[a]!==i[l]){var c=`
`+s[a].replace(" at new "," at ");return e.displayName&&c.includes("<anonymous>")&&(c=c.replace("<anonymous>",e.displayName)),c}while(1<=a&&0<=l);break}}}finally{sl=!1,Error.prepareStackTrace=n}return(e=e?e.displayName||e.name:"")?js(e):""}function Yx(e){switch(e.tag){case 5:return js(e.type);case 16:return js("Lazy");case 13:return js("Suspense");case 19:return js("SuspenseList");case 0:case 2:case 15:return e=il(e.type,!1),e;case 11:return e=il(e.type.render,!1),e;case 1:return e=il(e.type,!0),e;default:return""}}function rc(e){if(e==null)return null;if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case mr:return"Fragment";case hr:return"Portal";case ec:return"Profiler";case Tu:return"StrictMode";case tc:return"Suspense";case nc:return"SuspenseList"}if(typeof e=="object")switch(e.$$typeof){case dm:return(e.displayName||"Context")+".Consumer";case um:return(e._context.displayName||"Context")+".Provider";case Ou:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case Pu:return t=e.displayName||null,t!==null?t:rc(e.type)||"Memo";case on:t=e._payload,e=e._init;try{return rc(e(t))}catch{}}return null}function Xx(e){var t=e.type;switch(e.tag){case 24:return"Cache";case 9:return(t.displayName||"Context")+".Consumer";case 10:return(t._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=t.render,e=e.displayName||e.name||"",t.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return t;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return rc(t);case 8:return t===Tu?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t}return null}function Nn(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function pm(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function Jx(e){var t=pm(e)?"checked":"value",n=Object.getOwnPropertyDescriptor(e.constructor.prototype,t),r=""+e[t];if(!e.hasOwnProperty(t)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var s=n.get,i=n.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return s.call(this)},set:function(a){r=""+a,i.call(this,a)}}),Object.defineProperty(e,t,{enumerable:n.enumerable}),{getValue:function(){return r},setValue:function(a){r=""+a},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function Wi(e){e._valueTracker||(e._valueTracker=Jx(e))}function hm(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r="";return e&&(r=pm(e)?e.checked?"true":"false":e.value),e=r,e!==n?(t.setValue(e),!0):!1}function Ro(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function sc(e,t){var n=t.checked;return ie({},t,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??e._wrapperState.initialChecked})}function mf(e,t){var n=t.defaultValue==null?"":t.defaultValue,r=t.checked!=null?t.checked:t.defaultChecked;n=Nn(t.value!=null?t.value:n),e._wrapperState={initialChecked:r,initialValue:n,controlled:t.type==="checkbox"||t.type==="radio"?t.checked!=null:t.value!=null}}function mm(e,t){t=t.checked,t!=null&&zu(e,"checked",t,!1)}function ic(e,t){mm(e,t);var n=Nn(t.value),r=t.type;if(n!=null)r==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+n):e.value!==""+n&&(e.value=""+n);else if(r==="submit"||r==="reset"){e.removeAttribute("value");return}t.hasOwnProperty("value")?oc(e,t.type,n):t.hasOwnProperty("defaultValue")&&oc(e,t.type,Nn(t.defaultValue)),t.checked==null&&t.defaultChecked!=null&&(e.defaultChecked=!!t.defaultChecked)}function gf(e,t,n){if(t.hasOwnProperty("value")||t.hasOwnProperty("defaultValue")){var r=t.type;if(!(r!=="submit"&&r!=="reset"||t.value!==void 0&&t.value!==null))return;t=""+e._wrapperState.initialValue,n||t===e.value||(e.value=t),e.defaultValue=t}n=e.name,n!==""&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,n!==""&&(e.name=n)}function oc(e,t,n){(t!=="number"||Ro(e.ownerDocument)!==e)&&(n==null?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+n&&(e.defaultValue=""+n))}var Ns=Array.isArray;function Er(e,t,n,r){if(e=e.options,t){t={};for(var s=0;s<n.length;s++)t["$"+n[s]]=!0;for(n=0;n<e.length;n++)s=t.hasOwnProperty("$"+e[n].value),e[n].selected!==s&&(e[n].selected=s),s&&r&&(e[n].defaultSelected=!0)}else{for(n=""+Nn(n),t=null,s=0;s<e.length;s++){if(e[s].value===n){e[s].selected=!0,r&&(e[s].defaultSelected=!0);return}t!==null||e[s].disabled||(t=e[s])}t!==null&&(t.selected=!0)}}function ac(e,t){if(t.dangerouslySetInnerHTML!=null)throw Error(R(91));return ie({},t,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function vf(e,t){var n=t.value;if(n==null){if(n=t.children,t=t.defaultValue,n!=null){if(t!=null)throw Error(R(92));if(Ns(n)){if(1<n.length)throw Error(R(93));n=n[0]}t=n}t==null&&(t=""),n=t}e._wrapperState={initialValue:Nn(n)}}function gm(e,t){var n=Nn(t.value),r=Nn(t.defaultValue);n!=null&&(n=""+n,n!==e.value&&(e.value=n),t.defaultValue==null&&e.defaultValue!==n&&(e.defaultValue=n)),r!=null&&(e.defaultValue=""+r)}function xf(e){var t=e.textContent;t===e._wrapperState.initialValue&&t!==""&&t!==null&&(e.value=t)}function vm(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function lc(e,t){return e==null||e==="http://www.w3.org/1999/xhtml"?vm(t):e==="http://www.w3.org/2000/svg"&&t==="foreignObject"?"http://www.w3.org/1999/xhtml":e}var Vi,xm=function(e){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(t,n,r,s){MSApp.execUnsafeLocalFunction(function(){return e(t,n,r,s)})}:e}(function(e,t){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=t;else{for(Vi=Vi||document.createElement("div"),Vi.innerHTML="<svg>"+t.valueOf().toString()+"</svg>",t=Vi.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;t.firstChild;)e.appendChild(t.firstChild)}});function Bs(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var Cs={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Zx=["Webkit","ms","Moz","O"];Object.keys(Cs).forEach(function(e){Zx.forEach(function(t){t=t+e.charAt(0).toUpperCase()+e.substring(1),Cs[t]=Cs[e]})});function ym(e,t,n){return t==null||typeof t=="boolean"||t===""?"":n||typeof t!="number"||t===0||Cs.hasOwnProperty(e)&&Cs[e]?(""+t).trim():t+"px"}function bm(e,t){e=e.style;for(var n in t)if(t.hasOwnProperty(n)){var r=n.indexOf("--")===0,s=ym(n,t[n],r);n==="float"&&(n="cssFloat"),r?e.setProperty(n,s):e[n]=s}}var e1=ie({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function cc(e,t){if(t){if(e1[e]&&(t.children!=null||t.dangerouslySetInnerHTML!=null))throw Error(R(137,e));if(t.dangerouslySetInnerHTML!=null){if(t.children!=null)throw Error(R(60));if(typeof t.dangerouslySetInnerHTML!="object"||!("__html"in t.dangerouslySetInnerHTML))throw Error(R(61))}if(t.style!=null&&typeof t.style!="object")throw Error(R(62))}}function uc(e,t){if(e.indexOf("-")===-1)return typeof t.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var dc=null;function Au(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var fc=null,Cr=null,Rr=null;function yf(e){if(e=ji(e)){if(typeof fc!="function")throw Error(R(280));var t=e.stateNode;t&&(t=ja(t),fc(e.stateNode,e.type,t))}}function wm(e){Cr?Rr?Rr.push(e):Rr=[e]:Cr=e}function km(){if(Cr){var e=Cr,t=Rr;if(Rr=Cr=null,yf(e),t)for(e=0;e<t.length;e++)yf(t[e])}}function jm(e,t){return e(t)}function Nm(){}var ol=!1;function _m(e,t,n){if(ol)return e(t,n);ol=!0;try{return jm(e,t,n)}finally{ol=!1,(Cr!==null||Rr!==null)&&(Nm(),km())}}function Ws(e,t){var n=e.stateNode;if(n===null)return null;var r=ja(n);if(r===null)return null;n=r[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(e=e.type,r=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!r;break e;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(R(231,t,typeof n));return n}var pc=!1;if(Xt)try{var os={};Object.defineProperty(os,"passive",{get:function(){pc=!0}}),window.addEventListener("test",os,os),window.removeEventListener("test",os,os)}catch{pc=!1}function t1(e,t,n,r,s,i,a,l,c){var u=Array.prototype.slice.call(arguments,3);try{t.apply(n,u)}catch(d){this.onError(d)}}var Rs=!1,zo=null,To=!1,hc=null,n1={onError:function(e){Rs=!0,zo=e}};function r1(e,t,n,r,s,i,a,l,c){Rs=!1,zo=null,t1.apply(n1,arguments)}function s1(e,t,n,r,s,i,a,l,c){if(r1.apply(this,arguments),Rs){if(Rs){var u=zo;Rs=!1,zo=null}else throw Error(R(198));To||(To=!0,hc=u)}}function sr(e){var t=e,n=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,t.flags&4098&&(n=t.return),e=t.return;while(e)}return t.tag===3?n:null}function Sm(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function bf(e){if(sr(e)!==e)throw Error(R(188))}function i1(e){var t=e.alternate;if(!t){if(t=sr(e),t===null)throw Error(R(188));return t!==e?null:e}for(var n=e,r=t;;){var s=n.return;if(s===null)break;var i=s.alternate;if(i===null){if(r=s.return,r!==null){n=r;continue}break}if(s.child===i.child){for(i=s.child;i;){if(i===n)return bf(s),e;if(i===r)return bf(s),t;i=i.sibling}throw Error(R(188))}if(n.return!==r.return)n=s,r=i;else{for(var a=!1,l=s.child;l;){if(l===n){a=!0,n=s,r=i;break}if(l===r){a=!0,r=s,n=i;break}l=l.sibling}if(!a){for(l=i.child;l;){if(l===n){a=!0,n=i,r=s;break}if(l===r){a=!0,r=i,n=s;break}l=l.sibling}if(!a)throw Error(R(189))}}if(n.alternate!==r)throw Error(R(190))}if(n.tag!==3)throw Error(R(188));return n.stateNode.current===n?e:t}function Em(e){return e=i1(e),e!==null?Cm(e):null}function Cm(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var t=Cm(e);if(t!==null)return t;e=e.sibling}return null}var Rm=Ze.unstable_scheduleCallback,wf=Ze.unstable_cancelCallback,o1=Ze.unstable_shouldYield,a1=Ze.unstable_requestPaint,ce=Ze.unstable_now,l1=Ze.unstable_getCurrentPriorityLevel,Iu=Ze.unstable_ImmediatePriority,zm=Ze.unstable_UserBlockingPriority,Oo=Ze.unstable_NormalPriority,c1=Ze.unstable_LowPriority,Tm=Ze.unstable_IdlePriority,ya=null,At=null;function u1(e){if(At&&typeof At.onCommitFiberRoot=="function")try{At.onCommitFiberRoot(ya,e,void 0,(e.current.flags&128)===128)}catch{}}var kt=Math.clz32?Math.clz32:p1,d1=Math.log,f1=Math.LN2;function p1(e){return e>>>=0,e===0?32:31-(d1(e)/f1|0)|0}var Hi=64,qi=4194304;function _s(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function Po(e,t){var n=e.pendingLanes;if(n===0)return 0;var r=0,s=e.suspendedLanes,i=e.pingedLanes,a=n&268435455;if(a!==0){var l=a&~s;l!==0?r=_s(l):(i&=a,i!==0&&(r=_s(i)))}else a=n&~s,a!==0?r=_s(a):i!==0&&(r=_s(i));if(r===0)return 0;if(t!==0&&t!==r&&!(t&s)&&(s=r&-r,i=t&-t,s>=i||s===16&&(i&4194240)!==0))return t;if(r&4&&(r|=n&16),t=e.entangledLanes,t!==0)for(e=e.entanglements,t&=r;0<t;)n=31-kt(t),s=1<<n,r|=e[n],t&=~s;return r}function h1(e,t){switch(e){case 1:case 2:case 4:return t+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function m1(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,s=e.expirationTimes,i=e.pendingLanes;0<i;){var a=31-kt(i),l=1<<a,c=s[a];c===-1?(!(l&n)||l&r)&&(s[a]=h1(l,t)):c<=t&&(e.expiredLanes|=l),i&=~l}}function mc(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}function Om(){var e=Hi;return Hi<<=1,!(Hi&4194240)&&(Hi=64),e}function al(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function wi(e,t,n){e.pendingLanes|=t,t!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,t=31-kt(t),e[t]=n}function g1(e,t){var n=e.pendingLanes&~t;e.pendingLanes=t,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=t,e.mutableReadLanes&=t,e.entangledLanes&=t,t=e.entanglements;var r=e.eventTimes;for(e=e.expirationTimes;0<n;){var s=31-kt(n),i=1<<s;t[s]=0,r[s]=-1,e[s]=-1,n&=~i}}function Lu(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-kt(n),s=1<<r;s&t|e[r]&t&&(e[r]|=t),n&=~s}}var G=0;function Pm(e){return e&=-e,1<e?4<e?e&268435455?16:536870912:4:1}var Am,Mu,Im,Lm,Mm,gc=!1,Ki=[],mn=null,gn=null,vn=null,Vs=new Map,Hs=new Map,ln=[],v1="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function kf(e,t){switch(e){case"focusin":case"focusout":mn=null;break;case"dragenter":case"dragleave":gn=null;break;case"mouseover":case"mouseout":vn=null;break;case"pointerover":case"pointerout":Vs.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":Hs.delete(t.pointerId)}}function as(e,t,n,r,s,i){return e===null||e.nativeEvent!==i?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:i,targetContainers:[s]},t!==null&&(t=ji(t),t!==null&&Mu(t)),e):(e.eventSystemFlags|=r,t=e.targetContainers,s!==null&&t.indexOf(s)===-1&&t.push(s),e)}function x1(e,t,n,r,s){switch(t){case"focusin":return mn=as(mn,e,t,n,r,s),!0;case"dragenter":return gn=as(gn,e,t,n,r,s),!0;case"mouseover":return vn=as(vn,e,t,n,r,s),!0;case"pointerover":var i=s.pointerId;return Vs.set(i,as(Vs.get(i)||null,e,t,n,r,s)),!0;case"gotpointercapture":return i=s.pointerId,Hs.set(i,as(Hs.get(i)||null,e,t,n,r,s)),!0}return!1}function $m(e){var t=Mn(e.target);if(t!==null){var n=sr(t);if(n!==null){if(t=n.tag,t===13){if(t=Sm(n),t!==null){e.blockedOn=t,Mm(e.priority,function(){Im(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function po(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=vc(e.domEventName,e.eventSystemFlags,t[0],e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);dc=r,n.target.dispatchEvent(r),dc=null}else return t=ji(n),t!==null&&Mu(t),e.blockedOn=n,!1;t.shift()}return!0}function jf(e,t,n){po(e)&&n.delete(t)}function y1(){gc=!1,mn!==null&&po(mn)&&(mn=null),gn!==null&&po(gn)&&(gn=null),vn!==null&&po(vn)&&(vn=null),Vs.forEach(jf),Hs.forEach(jf)}function ls(e,t){e.blockedOn===t&&(e.blockedOn=null,gc||(gc=!0,Ze.unstable_scheduleCallback(Ze.unstable_NormalPriority,y1)))}function qs(e){function t(s){return ls(s,e)}if(0<Ki.length){ls(Ki[0],e);for(var n=1;n<Ki.length;n++){var r=Ki[n];r.blockedOn===e&&(r.blockedOn=null)}}for(mn!==null&&ls(mn,e),gn!==null&&ls(gn,e),vn!==null&&ls(vn,e),Vs.forEach(t),Hs.forEach(t),n=0;n<ln.length;n++)r=ln[n],r.blockedOn===e&&(r.blockedOn=null);for(;0<ln.length&&(n=ln[0],n.blockedOn===null);)$m(n),n.blockedOn===null&&ln.shift()}var zr=tn.ReactCurrentBatchConfig,Ao=!0;function b1(e,t,n,r){var s=G,i=zr.transition;zr.transition=null;try{G=1,$u(e,t,n,r)}finally{G=s,zr.transition=i}}function w1(e,t,n,r){var s=G,i=zr.transition;zr.transition=null;try{G=4,$u(e,t,n,r)}finally{G=s,zr.transition=i}}function $u(e,t,n,r){if(Ao){var s=vc(e,t,n,r);if(s===null)vl(e,t,r,Io,n),kf(e,r);else if(x1(s,e,t,n,r))r.stopPropagation();else if(kf(e,r),t&4&&-1<v1.indexOf(e)){for(;s!==null;){var i=ji(s);if(i!==null&&Am(i),i=vc(e,t,n,r),i===null&&vl(e,t,r,Io,n),i===s)break;s=i}s!==null&&r.stopPropagation()}else vl(e,t,r,null,n)}}var Io=null;function vc(e,t,n,r){if(Io=null,e=Au(r),e=Mn(e),e!==null)if(t=sr(e),t===null)e=null;else if(n=t.tag,n===13){if(e=Sm(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null);return Io=e,null}function Dm(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(l1()){case Iu:return 1;case zm:return 4;case Oo:case c1:return 16;case Tm:return 536870912;default:return 16}default:return 16}}var un=null,Du=null,ho=null;function Fm(){if(ho)return ho;var e,t=Du,n=t.length,r,s="value"in un?un.value:un.textContent,i=s.length;for(e=0;e<n&&t[e]===s[e];e++);var a=n-e;for(r=1;r<=a&&t[n-r]===s[i-r];r++);return ho=s.slice(e,1<r?1-r:void 0)}function mo(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Qi(){return!0}function Nf(){return!1}function tt(e){function t(n,r,s,i,a){this._reactName=n,this._targetInst=s,this.type=r,this.nativeEvent=i,this.target=a,this.currentTarget=null;for(var l in e)e.hasOwnProperty(l)&&(n=e[l],this[l]=n?n(i):i[l]);return this.isDefaultPrevented=(i.defaultPrevented!=null?i.defaultPrevented:i.returnValue===!1)?Qi:Nf,this.isPropagationStopped=Nf,this}return ie(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=Qi)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=Qi)},persist:function(){},isPersistent:Qi}),t}var Jr={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Fu=tt(Jr),ki=ie({},Jr,{view:0,detail:0}),k1=tt(ki),ll,cl,cs,ba=ie({},ki,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Uu,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==cs&&(cs&&e.type==="mousemove"?(ll=e.screenX-cs.screenX,cl=e.screenY-cs.screenY):cl=ll=0,cs=e),ll)},movementY:function(e){return"movementY"in e?e.movementY:cl}}),_f=tt(ba),j1=ie({},ba,{dataTransfer:0}),N1=tt(j1),_1=ie({},ki,{relatedTarget:0}),ul=tt(_1),S1=ie({},Jr,{animationName:0,elapsedTime:0,pseudoElement:0}),E1=tt(S1),C1=ie({},Jr,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),R1=tt(C1),z1=ie({},Jr,{data:0}),Sf=tt(z1),T1={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},O1={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},P1={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function A1(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=P1[e])?!!t[e]:!1}function Uu(){return A1}var I1=ie({},ki,{key:function(e){if(e.key){var t=T1[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=mo(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?O1[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Uu,charCode:function(e){return e.type==="keypress"?mo(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?mo(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),L1=tt(I1),M1=ie({},ba,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Ef=tt(M1),$1=ie({},ki,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Uu}),D1=tt($1),F1=ie({},Jr,{propertyName:0,elapsedTime:0,pseudoElement:0}),U1=tt(F1),B1=ie({},ba,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),W1=tt(B1),V1=[9,13,27,32],Bu=Xt&&"CompositionEvent"in window,zs=null;Xt&&"documentMode"in document&&(zs=document.documentMode);var H1=Xt&&"TextEvent"in window&&!zs,Um=Xt&&(!Bu||zs&&8<zs&&11>=zs),Cf=" ",Rf=!1;function Bm(e,t){switch(e){case"keyup":return V1.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Wm(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var gr=!1;function q1(e,t){switch(e){case"compositionend":return Wm(t);case"keypress":return t.which!==32?null:(Rf=!0,Cf);case"textInput":return e=t.data,e===Cf&&Rf?null:e;default:return null}}function K1(e,t){if(gr)return e==="compositionend"||!Bu&&Bm(e,t)?(e=Fm(),ho=Du=un=null,gr=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return Um&&t.locale!=="ko"?null:t.data;default:return null}}var Q1={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function zf(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!Q1[e.type]:t==="textarea"}function Vm(e,t,n,r){wm(r),t=Lo(t,"onChange"),0<t.length&&(n=new Fu("onChange","change",null,n,r),e.push({event:n,listeners:t}))}var Ts=null,Ks=null;function G1(e){t0(e,0)}function wa(e){var t=yr(e);if(hm(t))return e}function Y1(e,t){if(e==="change")return t}var Hm=!1;if(Xt){var dl;if(Xt){var fl="oninput"in document;if(!fl){var Tf=document.createElement("div");Tf.setAttribute("oninput","return;"),fl=typeof Tf.oninput=="function"}dl=fl}else dl=!1;Hm=dl&&(!document.documentMode||9<document.documentMode)}function Of(){Ts&&(Ts.detachEvent("onpropertychange",qm),Ks=Ts=null)}function qm(e){if(e.propertyName==="value"&&wa(Ks)){var t=[];Vm(t,Ks,e,Au(e)),_m(G1,t)}}function X1(e,t,n){e==="focusin"?(Of(),Ts=t,Ks=n,Ts.attachEvent("onpropertychange",qm)):e==="focusout"&&Of()}function J1(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return wa(Ks)}function Z1(e,t){if(e==="click")return wa(t)}function ey(e,t){if(e==="input"||e==="change")return wa(t)}function ty(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var Nt=typeof Object.is=="function"?Object.is:ty;function Qs(e,t){if(Nt(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var s=n[r];if(!Zl.call(t,s)||!Nt(e[s],t[s]))return!1}return!0}function Pf(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Af(e,t){var n=Pf(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=Pf(n)}}function Km(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Km(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Qm(){for(var e=window,t=Ro();t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=Ro(e.document)}return t}function Wu(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}function ny(e){var t=Qm(),n=e.focusedElem,r=e.selectionRange;if(t!==n&&n&&n.ownerDocument&&Km(n.ownerDocument.documentElement,n)){if(r!==null&&Wu(n)){if(t=r.start,e=r.end,e===void 0&&(e=t),"selectionStart"in n)n.selectionStart=t,n.selectionEnd=Math.min(e,n.value.length);else if(e=(t=n.ownerDocument||document)&&t.defaultView||window,e.getSelection){e=e.getSelection();var s=n.textContent.length,i=Math.min(r.start,s);r=r.end===void 0?i:Math.min(r.end,s),!e.extend&&i>r&&(s=r,r=i,i=s),s=Af(n,i);var a=Af(n,r);s&&a&&(e.rangeCount!==1||e.anchorNode!==s.node||e.anchorOffset!==s.offset||e.focusNode!==a.node||e.focusOffset!==a.offset)&&(t=t.createRange(),t.setStart(s.node,s.offset),e.removeAllRanges(),i>r?(e.addRange(t),e.extend(a.node,a.offset)):(t.setEnd(a.node,a.offset),e.addRange(t)))}}for(t=[],e=n;e=e.parentNode;)e.nodeType===1&&t.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<t.length;n++)e=t[n],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var ry=Xt&&"documentMode"in document&&11>=document.documentMode,vr=null,xc=null,Os=null,yc=!1;function If(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;yc||vr==null||vr!==Ro(r)||(r=vr,"selectionStart"in r&&Wu(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),Os&&Qs(Os,r)||(Os=r,r=Lo(xc,"onSelect"),0<r.length&&(t=new Fu("onSelect","select",null,t,n),e.push({event:t,listeners:r}),t.target=vr)))}function Gi(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var xr={animationend:Gi("Animation","AnimationEnd"),animationiteration:Gi("Animation","AnimationIteration"),animationstart:Gi("Animation","AnimationStart"),transitionend:Gi("Transition","TransitionEnd")},pl={},Gm={};Xt&&(Gm=document.createElement("div").style,"AnimationEvent"in window||(delete xr.animationend.animation,delete xr.animationiteration.animation,delete xr.animationstart.animation),"TransitionEvent"in window||delete xr.transitionend.transition);function ka(e){if(pl[e])return pl[e];if(!xr[e])return e;var t=xr[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in Gm)return pl[e]=t[n];return e}var Ym=ka("animationend"),Xm=ka("animationiteration"),Jm=ka("animationstart"),Zm=ka("transitionend"),e0=new Map,Lf="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Sn(e,t){e0.set(e,t),rr(t,[e])}for(var hl=0;hl<Lf.length;hl++){var ml=Lf[hl],sy=ml.toLowerCase(),iy=ml[0].toUpperCase()+ml.slice(1);Sn(sy,"on"+iy)}Sn(Ym,"onAnimationEnd");Sn(Xm,"onAnimationIteration");Sn(Jm,"onAnimationStart");Sn("dblclick","onDoubleClick");Sn("focusin","onFocus");Sn("focusout","onBlur");Sn(Zm,"onTransitionEnd");Lr("onMouseEnter",["mouseout","mouseover"]);Lr("onMouseLeave",["mouseout","mouseover"]);Lr("onPointerEnter",["pointerout","pointerover"]);Lr("onPointerLeave",["pointerout","pointerover"]);rr("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));rr("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));rr("onBeforeInput",["compositionend","keypress","textInput","paste"]);rr("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));rr("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));rr("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Ss="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),oy=new Set("cancel close invalid load scroll toggle".split(" ").concat(Ss));function Mf(e,t,n){var r=e.type||"unknown-event";e.currentTarget=n,s1(r,t,void 0,e),e.currentTarget=null}function t0(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var r=e[n],s=r.event;r=r.listeners;e:{var i=void 0;if(t)for(var a=r.length-1;0<=a;a--){var l=r[a],c=l.instance,u=l.currentTarget;if(l=l.listener,c!==i&&s.isPropagationStopped())break e;Mf(s,l,u),i=c}else for(a=0;a<r.length;a++){if(l=r[a],c=l.instance,u=l.currentTarget,l=l.listener,c!==i&&s.isPropagationStopped())break e;Mf(s,l,u),i=c}}}if(To)throw e=hc,To=!1,hc=null,e}function J(e,t){var n=t[Nc];n===void 0&&(n=t[Nc]=new Set);var r=e+"__bubble";n.has(r)||(n0(t,e,2,!1),n.add(r))}function gl(e,t,n){var r=0;t&&(r|=4),n0(n,e,r,t)}var Yi="_reactListening"+Math.random().toString(36).slice(2);function Gs(e){if(!e[Yi]){e[Yi]=!0,cm.forEach(function(n){n!=="selectionchange"&&(oy.has(n)||gl(n,!1,e),gl(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[Yi]||(t[Yi]=!0,gl("selectionchange",!1,t))}}function n0(e,t,n,r){switch(Dm(t)){case 1:var s=b1;break;case 4:s=w1;break;default:s=$u}n=s.bind(null,t,n,e),s=void 0,!pc||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(s=!0),r?s!==void 0?e.addEventListener(t,n,{capture:!0,passive:s}):e.addEventListener(t,n,!0):s!==void 0?e.addEventListener(t,n,{passive:s}):e.addEventListener(t,n,!1)}function vl(e,t,n,r,s){var i=r;if(!(t&1)&&!(t&2)&&r!==null)e:for(;;){if(r===null)return;var a=r.tag;if(a===3||a===4){var l=r.stateNode.containerInfo;if(l===s||l.nodeType===8&&l.parentNode===s)break;if(a===4)for(a=r.return;a!==null;){var c=a.tag;if((c===3||c===4)&&(c=a.stateNode.containerInfo,c===s||c.nodeType===8&&c.parentNode===s))return;a=a.return}for(;l!==null;){if(a=Mn(l),a===null)return;if(c=a.tag,c===5||c===6){r=i=a;continue e}l=l.parentNode}}r=r.return}_m(function(){var u=i,d=Au(n),f=[];e:{var g=e0.get(e);if(g!==void 0){var y=Fu,h=e;switch(e){case"keypress":if(mo(n)===0)break e;case"keydown":case"keyup":y=L1;break;case"focusin":h="focus",y=ul;break;case"focusout":h="blur",y=ul;break;case"beforeblur":case"afterblur":y=ul;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":y=_f;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":y=N1;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":y=D1;break;case Ym:case Xm:case Jm:y=E1;break;case Zm:y=U1;break;case"scroll":y=k1;break;case"wheel":y=W1;break;case"copy":case"cut":case"paste":y=R1;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":y=Ef}var w=(t&4)!==0,k=!w&&e==="scroll",v=w?g!==null?g+"Capture":null:g;w=[];for(var x=u,m;x!==null;){m=x;var p=m.stateNode;if(m.tag===5&&p!==null&&(m=p,v!==null&&(p=Ws(x,v),p!=null&&w.push(Ys(x,p,m)))),k)break;x=x.return}0<w.length&&(g=new y(g,h,null,n,d),f.push({event:g,listeners:w}))}}if(!(t&7)){e:{if(g=e==="mouseover"||e==="pointerover",y=e==="mouseout"||e==="pointerout",g&&n!==dc&&(h=n.relatedTarget||n.fromElement)&&(Mn(h)||h[Jt]))break e;if((y||g)&&(g=d.window===d?d:(g=d.ownerDocument)?g.defaultView||g.parentWindow:window,y?(h=n.relatedTarget||n.toElement,y=u,h=h?Mn(h):null,h!==null&&(k=sr(h),h!==k||h.tag!==5&&h.tag!==6)&&(h=null)):(y=null,h=u),y!==h)){if(w=_f,p="onMouseLeave",v="onMouseEnter",x="mouse",(e==="pointerout"||e==="pointerover")&&(w=Ef,p="onPointerLeave",v="onPointerEnter",x="pointer"),k=y==null?g:yr(y),m=h==null?g:yr(h),g=new w(p,x+"leave",y,n,d),g.target=k,g.relatedTarget=m,p=null,Mn(d)===u&&(w=new w(v,x+"enter",h,n,d),w.target=m,w.relatedTarget=k,p=w),k=p,y&&h)t:{for(w=y,v=h,x=0,m=w;m;m=cr(m))x++;for(m=0,p=v;p;p=cr(p))m++;for(;0<x-m;)w=cr(w),x--;for(;0<m-x;)v=cr(v),m--;for(;x--;){if(w===v||v!==null&&w===v.alternate)break t;w=cr(w),v=cr(v)}w=null}else w=null;y!==null&&$f(f,g,y,w,!1),h!==null&&k!==null&&$f(f,k,h,w,!0)}}e:{if(g=u?yr(u):window,y=g.nodeName&&g.nodeName.toLowerCase(),y==="select"||y==="input"&&g.type==="file")var j=Y1;else if(zf(g))if(Hm)j=ey;else{j=J1;var N=X1}else(y=g.nodeName)&&y.toLowerCase()==="input"&&(g.type==="checkbox"||g.type==="radio")&&(j=Z1);if(j&&(j=j(e,u))){Vm(f,j,n,d);break e}N&&N(e,g,u),e==="focusout"&&(N=g._wrapperState)&&N.controlled&&g.type==="number"&&oc(g,"number",g.value)}switch(N=u?yr(u):window,e){case"focusin":(zf(N)||N.contentEditable==="true")&&(vr=N,xc=u,Os=null);break;case"focusout":Os=xc=vr=null;break;case"mousedown":yc=!0;break;case"contextmenu":case"mouseup":case"dragend":yc=!1,If(f,n,d);break;case"selectionchange":if(ry)break;case"keydown":case"keyup":If(f,n,d)}var _;if(Bu)e:{switch(e){case"compositionstart":var C="onCompositionStart";break e;case"compositionend":C="onCompositionEnd";break e;case"compositionupdate":C="onCompositionUpdate";break e}C=void 0}else gr?Bm(e,n)&&(C="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(C="onCompositionStart");C&&(Um&&n.locale!=="ko"&&(gr||C!=="onCompositionStart"?C==="onCompositionEnd"&&gr&&(_=Fm()):(un=d,Du="value"in un?un.value:un.textContent,gr=!0)),N=Lo(u,C),0<N.length&&(C=new Sf(C,e,null,n,d),f.push({event:C,listeners:N}),_?C.data=_:(_=Wm(n),_!==null&&(C.data=_)))),(_=H1?q1(e,n):K1(e,n))&&(u=Lo(u,"onBeforeInput"),0<u.length&&(d=new Sf("onBeforeInput","beforeinput",null,n,d),f.push({event:d,listeners:u}),d.data=_))}t0(f,t)})}function Ys(e,t,n){return{instance:e,listener:t,currentTarget:n}}function Lo(e,t){for(var n=t+"Capture",r=[];e!==null;){var s=e,i=s.stateNode;s.tag===5&&i!==null&&(s=i,i=Ws(e,n),i!=null&&r.unshift(Ys(e,i,s)),i=Ws(e,t),i!=null&&r.push(Ys(e,i,s))),e=e.return}return r}function cr(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function $f(e,t,n,r,s){for(var i=t._reactName,a=[];n!==null&&n!==r;){var l=n,c=l.alternate,u=l.stateNode;if(c!==null&&c===r)break;l.tag===5&&u!==null&&(l=u,s?(c=Ws(n,i),c!=null&&a.unshift(Ys(n,c,l))):s||(c=Ws(n,i),c!=null&&a.push(Ys(n,c,l)))),n=n.return}a.length!==0&&e.push({event:t,listeners:a})}var ay=/\r\n?/g,ly=/\u0000|\uFFFD/g;function Df(e){return(typeof e=="string"?e:""+e).replace(ay,`
`).replace(ly,"")}function Xi(e,t,n){if(t=Df(t),Df(e)!==t&&n)throw Error(R(425))}function Mo(){}var bc=null,wc=null;function kc(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var jc=typeof setTimeout=="function"?setTimeout:void 0,cy=typeof clearTimeout=="function"?clearTimeout:void 0,Ff=typeof Promise=="function"?Promise:void 0,uy=typeof queueMicrotask=="function"?queueMicrotask:typeof Ff<"u"?function(e){return Ff.resolve(null).then(e).catch(dy)}:jc;function dy(e){setTimeout(function(){throw e})}function xl(e,t){var n=t,r=0;do{var s=n.nextSibling;if(e.removeChild(n),s&&s.nodeType===8)if(n=s.data,n==="/$"){if(r===0){e.removeChild(s),qs(t);return}r--}else n!=="$"&&n!=="$?"&&n!=="$!"||r++;n=s}while(n);qs(t)}function xn(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?")break;if(t==="/$")return null}}return e}function Uf(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"){if(t===0)return e;t--}else n==="/$"&&t++}e=e.previousSibling}return null}var Zr=Math.random().toString(36).slice(2),Pt="__reactFiber$"+Zr,Xs="__reactProps$"+Zr,Jt="__reactContainer$"+Zr,Nc="__reactEvents$"+Zr,fy="__reactListeners$"+Zr,py="__reactHandles$"+Zr;function Mn(e){var t=e[Pt];if(t)return t;for(var n=e.parentNode;n;){if(t=n[Jt]||n[Pt]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=Uf(e);e!==null;){if(n=e[Pt])return n;e=Uf(e)}return t}e=n,n=e.parentNode}return null}function ji(e){return e=e[Pt]||e[Jt],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function yr(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(R(33))}function ja(e){return e[Xs]||null}var _c=[],br=-1;function En(e){return{current:e}}function Z(e){0>br||(e.current=_c[br],_c[br]=null,br--)}function X(e,t){br++,_c[br]=e.current,e.current=t}var _n={},Te=En(_n),Fe=En(!1),qn=_n;function Mr(e,t){var n=e.type.contextTypes;if(!n)return _n;var r=e.stateNode;if(r&&r.__reactInternalMemoizedUnmaskedChildContext===t)return r.__reactInternalMemoizedMaskedChildContext;var s={},i;for(i in n)s[i]=t[i];return r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=t,e.__reactInternalMemoizedMaskedChildContext=s),s}function Ue(e){return e=e.childContextTypes,e!=null}function $o(){Z(Fe),Z(Te)}function Bf(e,t,n){if(Te.current!==_n)throw Error(R(168));X(Te,t),X(Fe,n)}function r0(e,t,n){var r=e.stateNode;if(t=t.childContextTypes,typeof r.getChildContext!="function")return n;r=r.getChildContext();for(var s in r)if(!(s in t))throw Error(R(108,Xx(e)||"Unknown",s));return ie({},n,r)}function Do(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||_n,qn=Te.current,X(Te,e),X(Fe,Fe.current),!0}function Wf(e,t,n){var r=e.stateNode;if(!r)throw Error(R(169));n?(e=r0(e,t,qn),r.__reactInternalMemoizedMergedChildContext=e,Z(Fe),Z(Te),X(Te,e)):Z(Fe),X(Fe,n)}var Ht=null,Na=!1,yl=!1;function s0(e){Ht===null?Ht=[e]:Ht.push(e)}function hy(e){Na=!0,s0(e)}function Cn(){if(!yl&&Ht!==null){yl=!0;var e=0,t=G;try{var n=Ht;for(G=1;e<n.length;e++){var r=n[e];do r=r(!0);while(r!==null)}Ht=null,Na=!1}catch(s){throw Ht!==null&&(Ht=Ht.slice(e+1)),Rm(Iu,Cn),s}finally{G=t,yl=!1}}return null}var wr=[],kr=0,Fo=null,Uo=0,it=[],ot=0,Kn=null,Kt=1,Qt="";function An(e,t){wr[kr++]=Uo,wr[kr++]=Fo,Fo=e,Uo=t}function i0(e,t,n){it[ot++]=Kt,it[ot++]=Qt,it[ot++]=Kn,Kn=e;var r=Kt;e=Qt;var s=32-kt(r)-1;r&=~(1<<s),n+=1;var i=32-kt(t)+s;if(30<i){var a=s-s%5;i=(r&(1<<a)-1).toString(32),r>>=a,s-=a,Kt=1<<32-kt(t)+s|n<<s|r,Qt=i+e}else Kt=1<<i|n<<s|r,Qt=e}function Vu(e){e.return!==null&&(An(e,1),i0(e,1,0))}function Hu(e){for(;e===Fo;)Fo=wr[--kr],wr[kr]=null,Uo=wr[--kr],wr[kr]=null;for(;e===Kn;)Kn=it[--ot],it[ot]=null,Qt=it[--ot],it[ot]=null,Kt=it[--ot],it[ot]=null}var Xe=null,Ge=null,ee=!1,vt=null;function o0(e,t){var n=ut(5,null,null,0);n.elementType="DELETED",n.stateNode=t,n.return=e,t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)}function Vf(e,t){switch(e.tag){case 5:var n=e.type;return t=t.nodeType!==1||n.toLowerCase()!==t.nodeName.toLowerCase()?null:t,t!==null?(e.stateNode=t,Xe=e,Ge=xn(t.firstChild),!0):!1;case 6:return t=e.pendingProps===""||t.nodeType!==3?null:t,t!==null?(e.stateNode=t,Xe=e,Ge=null,!0):!1;case 13:return t=t.nodeType!==8?null:t,t!==null?(n=Kn!==null?{id:Kt,overflow:Qt}:null,e.memoizedState={dehydrated:t,treeContext:n,retryLane:1073741824},n=ut(18,null,null,0),n.stateNode=t,n.return=e,e.child=n,Xe=e,Ge=null,!0):!1;default:return!1}}function Sc(e){return(e.mode&1)!==0&&(e.flags&128)===0}function Ec(e){if(ee){var t=Ge;if(t){var n=t;if(!Vf(e,t)){if(Sc(e))throw Error(R(418));t=xn(n.nextSibling);var r=Xe;t&&Vf(e,t)?o0(r,n):(e.flags=e.flags&-4097|2,ee=!1,Xe=e)}}else{if(Sc(e))throw Error(R(418));e.flags=e.flags&-4097|2,ee=!1,Xe=e}}}function Hf(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;Xe=e}function Ji(e){if(e!==Xe)return!1;if(!ee)return Hf(e),ee=!0,!1;var t;if((t=e.tag!==3)&&!(t=e.tag!==5)&&(t=e.type,t=t!=="head"&&t!=="body"&&!kc(e.type,e.memoizedProps)),t&&(t=Ge)){if(Sc(e))throw a0(),Error(R(418));for(;t;)o0(e,t),t=xn(t.nextSibling)}if(Hf(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(R(317));e:{for(e=e.nextSibling,t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"){if(t===0){Ge=xn(e.nextSibling);break e}t--}else n!=="$"&&n!=="$!"&&n!=="$?"||t++}e=e.nextSibling}Ge=null}}else Ge=Xe?xn(e.stateNode.nextSibling):null;return!0}function a0(){for(var e=Ge;e;)e=xn(e.nextSibling)}function $r(){Ge=Xe=null,ee=!1}function qu(e){vt===null?vt=[e]:vt.push(e)}var my=tn.ReactCurrentBatchConfig;function us(e,t,n){if(e=n.ref,e!==null&&typeof e!="function"&&typeof e!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(R(309));var r=n.stateNode}if(!r)throw Error(R(147,e));var s=r,i=""+e;return t!==null&&t.ref!==null&&typeof t.ref=="function"&&t.ref._stringRef===i?t.ref:(t=function(a){var l=s.refs;a===null?delete l[i]:l[i]=a},t._stringRef=i,t)}if(typeof e!="string")throw Error(R(284));if(!n._owner)throw Error(R(290,e))}return e}function Zi(e,t){throw e=Object.prototype.toString.call(t),Error(R(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e))}function qf(e){var t=e._init;return t(e._payload)}function l0(e){function t(v,x){if(e){var m=v.deletions;m===null?(v.deletions=[x],v.flags|=16):m.push(x)}}function n(v,x){if(!e)return null;for(;x!==null;)t(v,x),x=x.sibling;return null}function r(v,x){for(v=new Map;x!==null;)x.key!==null?v.set(x.key,x):v.set(x.index,x),x=x.sibling;return v}function s(v,x){return v=kn(v,x),v.index=0,v.sibling=null,v}function i(v,x,m){return v.index=m,e?(m=v.alternate,m!==null?(m=m.index,m<x?(v.flags|=2,x):m):(v.flags|=2,x)):(v.flags|=1048576,x)}function a(v){return e&&v.alternate===null&&(v.flags|=2),v}function l(v,x,m,p){return x===null||x.tag!==6?(x=Sl(m,v.mode,p),x.return=v,x):(x=s(x,m),x.return=v,x)}function c(v,x,m,p){var j=m.type;return j===mr?d(v,x,m.props.children,p,m.key):x!==null&&(x.elementType===j||typeof j=="object"&&j!==null&&j.$$typeof===on&&qf(j)===x.type)?(p=s(x,m.props),p.ref=us(v,x,m),p.return=v,p):(p=ko(m.type,m.key,m.props,null,v.mode,p),p.ref=us(v,x,m),p.return=v,p)}function u(v,x,m,p){return x===null||x.tag!==4||x.stateNode.containerInfo!==m.containerInfo||x.stateNode.implementation!==m.implementation?(x=El(m,v.mode,p),x.return=v,x):(x=s(x,m.children||[]),x.return=v,x)}function d(v,x,m,p,j){return x===null||x.tag!==7?(x=Wn(m,v.mode,p,j),x.return=v,x):(x=s(x,m),x.return=v,x)}function f(v,x,m){if(typeof x=="string"&&x!==""||typeof x=="number")return x=Sl(""+x,v.mode,m),x.return=v,x;if(typeof x=="object"&&x!==null){switch(x.$$typeof){case Bi:return m=ko(x.type,x.key,x.props,null,v.mode,m),m.ref=us(v,null,x),m.return=v,m;case hr:return x=El(x,v.mode,m),x.return=v,x;case on:var p=x._init;return f(v,p(x._payload),m)}if(Ns(x)||is(x))return x=Wn(x,v.mode,m,null),x.return=v,x;Zi(v,x)}return null}function g(v,x,m,p){var j=x!==null?x.key:null;if(typeof m=="string"&&m!==""||typeof m=="number")return j!==null?null:l(v,x,""+m,p);if(typeof m=="object"&&m!==null){switch(m.$$typeof){case Bi:return m.key===j?c(v,x,m,p):null;case hr:return m.key===j?u(v,x,m,p):null;case on:return j=m._init,g(v,x,j(m._payload),p)}if(Ns(m)||is(m))return j!==null?null:d(v,x,m,p,null);Zi(v,m)}return null}function y(v,x,m,p,j){if(typeof p=="string"&&p!==""||typeof p=="number")return v=v.get(m)||null,l(x,v,""+p,j);if(typeof p=="object"&&p!==null){switch(p.$$typeof){case Bi:return v=v.get(p.key===null?m:p.key)||null,c(x,v,p,j);case hr:return v=v.get(p.key===null?m:p.key)||null,u(x,v,p,j);case on:var N=p._init;return y(v,x,m,N(p._payload),j)}if(Ns(p)||is(p))return v=v.get(m)||null,d(x,v,p,j,null);Zi(x,p)}return null}function h(v,x,m,p){for(var j=null,N=null,_=x,C=x=0,I=null;_!==null&&C<m.length;C++){_.index>C?(I=_,_=null):I=_.sibling;var z=g(v,_,m[C],p);if(z===null){_===null&&(_=I);break}e&&_&&z.alternate===null&&t(v,_),x=i(z,x,C),N===null?j=z:N.sibling=z,N=z,_=I}if(C===m.length)return n(v,_),ee&&An(v,C),j;if(_===null){for(;C<m.length;C++)_=f(v,m[C],p),_!==null&&(x=i(_,x,C),N===null?j=_:N.sibling=_,N=_);return ee&&An(v,C),j}for(_=r(v,_);C<m.length;C++)I=y(_,v,C,m[C],p),I!==null&&(e&&I.alternate!==null&&_.delete(I.key===null?C:I.key),x=i(I,x,C),N===null?j=I:N.sibling=I,N=I);return e&&_.forEach(function(B){return t(v,B)}),ee&&An(v,C),j}function w(v,x,m,p){var j=is(m);if(typeof j!="function")throw Error(R(150));if(m=j.call(m),m==null)throw Error(R(151));for(var N=j=null,_=x,C=x=0,I=null,z=m.next();_!==null&&!z.done;C++,z=m.next()){_.index>C?(I=_,_=null):I=_.sibling;var B=g(v,_,z.value,p);if(B===null){_===null&&(_=I);break}e&&_&&B.alternate===null&&t(v,_),x=i(B,x,C),N===null?j=B:N.sibling=B,N=B,_=I}if(z.done)return n(v,_),ee&&An(v,C),j;if(_===null){for(;!z.done;C++,z=m.next())z=f(v,z.value,p),z!==null&&(x=i(z,x,C),N===null?j=z:N.sibling=z,N=z);return ee&&An(v,C),j}for(_=r(v,_);!z.done;C++,z=m.next())z=y(_,v,C,z.value,p),z!==null&&(e&&z.alternate!==null&&_.delete(z.key===null?C:z.key),x=i(z,x,C),N===null?j=z:N.sibling=z,N=z);return e&&_.forEach(function(O){return t(v,O)}),ee&&An(v,C),j}function k(v,x,m,p){if(typeof m=="object"&&m!==null&&m.type===mr&&m.key===null&&(m=m.props.children),typeof m=="object"&&m!==null){switch(m.$$typeof){case Bi:e:{for(var j=m.key,N=x;N!==null;){if(N.key===j){if(j=m.type,j===mr){if(N.tag===7){n(v,N.sibling),x=s(N,m.props.children),x.return=v,v=x;break e}}else if(N.elementType===j||typeof j=="object"&&j!==null&&j.$$typeof===on&&qf(j)===N.type){n(v,N.sibling),x=s(N,m.props),x.ref=us(v,N,m),x.return=v,v=x;break e}n(v,N);break}else t(v,N);N=N.sibling}m.type===mr?(x=Wn(m.props.children,v.mode,p,m.key),x.return=v,v=x):(p=ko(m.type,m.key,m.props,null,v.mode,p),p.ref=us(v,x,m),p.return=v,v=p)}return a(v);case hr:e:{for(N=m.key;x!==null;){if(x.key===N)if(x.tag===4&&x.stateNode.containerInfo===m.containerInfo&&x.stateNode.implementation===m.implementation){n(v,x.sibling),x=s(x,m.children||[]),x.return=v,v=x;break e}else{n(v,x);break}else t(v,x);x=x.sibling}x=El(m,v.mode,p),x.return=v,v=x}return a(v);case on:return N=m._init,k(v,x,N(m._payload),p)}if(Ns(m))return h(v,x,m,p);if(is(m))return w(v,x,m,p);Zi(v,m)}return typeof m=="string"&&m!==""||typeof m=="number"?(m=""+m,x!==null&&x.tag===6?(n(v,x.sibling),x=s(x,m),x.return=v,v=x):(n(v,x),x=Sl(m,v.mode,p),x.return=v,v=x),a(v)):n(v,x)}return k}var Dr=l0(!0),c0=l0(!1),Bo=En(null),Wo=null,jr=null,Ku=null;function Qu(){Ku=jr=Wo=null}function Gu(e){var t=Bo.current;Z(Bo),e._currentValue=t}function Cc(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,r!==null&&(r.childLanes|=t)):r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t),e===n)break;e=e.return}}function Tr(e,t){Wo=e,Ku=jr=null,e=e.dependencies,e!==null&&e.firstContext!==null&&(e.lanes&t&&(De=!0),e.firstContext=null)}function ft(e){var t=e._currentValue;if(Ku!==e)if(e={context:e,memoizedValue:t,next:null},jr===null){if(Wo===null)throw Error(R(308));jr=e,Wo.dependencies={lanes:0,firstContext:e}}else jr=jr.next=e;return t}var $n=null;function Yu(e){$n===null?$n=[e]:$n.push(e)}function u0(e,t,n,r){var s=t.interleaved;return s===null?(n.next=n,Yu(t)):(n.next=s.next,s.next=n),t.interleaved=n,Zt(e,r)}function Zt(e,t){e.lanes|=t;var n=e.alternate;for(n!==null&&(n.lanes|=t),n=e,e=e.return;e!==null;)e.childLanes|=t,n=e.alternate,n!==null&&(n.childLanes|=t),n=e,e=e.return;return n.tag===3?n.stateNode:null}var an=!1;function Xu(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function d0(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function Gt(e,t){return{eventTime:e,lane:t,tag:0,payload:null,callback:null,next:null}}function yn(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,K&2){var s=r.pending;return s===null?t.next=t:(t.next=s.next,s.next=t),r.pending=t,Zt(e,n)}return s=r.interleaved,s===null?(t.next=t,Yu(r)):(t.next=s.next,s.next=t),r.interleaved=t,Zt(e,n)}function go(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194240)!==0)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,Lu(e,n)}}function Kf(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var s=null,i=null;if(n=n.firstBaseUpdate,n!==null){do{var a={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};i===null?s=i=a:i=i.next=a,n=n.next}while(n!==null);i===null?s=i=t:i=i.next=t}else s=i=t;n={baseState:r.baseState,firstBaseUpdate:s,lastBaseUpdate:i,shared:r.shared,effects:r.effects},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}function Vo(e,t,n,r){var s=e.updateQueue;an=!1;var i=s.firstBaseUpdate,a=s.lastBaseUpdate,l=s.shared.pending;if(l!==null){s.shared.pending=null;var c=l,u=c.next;c.next=null,a===null?i=u:a.next=u,a=c;var d=e.alternate;d!==null&&(d=d.updateQueue,l=d.lastBaseUpdate,l!==a&&(l===null?d.firstBaseUpdate=u:l.next=u,d.lastBaseUpdate=c))}if(i!==null){var f=s.baseState;a=0,d=u=c=null,l=i;do{var g=l.lane,y=l.eventTime;if((r&g)===g){d!==null&&(d=d.next={eventTime:y,lane:0,tag:l.tag,payload:l.payload,callback:l.callback,next:null});e:{var h=e,w=l;switch(g=t,y=n,w.tag){case 1:if(h=w.payload,typeof h=="function"){f=h.call(y,f,g);break e}f=h;break e;case 3:h.flags=h.flags&-65537|128;case 0:if(h=w.payload,g=typeof h=="function"?h.call(y,f,g):h,g==null)break e;f=ie({},f,g);break e;case 2:an=!0}}l.callback!==null&&l.lane!==0&&(e.flags|=64,g=s.effects,g===null?s.effects=[l]:g.push(l))}else y={eventTime:y,lane:g,tag:l.tag,payload:l.payload,callback:l.callback,next:null},d===null?(u=d=y,c=f):d=d.next=y,a|=g;if(l=l.next,l===null){if(l=s.shared.pending,l===null)break;g=l,l=g.next,g.next=null,s.lastBaseUpdate=g,s.shared.pending=null}}while(!0);if(d===null&&(c=f),s.baseState=c,s.firstBaseUpdate=u,s.lastBaseUpdate=d,t=s.shared.interleaved,t!==null){s=t;do a|=s.lane,s=s.next;while(s!==t)}else i===null&&(s.shared.lanes=0);Gn|=a,e.lanes=a,e.memoizedState=f}}function Qf(e,t,n){if(e=t.effects,t.effects=null,e!==null)for(t=0;t<e.length;t++){var r=e[t],s=r.callback;if(s!==null){if(r.callback=null,r=n,typeof s!="function")throw Error(R(191,s));s.call(r)}}}var Ni={},It=En(Ni),Js=En(Ni),Zs=En(Ni);function Dn(e){if(e===Ni)throw Error(R(174));return e}function Ju(e,t){switch(X(Zs,t),X(Js,e),X(It,Ni),e=t.nodeType,e){case 9:case 11:t=(t=t.documentElement)?t.namespaceURI:lc(null,"");break;default:e=e===8?t.parentNode:t,t=e.namespaceURI||null,e=e.tagName,t=lc(t,e)}Z(It),X(It,t)}function Fr(){Z(It),Z(Js),Z(Zs)}function f0(e){Dn(Zs.current);var t=Dn(It.current),n=lc(t,e.type);t!==n&&(X(Js,e),X(It,n))}function Zu(e){Js.current===e&&(Z(It),Z(Js))}var te=En(0);function Ho(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==void 0){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var bl=[];function ed(){for(var e=0;e<bl.length;e++)bl[e]._workInProgressVersionPrimary=null;bl.length=0}var vo=tn.ReactCurrentDispatcher,wl=tn.ReactCurrentBatchConfig,Qn=0,re=null,ge=null,be=null,qo=!1,Ps=!1,ei=0,gy=0;function Ee(){throw Error(R(321))}function td(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!Nt(e[n],t[n]))return!1;return!0}function nd(e,t,n,r,s,i){if(Qn=i,re=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,vo.current=e===null||e.memoizedState===null?by:wy,e=n(r,s),Ps){i=0;do{if(Ps=!1,ei=0,25<=i)throw Error(R(301));i+=1,be=ge=null,t.updateQueue=null,vo.current=ky,e=n(r,s)}while(Ps)}if(vo.current=Ko,t=ge!==null&&ge.next!==null,Qn=0,be=ge=re=null,qo=!1,t)throw Error(R(300));return e}function rd(){var e=ei!==0;return ei=0,e}function Tt(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return be===null?re.memoizedState=be=e:be=be.next=e,be}function pt(){if(ge===null){var e=re.alternate;e=e!==null?e.memoizedState:null}else e=ge.next;var t=be===null?re.memoizedState:be.next;if(t!==null)be=t,ge=e;else{if(e===null)throw Error(R(310));ge=e,e={memoizedState:ge.memoizedState,baseState:ge.baseState,baseQueue:ge.baseQueue,queue:ge.queue,next:null},be===null?re.memoizedState=be=e:be=be.next=e}return be}function ti(e,t){return typeof t=="function"?t(e):t}function kl(e){var t=pt(),n=t.queue;if(n===null)throw Error(R(311));n.lastRenderedReducer=e;var r=ge,s=r.baseQueue,i=n.pending;if(i!==null){if(s!==null){var a=s.next;s.next=i.next,i.next=a}r.baseQueue=s=i,n.pending=null}if(s!==null){i=s.next,r=r.baseState;var l=a=null,c=null,u=i;do{var d=u.lane;if((Qn&d)===d)c!==null&&(c=c.next={lane:0,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),r=u.hasEagerState?u.eagerState:e(r,u.action);else{var f={lane:d,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null};c===null?(l=c=f,a=r):c=c.next=f,re.lanes|=d,Gn|=d}u=u.next}while(u!==null&&u!==i);c===null?a=r:c.next=l,Nt(r,t.memoizedState)||(De=!0),t.memoizedState=r,t.baseState=a,t.baseQueue=c,n.lastRenderedState=r}if(e=n.interleaved,e!==null){s=e;do i=s.lane,re.lanes|=i,Gn|=i,s=s.next;while(s!==e)}else s===null&&(n.lanes=0);return[t.memoizedState,n.dispatch]}function jl(e){var t=pt(),n=t.queue;if(n===null)throw Error(R(311));n.lastRenderedReducer=e;var r=n.dispatch,s=n.pending,i=t.memoizedState;if(s!==null){n.pending=null;var a=s=s.next;do i=e(i,a.action),a=a.next;while(a!==s);Nt(i,t.memoizedState)||(De=!0),t.memoizedState=i,t.baseQueue===null&&(t.baseState=i),n.lastRenderedState=i}return[i,r]}function p0(){}function h0(e,t){var n=re,r=pt(),s=t(),i=!Nt(r.memoizedState,s);if(i&&(r.memoizedState=s,De=!0),r=r.queue,sd(v0.bind(null,n,r,e),[e]),r.getSnapshot!==t||i||be!==null&&be.memoizedState.tag&1){if(n.flags|=2048,ni(9,g0.bind(null,n,r,s,t),void 0,null),ke===null)throw Error(R(349));Qn&30||m0(n,t,s)}return s}function m0(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=re.updateQueue,t===null?(t={lastEffect:null,stores:null},re.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function g0(e,t,n,r){t.value=n,t.getSnapshot=r,x0(t)&&y0(e)}function v0(e,t,n){return n(function(){x0(t)&&y0(e)})}function x0(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!Nt(e,n)}catch{return!0}}function y0(e){var t=Zt(e,1);t!==null&&jt(t,e,1,-1)}function Gf(e){var t=Tt();return typeof e=="function"&&(e=e()),t.memoizedState=t.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:ti,lastRenderedState:e},t.queue=e,e=e.dispatch=yy.bind(null,re,e),[t.memoizedState,e]}function ni(e,t,n,r){return e={tag:e,create:t,destroy:n,deps:r,next:null},t=re.updateQueue,t===null?(t={lastEffect:null,stores:null},re.updateQueue=t,t.lastEffect=e.next=e):(n=t.lastEffect,n===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e)),e}function b0(){return pt().memoizedState}function xo(e,t,n,r){var s=Tt();re.flags|=e,s.memoizedState=ni(1|t,n,void 0,r===void 0?null:r)}function _a(e,t,n,r){var s=pt();r=r===void 0?null:r;var i=void 0;if(ge!==null){var a=ge.memoizedState;if(i=a.destroy,r!==null&&td(r,a.deps)){s.memoizedState=ni(t,n,i,r);return}}re.flags|=e,s.memoizedState=ni(1|t,n,i,r)}function Yf(e,t){return xo(8390656,8,e,t)}function sd(e,t){return _a(2048,8,e,t)}function w0(e,t){return _a(4,2,e,t)}function k0(e,t){return _a(4,4,e,t)}function j0(e,t){if(typeof t=="function")return e=e(),t(e),function(){t(null)};if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function N0(e,t,n){return n=n!=null?n.concat([e]):null,_a(4,4,j0.bind(null,t,e),n)}function id(){}function _0(e,t){var n=pt();t=t===void 0?null:t;var r=n.memoizedState;return r!==null&&t!==null&&td(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function S0(e,t){var n=pt();t=t===void 0?null:t;var r=n.memoizedState;return r!==null&&t!==null&&td(t,r[1])?r[0]:(e=e(),n.memoizedState=[e,t],e)}function E0(e,t,n){return Qn&21?(Nt(n,t)||(n=Om(),re.lanes|=n,Gn|=n,e.baseState=!0),t):(e.baseState&&(e.baseState=!1,De=!0),e.memoizedState=n)}function vy(e,t){var n=G;G=n!==0&&4>n?n:4,e(!0);var r=wl.transition;wl.transition={};try{e(!1),t()}finally{G=n,wl.transition=r}}function C0(){return pt().memoizedState}function xy(e,t,n){var r=wn(e);if(n={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null},R0(e))z0(t,n);else if(n=u0(e,t,n,r),n!==null){var s=Pe();jt(n,e,r,s),T0(n,t,r)}}function yy(e,t,n){var r=wn(e),s={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null};if(R0(e))z0(t,s);else{var i=e.alternate;if(e.lanes===0&&(i===null||i.lanes===0)&&(i=t.lastRenderedReducer,i!==null))try{var a=t.lastRenderedState,l=i(a,n);if(s.hasEagerState=!0,s.eagerState=l,Nt(l,a)){var c=t.interleaved;c===null?(s.next=s,Yu(t)):(s.next=c.next,c.next=s),t.interleaved=s;return}}catch{}finally{}n=u0(e,t,s,r),n!==null&&(s=Pe(),jt(n,e,r,s),T0(n,t,r))}}function R0(e){var t=e.alternate;return e===re||t!==null&&t===re}function z0(e,t){Ps=qo=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function T0(e,t,n){if(n&4194240){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,Lu(e,n)}}var Ko={readContext:ft,useCallback:Ee,useContext:Ee,useEffect:Ee,useImperativeHandle:Ee,useInsertionEffect:Ee,useLayoutEffect:Ee,useMemo:Ee,useReducer:Ee,useRef:Ee,useState:Ee,useDebugValue:Ee,useDeferredValue:Ee,useTransition:Ee,useMutableSource:Ee,useSyncExternalStore:Ee,useId:Ee,unstable_isNewReconciler:!1},by={readContext:ft,useCallback:function(e,t){return Tt().memoizedState=[e,t===void 0?null:t],e},useContext:ft,useEffect:Yf,useImperativeHandle:function(e,t,n){return n=n!=null?n.concat([e]):null,xo(4194308,4,j0.bind(null,t,e),n)},useLayoutEffect:function(e,t){return xo(4194308,4,e,t)},useInsertionEffect:function(e,t){return xo(4,2,e,t)},useMemo:function(e,t){var n=Tt();return t=t===void 0?null:t,e=e(),n.memoizedState=[e,t],e},useReducer:function(e,t,n){var r=Tt();return t=n!==void 0?n(t):t,r.memoizedState=r.baseState=t,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:t},r.queue=e,e=e.dispatch=xy.bind(null,re,e),[r.memoizedState,e]},useRef:function(e){var t=Tt();return e={current:e},t.memoizedState=e},useState:Gf,useDebugValue:id,useDeferredValue:function(e){return Tt().memoizedState=e},useTransition:function(){var e=Gf(!1),t=e[0];return e=vy.bind(null,e[1]),Tt().memoizedState=e,[t,e]},useMutableSource:function(){},useSyncExternalStore:function(e,t,n){var r=re,s=Tt();if(ee){if(n===void 0)throw Error(R(407));n=n()}else{if(n=t(),ke===null)throw Error(R(349));Qn&30||m0(r,t,n)}s.memoizedState=n;var i={value:n,getSnapshot:t};return s.queue=i,Yf(v0.bind(null,r,i,e),[e]),r.flags|=2048,ni(9,g0.bind(null,r,i,n,t),void 0,null),n},useId:function(){var e=Tt(),t=ke.identifierPrefix;if(ee){var n=Qt,r=Kt;n=(r&~(1<<32-kt(r)-1)).toString(32)+n,t=":"+t+"R"+n,n=ei++,0<n&&(t+="H"+n.toString(32)),t+=":"}else n=gy++,t=":"+t+"r"+n.toString(32)+":";return e.memoizedState=t},unstable_isNewReconciler:!1},wy={readContext:ft,useCallback:_0,useContext:ft,useEffect:sd,useImperativeHandle:N0,useInsertionEffect:w0,useLayoutEffect:k0,useMemo:S0,useReducer:kl,useRef:b0,useState:function(){return kl(ti)},useDebugValue:id,useDeferredValue:function(e){var t=pt();return E0(t,ge.memoizedState,e)},useTransition:function(){var e=kl(ti)[0],t=pt().memoizedState;return[e,t]},useMutableSource:p0,useSyncExternalStore:h0,useId:C0,unstable_isNewReconciler:!1},ky={readContext:ft,useCallback:_0,useContext:ft,useEffect:sd,useImperativeHandle:N0,useInsertionEffect:w0,useLayoutEffect:k0,useMemo:S0,useReducer:jl,useRef:b0,useState:function(){return jl(ti)},useDebugValue:id,useDeferredValue:function(e){var t=pt();return ge===null?t.memoizedState=e:E0(t,ge.memoizedState,e)},useTransition:function(){var e=jl(ti)[0],t=pt().memoizedState;return[e,t]},useMutableSource:p0,useSyncExternalStore:h0,useId:C0,unstable_isNewReconciler:!1};function mt(e,t){if(e&&e.defaultProps){t=ie({},t),e=e.defaultProps;for(var n in e)t[n]===void 0&&(t[n]=e[n]);return t}return t}function Rc(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:ie({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var Sa={isMounted:function(e){return(e=e._reactInternals)?sr(e)===e:!1},enqueueSetState:function(e,t,n){e=e._reactInternals;var r=Pe(),s=wn(e),i=Gt(r,s);i.payload=t,n!=null&&(i.callback=n),t=yn(e,i,s),t!==null&&(jt(t,e,s,r),go(t,e,s))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=Pe(),s=wn(e),i=Gt(r,s);i.tag=1,i.payload=t,n!=null&&(i.callback=n),t=yn(e,i,s),t!==null&&(jt(t,e,s,r),go(t,e,s))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=Pe(),r=wn(e),s=Gt(n,r);s.tag=2,t!=null&&(s.callback=t),t=yn(e,s,r),t!==null&&(jt(t,e,r,n),go(t,e,r))}};function Xf(e,t,n,r,s,i,a){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(r,i,a):t.prototype&&t.prototype.isPureReactComponent?!Qs(n,r)||!Qs(s,i):!0}function O0(e,t,n){var r=!1,s=_n,i=t.contextType;return typeof i=="object"&&i!==null?i=ft(i):(s=Ue(t)?qn:Te.current,r=t.contextTypes,i=(r=r!=null)?Mr(e,s):_n),t=new t(n,i),e.memoizedState=t.state!==null&&t.state!==void 0?t.state:null,t.updater=Sa,e.stateNode=t,t._reactInternals=e,r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=s,e.__reactInternalMemoizedMaskedChildContext=i),t}function Jf(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&Sa.enqueueReplaceState(t,t.state,null)}function zc(e,t,n,r){var s=e.stateNode;s.props=n,s.state=e.memoizedState,s.refs={},Xu(e);var i=t.contextType;typeof i=="object"&&i!==null?s.context=ft(i):(i=Ue(t)?qn:Te.current,s.context=Mr(e,i)),s.state=e.memoizedState,i=t.getDerivedStateFromProps,typeof i=="function"&&(Rc(e,t,i,n),s.state=e.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof s.getSnapshotBeforeUpdate=="function"||typeof s.UNSAFE_componentWillMount!="function"&&typeof s.componentWillMount!="function"||(t=s.state,typeof s.componentWillMount=="function"&&s.componentWillMount(),typeof s.UNSAFE_componentWillMount=="function"&&s.UNSAFE_componentWillMount(),t!==s.state&&Sa.enqueueReplaceState(s,s.state,null),Vo(e,n,s,r),s.state=e.memoizedState),typeof s.componentDidMount=="function"&&(e.flags|=4194308)}function Ur(e,t){try{var n="",r=t;do n+=Yx(r),r=r.return;while(r);var s=n}catch(i){s=`
Error generating stack: `+i.message+`
`+i.stack}return{value:e,source:t,stack:s,digest:null}}function Nl(e,t,n){return{value:e,source:null,stack:n??null,digest:t??null}}function Tc(e,t){try{console.error(t.value)}catch(n){setTimeout(function(){throw n})}}var jy=typeof WeakMap=="function"?WeakMap:Map;function P0(e,t,n){n=Gt(-1,n),n.tag=3,n.payload={element:null};var r=t.value;return n.callback=function(){Go||(Go=!0,Uc=r),Tc(e,t)},n}function A0(e,t,n){n=Gt(-1,n),n.tag=3;var r=e.type.getDerivedStateFromError;if(typeof r=="function"){var s=t.value;n.payload=function(){return r(s)},n.callback=function(){Tc(e,t)}}var i=e.stateNode;return i!==null&&typeof i.componentDidCatch=="function"&&(n.callback=function(){Tc(e,t),typeof r!="function"&&(bn===null?bn=new Set([this]):bn.add(this));var a=t.stack;this.componentDidCatch(t.value,{componentStack:a!==null?a:""})}),n}function Zf(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new jy;var s=new Set;r.set(t,s)}else s=r.get(t),s===void 0&&(s=new Set,r.set(t,s));s.has(n)||(s.add(n),e=My.bind(null,e,t,n),t.then(e,e))}function ep(e){do{var t;if((t=e.tag===13)&&(t=e.memoizedState,t=t!==null?t.dehydrated!==null:!0),t)return e;e=e.return}while(e!==null);return null}function tp(e,t,n,r,s){return e.mode&1?(e.flags|=65536,e.lanes=s,e):(e===t?e.flags|=65536:(e.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(t=Gt(-1,1),t.tag=2,yn(n,t,1))),n.lanes|=1),e)}var Ny=tn.ReactCurrentOwner,De=!1;function Oe(e,t,n,r){t.child=e===null?c0(t,null,n,r):Dr(t,e.child,n,r)}function np(e,t,n,r,s){n=n.render;var i=t.ref;return Tr(t,s),r=nd(e,t,n,r,i,s),n=rd(),e!==null&&!De?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~s,en(e,t,s)):(ee&&n&&Vu(t),t.flags|=1,Oe(e,t,r,s),t.child)}function rp(e,t,n,r,s){if(e===null){var i=n.type;return typeof i=="function"&&!pd(i)&&i.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(t.tag=15,t.type=i,I0(e,t,i,r,s)):(e=ko(n.type,null,r,t,t.mode,s),e.ref=t.ref,e.return=t,t.child=e)}if(i=e.child,!(e.lanes&s)){var a=i.memoizedProps;if(n=n.compare,n=n!==null?n:Qs,n(a,r)&&e.ref===t.ref)return en(e,t,s)}return t.flags|=1,e=kn(i,r),e.ref=t.ref,e.return=t,t.child=e}function I0(e,t,n,r,s){if(e!==null){var i=e.memoizedProps;if(Qs(i,r)&&e.ref===t.ref)if(De=!1,t.pendingProps=r=i,(e.lanes&s)!==0)e.flags&131072&&(De=!0);else return t.lanes=e.lanes,en(e,t,s)}return Oc(e,t,n,r,s)}function L0(e,t,n){var r=t.pendingProps,s=r.children,i=e!==null?e.memoizedState:null;if(r.mode==="hidden")if(!(t.mode&1))t.memoizedState={baseLanes:0,cachePool:null,transitions:null},X(_r,Qe),Qe|=n;else{if(!(n&1073741824))return e=i!==null?i.baseLanes|n:n,t.lanes=t.childLanes=1073741824,t.memoizedState={baseLanes:e,cachePool:null,transitions:null},t.updateQueue=null,X(_r,Qe),Qe|=e,null;t.memoizedState={baseLanes:0,cachePool:null,transitions:null},r=i!==null?i.baseLanes:n,X(_r,Qe),Qe|=r}else i!==null?(r=i.baseLanes|n,t.memoizedState=null):r=n,X(_r,Qe),Qe|=r;return Oe(e,t,s,n),t.child}function M0(e,t){var n=t.ref;(e===null&&n!==null||e!==null&&e.ref!==n)&&(t.flags|=512,t.flags|=2097152)}function Oc(e,t,n,r,s){var i=Ue(n)?qn:Te.current;return i=Mr(t,i),Tr(t,s),n=nd(e,t,n,r,i,s),r=rd(),e!==null&&!De?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~s,en(e,t,s)):(ee&&r&&Vu(t),t.flags|=1,Oe(e,t,n,s),t.child)}function sp(e,t,n,r,s){if(Ue(n)){var i=!0;Do(t)}else i=!1;if(Tr(t,s),t.stateNode===null)yo(e,t),O0(t,n,r),zc(t,n,r,s),r=!0;else if(e===null){var a=t.stateNode,l=t.memoizedProps;a.props=l;var c=a.context,u=n.contextType;typeof u=="object"&&u!==null?u=ft(u):(u=Ue(n)?qn:Te.current,u=Mr(t,u));var d=n.getDerivedStateFromProps,f=typeof d=="function"||typeof a.getSnapshotBeforeUpdate=="function";f||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(l!==r||c!==u)&&Jf(t,a,r,u),an=!1;var g=t.memoizedState;a.state=g,Vo(t,r,a,s),c=t.memoizedState,l!==r||g!==c||Fe.current||an?(typeof d=="function"&&(Rc(t,n,d,r),c=t.memoizedState),(l=an||Xf(t,n,l,r,g,c,u))?(f||typeof a.UNSAFE_componentWillMount!="function"&&typeof a.componentWillMount!="function"||(typeof a.componentWillMount=="function"&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount=="function"&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount=="function"&&(t.flags|=4194308)):(typeof a.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=c),a.props=r,a.state=c,a.context=u,r=l):(typeof a.componentDidMount=="function"&&(t.flags|=4194308),r=!1)}else{a=t.stateNode,d0(e,t),l=t.memoizedProps,u=t.type===t.elementType?l:mt(t.type,l),a.props=u,f=t.pendingProps,g=a.context,c=n.contextType,typeof c=="object"&&c!==null?c=ft(c):(c=Ue(n)?qn:Te.current,c=Mr(t,c));var y=n.getDerivedStateFromProps;(d=typeof y=="function"||typeof a.getSnapshotBeforeUpdate=="function")||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(l!==f||g!==c)&&Jf(t,a,r,c),an=!1,g=t.memoizedState,a.state=g,Vo(t,r,a,s);var h=t.memoizedState;l!==f||g!==h||Fe.current||an?(typeof y=="function"&&(Rc(t,n,y,r),h=t.memoizedState),(u=an||Xf(t,n,u,r,g,h,c)||!1)?(d||typeof a.UNSAFE_componentWillUpdate!="function"&&typeof a.componentWillUpdate!="function"||(typeof a.componentWillUpdate=="function"&&a.componentWillUpdate(r,h,c),typeof a.UNSAFE_componentWillUpdate=="function"&&a.UNSAFE_componentWillUpdate(r,h,c)),typeof a.componentDidUpdate=="function"&&(t.flags|=4),typeof a.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof a.componentDidUpdate!="function"||l===e.memoizedProps&&g===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||l===e.memoizedProps&&g===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=h),a.props=r,a.state=h,a.context=c,r=u):(typeof a.componentDidUpdate!="function"||l===e.memoizedProps&&g===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||l===e.memoizedProps&&g===e.memoizedState||(t.flags|=1024),r=!1)}return Pc(e,t,n,r,i,s)}function Pc(e,t,n,r,s,i){M0(e,t);var a=(t.flags&128)!==0;if(!r&&!a)return s&&Wf(t,n,!1),en(e,t,i);r=t.stateNode,Ny.current=t;var l=a&&typeof n.getDerivedStateFromError!="function"?null:r.render();return t.flags|=1,e!==null&&a?(t.child=Dr(t,e.child,null,i),t.child=Dr(t,null,l,i)):Oe(e,t,l,i),t.memoizedState=r.state,s&&Wf(t,n,!0),t.child}function $0(e){var t=e.stateNode;t.pendingContext?Bf(e,t.pendingContext,t.pendingContext!==t.context):t.context&&Bf(e,t.context,!1),Ju(e,t.containerInfo)}function ip(e,t,n,r,s){return $r(),qu(s),t.flags|=256,Oe(e,t,n,r),t.child}var Ac={dehydrated:null,treeContext:null,retryLane:0};function Ic(e){return{baseLanes:e,cachePool:null,transitions:null}}function D0(e,t,n){var r=t.pendingProps,s=te.current,i=!1,a=(t.flags&128)!==0,l;if((l=a)||(l=e!==null&&e.memoizedState===null?!1:(s&2)!==0),l?(i=!0,t.flags&=-129):(e===null||e.memoizedState!==null)&&(s|=1),X(te,s&1),e===null)return Ec(t),e=t.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?(t.mode&1?e.data==="$!"?t.lanes=8:t.lanes=1073741824:t.lanes=1,null):(a=r.children,e=r.fallback,i?(r=t.mode,i=t.child,a={mode:"hidden",children:a},!(r&1)&&i!==null?(i.childLanes=0,i.pendingProps=a):i=Ra(a,r,0,null),e=Wn(e,r,n,null),i.return=t,e.return=t,i.sibling=e,t.child=i,t.child.memoizedState=Ic(n),t.memoizedState=Ac,e):od(t,a));if(s=e.memoizedState,s!==null&&(l=s.dehydrated,l!==null))return _y(e,t,a,r,l,s,n);if(i){i=r.fallback,a=t.mode,s=e.child,l=s.sibling;var c={mode:"hidden",children:r.children};return!(a&1)&&t.child!==s?(r=t.child,r.childLanes=0,r.pendingProps=c,t.deletions=null):(r=kn(s,c),r.subtreeFlags=s.subtreeFlags&14680064),l!==null?i=kn(l,i):(i=Wn(i,a,n,null),i.flags|=2),i.return=t,r.return=t,r.sibling=i,t.child=r,r=i,i=t.child,a=e.child.memoizedState,a=a===null?Ic(n):{baseLanes:a.baseLanes|n,cachePool:null,transitions:a.transitions},i.memoizedState=a,i.childLanes=e.childLanes&~n,t.memoizedState=Ac,r}return i=e.child,e=i.sibling,r=kn(i,{mode:"visible",children:r.children}),!(t.mode&1)&&(r.lanes=n),r.return=t,r.sibling=null,e!==null&&(n=t.deletions,n===null?(t.deletions=[e],t.flags|=16):n.push(e)),t.child=r,t.memoizedState=null,r}function od(e,t){return t=Ra({mode:"visible",children:t},e.mode,0,null),t.return=e,e.child=t}function eo(e,t,n,r){return r!==null&&qu(r),Dr(t,e.child,null,n),e=od(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function _y(e,t,n,r,s,i,a){if(n)return t.flags&256?(t.flags&=-257,r=Nl(Error(R(422))),eo(e,t,a,r)):t.memoizedState!==null?(t.child=e.child,t.flags|=128,null):(i=r.fallback,s=t.mode,r=Ra({mode:"visible",children:r.children},s,0,null),i=Wn(i,s,a,null),i.flags|=2,r.return=t,i.return=t,r.sibling=i,t.child=r,t.mode&1&&Dr(t,e.child,null,a),t.child.memoizedState=Ic(a),t.memoizedState=Ac,i);if(!(t.mode&1))return eo(e,t,a,null);if(s.data==="$!"){if(r=s.nextSibling&&s.nextSibling.dataset,r)var l=r.dgst;return r=l,i=Error(R(419)),r=Nl(i,r,void 0),eo(e,t,a,r)}if(l=(a&e.childLanes)!==0,De||l){if(r=ke,r!==null){switch(a&-a){case 4:s=2;break;case 16:s=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:s=32;break;case 536870912:s=268435456;break;default:s=0}s=s&(r.suspendedLanes|a)?0:s,s!==0&&s!==i.retryLane&&(i.retryLane=s,Zt(e,s),jt(r,e,s,-1))}return fd(),r=Nl(Error(R(421))),eo(e,t,a,r)}return s.data==="$?"?(t.flags|=128,t.child=e.child,t=$y.bind(null,e),s._reactRetry=t,null):(e=i.treeContext,Ge=xn(s.nextSibling),Xe=t,ee=!0,vt=null,e!==null&&(it[ot++]=Kt,it[ot++]=Qt,it[ot++]=Kn,Kt=e.id,Qt=e.overflow,Kn=t),t=od(t,r.children),t.flags|=4096,t)}function op(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),Cc(e.return,t,n)}function _l(e,t,n,r,s){var i=e.memoizedState;i===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:s}:(i.isBackwards=t,i.rendering=null,i.renderingStartTime=0,i.last=r,i.tail=n,i.tailMode=s)}function F0(e,t,n){var r=t.pendingProps,s=r.revealOrder,i=r.tail;if(Oe(e,t,r.children,n),r=te.current,r&2)r=r&1|2,t.flags|=128;else{if(e!==null&&e.flags&128)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&op(e,n,t);else if(e.tag===19)op(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}r&=1}if(X(te,r),!(t.mode&1))t.memoizedState=null;else switch(s){case"forwards":for(n=t.child,s=null;n!==null;)e=n.alternate,e!==null&&Ho(e)===null&&(s=n),n=n.sibling;n=s,n===null?(s=t.child,t.child=null):(s=n.sibling,n.sibling=null),_l(t,!1,s,n,i);break;case"backwards":for(n=null,s=t.child,t.child=null;s!==null;){if(e=s.alternate,e!==null&&Ho(e)===null){t.child=s;break}e=s.sibling,s.sibling=n,n=s,s=e}_l(t,!0,n,null,i);break;case"together":_l(t,!1,null,null,void 0);break;default:t.memoizedState=null}return t.child}function yo(e,t){!(t.mode&1)&&e!==null&&(e.alternate=null,t.alternate=null,t.flags|=2)}function en(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),Gn|=t.lanes,!(n&t.childLanes))return null;if(e!==null&&t.child!==e.child)throw Error(R(153));if(t.child!==null){for(e=t.child,n=kn(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=kn(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function Sy(e,t,n){switch(t.tag){case 3:$0(t),$r();break;case 5:f0(t);break;case 1:Ue(t.type)&&Do(t);break;case 4:Ju(t,t.stateNode.containerInfo);break;case 10:var r=t.type._context,s=t.memoizedProps.value;X(Bo,r._currentValue),r._currentValue=s;break;case 13:if(r=t.memoizedState,r!==null)return r.dehydrated!==null?(X(te,te.current&1),t.flags|=128,null):n&t.child.childLanes?D0(e,t,n):(X(te,te.current&1),e=en(e,t,n),e!==null?e.sibling:null);X(te,te.current&1);break;case 19:if(r=(n&t.childLanes)!==0,e.flags&128){if(r)return F0(e,t,n);t.flags|=128}if(s=t.memoizedState,s!==null&&(s.rendering=null,s.tail=null,s.lastEffect=null),X(te,te.current),r)break;return null;case 22:case 23:return t.lanes=0,L0(e,t,n)}return en(e,t,n)}var U0,Lc,B0,W0;U0=function(e,t){for(var n=t.child;n!==null;){if(n.tag===5||n.tag===6)e.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};Lc=function(){};B0=function(e,t,n,r){var s=e.memoizedProps;if(s!==r){e=t.stateNode,Dn(It.current);var i=null;switch(n){case"input":s=sc(e,s),r=sc(e,r),i=[];break;case"select":s=ie({},s,{value:void 0}),r=ie({},r,{value:void 0}),i=[];break;case"textarea":s=ac(e,s),r=ac(e,r),i=[];break;default:typeof s.onClick!="function"&&typeof r.onClick=="function"&&(e.onclick=Mo)}cc(n,r);var a;n=null;for(u in s)if(!r.hasOwnProperty(u)&&s.hasOwnProperty(u)&&s[u]!=null)if(u==="style"){var l=s[u];for(a in l)l.hasOwnProperty(a)&&(n||(n={}),n[a]="")}else u!=="dangerouslySetInnerHTML"&&u!=="children"&&u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&u!=="autoFocus"&&(Us.hasOwnProperty(u)?i||(i=[]):(i=i||[]).push(u,null));for(u in r){var c=r[u];if(l=s!=null?s[u]:void 0,r.hasOwnProperty(u)&&c!==l&&(c!=null||l!=null))if(u==="style")if(l){for(a in l)!l.hasOwnProperty(a)||c&&c.hasOwnProperty(a)||(n||(n={}),n[a]="");for(a in c)c.hasOwnProperty(a)&&l[a]!==c[a]&&(n||(n={}),n[a]=c[a])}else n||(i||(i=[]),i.push(u,n)),n=c;else u==="dangerouslySetInnerHTML"?(c=c?c.__html:void 0,l=l?l.__html:void 0,c!=null&&l!==c&&(i=i||[]).push(u,c)):u==="children"?typeof c!="string"&&typeof c!="number"||(i=i||[]).push(u,""+c):u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&(Us.hasOwnProperty(u)?(c!=null&&u==="onScroll"&&J("scroll",e),i||l===c||(i=[])):(i=i||[]).push(u,c))}n&&(i=i||[]).push("style",n);var u=i;(t.updateQueue=u)&&(t.flags|=4)}};W0=function(e,t,n,r){n!==r&&(t.flags|=4)};function ds(e,t){if(!ee)switch(e.tailMode){case"hidden":t=e.tail;for(var n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null;break;case"collapsed":n=e.tail;for(var r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null}}function Ce(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var s=e.child;s!==null;)n|=s.lanes|s.childLanes,r|=s.subtreeFlags&14680064,r|=s.flags&14680064,s.return=e,s=s.sibling;else for(s=e.child;s!==null;)n|=s.lanes|s.childLanes,r|=s.subtreeFlags,r|=s.flags,s.return=e,s=s.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function Ey(e,t,n){var r=t.pendingProps;switch(Hu(t),t.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Ce(t),null;case 1:return Ue(t.type)&&$o(),Ce(t),null;case 3:return r=t.stateNode,Fr(),Z(Fe),Z(Te),ed(),r.pendingContext&&(r.context=r.pendingContext,r.pendingContext=null),(e===null||e.child===null)&&(Ji(t)?t.flags|=4:e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,vt!==null&&(Vc(vt),vt=null))),Lc(e,t),Ce(t),null;case 5:Zu(t);var s=Dn(Zs.current);if(n=t.type,e!==null&&t.stateNode!=null)B0(e,t,n,r,s),e.ref!==t.ref&&(t.flags|=512,t.flags|=2097152);else{if(!r){if(t.stateNode===null)throw Error(R(166));return Ce(t),null}if(e=Dn(It.current),Ji(t)){r=t.stateNode,n=t.type;var i=t.memoizedProps;switch(r[Pt]=t,r[Xs]=i,e=(t.mode&1)!==0,n){case"dialog":J("cancel",r),J("close",r);break;case"iframe":case"object":case"embed":J("load",r);break;case"video":case"audio":for(s=0;s<Ss.length;s++)J(Ss[s],r);break;case"source":J("error",r);break;case"img":case"image":case"link":J("error",r),J("load",r);break;case"details":J("toggle",r);break;case"input":mf(r,i),J("invalid",r);break;case"select":r._wrapperState={wasMultiple:!!i.multiple},J("invalid",r);break;case"textarea":vf(r,i),J("invalid",r)}cc(n,i),s=null;for(var a in i)if(i.hasOwnProperty(a)){var l=i[a];a==="children"?typeof l=="string"?r.textContent!==l&&(i.suppressHydrationWarning!==!0&&Xi(r.textContent,l,e),s=["children",l]):typeof l=="number"&&r.textContent!==""+l&&(i.suppressHydrationWarning!==!0&&Xi(r.textContent,l,e),s=["children",""+l]):Us.hasOwnProperty(a)&&l!=null&&a==="onScroll"&&J("scroll",r)}switch(n){case"input":Wi(r),gf(r,i,!0);break;case"textarea":Wi(r),xf(r);break;case"select":case"option":break;default:typeof i.onClick=="function"&&(r.onclick=Mo)}r=s,t.updateQueue=r,r!==null&&(t.flags|=4)}else{a=s.nodeType===9?s:s.ownerDocument,e==="http://www.w3.org/1999/xhtml"&&(e=vm(n)),e==="http://www.w3.org/1999/xhtml"?n==="script"?(e=a.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):typeof r.is=="string"?e=a.createElement(n,{is:r.is}):(e=a.createElement(n),n==="select"&&(a=e,r.multiple?a.multiple=!0:r.size&&(a.size=r.size))):e=a.createElementNS(e,n),e[Pt]=t,e[Xs]=r,U0(e,t,!1,!1),t.stateNode=e;e:{switch(a=uc(n,r),n){case"dialog":J("cancel",e),J("close",e),s=r;break;case"iframe":case"object":case"embed":J("load",e),s=r;break;case"video":case"audio":for(s=0;s<Ss.length;s++)J(Ss[s],e);s=r;break;case"source":J("error",e),s=r;break;case"img":case"image":case"link":J("error",e),J("load",e),s=r;break;case"details":J("toggle",e),s=r;break;case"input":mf(e,r),s=sc(e,r),J("invalid",e);break;case"option":s=r;break;case"select":e._wrapperState={wasMultiple:!!r.multiple},s=ie({},r,{value:void 0}),J("invalid",e);break;case"textarea":vf(e,r),s=ac(e,r),J("invalid",e);break;default:s=r}cc(n,s),l=s;for(i in l)if(l.hasOwnProperty(i)){var c=l[i];i==="style"?bm(e,c):i==="dangerouslySetInnerHTML"?(c=c?c.__html:void 0,c!=null&&xm(e,c)):i==="children"?typeof c=="string"?(n!=="textarea"||c!=="")&&Bs(e,c):typeof c=="number"&&Bs(e,""+c):i!=="suppressContentEditableWarning"&&i!=="suppressHydrationWarning"&&i!=="autoFocus"&&(Us.hasOwnProperty(i)?c!=null&&i==="onScroll"&&J("scroll",e):c!=null&&zu(e,i,c,a))}switch(n){case"input":Wi(e),gf(e,r,!1);break;case"textarea":Wi(e),xf(e);break;case"option":r.value!=null&&e.setAttribute("value",""+Nn(r.value));break;case"select":e.multiple=!!r.multiple,i=r.value,i!=null?Er(e,!!r.multiple,i,!1):r.defaultValue!=null&&Er(e,!!r.multiple,r.defaultValue,!0);break;default:typeof s.onClick=="function"&&(e.onclick=Mo)}switch(n){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break e;case"img":r=!0;break e;default:r=!1}}r&&(t.flags|=4)}t.ref!==null&&(t.flags|=512,t.flags|=2097152)}return Ce(t),null;case 6:if(e&&t.stateNode!=null)W0(e,t,e.memoizedProps,r);else{if(typeof r!="string"&&t.stateNode===null)throw Error(R(166));if(n=Dn(Zs.current),Dn(It.current),Ji(t)){if(r=t.stateNode,n=t.memoizedProps,r[Pt]=t,(i=r.nodeValue!==n)&&(e=Xe,e!==null))switch(e.tag){case 3:Xi(r.nodeValue,n,(e.mode&1)!==0);break;case 5:e.memoizedProps.suppressHydrationWarning!==!0&&Xi(r.nodeValue,n,(e.mode&1)!==0)}i&&(t.flags|=4)}else r=(n.nodeType===9?n:n.ownerDocument).createTextNode(r),r[Pt]=t,t.stateNode=r}return Ce(t),null;case 13:if(Z(te),r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(ee&&Ge!==null&&t.mode&1&&!(t.flags&128))a0(),$r(),t.flags|=98560,i=!1;else if(i=Ji(t),r!==null&&r.dehydrated!==null){if(e===null){if(!i)throw Error(R(318));if(i=t.memoizedState,i=i!==null?i.dehydrated:null,!i)throw Error(R(317));i[Pt]=t}else $r(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;Ce(t),i=!1}else vt!==null&&(Vc(vt),vt=null),i=!0;if(!i)return t.flags&65536?t:null}return t.flags&128?(t.lanes=n,t):(r=r!==null,r!==(e!==null&&e.memoizedState!==null)&&r&&(t.child.flags|=8192,t.mode&1&&(e===null||te.current&1?ve===0&&(ve=3):fd())),t.updateQueue!==null&&(t.flags|=4),Ce(t),null);case 4:return Fr(),Lc(e,t),e===null&&Gs(t.stateNode.containerInfo),Ce(t),null;case 10:return Gu(t.type._context),Ce(t),null;case 17:return Ue(t.type)&&$o(),Ce(t),null;case 19:if(Z(te),i=t.memoizedState,i===null)return Ce(t),null;if(r=(t.flags&128)!==0,a=i.rendering,a===null)if(r)ds(i,!1);else{if(ve!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if(a=Ho(e),a!==null){for(t.flags|=128,ds(i,!1),r=a.updateQueue,r!==null&&(t.updateQueue=r,t.flags|=4),t.subtreeFlags=0,r=n,n=t.child;n!==null;)i=n,e=r,i.flags&=14680066,a=i.alternate,a===null?(i.childLanes=0,i.lanes=e,i.child=null,i.subtreeFlags=0,i.memoizedProps=null,i.memoizedState=null,i.updateQueue=null,i.dependencies=null,i.stateNode=null):(i.childLanes=a.childLanes,i.lanes=a.lanes,i.child=a.child,i.subtreeFlags=0,i.deletions=null,i.memoizedProps=a.memoizedProps,i.memoizedState=a.memoizedState,i.updateQueue=a.updateQueue,i.type=a.type,e=a.dependencies,i.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),n=n.sibling;return X(te,te.current&1|2),t.child}e=e.sibling}i.tail!==null&&ce()>Br&&(t.flags|=128,r=!0,ds(i,!1),t.lanes=4194304)}else{if(!r)if(e=Ho(a),e!==null){if(t.flags|=128,r=!0,n=e.updateQueue,n!==null&&(t.updateQueue=n,t.flags|=4),ds(i,!0),i.tail===null&&i.tailMode==="hidden"&&!a.alternate&&!ee)return Ce(t),null}else 2*ce()-i.renderingStartTime>Br&&n!==1073741824&&(t.flags|=128,r=!0,ds(i,!1),t.lanes=4194304);i.isBackwards?(a.sibling=t.child,t.child=a):(n=i.last,n!==null?n.sibling=a:t.child=a,i.last=a)}return i.tail!==null?(t=i.tail,i.rendering=t,i.tail=t.sibling,i.renderingStartTime=ce(),t.sibling=null,n=te.current,X(te,r?n&1|2:n&1),t):(Ce(t),null);case 22:case 23:return dd(),r=t.memoizedState!==null,e!==null&&e.memoizedState!==null!==r&&(t.flags|=8192),r&&t.mode&1?Qe&1073741824&&(Ce(t),t.subtreeFlags&6&&(t.flags|=8192)):Ce(t),null;case 24:return null;case 25:return null}throw Error(R(156,t.tag))}function Cy(e,t){switch(Hu(t),t.tag){case 1:return Ue(t.type)&&$o(),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Fr(),Z(Fe),Z(Te),ed(),e=t.flags,e&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 5:return Zu(t),null;case 13:if(Z(te),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(R(340));$r()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return Z(te),null;case 4:return Fr(),null;case 10:return Gu(t.type._context),null;case 22:case 23:return dd(),null;case 24:return null;default:return null}}var to=!1,ze=!1,Ry=typeof WeakSet=="function"?WeakSet:Set,L=null;function Nr(e,t){var n=e.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(r){ae(e,t,r)}else n.current=null}function Mc(e,t,n){try{n()}catch(r){ae(e,t,r)}}var ap=!1;function zy(e,t){if(bc=Ao,e=Qm(),Wu(e)){if("selectionStart"in e)var n={start:e.selectionStart,end:e.selectionEnd};else e:{n=(n=e.ownerDocument)&&n.defaultView||window;var r=n.getSelection&&n.getSelection();if(r&&r.rangeCount!==0){n=r.anchorNode;var s=r.anchorOffset,i=r.focusNode;r=r.focusOffset;try{n.nodeType,i.nodeType}catch{n=null;break e}var a=0,l=-1,c=-1,u=0,d=0,f=e,g=null;t:for(;;){for(var y;f!==n||s!==0&&f.nodeType!==3||(l=a+s),f!==i||r!==0&&f.nodeType!==3||(c=a+r),f.nodeType===3&&(a+=f.nodeValue.length),(y=f.firstChild)!==null;)g=f,f=y;for(;;){if(f===e)break t;if(g===n&&++u===s&&(l=a),g===i&&++d===r&&(c=a),(y=f.nextSibling)!==null)break;f=g,g=f.parentNode}f=y}n=l===-1||c===-1?null:{start:l,end:c}}else n=null}n=n||{start:0,end:0}}else n=null;for(wc={focusedElem:e,selectionRange:n},Ao=!1,L=t;L!==null;)if(t=L,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,L=e;else for(;L!==null;){t=L;try{var h=t.alternate;if(t.flags&1024)switch(t.tag){case 0:case 11:case 15:break;case 1:if(h!==null){var w=h.memoizedProps,k=h.memoizedState,v=t.stateNode,x=v.getSnapshotBeforeUpdate(t.elementType===t.type?w:mt(t.type,w),k);v.__reactInternalSnapshotBeforeUpdate=x}break;case 3:var m=t.stateNode.containerInfo;m.nodeType===1?m.textContent="":m.nodeType===9&&m.documentElement&&m.removeChild(m.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(R(163))}}catch(p){ae(t,t.return,p)}if(e=t.sibling,e!==null){e.return=t.return,L=e;break}L=t.return}return h=ap,ap=!1,h}function As(e,t,n){var r=t.updateQueue;if(r=r!==null?r.lastEffect:null,r!==null){var s=r=r.next;do{if((s.tag&e)===e){var i=s.destroy;s.destroy=void 0,i!==void 0&&Mc(t,n,i)}s=s.next}while(s!==r)}}function Ea(e,t){if(t=t.updateQueue,t=t!==null?t.lastEffect:null,t!==null){var n=t=t.next;do{if((n.tag&e)===e){var r=n.create;n.destroy=r()}n=n.next}while(n!==t)}}function $c(e){var t=e.ref;if(t!==null){var n=e.stateNode;switch(e.tag){case 5:e=n;break;default:e=n}typeof t=="function"?t(e):t.current=e}}function V0(e){var t=e.alternate;t!==null&&(e.alternate=null,V0(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&(delete t[Pt],delete t[Xs],delete t[Nc],delete t[fy],delete t[py])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function H0(e){return e.tag===5||e.tag===3||e.tag===4}function lp(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||H0(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Dc(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.nodeType===8?n.parentNode.insertBefore(e,t):n.insertBefore(e,t):(n.nodeType===8?(t=n.parentNode,t.insertBefore(e,n)):(t=n,t.appendChild(e)),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=Mo));else if(r!==4&&(e=e.child,e!==null))for(Dc(e,t,n),e=e.sibling;e!==null;)Dc(e,t,n),e=e.sibling}function Fc(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.insertBefore(e,t):n.appendChild(e);else if(r!==4&&(e=e.child,e!==null))for(Fc(e,t,n),e=e.sibling;e!==null;)Fc(e,t,n),e=e.sibling}var Ne=null,gt=!1;function nn(e,t,n){for(n=n.child;n!==null;)q0(e,t,n),n=n.sibling}function q0(e,t,n){if(At&&typeof At.onCommitFiberUnmount=="function")try{At.onCommitFiberUnmount(ya,n)}catch{}switch(n.tag){case 5:ze||Nr(n,t);case 6:var r=Ne,s=gt;Ne=null,nn(e,t,n),Ne=r,gt=s,Ne!==null&&(gt?(e=Ne,n=n.stateNode,e.nodeType===8?e.parentNode.removeChild(n):e.removeChild(n)):Ne.removeChild(n.stateNode));break;case 18:Ne!==null&&(gt?(e=Ne,n=n.stateNode,e.nodeType===8?xl(e.parentNode,n):e.nodeType===1&&xl(e,n),qs(e)):xl(Ne,n.stateNode));break;case 4:r=Ne,s=gt,Ne=n.stateNode.containerInfo,gt=!0,nn(e,t,n),Ne=r,gt=s;break;case 0:case 11:case 14:case 15:if(!ze&&(r=n.updateQueue,r!==null&&(r=r.lastEffect,r!==null))){s=r=r.next;do{var i=s,a=i.destroy;i=i.tag,a!==void 0&&(i&2||i&4)&&Mc(n,t,a),s=s.next}while(s!==r)}nn(e,t,n);break;case 1:if(!ze&&(Nr(n,t),r=n.stateNode,typeof r.componentWillUnmount=="function"))try{r.props=n.memoizedProps,r.state=n.memoizedState,r.componentWillUnmount()}catch(l){ae(n,t,l)}nn(e,t,n);break;case 21:nn(e,t,n);break;case 22:n.mode&1?(ze=(r=ze)||n.memoizedState!==null,nn(e,t,n),ze=r):nn(e,t,n);break;default:nn(e,t,n)}}function cp(e){var t=e.updateQueue;if(t!==null){e.updateQueue=null;var n=e.stateNode;n===null&&(n=e.stateNode=new Ry),t.forEach(function(r){var s=Dy.bind(null,e,r);n.has(r)||(n.add(r),r.then(s,s))})}}function ht(e,t){var n=t.deletions;if(n!==null)for(var r=0;r<n.length;r++){var s=n[r];try{var i=e,a=t,l=a;e:for(;l!==null;){switch(l.tag){case 5:Ne=l.stateNode,gt=!1;break e;case 3:Ne=l.stateNode.containerInfo,gt=!0;break e;case 4:Ne=l.stateNode.containerInfo,gt=!0;break e}l=l.return}if(Ne===null)throw Error(R(160));q0(i,a,s),Ne=null,gt=!1;var c=s.alternate;c!==null&&(c.return=null),s.return=null}catch(u){ae(s,t,u)}}if(t.subtreeFlags&12854)for(t=t.child;t!==null;)K0(t,e),t=t.sibling}function K0(e,t){var n=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(ht(t,e),Ct(e),r&4){try{As(3,e,e.return),Ea(3,e)}catch(w){ae(e,e.return,w)}try{As(5,e,e.return)}catch(w){ae(e,e.return,w)}}break;case 1:ht(t,e),Ct(e),r&512&&n!==null&&Nr(n,n.return);break;case 5:if(ht(t,e),Ct(e),r&512&&n!==null&&Nr(n,n.return),e.flags&32){var s=e.stateNode;try{Bs(s,"")}catch(w){ae(e,e.return,w)}}if(r&4&&(s=e.stateNode,s!=null)){var i=e.memoizedProps,a=n!==null?n.memoizedProps:i,l=e.type,c=e.updateQueue;if(e.updateQueue=null,c!==null)try{l==="input"&&i.type==="radio"&&i.name!=null&&mm(s,i),uc(l,a);var u=uc(l,i);for(a=0;a<c.length;a+=2){var d=c[a],f=c[a+1];d==="style"?bm(s,f):d==="dangerouslySetInnerHTML"?xm(s,f):d==="children"?Bs(s,f):zu(s,d,f,u)}switch(l){case"input":ic(s,i);break;case"textarea":gm(s,i);break;case"select":var g=s._wrapperState.wasMultiple;s._wrapperState.wasMultiple=!!i.multiple;var y=i.value;y!=null?Er(s,!!i.multiple,y,!1):g!==!!i.multiple&&(i.defaultValue!=null?Er(s,!!i.multiple,i.defaultValue,!0):Er(s,!!i.multiple,i.multiple?[]:"",!1))}s[Xs]=i}catch(w){ae(e,e.return,w)}}break;case 6:if(ht(t,e),Ct(e),r&4){if(e.stateNode===null)throw Error(R(162));s=e.stateNode,i=e.memoizedProps;try{s.nodeValue=i}catch(w){ae(e,e.return,w)}}break;case 3:if(ht(t,e),Ct(e),r&4&&n!==null&&n.memoizedState.isDehydrated)try{qs(t.containerInfo)}catch(w){ae(e,e.return,w)}break;case 4:ht(t,e),Ct(e);break;case 13:ht(t,e),Ct(e),s=e.child,s.flags&8192&&(i=s.memoizedState!==null,s.stateNode.isHidden=i,!i||s.alternate!==null&&s.alternate.memoizedState!==null||(cd=ce())),r&4&&cp(e);break;case 22:if(d=n!==null&&n.memoizedState!==null,e.mode&1?(ze=(u=ze)||d,ht(t,e),ze=u):ht(t,e),Ct(e),r&8192){if(u=e.memoizedState!==null,(e.stateNode.isHidden=u)&&!d&&e.mode&1)for(L=e,d=e.child;d!==null;){for(f=L=d;L!==null;){switch(g=L,y=g.child,g.tag){case 0:case 11:case 14:case 15:As(4,g,g.return);break;case 1:Nr(g,g.return);var h=g.stateNode;if(typeof h.componentWillUnmount=="function"){r=g,n=g.return;try{t=r,h.props=t.memoizedProps,h.state=t.memoizedState,h.componentWillUnmount()}catch(w){ae(r,n,w)}}break;case 5:Nr(g,g.return);break;case 22:if(g.memoizedState!==null){dp(f);continue}}y!==null?(y.return=g,L=y):dp(f)}d=d.sibling}e:for(d=null,f=e;;){if(f.tag===5){if(d===null){d=f;try{s=f.stateNode,u?(i=s.style,typeof i.setProperty=="function"?i.setProperty("display","none","important"):i.display="none"):(l=f.stateNode,c=f.memoizedProps.style,a=c!=null&&c.hasOwnProperty("display")?c.display:null,l.style.display=ym("display",a))}catch(w){ae(e,e.return,w)}}}else if(f.tag===6){if(d===null)try{f.stateNode.nodeValue=u?"":f.memoizedProps}catch(w){ae(e,e.return,w)}}else if((f.tag!==22&&f.tag!==23||f.memoizedState===null||f===e)&&f.child!==null){f.child.return=f,f=f.child;continue}if(f===e)break e;for(;f.sibling===null;){if(f.return===null||f.return===e)break e;d===f&&(d=null),f=f.return}d===f&&(d=null),f.sibling.return=f.return,f=f.sibling}}break;case 19:ht(t,e),Ct(e),r&4&&cp(e);break;case 21:break;default:ht(t,e),Ct(e)}}function Ct(e){var t=e.flags;if(t&2){try{e:{for(var n=e.return;n!==null;){if(H0(n)){var r=n;break e}n=n.return}throw Error(R(160))}switch(r.tag){case 5:var s=r.stateNode;r.flags&32&&(Bs(s,""),r.flags&=-33);var i=lp(e);Fc(e,i,s);break;case 3:case 4:var a=r.stateNode.containerInfo,l=lp(e);Dc(e,l,a);break;default:throw Error(R(161))}}catch(c){ae(e,e.return,c)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function Ty(e,t,n){L=e,Q0(e)}function Q0(e,t,n){for(var r=(e.mode&1)!==0;L!==null;){var s=L,i=s.child;if(s.tag===22&&r){var a=s.memoizedState!==null||to;if(!a){var l=s.alternate,c=l!==null&&l.memoizedState!==null||ze;l=to;var u=ze;if(to=a,(ze=c)&&!u)for(L=s;L!==null;)a=L,c=a.child,a.tag===22&&a.memoizedState!==null?fp(s):c!==null?(c.return=a,L=c):fp(s);for(;i!==null;)L=i,Q0(i),i=i.sibling;L=s,to=l,ze=u}up(e)}else s.subtreeFlags&8772&&i!==null?(i.return=s,L=i):up(e)}}function up(e){for(;L!==null;){var t=L;if(t.flags&8772){var n=t.alternate;try{if(t.flags&8772)switch(t.tag){case 0:case 11:case 15:ze||Ea(5,t);break;case 1:var r=t.stateNode;if(t.flags&4&&!ze)if(n===null)r.componentDidMount();else{var s=t.elementType===t.type?n.memoizedProps:mt(t.type,n.memoizedProps);r.componentDidUpdate(s,n.memoizedState,r.__reactInternalSnapshotBeforeUpdate)}var i=t.updateQueue;i!==null&&Qf(t,i,r);break;case 3:var a=t.updateQueue;if(a!==null){if(n=null,t.child!==null)switch(t.child.tag){case 5:n=t.child.stateNode;break;case 1:n=t.child.stateNode}Qf(t,a,n)}break;case 5:var l=t.stateNode;if(n===null&&t.flags&4){n=l;var c=t.memoizedProps;switch(t.type){case"button":case"input":case"select":case"textarea":c.autoFocus&&n.focus();break;case"img":c.src&&(n.src=c.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(t.memoizedState===null){var u=t.alternate;if(u!==null){var d=u.memoizedState;if(d!==null){var f=d.dehydrated;f!==null&&qs(f)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(R(163))}ze||t.flags&512&&$c(t)}catch(g){ae(t,t.return,g)}}if(t===e){L=null;break}if(n=t.sibling,n!==null){n.return=t.return,L=n;break}L=t.return}}function dp(e){for(;L!==null;){var t=L;if(t===e){L=null;break}var n=t.sibling;if(n!==null){n.return=t.return,L=n;break}L=t.return}}function fp(e){for(;L!==null;){var t=L;try{switch(t.tag){case 0:case 11:case 15:var n=t.return;try{Ea(4,t)}catch(c){ae(t,n,c)}break;case 1:var r=t.stateNode;if(typeof r.componentDidMount=="function"){var s=t.return;try{r.componentDidMount()}catch(c){ae(t,s,c)}}var i=t.return;try{$c(t)}catch(c){ae(t,i,c)}break;case 5:var a=t.return;try{$c(t)}catch(c){ae(t,a,c)}}}catch(c){ae(t,t.return,c)}if(t===e){L=null;break}var l=t.sibling;if(l!==null){l.return=t.return,L=l;break}L=t.return}}var Oy=Math.ceil,Qo=tn.ReactCurrentDispatcher,ad=tn.ReactCurrentOwner,dt=tn.ReactCurrentBatchConfig,K=0,ke=null,pe=null,_e=0,Qe=0,_r=En(0),ve=0,ri=null,Gn=0,Ca=0,ld=0,Is=null,$e=null,cd=0,Br=1/0,Wt=null,Go=!1,Uc=null,bn=null,no=!1,dn=null,Yo=0,Ls=0,Bc=null,bo=-1,wo=0;function Pe(){return K&6?ce():bo!==-1?bo:bo=ce()}function wn(e){return e.mode&1?K&2&&_e!==0?_e&-_e:my.transition!==null?(wo===0&&(wo=Om()),wo):(e=G,e!==0||(e=window.event,e=e===void 0?16:Dm(e.type)),e):1}function jt(e,t,n,r){if(50<Ls)throw Ls=0,Bc=null,Error(R(185));wi(e,n,r),(!(K&2)||e!==ke)&&(e===ke&&(!(K&2)&&(Ca|=n),ve===4&&cn(e,_e)),Be(e,r),n===1&&K===0&&!(t.mode&1)&&(Br=ce()+500,Na&&Cn()))}function Be(e,t){var n=e.callbackNode;m1(e,t);var r=Po(e,e===ke?_e:0);if(r===0)n!==null&&wf(n),e.callbackNode=null,e.callbackPriority=0;else if(t=r&-r,e.callbackPriority!==t){if(n!=null&&wf(n),t===1)e.tag===0?hy(pp.bind(null,e)):s0(pp.bind(null,e)),uy(function(){!(K&6)&&Cn()}),n=null;else{switch(Pm(r)){case 1:n=Iu;break;case 4:n=zm;break;case 16:n=Oo;break;case 536870912:n=Tm;break;default:n=Oo}n=ng(n,G0.bind(null,e))}e.callbackPriority=t,e.callbackNode=n}}function G0(e,t){if(bo=-1,wo=0,K&6)throw Error(R(327));var n=e.callbackNode;if(Or()&&e.callbackNode!==n)return null;var r=Po(e,e===ke?_e:0);if(r===0)return null;if(r&30||r&e.expiredLanes||t)t=Xo(e,r);else{t=r;var s=K;K|=2;var i=X0();(ke!==e||_e!==t)&&(Wt=null,Br=ce()+500,Bn(e,t));do try{Iy();break}catch(l){Y0(e,l)}while(!0);Qu(),Qo.current=i,K=s,pe!==null?t=0:(ke=null,_e=0,t=ve)}if(t!==0){if(t===2&&(s=mc(e),s!==0&&(r=s,t=Wc(e,s))),t===1)throw n=ri,Bn(e,0),cn(e,r),Be(e,ce()),n;if(t===6)cn(e,r);else{if(s=e.current.alternate,!(r&30)&&!Py(s)&&(t=Xo(e,r),t===2&&(i=mc(e),i!==0&&(r=i,t=Wc(e,i))),t===1))throw n=ri,Bn(e,0),cn(e,r),Be(e,ce()),n;switch(e.finishedWork=s,e.finishedLanes=r,t){case 0:case 1:throw Error(R(345));case 2:In(e,$e,Wt);break;case 3:if(cn(e,r),(r&130023424)===r&&(t=cd+500-ce(),10<t)){if(Po(e,0)!==0)break;if(s=e.suspendedLanes,(s&r)!==r){Pe(),e.pingedLanes|=e.suspendedLanes&s;break}e.timeoutHandle=jc(In.bind(null,e,$e,Wt),t);break}In(e,$e,Wt);break;case 4:if(cn(e,r),(r&4194240)===r)break;for(t=e.eventTimes,s=-1;0<r;){var a=31-kt(r);i=1<<a,a=t[a],a>s&&(s=a),r&=~i}if(r=s,r=ce()-r,r=(120>r?120:480>r?480:1080>r?1080:1920>r?1920:3e3>r?3e3:4320>r?4320:1960*Oy(r/1960))-r,10<r){e.timeoutHandle=jc(In.bind(null,e,$e,Wt),r);break}In(e,$e,Wt);break;case 5:In(e,$e,Wt);break;default:throw Error(R(329))}}}return Be(e,ce()),e.callbackNode===n?G0.bind(null,e):null}function Wc(e,t){var n=Is;return e.current.memoizedState.isDehydrated&&(Bn(e,t).flags|=256),e=Xo(e,t),e!==2&&(t=$e,$e=n,t!==null&&Vc(t)),e}function Vc(e){$e===null?$e=e:$e.push.apply($e,e)}function Py(e){for(var t=e;;){if(t.flags&16384){var n=t.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var r=0;r<n.length;r++){var s=n[r],i=s.getSnapshot;s=s.value;try{if(!Nt(i(),s))return!1}catch{return!1}}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function cn(e,t){for(t&=~ld,t&=~Ca,e.suspendedLanes|=t,e.pingedLanes&=~t,e=e.expirationTimes;0<t;){var n=31-kt(t),r=1<<n;e[n]=-1,t&=~r}}function pp(e){if(K&6)throw Error(R(327));Or();var t=Po(e,0);if(!(t&1))return Be(e,ce()),null;var n=Xo(e,t);if(e.tag!==0&&n===2){var r=mc(e);r!==0&&(t=r,n=Wc(e,r))}if(n===1)throw n=ri,Bn(e,0),cn(e,t),Be(e,ce()),n;if(n===6)throw Error(R(345));return e.finishedWork=e.current.alternate,e.finishedLanes=t,In(e,$e,Wt),Be(e,ce()),null}function ud(e,t){var n=K;K|=1;try{return e(t)}finally{K=n,K===0&&(Br=ce()+500,Na&&Cn())}}function Yn(e){dn!==null&&dn.tag===0&&!(K&6)&&Or();var t=K;K|=1;var n=dt.transition,r=G;try{if(dt.transition=null,G=1,e)return e()}finally{G=r,dt.transition=n,K=t,!(K&6)&&Cn()}}function dd(){Qe=_r.current,Z(_r)}function Bn(e,t){e.finishedWork=null,e.finishedLanes=0;var n=e.timeoutHandle;if(n!==-1&&(e.timeoutHandle=-1,cy(n)),pe!==null)for(n=pe.return;n!==null;){var r=n;switch(Hu(r),r.tag){case 1:r=r.type.childContextTypes,r!=null&&$o();break;case 3:Fr(),Z(Fe),Z(Te),ed();break;case 5:Zu(r);break;case 4:Fr();break;case 13:Z(te);break;case 19:Z(te);break;case 10:Gu(r.type._context);break;case 22:case 23:dd()}n=n.return}if(ke=e,pe=e=kn(e.current,null),_e=Qe=t,ve=0,ri=null,ld=Ca=Gn=0,$e=Is=null,$n!==null){for(t=0;t<$n.length;t++)if(n=$n[t],r=n.interleaved,r!==null){n.interleaved=null;var s=r.next,i=n.pending;if(i!==null){var a=i.next;i.next=s,r.next=a}n.pending=r}$n=null}return e}function Y0(e,t){do{var n=pe;try{if(Qu(),vo.current=Ko,qo){for(var r=re.memoizedState;r!==null;){var s=r.queue;s!==null&&(s.pending=null),r=r.next}qo=!1}if(Qn=0,be=ge=re=null,Ps=!1,ei=0,ad.current=null,n===null||n.return===null){ve=1,ri=t,pe=null;break}e:{var i=e,a=n.return,l=n,c=t;if(t=_e,l.flags|=32768,c!==null&&typeof c=="object"&&typeof c.then=="function"){var u=c,d=l,f=d.tag;if(!(d.mode&1)&&(f===0||f===11||f===15)){var g=d.alternate;g?(d.updateQueue=g.updateQueue,d.memoizedState=g.memoizedState,d.lanes=g.lanes):(d.updateQueue=null,d.memoizedState=null)}var y=ep(a);if(y!==null){y.flags&=-257,tp(y,a,l,i,t),y.mode&1&&Zf(i,u,t),t=y,c=u;var h=t.updateQueue;if(h===null){var w=new Set;w.add(c),t.updateQueue=w}else h.add(c);break e}else{if(!(t&1)){Zf(i,u,t),fd();break e}c=Error(R(426))}}else if(ee&&l.mode&1){var k=ep(a);if(k!==null){!(k.flags&65536)&&(k.flags|=256),tp(k,a,l,i,t),qu(Ur(c,l));break e}}i=c=Ur(c,l),ve!==4&&(ve=2),Is===null?Is=[i]:Is.push(i),i=a;do{switch(i.tag){case 3:i.flags|=65536,t&=-t,i.lanes|=t;var v=P0(i,c,t);Kf(i,v);break e;case 1:l=c;var x=i.type,m=i.stateNode;if(!(i.flags&128)&&(typeof x.getDerivedStateFromError=="function"||m!==null&&typeof m.componentDidCatch=="function"&&(bn===null||!bn.has(m)))){i.flags|=65536,t&=-t,i.lanes|=t;var p=A0(i,l,t);Kf(i,p);break e}}i=i.return}while(i!==null)}Z0(n)}catch(j){t=j,pe===n&&n!==null&&(pe=n=n.return);continue}break}while(!0)}function X0(){var e=Qo.current;return Qo.current=Ko,e===null?Ko:e}function fd(){(ve===0||ve===3||ve===2)&&(ve=4),ke===null||!(Gn&268435455)&&!(Ca&268435455)||cn(ke,_e)}function Xo(e,t){var n=K;K|=2;var r=X0();(ke!==e||_e!==t)&&(Wt=null,Bn(e,t));do try{Ay();break}catch(s){Y0(e,s)}while(!0);if(Qu(),K=n,Qo.current=r,pe!==null)throw Error(R(261));return ke=null,_e=0,ve}function Ay(){for(;pe!==null;)J0(pe)}function Iy(){for(;pe!==null&&!o1();)J0(pe)}function J0(e){var t=tg(e.alternate,e,Qe);e.memoizedProps=e.pendingProps,t===null?Z0(e):pe=t,ad.current=null}function Z0(e){var t=e;do{var n=t.alternate;if(e=t.return,t.flags&32768){if(n=Cy(n,t),n!==null){n.flags&=32767,pe=n;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{ve=6,pe=null;return}}else if(n=Ey(n,t,Qe),n!==null){pe=n;return}if(t=t.sibling,t!==null){pe=t;return}pe=t=e}while(t!==null);ve===0&&(ve=5)}function In(e,t,n){var r=G,s=dt.transition;try{dt.transition=null,G=1,Ly(e,t,n,r)}finally{dt.transition=s,G=r}return null}function Ly(e,t,n,r){do Or();while(dn!==null);if(K&6)throw Error(R(327));n=e.finishedWork;var s=e.finishedLanes;if(n===null)return null;if(e.finishedWork=null,e.finishedLanes=0,n===e.current)throw Error(R(177));e.callbackNode=null,e.callbackPriority=0;var i=n.lanes|n.childLanes;if(g1(e,i),e===ke&&(pe=ke=null,_e=0),!(n.subtreeFlags&2064)&&!(n.flags&2064)||no||(no=!0,ng(Oo,function(){return Or(),null})),i=(n.flags&15990)!==0,n.subtreeFlags&15990||i){i=dt.transition,dt.transition=null;var a=G;G=1;var l=K;K|=4,ad.current=null,zy(e,n),K0(n,e),ny(wc),Ao=!!bc,wc=bc=null,e.current=n,Ty(n),a1(),K=l,G=a,dt.transition=i}else e.current=n;if(no&&(no=!1,dn=e,Yo=s),i=e.pendingLanes,i===0&&(bn=null),u1(n.stateNode),Be(e,ce()),t!==null)for(r=e.onRecoverableError,n=0;n<t.length;n++)s=t[n],r(s.value,{componentStack:s.stack,digest:s.digest});if(Go)throw Go=!1,e=Uc,Uc=null,e;return Yo&1&&e.tag!==0&&Or(),i=e.pendingLanes,i&1?e===Bc?Ls++:(Ls=0,Bc=e):Ls=0,Cn(),null}function Or(){if(dn!==null){var e=Pm(Yo),t=dt.transition,n=G;try{if(dt.transition=null,G=16>e?16:e,dn===null)var r=!1;else{if(e=dn,dn=null,Yo=0,K&6)throw Error(R(331));var s=K;for(K|=4,L=e.current;L!==null;){var i=L,a=i.child;if(L.flags&16){var l=i.deletions;if(l!==null){for(var c=0;c<l.length;c++){var u=l[c];for(L=u;L!==null;){var d=L;switch(d.tag){case 0:case 11:case 15:As(8,d,i)}var f=d.child;if(f!==null)f.return=d,L=f;else for(;L!==null;){d=L;var g=d.sibling,y=d.return;if(V0(d),d===u){L=null;break}if(g!==null){g.return=y,L=g;break}L=y}}}var h=i.alternate;if(h!==null){var w=h.child;if(w!==null){h.child=null;do{var k=w.sibling;w.sibling=null,w=k}while(w!==null)}}L=i}}if(i.subtreeFlags&2064&&a!==null)a.return=i,L=a;else e:for(;L!==null;){if(i=L,i.flags&2048)switch(i.tag){case 0:case 11:case 15:As(9,i,i.return)}var v=i.sibling;if(v!==null){v.return=i.return,L=v;break e}L=i.return}}var x=e.current;for(L=x;L!==null;){a=L;var m=a.child;if(a.subtreeFlags&2064&&m!==null)m.return=a,L=m;else e:for(a=x;L!==null;){if(l=L,l.flags&2048)try{switch(l.tag){case 0:case 11:case 15:Ea(9,l)}}catch(j){ae(l,l.return,j)}if(l===a){L=null;break e}var p=l.sibling;if(p!==null){p.return=l.return,L=p;break e}L=l.return}}if(K=s,Cn(),At&&typeof At.onPostCommitFiberRoot=="function")try{At.onPostCommitFiberRoot(ya,e)}catch{}r=!0}return r}finally{G=n,dt.transition=t}}return!1}function hp(e,t,n){t=Ur(n,t),t=P0(e,t,1),e=yn(e,t,1),t=Pe(),e!==null&&(wi(e,1,t),Be(e,t))}function ae(e,t,n){if(e.tag===3)hp(e,e,n);else for(;t!==null;){if(t.tag===3){hp(t,e,n);break}else if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(bn===null||!bn.has(r))){e=Ur(n,e),e=A0(t,e,1),t=yn(t,e,1),e=Pe(),t!==null&&(wi(t,1,e),Be(t,e));break}}t=t.return}}function My(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),t=Pe(),e.pingedLanes|=e.suspendedLanes&n,ke===e&&(_e&n)===n&&(ve===4||ve===3&&(_e&130023424)===_e&&500>ce()-cd?Bn(e,0):ld|=n),Be(e,t)}function eg(e,t){t===0&&(e.mode&1?(t=qi,qi<<=1,!(qi&130023424)&&(qi=4194304)):t=1);var n=Pe();e=Zt(e,t),e!==null&&(wi(e,t,n),Be(e,n))}function $y(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),eg(e,n)}function Dy(e,t){var n=0;switch(e.tag){case 13:var r=e.stateNode,s=e.memoizedState;s!==null&&(n=s.retryLane);break;case 19:r=e.stateNode;break;default:throw Error(R(314))}r!==null&&r.delete(t),eg(e,n)}var tg;tg=function(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps||Fe.current)De=!0;else{if(!(e.lanes&n)&&!(t.flags&128))return De=!1,Sy(e,t,n);De=!!(e.flags&131072)}else De=!1,ee&&t.flags&1048576&&i0(t,Uo,t.index);switch(t.lanes=0,t.tag){case 2:var r=t.type;yo(e,t),e=t.pendingProps;var s=Mr(t,Te.current);Tr(t,n),s=nd(null,t,r,e,s,n);var i=rd();return t.flags|=1,typeof s=="object"&&s!==null&&typeof s.render=="function"&&s.$$typeof===void 0?(t.tag=1,t.memoizedState=null,t.updateQueue=null,Ue(r)?(i=!0,Do(t)):i=!1,t.memoizedState=s.state!==null&&s.state!==void 0?s.state:null,Xu(t),s.updater=Sa,t.stateNode=s,s._reactInternals=t,zc(t,r,e,n),t=Pc(null,t,r,!0,i,n)):(t.tag=0,ee&&i&&Vu(t),Oe(null,t,s,n),t=t.child),t;case 16:r=t.elementType;e:{switch(yo(e,t),e=t.pendingProps,s=r._init,r=s(r._payload),t.type=r,s=t.tag=Uy(r),e=mt(r,e),s){case 0:t=Oc(null,t,r,e,n);break e;case 1:t=sp(null,t,r,e,n);break e;case 11:t=np(null,t,r,e,n);break e;case 14:t=rp(null,t,r,mt(r.type,e),n);break e}throw Error(R(306,r,""))}return t;case 0:return r=t.type,s=t.pendingProps,s=t.elementType===r?s:mt(r,s),Oc(e,t,r,s,n);case 1:return r=t.type,s=t.pendingProps,s=t.elementType===r?s:mt(r,s),sp(e,t,r,s,n);case 3:e:{if($0(t),e===null)throw Error(R(387));r=t.pendingProps,i=t.memoizedState,s=i.element,d0(e,t),Vo(t,r,null,n);var a=t.memoizedState;if(r=a.element,i.isDehydrated)if(i={element:r,isDehydrated:!1,cache:a.cache,pendingSuspenseBoundaries:a.pendingSuspenseBoundaries,transitions:a.transitions},t.updateQueue.baseState=i,t.memoizedState=i,t.flags&256){s=Ur(Error(R(423)),t),t=ip(e,t,r,n,s);break e}else if(r!==s){s=Ur(Error(R(424)),t),t=ip(e,t,r,n,s);break e}else for(Ge=xn(t.stateNode.containerInfo.firstChild),Xe=t,ee=!0,vt=null,n=c0(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if($r(),r===s){t=en(e,t,n);break e}Oe(e,t,r,n)}t=t.child}return t;case 5:return f0(t),e===null&&Ec(t),r=t.type,s=t.pendingProps,i=e!==null?e.memoizedProps:null,a=s.children,kc(r,s)?a=null:i!==null&&kc(r,i)&&(t.flags|=32),M0(e,t),Oe(e,t,a,n),t.child;case 6:return e===null&&Ec(t),null;case 13:return D0(e,t,n);case 4:return Ju(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=Dr(t,null,r,n):Oe(e,t,r,n),t.child;case 11:return r=t.type,s=t.pendingProps,s=t.elementType===r?s:mt(r,s),np(e,t,r,s,n);case 7:return Oe(e,t,t.pendingProps,n),t.child;case 8:return Oe(e,t,t.pendingProps.children,n),t.child;case 12:return Oe(e,t,t.pendingProps.children,n),t.child;case 10:e:{if(r=t.type._context,s=t.pendingProps,i=t.memoizedProps,a=s.value,X(Bo,r._currentValue),r._currentValue=a,i!==null)if(Nt(i.value,a)){if(i.children===s.children&&!Fe.current){t=en(e,t,n);break e}}else for(i=t.child,i!==null&&(i.return=t);i!==null;){var l=i.dependencies;if(l!==null){a=i.child;for(var c=l.firstContext;c!==null;){if(c.context===r){if(i.tag===1){c=Gt(-1,n&-n),c.tag=2;var u=i.updateQueue;if(u!==null){u=u.shared;var d=u.pending;d===null?c.next=c:(c.next=d.next,d.next=c),u.pending=c}}i.lanes|=n,c=i.alternate,c!==null&&(c.lanes|=n),Cc(i.return,n,t),l.lanes|=n;break}c=c.next}}else if(i.tag===10)a=i.type===t.type?null:i.child;else if(i.tag===18){if(a=i.return,a===null)throw Error(R(341));a.lanes|=n,l=a.alternate,l!==null&&(l.lanes|=n),Cc(a,n,t),a=i.sibling}else a=i.child;if(a!==null)a.return=i;else for(a=i;a!==null;){if(a===t){a=null;break}if(i=a.sibling,i!==null){i.return=a.return,a=i;break}a=a.return}i=a}Oe(e,t,s.children,n),t=t.child}return t;case 9:return s=t.type,r=t.pendingProps.children,Tr(t,n),s=ft(s),r=r(s),t.flags|=1,Oe(e,t,r,n),t.child;case 14:return r=t.type,s=mt(r,t.pendingProps),s=mt(r.type,s),rp(e,t,r,s,n);case 15:return I0(e,t,t.type,t.pendingProps,n);case 17:return r=t.type,s=t.pendingProps,s=t.elementType===r?s:mt(r,s),yo(e,t),t.tag=1,Ue(r)?(e=!0,Do(t)):e=!1,Tr(t,n),O0(t,r,s),zc(t,r,s,n),Pc(null,t,r,!0,e,n);case 19:return F0(e,t,n);case 22:return L0(e,t,n)}throw Error(R(156,t.tag))};function ng(e,t){return Rm(e,t)}function Fy(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ut(e,t,n,r){return new Fy(e,t,n,r)}function pd(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Uy(e){if(typeof e=="function")return pd(e)?1:0;if(e!=null){if(e=e.$$typeof,e===Ou)return 11;if(e===Pu)return 14}return 2}function kn(e,t){var n=e.alternate;return n===null?(n=ut(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&14680064,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n}function ko(e,t,n,r,s,i){var a=2;if(r=e,typeof e=="function")pd(e)&&(a=1);else if(typeof e=="string")a=5;else e:switch(e){case mr:return Wn(n.children,s,i,t);case Tu:a=8,s|=8;break;case ec:return e=ut(12,n,t,s|2),e.elementType=ec,e.lanes=i,e;case tc:return e=ut(13,n,t,s),e.elementType=tc,e.lanes=i,e;case nc:return e=ut(19,n,t,s),e.elementType=nc,e.lanes=i,e;case fm:return Ra(n,s,i,t);default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case um:a=10;break e;case dm:a=9;break e;case Ou:a=11;break e;case Pu:a=14;break e;case on:a=16,r=null;break e}throw Error(R(130,e==null?e:typeof e,""))}return t=ut(a,n,t,s),t.elementType=e,t.type=r,t.lanes=i,t}function Wn(e,t,n,r){return e=ut(7,e,r,t),e.lanes=n,e}function Ra(e,t,n,r){return e=ut(22,e,r,t),e.elementType=fm,e.lanes=n,e.stateNode={isHidden:!1},e}function Sl(e,t,n){return e=ut(6,e,null,t),e.lanes=n,e}function El(e,t,n){return t=ut(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}function By(e,t,n,r,s){this.tag=t,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=al(0),this.expirationTimes=al(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=al(0),this.identifierPrefix=r,this.onRecoverableError=s,this.mutableSourceEagerHydrationData=null}function hd(e,t,n,r,s,i,a,l,c){return e=new By(e,t,n,l,c),t===1?(t=1,i===!0&&(t|=8)):t=0,i=ut(3,null,null,t),e.current=i,i.stateNode=e,i.memoizedState={element:r,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},Xu(i),e}function Wy(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:hr,key:r==null?null:""+r,children:e,containerInfo:t,implementation:n}}function rg(e){if(!e)return _n;e=e._reactInternals;e:{if(sr(e)!==e||e.tag!==1)throw Error(R(170));var t=e;do{switch(t.tag){case 3:t=t.stateNode.context;break e;case 1:if(Ue(t.type)){t=t.stateNode.__reactInternalMemoizedMergedChildContext;break e}}t=t.return}while(t!==null);throw Error(R(171))}if(e.tag===1){var n=e.type;if(Ue(n))return r0(e,n,t)}return t}function sg(e,t,n,r,s,i,a,l,c){return e=hd(n,r,!0,e,s,i,a,l,c),e.context=rg(null),n=e.current,r=Pe(),s=wn(n),i=Gt(r,s),i.callback=t??null,yn(n,i,s),e.current.lanes=s,wi(e,s,r),Be(e,r),e}function za(e,t,n,r){var s=t.current,i=Pe(),a=wn(s);return n=rg(n),t.context===null?t.context=n:t.pendingContext=n,t=Gt(i,a),t.payload={element:e},r=r===void 0?null:r,r!==null&&(t.callback=r),e=yn(s,t,a),e!==null&&(jt(e,s,a,i),go(e,s,a)),a}function Jo(e){if(e=e.current,!e.child)return null;switch(e.child.tag){case 5:return e.child.stateNode;default:return e.child.stateNode}}function mp(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function md(e,t){mp(e,t),(e=e.alternate)&&mp(e,t)}function Vy(){return null}var ig=typeof reportError=="function"?reportError:function(e){console.error(e)};function gd(e){this._internalRoot=e}Ta.prototype.render=gd.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(R(409));za(e,t,null,null)};Ta.prototype.unmount=gd.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;Yn(function(){za(null,e,null,null)}),t[Jt]=null}};function Ta(e){this._internalRoot=e}Ta.prototype.unstable_scheduleHydration=function(e){if(e){var t=Lm();e={blockedOn:null,target:e,priority:t};for(var n=0;n<ln.length&&t!==0&&t<ln[n].priority;n++);ln.splice(n,0,e),n===0&&$m(e)}};function vd(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function Oa(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}function gp(){}function Hy(e,t,n,r,s){if(s){if(typeof r=="function"){var i=r;r=function(){var u=Jo(a);i.call(u)}}var a=sg(t,r,e,0,null,!1,!1,"",gp);return e._reactRootContainer=a,e[Jt]=a.current,Gs(e.nodeType===8?e.parentNode:e),Yn(),a}for(;s=e.lastChild;)e.removeChild(s);if(typeof r=="function"){var l=r;r=function(){var u=Jo(c);l.call(u)}}var c=hd(e,0,!1,null,null,!1,!1,"",gp);return e._reactRootContainer=c,e[Jt]=c.current,Gs(e.nodeType===8?e.parentNode:e),Yn(function(){za(t,c,n,r)}),c}function Pa(e,t,n,r,s){var i=n._reactRootContainer;if(i){var a=i;if(typeof s=="function"){var l=s;s=function(){var c=Jo(a);l.call(c)}}za(t,a,e,s)}else a=Hy(n,t,e,s,r);return Jo(a)}Am=function(e){switch(e.tag){case 3:var t=e.stateNode;if(t.current.memoizedState.isDehydrated){var n=_s(t.pendingLanes);n!==0&&(Lu(t,n|1),Be(t,ce()),!(K&6)&&(Br=ce()+500,Cn()))}break;case 13:Yn(function(){var r=Zt(e,1);if(r!==null){var s=Pe();jt(r,e,1,s)}}),md(e,1)}};Mu=function(e){if(e.tag===13){var t=Zt(e,134217728);if(t!==null){var n=Pe();jt(t,e,134217728,n)}md(e,134217728)}};Im=function(e){if(e.tag===13){var t=wn(e),n=Zt(e,t);if(n!==null){var r=Pe();jt(n,e,t,r)}md(e,t)}};Lm=function(){return G};Mm=function(e,t){var n=G;try{return G=e,t()}finally{G=n}};fc=function(e,t,n){switch(t){case"input":if(ic(e,n),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+t)+'][type="radio"]'),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var s=ja(r);if(!s)throw Error(R(90));hm(r),ic(r,s)}}}break;case"textarea":gm(e,n);break;case"select":t=n.value,t!=null&&Er(e,!!n.multiple,t,!1)}};jm=ud;Nm=Yn;var qy={usingClientEntryPoint:!1,Events:[ji,yr,ja,wm,km,ud]},fs={findFiberByHostInstance:Mn,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},Ky={bundleType:fs.bundleType,version:fs.version,rendererPackageName:fs.rendererPackageName,rendererConfig:fs.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:tn.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=Em(e),e===null?null:e.stateNode},findFiberByHostInstance:fs.findFiberByHostInstance||Vy,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var ro=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!ro.isDisabled&&ro.supportsFiber)try{ya=ro.inject(Ky),At=ro}catch{}}et.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=qy;et.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!vd(t))throw Error(R(200));return Wy(e,t,null,n)};et.createRoot=function(e,t){if(!vd(e))throw Error(R(299));var n=!1,r="",s=ig;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onRecoverableError!==void 0&&(s=t.onRecoverableError)),t=hd(e,1,!1,null,null,n,!1,r,s),e[Jt]=t.current,Gs(e.nodeType===8?e.parentNode:e),new gd(t)};et.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(R(188)):(e=Object.keys(e).join(","),Error(R(268,e)));return e=Em(t),e=e===null?null:e.stateNode,e};et.flushSync=function(e){return Yn(e)};et.hydrate=function(e,t,n){if(!Oa(t))throw Error(R(200));return Pa(null,e,t,!0,n)};et.hydrateRoot=function(e,t,n){if(!vd(e))throw Error(R(405));var r=n!=null&&n.hydratedSources||null,s=!1,i="",a=ig;if(n!=null&&(n.unstable_strictMode===!0&&(s=!0),n.identifierPrefix!==void 0&&(i=n.identifierPrefix),n.onRecoverableError!==void 0&&(a=n.onRecoverableError)),t=sg(t,null,e,1,n??null,s,!1,i,a),e[Jt]=t.current,Gs(e),r)for(e=0;e<r.length;e++)n=r[e],s=n._getVersion,s=s(n._source),t.mutableSourceEagerHydrationData==null?t.mutableSourceEagerHydrationData=[n,s]:t.mutableSourceEagerHydrationData.push(n,s);return new Ta(t)};et.render=function(e,t,n){if(!Oa(t))throw Error(R(200));return Pa(null,e,t,!1,n)};et.unmountComponentAtNode=function(e){if(!Oa(e))throw Error(R(40));return e._reactRootContainer?(Yn(function(){Pa(null,null,e,!1,function(){e._reactRootContainer=null,e[Jt]=null})}),!0):!1};et.unstable_batchedUpdates=ud;et.unstable_renderSubtreeIntoContainer=function(e,t,n,r){if(!Oa(n))throw Error(R(200));if(e==null||e._reactInternals===void 0)throw Error(R(38));return Pa(e,t,n,!1,r)};et.version="18.3.1-next-f1338f8080-20240426";function og(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(og)}catch(e){console.error(e)}}og(),om.exports=et;var _i=om.exports;const Qy=ju(_i),Gy=Qh({__proto__:null,default:Qy},[_i]);var ag,vp=_i;ag=vp.createRoot,vp.hydrateRoot;/**
 * @remix-run/router v1.19.2
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function si(){return si=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)Object.prototype.hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},si.apply(this,arguments)}var fn;(function(e){e.Pop="POP",e.Push="PUSH",e.Replace="REPLACE"})(fn||(fn={}));const xp="popstate";function Yy(e){e===void 0&&(e={});function t(s,i){let{pathname:a="/",search:l="",hash:c=""}=ir(s.location.hash.substr(1));return!a.startsWith("/")&&!a.startsWith(".")&&(a="/"+a),Hc("",{pathname:a,search:l,hash:c},i.state&&i.state.usr||null,i.state&&i.state.key||"default")}function n(s,i){let a=s.document.querySelector("base"),l="";if(a&&a.getAttribute("href")){let c=s.location.href,u=c.indexOf("#");l=u===-1?c:c.slice(0,u)}return l+"#"+(typeof i=="string"?i:lg(i))}function r(s,i){xd(s.pathname.charAt(0)==="/","relative pathnames are not supported in hash history.push("+JSON.stringify(i)+")")}return Jy(t,n,r,e)}function he(e,t){if(e===!1||e===null||typeof e>"u")throw new Error(t)}function xd(e,t){if(!e){typeof console<"u"&&console.warn(t);try{throw new Error(t)}catch{}}}function Xy(){return Math.random().toString(36).substr(2,8)}function yp(e,t){return{usr:e.state,key:e.key,idx:t}}function Hc(e,t,n,r){return n===void 0&&(n=null),si({pathname:typeof e=="string"?e:e.pathname,search:"",hash:""},typeof t=="string"?ir(t):t,{state:n,key:t&&t.key||r||Xy()})}function lg(e){let{pathname:t="/",search:n="",hash:r=""}=e;return n&&n!=="?"&&(t+=n.charAt(0)==="?"?n:"?"+n),r&&r!=="#"&&(t+=r.charAt(0)==="#"?r:"#"+r),t}function ir(e){let t={};if(e){let n=e.indexOf("#");n>=0&&(t.hash=e.substr(n),e=e.substr(0,n));let r=e.indexOf("?");r>=0&&(t.search=e.substr(r),e=e.substr(0,r)),e&&(t.pathname=e)}return t}function Jy(e,t,n,r){r===void 0&&(r={});let{window:s=document.defaultView,v5Compat:i=!1}=r,a=s.history,l=fn.Pop,c=null,u=d();u==null&&(u=0,a.replaceState(si({},a.state,{idx:u}),""));function d(){return(a.state||{idx:null}).idx}function f(){l=fn.Pop;let k=d(),v=k==null?null:k-u;u=k,c&&c({action:l,location:w.location,delta:v})}function g(k,v){l=fn.Push;let x=Hc(w.location,k,v);n&&n(x,k),u=d()+1;let m=yp(x,u),p=w.createHref(x);try{a.pushState(m,"",p)}catch(j){if(j instanceof DOMException&&j.name==="DataCloneError")throw j;s.location.assign(p)}i&&c&&c({action:l,location:w.location,delta:1})}function y(k,v){l=fn.Replace;let x=Hc(w.location,k,v);n&&n(x,k),u=d();let m=yp(x,u),p=w.createHref(x);a.replaceState(m,"",p),i&&c&&c({action:l,location:w.location,delta:0})}function h(k){let v=s.location.origin!=="null"?s.location.origin:s.location.href,x=typeof k=="string"?k:lg(k);return x=x.replace(/ $/,"%20"),he(v,"No window.location.(origin|href) available to create URL for href: "+x),new URL(x,v)}let w={get action(){return l},get location(){return e(s,a)},listen(k){if(c)throw new Error("A history only accepts one active listener");return s.addEventListener(xp,f),c=k,()=>{s.removeEventListener(xp,f),c=null}},createHref(k){return t(s,k)},createURL:h,encodeLocation(k){let v=h(k);return{pathname:v.pathname,search:v.search,hash:v.hash}},push:g,replace:y,go(k){return a.go(k)}};return w}var bp;(function(e){e.data="data",e.deferred="deferred",e.redirect="redirect",e.error="error"})(bp||(bp={}));function Zy(e,t,n){return n===void 0&&(n="/"),e2(e,t,n)}function e2(e,t,n,r){let s=typeof t=="string"?ir(t):t,i=dg(s.pathname||"/",n);if(i==null)return null;let a=cg(e);t2(a);let l=null;for(let c=0;l==null&&c<a.length;++c){let u=p2(i);l=u2(a[c],u)}return l}function cg(e,t,n,r){t===void 0&&(t=[]),n===void 0&&(n=[]),r===void 0&&(r="");let s=(i,a,l)=>{let c={relativePath:l===void 0?i.path||"":l,caseSensitive:i.caseSensitive===!0,childrenIndex:a,route:i};c.relativePath.startsWith("/")&&(he(c.relativePath.startsWith(r),'Absolute route path "'+c.relativePath+'" nested under path '+('"'+r+'" is not valid. An absolute child route path ')+"must start with the combined path of all its parent routes."),c.relativePath=c.relativePath.slice(r.length));let u=Vn([r,c.relativePath]),d=n.concat(c);i.children&&i.children.length>0&&(he(i.index!==!0,"Index routes must not have child routes. Please remove "+('all child routes from route path "'+u+'".')),cg(i.children,t,d,u)),!(i.path==null&&!i.index)&&t.push({path:u,score:l2(u,i.index),routesMeta:d})};return e.forEach((i,a)=>{var l;if(i.path===""||!((l=i.path)!=null&&l.includes("?")))s(i,a);else for(let c of ug(i.path))s(i,a,c)}),t}function ug(e){let t=e.split("/");if(t.length===0)return[];let[n,...r]=t,s=n.endsWith("?"),i=n.replace(/\?$/,"");if(r.length===0)return s?[i,""]:[i];let a=ug(r.join("/")),l=[];return l.push(...a.map(c=>c===""?i:[i,c].join("/"))),s&&l.push(...a),l.map(c=>e.startsWith("/")&&c===""?"/":c)}function t2(e){e.sort((t,n)=>t.score!==n.score?n.score-t.score:c2(t.routesMeta.map(r=>r.childrenIndex),n.routesMeta.map(r=>r.childrenIndex)))}const n2=/^:[\w-]+$/,r2=3,s2=2,i2=1,o2=10,a2=-2,wp=e=>e==="*";function l2(e,t){let n=e.split("/"),r=n.length;return n.some(wp)&&(r+=a2),t&&(r+=s2),n.filter(s=>!wp(s)).reduce((s,i)=>s+(n2.test(i)?r2:i===""?i2:o2),r)}function c2(e,t){return e.length===t.length&&e.slice(0,-1).every((r,s)=>r===t[s])?e[e.length-1]-t[t.length-1]:0}function u2(e,t,n){let{routesMeta:r}=e,s={},i="/",a=[];for(let l=0;l<r.length;++l){let c=r[l],u=l===r.length-1,d=i==="/"?t:t.slice(i.length)||"/",f=d2({path:c.relativePath,caseSensitive:c.caseSensitive,end:u},d),g=c.route;if(!f)return null;Object.assign(s,f.params),a.push({params:s,pathname:Vn([i,f.pathname]),pathnameBase:v2(Vn([i,f.pathnameBase])),route:g}),f.pathnameBase!=="/"&&(i=Vn([i,f.pathnameBase]))}return a}function d2(e,t){typeof e=="string"&&(e={path:e,caseSensitive:!1,end:!0});let[n,r]=f2(e.path,e.caseSensitive,e.end),s=t.match(n);if(!s)return null;let i=s[0],a=i.replace(/(.)\/+$/,"$1"),l=s.slice(1);return{params:r.reduce((u,d,f)=>{let{paramName:g,isOptional:y}=d;if(g==="*"){let w=l[f]||"";a=i.slice(0,i.length-w.length).replace(/(.)\/+$/,"$1")}const h=l[f];return y&&!h?u[g]=void 0:u[g]=(h||"").replace(/%2F/g,"/"),u},{}),pathname:i,pathnameBase:a,pattern:e}}function f2(e,t,n){t===void 0&&(t=!1),n===void 0&&(n=!0),xd(e==="*"||!e.endsWith("*")||e.endsWith("/*"),'Route path "'+e+'" will be treated as if it were '+('"'+e.replace(/\*$/,"/*")+'" because the `*` character must ')+"always follow a `/` in the pattern. To get rid of this warning, "+('please change the route path to "'+e.replace(/\*$/,"/*")+'".'));let r=[],s="^"+e.replace(/\/*\*?$/,"").replace(/^\/*/,"/").replace(/[\\.*+^${}|()[\]]/g,"\\$&").replace(/\/:([\w-]+)(\?)?/g,(a,l,c)=>(r.push({paramName:l,isOptional:c!=null}),c?"/?([^\\/]+)?":"/([^\\/]+)"));return e.endsWith("*")?(r.push({paramName:"*"}),s+=e==="*"||e==="/*"?"(.*)$":"(?:\\/(.+)|\\/*)$"):n?s+="\\/*$":e!==""&&e!=="/"&&(s+="(?:(?=\\/|$))"),[new RegExp(s,t?void 0:"i"),r]}function p2(e){try{return e.split("/").map(t=>decodeURIComponent(t).replace(/\//g,"%2F")).join("/")}catch(t){return xd(!1,'The URL path "'+e+'" could not be decoded because it is is a malformed URL segment. This is probably due to a bad percent '+("encoding ("+t+").")),e}}function dg(e,t){if(t==="/")return e;if(!e.toLowerCase().startsWith(t.toLowerCase()))return null;let n=t.endsWith("/")?t.length-1:t.length,r=e.charAt(n);return r&&r!=="/"?null:e.slice(n)||"/"}function h2(e,t){t===void 0&&(t="/");let{pathname:n,search:r="",hash:s=""}=typeof e=="string"?ir(e):e;return{pathname:n?n.startsWith("/")?n:m2(n,t):t,search:x2(r),hash:y2(s)}}function m2(e,t){let n=t.replace(/\/+$/,"").split("/");return e.split("/").forEach(s=>{s===".."?n.length>1&&n.pop():s!=="."&&n.push(s)}),n.length>1?n.join("/"):"/"}function Cl(e,t,n,r){return"Cannot include a '"+e+"' character in a manually specified "+("`to."+t+"` field ["+JSON.stringify(r)+"].  Please separate it out to the ")+("`to."+n+"` field. Alternatively you may provide the full path as ")+'a string in <Link to="..."> and the router will parse it for you.'}function g2(e){return e.filter((t,n)=>n===0||t.route.path&&t.route.path.length>0)}function fg(e,t){let n=g2(e);return t?n.map((r,s)=>s===n.length-1?r.pathname:r.pathnameBase):n.map(r=>r.pathnameBase)}function pg(e,t,n,r){r===void 0&&(r=!1);let s;typeof e=="string"?s=ir(e):(s=si({},e),he(!s.pathname||!s.pathname.includes("?"),Cl("?","pathname","search",s)),he(!s.pathname||!s.pathname.includes("#"),Cl("#","pathname","hash",s)),he(!s.search||!s.search.includes("#"),Cl("#","search","hash",s)));let i=e===""||s.pathname==="",a=i?"/":s.pathname,l;if(a==null)l=n;else{let f=t.length-1;if(!r&&a.startsWith("..")){let g=a.split("/");for(;g[0]==="..";)g.shift(),f-=1;s.pathname=g.join("/")}l=f>=0?t[f]:"/"}let c=h2(s,l),u=a&&a!=="/"&&a.endsWith("/"),d=(i||a===".")&&n.endsWith("/");return!c.pathname.endsWith("/")&&(u||d)&&(c.pathname+="/"),c}const Vn=e=>e.join("/").replace(/\/\/+/g,"/"),v2=e=>e.replace(/\/+$/,"").replace(/^\/*/,"/"),x2=e=>!e||e==="?"?"":e.startsWith("?")?e:"?"+e,y2=e=>!e||e==="#"?"":e.startsWith("#")?e:"#"+e;function b2(e){return e!=null&&typeof e.status=="number"&&typeof e.statusText=="string"&&typeof e.internal=="boolean"&&"data"in e}const hg=["post","put","patch","delete"];new Set(hg);const w2=["get",...hg];new Set(w2);/**
 * React Router v6.26.2
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function ii(){return ii=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)Object.prototype.hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},ii.apply(this,arguments)}const yd=b.createContext(null),k2=b.createContext(null),Si=b.createContext(null),Aa=b.createContext(null),or=b.createContext({outlet:null,matches:[],isDataRoute:!1}),mg=b.createContext(null);function Ei(){return b.useContext(Aa)!=null}function Ci(){return Ei()||he(!1),b.useContext(Aa).location}function gg(e){b.useContext(Si).static||b.useLayoutEffect(e)}function Rn(){let{isDataRoute:e}=b.useContext(or);return e?I2():j2()}function j2(){Ei()||he(!1);let e=b.useContext(yd),{basename:t,future:n,navigator:r}=b.useContext(Si),{matches:s}=b.useContext(or),{pathname:i}=Ci(),a=JSON.stringify(fg(s,n.v7_relativeSplatPath)),l=b.useRef(!1);return gg(()=>{l.current=!0}),b.useCallback(function(u,d){if(d===void 0&&(d={}),!l.current)return;if(typeof u=="number"){r.go(u);return}let f=pg(u,JSON.parse(a),i,d.relative==="path");e==null&&t!=="/"&&(f.pathname=f.pathname==="/"?t:Vn([t,f.pathname])),(d.replace?r.replace:r.push)(f,d.state,d)},[t,r,a,i,e])}function N2(e,t){return _2(e,t)}function _2(e,t,n,r){Ei()||he(!1);let{navigator:s}=b.useContext(Si),{matches:i}=b.useContext(or),a=i[i.length-1],l=a?a.params:{};a&&a.pathname;let c=a?a.pathnameBase:"/";a&&a.route;let u=Ci(),d;if(t){var f;let k=typeof t=="string"?ir(t):t;c==="/"||(f=k.pathname)!=null&&f.startsWith(c)||he(!1),d=k}else d=u;let g=d.pathname||"/",y=g;if(c!=="/"){let k=c.replace(/^\//,"").split("/");y="/"+g.replace(/^\//,"").split("/").slice(k.length).join("/")}let h=Zy(e,{pathname:y}),w=z2(h&&h.map(k=>Object.assign({},k,{params:Object.assign({},l,k.params),pathname:Vn([c,s.encodeLocation?s.encodeLocation(k.pathname).pathname:k.pathname]),pathnameBase:k.pathnameBase==="/"?c:Vn([c,s.encodeLocation?s.encodeLocation(k.pathnameBase).pathname:k.pathnameBase])})),i,n,r);return t&&w?b.createElement(Aa.Provider,{value:{location:ii({pathname:"/",search:"",hash:"",state:null,key:"default"},d),navigationType:fn.Pop}},w):w}function S2(){let e=A2(),t=b2(e)?e.status+" "+e.statusText:e instanceof Error?e.message:JSON.stringify(e),n=e instanceof Error?e.stack:null,s={padding:"0.5rem",backgroundColor:"rgba(200,200,200, 0.5)"};return b.createElement(b.Fragment,null,b.createElement("h2",null,"Unexpected Application Error!"),b.createElement("h3",{style:{fontStyle:"italic"}},t),n?b.createElement("pre",{style:s},n):null,null)}const E2=b.createElement(S2,null);class C2 extends b.Component{constructor(t){super(t),this.state={location:t.location,revalidation:t.revalidation,error:t.error}}static getDerivedStateFromError(t){return{error:t}}static getDerivedStateFromProps(t,n){return n.location!==t.location||n.revalidation!=="idle"&&t.revalidation==="idle"?{error:t.error,location:t.location,revalidation:t.revalidation}:{error:t.error!==void 0?t.error:n.error,location:n.location,revalidation:t.revalidation||n.revalidation}}componentDidCatch(t,n){console.error("React Router caught the following error during render",t,n)}render(){return this.state.error!==void 0?b.createElement(or.Provider,{value:this.props.routeContext},b.createElement(mg.Provider,{value:this.state.error,children:this.props.component})):this.props.children}}function R2(e){let{routeContext:t,match:n,children:r}=e,s=b.useContext(yd);return s&&s.static&&s.staticContext&&(n.route.errorElement||n.route.ErrorBoundary)&&(s.staticContext._deepestRenderedBoundaryId=n.route.id),b.createElement(or.Provider,{value:t},r)}function z2(e,t,n,r){var s;if(t===void 0&&(t=[]),n===void 0&&(n=null),r===void 0&&(r=null),e==null){var i;if(!n)return null;if(n.errors)e=n.matches;else if((i=r)!=null&&i.v7_partialHydration&&t.length===0&&!n.initialized&&n.matches.length>0)e=n.matches;else return null}let a=e,l=(s=n)==null?void 0:s.errors;if(l!=null){let d=a.findIndex(f=>f.route.id&&(l==null?void 0:l[f.route.id])!==void 0);d>=0||he(!1),a=a.slice(0,Math.min(a.length,d+1))}let c=!1,u=-1;if(n&&r&&r.v7_partialHydration)for(let d=0;d<a.length;d++){let f=a[d];if((f.route.HydrateFallback||f.route.hydrateFallbackElement)&&(u=d),f.route.id){let{loaderData:g,errors:y}=n,h=f.route.loader&&g[f.route.id]===void 0&&(!y||y[f.route.id]===void 0);if(f.route.lazy||h){c=!0,u>=0?a=a.slice(0,u+1):a=[a[0]];break}}}return a.reduceRight((d,f,g)=>{let y,h=!1,w=null,k=null;n&&(y=l&&f.route.id?l[f.route.id]:void 0,w=f.route.errorElement||E2,c&&(u<0&&g===0?(L2("route-fallback"),h=!0,k=null):u===g&&(h=!0,k=f.route.hydrateFallbackElement||null)));let v=t.concat(a.slice(0,g+1)),x=()=>{let m;return y?m=w:h?m=k:f.route.Component?m=b.createElement(f.route.Component,null):f.route.element?m=f.route.element:m=d,b.createElement(R2,{match:f,routeContext:{outlet:d,matches:v,isDataRoute:n!=null},children:m})};return n&&(f.route.ErrorBoundary||f.route.errorElement||g===0)?b.createElement(C2,{location:n.location,revalidation:n.revalidation,component:w,error:y,children:x(),routeContext:{outlet:null,matches:v,isDataRoute:!0}}):x()},null)}var vg=function(e){return e.UseBlocker="useBlocker",e.UseRevalidator="useRevalidator",e.UseNavigateStable="useNavigate",e}(vg||{}),xg=function(e){return e.UseBlocker="useBlocker",e.UseLoaderData="useLoaderData",e.UseActionData="useActionData",e.UseRouteError="useRouteError",e.UseNavigation="useNavigation",e.UseRouteLoaderData="useRouteLoaderData",e.UseMatches="useMatches",e.UseRevalidator="useRevalidator",e.UseNavigateStable="useNavigate",e.UseRouteId="useRouteId",e}(xg||{});function T2(e){let t=b.useContext(yd);return t||he(!1),t}function O2(e){let t=b.useContext(k2);return t||he(!1),t}function P2(e){let t=b.useContext(or);return t||he(!1),t}function yg(e){let t=P2(),n=t.matches[t.matches.length-1];return n.route.id||he(!1),n.route.id}function A2(){var e;let t=b.useContext(mg),n=O2(),r=yg();return t!==void 0?t:(e=n.errors)==null?void 0:e[r]}function I2(){let{router:e}=T2(vg.UseNavigateStable),t=yg(xg.UseNavigateStable),n=b.useRef(!1);return gg(()=>{n.current=!0}),b.useCallback(function(s,i){i===void 0&&(i={}),n.current&&(typeof s=="number"?e.navigate(s):e.navigate(s,ii({fromRouteId:t},i)))},[e,t])}const kp={};function L2(e,t,n){kp[e]||(kp[e]=!0)}function bg(e){let{to:t,replace:n,state:r,relative:s}=e;Ei()||he(!1);let{future:i,static:a}=b.useContext(Si),{matches:l}=b.useContext(or),{pathname:c}=Ci(),u=Rn(),d=pg(t,fg(l,i.v7_relativeSplatPath),c,s==="path"),f=JSON.stringify(d);return b.useEffect(()=>u(JSON.parse(f),{replace:n,state:r,relative:s}),[u,f,s,n,r]),null}function le(e){he(!1)}function M2(e){let{basename:t="/",children:n=null,location:r,navigationType:s=fn.Pop,navigator:i,static:a=!1,future:l}=e;Ei()&&he(!1);let c=t.replace(/^\/*/,"/"),u=b.useMemo(()=>({basename:c,navigator:i,static:a,future:ii({v7_relativeSplatPath:!1},l)}),[c,l,i,a]);typeof r=="string"&&(r=ir(r));let{pathname:d="/",search:f="",hash:g="",state:y=null,key:h="default"}=r,w=b.useMemo(()=>{let k=dg(d,c);return k==null?null:{location:{pathname:k,search:f,hash:g,state:y,key:h},navigationType:s}},[c,d,f,g,y,h,s]);return w==null?null:b.createElement(Si.Provider,{value:u},b.createElement(Aa.Provider,{children:n,value:w}))}function $2(e){let{children:t,location:n}=e;return N2(qc(t),n)}new Promise(()=>{});function qc(e,t){t===void 0&&(t=[]);let n=[];return b.Children.forEach(e,(r,s)=>{if(!b.isValidElement(r))return;let i=[...t,s];if(r.type===b.Fragment){n.push.apply(n,qc(r.props.children,i));return}r.type!==le&&he(!1),!r.props.index||!r.props.children||he(!1);let a={id:r.props.id||i.join("-"),caseSensitive:r.props.caseSensitive,element:r.props.element,Component:r.props.Component,index:r.props.index,path:r.props.path,loader:r.props.loader,action:r.props.action,errorElement:r.props.errorElement,ErrorBoundary:r.props.ErrorBoundary,hasErrorBoundary:r.props.ErrorBoundary!=null||r.props.errorElement!=null,shouldRevalidate:r.props.shouldRevalidate,handle:r.props.handle,lazy:r.props.lazy};r.props.children&&(a.children=qc(r.props.children,i)),n.push(a)}),n}/**
 * React Router DOM v6.26.2
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */const D2="6";try{window.__reactRouterVersion=D2}catch{}const F2="startTransition",jp=Mx[F2];function U2(e){let{basename:t,children:n,future:r,window:s}=e,i=b.useRef();i.current==null&&(i.current=Yy({window:s,v5Compat:!0}));let a=i.current,[l,c]=b.useState({action:a.action,location:a.location}),{v7_startTransition:u}=r||{},d=b.useCallback(f=>{u&&jp?jp(()=>c(f)):c(f)},[c,u]);return b.useLayoutEffect(()=>a.listen(d),[a,d]),b.createElement(M2,{basename:t,children:n,location:l.location,navigationType:l.action,navigator:a,future:r})}var Np;(function(e){e.UseScrollRestoration="useScrollRestoration",e.UseSubmit="useSubmit",e.UseSubmitFetcher="useSubmitFetcher",e.UseFetcher="useFetcher",e.useViewTransitionState="useViewTransitionState"})(Np||(Np={}));var _p;(function(e){e.UseFetcher="useFetcher",e.UseFetchers="useFetchers",e.UseScrollRestoration="useScrollRestoration"})(_p||(_p={}));/**
 * @license lucide-react v1.25.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wg=(...e)=>e.filter((t,n,r)=>!!t&&t.trim()!==""&&r.indexOf(t)===n).join(" ").trim();/**
 * @license lucide-react v1.25.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const B2=e=>e.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase();/**
 * @license lucide-react v1.25.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const W2=e=>e.replace(/^([A-Z])|[\s-_]+(\w)/g,(t,n,r)=>r?r.toUpperCase():n.toLowerCase());/**
 * @license lucide-react v1.25.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Sp=e=>{const t=W2(e);return t.charAt(0).toUpperCase()+t.slice(1)};/**
 * @license lucide-react v1.25.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Rl={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v1.25.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const V2=e=>{for(const t in e)if(t.startsWith("aria-")||t==="role"||t==="title")return!0;return!1},H2=b.createContext({}),q2=()=>b.useContext(H2),K2=b.forwardRef(({color:e,size:t,strokeWidth:n,absoluteStrokeWidth:r,className:s="",children:i,iconNode:a,...l},c)=>{const{size:u=24,strokeWidth:d=2,absoluteStrokeWidth:f=!1,color:g="currentColor",className:y=""}=q2()??{},h=r??f?Number(n??d)*24/Number(t??u):n??d;return b.createElement("svg",{ref:c,...Rl,width:t??u??Rl.width,height:t??u??Rl.height,stroke:e??g,strokeWidth:h,className:wg("lucide",y,s),...!i&&!V2(l)&&{"aria-hidden":"true"},...l},[...a.map(([w,k])=>b.createElement(w,k)),...Array.isArray(i)?i:[i]])});/**
 * @license lucide-react v1.25.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const M=(e,t)=>{const n=b.forwardRef(({className:r,...s},i)=>b.createElement(K2,{ref:i,iconNode:t,className:wg(`lucide-${B2(Sp(e))}`,`lucide-${e}`,r),...s}));return n.displayName=Sp(e),n};/**
 * @license lucide-react v1.25.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Q2=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]],G2=M("arrow-right",Q2);/**
 * @license lucide-react v1.25.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Y2=[["path",{d:"M10.268 21a2 2 0 0 0 3.464 0",key:"vwvbt9"}],["path",{d:"M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326",key:"11g9vi"}]],kg=M("bell",Y2);/**
 * @license lucide-react v1.25.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const X2=[["path",{d:"M12 7v14",key:"1akyts"}],["path",{d:"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z",key:"ruj8y"}]],jg=M("book-open",X2);/**
 * @license lucide-react v1.25.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const J2=[["path",{d:"M8 2v4",key:"1cmpym"}],["path",{d:"M16 2v4",key:"4m81vk"}],["rect",{width:"18",height:"18",x:"3",y:"4",rx:"2",key:"1hopcy"}],["path",{d:"M3 10h18",key:"8toen8"}],["path",{d:"m9 16 2 2 4-4",key:"19s6y9"}]],Z2=M("calendar-check",J2);/**
 * @license lucide-react v1.25.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const eb=[["path",{d:"M8 2v4",key:"1cmpym"}],["path",{d:"M16 2v4",key:"4m81vk"}],["rect",{width:"18",height:"18",x:"3",y:"4",rx:"2",key:"1hopcy"}],["path",{d:"M3 10h18",key:"8toen8"}],["path",{d:"M8 14h.01",key:"6423bh"}],["path",{d:"M12 14h.01",key:"1etili"}],["path",{d:"M16 14h.01",key:"1gbofw"}],["path",{d:"M8 18h.01",key:"lrp35t"}],["path",{d:"M12 18h.01",key:"mhygvu"}],["path",{d:"M16 18h.01",key:"kzsmim"}]],Xn=M("calendar-days",eb);/**
 * @license lucide-react v1.25.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tb=[["path",{d:"M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z",key:"18u6gg"}],["circle",{cx:"12",cy:"13",r:"3",key:"1vg3eu"}]],zl=M("camera",tb);/**
 * @license lucide-react v1.25.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nb=[["path",{d:"M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2",key:"5owen"}],["circle",{cx:"7",cy:"17",r:"2",key:"u2ysq9"}],["path",{d:"M9 17h6",key:"r8uit2"}],["circle",{cx:"17",cy:"17",r:"2",key:"axvx0g"}]],oi=M("car",nb);/**
 * @license lucide-react v1.25.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rb=[["path",{d:"M3 3v16a2 2 0 0 0 2 2h16",key:"c24i48"}],["path",{d:"M18 17V9",key:"2bz60n"}],["path",{d:"M13 17V5",key:"1frdt8"}],["path",{d:"M8 17v-3",key:"17ska0"}]],bd=M("chart-column",rb);/**
 * @license lucide-react v1.25.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sb=[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]],Ng=M("check",sb);/**
 * @license lucide-react v1.25.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ib=[["path",{d:"M17 21a1 1 0 0 0 1-1v-5.35c0-.457.316-.844.727-1.041a4 4 0 0 0-2.134-7.589 5 5 0 0 0-9.186 0 4 4 0 0 0-2.134 7.588c.411.198.727.585.727 1.041V20a1 1 0 0 0 1 1Z",key:"1qvrer"}],["path",{d:"M6 17h12",key:"1jwigz"}]],Tl=M("chef-hat",ib);/**
 * @license lucide-react v1.25.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ob=[["path",{d:"m15 18-6-6 6-6",key:"1wnfg3"}]],ab=M("chevron-left",ob);/**
 * @license lucide-react v1.25.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lb=[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]],Zo=M("chevron-right",lb);/**
 * @license lucide-react v1.25.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cb=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["line",{x1:"12",x2:"12",y1:"8",y2:"12",key:"1pkeuh"}],["line",{x1:"12",x2:"12.01",y1:"16",y2:"16",key:"4dfq90"}]],ub=M("circle-alert",cb);/**
 * @license lucide-react v1.25.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const db=[["path",{d:"M21.801 10A10 10 0 1 1 17 3.335",key:"yps3ct"}],["path",{d:"m9 11 3 3L22 4",key:"1pflzl"}]],se=M("circle-check-big",db);/**
 * @license lucide-react v1.25.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fb=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]],pb=M("circle-check",fb);/**
 * @license lucide-react v1.25.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hb=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M9 17V7h4a3 3 0 0 1 0 6H9",key:"1dfk2c"}]],wd=M("circle-parking",hb);/**
 * @license lucide-react v1.25.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mb=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3",key:"1u773s"}],["path",{d:"M12 17h.01",key:"p32p05"}]],gb=M("circle-question-mark",mb);/**
 * @license lucide-react v1.25.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vb=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 6v6l4 2",key:"mmk7yg"}]],He=M("clock",vb);/**
 * @license lucide-react v1.25.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xb=[["path",{d:"M13.744 17.736a6 6 0 1 1-7.48-7.48",key:"bq4yh3"}],["path",{d:"M15 6h1v4",key:"11y1tn"}],["path",{d:"m6.134 14.768.866-.5 2 3.464",key:"17snzx"}],["circle",{cx:"16",cy:"8",r:"6",key:"14bfc9"}]],Lt=M("coins",xb);/**
 * @license lucide-react v1.25.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yb=[["line",{x1:"12",x2:"12",y1:"2",y2:"22",key:"7eqyqh"}],["path",{d:"M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6",key:"1b0p4s"}]],bb=M("dollar-sign",yb);/**
 * @license lucide-react v1.25.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wb=[["path",{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z",key:"1oefj6"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5",key:"wfsgrz"}],["path",{d:"M10 9H8",key:"b1mrlr"}],["path",{d:"M16 13H8",key:"t4e002"}],["path",{d:"M16 17H8",key:"z1uh3a"}]],Ep=M("file-text",wb);/**
 * @license lucide-react v1.25.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kb=[["path",{d:"M12 7v14",key:"1akyts"}],["path",{d:"M20 11v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8",key:"1sqzm4"}],["path",{d:"M7.5 7a1 1 0 0 1 0-5A4.8 8 0 0 1 12 7a4.8 8 0 0 1 4.5-5 1 1 0 0 1 0 5",key:"kc0143"}],["rect",{x:"3",y:"7",width:"18",height:"4",rx:"1",key:"1hberx"}]],jb=M("gift",kb);/**
 * @license lucide-react v1.25.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Nb=[["line",{x1:"4",x2:"20",y1:"9",y2:"9",key:"4lhtct"}],["line",{x1:"4",x2:"20",y1:"15",y2:"15",key:"vyu0kd"}],["line",{x1:"10",x2:"8",y1:"3",y2:"21",key:"1ggp8o"}],["line",{x1:"16",x2:"14",y1:"3",y2:"21",key:"weycgp"}]],_g=M("hash",Nb);/**
 * @license lucide-react v1.25.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _b=[["path",{d:"M16 5h6",key:"1vod17"}],["path",{d:"M19 2v6",key:"4bpg5p"}],["path",{d:"M21 11.5V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7.5",key:"1ue2ih"}],["path",{d:"m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21",key:"1xmnt7"}],["circle",{cx:"9",cy:"9",r:"2",key:"af1f0g"}]],Sb=M("image-plus",_b);/**
 * @license lucide-react v1.25.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Eb=[["polyline",{points:"22 12 16 12 14 15 10 15 8 12 2 12",key:"o97t9d"}],["path",{d:"M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z",key:"oot6mr"}]],_t=M("inbox",Eb);/**
 * @license lucide-react v1.25.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Cb=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 16v-4",key:"1dtifu"}],["path",{d:"M12 8h.01",key:"e9boi3"}]],Sg=M("info",Cb);/**
 * @license lucide-react v1.25.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Rb=[["path",{d:"M12 9.5V21m0-11.5L6 3m6 6.5L18 3",key:"2ej80x"}],["path",{d:"M6 15h12",key:"1hwgt5"}],["path",{d:"M6 11h12",key:"wf4gp6"}]],Eg=M("japanese-yen",Rb);/**
 * @license lucide-react v1.25.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zb=[["rect",{width:"7",height:"7",x:"3",y:"3",rx:"1",key:"1g98yp"}],["rect",{width:"7",height:"7",x:"14",y:"3",rx:"1",key:"6d4xhi"}],["rect",{width:"7",height:"7",x:"14",y:"14",rx:"1",key:"nxv5o0"}],["rect",{width:"7",height:"7",x:"3",y:"14",rx:"1",key:"1bb6yr"}]],Tb=M("layout-grid",zb);/**
 * @license lucide-react v1.25.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ob=[["path",{d:"M9 17H7A5 5 0 0 1 7 7h2",key:"8i5ue5"}],["path",{d:"M15 7h2a5 5 0 1 1 0 10h-2",key:"1b9ql8"}],["line",{x1:"8",x2:"16",y1:"12",y2:"12",key:"1jonct"}]],Pb=M("link-2",Ob);/**
 * @license lucide-react v1.25.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ab=[["rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2",key:"1w4ew1"}],["path",{d:"M7 11V7a5 5 0 0 1 10 0v4",key:"fwvmzm"}]],Ib=M("lock",Ab);/**
 * @license lucide-react v1.25.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Lb=[["path",{d:"m16 17 5-5-5-5",key:"1bji2h"}],["path",{d:"M21 12H9",key:"dn1m92"}],["path",{d:"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4",key:"1uf3rs"}]],Mb=M("log-out",Lb);/**
 * @license lucide-react v1.25.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $b=[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",key:"1r0f0z"}],["circle",{cx:"12",cy:"10",r:"3",key:"ilqhr7"}]],Ia=M("map-pin",$b);/**
 * @license lucide-react v1.25.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Db=[["path",{d:"M11 6a13 13 0 0 0 8.4-2.8A1 1 0 0 1 21 4v12a1 1 0 0 1-1.6.8A13 13 0 0 0 11 14H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z",key:"q8bfy3"}],["path",{d:"M6 14a12 12 0 0 0 2.4 7.2 2 2 0 0 0 3.2-2.4A8 8 0 0 1 10 14",key:"1853fq"}],["path",{d:"M8 6v8",key:"15ugcq"}]],Fb=M("megaphone",Db);/**
 * @license lucide-react v1.25.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ub=[["path",{d:"M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z",key:"18887p"}],["path",{d:"M12 15h.01",key:"q59x07"}],["path",{d:"M12 7v4",key:"xawao1"}]],kd=M("message-square-warning",Ub);/**
 * @license lucide-react v1.25.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Bb=[["path",{d:"M5.8 11.3 2 22l10.7-3.79",key:"gwxi1d"}],["path",{d:"M4 3h.01",key:"1vcuye"}],["path",{d:"M22 8h.01",key:"1mrtc2"}],["path",{d:"M15 2h.01",key:"1cjtqr"}],["path",{d:"M22 20h.01",key:"1mrys2"}],["path",{d:"m22 2-2.24.75a2.9 2.9 0 0 0-1.96 3.12c.1.86-.57 1.63-1.45 1.63h-.38c-.86 0-1.6.6-1.76 1.44L14 10",key:"hbicv8"}],["path",{d:"m22 13-.82-.33c-.86-.34-1.82.2-1.98 1.11c-.11.7-.72 1.22-1.43 1.22H17",key:"1i94pl"}],["path",{d:"m11 2 .33.82c.34.86-.2 1.82-1.11 1.98C9.52 4.9 9 5.52 9 6.23V7",key:"1cofks"}],["path",{d:"M11 13c1.93 1.93 2.83 4.17 2 5-.83.83-3.07-.07-5-2-1.93-1.93-2.83-4.17-2-5 .83-.83 3.07.07 5 2Z",key:"4kbmks"}]],jd=M("party-popper",Bb);/**
 * @license lucide-react v1.25.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Wb=[["path",{d:"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",key:"1a8usu"}],["path",{d:"m15 5 4 4",key:"1mk7zo"}]],Vb=M("pencil",Wb);/**
 * @license lucide-react v1.25.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Hb=[["path",{d:"M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384",key:"9njp5v"}]],Cg=M("phone",Hb);/**
 * @license lucide-react v1.25.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qb=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]],ea=M("plus",qb);/**
 * @license lucide-react v1.25.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Kb=[["path",{d:"M12 2v10",key:"mnfbl"}],["path",{d:"M18.4 6.6a9 9 0 1 1-12.77.04",key:"obofu9"}]],Qb=M("power",Kb);/**
 * @license lucide-react v1.25.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gb=[["rect",{width:"5",height:"5",x:"3",y:"3",rx:"1",key:"1tu5fj"}],["rect",{width:"5",height:"5",x:"16",y:"3",rx:"1",key:"1v8r4q"}],["rect",{width:"5",height:"5",x:"3",y:"16",rx:"1",key:"1x03jg"}],["path",{d:"M21 16h-3a2 2 0 0 0-2 2v3",key:"177gqh"}],["path",{d:"M21 21v.01",key:"ents32"}],["path",{d:"M12 7v3a2 2 0 0 1-2 2H7",key:"8crl2c"}],["path",{d:"M3 12h.01",key:"nlz23k"}],["path",{d:"M12 3h.01",key:"n36tog"}],["path",{d:"M12 16v.01",key:"133mhm"}],["path",{d:"M16 12h1",key:"1slzba"}],["path",{d:"M21 12v.01",key:"1lwtk9"}],["path",{d:"M12 21v-1",key:"1880an"}]],ta=M("qr-code",Gb);/**
 * @license lucide-react v1.25.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Yb=[["path",{d:"M12 17V7",key:"pyj7ub"}],["path",{d:"M16 8h-6a2 2 0 0 0 0 4h4a2 2 0 0 1 0 4H8",key:"1elt7d"}],["path",{d:"M4 3a1 1 0 0 1 1-1 1.3 1.3 0 0 1 .7.2l.933.6a1.3 1.3 0 0 0 1.4 0l.934-.6a1.3 1.3 0 0 1 1.4 0l.933.6a1.3 1.3 0 0 0 1.4 0l.933-.6a1.3 1.3 0 0 1 1.4 0l.934.6a1.3 1.3 0 0 0 1.4 0l.933-.6A1.3 1.3 0 0 1 19 2a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1 1.3 1.3 0 0 1-.7-.2l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.934.6a1.3 1.3 0 0 1-1.4 0l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-1.4 0l-.934-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-.7.2 1 1 0 0 1-1-1z",key:"ycz6yz"}]],Wr=M("receipt",Yb);/**
 * @license lucide-react v1.25.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xb=[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8",key:"v9h5vc"}],["path",{d:"M21 3v5h-5",key:"1q7to0"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16",key:"3uifl3"}],["path",{d:"M8 16H3v5",key:"1cv678"}]],Rg=M("refresh-cw",Xb);/**
 * @license lucide-react v1.25.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Jb=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]],Ri=M("rotate-ccw",Jb);/**
 * @license lucide-react v1.25.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zb=[["path",{d:"M3 7V5a2 2 0 0 1 2-2h2",key:"aa7l1z"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2",key:"4qcy5o"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2",key:"6vwrx8"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2",key:"ioqczr"}],["path",{d:"M7 12h10",key:"b7w52i"}]],Jn=M("scan-line",Zb);/**
 * @license lucide-react v1.25.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ew=[["path",{d:"M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915",key:"1i5ecw"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]],Cp=M("settings",ew);/**
 * @license lucide-react v1.25.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tw=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]],Nd=M("shield-check",tw);/**
 * @license lucide-react v1.25.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nw=[["path",{d:"M16 10a4 4 0 0 1-8 0",key:"1ltviw"}],["path",{d:"M3.103 6.034h17.794",key:"awc11p"}],["path",{d:"M3.4 5.467a2 2 0 0 0-.4 1.2V20a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6.667a2 2 0 0 0-.4-1.2l-2-2.667A2 2 0 0 0 17 2H7a2 2 0 0 0-1.6.8z",key:"o988cm"}]],_d=M("shopping-bag",nw);/**
 * @license lucide-react v1.25.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rw=[["circle",{cx:"8",cy:"21",r:"1",key:"jimo8o"}],["circle",{cx:"19",cy:"21",r:"1",key:"13723u"}],["path",{d:"M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12",key:"9zh506"}]],sw=M("shopping-cart",rw);/**
 * @license lucide-react v1.25.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const iw=[["path",{d:"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z",key:"1s2grr"}],["path",{d:"M20 2v4",key:"1rf3ol"}],["path",{d:"M22 4h-4",key:"gwowj6"}],["circle",{cx:"4",cy:"20",r:"2",key:"6kqj1y"}]],Rp=M("sparkles",iw);/**
 * @license lucide-react v1.25.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ow=[["path",{d:"M15 21v-5a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v5",key:"slp6dd"}],["path",{d:"M17.774 10.31a1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.451 0 1.12 1.12 0 0 0-1.548 0 2.5 2.5 0 0 1-3.452 0 1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.77-3.248l2.889-4.184A2 2 0 0 1 7 2h10a2 2 0 0 1 1.653.873l2.895 4.192a2.5 2.5 0 0 1-3.774 3.244",key:"o0xfot"}],["path",{d:"M4 10.95V19a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8.05",key:"wn3emo"}]],yt=M("store",ow);/**
 * @license lucide-react v1.25.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const aw=[["path",{d:"M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z",key:"qn84l0"}],["path",{d:"M13 5v2",key:"dyzc3o"}],["path",{d:"M13 17v2",key:"1ont0d"}],["path",{d:"M13 11v2",key:"1wjjxi"}]],zg=M("ticket",aw);/**
 * @license lucide-react v1.25.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lw=[["circle",{cx:"9",cy:"12",r:"3",key:"u3jwor"}],["rect",{width:"20",height:"14",x:"2",y:"5",rx:"7",key:"g7kal2"}]],cw=M("toggle-left",lw);/**
 * @license lucide-react v1.25.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const uw=[["circle",{cx:"15",cy:"12",r:"3",key:"1afu0r"}],["rect",{width:"20",height:"14",x:"2",y:"5",rx:"7",key:"g7kal2"}]],dw=M("toggle-right",uw);/**
 * @license lucide-react v1.25.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fw=[["path",{d:"M10 11v6",key:"nco0om"}],["path",{d:"M14 11v6",key:"outv1u"}],["path",{d:"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6",key:"miytrc"}],["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2",key:"e791ji"}]],Tg=M("trash-2",fw);/**
 * @license lucide-react v1.25.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pw=[["path",{d:"M16 17h6v-6",key:"t6n2it"}],["path",{d:"m22 17-8.5-8.5-5 5L2 7",key:"x473p"}]],hw=M("trending-down",pw);/**
 * @license lucide-react v1.25.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mw=[["path",{d:"M16 7h6v6",key:"box55l"}],["path",{d:"m22 7-8.5 8.5-5-5L2 17",key:"1t1m79"}]],Zn=M("trending-up",mw);/**
 * @license lucide-react v1.25.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gw=[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",key:"wmoenq"}],["path",{d:"M12 9v4",key:"juzpu7"}],["path",{d:"M12 17h.01",key:"p32p05"}]],zp=M("triangle-alert",gw);/**
 * @license lucide-react v1.25.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vw=[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",key:"1yyitq"}],["circle",{cx:"9",cy:"7",r:"4",key:"nufk8"}],["line",{x1:"19",x2:"19",y1:"8",y2:"14",key:"1bvyxn"}],["line",{x1:"22",x2:"16",y1:"11",y2:"11",key:"1shjgl"}]],xw=M("user-plus",vw);/**
 * @license lucide-react v1.25.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yw=[["path",{d:"M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2",key:"975kel"}],["circle",{cx:"12",cy:"7",r:"4",key:"17ys0d"}]],St=M("user",yw);/**
 * @license lucide-react v1.25.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bw=[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",key:"1yyitq"}],["path",{d:"M16 3.128a4 4 0 0 1 0 7.744",key:"16gr8j"}],["path",{d:"M22 21v-2a4 4 0 0 0-3-3.87",key:"kshegd"}],["circle",{cx:"9",cy:"7",r:"4",key:"nufk8"}]],Kc=M("users",bw);/**
 * @license lucide-react v1.25.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ww=[["path",{d:"m16 2-2.3 2.3a3 3 0 0 0 0 4.2l1.8 1.8a3 3 0 0 0 4.2 0L22 8",key:"n7qcjb"}],["path",{d:"M15 15 3.3 3.3a4.2 4.2 0 0 0 0 6l7.3 7.3c.7.7 2 .7 2.8 0L15 15Zm0 0 7 7",key:"d0u48b"}],["path",{d:"m2.1 21.8 6.4-6.3",key:"yn04lh"}],["path",{d:"m19 5-7 7",key:"194lzd"}]],Ol=M("utensils-crossed",ww);/**
 * @license lucide-react v1.25.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kw=[["path",{d:"M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1",key:"18etb6"}],["path",{d:"M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4",key:"xoc0q4"}]],Sd=M("wallet",kw);/**
 * @license lucide-react v1.25.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jw=[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]],Og=M("x",jw),zi=!!(typeof window<"u"&&typeof document<"u"&&window.document&&window.document.createElement);zi&&document.addEventListener("touchstart",()=>{},!0);var na=function(){return na=Object.assign||function(t){for(var n,r=1,s=arguments.length;r<s;r++){n=arguments[r];for(var i in n)Object.prototype.hasOwnProperty.call(n,i)&&(t[i]=n[i])}return t},na.apply(this,arguments)};function Nw(e,t){var n={};for(var r in e)Object.prototype.hasOwnProperty.call(e,r)&&t.indexOf(r)<0&&(n[r]=e[r]);if(e!=null&&typeof Object.getOwnPropertySymbols=="function")for(var s=0,r=Object.getOwnPropertySymbols(e);s<r.length;s++)t.indexOf(r[s])<0&&Object.prototype.propertyIsEnumerable.call(e,r[s])&&(n[r[s]]=e[r[s]]);return n}function bt(e,t,n,r){function s(i){return i instanceof n?i:new n(function(a){a(i)})}return new(n||(n=Promise))(function(i,a){function l(d){try{u(r.next(d))}catch(f){a(f)}}function c(d){try{u(r.throw(d))}catch(f){a(f)}}function u(d){d.done?i(d.value):s(d.value).then(l,c)}u((r=r.apply(e,t||[])).next())})}function _w(e){var t=typeof Symbol=="function"&&Symbol.iterator,n=t&&e[t],r=0;if(n)return n.call(e);if(e&&typeof e.length=="number")return{next:function(){return e&&r>=e.length&&(e=void 0),{value:e&&e[r++],done:!e}}};throw new TypeError(t?"Object is not iterable.":"Symbol.iterator is not defined.")}function ai(e,t){var n=typeof Symbol=="function"&&e[Symbol.iterator];if(!n)return e;var r=n.call(e),s,i=[],a;try{for(;(t===void 0||t-- >0)&&!(s=r.next()).done;)i.push(s.value)}catch(l){a={error:l}}finally{try{s&&!s.done&&(n=r.return)&&n.call(r)}finally{if(a)throw a.error}}return i}const qe="${label}不是一个有效的${type}",Sw={locale:"zh-CH",common:{confirm:"确定",cancel:"取消",loading:"加载中",close:"关闭"},Calendar:{title:"日期选择",confirm:"确认",start:"开始",end:"结束",today:"今日",markItems:["一","二","三","四","五","六","日"],yearAndMonth:"${year}年${month}月"},Cascader:{placeholder:"请选择"},Dialog:{ok:"我知道了"},DatePicker:{tillNow:"至今"},ErrorBlock:{default:{title:"页面遇到一些小问题",description:"待会来试试"},busy:{title:"前方拥堵",description:"刷新试试"},disconnected:{title:"网络有点忙",description:"动动手指帮忙修复"},empty:{title:"没有找到你需要的东西",description:"找找其他的吧"}},Form:{required:"必填",optional:"选填",defaultValidateMessages:{default:"字段验证错误${label}",required:"请输入${label}",enum:"${label}必须是其中一个[${enum}]",whitespace:"${label}不能为空字符",date:{format:"${label}日期格式无效",parse:"${label}不能转换为日期",invalid:"${label}是一个无效日期"},types:{string:qe,method:qe,array:qe,object:qe,number:qe,date:qe,boolean:qe,integer:qe,float:qe,regexp:qe,email:qe,url:qe,hex:qe},string:{len:"${label}须为${len}个字符",min:"${label}最少${min}个字符",max:"${label}最多${max}个字符",range:"${label}须在${min}-${max}字符之间"},number:{len:"${label}必须等于${len}",min:"${label}最小值为${min}",max:"${label}最大值为${max}",range:"${label}须在${min}-${max}之间"},array:{len:"须为${len}个${label}",min:"最少${min}个${label}",max:"最多${max}个${label}",range:"${label}数量须在${min}-${max}之间"},pattern:{mismatch:"${label}与模式不匹配${pattern}"}}},ImageUploader:{uploading:"上传中...",upload:"上传"},InfiniteScroll:{noMore:"没有更多了",failedToLoad:"加载失败",retry:"重新加载"},Input:{clear:"清除"},Mask:{name:"背景蒙层"},Modal:{ok:"我知道了"},PasscodeInput:{name:"密码输入框"},PullToRefresh:{pulling:"下拉刷新",canRelease:"释放立即刷新",complete:"刷新成功"},SearchBar:{name:"搜索框"},Slider:{name:"滑动输入条"},Stepper:{decrease:"减少",increase:"增加"},Switch:{name:"开关"},Selector:{name:"选择组"}},Ew={current:{locale:Sw}};function Ed(){return Ew.current}const Cw=S.createContext(null);function es(){var e;return(e=b.useContext(Cw))!==null&&e!==void 0?e:Ed()}function La(e,t){const n=e;for(const r in t)t.hasOwnProperty(r)&&(n[r]=t[r]);return n}var Pg={exports:{}};/*!
	Copyright (c) 2018 Jed Watson.
	Licensed under the MIT License (MIT), see
	http://jedwatson.github.io/classnames
*/(function(e){(function(){var t={}.hasOwnProperty;function n(){for(var i="",a=0;a<arguments.length;a++){var l=arguments[a];l&&(i=s(i,r(l)))}return i}function r(i){if(typeof i=="string"||typeof i=="number")return i;if(typeof i!="object")return"";if(Array.isArray(i))return n.apply(null,i);if(i.toString!==Object.prototype.toString&&!i.toString.toString().includes("[native code]"))return i.toString();var a="";for(var l in i)t.call(i,l)&&i[l]&&(a=s(a,l));return a}function s(i,a){return a?i?i+" "+a:i+a:i}e.exports?(n.default=n,e.exports=n):window.classNames=n})()})(Pg);var Rw=Pg.exports;const me=ju(Rw);function Le(e,t){const n=Object.assign({},t.props);e.className&&(n.className=me(t.props.className,e.className)),e.style&&(n.style=Object.assign(Object.assign({},n.style),e.style)),e.tabIndex!==void 0&&(n.tabIndex=e.tabIndex);for(const r in e)e.hasOwnProperty(r)&&(r.startsWith("data-")||r.startsWith("aria-"))&&(n[r]=e[r]);return S.cloneElement(t,n)}function ye(...e){const t={};return e.forEach(n=>{n&&Object.keys(n).forEach(r=>{n[r]!==void 0&&(t[r]=n[r])})}),t}var zw=function(e){return function(t,n){var r=b.useRef(!1);e(function(){return function(){r.current=!1}},[]),e(function(){if(!r.current)r.current=!0;else return t()},n)}},Tw=function(e){return typeof e=="function"},Ag=function(e){var t=b.useRef(e);t.current=b.useMemo(function(){return e},[e]);var n=b.useRef(void 0);return n.current||(n.current=function(){for(var r=[],s=0;s<arguments.length;s++)r[s]=arguments[s];return t.current.apply(this,r)}),n.current};function Tp(e,t){if(e===t)return!0;for(var n=0;n<e.length;n++)if(!Object.is(e[n],t[n]))return!1;return!0}function Ow(e){var t=b.useRef(e);return t.current=e,t}var Cd=function(e){var t=Ow(e);b.useEffect(function(){return function(){t.current()}},[])},Rd=!!(typeof window<"u"&&window.document&&window.document.createElement),Pw=function(){var e=ai(b.useState({}),2),t=e[1];return Ag(function(){return t({})})};function li(e,t){if(Rd){if(!e)return t;var n;return Tw(e)?n=e():"current"in e?n=e.current:n=e,n}}var Ig=function(e){var t=function(n,r,s){var i=b.useRef(!1),a=b.useRef([]),l=b.useRef([]),c=b.useRef(void 0);e(function(){var u,d=Array.isArray(s)?s:[s],f=d.map(function(g){return li(g)});if(!i.current){i.current=!0,a.current=f,l.current=r,c.current=n();return}(f.length!==a.current.length||!Tp(a.current,f)||!Tp(l.current,r))&&((u=c.current)===null||u===void 0||u.call(c),a.current=f,l.current=r,c.current=n())}),Cd(function(){var u;(u=c.current)===null||u===void 0||u.call(c),i.current=!1})};return t},Lg=Ig(b.useEffect);(function(){if(typeof window!="object")return;if("IntersectionObserver"in window&&"IntersectionObserverEntry"in window&&"intersectionRatio"in window.IntersectionObserverEntry.prototype){"isIntersecting"in window.IntersectionObserverEntry.prototype||Object.defineProperty(window.IntersectionObserverEntry.prototype,"isIntersecting",{get:function(){return this.intersectionRatio>0}});return}function e(m){try{return m.defaultView&&m.defaultView.frameElement||null}catch{return null}}var t=function(m){for(var p=m,j=e(p);j;)p=j.ownerDocument,j=e(p);return p}(window.document),n=[],r=null,s=null;function i(m){this.time=m.time,this.target=m.target,this.rootBounds=h(m.rootBounds),this.boundingClientRect=h(m.boundingClientRect),this.intersectionRect=h(m.intersectionRect||y()),this.isIntersecting=!!m.intersectionRect;var p=this.boundingClientRect,j=p.width*p.height,N=this.intersectionRect,_=N.width*N.height;j?this.intersectionRatio=Number((_/j).toFixed(4)):this.intersectionRatio=this.isIntersecting?1:0}function a(m,p){var j=p||{};if(typeof m!="function")throw new Error("callback must be a function");if(j.root&&j.root.nodeType!=1&&j.root.nodeType!=9)throw new Error("root must be a Document or Element");this._checkForIntersections=c(this._checkForIntersections.bind(this),this.THROTTLE_TIMEOUT),this._callback=m,this._observationTargets=[],this._queuedEntries=[],this._rootMarginValues=this._parseRootMargin(j.rootMargin),this.thresholds=this._initThresholds(j.threshold),this.root=j.root||null,this.rootMargin=this._rootMarginValues.map(function(N){return N.value+N.unit}).join(" "),this._monitoringDocuments=[],this._monitoringUnsubscribes=[]}a.prototype.THROTTLE_TIMEOUT=100,a.prototype.POLL_INTERVAL=null,a.prototype.USE_MUTATION_OBSERVER=!0,a._setupCrossOriginUpdater=function(){return r||(r=function(m,p){!m||!p?s=y():s=w(m,p),n.forEach(function(j){j._checkForIntersections()})}),r},a._resetCrossOriginUpdater=function(){r=null,s=null},a.prototype.observe=function(m){var p=this._observationTargets.some(function(j){return j.element==m});if(!p){if(!(m&&m.nodeType==1))throw new Error("target must be an Element");this._registerInstance(),this._observationTargets.push({element:m,entry:null}),this._monitorIntersections(m.ownerDocument),this._checkForIntersections()}},a.prototype.unobserve=function(m){this._observationTargets=this._observationTargets.filter(function(p){return p.element!=m}),this._unmonitorIntersections(m.ownerDocument),this._observationTargets.length==0&&this._unregisterInstance()},a.prototype.disconnect=function(){this._observationTargets=[],this._unmonitorAllIntersections(),this._unregisterInstance()},a.prototype.takeRecords=function(){var m=this._queuedEntries.slice();return this._queuedEntries=[],m},a.prototype._initThresholds=function(m){var p=m||[0];return Array.isArray(p)||(p=[p]),p.sort().filter(function(j,N,_){if(typeof j!="number"||isNaN(j)||j<0||j>1)throw new Error("threshold must be a number between 0 and 1 inclusively");return j!==_[N-1]})},a.prototype._parseRootMargin=function(m){var p=m||"0px",j=p.split(/\s+/).map(function(N){var _=/^(-?\d*\.?\d+)(px|%)$/.exec(N);if(!_)throw new Error("rootMargin must be specified in pixels or percent");return{value:parseFloat(_[1]),unit:_[2]}});return j[1]=j[1]||j[0],j[2]=j[2]||j[0],j[3]=j[3]||j[1],j},a.prototype._monitorIntersections=function(m){var p=m.defaultView;if(p&&this._monitoringDocuments.indexOf(m)==-1){var j=this._checkForIntersections,N=null,_=null;this.POLL_INTERVAL?N=p.setInterval(j,this.POLL_INTERVAL):(u(p,"resize",j,!0),u(m,"scroll",j,!0),this.USE_MUTATION_OBSERVER&&"MutationObserver"in p&&(_=new p.MutationObserver(j),_.observe(m,{attributes:!0,childList:!0,characterData:!0,subtree:!0}))),this._monitoringDocuments.push(m),this._monitoringUnsubscribes.push(function(){var z=m.defaultView;z&&(N&&z.clearInterval(N),d(z,"resize",j,!0)),d(m,"scroll",j,!0),_&&_.disconnect()});var C=this.root&&(this.root.ownerDocument||this.root)||t;if(m!=C){var I=e(m);I&&this._monitorIntersections(I.ownerDocument)}}},a.prototype._unmonitorIntersections=function(m){var p=this._monitoringDocuments.indexOf(m);if(p!=-1){var j=this.root&&(this.root.ownerDocument||this.root)||t,N=this._observationTargets.some(function(I){var z=I.element.ownerDocument;if(z==m)return!0;for(;z&&z!=j;){var B=e(z);if(z=B&&B.ownerDocument,z==m)return!0}return!1});if(!N){var _=this._monitoringUnsubscribes[p];if(this._monitoringDocuments.splice(p,1),this._monitoringUnsubscribes.splice(p,1),_(),m!=j){var C=e(m);C&&this._unmonitorIntersections(C.ownerDocument)}}}},a.prototype._unmonitorAllIntersections=function(){var m=this._monitoringUnsubscribes.slice(0);this._monitoringDocuments.length=0,this._monitoringUnsubscribes.length=0;for(var p=0;p<m.length;p++)m[p]()},a.prototype._checkForIntersections=function(){if(!(!this.root&&r&&!s)){var m=this._rootIsInDom(),p=m?this._getRootRect():y();this._observationTargets.forEach(function(j){var N=j.element,_=g(N),C=this._rootContainsTarget(N),I=j.entry,z=m&&C&&this._computeTargetAndRootIntersection(N,_,p),B=null;this._rootContainsTarget(N)?(!r||this.root)&&(B=p):B=y();var O=j.entry=new i({time:l(),target:N,boundingClientRect:_,rootBounds:B,intersectionRect:z});I?m&&C?this._hasCrossedThreshold(I,O)&&this._queuedEntries.push(O):I&&I.isIntersecting&&this._queuedEntries.push(O):this._queuedEntries.push(O)},this),this._queuedEntries.length&&this._callback(this.takeRecords(),this)}},a.prototype._computeTargetAndRootIntersection=function(m,p,j){if(window.getComputedStyle(m).display!="none"){for(var N=p,_=v(m),C=!1;!C&&_;){var I=null,z=_.nodeType==1?window.getComputedStyle(_):{};if(z.display=="none")return null;if(_==this.root||_.nodeType==9)if(C=!0,_==this.root||_==t)r&&!this.root?!s||s.width==0&&s.height==0?(_=null,I=null,N=null):I=s:I=j;else{var B=v(_),O=B&&g(B),P=B&&this._computeTargetAndRootIntersection(B,O,j);O&&P?(_=B,I=w(O,P)):(_=null,N=null)}else{var V=_.ownerDocument;_!=V.body&&_!=V.documentElement&&z.overflow!="visible"&&(I=g(_))}if(I&&(N=f(I,N)),!N)break;_=_&&v(_)}return N}},a.prototype._getRootRect=function(){var m;if(this.root&&!x(this.root))m=g(this.root);else{var p=x(this.root)?this.root:t,j=p.documentElement,N=p.body;m={top:0,left:0,right:j.clientWidth||N.clientWidth,width:j.clientWidth||N.clientWidth,bottom:j.clientHeight||N.clientHeight,height:j.clientHeight||N.clientHeight}}return this._expandRectByRootMargin(m)},a.prototype._expandRectByRootMargin=function(m){var p=this._rootMarginValues.map(function(N,_){return N.unit=="px"?N.value:N.value*(_%2?m.width:m.height)/100}),j={top:m.top-p[0],right:m.right+p[1],bottom:m.bottom+p[2],left:m.left-p[3]};return j.width=j.right-j.left,j.height=j.bottom-j.top,j},a.prototype._hasCrossedThreshold=function(m,p){var j=m&&m.isIntersecting?m.intersectionRatio||0:-1,N=p.isIntersecting?p.intersectionRatio||0:-1;if(j!==N)for(var _=0;_<this.thresholds.length;_++){var C=this.thresholds[_];if(C==j||C==N||C<j!=C<N)return!0}},a.prototype._rootIsInDom=function(){return!this.root||k(t,this.root)},a.prototype._rootContainsTarget=function(m){var p=this.root&&(this.root.ownerDocument||this.root)||t;return k(p,m)&&(!this.root||p==m.ownerDocument)},a.prototype._registerInstance=function(){n.indexOf(this)<0&&n.push(this)},a.prototype._unregisterInstance=function(){var m=n.indexOf(this);m!=-1&&n.splice(m,1)};function l(){return window.performance&&performance.now&&performance.now()}function c(m,p){var j=null;return function(){j||(j=setTimeout(function(){m(),j=null},p))}}function u(m,p,j,N){typeof m.addEventListener=="function"?m.addEventListener(p,j,N):typeof m.attachEvent=="function"&&m.attachEvent("on"+p,j)}function d(m,p,j,N){typeof m.removeEventListener=="function"?m.removeEventListener(p,j,N):typeof m.detachEvent=="function"&&m.detachEvent("on"+p,j)}function f(m,p){var j=Math.max(m.top,p.top),N=Math.min(m.bottom,p.bottom),_=Math.max(m.left,p.left),C=Math.min(m.right,p.right),I=C-_,z=N-j;return I>=0&&z>=0&&{top:j,bottom:N,left:_,right:C,width:I,height:z}||null}function g(m){var p;try{p=m.getBoundingClientRect()}catch{}return p?(p.width&&p.height||(p={top:p.top,right:p.right,bottom:p.bottom,left:p.left,width:p.right-p.left,height:p.bottom-p.top}),p):y()}function y(){return{top:0,bottom:0,left:0,right:0,width:0,height:0}}function h(m){return!m||"x"in m?m:{top:m.top,y:m.top,bottom:m.bottom,left:m.left,x:m.left,right:m.right,width:m.width,height:m.height}}function w(m,p){var j=p.top-m.top,N=p.left-m.left;return{top:j,left:N,height:p.height,width:p.width,bottom:j+p.height,right:N+p.width}}function k(m,p){for(var j=p;j;){if(j==m)return!0;j=v(j)}return!1}function v(m){var p=m.parentNode;return m.nodeType==9&&m!=t?e(m):(p&&p.assignedSlot&&(p=p.assignedSlot.parentNode),p&&p.nodeType==11&&p.host?p.host:p)}function x(m){return m&&m.nodeType===9}window.IntersectionObserver=a,window.IntersectionObserverEntry=i})();function Aw(e,t){var n={},r=n.callback,s=Nw(n,["callback"]),i=ai(b.useState(),2),a=i[0],l=i[1],c=ai(b.useState(),2),u=c[0],d=c[1];return Lg(function(){var f=Array.isArray(e)?e:[e],g=f.map(function(h){return li(h)}).filter(Boolean);if(g.length){var y=new IntersectionObserver(function(h){var w,k;try{for(var v=_w(h),x=v.next();!x.done;x=v.next()){var m=x.value;d(m.intersectionRatio),l(m.isIntersecting),r==null||r(m)}}catch(p){w={error:p}}finally{try{x&&!x.done&&(k=v.return)&&k.call(v)}finally{if(w)throw w.error}}},na(na({},s),{root:li(void 0)}));return g.forEach(function(h){return y.observe(h)}),function(){y.disconnect()}}},[void 0,void 0,r],e),[a,u]}var Iw=function(){},Yt=Rd?b.useLayoutEffect:Iw;function Lw(e){var t=b.useRef(0),n=ai(b.useState(e),2),r=n[0],s=n[1],i=b.useCallback(function(a){cancelAnimationFrame(t.current),t.current=requestAnimationFrame(function(){s(a)})},[]);return Cd(function(){cancelAnimationFrame(t.current)}),[r,i]}var zd=function(){var e=b.useRef(!1);return b.useEffect(function(){return e.current=!1,function(){e.current=!0}},[]),e},Mg=function(){if(typeof Map<"u")return Map;function e(t,n){var r=-1;return t.some(function(s,i){return s[0]===n?(r=i,!0):!1}),r}return function(){function t(){this.__entries__=[]}return Object.defineProperty(t.prototype,"size",{get:function(){return this.__entries__.length},enumerable:!0,configurable:!0}),t.prototype.get=function(n){var r=e(this.__entries__,n),s=this.__entries__[r];return s&&s[1]},t.prototype.set=function(n,r){var s=e(this.__entries__,n);~s?this.__entries__[s][1]=r:this.__entries__.push([n,r])},t.prototype.delete=function(n){var r=this.__entries__,s=e(r,n);~s&&r.splice(s,1)},t.prototype.has=function(n){return!!~e(this.__entries__,n)},t.prototype.clear=function(){this.__entries__.splice(0)},t.prototype.forEach=function(n,r){r===void 0&&(r=null);for(var s=0,i=this.__entries__;s<i.length;s++){var a=i[s];n.call(r,a[1],a[0])}},t}()}(),Qc=typeof window<"u"&&typeof document<"u"&&window.document===document,ra=function(){return typeof global<"u"&&global.Math===Math?global:typeof self<"u"&&self.Math===Math?self:typeof window<"u"&&window.Math===Math?window:Function("return this")()}(),Mw=function(){return typeof requestAnimationFrame=="function"?requestAnimationFrame.bind(ra):function(e){return setTimeout(function(){return e(Date.now())},1e3/60)}}(),$w=2;function Dw(e,t){var n=!1,r=!1,s=0;function i(){n&&(n=!1,e()),r&&l()}function a(){Mw(i)}function l(){var c=Date.now();if(n){if(c-s<$w)return;r=!0}else n=!0,r=!1,setTimeout(a,t);s=c}return l}var Fw=20,Uw=["top","right","bottom","left","width","height","size","weight"],Bw=typeof MutationObserver<"u",Ww=function(){function e(){this.connected_=!1,this.mutationEventsAdded_=!1,this.mutationsObserver_=null,this.observers_=[],this.onTransitionEnd_=this.onTransitionEnd_.bind(this),this.refresh=Dw(this.refresh.bind(this),Fw)}return e.prototype.addObserver=function(t){~this.observers_.indexOf(t)||this.observers_.push(t),this.connected_||this.connect_()},e.prototype.removeObserver=function(t){var n=this.observers_,r=n.indexOf(t);~r&&n.splice(r,1),!n.length&&this.connected_&&this.disconnect_()},e.prototype.refresh=function(){var t=this.updateObservers_();t&&this.refresh()},e.prototype.updateObservers_=function(){var t=this.observers_.filter(function(n){return n.gatherActive(),n.hasActive()});return t.forEach(function(n){return n.broadcastActive()}),t.length>0},e.prototype.connect_=function(){!Qc||this.connected_||(document.addEventListener("transitionend",this.onTransitionEnd_),window.addEventListener("resize",this.refresh),Bw?(this.mutationsObserver_=new MutationObserver(this.refresh),this.mutationsObserver_.observe(document,{attributes:!0,childList:!0,characterData:!0,subtree:!0})):(document.addEventListener("DOMSubtreeModified",this.refresh),this.mutationEventsAdded_=!0),this.connected_=!0)},e.prototype.disconnect_=function(){!Qc||!this.connected_||(document.removeEventListener("transitionend",this.onTransitionEnd_),window.removeEventListener("resize",this.refresh),this.mutationsObserver_&&this.mutationsObserver_.disconnect(),this.mutationEventsAdded_&&document.removeEventListener("DOMSubtreeModified",this.refresh),this.mutationsObserver_=null,this.mutationEventsAdded_=!1,this.connected_=!1)},e.prototype.onTransitionEnd_=function(t){var n=t.propertyName,r=n===void 0?"":n,s=Uw.some(function(i){return!!~r.indexOf(i)});s&&this.refresh()},e.getInstance=function(){return this.instance_||(this.instance_=new e),this.instance_},e.instance_=null,e}(),$g=function(e,t){for(var n=0,r=Object.keys(t);n<r.length;n++){var s=r[n];Object.defineProperty(e,s,{value:t[s],enumerable:!1,writable:!1,configurable:!0})}return e},Vr=function(e){var t=e&&e.ownerDocument&&e.ownerDocument.defaultView;return t||ra},Dg=Ma(0,0,0,0);function sa(e){return parseFloat(e)||0}function Op(e){for(var t=[],n=1;n<arguments.length;n++)t[n-1]=arguments[n];return t.reduce(function(r,s){var i=e["border-"+s+"-width"];return r+sa(i)},0)}function Vw(e){for(var t=["top","right","bottom","left"],n={},r=0,s=t;r<s.length;r++){var i=s[r],a=e["padding-"+i];n[i]=sa(a)}return n}function Hw(e){var t=e.getBBox();return Ma(0,0,t.width,t.height)}function qw(e){var t=e.clientWidth,n=e.clientHeight;if(!t&&!n)return Dg;var r=Vr(e).getComputedStyle(e),s=Vw(r),i=s.left+s.right,a=s.top+s.bottom,l=sa(r.width),c=sa(r.height);if(r.boxSizing==="border-box"&&(Math.round(l+i)!==t&&(l-=Op(r,"left","right")+i),Math.round(c+a)!==n&&(c-=Op(r,"top","bottom")+a)),!Qw(e)){var u=Math.round(l+i)-t,d=Math.round(c+a)-n;Math.abs(u)!==1&&(l-=u),Math.abs(d)!==1&&(c-=d)}return Ma(s.left,s.top,l,c)}var Kw=function(){return typeof SVGGraphicsElement<"u"?function(e){return e instanceof Vr(e).SVGGraphicsElement}:function(e){return e instanceof Vr(e).SVGElement&&typeof e.getBBox=="function"}}();function Qw(e){return e===Vr(e).document.documentElement}function Gw(e){return Qc?Kw(e)?Hw(e):qw(e):Dg}function Yw(e){var t=e.x,n=e.y,r=e.width,s=e.height,i=typeof DOMRectReadOnly<"u"?DOMRectReadOnly:Object,a=Object.create(i.prototype);return $g(a,{x:t,y:n,width:r,height:s,top:n,right:t+r,bottom:s+n,left:t}),a}function Ma(e,t,n,r){return{x:e,y:t,width:n,height:r}}var Xw=function(){function e(t){this.broadcastWidth=0,this.broadcastHeight=0,this.contentRect_=Ma(0,0,0,0),this.target=t}return e.prototype.isActive=function(){var t=Gw(this.target);return this.contentRect_=t,t.width!==this.broadcastWidth||t.height!==this.broadcastHeight},e.prototype.broadcastRect=function(){var t=this.contentRect_;return this.broadcastWidth=t.width,this.broadcastHeight=t.height,t},e}(),Jw=function(){function e(t,n){var r=Yw(n);$g(this,{target:t,contentRect:r})}return e}(),Zw=function(){function e(t,n,r){if(this.activeObservations_=[],this.observations_=new Mg,typeof t!="function")throw new TypeError("The callback provided as parameter 1 is not a function.");this.callback_=t,this.controller_=n,this.callbackCtx_=r}return e.prototype.observe=function(t){if(!arguments.length)throw new TypeError("1 argument required, but only 0 present.");if(!(typeof Element>"u"||!(Element instanceof Object))){if(!(t instanceof Vr(t).Element))throw new TypeError('parameter 1 is not of type "Element".');var n=this.observations_;n.has(t)||(n.set(t,new Xw(t)),this.controller_.addObserver(this),this.controller_.refresh())}},e.prototype.unobserve=function(t){if(!arguments.length)throw new TypeError("1 argument required, but only 0 present.");if(!(typeof Element>"u"||!(Element instanceof Object))){if(!(t instanceof Vr(t).Element))throw new TypeError('parameter 1 is not of type "Element".');var n=this.observations_;n.has(t)&&(n.delete(t),n.size||this.controller_.removeObserver(this))}},e.prototype.disconnect=function(){this.clearActive(),this.observations_.clear(),this.controller_.removeObserver(this)},e.prototype.gatherActive=function(){var t=this;this.clearActive(),this.observations_.forEach(function(n){n.isActive()&&t.activeObservations_.push(n)})},e.prototype.broadcastActive=function(){if(this.hasActive()){var t=this.callbackCtx_,n=this.activeObservations_.map(function(r){return new Jw(r.target,r.broadcastRect())});this.callback_.call(t,n,t),this.clearActive()}},e.prototype.clearActive=function(){this.activeObservations_.splice(0)},e.prototype.hasActive=function(){return this.activeObservations_.length>0},e}(),Fg=typeof WeakMap<"u"?new WeakMap:new Mg,Ug=function(){function e(t){if(!(this instanceof e))throw new TypeError("Cannot call a class as a function.");if(!arguments.length)throw new TypeError("1 argument required, but only 0 present.");var n=Ww.getInstance(),r=new Zw(t,n,this);Fg.set(this,r)}return e}();["observe","unobserve","disconnect"].forEach(function(e){Ug.prototype[e]=function(){var t;return(t=Fg.get(this))[e].apply(t,arguments)}});var ek=function(){return typeof ra.ResizeObserver<"u"?ra.ResizeObserver:Ug}(),tk=Ig(b.useLayoutEffect),nk=Rd?tk:Lg;function Gc(e){var t=ai(Lw(function(){var s=li(e);return s?{width:s.clientWidth,height:s.clientHeight}:void 0}),2),n=t[0],r=t[1];return nk(function(){var s=li(e);if(s){var i=new ek(function(a){a.forEach(function(l){var c=l.target,u=c.clientWidth,d=c.clientHeight;r({width:u,height:d})})});return i.observe(s),function(){i.disconnect()}}},[],e),n}const Pp=10;function rk(e,t){return e>t&&e>Pp?"horizontal":t>e&&t>Pp?"vertical":""}function sk(){const e=b.useRef(0),t=b.useRef(0),n=b.useRef(0),r=b.useRef(0),s=b.useRef(0),i=b.useRef(0),a=b.useRef(""),l=()=>a.current==="vertical",c=()=>a.current==="horizontal",u=()=>{n.current=0,r.current=0,s.current=0,i.current=0,a.current=""};return{move:g=>{const y=g.touches[0];n.current=y.clientX<0?0:y.clientX-e.current,r.current=y.clientY-t.current,s.current=Math.abs(n.current),i.current=Math.abs(r.current),a.current||(a.current=rk(s.current,i.current))},start:g=>{u(),e.current=g.touches[0].clientX,t.current=g.touches[0].clientY},reset:u,startX:e,startY:t,deltaX:n,deltaY:r,offsetX:s,offsetY:i,direction:a,isVertical:l,isHorizontal:c}}const ik=zi?window:void 0,ok=["scroll","auto","overlay"];function ak(e){return e.nodeType===1}function Yc(e,t=ik){let n=e;for(;n&&n!==t&&ak(n);){if(n===document.body)return t;const{overflowY:r}=window.getComputedStyle(n);if(ok.includes(r)&&n.scrollHeight>n.clientHeight)return n;n=n.parentNode}return t}let ia=!1;if(zi)try{const e={};Object.defineProperty(e,"passive",{get(){ia=!0}}),window.addEventListener("test-passive",null,e)}catch{}let ps=0;const Ap="adm-overflow-hidden";function lk(e){let t=e==null?void 0:e.parentElement;for(;t;){if(t.clientHeight<t.scrollHeight)return t;t=t.parentElement}return null}function Td(e,t){const n=sk(),r=a=>{n.move(a);const l=n.deltaY.current>0?"10":"01",c=Yc(a.target,e.current);if(!c)return;if(t==="strict"){const h=lk(a.target);if(h===document.body||h===document.documentElement){a.preventDefault();return}}const{scrollHeight:u,offsetHeight:d,scrollTop:f}=c,{height:g}=c.getBoundingClientRect();let y="11";f===0?y=d>=u?"00":"01":u<=Math.round(g+f)&&(y="10"),y!=="11"&&n.isVertical()&&!(parseInt(y,2)&parseInt(l,2))&&a.cancelable&&ia&&a.preventDefault()},s=()=>{document.addEventListener("touchstart",n.start),document.addEventListener("touchmove",r,ia?{passive:!1}:!1),ps||document.body.classList.add(Ap),ps++},i=()=>{ps&&(document.removeEventListener("touchstart",n.start),document.removeEventListener("touchmove",r),ps--,ps||document.body.classList.remove(Ap))};b.useEffect(()=>{if(t)return s(),()=>{i()}},[t])}let Od=Oi();const U=e=>Ti(e,Od);let Pd=Oi();U.write=e=>Ti(e,Pd);let $a=Oi();U.onStart=e=>Ti(e,$a);let Ad=Oi();U.onFrame=e=>Ti(e,Ad);let Id=Oi();U.onFinish=e=>Ti(e,Id);let Pr=[];U.setTimeout=(e,t)=>{let n=U.now()+t,r=()=>{let i=Pr.findIndex(a=>a.cancel==r);~i&&Pr.splice(i,1),hn-=~i?1:0},s={time:n,handler:e,cancel:r};return Pr.splice(Bg(n),0,s),hn+=1,Wg(),s};let Bg=e=>~(~Pr.findIndex(t=>t.time>e)||~Pr.length);U.cancel=e=>{$a.delete(e),Ad.delete(e),Id.delete(e),Od.delete(e),Pd.delete(e)};U.sync=e=>{Xc=!0,U.batchedUpdates(e),Xc=!1};U.throttle=e=>{let t;function n(){try{e(...t)}finally{t=null}}function r(...s){t=s,U.onStart(n)}return r.handler=e,r.cancel=()=>{$a.delete(n),t=null},r};let Ld=typeof window<"u"?window.requestAnimationFrame:()=>{};U.use=e=>Ld=e;U.now=typeof performance<"u"?()=>performance.now():Date.now;U.batchedUpdates=e=>e();U.catch=console.error;U.frameLoop="always";U.advance=()=>{U.frameLoop!=="demand"?console.warn("Cannot call the manual advancement of rafz whilst frameLoop is not set as demand"):Hg()};let pn=-1,hn=0,Xc=!1;function Ti(e,t){Xc?(t.delete(e),e(0)):(t.add(e),Wg())}function Wg(){pn<0&&(pn=0,U.frameLoop!=="demand"&&Ld(Vg))}function ck(){pn=-1}function Vg(){~pn&&(Ld(Vg),U.batchedUpdates(Hg))}function Hg(){let e=pn;pn=U.now();let t=Bg(pn);if(t&&(qg(Pr.splice(0,t),n=>n.handler()),hn-=t),!hn){ck();return}$a.flush(),Od.flush(e?Math.min(64,pn-e):16.667),Ad.flush(),Pd.flush(),Id.flush()}function Oi(){let e=new Set,t=e;return{add(n){hn+=t==e&&!e.has(n)?1:0,e.add(n)},delete(n){return hn-=t==e&&e.has(n)?1:0,e.delete(n)},flush(n){t.size&&(e=new Set,hn-=t.size,qg(t,r=>r(n)&&e.add(r)),hn+=e.size,t=e)}}}function qg(e,t){e.forEach(n=>{try{t(n)}catch(r){U.catch(r)}})}function Jc(){}const uk=(e,t,n)=>Object.defineProperty(e,t,{value:n,writable:!0,configurable:!0}),T={arr:Array.isArray,obj:e=>!!e&&e.constructor.name==="Object",fun:e=>typeof e=="function",str:e=>typeof e=="string",num:e=>typeof e=="number",und:e=>e===void 0};function Vt(e,t){if(T.arr(e)){if(!T.arr(t)||e.length!==t.length)return!1;for(let n=0;n<e.length;n++)if(e[n]!==t[n])return!1;return!0}return e===t}const q=(e,t)=>e.forEach(t);function Mt(e,t,n){if(T.arr(e)){for(let r=0;r<e.length;r++)t.call(n,e[r],`${r}`);return}for(const r in e)e.hasOwnProperty(r)&&t.call(n,e[r],r)}const Ye=e=>T.und(e)?[]:T.arr(e)?e:[e];function Ms(e,t){if(e.size){const n=Array.from(e);e.clear(),q(n,t)}}const Es=(e,...t)=>Ms(e,n=>n(...t)),Md=()=>typeof window>"u"||!window.navigator||/ServerSideRendering|^Deno\//.test(window.navigator.userAgent);let $d,Kg,jn=null,Qg=!1,Dd=Jc;const dk=e=>{e.to&&(Kg=e.to),e.now&&(U.now=e.now),e.colors!==void 0&&(jn=e.colors),e.skipAnimation!=null&&(Qg=e.skipAnimation),e.createStringInterpolator&&($d=e.createStringInterpolator),e.requestAnimationFrame&&U.use(e.requestAnimationFrame),e.batchedUpdates&&(U.batchedUpdates=e.batchedUpdates),e.willAdvance&&(Dd=e.willAdvance),e.frameLoop&&(U.frameLoop=e.frameLoop)};var $t=Object.freeze({__proto__:null,get createStringInterpolator(){return $d},get to(){return Kg},get colors(){return jn},get skipAnimation(){return Qg},get willAdvance(){return Dd},assign:dk});const $s=new Set;let ct=[],Pl=[],oa=0;const Da={get idle(){return!$s.size&&!ct.length},start(e){oa>e.priority?($s.add(e),U.onStart(fk)):(Gg(e),U(Zc))},advance:Zc,sort(e){if(oa)U.onFrame(()=>Da.sort(e));else{const t=ct.indexOf(e);~t&&(ct.splice(t,1),Yg(e))}},clear(){ct=[],$s.clear()}};function fk(){$s.forEach(Gg),$s.clear(),U(Zc)}function Gg(e){ct.includes(e)||Yg(e)}function Yg(e){ct.splice(pk(ct,t=>t.priority>e.priority),0,e)}function Zc(e){const t=Pl;for(let n=0;n<ct.length;n++){const r=ct[n];oa=r.priority,r.idle||(Dd(r),r.advance(e),r.idle||t.push(r))}return oa=0,Pl=ct,Pl.length=0,ct=t,ct.length>0}function pk(e,t){const n=e.findIndex(t);return n<0?e.length:n}const hk={transparent:0,aliceblue:4042850303,antiquewhite:4209760255,aqua:16777215,aquamarine:2147472639,azure:4043309055,beige:4126530815,bisque:4293182719,black:255,blanchedalmond:4293643775,blue:65535,blueviolet:2318131967,brown:2771004159,burlywood:3736635391,burntsienna:3934150143,cadetblue:1604231423,chartreuse:2147418367,chocolate:3530104575,coral:4286533887,cornflowerblue:1687547391,cornsilk:4294499583,crimson:3692313855,cyan:16777215,darkblue:35839,darkcyan:9145343,darkgoldenrod:3095792639,darkgray:2846468607,darkgreen:6553855,darkgrey:2846468607,darkkhaki:3182914559,darkmagenta:2332068863,darkolivegreen:1433087999,darkorange:4287365375,darkorchid:2570243327,darkred:2332033279,darksalmon:3918953215,darkseagreen:2411499519,darkslateblue:1211993087,darkslategray:793726975,darkslategrey:793726975,darkturquoise:13554175,darkviolet:2483082239,deeppink:4279538687,deepskyblue:12582911,dimgray:1768516095,dimgrey:1768516095,dodgerblue:512819199,firebrick:2988581631,floralwhite:4294635775,forestgreen:579543807,fuchsia:4278255615,gainsboro:3705462015,ghostwhite:4177068031,gold:4292280575,goldenrod:3668254975,gray:2155905279,green:8388863,greenyellow:2919182335,grey:2155905279,honeydew:4043305215,hotpink:4285117695,indianred:3445382399,indigo:1258324735,ivory:4294963455,khaki:4041641215,lavender:3873897215,lavenderblush:4293981695,lawngreen:2096890111,lemonchiffon:4294626815,lightblue:2916673279,lightcoral:4034953471,lightcyan:3774873599,lightgoldenrodyellow:4210742015,lightgray:3553874943,lightgreen:2431553791,lightgrey:3553874943,lightpink:4290167295,lightsalmon:4288707327,lightseagreen:548580095,lightskyblue:2278488831,lightslategray:2005441023,lightslategrey:2005441023,lightsteelblue:2965692159,lightyellow:4294959359,lime:16711935,limegreen:852308735,linen:4210091775,magenta:4278255615,maroon:2147483903,mediumaquamarine:1724754687,mediumblue:52735,mediumorchid:3126187007,mediumpurple:2473647103,mediumseagreen:1018393087,mediumslateblue:2070474495,mediumspringgreen:16423679,mediumturquoise:1221709055,mediumvioletred:3340076543,midnightblue:421097727,mintcream:4127193855,mistyrose:4293190143,moccasin:4293178879,navajowhite:4292783615,navy:33023,oldlace:4260751103,olive:2155872511,olivedrab:1804477439,orange:4289003775,orangered:4282712319,orchid:3664828159,palegoldenrod:4008225535,palegreen:2566625535,paleturquoise:2951671551,palevioletred:3681588223,papayawhip:4293907967,peachpuff:4292524543,peru:3448061951,pink:4290825215,plum:3718307327,powderblue:2967529215,purple:2147516671,rebeccapurple:1714657791,red:4278190335,rosybrown:3163525119,royalblue:1097458175,saddlebrown:2336560127,salmon:4202722047,sandybrown:4104413439,seagreen:780883967,seashell:4294307583,sienna:2689740287,silver:3233857791,skyblue:2278484991,slateblue:1784335871,slategray:1887473919,slategrey:1887473919,snow:4294638335,springgreen:16744447,steelblue:1182971135,tan:3535047935,teal:8421631,thistle:3636451583,tomato:4284696575,turquoise:1088475391,violet:4001558271,wheat:4125012991,white:4294967295,whitesmoke:4126537215,yellow:4294902015,yellowgreen:2597139199},wt="[-+]?\\d*\\.?\\d+",aa=wt+"%";function Fa(...e){return"\\(\\s*("+e.join(")\\s*,\\s*(")+")\\s*\\)"}const mk=new RegExp("rgb"+Fa(wt,wt,wt)),gk=new RegExp("rgba"+Fa(wt,wt,wt,wt)),vk=new RegExp("hsl"+Fa(wt,aa,aa)),xk=new RegExp("hsla"+Fa(wt,aa,aa,wt)),yk=/^#([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})$/,bk=/^#([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})$/,wk=/^#([0-9a-fA-F]{6})$/,kk=/^#([0-9a-fA-F]{8})$/;function jk(e){let t;return typeof e=="number"?e>>>0===e&&e>=0&&e<=4294967295?e:null:(t=wk.exec(e))?parseInt(t[1]+"ff",16)>>>0:jn&&jn[e]!==void 0?jn[e]:(t=mk.exec(e))?(ur(t[1])<<24|ur(t[2])<<16|ur(t[3])<<8|255)>>>0:(t=gk.exec(e))?(ur(t[1])<<24|ur(t[2])<<16|ur(t[3])<<8|Mp(t[4]))>>>0:(t=yk.exec(e))?parseInt(t[1]+t[1]+t[2]+t[2]+t[3]+t[3]+"ff",16)>>>0:(t=kk.exec(e))?parseInt(t[1],16)>>>0:(t=bk.exec(e))?parseInt(t[1]+t[1]+t[2]+t[2]+t[3]+t[3]+t[4]+t[4],16)>>>0:(t=vk.exec(e))?(Ip(Lp(t[1]),so(t[2]),so(t[3]))|255)>>>0:(t=xk.exec(e))?(Ip(Lp(t[1]),so(t[2]),so(t[3]))|Mp(t[4]))>>>0:null}function Al(e,t,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*(2/3-n)*6:e}function Ip(e,t,n){const r=n<.5?n*(1+t):n+t-n*t,s=2*n-r,i=Al(s,r,e+1/3),a=Al(s,r,e),l=Al(s,r,e-1/3);return Math.round(i*255)<<24|Math.round(a*255)<<16|Math.round(l*255)<<8}function ur(e){const t=parseInt(e,10);return t<0?0:t>255?255:t}function Lp(e){return(parseFloat(e)%360+360)%360/360}function Mp(e){const t=parseFloat(e);return t<0?0:t>1?255:Math.round(t*255)}function so(e){const t=parseFloat(e);return t<0?0:t>100?1:t/100}function $p(e){let t=jk(e);if(t===null)return e;t=t||0;let n=(t&4278190080)>>>24,r=(t&16711680)>>>16,s=(t&65280)>>>8,i=(t&255)/255;return`rgba(${n}, ${r}, ${s}, ${i})`}const ci=(e,t,n)=>{if(T.fun(e))return e;if(T.arr(e))return ci({range:e,output:t,extrapolate:n});if(T.str(e.output[0]))return $d(e);const r=e,s=r.output,i=r.range||[0,1],a=r.extrapolateLeft||r.extrapolate||"extend",l=r.extrapolateRight||r.extrapolate||"extend",c=r.easing||(u=>u);return u=>{const d=_k(u,i);return Nk(u,i[d],i[d+1],s[d],s[d+1],c,a,l,r.map)}};function Nk(e,t,n,r,s,i,a,l,c){let u=c?c(e):e;if(u<t){if(a==="identity")return u;a==="clamp"&&(u=t)}if(u>n){if(l==="identity")return u;l==="clamp"&&(u=n)}return r===s?r:t===n?e<=t?r:s:(t===-1/0?u=-u:n===1/0?u=u-t:u=(u-t)/(n-t),u=i(u),r===-1/0?u=-u:s===1/0?u=u+r:u=u*(s-r)+r,u)}function _k(e,t){for(var n=1;n<t.length-1&&!(t[n]>=e);++n);return n-1}const Sk={linear:e=>e};function eu(){return eu=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)Object.prototype.hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},eu.apply(this,arguments)}const Hr=Symbol.for("FluidValue.get"),er=Symbol.for("FluidValue.observers"),at=e=>!!(e&&e[Hr]),Me=e=>e&&e[Hr]?e[Hr]():e,Dp=e=>e[er]||null;function Ek(e,t){e.eventObserved?e.eventObserved(t):e(t)}function ui(e,t){let n=e[er];n&&n.forEach(r=>{Ek(r,t)})}class Xg{constructor(t){if(this[Hr]=void 0,this[er]=void 0,!t&&!(t=this.get))throw Error("Unknown getter");Ck(this,t)}}const Ck=(e,t)=>Jg(e,Hr,t);function ts(e,t){if(e[Hr]){let n=e[er];n||Jg(e,er,n=new Set),n.has(t)||(n.add(t),e.observerAdded&&e.observerAdded(n.size,t))}return t}function di(e,t){let n=e[er];if(n&&n.has(t)){const r=n.size-1;r?n.delete(t):e[er]=null,e.observerRemoved&&e.observerRemoved(r,t)}}const Jg=(e,t,n)=>Object.defineProperty(e,t,{value:n,writable:!0,configurable:!0}),jo=/[+\-]?(?:0|[1-9]\d*)(?:\.\d*)?(?:[eE][+\-]?\d+)?/g,Rk=/(#(?:[0-9a-f]{2}){2,4}|(#[0-9a-f]{3})|(rgb|hsl)a?\((-?\d+%?[,\s]+){2,3}\s*[\d\.]+%?\))/gi,Fp=new RegExp(`(${jo.source})(%|[a-z]+)`,"i"),zk=/rgba\(([0-9\.-]+), ([0-9\.-]+), ([0-9\.-]+), ([0-9\.-]+)\)/gi,Ua=/var\((--[a-zA-Z0-9-_]+),? ?([a-zA-Z0-9 ()%#.,-]+)?\)/,Zg=e=>{const[t,n]=Tk(e);if(!t||Md())return e;const r=window.getComputedStyle(document.documentElement).getPropertyValue(t);if(r)return r.trim();if(n&&n.startsWith("--")){const s=window.getComputedStyle(document.documentElement).getPropertyValue(n);return s||e}else{if(n&&Ua.test(n))return Zg(n);if(n)return n}return e},Tk=e=>{const t=Ua.exec(e);if(!t)return[,];const[,n,r]=t;return[n,r]};let Il;const Ok=(e,t,n,r,s)=>`rgba(${Math.round(t)}, ${Math.round(n)}, ${Math.round(r)}, ${s})`,ev=e=>{Il||(Il=jn?new RegExp(`(${Object.keys(jn).join("|")})(?!\\w)`,"g"):/^\b$/);const t=e.output.map(i=>Me(i).replace(Ua,Zg).replace(Rk,$p).replace(Il,$p)),n=t.map(i=>i.match(jo).map(Number)),s=n[0].map((i,a)=>n.map(l=>{if(!(a in l))throw Error('The arity of each "output" value must be equal');return l[a]})).map(i=>ci(eu({},e,{output:i})));return i=>{var a;const l=!Fp.test(t[0])&&((a=t.find(u=>Fp.test(u)))==null?void 0:a.replace(jo,""));let c=0;return t[0].replace(jo,()=>`${s[c++](i)}${l||""}`).replace(zk,Ok)}},Fd="react-spring: ",tv=e=>{const t=e;let n=!1;if(typeof t!="function")throw new TypeError(`${Fd}once requires a function parameter`);return(...r)=>{n||(t(...r),n=!0)}},Pk=tv(console.warn);function Ak(){Pk(`${Fd}The "interpolate" function is deprecated in v9 (use "to" instead)`)}const Ik=tv(console.warn);function Lk(){Ik(`${Fd}Directly calling start instead of using the api object is deprecated in v9 (use ".start" instead), this will be removed in later 0.X.0 versions`)}function Ba(e){return T.str(e)&&(e[0]=="#"||/\d/.test(e)||!Md()&&Ua.test(e)||e in(jn||{}))}const Ud=Md()?b.useEffect:b.useLayoutEffect,Mk=()=>{const e=b.useRef(!1);return Ud(()=>(e.current=!0,()=>{e.current=!1}),[]),e};function nv(){const e=b.useState()[1],t=Mk();return()=>{t.current&&e(Math.random())}}function $k(e,t){const[n]=b.useState(()=>({inputs:t,result:e()})),r=b.useRef(),s=r.current;let i=s;return i?t&&i.inputs&&Dk(t,i.inputs)||(i={inputs:t,result:e()}):i=n,b.useEffect(()=>{r.current=i,s==n&&(n.inputs=n.result=void 0)},[i]),i.result}function Dk(e,t){if(e.length!==t.length)return!1;for(let n=0;n<e.length;n++)if(e[n]!==t[n])return!1;return!0}const rv=e=>b.useEffect(e,Fk),Fk=[];function Up(e){const t=b.useRef();return b.useEffect(()=>{t.current=e}),t.current}const fi=Symbol.for("Animated:node"),Uk=e=>!!e&&e[fi]===e,Ot=e=>e&&e[fi],Bd=(e,t)=>uk(e,fi,t),Wa=e=>e&&e[fi]&&e[fi].getPayload();class sv{constructor(){this.payload=void 0,Bd(this,this)}getPayload(){return this.payload||[]}}class ns extends sv{constructor(t){super(),this.done=!0,this.elapsedTime=void 0,this.lastPosition=void 0,this.lastVelocity=void 0,this.v0=void 0,this.durationProgress=0,this._value=t,T.num(this._value)&&(this.lastPosition=this._value)}static create(t){return new ns(t)}getPayload(){return[this]}getValue(){return this._value}setValue(t,n){return T.num(t)&&(this.lastPosition=t,n&&(t=Math.round(t/n)*n,this.done&&(this.lastPosition=t))),this._value===t?!1:(this._value=t,!0)}reset(){const{done:t}=this;this.done=!1,T.num(this._value)&&(this.elapsedTime=0,this.durationProgress=0,this.lastPosition=this._value,t&&(this.lastVelocity=null),this.v0=null)}}class qr extends ns{constructor(t){super(0),this._string=null,this._toString=void 0,this._toString=ci({output:[t,t]})}static create(t){return new qr(t)}getValue(){let t=this._string;return t??(this._string=this._toString(this._value))}setValue(t){if(T.str(t)){if(t==this._string)return!1;this._string=t,this._value=1}else if(super.setValue(t))this._string=null;else return!1;return!0}reset(t){t&&(this._toString=ci({output:[this.getValue(),t]})),this._value=0,super.reset()}}const la={dependencies:null};class Va extends sv{constructor(t){super(),this.source=t,this.setValue(t)}getValue(t){const n={};return Mt(this.source,(r,s)=>{Uk(r)?n[s]=r.getValue(t):at(r)?n[s]=Me(r):t||(n[s]=r)}),n}setValue(t){this.source=t,this.payload=this._makePayload(t)}reset(){this.payload&&q(this.payload,t=>t.reset())}_makePayload(t){if(t){const n=new Set;return Mt(t,this._addToPayload,n),Array.from(n)}}_addToPayload(t){la.dependencies&&at(t)&&la.dependencies.add(t);const n=Wa(t);n&&q(n,r=>this.add(r))}}class Wd extends Va{constructor(t){super(t)}static create(t){return new Wd(t)}getValue(){return this.source.map(t=>t.getValue())}setValue(t){const n=this.getPayload();return t.length==n.length?n.map((r,s)=>r.setValue(t[s])).some(Boolean):(super.setValue(t.map(Bk)),!0)}}function Bk(e){return(Ba(e)?qr:ns).create(e)}function tu(e){const t=Ot(e);return t?t.constructor:T.arr(e)?Wd:Ba(e)?qr:ns}function ca(){return ca=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)Object.prototype.hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},ca.apply(this,arguments)}const Bp=(e,t)=>{const n=!T.fun(e)||e.prototype&&e.prototype.isReactComponent;return b.forwardRef((r,s)=>{const i=b.useRef(null),a=n&&b.useCallback(h=>{i.current=Hk(s,h)},[s]),[l,c]=Vk(r,t),u=nv(),d=()=>{const h=i.current;if(n&&!h)return;(h?t.applyAnimatedValues(h,l.getValue(!0)):!1)===!1&&u()},f=new Wk(d,c),g=b.useRef();Ud(()=>(g.current=f,q(c,h=>ts(h,f)),()=>{g.current&&(q(g.current.deps,h=>di(h,g.current)),U.cancel(g.current.update))})),b.useEffect(d,[]),rv(()=>()=>{const h=g.current;q(h.deps,w=>di(w,h))});const y=t.getComponentProps(l.getValue());return b.createElement(e,ca({},y,{ref:a}))})};class Wk{constructor(t,n){this.update=t,this.deps=n}eventObserved(t){t.type=="change"&&U.write(this.update)}}function Vk(e,t){const n=new Set;return la.dependencies=n,e.style&&(e=ca({},e,{style:t.createAnimatedStyle(e.style)})),e=new Va(e),la.dependencies=null,[e,n]}function Hk(e,t){return e&&(T.fun(e)?e(t):e.current=t),t}const Wp=Symbol.for("AnimatedComponent"),qk=(e,{applyAnimatedValues:t=()=>!1,createAnimatedStyle:n=s=>new Va(s),getComponentProps:r=s=>s}={})=>{const s={applyAnimatedValues:t,createAnimatedStyle:n,getComponentProps:r},i=a=>{const l=Vp(a)||"Anonymous";return T.str(a)?a=i[a]||(i[a]=Bp(a,s)):a=a[Wp]||(a[Wp]=Bp(a,s)),a.displayName=`Animated(${l})`,a};return Mt(e,(a,l)=>{T.arr(e)&&(l=Vp(a)),i[l]=i(a)}),{animated:i}},Vp=e=>T.str(e)?e:e&&T.str(e.displayName)?e.displayName:T.fun(e)&&e.name||null;function we(){return we=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)Object.prototype.hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},we.apply(this,arguments)}function Ln(e,...t){return T.fun(e)?e(...t):e}const Ds=(e,t)=>e===!0||!!(t&&e&&(T.fun(e)?e(t):Ye(e).includes(t))),iv=(e,t)=>T.obj(e)?t&&e[t]:e,ov=(e,t)=>e.default===!0?e[t]:e.default?e.default[t]:void 0,Kk=e=>e,Vd=(e,t=Kk)=>{let n=Qk;e.default&&e.default!==!0&&(e=e.default,n=Object.keys(e));const r={};for(const s of n){const i=t(e[s],s);T.und(i)||(r[s]=i)}return r},Qk=["config","onProps","onStart","onChange","onPause","onResume","onRest"],Gk={config:1,from:1,to:1,ref:1,loop:1,reset:1,pause:1,cancel:1,reverse:1,immediate:1,default:1,delay:1,onProps:1,onStart:1,onChange:1,onPause:1,onResume:1,onRest:1,onResolve:1,items:1,trail:1,sort:1,expires:1,initial:1,enter:1,update:1,leave:1,children:1,onDestroyed:1,keys:1,callId:1,parentId:1};function Yk(e){const t={};let n=0;if(Mt(e,(r,s)=>{Gk[s]||(t[s]=r,n++)}),n)return t}function av(e){const t=Yk(e);if(t){const n={to:t};return Mt(e,(r,s)=>s in t||(n[s]=r)),n}return we({},e)}function pi(e){return e=Me(e),T.arr(e)?e.map(pi):Ba(e)?$t.createStringInterpolator({range:[0,1],output:[e,e]})(1):e}function Xk(e){for(const t in e)return!0;return!1}function nu(e){return T.fun(e)||T.arr(e)&&T.obj(e[0])}function Jk(e,t){var n;(n=e.ref)==null||n.delete(e),t==null||t.delete(e)}function Zk(e,t){if(t&&e.ref!==t){var n;(n=e.ref)==null||n.delete(e),t.add(e),e.ref=t}}const ej={default:{tension:170,friction:26}},ru=we({},ej.default,{mass:1,damping:1,easing:Sk.linear,clamp:!1});class tj{constructor(){this.tension=void 0,this.friction=void 0,this.frequency=void 0,this.damping=void 0,this.mass=void 0,this.velocity=0,this.restVelocity=void 0,this.precision=void 0,this.progress=void 0,this.duration=void 0,this.easing=void 0,this.clamp=void 0,this.bounce=void 0,this.decay=void 0,this.round=void 0,Object.assign(this,ru)}}function nj(e,t,n){n&&(n=we({},n),Hp(n,t),t=we({},n,t)),Hp(e,t),Object.assign(e,t);for(const a in ru)e[a]==null&&(e[a]=ru[a]);let{mass:r,frequency:s,damping:i}=e;return T.und(s)||(s<.01&&(s=.01),i<0&&(i=0),e.tension=Math.pow(2*Math.PI/s,2)*r,e.friction=4*Math.PI*i*r/s),e}function Hp(e,t){if(!T.und(t.decay))e.duration=void 0;else{const n=!T.und(t.tension)||!T.und(t.friction);(n||!T.und(t.frequency)||!T.und(t.damping)||!T.und(t.mass))&&(e.duration=void 0,e.decay=void 0),n&&(e.frequency=void 0)}}const qp=[];class rj{constructor(){this.changed=!1,this.values=qp,this.toValues=null,this.fromValues=qp,this.to=void 0,this.from=void 0,this.config=new tj,this.immediate=!1}}function lv(e,{key:t,props:n,defaultProps:r,state:s,actions:i}){return new Promise((a,l)=>{var c;let u,d,f=Ds((c=n.cancel)!=null?c:r==null?void 0:r.cancel,t);if(f)h();else{T.und(n.pause)||(s.paused=Ds(n.pause,t));let w=r==null?void 0:r.pause;w!==!0&&(w=s.paused||Ds(w,t)),u=Ln(n.delay||0,t),w?(s.resumeQueue.add(y),i.pause()):(i.resume(),y())}function g(){s.resumeQueue.add(y),s.timeouts.delete(d),d.cancel(),u=d.time-U.now()}function y(){u>0&&!$t.skipAnimation?(s.delayed=!0,d=U.setTimeout(h,u),s.pauseQueue.add(g),s.timeouts.add(d)):h()}function h(){s.delayed&&(s.delayed=!1),s.pauseQueue.delete(g),s.timeouts.delete(d),e<=(s.cancelId||0)&&(f=!0);try{i.start(we({},n,{callId:e,cancel:f}),a)}catch(w){l(w)}}})}const Hd=(e,t)=>t.length==1?t[0]:t.some(n=>n.cancelled)?Ar(e.get()):t.every(n=>n.noop)?cv(e.get()):xt(e.get(),t.every(n=>n.finished)),cv=e=>({value:e,noop:!0,finished:!0,cancelled:!1}),xt=(e,t,n=!1)=>({value:e,finished:t,cancelled:n}),Ar=e=>({value:e,cancelled:!0,finished:!1});function uv(e,t,n,r){const{callId:s,parentId:i,onRest:a}=t,{asyncTo:l,promise:c}=n;return!i&&e===l&&!t.reset?c:n.promise=(async()=>{n.asyncId=s,n.asyncTo=e;const u=Vd(t,(k,v)=>v==="onRest"?void 0:k);let d,f;const g=new Promise((k,v)=>(d=k,f=v)),y=k=>{const v=s<=(n.cancelId||0)&&Ar(r)||s!==n.asyncId&&xt(r,!1);if(v)throw k.result=v,f(k),k},h=(k,v)=>{const x=new Kp,m=new Qp;return(async()=>{if($t.skipAnimation)throw hi(n),m.result=xt(r,!1),f(m),m;y(x);const p=T.obj(k)?we({},k):we({},v,{to:k});p.parentId=s,Mt(u,(N,_)=>{T.und(p[_])&&(p[_]=N)});const j=await r.start(p);return y(x),n.paused&&await new Promise(N=>{n.resumeQueue.add(N)}),j})()};let w;if($t.skipAnimation)return hi(n),xt(r,!1);try{let k;T.arr(e)?k=(async v=>{for(const x of v)await h(x)})(e):k=Promise.resolve(e(h,r.stop.bind(r))),await Promise.all([k.then(d),g]),w=xt(r.get(),!0,!1)}catch(k){if(k instanceof Kp)w=k.result;else if(k instanceof Qp)w=k.result;else throw k}finally{s==n.asyncId&&(n.asyncId=i,n.asyncTo=i?l:void 0,n.promise=i?c:void 0)}return T.fun(a)&&U.batchedUpdates(()=>{a(w,r,r.item)}),w})()}function hi(e,t){Ms(e.timeouts,n=>n.cancel()),e.pauseQueue.clear(),e.resumeQueue.clear(),e.asyncId=e.asyncTo=e.promise=void 0,t&&(e.cancelId=t)}class Kp extends Error{constructor(){super("An async animation has been interrupted. You see this error because you forgot to use `await` or `.catch(...)` on its returned promise."),this.result=void 0}}class Qp extends Error{constructor(){super("SkipAnimationSignal"),this.result=void 0}}const su=e=>e instanceof qd;let sj=1;class qd extends Xg{constructor(...t){super(...t),this.id=sj++,this.key=void 0,this._priority=0}get priority(){return this._priority}set priority(t){this._priority!=t&&(this._priority=t,this._onPriorityChange(t))}get(){const t=Ot(this);return t&&t.getValue()}to(...t){return $t.to(this,t)}interpolate(...t){return Ak(),$t.to(this,t)}toJSON(){return this.get()}observerAdded(t){t==1&&this._attach()}observerRemoved(t){t==0&&this._detach()}_attach(){}_detach(){}_onChange(t,n=!1){ui(this,{type:"change",parent:this,value:t,idle:n})}_onPriorityChange(t){this.idle||Da.sort(this),ui(this,{type:"priority",parent:this,priority:t})}}const tr=Symbol.for("SpringPhase"),dv=1,iu=2,ou=4,Ll=e=>(e[tr]&dv)>0,rn=e=>(e[tr]&iu)>0,hs=e=>(e[tr]&ou)>0,Gp=(e,t)=>t?e[tr]|=iu|dv:e[tr]&=~iu,Yp=(e,t)=>t?e[tr]|=ou:e[tr]&=~ou;class ij extends qd{constructor(t,n){if(super(),this.key=void 0,this.animation=new rj,this.queue=void 0,this.defaultProps={},this._state={paused:!1,delayed:!1,pauseQueue:new Set,resumeQueue:new Set,timeouts:new Set},this._pendingCalls=new Set,this._lastCallId=0,this._lastToId=0,this._memoizedDuration=0,!T.und(t)||!T.und(n)){const r=T.obj(t)?we({},t):we({},n,{from:t});T.und(r.default)&&(r.default=!0),this.start(r)}}get idle(){return!(rn(this)||this._state.asyncTo)||hs(this)}get goal(){return Me(this.animation.to)}get velocity(){const t=Ot(this);return t instanceof ns?t.lastVelocity||0:t.getPayload().map(n=>n.lastVelocity||0)}get hasAnimated(){return Ll(this)}get isAnimating(){return rn(this)}get isPaused(){return hs(this)}get isDelayed(){return this._state.delayed}advance(t){let n=!0,r=!1;const s=this.animation;let{config:i,toValues:a}=s;const l=Wa(s.to);!l&&at(s.to)&&(a=Ye(Me(s.to))),s.values.forEach((d,f)=>{if(d.done)return;const g=d.constructor==qr?1:l?l[f].lastPosition:a[f];let y=s.immediate,h=g;if(!y){if(h=d.lastPosition,i.tension<=0){d.done=!0;return}let w=d.elapsedTime+=t;const k=s.fromValues[f],v=d.v0!=null?d.v0:d.v0=T.arr(i.velocity)?i.velocity[f]:i.velocity;let x;const m=i.precision||(k==g?.005:Math.min(1,Math.abs(g-k)*.001));if(T.und(i.duration))if(i.decay){const p=i.decay===!0?.998:i.decay,j=Math.exp(-(1-p)*w);h=k+v/(1-p)*(1-j),y=Math.abs(d.lastPosition-h)<=m,x=v*j}else{x=d.lastVelocity==null?v:d.lastVelocity;const p=i.restVelocity||m/10,j=i.clamp?0:i.bounce,N=!T.und(j),_=k==g?d.v0>0:k<g;let C,I=!1;const z=1,B=Math.ceil(t/z);for(let O=0;O<B&&(C=Math.abs(x)>p,!(!C&&(y=Math.abs(g-h)<=m,y)));++O){N&&(I=h==g||h>g==_,I&&(x=-x*j,h=g));const P=-i.tension*1e-6*(h-g),V=-i.friction*.001*x,de=(P+V)/i.mass;x=x+de*z,h=h+x*z}}else{let p=1;i.duration>0&&(this._memoizedDuration!==i.duration&&(this._memoizedDuration=i.duration,d.durationProgress>0&&(d.elapsedTime=i.duration*d.durationProgress,w=d.elapsedTime+=t)),p=(i.progress||0)+w/this._memoizedDuration,p=p>1?1:p<0?0:p,d.durationProgress=p),h=k+i.easing(p)*(g-k),x=(h-d.lastPosition)/t,y=p==1}d.lastVelocity=x,Number.isNaN(h)&&(console.warn("Got NaN while animating:",this),y=!0)}l&&!l[f].done&&(y=!1),y?d.done=!0:n=!1,d.setValue(h,i.round)&&(r=!0)});const c=Ot(this),u=c.getValue();if(n){const d=Me(s.to);(u!==d||r)&&!i.decay?(c.setValue(d),this._onChange(d)):r&&i.decay&&this._onChange(u),this._stop()}else r&&this._onChange(u)}set(t){return U.batchedUpdates(()=>{this._stop(),this._focus(t),this._set(t)}),this}pause(){this._update({pause:!0})}resume(){this._update({pause:!1})}finish(){if(rn(this)){const{to:t,config:n}=this.animation;U.batchedUpdates(()=>{this._onStart(),n.decay||this._set(t,!1),this._stop()})}return this}update(t){return(this.queue||(this.queue=[])).push(t),this}start(t,n){let r;return T.und(t)?(r=this.queue||[],this.queue=[]):r=[T.obj(t)?t:we({},n,{to:t})],Promise.all(r.map(s=>this._update(s))).then(s=>Hd(this,s))}stop(t){const{to:n}=this.animation;return this._focus(this.get()),hi(this._state,t&&this._lastCallId),U.batchedUpdates(()=>this._stop(n,t)),this}reset(){this._update({reset:!0})}eventObserved(t){t.type=="change"?this._start():t.type=="priority"&&(this.priority=t.priority+1)}_prepareNode(t){const n=this.key||"";let{to:r,from:s}=t;r=T.obj(r)?r[n]:r,(r==null||nu(r))&&(r=void 0),s=T.obj(s)?s[n]:s,s==null&&(s=void 0);const i={to:r,from:s};return Ll(this)||(t.reverse&&([r,s]=[s,r]),s=Me(s),T.und(s)?Ot(this)||this._set(r):this._set(s)),i}_update(t,n){let r=we({},t);const{key:s,defaultProps:i}=this;r.default&&Object.assign(i,Vd(r,(c,u)=>/^on/.test(u)?iv(c,s):c)),Jp(this,r,"onProps"),gs(this,"onProps",r,this);const a=this._prepareNode(r);if(Object.isFrozen(this))throw Error("Cannot animate a `SpringValue` object that is frozen. Did you forget to pass your component to `animated(...)` before animating its props?");const l=this._state;return lv(++this._lastCallId,{key:s,props:r,defaultProps:i,state:l,actions:{pause:()=>{hs(this)||(Yp(this,!0),Es(l.pauseQueue),gs(this,"onPause",xt(this,ms(this,this.animation.to)),this))},resume:()=>{hs(this)&&(Yp(this,!1),rn(this)&&this._resume(),Es(l.resumeQueue),gs(this,"onResume",xt(this,ms(this,this.animation.to)),this))},start:this._merge.bind(this,a)}}).then(c=>{if(r.loop&&c.finished&&!(n&&c.noop)){const u=fv(r);if(u)return this._update(u,!0)}return c})}_merge(t,n,r){if(n.cancel)return this.stop(!0),r(Ar(this));const s=!T.und(t.to),i=!T.und(t.from);if(s||i)if(n.callId>this._lastToId)this._lastToId=n.callId;else return r(Ar(this));const{key:a,defaultProps:l,animation:c}=this,{to:u,from:d}=c;let{to:f=u,from:g=d}=t;i&&!s&&(!n.default||T.und(f))&&(f=g),n.reverse&&([f,g]=[g,f]);const y=!Vt(g,d);y&&(c.from=g),g=Me(g);const h=!Vt(f,u);h&&this._focus(f);const w=nu(n.to),{config:k}=c,{decay:v,velocity:x}=k;(s||i)&&(k.velocity=0),n.config&&!w&&nj(k,Ln(n.config,a),n.config!==l.config?Ln(l.config,a):void 0);let m=Ot(this);if(!m||T.und(f))return r(xt(this,!0));const p=T.und(n.reset)?i&&!n.default:!T.und(g)&&Ds(n.reset,a),j=p?g:this.get(),N=pi(f),_=T.num(N)||T.arr(N)||Ba(N),C=!w&&(!_||Ds(l.immediate||n.immediate,a));if(h){const O=tu(f);if(O!==m.constructor)if(C)m=this._set(N);else throw Error(`Cannot animate between ${m.constructor.name} and ${O.name}, as the "to" prop suggests`)}const I=m.constructor;let z=at(f),B=!1;if(!z){const O=p||!Ll(this)&&y;(h||O)&&(B=Vt(pi(j),N),z=!B),(!Vt(c.immediate,C)&&!C||!Vt(k.decay,v)||!Vt(k.velocity,x))&&(z=!0)}if(B&&rn(this)&&(c.changed&&!p?z=!0:z||this._stop(u)),!w&&((z||at(u))&&(c.values=m.getPayload(),c.toValues=at(f)?null:I==qr?[1]:Ye(N)),c.immediate!=C&&(c.immediate=C,!C&&!p&&this._set(u)),z)){const{onRest:O}=c;q(aj,V=>Jp(this,n,V));const P=xt(this,ms(this,u));Es(this._pendingCalls,P),this._pendingCalls.add(r),c.changed&&U.batchedUpdates(()=>{c.changed=!p,O==null||O(P,this),p?Ln(l.onRest,P):c.onStart==null||c.onStart(P,this)})}p&&this._set(j),w?r(uv(n.to,n,this._state,this)):z?this._start():rn(this)&&!h?this._pendingCalls.add(r):r(cv(j))}_focus(t){const n=this.animation;t!==n.to&&(Dp(this)&&this._detach(),n.to=t,Dp(this)&&this._attach())}_attach(){let t=0;const{to:n}=this.animation;at(n)&&(ts(n,this),su(n)&&(t=n.priority+1)),this.priority=t}_detach(){const{to:t}=this.animation;at(t)&&di(t,this)}_set(t,n=!0){const r=Me(t);if(!T.und(r)){const s=Ot(this);if(!s||!Vt(r,s.getValue())){const i=tu(r);!s||s.constructor!=i?Bd(this,i.create(r)):s.setValue(r),s&&U.batchedUpdates(()=>{this._onChange(r,n)})}}return Ot(this)}_onStart(){const t=this.animation;t.changed||(t.changed=!0,gs(this,"onStart",xt(this,ms(this,t.to)),this))}_onChange(t,n){n||(this._onStart(),Ln(this.animation.onChange,t,this)),Ln(this.defaultProps.onChange,t,this),super._onChange(t,n)}_start(){const t=this.animation;Ot(this).reset(Me(t.to)),t.immediate||(t.fromValues=t.values.map(n=>n.lastPosition)),rn(this)||(Gp(this,!0),hs(this)||this._resume())}_resume(){$t.skipAnimation?this.finish():Da.start(this)}_stop(t,n){if(rn(this)){Gp(this,!1);const r=this.animation;q(r.values,i=>{i.done=!0}),r.toValues&&(r.onChange=r.onPause=r.onResume=void 0),ui(this,{type:"idle",parent:this});const s=n?Ar(this.get()):xt(this.get(),ms(this,t??r.to));Es(this._pendingCalls,s),r.changed&&(r.changed=!1,gs(this,"onRest",s,this))}}}function ms(e,t){const n=pi(t),r=pi(e.get());return Vt(r,n)}function fv(e,t=e.loop,n=e.to){let r=Ln(t);if(r){const s=r!==!0&&av(r),i=(s||e).reverse,a=!s||s.reset;return mi(we({},e,{loop:t,default:!1,pause:void 0,to:!i||nu(n)?n:void 0,from:a?e.from:void 0,reset:a},s))}}function mi(e){const{to:t,from:n}=e=av(e),r=new Set;return T.obj(t)&&Xp(t,r),T.obj(n)&&Xp(n,r),e.keys=r.size?Array.from(r):null,e}function oj(e){const t=mi(e);return T.und(t.default)&&(t.default=Vd(t)),t}function Xp(e,t){Mt(e,(n,r)=>n!=null&&t.add(r))}const aj=["onStart","onRest","onChange","onPause","onResume"];function Jp(e,t,n){e.animation[n]=t[n]!==ov(t,n)?iv(t[n],e.key):void 0}function gs(e,t,...n){var r,s,i,a;(r=(s=e.animation)[t])==null||r.call(s,...n),(i=(a=e.defaultProps)[t])==null||i.call(a,...n)}const lj=["onStart","onChange","onRest"];let cj=1,uj=class{constructor(t,n){this.id=cj++,this.springs={},this.queue=[],this.ref=void 0,this._flush=void 0,this._initialProps=void 0,this._lastAsyncId=0,this._active=new Set,this._changed=new Set,this._started=!1,this._item=void 0,this._state={paused:!1,pauseQueue:new Set,resumeQueue:new Set,timeouts:new Set},this._events={onStart:new Map,onChange:new Map,onRest:new Map},this._onFrame=this._onFrame.bind(this),n&&(this._flush=n),t&&this.start(we({default:!0},t))}get idle(){return!this._state.asyncTo&&Object.values(this.springs).every(t=>t.idle&&!t.isDelayed&&!t.isPaused)}get item(){return this._item}set item(t){this._item=t}get(){const t={};return this.each((n,r)=>t[r]=n.get()),t}set(t){for(const n in t){const r=t[n];T.und(r)||this.springs[n].set(r)}}update(t){return t&&this.queue.push(mi(t)),this}start(t){let{queue:n}=this;return t?n=Ye(t).map(mi):this.queue=[],this._flush?this._flush(this,n):(vv(this,n),au(this,n))}stop(t,n){if(t!==!!t&&(n=t),n){const r=this.springs;q(Ye(n),s=>r[s].stop(!!t))}else hi(this._state,this._lastAsyncId),this.each(r=>r.stop(!!t));return this}pause(t){if(T.und(t))this.start({pause:!0});else{const n=this.springs;q(Ye(t),r=>n[r].pause())}return this}resume(t){if(T.und(t))this.start({pause:!1});else{const n=this.springs;q(Ye(t),r=>n[r].resume())}return this}each(t){Mt(this.springs,t)}_onFrame(){const{onStart:t,onChange:n,onRest:r}=this._events,s=this._active.size>0,i=this._changed.size>0;(s&&!this._started||i&&!this._started)&&(this._started=!0,Ms(t,([c,u])=>{u.value=this.get(),c(u,this,this._item)}));const a=!s&&this._started,l=i||a&&r.size?this.get():null;i&&n.size&&Ms(n,([c,u])=>{u.value=l,c(u,this,this._item)}),a&&(this._started=!1,Ms(r,([c,u])=>{u.value=l,c(u,this,this._item)}))}eventObserved(t){if(t.type=="change")this._changed.add(t.parent),t.idle||this._active.add(t.parent);else if(t.type=="idle")this._active.delete(t.parent);else return;U.onFrame(this._onFrame)}};function au(e,t){return Promise.all(t.map(n=>pv(e,n))).then(n=>Hd(e,n))}async function pv(e,t,n){const{keys:r,to:s,from:i,loop:a,onRest:l,onResolve:c}=t,u=T.obj(t.default)&&t.default;a&&(t.loop=!1),s===!1&&(t.to=null),i===!1&&(t.from=null);const d=T.arr(s)||T.fun(s)?s:void 0;d?(t.to=void 0,t.onRest=void 0,u&&(u.onRest=void 0)):q(lj,w=>{const k=t[w];if(T.fun(k)){const v=e._events[w];t[w]=({finished:x,cancelled:m})=>{const p=v.get(k);p?(x||(p.finished=!1),m&&(p.cancelled=!0)):v.set(k,{value:null,finished:x||!1,cancelled:m||!1})},u&&(u[w]=t[w])}});const f=e._state;t.pause===!f.paused?(f.paused=t.pause,Es(t.pause?f.pauseQueue:f.resumeQueue)):f.paused&&(t.pause=!0);const g=(r||Object.keys(e.springs)).map(w=>e.springs[w].start(t)),y=t.cancel===!0||ov(t,"cancel")===!0;(d||y&&f.asyncId)&&g.push(lv(++e._lastAsyncId,{props:t,state:f,actions:{pause:Jc,resume:Jc,start(w,k){y?(hi(f,e._lastAsyncId),k(Ar(e))):(w.onRest=l,k(uv(d,w,f,e)))}}})),f.paused&&await new Promise(w=>{f.resumeQueue.add(w)});const h=Hd(e,await Promise.all(g));if(a&&h.finished&&!(n&&h.noop)){const w=fv(t,a,s);if(w)return vv(e,[w]),pv(e,w,!0)}return c&&U.batchedUpdates(()=>c(h,e,e.item)),h}function Zp(e,t){const n=we({},e.springs);return t&&q(Ye(t),r=>{T.und(r.keys)&&(r=mi(r)),T.obj(r.to)||(r=we({},r,{to:void 0})),gv(n,r,s=>mv(s))}),hv(e,n),n}function hv(e,t){Mt(t,(n,r)=>{e.springs[r]||(e.springs[r]=n,ts(n,e))})}function mv(e,t){const n=new ij;return n.key=e,t&&ts(n,t),n}function gv(e,t,n){t.keys&&q(t.keys,r=>{(e[r]||(e[r]=n(r)))._prepareNode(t)})}function vv(e,t){q(t,n=>{gv(e.springs,n,r=>mv(r,e))})}function dj(e,t){if(e==null)return{};var n={},r=Object.keys(e),s,i;for(i=0;i<r.length;i++)s=r[i],!(t.indexOf(s)>=0)&&(n[s]=e[s]);return n}const fj=["children"],Ha=e=>{let{children:t}=e,n=dj(e,fj);const r=b.useContext(ua),s=n.pause||!!r.pause,i=n.immediate||!!r.immediate;n=$k(()=>({pause:s,immediate:i}),[s,i]);const{Provider:a}=ua;return b.createElement(a,{value:n},t)},ua=pj(Ha,{});Ha.Provider=ua.Provider;Ha.Consumer=ua.Consumer;function pj(e,t){return Object.assign(e,b.createContext(t)),e.Provider._context=e,e.Consumer._context=e,e}const hj=()=>{const e=[],t=function(s){Lk();const i=[];return q(e,(a,l)=>{if(T.und(s))i.push(a.start());else{const c=n(s,a,l);c&&i.push(a.start(c))}}),i};t.current=e,t.add=function(r){e.includes(r)||e.push(r)},t.delete=function(r){const s=e.indexOf(r);~s&&e.splice(s,1)},t.pause=function(){return q(e,r=>r.pause(...arguments)),this},t.resume=function(){return q(e,r=>r.resume(...arguments)),this},t.set=function(r){q(e,s=>s.set(r))},t.start=function(r){const s=[];return q(e,(i,a)=>{if(T.und(r))s.push(i.start());else{const l=this._getProps(r,i,a);l&&s.push(i.start(l))}}),s},t.stop=function(){return q(e,r=>r.stop(...arguments)),this},t.update=function(r){return q(e,(s,i)=>s.update(this._getProps(r,s,i))),this};const n=function(s,i,a){return T.fun(s)?s(a,i):s};return t._getProps=n,t};function mj(e,t,n){const r=T.fun(t)&&t;r&&!n&&(n=[]);const s=b.useMemo(()=>r||arguments.length==3?hj():void 0,[]),i=b.useRef(0),a=nv(),l=b.useMemo(()=>({ctrls:[],queue:[],flush(v,x){const m=Zp(v,x);return i.current>0&&!l.queue.length&&!Object.keys(m).some(j=>!v.springs[j])?au(v,x):new Promise(j=>{hv(v,m),l.queue.push(()=>{j(au(v,x))}),a()})}}),[]),c=b.useRef([...l.ctrls]),u=[],d=Up(e)||0;b.useMemo(()=>{q(c.current.slice(e,d),v=>{Jk(v,s),v.stop(!0)}),c.current.length=e,f(d,e)},[e]),b.useMemo(()=>{f(0,Math.min(d,e))},n);function f(v,x){for(let m=v;m<x;m++){const p=c.current[m]||(c.current[m]=new uj(null,l.flush)),j=r?r(m,p):t[m];j&&(u[m]=oj(j))}}const g=c.current.map((v,x)=>Zp(v,u[x])),y=b.useContext(Ha),h=Up(y),w=y!==h&&Xk(y);Ud(()=>{i.current++,l.ctrls=c.current;const{queue:v}=l;v.length&&(l.queue=[],q(v,x=>x())),q(c.current,(x,m)=>{s==null||s.add(x),w&&x.start({default:y});const p=u[m];p&&(Zk(x,p.ref),x.ref?x.queue.push(p):x.start(p))})}),rv(()=>()=>{q(l.ctrls,v=>v.stop(!0))});const k=g.map(v=>we({},v));return s?[k,s]:k}function ar(e,t){const n=T.fun(e),[[r],s]=mj(1,n?e:[e],n?[]:t);return n||arguments.length==2?[r,s]:r}let eh;(function(e){e.MOUNT="mount",e.ENTER="enter",e.UPDATE="update",e.LEAVE="leave"})(eh||(eh={}));class gj extends qd{constructor(t,n){super(),this.key=void 0,this.idle=!0,this.calc=void 0,this._active=new Set,this.source=t,this.calc=ci(...n);const r=this._get(),s=tu(r);Bd(this,s.create(r))}advance(t){const n=this._get(),r=this.get();Vt(n,r)||(Ot(this).setValue(n),this._onChange(n,this.idle)),!this.idle&&th(this._active)&&Ml(this)}_get(){const t=T.arr(this.source)?this.source.map(Me):Ye(Me(this.source));return this.calc(...t)}_start(){this.idle&&!th(this._active)&&(this.idle=!1,q(Wa(this),t=>{t.done=!1}),$t.skipAnimation?(U.batchedUpdates(()=>this.advance()),Ml(this)):Da.start(this))}_attach(){let t=1;q(Ye(this.source),n=>{at(n)&&ts(n,this),su(n)&&(n.idle||this._active.add(n),t=Math.max(t,n.priority+1))}),this.priority=t,this._start()}_detach(){q(Ye(this.source),t=>{at(t)&&di(t,this)}),this._active.clear(),Ml(this)}eventObserved(t){t.type=="change"?t.idle?this.advance():(this._active.add(t.parent),this._start()):t.type=="idle"?this._active.delete(t.parent):t.type=="priority"&&(this.priority=Ye(this.source).reduce((n,r)=>Math.max(n,(su(r)?r.priority:0)+1),0))}}function vj(e){return e.idle!==!1}function th(e){return!e.size||Array.from(e).every(vj)}function Ml(e){e.idle||(e.idle=!0,q(Wa(e),t=>{t.done=!0}),ui(e,{type:"idle",parent:e}))}$t.assign({createStringInterpolator:ev,to:(e,t)=>new gj(e,t)});function Kd(e,t){if(e==null)return{};var n={},r=Object.keys(e),s,i;for(i=0;i<r.length;i++)s=r[i],!(t.indexOf(s)>=0)&&(n[s]=e[s]);return n}const xj=["style","children","scrollTop","scrollLeft","viewBox"],xv=/^--/;function yj(e,t){return t==null||typeof t=="boolean"||t===""?"":typeof t=="number"&&t!==0&&!xv.test(e)&&!(Fs.hasOwnProperty(e)&&Fs[e])?t+"px":(""+t).trim()}const nh={};function bj(e,t){if(!e.nodeType||!e.setAttribute)return!1;const n=e.nodeName==="filter"||e.parentNode&&e.parentNode.nodeName==="filter",r=t,{style:s,children:i,scrollTop:a,scrollLeft:l,viewBox:c}=r,u=Kd(r,xj),d=Object.values(u),f=Object.keys(u).map(g=>n||e.hasAttribute(g)?g:nh[g]||(nh[g]=g.replace(/([A-Z])/g,y=>"-"+y.toLowerCase())));i!==void 0&&(e.textContent=i);for(let g in s)if(s.hasOwnProperty(g)){const y=yj(g,s[g]);xv.test(g)?e.style.setProperty(g,y):e.style[g]=y}f.forEach((g,y)=>{e.setAttribute(g,d[y])}),a!==void 0&&(e.scrollTop=a),l!==void 0&&(e.scrollLeft=l),c!==void 0&&e.setAttribute("viewBox",c)}let Fs={animationIterationCount:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0};const wj=(e,t)=>e+t.charAt(0).toUpperCase()+t.substring(1),kj=["Webkit","Ms","Moz","O"];Fs=Object.keys(Fs).reduce((e,t)=>(kj.forEach(n=>e[wj(n,t)]=e[t]),e),Fs);const jj=["x","y","z"],Nj=/^(matrix|translate|scale|rotate|skew)/,_j=/^(translate)/,Sj=/^(rotate|skew)/,$l=(e,t)=>T.num(e)&&e!==0?e+t:e,No=(e,t)=>T.arr(e)?e.every(n=>No(n,t)):T.num(e)?e===t:parseFloat(e)===t;class Ej extends Va{constructor(t){let{x:n,y:r,z:s}=t,i=Kd(t,jj);const a=[],l=[];(n||r||s)&&(a.push([n||0,r||0,s||0]),l.push(c=>[`translate3d(${c.map(u=>$l(u,"px")).join(",")})`,No(c,0)])),Mt(i,(c,u)=>{if(u==="transform")a.push([c||""]),l.push(d=>[d,d===""]);else if(Nj.test(u)){if(delete i[u],T.und(c))return;const d=_j.test(u)?"px":Sj.test(u)?"deg":"";a.push(Ye(c)),l.push(u==="rotate3d"?([f,g,y,h])=>[`rotate3d(${f},${g},${y},${$l(h,d)})`,No(h,0)]:f=>[`${u}(${f.map(g=>$l(g,d)).join(",")})`,No(f,u.startsWith("scale")?1:0)])}}),a.length&&(i.transform=new Cj(a,l)),super(i)}}class Cj extends Xg{constructor(t,n){super(),this._value=null,this.inputs=t,this.transforms=n}get(){return this._value||(this._value=this._get())}_get(){let t="",n=!0;return q(this.inputs,(r,s)=>{const i=Me(r[0]),[a,l]=this.transforms[s](T.arr(i)?i:r.map(Me));t+=" "+a,n=n&&l}),n?"none":t}observerAdded(t){t==1&&q(this.inputs,n=>q(n,r=>at(r)&&ts(r,this)))}observerRemoved(t){t==0&&q(this.inputs,n=>q(n,r=>at(r)&&di(r,this)))}eventObserved(t){t.type=="change"&&(this._value=null),ui(this,t)}}const Rj=["a","abbr","address","area","article","aside","audio","b","base","bdi","bdo","big","blockquote","body","br","button","canvas","caption","cite","code","col","colgroup","data","datalist","dd","del","details","dfn","dialog","div","dl","dt","em","embed","fieldset","figcaption","figure","footer","form","h1","h2","h3","h4","h5","h6","head","header","hgroup","hr","html","i","iframe","img","input","ins","kbd","keygen","label","legend","li","link","main","map","mark","menu","menuitem","meta","meter","nav","noscript","object","ol","optgroup","option","output","p","param","picture","pre","progress","q","rp","rt","ruby","s","samp","script","section","select","small","source","span","strong","style","sub","summary","sup","table","tbody","td","textarea","tfoot","th","thead","time","title","tr","track","u","ul","var","video","wbr","circle","clipPath","defs","ellipse","foreignObject","g","image","line","linearGradient","mask","path","pattern","polygon","polyline","radialGradient","rect","stop","svg","text","tspan"],zj=["scrollTop","scrollLeft"];$t.assign({batchedUpdates:_i.unstable_batchedUpdates,createStringInterpolator:ev,colors:hk});const Tj=qk(Rj,{applyAnimatedValues:bj,createAnimatedStyle:e=>new Ej(e),getComponentProps:e=>Kd(e,zj)}),Dt=Tj.animated;function Oj(e){return(typeof e=="function"?e():e)||document.body}function Pi(e,t){if(zi&&e){const n=Oj(e);return _i.createPortal(t,n)}return t}function Pj(e){const t=b.useRef(e);return e&&(t.current=!0),!!t.current}const Qd=e=>Aj(e.active,e.forceRender,e.destroyOnClose)?e.children:null;function Aj(e,t,n){const r=Pj(e);return t||e?!0:r?!n:!1}const Ij={click:"onClick",touchstart:"onTouchStart"};function Gd(e,t){const n=Object.assign({},t.props);for(const r of e){const s=Ij[r];n[s]=function(i){var a,l;i.stopPropagation(),(l=(a=t.props)[s])===null||l===void 0||l.call(a,i)}}return S.cloneElement(t,n)}const Dl="adm-mask",Lj={default:.55,thin:.35,thick:.75},Mj={black:"0, 0, 0",white:"255, 255, 255"},$j={visible:!0,destroyOnClose:!1,forceRender:!1,color:"black",opacity:"default",disableBodyScroll:!0,getContainer:null,stopPropagation:["click"]},Ai=e=>{const t=ye($j,e),{locale:n}=es(),r=b.useRef(null);Td(r,t.visible&&t.disableBodyScroll);const s=b.useMemo(()=>{var d;const f=(d=Lj[t.opacity])!==null&&d!==void 0?d:t.opacity,g=Mj[t.color];return g?`rgba(${g}, ${f})`:t.color},[t.color,t.opacity]),[i,a]=b.useState(t.visible),l=zd(),{opacity:c}=ar({opacity:t.visible?1:0,config:{precision:.01,mass:1,tension:250,friction:30,clamp:!0},onStart:()=>{a(!0)},onRest:()=>{var d,f;l.current||(a(t.visible),t.visible?(d=t.afterShow)===null||d===void 0||d.call(t):(f=t.afterClose)===null||f===void 0||f.call(t))}}),u=Gd(t.stopPropagation,Le(t,S.createElement(Dt.div,{className:Dl,ref:r,"aria-hidden":!0,style:Object.assign(Object.assign({},t.style),{background:s,opacity:c,display:i?void 0:"none"}),onClick:d=>{var f;d.target===d.currentTarget&&((f=t.onMaskClick)===null||f===void 0||f.call(t,d))}},t.onMaskClick&&S.createElement("div",{className:`${Dl}-aria-button`,role:"button","aria-label":n.Mask.name,onClick:t.onMaskClick}),S.createElement("div",{className:`${Dl}-content`},t.children))));return S.createElement(Qd,{active:i,forceRender:t.forceRender,destroyOnClose:t.destroyOnClose},Pi(t.getContainer,u))};function Dj(e){return b.createElement("svg",Object.assign({width:"1em",height:"1em",viewBox:"0 0 48 48",xmlns:"http://www.w3.org/2000/svg",xmlnsXlink:"http://www.w3.org/1999/xlink"},e,{style:Object.assign({verticalAlign:"-0.125em"},e.style),className:["antd-mobile-icon",e.className].filter(Boolean).join(" ")}),b.createElement("g",{id:"AddOutline-AddOutline",stroke:"none",strokeWidth:1,fill:"none",fillRule:"evenodd"},b.createElement("g",{id:"AddOutline-add"},b.createElement("rect",{id:"AddOutline-矩形",fill:"#FFFFFF",opacity:0,x:0,y:0,width:48,height:48}),b.createElement("path",{d:"M25.1,6.5 C25.3209139,6.5 25.5,6.6790861 25.5,6.9 L25.5,22.5 L41.1,22.5 C41.3209139,22.5 41.5,22.6790861 41.5,22.9 L41.5,25.1 C41.5,25.3209139 41.3209139,25.5 41.1,25.5 L25.5,25.5 L25.5,41.1 C25.5,41.3209139 25.3209139,41.5 25.1,41.5 L22.9,41.5 C22.6790861,41.5 22.5,41.3209139 22.5,41.1 L22.5,25.5 L6.9,25.5 C6.6790861,25.5 6.5,25.3209139 6.5,25.1 L6.5,22.9 C6.5,22.6790861 6.6790861,22.5 6.9,22.5 L22.5,22.5 L22.5,6.9 C22.5,6.6790861 22.6790861,6.5 22.9,6.5 L25.1,6.5 Z",id:"AddOutline-路径",fill:"currentColor",fillRule:"nonzero"}))))}function Fj(e){return b.createElement("svg",Object.assign({width:"1em",height:"1em",viewBox:"0 0 48 48",xmlns:"http://www.w3.org/2000/svg",xmlnsXlink:"http://www.w3.org/1999/xlink"},e,{style:Object.assign({verticalAlign:"-0.125em"},e.style),className:["antd-mobile-icon",e.className].filter(Boolean).join(" ")}),b.createElement("g",{id:"CheckOutline-CheckOutline",stroke:"none",strokeWidth:1,fill:"none",fillRule:"evenodd"},b.createElement("g",{id:"CheckOutline-编组"},b.createElement("rect",{id:"CheckOutline-矩形",fill:"#FFFFFF",opacity:0,x:0,y:0,width:48,height:48}),b.createElement("path",{d:"M44.309608,12.6841286 L21.2180499,35.5661955 L21.2180499,35.5661955 C20.6343343,36.1446015 19.6879443,36.1446015 19.1042286,35.5661955 C19.0538201,35.5162456 19.0077648,35.4636155 18.9660627,35.4087682 C18.9113105,35.368106 18.8584669,35.3226694 18.808302,35.2729607 L3.6903839,20.2920499 C3.53346476,20.1365529 3.53231192,19.8832895 3.68780898,19.7263704 C3.7629255,19.6505669 3.86521855,19.6079227 3.97193622,19.6079227 L7.06238923,19.6079227 C7.16784214,19.6079227 7.26902895,19.6495648 7.34393561,19.7237896 L20.160443,32.4236157 L20.160443,32.4236157 L40.656066,12.115858 C40.7309719,12.0416387 40.8321549,12 40.9376034,12 L44.0280571,12 C44.248971,12 44.4280571,12.1790861 44.4280571,12.4 C44.4280571,12.5067183 44.3854124,12.609012 44.309608,12.6841286 Z",id:"CheckOutline-路径",fill:"currentColor",fillRule:"nonzero"}))))}function Yd(e){return b.createElement("svg",Object.assign({width:"1em",height:"1em",viewBox:"0 0 48 48",xmlns:"http://www.w3.org/2000/svg",xmlnsXlink:"http://www.w3.org/1999/xlink"},e,{style:Object.assign({verticalAlign:"-0.125em"},e.style),className:["antd-mobile-icon",e.className].filter(Boolean).join(" ")}),b.createElement("g",{id:"CloseOutline-CloseOutline",stroke:"none",strokeWidth:1,fill:"none",fillRule:"evenodd"},b.createElement("g",{id:"CloseOutline-编组"},b.createElement("rect",{id:"CloseOutline-矩形",fill:"#FFFFFF",opacity:0,x:0,y:0,width:48,height:48}),b.createElement("path",{d:"M10.6085104,8.11754663 L24.1768397,21.8195031 L24.1768397,21.8195031 L37.7443031,8.1175556 C37.8194278,8.04168616 37.9217669,7.999 38.0285372,7.999 L41.1040268,7.999 C41.3249407,7.999 41.5040268,8.1780861 41.5040268,8.399 C41.5040268,8.50440471 41.4624226,8.60554929 41.3882578,8.68044752 L26.2773302,23.9408235 L26.2773302,23.9408235 L41.5021975,39.3175645 C41.65763,39.4745475 41.6563731,39.7278104 41.4993901,39.8832429 C41.4244929,39.9574004 41.3233534,39.999 41.2179546,39.999 L38.1434012,39.999 C38.0366291,39.999 37.9342885,39.9563124 37.8591634,39.8804408 L24.1768397,26.0621438 L24.1768397,26.0621438 L10.4936501,39.8804497 C10.4185257,39.9563159 10.3161889,39.999 10.2094212,39.999 L7.13584526,39.999 C6.91493136,39.999 6.73584526,39.8199139 6.73584526,39.599 C6.73584526,39.4936017 6.77744443,39.3924627 6.85160121,39.3175656 L22.0763492,23.9408235 L22.0763492,23.9408235 L6.96554081,8.68044639 C6.81010226,8.52346929 6.81134951,8.27020637 6.9683266,8.11476782 C7.04322474,8.04060377 7.14436883,7.999 7.24977299,7.999 L10.3242852,7.999 C10.4310511,7.999 10.5333863,8.04168267 10.6085104,8.11754663 Z",id:"CloseOutline-路径",fill:"currentColor",fillRule:"nonzero"}))))}const yv={closeOnMaskClick:!1,closeIcon:S.createElement(Yd,null),destroyOnClose:!1,disableBodyScroll:!0,forceRender:!1,getContainer:()=>document.body,mask:!0,showCloseButton:!1,stopPropagation:["click"],visible:!1};function bv(e){const[t,n]=b.useState(e);return Yt(()=>{n(e)},[e]),t}function Uj(e,t,n){return Math.max(t,Math.min(e,n))}const xe={toVector(e,t){return e===void 0&&(e=t),Array.isArray(e)?e:[e,e]},add(e,t){return[e[0]+t[0],e[1]+t[1]]},sub(e,t){return[e[0]-t[0],e[1]-t[1]]},addTo(e,t){e[0]+=t[0],e[1]+=t[1]},subTo(e,t){e[0]-=t[0],e[1]-=t[1]}};function rh(e,t,n){return t===0||Math.abs(t)===1/0?Math.pow(e,n*5):e*t*n/(t+n*e)}function sh(e,t,n,r=.15){return r===0?Uj(e,t,n):e<t?-rh(t-e,n-t,r)+t:e>n?+rh(e-n,n-t,r)+n:e}function Bj(e,[t,n],[r,s]){const[[i,a],[l,c]]=e;return[sh(t,i,a,r),sh(n,l,c,s)]}function Wj(e,t){if(typeof e!="object"||e===null)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var r=n.call(e,t);if(typeof r!="object")return r;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function Vj(e){var t=Wj(e,"string");return typeof t=="symbol"?t:String(t)}function Re(e,t,n){return t=Vj(t),t in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function ih(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(s){return Object.getOwnPropertyDescriptor(e,s).enumerable})),n.push.apply(n,r)}return n}function ne(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?ih(Object(n),!0).forEach(function(r){Re(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):ih(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}const wv={pointer:{start:"down",change:"move",end:"up"},mouse:{start:"down",change:"move",end:"up"},touch:{start:"start",change:"move",end:"end"},gesture:{start:"start",change:"change",end:"end"}};function oh(e){return e?e[0].toUpperCase()+e.slice(1):""}const Hj=["enter","leave"];function qj(e=!1,t){return e&&!Hj.includes(t)}function Kj(e,t="",n=!1){const r=wv[e],s=r&&r[t]||t;return"on"+oh(e)+oh(s)+(qj(n,s)?"Capture":"")}const Qj=["gotpointercapture","lostpointercapture"];function Gj(e){let t=e.substring(2).toLowerCase();const n=!!~t.indexOf("passive");n&&(t=t.replace("passive",""));const r=Qj.includes(t)?"capturecapture":"capture",s=!!~t.indexOf(r);return s&&(t=t.replace("capture","")),{device:t,capture:s,passive:n}}function Yj(e,t=""){const n=wv[e],r=n&&n[t]||t;return e+r}function qa(e){return"touches"in e}function kv(e){return qa(e)?"touch":"pointerType"in e?e.pointerType:"mouse"}function Xj(e){return Array.from(e.touches).filter(t=>{var n,r;return t.target===e.currentTarget||((n=e.currentTarget)===null||n===void 0||(r=n.contains)===null||r===void 0?void 0:r.call(n,t.target))})}function Jj(e){return e.type==="touchend"||e.type==="touchcancel"?e.changedTouches:e.targetTouches}function jv(e){return qa(e)?Jj(e)[0]:e}function lu(e,t){try{const n=t.clientX-e.clientX,r=t.clientY-e.clientY,s=(t.clientX+e.clientX)/2,i=(t.clientY+e.clientY)/2,a=Math.hypot(n,r);return{angle:-(Math.atan2(n,r)*180)/Math.PI,distance:a,origin:[s,i]}}catch{}return null}function Zj(e){return Xj(e).map(t=>t.identifier)}function ah(e,t){const[n,r]=Array.from(e.touches).filter(s=>t.includes(s.identifier));return lu(n,r)}function Fl(e){const t=jv(e);return qa(e)?t.identifier:t.pointerId}function lh(e){const t=jv(e);return[t.clientX,t.clientY]}const ch=40,uh=800;function eN(e){let{deltaX:t,deltaY:n,deltaMode:r}=e;return r===1?(t*=ch,n*=ch):r===2&&(t*=uh,n*=uh),[t,n]}function tN(e){const t={};if("buttons"in e&&(t.buttons=e.buttons),"shiftKey"in e){const{shiftKey:n,altKey:r,metaKey:s,ctrlKey:i}=e;Object.assign(t,{shiftKey:n,altKey:r,metaKey:s,ctrlKey:i})}return t}function da(e,...t){return typeof e=="function"?e(...t):e}function nN(){}function rN(...e){return e.length===0?nN:e.length===1?e[0]:function(){let t;for(const n of e)t=n.apply(this,arguments)||t;return t}}function dh(e,t){return Object.assign({},t,e||{})}const sN=32;class Nv{constructor(t,n,r){this.ctrl=t,this.args=n,this.key=r,this.state||(this.state={},this.computeValues([0,0]),this.computeInitial(),this.init&&this.init(),this.reset())}get state(){return this.ctrl.state[this.key]}set state(t){this.ctrl.state[this.key]=t}get shared(){return this.ctrl.state.shared}get eventStore(){return this.ctrl.gestureEventStores[this.key]}get timeoutStore(){return this.ctrl.gestureTimeoutStores[this.key]}get config(){return this.ctrl.config[this.key]}get sharedConfig(){return this.ctrl.config.shared}get handler(){return this.ctrl.handlers[this.key]}reset(){const{state:t,shared:n,ingKey:r,args:s}=this;n[r]=t._active=t.active=t._blocked=t._force=!1,t._step=[!1,!1],t.intentional=!1,t._movement=[0,0],t._distance=[0,0],t._direction=[0,0],t._delta=[0,0],t._bounds=[[-1/0,1/0],[-1/0,1/0]],t.args=s,t.axis=void 0,t.memo=void 0,t.elapsedTime=t.timeDelta=0,t.direction=[0,0],t.distance=[0,0],t.overflow=[0,0],t._movementBound=[!1,!1],t.velocity=[0,0],t.movement=[0,0],t.delta=[0,0],t.timeStamp=0}start(t){const n=this.state,r=this.config;n._active||(this.reset(),this.computeInitial(),n._active=!0,n.target=t.target,n.currentTarget=t.currentTarget,n.lastOffset=r.from?da(r.from,n):n.offset,n.offset=n.lastOffset,n.startTime=n.timeStamp=t.timeStamp)}computeValues(t){const n=this.state;n._values=t,n.values=this.config.transform(t)}computeInitial(){const t=this.state;t._initial=t._values,t.initial=t.values}compute(t){const{state:n,config:r,shared:s}=this;n.args=this.args;let i=0;if(t&&(n.event=t,r.preventDefault&&t.cancelable&&n.event.preventDefault(),n.type=t.type,s.touches=this.ctrl.pointerIds.size||this.ctrl.touchIds.size,s.locked=!!document.pointerLockElement,Object.assign(s,tN(t)),s.down=s.pressed=s.buttons%2===1||s.touches>0,i=t.timeStamp-n.timeStamp,n.timeStamp=t.timeStamp,n.elapsedTime=n.timeStamp-n.startTime),n._active){const N=n._delta.map(Math.abs);xe.addTo(n._distance,N)}this.axisIntent&&this.axisIntent(t);const[a,l]=n._movement,[c,u]=r.threshold,{_step:d,values:f}=n;if(r.hasCustomTransform?(d[0]===!1&&(d[0]=Math.abs(a)>=c&&f[0]),d[1]===!1&&(d[1]=Math.abs(l)>=u&&f[1])):(d[0]===!1&&(d[0]=Math.abs(a)>=c&&Math.sign(a)*c),d[1]===!1&&(d[1]=Math.abs(l)>=u&&Math.sign(l)*u)),n.intentional=d[0]!==!1||d[1]!==!1,!n.intentional)return;const g=[0,0];if(r.hasCustomTransform){const[N,_]=f;g[0]=d[0]!==!1?N-d[0]:0,g[1]=d[1]!==!1?_-d[1]:0}else g[0]=d[0]!==!1?a-d[0]:0,g[1]=d[1]!==!1?l-d[1]:0;this.restrictToAxis&&!n._blocked&&this.restrictToAxis(g);const y=n.offset,h=n._active&&!n._blocked||n.active;h&&(n.first=n._active&&!n.active,n.last=!n._active&&n.active,n.active=s[this.ingKey]=n._active,t&&(n.first&&("bounds"in r&&(n._bounds=da(r.bounds,n)),this.setup&&this.setup()),n.movement=g,this.computeOffset()));const[w,k]=n.offset,[[v,x],[m,p]]=n._bounds;n.overflow=[w<v?-1:w>x?1:0,k<m?-1:k>p?1:0],n._movementBound[0]=n.overflow[0]?n._movementBound[0]===!1?n._movement[0]:n._movementBound[0]:!1,n._movementBound[1]=n.overflow[1]?n._movementBound[1]===!1?n._movement[1]:n._movementBound[1]:!1;const j=n._active?r.rubberband||[0,0]:[0,0];if(n.offset=Bj(n._bounds,n.offset,j),n.delta=xe.sub(n.offset,y),this.computeMovement(),h&&(!n.last||i>sN)){n.delta=xe.sub(n.offset,y);const N=n.delta.map(Math.abs);xe.addTo(n.distance,N),n.direction=n.delta.map(Math.sign),n._direction=n._delta.map(Math.sign),!n.first&&i>0&&(n.velocity=[N[0]/i,N[1]/i],n.timeDelta=i)}}emit(){const t=this.state,n=this.shared,r=this.config;if(t._active||this.clean(),(t._blocked||!t.intentional)&&!t._force&&!r.triggerAllEvents)return;const s=this.handler(ne(ne(ne({},n),t),{},{[this.aliasKey]:t.values}));s!==void 0&&(t.memo=s)}clean(){this.eventStore.clean(),this.timeoutStore.clean()}}function iN([e,t],n){const r=Math.abs(e),s=Math.abs(t);if(r>s&&r>n)return"x";if(s>r&&s>n)return"y"}class oN extends Nv{constructor(...t){super(...t),Re(this,"aliasKey","xy")}reset(){super.reset(),this.state.axis=void 0}init(){this.state.offset=[0,0],this.state.lastOffset=[0,0]}computeOffset(){this.state.offset=xe.add(this.state.lastOffset,this.state.movement)}computeMovement(){this.state.movement=xe.sub(this.state.offset,this.state.lastOffset)}axisIntent(t){const n=this.state,r=this.config;if(!n.axis&&t){const s=typeof r.axisThreshold=="object"?r.axisThreshold[kv(t)]:r.axisThreshold;n.axis=iN(n._movement,s)}n._blocked=(r.lockDirection||!!r.axis)&&!n.axis||!!r.axis&&r.axis!==n.axis}restrictToAxis(t){if(this.config.axis||this.config.lockDirection)switch(this.state.axis){case"x":t[1]=0;break;case"y":t[0]=0;break}}}const aN=e=>e,fh=.15,_v={enabled(e=!0){return e},eventOptions(e,t,n){return ne(ne({},n.shared.eventOptions),e)},preventDefault(e=!1){return e},triggerAllEvents(e=!1){return e},rubberband(e=0){switch(e){case!0:return[fh,fh];case!1:return[0,0];default:return xe.toVector(e)}},from(e){if(typeof e=="function")return e;if(e!=null)return xe.toVector(e)},transform(e,t,n){const r=e||n.shared.transform;return this.hasCustomTransform=!!r,r||aN},threshold(e){return xe.toVector(e,0)}},lN=0,Ii=ne(ne({},_v),{},{axis(e,t,{axis:n}){if(this.lockDirection=n==="lock",!this.lockDirection)return n},axisThreshold(e=lN){return e},bounds(e={}){if(typeof e=="function")return i=>Ii.bounds(e(i));if("current"in e)return()=>e.current;if(typeof HTMLElement=="function"&&e instanceof HTMLElement)return e;const{left:t=-1/0,right:n=1/0,top:r=-1/0,bottom:s=1/0}=e;return[[t,n],[r,s]]}}),ph={ArrowRight:(e,t=1)=>[e*t,0],ArrowLeft:(e,t=1)=>[-1*e*t,0],ArrowUp:(e,t=1)=>[0,-1*e*t],ArrowDown:(e,t=1)=>[0,e*t]};class cN extends oN{constructor(...t){super(...t),Re(this,"ingKey","dragging")}reset(){super.reset();const t=this.state;t._pointerId=void 0,t._pointerActive=!1,t._keyboardActive=!1,t._preventScroll=!1,t._delayed=!1,t.swipe=[0,0],t.tap=!1,t.canceled=!1,t.cancel=this.cancel.bind(this)}setup(){const t=this.state;if(t._bounds instanceof HTMLElement){const n=t._bounds.getBoundingClientRect(),r=t.currentTarget.getBoundingClientRect(),s={left:n.left-r.left+t.offset[0],right:n.right-r.right+t.offset[0],top:n.top-r.top+t.offset[1],bottom:n.bottom-r.bottom+t.offset[1]};t._bounds=Ii.bounds(s)}}cancel(){const t=this.state;t.canceled||(t.canceled=!0,t._active=!1,setTimeout(()=>{this.compute(),this.emit()},0))}setActive(){this.state._active=this.state._pointerActive||this.state._keyboardActive}clean(){this.pointerClean(),this.state._pointerActive=!1,this.state._keyboardActive=!1,super.clean()}pointerDown(t){const n=this.config,r=this.state;if(t.buttons!=null&&(Array.isArray(n.pointerButtons)?!n.pointerButtons.includes(t.buttons):n.pointerButtons!==-1&&n.pointerButtons!==t.buttons))return;const s=this.ctrl.setEventIds(t);n.pointerCapture&&t.target.setPointerCapture(t.pointerId),!(s&&s.size>1&&r._pointerActive)&&(this.start(t),this.setupPointer(t),r._pointerId=Fl(t),r._pointerActive=!0,this.computeValues(lh(t)),this.computeInitial(),n.preventScrollAxis&&kv(t)!=="mouse"?(r._active=!1,this.setupScrollPrevention(t)):n.delay>0?(this.setupDelayTrigger(t),n.triggerAllEvents&&(this.compute(t),this.emit())):this.startPointerDrag(t))}startPointerDrag(t){const n=this.state;n._active=!0,n._preventScroll=!0,n._delayed=!1,this.compute(t),this.emit()}pointerMove(t){const n=this.state,r=this.config;if(!n._pointerActive)return;const s=Fl(t);if(n._pointerId!==void 0&&s!==n._pointerId)return;const i=lh(t);if(document.pointerLockElement===t.target?n._delta=[t.movementX,t.movementY]:(n._delta=xe.sub(i,n._values),this.computeValues(i)),xe.addTo(n._movement,n._delta),this.compute(t),n._delayed&&n.intentional){this.timeoutStore.remove("dragDelay"),n.active=!1,this.startPointerDrag(t);return}if(r.preventScrollAxis&&!n._preventScroll)if(n.axis)if(n.axis===r.preventScrollAxis||r.preventScrollAxis==="xy"){n._active=!1,this.clean();return}else{this.timeoutStore.remove("startPointerDrag"),this.startPointerDrag(t);return}else return;this.emit()}pointerUp(t){this.ctrl.setEventIds(t);try{this.config.pointerCapture&&t.target.hasPointerCapture(t.pointerId)&&t.target.releasePointerCapture(t.pointerId)}catch{}const n=this.state,r=this.config;if(!n._active||!n._pointerActive)return;const s=Fl(t);if(n._pointerId!==void 0&&s!==n._pointerId)return;this.state._pointerActive=!1,this.setActive(),this.compute(t);const[i,a]=n._distance;if(n.tap=i<=r.tapsThreshold&&a<=r.tapsThreshold,n.tap&&r.filterTaps)n._force=!0;else{const[l,c]=n._delta,[u,d]=n._movement,[f,g]=r.swipe.velocity,[y,h]=r.swipe.distance,w=r.swipe.duration;if(n.elapsedTime<w){const k=Math.abs(l/n.timeDelta),v=Math.abs(c/n.timeDelta);k>f&&Math.abs(u)>y&&(n.swipe[0]=Math.sign(l)),v>g&&Math.abs(d)>h&&(n.swipe[1]=Math.sign(c))}}this.emit()}pointerClick(t){!this.state.tap&&t.detail>0&&(t.preventDefault(),t.stopPropagation())}setupPointer(t){const n=this.config,r=n.device;n.pointerLock&&t.currentTarget.requestPointerLock(),n.pointerCapture||(this.eventStore.add(this.sharedConfig.window,r,"change",this.pointerMove.bind(this)),this.eventStore.add(this.sharedConfig.window,r,"end",this.pointerUp.bind(this)),this.eventStore.add(this.sharedConfig.window,r,"cancel",this.pointerUp.bind(this)))}pointerClean(){this.config.pointerLock&&document.pointerLockElement===this.state.currentTarget&&document.exitPointerLock()}preventScroll(t){this.state._preventScroll&&t.cancelable&&t.preventDefault()}setupScrollPrevention(t){this.state._preventScroll=!1,uN(t);const n=this.eventStore.add(this.sharedConfig.window,"touch","change",this.preventScroll.bind(this),{passive:!1});this.eventStore.add(this.sharedConfig.window,"touch","end",n),this.eventStore.add(this.sharedConfig.window,"touch","cancel",n),this.timeoutStore.add("startPointerDrag",this.startPointerDrag.bind(this),this.config.preventScrollDelay,t)}setupDelayTrigger(t){this.state._delayed=!0,this.timeoutStore.add("dragDelay",()=>{this.state._step=[0,0],this.startPointerDrag(t)},this.config.delay)}keyDown(t){const n=ph[t.key];if(n){const r=this.state,s=t.shiftKey?10:t.altKey?.1:1;this.start(t),r._delta=n(this.config.keyboardDisplacement,s),r._keyboardActive=!0,xe.addTo(r._movement,r._delta),this.compute(t),this.emit()}}keyUp(t){t.key in ph&&(this.state._keyboardActive=!1,this.setActive(),this.compute(t),this.emit())}bind(t){const n=this.config.device;t(n,"start",this.pointerDown.bind(this)),this.config.pointerCapture&&(t(n,"change",this.pointerMove.bind(this)),t(n,"end",this.pointerUp.bind(this)),t(n,"cancel",this.pointerUp.bind(this)),t("lostPointerCapture","",this.pointerUp.bind(this))),this.config.keys&&(t("key","down",this.keyDown.bind(this)),t("key","up",this.keyUp.bind(this))),this.config.filterTaps&&t("click","",this.pointerClick.bind(this),{capture:!0,passive:!1})}}function uN(e){"persist"in e&&typeof e.persist=="function"&&e.persist()}const Li=typeof window<"u"&&window.document&&window.document.createElement;function Sv(){return Li&&"ontouchstart"in window}function dN(){return Sv()||Li&&window.navigator.maxTouchPoints>1}function fN(){return Li&&"onpointerdown"in window}function pN(){return Li&&"exitPointerLock"in window.document}function hN(){try{return"constructor"in GestureEvent}catch{return!1}}const lt={isBrowser:Li,gesture:hN(),touch:Sv(),touchscreen:dN(),pointer:fN(),pointerLock:pN()},mN=250,gN=180,vN=.5,xN=50,yN=250,bN=10,hh={mouse:0,touch:0,pen:8},wN=ne(ne({},Ii),{},{device(e,t,{pointer:{touch:n=!1,lock:r=!1,mouse:s=!1}={}}){return this.pointerLock=r&&lt.pointerLock,lt.touch&&n?"touch":this.pointerLock?"mouse":lt.pointer&&!s?"pointer":lt.touch?"touch":"mouse"},preventScrollAxis(e,t,{preventScroll:n}){if(this.preventScrollDelay=typeof n=="number"?n:n||n===void 0&&e?mN:void 0,!(!lt.touchscreen||n===!1))return e||(n!==void 0?"y":void 0)},pointerCapture(e,t,{pointer:{capture:n=!0,buttons:r=1,keys:s=!0}={}}){return this.pointerButtons=r,this.keys=s,!this.pointerLock&&this.device==="pointer"&&n},threshold(e,t,{filterTaps:n=!1,tapsThreshold:r=3,axis:s=void 0}){const i=xe.toVector(e,n?r:s?1:0);return this.filterTaps=n,this.tapsThreshold=r,i},swipe({velocity:e=vN,distance:t=xN,duration:n=yN}={}){return{velocity:this.transform(xe.toVector(e)),distance:this.transform(xe.toVector(t)),duration:n}},delay(e=0){switch(e){case!0:return gN;case!1:return 0;default:return e}},axisThreshold(e){return e?ne(ne({},hh),e):hh},keyboardDisplacement(e=bN){return e}});function kN(e){const[t,n]=e.overflow,[r,s]=e._delta,[i,a]=e._direction;(t<0&&r>0&&i<0||t>0&&r<0&&i>0)&&(e._movement[0]=e._movementBound[0]),(n<0&&s>0&&a<0||n>0&&s<0&&a>0)&&(e._movement[1]=e._movementBound[1])}const jN=30,NN=100;class _N extends Nv{constructor(...t){super(...t),Re(this,"ingKey","pinching"),Re(this,"aliasKey","da")}init(){this.state.offset=[1,0],this.state.lastOffset=[1,0],this.state._pointerEvents=new Map}reset(){super.reset();const t=this.state;t._touchIds=[],t.canceled=!1,t.cancel=this.cancel.bind(this),t.turns=0}computeOffset(){const{type:t,movement:n,lastOffset:r}=this.state;t==="wheel"?this.state.offset=xe.add(n,r):this.state.offset=[(1+n[0])*r[0],n[1]+r[1]]}computeMovement(){const{offset:t,lastOffset:n}=this.state;this.state.movement=[t[0]/n[0],t[1]-n[1]]}axisIntent(){const t=this.state,[n,r]=t._movement;if(!t.axis){const s=Math.abs(n)*jN-Math.abs(r);s<0?t.axis="angle":s>0&&(t.axis="scale")}}restrictToAxis(t){this.config.lockDirection&&(this.state.axis==="scale"?t[1]=0:this.state.axis==="angle"&&(t[0]=0))}cancel(){const t=this.state;t.canceled||setTimeout(()=>{t.canceled=!0,t._active=!1,this.compute(),this.emit()},0)}touchStart(t){this.ctrl.setEventIds(t);const n=this.state,r=this.ctrl.touchIds;if(n._active&&n._touchIds.every(i=>r.has(i))||r.size<2)return;this.start(t),n._touchIds=Array.from(r).slice(0,2);const s=ah(t,n._touchIds);s&&this.pinchStart(t,s)}pointerStart(t){if(t.buttons!=null&&t.buttons%2!==1)return;this.ctrl.setEventIds(t),t.target.setPointerCapture(t.pointerId);const n=this.state,r=n._pointerEvents,s=this.ctrl.pointerIds;if(n._active&&Array.from(r.keys()).every(a=>s.has(a))||(r.size<2&&r.set(t.pointerId,t),n._pointerEvents.size<2))return;this.start(t);const i=lu(...Array.from(r.values()));i&&this.pinchStart(t,i)}pinchStart(t,n){const r=this.state;r.origin=n.origin,this.computeValues([n.distance,n.angle]),this.computeInitial(),this.compute(t),this.emit()}touchMove(t){if(!this.state._active)return;const n=ah(t,this.state._touchIds);n&&this.pinchMove(t,n)}pointerMove(t){const n=this.state._pointerEvents;if(n.has(t.pointerId)&&n.set(t.pointerId,t),!this.state._active)return;const r=lu(...Array.from(n.values()));r&&this.pinchMove(t,r)}pinchMove(t,n){const r=this.state,s=r._values[1],i=n.angle-s;let a=0;Math.abs(i)>270&&(a+=Math.sign(i)),this.computeValues([n.distance,n.angle-360*a]),r.origin=n.origin,r.turns=a,r._movement=[r._values[0]/r._initial[0]-1,r._values[1]-r._initial[1]],this.compute(t),this.emit()}touchEnd(t){this.ctrl.setEventIds(t),this.state._active&&this.state._touchIds.some(n=>!this.ctrl.touchIds.has(n))&&(this.state._active=!1,this.compute(t),this.emit())}pointerEnd(t){const n=this.state;this.ctrl.setEventIds(t);try{t.target.releasePointerCapture(t.pointerId)}catch{}n._pointerEvents.has(t.pointerId)&&n._pointerEvents.delete(t.pointerId),n._active&&n._pointerEvents.size<2&&(n._active=!1,this.compute(t),this.emit())}gestureStart(t){t.cancelable&&t.preventDefault();const n=this.state;n._active||(this.start(t),this.computeValues([t.scale,t.rotation]),n.origin=[t.clientX,t.clientY],this.compute(t),this.emit())}gestureMove(t){if(t.cancelable&&t.preventDefault(),!this.state._active)return;const n=this.state;this.computeValues([t.scale,t.rotation]),n.origin=[t.clientX,t.clientY];const r=n._movement;n._movement=[t.scale-1,t.rotation],n._delta=xe.sub(n._movement,r),this.compute(t),this.emit()}gestureEnd(t){this.state._active&&(this.state._active=!1,this.compute(t),this.emit())}wheel(t){const n=this.config.modifierKey;n&&(Array.isArray(n)?!n.find(r=>t[r]):!t[n])||(this.state._active?this.wheelChange(t):this.wheelStart(t),this.timeoutStore.add("wheelEnd",this.wheelEnd.bind(this)))}wheelStart(t){this.start(t),this.wheelChange(t)}wheelChange(t){"uv"in t||t.cancelable&&t.preventDefault();const r=this.state;r._delta=[-eN(t)[1]/NN*r.offset[0],0],xe.addTo(r._movement,r._delta),kN(r),this.state.origin=[t.clientX,t.clientY],this.compute(t),this.emit()}wheelEnd(){this.state._active&&(this.state._active=!1,this.compute(),this.emit())}bind(t){const n=this.config.device;n&&(t(n,"start",this[n+"Start"].bind(this)),t(n,"change",this[n+"Move"].bind(this)),t(n,"end",this[n+"End"].bind(this)),t(n,"cancel",this[n+"End"].bind(this)),t("lostPointerCapture","",this[n+"End"].bind(this))),this.config.pinchOnWheel&&t("wheel","",this.wheel.bind(this),{passive:!1})}}const SN=ne(ne({},_v),{},{device(e,t,{shared:n,pointer:{touch:r=!1}={}}){if(n.target&&!lt.touch&&lt.gesture)return"gesture";if(lt.touch&&r)return"touch";if(lt.touchscreen){if(lt.pointer)return"pointer";if(lt.touch)return"touch"}},bounds(e,t,{scaleBounds:n={},angleBounds:r={}}){const s=a=>{const l=dh(da(n,a),{min:-1/0,max:1/0});return[l.min,l.max]},i=a=>{const l=dh(da(r,a),{min:-1/0,max:1/0});return[l.min,l.max]};return typeof n!="function"&&typeof r!="function"?[s(),i()]:a=>[s(a),i(a)]},threshold(e,t,n){return this.lockDirection=n.axis==="lock",xe.toVector(e,this.lockDirection?[.1,3]:0)},modifierKey(e){return e===void 0?"ctrlKey":e},pinchOnWheel(e=!0){return e}});ne(ne({},Ii),{},{mouseOnly:(e=!0)=>e});ne(ne({},Ii),{},{mouseOnly:(e=!0)=>e});const Xd=new Map,cu=new Map;function Ev(e){Xd.set(e.key,e.engine),cu.set(e.key,e.resolver)}const Cv={key:"drag",engine:cN,resolver:wN},EN={key:"pinch",engine:_N,resolver:SN};function CN(e,t){if(e==null)return{};var n={},r=Object.keys(e),s,i;for(i=0;i<r.length;i++)s=r[i],!(t.indexOf(s)>=0)&&(n[s]=e[s]);return n}function RN(e,t){if(e==null)return{};var n=CN(e,t),r,s;if(Object.getOwnPropertySymbols){var i=Object.getOwnPropertySymbols(e);for(s=0;s<i.length;s++)r=i[s],!(t.indexOf(r)>=0)&&Object.prototype.propertyIsEnumerable.call(e,r)&&(n[r]=e[r])}return n}const zN={target(e){if(e)return()=>"current"in e?e.current:e},enabled(e=!0){return e},window(e=lt.isBrowser?window:void 0){return e},eventOptions({passive:e=!0,capture:t=!1}={}){return{passive:e,capture:t}},transform(e){return e}},TN=["target","eventOptions","window","enabled","transform"];function _o(e={},t){const n={};for(const[r,s]of Object.entries(t))switch(typeof s){case"function":n[r]=s.call(n,e[r],r,e);break;case"object":n[r]=_o(e[r],s);break;case"boolean":s&&(n[r]=e[r]);break}return n}function ON(e,t,n={}){const r=e,{target:s,eventOptions:i,window:a,enabled:l,transform:c}=r,u=RN(r,TN);if(n.shared=_o({target:s,eventOptions:i,window:a,enabled:l,transform:c},zN),t){const d=cu.get(t);n[t]=_o(ne({shared:n.shared},u),d)}else for(const d in u){const f=cu.get(d);f&&(n[d]=_o(ne({shared:n.shared},u[d]),f))}return n}class Rv{constructor(t,n){Re(this,"_listeners",new Set),this._ctrl=t,this._gestureKey=n}add(t,n,r,s,i){const a=this._listeners,l=Yj(n,r),c=this._gestureKey?this._ctrl.config[this._gestureKey].eventOptions:{},u=ne(ne({},c),i);t.addEventListener(l,s,u);const d=()=>{t.removeEventListener(l,s,u),a.delete(d)};return a.add(d),d}clean(){this._listeners.forEach(t=>t()),this._listeners.clear()}}class PN{constructor(){Re(this,"_timeouts",new Map)}add(t,n,r=140,...s){this.remove(t),this._timeouts.set(t,window.setTimeout(n,r,...s))}remove(t){const n=this._timeouts.get(t);n&&window.clearTimeout(n)}clean(){this._timeouts.forEach(t=>void window.clearTimeout(t)),this._timeouts.clear()}}class AN{constructor(t){Re(this,"gestures",new Set),Re(this,"_targetEventStore",new Rv(this)),Re(this,"gestureEventStores",{}),Re(this,"gestureTimeoutStores",{}),Re(this,"handlers",{}),Re(this,"config",{}),Re(this,"pointerIds",new Set),Re(this,"touchIds",new Set),Re(this,"state",{shared:{shiftKey:!1,metaKey:!1,ctrlKey:!1,altKey:!1}}),IN(this,t)}setEventIds(t){if(qa(t))return this.touchIds=new Set(Zj(t)),this.touchIds;if("pointerId"in t)return t.type==="pointerup"||t.type==="pointercancel"?this.pointerIds.delete(t.pointerId):t.type==="pointerdown"&&this.pointerIds.add(t.pointerId),this.pointerIds}applyHandlers(t,n){this.handlers=t,this.nativeHandlers=n}applyConfig(t,n){this.config=ON(t,n,this.config)}clean(){this._targetEventStore.clean();for(const t of this.gestures)this.gestureEventStores[t].clean(),this.gestureTimeoutStores[t].clean()}effect(){return this.config.shared.target&&this.bind(),()=>this._targetEventStore.clean()}bind(...t){const n=this.config.shared,r={};let s;if(!(n.target&&(s=n.target(),!s))){if(n.enabled){for(const a of this.gestures){const l=this.config[a],c=mh(r,l.eventOptions,!!s);if(l.enabled){const u=Xd.get(a);new u(this,t,a).bind(c)}}const i=mh(r,n.eventOptions,!!s);for(const a in this.nativeHandlers)i(a,"",l=>this.nativeHandlers[a](ne(ne({},this.state.shared),{},{event:l,args:t})),void 0,!0)}for(const i in r)r[i]=rN(...r[i]);if(!s)return r;for(const i in r){const{device:a,capture:l,passive:c}=Gj(i);this._targetEventStore.add(s,a,"",r[i],{capture:l,passive:c})}}}}function dr(e,t){e.gestures.add(t),e.gestureEventStores[t]=new Rv(e,t),e.gestureTimeoutStores[t]=new PN}function IN(e,t){t.drag&&dr(e,"drag"),t.wheel&&dr(e,"wheel"),t.scroll&&dr(e,"scroll"),t.move&&dr(e,"move"),t.pinch&&dr(e,"pinch"),t.hover&&dr(e,"hover")}const mh=(e,t,n)=>(r,s,i,a={},l=!1)=>{var c,u;const d=(c=a.capture)!==null&&c!==void 0?c:t.capture,f=(u=a.passive)!==null&&u!==void 0?u:t.passive;let g=l?r:Kj(r,s,d);n&&f&&(g+="Passive"),e[g]=e[g]||[],e[g].push(i)},LN=/^on(Drag|Wheel|Scroll|Move|Pinch|Hover)/;function MN(e){const t={},n={},r=new Set;for(let s in e)LN.test(s)?(r.add(RegExp.lastMatch),n[s]=e[s]):t[s]=e[s];return[n,t,r]}function fr(e,t,n,r,s,i){if(!e.has(n)||!Xd.has(r))return;const a=n+"Start",l=n+"End",c=u=>{let d;return u.first&&a in t&&t[a](u),n in t&&(d=t[n](u)),u.last&&l in t&&t[l](u),d};s[r]=c,i[r]=i[r]||{}}function $N(e,t){const[n,r,s]=MN(e),i={};return fr(s,n,"onDrag","drag",i,t),fr(s,n,"onWheel","wheel",i,t),fr(s,n,"onScroll","scroll",i,t),fr(s,n,"onPinch","pinch",i,t),fr(s,n,"onMove","move",i,t),fr(s,n,"onHover","hover",i,t),{handlers:i,config:t,nativeHandlers:r}}function zv(e,t={},n,r){const s=S.useMemo(()=>new AN(e),[]);if(s.applyHandlers(e,r),s.applyConfig(t,n),S.useEffect(s.effect.bind(s)),S.useEffect(()=>s.clean.bind(s),[]),t.target===void 0)return s.bind.bind(s)}function Jd(e,t){return Ev(Cv),zv({drag:e},t||{},"drag")}function DN(e){return e.forEach(Ev),function(n,r){const{handlers:s,nativeHandlers:i,config:a}=$N(n,r||{});return zv(s,a,void 0,i)}}const io="adm-popup",FN=Object.assign(Object.assign({},yv),{closeOnSwipe:!1,position:"bottom"}),UN=e=>{const{locale:t,popup:n={}}=es(),r=ye(FN,n,e),s=me(`${io}-body`,r.bodyClassName,`${io}-body-position-${r.position}`),[i,a]=b.useState(r.visible),l=b.useRef(null);Td(l,r.disableBodyScroll&&i?"strict":!1),Yt(()=>{r.visible&&a(!0)},[r.visible]);const c=zd(),{percent:u}=ar({percent:r.visible?0:100,config:{precision:.1,mass:.4,tension:300,friction:30},onRest:()=>{var y,h;c.current||(a(r.visible),r.visible?(y=r.afterShow)===null||y===void 0||y.call(r):(h=r.afterClose)===null||h===void 0||h.call(r))}}),d=Jd(({swipe:[,y]})=>{var h;r.closeOnSwipe&&(y===1&&r.position==="bottom"||y===-1&&r.position==="top")&&((h=r.onClose)===null||h===void 0||h.call(r))},{axis:"y",enabled:["top","bottom"].includes(r.position)}),f=bv(i&&r.visible),g=Gd(r.stopPropagation,Le(r,S.createElement("div",Object.assign({className:io,onClick:r.onClick,style:{display:i?void 0:"none",touchAction:["top","bottom"].includes(r.position)?"none":"auto"}},d()),r.mask&&S.createElement(Ai,{visible:f,forceRender:r.forceRender,destroyOnClose:r.destroyOnClose,onMaskClick:y=>{var h,w;(h=r.onMaskClick)===null||h===void 0||h.call(r,y),r.closeOnMaskClick&&((w=r.onClose)===null||w===void 0||w.call(r))},className:r.maskClassName,style:r.maskStyle,disableBodyScroll:!1,stopPropagation:r.stopPropagation}),S.createElement(Dt.div,{className:s,style:Object.assign(Object.assign({},r.bodyStyle),{pointerEvents:u.to(y=>y===0?"unset":"none"),transform:u.to(y=>r.position==="bottom"?`translate(0, ${y}%)`:r.position==="top"?`translate(0, -${y}%)`:r.position==="left"?`translate(-${y}%, 0)`:r.position==="right"?`translate(${y}%, 0)`:"none")}),ref:l},r.showCloseButton&&S.createElement("a",{className:me(`${io}-close-icon`,"adm-plain-anchor"),onClick:()=>{var y;(y=r.onClose)===null||y===void 0||y.call(r)},role:"button","aria-label":t.common.close},r.closeIcon),r.children))));return S.createElement(Qd,{active:i,forceRender:r.forceRender,destroyOnClose:r.destroyOnClose},Pi(r.getContainer,g))},gh="adm-safe-area",Tv=e=>Le(e,S.createElement("div",{className:me(gh,`${gh}-position-${e.position}`)})),fa=Object.assign({},Gy),{version:BN,render:WN,unmountComponentAtNode:VN}=fa;let Ka;try{Number((BN||"").split(".")[0])>=18&&fa.createRoot&&(Ka=fa.createRoot)}catch{}function vh(e){const{__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED:t}=fa;t&&typeof t=="object"&&(t.usingClientEntryPoint=e)}const pa="__antd_mobile_root__";function HN(e,t){WN(e,t)}function qN(e,t){vh(!0);const n=t[pa]||Ka(t);vh(!1),n.render(e),t[pa]=n}function KN(e,t){if(Ka){qN(e,t);return}HN(e,t)}function QN(e){return VN(e)}function GN(e){return bt(this,void 0,void 0,function*(){return Promise.resolve().then(()=>{var t;(t=e[pa])===null||t===void 0||t.unmount(),delete e[pa]})})}function YN(e){return Ka?GN(e):QN(e)}function XN(e){const t=document.createElement("div");document.body.appendChild(t);function n(){YN(t)&&t.parentNode&&t.parentNode.removeChild(t)}return KN(e,t),n}function gi(e){const t=S.forwardRef((s,i)=>{const[a,l]=b.useState(!1),c=b.useRef(!1),[u,d]=b.useState(e),f=b.useRef(0);b.useEffect(()=>{c.current?y():l(!0)},[]);function g(){var h,w;c.current=!0,l(!1),(w=(h=u.props).onClose)===null||w===void 0||w.call(h)}function y(){var h,w;r(),(w=(h=u.props).afterClose)===null||w===void 0||w.call(h)}return b.useImperativeHandle(i,()=>({close:g,replace:h=>{var w,k;f.current++,(k=(w=u.props).afterClose)===null||k===void 0||k.call(w),d(h)}})),S.cloneElement(u,Object.assign(Object.assign({},u.props),{key:f.current,visible:a,onClose:g,afterClose:y}))}),n=S.createRef(),r=XN(S.createElement(t,{ref:n}));return{close:()=>bt(this,void 0,void 0,function*(){var s,i,a;n.current?(a=n.current)===null||a===void 0||a.close():(r(),(i=(s=e.props).afterClose)===null||i===void 0||i.call(s))}),replace:s=>{var i;(i=n.current)===null||i===void 0||i.replace(s)},isRendered:()=>!!n.current}}const xh="adm-auto-center",uu=e=>Le(e,S.createElement("div",{className:xh},S.createElement("div",{className:`${xh}-content`},e.children)));var Zd={},JN=lf&&lf.__importDefault||function(e){return e&&e.__esModule?e:{default:e}};Object.defineProperty(Zd,"__esModule",{value:!0});var Ov=Zd.staged=void 0;const ZN=JN(b);function Pv(e){return typeof e=="function"?ZN.default.createElement(e4,{stage:e}):e}function e4(e){const t=e.stage();return Pv(t)}function t4(e){return function(n,r){const s=e(n,r);return Pv(s)}}Ov=Zd.staged=t4;function Fn(e){return typeof e=="number"?`${e}px`:e}const n4=e=>{const t=b.useRef(null),[n]=Aw(t);return b.useEffect(()=>{n&&e.onActive()},[n]),S.createElement("div",{ref:t})},r4=zw(Yt),s4=()=>S.createElement("svg",{viewBox:"0 0 48 48",xmlns:"http://www.w3.org/2000/svg"},S.createElement("path",{d:"M41.396 6.234c1.923 0 3.487 1.574 3.487 3.505v29.14c0 1.937-1.568 3.51-3.491 3.51H6.604c-1.923 0-3.487-1.573-3.487-3.51V9.745c0-1.936 1.564-3.51 3.487-3.51Zm0 2.847H6.604c-.355 0-.654.3-.654.658V34.9l5.989-8.707a2.373 2.373 0 0 1 1.801-1.005 2.405 2.405 0 0 1 1.933.752l4.182 4.525 7.58-11.005a2.374 2.374 0 0 1 1.96-1.01c.79 0 1.532.38 1.966 1.01L42.05 34.89V9.74a.664.664 0 0 0-.654-.658Zm-28.305 2.763a3.119 3.119 0 0 1 3.117 3.117 3.119 3.119 0 0 1-3.117 3.117 3.122 3.122 0 0 1-3.117-3.117 3.119 3.119 0 0 1 3.117-3.117Z",fill:"#DBDBDB",fillRule:"nonzero"})),i4=()=>S.createElement("svg",{viewBox:"0 0 48 48",xmlns:"http://www.w3.org/2000/svg"},S.createElement("path",{d:"M19.233 6.233 17.42 9.08l-10.817.001a.665.665 0 0 0-.647.562l-.007.096V34.9l5.989-8.707a2.373 2.373 0 0 1 1.801-1.005 2.415 2.415 0 0 1 1.807.625l.126.127 4.182 4.525 2.267-3.292 5.461 7.841-4.065 7.375H6.604c-1.86 0-3.382-1.47-3.482-3.317l-.005-.192V9.744c0-1.872 1.461-3.405 3.296-3.505l.19-.005h12.63Zm22.163 0c1.86 0 3.382 1.472 3.482 3.314l.005.192v29.14a3.507 3.507 0 0 1-3.3 3.505l-.191.006H27.789l3.63-6.587.06-.119a1.87 1.87 0 0 0-.163-1.853l-6.928-9.949 3.047-4.422a2.374 2.374 0 0 1 1.96-1.01 2.4 2.4 0 0 1 1.86.87l.106.14L42.05 34.89V9.74a.664.664 0 0 0-.654-.658H21.855l1.812-2.848h17.73Zm-28.305 5.611c.794 0 1.52.298 2.07.788l-.843 1.325-.067.114a1.87 1.87 0 0 0 .11 1.959l.848 1.217c-.556.515-1.3.83-2.118.83a3.122 3.122 0 0 1-3.117-3.116 3.119 3.119 0 0 1 3.117-3.117Z",fill:"#DBDBDB",fillRule:"nonzero"})),ha="adm-image",o4={fit:"fill",placeholder:S.createElement("div",{className:`${ha}-tip`},S.createElement(s4,null)),fallback:S.createElement("div",{className:`${ha}-tip`},S.createElement(i4,null)),lazy:!1,draggable:!1},Av=Ov(e=>{const t=ye(o4,e),[n,r]=b.useState(!1),[s,i]=b.useState(!1),a=b.useRef(null),l=b.useRef(null);let c=t.src,u=t.srcSet;const[d,f]=b.useState(!t.lazy);c=d?t.src:void 0,u=d?t.srcSet:void 0,r4(()=>{r(!1),i(!1)},[c]),b.useEffect(()=>{var h;!((h=l.current)===null||h===void 0)&&h.complete&&r(!0)},[]);function g(){if(s)return S.createElement(S.Fragment,null,t.fallback);const h=S.createElement("img",{ref:l,id:t.id,className:`${ha}-img`,src:c,alt:t.alt,onClick:t.onClick,onLoad:w=>{var k;r(!0),(k=t.onLoad)===null||k===void 0||k.call(t,w)},onError:w=>{var k;i(!0),(k=t.onError)===null||k===void 0||k.call(t,w)},style:{objectFit:t.fit,display:n?"block":"none"},crossOrigin:t.crossOrigin,decoding:t.decoding,loading:t.loading,referrerPolicy:t.referrerPolicy,sizes:t.sizes,srcSet:u,useMap:t.useMap,draggable:t.draggable});return S.createElement(S.Fragment,null,!n&&t.placeholder,h)}const y={};return t.width&&(y["--width"]=Fn(t.width),y.width=Fn(t.width)),t.height&&(y["--height"]=Fn(t.height),y.height=Fn(t.height)),Le(t,S.createElement("div",{ref:a,className:ha,style:y,onClick:t.onContainerClick},t.lazy&&!d&&S.createElement(n4,{onActive:()=>{f(!0)}}),g()))}),a4="adm-dot-loading",l4={default:"var(--adm-color-weak)",primary:"var(--adm-color-primary)",white:"var(--adm-color-white)"},c4={color:"default"},u4=b.memo(e=>{var t;const n=ye(c4,e);return Le(n,S.createElement("div",{style:{color:(t=l4[n.color])!==null&&t!==void 0?t:n.color},className:me("adm-loading",a4)},S.createElement("svg",{height:"1em",viewBox:"0 0 100 40",style:{verticalAlign:"-0.125em"}},S.createElement("g",{stroke:"none",strokeWidth:"1",fill:"none",fillRule:"evenodd"},S.createElement("g",{transform:"translate(-100.000000, -71.000000)"},S.createElement("g",{transform:"translate(95.000000, 71.000000)"},S.createElement("g",{transform:"translate(5.000000, 0.000000)"},[0,1,2].map(r=>S.createElement("rect",{key:r,fill:"currentColor",x:20+r*26,y:"16",width:"8",height:"8",rx:"2"},S.createElement("animate",{attributeName:"y",from:"16",to:"16",dur:"2s",begin:`${r*.2}s`,repeatCount:"indefinite",values:"16; 6; 26; 16; 16",keyTimes:"0; 0.1; 0.3; 0.4; 1"}))))))))))});function d4(e){return!!e&&typeof e=="object"&&typeof e.then=="function"}const rt="adm-button",f4={color:"default",fill:"solid",block:!1,loading:!1,loadingIcon:S.createElement(u4,{color:"currentColor"}),type:"button",shape:"default",size:"middle"},p4=b.forwardRef((e,t)=>{const n=ye(f4,e),[r,s]=b.useState(!1),i=b.useRef(null),a=n.loading==="auto"?r:n.loading,l=n.disabled||a;b.useImperativeHandle(t,()=>({get nativeElement(){return i.current}}));const c=u=>bt(void 0,void 0,void 0,function*(){if(!n.onClick)return;const d=n.onClick(u);if(d4(d))try{s(!0),yield d,s(!1)}catch(f){throw s(!1),f}});return Le(n,S.createElement("button",{ref:i,type:n.type,onClick:c,className:me(rt,{[`${rt}-${n.color}`]:n.color,[`${rt}-block`]:n.block,[`${rt}-disabled`]:l,[`${rt}-fill-outline`]:n.fill==="outline",[`${rt}-fill-none`]:n.fill==="none",[`${rt}-mini`]:n.size==="mini",[`${rt}-small`]:n.size==="small",[`${rt}-large`]:n.size==="large",[`${rt}-loading`]:a},`${rt}-shape-${n.shape}`),disabled:l,onMouseDown:n.onMouseDown,onMouseUp:n.onMouseUp,onTouchStart:n.onTouchStart,onTouchEnd:n.onTouchEnd},a?S.createElement("div",{className:`${rt}-loading-wrapper`},n.loadingIcon,n.loadingText):S.createElement("span",null,n.children)))});function Iv(e){const{value:t,defaultValue:n,onChange:r}=e,s=Pw(),i=b.useRef(t!==void 0?t:n);t!==void 0&&(i.current=t);const a=Ag((l,c=!1)=>{const u=typeof l=="function"?l(i.current):l;if(!(!c&&u===i.current))return i.current=u,s(),r==null?void 0:r(u)});return[i.current,a]}function qt(e,t,n){let r=e;return t!==void 0&&(r=Math.max(e,t)),n!==void 0&&(r=Math.min(r,n)),r}function yh(e,t,n){return e*t*n/(t+n*e)}function du(e,t,n,r,s=.15){return s===0?qt(e,t,n):e<t?-yh(t-e,r,s)+t:e>n?+yh(e-n,r,s)+n:e}function h4(e){if(e==null||e==="")return 0;const t=e.trim();return t.endsWith("px")?parseFloat(t):t.endsWith("rem")?parseFloat(t)*parseFloat(window.getComputedStyle(document.documentElement).fontSize):t.endsWith("vw")?parseFloat(t)*window.innerWidth/100:0}var Lv={exports:{}},Mv={};/**
 * @license React
 * use-sync-external-store-shim.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Kr=b;function m4(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var g4=typeof Object.is=="function"?Object.is:m4,v4=Kr.useState,x4=Kr.useEffect,y4=Kr.useLayoutEffect,b4=Kr.useDebugValue;function w4(e,t){var n=t(),r=v4({inst:{value:n,getSnapshot:t}}),s=r[0].inst,i=r[1];return y4(function(){s.value=n,s.getSnapshot=t,Ul(s)&&i({inst:s})},[e,n,t]),x4(function(){return Ul(s)&&i({inst:s}),e(function(){Ul(s)&&i({inst:s})})},[e]),b4(n),n}function Ul(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!g4(e,n)}catch{return!0}}function k4(e,t){return t()}var j4=typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"?k4:w4;Mv.useSyncExternalStore=Kr.useSyncExternalStore!==void 0?Kr.useSyncExternalStore:j4;Lv.exports=Mv;var N4=Lv.exports;let _4=!1;const bh=new Set;function wh(){return _4}function S4(e){return bh.add(e),()=>{bh.delete(e)}}function E4(){return N4.useSyncExternalStore(S4,wh,wh)}const Bl="adm-spin-loading",C4={default:"var(--adm-color-weak)",primary:"var(--adm-color-primary)",white:"var(--adm-color-white)"},R4={color:"default"},z4=15*3.14159265358979*2,$v=b.memo(e=>{var t;const n=ye(R4,e),r=E4(),{percent:s}=ar({cancel:r,loop:{reverse:!0},from:{percent:80},to:{percent:30},config:{duration:1200}});return Le(n,S.createElement(Dt.div,{className:Bl,style:{"--color":(t=C4[n.color])!==null&&t!==void 0?t:n.color,"--percent":s}},S.createElement("svg",{className:`${Bl}-svg`,viewBox:"0 0 32 32"},S.createElement(Dt.circle,{className:`${Bl}-fill`,fill:"transparent",strokeWidth:"2",strokeDasharray:z4,strokeDashoffset:s,strokeLinecap:"square",r:15,cx:16,cy:16}))))}),vs="adm-center-popup",T4=Object.assign(Object.assign({},yv),{getContainer:null}),O4=e=>{const{popup:t={}}=es(),n=ye(T4,t,e),r=zd(),s=ar({scale:n.visible?1:.8,opacity:n.visible?1:0,config:{mass:1.2,tension:200,friction:25,clamp:!0},onRest:()=>{var f,g;r.current||(a(n.visible),n.visible?(f=n.afterShow)===null||f===void 0||f.call(n):(g=n.afterClose)===null||g===void 0||g.call(n))}}),[i,a]=b.useState(n.visible);Yt(()=>{n.visible&&a(!0)},[n.visible]);const l=b.useRef(null);Td(l,n.disableBodyScroll&&i);const c=bv(i&&n.visible),u=S.createElement("div",{className:me(`${vs}-body`,n.bodyClassName),style:n.bodyStyle},n.children),d=Gd(n.stopPropagation,Le(n,S.createElement("div",{className:vs,style:{display:i?void 0:"none",pointerEvents:i?void 0:"none"}},n.mask&&S.createElement(Ai,{visible:c,forceRender:n.forceRender,destroyOnClose:n.destroyOnClose,onMaskClick:f=>{var g,y;(g=n.onMaskClick)===null||g===void 0||g.call(n,f),n.closeOnMaskClick&&((y=n.onClose)===null||y===void 0||y.call(n))},style:n.maskStyle,className:me(`${vs}-mask`,n.maskClassName),disableBodyScroll:!1,stopPropagation:n.stopPropagation}),S.createElement("div",{className:`${vs}-wrap`,role:n.role,"aria-label":n["aria-label"]},S.createElement(Dt.div,{style:Object.assign(Object.assign({},s),{pointerEvents:s.opacity.to(f=>f===1?"unset":"none")}),ref:l},n.showCloseButton&&S.createElement("a",{className:me(`${vs}-close`,"adm-plain-anchor"),onClick:()=>{var f;(f=n.onClose)===null||f===void 0||f.call(n)}},n.closeIcon),u)))));return S.createElement(Qd,{active:i,forceRender:n.forceRender,destroyOnClose:n.destroyOnClose},Pi(n.getContainer,d))},P4=e=>{const{action:t}=e;return Le(e.action,S.createElement(p4,{key:t.key,onClick:e.onAction,className:me("adm-dialog-button",{"adm-dialog-button-bold":t.bold}),fill:"none",shape:"rectangular",block:!0,color:t.danger?"danger":"primary",loading:"auto",disabled:t.disabled},t.text))},A4={actions:[],closeOnAction:!1,closeOnMaskClick:!1,getContainer:null},Dv=e=>{const t=ye(A4,e),n=S.createElement(S.Fragment,null,!!t.image&&S.createElement("div",{className:Rt("image-container")},S.createElement(Av,{src:t.image,alt:"dialog header image",width:"100%"})),!!t.header&&S.createElement("div",{className:Rt("header")},S.createElement(uu,null,t.header)),!!t.title&&S.createElement("div",{className:Rt("title")},t.title),S.createElement("div",{className:me(Rt("content"),!t.content&&Rt("content-empty"))},typeof t.content=="string"?S.createElement(uu,null,t.content):t.content),S.createElement("div",{className:Rt("footer")},t.actions.map((r,s)=>{const i=Array.isArray(r)?r:[r];return S.createElement("div",{className:Rt("action-row"),key:s},i.map((a,l)=>S.createElement(P4,{key:a.key,action:a,onAction:()=>bt(void 0,void 0,void 0,function*(){var c,u,d;yield Promise.all([(c=a.onClick)===null||c===void 0?void 0:c.call(a),(u=t.onAction)===null||u===void 0?void 0:u.call(t,a,l)]),t.closeOnAction&&((d=t.onClose)===null||d===void 0||d.call(t))})})))})));return S.createElement(O4,{className:me(Rt(),t.className),style:t.style,afterClose:t.afterClose,afterShow:t.afterShow,onMaskClick:t.closeOnMaskClick?()=>{var r;(r=t.onClose)===null||r===void 0||r.call(t)}:void 0,visible:t.visible,getContainer:t.getContainer,bodyStyle:t.bodyStyle,bodyClassName:me(Rt("body"),t.image&&Rt("with-image"),t.bodyClassName),maskStyle:t.maskStyle,maskClassName:t.maskClassName,stopPropagation:t.stopPropagation,disableBodyScroll:t.disableBodyScroll,destroyOnClose:t.destroyOnClose,forceRender:t.forceRender,role:"dialog","aria-label":t["aria-label"]},n)};function Rt(e=""){return"adm-dialog"+(e&&"-")+e}const fu=new Set;function ef(e){const t=gi(S.createElement(Dv,Object.assign({},e,{afterClose:()=>{var n;fu.delete(t.close),(n=e.afterClose)===null||n===void 0||n.call(e)}})));return fu.add(t.close),t}function I4(e){const t={confirmText:Ed().locale.Dialog.ok},n=ye(t,e);return new Promise(r=>{ef(Object.assign(Object.assign({},n),{closeOnAction:!0,actions:[{key:"confirm",text:n.confirmText}],onAction:n.onConfirm,onClose:()=>{var s;(s=n.onClose)===null||s===void 0||s.call(n),r()}}))})}const L4={confirmText:"确认",cancelText:"取消"};function M4(e){const{locale:t}=Ed(),n=ye(L4,{confirmText:t.common.confirm,cancelText:t.common.cancel},e);return new Promise(r=>{ef(Object.assign(Object.assign({},n),{closeOnAction:!0,onClose:()=>{var s;(s=n.onClose)===null||s===void 0||s.call(n),r(!1)},actions:[[{key:"cancel",text:n.cancelText,onClick:()=>bt(this,void 0,void 0,function*(){var s;yield(s=n.onCancel)===null||s===void 0?void 0:s.call(n),r(!1)})},{key:"confirm",text:n.confirmText,bold:!0,onClick:()=>bt(this,void 0,void 0,function*(){var s;yield(s=n.onConfirm)===null||s===void 0?void 0:s.call(n),r(!0)})}]]}))})}function $4(){fu.forEach(e=>{e()})}const Qr=La(Dv,{show:ef,alert:I4,confirm:M4,clear:$4});var kh;(function(e){e[e.HIGH_SURROGATE_START=55296]="HIGH_SURROGATE_START",e[e.HIGH_SURROGATE_END=56319]="HIGH_SURROGATE_END",e[e.LOW_SURROGATE_START=56320]="LOW_SURROGATE_START",e[e.REGIONAL_INDICATOR_START=127462]="REGIONAL_INDICATOR_START",e[e.REGIONAL_INDICATOR_END=127487]="REGIONAL_INDICATOR_END",e[e.FITZPATRICK_MODIFIER_START=127995]="FITZPATRICK_MODIFIER_START",e[e.FITZPATRICK_MODIFIER_END=127999]="FITZPATRICK_MODIFIER_END",e[e.VARIATION_MODIFIER_START=65024]="VARIATION_MODIFIER_START",e[e.VARIATION_MODIFIER_END=65039]="VARIATION_MODIFIER_END",e[e.DIACRITICAL_MARKS_START=8400]="DIACRITICAL_MARKS_START",e[e.DIACRITICAL_MARKS_END=8447]="DIACRITICAL_MARKS_END",e[e.SUBDIVISION_INDICATOR_START=127988]="SUBDIVISION_INDICATOR_START",e[e.TAGS_START=917504]="TAGS_START",e[e.TAGS_END=917631]="TAGS_END",e[e.ZWJ=8205]="ZWJ"})(kh||(kh={}));const D4=Object.freeze([776,2359,2367,2984,3007,3021,3633,3635,3648,3657,4352,4449,4520]);var jh;function Wl(e){if(typeof e!="string")throw new TypeError("string cannot be undefined or null");const t=[];let n=0,r=0;for(;n<e.length;)r+=F4(n+r,e),K4(e[n+r])&&r++,V4(e[n+r])&&r++,H4(e[n+r])&&r++,Q4(e[n+r])?r++:(t.push(e.substring(n,n+r)),n+=r,r=0);return t}function F4(e,t){const n=t[e];if(!U4(n)||e===t.length-1)return 1;const r=n+t[e+1];let s=t.substring(e+2,e+5);return Nh(r)&&Nh(s)?4:B4(r)&&q4(s)?t.slice(e).indexOf(String.fromCodePoint(917631))+2:W4(s)?4:2}function U4(e){return e&&lr(e[0].charCodeAt(0),55296,56319)}function Nh(e){return lr(tf(e),127462,127487)}function B4(e){return lr(tf(e),127988,127988)}function W4(e){return lr(tf(e),127995,127999)}function V4(e){return typeof e=="string"&&lr(e.charCodeAt(0),65024,65039)}function H4(e){return typeof e=="string"&&lr(e.charCodeAt(0),8400,8447)}function q4(e){const t=e.codePointAt(0);return typeof e=="string"&&typeof t=="number"&&lr(t,917504,917631)}function K4(e){return typeof e=="string"&&D4.includes(e.charCodeAt(0))}function Q4(e){return typeof e=="string"&&e.charCodeAt(0)===8205}function tf(e){return(e.charCodeAt(0)-55296<<10)+(e.charCodeAt(1)-56320)+65536}function lr(e,t,n){return e>=t&&e<=n}(function(e){e[e.unit_1=1]="unit_1",e[e.unit_2=2]="unit_2",e[e.unit_4=4]="unit_4"})(jh||(jh={}));let Sr=null,Ir=null;zi&&(Sr=document.createElement("div"),Sr.className="adm-px-tester",Sr.style.setProperty("--size","10"),document.body.appendChild(Sr),Ir=document.createElement("div"),Ir.className="adm-px-tester",document.body.appendChild(Ir));function pu(e){return Sr===null||Ir===null||Sr.getBoundingClientRect().height===10?e:(Ir.style.setProperty("--size",e.toString()),Ir.getBoundingClientRect().height)}const Fv="adm-grid",G4=e=>{const t={"--columns":e.columns.toString()},{gap:n}=e;return n!==void 0&&(Array.isArray(n)?(t["--gap-horizontal"]=Fn(n[0]),t["--gap-vertical"]=Fn(n[1])):t["--gap"]=Fn(n)),Le(e,S.createElement("div",{className:Fv,style:t},e.children))},Y4=e=>{const t=ye({span:1},e),n={"--item-span":t.span};return Le(t,S.createElement("div",{className:`${Fv}-item`,style:n,onClick:t.onClick},t.children))},X4=La(G4,{Item:Y4}),J4=DN([Cv,EN]),oo=()=>[1,0,0,1,0,0],_h=e=>e[4],Sh=e=>e[5],xs=e=>e[0],ys=(e,t,n)=>Uv([1,0,0,1,t,n],e),Z4=(e,t,n=t)=>Uv([t,0,0,n,0,0],e),e3=(e,[t,n])=>[e[0]*t+e[2]*n+e[4],e[1]*t+e[3]*n+e[5]],Uv=(e,t)=>[e[0]*t[0]+e[2]*t[1],e[1]*t[0]+e[3]*t[1],e[0]*t[2]+e[2]*t[3],e[1]*t[2]+e[3]*t[3],e[0]*t[4]+e[2]*t[5]+e[4],e[1]*t[4]+e[3]*t[5]+e[5]],Vl="adm-image-viewer",Bv=e=>{const{dragLockRef:t,maxZoom:n}=e,r=b.useRef([]),s=b.useRef(null),i=b.useRef(null),[{matrix:a},l]=ar(()=>({matrix:oo(),config:{tension:200}})),c=Gc(s),u=Gc(i),d=b.useRef(!1),f=h=>{if(!c||!u)return{x:{position:0,minX:0,maxX:0},y:{position:0,minY:0,maxY:0}};const w=-c.width/2,k=-c.height/2,v=-u.width/2,x=-u.height/2,m=xs(h),p=m*u.width,j=m*u.height,N=w-(p-c.width),_=w,C=k-(j-c.height),I=k,[z,B]=e3(h,[v,x]);return{x:{position:z,minX:N,maxX:_},y:{position:B,minY:C,maxY:I}}},g=(h,w,k,v=0)=>[h<=w-v,h>=k+v],y=(h,w,k=!1)=>{if(!c||!u)return h;const v=xs(h),x=v*u.width,m=v*u.height,{x:{position:p,minX:j,maxX:N},y:{position:_,minY:C,maxY:I}}=f(h);if(w==="translate"){let z=p,B=_;return x>c.width?z=k?qt(p,j,N):du(p,j,N,v*50):z=-x/2,m>c.height?B=k?qt(_,C,I):du(_,C,I,v*50):B=-m/2,ys(h,z-p,B-_)}if(w==="scale"&&k){const[z,B]=[x>c.width?qt(p,j,N):-x/2,m>c.height?qt(_,C,I):-m/2];return ys(h,z-p,B-_)}return h};return J4({onDrag:h=>{var w;if(h.first){const{x:{position:v,minX:x,maxX:m}}=f(a.get());r.current=g(v,x,m);return}if(h.pinching)return h.cancel();if(h.tap&&h.elapsedTime>0&&h.elapsedTime<1e3){(w=e.onTap)===null||w===void 0||w.call(e);return}const k=xs(a.get());if(t&&(t.current=k!==1),!d.current&&k<=1)l.start({matrix:oo()});else{const v=a.get(),x=[h.offset[0]-_h(v),h.offset[1]-Sh(v)],m=ys(v,...h.last?[x[0]+h.velocity[0]*h.direction[0]*200,x[1]+h.velocity[1]*h.direction[1]*200]:x);l.start({matrix:y(m,"translate",h.last),immediate:!h.last});const{x:{position:p,minX:j,maxX:N}}=f(m);h.last&&r.current.some(_=>_)&&g(p,j,N).some(_=>_)&&(t&&(t.current=!1),l.start({matrix:oo()}))}},onPinch:h=>{var w;d.current=!h.last;const[k]=h.offset;if(k<0)return;let v;n==="auto"?v=c&&u?Math.max(c.height/u.height,c.width/u.width):1:v=n;const x=h.last?qt(k,1,v):k;if((w=e.onZoomChange)===null||w===void 0||w.call(e,x),h.last&&x<=1)l.start({matrix:oo()}),t&&(t.current=!1);else{if(!c)return;const m=a.get(),p=xs(m),j=h.origin[0]-c.width/2,N=h.origin[1]-c.height/2;let _=ys(m,-j,-N);_=Z4(_,x/p),_=ys(_,j,N),l.start({matrix:y(_,"scale",h.last),immediate:!h.last}),t&&(t.current=!0)}}},{target:s,drag:{from:()=>[_h(a.get()),Sh(a.get())],pointer:{touch:!0}},pinch:{from:()=>[xs(a.get()),0],pointer:{touch:!0}}}),S.createElement("div",{className:`${Vl}-slide`},S.createElement("div",{className:`${Vl}-control`,ref:s},S.createElement(Dt.div,{className:`${Vl}-image-wrapper`,style:{matrix:a}},S.createElement("img",{ref:i,src:e.image,draggable:!1,alt:e.image}))))},Hl="adm-image-viewer",t3=b.forwardRef((e,t)=>{const n=window.innerWidth+pu(16),[{x:r},s]=ar(()=>({x:e.defaultIndex*n,config:{tension:250,clamp:!0}})),i=e.images.length;function a(u,d=!1){var f;const g=qt(u,0,i-1);(f=e.onIndexChange)===null||f===void 0||f.call(e,g),s.start({x:g*n,immediate:d})}b.useImperativeHandle(t,()=>({swipeTo:a}));const l=b.useRef(!1),c=Jd(u=>{if(l.current)return;const[d]=u.offset;if(u.last){const f=Math.floor(d/n),g=f+1,y=Math.min(u.velocity[0]*2e3,n)*u.direction[0];a(qt(Math.round((d+y)/n),f,g))}else s.start({x:d,immediate:!0})},{transform:([u,d])=>[-u,d],from:()=>[r.get(),0],bounds:()=>({left:0,right:(i-1)*n}),rubberband:!0,axis:"x",pointer:{touch:!0}});return S.createElement("div",Object.assign({className:`${Hl}-slides`},c()),S.createElement(Dt.div,{className:`${Hl}-indicator`},r.to(u=>`${qt(Math.round(u/n),0,i-1)+1} / ${i}`)),S.createElement(Dt.div,{className:`${Hl}-slides-inner`,style:{x:r.to(u=>-u)}},e.images.map((u,d)=>S.createElement(Bv,{key:d,image:u,onTap:e.onTap,maxZoom:e.maxZoom,onZoomChange:f=>{if(f!==1){const g=Math.round(r.get()/n);s.start({x:g*n})}},dragLockRef:l}))))}),ma="adm-image-viewer",Wv={maxZoom:3,getContainer:null,visible:!1},Vv=e=>{var t,n,r;const s=ye(Wv,e),i=S.createElement(Ai,{visible:s.visible,disableBodyScroll:!1,opacity:"thick",afterClose:s.afterClose,destroyOnClose:!0,className:(t=s==null?void 0:s.classNames)===null||t===void 0?void 0:t.mask},S.createElement("div",{className:me(`${ma}-content`,(n=s==null?void 0:s.classNames)===null||n===void 0?void 0:n.body)},s.image&&S.createElement(Bv,{image:s.image,onTap:s.onClose,maxZoom:s.maxZoom})),s.image&&S.createElement("div",{className:`${ma}-footer`},(r=s.renderFooter)===null||r===void 0?void 0:r.call(s,s.image),S.createElement(Tv,{position:"bottom"})));return Pi(s.getContainer,i)},n3=Object.assign(Object.assign({},Wv),{defaultIndex:0}),Hv=b.forwardRef((e,t)=>{var n,r,s;const i=ye(n3,e),[a,l]=b.useState(i.defaultIndex),c=b.useRef(null);b.useImperativeHandle(t,()=>({swipeTo:(f,g)=>{var y;l(f),(y=c.current)===null||y===void 0||y.swipeTo(f,g)}}));const u=b.useCallback(f=>{var g;f!==a&&(l(f),(g=i.onIndexChange)===null||g===void 0||g.call(i,f))},[i.onIndexChange,a]),d=S.createElement(Ai,{visible:i.visible,disableBodyScroll:!1,opacity:"thick",afterClose:i.afterClose,destroyOnClose:!0,className:(n=i==null?void 0:i.classNames)===null||n===void 0?void 0:n.mask},S.createElement("div",{className:me(`${ma}-content`,(r=i==null?void 0:i.classNames)===null||r===void 0?void 0:r.body)},i.images&&S.createElement(t3,{ref:c,defaultIndex:a,onIndexChange:u,images:i.images,onTap:i.onClose,maxZoom:i.maxZoom})),i.images&&S.createElement("div",{className:`${ma}-footer`},(s=i.renderFooter)===null||s===void 0?void 0:s.call(i,i.images[a],a),S.createElement(Tv,{position:"bottom"})));return Pi(i.getContainer,d)}),Gr=new Set;function r3(e){nf();const t=gi(S.createElement(Vv,Object.assign({},e,{afterClose:()=>{var n;Gr.delete(t),(n=e.afterClose)===null||n===void 0||n.call(e)}})));return Gr.add(t),t}function s3(e){nf();const t=gi(S.createElement(Hv,Object.assign({},e,{afterClose:()=>{var n;Gr.delete(t),(n=e.afterClose)===null||n===void 0||n.call(e)}})));return Gr.add(t),t}function nf(){Gr.forEach(e=>{e.close()}),Gr.clear()}const i3=La(Hv,{show:s3}),o3=La(Vv,{Multi:i3,show:r3,clear:nf}),On="adm-image-uploader",Eh=e=>{const{locale:t}=es(),{url:n,file:r,deletable:s,deleteIcon:i,onDelete:a,imageFit:l}=e,c=b.useMemo(()=>n||(r?URL.createObjectURL(r):""),[n,r]);b.useEffect(()=>()=>{r&&URL.revokeObjectURL(c)},[c,r]);function u(){return e.status==="pending"&&S.createElement("div",{className:`${On}-cell-mask`},S.createElement("span",{className:`${On}-cell-loading`},S.createElement($v,{color:"white"}),S.createElement("span",{className:`${On}-cell-mask-message`},t.ImageUploader.uploading)))}function d(){return s&&S.createElement("span",{className:`${On}-cell-delete`,onClick:a},i)}return S.createElement("div",{className:me(`${On}-cell`,e.status==="fail"&&`${On}-cell-fail`)},S.createElement(Av,{className:`${On}-cell-image`,src:c,fit:l,onClick:e.onClick}),u(),d())},Pn="adm-space",a3={direction:"horizontal"},l3=e=>{const t=ye(a3,e),{direction:n,onClick:r}=t;return Le(t,S.createElement("div",{className:me(Pn,{[`${Pn}-wrap`]:t.wrap,[`${Pn}-block`]:t.block,[`${Pn}-${n}`]:!0,[`${Pn}-align-${t.align}`]:!!t.align,[`${Pn}-justify-${t.justify}`]:!!t.justify}),onClick:r},S.Children.map(t.children,s=>s!=null&&S.createElement("div",{className:`${Pn}-item`},s))))},zt="adm-image-uploader",c3={disableUpload:!1,deletable:!0,deleteIcon:S.createElement(Yd,{className:`${zt}-cell-delete-icon`}),showUpload:!0,multiple:!1,maxCount:0,defaultValue:[],accept:"image/*",preview:!0,showFailed:!0,imageFit:"cover"},u3=b.forwardRef((e,t)=>{const{locale:n}=es(),r=ye(c3,e),{columns:s}=r,[i,a]=Iv(r),[l,c]=b.useState([]),u=b.useRef(null),d=Gc(u),f=b.useRef(null),[g,y]=b.useState(80),h=b.useRef(null);Yt(()=>{const P=f.current;if(s&&d&&P){const V=d.width,de=h4(window.getComputedStyle(P).getPropertyValue("height"));y((V-de*(s-1))/s)}},[d==null?void 0:d.width]);const w={"--cell-size":g+"px"};Yt(()=>{c(P=>P.filter(V=>V.url===void 0?!0:!i.some(de=>de.url===V.url)))},[i]),Yt(()=>{var P;(P=r.onUploadQueueChange)===null||P===void 0||P.call(r,l.map(V=>({id:V.id,status:V.status})))},[l]);const k=b.useRef(0),{maxCount:v,onPreview:x,renderItem:m}=r;function p(P,V){return bt(this,void 0,void 0,function*(){const{beforeUpload:de}=r;let fe=P;return fe=yield de==null?void 0:de(P,V),fe})}function j(P){return r.showFailed?P:P.filter(V=>V.status!=="fail")}function N(P){var V;return bt(this,void 0,void 0,function*(){P.persist();const{files:de}=P.target;if(!de)return;let fe=[].slice.call(de);if(P.target.value="",r.beforeUpload){const $=fe.map(F=>p(F,fe));yield Promise.all($).then(F=>{fe=F.filter(Boolean)})}if(fe.length===0)return;if(v>0){const $=i.length+fe.length-v;$>0&&(fe=fe.slice(0,fe.length-$),(V=r.onCountExceed)===null||V===void 0||V.call(r,$))}const Ut=fe.map($=>({id:k.current++,status:"pending",file:$}));c($=>[...j($),...Ut]);const A=[];yield Promise.all(Ut.map(($,F)=>bt(this,void 0,void 0,function*(){try{const Y=yield r.upload($.file);A[F]=Y,c(oe=>oe.map(nt=>nt.id===$.id?Object.assign(Object.assign({},nt),{status:"success",url:Y.url}):nt))}catch(Y){throw c(oe=>oe.map(nt=>nt.id===$.id?Object.assign(Object.assign({},nt),{status:"fail"}):nt)),Y}}))).catch($=>console.error($)),a($=>$.concat(A))})}const _=b.useRef(null);function C(P){_.current=o3.Multi.show({images:i.map(V=>V.url),defaultIndex:P,onClose:()=>{_.current=null}})}Cd(()=>{var P;(P=_.current)===null||P===void 0||P.close()});const I=j(l),z=r.showUpload&&(v===0||i.length+I.length<v),B=()=>i.map((P,V)=>{var de,fe;const Ut=S.createElement(Eh,{key:(de=P.key)!==null&&de!==void 0?de:V,url:(fe=P.thumbnailUrl)!==null&&fe!==void 0?fe:P.url,deletable:r.deletable,deleteIcon:r.deleteIcon,imageFit:r.imageFit,onClick:()=>{r.preview&&C(V),x&&x(V,P)},onDelete:()=>bt(void 0,void 0,void 0,function*(){var A;(yield(A=r.onDelete)===null||A===void 0?void 0:A.call(r,P))!==!1&&a(i.filter((F,Y)=>Y!==V))})});return m?m(Ut,P,i):Ut}),O=S.createElement(S.Fragment,null,B(),l.map(P=>!r.showFailed&&P.status==="fail"?null:S.createElement(Eh,{key:P.id,file:P.file,deletable:P.status!=="pending",deleteIcon:r.deleteIcon,status:P.status,imageFit:r.imageFit,onDelete:()=>{c(l.filter(V=>V.id!==P.id))}})),S.createElement("div",{className:`${zt}-upload-button-wrap`,style:z?void 0:{display:"none"}},r.children||S.createElement("span",{className:`${zt}-cell ${zt}-upload-button`,role:"button","aria-label":n.ImageUploader.upload},S.createElement("span",{className:`${zt}-upload-button-icon`},S.createElement(Dj,null))),!r.disableUpload&&S.createElement("input",{"aria-label":n.ImageUploader.upload,ref:h,capture:r.capture,accept:r.accept,multiple:r.multiple,type:"file",className:`${zt}-input`,onChange:N})));return b.useImperativeHandle(t,()=>({get nativeElement(){return h.current}})),Le(r,S.createElement("div",{className:zt,ref:u},s?S.createElement(X4,{className:`${zt}-grid`,columns:s,style:w},S.createElement("div",{className:`${zt}-gap-measure`,ref:f}),O.props.children):S.createElement(l3,{className:`${zt}-space`,wrap:!0,block:!0},O.props.children)))});function d3({onEnterPress:e,onKeyDown:t,nativeInputRef:n,enterKeyHint:r}){const s=i=>{e&&(i.code==="Enter"||i.keyCode===13)&&e(i),t==null||t(i)};return Yt(()=>{const i=n.current;if(!(!r||!i))return i.setAttribute("enterkeyhint",r),()=>{i.removeAttribute("enterkeyhint")}},[r]),s}const f3=e=>new Promise(t=>setTimeout(t,e)),ao="adm-pull-to-refresh",p3={pullingText:"下拉刷新",canReleaseText:"释放立即刷新",refreshingText:"加载中...",completeText:"刷新成功",completeDelay:500,disabled:!1,onRefresh:()=>{}},Ft=e=>{var t,n;const{locale:r}=es(),s=ye(p3,{refreshingText:`${r.common.loading}...`,pullingText:r.PullToRefresh.pulling,canReleaseText:r.PullToRefresh.canRelease,completeText:r.PullToRefresh.complete},e),i=(t=s.headHeight)!==null&&t!==void 0?t:pu(40),a=(n=s.threshold)!==null&&n!==void 0?n:pu(60),[l,c]=b.useState("pulling"),[u,d]=ar(()=>({from:{height:0},config:{tension:300,friction:30,round:!0,clamp:!0}})),f=b.useRef(null),g=b.useRef(!1);b.useEffect(()=>{var k;(k=f.current)===null||k===void 0||k.addEventListener("touchmove",()=>{})},[]);const y=()=>new Promise(k=>{d.start({to:{height:0},onResolve(){c("pulling"),k()}})});function h(){return bt(this,void 0,void 0,function*(){d.start({height:i}),c("refreshing");try{yield s.onRefresh(),c("complete")}catch(k){throw y(),k}s.completeDelay>0&&(yield f3(s.completeDelay)),y()})}Jd(k=>{if(l==="refreshing"||l==="complete")return;const{event:v}=k;if(k.last){g.current=!1,l==="canRelease"?h():d.start({height:0});return}const[,x]=k.movement,m=Math.ceil(x);if(k.first&&m>0){let C=function(I){return"scrollTop"in I?I.scrollTop:I.scrollY};var j=C;const N=k.event.target;if(!N||!(N instanceof Element))return;let _=Yc(N);for(;;){if(!_||C(_)>0)return;if(_ instanceof Window)break;_=Yc(_.parentNode)}g.current=!0}if(!g.current)return;v.cancelable&&v.preventDefault(),v.stopPropagation();const p=Math.max(du(m,0,0,i*5,.5),0);d.start({height:p}),c(p>a?"canRelease":"pulling")},{pointer:{touch:!0},axis:"y",target:f,enabled:!s.disabled,eventOptions:ia?{passive:!1}:void 0});const w=()=>{var k;if(s.renderText)return(k=s.renderText)===null||k===void 0?void 0:k.call(s,l);if(l==="pulling")return s.pullingText;if(l==="canRelease")return s.canReleaseText;if(l==="refreshing")return s.refreshingText;if(l==="complete")return s.completeText};return S.createElement(Dt.div,{ref:f,className:ao},S.createElement(Dt.div,{style:u,className:`${ao}-head`},S.createElement("div",{className:`${ao}-head-content`,style:{height:i}},w())),S.createElement("div",{className:`${ao}-content`},s.children))},bs="adm-text-area",qv={rows:2,showCount:!1,autoSize:!1,defaultValue:""},Kv=b.forwardRef((e,t)=>{const n=ye(qv,e),{autoSize:r,showCount:s,maxLength:i}=n,[a,l]=Iv(Object.assign(Object.assign({},n),{value:n.value===null?"":n.value}));n.value;const c=b.useRef(null),u=b.useRef("auto"),d=b.useRef(null),f=d3({onEnterPress:n.onEnterPress,onKeyDown:n.onKeyDown,nativeInputRef:c,enterKeyHint:n.enterKeyHint});b.useImperativeHandle(t,()=>({clear:()=>{l("")},focus:()=>{var k;(k=c.current)===null||k===void 0||k.focus()},blur:()=>{var k;(k=c.current)===null||k===void 0||k.blur()},get nativeElement(){return c.current}})),Yt(()=>{if(!r)return;const k=c.current,v=d.current;if(!k||(k.style.height=u.current,!v))return;let x=v.scrollHeight;if(typeof r=="object"){const m=window.getComputedStyle(k),p=parseFloat(m.lineHeight);r.minRows&&(x=Math.max(x,r.minRows*p)),r.maxRows&&(x=Math.min(x,r.maxRows*p))}u.current=`${x}px`,k.style.height=`${x}px`},[a,r]);const g=b.useRef(!1);let y;const h=Wl(a).length;typeof s=="function"?y=s(h,i):s&&(y=S.createElement("div",{className:`${bs}-count`},i===void 0?h:h+"/"+i));let w=n.rows;return typeof r=="object"&&(r.maxRows&&w>r.maxRows&&(w=r.maxRows),r.minRows&&w<r.minRows&&(w=r.minRows)),Le(n,S.createElement("div",{className:bs},S.createElement("textarea",{ref:c,className:`${bs}-element`,rows:w,value:a,placeholder:n.placeholder,onChange:k=>{let v=k.target.value;i&&!g.current&&(v=Wl(v).slice(0,i).join("")),l(v)},id:n.id,onCompositionStart:k=>{var v;g.current=!0,(v=n.onCompositionStart)===null||v===void 0||v.call(n,k)},onCompositionEnd:k=>{var v;if(g.current=!1,i){const x=k.target.value;l(Wl(x).slice(0,i).join(""))}(v=n.onCompositionEnd)===null||v===void 0||v.call(n,k)},autoComplete:n.autoComplete,autoFocus:n.autoFocus,disabled:n.disabled,readOnly:n.readOnly,name:n.name,onFocus:n.onFocus,onBlur:n.onBlur,onClick:n.onClick,onKeyDown:f}),y,r&&S.createElement("textarea",{ref:d,className:`${bs}-element ${bs}-element-hidden`,value:a,rows:w,"aria-hidden":!0,readOnly:!0})))});Kv.defaultProps=qv;const Bt="adm-toast",h3={maskClickable:!0,stopPropagation:["click"]},m3=e=>{const t=ye(h3,e),{maskClickable:n,content:r,icon:s,position:i}=t,a=b.useMemo(()=>{if(s==null)return null;switch(s){case"success":return S.createElement(Fj,{className:`${Bt}-icon-success`});case"fail":return S.createElement(Yd,{className:`${Bt}-icon-fail`});case"loading":return S.createElement($v,{color:"white",className:`${Bt}-loading`});default:return s}},[s]),l=b.useMemo(()=>{switch(i){case"top":return"20%";case"bottom":return"80%";default:return"50%"}},[i]);return S.createElement(Ai,{visible:t.visible,destroyOnClose:!0,opacity:0,disableBodyScroll:!n,getContainer:t.getContainer,afterClose:t.afterClose,style:Object.assign({pointerEvents:n?"none":"auto"},t.maskStyle),className:me(`${Bt}-mask`,t.maskClassName),stopPropagation:t.stopPropagation},S.createElement("div",{className:me(`${Bt}-wrap`)},S.createElement("div",{style:{top:l},className:me(`${Bt}-main`,s?`${Bt}-main-icon`:`${Bt}-main-text`)},a&&S.createElement("div",{className:`${Bt}-icon`},a),S.createElement(uu,null,r))))};let Ke=null,ql=null;const So={duration:2e3,position:"center",maskClickable:!0},g3=e=>S.createElement(m3,Object.assign({},e));function v3(e){var t;const n=ye(So,typeof e=="string"?{content:e}:e),r=S.createElement(g3,Object.assign({},n,{onClose:()=>{Ke=null}}));return Ke?!((t=Ke.isRendered)===null||t===void 0)&&t.call(Ke)?Ke.replace(r):(Ke.close(),Ke=gi(r)):Ke=gi(r),ql&&window.clearTimeout(ql),n.duration!==0&&(ql=window.setTimeout(()=>{Qv()},n.duration)),Ke}function Qv(){Ke==null||Ke.close(),Ke=null}function x3(e){e.duration!==void 0&&(So.duration=e.duration),e.position!==void 0&&(So.position=e.position),e.maskClickable!==void 0&&(So.maskClickable=e.maskClickable)}const D={show:v3,clear:Qv,config:x3};function Gv(e,t){return function(){return e.apply(t,arguments)}}const{toString:y3}=Object.prototype,{getPrototypeOf:rf}=Object,Qa=(e=>t=>{const n=y3.call(t);return e[n]||(e[n]=n.slice(8,-1).toLowerCase())})(Object.create(null)),Et=e=>(e=e.toLowerCase(),t=>Qa(t)===e),Ga=e=>t=>typeof t===e,{isArray:rs}=Array,vi=Ga("undefined");function b3(e){return e!==null&&!vi(e)&&e.constructor!==null&&!vi(e.constructor)&&Je(e.constructor.isBuffer)&&e.constructor.isBuffer(e)}const Yv=Et("ArrayBuffer");function w3(e){let t;return typeof ArrayBuffer<"u"&&ArrayBuffer.isView?t=ArrayBuffer.isView(e):t=e&&e.buffer&&Yv(e.buffer),t}const k3=Ga("string"),Je=Ga("function"),Xv=Ga("number"),Ya=e=>e!==null&&typeof e=="object",j3=e=>e===!0||e===!1,Eo=e=>{if(Qa(e)!=="object")return!1;const t=rf(e);return(t===null||t===Object.prototype||Object.getPrototypeOf(t)===null)&&!(Symbol.toStringTag in e)&&!(Symbol.iterator in e)},N3=Et("Date"),_3=Et("File"),S3=Et("Blob"),E3=Et("FileList"),C3=e=>Ya(e)&&Je(e.pipe),R3=e=>{let t;return e&&(typeof FormData=="function"&&e instanceof FormData||Je(e.append)&&((t=Qa(e))==="formdata"||t==="object"&&Je(e.toString)&&e.toString()==="[object FormData]"))},z3=Et("URLSearchParams"),[T3,O3,P3,A3]=["ReadableStream","Request","Response","Headers"].map(Et),I3=e=>e.trim?e.trim():e.replace(/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,"");function Mi(e,t,{allOwnKeys:n=!1}={}){if(e===null||typeof e>"u")return;let r,s;if(typeof e!="object"&&(e=[e]),rs(e))for(r=0,s=e.length;r<s;r++)t.call(null,e[r],r,e);else{const i=n?Object.getOwnPropertyNames(e):Object.keys(e),a=i.length;let l;for(r=0;r<a;r++)l=i[r],t.call(null,e[l],l,e)}}function Jv(e,t){t=t.toLowerCase();const n=Object.keys(e);let r=n.length,s;for(;r-- >0;)if(s=n[r],t===s.toLowerCase())return s;return null}const Un=typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:global,Zv=e=>!vi(e)&&e!==Un;function hu(){const{caseless:e}=Zv(this)&&this||{},t={},n=(r,s)=>{const i=e&&Jv(t,s)||s;Eo(t[i])&&Eo(r)?t[i]=hu(t[i],r):Eo(r)?t[i]=hu({},r):rs(r)?t[i]=r.slice():t[i]=r};for(let r=0,s=arguments.length;r<s;r++)arguments[r]&&Mi(arguments[r],n);return t}const L3=(e,t,n,{allOwnKeys:r}={})=>(Mi(t,(s,i)=>{n&&Je(s)?e[i]=Gv(s,n):e[i]=s},{allOwnKeys:r}),e),M3=e=>(e.charCodeAt(0)===65279&&(e=e.slice(1)),e),$3=(e,t,n,r)=>{e.prototype=Object.create(t.prototype,r),e.prototype.constructor=e,Object.defineProperty(e,"super",{value:t.prototype}),n&&Object.assign(e.prototype,n)},D3=(e,t,n,r)=>{let s,i,a;const l={};if(t=t||{},e==null)return t;do{for(s=Object.getOwnPropertyNames(e),i=s.length;i-- >0;)a=s[i],(!r||r(a,e,t))&&!l[a]&&(t[a]=e[a],l[a]=!0);e=n!==!1&&rf(e)}while(e&&(!n||n(e,t))&&e!==Object.prototype);return t},F3=(e,t,n)=>{e=String(e),(n===void 0||n>e.length)&&(n=e.length),n-=t.length;const r=e.indexOf(t,n);return r!==-1&&r===n},U3=e=>{if(!e)return null;if(rs(e))return e;let t=e.length;if(!Xv(t))return null;const n=new Array(t);for(;t-- >0;)n[t]=e[t];return n},B3=(e=>t=>e&&t instanceof e)(typeof Uint8Array<"u"&&rf(Uint8Array)),W3=(e,t)=>{const r=(e&&e[Symbol.iterator]).call(e);let s;for(;(s=r.next())&&!s.done;){const i=s.value;t.call(e,i[0],i[1])}},V3=(e,t)=>{let n;const r=[];for(;(n=e.exec(t))!==null;)r.push(n);return r},H3=Et("HTMLFormElement"),q3=e=>e.toLowerCase().replace(/[-_\s]([a-z\d])(\w*)/g,function(n,r,s){return r.toUpperCase()+s}),Ch=(({hasOwnProperty:e})=>(t,n)=>e.call(t,n))(Object.prototype),K3=Et("RegExp"),ex=(e,t)=>{const n=Object.getOwnPropertyDescriptors(e),r={};Mi(n,(s,i)=>{let a;(a=t(s,i,e))!==!1&&(r[i]=a||s)}),Object.defineProperties(e,r)},Q3=e=>{ex(e,(t,n)=>{if(Je(e)&&["arguments","caller","callee"].indexOf(n)!==-1)return!1;const r=e[n];if(Je(r)){if(t.enumerable=!1,"writable"in t){t.writable=!1;return}t.set||(t.set=()=>{throw Error("Can not rewrite read-only method '"+n+"'")})}})},G3=(e,t)=>{const n={},r=s=>{s.forEach(i=>{n[i]=!0})};return rs(e)?r(e):r(String(e).split(t)),n},Y3=()=>{},X3=(e,t)=>e!=null&&Number.isFinite(e=+e)?e:t,Kl="abcdefghijklmnopqrstuvwxyz",Rh="0123456789",tx={DIGIT:Rh,ALPHA:Kl,ALPHA_DIGIT:Kl+Kl.toUpperCase()+Rh},J3=(e=16,t=tx.ALPHA_DIGIT)=>{let n="";const{length:r}=t;for(;e--;)n+=t[Math.random()*r|0];return n};function Z3(e){return!!(e&&Je(e.append)&&e[Symbol.toStringTag]==="FormData"&&e[Symbol.iterator])}const e_=e=>{const t=new Array(10),n=(r,s)=>{if(Ya(r)){if(t.indexOf(r)>=0)return;if(!("toJSON"in r)){t[s]=r;const i=rs(r)?[]:{};return Mi(r,(a,l)=>{const c=n(a,s+1);!vi(c)&&(i[l]=c)}),t[s]=void 0,i}}return r};return n(e,0)},t_=Et("AsyncFunction"),n_=e=>e&&(Ya(e)||Je(e))&&Je(e.then)&&Je(e.catch),nx=((e,t)=>e?setImmediate:t?((n,r)=>(Un.addEventListener("message",({source:s,data:i})=>{s===Un&&i===n&&r.length&&r.shift()()},!1),s=>{r.push(s),Un.postMessage(n,"*")}))(`axios@${Math.random()}`,[]):n=>setTimeout(n))(typeof setImmediate=="function",Je(Un.postMessage)),r_=typeof queueMicrotask<"u"?queueMicrotask.bind(Un):typeof process<"u"&&process.nextTick||nx,E={isArray:rs,isArrayBuffer:Yv,isBuffer:b3,isFormData:R3,isArrayBufferView:w3,isString:k3,isNumber:Xv,isBoolean:j3,isObject:Ya,isPlainObject:Eo,isReadableStream:T3,isRequest:O3,isResponse:P3,isHeaders:A3,isUndefined:vi,isDate:N3,isFile:_3,isBlob:S3,isRegExp:K3,isFunction:Je,isStream:C3,isURLSearchParams:z3,isTypedArray:B3,isFileList:E3,forEach:Mi,merge:hu,extend:L3,trim:I3,stripBOM:M3,inherits:$3,toFlatObject:D3,kindOf:Qa,kindOfTest:Et,endsWith:F3,toArray:U3,forEachEntry:W3,matchAll:V3,isHTMLForm:H3,hasOwnProperty:Ch,hasOwnProp:Ch,reduceDescriptors:ex,freezeMethods:Q3,toObjectSet:G3,toCamelCase:q3,noop:Y3,toFiniteNumber:X3,findKey:Jv,global:Un,isContextDefined:Zv,ALPHABET:tx,generateString:J3,isSpecCompliantForm:Z3,toJSONObject:e_,isAsyncFn:t_,isThenable:n_,setImmediate:nx,asap:r_};function W(e,t,n,r,s){Error.call(this),Error.captureStackTrace?Error.captureStackTrace(this,this.constructor):this.stack=new Error().stack,this.message=e,this.name="AxiosError",t&&(this.code=t),n&&(this.config=n),r&&(this.request=r),s&&(this.response=s,this.status=s.status?s.status:null)}E.inherits(W,Error,{toJSON:function(){return{message:this.message,name:this.name,description:this.description,number:this.number,fileName:this.fileName,lineNumber:this.lineNumber,columnNumber:this.columnNumber,stack:this.stack,config:E.toJSONObject(this.config),code:this.code,status:this.status}}});const rx=W.prototype,sx={};["ERR_BAD_OPTION_VALUE","ERR_BAD_OPTION","ECONNABORTED","ETIMEDOUT","ERR_NETWORK","ERR_FR_TOO_MANY_REDIRECTS","ERR_DEPRECATED","ERR_BAD_RESPONSE","ERR_BAD_REQUEST","ERR_CANCELED","ERR_NOT_SUPPORT","ERR_INVALID_URL"].forEach(e=>{sx[e]={value:e}});Object.defineProperties(W,sx);Object.defineProperty(rx,"isAxiosError",{value:!0});W.from=(e,t,n,r,s,i)=>{const a=Object.create(rx);return E.toFlatObject(e,a,function(c){return c!==Error.prototype},l=>l!=="isAxiosError"),W.call(a,e.message,t,n,r,s),a.cause=e,a.name=e.name,i&&Object.assign(a,i),a};const s_=null;function mu(e){return E.isPlainObject(e)||E.isArray(e)}function ix(e){return E.endsWith(e,"[]")?e.slice(0,-2):e}function zh(e,t,n){return e?e.concat(t).map(function(s,i){return s=ix(s),!n&&i?"["+s+"]":s}).join(n?".":""):t}function i_(e){return E.isArray(e)&&!e.some(mu)}const o_=E.toFlatObject(E,{},null,function(t){return/^is[A-Z]/.test(t)});function Xa(e,t,n){if(!E.isObject(e))throw new TypeError("target must be an object");t=t||new FormData,n=E.toFlatObject(n,{metaTokens:!0,dots:!1,indexes:!1},!1,function(w,k){return!E.isUndefined(k[w])});const r=n.metaTokens,s=n.visitor||d,i=n.dots,a=n.indexes,c=(n.Blob||typeof Blob<"u"&&Blob)&&E.isSpecCompliantForm(t);if(!E.isFunction(s))throw new TypeError("visitor must be a function");function u(h){if(h===null)return"";if(E.isDate(h))return h.toISOString();if(!c&&E.isBlob(h))throw new W("Blob is not supported. Use a Buffer instead.");return E.isArrayBuffer(h)||E.isTypedArray(h)?c&&typeof Blob=="function"?new Blob([h]):Buffer.from(h):h}function d(h,w,k){let v=h;if(h&&!k&&typeof h=="object"){if(E.endsWith(w,"{}"))w=r?w:w.slice(0,-2),h=JSON.stringify(h);else if(E.isArray(h)&&i_(h)||(E.isFileList(h)||E.endsWith(w,"[]"))&&(v=E.toArray(h)))return w=ix(w),v.forEach(function(m,p){!(E.isUndefined(m)||m===null)&&t.append(a===!0?zh([w],p,i):a===null?w:w+"[]",u(m))}),!1}return mu(h)?!0:(t.append(zh(k,w,i),u(h)),!1)}const f=[],g=Object.assign(o_,{defaultVisitor:d,convertValue:u,isVisitable:mu});function y(h,w){if(!E.isUndefined(h)){if(f.indexOf(h)!==-1)throw Error("Circular reference detected in "+w.join("."));f.push(h),E.forEach(h,function(v,x){(!(E.isUndefined(v)||v===null)&&s.call(t,v,E.isString(x)?x.trim():x,w,g))===!0&&y(v,w?w.concat(x):[x])}),f.pop()}}if(!E.isObject(e))throw new TypeError("data must be an object");return y(e),t}function Th(e){const t={"!":"%21","'":"%27","(":"%28",")":"%29","~":"%7E","%20":"+","%00":"\0"};return encodeURIComponent(e).replace(/[!'()~]|%20|%00/g,function(r){return t[r]})}function sf(e,t){this._pairs=[],e&&Xa(e,this,t)}const ox=sf.prototype;ox.append=function(t,n){this._pairs.push([t,n])};ox.toString=function(t){const n=t?function(r){return t.call(this,r,Th)}:Th;return this._pairs.map(function(s){return n(s[0])+"="+n(s[1])},"").join("&")};function a_(e){return encodeURIComponent(e).replace(/%3A/gi,":").replace(/%24/g,"$").replace(/%2C/gi,",").replace(/%20/g,"+").replace(/%5B/gi,"[").replace(/%5D/gi,"]")}function ax(e,t,n){if(!t)return e;const r=n&&n.encode||a_,s=n&&n.serialize;let i;if(s?i=s(t,n):i=E.isURLSearchParams(t)?t.toString():new sf(t,n).toString(r),i){const a=e.indexOf("#");a!==-1&&(e=e.slice(0,a)),e+=(e.indexOf("?")===-1?"?":"&")+i}return e}class Oh{constructor(){this.handlers=[]}use(t,n,r){return this.handlers.push({fulfilled:t,rejected:n,synchronous:r?r.synchronous:!1,runWhen:r?r.runWhen:null}),this.handlers.length-1}eject(t){this.handlers[t]&&(this.handlers[t]=null)}clear(){this.handlers&&(this.handlers=[])}forEach(t){E.forEach(this.handlers,function(r){r!==null&&t(r)})}}const lx={silentJSONParsing:!0,forcedJSONParsing:!0,clarifyTimeoutError:!1},l_=typeof URLSearchParams<"u"?URLSearchParams:sf,c_=typeof FormData<"u"?FormData:null,u_=typeof Blob<"u"?Blob:null,d_={isBrowser:!0,classes:{URLSearchParams:l_,FormData:c_,Blob:u_},protocols:["http","https","file","blob","url","data"]},of=typeof window<"u"&&typeof document<"u",gu=typeof navigator=="object"&&navigator||void 0,f_=of&&(!gu||["ReactNative","NativeScript","NS"].indexOf(gu.product)<0),p_=typeof WorkerGlobalScope<"u"&&self instanceof WorkerGlobalScope&&typeof self.importScripts=="function",h_=of&&window.location.href||"http://localhost",m_=Object.freeze(Object.defineProperty({__proto__:null,hasBrowserEnv:of,hasStandardBrowserEnv:f_,hasStandardBrowserWebWorkerEnv:p_,navigator:gu,origin:h_},Symbol.toStringTag,{value:"Module"})),We={...m_,...d_};function g_(e,t){return Xa(e,new We.classes.URLSearchParams,Object.assign({visitor:function(n,r,s,i){return We.isNode&&E.isBuffer(n)?(this.append(r,n.toString("base64")),!1):i.defaultVisitor.apply(this,arguments)}},t))}function v_(e){return E.matchAll(/\w+|\[(\w*)]/g,e).map(t=>t[0]==="[]"?"":t[1]||t[0])}function x_(e){const t={},n=Object.keys(e);let r;const s=n.length;let i;for(r=0;r<s;r++)i=n[r],t[i]=e[i];return t}function cx(e){function t(n,r,s,i){let a=n[i++];if(a==="__proto__")return!0;const l=Number.isFinite(+a),c=i>=n.length;return a=!a&&E.isArray(s)?s.length:a,c?(E.hasOwnProp(s,a)?s[a]=[s[a],r]:s[a]=r,!l):((!s[a]||!E.isObject(s[a]))&&(s[a]=[]),t(n,r,s[a],i)&&E.isArray(s[a])&&(s[a]=x_(s[a])),!l)}if(E.isFormData(e)&&E.isFunction(e.entries)){const n={};return E.forEachEntry(e,(r,s)=>{t(v_(r),s,n,0)}),n}return null}function y_(e,t,n){if(E.isString(e))try{return(t||JSON.parse)(e),E.trim(e)}catch(r){if(r.name!=="SyntaxError")throw r}return(n||JSON.stringify)(e)}const $i={transitional:lx,adapter:["xhr","http","fetch"],transformRequest:[function(t,n){const r=n.getContentType()||"",s=r.indexOf("application/json")>-1,i=E.isObject(t);if(i&&E.isHTMLForm(t)&&(t=new FormData(t)),E.isFormData(t))return s?JSON.stringify(cx(t)):t;if(E.isArrayBuffer(t)||E.isBuffer(t)||E.isStream(t)||E.isFile(t)||E.isBlob(t)||E.isReadableStream(t))return t;if(E.isArrayBufferView(t))return t.buffer;if(E.isURLSearchParams(t))return n.setContentType("application/x-www-form-urlencoded;charset=utf-8",!1),t.toString();let l;if(i){if(r.indexOf("application/x-www-form-urlencoded")>-1)return g_(t,this.formSerializer).toString();if((l=E.isFileList(t))||r.indexOf("multipart/form-data")>-1){const c=this.env&&this.env.FormData;return Xa(l?{"files[]":t}:t,c&&new c,this.formSerializer)}}return i||s?(n.setContentType("application/json",!1),y_(t)):t}],transformResponse:[function(t){const n=this.transitional||$i.transitional,r=n&&n.forcedJSONParsing,s=this.responseType==="json";if(E.isResponse(t)||E.isReadableStream(t))return t;if(t&&E.isString(t)&&(r&&!this.responseType||s)){const a=!(n&&n.silentJSONParsing)&&s;try{return JSON.parse(t)}catch(l){if(a)throw l.name==="SyntaxError"?W.from(l,W.ERR_BAD_RESPONSE,this,null,this.response):l}}return t}],timeout:0,xsrfCookieName:"XSRF-TOKEN",xsrfHeaderName:"X-XSRF-TOKEN",maxContentLength:-1,maxBodyLength:-1,env:{FormData:We.classes.FormData,Blob:We.classes.Blob},validateStatus:function(t){return t>=200&&t<300},headers:{common:{Accept:"application/json, text/plain, */*","Content-Type":void 0}}};E.forEach(["delete","get","head","post","put","patch"],e=>{$i.headers[e]={}});const b_=E.toObjectSet(["age","authorization","content-length","content-type","etag","expires","from","host","if-modified-since","if-unmodified-since","last-modified","location","max-forwards","proxy-authorization","referer","retry-after","user-agent"]),w_=e=>{const t={};let n,r,s;return e&&e.split(`
`).forEach(function(a){s=a.indexOf(":"),n=a.substring(0,s).trim().toLowerCase(),r=a.substring(s+1).trim(),!(!n||t[n]&&b_[n])&&(n==="set-cookie"?t[n]?t[n].push(r):t[n]=[r]:t[n]=t[n]?t[n]+", "+r:r)}),t},Ph=Symbol("internals");function ws(e){return e&&String(e).trim().toLowerCase()}function Co(e){return e===!1||e==null?e:E.isArray(e)?e.map(Co):String(e)}function k_(e){const t=Object.create(null),n=/([^\s,;=]+)\s*(?:=\s*([^,;]+))?/g;let r;for(;r=n.exec(e);)t[r[1]]=r[2];return t}const j_=e=>/^[-_a-zA-Z0-9^`|~,!#$%&'*+.]+$/.test(e.trim());function Ql(e,t,n,r,s){if(E.isFunction(r))return r.call(this,t,n);if(s&&(t=n),!!E.isString(t)){if(E.isString(r))return t.indexOf(r)!==-1;if(E.isRegExp(r))return r.test(t)}}function N_(e){return e.trim().toLowerCase().replace(/([a-z\d])(\w*)/g,(t,n,r)=>n.toUpperCase()+r)}function __(e,t){const n=E.toCamelCase(" "+t);["get","set","has"].forEach(r=>{Object.defineProperty(e,r+n,{value:function(s,i,a){return this[r].call(this,t,s,i,a)},configurable:!0})})}let Ve=class{constructor(t){t&&this.set(t)}set(t,n,r){const s=this;function i(l,c,u){const d=ws(c);if(!d)throw new Error("header name must be a non-empty string");const f=E.findKey(s,d);(!f||s[f]===void 0||u===!0||u===void 0&&s[f]!==!1)&&(s[f||c]=Co(l))}const a=(l,c)=>E.forEach(l,(u,d)=>i(u,d,c));if(E.isPlainObject(t)||t instanceof this.constructor)a(t,n);else if(E.isString(t)&&(t=t.trim())&&!j_(t))a(w_(t),n);else if(E.isHeaders(t))for(const[l,c]of t.entries())i(c,l,r);else t!=null&&i(n,t,r);return this}get(t,n){if(t=ws(t),t){const r=E.findKey(this,t);if(r){const s=this[r];if(!n)return s;if(n===!0)return k_(s);if(E.isFunction(n))return n.call(this,s,r);if(E.isRegExp(n))return n.exec(s);throw new TypeError("parser must be boolean|regexp|function")}}}has(t,n){if(t=ws(t),t){const r=E.findKey(this,t);return!!(r&&this[r]!==void 0&&(!n||Ql(this,this[r],r,n)))}return!1}delete(t,n){const r=this;let s=!1;function i(a){if(a=ws(a),a){const l=E.findKey(r,a);l&&(!n||Ql(r,r[l],l,n))&&(delete r[l],s=!0)}}return E.isArray(t)?t.forEach(i):i(t),s}clear(t){const n=Object.keys(this);let r=n.length,s=!1;for(;r--;){const i=n[r];(!t||Ql(this,this[i],i,t,!0))&&(delete this[i],s=!0)}return s}normalize(t){const n=this,r={};return E.forEach(this,(s,i)=>{const a=E.findKey(r,i);if(a){n[a]=Co(s),delete n[i];return}const l=t?N_(i):String(i).trim();l!==i&&delete n[i],n[l]=Co(s),r[l]=!0}),this}concat(...t){return this.constructor.concat(this,...t)}toJSON(t){const n=Object.create(null);return E.forEach(this,(r,s)=>{r!=null&&r!==!1&&(n[s]=t&&E.isArray(r)?r.join(", "):r)}),n}[Symbol.iterator](){return Object.entries(this.toJSON())[Symbol.iterator]()}toString(){return Object.entries(this.toJSON()).map(([t,n])=>t+": "+n).join(`
`)}get[Symbol.toStringTag](){return"AxiosHeaders"}static from(t){return t instanceof this?t:new this(t)}static concat(t,...n){const r=new this(t);return n.forEach(s=>r.set(s)),r}static accessor(t){const r=(this[Ph]=this[Ph]={accessors:{}}).accessors,s=this.prototype;function i(a){const l=ws(a);r[l]||(__(s,a),r[l]=!0)}return E.isArray(t)?t.forEach(i):i(t),this}};Ve.accessor(["Content-Type","Content-Length","Accept","Accept-Encoding","User-Agent","Authorization"]);E.reduceDescriptors(Ve.prototype,({value:e},t)=>{let n=t[0].toUpperCase()+t.slice(1);return{get:()=>e,set(r){this[n]=r}}});E.freezeMethods(Ve);function Gl(e,t){const n=this||$i,r=t||n,s=Ve.from(r.headers);let i=r.data;return E.forEach(e,function(l){i=l.call(n,i,s.normalize(),t?t.status:void 0)}),s.normalize(),i}function ux(e){return!!(e&&e.__CANCEL__)}function ss(e,t,n){W.call(this,e??"canceled",W.ERR_CANCELED,t,n),this.name="CanceledError"}E.inherits(ss,W,{__CANCEL__:!0});function dx(e,t,n){const r=n.config.validateStatus;!n.status||!r||r(n.status)?e(n):t(new W("Request failed with status code "+n.status,[W.ERR_BAD_REQUEST,W.ERR_BAD_RESPONSE][Math.floor(n.status/100)-4],n.config,n.request,n))}function S_(e){const t=/^([-+\w]{1,25})(:?\/\/|:)/.exec(e);return t&&t[1]||""}function E_(e,t){e=e||10;const n=new Array(e),r=new Array(e);let s=0,i=0,a;return t=t!==void 0?t:1e3,function(c){const u=Date.now(),d=r[i];a||(a=u),n[s]=c,r[s]=u;let f=i,g=0;for(;f!==s;)g+=n[f++],f=f%e;if(s=(s+1)%e,s===i&&(i=(i+1)%e),u-a<t)return;const y=d&&u-d;return y?Math.round(g*1e3/y):void 0}}function C_(e,t){let n=0,r=1e3/t,s,i;const a=(u,d=Date.now())=>{n=d,s=null,i&&(clearTimeout(i),i=null),e.apply(null,u)};return[(...u)=>{const d=Date.now(),f=d-n;f>=r?a(u,d):(s=u,i||(i=setTimeout(()=>{i=null,a(s)},r-f)))},()=>s&&a(s)]}const ga=(e,t,n=3)=>{let r=0;const s=E_(50,250);return C_(i=>{const a=i.loaded,l=i.lengthComputable?i.total:void 0,c=a-r,u=s(c),d=a<=l;r=a;const f={loaded:a,total:l,progress:l?a/l:void 0,bytes:c,rate:u||void 0,estimated:u&&l&&d?(l-a)/u:void 0,event:i,lengthComputable:l!=null,[t?"download":"upload"]:!0};e(f)},n)},Ah=(e,t)=>{const n=e!=null;return[r=>t[0]({lengthComputable:n,total:e,loaded:r}),t[1]]},Ih=e=>(...t)=>E.asap(()=>e(...t)),R_=We.hasStandardBrowserEnv?function(){const t=We.navigator&&/(msie|trident)/i.test(We.navigator.userAgent),n=document.createElement("a");let r;function s(i){let a=i;return t&&(n.setAttribute("href",a),a=n.href),n.setAttribute("href",a),{href:n.href,protocol:n.protocol?n.protocol.replace(/:$/,""):"",host:n.host,search:n.search?n.search.replace(/^\?/,""):"",hash:n.hash?n.hash.replace(/^#/,""):"",hostname:n.hostname,port:n.port,pathname:n.pathname.charAt(0)==="/"?n.pathname:"/"+n.pathname}}return r=s(window.location.href),function(a){const l=E.isString(a)?s(a):a;return l.protocol===r.protocol&&l.host===r.host}}():function(){return function(){return!0}}(),z_=We.hasStandardBrowserEnv?{write(e,t,n,r,s,i){const a=[e+"="+encodeURIComponent(t)];E.isNumber(n)&&a.push("expires="+new Date(n).toGMTString()),E.isString(r)&&a.push("path="+r),E.isString(s)&&a.push("domain="+s),i===!0&&a.push("secure"),document.cookie=a.join("; ")},read(e){const t=document.cookie.match(new RegExp("(^|;\\s*)("+e+")=([^;]*)"));return t?decodeURIComponent(t[3]):null},remove(e){this.write(e,"",Date.now()-864e5)}}:{write(){},read(){return null},remove(){}};function T_(e){return/^([a-z][a-z\d+\-.]*:)?\/\//i.test(e)}function O_(e,t){return t?e.replace(/\/?\/$/,"")+"/"+t.replace(/^\/+/,""):e}function fx(e,t){return e&&!T_(t)?O_(e,t):t}const Lh=e=>e instanceof Ve?{...e}:e;function nr(e,t){t=t||{};const n={};function r(u,d,f){return E.isPlainObject(u)&&E.isPlainObject(d)?E.merge.call({caseless:f},u,d):E.isPlainObject(d)?E.merge({},d):E.isArray(d)?d.slice():d}function s(u,d,f){if(E.isUndefined(d)){if(!E.isUndefined(u))return r(void 0,u,f)}else return r(u,d,f)}function i(u,d){if(!E.isUndefined(d))return r(void 0,d)}function a(u,d){if(E.isUndefined(d)){if(!E.isUndefined(u))return r(void 0,u)}else return r(void 0,d)}function l(u,d,f){if(f in t)return r(u,d);if(f in e)return r(void 0,u)}const c={url:i,method:i,data:i,baseURL:a,transformRequest:a,transformResponse:a,paramsSerializer:a,timeout:a,timeoutMessage:a,withCredentials:a,withXSRFToken:a,adapter:a,responseType:a,xsrfCookieName:a,xsrfHeaderName:a,onUploadProgress:a,onDownloadProgress:a,decompress:a,maxContentLength:a,maxBodyLength:a,beforeRedirect:a,transport:a,httpAgent:a,httpsAgent:a,cancelToken:a,socketPath:a,responseEncoding:a,validateStatus:l,headers:(u,d)=>s(Lh(u),Lh(d),!0)};return E.forEach(Object.keys(Object.assign({},e,t)),function(d){const f=c[d]||s,g=f(e[d],t[d],d);E.isUndefined(g)&&f!==l||(n[d]=g)}),n}const px=e=>{const t=nr({},e);let{data:n,withXSRFToken:r,xsrfHeaderName:s,xsrfCookieName:i,headers:a,auth:l}=t;t.headers=a=Ve.from(a),t.url=ax(fx(t.baseURL,t.url),e.params,e.paramsSerializer),l&&a.set("Authorization","Basic "+btoa((l.username||"")+":"+(l.password?unescape(encodeURIComponent(l.password)):"")));let c;if(E.isFormData(n)){if(We.hasStandardBrowserEnv||We.hasStandardBrowserWebWorkerEnv)a.setContentType(void 0);else if((c=a.getContentType())!==!1){const[u,...d]=c?c.split(";").map(f=>f.trim()).filter(Boolean):[];a.setContentType([u||"multipart/form-data",...d].join("; "))}}if(We.hasStandardBrowserEnv&&(r&&E.isFunction(r)&&(r=r(t)),r||r!==!1&&R_(t.url))){const u=s&&i&&z_.read(i);u&&a.set(s,u)}return t},P_=typeof XMLHttpRequest<"u",A_=P_&&function(e){return new Promise(function(n,r){const s=px(e);let i=s.data;const a=Ve.from(s.headers).normalize();let{responseType:l,onUploadProgress:c,onDownloadProgress:u}=s,d,f,g,y,h;function w(){y&&y(),h&&h(),s.cancelToken&&s.cancelToken.unsubscribe(d),s.signal&&s.signal.removeEventListener("abort",d)}let k=new XMLHttpRequest;k.open(s.method.toUpperCase(),s.url,!0),k.timeout=s.timeout;function v(){if(!k)return;const m=Ve.from("getAllResponseHeaders"in k&&k.getAllResponseHeaders()),j={data:!l||l==="text"||l==="json"?k.responseText:k.response,status:k.status,statusText:k.statusText,headers:m,config:e,request:k};dx(function(_){n(_),w()},function(_){r(_),w()},j),k=null}"onloadend"in k?k.onloadend=v:k.onreadystatechange=function(){!k||k.readyState!==4||k.status===0&&!(k.responseURL&&k.responseURL.indexOf("file:")===0)||setTimeout(v)},k.onabort=function(){k&&(r(new W("Request aborted",W.ECONNABORTED,e,k)),k=null)},k.onerror=function(){r(new W("Network Error",W.ERR_NETWORK,e,k)),k=null},k.ontimeout=function(){let p=s.timeout?"timeout of "+s.timeout+"ms exceeded":"timeout exceeded";const j=s.transitional||lx;s.timeoutErrorMessage&&(p=s.timeoutErrorMessage),r(new W(p,j.clarifyTimeoutError?W.ETIMEDOUT:W.ECONNABORTED,e,k)),k=null},i===void 0&&a.setContentType(null),"setRequestHeader"in k&&E.forEach(a.toJSON(),function(p,j){k.setRequestHeader(j,p)}),E.isUndefined(s.withCredentials)||(k.withCredentials=!!s.withCredentials),l&&l!=="json"&&(k.responseType=s.responseType),u&&([g,h]=ga(u,!0),k.addEventListener("progress",g)),c&&k.upload&&([f,y]=ga(c),k.upload.addEventListener("progress",f),k.upload.addEventListener("loadend",y)),(s.cancelToken||s.signal)&&(d=m=>{k&&(r(!m||m.type?new ss(null,e,k):m),k.abort(),k=null)},s.cancelToken&&s.cancelToken.subscribe(d),s.signal&&(s.signal.aborted?d():s.signal.addEventListener("abort",d)));const x=S_(s.url);if(x&&We.protocols.indexOf(x)===-1){r(new W("Unsupported protocol "+x+":",W.ERR_BAD_REQUEST,e));return}k.send(i||null)})},I_=(e,t)=>{const{length:n}=e=e?e.filter(Boolean):[];if(t||n){let r=new AbortController,s;const i=function(u){if(!s){s=!0,l();const d=u instanceof Error?u:this.reason;r.abort(d instanceof W?d:new ss(d instanceof Error?d.message:d))}};let a=t&&setTimeout(()=>{a=null,i(new W(`timeout ${t} of ms exceeded`,W.ETIMEDOUT))},t);const l=()=>{e&&(a&&clearTimeout(a),a=null,e.forEach(u=>{u.unsubscribe?u.unsubscribe(i):u.removeEventListener("abort",i)}),e=null)};e.forEach(u=>u.addEventListener("abort",i));const{signal:c}=r;return c.unsubscribe=()=>E.asap(l),c}},L_=function*(e,t){let n=e.byteLength;if(n<t){yield e;return}let r=0,s;for(;r<n;)s=r+t,yield e.slice(r,s),r=s},M_=async function*(e,t){for await(const n of $_(e))yield*L_(n,t)},$_=async function*(e){if(e[Symbol.asyncIterator]){yield*e;return}const t=e.getReader();try{for(;;){const{done:n,value:r}=await t.read();if(n)break;yield r}}finally{await t.cancel()}},Mh=(e,t,n,r)=>{const s=M_(e,t);let i=0,a,l=c=>{a||(a=!0,r&&r(c))};return new ReadableStream({async pull(c){try{const{done:u,value:d}=await s.next();if(u){l(),c.close();return}let f=d.byteLength;if(n){let g=i+=f;n(g)}c.enqueue(new Uint8Array(d))}catch(u){throw l(u),u}},cancel(c){return l(c),s.return()}},{highWaterMark:2})},Ja=typeof fetch=="function"&&typeof Request=="function"&&typeof Response=="function",hx=Ja&&typeof ReadableStream=="function",D_=Ja&&(typeof TextEncoder=="function"?(e=>t=>e.encode(t))(new TextEncoder):async e=>new Uint8Array(await new Response(e).arrayBuffer())),mx=(e,...t)=>{try{return!!e(...t)}catch{return!1}},F_=hx&&mx(()=>{let e=!1;const t=new Request(We.origin,{body:new ReadableStream,method:"POST",get duplex(){return e=!0,"half"}}).headers.has("Content-Type");return e&&!t}),$h=64*1024,vu=hx&&mx(()=>E.isReadableStream(new Response("").body)),va={stream:vu&&(e=>e.body)};Ja&&(e=>{["text","arrayBuffer","blob","formData","stream"].forEach(t=>{!va[t]&&(va[t]=E.isFunction(e[t])?n=>n[t]():(n,r)=>{throw new W(`Response type '${t}' is not supported`,W.ERR_NOT_SUPPORT,r)})})})(new Response);const U_=async e=>{if(e==null)return 0;if(E.isBlob(e))return e.size;if(E.isSpecCompliantForm(e))return(await new Request(We.origin,{method:"POST",body:e}).arrayBuffer()).byteLength;if(E.isArrayBufferView(e)||E.isArrayBuffer(e))return e.byteLength;if(E.isURLSearchParams(e)&&(e=e+""),E.isString(e))return(await D_(e)).byteLength},B_=async(e,t)=>{const n=E.toFiniteNumber(e.getContentLength());return n??U_(t)},W_=Ja&&(async e=>{let{url:t,method:n,data:r,signal:s,cancelToken:i,timeout:a,onDownloadProgress:l,onUploadProgress:c,responseType:u,headers:d,withCredentials:f="same-origin",fetchOptions:g}=px(e);u=u?(u+"").toLowerCase():"text";let y=I_([s,i&&i.toAbortSignal()],a),h;const w=y&&y.unsubscribe&&(()=>{y.unsubscribe()});let k;try{if(c&&F_&&n!=="get"&&n!=="head"&&(k=await B_(d,r))!==0){let j=new Request(t,{method:"POST",body:r,duplex:"half"}),N;if(E.isFormData(r)&&(N=j.headers.get("content-type"))&&d.setContentType(N),j.body){const[_,C]=Ah(k,ga(Ih(c)));r=Mh(j.body,$h,_,C)}}E.isString(f)||(f=f?"include":"omit");const v="credentials"in Request.prototype;h=new Request(t,{...g,signal:y,method:n.toUpperCase(),headers:d.normalize().toJSON(),body:r,duplex:"half",credentials:v?f:void 0});let x=await fetch(h);const m=vu&&(u==="stream"||u==="response");if(vu&&(l||m&&w)){const j={};["status","statusText","headers"].forEach(I=>{j[I]=x[I]});const N=E.toFiniteNumber(x.headers.get("content-length")),[_,C]=l&&Ah(N,ga(Ih(l),!0))||[];x=new Response(Mh(x.body,$h,_,()=>{C&&C(),w&&w()}),j)}u=u||"text";let p=await va[E.findKey(va,u)||"text"](x,e);return!m&&w&&w(),await new Promise((j,N)=>{dx(j,N,{data:p,headers:Ve.from(x.headers),status:x.status,statusText:x.statusText,config:e,request:h})})}catch(v){throw w&&w(),v&&v.name==="TypeError"&&/fetch/i.test(v.message)?Object.assign(new W("Network Error",W.ERR_NETWORK,e,h),{cause:v.cause||v}):W.from(v,v&&v.code,e,h)}}),xu={http:s_,xhr:A_,fetch:W_};E.forEach(xu,(e,t)=>{if(e){try{Object.defineProperty(e,"name",{value:t})}catch{}Object.defineProperty(e,"adapterName",{value:t})}});const Dh=e=>`- ${e}`,V_=e=>E.isFunction(e)||e===null||e===!1,gx={getAdapter:e=>{e=E.isArray(e)?e:[e];const{length:t}=e;let n,r;const s={};for(let i=0;i<t;i++){n=e[i];let a;if(r=n,!V_(n)&&(r=xu[(a=String(n)).toLowerCase()],r===void 0))throw new W(`Unknown adapter '${a}'`);if(r)break;s[a||"#"+i]=r}if(!r){const i=Object.entries(s).map(([l,c])=>`adapter ${l} `+(c===!1?"is not supported by the environment":"is not available in the build"));let a=t?i.length>1?`since :
`+i.map(Dh).join(`
`):" "+Dh(i[0]):"as no adapter specified";throw new W("There is no suitable adapter to dispatch the request "+a,"ERR_NOT_SUPPORT")}return r},adapters:xu};function Yl(e){if(e.cancelToken&&e.cancelToken.throwIfRequested(),e.signal&&e.signal.aborted)throw new ss(null,e)}function Fh(e){return Yl(e),e.headers=Ve.from(e.headers),e.data=Gl.call(e,e.transformRequest),["post","put","patch"].indexOf(e.method)!==-1&&e.headers.setContentType("application/x-www-form-urlencoded",!1),gx.getAdapter(e.adapter||$i.adapter)(e).then(function(r){return Yl(e),r.data=Gl.call(e,e.transformResponse,r),r.headers=Ve.from(r.headers),r},function(r){return ux(r)||(Yl(e),r&&r.response&&(r.response.data=Gl.call(e,e.transformResponse,r.response),r.response.headers=Ve.from(r.response.headers))),Promise.reject(r)})}const vx="1.7.7",af={};["object","boolean","number","function","string","symbol"].forEach((e,t)=>{af[e]=function(r){return typeof r===e||"a"+(t<1?"n ":" ")+e}});const Uh={};af.transitional=function(t,n,r){function s(i,a){return"[Axios v"+vx+"] Transitional option '"+i+"'"+a+(r?". "+r:"")}return(i,a,l)=>{if(t===!1)throw new W(s(a," has been removed"+(n?" in "+n:"")),W.ERR_DEPRECATED);return n&&!Uh[a]&&(Uh[a]=!0,console.warn(s(a," has been deprecated since v"+n+" and will be removed in the near future"))),t?t(i,a,l):!0}};function H_(e,t,n){if(typeof e!="object")throw new W("options must be an object",W.ERR_BAD_OPTION_VALUE);const r=Object.keys(e);let s=r.length;for(;s-- >0;){const i=r[s],a=t[i];if(a){const l=e[i],c=l===void 0||a(l,i,e);if(c!==!0)throw new W("option "+i+" must be "+c,W.ERR_BAD_OPTION_VALUE);continue}if(n!==!0)throw new W("Unknown option "+i,W.ERR_BAD_OPTION)}}const yu={assertOptions:H_,validators:af},sn=yu.validators;let Hn=class{constructor(t){this.defaults=t,this.interceptors={request:new Oh,response:new Oh}}async request(t,n){try{return await this._request(t,n)}catch(r){if(r instanceof Error){let s;Error.captureStackTrace?Error.captureStackTrace(s={}):s=new Error;const i=s.stack?s.stack.replace(/^.+\n/,""):"";try{r.stack?i&&!String(r.stack).endsWith(i.replace(/^.+\n.+\n/,""))&&(r.stack+=`
`+i):r.stack=i}catch{}}throw r}}_request(t,n){typeof t=="string"?(n=n||{},n.url=t):n=t||{},n=nr(this.defaults,n);const{transitional:r,paramsSerializer:s,headers:i}=n;r!==void 0&&yu.assertOptions(r,{silentJSONParsing:sn.transitional(sn.boolean),forcedJSONParsing:sn.transitional(sn.boolean),clarifyTimeoutError:sn.transitional(sn.boolean)},!1),s!=null&&(E.isFunction(s)?n.paramsSerializer={serialize:s}:yu.assertOptions(s,{encode:sn.function,serialize:sn.function},!0)),n.method=(n.method||this.defaults.method||"get").toLowerCase();let a=i&&E.merge(i.common,i[n.method]);i&&E.forEach(["delete","get","head","post","put","patch","common"],h=>{delete i[h]}),n.headers=Ve.concat(a,i);const l=[];let c=!0;this.interceptors.request.forEach(function(w){typeof w.runWhen=="function"&&w.runWhen(n)===!1||(c=c&&w.synchronous,l.unshift(w.fulfilled,w.rejected))});const u=[];this.interceptors.response.forEach(function(w){u.push(w.fulfilled,w.rejected)});let d,f=0,g;if(!c){const h=[Fh.bind(this),void 0];for(h.unshift.apply(h,l),h.push.apply(h,u),g=h.length,d=Promise.resolve(n);f<g;)d=d.then(h[f++],h[f++]);return d}g=l.length;let y=n;for(f=0;f<g;){const h=l[f++],w=l[f++];try{y=h(y)}catch(k){w.call(this,k);break}}try{d=Fh.call(this,y)}catch(h){return Promise.reject(h)}for(f=0,g=u.length;f<g;)d=d.then(u[f++],u[f++]);return d}getUri(t){t=nr(this.defaults,t);const n=fx(t.baseURL,t.url);return ax(n,t.params,t.paramsSerializer)}};E.forEach(["delete","get","head","options"],function(t){Hn.prototype[t]=function(n,r){return this.request(nr(r||{},{method:t,url:n,data:(r||{}).data}))}});E.forEach(["post","put","patch"],function(t){function n(r){return function(i,a,l){return this.request(nr(l||{},{method:t,headers:r?{"Content-Type":"multipart/form-data"}:{},url:i,data:a}))}}Hn.prototype[t]=n(),Hn.prototype[t+"Form"]=n(!0)});let q_=class xx{constructor(t){if(typeof t!="function")throw new TypeError("executor must be a function.");let n;this.promise=new Promise(function(i){n=i});const r=this;this.promise.then(s=>{if(!r._listeners)return;let i=r._listeners.length;for(;i-- >0;)r._listeners[i](s);r._listeners=null}),this.promise.then=s=>{let i;const a=new Promise(l=>{r.subscribe(l),i=l}).then(s);return a.cancel=function(){r.unsubscribe(i)},a},t(function(i,a,l){r.reason||(r.reason=new ss(i,a,l),n(r.reason))})}throwIfRequested(){if(this.reason)throw this.reason}subscribe(t){if(this.reason){t(this.reason);return}this._listeners?this._listeners.push(t):this._listeners=[t]}unsubscribe(t){if(!this._listeners)return;const n=this._listeners.indexOf(t);n!==-1&&this._listeners.splice(n,1)}toAbortSignal(){const t=new AbortController,n=r=>{t.abort(r)};return this.subscribe(n),t.signal.unsubscribe=()=>this.unsubscribe(n),t.signal}static source(){let t;return{token:new xx(function(s){t=s}),cancel:t}}};function K_(e){return function(n){return e.apply(null,n)}}function Q_(e){return E.isObject(e)&&e.isAxiosError===!0}const bu={Continue:100,SwitchingProtocols:101,Processing:102,EarlyHints:103,Ok:200,Created:201,Accepted:202,NonAuthoritativeInformation:203,NoContent:204,ResetContent:205,PartialContent:206,MultiStatus:207,AlreadyReported:208,ImUsed:226,MultipleChoices:300,MovedPermanently:301,Found:302,SeeOther:303,NotModified:304,UseProxy:305,Unused:306,TemporaryRedirect:307,PermanentRedirect:308,BadRequest:400,Unauthorized:401,PaymentRequired:402,Forbidden:403,NotFound:404,MethodNotAllowed:405,NotAcceptable:406,ProxyAuthenticationRequired:407,RequestTimeout:408,Conflict:409,Gone:410,LengthRequired:411,PreconditionFailed:412,PayloadTooLarge:413,UriTooLong:414,UnsupportedMediaType:415,RangeNotSatisfiable:416,ExpectationFailed:417,ImATeapot:418,MisdirectedRequest:421,UnprocessableEntity:422,Locked:423,FailedDependency:424,TooEarly:425,UpgradeRequired:426,PreconditionRequired:428,TooManyRequests:429,RequestHeaderFieldsTooLarge:431,UnavailableForLegalReasons:451,InternalServerError:500,NotImplemented:501,BadGateway:502,ServiceUnavailable:503,GatewayTimeout:504,HttpVersionNotSupported:505,VariantAlsoNegotiates:506,InsufficientStorage:507,LoopDetected:508,NotExtended:510,NetworkAuthenticationRequired:511};Object.entries(bu).forEach(([e,t])=>{bu[t]=e});function yx(e){const t=new Hn(e),n=Gv(Hn.prototype.request,t);return E.extend(n,Hn.prototype,t,{allOwnKeys:!0}),E.extend(n,t,null,{allOwnKeys:!0}),n.create=function(s){return yx(nr(e,s))},n}const ue=yx($i);ue.Axios=Hn;ue.CanceledError=ss;ue.CancelToken=q_;ue.isCancel=ux;ue.VERSION=vx;ue.toFormData=Xa;ue.AxiosError=W;ue.Cancel=ue.CanceledError;ue.all=function(t){return Promise.all(t)};ue.spread=K_;ue.isAxiosError=Q_;ue.mergeConfig=nr;ue.AxiosHeaders=Ve;ue.formToJSON=e=>cx(E.isHTMLForm(e)?new FormData(e):e);ue.getAdapter=gx.getAdapter;ue.HttpStatusCode=bu;ue.default=ue;const{Axios:eE,AxiosError:tE,CanceledError:nE,isCancel:rE,CancelToken:sE,VERSION:iE,all:oE,Cancel:aE,isAxiosError:lE,spread:cE,toFormData:uE,AxiosHeaders:dE,HttpStatusCode:fE,formToJSON:pE,getAdapter:hE,mergeConfig:mE}=ue,Yr="bapp-token",xi="bapp-user",Q=ue.create({baseURL:"/v1",timeout:15e3,headers:{"Content-Type":"application/json"}});Q.interceptors.request.use(e=>{const t=localStorage.getItem(Yr);return t&&(e.headers=e.headers||{},e.headers.Authorization=`Bearer ${t}`),e},e=>Promise.reject(e));Q.interceptors.response.use(e=>{const t=e.data;return t&&typeof t=="object"&&"data"in t?t.code!==void 0&&t.code!==200?Promise.reject(new Error(t.message||"请求失败，请稍后重试")):t.data:t},e=>{var r,s,i;const t=(r=e.response)==null?void 0:r.status,n=((i=(s=e.response)==null?void 0:s.data)==null?void 0:i.message)||e.message||"网络异常，请稍后重试";return t===401&&(localStorage.removeItem(Yr),localStorage.removeItem(xi),window.location.hash.includes("/login")||(window.location.hash="#/login")),Promise.reject(new Error(n))});async function G_(e){var r,s,i,a,l;try{const c=await Q.post("/bapp/login",{username:e.username,password:e.password});if(c!=null&&c.token){const u={id:((r=c.userInfo)==null?void 0:r.id)??1,username:((s=c.userInfo)==null?void 0:s.username)??e.username,name:((i=c.userInfo)==null?void 0:i.name)??e.username,shopId:((a=c.userInfo)==null?void 0:a.shopId)??1001,shopName:(((l=c.userInfo)==null?void 0:l.name)??"商户")+"旗舰店",role:"merchant",avatar:""};return localStorage.setItem(Yr,c.token),localStorage.setItem(xi,JSON.stringify(u)),{token:c.token,userInfo:u}}}catch(c){const u=(c==null?void 0:c.message)||"";if(u.includes("账号或密码错误"))throw new Error(u)}if(await new Promise(c=>setTimeout(c,400)),e.password!=="123456")throw new Error("密码错误，演示密码为 123456");const t={id:1,username:e.username,name:e.username||"海迪商户",shopId:1001,shopName:"海迪旗舰店",role:"merchant",avatar:""},n="mock-token-"+Date.now();return localStorage.setItem(Yr,n),localStorage.setItem(xi,JSON.stringify(t)),{token:n,userInfo:t}}function Y_(){localStorage.removeItem(Yr),localStorage.removeItem(xi)}function Za(){const e=localStorage.getItem(xi);if(!e)return null;try{return JSON.parse(e)}catch{return null}}function X_(){return!!localStorage.getItem(Yr)}function J_(){const e=Rn(),[t,n]=b.useState("haidilao"),[r,s]=b.useState("123456"),[i,a]=b.useState(!1);async function l(c){if(c.preventDefault(),!t.trim()||!r.trim()){D.show({content:"请输入账号与密码",icon:"fail"});return}a(!0);try{await G_({username:t.trim(),password:r}),D.show({content:"欢迎回来",icon:"success"}),e("/dashboard",{replace:!0})}catch(u){const d=u instanceof Error?u.message:"登录失败，请重试";D.show({content:d,icon:"fail"})}finally{a(!1)}}return o.jsxs("div",{className:"login-shell",children:[o.jsxs("div",{className:"login-hero",children:[o.jsx("div",{className:"login-hero-mark",children:o.jsx(yt,{size:26,strokeWidth:2.2,color:"#fff"})}),o.jsxs("div",{className:"login-hero-text",children:[o.jsx("h1",{className:"login-hero-title",children:"商户助手"}),o.jsx("p",{className:"login-hero-sub",children:"为商户打造的智能运营工作台"})]}),o.jsxs("div",{className:"login-hero-trust",children:[o.jsx(Nd,{size:14,strokeWidth:2}),o.jsx("span",{children:"安全登录 · 企业级保障"})]})]}),o.jsxs("form",{className:"login-form",onSubmit:l,children:[o.jsxs("div",{className:"login-form-head",children:[o.jsx("h2",{className:"login-form-title",children:"账号登录"}),o.jsx("p",{className:"login-form-sub",children:"请使用商户账号登录工作台"})]}),o.jsxs("div",{className:"login-fields",children:[o.jsxs("div",{children:[o.jsx("label",{className:"field-label",children:"商户账号"}),o.jsxs("div",{className:"field",children:[o.jsx("span",{className:"field-icon",children:o.jsx(yt,{size:18,strokeWidth:2})}),o.jsx("input",{type:"text",value:t,onChange:c=>n(c.target.value),placeholder:"请输入商户账号",autoComplete:"username",autoCapitalize:"none"})]})]}),o.jsxs("div",{children:[o.jsx("label",{className:"field-label",children:"登录密码"}),o.jsxs("div",{className:"field",children:[o.jsx("span",{className:"field-icon",children:o.jsx(Ib,{size:18,strokeWidth:2})}),o.jsx("input",{type:"password",value:r,onChange:c=>s(c.target.value),placeholder:"请输入登录密码",autoComplete:"current-password"})]})]})]}),o.jsxs("button",{type:"submit",className:"btn btn-primary btn-block login-submit",disabled:i,children:[i?"登录中…":"登录",!i&&o.jsx(G2,{size:18,strokeWidth:2.4})]}),o.jsxs("div",{className:"login-hint",children:[o.jsx("span",{className:"login-hint-dot"}),"演示账号已预填，可直接登录体验"]})]}),o.jsx("footer",{className:"login-footer",children:"登录即代表您同意《商户服务协议》与《隐私政策》"}),o.jsx("style",{children:`
        .login-shell {
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          background: var(--bg);
          max-width: 480px;
          margin: 0 auto;
        }
        .login-hero {
          position: relative;
          padding: 56px 28px 44px;
          background:
            radial-gradient(120% 90% at 100% 0%, rgba(201, 168, 106, 0.18) 0%, transparent 55%),
            linear-gradient(135deg, #1d4ed8 0%, #2563eb 55%, #3b82f6 100%);
          color: #fff;
          overflow: hidden;
        }
        .login-hero::after {
          content: '';
          position: absolute;
          right: -60px;
          top: -60px;
          width: 200px;
          height: 200px;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.08);
        }
        .login-hero-mark {
          width: 52px;
          height: 52px;
          border-radius: 16px;
          background: rgba(255, 255, 255, 0.16);
          backdrop-filter: blur(10px);
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 22px;
          box-shadow: 0 8px 24px rgba(15, 23, 42, 0.18);
        }
        .login-hero-title {
          color: #fff;
          font-size: 30px;
          font-weight: 700;
          letter-spacing: -0.02em;
        }
        .login-hero-sub {
          margin-top: 8px;
          font-size: 14px;
          color: rgba(255, 255, 255, 0.82);
          letter-spacing: 0.01em;
        }
        .login-hero-trust {
          margin-top: 22px;
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 6px 12px;
          border-radius: 999px;
          background: rgba(255, 255, 255, 0.14);
          font-size: 12px;
          color: rgba(255, 255, 255, 0.9);
          font-weight: 500;
        }
        .login-form {
          flex: 1;
          margin: -24px 16px 0;
          background: var(--bg-elevated);
          border-radius: var(--radius-xl);
          padding: 28px 22px 24px;
          box-shadow: var(--shadow-lg);
          border: 1px solid rgba(232, 236, 243, 0.7);
        }
        .login-form-head {
          margin-bottom: 22px;
        }
        .login-form-title {
          font-size: 20px;
          font-weight: 700;
          letter-spacing: -0.02em;
        }
        .login-form-sub {
          margin-top: 4px;
          font-size: 13px;
          color: var(--text-muted);
        }
        .login-fields {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }
        .login-submit {
          margin-top: 26px;
          height: 52px;
          font-size: 16px;
        }
        .login-hint {
          margin-top: 16px;
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 12px;
          color: var(--text-muted);
        }
        .login-hint-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: var(--accent);
        }
        .login-footer {
          text-align: center;
          padding: 20px 24px 28px;
          font-size: 11px;
          color: var(--text-muted);
          letter-spacing: 0.02em;
        }
      `})]})}function lo(e){const t=Number(e??0);return Number.isNaN(t)?"0":t.toLocaleString("zh-CN",{maximumFractionDigits:2})}function Z_(){const e=new Date,t=["周日","周一","周二","周三","周四","周五","周六"][e.getDay()];return`${e.getMonth()+1}月${e.getDate()}日 ${t}`}function eS(){const e=Rn(),t=Za(),[n,r]=b.useState(null),[s,i]=b.useState(!0),[a,l]=b.useState({});async function c(){try{const[y,h]=await Promise.all([Q.get("/bapp/dashboard"),Q.get("/bapp/permissions").catch(()=>({}))]);r(y),l(h||{})}catch(y){const h=y instanceof Error?y.message:"数据加载失败";D.show({content:h,icon:"fail"})}finally{i(!1)}}b.useEffect(()=>{c()},[]);const u=(n==null?void 0:n.shopName)||(t==null?void 0:t.shopName)||"我的商户",d=(n==null?void 0:n.today)||{},f=(n==null?void 0:n.week)||{},g=(n==null?void 0:n.tasks)||[];return o.jsxs("div",{className:"page",children:[o.jsxs(Ft,{onRefresh:c,children:[o.jsxs("header",{className:"dash-header",children:[o.jsxs("div",{className:"dash-header-top",children:[o.jsxs("div",{children:[o.jsx("p",{className:"dash-greeting",children:"商户工作台"}),o.jsx("h1",{className:"dash-shop",children:u})]}),o.jsx("button",{className:"dash-refresh",onClick:c,"aria-label":"刷新",children:o.jsx(Rg,{size:18,strokeWidth:2})})]}),o.jsxs("div",{className:"dash-date",children:[o.jsx(Xn,{size:14,strokeWidth:2}),o.jsx("span",{children:Z_()})]})]}),o.jsxs("section",{className:"dash-section",children:[o.jsxs("div",{className:"dash-section-head",children:[o.jsx("span",{className:"dash-section-title",children:"今日概览"}),o.jsx("span",{className:"dash-section-tag",children:"实时"})]}),s?o.jsx("div",{className:"dash-grid",children:[0,1,2,3].map(y=>o.jsxs("div",{className:"stat-tile",children:[o.jsx("div",{className:"skeleton",style:{width:36,height:36,borderRadius:10}}),o.jsx("div",{className:"skeleton",style:{width:60,height:12,marginTop:16}}),o.jsx("div",{className:"skeleton",style:{width:80,height:22,marginTop:6}})]},y))}):o.jsxs("div",{className:"dash-grid",children:[o.jsxs("div",{className:"stat-tile",children:[o.jsx("div",{className:"stat-icon",style:{background:"var(--primary-soft)",color:"var(--primary)"},children:o.jsx(se,{size:20,strokeWidth:2.2})}),o.jsx("div",{className:"stat-label",children:"核销次数"}),o.jsxs("div",{className:"stat-value",children:[d.verifyCount??0,o.jsx("span",{className:"stat-suffix",children:"次"})]})]}),o.jsxs("div",{className:"stat-tile",children:[o.jsx("div",{className:"stat-icon",style:{background:"var(--success-soft)",color:"var(--success)"},children:o.jsx(Eg,{size:20,strokeWidth:2.2})}),o.jsx("div",{className:"stat-label",children:"营业收入"}),o.jsxs("div",{className:"stat-value",children:["¥",lo(d.revenue)]})]}),o.jsxs("div",{className:"stat-tile",children:[o.jsx("div",{className:"stat-icon",style:{background:"var(--accent-soft)",color:"var(--accent-deep)"},children:o.jsx(xw,{size:20,strokeWidth:2.2})}),o.jsx("div",{className:"stat-label",children:"新增会员"}),o.jsxs("div",{className:"stat-value",children:[d.newMembers??0,o.jsx("span",{className:"stat-suffix",children:"人"})]})]}),o.jsxs("div",{className:"stat-tile",children:[o.jsx("div",{className:"stat-icon",style:{background:"var(--accent-soft)",color:"var(--accent-deep)"},children:o.jsx(Lt,{size:20,strokeWidth:2.2})}),o.jsx("div",{className:"stat-label",children:"发放金币"}),o.jsxs("div",{className:"stat-value",children:[lo(d.issuedCoins),o.jsx("span",{className:"stat-suffix",children:"枚"})]})]})]})]}),o.jsxs("section",{className:"card mt-12",children:[o.jsxs("div",{className:"card-title",children:[o.jsx(Zn,{size:14,strokeWidth:2.2}),"本周汇总"]}),o.jsxs("div",{className:"week-grid",children:[o.jsxs("div",{className:"week-item",children:[o.jsx("div",{className:"week-label",children:"核销次数"}),o.jsx("div",{className:"week-value",children:f.verifyCount??0})]}),o.jsx("div",{className:"week-divider"}),o.jsxs("div",{className:"week-item",children:[o.jsx("div",{className:"week-label",children:"营业收入"}),o.jsxs("div",{className:"week-value",children:["¥",lo(f.revenue)]})]}),o.jsx("div",{className:"week-divider"}),o.jsxs("div",{className:"week-item",children:[o.jsx("div",{className:"week-label",children:"新增会员"}),o.jsx("div",{className:"week-value",children:f.newMembers??0})]}),o.jsx("div",{className:"week-divider"}),o.jsxs("div",{className:"week-item",children:[o.jsx("div",{className:"week-label",children:"发放金币"}),o.jsx("div",{className:"week-value text-accent",children:lo(f.issuedCoins)})]})]})]}),o.jsxs("section",{className:"mt-12",children:[o.jsx("div",{className:"dash-section-head",children:o.jsx("span",{className:"dash-section-title",children:"常用功能"})}),o.jsxs("div",{className:"dash-actions",children:[o.jsxs("button",{className:"dash-action dash-action--primary",onClick:()=>e("/coupon-verify"),children:[o.jsx("span",{className:"dash-action-icon",children:o.jsx(Jn,{size:22,strokeWidth:2.2})}),o.jsx("span",{className:"dash-action-label",children:"核销券"}),o.jsx("span",{className:"dash-action-sub",children:"扫码或输入码"})]}),a.canIssueParking&&o.jsxs("button",{className:"dash-action dash-action--accent",onClick:()=>e("/parking-issue"),children:[o.jsx("span",{className:"dash-action-icon",children:o.jsx(wd,{size:22,strokeWidth:2.2})}),o.jsx("span",{className:"dash-action-label",children:"发停车券"}),o.jsx("span",{className:"dash-action-sub",children:"输入车牌发放"})]})]})]}),o.jsxs("section",{className:"mt-12",children:[o.jsx("div",{className:"dash-section-head",children:o.jsx("span",{className:"dash-section-title",children:"核销管理"})}),o.jsxs("div",{className:"feat-grid",children:[o.jsxs("button",{className:"feat-item",onClick:()=>e("/records"),children:[o.jsx("span",{className:"feat-icon",style:{background:"var(--primary-soft)",color:"var(--primary)"},children:o.jsx(Wr,{size:20,strokeWidth:2.2})}),o.jsx("span",{className:"feat-label",children:"核销记录"})]}),a.canOrderVerify&&o.jsxs("button",{className:"feat-item",onClick:()=>e("/order-verify"),children:[o.jsx("span",{className:"feat-icon",style:{background:"var(--success-soft)",color:"var(--success)"},children:o.jsx(_d,{size:20,strokeWidth:2.2})}),o.jsx("span",{className:"feat-label",children:"订单核销"})]}),a.canGroupVerify&&o.jsxs("button",{className:"feat-item",onClick:()=>e("/group-verify"),children:[o.jsx("span",{className:"feat-icon",style:{background:"var(--accent-soft)",color:"var(--accent-deep)"},children:o.jsx(Kc,{size:20,strokeWidth:2.2})}),o.jsx("span",{className:"feat-label",children:"拼团核销"})]}),a.canActivityVerify&&o.jsxs("button",{className:"feat-item",onClick:()=>e("/activity-verify"),children:[o.jsx("span",{className:"feat-icon",style:{background:"var(--warning-soft)",color:"var(--warning)"},children:o.jsx(jd,{size:20,strokeWidth:2.2})}),o.jsx("span",{className:"feat-label",children:"活动核销"})]}),o.jsxs("button",{className:"feat-item",onClick:()=>e("/parking-records"),children:[o.jsx("span",{className:"feat-icon",style:{background:"var(--accent-soft)",color:"var(--accent-deep)"},children:o.jsx(oi,{size:20,strokeWidth:2.2})}),o.jsx("span",{className:"feat-label",children:"停车券记录"})]})]})]}),o.jsxs("section",{className:"mt-12",children:[o.jsx("div",{className:"dash-section-head",children:o.jsx("span",{className:"dash-section-title",children:"统计与管理"})}),o.jsxs("div",{className:"feat-grid",children:[a.canViewStats&&o.jsxs("button",{className:"feat-item",onClick:()=>e("/verify-stats"),children:[o.jsx("span",{className:"feat-icon",style:{background:"var(--primary-soft)",color:"var(--primary)"},children:o.jsx(bd,{size:20,strokeWidth:2.2})}),o.jsx("span",{className:"feat-label",children:"核销统计"})]}),a.canViewStats&&o.jsxs("button",{className:"feat-item",onClick:()=>e("/sales-stats"),children:[o.jsx("span",{className:"feat-icon",style:{background:"var(--success-soft)",color:"var(--success)"},children:o.jsx(Zn,{size:20,strokeWidth:2.2})}),o.jsx("span",{className:"feat-label",children:"销售统计"})]}),a.canViewPoints&&o.jsxs("button",{className:"feat-item",onClick:()=>e("/points-ledger"),children:[o.jsx("span",{className:"feat-icon",style:{background:"var(--warning-soft)",color:"var(--warning)"},children:o.jsx(Lt,{size:20,strokeWidth:2.2})}),o.jsx("span",{className:"feat-label",children:"积分台账"})]}),a.canManageShop&&o.jsxs("button",{className:"feat-item",onClick:()=>e("/shop-info"),children:[o.jsx("span",{className:"feat-icon",style:{background:"var(--accent-soft)",color:"var(--accent-deep)"},children:o.jsx(yt,{size:20,strokeWidth:2.2})}),o.jsx("span",{className:"feat-label",children:"店铺信息"})]}),a.canManageShop&&o.jsxs("button",{className:"feat-item",onClick:()=>e("/shop-notice"),children:[o.jsx("span",{className:"feat-icon",style:{background:"var(--primary-soft)",color:"var(--primary)"},children:o.jsx(kg,{size:20,strokeWidth:2.2})}),o.jsx("span",{className:"feat-label",children:"店铺公告"})]}),o.jsxs("button",{className:"feat-item",onClick:()=>e("/complaints"),children:[o.jsx("span",{className:"feat-icon",style:{background:"var(--warning-soft)",color:"var(--warning)"},children:o.jsx(kd,{size:20,strokeWidth:2.2})}),o.jsx("span",{className:"feat-label",children:"投诉处理"})]})]})]}),o.jsxs("section",{className:"card mt-12",children:[o.jsxs("div",{className:"dash-section-head",style:{marginBottom:4},children:[o.jsx("span",{className:"dash-section-title",children:"待办事项"}),g.length>0&&o.jsx("span",{className:"badge badge-warning",children:g.length})]}),s?o.jsx("div",{children:[0,1].map(y=>o.jsxs("div",{className:"row",children:[o.jsx("div",{className:"skeleton",style:{width:40,height:40,borderRadius:12}}),o.jsxs("div",{style:{flex:1},children:[o.jsx("div",{className:"skeleton",style:{width:"60%",height:14}}),o.jsx("div",{className:"skeleton",style:{width:"40%",height:11,marginTop:6}})]})]},y))}):g.length===0?o.jsxs("div",{className:"empty-state",style:{padding:"32px 16px"},children:[o.jsx(se,{size:36,strokeWidth:1.6,className:"empty-icon"}),o.jsx("div",{children:"暂无待办，一切就绪"})]}):o.jsx("div",{children:g.map((y,h)=>o.jsxs("div",{className:"row",children:[o.jsx("div",{className:"row-icon",style:{background:y.level==="high"?"var(--warning-soft)":"var(--primary-soft)",color:y.level==="high"?"var(--warning)":"var(--primary)"},children:o.jsx(ub,{size:18,strokeWidth:2.2})}),o.jsxs("div",{className:"row-body",children:[o.jsx("div",{className:"row-title",children:y.title}),y.desc&&o.jsx("div",{className:"row-sub",children:y.desc})]}),o.jsx(Zo,{size:18,className:"row-action",strokeWidth:2})]},y.id??h))})]})]}),o.jsx("style",{children:`
        .dash-header {
          padding: 8px 4px 18px;
        }
        .dash-header-top {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
        }
        .dash-greeting {
          font-size: 13px;
          color: var(--text-muted);
          font-weight: 500;
        }
        .dash-shop {
          font-size: 24px;
          font-weight: 700;
          letter-spacing: -0.02em;
          margin-top: 2px;
          color: var(--ink);
        }
        .dash-refresh {
          width: 38px;
          height: 38px;
          border-radius: 12px;
          background: var(--bg-elevated);
          box-shadow: var(--shadow-xs);
          border: 1px solid var(--line);
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--text-soft);
        }
        .dash-date {
          margin-top: 12px;
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 12px;
          color: var(--text-soft);
          background: var(--bg-elevated);
          padding: 5px 12px;
          border-radius: 999px;
          border: 1px solid var(--line);
        }
        .dash-section {
          margin-top: 8px;
        }
        .dash-section-head {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 12px;
          padding: 0 2px;
        }
        .dash-section-title {
          font-size: 16px;
          font-weight: 700;
          color: var(--ink);
          letter-spacing: -0.01em;
          display: inline-flex;
          align-items: center;
          gap: 6px;
        }
        .dash-section-tag {
          font-size: 11px;
          color: var(--primary);
          background: var(--primary-soft);
          padding: 2px 8px;
          border-radius: 999px;
          font-weight: 600;
        }
        .dash-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 12px;
        }
        .week-grid {
          display: flex;
          align-items: center;
        }
        .week-item {
          flex: 1;
          text-align: center;
        }
        .week-label {
          font-size: 11px;
          color: var(--text-muted);
          margin-bottom: 4px;
        }
        .week-value {
          font-size: 18px;
          font-weight: 700;
          color: var(--ink);
          letter-spacing: -0.01em;
        }
        .week-divider {
          width: 1px;
          height: 28px;
          background: var(--line);
        }
        .dash-actions {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 12px;
        }
        .dash-action {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 10px;
          padding: 18px;
          border-radius: var(--radius-lg);
          text-align: left;
          transition: transform 0.15s ease;
          position: relative;
          overflow: hidden;
        }
        .dash-action:active {
          transform: scale(0.98);
        }
        .dash-action--primary {
          background: linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%);
          color: #fff;
          box-shadow: 0 8px 18px rgba(37, 99, 235, 0.25);
        }
        .dash-action--accent {
          background: linear-gradient(135deg, #c9a86a 0%, #b3934f 100%);
          color: #fff;
          box-shadow: 0 8px 18px rgba(201, 168, 106, 0.28);
        }
        .dash-action-icon {
          width: 44px;
          height: 44px;
          border-radius: 14px;
          background: rgba(255, 255, 255, 0.18);
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .dash-action-label {
          font-size: 16px;
          font-weight: 700;
          letter-spacing: 0.01em;
        }
        .dash-action-sub {
          font-size: 11px;
          opacity: 0.85;
        }
        .feat-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 16px 8px;
          background: var(--bg-elevated);
          border-radius: var(--radius-lg);
          padding: 18px 12px;
          border: 1px solid var(--line);
        }
        .feat-item {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 8px;
        }
        .feat-icon {
          width: 46px;
          height: 46px;
          border-radius: 14px;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: transform 0.15s ease;
        }
        .feat-item:active .feat-icon {
          transform: scale(0.92);
        }
        .feat-label {
          font-size: 12px;
          color: var(--text);
          font-weight: 500;
        }
      `})]})}function tS(e){if(!e)return!0;const t=e.toLowerCase();return t==="success"||t==="成功"||t==="已核销"||t==="verified"}function nS({status:e}){const t=tS(e),n=t?"已核销":e||"已核销";return o.jsxs("span",{className:`badge ${t?"badge-success":"badge-neutral"}`,children:[o.jsx(se,{size:12,strokeWidth:2.4}),n]})}function rS(){const[e,t]=b.useState([]),[n,r]=b.useState(!0);async function s(){try{const i=await Q.get("/bapp/records"),a=Array.isArray(i)?i:(i==null?void 0:i.list)||[];t(a)}catch(i){const a=i instanceof Error?i.message:"记录加载失败";D.show({content:a,icon:"fail"})}finally{r(!1)}}return b.useEffect(()=>{s()},[]),o.jsxs("div",{className:"page",children:[o.jsxs(Ft,{onRefresh:s,children:[o.jsxs("header",{className:"rec-header",children:[o.jsx("p",{className:"dash-greeting",children:"核销流水"}),o.jsx("h1",{className:"page-title",children:"核销记录"}),o.jsx("p",{className:"page-subtitle",children:"查看最近的券核销与交易明细"})]}),o.jsxs("div",{className:"rec-summary",children:[o.jsxs("div",{className:"rec-summary-item",children:[o.jsx("span",{className:"rec-summary-num",children:e.length}),o.jsx("span",{className:"rec-summary-label",children:"记录总数"})]}),o.jsx("div",{className:"rec-summary-divider"}),o.jsxs("div",{className:"rec-summary-item",children:[o.jsx(Wr,{size:18,strokeWidth:2,color:"var(--primary)"}),o.jsx("span",{className:"rec-summary-label",children:"实时同步"})]})]}),n?o.jsx("div",{className:"card-list",children:[0,1,2].map(i=>o.jsxs("div",{className:"card rec-card",children:[o.jsx("div",{className:"skeleton",style:{width:90,height:18}}),o.jsx("div",{className:"skeleton",style:{width:"50%",height:13,marginTop:10}}),o.jsxs("div",{className:"rec-card-foot",style:{marginTop:14},children:[o.jsx("div",{className:"skeleton",style:{width:80,height:22}}),o.jsx("div",{className:"skeleton",style:{width:60,height:20}})]})]},i))}):e.length===0?o.jsxs("div",{className:"card empty-state",children:[o.jsx(_t,{size:40,strokeWidth:1.5,className:"empty-icon"}),o.jsx("div",{children:"暂无核销记录"}),o.jsx("div",{className:"rec-empty-sub",children:"核销券后记录将显示在此处"})]}):o.jsx("div",{className:"card-list",children:e.map((i,a)=>o.jsxs("article",{className:"card rec-card",children:[o.jsxs("div",{className:"rec-card-top",children:[o.jsxs("span",{className:"rec-order-no",children:[o.jsx(Wr,{size:13,strokeWidth:2.2}),i.orderNo||`单号 ${a+1}`]}),o.jsx(nS,{status:i.status})]}),o.jsxs("div",{className:"rec-card-meta",children:[o.jsxs("div",{className:"rec-meta-row",children:[o.jsx(St,{size:14,strokeWidth:2,className:"rec-meta-icon"}),o.jsx("span",{className:"rec-meta-label",children:"会员"}),o.jsx("span",{className:"rec-meta-value",children:i.memberName||"—"})]}),o.jsxs("div",{className:"rec-meta-row",children:[o.jsx(zg,{size:14,strokeWidth:2,className:"rec-meta-icon"}),o.jsx("span",{className:"rec-meta-label",children:"券名称"}),o.jsx("span",{className:"rec-meta-value",children:i.couponName||"—"})]}),o.jsxs("div",{className:"rec-meta-row",children:[o.jsx(He,{size:14,strokeWidth:2,className:"rec-meta-icon"}),o.jsx("span",{className:"rec-meta-label",children:"时间"}),o.jsx("span",{className:"rec-meta-value rec-meta-time",children:i.time||"—"})]})]}),o.jsxs("div",{className:"rec-card-foot",children:[o.jsx("span",{className:"rec-amount-label",children:"核销金额"}),o.jsxs("span",{className:"rec-amount",children:["¥",Number(i.amount??0).toFixed(2)]})]})]},i.id??i.orderNo??a))})]}),o.jsx("style",{children:`
        .rec-header {
          padding: 8px 4px 16px;
        }
        .rec-summary {
          display: flex;
          align-items: center;
          gap: 12px;
          background: var(--bg-elevated);
          border-radius: var(--radius-md);
          padding: 14px 18px;
          border: 1px solid var(--line);
          box-shadow: var(--shadow-xs);
          margin-bottom: 14px;
        }
        .rec-summary-item {
          display: flex;
          align-items: center;
          gap: 8px;
          flex: 1;
        }
        .rec-summary-num {
          font-size: 20px;
          font-weight: 700;
          color: var(--ink);
          letter-spacing: -0.01em;
        }
        .rec-summary-label {
          font-size: 12px;
          color: var(--text-soft);
        }
        .rec-summary-divider {
          width: 1px;
          height: 24px;
          background: var(--line);
        }
        .card-list {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        .rec-card {
          padding: 16px 18px;
        }
        .rec-card-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }
        .rec-order-no {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 12px;
          color: var(--text-soft);
          font-weight: 600;
          letter-spacing: 0.02em;
        }
        .rec-card-meta {
          margin-top: 14px;
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
        .rec-meta-row {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 13px;
        }
        .rec-meta-icon {
          color: var(--text-muted);
          flex-shrink: 0;
        }
        .rec-meta-label {
          color: var(--text-muted);
          width: 48px;
          flex-shrink: 0;
        }
        .rec-meta-value {
          color: var(--ink);
          font-weight: 500;
          flex: 1;
        }
        .rec-meta-time {
          color: var(--text-soft);
          font-weight: 400;
          font-size: 12px;
        }
        .rec-card-foot {
          margin-top: 16px;
          padding-top: 14px;
          border-top: 1px dashed var(--line);
          display: flex;
          align-items: center;
          justify-content: space-between;
        }
        .rec-amount-label {
          font-size: 12px;
          color: var(--text-muted);
        }
        .rec-amount {
          font-size: 20px;
          font-weight: 700;
          color: var(--ink);
          letter-spacing: -0.01em;
        }
        .rec-empty-sub {
          font-size: 12px;
          color: var(--text-muted);
          margin-top: 2px;
        }
      `})]})}function sS(){const[e,t]=b.useState(""),[n,r]=b.useState(!1),[s,i]=b.useState(null),a=b.useRef(null);async function l(u){var f;u.preventDefault();const d=e.trim();if(!d){D.show({content:"请输入核销码",icon:"fail"}),(f=a.current)==null||f.focus();return}r(!0),i(null);try{const g=await Q.post("/bapp/coupon-verify",{code:d});i(g),D.show({content:"核销成功",icon:"success"})}catch(g){const y=g instanceof Error?g.message:"核销失败，请核对核销码";D.show({content:y,icon:"fail"})}finally{r(!1)}}function c(){var u;t(""),i(null),(u=a.current)==null||u.focus()}return o.jsxs("div",{className:"page",children:[o.jsxs("header",{className:"cv-header",children:[o.jsx("div",{className:"cv-header-mark",children:o.jsx(Jn,{size:26,strokeWidth:2.2,color:"#fff"})}),o.jsx("h1",{className:"cv-title",children:"券核销"}),o.jsx("p",{className:"cv-sub",children:"输入或扫描会员的核销码，完成券核销"})]}),o.jsxs("form",{className:"cv-form",onSubmit:l,children:[o.jsx("label",{className:"field-label",children:"核销码"}),o.jsxs("div",{className:"cv-input-wrap",children:[o.jsxs("div",{className:"field cv-field",children:[o.jsx("span",{className:"field-icon",children:o.jsx(ta,{size:20,strokeWidth:2})}),o.jsx("input",{ref:a,type:"text",value:e,onChange:u=>t(u.target.value),placeholder:"请输入核销码",autoCapitalize:"none",autoCorrect:"off",maxLength:64,disabled:n})]}),o.jsx("button",{type:"button",className:"cv-scan-btn","aria-label":"扫描核销码",onClick:()=>D.show({content:"扫码功能即将开放",icon:"todo"}),children:o.jsx(Jn,{size:20,strokeWidth:2})})]}),o.jsxs("button",{type:"submit",className:"btn btn-primary btn-block cv-submit",disabled:n||!e.trim(),children:[n?"核销中…":"立即核销",!n&&o.jsx(se,{size:18,strokeWidth:2.4})]})]}),s&&o.jsxs("div",{className:"cv-result",children:[o.jsxs("div",{className:"cv-result-banner",children:[o.jsx("div",{className:"cv-result-check",children:o.jsx(se,{size:40,strokeWidth:2.2,color:"#fff"})}),o.jsx("h2",{className:"cv-result-title",children:"核销成功"}),o.jsx("p",{className:"cv-result-sub",children:s.orderNo?`订单号 ${s.orderNo}`:"券已成功核销"})]}),o.jsxs("div",{className:"card cv-result-card",children:[o.jsxs("div",{className:"cv-result-row",children:[o.jsx("span",{className:"cv-result-icon",style:{background:"var(--primary-soft)",color:"var(--primary)"},children:o.jsx(St,{size:16,strokeWidth:2.2})}),o.jsx("span",{className:"cv-result-label",children:"会员姓名"}),o.jsx("span",{className:"cv-result-value",children:s.memberName||"—"})]}),s.memberPhone&&o.jsxs("div",{className:"cv-result-row",children:[o.jsx("span",{className:"cv-result-icon",style:{background:"var(--primary-soft)",color:"var(--primary)"},children:o.jsx(Nd,{size:16,strokeWidth:2.2})}),o.jsx("span",{className:"cv-result-label",children:"联系方式"}),o.jsx("span",{className:"cv-result-value",children:s.memberPhone})]}),o.jsxs("div",{className:"cv-result-row",children:[o.jsx("span",{className:"cv-result-icon",style:{background:"var(--accent-soft)",color:"var(--accent-deep)"},children:o.jsx(zg,{size:16,strokeWidth:2.2})}),o.jsx("span",{className:"cv-result-label",children:"券名称"}),o.jsx("span",{className:"cv-result-value",children:s.couponName||"—"})]}),s.couponValue!==void 0&&o.jsxs("div",{className:"cv-result-row",children:[o.jsx("span",{className:"cv-result-icon",style:{background:"var(--accent-soft)",color:"var(--accent-deep)"},children:o.jsx(Lt,{size:16,strokeWidth:2.2})}),o.jsx("span",{className:"cv-result-label",children:"券面值"}),o.jsx("span",{className:"cv-result-value",children:s.couponValue?`¥${Number(s.couponValue).toFixed(2)}`:"—"})]}),s.validUntil&&o.jsxs("div",{className:"cv-result-row",children:[o.jsx("span",{className:"cv-result-icon",style:{background:"var(--line-soft)",color:"var(--text-soft)"},children:o.jsx(He,{size:16,strokeWidth:2.2})}),o.jsx("span",{className:"cv-result-label",children:"有效期至"}),o.jsx("span",{className:"cv-result-value",children:s.validUntil})]})]}),o.jsxs("button",{type:"button",className:"btn btn-ghost btn-block cv-again",onClick:c,children:[o.jsx(Ri,{size:16,strokeWidth:2.2}),"继续核销下一张"]})]}),o.jsx("style",{children:`
        .cv-header {
          text-align: center;
          padding: 14px 4px 22px;
        }
        .cv-header-mark {
          width: 64px;
          height: 64px;
          border-radius: 20px;
          margin: 0 auto 16px;
          background: linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%);
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 12px 28px rgba(37, 99, 235, 0.32);
        }
        .cv-title {
          font-size: 22px;
          font-weight: 700;
          letter-spacing: -0.02em;
        }
        .cv-sub {
          margin-top: 6px;
          font-size: 13px;
          color: var(--text-muted);
        }
        .cv-form {
          background: var(--bg-elevated);
          border-radius: var(--radius-lg);
          padding: 20px 18px;
          box-shadow: var(--shadow-sm);
          border: 1px solid rgba(232, 236, 243, 0.7);
        }
        .cv-input-wrap {
          display: flex;
          gap: 10px;
          margin-top: 8px;
        }
        .cv-field {
          flex: 1;
          height: 58px;
        }
        .cv-scan-btn {
          width: 58px;
          height: 58px;
          border-radius: var(--radius-md);
          background: var(--primary-soft);
          color: var(--primary);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          transition: transform 0.15s ease;
        }
        .cv-scan-btn:active {
          transform: scale(0.95);
        }
        .cv-submit {
          margin-top: 16px;
          height: 52px;
          font-size: 16px;
        }
        .cv-result {
          margin-top: 20px;
          animation: cvPop 0.35s cubic-bezier(0.16, 1, 0.3, 1);
        }
        @keyframes cvPop {
          0% { opacity: 0; transform: translateY(8px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        .cv-result-banner {
          text-align: center;
          padding: 24px 0 18px;
        }
        .cv-result-check {
          width: 72px;
          height: 72px;
          border-radius: 50%;
          margin: 0 auto 14px;
          background: linear-gradient(135deg, #16a34a 0%, #15803d 100%);
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 12px 28px rgba(22, 163, 74, 0.32);
        }
        .cv-result-title {
          font-size: 20px;
          font-weight: 700;
          color: var(--success);
          letter-spacing: -0.01em;
        }
        .cv-result-sub {
          margin-top: 4px;
          font-size: 12px;
          color: var(--text-muted);
        }
        .cv-result-card {
          padding: 8px 18px;
        }
        .cv-result-row {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 14px 0;
          border-bottom: 1px solid var(--line-soft);
        }
        .cv-result-row:last-child {
          border-bottom: none;
        }
        .cv-result-icon {
          width: 32px;
          height: 32px;
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }
        .cv-result-label {
          font-size: 13px;
          color: var(--text-muted);
          width: 70px;
          flex-shrink: 0;
        }
        .cv-result-value {
          flex: 1;
          text-align: right;
          font-size: 14px;
          font-weight: 600;
          color: var(--ink);
        }
        .cv-again {
          margin-top: 14px;
        }
      `})]})}const iS=[1,2,3,4,6,8];function oS(){const[e,t]=b.useState(""),[n,r]=b.useState(2),[s,i]=b.useState(!1),[a,l]=b.useState(null);function c(f){return f.trim().toUpperCase()}async function u(f){f.preventDefault();const g=c(e);if(!g){D.show({content:"请输入车牌号",icon:"fail"});return}if(g.length<7){D.show({content:"车牌号格式有误",icon:"fail"});return}i(!0),l(null);try{const y=await Q.post("/bapp/parking-issue",{plate:g,hours:n});l({...y,plate:y.plate||g,hours:y.hours??n}),D.show({content:"停车券发放成功",icon:"success"})}catch(y){const h=y instanceof Error?y.message:"发放失败，请重试";D.show({content:h,icon:"fail"})}finally{i(!1)}}function d(){t(""),r(2),l(null)}return o.jsxs("div",{className:"page",children:[o.jsxs("header",{className:"pi-header",children:[o.jsx("div",{className:"pi-header-mark",children:o.jsx(wd,{size:26,strokeWidth:2.2,color:"#fff"})}),o.jsx("h1",{className:"pi-title",children:"停车券发放"}),o.jsx("p",{className:"pi-sub",children:"为顾客车牌发放停车优惠时长"})]}),o.jsxs("form",{className:"pi-form",onSubmit:u,children:[o.jsx("label",{className:"field-label",children:"车牌号"}),o.jsxs("div",{className:"pi-plate",children:[o.jsx("div",{className:"pi-plate-badge",children:"京"}),o.jsxs("div",{className:"field pi-plate-field",children:[o.jsx("span",{className:"field-icon",children:o.jsx(oi,{size:20,strokeWidth:2})}),o.jsx("input",{type:"text",value:e,onChange:f=>t(f.target.value.toUpperCase()),placeholder:"如 A12345",autoCapitalize:"characters",autoCorrect:"off",maxLength:8,disabled:s})]})]}),o.jsxs("p",{className:"pi-tip",children:[o.jsx(Sg,{size:12,strokeWidth:2}),"请输入完整车牌号（含省份简称后字符）"]}),o.jsxs("div",{className:"pi-hours",children:[o.jsxs("label",{className:"field-label",children:[o.jsx(He,{size:14,strokeWidth:2.2}),"优惠时长"]}),o.jsx("div",{className:"pi-hours-grid",children:iS.map(f=>{const g=f===n;return o.jsxs("button",{type:"button",className:`pi-hour-chip${g?" active":""}`,onClick:()=>r(f),disabled:s,children:[o.jsx("span",{className:"pi-hour-num",children:f}),o.jsx("span",{className:"pi-hour-unit",children:"小时"})]},f)})})]}),o.jsxs("button",{type:"submit",className:"btn btn-accent btn-block pi-submit",disabled:s||!e.trim(),children:[s?"发放中…":`发放 ${n} 小时停车券`,!s&&o.jsx(se,{size:18,strokeWidth:2.4})]})]}),a&&o.jsxs("div",{className:"pi-result",children:[o.jsxs("div",{className:"pi-result-banner",children:[o.jsx("div",{className:"pi-result-check",children:o.jsx(se,{size:40,strokeWidth:2.2,color:"#fff"})}),o.jsx("h2",{className:"pi-result-title",children:"发放成功"}),o.jsx("p",{className:"pi-result-sub",children:a.orderNo?`单号 ${a.orderNo}`:"停车券已发放至车牌"})]}),o.jsxs("div",{className:"card pi-result-card",children:[o.jsxs("div",{className:"pi-plate-display",children:[o.jsx(oi,{size:18,strokeWidth:2.2,color:"var(--accent-deep)"}),o.jsx("span",{className:"pi-plate-display-text",children:a.plate})]}),o.jsxs("div",{className:"pi-result-meta",children:[o.jsxs("div",{className:"pi-result-meta-item",children:[o.jsx("span",{className:"pi-result-meta-label",children:"优惠时长"}),o.jsxs("span",{className:"pi-result-meta-value text-accent",children:[a.hours," 小时"]})]}),a.validUntil&&o.jsxs("div",{className:"pi-result-meta-item",children:[o.jsx("span",{className:"pi-result-meta-label",children:"有效期至"}),o.jsx("span",{className:"pi-result-meta-value",children:a.validUntil})]})]})]}),o.jsxs("button",{type:"button",className:"btn btn-ghost btn-block pi-again",onClick:d,children:[o.jsx(Ri,{size:16,strokeWidth:2.2}),"继续发放"]})]}),o.jsx("style",{children:`
        .pi-header {
          text-align: center;
          padding: 14px 4px 22px;
        }
        .pi-header-mark {
          width: 64px;
          height: 64px;
          border-radius: 20px;
          margin: 0 auto 16px;
          background: linear-gradient(135deg, #c9a86a 0%, #b3934f 100%);
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 12px 28px rgba(201, 168, 106, 0.32);
        }
        .pi-title {
          font-size: 22px;
          font-weight: 700;
          letter-spacing: -0.02em;
        }
        .pi-sub {
          margin-top: 6px;
          font-size: 13px;
          color: var(--text-muted);
        }
        .pi-form {
          background: var(--bg-elevated);
          border-radius: var(--radius-lg);
          padding: 20px 18px;
          box-shadow: var(--shadow-sm);
          border: 1px solid rgba(232, 236, 243, 0.7);
        }
        .pi-plate {
          display: flex;
          gap: 10px;
          margin-top: 8px;
        }
        .pi-plate-badge {
          width: 58px;
          height: 58px;
          border-radius: var(--radius-md);
          background: linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%);
          color: #fff;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 26px;
          font-weight: 700;
          flex-shrink: 0;
          box-shadow: 0 6px 14px rgba(37, 99, 235, 0.25);
        }
        .pi-plate-field {
          flex: 1;
          height: 58px;
        }
        .pi-plate-field input {
          letter-spacing: 0.18em;
          font-weight: 600;
          text-transform: uppercase;
        }
        .pi-tip {
          margin-top: 10px;
          display: flex;
          align-items: center;
          gap: 5px;
          font-size: 11px;
          color: var(--text-muted);
        }
        .pi-hours {
          margin-top: 22px;
        }
        .pi-hours .field-label {
          display: inline-flex;
          align-items: center;
          gap: 5px;
        }
        .pi-hours-grid {
          margin-top: 8px;
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 10px;
        }
        .pi-hour-chip {
          padding: 12px 0;
          border-radius: var(--radius-md);
          background: var(--bg);
          border: 1.5px solid var(--line);
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 1px;
          transition: all 0.15s ease;
        }
        .pi-hour-chip.active {
          background: var(--accent-soft);
          border-color: var(--accent);
          box-shadow: 0 0 0 3px rgba(201, 168, 106, 0.12);
        }
        .pi-hour-num {
          font-size: 18px;
          font-weight: 700;
          color: var(--ink);
          letter-spacing: -0.01em;
        }
        .pi-hour-chip.active .pi-hour-num {
          color: var(--accent-deep);
        }
        .pi-hour-unit {
          font-size: 11px;
          color: var(--text-muted);
        }
        .pi-submit {
          margin-top: 24px;
          height: 52px;
          font-size: 16px;
        }
        .pi-result {
          margin-top: 20px;
          animation: piPop 0.35s cubic-bezier(0.16, 1, 0.3, 1);
        }
        @keyframes piPop {
          0% { opacity: 0; transform: translateY(8px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        .pi-result-banner {
          text-align: center;
          padding: 24px 0 18px;
        }
        .pi-result-check {
          width: 72px;
          height: 72px;
          border-radius: 50%;
          margin: 0 auto 14px;
          background: linear-gradient(135deg, #16a34a 0%, #15803d 100%);
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 12px 28px rgba(22, 163, 74, 0.32);
        }
        .pi-result-title {
          font-size: 20px;
          font-weight: 700;
          color: var(--success);
          letter-spacing: -0.01em;
        }
        .pi-result-sub {
          margin-top: 4px;
          font-size: 12px;
          color: var(--text-muted);
        }
        .pi-result-card {
          padding: 20px 18px;
        }
        .pi-plate-display {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          padding: 14px;
          border-radius: var(--radius-md);
          background: var(--accent-soft);
          border: 1.5px dashed var(--accent);
        }
        .pi-plate-display-text {
          font-size: 22px;
          font-weight: 700;
          color: var(--ink);
          letter-spacing: 0.16em;
        }
        .pi-result-meta {
          margin-top: 16px;
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        .pi-result-meta-item {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }
        .pi-result-meta-label {
          font-size: 13px;
          color: var(--text-muted);
        }
        .pi-result-meta-value {
          font-size: 15px;
          font-weight: 700;
          color: var(--ink);
        }
        .pi-again {
          margin-top: 14px;
        }
      `})]})}function aS(e){if(!e)return!0;const t=e.toLowerCase();return t==="success"||t==="成功"||t==="已发放"||t==="issued"}function lS({status:e}){const t=aS(e),n=t?"已发放":e||"已发放";return o.jsxs("span",{className:`badge ${t?"badge-success":"badge-neutral"}`,children:[o.jsx(se,{size:12,strokeWidth:2.4}),n]})}function cS(){const[e,t]=b.useState([]),[n,r]=b.useState(!0);async function s(){try{const i=await Q.get("/bapp/parking-issue"),a=Array.isArray(i)?i:(i==null?void 0:i.list)||[];t(a)}catch(i){const a=i instanceof Error?i.message:"记录加载失败";D.show({content:a,icon:"fail"})}finally{r(!1)}}return b.useEffect(()=>{s()},[]),o.jsxs("div",{className:"page",children:[o.jsxs(Ft,{onRefresh:s,children:[o.jsxs("header",{className:"pr-header",children:[o.jsx("p",{className:"dash-greeting",children:"停车优惠"}),o.jsx("h1",{className:"page-title",children:"停车券发放记录"}),o.jsx("p",{className:"page-subtitle",children:"查看为顾客发放的停车优惠明细"})]}),o.jsxs("div",{className:"pr-summary",children:[o.jsxs("div",{className:"pr-summary-item",children:[o.jsx("span",{className:"pr-summary-num",children:e.length}),o.jsx("span",{className:"pr-summary-label",children:"发放记录"})]}),o.jsx("div",{className:"pr-summary-divider"}),o.jsxs("div",{className:"pr-summary-item",children:[o.jsx(wd,{size:18,strokeWidth:2,color:"var(--accent-deep)"}),o.jsx("span",{className:"pr-summary-label",children:"实时同步"})]})]}),n?o.jsx("div",{className:"card-list",children:[0,1,2].map(i=>o.jsxs("div",{className:"card pr-card",children:[o.jsxs("div",{className:"pr-card-top",children:[o.jsx("div",{className:"skeleton",style:{width:90,height:18}}),o.jsx("div",{className:"skeleton",style:{width:60,height:20}})]}),o.jsx("div",{className:"skeleton",style:{width:"50%",height:12,marginTop:14}}),o.jsx("div",{className:"skeleton",style:{width:"70%",height:12,marginTop:8}})]},i))}):e.length===0?o.jsxs("div",{className:"card empty-state",children:[o.jsx(_t,{size:40,strokeWidth:1.5,className:"empty-icon"}),o.jsx("div",{children:"暂无发放记录"}),o.jsx("div",{className:"pr-empty-sub",children:"为顾客发放停车券后记录将显示在此处"})]}):o.jsx("div",{className:"card-list",children:e.map((i,a)=>o.jsxs("article",{className:"card pr-card",children:[o.jsxs("div",{className:"pr-card-top",children:[o.jsxs("span",{className:"pr-plate",children:[o.jsx(oi,{size:14,strokeWidth:2.2}),i.plate||"—"]}),o.jsx(lS,{status:i.status})]}),o.jsxs("div",{className:"pr-card-meta",children:[o.jsxs("div",{className:"pr-meta-row",children:[o.jsx(He,{size:14,strokeWidth:2,className:"pr-meta-icon"}),o.jsx("span",{className:"pr-meta-label",children:"优惠时长"}),o.jsx("span",{className:"pr-meta-value pr-meta-hours",children:i.hours!==void 0?`${Number(i.hours)} 小时`:"—"})]}),o.jsxs("div",{className:"pr-meta-row",children:[o.jsx(Sg,{size:14,strokeWidth:2,className:"pr-meta-icon"}),o.jsx("span",{className:"pr-meta-label",children:"发放原因"}),o.jsx("span",{className:"pr-meta-value pr-meta-reason",children:i.reason||"—"})]})]})]},i.id??i.plate??a))})]}),o.jsx("style",{children:`
        .pr-header {
          padding: 8px 4px 16px;
        }
        .pr-summary {
          display: flex;
          align-items: center;
          gap: 12px;
          background: var(--bg-elevated);
          border-radius: var(--radius-md);
          padding: 14px 18px;
          border: 1px solid var(--line);
          box-shadow: var(--shadow-xs);
          margin-bottom: 14px;
        }
        .pr-summary-item {
          display: flex;
          align-items: center;
          gap: 8px;
          flex: 1;
        }
        .pr-summary-num {
          font-size: 20px;
          font-weight: 700;
          color: var(--ink);
          letter-spacing: -0.01em;
        }
        .pr-summary-label {
          font-size: 12px;
          color: var(--text-soft);
        }
        .pr-summary-divider {
          width: 1px;
          height: 24px;
          background: var(--line);
        }
        .card-list {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        .pr-card {
          padding: 16px 18px;
        }
        .pr-card-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
        }
        .pr-plate {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 16px;
          font-weight: 700;
          color: var(--ink);
          letter-spacing: 0.08em;
        }
        .pr-plate > svg {
          color: var(--accent-deep);
        }
        .pr-card-meta {
          margin-top: 14px;
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
        .pr-meta-row {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 13px;
        }
        .pr-meta-icon {
          color: var(--text-muted);
          flex-shrink: 0;
        }
        .pr-meta-label {
          color: var(--text-muted);
          width: 60px;
          flex-shrink: 0;
        }
        .pr-meta-value {
          color: var(--ink);
          font-weight: 500;
          flex: 1;
        }
        .pr-meta-hours {
          color: var(--accent-deep);
          font-weight: 700;
        }
        .pr-meta-reason {
          color: var(--text-soft);
          font-weight: 400;
          font-size: 12px;
        }
        .pr-empty-sub {
          font-size: 12px;
          color: var(--text-muted);
          margin-top: 2px;
        }
      `})]})}function uS(e){if(!e)return!0;const t=e.toLowerCase();return t==="success"||t==="成功"||t==="已核销"||t==="verified"}function dS({status:e}){const t=uS(e),n=t?"已核销":e||"已核销";return o.jsxs("span",{className:`badge ${t?"badge-success":"badge-neutral"}`,children:[o.jsx(se,{size:12,strokeWidth:2.4}),n]})}function fS(){const[e,t]=b.useState(""),[n,r]=b.useState(!1),[s,i]=b.useState(null),[a,l]=b.useState([]),[c,u]=b.useState(!0),d=b.useRef(null);async function f(){try{const h=await Q.get("/bapp/order-verify"),w=Array.isArray(h)?h:(h==null?void 0:h.list)||[];l(w)}catch(h){const w=h instanceof Error?h.message:"记录加载失败";D.show({content:w,icon:"fail"})}finally{u(!1)}}b.useEffect(()=>{f()},[]);async function g(h){var k;h.preventDefault();const w=e.trim();if(!w){D.show({content:"请输入订单号",icon:"fail"}),(k=d.current)==null||k.focus();return}r(!0),i(null);try{const v=await Q.post("/bapp/order-verify",{orderNo:w});i(v),D.show({content:"核销成功",icon:"success"}),f()}catch(v){const x=v instanceof Error?v.message:"核销失败，请核对订单号";D.show({content:x,icon:"fail"})}finally{r(!1)}}function y(){var h;t(""),i(null),(h=d.current)==null||h.focus()}return o.jsxs("div",{className:"page",children:[o.jsxs("header",{className:"ov-header",children:[o.jsx("div",{className:"ov-header-mark",children:o.jsx(Jn,{size:26,strokeWidth:2.2,color:"#fff"})}),o.jsx("h1",{className:"ov-title",children:"订单核销"}),o.jsx("p",{className:"ov-sub",children:"输入订单号，完成订单核销"})]}),o.jsxs("form",{className:"ov-form",onSubmit:g,children:[o.jsx("label",{className:"field-label",children:"订单号"}),o.jsxs("div",{className:"field ov-field",children:[o.jsx("span",{className:"field-icon",children:o.jsx(Wr,{size:20,strokeWidth:2})}),o.jsx("input",{ref:d,type:"text",value:e,onChange:h=>t(h.target.value),placeholder:"请输入订单号",autoCapitalize:"none",autoCorrect:"off",maxLength:64,disabled:n})]}),o.jsxs("button",{type:"submit",className:"btn btn-primary btn-block ov-submit",disabled:n||!e.trim(),children:[n?"核销中…":"立即核销",!n&&o.jsx(se,{size:18,strokeWidth:2.4})]})]}),s&&o.jsxs("div",{className:"ov-result",children:[o.jsxs("div",{className:"ov-result-banner",children:[o.jsx("div",{className:"ov-result-check",children:o.jsx(se,{size:40,strokeWidth:2.2,color:"#fff"})}),o.jsx("h2",{className:"ov-result-title",children:"核销成功"}),o.jsx("p",{className:"ov-result-sub",children:s.orderNo?`订单号 ${s.orderNo}`:"订单已成功核销"})]}),o.jsxs("div",{className:"card ov-result-card",children:[o.jsxs("div",{className:"ov-result-row",children:[o.jsx("span",{className:"ov-result-icon",style:{background:"var(--primary-soft)",color:"var(--primary)"},children:o.jsx(St,{size:16,strokeWidth:2.2})}),o.jsx("span",{className:"ov-result-label",children:"会员姓名"}),o.jsx("span",{className:"ov-result-value",children:s.memberName||"—"})]}),s.amount!==void 0&&o.jsxs("div",{className:"ov-result-row",children:[o.jsx("span",{className:"ov-result-icon",style:{background:"var(--accent-soft)",color:"var(--accent-deep)"},children:o.jsx(Lt,{size:16,strokeWidth:2.2})}),o.jsx("span",{className:"ov-result-label",children:"订单金额"}),o.jsx("span",{className:"ov-result-value",children:s.amount?`¥${Number(s.amount).toFixed(2)}`:"—"})]}),o.jsxs("div",{className:"ov-result-row",children:[o.jsx("span",{className:"ov-result-icon",style:{background:"var(--line-soft)",color:"var(--text-soft)"},children:o.jsx(He,{size:16,strokeWidth:2.2})}),o.jsx("span",{className:"ov-result-label",children:"核销时间"}),o.jsx("span",{className:"ov-result-value",children:s.time||"—"})]})]}),o.jsxs("button",{type:"button",className:"btn btn-ghost btn-block ov-again",onClick:y,children:[o.jsx(Ri,{size:16,strokeWidth:2.2}),"继续核销下一单"]})]}),o.jsxs("section",{className:"ov-list-section",children:[o.jsxs("div",{className:"ov-list-head",children:[o.jsx("h3",{className:"ov-list-title",children:"最近核销记录"}),o.jsxs("span",{className:"ov-list-count",children:[a.length," 条"]})]}),c?o.jsx("div",{className:"card-list",children:[0,1,2].map(h=>o.jsxs("div",{className:"card ov-record-card",children:[o.jsxs("div",{className:"ov-record-top",children:[o.jsx("div",{className:"skeleton",style:{width:120,height:16}}),o.jsx("div",{className:"skeleton",style:{width:60,height:20}})]}),o.jsx("div",{className:"skeleton",style:{width:"50%",height:12,marginTop:12}}),o.jsx("div",{className:"skeleton",style:{width:"40%",height:12,marginTop:8}})]},h))}):a.length===0?o.jsxs("div",{className:"card empty-state",children:[o.jsx(_t,{size:40,strokeWidth:1.5,className:"empty-icon"}),o.jsx("div",{children:"暂无核销记录"}),o.jsx("div",{className:"ov-empty-sub",children:"核销订单后记录将显示在此处"})]}):o.jsx("div",{className:"card-list",children:a.map((h,w)=>o.jsxs("article",{className:"card ov-record-card",children:[o.jsxs("div",{className:"ov-record-top",children:[o.jsxs("span",{className:"ov-order-no",children:[o.jsx(Wr,{size:13,strokeWidth:2.2}),h.orderNo||`单号 ${w+1}`]}),o.jsx(dS,{status:h.status})]}),o.jsxs("div",{className:"ov-record-meta",children:[o.jsxs("div",{className:"ov-meta-row",children:[o.jsx(St,{size:14,strokeWidth:2,className:"ov-meta-icon"}),o.jsx("span",{className:"ov-meta-label",children:"会员"}),o.jsx("span",{className:"ov-meta-value",children:h.memberName||"—"})]}),o.jsxs("div",{className:"ov-meta-row",children:[o.jsx(He,{size:14,strokeWidth:2,className:"ov-meta-icon"}),o.jsx("span",{className:"ov-meta-label",children:"时间"}),o.jsx("span",{className:"ov-meta-value ov-meta-time",children:h.time||"—"})]})]})]},h.id??h.orderNo??w))})]}),o.jsx("style",{children:`
        .ov-header {
          text-align: center;
          padding: 14px 4px 22px;
        }
        .ov-header-mark {
          width: 64px;
          height: 64px;
          border-radius: 20px;
          margin: 0 auto 16px;
          background: linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%);
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 12px 28px rgba(37, 99, 235, 0.32);
        }
        .ov-title {
          font-size: 22px;
          font-weight: 700;
          letter-spacing: -0.02em;
        }
        .ov-sub {
          margin-top: 6px;
          font-size: 13px;
          color: var(--text-muted);
        }
        .ov-form {
          background: var(--bg-elevated);
          border-radius: var(--radius-lg);
          padding: 20px 18px;
          box-shadow: var(--shadow-sm);
          border: 1px solid rgba(232, 236, 243, 0.7);
        }
        .ov-field {
          margin-top: 8px;
          height: 58px;
        }
        .ov-submit {
          margin-top: 16px;
          height: 52px;
          font-size: 16px;
        }
        .ov-result {
          margin-top: 20px;
          animation: ovPop 0.35s cubic-bezier(0.16, 1, 0.3, 1);
        }
        @keyframes ovPop {
          0% { opacity: 0; transform: translateY(8px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        .ov-result-banner {
          text-align: center;
          padding: 24px 0 18px;
        }
        .ov-result-check {
          width: 72px;
          height: 72px;
          border-radius: 50%;
          margin: 0 auto 14px;
          background: linear-gradient(135deg, #16a34a 0%, #15803d 100%);
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 12px 28px rgba(22, 163, 74, 0.32);
        }
        .ov-result-title {
          font-size: 20px;
          font-weight: 700;
          color: var(--success);
          letter-spacing: -0.01em;
        }
        .ov-result-sub {
          margin-top: 4px;
          font-size: 12px;
          color: var(--text-muted);
        }
        .ov-result-card {
          padding: 8px 18px;
        }
        .ov-result-row {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 14px 0;
          border-bottom: 1px solid var(--line-soft);
        }
        .ov-result-row:last-child {
          border-bottom: none;
        }
        .ov-result-icon {
          width: 32px;
          height: 32px;
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }
        .ov-result-label {
          font-size: 13px;
          color: var(--text-muted);
          width: 70px;
          flex-shrink: 0;
        }
        .ov-result-value {
          flex: 1;
          text-align: right;
          font-size: 14px;
          font-weight: 600;
          color: var(--ink);
        }
        .ov-again {
          margin-top: 14px;
        }
        .ov-list-section {
          margin-top: 28px;
        }
        .ov-list-head {
          display: flex;
          align-items: baseline;
          justify-content: space-between;
          margin-bottom: 12px;
          padding: 0 4px;
        }
        .ov-list-title {
          font-size: 15px;
          font-weight: 700;
          color: var(--ink);
          letter-spacing: -0.01em;
        }
        .ov-list-count {
          font-size: 12px;
          color: var(--text-muted);
        }
        .card-list {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        .ov-record-card {
          padding: 16px 18px;
        }
        .ov-record-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }
        .ov-order-no {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 12px;
          color: var(--text-soft);
          font-weight: 600;
          letter-spacing: 0.02em;
        }
        .ov-record-meta {
          margin-top: 14px;
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
        .ov-meta-row {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 13px;
        }
        .ov-meta-icon {
          color: var(--text-muted);
          flex-shrink: 0;
        }
        .ov-meta-label {
          color: var(--text-muted);
          width: 48px;
          flex-shrink: 0;
        }
        .ov-meta-value {
          color: var(--ink);
          font-weight: 500;
          flex: 1;
        }
        .ov-meta-time {
          color: var(--text-soft);
          font-weight: 400;
          font-size: 12px;
        }
        .ov-empty-sub {
          font-size: 12px;
          color: var(--text-muted);
          margin-top: 2px;
        }
      `})]})}function pS(e){if(!e)return!0;const t=e.toLowerCase();return t==="success"||t==="成功"||t==="已核销"||t==="verified"}function hS({status:e}){const t=pS(e),n=t?"已核销":e||"已核销";return o.jsxs("span",{className:`badge ${t?"badge-success":"badge-neutral"}`,children:[o.jsx(se,{size:12,strokeWidth:2.4}),n]})}function mS(){const[e,t]=b.useState(""),[n,r]=b.useState(!1),[s,i]=b.useState(null),[a,l]=b.useState([]),[c,u]=b.useState(!0),d=b.useRef(null);async function f(){try{const h=await Q.get("/bapp/group-verify"),w=Array.isArray(h)?h:(h==null?void 0:h.list)||[];l(w)}catch(h){const w=h instanceof Error?h.message:"记录加载失败";D.show({content:w,icon:"fail"})}finally{u(!1)}}b.useEffect(()=>{f()},[]);async function g(h){var k;h.preventDefault();const w=e.trim();if(!w){D.show({content:"请输入拼团核销码",icon:"fail"}),(k=d.current)==null||k.focus();return}r(!0),i(null);try{const v=await Q.post("/bapp/group-verify",{code:w});i(v),D.show({content:"核销成功",icon:"success"}),f()}catch(v){const x=v instanceof Error?v.message:"核销失败，请核对核销码";D.show({content:x,icon:"fail"})}finally{r(!1)}}function y(){var h;t(""),i(null),(h=d.current)==null||h.focus()}return o.jsxs("div",{className:"page",children:[o.jsxs("header",{className:"gv-header",children:[o.jsx("div",{className:"gv-header-mark",children:o.jsx(Jn,{size:26,strokeWidth:2.2,color:"#fff"})}),o.jsx("h1",{className:"gv-title",children:"拼团核销"}),o.jsx("p",{className:"gv-sub",children:"输入拼团核销码，完成拼团核销"})]}),o.jsxs("form",{className:"gv-form",onSubmit:g,children:[o.jsx("label",{className:"field-label",children:"拼团核销码"}),o.jsxs("div",{className:"field gv-field",children:[o.jsx("span",{className:"field-icon",children:o.jsx(ta,{size:20,strokeWidth:2})}),o.jsx("input",{ref:d,type:"text",value:e,onChange:h=>t(h.target.value),placeholder:"请输入拼团核销码",autoCapitalize:"none",autoCorrect:"off",maxLength:64,disabled:n})]}),o.jsxs("button",{type:"submit",className:"btn btn-primary btn-block gv-submit",disabled:n||!e.trim(),children:[n?"核销中…":"立即核销",!n&&o.jsx(se,{size:18,strokeWidth:2.4})]})]}),s&&o.jsxs("div",{className:"gv-result",children:[o.jsxs("div",{className:"gv-result-banner",children:[o.jsx("div",{className:"gv-result-check",children:o.jsx(se,{size:40,strokeWidth:2.2,color:"#fff"})}),o.jsx("h2",{className:"gv-result-title",children:"核销成功"}),o.jsx("p",{className:"gv-result-sub",children:s.code?`核销码 ${s.code}`:"拼团已成功核销"})]}),o.jsxs("div",{className:"card gv-result-card",children:[o.jsxs("div",{className:"gv-result-row",children:[o.jsx("span",{className:"gv-result-icon",style:{background:"var(--accent-soft)",color:"var(--accent-deep)"},children:o.jsx(_g,{size:16,strokeWidth:2.2})}),o.jsx("span",{className:"gv-result-label",children:"核销码"}),o.jsx("span",{className:"gv-result-value",children:s.code||"—"})]}),o.jsxs("div",{className:"gv-result-row",children:[o.jsx("span",{className:"gv-result-icon",style:{background:"var(--primary-soft)",color:"var(--primary)"},children:o.jsx(St,{size:16,strokeWidth:2.2})}),o.jsx("span",{className:"gv-result-label",children:"会员姓名"}),o.jsx("span",{className:"gv-result-value",children:s.memberName||"—"})]}),o.jsxs("div",{className:"gv-result-row",children:[o.jsx("span",{className:"gv-result-icon",style:{background:"var(--line-soft)",color:"var(--text-soft)"},children:o.jsx(He,{size:16,strokeWidth:2.2})}),o.jsx("span",{className:"gv-result-label",children:"核销时间"}),o.jsx("span",{className:"gv-result-value",children:s.time||"—"})]})]}),o.jsxs("button",{type:"button",className:"btn btn-ghost btn-block gv-again",onClick:y,children:[o.jsx(Ri,{size:16,strokeWidth:2.2}),"继续核销下一单"]})]}),o.jsxs("section",{className:"gv-list-section",children:[o.jsxs("div",{className:"gv-list-head",children:[o.jsx("h3",{className:"gv-list-title",children:"最近核销记录"}),o.jsxs("span",{className:"gv-list-count",children:[a.length," 条"]})]}),c?o.jsx("div",{className:"card-list",children:[0,1,2].map(h=>o.jsxs("div",{className:"card gv-record-card",children:[o.jsxs("div",{className:"gv-record-top",children:[o.jsx("div",{className:"skeleton",style:{width:120,height:16}}),o.jsx("div",{className:"skeleton",style:{width:60,height:20}})]}),o.jsx("div",{className:"skeleton",style:{width:"50%",height:12,marginTop:12}}),o.jsx("div",{className:"skeleton",style:{width:"40%",height:12,marginTop:8}})]},h))}):a.length===0?o.jsxs("div",{className:"card empty-state",children:[o.jsx(_t,{size:40,strokeWidth:1.5,className:"empty-icon"}),o.jsx("div",{children:"暂无核销记录"}),o.jsx("div",{className:"gv-empty-sub",children:"核销拼团后记录将显示在此处"})]}):o.jsx("div",{className:"card-list",children:a.map((h,w)=>o.jsxs("article",{className:"card gv-record-card",children:[o.jsxs("div",{className:"gv-record-top",children:[o.jsxs("span",{className:"gv-order-no",children:[o.jsx(ta,{size:13,strokeWidth:2.2}),h.code||`核销码 ${w+1}`]}),o.jsx(hS,{status:h.status})]}),o.jsxs("div",{className:"gv-record-meta",children:[o.jsxs("div",{className:"gv-meta-row",children:[o.jsx(St,{size:14,strokeWidth:2,className:"gv-meta-icon"}),o.jsx("span",{className:"gv-meta-label",children:"会员"}),o.jsx("span",{className:"gv-meta-value",children:h.memberName||"—"})]}),o.jsxs("div",{className:"gv-meta-row",children:[o.jsx(He,{size:14,strokeWidth:2,className:"gv-meta-icon"}),o.jsx("span",{className:"gv-meta-label",children:"时间"}),o.jsx("span",{className:"gv-meta-value gv-meta-time",children:h.time||"—"})]})]})]},h.id??h.code??w))})]}),o.jsx("style",{children:`
        .gv-header {
          text-align: center;
          padding: 14px 4px 22px;
        }
        .gv-header-mark {
          width: 64px;
          height: 64px;
          border-radius: 20px;
          margin: 0 auto 16px;
          background: linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%);
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 12px 28px rgba(37, 99, 235, 0.32);
        }
        .gv-title {
          font-size: 22px;
          font-weight: 700;
          letter-spacing: -0.02em;
        }
        .gv-sub {
          margin-top: 6px;
          font-size: 13px;
          color: var(--text-muted);
        }
        .gv-form {
          background: var(--bg-elevated);
          border-radius: var(--radius-lg);
          padding: 20px 18px;
          box-shadow: var(--shadow-sm);
          border: 1px solid rgba(232, 236, 243, 0.7);
        }
        .gv-field {
          margin-top: 8px;
          height: 58px;
        }
        .gv-submit {
          margin-top: 16px;
          height: 52px;
          font-size: 16px;
        }
        .gv-result {
          margin-top: 20px;
          animation: gvPop 0.35s cubic-bezier(0.16, 1, 0.3, 1);
        }
        @keyframes gvPop {
          0% { opacity: 0; transform: translateY(8px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        .gv-result-banner {
          text-align: center;
          padding: 24px 0 18px;
        }
        .gv-result-check {
          width: 72px;
          height: 72px;
          border-radius: 50%;
          margin: 0 auto 14px;
          background: linear-gradient(135deg, #16a34a 0%, #15803d 100%);
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 12px 28px rgba(22, 163, 74, 0.32);
        }
        .gv-result-title {
          font-size: 20px;
          font-weight: 700;
          color: var(--success);
          letter-spacing: -0.01em;
        }
        .gv-result-sub {
          margin-top: 4px;
          font-size: 12px;
          color: var(--text-muted);
        }
        .gv-result-card {
          padding: 8px 18px;
        }
        .gv-result-row {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 14px 0;
          border-bottom: 1px solid var(--line-soft);
        }
        .gv-result-row:last-child {
          border-bottom: none;
        }
        .gv-result-icon {
          width: 32px;
          height: 32px;
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }
        .gv-result-label {
          font-size: 13px;
          color: var(--text-muted);
          width: 70px;
          flex-shrink: 0;
        }
        .gv-result-value {
          flex: 1;
          text-align: right;
          font-size: 14px;
          font-weight: 600;
          color: var(--ink);
        }
        .gv-again {
          margin-top: 14px;
        }
        .gv-list-section {
          margin-top: 28px;
        }
        .gv-list-head {
          display: flex;
          align-items: baseline;
          justify-content: space-between;
          margin-bottom: 12px;
          padding: 0 4px;
        }
        .gv-list-title {
          font-size: 15px;
          font-weight: 700;
          color: var(--ink);
          letter-spacing: -0.01em;
        }
        .gv-list-count {
          font-size: 12px;
          color: var(--text-muted);
        }
        .card-list {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        .gv-record-card {
          padding: 16px 18px;
        }
        .gv-record-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }
        .gv-order-no {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 12px;
          color: var(--text-soft);
          font-weight: 600;
          letter-spacing: 0.02em;
        }
        .gv-record-meta {
          margin-top: 14px;
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
        .gv-meta-row {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 13px;
        }
        .gv-meta-icon {
          color: var(--text-muted);
          flex-shrink: 0;
        }
        .gv-meta-label {
          color: var(--text-muted);
          width: 48px;
          flex-shrink: 0;
        }
        .gv-meta-value {
          color: var(--ink);
          font-weight: 500;
          flex: 1;
        }
        .gv-meta-time {
          color: var(--text-soft);
          font-weight: 400;
          font-size: 12px;
        }
        .gv-empty-sub {
          font-size: 12px;
          color: var(--text-muted);
          margin-top: 2px;
        }
      `})]})}function gS(e){if(!e)return!0;const t=e.toLowerCase();return t==="success"||t==="成功"||t==="已核销"||t==="verified"}function vS({status:e}){const t=gS(e),n=t?"已核销":e||"已核销";return o.jsxs("span",{className:`badge ${t?"badge-success":"badge-neutral"}`,children:[o.jsx(se,{size:12,strokeWidth:2.4}),n]})}function xS(){const[e,t]=b.useState(""),[n,r]=b.useState(!1),[s,i]=b.useState(null),[a,l]=b.useState([]),[c,u]=b.useState(!0),d=b.useRef(null);async function f(){try{const h=await Q.get("/bapp/activity-verify"),w=Array.isArray(h)?h:(h==null?void 0:h.list)||[];l(w)}catch(h){const w=h instanceof Error?h.message:"记录加载失败";D.show({content:w,icon:"fail"})}finally{u(!1)}}b.useEffect(()=>{f()},[]);async function g(h){var k;h.preventDefault();const w=e.trim();if(!w){D.show({content:"请输入活动核销码",icon:"fail"}),(k=d.current)==null||k.focus();return}r(!0),i(null);try{const v=await Q.post("/bapp/activity-verify",{code:w});i(v),D.show({content:"核销成功",icon:"success"}),f()}catch(v){const x=v instanceof Error?v.message:"核销失败，请核对核销码";D.show({content:x,icon:"fail"})}finally{r(!1)}}function y(){var h;t(""),i(null),(h=d.current)==null||h.focus()}return o.jsxs("div",{className:"page",children:[o.jsxs("header",{className:"av-header",children:[o.jsx("div",{className:"av-header-mark",children:o.jsx(Jn,{size:26,strokeWidth:2.2,color:"#fff"})}),o.jsx("h1",{className:"av-title",children:"活动核销"}),o.jsx("p",{className:"av-sub",children:"输入活动核销码，完成活动核销"})]}),o.jsxs("form",{className:"av-form",onSubmit:g,children:[o.jsx("label",{className:"field-label",children:"活动核销码"}),o.jsxs("div",{className:"field av-field",children:[o.jsx("span",{className:"field-icon",children:o.jsx(ta,{size:20,strokeWidth:2})}),o.jsx("input",{ref:d,type:"text",value:e,onChange:h=>t(h.target.value),placeholder:"请输入活动核销码",autoCapitalize:"none",autoCorrect:"off",maxLength:64,disabled:n})]}),o.jsxs("button",{type:"submit",className:"btn btn-primary btn-block av-submit",disabled:n||!e.trim(),children:[n?"核销中…":"立即核销",!n&&o.jsx(se,{size:18,strokeWidth:2.4})]})]}),s&&o.jsxs("div",{className:"av-result",children:[o.jsxs("div",{className:"av-result-banner",children:[o.jsx("div",{className:"av-result-check",children:o.jsx(se,{size:40,strokeWidth:2.2,color:"#fff"})}),o.jsx("h2",{className:"av-result-title",children:"核销成功"}),o.jsx("p",{className:"av-result-sub",children:s.activity?`活动 ${s.activity}`:"活动已成功核销"})]}),o.jsxs("div",{className:"card av-result-card",children:[o.jsxs("div",{className:"av-result-row",children:[o.jsx("span",{className:"av-result-icon",style:{background:"var(--accent-soft)",color:"var(--accent-deep)"},children:o.jsx(Rp,{size:16,strokeWidth:2.2})}),o.jsx("span",{className:"av-result-label",children:"活动名称"}),o.jsx("span",{className:"av-result-value",children:s.activity||"—"})]}),o.jsxs("div",{className:"av-result-row",children:[o.jsx("span",{className:"av-result-icon",style:{background:"var(--primary-soft)",color:"var(--primary)"},children:o.jsx(St,{size:16,strokeWidth:2.2})}),o.jsx("span",{className:"av-result-label",children:"会员姓名"}),o.jsx("span",{className:"av-result-value",children:s.memberName||"—"})]}),o.jsxs("div",{className:"av-result-row",children:[o.jsx("span",{className:"av-result-icon",style:{background:"var(--line-soft)",color:"var(--text-soft)"},children:o.jsx(He,{size:16,strokeWidth:2.2})}),o.jsx("span",{className:"av-result-label",children:"核销时间"}),o.jsx("span",{className:"av-result-value",children:s.time||"—"})]})]}),o.jsxs("button",{type:"button",className:"btn btn-ghost btn-block av-again",onClick:y,children:[o.jsx(Ri,{size:16,strokeWidth:2.2}),"继续核销下一单"]})]}),o.jsxs("section",{className:"av-list-section",children:[o.jsxs("div",{className:"av-list-head",children:[o.jsx("h3",{className:"av-list-title",children:"最近核销记录"}),o.jsxs("span",{className:"av-list-count",children:[a.length," 条"]})]}),c?o.jsx("div",{className:"card-list",children:[0,1,2].map(h=>o.jsxs("div",{className:"card av-record-card",children:[o.jsxs("div",{className:"av-record-top",children:[o.jsx("div",{className:"skeleton",style:{width:120,height:16}}),o.jsx("div",{className:"skeleton",style:{width:60,height:20}})]}),o.jsx("div",{className:"skeleton",style:{width:"50%",height:12,marginTop:12}}),o.jsx("div",{className:"skeleton",style:{width:"40%",height:12,marginTop:8}})]},h))}):a.length===0?o.jsxs("div",{className:"card empty-state",children:[o.jsx(_t,{size:40,strokeWidth:1.5,className:"empty-icon"}),o.jsx("div",{children:"暂无核销记录"}),o.jsx("div",{className:"av-empty-sub",children:"核销活动后记录将显示在此处"})]}):o.jsx("div",{className:"card-list",children:a.map((h,w)=>o.jsxs("article",{className:"card av-record-card",children:[o.jsxs("div",{className:"av-record-top",children:[o.jsxs("span",{className:"av-activity-name",children:[o.jsx(Rp,{size:13,strokeWidth:2.2}),h.activity||`活动 ${w+1}`]}),o.jsx(vS,{status:h.status})]}),o.jsxs("div",{className:"av-record-meta",children:[o.jsxs("div",{className:"av-meta-row",children:[o.jsx(St,{size:14,strokeWidth:2,className:"av-meta-icon"}),o.jsx("span",{className:"av-meta-label",children:"会员"}),o.jsx("span",{className:"av-meta-value",children:h.memberName||"—"})]}),o.jsxs("div",{className:"av-meta-row",children:[o.jsx(He,{size:14,strokeWidth:2,className:"av-meta-icon"}),o.jsx("span",{className:"av-meta-label",children:"时间"}),o.jsx("span",{className:"av-meta-value av-meta-time",children:h.time||"—"})]})]})]},h.id??`${h.activity}-${w}`))})]}),o.jsx("style",{children:`
        .av-header {
          text-align: center;
          padding: 14px 4px 22px;
        }
        .av-header-mark {
          width: 64px;
          height: 64px;
          border-radius: 20px;
          margin: 0 auto 16px;
          background: linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%);
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 12px 28px rgba(37, 99, 235, 0.32);
        }
        .av-title {
          font-size: 22px;
          font-weight: 700;
          letter-spacing: -0.02em;
        }
        .av-sub {
          margin-top: 6px;
          font-size: 13px;
          color: var(--text-muted);
        }
        .av-form {
          background: var(--bg-elevated);
          border-radius: var(--radius-lg);
          padding: 20px 18px;
          box-shadow: var(--shadow-sm);
          border: 1px solid rgba(232, 236, 243, 0.7);
        }
        .av-field {
          margin-top: 8px;
          height: 58px;
        }
        .av-submit {
          margin-top: 16px;
          height: 52px;
          font-size: 16px;
        }
        .av-result {
          margin-top: 20px;
          animation: avPop 0.35s cubic-bezier(0.16, 1, 0.3, 1);
        }
        @keyframes avPop {
          0% { opacity: 0; transform: translateY(8px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        .av-result-banner {
          text-align: center;
          padding: 24px 0 18px;
        }
        .av-result-check {
          width: 72px;
          height: 72px;
          border-radius: 50%;
          margin: 0 auto 14px;
          background: linear-gradient(135deg, #16a34a 0%, #15803d 100%);
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 12px 28px rgba(22, 163, 74, 0.32);
        }
        .av-result-title {
          font-size: 20px;
          font-weight: 700;
          color: var(--success);
          letter-spacing: -0.01em;
        }
        .av-result-sub {
          margin-top: 4px;
          font-size: 12px;
          color: var(--text-muted);
        }
        .av-result-card {
          padding: 8px 18px;
        }
        .av-result-row {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 14px 0;
          border-bottom: 1px solid var(--line-soft);
        }
        .av-result-row:last-child {
          border-bottom: none;
        }
        .av-result-icon {
          width: 32px;
          height: 32px;
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }
        .av-result-label {
          font-size: 13px;
          color: var(--text-muted);
          width: 70px;
          flex-shrink: 0;
        }
        .av-result-value {
          flex: 1;
          text-align: right;
          font-size: 14px;
          font-weight: 600;
          color: var(--ink);
        }
        .av-again {
          margin-top: 14px;
        }
        .av-list-section {
          margin-top: 28px;
        }
        .av-list-head {
          display: flex;
          align-items: baseline;
          justify-content: space-between;
          margin-bottom: 12px;
          padding: 0 4px;
        }
        .av-list-title {
          font-size: 15px;
          font-weight: 700;
          color: var(--ink);
          letter-spacing: -0.01em;
        }
        .av-list-count {
          font-size: 12px;
          color: var(--text-muted);
        }
        .card-list {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        .av-record-card {
          padding: 16px 18px;
        }
        .av-record-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
        }
        .av-activity-name {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 13px;
          color: var(--ink);
          font-weight: 600;
          letter-spacing: -0.01em;
          min-width: 0;
          overflow: hidden;
        }
        .av-activity-name > svg {
          flex-shrink: 0;
          color: var(--accent-deep);
        }
        .av-record-meta {
          margin-top: 14px;
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
        .av-meta-row {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 13px;
        }
        .av-meta-icon {
          color: var(--text-muted);
          flex-shrink: 0;
        }
        .av-meta-label {
          color: var(--text-muted);
          width: 48px;
          flex-shrink: 0;
        }
        .av-meta-value {
          color: var(--ink);
          font-weight: 500;
          flex: 1;
        }
        .av-meta-time {
          color: var(--text-soft);
          font-weight: 400;
          font-size: 12px;
        }
        .av-empty-sub {
          font-size: 12px;
          color: var(--text-muted);
          margin-top: 2px;
        }
      `})]})}function yS(e){if(!e)return!0;const t=e.toLowerCase();return t==="success"||t==="成功"||t==="已核销"||t==="verified"}function bS({status:e}){const t=yS(e),n=t?"正常":e||"正常";return o.jsxs("span",{className:`badge ${t?"badge-success":"badge-neutral"}`,children:[o.jsx(se,{size:12,strokeWidth:2.4}),n]})}function wS(){const[e,t]=b.useState([]),[n,r]=b.useState(!0),[s,i]=b.useState(0),[a,l]=b.useState(0),[c,u]=b.useState(0);async function d(){try{const f=await Q.get("/bapp/verify-stats"),g=Array.isArray(f)?f:(f==null?void 0:f.list)||[],y=g.reduce((x,m)=>x+(Number(m.count)||0),0),h=g.reduce((x,m)=>x+(Number(m.amount)||0),0),w=Array.isArray(f)?y:(f==null?void 0:f.totalCount)??y,k=Array.isArray(f)?h:(f==null?void 0:f.totalAmount)??h,v=Array.isArray(f)?g.length?y/g.length:0:(f==null?void 0:f.avgCount)??(g.length?y/g.length:0);t(g),i(w),l(k),u(v)}catch(f){const g=f instanceof Error?f.message:"统计加载失败";D.show({content:g,icon:"fail"})}finally{r(!1)}}return b.useEffect(()=>{d()},[]),o.jsxs("div",{className:"page",children:[o.jsxs(Ft,{onRefresh:d,children:[o.jsxs("header",{className:"vs-header",children:[o.jsx("p",{className:"dash-greeting",children:"核销概览"}),o.jsx("h1",{className:"page-title",children:"核销统计"}),o.jsx("p",{className:"page-subtitle",children:"查看每日核销数据与汇总趋势"})]}),o.jsxs("div",{className:"vs-summary",children:[o.jsxs("div",{className:"vs-summary-tile",children:[o.jsx("span",{className:"vs-summary-icon",style:{background:"var(--primary-soft)",color:"var(--primary)"},children:o.jsx(_g,{size:18,strokeWidth:2.2})}),o.jsx("span",{className:"vs-summary-label",children:"总核销次数"}),o.jsxs("span",{className:"vs-summary-value",children:[n?"—":s,o.jsx("span",{className:"vs-summary-suffix",children:"次"})]})]}),o.jsxs("div",{className:"vs-summary-tile",children:[o.jsx("span",{className:"vs-summary-icon",style:{background:"var(--accent-soft)",color:"var(--accent-deep)"},children:o.jsx(Lt,{size:18,strokeWidth:2.2})}),o.jsx("span",{className:"vs-summary-label",children:"总核销金额"}),o.jsx("span",{className:"vs-summary-value",children:n?"—":`¥${a.toFixed(2)}`})]}),o.jsxs("div",{className:"vs-summary-tile",children:[o.jsx("span",{className:"vs-summary-icon",style:{background:"var(--success-soft)",color:"var(--success)"},children:o.jsx(Zn,{size:18,strokeWidth:2.2})}),o.jsx("span",{className:"vs-summary-label",children:"日均次数"}),o.jsxs("span",{className:"vs-summary-value",children:[n?"—":c.toFixed(1),o.jsx("span",{className:"vs-summary-suffix",children:"次/天"})]})]})]}),o.jsxs("div",{className:"vs-list-head",children:[o.jsxs("h3",{className:"vs-list-title",children:[o.jsx(Xn,{size:15,strokeWidth:2.2}),"每日核销明细"]}),o.jsxs("span",{className:"vs-list-count",children:[e.length," 天"]})]}),n?o.jsx("div",{className:"card-list",children:[0,1,2,3].map(f=>o.jsxs("div",{className:"card vs-day-card",children:[o.jsxs("div",{className:"vs-day-top",children:[o.jsx("div",{className:"skeleton",style:{width:110,height:18}}),o.jsx("div",{className:"skeleton",style:{width:70,height:22}})]}),o.jsxs("div",{className:"vs-day-foot",children:[o.jsx("div",{className:"skeleton",style:{width:80,height:12}}),o.jsx("div",{className:"skeleton",style:{width:50,height:12}})]})]},f))}):e.length===0?o.jsxs("div",{className:"card empty-state",children:[o.jsx(_t,{size:40,strokeWidth:1.5,className:"empty-icon"}),o.jsx("div",{children:"暂无核销数据"}),o.jsx("div",{className:"vs-empty-sub",children:"核销后将自动生成每日统计"})]}):o.jsx("div",{className:"card-list",children:e.map((f,g)=>o.jsxs("article",{className:"card vs-day-card",children:[o.jsxs("div",{className:"vs-day-top",children:[o.jsxs("span",{className:"vs-day-date",children:[o.jsx(Xn,{size:14,strokeWidth:2.2}),f.date||`第 ${g+1} 天`]}),o.jsx(bS,{status:f.status})]}),o.jsxs("div",{className:"vs-day-foot",children:[o.jsxs("div",{className:"vs-day-metric",children:[o.jsx(bd,{size:13,strokeWidth:2.2,className:"vs-day-metric-icon"}),o.jsx("span",{className:"vs-day-metric-label",children:"核销次数"}),o.jsxs("span",{className:"vs-day-metric-value",children:[Number(f.count??0)," 次"]})]}),o.jsxs("div",{className:"vs-day-metric vs-day-metric--amount",children:[o.jsx(Lt,{size:13,strokeWidth:2.2,className:"vs-day-metric-icon"}),o.jsx("span",{className:"vs-day-metric-label",children:"核销金额"}),o.jsxs("span",{className:"vs-day-metric-value vs-day-amount",children:["¥",Number(f.amount??0).toFixed(2)]})]})]})]},f.id??f.date??g))})]}),o.jsx("style",{children:`
        .vs-header {
          padding: 8px 4px 16px;
        }
        .vs-summary {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 10px;
          margin-bottom: 22px;
        }
        .vs-summary-tile {
          background: var(--bg-elevated);
          border-radius: var(--radius-md);
          padding: 14px 12px;
          border: 1px solid rgba(232, 236, 243, 0.7);
          box-shadow: var(--shadow-xs);
          display: flex;
          flex-direction: column;
          gap: 6px;
        }
        .vs-summary-icon {
          width: 32px;
          height: 32px;
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .vs-summary-label {
          font-size: 11px;
          color: var(--text-muted);
          font-weight: 500;
        }
        .vs-summary-value {
          font-size: 17px;
          font-weight: 700;
          color: var(--ink);
          letter-spacing: -0.02em;
          line-height: 1.2;
        }
        .vs-summary-suffix {
          font-size: 11px;
          color: var(--text-soft);
          font-weight: 500;
          margin-left: 2px;
        }
        .vs-list-head {
          display: flex;
          align-items: baseline;
          justify-content: space-between;
          margin-bottom: 12px;
          padding: 0 4px;
        }
        .vs-list-title {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 15px;
          font-weight: 700;
          color: var(--ink);
          letter-spacing: -0.01em;
        }
        .vs-list-count {
          font-size: 12px;
          color: var(--text-muted);
        }
        .card-list {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        .vs-day-card {
          padding: 16px 18px;
        }
        .vs-day-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }
        .vs-day-date {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 14px;
          font-weight: 600;
          color: var(--ink);
          letter-spacing: -0.01em;
        }
        .vs-day-date > svg {
          color: var(--primary);
        }
        .vs-day-foot {
          margin-top: 14px;
          padding-top: 14px;
          border-top: 1px dashed var(--line);
          display: flex;
          align-items: center;
          gap: 20px;
        }
        .vs-day-metric {
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 12px;
          min-width: 0;
        }
        .vs-day-metric-icon {
          color: var(--text-muted);
          flex-shrink: 0;
        }
        .vs-day-metric-label {
          color: var(--text-muted);
        }
        .vs-day-metric-value {
          color: var(--ink);
          font-weight: 600;
        }
        .vs-day-metric--amount {
          margin-left: auto;
        }
        .vs-day-amount {
          color: var(--accent-deep);
          font-size: 15px;
          font-weight: 700;
          letter-spacing: -0.01em;
        }
        .vs-empty-sub {
          font-size: 12px;
          color: var(--text-muted);
          margin-top: 2px;
        }
      `})]})}function pr(e){const t=Number(e??0);return Number.isNaN(t)?"0":t.toLocaleString("zh-CN",{maximumFractionDigits:2})}function kS(e){if(!e)return"—";const t=e.match(/(\d{1,4})[-/年](\d{1,2})[-/月](\d{1,2})/);return t?`${t[2].padStart(2,"0")}-${t[3].padStart(2,"0")}`:e.length>5?e.slice(-5):e}function jS(){const[e,t]=b.useState([]),[n,r]=b.useState({totalRevenue:0,totalOrders:0,avgTicket:0}),[s,i]=b.useState(!0);async function a(){try{const u=await Q.get("/bapp/sales-stats");if(Array.isArray(u)){t(u);const d=u.reduce((y,h)=>y+Number(h.revenue??0),0),f=u.reduce((y,h)=>y+Number(h.orders??0),0),g=f>0?d/f:0;r({totalRevenue:d,totalOrders:f,avgTicket:g})}else t((u==null?void 0:u.list)||[]),r({totalRevenue:Number((u==null?void 0:u.totalRevenue)??0),totalOrders:Number((u==null?void 0:u.totalOrders)??0),avgTicket:Number((u==null?void 0:u.avgTicket)??0)})}catch(u){const d=u instanceof Error?u.message:"销售统计加载失败";D.show({content:d,icon:"fail"})}finally{i(!1)}}b.useEffect(()=>{a()},[]);const l=e.slice(0,7),c=Math.max(1,...l.map(u=>Number(u.revenue??0)));return o.jsxs("div",{className:"page",children:[o.jsxs(Ft,{onRefresh:a,children:[o.jsxs("header",{className:"ss-header",children:[o.jsx("p",{className:"dash-greeting",children:"经营分析"}),o.jsx("h1",{className:"page-title",children:"销售统计"}),o.jsx("p",{className:"page-subtitle",children:"查看每日营收与订单趋势"})]}),o.jsxs("div",{className:"ss-summary",children:[o.jsxs("div",{className:"ss-summary-hero",children:[o.jsx("div",{className:"ss-summary-icon",children:o.jsx(Sd,{size:20,strokeWidth:2.2})}),o.jsx("div",{className:"ss-summary-label",children:"总营收"}),o.jsxs("div",{className:"ss-summary-value",children:["¥",pr(n.totalRevenue)]})]}),o.jsxs("div",{className:"ss-summary-grid",children:[o.jsxs("div",{className:"ss-summary-tile",children:[o.jsx("div",{className:"ss-summary-tile-icon",style:{background:"var(--success-soft)",color:"var(--success)"},children:o.jsx(_d,{size:16,strokeWidth:2.2})}),o.jsx("div",{className:"ss-summary-tile-value",children:pr(n.totalOrders)}),o.jsx("div",{className:"ss-summary-tile-label",children:"总订单"})]}),o.jsxs("div",{className:"ss-summary-tile",children:[o.jsx("div",{className:"ss-summary-tile-icon",style:{background:"var(--accent-soft)",color:"var(--accent-deep)"},children:o.jsx(Zn,{size:16,strokeWidth:2.2})}),o.jsxs("div",{className:"ss-summary-tile-value",children:["¥",pr(n.avgTicket)]}),o.jsx("div",{className:"ss-summary-tile-label",children:"客单价"})]})]})]}),o.jsxs("section",{className:"card ss-chart-card",children:[o.jsxs("div",{className:"card-title",children:[o.jsx(Zn,{size:14,strokeWidth:2.2}),"近期营收趋势"]}),s?o.jsx("div",{className:"ss-chart",children:[0,1,2,3,4,5,6].map(u=>o.jsxs("div",{className:"ss-chart-col",children:[o.jsx("div",{className:"skeleton",style:{width:"100%",height:"60%",borderRadius:6}}),o.jsx("div",{className:"skeleton",style:{width:"80%",height:10,marginTop:8}})]},u))}):l.length===0?o.jsxs("div",{className:"empty-state",style:{padding:"24px 16px"},children:[o.jsx(_t,{size:32,strokeWidth:1.6,className:"empty-icon"}),o.jsx("div",{children:"暂无销售数据"})]}):o.jsx("div",{className:"ss-chart",children:l.map((u,d)=>{const f=Number(u.revenue??0),g=Math.max(6,Math.round(f/c*100)),y=f===c&&f>0;return o.jsxs("div",{className:"ss-chart-col",children:[o.jsx("div",{className:"ss-chart-bar-wrap",children:o.jsx("div",{className:`ss-chart-bar ${y?"peak":""}`,style:{height:`${g}%`},children:o.jsxs("span",{className:"ss-chart-bar-tip",children:["¥",pr(f)]})})}),o.jsx("span",{className:"ss-chart-label",children:kS(u.date)})]},u.id??d)})})]}),o.jsxs("section",{className:"card mt-12 ss-list-card",children:[o.jsxs("div",{className:"card-title",children:[o.jsx(Xn,{size:14,strokeWidth:2.2}),"每日明细"]}),s?o.jsx("div",{children:[0,1,2].map(u=>o.jsxs("div",{className:"ss-row",children:[o.jsx("div",{className:"skeleton",style:{width:70,height:14}}),o.jsxs("div",{style:{flex:1,textAlign:"right"},children:[o.jsx("div",{className:"skeleton",style:{width:60,height:14,marginLeft:"auto"}}),o.jsx("div",{className:"skeleton",style:{width:40,height:11,marginLeft:"auto",marginTop:6}})]})]},u))}):e.length===0?o.jsxs("div",{className:"empty-state",style:{padding:"24px 16px"},children:[o.jsx(_t,{size:32,strokeWidth:1.6,className:"empty-icon"}),o.jsx("div",{children:"暂无销售数据"})]}):o.jsx("div",{children:e.map((u,d)=>{const f=!u.status||(u.status||"").toLowerCase()==="success"||(u.status||"").toLowerCase()==="正常";return o.jsxs("div",{className:"ss-row",children:[o.jsxs("div",{className:"ss-row-left",children:[o.jsx("span",{className:"ss-row-date",children:u.date||"—"}),o.jsx("span",{className:`ss-row-tag ${f?"ok":"warn"}`,children:f?"正常":u.status||"正常"})]}),o.jsxs("div",{className:"ss-row-right",children:[o.jsxs("div",{className:"ss-row-revenue",children:["¥",pr(u.revenue)]}),o.jsxs("div",{className:"ss-row-orders",children:[pr(u.orders)," 单"]})]})]},u.id??d)})})]})]}),o.jsx("style",{children:`
        .ss-header {
          padding: 8px 4px 16px;
        }
        .ss-summary {
          display: flex;
          flex-direction: column;
          gap: 12px;
          margin-bottom: 14px;
        }
        .ss-summary-hero {
          padding: 20px 18px;
          border-radius: var(--radius-lg);
          background: linear-gradient(135deg, #1d4ed8 0%, #2563eb 100%);
          color: #fff;
          position: relative;
          overflow: hidden;
          box-shadow: 0 10px 24px rgba(37, 99, 235, 0.25);
        }
        .ss-summary-hero::after {
          content: '';
          position: absolute;
          right: -20px;
          top: -20px;
          width: 120px;
          height: 120px;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.08);
        }
        .ss-summary-icon {
          width: 40px;
          height: 40px;
          border-radius: 12px;
          background: rgba(255, 255, 255, 0.18);
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 12px;
          position: relative;
          z-index: 1;
        }
        .ss-summary-label {
          font-size: 12px;
          opacity: 0.88;
          position: relative;
          z-index: 1;
        }
        .ss-summary-value {
          font-size: 28px;
          font-weight: 700;
          letter-spacing: -0.02em;
          margin-top: 4px;
          position: relative;
          z-index: 1;
        }
        .ss-summary-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 12px;
        }
        .ss-summary-tile {
          background: var(--bg-elevated);
          border: 1px solid var(--line);
          border-radius: var(--radius-md);
          padding: 16px;
          box-shadow: var(--shadow-xs);
        }
        .ss-summary-tile-icon {
          width: 32px;
          height: 32px;
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 10px;
        }
        .ss-summary-tile-value {
          font-size: 18px;
          font-weight: 700;
          color: var(--ink);
          letter-spacing: -0.01em;
        }
        .ss-summary-tile-label {
          margin-top: 2px;
          font-size: 12px;
          color: var(--text-muted);
        }
        .ss-chart-card {
          padding: 18px;
        }
        .ss-chart {
          margin-top: 14px;
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 8px;
          height: 160px;
        }
        .ss-chart-col {
          flex: 1;
          display: flex;
          flex-direction: column;
          align-items: center;
          height: 100%;
          min-width: 0;
        }
        .ss-chart-bar-wrap {
          flex: 1;
          width: 100%;
          display: flex;
          align-items: flex-end;
          justify-content: center;
        }
        .ss-chart-bar {
          width: 100%;
          max-width: 28px;
          background: linear-gradient(180deg, #3b82f6 0%, #2563eb 100%);
          border-radius: 6px 6px 2px 2px;
          position: relative;
          transition: height 0.4s cubic-bezier(0.16, 1, 0.3, 1);
          min-height: 6px;
        }
        .ss-chart-bar.peak {
          background: linear-gradient(180deg, #c9a86a 0%, #b3934f 100%);
        }
        .ss-chart-bar-tip {
          position: absolute;
          top: -18px;
          left: 50%;
          transform: translateX(-50%);
          font-size: 10px;
          font-weight: 600;
          color: var(--text-soft);
          white-space: nowrap;
        }
        .ss-chart-label {
          margin-top: 8px;
          font-size: 10px;
          color: var(--text-muted);
          white-space: nowrap;
        }
        .ss-list-card {
          padding: 18px;
        }
        .ss-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 12px 0;
          border-bottom: 1px solid var(--line-soft);
        }
        .ss-row:last-child {
          border-bottom: none;
        }
        .ss-row-left {
          display: flex;
          align-items: center;
          gap: 8px;
        }
        .ss-row-date {
          font-size: 14px;
          font-weight: 600;
          color: var(--ink);
        }
        .ss-row-tag {
          font-size: 10px;
          font-weight: 600;
          padding: 2px 7px;
          border-radius: 999px;
        }
        .ss-row-tag.ok {
          background: var(--success-soft);
          color: var(--success);
        }
        .ss-row-tag.warn {
          background: var(--warning-soft);
          color: var(--warning);
        }
        .ss-row-right {
          text-align: right;
        }
        .ss-row-revenue {
          font-size: 15px;
          font-weight: 700;
          color: var(--ink);
          letter-spacing: -0.01em;
        }
        .ss-row-orders {
          margin-top: 2px;
          font-size: 11px;
          color: var(--text-muted);
        }
      `})]})}const wu="shop_profile_current",NS=["川菜","湘菜","粤菜","日料","韩餐","火锅","烧烤","咖啡茶饮","烘焙甜品","快餐","西餐","海鲜"];function Bh(){const e=Date.now();return{name:"泓盈·洋湖公寓 · 湘菜小院",phone:"0731-88888888",dialNumber:"073188888888",address:"湖南省长沙市岳麓区岳麓大道 88 号泓盈·洋湖公寓 8 栋 2 层",businessHours:"10:00 - 22:00",avgCost:88,status:"online",cuisines:["湘菜","川菜"],logo:"",banner:"",story:"10 年湘味传承，主打地道家常湘菜，选用本地新鲜食材，明档厨房看得见的美味。",dishes:[{id:`d1-${e}`,name:"招牌剁椒鱼头",price:128,image:"",desc:"新鲜雄鱼头 + 手工剁椒，蒸 15 分钟"},{id:`d2-${e}`,name:"小炒黄牛肉",price:68,image:"",desc:"招牌下饭菜，嫩滑牛肉 + 小米椒"},{id:`d3-${e}`,name:"干锅花菜",price:38,image:"",desc:"家常干锅系列，微辣"}]}}function co(){try{const t=localStorage.getItem(wu);if(t){const n=JSON.parse(t);return{...Bh(),...n}}}catch{}const e=Bh();return localStorage.setItem(wu,JSON.stringify(e)),e}function _S(e){localStorage.setItem(wu,JSON.stringify(e))}function Wh(e){return new Promise((t,n)=>{if(e.size>1024*1024){n(new Error("图片请小于 1MB"));return}const r=new FileReader;r.onload=()=>t(r.result),r.onerror=()=>n(r.error),r.readAsDataURL(e)})}function SS(){const[e,t]=b.useState(()=>co()),[n,r]=b.useState(!1),[s,i]=b.useState(!1),[a,l]=b.useState("basic"),[c,u]=b.useState(()=>co()),d=b.useRef({});function f(){u(JSON.parse(JSON.stringify(e))),r(!0)}function g(){u(JSON.parse(JSON.stringify(e))),r(!1)}function y(p,j){u(N=>({...N,[p]:j}))}async function h(){if(!c.name.trim()){D.show({content:"请输入店铺名称",icon:"fail"});return}if(!c.phone.trim()){D.show({content:"请输入联系电话",icon:"fail"});return}if(c.avgCost<0){D.show({content:"人均消费不能为负",icon:"fail"});return}i(!0),await new Promise(p=>setTimeout(p,300)),c.dialNumber.trim()||(c.dialNumber=c.phone.replace(/\D/g,"")),_S(c),t(JSON.parse(JSON.stringify(c))),r(!1),i(!1),D.show({content:"已保存，顾客端将同步更新",icon:"success"})}async function w(p,j){if(j)try{const N=await Wh(j);y(p,N)}catch(N){D.show({content:N.message||"图片读取失败",icon:"fail"})}}function k(){y("dishes",[...c.dishes,{id:`d-${Date.now()}`,name:"",price:0,image:"",desc:""}])}function v(p,j){y("dishes",c.dishes.map(N=>N.id===p?{...N,...j}:N))}function x(p){y("dishes",c.dishes.filter(j=>j.id!==p))}async function m(p,j){if(j)try{const N=await Wh(j);v(p,{image:N})}catch(N){D.show({content:N.message||"图片读取失败",icon:"fail"})}}return o.jsxs("div",{className:"page shop-info-page",children:[o.jsxs(Ft,{onRefresh:async()=>{t(co()),u(co())},children:[o.jsxs("div",{className:"si-header",children:[o.jsx("div",{className:"si-header-mark",children:o.jsx(yt,{size:28,strokeWidth:2})}),o.jsx("h1",{className:"si-title",children:"店铺宣传资料"}),o.jsx("p",{className:"si-sub",children:'顾客在小程序"店铺导览"中看到的内容'})]}),n&&o.jsxs("div",{className:"si-tabs",children:[o.jsx("button",{className:`si-tab ${a==="basic"?"active":""}`,onClick:()=>l("basic"),children:"基础信息"}),o.jsxs("button",{className:`si-tab ${a==="dishes"?"active":""}`,onClick:()=>l("dishes"),children:["推荐菜品 ",o.jsx("span",{className:"si-tab-count",children:c.dishes.length})]})]}),o.jsx("div",{className:"si-top-bar",children:n?o.jsxs("div",{className:"si-edit-actions",children:[o.jsxs("button",{className:"si-edit-btn si-edit-btn--ghost",onClick:g,disabled:s,children:[o.jsx(Og,{size:14})," 取消"]}),o.jsxs("button",{className:"si-edit-btn si-edit-btn--primary",onClick:h,disabled:s,children:[o.jsx(Ng,{size:14})," ",s?"保存中…":"保存全部"]})]}):o.jsxs("button",{className:"si-edit-btn si-edit-btn--primary",onClick:f,children:[o.jsx(Vb,{size:14})," 开始编辑"]})}),(!n||a==="basic")&&o.jsxs("div",{className:"si-card",children:[o.jsxs("div",{className:"si-banner-wrap",children:[(n?c.banner:e.banner)?o.jsx("img",{className:"si-banner",src:n?c.banner:e.banner,alt:"banner"}):o.jsxs("div",{className:"si-banner si-banner-empty",children:[o.jsx(Sb,{size:28}),o.jsx("span",{children:n?"点击上传品牌 Banner（3:1 横幅）":"暂无品牌 Banner"})]}),n&&o.jsxs("label",{className:"si-banner-upload",children:[o.jsx(zl,{size:14})," 上传 Banner",o.jsx("input",{type:"file",accept:"image/*",hidden:!0,onChange:p=>{var j;return w("banner",(j=p.target.files)==null?void 0:j[0])}})]})]}),o.jsxs("div",{className:"si-top-row",children:[o.jsxs("div",{className:"si-logo-wrap",children:[(n?c.logo:e.logo)?o.jsx("img",{className:"si-logo",src:n?c.logo:e.logo,alt:"logo"}):o.jsx("div",{className:"si-logo si-logo-empty",children:o.jsx(yt,{size:22})}),n&&o.jsxs("label",{className:"si-logo-upload",children:[o.jsx(zl,{size:11}),o.jsx("input",{type:"file",accept:"image/*",hidden:!0,onChange:p=>{var j;return w("logo",(j=p.target.files)==null?void 0:j[0])}})]})]}),o.jsxs("div",{className:"si-top-meta",children:[n?o.jsx("input",{className:"si-name-input",value:c.name,onChange:p=>y("name",p.target.value),placeholder:"门店名称"}):o.jsx("h2",{className:"si-name",children:e.name}),n?o.jsx("input",{className:"si-hours-input",value:c.businessHours,onChange:p=>y("businessHours",p.target.value),placeholder:"营业时间 例：10:00-22:00"}):o.jsxs("div",{className:"si-hours",children:[o.jsx(He,{size:12})," ",e.businessHours||"未设置营业时间"]})]})]}),o.jsxs("div",{className:"si-field-block",children:[o.jsxs("label",{className:"si-field-label",children:[o.jsx(Ol,{size:13})," 菜系"]}),n?o.jsx("div",{className:"si-cuisine-grid",children:NS.map(p=>{const j=c.cuisines.includes(p);return o.jsx("button",{type:"button",className:`si-cuisine-chip ${j?"on":""}`,onClick:()=>y("cuisines",j?c.cuisines.filter(N=>N!==p):[...c.cuisines,p]),children:p},p)})}):o.jsx("div",{className:"si-tag-row",children:(e.cuisines.length?e.cuisines:["未设置"]).map(p=>o.jsx("span",{className:"si-tag",children:p},p))})]}),o.jsxs("div",{className:"si-field-block",children:[o.jsxs("label",{className:"si-field-label",children:[o.jsx(bb,{size:13})," 人均消费（元/人）"]}),n?o.jsx("input",{className:"si-num-input",type:"number",min:0,value:c.avgCost,onChange:p=>y("avgCost",Number(p.target.value)||0)}):o.jsxs("div",{className:"si-readonly",children:["¥",e.avgCost||0," / 人"]})]}),o.jsxs("div",{className:"si-field-block",children:[o.jsxs("label",{className:"si-field-label",children:[o.jsx(Cg,{size:13})," 联系电话"]}),n?o.jsx("input",{className:"si-text-input",value:c.phone,onChange:p=>y("phone",p.target.value),placeholder:"例：0731-88888888"}):o.jsx("div",{className:"si-readonly",children:e.phone||"—"})]}),n&&o.jsxs("div",{className:"si-field-block",children:[o.jsxs("label",{className:"si-field-label",children:[o.jsx(Pb,{size:13})," 一键拨号号码（纯数字，默认=联系电话）"]}),o.jsx("input",{className:"si-text-input",value:c.dialNumber,onChange:p=>y("dialNumber",p.target.value.replace(/\D/g,"")),placeholder:"例：073188888888"})]}),o.jsxs("div",{className:"si-field-block",children:[o.jsxs("label",{className:"si-field-label",children:[o.jsx(Ia,{size:13})," 店铺地址"]}),n?o.jsx("textarea",{className:"si-textarea",rows:2,value:c.address,onChange:p=>y("address",p.target.value),placeholder:"详细地址"}):o.jsx("div",{className:"si-readonly",children:e.address||"—"})]}),o.jsxs("div",{className:"si-field-block",children:[o.jsxs("label",{className:"si-field-label",children:[o.jsx(jg,{size:13})," 品牌故事"]}),n?o.jsx("textarea",{className:"si-textarea",rows:3,maxLength:200,value:c.story,onChange:p=>y("story",p.target.value),placeholder:"介绍一下你的门店，顾客会在导览页看到..."}):o.jsx("div",{className:"si-story",children:e.story||"暂无品牌故事"})]}),o.jsxs("div",{className:"si-field-block",children:[o.jsx("label",{className:"si-field-label",children:"营业状态"}),n?o.jsxs("div",{className:"si-status-toggle",children:[o.jsxs("button",{type:"button",className:`si-status-chip ${c.status==="online"?"active":""}`,onClick:()=>y("status","online"),disabled:s,children:[o.jsx(dw,{size:15})," 营业中"]}),o.jsxs("button",{type:"button",className:`si-status-chip ${c.status==="offline"?"active":""}`,onClick:()=>y("status","offline"),disabled:s,children:[o.jsx(cw,{size:15})," 休息中"]})]}):o.jsx("span",{className:`si-status-badge ${e.status==="online"?"online":"offline"}`,children:e.status==="online"?"● 营业中":"○ 休息中"})]})]}),n&&a==="dishes"&&o.jsxs("div",{className:"si-card",children:[o.jsxs("div",{className:"si-card-head",children:[o.jsxs("div",{className:"si-section-title",children:[o.jsx(Tl,{size:15})," 推荐菜品"]}),o.jsxs("button",{className:"si-add-btn",onClick:k,children:[o.jsx(ea,{size:14})," 添加"]})]}),c.dishes.length===0?o.jsxs("div",{className:"si-empty-dishes",children:[o.jsx(Tl,{size:36}),o.jsx("p",{children:"还没有添加推荐菜品"}),o.jsxs("button",{className:"si-add-btn si-add-btn--lg",onClick:k,children:[o.jsx(ea,{size:16})," 添加第一道"]})]}):o.jsx("div",{className:"si-dish-list",children:c.dishes.map((p,j)=>o.jsxs("div",{className:"si-dish-item",children:[o.jsxs("div",{className:"si-dish-idx",children:["#",j+1]}),o.jsxs("div",{className:"si-dish-img-wrap",children:[p.image?o.jsx("img",{className:"si-dish-img",src:p.image,alt:p.name}):o.jsx("div",{className:"si-dish-img si-dish-img-empty",children:o.jsx(Ol,{size:18})}),o.jsxs("label",{className:"si-dish-img-btn",children:[o.jsx(zl,{size:10}),o.jsx("input",{type:"file",accept:"image/*",hidden:!0,ref:N=>d.current[p.id]=N,onChange:N=>{var _;return m(p.id,(_=N.target.files)==null?void 0:_[0])}})]})]}),o.jsxs("div",{className:"si-dish-fields",children:[o.jsx("input",{className:"si-dish-name",value:p.name,onChange:N=>v(p.id,{name:N.target.value}),placeholder:"菜品名称"}),o.jsxs("div",{className:"si-dish-sub",children:[o.jsx("span",{className:"si-dish-price-prefix",children:"¥"}),o.jsx("input",{className:"si-dish-price",type:"number",min:0,value:p.price,onChange:N=>v(p.id,{price:Number(N.target.value)||0})})]}),o.jsx("textarea",{className:"si-dish-desc",rows:2,value:p.desc,onChange:N=>v(p.id,{desc:N.target.value}),placeholder:"菜品描述（可选）"})]}),o.jsx("button",{className:"si-dish-del",onClick:()=>x(p.id),title:"删除",children:o.jsx(Tg,{size:16})})]},p.id))})]}),!n&&e.dishes.length>0&&o.jsxs("div",{className:"si-card",children:[o.jsx("div",{className:"si-card-head",children:o.jsxs("div",{className:"si-section-title",children:[o.jsx(Tl,{size:15})," 推荐菜品（",e.dishes.length,"）"]})}),o.jsx("div",{className:"si-dish-preview",children:e.dishes.map(p=>o.jsxs("div",{className:"si-dish-preview-card",children:[o.jsx("div",{className:"si-dish-preview-img",children:p.image?o.jsx("img",{src:p.image,alt:p.name}):o.jsx(Ol,{size:20})}),o.jsx("div",{className:"si-dish-preview-name",children:p.name||"未命名菜品"}),o.jsxs("div",{className:"si-dish-preview-price",children:["¥",p.price]})]},p.id))})]}),!n&&o.jsxs("p",{className:"si-tip",children:[o.jsx(Rg,{size:12}),' 保存后顾客在"店铺导览 → 门店详情"中即可看到最新内容']})]}),o.jsx("style",{children:`
        .shop-info-page { padding-bottom: 24px; }
        .si-header { text-align: center; padding: 14px 4px 18px; }
        .si-header-mark { width: 64px; height: 64px; border-radius: 20px; margin: 0 auto 14px;
          background: linear-gradient(135deg, #1e3a8a, #0f172a); display: flex; align-items: center; justify-content: center;
          box-shadow: 0 12px 28px rgba(15,23,42,0.28); color: #fff; }
        .si-title { font-size: 20px; font-weight: 700; color: #0f172a; }
        .si-sub { margin-top: 4px; font-size: 12px; color: #64748b; }

        .si-tabs { display: flex; gap: 6px; padding: 8px 14px; }
        .si-tab { flex: 1; padding: 10px 0; border-radius: 10px; font-size: 13px; font-weight: 600;
          background: #f1f5f9; color: #475569; border: none; cursor: pointer; transition: all .15s; }
        .si-tab.active { background: #1e3a8a; color: #fff; box-shadow: 0 4px 12px rgba(30,58,138,0.25); }
        .si-tab-count { margin-left: 4px; background: rgba(255,255,255,.25); border-radius: 10px; padding: 1px 7px; font-size: 11px; }

        .si-top-bar { padding: 0 14px 12px; display: flex; justify-content: flex-end; }
        .si-edit-btn { display: inline-flex; align-items: center; gap: 5px; font-size: 13px; font-weight: 600;
          padding: 8px 14px; border-radius: 999px; border: none; cursor: pointer; transition: transform .15s; }
        .si-edit-btn:active { transform: scale(.96); }
        .si-edit-btn:disabled { opacity: .6; }
        .si-edit-btn--primary { background: #1e3a8a; color: #fff; box-shadow: 0 4px 12px rgba(30,58,138,0.25); }
        .si-edit-btn--ghost { background: #fff; color: #475569; border: 1px solid #e2e8f0; }
        .si-edit-actions { display: flex; gap: 8px; }

        .si-card { margin: 0 14px 16px; padding: 16px; background: #fff; border-radius: 16px;
          box-shadow: 0 2px 10px rgba(15,23,42,0.05); }
        .si-card-head { display: flex; align-items: center; justify-content: space-between; margin-bottom: 12px; }
        .si-section-title { display: flex; align-items: center; gap: 6px; font-size: 14px; font-weight: 700; color: #0f172a; }

        /* Banner */
        .si-banner-wrap { position: relative; margin: -16px -16px 16px; }
        .si-banner { width: 100%; height: 140px; object-fit: cover; background: #f1f5f9; display: block; }
        .si-banner-empty { display: flex; flex-direction: column; align-items: center; justify-content: center;
          gap: 8px; color: #94a3b8; font-size: 12px; border-bottom: 1px solid #e2e8f0; }
        .si-banner-upload { position: absolute; right: 10px; bottom: 10px;
          display: inline-flex; align-items: center; gap: 4px; padding: 6px 10px; border-radius: 8px;
          background: rgba(15,23,42,.75); color: #fff; font-size: 11px; cursor: pointer; }

        /* Logo */
        .si-top-row { display: flex; gap: 14px; margin-bottom: 14px; }
        .si-logo-wrap { position: relative; flex-shrink: 0; }
        .si-logo { width: 64px; height: 64px; border-radius: 16px; object-fit: cover; }
        .si-logo-empty { background: linear-gradient(135deg, #1e3a8a, #0f172a); color: #fff; display: flex; align-items: center; justify-content: center; }
        .si-logo-upload { position: absolute; right: -4px; bottom: -4px;
          width: 24px; height: 24px; border-radius: 50%; background: #1e3a8a; color: #fff;
          display: flex; align-items: center; justify-content: center; cursor: pointer; box-shadow: 0 2px 6px rgba(0,0,0,.2); }
        .si-top-meta { flex: 1; min-width: 0; }
        .si-name { font-size: 17px; font-weight: 700; color: #0f172a; margin: 0 0 4px; }
        .si-name-input { width: 100%; font-size: 17px; font-weight: 700; border: none; border-bottom: 1px solid #e2e8f0;
          padding: 4px 0; outline: none; background: transparent; color: #0f172a; }
        .si-hours { display: inline-flex; align-items: center; gap: 4px; font-size: 12px; color: #64748b; }
        .si-hours-input { width: 100%; font-size: 12px; border: none; border-bottom: 1px solid #e2e8f0;
          padding: 4px 0; outline: none; background: transparent; color: #475569; }

        /* 字段块 */
        .si-field-block { margin-bottom: 16px; }
        .si-field-label { display: inline-flex; align-items: center; gap: 5px;
          font-size: 12px; font-weight: 600; color: #64748b; margin-bottom: 8px; }
        .si-text-input, .si-textarea, .si-num-input {
          width: 100%; padding: 10px 12px; background: #f8fafc; border: 1.5px solid #e2e8f0;
          border-radius: 10px; font-size: 14px; color: #0f172a; outline: none; font-family: inherit;
          transition: border-color .15s;
        }
        .si-text-input:focus, .si-textarea:focus, .si-num-input:focus { border-color: #1e3a8a; background: #fff; }
        .si-textarea { resize: none; line-height: 1.5; }
        .si-num-input { max-width: 160px; }
        .si-readonly { padding: 8px 12px; background: #f8fafc; border-radius: 10px; font-size: 14px; color: #0f172a; }
        .si-story { padding: 10px 12px; background: #f8fafc; border-radius: 10px; font-size: 13px;
          color: #475569; line-height: 1.6; white-space: pre-wrap; }

        /* 菜系 */
        .si-cuisine-grid { display: flex; flex-wrap: wrap; gap: 8px; }
        .si-cuisine-chip { padding: 6px 14px; border-radius: 999px; font-size: 12px; font-weight: 500;
          background: #f1f5f9; color: #475569; border: 1px solid transparent; cursor: pointer; }
        .si-cuisine-chip.on { background: #dbeafe; color: #1e3a8a; border-color: #1e3a8a; }
        .si-tag-row { display: flex; flex-wrap: wrap; gap: 6px; }
        .si-tag { padding: 4px 10px; border-radius: 999px; font-size: 12px; font-weight: 500;
          background: #dbeafe; color: #1e3a8a; }

        /* 营业状态 */
        .si-status-toggle { display: flex; gap: 10px; }
        .si-status-chip { flex: 1; display: inline-flex; align-items: center; justify-content: center; gap: 6px;
          padding: 10px 0; border-radius: 10px; background: #f8fafc; border: 1.5px solid #e2e8f0;
          font-size: 13px; font-weight: 600; color: #64748b; cursor: pointer; transition: all .15s; }
        .si-status-chip.active { background: #dcfce7; border-color: #16a34a; color: #16a34a; }
        .si-status-badge { font-size: 13px; font-weight: 600; padding: 4px 12px; border-radius: 999px; }
        .si-status-badge.online { background: #dcfce7; color: #16a34a; }
        .si-status-badge.offline { background: #fef3c7; color: #d97706; }

        /* 菜品 */
        .si-add-btn { display: inline-flex; align-items: center; gap: 4px; padding: 7px 12px;
          border-radius: 999px; background: #1e3a8a; color: #fff; font-size: 12px; font-weight: 600;
          border: none; cursor: pointer; }
        .si-add-btn:active { transform: scale(.96); }
        .si-add-btn--lg { padding: 10px 18px; font-size: 14px; margin-top: 12px; }
        .si-empty-dishes { text-align: center; padding: 24px 16px; color: #94a3b8; }
        .si-empty-dishes p { margin: 10px 0 0; font-size: 13px; }
        .si-dish-list { display: flex; flex-direction: column; gap: 12px; }
        .si-dish-item { display: flex; gap: 10px; padding: 12px; background: #f8fafc; border-radius: 12px; position: relative; }
        .si-dish-idx { position: absolute; top: -8px; left: 8px; background: #1e3a8a; color: #fff;
          font-size: 11px; font-weight: 700; padding: 2px 8px; border-radius: 10px; }
        .si-dish-img-wrap { position: relative; flex-shrink: 0; margin-top: 10px; }
        .si-dish-img { width: 64px; height: 64px; border-radius: 10px; object-fit: cover; }
        .si-dish-img-empty { background: linear-gradient(135deg,#1e3a8a,#0f172a); color: #fff; display: flex; align-items: center; justify-content: center; }
        .si-dish-img-btn { position: absolute; right: -4px; bottom: -4px;
          width: 22px; height: 22px; border-radius: 50%; background: #1e3a8a; color: #fff;
          display: flex; align-items: center; justify-content: center; cursor: pointer; box-shadow: 0 2px 4px rgba(0,0,0,.2); }
        .si-dish-fields { flex: 1; display: flex; flex-direction: column; gap: 6px; min-width: 0; }
        .si-dish-name { width: 100%; padding: 6px 8px; background: #fff; border: 1px solid #e2e8f0; border-radius: 8px;
          font-size: 14px; font-weight: 600; color: #0f172a; outline: none; }
        .si-dish-sub { display: flex; align-items: center; gap: 4px; }
        .si-dish-price-prefix { font-size: 13px; font-weight: 600; color: #ef4444; }
        .si-dish-price { width: 80px; padding: 5px 8px; background: #fff; border: 1px solid #e2e8f0; border-radius: 8px;
          font-size: 13px; font-weight: 700; color: #ef4444; outline: none; }
        .si-dish-desc { width: 100%; padding: 6px 8px; background: #fff; border: 1px solid #e2e8f0; border-radius: 8px;
          font-size: 12px; color: #64748b; outline: none; resize: none; font-family: inherit; }
        .si-dish-del { position: absolute; top: 12px; right: 12px; width: 30px; height: 30px;
          border-radius: 8px; background: #fef2f2; color: #ef4444; border: none; cursor: pointer;
          display: flex; align-items: center; justify-content: center; }
        .si-dish-del:active { background: #fee2e2; }

        /* 菜品预览（非编辑态） */
        .si-dish-preview { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; }
        .si-dish-preview-card { background: #f8fafc; border-radius: 10px; padding: 8px; text-align: center; }
        .si-dish-preview-img { width: 100%; aspect-ratio: 1; border-radius: 8px; overflow: hidden;
          background: linear-gradient(135deg,#1e3a8a,#0f172a); color: #fff;
          display: flex; align-items: center; justify-content: center; margin-bottom: 6px; }
        .si-dish-preview-img img { width: 100%; height: 100%; object-fit: cover; }
        .si-dish-preview-name { font-size: 12px; font-weight: 600; color: #0f172a; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
        .si-dish-preview-price { font-size: 13px; font-weight: 700; color: #ef4444; margin-top: 2px; }

        .si-tip { margin-top: 10px; text-align: center; font-size: 11px; color: #94a3b8;
          display: flex; align-items: center; justify-content: center; gap: 4px; }
      `})]})}function Xl(e){if(!e)return!0;const t=e.toLowerCase();return t==="online"||t==="active"||t==="上线"||t==="已上线"}function ES(){const[e,t]=b.useState([]),[n,r]=b.useState(!0),[s,i]=b.useState(!1),[a,l]=b.useState({title:"",content:""}),[c,u]=b.useState(!1),[d,f]=b.useState(null),[g,y]=b.useState(null);async function h(){try{const p=await Q.get("/bapp/shop-notice"),j=Array.isArray(p)?p:(p==null?void 0:p.list)||[];t(j)}catch(p){const j=p instanceof Error?p.message:"公告加载失败";D.show({content:j,icon:"fail"})}finally{r(!1)}}b.useEffect(()=>{h()},[]);function w(){l({title:"",content:""}),i(!0)}async function k(){if(!a.title.trim()){D.show({content:"请输入公告标题",icon:"fail"});return}if(!a.content.trim()){D.show({content:"请输入公告内容",icon:"fail"});return}u(!0);try{await Q.post("/bapp/shop-notice",{title:a.title.trim(),content:a.content.trim()}),D.show({content:"发布成功",icon:"success"}),i(!1),await h()}catch(p){const j=p instanceof Error?p.message:"发布失败，请重试";D.show({content:j,icon:"fail"})}finally{u(!1)}}async function v(p){const j=p.id;if(j!=null){f(j);try{await Q.post(`/bapp/shop-notice/${j}/toggle-status`,{}),D.show({content:Xl(p.status)?"已下线":"已上线",icon:"success"}),await h()}catch(N){const _=N instanceof Error?N.message:"操作失败，请重试";D.show({content:_,icon:"fail"})}finally{f(null)}}}async function x(p){const j=p.id;if(!(j==null||!await Qr.confirm({title:"删除公告",content:`确定要删除「${p.title||"该公告"}」吗？删除后不可恢复。`,confirmText:"删除",cancelText:"取消"}))){y(j);try{await Q.delete(`/bapp/shop-notice/${j}`),D.show({content:"已删除",icon:"success"}),await h()}catch(_){const C=_ instanceof Error?_.message:"删除失败，请重试";D.show({content:C,icon:"fail"})}finally{y(null)}}}const m=e.filter(p=>Xl(p.status)).length;return o.jsxs("div",{className:"page",children:[o.jsxs(Ft,{onRefresh:h,children:[o.jsxs("header",{className:"sn-header",children:[o.jsxs("div",{className:"sn-header-top",children:[o.jsxs("div",{children:[o.jsx("p",{className:"dash-greeting",children:"店铺动态"}),o.jsx("h1",{className:"page-title",children:"店铺公告"})]}),o.jsxs("button",{type:"button",className:"sn-add-btn",onClick:w,children:[o.jsx(ea,{size:16,strokeWidth:2.4}),"新建"]})]}),o.jsx("p",{className:"page-subtitle",children:"管理展示给顾客的店铺公告"})]}),o.jsxs("div",{className:"sn-summary",children:[o.jsxs("div",{className:"sn-summary-item",children:[o.jsx("span",{className:"sn-summary-num",children:e.length}),o.jsx("span",{className:"sn-summary-label",children:"公告总数"})]}),o.jsx("div",{className:"sn-summary-divider"}),o.jsxs("div",{className:"sn-summary-item",children:[o.jsx("span",{className:"sn-summary-num",style:{color:"var(--success)"},children:m}),o.jsx("span",{className:"sn-summary-label",children:"上线中"})]}),o.jsx("div",{className:"sn-summary-divider"}),o.jsxs("div",{className:"sn-summary-item",children:[o.jsx("span",{className:"sn-summary-num",style:{color:"var(--warning)"},children:e.length-m}),o.jsx("span",{className:"sn-summary-label",children:"已下线"})]})]}),n?o.jsx("div",{className:"card-list",children:[0,1,2].map(p=>o.jsxs("div",{className:"card sn-card",children:[o.jsx("div",{className:"skeleton",style:{width:"70%",height:16}}),o.jsx("div",{className:"skeleton",style:{width:"90%",height:12,marginTop:10}}),o.jsx("div",{className:"skeleton",style:{width:"50%",height:11,marginTop:8}}),o.jsxs("div",{className:"sn-card-foot",style:{marginTop:14},children:[o.jsx("div",{className:"skeleton",style:{width:70,height:22}}),o.jsx("div",{className:"skeleton",style:{width:90,height:28}})]})]},p))}):e.length===0?o.jsxs("div",{className:"card empty-state",children:[o.jsx(_t,{size:40,strokeWidth:1.5,className:"empty-icon"}),o.jsx("div",{children:"暂无公告"}),o.jsx("div",{className:"sn-empty-sub",children:"点击右上角新建第一条公告"})]}):o.jsx("div",{className:"card-list",children:e.map((p,j)=>{const N=Xl(p.status),_=p.id??j,C=d===_||g===_;return o.jsxs("article",{className:"card sn-card",children:[o.jsxs("div",{className:"sn-card-top",children:[o.jsx("span",{className:"sn-card-title",children:p.title||"未命名公告"}),o.jsx("span",{className:`sn-badge ${N?"online":"offline"}`,children:N?"上线":"下线"})]}),p.content&&o.jsx("p",{className:"sn-card-content",children:p.content}),o.jsxs("div",{className:"sn-card-time",children:[o.jsx(He,{size:12,strokeWidth:2}),p.time||"—"]}),o.jsxs("div",{className:"sn-card-foot",children:[o.jsxs("button",{type:"button",className:"sn-action sn-action--toggle",onClick:()=>v(p),disabled:C,children:[o.jsx(Qb,{size:14,strokeWidth:2.2}),N?"下线":"上线"]}),o.jsxs("button",{type:"button",className:"sn-action sn-action--delete",onClick:()=>x(p),disabled:C,children:[o.jsx(Tg,{size:14,strokeWidth:2.2}),"删除"]})]})]},_)})})]}),s&&o.jsx("div",{className:"sn-popup-mask",onClick:()=>!c&&i(!1),children:o.jsxs("div",{className:"sn-popup",onClick:p=>p.stopPropagation(),children:[o.jsxs("div",{className:"sn-popup-head",children:[o.jsxs("h2",{className:"sn-popup-title",children:[o.jsx(Fb,{size:18,strokeWidth:2.2}),"新建公告"]}),o.jsx("button",{type:"button",className:"sn-popup-close",onClick:()=>!c&&i(!1),disabled:c,children:o.jsx(Og,{size:18,strokeWidth:2.2})})]}),o.jsxs("div",{className:"sn-popup-body",children:[o.jsxs("div",{className:"sn-field",children:[o.jsx("label",{className:"sn-field-label",children:"公告标题"}),o.jsx("div",{className:"sn-field-input",children:o.jsx("input",{type:"text",value:a.title,onChange:p=>l({...a,title:p.target.value}),placeholder:"请输入公告标题",maxLength:30,disabled:c})})]}),o.jsxs("div",{className:"sn-field",children:[o.jsx("label",{className:"sn-field-label",children:"公告内容"}),o.jsx("div",{className:"sn-field-input sn-field-input--multi",children:o.jsx("textarea",{value:a.content,onChange:p=>l({...a,content:p.target.value}),placeholder:"请输入公告内容",rows:5,maxLength:500,disabled:c})}),o.jsxs("p",{className:"sn-field-count",children:[a.content.length,"/500"]})]})]}),o.jsxs("div",{className:"sn-popup-foot",children:[o.jsx("button",{type:"button",className:"sn-popup-btn sn-popup-btn--ghost",onClick:()=>i(!1),disabled:c,children:"取消"}),o.jsxs("button",{type:"button",className:"sn-popup-btn sn-popup-btn--primary",onClick:k,disabled:c,children:[o.jsx(Ng,{size:15,strokeWidth:2.4}),c?"发布中…":"发布"]})]})]})}),o.jsx("style",{children:`
        .sn-header {
          padding: 8px 4px 16px;
        }
        .sn-header-top {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
        }
        .sn-add-btn {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          padding: 8px 14px;
          border-radius: 999px;
          background: var(--primary);
          color: #fff;
          font-size: 13px;
          font-weight: 600;
          box-shadow: 0 4px 12px rgba(37, 99, 235, 0.25);
          transition: transform 0.15s ease;
        }
        .sn-add-btn:active {
          transform: scale(0.96);
        }
        .sn-summary {
          display: flex;
          align-items: center;
          background: var(--bg-elevated);
          border-radius: var(--radius-md);
          padding: 14px 18px;
          border: 1px solid var(--line);
          box-shadow: var(--shadow-xs);
          margin-bottom: 14px;
        }
        .sn-summary-item {
          flex: 1;
          text-align: center;
        }
        .sn-summary-num {
          display: block;
          font-size: 20px;
          font-weight: 700;
          color: var(--ink);
          letter-spacing: -0.01em;
        }
        .sn-summary-label {
          display: block;
          margin-top: 2px;
          font-size: 12px;
          color: var(--text-soft);
        }
        .sn-summary-divider {
          width: 1px;
          height: 28px;
          background: var(--line);
        }
        .card-list {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        .sn-card {
          padding: 16px 18px;
        }
        .sn-card-top {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: 10px;
        }
        .sn-card-title {
          font-size: 15px;
          font-weight: 700;
          color: var(--ink);
          letter-spacing: -0.01em;
          flex: 1;
          line-height: 1.4;
        }
        .sn-badge {
          flex-shrink: 0;
          font-size: 11px;
          font-weight: 600;
          padding: 3px 10px;
          border-radius: 999px;
        }
        .sn-badge.online {
          background: var(--success-soft);
          color: var(--success);
        }
        .sn-badge.offline {
          background: var(--warning-soft);
          color: var(--warning);
        }
        .sn-card-content {
          margin-top: 8px;
          font-size: 13px;
          color: var(--text-soft);
          line-height: 1.55;
          word-break: break-word;
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        .sn-card-time {
          margin-top: 10px;
          display: inline-flex;
          align-items: center;
          gap: 5px;
          font-size: 11px;
          color: var(--text-muted);
        }
        .sn-card-foot {
          margin-top: 14px;
          padding-top: 12px;
          border-top: 1px dashed var(--line);
          display: flex;
          justify-content: flex-end;
          gap: 10px;
        }
        .sn-action {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          padding: 7px 14px;
          border-radius: 999px;
          font-size: 12px;
          font-weight: 600;
          background: var(--bg);
          border: 1px solid var(--line);
          transition: transform 0.15s ease;
        }
        .sn-action--toggle {
          color: var(--primary);
          background: var(--primary-soft);
          border-color: transparent;
        }
        .sn-action--delete {
          color: var(--danger);
          background: var(--danger-soft);
          border-color: transparent;
        }
        .sn-action:active {
          transform: scale(0.96);
        }
        .sn-action:disabled {
          opacity: 0.5;
        }
        .sn-empty-sub {
          font-size: 12px;
          color: var(--text-muted);
          margin-top: 2px;
        }
        .sn-popup-mask {
          position: fixed;
          inset: 0;
          z-index: 1000;
          background: rgba(15, 23, 42, 0.45);
          backdrop-filter: blur(2px);
          display: flex;
          align-items: flex-end;
          justify-content: center;
          animation: snFade 0.2s ease;
        }
        @keyframes snFade {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .sn-popup {
          width: 100%;
          max-width: 480px;
          background: var(--bg-elevated);
          border-radius: 20px 20px 0 0;
          padding: 18px 18px calc(18px + env(safe-area-inset-bottom));
          animation: snSlide 0.28s cubic-bezier(0.16, 1, 0.3, 1);
        }
        @keyframes snSlide {
          from { transform: translateY(100%); }
          to { transform: translateY(0); }
        }
        .sn-popup-head {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 16px;
        }
        .sn-popup-title {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-size: 17px;
          font-weight: 700;
          color: var(--ink);
        }
        .sn-popup-close {
          width: 32px;
          height: 32px;
          border-radius: 10px;
          background: var(--bg);
          color: var(--text-soft);
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .sn-popup-body {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }
        .sn-field-label {
          display: block;
          font-size: 12px;
          font-weight: 600;
          color: var(--text-muted);
          margin-bottom: 8px;
        }
        .sn-field-input {
          background: var(--bg);
          border: 1.5px solid var(--line);
          border-radius: var(--radius-md);
          padding: 0 14px;
          height: 48px;
          display: flex;
          align-items: center;
        }
        .sn-field-input--multi {
          height: auto;
          padding: 12px 14px;
          align-items: flex-start;
        }
        .sn-field-input input,
        .sn-field-input textarea {
          flex: 1;
          border: none;
          outline: none;
          background: transparent;
          font-size: 14px;
          color: var(--ink);
          resize: none;
          font-family: inherit;
          line-height: 1.5;
        }
        .sn-field-input input::placeholder,
        .sn-field-input textarea::placeholder {
          color: var(--text-muted);
        }
        .sn-field-count {
          margin-top: 6px;
          text-align: right;
          font-size: 11px;
          color: var(--text-muted);
        }
        .sn-popup-foot {
          margin-top: 18px;
          display: flex;
          gap: 10px;
        }
        .sn-popup-btn {
          flex: 1;
          height: 48px;
          border-radius: var(--radius-md);
          font-size: 15px;
          font-weight: 600;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 6px;
          transition: transform 0.15s ease;
        }
        .sn-popup-btn--ghost {
          background: var(--bg);
          color: var(--text-soft);
          border: 1px solid var(--line);
        }
        .sn-popup-btn--primary {
          background: var(--primary);
          color: #fff;
          box-shadow: 0 6px 14px rgba(37, 99, 235, 0.25);
        }
        .sn-popup-btn:disabled {
          opacity: 0.6;
        }
        .sn-popup-btn:active {
          transform: scale(0.98);
        }
      `})]})}const CS=[{key:"all",label:"全部"},{key:"consume",label:"消费"},{key:"checkin",label:"签到"},{key:"exchange",label:"兑换"},{key:"activity",label:"活动"}];function RS(e,t){if(e==="all")return!0;if(!t)return!1;const n=t.toLowerCase();return({consume:["consume","消费","购物"],checkin:["checkin","签到","sign"],exchange:["exchange","兑换","redeem"],activity:["activity","活动","event"]}[e]||[]).some(s=>n.includes(s.toLowerCase()))}function zS(e){if(!e)return{label:"积分",icon:Lt,color:"var(--text-soft)",bg:"var(--bg-elevated)"};const t=e.toLowerCase();return t.includes("consume")||t.includes("消费")||t.includes("购物")?{label:"消费",icon:sw,color:"var(--primary)",bg:"var(--primary-soft)"}:t.includes("checkin")||t.includes("签到")||t.includes("sign")?{label:"签到",icon:Z2,color:"var(--success)",bg:"var(--success-soft)"}:t.includes("exchange")||t.includes("兑换")||t.includes("redeem")?{label:"兑换",icon:jb,color:"var(--danger)",bg:"var(--danger-soft)"}:t.includes("activity")||t.includes("活动")||t.includes("event")?{label:"活动",icon:jd,color:"var(--accent-deep)",bg:"var(--accent-soft)"}:{label:e,icon:Lt,color:"var(--text-soft)",bg:"var(--bg-elevated)"}}function Jl(e){const t=Number(e??0);return Number.isNaN(t)?"0":t.toLocaleString("zh-CN",{maximumFractionDigits:2})}function TS(){const[e,t]=b.useState([]),[n,r]=b.useState({totalIssued:0,totalRedeemed:0}),[s,i]=b.useState(!0),[a,l]=b.useState("all");async function c(){try{const d=await Q.get("/bapp/points-ledger");if(Array.isArray(d)){t(d);const f=d.filter(y=>Number(y.points??0)>0).reduce((y,h)=>y+Number(h.points??0),0),g=d.filter(y=>Number(y.points??0)<0).reduce((y,h)=>y+Math.abs(Number(h.points??0)),0);r({totalIssued:f,totalRedeemed:g})}else t((d==null?void 0:d.list)||[]),r({totalIssued:Number((d==null?void 0:d.totalIssued)??0),totalRedeemed:Number((d==null?void 0:d.totalRedeemed)??0)})}catch(d){const f=d instanceof Error?d.message:"积分台账加载失败";D.show({content:f,icon:"fail"})}finally{i(!1)}}b.useEffect(()=>{c()},[]);const u=e.filter(d=>RS(a,d.type));return o.jsxs("div",{className:"page",children:[o.jsxs(Ft,{onRefresh:c,children:[o.jsxs("header",{className:"pl-header",children:[o.jsx("p",{className:"dash-greeting",children:"会员积分"}),o.jsx("h1",{className:"page-title",children:"积分台账"}),o.jsx("p",{className:"page-subtitle",children:"查看积分发放与兑换明细"})]}),o.jsxs("div",{className:"pl-summary",children:[o.jsxs("div",{className:"pl-summary-card pl-summary-card--issued",children:[o.jsx("div",{className:"pl-summary-icon",children:o.jsx(Zn,{size:20,strokeWidth:2.2})}),o.jsxs("div",{children:[o.jsx("div",{className:"pl-summary-label",children:"总发放积分"}),o.jsxs("div",{className:"pl-summary-value",style:{color:"var(--success)"},children:["+",Jl(n.totalIssued)]})]})]}),o.jsxs("div",{className:"pl-summary-card pl-summary-card--redeemed",children:[o.jsx("div",{className:"pl-summary-icon",children:o.jsx(hw,{size:20,strokeWidth:2.2})}),o.jsxs("div",{children:[o.jsx("div",{className:"pl-summary-label",children:"总兑换积分"}),o.jsxs("div",{className:"pl-summary-value",style:{color:"var(--danger)"},children:["-",Jl(n.totalRedeemed)]})]})]})]}),o.jsx("div",{className:"pl-filters",children:CS.map(d=>o.jsx("button",{type:"button",className:`pl-filter ${a===d.key?"active":""}`,onClick:()=>l(d.key),children:d.label},d.key))}),s?o.jsx("div",{className:"card-list",children:[0,1,2,3].map(d=>o.jsx("div",{className:"card pl-card",children:o.jsxs("div",{className:"pl-card-main",children:[o.jsx("div",{className:"skeleton",style:{width:40,height:40,borderRadius:12}}),o.jsxs("div",{style:{flex:1},children:[o.jsx("div",{className:"skeleton",style:{width:"50%",height:14}}),o.jsx("div",{className:"skeleton",style:{width:"40%",height:11,marginTop:8}})]}),o.jsx("div",{className:"skeleton",style:{width:60,height:18}})]})},d))}):u.length===0?o.jsxs("div",{className:"card empty-state",children:[o.jsx(_t,{size:40,strokeWidth:1.5,className:"empty-icon"}),o.jsx("div",{children:"暂无积分记录"}),o.jsx("div",{className:"pl-empty-sub",children:"该类型下还没有积分变动"})]}):o.jsx("div",{className:"card-list",children:u.map((d,f)=>{const g=zS(d.type),y=g.icon,h=Number(d.points??0),w=h>=0;return o.jsx("article",{className:"card pl-card",children:o.jsxs("div",{className:"pl-card-main",children:[o.jsx("span",{className:"pl-type-icon",style:{background:g.bg,color:g.color},children:o.jsx(y,{size:18,strokeWidth:2.2})}),o.jsxs("div",{className:"pl-card-body",children:[o.jsxs("div",{className:"pl-card-top",children:[o.jsxs("span",{className:"pl-member",children:[o.jsx(St,{size:12,strokeWidth:2.2}),d.memberName||"—"]}),o.jsx("span",{className:"pl-type-tag",style:{background:g.bg,color:g.color},children:g.label})]}),o.jsxs("div",{className:"pl-card-time",children:[o.jsx(He,{size:11,strokeWidth:2}),d.time||"—"]})]}),o.jsxs("span",{className:`pl-points ${w?"positive":"negative"}`,children:[w?"+":"",Jl(h)]})]})},d.id??f)})})]}),o.jsx("style",{children:`
        .pl-header {
          padding: 8px 4px 16px;
        }
        .pl-summary {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 12px;
          margin-bottom: 14px;
        }
        .pl-summary-card {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 16px;
          border-radius: var(--radius-lg);
          border: 1px solid var(--line);
          background: var(--bg-elevated);
          box-shadow: var(--shadow-xs);
        }
        .pl-summary-card--issued {
          border-left: 3px solid var(--success);
        }
        .pl-summary-card--redeemed {
          border-left: 3px solid var(--danger);
        }
        .pl-summary-icon {
          width: 40px;
          height: 40px;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }
        .pl-summary-card--issued .pl-summary-icon {
          background: var(--success-soft);
          color: var(--success);
        }
        .pl-summary-card--redeemed .pl-summary-icon {
          background: var(--danger-soft);
          color: var(--danger);
        }
        .pl-summary-label {
          font-size: 11px;
          color: var(--text-muted);
        }
        .pl-summary-value {
          font-size: 19px;
          font-weight: 700;
          letter-spacing: -0.01em;
          margin-top: 2px;
        }
        .pl-filters {
          display: flex;
          gap: 8px;
          margin-bottom: 14px;
          overflow-x: auto;
          padding-bottom: 2px;
          -webkit-overflow-scrolling: touch;
        }
        .pl-filters::-webkit-scrollbar {
          display: none;
        }
        .pl-filter {
          flex-shrink: 0;
          padding: 8px 16px;
          border-radius: 999px;
          background: var(--bg-elevated);
          border: 1px solid var(--line);
          font-size: 13px;
          font-weight: 600;
          color: var(--text-soft);
          white-space: nowrap;
          transition: all 0.15s ease;
        }
        .pl-filter.active {
          background: var(--primary);
          color: #fff;
          border-color: var(--primary);
          box-shadow: 0 4px 10px rgba(37, 99, 235, 0.22);
        }
        .card-list {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        .pl-card {
          padding: 14px 16px;
        }
        .pl-card-main {
          display: flex;
          align-items: center;
          gap: 12px;
        }
        .pl-type-icon {
          width: 40px;
          height: 40px;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }
        .pl-card-body {
          flex: 1;
          min-width: 0;
        }
        .pl-card-top {
          display: flex;
          align-items: center;
          gap: 8px;
        }
        .pl-member {
          display: inline-flex;
          align-items: center;
          gap: 4px;
          font-size: 14px;
          font-weight: 600;
          color: var(--ink);
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }
        .pl-type-tag {
          flex-shrink: 0;
          font-size: 10px;
          font-weight: 600;
          padding: 2px 8px;
          border-radius: 999px;
        }
        .pl-card-time {
          margin-top: 4px;
          display: inline-flex;
          align-items: center;
          gap: 4px;
          font-size: 11px;
          color: var(--text-muted);
        }
        .pl-points {
          font-size: 17px;
          font-weight: 700;
          letter-spacing: -0.01em;
          flex-shrink: 0;
        }
        .pl-points.positive {
          color: var(--success);
        }
        .pl-points.negative {
          color: var(--danger);
        }
        .pl-empty-sub {
          font-size: 12px;
          color: var(--text-muted);
          margin-top: 2px;
        }
      `})]})}function Vh(e){const t=Number(e??0);return Number.isNaN(t)?"0":t.toLocaleString("zh-CN",{maximumFractionDigits:2})}function OS(){const e=Rn(),t=Za(),[n,r]=b.useState(null),[s,i]=b.useState(!0);async function a(){try{const y=await Q.get("/bapp/profile");r(y)}catch(y){const h=y instanceof Error?y.message:"资料加载失败";D.show({content:h,icon:"fail"})}finally{i(!1)}}b.useEffect(()=>{a()},[]);async function l(){await Qr.confirm({title:"退出登录",content:"确定要退出当前账号吗？",confirmText:"退出",cancelText:"取消"})&&(Y_(),D.show({content:"已退出登录",icon:"success"}),e("/login",{replace:!0}))}const c=(n==null?void 0:n.shopName)||(t==null?void 0:t.shopName)||"我的商户",u=(n==null?void 0:n.contact)||(t==null?void 0:t.name)||(t==null?void 0:t.username)||"商户管理员",d=(n==null?void 0:n.monthly)||{},f=[{icon:kg,label:"消息通知",desc:"订单与系统消息"},{icon:Nd,label:"账号安全",desc:"密码与权限管理"},{icon:Ep,label:"经营协议",desc:"服务条款与政策"},{icon:gb,label:"帮助与反馈",desc:"常见问题解答"}],g=[{icon:Xn,label:"摊位租用",path:"/booth-rent"},{icon:yt,label:"我的摊位",path:"/my-booth"},{icon:kd,label:"投诉处理",path:"/complaints"},{icon:_d,label:"订单核销",path:"/order-verify"},{icon:Kc,label:"拼团核销",path:"/group-verify"},{icon:jd,label:"活动核销",path:"/activity-verify"},{icon:oi,label:"停车券记录",path:"/parking-records"},{icon:bd,label:"核销统计",path:"/verify-stats"},{icon:Zn,label:"销售统计",path:"/sales-stats"},{icon:Lt,label:"积分台账",path:"/points-ledger"},{icon:yt,label:"店铺信息",path:"/shop-info"},{icon:jg,label:"店铺公告",path:"/shop-notice"}];return o.jsxs("div",{className:"page",children:[o.jsxs("header",{className:"pf-hero",children:[o.jsx("div",{className:"pf-hero-bg"}),o.jsxs("div",{className:"pf-hero-content",children:[o.jsx("div",{className:"pf-avatar",children:o.jsx(yt,{size:30,strokeWidth:2.2,color:"#fff"})}),o.jsxs("div",{className:"pf-hero-info",children:[o.jsx("h1",{className:"pf-name",children:u}),o.jsx("p",{className:"pf-shop",children:c})]})]})]}),o.jsxs("section",{className:"card pf-shop-card",children:[o.jsxs("div",{className:"card-title",children:[o.jsx(yt,{size:14,strokeWidth:2.2}),"商户信息"]}),s?o.jsx("div",{children:[0,1,2,3].map(y=>o.jsxs("div",{className:"pf-info-row",children:[o.jsx("div",{className:"skeleton",style:{width:24,height:24,borderRadius:8}}),o.jsx("div",{className:"skeleton",style:{width:60,height:12}}),o.jsx("div",{className:"skeleton",style:{width:100,height:12,marginLeft:"auto"}})]},y))}):o.jsxs("div",{children:[o.jsxs("div",{className:"pf-info-row",children:[o.jsx("span",{className:"pf-info-icon",style:{background:"var(--primary-soft)",color:"var(--primary)"},children:o.jsx(yt,{size:15,strokeWidth:2.2})}),o.jsx("span",{className:"pf-info-label",children:"商户名称"}),o.jsx("span",{className:"pf-info-value",children:c})]}),(n==null?void 0:n.category)&&o.jsxs("div",{className:"pf-info-row",children:[o.jsx("span",{className:"pf-info-icon",style:{background:"var(--accent-soft)",color:"var(--accent-deep)"},children:o.jsx(Ep,{size:15,strokeWidth:2.2})}),o.jsx("span",{className:"pf-info-label",children:"经营品类"}),o.jsx("span",{className:"pf-info-value",children:n.category})]}),(n==null?void 0:n.floor)&&o.jsxs("div",{className:"pf-info-row",children:[o.jsx("span",{className:"pf-info-icon",style:{background:"var(--accent-soft)",color:"var(--accent-deep)"},children:o.jsx(Ia,{size:15,strokeWidth:2.2})}),o.jsx("span",{className:"pf-info-label",children:"所在楼层"}),o.jsx("span",{className:"pf-info-value",children:n.floor})]}),o.jsxs("div",{className:"pf-info-row",children:[o.jsx("span",{className:"pf-info-icon",style:{background:"var(--primary-soft)",color:"var(--primary)"},children:o.jsx(St,{size:15,strokeWidth:2.2})}),o.jsx("span",{className:"pf-info-label",children:"联系人"}),o.jsx("span",{className:"pf-info-value",children:u})]}),(n==null?void 0:n.phone)&&o.jsxs("div",{className:"pf-info-row",children:[o.jsx("span",{className:"pf-info-icon",style:{background:"var(--success-soft)",color:"var(--success)"},children:o.jsx(Cg,{size:15,strokeWidth:2.2})}),o.jsx("span",{className:"pf-info-label",children:"联系电话"}),o.jsx("span",{className:"pf-info-value",children:n.phone})]})]})]}),o.jsxs("section",{className:"card pf-stats-card",children:[o.jsxs("div",{className:"card-title",children:[o.jsx(se,{size:14,strokeWidth:2.2}),"本月数据"]}),o.jsxs("div",{className:"pf-stats-grid",children:[o.jsxs("div",{className:"pf-stat",children:[o.jsx("div",{className:"pf-stat-icon",style:{background:"var(--primary-soft)",color:"var(--primary)"},children:o.jsx(Kc,{size:18,strokeWidth:2.2})}),o.jsx("div",{className:"pf-stat-value",children:d.memberCount??0}),o.jsx("div",{className:"pf-stat-label",children:"会员总数"})]}),o.jsxs("div",{className:"pf-stat",children:[o.jsx("div",{className:"pf-stat-icon",style:{background:"var(--success-soft)",color:"var(--success)"},children:o.jsx(Eg,{size:18,strokeWidth:2.2})}),o.jsxs("div",{className:"pf-stat-value",children:["¥",Vh(d.revenue)]}),o.jsx("div",{className:"pf-stat-label",children:"营业收入"})]}),o.jsxs("div",{className:"pf-stat",children:[o.jsx("div",{className:"pf-stat-icon",style:{background:"var(--primary-soft)",color:"var(--primary)"},children:o.jsx(se,{size:18,strokeWidth:2.2})}),o.jsx("div",{className:"pf-stat-value",children:d.verifyCount??0}),o.jsx("div",{className:"pf-stat-label",children:"核销次数"})]}),o.jsxs("div",{className:"pf-stat",children:[o.jsx("div",{className:"pf-stat-icon",style:{background:"var(--accent-soft)",color:"var(--accent-deep)"},children:o.jsx(Lt,{size:18,strokeWidth:2.2})}),o.jsx("div",{className:"pf-stat-value text-accent",children:Vh(d.issuedCoins)}),o.jsx("div",{className:"pf-stat-label",children:"发放金币"})]})]})]}),o.jsxs("section",{className:"card pf-menu-card",children:[o.jsxs("div",{className:"card-title",children:[o.jsx(Cp,{size:14,strokeWidth:2.2}),"功能管理"]}),o.jsx("div",{children:g.map((y,h)=>{const w=y.icon;return o.jsxs("button",{type:"button",className:"pf-menu-row",onClick:()=>e(y.path),children:[o.jsx("span",{className:"pf-menu-icon",children:o.jsx(w,{size:17,strokeWidth:2.1})}),o.jsx("span",{className:"pf-menu-body",children:o.jsx("span",{className:"pf-menu-label",children:y.label})}),o.jsx(Zo,{size:18,className:"row-action",strokeWidth:2})]},h)})})]}),o.jsxs("section",{className:"card pf-menu-card",children:[o.jsxs("div",{className:"card-title",children:[o.jsx(Cp,{size:14,strokeWidth:2.2}),"设置"]}),o.jsx("div",{children:f.map((y,h)=>{const w=y.icon;return o.jsxs("button",{type:"button",className:"pf-menu-row",onClick:()=>D.show({content:"功能开发中",icon:"todo"}),children:[o.jsx("span",{className:"pf-menu-icon",children:o.jsx(w,{size:17,strokeWidth:2.1})}),o.jsxs("span",{className:"pf-menu-body",children:[o.jsx("span",{className:"pf-menu-label",children:y.label}),o.jsx("span",{className:"pf-menu-desc",children:y.desc})]}),o.jsx(Zo,{size:18,className:"row-action",strokeWidth:2})]},h)})})]}),o.jsxs("button",{type:"button",className:"pf-logout",onClick:l,children:[o.jsx(Mb,{size:17,strokeWidth:2.2}),"退出登录"]}),o.jsx("p",{className:"pf-version",children:"商户助手 v1.0.0"}),o.jsx("style",{children:`
        .pf-hero {
          position: relative;
          margin: 4px 0 0;
          padding: 28px 4px 36px;
          border-radius: var(--radius-lg);
          overflow: hidden;
          background: linear-gradient(135deg, #1d4ed8 0%, #2563eb 55%, #3b82f6 100%);
        }
        .pf-hero-bg {
          position: absolute;
          inset: 0;
          background:
            radial-gradient(100% 80% at 100% 0%, rgba(201, 168, 106, 0.2) 0%, transparent 55%),
            radial-gradient(80% 60% at 0% 100%, rgba(255, 255, 255, 0.08) 0%, transparent 55%);
        }
        .pf-hero-content {
          position: relative;
          display: flex;
          align-items: center;
          gap: 16px;
          padding: 0 14px;
        }
        .pf-avatar {
          width: 60px;
          height: 60px;
          border-radius: 18px;
          background: rgba(255, 255, 255, 0.18);
          backdrop-filter: blur(10px);
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 8px 20px rgba(15, 23, 42, 0.18);
          flex-shrink: 0;
        }
        .pf-name {
          color: #fff;
          font-size: 20px;
          font-weight: 700;
          letter-spacing: -0.01em;
        }
        .pf-shop {
          margin-top: 4px;
          color: rgba(255, 255, 255, 0.86);
          font-size: 13px;
        }
        .pf-shop-card {
          margin-top: -16px;
          position: relative;
          z-index: 2;
        }
        .pf-info-row {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 12px 0;
          border-bottom: 1px solid var(--line-soft);
        }
        .pf-info-row:last-child {
          border-bottom: none;
        }
        .pf-info-icon {
          width: 30px;
          height: 30px;
          border-radius: 9px;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }
        .pf-info-label {
          font-size: 13px;
          color: var(--text-muted);
          width: 64px;
          flex-shrink: 0;
        }
        .pf-info-value {
          flex: 1;
          text-align: right;
          font-size: 14px;
          font-weight: 600;
          color: var(--ink);
        }
        .pf-stats-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 12px;
        }
        .pf-stat {
          background: var(--bg);
          border-radius: var(--radius-md);
          padding: 16px;
          text-align: center;
          border: 1px solid var(--line-soft);
        }
        .pf-stat-icon {
          width: 36px;
          height: 36px;
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 10px;
        }
        .pf-stat-value {
          font-size: 20px;
          font-weight: 700;
          color: var(--ink);
          letter-spacing: -0.01em;
        }
        .pf-stat-label {
          margin-top: 2px;
          font-size: 12px;
          color: var(--text-muted);
        }
        .pf-menu-row {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 14px 0;
          border-bottom: 1px solid var(--line-soft);
          width: 100%;
          text-align: left;
        }
        .pf-menu-row:last-child {
          border-bottom: none;
        }
        .pf-menu-icon {
          width: 36px;
          height: 36px;
          border-radius: 10px;
          background: var(--primary-soft);
          color: var(--primary);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }
        .pf-menu-body {
          flex: 1;
          min-width: 0;
        }
        .pf-menu-label {
          display: block;
          font-size: 15px;
          font-weight: 600;
          color: var(--ink);
        }
        .pf-menu-desc {
          display: block;
          margin-top: 2px;
          font-size: 12px;
          color: var(--text-muted);
        }
        .pf-logout {
          margin-top: 16px;
          width: 100%;
          height: 50px;
          border-radius: var(--radius-md);
          background: var(--bg-elevated);
          border: 1px solid var(--line);
          color: var(--danger);
          font-size: 15px;
          font-weight: 600;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          transition: transform 0.15s ease;
        }
        .pf-logout:active {
          transform: scale(0.98);
        }
        .pf-version {
          text-align: center;
          margin-top: 18px;
          font-size: 11px;
          color: var(--text-muted);
          letter-spacing: 0.02em;
        }
      `})]})}const bx="booth-merchant-demo-v1",PS="13800000000";function yi(){const e=Za();return{tenantName:(e==null?void 0:e.shopName)||"海迪旗舰店",contact:(e==null?void 0:e.name)||(e==null?void 0:e.username)||"商户管理员",phone:PS}}const AS=[{id:"S001",code:"DJ20261001",name:"十月古玩交流会",startDate:"2026-10-01",endDate:"2026-10-07",applyDeadline:"2026-09-25",status:"已结束",rentAmount:600,depositAmount:400,remark:"已结束"},{id:"S002",code:"DJ20261101",name:"十一月文玩集市",startDate:"2026-11-01",endDate:"2026-11-15",applyDeadline:"2026-10-28",status:"已截止",rentAmount:800,depositAmount:500,remark:"正在进行中"},{id:"S003",code:"DJ20261201",name:"十二月迎新年大集",startDate:"2026-12-01",endDate:"2026-12-10",applyDeadline:"2026-11-28",status:"报名中",rentAmount:800,depositAmount:500,remark:"当前报名档期"},{id:"S004",code:"DJ20270101",name:"元旦非遗手作专场",startDate:"2027-01-01",endDate:"2027-01-03",applyDeadline:"2026-12-28",status:"未开放",rentAmount:900,depositAmount:600,remark:"待开放报名"}];function IS(){const e=["A区古玩字画","B区文玩杂项","C区非遗手作"],t=new Set(["UA02","UB03","UC04","UB06"]),n=[];return e.forEach((r,s)=>{const i=["A","B","C"][s];for(let a=1;a<=8;a++){const l=String(a).padStart(2,"0"),c=`U${i}${l}`;n.push({id:c,code:`${i}${l}`,zone:r,area:12,size:"3m×4m",position:`${r}第${a}排`,enabled:!0,rented:t.has(c)})}}),n}const wx={"S001:UA01":"沁芳斋文化传播有限公司","S002:UB03":"文玩老李","S002:UA02":"藏雅轩艺术品有限公司","S003:UC04":"老长沙旧物","S003:UB06":"湘绣坊"};function Di(){try{const r=localStorage.getItem(bx);if(r)return JSON.parse(r)}catch{}const e=yi(),n={orders:[{id:"DO001",orderNo:"BT20261026003",sessionId:"S002",sessionName:"十一月文玩集市",boothId:"UB05",boothCode:"B05",tenantName:e.tenantName,category:"文玩杂项",contact:e.contact,phone:e.phone,startDate:"2026-11-01",endDate:"2026-11-15",rentAmount:800,depositAmount:500,discountAmount:0,receivable:1300,paidAmount:1300,payMethod:"线上支付",status:"租用中",auditOpinion:"同意出租",payTime:"2026-10-26 15:20:00",refundAmount:0,createdAt:"2026-10-26 11:30:00",remark:"本地演示订单"},{id:"DO002",orderNo:"BT20261108002",sessionId:"S003",sessionName:"十二月迎新年大集",boothId:"UA03",boothCode:"A03",tenantName:e.tenantName,category:"文玩杂项",contact:e.contact,phone:e.phone,startDate:"2026-12-01",endDate:"2026-12-10",rentAmount:800,depositAmount:500,discountAmount:0,receivable:1300,paidAmount:0,payMethod:"",status:"待缴费",auditOpinion:"审核通过，请按期缴费",payTime:"",refundAmount:0,createdAt:"2026-11-08 16:20:00",remark:"本地演示订单"}]};return el(n),n}function el(e){try{localStorage.setItem(bx,JSON.stringify(e))}catch{}}function ku(){const e=new Date,t=n=>String(n).padStart(2,"0");return`${e.getFullYear()}-${t(e.getMonth()+1)}-${t(e.getDate())} ${t(e.getHours())}:${t(e.getMinutes())}:${t(e.getSeconds())}`}function LS(e){const t=new Date,n=a=>String(a).padStart(2,"0"),r=`BT${t.getFullYear()}${n(t.getMonth()+1)}${n(t.getDate())}`;let s=e.filter(a=>a.orderNo.startsWith(r)).length+1,i=`${r}${String(s).padStart(3,"0")}`;for(;e.some(a=>a.orderNo===i);)i=`${r}${String(++s).padStart(3,"0")}`;return i}async function MS(){try{const e=await Q.get("/booth/sessions",{timeout:3e3});if(Array.isArray(e))return{list:e,fallback:!1}}catch{}return{list:AS,fallback:!0}}async function $S(e){try{const r=await Q.get("/booth/units",{params:{sessionId:e},timeout:3e3});if(Array.isArray(r))return{list:r,fallback:!1}}catch{}const t=Di();return{list:IS().map(r=>{const s=wx[`${e}:${r.id}`],i=t.orders.find(l=>l.sessionId===e&&l.boothId===r.id&&["待审核","待缴费","租用中","退款中"].includes(l.status)),a=s||(i==null?void 0:i.tenantName)||"";return{...r,occupied:!!a,occupantName:a}}),fallback:!0}}async function DS(){const{phone:e}=yi();try{const r=await Q.get("/booth/orders",{params:{phone:e},timeout:3e3});if(Array.isArray(r))return{list:r,fallback:!1}}catch{}return{list:Di().orders.filter(r=>r.phone===e||r.tenantName===yi().tenantName).sort((r,s)=>s.createdAt.localeCompare(r.createdAt)),fallback:!0}}async function FS(e){const t=yi(),n={...e,tenantName:t.tenantName,contact:t.contact,phone:t.phone};try{const l=await Q.post("/booth/orders/buy",n,{timeout:4e3});if(l&&l.orderNo)return{order:l,fallback:!1}}catch(l){const c=l;if(c!=null&&c.response)throw l}const r=Di(),s=["UA02","UB03","UC04","UB06"].includes(e.boothId),i=wx[`${e.sessionId}:${e.boothId}`];if(s||i||r.orders.some(l=>l.sessionId===e.sessionId&&l.boothId===e.boothId&&["待审核","待缴费","租用中","退款中"].includes(l.status)))throw new Error("该摊位已被租用，请选择其他摊位");const a={id:`DO${Date.now()}`,orderNo:LS(r.orders),sessionId:e.sessionId,sessionName:e.sessionName,boothId:e.boothId,boothCode:e.boothCode,tenantName:t.tenantName,category:e.category,contact:t.contact,phone:t.phone,startDate:e.startDate,endDate:e.endDate,rentAmount:e.rentAmount,depositAmount:e.depositAmount,discountAmount:0,receivable:e.rentAmount+e.depositAmount,paidAmount:e.rentAmount+e.depositAmount,payMethod:"线上支付(模拟)",status:"租用中",auditOpinion:"商户端直接购买，系统自动成交",payTime:ku(),refundAmount:0,createdAt:ku(),remark:e.remark||"商户端购买（模拟支付）"};return r.orders.unshift(a),el(r),{order:a,fallback:!0}}async function US(e){try{return await Q.post(`/booth/orders/${e}/pay`,{method:"线上支付"},{timeout:4e3}),{fallback:!1}}catch(r){const s=r;if(s!=null&&s.response)throw r}const t=Di(),n=t.orders.find(r=>r.orderNo===e);if(!n)throw new Error("订单不存在");if(n.status!=="待缴费")throw new Error("当前订单状态不可缴费");return n.paidAmount=n.receivable,n.payMethod="线上支付",n.payTime=ku(),n.status="租用中",el(t),{fallback:!0}}async function BS(e,t,n=0){try{return await Q.post(`/booth/orders/${e}/refund`,{reason:t,penalty:n},{timeout:4e3}),{fallback:!1}}catch(i){const a=i;if(a!=null&&a.response)throw i}const r=Di(),s=r.orders.find(i=>i.orderNo===e);if(!s)throw new Error("订单不存在");if(s.status!=="租用中")throw new Error("仅租用中的订单可申请退租");return s.status="已退款",s.refundAmount=Math.max(0,s.depositAmount-n),s.remark=`退租原因：${t}；违约金 ${n} 元`,el(r),{fallback:!0}}const Hh=["古玩字画","文玩杂项","非遗手作","陶瓷玉器","钱币邮品","其他"],qh=["A区古玩字画","B区文玩杂项","C区非遗手作"];function WS(){const e=Rn(),t=yi(),[n,r]=b.useState([]),[s,i]=b.useState(null),[a,l]=b.useState([]),[c,u]=b.useState(qh[0]),[d,f]=b.useState(""),[g,y]=b.useState(Hh[1]),[h,w]=b.useState(""),[k,v]=b.useState(!0),[x,m]=b.useState(!1),[p,j]=b.useState(!1);async function N(){v(!0);const O=await MS(),P=O.list.filter(V=>!["已结束","未开放"].includes(V.status));if(r(P),j(O.fallback),P.length){const V=P.find(de=>de.status==="报名中")||P[0];i(V),await _(V.id)}v(!1)}async function _(O){const P=await $S(O);l(P.list),f(""),P.fallback&&j(!0)}b.useEffect(()=>{N()},[]);function C(O){i(O),_(O.id)}const I=b.useMemo(()=>a.filter(O=>O.zone===c),[a,c]),z=a.find(O=>O.id===d)||null;async function B(){if(!s){D.show({content:"请选择档期"});return}if(!z){D.show({content:"请选择摊位"});return}if(await Qr.confirm({title:"确认订单",content:o.jsxs("div",{className:"br-confirm",children:[o.jsxs("div",{className:"br-confirm-row",children:[o.jsx("span",{children:"档期"}),o.jsx("b",{children:s.name})]}),o.jsxs("div",{className:"br-confirm-row",children:[o.jsx("span",{children:"摊位"}),o.jsxs("b",{children:[z.code,"（",z.zone,"）"]})]}),o.jsxs("div",{className:"br-confirm-row",children:[o.jsx("span",{children:"经营品类"}),o.jsx("b",{children:g})]}),o.jsxs("div",{className:"br-confirm-row",children:[o.jsx("span",{children:"租期"}),o.jsxs("b",{children:[s.startDate," 至 ",s.endDate]})]}),o.jsxs("div",{className:"br-confirm-row",children:[o.jsx("span",{children:"租金"}),o.jsxs("b",{children:["￥",s.rentAmount]})]}),o.jsxs("div",{className:"br-confirm-row",children:[o.jsx("span",{children:"押金"}),o.jsxs("b",{children:["￥",s.depositAmount]})]}),o.jsxs("div",{className:"br-confirm-row total",children:[o.jsx("span",{children:"应付合计"}),o.jsxs("b",{children:["￥",s.rentAmount+s.depositAmount]})]}),o.jsx("p",{className:"br-confirm-tip",children:"支付方式：模拟线上支付。支付成功后订单立即成交，摊位默认锁定，可在「我的摊位」查看。"})]}),confirmText:"模拟支付并购买",cancelText:"再想想"})){m(!0);try{const{order:P,fallback:V}=await FS({sessionId:s.id,boothId:z.id,boothCode:z.code,sessionName:s.name,startDate:s.startDate,endDate:s.endDate,rentAmount:s.rentAmount,depositAmount:s.depositAmount,category:g,remark:h});await Qr.alert({title:"购买成功",content:`订单号 ${P.orderNo}
支付金额 ￥${P.paidAmount}
摊位 ${z.code} 已锁定${V?`
（当前为本地演示数据）`:""}`,confirmText:"查看我的摊位"}),e("/my-booth")}catch(P){D.show({content:P instanceof Error?P.message:"购买失败",icon:"fail"})}finally{m(!1)}}}return o.jsxs("div",{className:"page br-page",children:[o.jsxs(Ft,{onRefresh:N,children:[o.jsxs("header",{className:"br-header",children:[o.jsx("p",{className:"dash-greeting",children:"天心阁古玩城"}),o.jsx("h1",{className:"page-title",children:"摊位租用"}),o.jsx("p",{className:"page-subtitle",children:"选择档期与空闲摊位，下单购买成功后摊位立即锁定"})]}),p&&o.jsx("div",{className:"br-notice",children:"当前展示本地演示数据（mock-server 未启动），提交结果仅保存在本机浏览器。"}),o.jsxs("section",{className:"br-section",children:[o.jsxs("div",{className:"br-section-title",children:[o.jsx(Xn,{size:16})," 选择档期"]}),k&&o.jsx("div",{className:"br-empty",children:"加载中…"}),!k&&n.length===0&&o.jsx("div",{className:"br-empty",children:"暂无可报名档期"}),o.jsx("div",{className:"br-sessions",children:n.map(O=>o.jsxs("button",{type:"button",className:`br-session${(s==null?void 0:s.id)===O.id?" active":""}`,onClick:()=>C(O),children:[o.jsxs("div",{className:"br-session-top",children:[o.jsx("span",{className:"br-session-name",children:O.name}),o.jsx("span",{className:`badge ${O.status==="报名中"?"badge-success":"badge-warning"}`,children:O.status})]}),o.jsxs("div",{className:"br-session-meta",children:[O.startDate," 至 ",O.endDate]}),o.jsxs("div",{className:"br-session-meta",children:["报名截止 ",O.applyDeadline]}),o.jsxs("div",{className:"br-session-fee",children:[o.jsxs("span",{children:[o.jsx(Sd,{size:13})," 租金 ￥",O.rentAmount]}),o.jsxs("span",{children:["押金 ￥",O.depositAmount]})]})]},O.id))})]}),o.jsxs("section",{className:"br-section",children:[o.jsxs("div",{className:"br-section-title",children:[o.jsx(yt,{size:16})," 选择摊位"]}),o.jsx("div",{className:"br-zones",children:qh.map(O=>o.jsx("button",{type:"button",className:`br-zone${c===O?" active":""}`,onClick:()=>{u(O),f("")},children:O.slice(0,2)},O))}),o.jsxs("div",{className:"br-units",children:[I.map(O=>{const P=!O.enabled||O.occupied||O.rented;return o.jsxs("button",{type:"button",disabled:P,className:`br-unit${d===O.id?" active":""}${P?" disabled":""}`,onClick:()=>f(O.id),children:[o.jsx("span",{className:"br-unit-code",children:O.code}),o.jsx("span",{className:`br-unit-state${O.rented?" rented":""}`,children:P?O.rented?"已租":O.occupied?"已占用":"停用":"可租"}),d===O.id&&o.jsx(pb,{size:14,className:"br-unit-check"})]},O.id)}),I.length===0&&o.jsx("div",{className:"br-empty",children:"该区域暂无摊位"})]}),o.jsxs("div",{className:"br-tip",children:[o.jsx(Ia,{size:13})," 已租/已占用/停用的摊位不可选择，购买成功后立即锁定"]})]}),o.jsxs("section",{className:"br-section",children:[o.jsx("div",{className:"br-section-title",children:"摊主与经营信息"}),o.jsxs("div",{className:"br-info-row",children:[o.jsx("span",{children:"摊主名称"}),o.jsx("b",{children:t.tenantName})]}),o.jsxs("div",{className:"br-info-row",children:[o.jsx("span",{children:"联系人"}),o.jsx("b",{children:t.contact})]}),o.jsxs("div",{className:"br-info-row",children:[o.jsx("span",{children:"手机号"}),o.jsx("b",{children:t.phone})]}),o.jsx("div",{className:"br-label",children:"经营品类"}),o.jsx("div",{className:"br-categories",children:Hh.map(O=>o.jsx("button",{type:"button",className:`br-category${g===O?" active":""}`,onClick:()=>y(O),children:O},O))}),o.jsx("div",{className:"br-label",children:"备注"}),o.jsx(Kv,{value:h,onChange:w,placeholder:"选填，如需要相邻摊位、用电需求等",rows:3,maxLength:100,showCount:!0})]}),s&&o.jsxs("div",{className:"br-summary",children:[o.jsxs("div",{children:[o.jsx("span",{children:"应收合计"}),o.jsxs("b",{children:["￥",s.rentAmount+s.depositAmount]})]}),o.jsxs("div",{className:"br-summary-sub",children:["租金 ￥",s.rentAmount," + 押金 ￥",s.depositAmount,z?` · 摊位 ${z.code}`:""]})]}),o.jsx("button",{type:"button",className:"btn btn-primary btn-block br-submit",disabled:x,onClick:B,children:x?"支付中…":"立即下单购买"})]}),o.jsx("style",{children:`
        .br-page { padding-bottom: 32px; }
        .br-header { padding: 8px 0 4px; }
        .br-notice {
          margin: 8px 0; padding: 10px 12px; border-radius: 10px; font-size: 12px;
          background: var(--warning-soft); color: var(--warning); line-height: 1.6;
        }
        .br-section {
          background: var(--bg-elevated); border: 1px solid var(--line);
          border-radius: var(--radius-md); padding: 14px; margin-top: 12px;
        }
        .br-section-title {
          display: flex; align-items: center; gap: 6px;
          font-size: 15px; font-weight: 700; color: var(--ink); margin-bottom: 12px;
        }
        .br-sessions { display: flex; flex-direction: column; gap: 10px; }
        .br-session {
          text-align: left; width: 100%; padding: 12px; border-radius: 12px;
          border: 1px solid var(--line); background: var(--bg); color: var(--text);
        }
        .br-session.active { border-color: var(--primary); background: var(--primary-soft); }
        .br-session-top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 6px; }
        .br-session-name { font-size: 15px; font-weight: 700; color: var(--ink); }
        .br-session-meta { font-size: 12px; color: var(--text-soft); }
        .br-session-fee { display: flex; gap: 16px; margin-top: 6px; font-size: 12px; color: var(--accent-deep); }
        .br-session-fee span { display: flex; align-items: center; gap: 4px; }
        .br-zones { display: flex; gap: 8px; margin-bottom: 12px; }
        .br-zone {
          flex: 1; height: 34px; border-radius: 999px; font-size: 13px; font-weight: 600;
          border: 1px solid var(--line); background: var(--bg); color: var(--text-soft);
        }
        .br-zone.active { background: var(--primary); border-color: var(--primary); color: #fff; }
        .br-units { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; }
        .br-unit {
          position: relative; padding: 10px 4px; border-radius: 10px; border: 1px solid var(--line);
          background: var(--bg); display: flex; flex-direction: column; align-items: center; gap: 2px;
        }
        .br-unit-code { font-size: 14px; font-weight: 700; color: var(--ink); }
        .br-unit-state { font-size: 11px; color: var(--success); }
        .br-unit-state.rented { color: #ef4444; font-weight: 600; }
        .br-unit.active { border-color: var(--primary); background: var(--primary-soft); }
        .br-unit.disabled { background: var(--line-soft); opacity: .6; }
        .br-unit.disabled .br-unit-code { color: var(--text-muted); }
        .br-unit.disabled .br-unit-state { color: var(--text-muted); }
        .br-unit.disabled .br-unit-state.rented { color: #f87171; }
        .br-confirm { font-size: 13px; }
        .br-confirm-row {
          display: flex; justify-content: space-between; padding: 5px 0;
          border-bottom: 1px dashed var(--line-soft); color: var(--text-soft);
        }
        .br-confirm-row b { color: var(--ink); font-weight: 600; }
        .br-confirm-row.total { border-bottom: none; padding-top: 8px; }
        .br-confirm-row.total b { font-size: 17px; color: #c9a86a; }
        .br-confirm-tip { margin-top: 8px; font-size: 11px; color: var(--text-muted); line-height: 1.6; }
        .br-unit-check { position: absolute; top: 3px; right: 3px; color: var(--primary); }
        .br-tip { display: flex; align-items: center; gap: 4px; font-size: 11px; color: var(--text-muted); margin-top: 10px; }
        .br-info-row {
          display: flex; justify-content: space-between; font-size: 13px;
          color: var(--text-soft); padding: 6px 0; border-bottom: 1px dashed var(--line-soft);
        }
        .br-info-row b { color: var(--ink); font-weight: 600; }
        .br-label { font-size: 13px; font-weight: 600; color: var(--text-soft); margin: 14px 0 8px; }
        .br-categories { display: flex; flex-wrap: wrap; gap: 8px; }
        .br-category {
          padding: 6px 12px; border-radius: 999px; font-size: 12px;
          border: 1px solid var(--line); background: var(--bg); color: var(--text-soft);
        }
        .br-category.active { border-color: var(--primary); background: var(--primary-soft); color: var(--primary); font-weight: 600; }
        .br-summary {
          margin-top: 12px; padding: 14px; border-radius: var(--radius-md);
          background: var(--accent-soft); border: 1px solid rgba(201, 168, 106, .35);
        }
        .br-summary > div:first-child { display: flex; justify-content: space-between; align-items: center; font-size: 14px; color: var(--text); }
        .br-summary b { font-size: 20px; color: var(--accent-deep); }
        .br-summary-sub { font-size: 12px; color: var(--text-soft); margin-top: 4px; }
        .br-submit { margin-top: 16px; }
        .br-empty { font-size: 13px; color: var(--text-muted); text-align: center; padding: 16px 0; }
      `})]})}function VS(e){return["租用中","已完成"].includes(e)?"badge-success":["待审核","待缴费","退款中"].includes(e)?"badge-warning":["已驳回","已退款"].includes(e)?"badge-danger":"badge-neutral"}function HS(){const e=Rn(),[t,n]=b.useState([]),[r,s]=b.useState(!0),[i,a]=b.useState(!1);async function l(){try{const d=await DS();n(d.list),a(d.fallback)}catch(d){D.show({content:d instanceof Error?d.message:"订单加载失败",icon:"fail"})}finally{s(!1)}}b.useEffect(()=>{l()},[]);async function c(d){if(await Qr.confirm({title:"模拟线上支付",content:`订单 ${d.orderNo}
应付 ￥${d.receivable}（租金 + 押金）
演示环境不接入真实支付通道。`,confirmText:"确认支付",cancelText:"取消"}))try{const g=await US(d.orderNo);D.show({content:g.fallback?"支付成功（本地演示）":"支付成功",icon:"success"}),l()}catch(g){D.show({content:g instanceof Error?g.message:"支付失败",icon:"fail"})}}async function u(d){if(await Qr.confirm({title:"申请退租",content:`确认对订单 ${d.orderNo}（摊位 ${d.boothCode}）申请退租？
押金 ￥${d.depositAmount}，实际退款以运营核算违约金后为准。`,confirmText:"提交申请",cancelText:"取消"}))try{const g=await BS(d.orderNo,"商户端申请退租",0);D.show({content:g.fallback?"退租成功（本地演示）":"退租成功",icon:"success"}),l()}catch(g){D.show({content:g instanceof Error?g.message:"退租失败",icon:"fail"})}}return o.jsxs("div",{className:"page mb-page",children:[o.jsxs(Ft,{onRefresh:l,children:[o.jsxs("header",{className:"mb-header",children:[o.jsxs("div",{children:[o.jsx("p",{className:"dash-greeting",children:"天心阁古玩城"}),o.jsx("h1",{className:"page-title",children:"我的摊位"}),o.jsx("p",{className:"page-subtitle",children:"查看摊位租用订单、缴费与退租"})]}),o.jsxs("button",{type:"button",className:"btn btn-primary mb-add",onClick:()=>e("/booth-rent"),children:[o.jsx(ea,{size:16})," 租摊位"]})]}),i&&o.jsx("div",{className:"mb-notice",children:"当前展示本地演示数据（mock-server 未启动），操作仅保存在本机浏览器。"}),r&&o.jsx("div",{className:"mb-empty",children:"加载中…"}),!r&&t.length===0&&o.jsxs("div",{className:"mb-empty",children:[o.jsx(_t,{size:34,strokeWidth:1.6}),o.jsx("p",{children:"还没有摊位订单"}),o.jsx("button",{type:"button",className:"btn btn-ghost",onClick:()=>e("/booth-rent"),children:"去租一个摊位"})]}),o.jsx("div",{className:"mb-list",children:t.map(d=>o.jsxs("div",{className:"mb-card",children:[o.jsxs("div",{className:"mb-card-top",children:[o.jsx("span",{className:"mb-order-no",children:d.orderNo}),o.jsx("span",{className:`badge ${VS(d.status)}`,children:d.status})]}),o.jsx("div",{className:"mb-card-title",children:d.sessionName}),o.jsxs("div",{className:"mb-meta",children:[o.jsx(Ia,{size:13})," 摊位 ",d.boothCode," · ",d.category]}),o.jsxs("div",{className:"mb-meta",children:[o.jsx(Xn,{size:13})," ",d.startDate," 至 ",d.endDate]}),o.jsxs("div",{className:"mb-fee",children:[o.jsxs("span",{children:["应收 ￥",d.receivable]}),o.jsxs("span",{children:["已收 ￥",d.paidAmount]}),d.refundAmount>0&&o.jsxs("span",{className:"mb-refund",children:["已退 ￥",d.refundAmount]})]}),d.auditOpinion&&o.jsxs("div",{className:"mb-opinion",children:["审核意见：",d.auditOpinion]}),d.remark&&o.jsxs("div",{className:"mb-opinion",children:["备注：",d.remark]}),o.jsxs("div",{className:"mb-actions",children:[d.status==="待缴费"&&o.jsxs("button",{type:"button",className:"btn btn-primary mb-btn",onClick:()=>c(d),children:[o.jsx(Sd,{size:14})," 立即缴费"]}),d.status==="租用中"&&o.jsxs("button",{type:"button",className:"btn btn-ghost mb-btn",onClick:()=>u(d),children:["申请退租 ",o.jsx(Zo,{size:14})]}),["待审核","已驳回","已到期","已退款","已取消"].includes(d.status)&&o.jsxs("span",{className:"mb-hint",children:[d.status==="待审核"&&"等待运营审核，可在后台审核中心处理",d.status==="已驳回"&&"可联系运营修改后重新提交",d.status==="已到期"&&"档期已结束，可再次租用新档期",d.status==="已退款"&&"押金已按约定退还",d.status==="已取消"&&"订单已取消"]})]})]},d.orderNo))})]}),o.jsx("style",{children:`
        .mb-page { padding-bottom: 32px; }
        .mb-header { display: flex; justify-content: space-between; align-items: flex-end; padding: 8px 0 4px; gap: 12px; }
        .mb-add { display: flex; align-items: center; gap: 4px; padding: 8px 14px; font-size: 13px; white-space: nowrap; }
        .mb-notice {
          margin: 8px 0; padding: 10px 12px; border-radius: 10px; font-size: 12px;
          background: var(--warning-soft); color: var(--warning); line-height: 1.6;
        }
        .mb-list { display: flex; flex-direction: column; gap: 12px; margin-top: 12px; }
        .mb-card {
          background: var(--bg-elevated); border: 1px solid var(--line); border-radius: var(--radius-md);
          padding: 14px; box-shadow: var(--shadow-xs);
        }
        .mb-card-top { display: flex; justify-content: space-between; align-items: center; }
        .mb-order-no { font-size: 12px; color: var(--text-muted); }
        .mb-card-title { font-size: 15px; font-weight: 700; color: var(--ink); margin: 6px 0 8px; }
        .mb-meta { display: flex; align-items: center; gap: 5px; font-size: 12px; color: var(--text-soft); margin-bottom: 4px; }
        .mb-fee { display: flex; gap: 14px; font-size: 12px; color: var(--text-soft); margin-top: 8px; }
        .mb-refund { color: var(--danger); }
        .mb-opinion { font-size: 12px; color: var(--text-muted); margin-top: 6px; line-height: 1.5; }
        .mb-actions { margin-top: 12px; display: flex; justify-content: flex-end; gap: 8px; }
        .mb-btn { display: flex; align-items: center; gap: 4px; padding: 8px 16px; font-size: 13px; width: auto; }
        .mb-hint { font-size: 12px; color: var(--text-muted); }
        .badge-danger { background: var(--danger-soft); color: var(--danger); }
        .mb-empty {
          margin-top: 40px; display: flex; flex-direction: column; align-items: center; gap: 10px;
          color: var(--text-muted); font-size: 13px;
        }
      `})]})}async function qS(e){return{url:URL.createObjectURL(e)}}function KS(){const e=Za(),t=(e==null?void 0:e.shopId)??"",[n,r]=b.useState([]),[s,i]=b.useState(!1),[a,l]=b.useState(null),[c,u]=b.useState(""),[d,f]=b.useState([]),[g,y]=b.useState(!1),h=n.filter(p=>p.status==="已提交").length,w=n.filter(p=>(p.remindCount||0)>0&&p.status!=="已完成").length;b.useEffect(()=>{k()},[]);async function k(){i(!0);try{const p=await Q.get("/complaint/list",{params:{shopId:t}});r(Array.isArray(p)?p:[])}catch(p){D.show({content:p.message||"加载失败",icon:"fail"})}finally{i(!1)}}function v(p){if(p.status==="已完成"){D.show({content:"该投诉单已完成",icon:"none"});return}u(""),f([]),l(p)}async function x(){if(a){if(!c.trim()&&d.length===0){D.show({content:"请填写处理描述或上传图片",icon:"fail"});return}if(!g){y(!0);try{await Q.post("/complaint/process",{id:a.id,content:c.trim(),images:d.map(p=>p.url)}),D.show({content:"处理结果已提交，等待会员/平台确认",icon:"success"}),l(null),k()}catch(p){D.show({content:p.message,icon:"fail"})}finally{y(!1)}}}}function m(p){return p==="已提交"?{text:"待处理",cls:"st-pending"}:p==="已处理"?{text:"已处理",cls:"st-done"}:{text:"已完成",cls:"st-finish"}}return o.jsxs("div",{className:"page complaints-page",children:[o.jsxs("div",{className:"cp2-head",children:[o.jsx(kd,{size:18}),o.jsx("span",{children:"投诉处理"}),o.jsx("span",{className:"cp2-shop",children:(e==null?void 0:e.shopName)||""})]}),o.jsxs("div",{className:"cp2-stats",children:[o.jsxs("div",{className:"cp2-stat",children:[o.jsx("span",{className:"cp2-stat-num warn",children:h}),o.jsx("span",{className:"cp2-stat-label",children:"待处理"})]}),o.jsxs("div",{className:"cp2-stat",children:[o.jsx("span",{className:"cp2-stat-num accent",children:w}),o.jsx("span",{className:"cp2-stat-label",children:"被催办"})]}),o.jsxs("div",{className:"cp2-stat",children:[o.jsx("span",{className:"cp2-stat-num",children:n.filter(p=>p.status==="已完成").length}),o.jsx("span",{className:"cp2-stat-label",children:"已完成"})]})]}),o.jsxs("div",{className:"cp2-list",children:[n.length===0&&!s&&o.jsxs("div",{className:"cp2-empty",children:[o.jsx(se,{size:40}),o.jsx("p",{children:"暂无投诉，继续保持～"})]}),n.map(p=>{const j=m(p.status),N=(p.remindCount||0)>0&&p.status!=="已完成";return o.jsxs("div",{className:`cp2-card ${N?"hot":""}`,onClick:()=>v(p),children:[N&&o.jsxs("span",{className:"cp2-hot-badge",children:[o.jsx(zp,{size:11})," 已被催办 ",p.remindCount," 次"]}),o.jsxs("div",{className:"cp2-card-head",children:[o.jsx("span",{className:"cp2-no",children:p.complaintNo}),o.jsx("span",{className:`cp2-status ${j.cls}`,children:j.text})]}),o.jsxs("div",{className:"cp2-member",children:[p.source==="运营提交"?"运营提交":p.memberName||"会员",p.memberPhone?` · ${p.memberPhone}`:""]}),o.jsx("div",{className:"cp2-content",children:p.content||"（仅图片）"}),(p.images||[]).length>0&&o.jsx("div",{className:"cp2-imgs",children:p.images.map((_,C)=>o.jsx("img",{src:_,className:"cp2-img",alt:""},C))}),o.jsxs("div",{className:"cp2-card-foot",children:[o.jsxs("span",{className:"cp2-time",children:[o.jsx(He,{size:12})," ",p.createdAt]}),p.status==="已提交"&&o.jsx("span",{className:"cp2-go",children:"去处理 →"}),p.status==="已处理"&&o.jsx("span",{className:"cp2-go",children:"查看详情 →"}),p.status==="已完成"&&o.jsxs("span",{className:"cp2-finish",children:[o.jsx(se,{size:12})," ",p.confirmedBy]})]}),p.status!=="已提交"&&p.processContent&&o.jsxs("div",{className:"cp2-process",children:[o.jsx(se,{size:12})," ",p.processContent]})]},p.id)})]}),o.jsx(UN,{visible:!!a,onMaskClick:()=>l(null),bodyStyle:{borderTopLeftRadius:16,borderTopRightRadius:16,maxHeight:"82vh",overflowY:"auto",padding:"16px"},children:a&&o.jsxs("div",{className:"cp2-form",children:[o.jsx("div",{className:"cp2-form-title",children:"提交处理结果"}),o.jsx("div",{className:"cp2-form-no",children:a.complaintNo}),o.jsxs("div",{className:"cp2-origin",children:[o.jsx("div",{className:"cp2-origin-label",children:"会员投诉"}),o.jsx("div",{className:"cp2-origin-text",children:a.content||"（仅图片）"}),(a.images||[]).length>0&&o.jsx("div",{className:"cp2-imgs",children:a.images.map((p,j)=>o.jsx("img",{src:p,className:"cp2-img",alt:""},j))}),(a.remindCount||0)>0&&o.jsxs("div",{className:"cp2-remind-tag",children:[o.jsx(zp,{size:11})," 会员已催办 ",a.remindCount," 次，请尽快处理"]})]}),o.jsx("label",{className:"cp2-field-label",children:"处理描述"}),o.jsx("textarea",{className:"cp2-textarea",value:c,onChange:p=>u(p.target.value),placeholder:"请描述整改措施与处理结果",rows:4}),o.jsx("label",{className:"cp2-field-label",children:"整改图片（最多3张）"}),o.jsx(u3,{upload:qS,value:d,onChange:p=>f(p.map(j=>({url:j.url}))),maxCount:3,style:{"--cell-size":"76px"}}),o.jsx("button",{className:`cp2-submit-btn ${g?"disabled":""}`,onClick:x,children:"提交处理结果"})]})}),o.jsx("style",{children:`
        .complaints-page { background: #f6f7fb; min-height: 100vh; padding-bottom: 24px; }
        .cp2-head { display: flex; align-items: center; gap: 7px; padding: 14px 16px; background: #fff; font-size: 16px; font-weight: 800; color: #0f172a; }
        .cp2-shop { margin-left: auto; font-size: 12px; font-weight: 500; color: #94a3b8; }
        .cp2-stats { display: flex; gap: 10px; padding: 12px 16px 0; }
        .cp2-stat { flex: 1; background: #fff; border-radius: 12px; padding: 12px 0; text-align: center; }
        .cp2-stat-num { display: block; font-size: 20px; font-weight: 900; color: #0f172a; }
        .cp2-stat-num.warn { color: #ea580c; }
        .cp2-stat-num.accent { color: #4f46e5; }
        .cp2-stat-label { font-size: 11px; color: #94a3b8; }
        .cp2-list { padding: 12px 16px; display: flex; flex-direction: column; gap: 10px; }
        .cp2-card { background: #fff; border-radius: 14px; padding: 14px; cursor: pointer; box-shadow: 0 1px 4px rgba(15,23,42,.05); position: relative; }
        .cp2-card.hot { border: 1px solid #fdba74; }
        .cp2-hot-badge { position: absolute; top: 12px; right: 12px; display: inline-flex; align-items: center; gap: 3px; font-size: 10px; color: #ea580c; background: #fff7ed; border: 1px solid #fdba74; border-radius: 999px; padding: 2px 8px; }
        .cp2-card-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px; padding-right: 88px; }
        .cp2-no { font-size: 12px; color: #94a3b8; }
        .cp2-status { font-size: 11px; font-weight: 700; border-radius: 999px; padding: 2px 10px; }
        .st-pending { background: #fef3c7; color: #b45309; }
        .st-done { background: #dbeafe; color: #1d4ed8; }
        .st-finish { background: #dcfce7; color: #15803d; }
        .cp2-member { font-size: 12px; color: #64748b; margin-bottom: 6px; }
        .cp2-content { font-size: 13px; color: #0f172a; line-height: 1.5; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
        .cp2-imgs { display: flex; gap: 6px; margin-top: 8px; flex-wrap: wrap; }
        .cp2-img { width: 56px; height: 56px; object-fit: cover; border-radius: 8px; }
        .cp2-card-foot { display: flex; justify-content: space-between; align-items: center; margin-top: 8px; font-size: 11px; color: #94a3b8; }
        .cp2-time { display: inline-flex; align-items: center; gap: 3px; }
        .cp2-go { color: #6366f1; font-weight: 600; }
        .cp2-finish { display: inline-flex; align-items: center; gap: 3px; color: #15803d; }
        .cp2-process { margin-top: 8px; font-size: 12px; color: #15803d; background: #f0fdf4; border-radius: 8px; padding: 7px 9px; display: flex; align-items: flex-start; gap: 4px; }
        .cp2-empty { background: #fff; border-radius: 14px; padding: 40px 0; text-align: center; color: #94a3b8; }
        .cp2-empty p { font-size: 13px; margin-top: 10px; }
        .cp2-form-title { font-size: 16px; font-weight: 800; color: #0f172a; }
        .cp2-form-no { font-size: 12px; color: #94a3b8; margin: 4px 0 12px; }
        .cp2-origin { background: #f8fafc; border-radius: 10px; padding: 10px 12px; margin-bottom: 12px; }
        .cp2-origin-label { font-size: 11px; font-weight: 700; color: #64748b; margin-bottom: 4px; }
        .cp2-origin-text { font-size: 13px; color: #0f172a; line-height: 1.5; }
        .cp2-remind-tag { margin-top: 8px; font-size: 11px; color: #ea580c; background: #fff7ed; border-radius: 8px; padding: 6px 8px; display: flex; align-items: center; gap: 4px; }
        .cp2-field-label { display: block; font-size: 13px; font-weight: 700; color: #0f172a; margin: 12px 0 8px; }
        .cp2-textarea { width: 100%; border: 1px solid #e2e8f0; border-radius: 10px; resize: none; font-size: 13px; line-height: 1.6; color: #0f172a; outline: none; min-height: 84px; padding: 10px; }
        .cp2-submit-btn { width: 100%; margin-top: 16px; border: none; background: linear-gradient(135deg, #f97316, #ea580c); color: #fff; border-radius: 999px; padding: 12px 0; font-size: 15px; font-weight: 700; cursor: pointer; }
        .cp2-submit-btn.disabled { opacity: .6; }
      `})]})}const QS=[{path:"/dashboard",label:"工作台",icon:Tb},{path:"/records",label:"核销记录",icon:Wr},{path:"/coupon-verify",label:"核销",icon:Jn},{path:"/profile",label:"我的",icon:St}];function GS(){const e=Ci(),t=Rn(),n=e.pathname;return o.jsx("nav",{className:"tabbar",role:"tablist",children:QS.map(r=>{const s=r.icon,i=n.startsWith(r.path);return o.jsxs("button",{type:"button",className:`tabbar-item${i?" active":""}`,onClick:()=>t(r.path),role:"tab","aria-selected":i,children:[o.jsx(s,{size:22,strokeWidth:i?2.4:1.9}),o.jsx("span",{children:r.label})]},r.path)})})}function je({children:e}){const t=Ci();return X_()?o.jsx(o.Fragment,{children:e}):o.jsx(bg,{to:"/login",state:{from:t},replace:!0})}function ks({children:e}){return o.jsxs("div",{className:"app-shell",children:[e,o.jsx(GS,{})]})}function st({children:e,title:t}){const n=Rn();return o.jsxs("div",{className:"app-shell",children:[o.jsxs("header",{className:"sub-header",children:[o.jsx("button",{className:"sub-back",onClick:()=>n(-1),"aria-label":"返回",children:o.jsx(ab,{size:22,strokeWidth:2.4})}),o.jsx("h1",{className:"sub-title",children:t}),o.jsx("span",{className:"sub-placeholder"})]}),o.jsx("div",{className:"sub-body",children:e}),o.jsx("style",{children:`
        .sub-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 10px 12px;
          background: var(--bg-elevated);
          border-bottom: 1px solid var(--line);
          position: sticky;
          top: 0;
          z-index: 10;
        }
        .sub-back {
          width: 36px;
          height: 36px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--ink);
        }
        .sub-title {
          font-size: 17px;
          font-weight: 700;
          color: var(--ink);
          letter-spacing: -0.01em;
        }
        .sub-placeholder {
          width: 36px;
        }
        .sub-body {
          flex: 1;
          overflow-y: auto;
        }
      `})]})}function Kh(){return o.jsx(bg,{to:"/dashboard",replace:!0})}function YS(){return o.jsx(U2,{basename:"/",children:o.jsxs($2,{children:[o.jsx(le,{path:"/login",element:o.jsx(J_,{})}),o.jsx(le,{path:"/dashboard",element:o.jsx(je,{children:o.jsx(ks,{children:o.jsx(eS,{})})})}),o.jsx(le,{path:"/records",element:o.jsx(je,{children:o.jsx(ks,{children:o.jsx(rS,{})})})}),o.jsx(le,{path:"/coupon-verify",element:o.jsx(je,{children:o.jsx(ks,{children:o.jsx(sS,{})})})}),o.jsx(le,{path:"/profile",element:o.jsx(je,{children:o.jsx(ks,{children:o.jsx(OS,{})})})}),o.jsx(le,{path:"/parking-issue",element:o.jsx(je,{children:o.jsx(ks,{children:o.jsx(oS,{})})})}),o.jsx(le,{path:"/parking-records",element:o.jsx(je,{children:o.jsx(st,{title:"停车券记录",children:o.jsx(cS,{})})})}),o.jsx(le,{path:"/order-verify",element:o.jsx(je,{children:o.jsx(st,{title:"订单核销",children:o.jsx(fS,{})})})}),o.jsx(le,{path:"/group-verify",element:o.jsx(je,{children:o.jsx(st,{title:"拼团核销",children:o.jsx(mS,{})})})}),o.jsx(le,{path:"/activity-verify",element:o.jsx(je,{children:o.jsx(st,{title:"活动核销",children:o.jsx(xS,{})})})}),o.jsx(le,{path:"/verify-stats",element:o.jsx(je,{children:o.jsx(st,{title:"核销统计",children:o.jsx(wS,{})})})}),o.jsx(le,{path:"/sales-stats",element:o.jsx(je,{children:o.jsx(st,{title:"销售统计",children:o.jsx(jS,{})})})}),o.jsx(le,{path:"/shop-info",element:o.jsx(je,{children:o.jsx(st,{title:"店铺信息",children:o.jsx(SS,{})})})}),o.jsx(le,{path:"/shop-notice",element:o.jsx(je,{children:o.jsx(st,{title:"店铺公告",children:o.jsx(ES,{})})})}),o.jsx(le,{path:"/points-ledger",element:o.jsx(je,{children:o.jsx(st,{title:"积分台账",children:o.jsx(TS,{})})})}),o.jsx(le,{path:"/booth-rent",element:o.jsx(je,{children:o.jsx(st,{title:"摊位租用",children:o.jsx(WS,{})})})}),o.jsx(le,{path:"/my-booth",element:o.jsx(je,{children:o.jsx(st,{title:"我的摊位",children:o.jsx(HS,{})})})}),o.jsx(le,{path:"/complaints",element:o.jsx(je,{children:o.jsx(st,{title:"投诉处理",children:o.jsx(KS,{})})})}),o.jsx(le,{path:"/",element:o.jsx(Kh,{})}),o.jsx(le,{path:"*",element:o.jsx(Kh,{})})]})})}ag(document.getElementById("root")).render(o.jsx(b.StrictMode,{children:o.jsx(YS,{})}));
