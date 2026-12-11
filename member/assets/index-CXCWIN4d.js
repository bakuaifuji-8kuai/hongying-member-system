function Km(e,t){for(var n=0;n<t.length;n++){const r=t[n];if(typeof r!="string"&&!Array.isArray(r)){for(const i in r)if(i!=="default"&&!(i in e)){const a=Object.getOwnPropertyDescriptor(r,i);a&&Object.defineProperty(e,i,a.get?a:{enumerable:!0,get:()=>r[i]})}}}return Object.freeze(Object.defineProperty(e,Symbol.toStringTag,{value:"Module"}))}(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))r(i);new MutationObserver(i=>{for(const a of i)if(a.type==="childList")for(const o of a.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&r(o)}).observe(document,{childList:!0,subtree:!0});function n(i){const a={};return i.integrity&&(a.integrity=i.integrity),i.referrerPolicy&&(a.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?a.credentials="include":i.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function r(i){if(i.ep)return;i.ep=!0;const a=n(i);fetch(i.href,a)}})();var Hp=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};function ru(e){return e&&e.__esModule&&Object.prototype.hasOwnProperty.call(e,"default")?e.default:e}var Ym={exports:{}},Ko={},Qm={exports:{}},Y={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Ui=Symbol.for("react.element"),kv=Symbol.for("react.portal"),jv=Symbol.for("react.fragment"),Nv=Symbol.for("react.strict_mode"),Sv=Symbol.for("react.profiler"),_v=Symbol.for("react.provider"),Cv=Symbol.for("react.context"),Ev=Symbol.for("react.forward_ref"),zv=Symbol.for("react.suspense"),Tv=Symbol.for("react.memo"),Rv=Symbol.for("react.lazy"),qp=Symbol.iterator;function Pv(e){return e===null||typeof e!="object"?null:(e=qp&&e[qp]||e["@@iterator"],typeof e=="function"?e:null)}var Xm={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Jm=Object.assign,Zm={};function gs(e,t,n){this.props=e,this.context=t,this.refs=Zm,this.updater=n||Xm}gs.prototype.isReactComponent={};gs.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};gs.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function eg(){}eg.prototype=gs.prototype;function su(e,t,n){this.props=e,this.context=t,this.refs=Zm,this.updater=n||Xm}var iu=su.prototype=new eg;iu.constructor=su;Jm(iu,gs.prototype);iu.isPureReactComponent=!0;var Wp=Array.isArray,tg=Object.prototype.hasOwnProperty,au={current:null},ng={key:!0,ref:!0,__self:!0,__source:!0};function rg(e,t,n){var r,i={},a=null,o=null;if(t!=null)for(r in t.ref!==void 0&&(o=t.ref),t.key!==void 0&&(a=""+t.key),t)tg.call(t,r)&&!ng.hasOwnProperty(r)&&(i[r]=t[r]);var l=arguments.length-2;if(l===1)i.children=n;else if(1<l){for(var d=Array(l),c=0;c<l;c++)d[c]=arguments[c+2];i.children=d}if(e&&e.defaultProps)for(r in l=e.defaultProps,l)i[r]===void 0&&(i[r]=l[r]);return{$$typeof:Ui,type:e,key:a,ref:o,props:i,_owner:au.current}}function Ov(e,t){return{$$typeof:Ui,type:e.type,key:t,ref:e.ref,props:e.props,_owner:e._owner}}function ou(e){return typeof e=="object"&&e!==null&&e.$$typeof===Ui}function Iv(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(n){return t[n]})}var Gp=/\/+/g;function Pl(e,t){return typeof e=="object"&&e!==null&&e.key!=null?Iv(""+e.key):t.toString(36)}function Aa(e,t,n,r,i){var a=typeof e;(a==="undefined"||a==="boolean")&&(e=null);var o=!1;if(e===null)o=!0;else switch(a){case"string":case"number":o=!0;break;case"object":switch(e.$$typeof){case Ui:case kv:o=!0}}if(o)return o=e,i=i(o),e=r===""?"."+Pl(o,0):r,Wp(i)?(n="",e!=null&&(n=e.replace(Gp,"$&/")+"/"),Aa(i,t,n,"",function(c){return c})):i!=null&&(ou(i)&&(i=Ov(i,n+(!i.key||o&&o.key===i.key?"":(""+i.key).replace(Gp,"$&/")+"/")+e)),t.push(i)),1;if(o=0,r=r===""?".":r+":",Wp(e))for(var l=0;l<e.length;l++){a=e[l];var d=r+Pl(a,l);o+=Aa(a,t,n,d,i)}else if(d=Pv(e),typeof d=="function")for(e=d.call(e),l=0;!(a=e.next()).done;)a=a.value,d=r+Pl(a,l++),o+=Aa(a,t,n,d,i);else if(a==="object")throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.");return o}function fa(e,t,n){if(e==null)return e;var r=[],i=0;return Aa(e,r,"","",function(a){return t.call(n,a,i++)}),r}function Mv(e){if(e._status===-1){var t=e._result;t=t(),t.then(function(n){(e._status===0||e._status===-1)&&(e._status=1,e._result=n)},function(n){(e._status===0||e._status===-1)&&(e._status=2,e._result=n)}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var qe={current:null},La={transition:null},Av={ReactCurrentDispatcher:qe,ReactCurrentBatchConfig:La,ReactCurrentOwner:au};function sg(){throw Error("act(...) is not supported in production builds of React.")}Y.Children={map:fa,forEach:function(e,t,n){fa(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return fa(e,function(){t++}),t},toArray:function(e){return fa(e,function(t){return t})||[]},only:function(e){if(!ou(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};Y.Component=gs;Y.Fragment=jv;Y.Profiler=Sv;Y.PureComponent=su;Y.StrictMode=Nv;Y.Suspense=zv;Y.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Av;Y.act=sg;Y.cloneElement=function(e,t,n){if(e==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+e+".");var r=Jm({},e.props),i=e.key,a=e.ref,o=e._owner;if(t!=null){if(t.ref!==void 0&&(a=t.ref,o=au.current),t.key!==void 0&&(i=""+t.key),e.type&&e.type.defaultProps)var l=e.type.defaultProps;for(d in t)tg.call(t,d)&&!ng.hasOwnProperty(d)&&(r[d]=t[d]===void 0&&l!==void 0?l[d]:t[d])}var d=arguments.length-2;if(d===1)r.children=n;else if(1<d){l=Array(d);for(var c=0;c<d;c++)l[c]=arguments[c+2];r.children=l}return{$$typeof:Ui,type:e.type,key:i,ref:a,props:r,_owner:o}};Y.createContext=function(e){return e={$$typeof:Cv,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},e.Provider={$$typeof:_v,_context:e},e.Consumer=e};Y.createElement=rg;Y.createFactory=function(e){var t=rg.bind(null,e);return t.type=e,t};Y.createRef=function(){return{current:null}};Y.forwardRef=function(e){return{$$typeof:Ev,render:e}};Y.isValidElement=ou;Y.lazy=function(e){return{$$typeof:Rv,_payload:{_status:-1,_result:e},_init:Mv}};Y.memo=function(e,t){return{$$typeof:Tv,type:e,compare:t===void 0?null:t}};Y.startTransition=function(e){var t=La.transition;La.transition={};try{e()}finally{La.transition=t}};Y.unstable_act=sg;Y.useCallback=function(e,t){return qe.current.useCallback(e,t)};Y.useContext=function(e){return qe.current.useContext(e)};Y.useDebugValue=function(){};Y.useDeferredValue=function(e){return qe.current.useDeferredValue(e)};Y.useEffect=function(e,t){return qe.current.useEffect(e,t)};Y.useId=function(){return qe.current.useId()};Y.useImperativeHandle=function(e,t,n){return qe.current.useImperativeHandle(e,t,n)};Y.useInsertionEffect=function(e,t){return qe.current.useInsertionEffect(e,t)};Y.useLayoutEffect=function(e,t){return qe.current.useLayoutEffect(e,t)};Y.useMemo=function(e,t){return qe.current.useMemo(e,t)};Y.useReducer=function(e,t,n){return qe.current.useReducer(e,t,n)};Y.useRef=function(e){return qe.current.useRef(e)};Y.useState=function(e){return qe.current.useState(e)};Y.useSyncExternalStore=function(e,t,n){return qe.current.useSyncExternalStore(e,t,n)};Y.useTransition=function(){return qe.current.useTransition()};Y.version="18.3.1";Qm.exports=Y;var x=Qm.exports;const _=ru(x),Lv=Km({__proto__:null,default:_},[x]);/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var $v=x,Dv=Symbol.for("react.element"),Fv=Symbol.for("react.fragment"),Bv=Object.prototype.hasOwnProperty,Vv=$v.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,Uv={key:!0,ref:!0,__self:!0,__source:!0};function ig(e,t,n){var r,i={},a=null,o=null;n!==void 0&&(a=""+n),t.key!==void 0&&(a=""+t.key),t.ref!==void 0&&(o=t.ref);for(r in t)Bv.call(t,r)&&!Uv.hasOwnProperty(r)&&(i[r]=t[r]);if(e&&e.defaultProps)for(r in t=e.defaultProps,t)i[r]===void 0&&(i[r]=t[r]);return{$$typeof:Dv,type:e,key:a,ref:o,props:i,_owner:Vv.current}}Ko.Fragment=Fv;Ko.jsx=ig;Ko.jsxs=ig;Ym.exports=Ko;var s=Ym.exports,ag={exports:{}},ft={},og={exports:{}},lg={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(e){function t(A,$){var B=A.length;A.push($);e:for(;0<B;){var Z=B-1>>>1,ae=A[Z];if(0<i(ae,$))A[Z]=$,A[B]=ae,B=Z;else break e}}function n(A){return A.length===0?null:A[0]}function r(A){if(A.length===0)return null;var $=A[0],B=A.pop();if(B!==$){A[0]=B;e:for(var Z=0,ae=A.length,Ge=ae>>>1;Z<Ge;){var sn=2*(Z+1)-1,Cs=A[sn],Dt=sn+1,Er=A[Dt];if(0>i(Cs,B))Dt<ae&&0>i(Er,Cs)?(A[Z]=Er,A[Dt]=B,Z=Dt):(A[Z]=Cs,A[sn]=B,Z=sn);else if(Dt<ae&&0>i(Er,B))A[Z]=Er,A[Dt]=B,Z=Dt;else break e}}return $}function i(A,$){var B=A.sortIndex-$.sortIndex;return B!==0?B:A.id-$.id}if(typeof performance=="object"&&typeof performance.now=="function"){var a=performance;e.unstable_now=function(){return a.now()}}else{var o=Date,l=o.now();e.unstable_now=function(){return o.now()-l}}var d=[],c=[],u=1,p=null,h=3,w=!1,g=!1,y=!1,b=typeof setTimeout=="function"?setTimeout:null,m=typeof clearTimeout=="function"?clearTimeout:null,v=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function f(A){for(var $=n(c);$!==null;){if($.callback===null)r(c);else if($.startTime<=A)r(c),$.sortIndex=$.expirationTime,t(d,$);else break;$=n(c)}}function k(A){if(y=!1,f(A),!g)if(n(d)!==null)g=!0,ie(j);else{var $=n(c);$!==null&&mt(k,$.startTime-A)}}function j(A,$){g=!1,y&&(y=!1,m(C),C=-1),w=!0;var B=h;try{for(f($),p=n(d);p!==null&&(!(p.expirationTime>$)||A&&!F());){var Z=p.callback;if(typeof Z=="function"){p.callback=null,h=p.priorityLevel;var ae=Z(p.expirationTime<=$);$=e.unstable_now(),typeof ae=="function"?p.callback=ae:p===n(d)&&r(d),f($)}else r(d);p=n(d)}if(p!==null)var Ge=!0;else{var sn=n(c);sn!==null&&mt(k,sn.startTime-$),Ge=!1}return Ge}finally{p=null,h=B,w=!1}}var S=!1,N=null,C=-1,O=5,z=-1;function F(){return!(e.unstable_now()-z<O)}function K(){if(N!==null){var A=e.unstable_now();z=A;var $=!0;try{$=N(!0,A)}finally{$?D():(S=!1,N=null)}}else S=!1}var D;if(typeof v=="function")D=function(){v(K)};else if(typeof MessageChannel<"u"){var q=new MessageChannel,I=q.port2;q.port1.onmessage=K,D=function(){I.postMessage(null)}}else D=function(){b(K,0)};function ie(A){N=A,S||(S=!0,D())}function mt(A,$){C=b(function(){A(e.unstable_now())},$)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(A){A.callback=null},e.unstable_continueExecution=function(){g||w||(g=!0,ie(j))},e.unstable_forceFrameRate=function(A){0>A||125<A?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):O=0<A?Math.floor(1e3/A):5},e.unstable_getCurrentPriorityLevel=function(){return h},e.unstable_getFirstCallbackNode=function(){return n(d)},e.unstable_next=function(A){switch(h){case 1:case 2:case 3:var $=3;break;default:$=h}var B=h;h=$;try{return A()}finally{h=B}},e.unstable_pauseExecution=function(){},e.unstable_requestPaint=function(){},e.unstable_runWithPriority=function(A,$){switch(A){case 1:case 2:case 3:case 4:case 5:break;default:A=3}var B=h;h=A;try{return $()}finally{h=B}},e.unstable_scheduleCallback=function(A,$,B){var Z=e.unstable_now();switch(typeof B=="object"&&B!==null?(B=B.delay,B=typeof B=="number"&&0<B?Z+B:Z):B=Z,A){case 1:var ae=-1;break;case 2:ae=250;break;case 5:ae=1073741823;break;case 4:ae=1e4;break;default:ae=5e3}return ae=B+ae,A={id:u++,callback:$,priorityLevel:A,startTime:B,expirationTime:ae,sortIndex:-1},B>Z?(A.sortIndex=B,t(c,A),n(d)===null&&A===n(c)&&(y?(m(C),C=-1):y=!0,mt(k,B-Z))):(A.sortIndex=ae,t(d,A),g||w||(g=!0,ie(j))),A},e.unstable_shouldYield=F,e.unstable_wrapCallback=function(A){var $=h;return function(){var B=h;h=$;try{return A.apply(this,arguments)}finally{h=B}}}})(lg);og.exports=lg;var Hv=og.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var qv=x,pt=Hv;function R(e){for(var t="https://reactjs.org/docs/error-decoder.html?invariant="+e,n=1;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var cg=new Set,ui={};function jr(e,t){ts(e,t),ts(e+"Capture",t)}function ts(e,t){for(ui[e]=t,e=0;e<t.length;e++)cg.add(t[e])}var mn=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Mc=Object.prototype.hasOwnProperty,Wv=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,Kp={},Yp={};function Gv(e){return Mc.call(Yp,e)?!0:Mc.call(Kp,e)?!1:Wv.test(e)?Yp[e]=!0:(Kp[e]=!0,!1)}function Kv(e,t,n,r){if(n!==null&&n.type===0)return!1;switch(typeof t){case"function":case"symbol":return!0;case"boolean":return r?!1:n!==null?!n.acceptsBooleans:(e=e.toLowerCase().slice(0,5),e!=="data-"&&e!=="aria-");default:return!1}}function Yv(e,t,n,r){if(t===null||typeof t>"u"||Kv(e,t,n,r))return!0;if(r)return!1;if(n!==null)switch(n.type){case 3:return!t;case 4:return t===!1;case 5:return isNaN(t);case 6:return isNaN(t)||1>t}return!1}function We(e,t,n,r,i,a,o){this.acceptsBooleans=t===2||t===3||t===4,this.attributeName=r,this.attributeNamespace=i,this.mustUseProperty=n,this.propertyName=e,this.type=t,this.sanitizeURL=a,this.removeEmptyString=o}var Me={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){Me[e]=new We(e,0,!1,e,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var t=e[0];Me[t]=new We(t,1,!1,e[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(e){Me[e]=new We(e,2,!1,e.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){Me[e]=new We(e,2,!1,e,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){Me[e]=new We(e,3,!1,e.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(e){Me[e]=new We(e,3,!0,e,null,!1,!1)});["capture","download"].forEach(function(e){Me[e]=new We(e,4,!1,e,null,!1,!1)});["cols","rows","size","span"].forEach(function(e){Me[e]=new We(e,6,!1,e,null,!1,!1)});["rowSpan","start"].forEach(function(e){Me[e]=new We(e,5,!1,e.toLowerCase(),null,!1,!1)});var lu=/[\-:]([a-z])/g;function cu(e){return e[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var t=e.replace(lu,cu);Me[t]=new We(t,1,!1,e,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var t=e.replace(lu,cu);Me[t]=new We(t,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(e){var t=e.replace(lu,cu);Me[t]=new We(t,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(e){Me[e]=new We(e,1,!1,e.toLowerCase(),null,!1,!1)});Me.xlinkHref=new We("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(e){Me[e]=new We(e,1,!1,e.toLowerCase(),null,!0,!0)});function du(e,t,n,r){var i=Me.hasOwnProperty(t)?Me[t]:null;(i!==null?i.type!==0:r||!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")&&(Yv(t,n,i,r)&&(n=null),r||i===null?Gv(t)&&(n===null?e.removeAttribute(t):e.setAttribute(t,""+n)):i.mustUseProperty?e[i.propertyName]=n===null?i.type===3?!1:"":n:(t=i.attributeName,r=i.attributeNamespace,n===null?e.removeAttribute(t):(i=i.type,n=i===3||i===4&&n===!0?"":""+n,r?e.setAttributeNS(r,t,n):e.setAttribute(t,n))))}var bn=qv.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,ha=Symbol.for("react.element"),Or=Symbol.for("react.portal"),Ir=Symbol.for("react.fragment"),uu=Symbol.for("react.strict_mode"),Ac=Symbol.for("react.profiler"),dg=Symbol.for("react.provider"),ug=Symbol.for("react.context"),pu=Symbol.for("react.forward_ref"),Lc=Symbol.for("react.suspense"),$c=Symbol.for("react.suspense_list"),fu=Symbol.for("react.memo"),Sn=Symbol.for("react.lazy"),pg=Symbol.for("react.offscreen"),Qp=Symbol.iterator;function zs(e){return e===null||typeof e!="object"?null:(e=Qp&&e[Qp]||e["@@iterator"],typeof e=="function"?e:null)}var xe=Object.assign,Ol;function Gs(e){if(Ol===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);Ol=t&&t[1]||""}return`
`+Ol+e}var Il=!1;function Ml(e,t){if(!e||Il)return"";Il=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(t)if(t=function(){throw Error()},Object.defineProperty(t.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(t,[])}catch(c){var r=c}Reflect.construct(e,[],t)}else{try{t.call()}catch(c){r=c}e.call(t.prototype)}else{try{throw Error()}catch(c){r=c}e()}}catch(c){if(c&&r&&typeof c.stack=="string"){for(var i=c.stack.split(`
`),a=r.stack.split(`
`),o=i.length-1,l=a.length-1;1<=o&&0<=l&&i[o]!==a[l];)l--;for(;1<=o&&0<=l;o--,l--)if(i[o]!==a[l]){if(o!==1||l!==1)do if(o--,l--,0>l||i[o]!==a[l]){var d=`
`+i[o].replace(" at new "," at ");return e.displayName&&d.includes("<anonymous>")&&(d=d.replace("<anonymous>",e.displayName)),d}while(1<=o&&0<=l);break}}}finally{Il=!1,Error.prepareStackTrace=n}return(e=e?e.displayName||e.name:"")?Gs(e):""}function Qv(e){switch(e.tag){case 5:return Gs(e.type);case 16:return Gs("Lazy");case 13:return Gs("Suspense");case 19:return Gs("SuspenseList");case 0:case 2:case 15:return e=Ml(e.type,!1),e;case 11:return e=Ml(e.type.render,!1),e;case 1:return e=Ml(e.type,!0),e;default:return""}}function Dc(e){if(e==null)return null;if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case Ir:return"Fragment";case Or:return"Portal";case Ac:return"Profiler";case uu:return"StrictMode";case Lc:return"Suspense";case $c:return"SuspenseList"}if(typeof e=="object")switch(e.$$typeof){case ug:return(e.displayName||"Context")+".Consumer";case dg:return(e._context.displayName||"Context")+".Provider";case pu:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case fu:return t=e.displayName||null,t!==null?t:Dc(e.type)||"Memo";case Sn:t=e._payload,e=e._init;try{return Dc(e(t))}catch{}}return null}function Xv(e){var t=e.type;switch(e.tag){case 24:return"Cache";case 9:return(t.displayName||"Context")+".Consumer";case 10:return(t._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=t.render,e=e.displayName||e.name||"",t.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return t;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Dc(t);case 8:return t===uu?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t}return null}function qn(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function fg(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function Jv(e){var t=fg(e)?"checked":"value",n=Object.getOwnPropertyDescriptor(e.constructor.prototype,t),r=""+e[t];if(!e.hasOwnProperty(t)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var i=n.get,a=n.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return i.call(this)},set:function(o){r=""+o,a.call(this,o)}}),Object.defineProperty(e,t,{enumerable:n.enumerable}),{getValue:function(){return r},setValue:function(o){r=""+o},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function ma(e){e._valueTracker||(e._valueTracker=Jv(e))}function hg(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r="";return e&&(r=fg(e)?e.checked?"true":"false":e.value),e=r,e!==n?(t.setValue(e),!0):!1}function eo(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function Fc(e,t){var n=t.checked;return xe({},t,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??e._wrapperState.initialChecked})}function Xp(e,t){var n=t.defaultValue==null?"":t.defaultValue,r=t.checked!=null?t.checked:t.defaultChecked;n=qn(t.value!=null?t.value:n),e._wrapperState={initialChecked:r,initialValue:n,controlled:t.type==="checkbox"||t.type==="radio"?t.checked!=null:t.value!=null}}function mg(e,t){t=t.checked,t!=null&&du(e,"checked",t,!1)}function Bc(e,t){mg(e,t);var n=qn(t.value),r=t.type;if(n!=null)r==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+n):e.value!==""+n&&(e.value=""+n);else if(r==="submit"||r==="reset"){e.removeAttribute("value");return}t.hasOwnProperty("value")?Vc(e,t.type,n):t.hasOwnProperty("defaultValue")&&Vc(e,t.type,qn(t.defaultValue)),t.checked==null&&t.defaultChecked!=null&&(e.defaultChecked=!!t.defaultChecked)}function Jp(e,t,n){if(t.hasOwnProperty("value")||t.hasOwnProperty("defaultValue")){var r=t.type;if(!(r!=="submit"&&r!=="reset"||t.value!==void 0&&t.value!==null))return;t=""+e._wrapperState.initialValue,n||t===e.value||(e.value=t),e.defaultValue=t}n=e.name,n!==""&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,n!==""&&(e.name=n)}function Vc(e,t,n){(t!=="number"||eo(e.ownerDocument)!==e)&&(n==null?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+n&&(e.defaultValue=""+n))}var Ks=Array.isArray;function Wr(e,t,n,r){if(e=e.options,t){t={};for(var i=0;i<n.length;i++)t["$"+n[i]]=!0;for(n=0;n<e.length;n++)i=t.hasOwnProperty("$"+e[n].value),e[n].selected!==i&&(e[n].selected=i),i&&r&&(e[n].defaultSelected=!0)}else{for(n=""+qn(n),t=null,i=0;i<e.length;i++){if(e[i].value===n){e[i].selected=!0,r&&(e[i].defaultSelected=!0);return}t!==null||e[i].disabled||(t=e[i])}t!==null&&(t.selected=!0)}}function Uc(e,t){if(t.dangerouslySetInnerHTML!=null)throw Error(R(91));return xe({},t,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function Zp(e,t){var n=t.value;if(n==null){if(n=t.children,t=t.defaultValue,n!=null){if(t!=null)throw Error(R(92));if(Ks(n)){if(1<n.length)throw Error(R(93));n=n[0]}t=n}t==null&&(t=""),n=t}e._wrapperState={initialValue:qn(n)}}function gg(e,t){var n=qn(t.value),r=qn(t.defaultValue);n!=null&&(n=""+n,n!==e.value&&(e.value=n),t.defaultValue==null&&e.defaultValue!==n&&(e.defaultValue=n)),r!=null&&(e.defaultValue=""+r)}function ef(e){var t=e.textContent;t===e._wrapperState.initialValue&&t!==""&&t!==null&&(e.value=t)}function xg(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Hc(e,t){return e==null||e==="http://www.w3.org/1999/xhtml"?xg(t):e==="http://www.w3.org/2000/svg"&&t==="foreignObject"?"http://www.w3.org/1999/xhtml":e}var ga,vg=function(e){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(t,n,r,i){MSApp.execUnsafeLocalFunction(function(){return e(t,n,r,i)})}:e}(function(e,t){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=t;else{for(ga=ga||document.createElement("div"),ga.innerHTML="<svg>"+t.valueOf().toString()+"</svg>",t=ga.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;t.firstChild;)e.appendChild(t.firstChild)}});function pi(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var Js={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Zv=["Webkit","ms","Moz","O"];Object.keys(Js).forEach(function(e){Zv.forEach(function(t){t=t+e.charAt(0).toUpperCase()+e.substring(1),Js[t]=Js[e]})});function yg(e,t,n){return t==null||typeof t=="boolean"||t===""?"":n||typeof t!="number"||t===0||Js.hasOwnProperty(e)&&Js[e]?(""+t).trim():t+"px"}function bg(e,t){e=e.style;for(var n in t)if(t.hasOwnProperty(n)){var r=n.indexOf("--")===0,i=yg(n,t[n],r);n==="float"&&(n="cssFloat"),r?e.setProperty(n,i):e[n]=i}}var ey=xe({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function qc(e,t){if(t){if(ey[e]&&(t.children!=null||t.dangerouslySetInnerHTML!=null))throw Error(R(137,e));if(t.dangerouslySetInnerHTML!=null){if(t.children!=null)throw Error(R(60));if(typeof t.dangerouslySetInnerHTML!="object"||!("__html"in t.dangerouslySetInnerHTML))throw Error(R(61))}if(t.style!=null&&typeof t.style!="object")throw Error(R(62))}}function Wc(e,t){if(e.indexOf("-")===-1)return typeof t.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Gc=null;function hu(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Kc=null,Gr=null,Kr=null;function tf(e){if(e=Wi(e)){if(typeof Kc!="function")throw Error(R(280));var t=e.stateNode;t&&(t=Zo(t),Kc(e.stateNode,e.type,t))}}function wg(e){Gr?Kr?Kr.push(e):Kr=[e]:Gr=e}function kg(){if(Gr){var e=Gr,t=Kr;if(Kr=Gr=null,tf(e),t)for(e=0;e<t.length;e++)tf(t[e])}}function jg(e,t){return e(t)}function Ng(){}var Al=!1;function Sg(e,t,n){if(Al)return e(t,n);Al=!0;try{return jg(e,t,n)}finally{Al=!1,(Gr!==null||Kr!==null)&&(Ng(),kg())}}function fi(e,t){var n=e.stateNode;if(n===null)return null;var r=Zo(n);if(r===null)return null;n=r[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(e=e.type,r=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!r;break e;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(R(231,t,typeof n));return n}var Yc=!1;if(mn)try{var Ts={};Object.defineProperty(Ts,"passive",{get:function(){Yc=!0}}),window.addEventListener("test",Ts,Ts),window.removeEventListener("test",Ts,Ts)}catch{Yc=!1}function ty(e,t,n,r,i,a,o,l,d){var c=Array.prototype.slice.call(arguments,3);try{t.apply(n,c)}catch(u){this.onError(u)}}var Zs=!1,to=null,no=!1,Qc=null,ny={onError:function(e){Zs=!0,to=e}};function ry(e,t,n,r,i,a,o,l,d){Zs=!1,to=null,ty.apply(ny,arguments)}function sy(e,t,n,r,i,a,o,l,d){if(ry.apply(this,arguments),Zs){if(Zs){var c=to;Zs=!1,to=null}else throw Error(R(198));no||(no=!0,Qc=c)}}function Nr(e){var t=e,n=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,t.flags&4098&&(n=t.return),e=t.return;while(e)}return t.tag===3?n:null}function _g(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function nf(e){if(Nr(e)!==e)throw Error(R(188))}function iy(e){var t=e.alternate;if(!t){if(t=Nr(e),t===null)throw Error(R(188));return t!==e?null:e}for(var n=e,r=t;;){var i=n.return;if(i===null)break;var a=i.alternate;if(a===null){if(r=i.return,r!==null){n=r;continue}break}if(i.child===a.child){for(a=i.child;a;){if(a===n)return nf(i),e;if(a===r)return nf(i),t;a=a.sibling}throw Error(R(188))}if(n.return!==r.return)n=i,r=a;else{for(var o=!1,l=i.child;l;){if(l===n){o=!0,n=i,r=a;break}if(l===r){o=!0,r=i,n=a;break}l=l.sibling}if(!o){for(l=a.child;l;){if(l===n){o=!0,n=a,r=i;break}if(l===r){o=!0,r=a,n=i;break}l=l.sibling}if(!o)throw Error(R(189))}}if(n.alternate!==r)throw Error(R(190))}if(n.tag!==3)throw Error(R(188));return n.stateNode.current===n?e:t}function Cg(e){return e=iy(e),e!==null?Eg(e):null}function Eg(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var t=Eg(e);if(t!==null)return t;e=e.sibling}return null}var zg=pt.unstable_scheduleCallback,rf=pt.unstable_cancelCallback,ay=pt.unstable_shouldYield,oy=pt.unstable_requestPaint,ye=pt.unstable_now,ly=pt.unstable_getCurrentPriorityLevel,mu=pt.unstable_ImmediatePriority,Tg=pt.unstable_UserBlockingPriority,ro=pt.unstable_NormalPriority,cy=pt.unstable_LowPriority,Rg=pt.unstable_IdlePriority,Yo=null,Yt=null;function dy(e){if(Yt&&typeof Yt.onCommitFiberRoot=="function")try{Yt.onCommitFiberRoot(Yo,e,void 0,(e.current.flags&128)===128)}catch{}}var It=Math.clz32?Math.clz32:fy,uy=Math.log,py=Math.LN2;function fy(e){return e>>>=0,e===0?32:31-(uy(e)/py|0)|0}var xa=64,va=4194304;function Ys(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function so(e,t){var n=e.pendingLanes;if(n===0)return 0;var r=0,i=e.suspendedLanes,a=e.pingedLanes,o=n&268435455;if(o!==0){var l=o&~i;l!==0?r=Ys(l):(a&=o,a!==0&&(r=Ys(a)))}else o=n&~i,o!==0?r=Ys(o):a!==0&&(r=Ys(a));if(r===0)return 0;if(t!==0&&t!==r&&!(t&i)&&(i=r&-r,a=t&-t,i>=a||i===16&&(a&4194240)!==0))return t;if(r&4&&(r|=n&16),t=e.entangledLanes,t!==0)for(e=e.entanglements,t&=r;0<t;)n=31-It(t),i=1<<n,r|=e[n],t&=~i;return r}function hy(e,t){switch(e){case 1:case 2:case 4:return t+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function my(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,i=e.expirationTimes,a=e.pendingLanes;0<a;){var o=31-It(a),l=1<<o,d=i[o];d===-1?(!(l&n)||l&r)&&(i[o]=hy(l,t)):d<=t&&(e.expiredLanes|=l),a&=~l}}function Xc(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}function Pg(){var e=xa;return xa<<=1,!(xa&4194240)&&(xa=64),e}function Ll(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function Hi(e,t,n){e.pendingLanes|=t,t!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,t=31-It(t),e[t]=n}function gy(e,t){var n=e.pendingLanes&~t;e.pendingLanes=t,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=t,e.mutableReadLanes&=t,e.entangledLanes&=t,t=e.entanglements;var r=e.eventTimes;for(e=e.expirationTimes;0<n;){var i=31-It(n),a=1<<i;t[i]=0,r[i]=-1,e[i]=-1,n&=~a}}function gu(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-It(n),i=1<<r;i&t|e[r]&t&&(e[r]|=t),n&=~i}}var te=0;function Og(e){return e&=-e,1<e?4<e?e&268435455?16:536870912:4:1}var Ig,xu,Mg,Ag,Lg,Jc=!1,ya=[],In=null,Mn=null,An=null,hi=new Map,mi=new Map,Cn=[],xy="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function sf(e,t){switch(e){case"focusin":case"focusout":In=null;break;case"dragenter":case"dragleave":Mn=null;break;case"mouseover":case"mouseout":An=null;break;case"pointerover":case"pointerout":hi.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":mi.delete(t.pointerId)}}function Rs(e,t,n,r,i,a){return e===null||e.nativeEvent!==a?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:a,targetContainers:[i]},t!==null&&(t=Wi(t),t!==null&&xu(t)),e):(e.eventSystemFlags|=r,t=e.targetContainers,i!==null&&t.indexOf(i)===-1&&t.push(i),e)}function vy(e,t,n,r,i){switch(t){case"focusin":return In=Rs(In,e,t,n,r,i),!0;case"dragenter":return Mn=Rs(Mn,e,t,n,r,i),!0;case"mouseover":return An=Rs(An,e,t,n,r,i),!0;case"pointerover":var a=i.pointerId;return hi.set(a,Rs(hi.get(a)||null,e,t,n,r,i)),!0;case"gotpointercapture":return a=i.pointerId,mi.set(a,Rs(mi.get(a)||null,e,t,n,r,i)),!0}return!1}function $g(e){var t=rr(e.target);if(t!==null){var n=Nr(t);if(n!==null){if(t=n.tag,t===13){if(t=_g(n),t!==null){e.blockedOn=t,Lg(e.priority,function(){Mg(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function $a(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=Zc(e.domEventName,e.eventSystemFlags,t[0],e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);Gc=r,n.target.dispatchEvent(r),Gc=null}else return t=Wi(n),t!==null&&xu(t),e.blockedOn=n,!1;t.shift()}return!0}function af(e,t,n){$a(e)&&n.delete(t)}function yy(){Jc=!1,In!==null&&$a(In)&&(In=null),Mn!==null&&$a(Mn)&&(Mn=null),An!==null&&$a(An)&&(An=null),hi.forEach(af),mi.forEach(af)}function Ps(e,t){e.blockedOn===t&&(e.blockedOn=null,Jc||(Jc=!0,pt.unstable_scheduleCallback(pt.unstable_NormalPriority,yy)))}function gi(e){function t(i){return Ps(i,e)}if(0<ya.length){Ps(ya[0],e);for(var n=1;n<ya.length;n++){var r=ya[n];r.blockedOn===e&&(r.blockedOn=null)}}for(In!==null&&Ps(In,e),Mn!==null&&Ps(Mn,e),An!==null&&Ps(An,e),hi.forEach(t),mi.forEach(t),n=0;n<Cn.length;n++)r=Cn[n],r.blockedOn===e&&(r.blockedOn=null);for(;0<Cn.length&&(n=Cn[0],n.blockedOn===null);)$g(n),n.blockedOn===null&&Cn.shift()}var Yr=bn.ReactCurrentBatchConfig,io=!0;function by(e,t,n,r){var i=te,a=Yr.transition;Yr.transition=null;try{te=1,vu(e,t,n,r)}finally{te=i,Yr.transition=a}}function wy(e,t,n,r){var i=te,a=Yr.transition;Yr.transition=null;try{te=4,vu(e,t,n,r)}finally{te=i,Yr.transition=a}}function vu(e,t,n,r){if(io){var i=Zc(e,t,n,r);if(i===null)Gl(e,t,r,ao,n),sf(e,r);else if(vy(i,e,t,n,r))r.stopPropagation();else if(sf(e,r),t&4&&-1<xy.indexOf(e)){for(;i!==null;){var a=Wi(i);if(a!==null&&Ig(a),a=Zc(e,t,n,r),a===null&&Gl(e,t,r,ao,n),a===i)break;i=a}i!==null&&r.stopPropagation()}else Gl(e,t,r,null,n)}}var ao=null;function Zc(e,t,n,r){if(ao=null,e=hu(r),e=rr(e),e!==null)if(t=Nr(e),t===null)e=null;else if(n=t.tag,n===13){if(e=_g(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null);return ao=e,null}function Dg(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(ly()){case mu:return 1;case Tg:return 4;case ro:case cy:return 16;case Rg:return 536870912;default:return 16}default:return 16}}var zn=null,yu=null,Da=null;function Fg(){if(Da)return Da;var e,t=yu,n=t.length,r,i="value"in zn?zn.value:zn.textContent,a=i.length;for(e=0;e<n&&t[e]===i[e];e++);var o=n-e;for(r=1;r<=o&&t[n-r]===i[a-r];r++);return Da=i.slice(e,1<r?1-r:void 0)}function Fa(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function ba(){return!0}function of(){return!1}function ht(e){function t(n,r,i,a,o){this._reactName=n,this._targetInst=i,this.type=r,this.nativeEvent=a,this.target=o,this.currentTarget=null;for(var l in e)e.hasOwnProperty(l)&&(n=e[l],this[l]=n?n(a):a[l]);return this.isDefaultPrevented=(a.defaultPrevented!=null?a.defaultPrevented:a.returnValue===!1)?ba:of,this.isPropagationStopped=of,this}return xe(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=ba)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=ba)},persist:function(){},isPersistent:ba}),t}var xs={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},bu=ht(xs),qi=xe({},xs,{view:0,detail:0}),ky=ht(qi),$l,Dl,Os,Qo=xe({},qi,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:wu,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Os&&(Os&&e.type==="mousemove"?($l=e.screenX-Os.screenX,Dl=e.screenY-Os.screenY):Dl=$l=0,Os=e),$l)},movementY:function(e){return"movementY"in e?e.movementY:Dl}}),lf=ht(Qo),jy=xe({},Qo,{dataTransfer:0}),Ny=ht(jy),Sy=xe({},qi,{relatedTarget:0}),Fl=ht(Sy),_y=xe({},xs,{animationName:0,elapsedTime:0,pseudoElement:0}),Cy=ht(_y),Ey=xe({},xs,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),zy=ht(Ey),Ty=xe({},xs,{data:0}),cf=ht(Ty),Ry={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Py={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Oy={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Iy(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=Oy[e])?!!t[e]:!1}function wu(){return Iy}var My=xe({},qi,{key:function(e){if(e.key){var t=Ry[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=Fa(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?Py[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:wu,charCode:function(e){return e.type==="keypress"?Fa(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Fa(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),Ay=ht(My),Ly=xe({},Qo,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),df=ht(Ly),$y=xe({},qi,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:wu}),Dy=ht($y),Fy=xe({},xs,{propertyName:0,elapsedTime:0,pseudoElement:0}),By=ht(Fy),Vy=xe({},Qo,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),Uy=ht(Vy),Hy=[9,13,27,32],ku=mn&&"CompositionEvent"in window,ei=null;mn&&"documentMode"in document&&(ei=document.documentMode);var qy=mn&&"TextEvent"in window&&!ei,Bg=mn&&(!ku||ei&&8<ei&&11>=ei),uf=" ",pf=!1;function Vg(e,t){switch(e){case"keyup":return Hy.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Ug(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Mr=!1;function Wy(e,t){switch(e){case"compositionend":return Ug(t);case"keypress":return t.which!==32?null:(pf=!0,uf);case"textInput":return e=t.data,e===uf&&pf?null:e;default:return null}}function Gy(e,t){if(Mr)return e==="compositionend"||!ku&&Vg(e,t)?(e=Fg(),Da=yu=zn=null,Mr=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return Bg&&t.locale!=="ko"?null:t.data;default:return null}}var Ky={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function ff(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!Ky[e.type]:t==="textarea"}function Hg(e,t,n,r){wg(r),t=oo(t,"onChange"),0<t.length&&(n=new bu("onChange","change",null,n,r),e.push({event:n,listeners:t}))}var ti=null,xi=null;function Yy(e){t0(e,0)}function Xo(e){var t=$r(e);if(hg(t))return e}function Qy(e,t){if(e==="change")return t}var qg=!1;if(mn){var Bl;if(mn){var Vl="oninput"in document;if(!Vl){var hf=document.createElement("div");hf.setAttribute("oninput","return;"),Vl=typeof hf.oninput=="function"}Bl=Vl}else Bl=!1;qg=Bl&&(!document.documentMode||9<document.documentMode)}function mf(){ti&&(ti.detachEvent("onpropertychange",Wg),xi=ti=null)}function Wg(e){if(e.propertyName==="value"&&Xo(xi)){var t=[];Hg(t,xi,e,hu(e)),Sg(Yy,t)}}function Xy(e,t,n){e==="focusin"?(mf(),ti=t,xi=n,ti.attachEvent("onpropertychange",Wg)):e==="focusout"&&mf()}function Jy(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Xo(xi)}function Zy(e,t){if(e==="click")return Xo(t)}function eb(e,t){if(e==="input"||e==="change")return Xo(t)}function tb(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var At=typeof Object.is=="function"?Object.is:tb;function vi(e,t){if(At(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var i=n[r];if(!Mc.call(t,i)||!At(e[i],t[i]))return!1}return!0}function gf(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function xf(e,t){var n=gf(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=gf(n)}}function Gg(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Gg(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Kg(){for(var e=window,t=eo();t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=eo(e.document)}return t}function ju(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}function nb(e){var t=Kg(),n=e.focusedElem,r=e.selectionRange;if(t!==n&&n&&n.ownerDocument&&Gg(n.ownerDocument.documentElement,n)){if(r!==null&&ju(n)){if(t=r.start,e=r.end,e===void 0&&(e=t),"selectionStart"in n)n.selectionStart=t,n.selectionEnd=Math.min(e,n.value.length);else if(e=(t=n.ownerDocument||document)&&t.defaultView||window,e.getSelection){e=e.getSelection();var i=n.textContent.length,a=Math.min(r.start,i);r=r.end===void 0?a:Math.min(r.end,i),!e.extend&&a>r&&(i=r,r=a,a=i),i=xf(n,a);var o=xf(n,r);i&&o&&(e.rangeCount!==1||e.anchorNode!==i.node||e.anchorOffset!==i.offset||e.focusNode!==o.node||e.focusOffset!==o.offset)&&(t=t.createRange(),t.setStart(i.node,i.offset),e.removeAllRanges(),a>r?(e.addRange(t),e.extend(o.node,o.offset)):(t.setEnd(o.node,o.offset),e.addRange(t)))}}for(t=[],e=n;e=e.parentNode;)e.nodeType===1&&t.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<t.length;n++)e=t[n],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var rb=mn&&"documentMode"in document&&11>=document.documentMode,Ar=null,ed=null,ni=null,td=!1;function vf(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;td||Ar==null||Ar!==eo(r)||(r=Ar,"selectionStart"in r&&ju(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),ni&&vi(ni,r)||(ni=r,r=oo(ed,"onSelect"),0<r.length&&(t=new bu("onSelect","select",null,t,n),e.push({event:t,listeners:r}),t.target=Ar)))}function wa(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var Lr={animationend:wa("Animation","AnimationEnd"),animationiteration:wa("Animation","AnimationIteration"),animationstart:wa("Animation","AnimationStart"),transitionend:wa("Transition","TransitionEnd")},Ul={},Yg={};mn&&(Yg=document.createElement("div").style,"AnimationEvent"in window||(delete Lr.animationend.animation,delete Lr.animationiteration.animation,delete Lr.animationstart.animation),"TransitionEvent"in window||delete Lr.transitionend.transition);function Jo(e){if(Ul[e])return Ul[e];if(!Lr[e])return e;var t=Lr[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in Yg)return Ul[e]=t[n];return e}var Qg=Jo("animationend"),Xg=Jo("animationiteration"),Jg=Jo("animationstart"),Zg=Jo("transitionend"),e0=new Map,yf="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Kn(e,t){e0.set(e,t),jr(t,[e])}for(var Hl=0;Hl<yf.length;Hl++){var ql=yf[Hl],sb=ql.toLowerCase(),ib=ql[0].toUpperCase()+ql.slice(1);Kn(sb,"on"+ib)}Kn(Qg,"onAnimationEnd");Kn(Xg,"onAnimationIteration");Kn(Jg,"onAnimationStart");Kn("dblclick","onDoubleClick");Kn("focusin","onFocus");Kn("focusout","onBlur");Kn(Zg,"onTransitionEnd");ts("onMouseEnter",["mouseout","mouseover"]);ts("onMouseLeave",["mouseout","mouseover"]);ts("onPointerEnter",["pointerout","pointerover"]);ts("onPointerLeave",["pointerout","pointerover"]);jr("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));jr("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));jr("onBeforeInput",["compositionend","keypress","textInput","paste"]);jr("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));jr("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));jr("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Qs="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),ab=new Set("cancel close invalid load scroll toggle".split(" ").concat(Qs));function bf(e,t,n){var r=e.type||"unknown-event";e.currentTarget=n,sy(r,t,void 0,e),e.currentTarget=null}function t0(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var r=e[n],i=r.event;r=r.listeners;e:{var a=void 0;if(t)for(var o=r.length-1;0<=o;o--){var l=r[o],d=l.instance,c=l.currentTarget;if(l=l.listener,d!==a&&i.isPropagationStopped())break e;bf(i,l,c),a=d}else for(o=0;o<r.length;o++){if(l=r[o],d=l.instance,c=l.currentTarget,l=l.listener,d!==a&&i.isPropagationStopped())break e;bf(i,l,c),a=d}}}if(no)throw e=Qc,no=!1,Qc=null,e}function oe(e,t){var n=t[ad];n===void 0&&(n=t[ad]=new Set);var r=e+"__bubble";n.has(r)||(n0(t,e,2,!1),n.add(r))}function Wl(e,t,n){var r=0;t&&(r|=4),n0(n,e,r,t)}var ka="_reactListening"+Math.random().toString(36).slice(2);function yi(e){if(!e[ka]){e[ka]=!0,cg.forEach(function(n){n!=="selectionchange"&&(ab.has(n)||Wl(n,!1,e),Wl(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[ka]||(t[ka]=!0,Wl("selectionchange",!1,t))}}function n0(e,t,n,r){switch(Dg(t)){case 1:var i=by;break;case 4:i=wy;break;default:i=vu}n=i.bind(null,t,n,e),i=void 0,!Yc||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(i=!0),r?i!==void 0?e.addEventListener(t,n,{capture:!0,passive:i}):e.addEventListener(t,n,!0):i!==void 0?e.addEventListener(t,n,{passive:i}):e.addEventListener(t,n,!1)}function Gl(e,t,n,r,i){var a=r;if(!(t&1)&&!(t&2)&&r!==null)e:for(;;){if(r===null)return;var o=r.tag;if(o===3||o===4){var l=r.stateNode.containerInfo;if(l===i||l.nodeType===8&&l.parentNode===i)break;if(o===4)for(o=r.return;o!==null;){var d=o.tag;if((d===3||d===4)&&(d=o.stateNode.containerInfo,d===i||d.nodeType===8&&d.parentNode===i))return;o=o.return}for(;l!==null;){if(o=rr(l),o===null)return;if(d=o.tag,d===5||d===6){r=a=o;continue e}l=l.parentNode}}r=r.return}Sg(function(){var c=a,u=hu(n),p=[];e:{var h=e0.get(e);if(h!==void 0){var w=bu,g=e;switch(e){case"keypress":if(Fa(n)===0)break e;case"keydown":case"keyup":w=Ay;break;case"focusin":g="focus",w=Fl;break;case"focusout":g="blur",w=Fl;break;case"beforeblur":case"afterblur":w=Fl;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":w=lf;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":w=Ny;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":w=Dy;break;case Qg:case Xg:case Jg:w=Cy;break;case Zg:w=By;break;case"scroll":w=ky;break;case"wheel":w=Uy;break;case"copy":case"cut":case"paste":w=zy;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":w=df}var y=(t&4)!==0,b=!y&&e==="scroll",m=y?h!==null?h+"Capture":null:h;y=[];for(var v=c,f;v!==null;){f=v;var k=f.stateNode;if(f.tag===5&&k!==null&&(f=k,m!==null&&(k=fi(v,m),k!=null&&y.push(bi(v,k,f)))),b)break;v=v.return}0<y.length&&(h=new w(h,g,null,n,u),p.push({event:h,listeners:y}))}}if(!(t&7)){e:{if(h=e==="mouseover"||e==="pointerover",w=e==="mouseout"||e==="pointerout",h&&n!==Gc&&(g=n.relatedTarget||n.fromElement)&&(rr(g)||g[gn]))break e;if((w||h)&&(h=u.window===u?u:(h=u.ownerDocument)?h.defaultView||h.parentWindow:window,w?(g=n.relatedTarget||n.toElement,w=c,g=g?rr(g):null,g!==null&&(b=Nr(g),g!==b||g.tag!==5&&g.tag!==6)&&(g=null)):(w=null,g=c),w!==g)){if(y=lf,k="onMouseLeave",m="onMouseEnter",v="mouse",(e==="pointerout"||e==="pointerover")&&(y=df,k="onPointerLeave",m="onPointerEnter",v="pointer"),b=w==null?h:$r(w),f=g==null?h:$r(g),h=new y(k,v+"leave",w,n,u),h.target=b,h.relatedTarget=f,k=null,rr(u)===c&&(y=new y(m,v+"enter",g,n,u),y.target=f,y.relatedTarget=b,k=y),b=k,w&&g)t:{for(y=w,m=g,v=0,f=y;f;f=zr(f))v++;for(f=0,k=m;k;k=zr(k))f++;for(;0<v-f;)y=zr(y),v--;for(;0<f-v;)m=zr(m),f--;for(;v--;){if(y===m||m!==null&&y===m.alternate)break t;y=zr(y),m=zr(m)}y=null}else y=null;w!==null&&wf(p,h,w,y,!1),g!==null&&b!==null&&wf(p,b,g,y,!0)}}e:{if(h=c?$r(c):window,w=h.nodeName&&h.nodeName.toLowerCase(),w==="select"||w==="input"&&h.type==="file")var j=Qy;else if(ff(h))if(qg)j=eb;else{j=Jy;var S=Xy}else(w=h.nodeName)&&w.toLowerCase()==="input"&&(h.type==="checkbox"||h.type==="radio")&&(j=Zy);if(j&&(j=j(e,c))){Hg(p,j,n,u);break e}S&&S(e,h,c),e==="focusout"&&(S=h._wrapperState)&&S.controlled&&h.type==="number"&&Vc(h,"number",h.value)}switch(S=c?$r(c):window,e){case"focusin":(ff(S)||S.contentEditable==="true")&&(Ar=S,ed=c,ni=null);break;case"focusout":ni=ed=Ar=null;break;case"mousedown":td=!0;break;case"contextmenu":case"mouseup":case"dragend":td=!1,vf(p,n,u);break;case"selectionchange":if(rb)break;case"keydown":case"keyup":vf(p,n,u)}var N;if(ku)e:{switch(e){case"compositionstart":var C="onCompositionStart";break e;case"compositionend":C="onCompositionEnd";break e;case"compositionupdate":C="onCompositionUpdate";break e}C=void 0}else Mr?Vg(e,n)&&(C="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(C="onCompositionStart");C&&(Bg&&n.locale!=="ko"&&(Mr||C!=="onCompositionStart"?C==="onCompositionEnd"&&Mr&&(N=Fg()):(zn=u,yu="value"in zn?zn.value:zn.textContent,Mr=!0)),S=oo(c,C),0<S.length&&(C=new cf(C,e,null,n,u),p.push({event:C,listeners:S}),N?C.data=N:(N=Ug(n),N!==null&&(C.data=N)))),(N=qy?Wy(e,n):Gy(e,n))&&(c=oo(c,"onBeforeInput"),0<c.length&&(u=new cf("onBeforeInput","beforeinput",null,n,u),p.push({event:u,listeners:c}),u.data=N))}t0(p,t)})}function bi(e,t,n){return{instance:e,listener:t,currentTarget:n}}function oo(e,t){for(var n=t+"Capture",r=[];e!==null;){var i=e,a=i.stateNode;i.tag===5&&a!==null&&(i=a,a=fi(e,n),a!=null&&r.unshift(bi(e,a,i)),a=fi(e,t),a!=null&&r.push(bi(e,a,i))),e=e.return}return r}function zr(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function wf(e,t,n,r,i){for(var a=t._reactName,o=[];n!==null&&n!==r;){var l=n,d=l.alternate,c=l.stateNode;if(d!==null&&d===r)break;l.tag===5&&c!==null&&(l=c,i?(d=fi(n,a),d!=null&&o.unshift(bi(n,d,l))):i||(d=fi(n,a),d!=null&&o.push(bi(n,d,l)))),n=n.return}o.length!==0&&e.push({event:t,listeners:o})}var ob=/\r\n?/g,lb=/\u0000|\uFFFD/g;function kf(e){return(typeof e=="string"?e:""+e).replace(ob,`
`).replace(lb,"")}function ja(e,t,n){if(t=kf(t),kf(e)!==t&&n)throw Error(R(425))}function lo(){}var nd=null,rd=null;function sd(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var id=typeof setTimeout=="function"?setTimeout:void 0,cb=typeof clearTimeout=="function"?clearTimeout:void 0,jf=typeof Promise=="function"?Promise:void 0,db=typeof queueMicrotask=="function"?queueMicrotask:typeof jf<"u"?function(e){return jf.resolve(null).then(e).catch(ub)}:id;function ub(e){setTimeout(function(){throw e})}function Kl(e,t){var n=t,r=0;do{var i=n.nextSibling;if(e.removeChild(n),i&&i.nodeType===8)if(n=i.data,n==="/$"){if(r===0){e.removeChild(i),gi(t);return}r--}else n!=="$"&&n!=="$?"&&n!=="$!"||r++;n=i}while(n);gi(t)}function Ln(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?")break;if(t==="/$")return null}}return e}function Nf(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"){if(t===0)return e;t--}else n==="/$"&&t++}e=e.previousSibling}return null}var vs=Math.random().toString(36).slice(2),Wt="__reactFiber$"+vs,wi="__reactProps$"+vs,gn="__reactContainer$"+vs,ad="__reactEvents$"+vs,pb="__reactListeners$"+vs,fb="__reactHandles$"+vs;function rr(e){var t=e[Wt];if(t)return t;for(var n=e.parentNode;n;){if(t=n[gn]||n[Wt]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=Nf(e);e!==null;){if(n=e[Wt])return n;e=Nf(e)}return t}e=n,n=e.parentNode}return null}function Wi(e){return e=e[Wt]||e[gn],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function $r(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(R(33))}function Zo(e){return e[wi]||null}var od=[],Dr=-1;function Yn(e){return{current:e}}function le(e){0>Dr||(e.current=od[Dr],od[Dr]=null,Dr--)}function se(e,t){Dr++,od[Dr]=e.current,e.current=t}var Wn={},Ve=Yn(Wn),Je=Yn(!1),mr=Wn;function ns(e,t){var n=e.type.contextTypes;if(!n)return Wn;var r=e.stateNode;if(r&&r.__reactInternalMemoizedUnmaskedChildContext===t)return r.__reactInternalMemoizedMaskedChildContext;var i={},a;for(a in n)i[a]=t[a];return r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=t,e.__reactInternalMemoizedMaskedChildContext=i),i}function Ze(e){return e=e.childContextTypes,e!=null}function co(){le(Je),le(Ve)}function Sf(e,t,n){if(Ve.current!==Wn)throw Error(R(168));se(Ve,t),se(Je,n)}function r0(e,t,n){var r=e.stateNode;if(t=t.childContextTypes,typeof r.getChildContext!="function")return n;r=r.getChildContext();for(var i in r)if(!(i in t))throw Error(R(108,Xv(e)||"Unknown",i));return xe({},n,r)}function uo(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||Wn,mr=Ve.current,se(Ve,e),se(Je,Je.current),!0}function _f(e,t,n){var r=e.stateNode;if(!r)throw Error(R(169));n?(e=r0(e,t,mr),r.__reactInternalMemoizedMergedChildContext=e,le(Je),le(Ve),se(Ve,e)):le(Je),se(Je,n)}var cn=null,el=!1,Yl=!1;function s0(e){cn===null?cn=[e]:cn.push(e)}function hb(e){el=!0,s0(e)}function Qn(){if(!Yl&&cn!==null){Yl=!0;var e=0,t=te;try{var n=cn;for(te=1;e<n.length;e++){var r=n[e];do r=r(!0);while(r!==null)}cn=null,el=!1}catch(i){throw cn!==null&&(cn=cn.slice(e+1)),zg(mu,Qn),i}finally{te=t,Yl=!1}}return null}var Fr=[],Br=0,po=null,fo=0,xt=[],vt=0,gr=null,dn=1,un="";function er(e,t){Fr[Br++]=fo,Fr[Br++]=po,po=e,fo=t}function i0(e,t,n){xt[vt++]=dn,xt[vt++]=un,xt[vt++]=gr,gr=e;var r=dn;e=un;var i=32-It(r)-1;r&=~(1<<i),n+=1;var a=32-It(t)+i;if(30<a){var o=i-i%5;a=(r&(1<<o)-1).toString(32),r>>=o,i-=o,dn=1<<32-It(t)+i|n<<i|r,un=a+e}else dn=1<<a|n<<i|r,un=e}function Nu(e){e.return!==null&&(er(e,1),i0(e,1,0))}function Su(e){for(;e===po;)po=Fr[--Br],Fr[Br]=null,fo=Fr[--Br],Fr[Br]=null;for(;e===gr;)gr=xt[--vt],xt[vt]=null,un=xt[--vt],xt[vt]=null,dn=xt[--vt],xt[vt]=null}var dt=null,lt=null,de=!1,Tt=null;function a0(e,t){var n=jt(5,null,null,0);n.elementType="DELETED",n.stateNode=t,n.return=e,t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)}function Cf(e,t){switch(e.tag){case 5:var n=e.type;return t=t.nodeType!==1||n.toLowerCase()!==t.nodeName.toLowerCase()?null:t,t!==null?(e.stateNode=t,dt=e,lt=Ln(t.firstChild),!0):!1;case 6:return t=e.pendingProps===""||t.nodeType!==3?null:t,t!==null?(e.stateNode=t,dt=e,lt=null,!0):!1;case 13:return t=t.nodeType!==8?null:t,t!==null?(n=gr!==null?{id:dn,overflow:un}:null,e.memoizedState={dehydrated:t,treeContext:n,retryLane:1073741824},n=jt(18,null,null,0),n.stateNode=t,n.return=e,e.child=n,dt=e,lt=null,!0):!1;default:return!1}}function ld(e){return(e.mode&1)!==0&&(e.flags&128)===0}function cd(e){if(de){var t=lt;if(t){var n=t;if(!Cf(e,t)){if(ld(e))throw Error(R(418));t=Ln(n.nextSibling);var r=dt;t&&Cf(e,t)?a0(r,n):(e.flags=e.flags&-4097|2,de=!1,dt=e)}}else{if(ld(e))throw Error(R(418));e.flags=e.flags&-4097|2,de=!1,dt=e}}}function Ef(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;dt=e}function Na(e){if(e!==dt)return!1;if(!de)return Ef(e),de=!0,!1;var t;if((t=e.tag!==3)&&!(t=e.tag!==5)&&(t=e.type,t=t!=="head"&&t!=="body"&&!sd(e.type,e.memoizedProps)),t&&(t=lt)){if(ld(e))throw o0(),Error(R(418));for(;t;)a0(e,t),t=Ln(t.nextSibling)}if(Ef(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(R(317));e:{for(e=e.nextSibling,t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"){if(t===0){lt=Ln(e.nextSibling);break e}t--}else n!=="$"&&n!=="$!"&&n!=="$?"||t++}e=e.nextSibling}lt=null}}else lt=dt?Ln(e.stateNode.nextSibling):null;return!0}function o0(){for(var e=lt;e;)e=Ln(e.nextSibling)}function rs(){lt=dt=null,de=!1}function _u(e){Tt===null?Tt=[e]:Tt.push(e)}var mb=bn.ReactCurrentBatchConfig;function Is(e,t,n){if(e=n.ref,e!==null&&typeof e!="function"&&typeof e!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(R(309));var r=n.stateNode}if(!r)throw Error(R(147,e));var i=r,a=""+e;return t!==null&&t.ref!==null&&typeof t.ref=="function"&&t.ref._stringRef===a?t.ref:(t=function(o){var l=i.refs;o===null?delete l[a]:l[a]=o},t._stringRef=a,t)}if(typeof e!="string")throw Error(R(284));if(!n._owner)throw Error(R(290,e))}return e}function Sa(e,t){throw e=Object.prototype.toString.call(t),Error(R(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e))}function zf(e){var t=e._init;return t(e._payload)}function l0(e){function t(m,v){if(e){var f=m.deletions;f===null?(m.deletions=[v],m.flags|=16):f.push(v)}}function n(m,v){if(!e)return null;for(;v!==null;)t(m,v),v=v.sibling;return null}function r(m,v){for(m=new Map;v!==null;)v.key!==null?m.set(v.key,v):m.set(v.index,v),v=v.sibling;return m}function i(m,v){return m=Bn(m,v),m.index=0,m.sibling=null,m}function a(m,v,f){return m.index=f,e?(f=m.alternate,f!==null?(f=f.index,f<v?(m.flags|=2,v):f):(m.flags|=2,v)):(m.flags|=1048576,v)}function o(m){return e&&m.alternate===null&&(m.flags|=2),m}function l(m,v,f,k){return v===null||v.tag!==6?(v=nc(f,m.mode,k),v.return=m,v):(v=i(v,f),v.return=m,v)}function d(m,v,f,k){var j=f.type;return j===Ir?u(m,v,f.props.children,k,f.key):v!==null&&(v.elementType===j||typeof j=="object"&&j!==null&&j.$$typeof===Sn&&zf(j)===v.type)?(k=i(v,f.props),k.ref=Is(m,v,f),k.return=m,k):(k=Ga(f.type,f.key,f.props,null,m.mode,k),k.ref=Is(m,v,f),k.return=m,k)}function c(m,v,f,k){return v===null||v.tag!==4||v.stateNode.containerInfo!==f.containerInfo||v.stateNode.implementation!==f.implementation?(v=rc(f,m.mode,k),v.return=m,v):(v=i(v,f.children||[]),v.return=m,v)}function u(m,v,f,k,j){return v===null||v.tag!==7?(v=ur(f,m.mode,k,j),v.return=m,v):(v=i(v,f),v.return=m,v)}function p(m,v,f){if(typeof v=="string"&&v!==""||typeof v=="number")return v=nc(""+v,m.mode,f),v.return=m,v;if(typeof v=="object"&&v!==null){switch(v.$$typeof){case ha:return f=Ga(v.type,v.key,v.props,null,m.mode,f),f.ref=Is(m,null,v),f.return=m,f;case Or:return v=rc(v,m.mode,f),v.return=m,v;case Sn:var k=v._init;return p(m,k(v._payload),f)}if(Ks(v)||zs(v))return v=ur(v,m.mode,f,null),v.return=m,v;Sa(m,v)}return null}function h(m,v,f,k){var j=v!==null?v.key:null;if(typeof f=="string"&&f!==""||typeof f=="number")return j!==null?null:l(m,v,""+f,k);if(typeof f=="object"&&f!==null){switch(f.$$typeof){case ha:return f.key===j?d(m,v,f,k):null;case Or:return f.key===j?c(m,v,f,k):null;case Sn:return j=f._init,h(m,v,j(f._payload),k)}if(Ks(f)||zs(f))return j!==null?null:u(m,v,f,k,null);Sa(m,f)}return null}function w(m,v,f,k,j){if(typeof k=="string"&&k!==""||typeof k=="number")return m=m.get(f)||null,l(v,m,""+k,j);if(typeof k=="object"&&k!==null){switch(k.$$typeof){case ha:return m=m.get(k.key===null?f:k.key)||null,d(v,m,k,j);case Or:return m=m.get(k.key===null?f:k.key)||null,c(v,m,k,j);case Sn:var S=k._init;return w(m,v,f,S(k._payload),j)}if(Ks(k)||zs(k))return m=m.get(f)||null,u(v,m,k,j,null);Sa(v,k)}return null}function g(m,v,f,k){for(var j=null,S=null,N=v,C=v=0,O=null;N!==null&&C<f.length;C++){N.index>C?(O=N,N=null):O=N.sibling;var z=h(m,N,f[C],k);if(z===null){N===null&&(N=O);break}e&&N&&z.alternate===null&&t(m,N),v=a(z,v,C),S===null?j=z:S.sibling=z,S=z,N=O}if(C===f.length)return n(m,N),de&&er(m,C),j;if(N===null){for(;C<f.length;C++)N=p(m,f[C],k),N!==null&&(v=a(N,v,C),S===null?j=N:S.sibling=N,S=N);return de&&er(m,C),j}for(N=r(m,N);C<f.length;C++)O=w(N,m,C,f[C],k),O!==null&&(e&&O.alternate!==null&&N.delete(O.key===null?C:O.key),v=a(O,v,C),S===null?j=O:S.sibling=O,S=O);return e&&N.forEach(function(F){return t(m,F)}),de&&er(m,C),j}function y(m,v,f,k){var j=zs(f);if(typeof j!="function")throw Error(R(150));if(f=j.call(f),f==null)throw Error(R(151));for(var S=j=null,N=v,C=v=0,O=null,z=f.next();N!==null&&!z.done;C++,z=f.next()){N.index>C?(O=N,N=null):O=N.sibling;var F=h(m,N,z.value,k);if(F===null){N===null&&(N=O);break}e&&N&&F.alternate===null&&t(m,N),v=a(F,v,C),S===null?j=F:S.sibling=F,S=F,N=O}if(z.done)return n(m,N),de&&er(m,C),j;if(N===null){for(;!z.done;C++,z=f.next())z=p(m,z.value,k),z!==null&&(v=a(z,v,C),S===null?j=z:S.sibling=z,S=z);return de&&er(m,C),j}for(N=r(m,N);!z.done;C++,z=f.next())z=w(N,m,C,z.value,k),z!==null&&(e&&z.alternate!==null&&N.delete(z.key===null?C:z.key),v=a(z,v,C),S===null?j=z:S.sibling=z,S=z);return e&&N.forEach(function(K){return t(m,K)}),de&&er(m,C),j}function b(m,v,f,k){if(typeof f=="object"&&f!==null&&f.type===Ir&&f.key===null&&(f=f.props.children),typeof f=="object"&&f!==null){switch(f.$$typeof){case ha:e:{for(var j=f.key,S=v;S!==null;){if(S.key===j){if(j=f.type,j===Ir){if(S.tag===7){n(m,S.sibling),v=i(S,f.props.children),v.return=m,m=v;break e}}else if(S.elementType===j||typeof j=="object"&&j!==null&&j.$$typeof===Sn&&zf(j)===S.type){n(m,S.sibling),v=i(S,f.props),v.ref=Is(m,S,f),v.return=m,m=v;break e}n(m,S);break}else t(m,S);S=S.sibling}f.type===Ir?(v=ur(f.props.children,m.mode,k,f.key),v.return=m,m=v):(k=Ga(f.type,f.key,f.props,null,m.mode,k),k.ref=Is(m,v,f),k.return=m,m=k)}return o(m);case Or:e:{for(S=f.key;v!==null;){if(v.key===S)if(v.tag===4&&v.stateNode.containerInfo===f.containerInfo&&v.stateNode.implementation===f.implementation){n(m,v.sibling),v=i(v,f.children||[]),v.return=m,m=v;break e}else{n(m,v);break}else t(m,v);v=v.sibling}v=rc(f,m.mode,k),v.return=m,m=v}return o(m);case Sn:return S=f._init,b(m,v,S(f._payload),k)}if(Ks(f))return g(m,v,f,k);if(zs(f))return y(m,v,f,k);Sa(m,f)}return typeof f=="string"&&f!==""||typeof f=="number"?(f=""+f,v!==null&&v.tag===6?(n(m,v.sibling),v=i(v,f),v.return=m,m=v):(n(m,v),v=nc(f,m.mode,k),v.return=m,m=v),o(m)):n(m,v)}return b}var ss=l0(!0),c0=l0(!1),ho=Yn(null),mo=null,Vr=null,Cu=null;function Eu(){Cu=Vr=mo=null}function zu(e){var t=ho.current;le(ho),e._currentValue=t}function dd(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,r!==null&&(r.childLanes|=t)):r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t),e===n)break;e=e.return}}function Qr(e,t){mo=e,Cu=Vr=null,e=e.dependencies,e!==null&&e.firstContext!==null&&(e.lanes&t&&(Xe=!0),e.firstContext=null)}function St(e){var t=e._currentValue;if(Cu!==e)if(e={context:e,memoizedValue:t,next:null},Vr===null){if(mo===null)throw Error(R(308));Vr=e,mo.dependencies={lanes:0,firstContext:e}}else Vr=Vr.next=e;return t}var sr=null;function Tu(e){sr===null?sr=[e]:sr.push(e)}function d0(e,t,n,r){var i=t.interleaved;return i===null?(n.next=n,Tu(t)):(n.next=i.next,i.next=n),t.interleaved=n,xn(e,r)}function xn(e,t){e.lanes|=t;var n=e.alternate;for(n!==null&&(n.lanes|=t),n=e,e=e.return;e!==null;)e.childLanes|=t,n=e.alternate,n!==null&&(n.childLanes|=t),n=e,e=e.return;return n.tag===3?n.stateNode:null}var _n=!1;function Ru(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function u0(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function hn(e,t){return{eventTime:e,lane:t,tag:0,payload:null,callback:null,next:null}}function $n(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,J&2){var i=r.pending;return i===null?t.next=t:(t.next=i.next,i.next=t),r.pending=t,xn(e,n)}return i=r.interleaved,i===null?(t.next=t,Tu(r)):(t.next=i.next,i.next=t),r.interleaved=t,xn(e,n)}function Ba(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194240)!==0)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,gu(e,n)}}function Tf(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var i=null,a=null;if(n=n.firstBaseUpdate,n!==null){do{var o={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};a===null?i=a=o:a=a.next=o,n=n.next}while(n!==null);a===null?i=a=t:a=a.next=t}else i=a=t;n={baseState:r.baseState,firstBaseUpdate:i,lastBaseUpdate:a,shared:r.shared,effects:r.effects},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}function go(e,t,n,r){var i=e.updateQueue;_n=!1;var a=i.firstBaseUpdate,o=i.lastBaseUpdate,l=i.shared.pending;if(l!==null){i.shared.pending=null;var d=l,c=d.next;d.next=null,o===null?a=c:o.next=c,o=d;var u=e.alternate;u!==null&&(u=u.updateQueue,l=u.lastBaseUpdate,l!==o&&(l===null?u.firstBaseUpdate=c:l.next=c,u.lastBaseUpdate=d))}if(a!==null){var p=i.baseState;o=0,u=c=d=null,l=a;do{var h=l.lane,w=l.eventTime;if((r&h)===h){u!==null&&(u=u.next={eventTime:w,lane:0,tag:l.tag,payload:l.payload,callback:l.callback,next:null});e:{var g=e,y=l;switch(h=t,w=n,y.tag){case 1:if(g=y.payload,typeof g=="function"){p=g.call(w,p,h);break e}p=g;break e;case 3:g.flags=g.flags&-65537|128;case 0:if(g=y.payload,h=typeof g=="function"?g.call(w,p,h):g,h==null)break e;p=xe({},p,h);break e;case 2:_n=!0}}l.callback!==null&&l.lane!==0&&(e.flags|=64,h=i.effects,h===null?i.effects=[l]:h.push(l))}else w={eventTime:w,lane:h,tag:l.tag,payload:l.payload,callback:l.callback,next:null},u===null?(c=u=w,d=p):u=u.next=w,o|=h;if(l=l.next,l===null){if(l=i.shared.pending,l===null)break;h=l,l=h.next,h.next=null,i.lastBaseUpdate=h,i.shared.pending=null}}while(!0);if(u===null&&(d=p),i.baseState=d,i.firstBaseUpdate=c,i.lastBaseUpdate=u,t=i.shared.interleaved,t!==null){i=t;do o|=i.lane,i=i.next;while(i!==t)}else a===null&&(i.shared.lanes=0);vr|=o,e.lanes=o,e.memoizedState=p}}function Rf(e,t,n){if(e=t.effects,t.effects=null,e!==null)for(t=0;t<e.length;t++){var r=e[t],i=r.callback;if(i!==null){if(r.callback=null,r=n,typeof i!="function")throw Error(R(191,i));i.call(r)}}}var Gi={},Qt=Yn(Gi),ki=Yn(Gi),ji=Yn(Gi);function ir(e){if(e===Gi)throw Error(R(174));return e}function Pu(e,t){switch(se(ji,t),se(ki,e),se(Qt,Gi),e=t.nodeType,e){case 9:case 11:t=(t=t.documentElement)?t.namespaceURI:Hc(null,"");break;default:e=e===8?t.parentNode:t,t=e.namespaceURI||null,e=e.tagName,t=Hc(t,e)}le(Qt),se(Qt,t)}function is(){le(Qt),le(ki),le(ji)}function p0(e){ir(ji.current);var t=ir(Qt.current),n=Hc(t,e.type);t!==n&&(se(ki,e),se(Qt,n))}function Ou(e){ki.current===e&&(le(Qt),le(ki))}var he=Yn(0);function xo(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==void 0){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Ql=[];function Iu(){for(var e=0;e<Ql.length;e++)Ql[e]._workInProgressVersionPrimary=null;Ql.length=0}var Va=bn.ReactCurrentDispatcher,Xl=bn.ReactCurrentBatchConfig,xr=0,ge=null,je=null,ze=null,vo=!1,ri=!1,Ni=0,gb=0;function $e(){throw Error(R(321))}function Mu(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!At(e[n],t[n]))return!1;return!0}function Au(e,t,n,r,i,a){if(xr=a,ge=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,Va.current=e===null||e.memoizedState===null?bb:wb,e=n(r,i),ri){a=0;do{if(ri=!1,Ni=0,25<=a)throw Error(R(301));a+=1,ze=je=null,t.updateQueue=null,Va.current=kb,e=n(r,i)}while(ri)}if(Va.current=yo,t=je!==null&&je.next!==null,xr=0,ze=je=ge=null,vo=!1,t)throw Error(R(300));return e}function Lu(){var e=Ni!==0;return Ni=0,e}function Ht(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return ze===null?ge.memoizedState=ze=e:ze=ze.next=e,ze}function _t(){if(je===null){var e=ge.alternate;e=e!==null?e.memoizedState:null}else e=je.next;var t=ze===null?ge.memoizedState:ze.next;if(t!==null)ze=t,je=e;else{if(e===null)throw Error(R(310));je=e,e={memoizedState:je.memoizedState,baseState:je.baseState,baseQueue:je.baseQueue,queue:je.queue,next:null},ze===null?ge.memoizedState=ze=e:ze=ze.next=e}return ze}function Si(e,t){return typeof t=="function"?t(e):t}function Jl(e){var t=_t(),n=t.queue;if(n===null)throw Error(R(311));n.lastRenderedReducer=e;var r=je,i=r.baseQueue,a=n.pending;if(a!==null){if(i!==null){var o=i.next;i.next=a.next,a.next=o}r.baseQueue=i=a,n.pending=null}if(i!==null){a=i.next,r=r.baseState;var l=o=null,d=null,c=a;do{var u=c.lane;if((xr&u)===u)d!==null&&(d=d.next={lane:0,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),r=c.hasEagerState?c.eagerState:e(r,c.action);else{var p={lane:u,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null};d===null?(l=d=p,o=r):d=d.next=p,ge.lanes|=u,vr|=u}c=c.next}while(c!==null&&c!==a);d===null?o=r:d.next=l,At(r,t.memoizedState)||(Xe=!0),t.memoizedState=r,t.baseState=o,t.baseQueue=d,n.lastRenderedState=r}if(e=n.interleaved,e!==null){i=e;do a=i.lane,ge.lanes|=a,vr|=a,i=i.next;while(i!==e)}else i===null&&(n.lanes=0);return[t.memoizedState,n.dispatch]}function Zl(e){var t=_t(),n=t.queue;if(n===null)throw Error(R(311));n.lastRenderedReducer=e;var r=n.dispatch,i=n.pending,a=t.memoizedState;if(i!==null){n.pending=null;var o=i=i.next;do a=e(a,o.action),o=o.next;while(o!==i);At(a,t.memoizedState)||(Xe=!0),t.memoizedState=a,t.baseQueue===null&&(t.baseState=a),n.lastRenderedState=a}return[a,r]}function f0(){}function h0(e,t){var n=ge,r=_t(),i=t(),a=!At(r.memoizedState,i);if(a&&(r.memoizedState=i,Xe=!0),r=r.queue,$u(x0.bind(null,n,r,e),[e]),r.getSnapshot!==t||a||ze!==null&&ze.memoizedState.tag&1){if(n.flags|=2048,_i(9,g0.bind(null,n,r,i,t),void 0,null),Re===null)throw Error(R(349));xr&30||m0(n,t,i)}return i}function m0(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=ge.updateQueue,t===null?(t={lastEffect:null,stores:null},ge.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function g0(e,t,n,r){t.value=n,t.getSnapshot=r,v0(t)&&y0(e)}function x0(e,t,n){return n(function(){v0(t)&&y0(e)})}function v0(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!At(e,n)}catch{return!0}}function y0(e){var t=xn(e,1);t!==null&&Mt(t,e,1,-1)}function Pf(e){var t=Ht();return typeof e=="function"&&(e=e()),t.memoizedState=t.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Si,lastRenderedState:e},t.queue=e,e=e.dispatch=yb.bind(null,ge,e),[t.memoizedState,e]}function _i(e,t,n,r){return e={tag:e,create:t,destroy:n,deps:r,next:null},t=ge.updateQueue,t===null?(t={lastEffect:null,stores:null},ge.updateQueue=t,t.lastEffect=e.next=e):(n=t.lastEffect,n===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e)),e}function b0(){return _t().memoizedState}function Ua(e,t,n,r){var i=Ht();ge.flags|=e,i.memoizedState=_i(1|t,n,void 0,r===void 0?null:r)}function tl(e,t,n,r){var i=_t();r=r===void 0?null:r;var a=void 0;if(je!==null){var o=je.memoizedState;if(a=o.destroy,r!==null&&Mu(r,o.deps)){i.memoizedState=_i(t,n,a,r);return}}ge.flags|=e,i.memoizedState=_i(1|t,n,a,r)}function Of(e,t){return Ua(8390656,8,e,t)}function $u(e,t){return tl(2048,8,e,t)}function w0(e,t){return tl(4,2,e,t)}function k0(e,t){return tl(4,4,e,t)}function j0(e,t){if(typeof t=="function")return e=e(),t(e),function(){t(null)};if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function N0(e,t,n){return n=n!=null?n.concat([e]):null,tl(4,4,j0.bind(null,t,e),n)}function Du(){}function S0(e,t){var n=_t();t=t===void 0?null:t;var r=n.memoizedState;return r!==null&&t!==null&&Mu(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function _0(e,t){var n=_t();t=t===void 0?null:t;var r=n.memoizedState;return r!==null&&t!==null&&Mu(t,r[1])?r[0]:(e=e(),n.memoizedState=[e,t],e)}function C0(e,t,n){return xr&21?(At(n,t)||(n=Pg(),ge.lanes|=n,vr|=n,e.baseState=!0),t):(e.baseState&&(e.baseState=!1,Xe=!0),e.memoizedState=n)}function xb(e,t){var n=te;te=n!==0&&4>n?n:4,e(!0);var r=Xl.transition;Xl.transition={};try{e(!1),t()}finally{te=n,Xl.transition=r}}function E0(){return _t().memoizedState}function vb(e,t,n){var r=Fn(e);if(n={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null},z0(e))T0(t,n);else if(n=d0(e,t,n,r),n!==null){var i=He();Mt(n,e,r,i),R0(n,t,r)}}function yb(e,t,n){var r=Fn(e),i={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null};if(z0(e))T0(t,i);else{var a=e.alternate;if(e.lanes===0&&(a===null||a.lanes===0)&&(a=t.lastRenderedReducer,a!==null))try{var o=t.lastRenderedState,l=a(o,n);if(i.hasEagerState=!0,i.eagerState=l,At(l,o)){var d=t.interleaved;d===null?(i.next=i,Tu(t)):(i.next=d.next,d.next=i),t.interleaved=i;return}}catch{}finally{}n=d0(e,t,i,r),n!==null&&(i=He(),Mt(n,e,r,i),R0(n,t,r))}}function z0(e){var t=e.alternate;return e===ge||t!==null&&t===ge}function T0(e,t){ri=vo=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function R0(e,t,n){if(n&4194240){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,gu(e,n)}}var yo={readContext:St,useCallback:$e,useContext:$e,useEffect:$e,useImperativeHandle:$e,useInsertionEffect:$e,useLayoutEffect:$e,useMemo:$e,useReducer:$e,useRef:$e,useState:$e,useDebugValue:$e,useDeferredValue:$e,useTransition:$e,useMutableSource:$e,useSyncExternalStore:$e,useId:$e,unstable_isNewReconciler:!1},bb={readContext:St,useCallback:function(e,t){return Ht().memoizedState=[e,t===void 0?null:t],e},useContext:St,useEffect:Of,useImperativeHandle:function(e,t,n){return n=n!=null?n.concat([e]):null,Ua(4194308,4,j0.bind(null,t,e),n)},useLayoutEffect:function(e,t){return Ua(4194308,4,e,t)},useInsertionEffect:function(e,t){return Ua(4,2,e,t)},useMemo:function(e,t){var n=Ht();return t=t===void 0?null:t,e=e(),n.memoizedState=[e,t],e},useReducer:function(e,t,n){var r=Ht();return t=n!==void 0?n(t):t,r.memoizedState=r.baseState=t,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:t},r.queue=e,e=e.dispatch=vb.bind(null,ge,e),[r.memoizedState,e]},useRef:function(e){var t=Ht();return e={current:e},t.memoizedState=e},useState:Pf,useDebugValue:Du,useDeferredValue:function(e){return Ht().memoizedState=e},useTransition:function(){var e=Pf(!1),t=e[0];return e=xb.bind(null,e[1]),Ht().memoizedState=e,[t,e]},useMutableSource:function(){},useSyncExternalStore:function(e,t,n){var r=ge,i=Ht();if(de){if(n===void 0)throw Error(R(407));n=n()}else{if(n=t(),Re===null)throw Error(R(349));xr&30||m0(r,t,n)}i.memoizedState=n;var a={value:n,getSnapshot:t};return i.queue=a,Of(x0.bind(null,r,a,e),[e]),r.flags|=2048,_i(9,g0.bind(null,r,a,n,t),void 0,null),n},useId:function(){var e=Ht(),t=Re.identifierPrefix;if(de){var n=un,r=dn;n=(r&~(1<<32-It(r)-1)).toString(32)+n,t=":"+t+"R"+n,n=Ni++,0<n&&(t+="H"+n.toString(32)),t+=":"}else n=gb++,t=":"+t+"r"+n.toString(32)+":";return e.memoizedState=t},unstable_isNewReconciler:!1},wb={readContext:St,useCallback:S0,useContext:St,useEffect:$u,useImperativeHandle:N0,useInsertionEffect:w0,useLayoutEffect:k0,useMemo:_0,useReducer:Jl,useRef:b0,useState:function(){return Jl(Si)},useDebugValue:Du,useDeferredValue:function(e){var t=_t();return C0(t,je.memoizedState,e)},useTransition:function(){var e=Jl(Si)[0],t=_t().memoizedState;return[e,t]},useMutableSource:f0,useSyncExternalStore:h0,useId:E0,unstable_isNewReconciler:!1},kb={readContext:St,useCallback:S0,useContext:St,useEffect:$u,useImperativeHandle:N0,useInsertionEffect:w0,useLayoutEffect:k0,useMemo:_0,useReducer:Zl,useRef:b0,useState:function(){return Zl(Si)},useDebugValue:Du,useDeferredValue:function(e){var t=_t();return je===null?t.memoizedState=e:C0(t,je.memoizedState,e)},useTransition:function(){var e=Zl(Si)[0],t=_t().memoizedState;return[e,t]},useMutableSource:f0,useSyncExternalStore:h0,useId:E0,unstable_isNewReconciler:!1};function Et(e,t){if(e&&e.defaultProps){t=xe({},t),e=e.defaultProps;for(var n in e)t[n]===void 0&&(t[n]=e[n]);return t}return t}function ud(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:xe({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var nl={isMounted:function(e){return(e=e._reactInternals)?Nr(e)===e:!1},enqueueSetState:function(e,t,n){e=e._reactInternals;var r=He(),i=Fn(e),a=hn(r,i);a.payload=t,n!=null&&(a.callback=n),t=$n(e,a,i),t!==null&&(Mt(t,e,i,r),Ba(t,e,i))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=He(),i=Fn(e),a=hn(r,i);a.tag=1,a.payload=t,n!=null&&(a.callback=n),t=$n(e,a,i),t!==null&&(Mt(t,e,i,r),Ba(t,e,i))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=He(),r=Fn(e),i=hn(n,r);i.tag=2,t!=null&&(i.callback=t),t=$n(e,i,r),t!==null&&(Mt(t,e,r,n),Ba(t,e,r))}};function If(e,t,n,r,i,a,o){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(r,a,o):t.prototype&&t.prototype.isPureReactComponent?!vi(n,r)||!vi(i,a):!0}function P0(e,t,n){var r=!1,i=Wn,a=t.contextType;return typeof a=="object"&&a!==null?a=St(a):(i=Ze(t)?mr:Ve.current,r=t.contextTypes,a=(r=r!=null)?ns(e,i):Wn),t=new t(n,a),e.memoizedState=t.state!==null&&t.state!==void 0?t.state:null,t.updater=nl,e.stateNode=t,t._reactInternals=e,r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=i,e.__reactInternalMemoizedMaskedChildContext=a),t}function Mf(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&nl.enqueueReplaceState(t,t.state,null)}function pd(e,t,n,r){var i=e.stateNode;i.props=n,i.state=e.memoizedState,i.refs={},Ru(e);var a=t.contextType;typeof a=="object"&&a!==null?i.context=St(a):(a=Ze(t)?mr:Ve.current,i.context=ns(e,a)),i.state=e.memoizedState,a=t.getDerivedStateFromProps,typeof a=="function"&&(ud(e,t,a,n),i.state=e.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof i.getSnapshotBeforeUpdate=="function"||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(t=i.state,typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount(),t!==i.state&&nl.enqueueReplaceState(i,i.state,null),go(e,n,i,r),i.state=e.memoizedState),typeof i.componentDidMount=="function"&&(e.flags|=4194308)}function as(e,t){try{var n="",r=t;do n+=Qv(r),r=r.return;while(r);var i=n}catch(a){i=`
Error generating stack: `+a.message+`
`+a.stack}return{value:e,source:t,stack:i,digest:null}}function ec(e,t,n){return{value:e,source:null,stack:n??null,digest:t??null}}function fd(e,t){try{console.error(t.value)}catch(n){setTimeout(function(){throw n})}}var jb=typeof WeakMap=="function"?WeakMap:Map;function O0(e,t,n){n=hn(-1,n),n.tag=3,n.payload={element:null};var r=t.value;return n.callback=function(){wo||(wo=!0,jd=r),fd(e,t)},n}function I0(e,t,n){n=hn(-1,n),n.tag=3;var r=e.type.getDerivedStateFromError;if(typeof r=="function"){var i=t.value;n.payload=function(){return r(i)},n.callback=function(){fd(e,t)}}var a=e.stateNode;return a!==null&&typeof a.componentDidCatch=="function"&&(n.callback=function(){fd(e,t),typeof r!="function"&&(Dn===null?Dn=new Set([this]):Dn.add(this));var o=t.stack;this.componentDidCatch(t.value,{componentStack:o!==null?o:""})}),n}function Af(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new jb;var i=new Set;r.set(t,i)}else i=r.get(t),i===void 0&&(i=new Set,r.set(t,i));i.has(n)||(i.add(n),e=Lb.bind(null,e,t,n),t.then(e,e))}function Lf(e){do{var t;if((t=e.tag===13)&&(t=e.memoizedState,t=t!==null?t.dehydrated!==null:!0),t)return e;e=e.return}while(e!==null);return null}function $f(e,t,n,r,i){return e.mode&1?(e.flags|=65536,e.lanes=i,e):(e===t?e.flags|=65536:(e.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(t=hn(-1,1),t.tag=2,$n(n,t,1))),n.lanes|=1),e)}var Nb=bn.ReactCurrentOwner,Xe=!1;function Ue(e,t,n,r){t.child=e===null?c0(t,null,n,r):ss(t,e.child,n,r)}function Df(e,t,n,r,i){n=n.render;var a=t.ref;return Qr(t,i),r=Au(e,t,n,r,a,i),n=Lu(),e!==null&&!Xe?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~i,vn(e,t,i)):(de&&n&&Nu(t),t.flags|=1,Ue(e,t,r,i),t.child)}function Ff(e,t,n,r,i){if(e===null){var a=n.type;return typeof a=="function"&&!Gu(a)&&a.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(t.tag=15,t.type=a,M0(e,t,a,r,i)):(e=Ga(n.type,null,r,t,t.mode,i),e.ref=t.ref,e.return=t,t.child=e)}if(a=e.child,!(e.lanes&i)){var o=a.memoizedProps;if(n=n.compare,n=n!==null?n:vi,n(o,r)&&e.ref===t.ref)return vn(e,t,i)}return t.flags|=1,e=Bn(a,r),e.ref=t.ref,e.return=t,t.child=e}function M0(e,t,n,r,i){if(e!==null){var a=e.memoizedProps;if(vi(a,r)&&e.ref===t.ref)if(Xe=!1,t.pendingProps=r=a,(e.lanes&i)!==0)e.flags&131072&&(Xe=!0);else return t.lanes=e.lanes,vn(e,t,i)}return hd(e,t,n,r,i)}function A0(e,t,n){var r=t.pendingProps,i=r.children,a=e!==null?e.memoizedState:null;if(r.mode==="hidden")if(!(t.mode&1))t.memoizedState={baseLanes:0,cachePool:null,transitions:null},se(Hr,ot),ot|=n;else{if(!(n&1073741824))return e=a!==null?a.baseLanes|n:n,t.lanes=t.childLanes=1073741824,t.memoizedState={baseLanes:e,cachePool:null,transitions:null},t.updateQueue=null,se(Hr,ot),ot|=e,null;t.memoizedState={baseLanes:0,cachePool:null,transitions:null},r=a!==null?a.baseLanes:n,se(Hr,ot),ot|=r}else a!==null?(r=a.baseLanes|n,t.memoizedState=null):r=n,se(Hr,ot),ot|=r;return Ue(e,t,i,n),t.child}function L0(e,t){var n=t.ref;(e===null&&n!==null||e!==null&&e.ref!==n)&&(t.flags|=512,t.flags|=2097152)}function hd(e,t,n,r,i){var a=Ze(n)?mr:Ve.current;return a=ns(t,a),Qr(t,i),n=Au(e,t,n,r,a,i),r=Lu(),e!==null&&!Xe?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~i,vn(e,t,i)):(de&&r&&Nu(t),t.flags|=1,Ue(e,t,n,i),t.child)}function Bf(e,t,n,r,i){if(Ze(n)){var a=!0;uo(t)}else a=!1;if(Qr(t,i),t.stateNode===null)Ha(e,t),P0(t,n,r),pd(t,n,r,i),r=!0;else if(e===null){var o=t.stateNode,l=t.memoizedProps;o.props=l;var d=o.context,c=n.contextType;typeof c=="object"&&c!==null?c=St(c):(c=Ze(n)?mr:Ve.current,c=ns(t,c));var u=n.getDerivedStateFromProps,p=typeof u=="function"||typeof o.getSnapshotBeforeUpdate=="function";p||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(l!==r||d!==c)&&Mf(t,o,r,c),_n=!1;var h=t.memoizedState;o.state=h,go(t,r,o,i),d=t.memoizedState,l!==r||h!==d||Je.current||_n?(typeof u=="function"&&(ud(t,n,u,r),d=t.memoizedState),(l=_n||If(t,n,l,r,h,d,c))?(p||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(t.flags|=4194308)):(typeof o.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=d),o.props=r,o.state=d,o.context=c,r=l):(typeof o.componentDidMount=="function"&&(t.flags|=4194308),r=!1)}else{o=t.stateNode,u0(e,t),l=t.memoizedProps,c=t.type===t.elementType?l:Et(t.type,l),o.props=c,p=t.pendingProps,h=o.context,d=n.contextType,typeof d=="object"&&d!==null?d=St(d):(d=Ze(n)?mr:Ve.current,d=ns(t,d));var w=n.getDerivedStateFromProps;(u=typeof w=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(l!==p||h!==d)&&Mf(t,o,r,d),_n=!1,h=t.memoizedState,o.state=h,go(t,r,o,i);var g=t.memoizedState;l!==p||h!==g||Je.current||_n?(typeof w=="function"&&(ud(t,n,w,r),g=t.memoizedState),(c=_n||If(t,n,c,r,h,g,d)||!1)?(u||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(r,g,d),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(r,g,d)),typeof o.componentDidUpdate=="function"&&(t.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof o.componentDidUpdate!="function"||l===e.memoizedProps&&h===e.memoizedState||(t.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||l===e.memoizedProps&&h===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=g),o.props=r,o.state=g,o.context=d,r=c):(typeof o.componentDidUpdate!="function"||l===e.memoizedProps&&h===e.memoizedState||(t.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||l===e.memoizedProps&&h===e.memoizedState||(t.flags|=1024),r=!1)}return md(e,t,n,r,a,i)}function md(e,t,n,r,i,a){L0(e,t);var o=(t.flags&128)!==0;if(!r&&!o)return i&&_f(t,n,!1),vn(e,t,a);r=t.stateNode,Nb.current=t;var l=o&&typeof n.getDerivedStateFromError!="function"?null:r.render();return t.flags|=1,e!==null&&o?(t.child=ss(t,e.child,null,a),t.child=ss(t,null,l,a)):Ue(e,t,l,a),t.memoizedState=r.state,i&&_f(t,n,!0),t.child}function $0(e){var t=e.stateNode;t.pendingContext?Sf(e,t.pendingContext,t.pendingContext!==t.context):t.context&&Sf(e,t.context,!1),Pu(e,t.containerInfo)}function Vf(e,t,n,r,i){return rs(),_u(i),t.flags|=256,Ue(e,t,n,r),t.child}var gd={dehydrated:null,treeContext:null,retryLane:0};function xd(e){return{baseLanes:e,cachePool:null,transitions:null}}function D0(e,t,n){var r=t.pendingProps,i=he.current,a=!1,o=(t.flags&128)!==0,l;if((l=o)||(l=e!==null&&e.memoizedState===null?!1:(i&2)!==0),l?(a=!0,t.flags&=-129):(e===null||e.memoizedState!==null)&&(i|=1),se(he,i&1),e===null)return cd(t),e=t.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?(t.mode&1?e.data==="$!"?t.lanes=8:t.lanes=1073741824:t.lanes=1,null):(o=r.children,e=r.fallback,a?(r=t.mode,a=t.child,o={mode:"hidden",children:o},!(r&1)&&a!==null?(a.childLanes=0,a.pendingProps=o):a=il(o,r,0,null),e=ur(e,r,n,null),a.return=t,e.return=t,a.sibling=e,t.child=a,t.child.memoizedState=xd(n),t.memoizedState=gd,e):Fu(t,o));if(i=e.memoizedState,i!==null&&(l=i.dehydrated,l!==null))return Sb(e,t,o,r,l,i,n);if(a){a=r.fallback,o=t.mode,i=e.child,l=i.sibling;var d={mode:"hidden",children:r.children};return!(o&1)&&t.child!==i?(r=t.child,r.childLanes=0,r.pendingProps=d,t.deletions=null):(r=Bn(i,d),r.subtreeFlags=i.subtreeFlags&14680064),l!==null?a=Bn(l,a):(a=ur(a,o,n,null),a.flags|=2),a.return=t,r.return=t,r.sibling=a,t.child=r,r=a,a=t.child,o=e.child.memoizedState,o=o===null?xd(n):{baseLanes:o.baseLanes|n,cachePool:null,transitions:o.transitions},a.memoizedState=o,a.childLanes=e.childLanes&~n,t.memoizedState=gd,r}return a=e.child,e=a.sibling,r=Bn(a,{mode:"visible",children:r.children}),!(t.mode&1)&&(r.lanes=n),r.return=t,r.sibling=null,e!==null&&(n=t.deletions,n===null?(t.deletions=[e],t.flags|=16):n.push(e)),t.child=r,t.memoizedState=null,r}function Fu(e,t){return t=il({mode:"visible",children:t},e.mode,0,null),t.return=e,e.child=t}function _a(e,t,n,r){return r!==null&&_u(r),ss(t,e.child,null,n),e=Fu(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function Sb(e,t,n,r,i,a,o){if(n)return t.flags&256?(t.flags&=-257,r=ec(Error(R(422))),_a(e,t,o,r)):t.memoizedState!==null?(t.child=e.child,t.flags|=128,null):(a=r.fallback,i=t.mode,r=il({mode:"visible",children:r.children},i,0,null),a=ur(a,i,o,null),a.flags|=2,r.return=t,a.return=t,r.sibling=a,t.child=r,t.mode&1&&ss(t,e.child,null,o),t.child.memoizedState=xd(o),t.memoizedState=gd,a);if(!(t.mode&1))return _a(e,t,o,null);if(i.data==="$!"){if(r=i.nextSibling&&i.nextSibling.dataset,r)var l=r.dgst;return r=l,a=Error(R(419)),r=ec(a,r,void 0),_a(e,t,o,r)}if(l=(o&e.childLanes)!==0,Xe||l){if(r=Re,r!==null){switch(o&-o){case 4:i=2;break;case 16:i=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:i=32;break;case 536870912:i=268435456;break;default:i=0}i=i&(r.suspendedLanes|o)?0:i,i!==0&&i!==a.retryLane&&(a.retryLane=i,xn(e,i),Mt(r,e,i,-1))}return Wu(),r=ec(Error(R(421))),_a(e,t,o,r)}return i.data==="$?"?(t.flags|=128,t.child=e.child,t=$b.bind(null,e),i._reactRetry=t,null):(e=a.treeContext,lt=Ln(i.nextSibling),dt=t,de=!0,Tt=null,e!==null&&(xt[vt++]=dn,xt[vt++]=un,xt[vt++]=gr,dn=e.id,un=e.overflow,gr=t),t=Fu(t,r.children),t.flags|=4096,t)}function Uf(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),dd(e.return,t,n)}function tc(e,t,n,r,i){var a=e.memoizedState;a===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:i}:(a.isBackwards=t,a.rendering=null,a.renderingStartTime=0,a.last=r,a.tail=n,a.tailMode=i)}function F0(e,t,n){var r=t.pendingProps,i=r.revealOrder,a=r.tail;if(Ue(e,t,r.children,n),r=he.current,r&2)r=r&1|2,t.flags|=128;else{if(e!==null&&e.flags&128)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Uf(e,n,t);else if(e.tag===19)Uf(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}r&=1}if(se(he,r),!(t.mode&1))t.memoizedState=null;else switch(i){case"forwards":for(n=t.child,i=null;n!==null;)e=n.alternate,e!==null&&xo(e)===null&&(i=n),n=n.sibling;n=i,n===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null),tc(t,!1,i,n,a);break;case"backwards":for(n=null,i=t.child,t.child=null;i!==null;){if(e=i.alternate,e!==null&&xo(e)===null){t.child=i;break}e=i.sibling,i.sibling=n,n=i,i=e}tc(t,!0,n,null,a);break;case"together":tc(t,!1,null,null,void 0);break;default:t.memoizedState=null}return t.child}function Ha(e,t){!(t.mode&1)&&e!==null&&(e.alternate=null,t.alternate=null,t.flags|=2)}function vn(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),vr|=t.lanes,!(n&t.childLanes))return null;if(e!==null&&t.child!==e.child)throw Error(R(153));if(t.child!==null){for(e=t.child,n=Bn(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=Bn(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function _b(e,t,n){switch(t.tag){case 3:$0(t),rs();break;case 5:p0(t);break;case 1:Ze(t.type)&&uo(t);break;case 4:Pu(t,t.stateNode.containerInfo);break;case 10:var r=t.type._context,i=t.memoizedProps.value;se(ho,r._currentValue),r._currentValue=i;break;case 13:if(r=t.memoizedState,r!==null)return r.dehydrated!==null?(se(he,he.current&1),t.flags|=128,null):n&t.child.childLanes?D0(e,t,n):(se(he,he.current&1),e=vn(e,t,n),e!==null?e.sibling:null);se(he,he.current&1);break;case 19:if(r=(n&t.childLanes)!==0,e.flags&128){if(r)return F0(e,t,n);t.flags|=128}if(i=t.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),se(he,he.current),r)break;return null;case 22:case 23:return t.lanes=0,A0(e,t,n)}return vn(e,t,n)}var B0,vd,V0,U0;B0=function(e,t){for(var n=t.child;n!==null;){if(n.tag===5||n.tag===6)e.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};vd=function(){};V0=function(e,t,n,r){var i=e.memoizedProps;if(i!==r){e=t.stateNode,ir(Qt.current);var a=null;switch(n){case"input":i=Fc(e,i),r=Fc(e,r),a=[];break;case"select":i=xe({},i,{value:void 0}),r=xe({},r,{value:void 0}),a=[];break;case"textarea":i=Uc(e,i),r=Uc(e,r),a=[];break;default:typeof i.onClick!="function"&&typeof r.onClick=="function"&&(e.onclick=lo)}qc(n,r);var o;n=null;for(c in i)if(!r.hasOwnProperty(c)&&i.hasOwnProperty(c)&&i[c]!=null)if(c==="style"){var l=i[c];for(o in l)l.hasOwnProperty(o)&&(n||(n={}),n[o]="")}else c!=="dangerouslySetInnerHTML"&&c!=="children"&&c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&c!=="autoFocus"&&(ui.hasOwnProperty(c)?a||(a=[]):(a=a||[]).push(c,null));for(c in r){var d=r[c];if(l=i!=null?i[c]:void 0,r.hasOwnProperty(c)&&d!==l&&(d!=null||l!=null))if(c==="style")if(l){for(o in l)!l.hasOwnProperty(o)||d&&d.hasOwnProperty(o)||(n||(n={}),n[o]="");for(o in d)d.hasOwnProperty(o)&&l[o]!==d[o]&&(n||(n={}),n[o]=d[o])}else n||(a||(a=[]),a.push(c,n)),n=d;else c==="dangerouslySetInnerHTML"?(d=d?d.__html:void 0,l=l?l.__html:void 0,d!=null&&l!==d&&(a=a||[]).push(c,d)):c==="children"?typeof d!="string"&&typeof d!="number"||(a=a||[]).push(c,""+d):c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&(ui.hasOwnProperty(c)?(d!=null&&c==="onScroll"&&oe("scroll",e),a||l===d||(a=[])):(a=a||[]).push(c,d))}n&&(a=a||[]).push("style",n);var c=a;(t.updateQueue=c)&&(t.flags|=4)}};U0=function(e,t,n,r){n!==r&&(t.flags|=4)};function Ms(e,t){if(!de)switch(e.tailMode){case"hidden":t=e.tail;for(var n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null;break;case"collapsed":n=e.tail;for(var r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null}}function De(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags&14680064,r|=i.flags&14680064,i.return=e,i=i.sibling;else for(i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags,r|=i.flags,i.return=e,i=i.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function Cb(e,t,n){var r=t.pendingProps;switch(Su(t),t.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return De(t),null;case 1:return Ze(t.type)&&co(),De(t),null;case 3:return r=t.stateNode,is(),le(Je),le(Ve),Iu(),r.pendingContext&&(r.context=r.pendingContext,r.pendingContext=null),(e===null||e.child===null)&&(Na(t)?t.flags|=4:e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,Tt!==null&&(_d(Tt),Tt=null))),vd(e,t),De(t),null;case 5:Ou(t);var i=ir(ji.current);if(n=t.type,e!==null&&t.stateNode!=null)V0(e,t,n,r,i),e.ref!==t.ref&&(t.flags|=512,t.flags|=2097152);else{if(!r){if(t.stateNode===null)throw Error(R(166));return De(t),null}if(e=ir(Qt.current),Na(t)){r=t.stateNode,n=t.type;var a=t.memoizedProps;switch(r[Wt]=t,r[wi]=a,e=(t.mode&1)!==0,n){case"dialog":oe("cancel",r),oe("close",r);break;case"iframe":case"object":case"embed":oe("load",r);break;case"video":case"audio":for(i=0;i<Qs.length;i++)oe(Qs[i],r);break;case"source":oe("error",r);break;case"img":case"image":case"link":oe("error",r),oe("load",r);break;case"details":oe("toggle",r);break;case"input":Xp(r,a),oe("invalid",r);break;case"select":r._wrapperState={wasMultiple:!!a.multiple},oe("invalid",r);break;case"textarea":Zp(r,a),oe("invalid",r)}qc(n,a),i=null;for(var o in a)if(a.hasOwnProperty(o)){var l=a[o];o==="children"?typeof l=="string"?r.textContent!==l&&(a.suppressHydrationWarning!==!0&&ja(r.textContent,l,e),i=["children",l]):typeof l=="number"&&r.textContent!==""+l&&(a.suppressHydrationWarning!==!0&&ja(r.textContent,l,e),i=["children",""+l]):ui.hasOwnProperty(o)&&l!=null&&o==="onScroll"&&oe("scroll",r)}switch(n){case"input":ma(r),Jp(r,a,!0);break;case"textarea":ma(r),ef(r);break;case"select":case"option":break;default:typeof a.onClick=="function"&&(r.onclick=lo)}r=i,t.updateQueue=r,r!==null&&(t.flags|=4)}else{o=i.nodeType===9?i:i.ownerDocument,e==="http://www.w3.org/1999/xhtml"&&(e=xg(n)),e==="http://www.w3.org/1999/xhtml"?n==="script"?(e=o.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):typeof r.is=="string"?e=o.createElement(n,{is:r.is}):(e=o.createElement(n),n==="select"&&(o=e,r.multiple?o.multiple=!0:r.size&&(o.size=r.size))):e=o.createElementNS(e,n),e[Wt]=t,e[wi]=r,B0(e,t,!1,!1),t.stateNode=e;e:{switch(o=Wc(n,r),n){case"dialog":oe("cancel",e),oe("close",e),i=r;break;case"iframe":case"object":case"embed":oe("load",e),i=r;break;case"video":case"audio":for(i=0;i<Qs.length;i++)oe(Qs[i],e);i=r;break;case"source":oe("error",e),i=r;break;case"img":case"image":case"link":oe("error",e),oe("load",e),i=r;break;case"details":oe("toggle",e),i=r;break;case"input":Xp(e,r),i=Fc(e,r),oe("invalid",e);break;case"option":i=r;break;case"select":e._wrapperState={wasMultiple:!!r.multiple},i=xe({},r,{value:void 0}),oe("invalid",e);break;case"textarea":Zp(e,r),i=Uc(e,r),oe("invalid",e);break;default:i=r}qc(n,i),l=i;for(a in l)if(l.hasOwnProperty(a)){var d=l[a];a==="style"?bg(e,d):a==="dangerouslySetInnerHTML"?(d=d?d.__html:void 0,d!=null&&vg(e,d)):a==="children"?typeof d=="string"?(n!=="textarea"||d!=="")&&pi(e,d):typeof d=="number"&&pi(e,""+d):a!=="suppressContentEditableWarning"&&a!=="suppressHydrationWarning"&&a!=="autoFocus"&&(ui.hasOwnProperty(a)?d!=null&&a==="onScroll"&&oe("scroll",e):d!=null&&du(e,a,d,o))}switch(n){case"input":ma(e),Jp(e,r,!1);break;case"textarea":ma(e),ef(e);break;case"option":r.value!=null&&e.setAttribute("value",""+qn(r.value));break;case"select":e.multiple=!!r.multiple,a=r.value,a!=null?Wr(e,!!r.multiple,a,!1):r.defaultValue!=null&&Wr(e,!!r.multiple,r.defaultValue,!0);break;default:typeof i.onClick=="function"&&(e.onclick=lo)}switch(n){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break e;case"img":r=!0;break e;default:r=!1}}r&&(t.flags|=4)}t.ref!==null&&(t.flags|=512,t.flags|=2097152)}return De(t),null;case 6:if(e&&t.stateNode!=null)U0(e,t,e.memoizedProps,r);else{if(typeof r!="string"&&t.stateNode===null)throw Error(R(166));if(n=ir(ji.current),ir(Qt.current),Na(t)){if(r=t.stateNode,n=t.memoizedProps,r[Wt]=t,(a=r.nodeValue!==n)&&(e=dt,e!==null))switch(e.tag){case 3:ja(r.nodeValue,n,(e.mode&1)!==0);break;case 5:e.memoizedProps.suppressHydrationWarning!==!0&&ja(r.nodeValue,n,(e.mode&1)!==0)}a&&(t.flags|=4)}else r=(n.nodeType===9?n:n.ownerDocument).createTextNode(r),r[Wt]=t,t.stateNode=r}return De(t),null;case 13:if(le(he),r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(de&&lt!==null&&t.mode&1&&!(t.flags&128))o0(),rs(),t.flags|=98560,a=!1;else if(a=Na(t),r!==null&&r.dehydrated!==null){if(e===null){if(!a)throw Error(R(318));if(a=t.memoizedState,a=a!==null?a.dehydrated:null,!a)throw Error(R(317));a[Wt]=t}else rs(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;De(t),a=!1}else Tt!==null&&(_d(Tt),Tt=null),a=!0;if(!a)return t.flags&65536?t:null}return t.flags&128?(t.lanes=n,t):(r=r!==null,r!==(e!==null&&e.memoizedState!==null)&&r&&(t.child.flags|=8192,t.mode&1&&(e===null||he.current&1?Ne===0&&(Ne=3):Wu())),t.updateQueue!==null&&(t.flags|=4),De(t),null);case 4:return is(),vd(e,t),e===null&&yi(t.stateNode.containerInfo),De(t),null;case 10:return zu(t.type._context),De(t),null;case 17:return Ze(t.type)&&co(),De(t),null;case 19:if(le(he),a=t.memoizedState,a===null)return De(t),null;if(r=(t.flags&128)!==0,o=a.rendering,o===null)if(r)Ms(a,!1);else{if(Ne!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if(o=xo(e),o!==null){for(t.flags|=128,Ms(a,!1),r=o.updateQueue,r!==null&&(t.updateQueue=r,t.flags|=4),t.subtreeFlags=0,r=n,n=t.child;n!==null;)a=n,e=r,a.flags&=14680066,o=a.alternate,o===null?(a.childLanes=0,a.lanes=e,a.child=null,a.subtreeFlags=0,a.memoizedProps=null,a.memoizedState=null,a.updateQueue=null,a.dependencies=null,a.stateNode=null):(a.childLanes=o.childLanes,a.lanes=o.lanes,a.child=o.child,a.subtreeFlags=0,a.deletions=null,a.memoizedProps=o.memoizedProps,a.memoizedState=o.memoizedState,a.updateQueue=o.updateQueue,a.type=o.type,e=o.dependencies,a.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),n=n.sibling;return se(he,he.current&1|2),t.child}e=e.sibling}a.tail!==null&&ye()>os&&(t.flags|=128,r=!0,Ms(a,!1),t.lanes=4194304)}else{if(!r)if(e=xo(o),e!==null){if(t.flags|=128,r=!0,n=e.updateQueue,n!==null&&(t.updateQueue=n,t.flags|=4),Ms(a,!0),a.tail===null&&a.tailMode==="hidden"&&!o.alternate&&!de)return De(t),null}else 2*ye()-a.renderingStartTime>os&&n!==1073741824&&(t.flags|=128,r=!0,Ms(a,!1),t.lanes=4194304);a.isBackwards?(o.sibling=t.child,t.child=o):(n=a.last,n!==null?n.sibling=o:t.child=o,a.last=o)}return a.tail!==null?(t=a.tail,a.rendering=t,a.tail=t.sibling,a.renderingStartTime=ye(),t.sibling=null,n=he.current,se(he,r?n&1|2:n&1),t):(De(t),null);case 22:case 23:return qu(),r=t.memoizedState!==null,e!==null&&e.memoizedState!==null!==r&&(t.flags|=8192),r&&t.mode&1?ot&1073741824&&(De(t),t.subtreeFlags&6&&(t.flags|=8192)):De(t),null;case 24:return null;case 25:return null}throw Error(R(156,t.tag))}function Eb(e,t){switch(Su(t),t.tag){case 1:return Ze(t.type)&&co(),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return is(),le(Je),le(Ve),Iu(),e=t.flags,e&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 5:return Ou(t),null;case 13:if(le(he),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(R(340));rs()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return le(he),null;case 4:return is(),null;case 10:return zu(t.type._context),null;case 22:case 23:return qu(),null;case 24:return null;default:return null}}var Ca=!1,Be=!1,zb=typeof WeakSet=="function"?WeakSet:Set,L=null;function Ur(e,t){var n=e.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(r){ve(e,t,r)}else n.current=null}function yd(e,t,n){try{n()}catch(r){ve(e,t,r)}}var Hf=!1;function Tb(e,t){if(nd=io,e=Kg(),ju(e)){if("selectionStart"in e)var n={start:e.selectionStart,end:e.selectionEnd};else e:{n=(n=e.ownerDocument)&&n.defaultView||window;var r=n.getSelection&&n.getSelection();if(r&&r.rangeCount!==0){n=r.anchorNode;var i=r.anchorOffset,a=r.focusNode;r=r.focusOffset;try{n.nodeType,a.nodeType}catch{n=null;break e}var o=0,l=-1,d=-1,c=0,u=0,p=e,h=null;t:for(;;){for(var w;p!==n||i!==0&&p.nodeType!==3||(l=o+i),p!==a||r!==0&&p.nodeType!==3||(d=o+r),p.nodeType===3&&(o+=p.nodeValue.length),(w=p.firstChild)!==null;)h=p,p=w;for(;;){if(p===e)break t;if(h===n&&++c===i&&(l=o),h===a&&++u===r&&(d=o),(w=p.nextSibling)!==null)break;p=h,h=p.parentNode}p=w}n=l===-1||d===-1?null:{start:l,end:d}}else n=null}n=n||{start:0,end:0}}else n=null;for(rd={focusedElem:e,selectionRange:n},io=!1,L=t;L!==null;)if(t=L,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,L=e;else for(;L!==null;){t=L;try{var g=t.alternate;if(t.flags&1024)switch(t.tag){case 0:case 11:case 15:break;case 1:if(g!==null){var y=g.memoizedProps,b=g.memoizedState,m=t.stateNode,v=m.getSnapshotBeforeUpdate(t.elementType===t.type?y:Et(t.type,y),b);m.__reactInternalSnapshotBeforeUpdate=v}break;case 3:var f=t.stateNode.containerInfo;f.nodeType===1?f.textContent="":f.nodeType===9&&f.documentElement&&f.removeChild(f.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(R(163))}}catch(k){ve(t,t.return,k)}if(e=t.sibling,e!==null){e.return=t.return,L=e;break}L=t.return}return g=Hf,Hf=!1,g}function si(e,t,n){var r=t.updateQueue;if(r=r!==null?r.lastEffect:null,r!==null){var i=r=r.next;do{if((i.tag&e)===e){var a=i.destroy;i.destroy=void 0,a!==void 0&&yd(t,n,a)}i=i.next}while(i!==r)}}function rl(e,t){if(t=t.updateQueue,t=t!==null?t.lastEffect:null,t!==null){var n=t=t.next;do{if((n.tag&e)===e){var r=n.create;n.destroy=r()}n=n.next}while(n!==t)}}function bd(e){var t=e.ref;if(t!==null){var n=e.stateNode;switch(e.tag){case 5:e=n;break;default:e=n}typeof t=="function"?t(e):t.current=e}}function H0(e){var t=e.alternate;t!==null&&(e.alternate=null,H0(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&(delete t[Wt],delete t[wi],delete t[ad],delete t[pb],delete t[fb])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function q0(e){return e.tag===5||e.tag===3||e.tag===4}function qf(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||q0(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function wd(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.nodeType===8?n.parentNode.insertBefore(e,t):n.insertBefore(e,t):(n.nodeType===8?(t=n.parentNode,t.insertBefore(e,n)):(t=n,t.appendChild(e)),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=lo));else if(r!==4&&(e=e.child,e!==null))for(wd(e,t,n),e=e.sibling;e!==null;)wd(e,t,n),e=e.sibling}function kd(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.insertBefore(e,t):n.appendChild(e);else if(r!==4&&(e=e.child,e!==null))for(kd(e,t,n),e=e.sibling;e!==null;)kd(e,t,n),e=e.sibling}var Oe=null,zt=!1;function kn(e,t,n){for(n=n.child;n!==null;)W0(e,t,n),n=n.sibling}function W0(e,t,n){if(Yt&&typeof Yt.onCommitFiberUnmount=="function")try{Yt.onCommitFiberUnmount(Yo,n)}catch{}switch(n.tag){case 5:Be||Ur(n,t);case 6:var r=Oe,i=zt;Oe=null,kn(e,t,n),Oe=r,zt=i,Oe!==null&&(zt?(e=Oe,n=n.stateNode,e.nodeType===8?e.parentNode.removeChild(n):e.removeChild(n)):Oe.removeChild(n.stateNode));break;case 18:Oe!==null&&(zt?(e=Oe,n=n.stateNode,e.nodeType===8?Kl(e.parentNode,n):e.nodeType===1&&Kl(e,n),gi(e)):Kl(Oe,n.stateNode));break;case 4:r=Oe,i=zt,Oe=n.stateNode.containerInfo,zt=!0,kn(e,t,n),Oe=r,zt=i;break;case 0:case 11:case 14:case 15:if(!Be&&(r=n.updateQueue,r!==null&&(r=r.lastEffect,r!==null))){i=r=r.next;do{var a=i,o=a.destroy;a=a.tag,o!==void 0&&(a&2||a&4)&&yd(n,t,o),i=i.next}while(i!==r)}kn(e,t,n);break;case 1:if(!Be&&(Ur(n,t),r=n.stateNode,typeof r.componentWillUnmount=="function"))try{r.props=n.memoizedProps,r.state=n.memoizedState,r.componentWillUnmount()}catch(l){ve(n,t,l)}kn(e,t,n);break;case 21:kn(e,t,n);break;case 22:n.mode&1?(Be=(r=Be)||n.memoizedState!==null,kn(e,t,n),Be=r):kn(e,t,n);break;default:kn(e,t,n)}}function Wf(e){var t=e.updateQueue;if(t!==null){e.updateQueue=null;var n=e.stateNode;n===null&&(n=e.stateNode=new zb),t.forEach(function(r){var i=Db.bind(null,e,r);n.has(r)||(n.add(r),r.then(i,i))})}}function Ct(e,t){var n=t.deletions;if(n!==null)for(var r=0;r<n.length;r++){var i=n[r];try{var a=e,o=t,l=o;e:for(;l!==null;){switch(l.tag){case 5:Oe=l.stateNode,zt=!1;break e;case 3:Oe=l.stateNode.containerInfo,zt=!0;break e;case 4:Oe=l.stateNode.containerInfo,zt=!0;break e}l=l.return}if(Oe===null)throw Error(R(160));W0(a,o,i),Oe=null,zt=!1;var d=i.alternate;d!==null&&(d.return=null),i.return=null}catch(c){ve(i,t,c)}}if(t.subtreeFlags&12854)for(t=t.child;t!==null;)G0(t,e),t=t.sibling}function G0(e,t){var n=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(Ct(t,e),Ft(e),r&4){try{si(3,e,e.return),rl(3,e)}catch(y){ve(e,e.return,y)}try{si(5,e,e.return)}catch(y){ve(e,e.return,y)}}break;case 1:Ct(t,e),Ft(e),r&512&&n!==null&&Ur(n,n.return);break;case 5:if(Ct(t,e),Ft(e),r&512&&n!==null&&Ur(n,n.return),e.flags&32){var i=e.stateNode;try{pi(i,"")}catch(y){ve(e,e.return,y)}}if(r&4&&(i=e.stateNode,i!=null)){var a=e.memoizedProps,o=n!==null?n.memoizedProps:a,l=e.type,d=e.updateQueue;if(e.updateQueue=null,d!==null)try{l==="input"&&a.type==="radio"&&a.name!=null&&mg(i,a),Wc(l,o);var c=Wc(l,a);for(o=0;o<d.length;o+=2){var u=d[o],p=d[o+1];u==="style"?bg(i,p):u==="dangerouslySetInnerHTML"?vg(i,p):u==="children"?pi(i,p):du(i,u,p,c)}switch(l){case"input":Bc(i,a);break;case"textarea":gg(i,a);break;case"select":var h=i._wrapperState.wasMultiple;i._wrapperState.wasMultiple=!!a.multiple;var w=a.value;w!=null?Wr(i,!!a.multiple,w,!1):h!==!!a.multiple&&(a.defaultValue!=null?Wr(i,!!a.multiple,a.defaultValue,!0):Wr(i,!!a.multiple,a.multiple?[]:"",!1))}i[wi]=a}catch(y){ve(e,e.return,y)}}break;case 6:if(Ct(t,e),Ft(e),r&4){if(e.stateNode===null)throw Error(R(162));i=e.stateNode,a=e.memoizedProps;try{i.nodeValue=a}catch(y){ve(e,e.return,y)}}break;case 3:if(Ct(t,e),Ft(e),r&4&&n!==null&&n.memoizedState.isDehydrated)try{gi(t.containerInfo)}catch(y){ve(e,e.return,y)}break;case 4:Ct(t,e),Ft(e);break;case 13:Ct(t,e),Ft(e),i=e.child,i.flags&8192&&(a=i.memoizedState!==null,i.stateNode.isHidden=a,!a||i.alternate!==null&&i.alternate.memoizedState!==null||(Uu=ye())),r&4&&Wf(e);break;case 22:if(u=n!==null&&n.memoizedState!==null,e.mode&1?(Be=(c=Be)||u,Ct(t,e),Be=c):Ct(t,e),Ft(e),r&8192){if(c=e.memoizedState!==null,(e.stateNode.isHidden=c)&&!u&&e.mode&1)for(L=e,u=e.child;u!==null;){for(p=L=u;L!==null;){switch(h=L,w=h.child,h.tag){case 0:case 11:case 14:case 15:si(4,h,h.return);break;case 1:Ur(h,h.return);var g=h.stateNode;if(typeof g.componentWillUnmount=="function"){r=h,n=h.return;try{t=r,g.props=t.memoizedProps,g.state=t.memoizedState,g.componentWillUnmount()}catch(y){ve(r,n,y)}}break;case 5:Ur(h,h.return);break;case 22:if(h.memoizedState!==null){Kf(p);continue}}w!==null?(w.return=h,L=w):Kf(p)}u=u.sibling}e:for(u=null,p=e;;){if(p.tag===5){if(u===null){u=p;try{i=p.stateNode,c?(a=i.style,typeof a.setProperty=="function"?a.setProperty("display","none","important"):a.display="none"):(l=p.stateNode,d=p.memoizedProps.style,o=d!=null&&d.hasOwnProperty("display")?d.display:null,l.style.display=yg("display",o))}catch(y){ve(e,e.return,y)}}}else if(p.tag===6){if(u===null)try{p.stateNode.nodeValue=c?"":p.memoizedProps}catch(y){ve(e,e.return,y)}}else if((p.tag!==22&&p.tag!==23||p.memoizedState===null||p===e)&&p.child!==null){p.child.return=p,p=p.child;continue}if(p===e)break e;for(;p.sibling===null;){if(p.return===null||p.return===e)break e;u===p&&(u=null),p=p.return}u===p&&(u=null),p.sibling.return=p.return,p=p.sibling}}break;case 19:Ct(t,e),Ft(e),r&4&&Wf(e);break;case 21:break;default:Ct(t,e),Ft(e)}}function Ft(e){var t=e.flags;if(t&2){try{e:{for(var n=e.return;n!==null;){if(q0(n)){var r=n;break e}n=n.return}throw Error(R(160))}switch(r.tag){case 5:var i=r.stateNode;r.flags&32&&(pi(i,""),r.flags&=-33);var a=qf(e);kd(e,a,i);break;case 3:case 4:var o=r.stateNode.containerInfo,l=qf(e);wd(e,l,o);break;default:throw Error(R(161))}}catch(d){ve(e,e.return,d)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function Rb(e,t,n){L=e,K0(e)}function K0(e,t,n){for(var r=(e.mode&1)!==0;L!==null;){var i=L,a=i.child;if(i.tag===22&&r){var o=i.memoizedState!==null||Ca;if(!o){var l=i.alternate,d=l!==null&&l.memoizedState!==null||Be;l=Ca;var c=Be;if(Ca=o,(Be=d)&&!c)for(L=i;L!==null;)o=L,d=o.child,o.tag===22&&o.memoizedState!==null?Yf(i):d!==null?(d.return=o,L=d):Yf(i);for(;a!==null;)L=a,K0(a),a=a.sibling;L=i,Ca=l,Be=c}Gf(e)}else i.subtreeFlags&8772&&a!==null?(a.return=i,L=a):Gf(e)}}function Gf(e){for(;L!==null;){var t=L;if(t.flags&8772){var n=t.alternate;try{if(t.flags&8772)switch(t.tag){case 0:case 11:case 15:Be||rl(5,t);break;case 1:var r=t.stateNode;if(t.flags&4&&!Be)if(n===null)r.componentDidMount();else{var i=t.elementType===t.type?n.memoizedProps:Et(t.type,n.memoizedProps);r.componentDidUpdate(i,n.memoizedState,r.__reactInternalSnapshotBeforeUpdate)}var a=t.updateQueue;a!==null&&Rf(t,a,r);break;case 3:var o=t.updateQueue;if(o!==null){if(n=null,t.child!==null)switch(t.child.tag){case 5:n=t.child.stateNode;break;case 1:n=t.child.stateNode}Rf(t,o,n)}break;case 5:var l=t.stateNode;if(n===null&&t.flags&4){n=l;var d=t.memoizedProps;switch(t.type){case"button":case"input":case"select":case"textarea":d.autoFocus&&n.focus();break;case"img":d.src&&(n.src=d.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(t.memoizedState===null){var c=t.alternate;if(c!==null){var u=c.memoizedState;if(u!==null){var p=u.dehydrated;p!==null&&gi(p)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(R(163))}Be||t.flags&512&&bd(t)}catch(h){ve(t,t.return,h)}}if(t===e){L=null;break}if(n=t.sibling,n!==null){n.return=t.return,L=n;break}L=t.return}}function Kf(e){for(;L!==null;){var t=L;if(t===e){L=null;break}var n=t.sibling;if(n!==null){n.return=t.return,L=n;break}L=t.return}}function Yf(e){for(;L!==null;){var t=L;try{switch(t.tag){case 0:case 11:case 15:var n=t.return;try{rl(4,t)}catch(d){ve(t,n,d)}break;case 1:var r=t.stateNode;if(typeof r.componentDidMount=="function"){var i=t.return;try{r.componentDidMount()}catch(d){ve(t,i,d)}}var a=t.return;try{bd(t)}catch(d){ve(t,a,d)}break;case 5:var o=t.return;try{bd(t)}catch(d){ve(t,o,d)}}}catch(d){ve(t,t.return,d)}if(t===e){L=null;break}var l=t.sibling;if(l!==null){l.return=t.return,L=l;break}L=t.return}}var Pb=Math.ceil,bo=bn.ReactCurrentDispatcher,Bu=bn.ReactCurrentOwner,Nt=bn.ReactCurrentBatchConfig,J=0,Re=null,we=null,Ie=0,ot=0,Hr=Yn(0),Ne=0,Ci=null,vr=0,sl=0,Vu=0,ii=null,Qe=null,Uu=0,os=1/0,on=null,wo=!1,jd=null,Dn=null,Ea=!1,Tn=null,ko=0,ai=0,Nd=null,qa=-1,Wa=0;function He(){return J&6?ye():qa!==-1?qa:qa=ye()}function Fn(e){return e.mode&1?J&2&&Ie!==0?Ie&-Ie:mb.transition!==null?(Wa===0&&(Wa=Pg()),Wa):(e=te,e!==0||(e=window.event,e=e===void 0?16:Dg(e.type)),e):1}function Mt(e,t,n,r){if(50<ai)throw ai=0,Nd=null,Error(R(185));Hi(e,n,r),(!(J&2)||e!==Re)&&(e===Re&&(!(J&2)&&(sl|=n),Ne===4&&En(e,Ie)),et(e,r),n===1&&J===0&&!(t.mode&1)&&(os=ye()+500,el&&Qn()))}function et(e,t){var n=e.callbackNode;my(e,t);var r=so(e,e===Re?Ie:0);if(r===0)n!==null&&rf(n),e.callbackNode=null,e.callbackPriority=0;else if(t=r&-r,e.callbackPriority!==t){if(n!=null&&rf(n),t===1)e.tag===0?hb(Qf.bind(null,e)):s0(Qf.bind(null,e)),db(function(){!(J&6)&&Qn()}),n=null;else{switch(Og(r)){case 1:n=mu;break;case 4:n=Tg;break;case 16:n=ro;break;case 536870912:n=Rg;break;default:n=ro}n=nx(n,Y0.bind(null,e))}e.callbackPriority=t,e.callbackNode=n}}function Y0(e,t){if(qa=-1,Wa=0,J&6)throw Error(R(327));var n=e.callbackNode;if(Xr()&&e.callbackNode!==n)return null;var r=so(e,e===Re?Ie:0);if(r===0)return null;if(r&30||r&e.expiredLanes||t)t=jo(e,r);else{t=r;var i=J;J|=2;var a=X0();(Re!==e||Ie!==t)&&(on=null,os=ye()+500,dr(e,t));do try{Mb();break}catch(l){Q0(e,l)}while(!0);Eu(),bo.current=a,J=i,we!==null?t=0:(Re=null,Ie=0,t=Ne)}if(t!==0){if(t===2&&(i=Xc(e),i!==0&&(r=i,t=Sd(e,i))),t===1)throw n=Ci,dr(e,0),En(e,r),et(e,ye()),n;if(t===6)En(e,r);else{if(i=e.current.alternate,!(r&30)&&!Ob(i)&&(t=jo(e,r),t===2&&(a=Xc(e),a!==0&&(r=a,t=Sd(e,a))),t===1))throw n=Ci,dr(e,0),En(e,r),et(e,ye()),n;switch(e.finishedWork=i,e.finishedLanes=r,t){case 0:case 1:throw Error(R(345));case 2:tr(e,Qe,on);break;case 3:if(En(e,r),(r&130023424)===r&&(t=Uu+500-ye(),10<t)){if(so(e,0)!==0)break;if(i=e.suspendedLanes,(i&r)!==r){He(),e.pingedLanes|=e.suspendedLanes&i;break}e.timeoutHandle=id(tr.bind(null,e,Qe,on),t);break}tr(e,Qe,on);break;case 4:if(En(e,r),(r&4194240)===r)break;for(t=e.eventTimes,i=-1;0<r;){var o=31-It(r);a=1<<o,o=t[o],o>i&&(i=o),r&=~a}if(r=i,r=ye()-r,r=(120>r?120:480>r?480:1080>r?1080:1920>r?1920:3e3>r?3e3:4320>r?4320:1960*Pb(r/1960))-r,10<r){e.timeoutHandle=id(tr.bind(null,e,Qe,on),r);break}tr(e,Qe,on);break;case 5:tr(e,Qe,on);break;default:throw Error(R(329))}}}return et(e,ye()),e.callbackNode===n?Y0.bind(null,e):null}function Sd(e,t){var n=ii;return e.current.memoizedState.isDehydrated&&(dr(e,t).flags|=256),e=jo(e,t),e!==2&&(t=Qe,Qe=n,t!==null&&_d(t)),e}function _d(e){Qe===null?Qe=e:Qe.push.apply(Qe,e)}function Ob(e){for(var t=e;;){if(t.flags&16384){var n=t.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var r=0;r<n.length;r++){var i=n[r],a=i.getSnapshot;i=i.value;try{if(!At(a(),i))return!1}catch{return!1}}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function En(e,t){for(t&=~Vu,t&=~sl,e.suspendedLanes|=t,e.pingedLanes&=~t,e=e.expirationTimes;0<t;){var n=31-It(t),r=1<<n;e[n]=-1,t&=~r}}function Qf(e){if(J&6)throw Error(R(327));Xr();var t=so(e,0);if(!(t&1))return et(e,ye()),null;var n=jo(e,t);if(e.tag!==0&&n===2){var r=Xc(e);r!==0&&(t=r,n=Sd(e,r))}if(n===1)throw n=Ci,dr(e,0),En(e,t),et(e,ye()),n;if(n===6)throw Error(R(345));return e.finishedWork=e.current.alternate,e.finishedLanes=t,tr(e,Qe,on),et(e,ye()),null}function Hu(e,t){var n=J;J|=1;try{return e(t)}finally{J=n,J===0&&(os=ye()+500,el&&Qn())}}function yr(e){Tn!==null&&Tn.tag===0&&!(J&6)&&Xr();var t=J;J|=1;var n=Nt.transition,r=te;try{if(Nt.transition=null,te=1,e)return e()}finally{te=r,Nt.transition=n,J=t,!(J&6)&&Qn()}}function qu(){ot=Hr.current,le(Hr)}function dr(e,t){e.finishedWork=null,e.finishedLanes=0;var n=e.timeoutHandle;if(n!==-1&&(e.timeoutHandle=-1,cb(n)),we!==null)for(n=we.return;n!==null;){var r=n;switch(Su(r),r.tag){case 1:r=r.type.childContextTypes,r!=null&&co();break;case 3:is(),le(Je),le(Ve),Iu();break;case 5:Ou(r);break;case 4:is();break;case 13:le(he);break;case 19:le(he);break;case 10:zu(r.type._context);break;case 22:case 23:qu()}n=n.return}if(Re=e,we=e=Bn(e.current,null),Ie=ot=t,Ne=0,Ci=null,Vu=sl=vr=0,Qe=ii=null,sr!==null){for(t=0;t<sr.length;t++)if(n=sr[t],r=n.interleaved,r!==null){n.interleaved=null;var i=r.next,a=n.pending;if(a!==null){var o=a.next;a.next=i,r.next=o}n.pending=r}sr=null}return e}function Q0(e,t){do{var n=we;try{if(Eu(),Va.current=yo,vo){for(var r=ge.memoizedState;r!==null;){var i=r.queue;i!==null&&(i.pending=null),r=r.next}vo=!1}if(xr=0,ze=je=ge=null,ri=!1,Ni=0,Bu.current=null,n===null||n.return===null){Ne=1,Ci=t,we=null;break}e:{var a=e,o=n.return,l=n,d=t;if(t=Ie,l.flags|=32768,d!==null&&typeof d=="object"&&typeof d.then=="function"){var c=d,u=l,p=u.tag;if(!(u.mode&1)&&(p===0||p===11||p===15)){var h=u.alternate;h?(u.updateQueue=h.updateQueue,u.memoizedState=h.memoizedState,u.lanes=h.lanes):(u.updateQueue=null,u.memoizedState=null)}var w=Lf(o);if(w!==null){w.flags&=-257,$f(w,o,l,a,t),w.mode&1&&Af(a,c,t),t=w,d=c;var g=t.updateQueue;if(g===null){var y=new Set;y.add(d),t.updateQueue=y}else g.add(d);break e}else{if(!(t&1)){Af(a,c,t),Wu();break e}d=Error(R(426))}}else if(de&&l.mode&1){var b=Lf(o);if(b!==null){!(b.flags&65536)&&(b.flags|=256),$f(b,o,l,a,t),_u(as(d,l));break e}}a=d=as(d,l),Ne!==4&&(Ne=2),ii===null?ii=[a]:ii.push(a),a=o;do{switch(a.tag){case 3:a.flags|=65536,t&=-t,a.lanes|=t;var m=O0(a,d,t);Tf(a,m);break e;case 1:l=d;var v=a.type,f=a.stateNode;if(!(a.flags&128)&&(typeof v.getDerivedStateFromError=="function"||f!==null&&typeof f.componentDidCatch=="function"&&(Dn===null||!Dn.has(f)))){a.flags|=65536,t&=-t,a.lanes|=t;var k=I0(a,l,t);Tf(a,k);break e}}a=a.return}while(a!==null)}Z0(n)}catch(j){t=j,we===n&&n!==null&&(we=n=n.return);continue}break}while(!0)}function X0(){var e=bo.current;return bo.current=yo,e===null?yo:e}function Wu(){(Ne===0||Ne===3||Ne===2)&&(Ne=4),Re===null||!(vr&268435455)&&!(sl&268435455)||En(Re,Ie)}function jo(e,t){var n=J;J|=2;var r=X0();(Re!==e||Ie!==t)&&(on=null,dr(e,t));do try{Ib();break}catch(i){Q0(e,i)}while(!0);if(Eu(),J=n,bo.current=r,we!==null)throw Error(R(261));return Re=null,Ie=0,Ne}function Ib(){for(;we!==null;)J0(we)}function Mb(){for(;we!==null&&!ay();)J0(we)}function J0(e){var t=tx(e.alternate,e,ot);e.memoizedProps=e.pendingProps,t===null?Z0(e):we=t,Bu.current=null}function Z0(e){var t=e;do{var n=t.alternate;if(e=t.return,t.flags&32768){if(n=Eb(n,t),n!==null){n.flags&=32767,we=n;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{Ne=6,we=null;return}}else if(n=Cb(n,t,ot),n!==null){we=n;return}if(t=t.sibling,t!==null){we=t;return}we=t=e}while(t!==null);Ne===0&&(Ne=5)}function tr(e,t,n){var r=te,i=Nt.transition;try{Nt.transition=null,te=1,Ab(e,t,n,r)}finally{Nt.transition=i,te=r}return null}function Ab(e,t,n,r){do Xr();while(Tn!==null);if(J&6)throw Error(R(327));n=e.finishedWork;var i=e.finishedLanes;if(n===null)return null;if(e.finishedWork=null,e.finishedLanes=0,n===e.current)throw Error(R(177));e.callbackNode=null,e.callbackPriority=0;var a=n.lanes|n.childLanes;if(gy(e,a),e===Re&&(we=Re=null,Ie=0),!(n.subtreeFlags&2064)&&!(n.flags&2064)||Ea||(Ea=!0,nx(ro,function(){return Xr(),null})),a=(n.flags&15990)!==0,n.subtreeFlags&15990||a){a=Nt.transition,Nt.transition=null;var o=te;te=1;var l=J;J|=4,Bu.current=null,Tb(e,n),G0(n,e),nb(rd),io=!!nd,rd=nd=null,e.current=n,Rb(n),oy(),J=l,te=o,Nt.transition=a}else e.current=n;if(Ea&&(Ea=!1,Tn=e,ko=i),a=e.pendingLanes,a===0&&(Dn=null),dy(n.stateNode),et(e,ye()),t!==null)for(r=e.onRecoverableError,n=0;n<t.length;n++)i=t[n],r(i.value,{componentStack:i.stack,digest:i.digest});if(wo)throw wo=!1,e=jd,jd=null,e;return ko&1&&e.tag!==0&&Xr(),a=e.pendingLanes,a&1?e===Nd?ai++:(ai=0,Nd=e):ai=0,Qn(),null}function Xr(){if(Tn!==null){var e=Og(ko),t=Nt.transition,n=te;try{if(Nt.transition=null,te=16>e?16:e,Tn===null)var r=!1;else{if(e=Tn,Tn=null,ko=0,J&6)throw Error(R(331));var i=J;for(J|=4,L=e.current;L!==null;){var a=L,o=a.child;if(L.flags&16){var l=a.deletions;if(l!==null){for(var d=0;d<l.length;d++){var c=l[d];for(L=c;L!==null;){var u=L;switch(u.tag){case 0:case 11:case 15:si(8,u,a)}var p=u.child;if(p!==null)p.return=u,L=p;else for(;L!==null;){u=L;var h=u.sibling,w=u.return;if(H0(u),u===c){L=null;break}if(h!==null){h.return=w,L=h;break}L=w}}}var g=a.alternate;if(g!==null){var y=g.child;if(y!==null){g.child=null;do{var b=y.sibling;y.sibling=null,y=b}while(y!==null)}}L=a}}if(a.subtreeFlags&2064&&o!==null)o.return=a,L=o;else e:for(;L!==null;){if(a=L,a.flags&2048)switch(a.tag){case 0:case 11:case 15:si(9,a,a.return)}var m=a.sibling;if(m!==null){m.return=a.return,L=m;break e}L=a.return}}var v=e.current;for(L=v;L!==null;){o=L;var f=o.child;if(o.subtreeFlags&2064&&f!==null)f.return=o,L=f;else e:for(o=v;L!==null;){if(l=L,l.flags&2048)try{switch(l.tag){case 0:case 11:case 15:rl(9,l)}}catch(j){ve(l,l.return,j)}if(l===o){L=null;break e}var k=l.sibling;if(k!==null){k.return=l.return,L=k;break e}L=l.return}}if(J=i,Qn(),Yt&&typeof Yt.onPostCommitFiberRoot=="function")try{Yt.onPostCommitFiberRoot(Yo,e)}catch{}r=!0}return r}finally{te=n,Nt.transition=t}}return!1}function Xf(e,t,n){t=as(n,t),t=O0(e,t,1),e=$n(e,t,1),t=He(),e!==null&&(Hi(e,1,t),et(e,t))}function ve(e,t,n){if(e.tag===3)Xf(e,e,n);else for(;t!==null;){if(t.tag===3){Xf(t,e,n);break}else if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(Dn===null||!Dn.has(r))){e=as(n,e),e=I0(t,e,1),t=$n(t,e,1),e=He(),t!==null&&(Hi(t,1,e),et(t,e));break}}t=t.return}}function Lb(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),t=He(),e.pingedLanes|=e.suspendedLanes&n,Re===e&&(Ie&n)===n&&(Ne===4||Ne===3&&(Ie&130023424)===Ie&&500>ye()-Uu?dr(e,0):Vu|=n),et(e,t)}function ex(e,t){t===0&&(e.mode&1?(t=va,va<<=1,!(va&130023424)&&(va=4194304)):t=1);var n=He();e=xn(e,t),e!==null&&(Hi(e,t,n),et(e,n))}function $b(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),ex(e,n)}function Db(e,t){var n=0;switch(e.tag){case 13:var r=e.stateNode,i=e.memoizedState;i!==null&&(n=i.retryLane);break;case 19:r=e.stateNode;break;default:throw Error(R(314))}r!==null&&r.delete(t),ex(e,n)}var tx;tx=function(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps||Je.current)Xe=!0;else{if(!(e.lanes&n)&&!(t.flags&128))return Xe=!1,_b(e,t,n);Xe=!!(e.flags&131072)}else Xe=!1,de&&t.flags&1048576&&i0(t,fo,t.index);switch(t.lanes=0,t.tag){case 2:var r=t.type;Ha(e,t),e=t.pendingProps;var i=ns(t,Ve.current);Qr(t,n),i=Au(null,t,r,e,i,n);var a=Lu();return t.flags|=1,typeof i=="object"&&i!==null&&typeof i.render=="function"&&i.$$typeof===void 0?(t.tag=1,t.memoizedState=null,t.updateQueue=null,Ze(r)?(a=!0,uo(t)):a=!1,t.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,Ru(t),i.updater=nl,t.stateNode=i,i._reactInternals=t,pd(t,r,e,n),t=md(null,t,r,!0,a,n)):(t.tag=0,de&&a&&Nu(t),Ue(null,t,i,n),t=t.child),t;case 16:r=t.elementType;e:{switch(Ha(e,t),e=t.pendingProps,i=r._init,r=i(r._payload),t.type=r,i=t.tag=Bb(r),e=Et(r,e),i){case 0:t=hd(null,t,r,e,n);break e;case 1:t=Bf(null,t,r,e,n);break e;case 11:t=Df(null,t,r,e,n);break e;case 14:t=Ff(null,t,r,Et(r.type,e),n);break e}throw Error(R(306,r,""))}return t;case 0:return r=t.type,i=t.pendingProps,i=t.elementType===r?i:Et(r,i),hd(e,t,r,i,n);case 1:return r=t.type,i=t.pendingProps,i=t.elementType===r?i:Et(r,i),Bf(e,t,r,i,n);case 3:e:{if($0(t),e===null)throw Error(R(387));r=t.pendingProps,a=t.memoizedState,i=a.element,u0(e,t),go(t,r,null,n);var o=t.memoizedState;if(r=o.element,a.isDehydrated)if(a={element:r,isDehydrated:!1,cache:o.cache,pendingSuspenseBoundaries:o.pendingSuspenseBoundaries,transitions:o.transitions},t.updateQueue.baseState=a,t.memoizedState=a,t.flags&256){i=as(Error(R(423)),t),t=Vf(e,t,r,n,i);break e}else if(r!==i){i=as(Error(R(424)),t),t=Vf(e,t,r,n,i);break e}else for(lt=Ln(t.stateNode.containerInfo.firstChild),dt=t,de=!0,Tt=null,n=c0(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(rs(),r===i){t=vn(e,t,n);break e}Ue(e,t,r,n)}t=t.child}return t;case 5:return p0(t),e===null&&cd(t),r=t.type,i=t.pendingProps,a=e!==null?e.memoizedProps:null,o=i.children,sd(r,i)?o=null:a!==null&&sd(r,a)&&(t.flags|=32),L0(e,t),Ue(e,t,o,n),t.child;case 6:return e===null&&cd(t),null;case 13:return D0(e,t,n);case 4:return Pu(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=ss(t,null,r,n):Ue(e,t,r,n),t.child;case 11:return r=t.type,i=t.pendingProps,i=t.elementType===r?i:Et(r,i),Df(e,t,r,i,n);case 7:return Ue(e,t,t.pendingProps,n),t.child;case 8:return Ue(e,t,t.pendingProps.children,n),t.child;case 12:return Ue(e,t,t.pendingProps.children,n),t.child;case 10:e:{if(r=t.type._context,i=t.pendingProps,a=t.memoizedProps,o=i.value,se(ho,r._currentValue),r._currentValue=o,a!==null)if(At(a.value,o)){if(a.children===i.children&&!Je.current){t=vn(e,t,n);break e}}else for(a=t.child,a!==null&&(a.return=t);a!==null;){var l=a.dependencies;if(l!==null){o=a.child;for(var d=l.firstContext;d!==null;){if(d.context===r){if(a.tag===1){d=hn(-1,n&-n),d.tag=2;var c=a.updateQueue;if(c!==null){c=c.shared;var u=c.pending;u===null?d.next=d:(d.next=u.next,u.next=d),c.pending=d}}a.lanes|=n,d=a.alternate,d!==null&&(d.lanes|=n),dd(a.return,n,t),l.lanes|=n;break}d=d.next}}else if(a.tag===10)o=a.type===t.type?null:a.child;else if(a.tag===18){if(o=a.return,o===null)throw Error(R(341));o.lanes|=n,l=o.alternate,l!==null&&(l.lanes|=n),dd(o,n,t),o=a.sibling}else o=a.child;if(o!==null)o.return=a;else for(o=a;o!==null;){if(o===t){o=null;break}if(a=o.sibling,a!==null){a.return=o.return,o=a;break}o=o.return}a=o}Ue(e,t,i.children,n),t=t.child}return t;case 9:return i=t.type,r=t.pendingProps.children,Qr(t,n),i=St(i),r=r(i),t.flags|=1,Ue(e,t,r,n),t.child;case 14:return r=t.type,i=Et(r,t.pendingProps),i=Et(r.type,i),Ff(e,t,r,i,n);case 15:return M0(e,t,t.type,t.pendingProps,n);case 17:return r=t.type,i=t.pendingProps,i=t.elementType===r?i:Et(r,i),Ha(e,t),t.tag=1,Ze(r)?(e=!0,uo(t)):e=!1,Qr(t,n),P0(t,r,i),pd(t,r,i,n),md(null,t,r,!0,e,n);case 19:return F0(e,t,n);case 22:return A0(e,t,n)}throw Error(R(156,t.tag))};function nx(e,t){return zg(e,t)}function Fb(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function jt(e,t,n,r){return new Fb(e,t,n,r)}function Gu(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Bb(e){if(typeof e=="function")return Gu(e)?1:0;if(e!=null){if(e=e.$$typeof,e===pu)return 11;if(e===fu)return 14}return 2}function Bn(e,t){var n=e.alternate;return n===null?(n=jt(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&14680064,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n}function Ga(e,t,n,r,i,a){var o=2;if(r=e,typeof e=="function")Gu(e)&&(o=1);else if(typeof e=="string")o=5;else e:switch(e){case Ir:return ur(n.children,i,a,t);case uu:o=8,i|=8;break;case Ac:return e=jt(12,n,t,i|2),e.elementType=Ac,e.lanes=a,e;case Lc:return e=jt(13,n,t,i),e.elementType=Lc,e.lanes=a,e;case $c:return e=jt(19,n,t,i),e.elementType=$c,e.lanes=a,e;case pg:return il(n,i,a,t);default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case dg:o=10;break e;case ug:o=9;break e;case pu:o=11;break e;case fu:o=14;break e;case Sn:o=16,r=null;break e}throw Error(R(130,e==null?e:typeof e,""))}return t=jt(o,n,t,i),t.elementType=e,t.type=r,t.lanes=a,t}function ur(e,t,n,r){return e=jt(7,e,r,t),e.lanes=n,e}function il(e,t,n,r){return e=jt(22,e,r,t),e.elementType=pg,e.lanes=n,e.stateNode={isHidden:!1},e}function nc(e,t,n){return e=jt(6,e,null,t),e.lanes=n,e}function rc(e,t,n){return t=jt(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}function Vb(e,t,n,r,i){this.tag=t,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Ll(0),this.expirationTimes=Ll(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Ll(0),this.identifierPrefix=r,this.onRecoverableError=i,this.mutableSourceEagerHydrationData=null}function Ku(e,t,n,r,i,a,o,l,d){return e=new Vb(e,t,n,l,d),t===1?(t=1,a===!0&&(t|=8)):t=0,a=jt(3,null,null,t),e.current=a,a.stateNode=e,a.memoizedState={element:r,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},Ru(a),e}function Ub(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Or,key:r==null?null:""+r,children:e,containerInfo:t,implementation:n}}function rx(e){if(!e)return Wn;e=e._reactInternals;e:{if(Nr(e)!==e||e.tag!==1)throw Error(R(170));var t=e;do{switch(t.tag){case 3:t=t.stateNode.context;break e;case 1:if(Ze(t.type)){t=t.stateNode.__reactInternalMemoizedMergedChildContext;break e}}t=t.return}while(t!==null);throw Error(R(171))}if(e.tag===1){var n=e.type;if(Ze(n))return r0(e,n,t)}return t}function sx(e,t,n,r,i,a,o,l,d){return e=Ku(n,r,!0,e,i,a,o,l,d),e.context=rx(null),n=e.current,r=He(),i=Fn(n),a=hn(r,i),a.callback=t??null,$n(n,a,i),e.current.lanes=i,Hi(e,i,r),et(e,r),e}function al(e,t,n,r){var i=t.current,a=He(),o=Fn(i);return n=rx(n),t.context===null?t.context=n:t.pendingContext=n,t=hn(a,o),t.payload={element:e},r=r===void 0?null:r,r!==null&&(t.callback=r),e=$n(i,t,o),e!==null&&(Mt(e,i,o,a),Ba(e,i,o)),o}function No(e){if(e=e.current,!e.child)return null;switch(e.child.tag){case 5:return e.child.stateNode;default:return e.child.stateNode}}function Jf(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function Yu(e,t){Jf(e,t),(e=e.alternate)&&Jf(e,t)}function Hb(){return null}var ix=typeof reportError=="function"?reportError:function(e){console.error(e)};function Qu(e){this._internalRoot=e}ol.prototype.render=Qu.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(R(409));al(e,t,null,null)};ol.prototype.unmount=Qu.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;yr(function(){al(null,e,null,null)}),t[gn]=null}};function ol(e){this._internalRoot=e}ol.prototype.unstable_scheduleHydration=function(e){if(e){var t=Ag();e={blockedOn:null,target:e,priority:t};for(var n=0;n<Cn.length&&t!==0&&t<Cn[n].priority;n++);Cn.splice(n,0,e),n===0&&$g(e)}};function Xu(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function ll(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}function Zf(){}function qb(e,t,n,r,i){if(i){if(typeof r=="function"){var a=r;r=function(){var c=No(o);a.call(c)}}var o=sx(t,r,e,0,null,!1,!1,"",Zf);return e._reactRootContainer=o,e[gn]=o.current,yi(e.nodeType===8?e.parentNode:e),yr(),o}for(;i=e.lastChild;)e.removeChild(i);if(typeof r=="function"){var l=r;r=function(){var c=No(d);l.call(c)}}var d=Ku(e,0,!1,null,null,!1,!1,"",Zf);return e._reactRootContainer=d,e[gn]=d.current,yi(e.nodeType===8?e.parentNode:e),yr(function(){al(t,d,n,r)}),d}function cl(e,t,n,r,i){var a=n._reactRootContainer;if(a){var o=a;if(typeof i=="function"){var l=i;i=function(){var d=No(o);l.call(d)}}al(t,o,e,i)}else o=qb(n,t,e,i,r);return No(o)}Ig=function(e){switch(e.tag){case 3:var t=e.stateNode;if(t.current.memoizedState.isDehydrated){var n=Ys(t.pendingLanes);n!==0&&(gu(t,n|1),et(t,ye()),!(J&6)&&(os=ye()+500,Qn()))}break;case 13:yr(function(){var r=xn(e,1);if(r!==null){var i=He();Mt(r,e,1,i)}}),Yu(e,1)}};xu=function(e){if(e.tag===13){var t=xn(e,134217728);if(t!==null){var n=He();Mt(t,e,134217728,n)}Yu(e,134217728)}};Mg=function(e){if(e.tag===13){var t=Fn(e),n=xn(e,t);if(n!==null){var r=He();Mt(n,e,t,r)}Yu(e,t)}};Ag=function(){return te};Lg=function(e,t){var n=te;try{return te=e,t()}finally{te=n}};Kc=function(e,t,n){switch(t){case"input":if(Bc(e,n),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+t)+'][type="radio"]'),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var i=Zo(r);if(!i)throw Error(R(90));hg(r),Bc(r,i)}}}break;case"textarea":gg(e,n);break;case"select":t=n.value,t!=null&&Wr(e,!!n.multiple,t,!1)}};jg=Hu;Ng=yr;var Wb={usingClientEntryPoint:!1,Events:[Wi,$r,Zo,wg,kg,Hu]},As={findFiberByHostInstance:rr,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},Gb={bundleType:As.bundleType,version:As.version,rendererPackageName:As.rendererPackageName,rendererConfig:As.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:bn.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=Cg(e),e===null?null:e.stateNode},findFiberByHostInstance:As.findFiberByHostInstance||Hb,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var za=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!za.isDisabled&&za.supportsFiber)try{Yo=za.inject(Gb),Yt=za}catch{}}ft.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Wb;ft.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Xu(t))throw Error(R(200));return Ub(e,t,null,n)};ft.createRoot=function(e,t){if(!Xu(e))throw Error(R(299));var n=!1,r="",i=ix;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onRecoverableError!==void 0&&(i=t.onRecoverableError)),t=Ku(e,1,!1,null,null,n,!1,r,i),e[gn]=t.current,yi(e.nodeType===8?e.parentNode:e),new Qu(t)};ft.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(R(188)):(e=Object.keys(e).join(","),Error(R(268,e)));return e=Cg(t),e=e===null?null:e.stateNode,e};ft.flushSync=function(e){return yr(e)};ft.hydrate=function(e,t,n){if(!ll(t))throw Error(R(200));return cl(null,e,t,!0,n)};ft.hydrateRoot=function(e,t,n){if(!Xu(e))throw Error(R(405));var r=n!=null&&n.hydratedSources||null,i=!1,a="",o=ix;if(n!=null&&(n.unstable_strictMode===!0&&(i=!0),n.identifierPrefix!==void 0&&(a=n.identifierPrefix),n.onRecoverableError!==void 0&&(o=n.onRecoverableError)),t=sx(t,null,e,1,n??null,i,!1,a,o),e[gn]=t.current,yi(e),r)for(e=0;e<r.length;e++)n=r[e],i=n._getVersion,i=i(n._source),t.mutableSourceEagerHydrationData==null?t.mutableSourceEagerHydrationData=[n,i]:t.mutableSourceEagerHydrationData.push(n,i);return new ol(t)};ft.render=function(e,t,n){if(!ll(t))throw Error(R(200));return cl(null,e,t,!1,n)};ft.unmountComponentAtNode=function(e){if(!ll(e))throw Error(R(40));return e._reactRootContainer?(yr(function(){cl(null,null,e,!1,function(){e._reactRootContainer=null,e[gn]=null})}),!0):!1};ft.unstable_batchedUpdates=Hu;ft.unstable_renderSubtreeIntoContainer=function(e,t,n,r){if(!ll(n))throw Error(R(200));if(e==null||e._reactInternals===void 0)throw Error(R(38));return cl(e,t,n,!1,r)};ft.version="18.3.1-next-f1338f8080-20240426";function ax(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(ax)}catch(e){console.error(e)}}ax(),ag.exports=ft;var Ki=ag.exports;const Kb=ru(Ki),Yb=Km({__proto__:null,default:Kb},[Ki]);var ox,eh=Ki;ox=eh.createRoot,eh.hydrateRoot;/**
 * @remix-run/router v1.19.2
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function Ei(){return Ei=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)Object.prototype.hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},Ei.apply(this,arguments)}var Rn;(function(e){e.Pop="POP",e.Push="PUSH",e.Replace="REPLACE"})(Rn||(Rn={}));const th="popstate";function Qb(e){e===void 0&&(e={});function t(i,a){let{pathname:o="/",search:l="",hash:d=""}=Sr(i.location.hash.substr(1));return!o.startsWith("/")&&!o.startsWith(".")&&(o="/"+o),Cd("",{pathname:o,search:l,hash:d},a.state&&a.state.usr||null,a.state&&a.state.key||"default")}function n(i,a){let o=i.document.querySelector("base"),l="";if(o&&o.getAttribute("href")){let d=i.location.href,c=d.indexOf("#");l=c===-1?d:d.slice(0,c)}return l+"#"+(typeof a=="string"?a:lx(a))}function r(i,a){Ju(i.pathname.charAt(0)==="/","relative pathnames are not supported in hash history.push("+JSON.stringify(a)+")")}return Jb(t,n,r,e)}function ke(e,t){if(e===!1||e===null||typeof e>"u")throw new Error(t)}function Ju(e,t){if(!e){typeof console<"u"&&console.warn(t);try{throw new Error(t)}catch{}}}function Xb(){return Math.random().toString(36).substr(2,8)}function nh(e,t){return{usr:e.state,key:e.key,idx:t}}function Cd(e,t,n,r){return n===void 0&&(n=null),Ei({pathname:typeof e=="string"?e:e.pathname,search:"",hash:""},typeof t=="string"?Sr(t):t,{state:n,key:t&&t.key||r||Xb()})}function lx(e){let{pathname:t="/",search:n="",hash:r=""}=e;return n&&n!=="?"&&(t+=n.charAt(0)==="?"?n:"?"+n),r&&r!=="#"&&(t+=r.charAt(0)==="#"?r:"#"+r),t}function Sr(e){let t={};if(e){let n=e.indexOf("#");n>=0&&(t.hash=e.substr(n),e=e.substr(0,n));let r=e.indexOf("?");r>=0&&(t.search=e.substr(r),e=e.substr(0,r)),e&&(t.pathname=e)}return t}function Jb(e,t,n,r){r===void 0&&(r={});let{window:i=document.defaultView,v5Compat:a=!1}=r,o=i.history,l=Rn.Pop,d=null,c=u();c==null&&(c=0,o.replaceState(Ei({},o.state,{idx:c}),""));function u(){return(o.state||{idx:null}).idx}function p(){l=Rn.Pop;let b=u(),m=b==null?null:b-c;c=b,d&&d({action:l,location:y.location,delta:m})}function h(b,m){l=Rn.Push;let v=Cd(y.location,b,m);n&&n(v,b),c=u()+1;let f=nh(v,c),k=y.createHref(v);try{o.pushState(f,"",k)}catch(j){if(j instanceof DOMException&&j.name==="DataCloneError")throw j;i.location.assign(k)}a&&d&&d({action:l,location:y.location,delta:1})}function w(b,m){l=Rn.Replace;let v=Cd(y.location,b,m);n&&n(v,b),c=u();let f=nh(v,c),k=y.createHref(v);o.replaceState(f,"",k),a&&d&&d({action:l,location:y.location,delta:0})}function g(b){let m=i.location.origin!=="null"?i.location.origin:i.location.href,v=typeof b=="string"?b:lx(b);return v=v.replace(/ $/,"%20"),ke(m,"No window.location.(origin|href) available to create URL for href: "+v),new URL(v,m)}let y={get action(){return l},get location(){return e(i,o)},listen(b){if(d)throw new Error("A history only accepts one active listener");return i.addEventListener(th,p),d=b,()=>{i.removeEventListener(th,p),d=null}},createHref(b){return t(i,b)},createURL:g,encodeLocation(b){let m=g(b);return{pathname:m.pathname,search:m.search,hash:m.hash}},push:h,replace:w,go(b){return o.go(b)}};return y}var rh;(function(e){e.data="data",e.deferred="deferred",e.redirect="redirect",e.error="error"})(rh||(rh={}));function Zb(e,t,n){return n===void 0&&(n="/"),e2(e,t,n)}function e2(e,t,n,r){let i=typeof t=="string"?Sr(t):t,a=ux(i.pathname||"/",n);if(a==null)return null;let o=cx(e);t2(o);let l=null;for(let d=0;l==null&&d<o.length;++d){let c=f2(a);l=d2(o[d],c)}return l}function cx(e,t,n,r){t===void 0&&(t=[]),n===void 0&&(n=[]),r===void 0&&(r="");let i=(a,o,l)=>{let d={relativePath:l===void 0?a.path||"":l,caseSensitive:a.caseSensitive===!0,childrenIndex:o,route:a};d.relativePath.startsWith("/")&&(ke(d.relativePath.startsWith(r),'Absolute route path "'+d.relativePath+'" nested under path '+('"'+r+'" is not valid. An absolute child route path ')+"must start with the combined path of all its parent routes."),d.relativePath=d.relativePath.slice(r.length));let c=pr([r,d.relativePath]),u=n.concat(d);a.children&&a.children.length>0&&(ke(a.index!==!0,"Index routes must not have child routes. Please remove "+('all child routes from route path "'+c+'".')),cx(a.children,t,u,c)),!(a.path==null&&!a.index)&&t.push({path:c,score:l2(c,a.index),routesMeta:u})};return e.forEach((a,o)=>{var l;if(a.path===""||!((l=a.path)!=null&&l.includes("?")))i(a,o);else for(let d of dx(a.path))i(a,o,d)}),t}function dx(e){let t=e.split("/");if(t.length===0)return[];let[n,...r]=t,i=n.endsWith("?"),a=n.replace(/\?$/,"");if(r.length===0)return i?[a,""]:[a];let o=dx(r.join("/")),l=[];return l.push(...o.map(d=>d===""?a:[a,d].join("/"))),i&&l.push(...o),l.map(d=>e.startsWith("/")&&d===""?"/":d)}function t2(e){e.sort((t,n)=>t.score!==n.score?n.score-t.score:c2(t.routesMeta.map(r=>r.childrenIndex),n.routesMeta.map(r=>r.childrenIndex)))}const n2=/^:[\w-]+$/,r2=3,s2=2,i2=1,a2=10,o2=-2,sh=e=>e==="*";function l2(e,t){let n=e.split("/"),r=n.length;return n.some(sh)&&(r+=o2),t&&(r+=s2),n.filter(i=>!sh(i)).reduce((i,a)=>i+(n2.test(a)?r2:a===""?i2:a2),r)}function c2(e,t){return e.length===t.length&&e.slice(0,-1).every((r,i)=>r===t[i])?e[e.length-1]-t[t.length-1]:0}function d2(e,t,n){let{routesMeta:r}=e,i={},a="/",o=[];for(let l=0;l<r.length;++l){let d=r[l],c=l===r.length-1,u=a==="/"?t:t.slice(a.length)||"/",p=u2({path:d.relativePath,caseSensitive:d.caseSensitive,end:c},u),h=d.route;if(!p)return null;Object.assign(i,p.params),o.push({params:i,pathname:pr([a,p.pathname]),pathnameBase:x2(pr([a,p.pathnameBase])),route:h}),p.pathnameBase!=="/"&&(a=pr([a,p.pathnameBase]))}return o}function u2(e,t){typeof e=="string"&&(e={path:e,caseSensitive:!1,end:!0});let[n,r]=p2(e.path,e.caseSensitive,e.end),i=t.match(n);if(!i)return null;let a=i[0],o=a.replace(/(.)\/+$/,"$1"),l=i.slice(1);return{params:r.reduce((c,u,p)=>{let{paramName:h,isOptional:w}=u;if(h==="*"){let y=l[p]||"";o=a.slice(0,a.length-y.length).replace(/(.)\/+$/,"$1")}const g=l[p];return w&&!g?c[h]=void 0:c[h]=(g||"").replace(/%2F/g,"/"),c},{}),pathname:a,pathnameBase:o,pattern:e}}function p2(e,t,n){t===void 0&&(t=!1),n===void 0&&(n=!0),Ju(e==="*"||!e.endsWith("*")||e.endsWith("/*"),'Route path "'+e+'" will be treated as if it were '+('"'+e.replace(/\*$/,"/*")+'" because the `*` character must ')+"always follow a `/` in the pattern. To get rid of this warning, "+('please change the route path to "'+e.replace(/\*$/,"/*")+'".'));let r=[],i="^"+e.replace(/\/*\*?$/,"").replace(/^\/*/,"/").replace(/[\\.*+^${}|()[\]]/g,"\\$&").replace(/\/:([\w-]+)(\?)?/g,(o,l,d)=>(r.push({paramName:l,isOptional:d!=null}),d?"/?([^\\/]+)?":"/([^\\/]+)"));return e.endsWith("*")?(r.push({paramName:"*"}),i+=e==="*"||e==="/*"?"(.*)$":"(?:\\/(.+)|\\/*)$"):n?i+="\\/*$":e!==""&&e!=="/"&&(i+="(?:(?=\\/|$))"),[new RegExp(i,t?void 0:"i"),r]}function f2(e){try{return e.split("/").map(t=>decodeURIComponent(t).replace(/\//g,"%2F")).join("/")}catch(t){return Ju(!1,'The URL path "'+e+'" could not be decoded because it is is a malformed URL segment. This is probably due to a bad percent '+("encoding ("+t+").")),e}}function ux(e,t){if(t==="/")return e;if(!e.toLowerCase().startsWith(t.toLowerCase()))return null;let n=t.endsWith("/")?t.length-1:t.length,r=e.charAt(n);return r&&r!=="/"?null:e.slice(n)||"/"}function h2(e,t){t===void 0&&(t="/");let{pathname:n,search:r="",hash:i=""}=typeof e=="string"?Sr(e):e;return{pathname:n?n.startsWith("/")?n:m2(n,t):t,search:v2(r),hash:y2(i)}}function m2(e,t){let n=t.replace(/\/+$/,"").split("/");return e.split("/").forEach(i=>{i===".."?n.length>1&&n.pop():i!=="."&&n.push(i)}),n.length>1?n.join("/"):"/"}function sc(e,t,n,r){return"Cannot include a '"+e+"' character in a manually specified "+("`to."+t+"` field ["+JSON.stringify(r)+"].  Please separate it out to the ")+("`to."+n+"` field. Alternatively you may provide the full path as ")+'a string in <Link to="..."> and the router will parse it for you.'}function g2(e){return e.filter((t,n)=>n===0||t.route.path&&t.route.path.length>0)}function px(e,t){let n=g2(e);return t?n.map((r,i)=>i===n.length-1?r.pathname:r.pathnameBase):n.map(r=>r.pathnameBase)}function fx(e,t,n,r){r===void 0&&(r=!1);let i;typeof e=="string"?i=Sr(e):(i=Ei({},e),ke(!i.pathname||!i.pathname.includes("?"),sc("?","pathname","search",i)),ke(!i.pathname||!i.pathname.includes("#"),sc("#","pathname","hash",i)),ke(!i.search||!i.search.includes("#"),sc("#","search","hash",i)));let a=e===""||i.pathname==="",o=a?"/":i.pathname,l;if(o==null)l=n;else{let p=t.length-1;if(!r&&o.startsWith("..")){let h=o.split("/");for(;h[0]==="..";)h.shift(),p-=1;i.pathname=h.join("/")}l=p>=0?t[p]:"/"}let d=h2(i,l),c=o&&o!=="/"&&o.endsWith("/"),u=(a||o===".")&&n.endsWith("/");return!d.pathname.endsWith("/")&&(c||u)&&(d.pathname+="/"),d}const pr=e=>e.join("/").replace(/\/\/+/g,"/"),x2=e=>e.replace(/\/+$/,"").replace(/^\/*/,"/"),v2=e=>!e||e==="?"?"":e.startsWith("?")?e:"?"+e,y2=e=>!e||e==="#"?"":e.startsWith("#")?e:"#"+e;function b2(e){return e!=null&&typeof e.status=="number"&&typeof e.statusText=="string"&&typeof e.internal=="boolean"&&"data"in e}const hx=["post","put","patch","delete"];new Set(hx);const w2=["get",...hx];new Set(w2);/**
 * React Router v6.26.2
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function zi(){return zi=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)Object.prototype.hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},zi.apply(this,arguments)}const Zu=x.createContext(null),k2=x.createContext(null),Yi=x.createContext(null),dl=x.createContext(null),wn=x.createContext({outlet:null,matches:[],isDataRoute:!1}),mx=x.createContext(null);function Qi(){return x.useContext(dl)!=null}function ys(){return Qi()||ke(!1),x.useContext(dl).location}function gx(e){x.useContext(Yi).static||x.useLayoutEffect(e)}function ee(){let{isDataRoute:e}=x.useContext(wn);return e?$2():j2()}function j2(){Qi()||ke(!1);let e=x.useContext(Zu),{basename:t,future:n,navigator:r}=x.useContext(Yi),{matches:i}=x.useContext(wn),{pathname:a}=ys(),o=JSON.stringify(px(i,n.v7_relativeSplatPath)),l=x.useRef(!1);return gx(()=>{l.current=!0}),x.useCallback(function(c,u){if(u===void 0&&(u={}),!l.current)return;if(typeof c=="number"){r.go(c);return}let p=fx(c,JSON.parse(o),a,u.relative==="path");e==null&&t!=="/"&&(p.pathname=p.pathname==="/"?t:pr([t,p.pathname])),(u.replace?r.replace:r.push)(p,u.state,u)},[t,r,o,a,e])}const N2=x.createContext(null);function S2(e){let t=x.useContext(wn).outlet;return t&&x.createElement(N2.Provider,{value:e},t)}function _2(){let{matches:e}=x.useContext(wn),t=e[e.length-1];return t?t.params:{}}function C2(e,t){return E2(e,t)}function E2(e,t,n,r){Qi()||ke(!1);let{navigator:i}=x.useContext(Yi),{matches:a}=x.useContext(wn),o=a[a.length-1],l=o?o.params:{};o&&o.pathname;let d=o?o.pathnameBase:"/";o&&o.route;let c=ys(),u;if(t){var p;let b=typeof t=="string"?Sr(t):t;d==="/"||(p=b.pathname)!=null&&p.startsWith(d)||ke(!1),u=b}else u=c;let h=u.pathname||"/",w=h;if(d!=="/"){let b=d.replace(/^\//,"").split("/");w="/"+h.replace(/^\//,"").split("/").slice(b.length).join("/")}let g=Zb(e,{pathname:w}),y=O2(g&&g.map(b=>Object.assign({},b,{params:Object.assign({},l,b.params),pathname:pr([d,i.encodeLocation?i.encodeLocation(b.pathname).pathname:b.pathname]),pathnameBase:b.pathnameBase==="/"?d:pr([d,i.encodeLocation?i.encodeLocation(b.pathnameBase).pathname:b.pathnameBase])})),a,n,r);return t&&y?x.createElement(dl.Provider,{value:{location:zi({pathname:"/",search:"",hash:"",state:null,key:"default"},u),navigationType:Rn.Pop}},y):y}function z2(){let e=L2(),t=b2(e)?e.status+" "+e.statusText:e instanceof Error?e.message:JSON.stringify(e),n=e instanceof Error?e.stack:null,i={padding:"0.5rem",backgroundColor:"rgba(200,200,200, 0.5)"};return x.createElement(x.Fragment,null,x.createElement("h2",null,"Unexpected Application Error!"),x.createElement("h3",{style:{fontStyle:"italic"}},t),n?x.createElement("pre",{style:i},n):null,null)}const T2=x.createElement(z2,null);class R2 extends x.Component{constructor(t){super(t),this.state={location:t.location,revalidation:t.revalidation,error:t.error}}static getDerivedStateFromError(t){return{error:t}}static getDerivedStateFromProps(t,n){return n.location!==t.location||n.revalidation!=="idle"&&t.revalidation==="idle"?{error:t.error,location:t.location,revalidation:t.revalidation}:{error:t.error!==void 0?t.error:n.error,location:n.location,revalidation:t.revalidation||n.revalidation}}componentDidCatch(t,n){console.error("React Router caught the following error during render",t,n)}render(){return this.state.error!==void 0?x.createElement(wn.Provider,{value:this.props.routeContext},x.createElement(mx.Provider,{value:this.state.error,children:this.props.component})):this.props.children}}function P2(e){let{routeContext:t,match:n,children:r}=e,i=x.useContext(Zu);return i&&i.static&&i.staticContext&&(n.route.errorElement||n.route.ErrorBoundary)&&(i.staticContext._deepestRenderedBoundaryId=n.route.id),x.createElement(wn.Provider,{value:t},r)}function O2(e,t,n,r){var i;if(t===void 0&&(t=[]),n===void 0&&(n=null),r===void 0&&(r=null),e==null){var a;if(!n)return null;if(n.errors)e=n.matches;else if((a=r)!=null&&a.v7_partialHydration&&t.length===0&&!n.initialized&&n.matches.length>0)e=n.matches;else return null}let o=e,l=(i=n)==null?void 0:i.errors;if(l!=null){let u=o.findIndex(p=>p.route.id&&(l==null?void 0:l[p.route.id])!==void 0);u>=0||ke(!1),o=o.slice(0,Math.min(o.length,u+1))}let d=!1,c=-1;if(n&&r&&r.v7_partialHydration)for(let u=0;u<o.length;u++){let p=o[u];if((p.route.HydrateFallback||p.route.hydrateFallbackElement)&&(c=u),p.route.id){let{loaderData:h,errors:w}=n,g=p.route.loader&&h[p.route.id]===void 0&&(!w||w[p.route.id]===void 0);if(p.route.lazy||g){d=!0,c>=0?o=o.slice(0,c+1):o=[o[0]];break}}}return o.reduceRight((u,p,h)=>{let w,g=!1,y=null,b=null;n&&(w=l&&p.route.id?l[p.route.id]:void 0,y=p.route.errorElement||T2,d&&(c<0&&h===0?(D2("route-fallback"),g=!0,b=null):c===h&&(g=!0,b=p.route.hydrateFallbackElement||null)));let m=t.concat(o.slice(0,h+1)),v=()=>{let f;return w?f=y:g?f=b:p.route.Component?f=x.createElement(p.route.Component,null):p.route.element?f=p.route.element:f=u,x.createElement(P2,{match:p,routeContext:{outlet:u,matches:m,isDataRoute:n!=null},children:f})};return n&&(p.route.ErrorBoundary||p.route.errorElement||h===0)?x.createElement(R2,{location:n.location,revalidation:n.revalidation,component:y,error:w,children:v(),routeContext:{outlet:null,matches:m,isDataRoute:!0}}):v()},null)}var xx=function(e){return e.UseBlocker="useBlocker",e.UseRevalidator="useRevalidator",e.UseNavigateStable="useNavigate",e}(xx||{}),vx=function(e){return e.UseBlocker="useBlocker",e.UseLoaderData="useLoaderData",e.UseActionData="useActionData",e.UseRouteError="useRouteError",e.UseNavigation="useNavigation",e.UseRouteLoaderData="useRouteLoaderData",e.UseMatches="useMatches",e.UseRevalidator="useRevalidator",e.UseNavigateStable="useNavigate",e.UseRouteId="useRouteId",e}(vx||{});function I2(e){let t=x.useContext(Zu);return t||ke(!1),t}function M2(e){let t=x.useContext(k2);return t||ke(!1),t}function A2(e){let t=x.useContext(wn);return t||ke(!1),t}function yx(e){let t=A2(),n=t.matches[t.matches.length-1];return n.route.id||ke(!1),n.route.id}function L2(){var e;let t=x.useContext(mx),n=M2(),r=yx();return t!==void 0?t:(e=n.errors)==null?void 0:e[r]}function $2(){let{router:e}=I2(xx.UseNavigateStable),t=yx(vx.UseNavigateStable),n=x.useRef(!1);return gx(()=>{n.current=!0}),x.useCallback(function(i,a){a===void 0&&(a={}),n.current&&(typeof i=="number"?e.navigate(i):e.navigate(i,zi({fromRouteId:t},a)))},[e,t])}const ih={};function D2(e,t,n){ih[e]||(ih[e]=!0)}function Ed(e){let{to:t,replace:n,state:r,relative:i}=e;Qi()||ke(!1);let{future:a,static:o}=x.useContext(Yi),{matches:l}=x.useContext(wn),{pathname:d}=ys(),c=ee(),u=fx(t,px(l,a.v7_relativeSplatPath),d,i==="path"),p=JSON.stringify(u);return x.useEffect(()=>c(JSON.parse(p),{replace:n,state:r,relative:i}),[c,p,i,n,r]),null}function ep(e){return S2(e.context)}function W(e){ke(!1)}function F2(e){let{basename:t="/",children:n=null,location:r,navigationType:i=Rn.Pop,navigator:a,static:o=!1,future:l}=e;Qi()&&ke(!1);let d=t.replace(/^\/*/,"/"),c=x.useMemo(()=>({basename:d,navigator:a,static:o,future:zi({v7_relativeSplatPath:!1},l)}),[d,l,a,o]);typeof r=="string"&&(r=Sr(r));let{pathname:u="/",search:p="",hash:h="",state:w=null,key:g="default"}=r,y=x.useMemo(()=>{let b=ux(u,d);return b==null?null:{location:{pathname:b,search:p,hash:h,state:w,key:g},navigationType:i}},[d,u,p,h,w,g,i]);return y==null?null:x.createElement(Yi.Provider,{value:c},x.createElement(dl.Provider,{children:n,value:y}))}function B2(e){let{children:t,location:n}=e;return C2(zd(t),n)}new Promise(()=>{});function zd(e,t){t===void 0&&(t=[]);let n=[];return x.Children.forEach(e,(r,i)=>{if(!x.isValidElement(r))return;let a=[...t,i];if(r.type===x.Fragment){n.push.apply(n,zd(r.props.children,a));return}r.type!==W&&ke(!1),!r.props.index||!r.props.children||ke(!1);let o={id:r.props.id||a.join("-"),caseSensitive:r.props.caseSensitive,element:r.props.element,Component:r.props.Component,index:r.props.index,path:r.props.path,loader:r.props.loader,action:r.props.action,errorElement:r.props.errorElement,ErrorBoundary:r.props.ErrorBoundary,hasErrorBoundary:r.props.ErrorBoundary!=null||r.props.errorElement!=null,shouldRevalidate:r.props.shouldRevalidate,handle:r.props.handle,lazy:r.props.lazy};r.props.children&&(o.children=zd(r.props.children,a)),n.push(o)}),n}/**
 * React Router DOM v6.26.2
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function Td(e){return e===void 0&&(e=""),new URLSearchParams(typeof e=="string"||Array.isArray(e)||e instanceof URLSearchParams?e:Object.keys(e).reduce((t,n)=>{let r=e[n];return t.concat(Array.isArray(r)?r.map(i=>[n,i]):[[n,r]])},[]))}function V2(e,t){let n=Td(e);return t&&t.forEach((r,i)=>{n.has(i)||t.getAll(i).forEach(a=>{n.append(i,a)})}),n}const U2="6";try{window.__reactRouterVersion=U2}catch{}const H2="startTransition",ah=Lv[H2];function q2(e){let{basename:t,children:n,future:r,window:i}=e,a=x.useRef();a.current==null&&(a.current=Qb({window:i,v5Compat:!0}));let o=a.current,[l,d]=x.useState({action:o.action,location:o.location}),{v7_startTransition:c}=r||{},u=x.useCallback(p=>{c&&ah?ah(()=>d(p)):d(p)},[d,c]);return x.useLayoutEffect(()=>o.listen(u),[o,u]),x.createElement(F2,{basename:t,children:n,location:l.location,navigationType:l.action,navigator:o,future:r})}var oh;(function(e){e.UseScrollRestoration="useScrollRestoration",e.UseSubmit="useSubmit",e.UseSubmitFetcher="useSubmitFetcher",e.UseFetcher="useFetcher",e.useViewTransitionState="useViewTransitionState"})(oh||(oh={}));var lh;(function(e){e.UseFetcher="useFetcher",e.UseFetchers="useFetchers",e.UseScrollRestoration="useScrollRestoration"})(lh||(lh={}));function tp(e){let t=x.useRef(Td(e)),n=x.useRef(!1),r=ys(),i=x.useMemo(()=>V2(r.search,n.current?null:t.current),[r.search]),a=ee(),o=x.useCallback((l,d)=>{const c=Td(typeof l=="function"?l(i):l);n.current=!0,a("?"+c,d)},[a,i]);return[i,o]}/**
 * @license lucide-react v1.25.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bx=(...e)=>e.filter((t,n,r)=>!!t&&t.trim()!==""&&r.indexOf(t)===n).join(" ").trim();/**
 * @license lucide-react v1.25.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const W2=e=>e.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase();/**
 * @license lucide-react v1.25.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const G2=e=>e.replace(/^([A-Z])|[\s-_]+(\w)/g,(t,n,r)=>r?r.toUpperCase():n.toLowerCase());/**
 * @license lucide-react v1.25.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ch=e=>{const t=G2(e);return t.charAt(0).toUpperCase()+t.slice(1)};/**
 * @license lucide-react v1.25.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var ic={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v1.25.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const K2=e=>{for(const t in e)if(t.startsWith("aria-")||t==="role"||t==="title")return!0;return!1},Y2=x.createContext({}),Q2=()=>x.useContext(Y2),X2=x.forwardRef(({color:e,size:t,strokeWidth:n,absoluteStrokeWidth:r,className:i="",children:a,iconNode:o,...l},d)=>{const{size:c=24,strokeWidth:u=2,absoluteStrokeWidth:p=!1,color:h="currentColor",className:w=""}=Q2()??{},g=r??p?Number(n??u)*24/Number(t??c):n??u;return x.createElement("svg",{ref:d,...ic,width:t??c??ic.width,height:t??c??ic.height,stroke:e??h,strokeWidth:g,className:bx("lucide",w,i),...!a&&!K2(l)&&{"aria-hidden":"true"},...l},[...o.map(([y,b])=>x.createElement(y,b)),...Array.isArray(a)?a:[a]])});/**
 * @license lucide-react v1.25.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const P=(e,t)=>{const n=x.forwardRef(({className:r,...i},a)=>x.createElement(X2,{ref:a,iconNode:t,className:bx(`lucide-${W2(ch(e))}`,`lucide-${e}`,r),...i}));return n.displayName=ch(e),n};/**
 * @license lucide-react v1.25.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const J2=[["circle",{cx:"16",cy:"4",r:"1",key:"1grugj"}],["path",{d:"m18 19 1-7-6 1",key:"r0i19z"}],["path",{d:"m5 8 3-3 5.5 3-2.36 3.5",key:"9ptxx2"}],["path",{d:"M4.24 14.5a5 5 0 0 0 6.88 6",key:"10kmtu"}],["path",{d:"M13.76 17.5a5 5 0 0 0-6.88-6",key:"2qq6rc"}]],Z2=P("accessibility",J2);/**
 * @license lucide-react v1.25.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ew=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]],tw=P("arrow-right",ew);/**
 * @license lucide-react v1.25.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nw=[["path",{d:"M7 7h10v10",key:"1tivn9"}],["path",{d:"M7 17 17 7",key:"1vkiza"}]],rw=P("arrow-up-right",nw);/**
 * @license lucide-react v1.25.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sw=[["path",{d:"m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526",key:"1yiouv"}],["circle",{cx:"12",cy:"8",r:"6",key:"1vp47v"}]],ul=P("award",sw);/**
 * @license lucide-react v1.25.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const iw=[["path",{d:"M10 16c.5.3 1.2.5 2 .5s1.5-.2 2-.5",key:"1u7htd"}],["path",{d:"M15 12h.01",key:"1k8ypt"}],["path",{d:"M19.38 6.813A9 9 0 0 1 20.8 10.2a2 2 0 0 1 0 3.6 9 9 0 0 1-17.6 0 2 2 0 0 1 0-3.6A9 9 0 0 1 12 3c2 0 3.5 1.1 3.5 2.5s-.9 2.5-2 2.5c-.8 0-1.5-.4-1.5-1",key:"11xh7x"}],["path",{d:"M9 12h.01",key:"157uk2"}]],aw=P("baby",iw);/**
 * @license lucide-react v1.25.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ow=[["path",{d:"m11 7-3 5h4l-3 5",key:"b4a64w"}],["path",{d:"M14.856 6H16a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2.935",key:"lre1cr"}],["path",{d:"M22 14v-4",key:"14q9d5"}],["path",{d:"M5.14 18H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h2.936",key:"13q5k0"}]],lw=P("battery-charging",ow);/**
 * @license lucide-react v1.25.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cw=[["path",{d:"M10.268 21a2 2 0 0 0 3.464 0",key:"vwvbt9"}],["path",{d:"M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326",key:"11g9vi"}]],Gn=P("bell",cw);/**
 * @license lucide-react v1.25.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dw=[["path",{d:"M12 7v14",key:"1akyts"}],["path",{d:"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z",key:"ruj8y"}]],uw=P("book-open",dw);/**
 * @license lucide-react v1.25.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pw=[["path",{d:"M12 8V4H8",key:"hb8ula"}],["rect",{width:"16",height:"12",x:"4",y:"8",rx:"2",key:"enze0r"}],["path",{d:"M2 14h2",key:"vft8re"}],["path",{d:"M20 14h2",key:"4cs60a"}],["path",{d:"M15 13v2",key:"1xurst"}],["path",{d:"M9 13v2",key:"rq6x2g"}]],ac=P("bot",pw);/**
 * @license lucide-react v1.25.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fw=[["path",{d:"M10 12h4",key:"a56b0p"}],["path",{d:"M10 8h4",key:"1sr2af"}],["path",{d:"M14 21v-3a2 2 0 0 0-4 0v3",key:"1rgiei"}],["path",{d:"M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2",key:"secmi2"}],["path",{d:"M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16",key:"16ra0t"}]],Ti=P("building-2",fw);/**
 * @license lucide-react v1.25.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hw=[["path",{d:"M8 2v4",key:"1cmpym"}],["path",{d:"M16 2v4",key:"4m81vk"}],["rect",{width:"18",height:"18",x:"3",y:"4",rx:"2",key:"1hopcy"}],["path",{d:"M3 10h18",key:"8toen8"}],["path",{d:"m9 16 2 2 4-4",key:"19s6y9"}]],np=P("calendar-check",hw);/**
 * @license lucide-react v1.25.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mw=[["path",{d:"M8 2v4",key:"1cmpym"}],["path",{d:"M16 2v4",key:"4m81vk"}],["rect",{width:"18",height:"18",x:"3",y:"4",rx:"2",key:"1hopcy"}],["path",{d:"M3 10h18",key:"8toen8"}],["path",{d:"M8 14h.01",key:"6423bh"}],["path",{d:"M12 14h.01",key:"1etili"}],["path",{d:"M16 14h.01",key:"1gbofw"}],["path",{d:"M8 18h.01",key:"lrp35t"}],["path",{d:"M12 18h.01",key:"mhygvu"}],["path",{d:"M16 18h.01",key:"kzsmim"}]],wx=P("calendar-days",mw);/**
 * @license lucide-react v1.25.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gw=[["path",{d:"M8 2v4",key:"1cmpym"}],["path",{d:"M16 2v4",key:"4m81vk"}],["rect",{width:"18",height:"18",x:"3",y:"4",rx:"2",key:"1hopcy"}],["path",{d:"M3 10h18",key:"8toen8"}]],Gt=P("calendar",gw);/**
 * @license lucide-react v1.25.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xw=[["path",{d:"M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z",key:"18u6gg"}],["circle",{cx:"12",cy:"13",r:"3",key:"1vg3eu"}]],Ri=P("camera",xw);/**
 * @license lucide-react v1.25.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vw=[["path",{d:"M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2",key:"5owen"}],["circle",{cx:"7",cy:"17",r:"2",key:"u2ysq9"}],["path",{d:"M9 17h6",key:"r8uit2"}],["circle",{cx:"17",cy:"17",r:"2",key:"axvx0g"}]],Lt=P("car",vw);/**
 * @license lucide-react v1.25.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yw=[["path",{d:"M3 3v16a2 2 0 0 0 2 2h16",key:"c24i48"}],["path",{d:"M18 17V9",key:"2bz60n"}],["path",{d:"M13 17V5",key:"1frdt8"}],["path",{d:"M8 17v-3",key:"17ska0"}]],bw=P("chart-column",yw);/**
 * @license lucide-react v1.25.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ww=[["path",{d:"M18 6 7 17l-5-5",key:"116fxf"}],["path",{d:"m22 10-7.5 7.5L13 16",key:"ke71qq"}]],kw=P("check-check",ww);/**
 * @license lucide-react v1.25.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jw=[["path",{d:"M17 21a1 1 0 0 0 1-1v-5.35c0-.457.316-.844.727-1.041a4 4 0 0 0-2.134-7.589 5 5 0 0 0-9.186 0 4 4 0 0 0-2.134 7.588c.411.198.727.585.727 1.041V20a1 1 0 0 0 1 1Z",key:"1qvrer"}],["path",{d:"M6 17h12",key:"1jwigz"}]],Nw=P("chef-hat",jw);/**
 * @license lucide-react v1.25.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Sw=[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]],_w=P("chevron-down",Sw);/**
 * @license lucide-react v1.25.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Cw=[["path",{d:"m15 18-6-6 6-6",key:"1wnfg3"}]],ue=P("chevron-left",Cw);/**
 * @license lucide-react v1.25.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ew=[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]],Ce=P("chevron-right",Ew);/**
 * @license lucide-react v1.25.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zw=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["line",{x1:"12",x2:"12",y1:"8",y2:"12",key:"1pkeuh"}],["line",{x1:"12",x2:"12.01",y1:"16",y2:"16",key:"4dfq90"}]],dh=P("circle-alert",zw);/**
 * @license lucide-react v1.25.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Tw=[["path",{d:"M21.801 10A10 10 0 1 1 17 3.335",key:"yps3ct"}],["path",{d:"m9 11 3 3L22 4",key:"1pflzl"}]],bs=P("circle-check-big",Tw);/**
 * @license lucide-react v1.25.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Rw=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]],tt=P("circle-check",Rw);/**
 * @license lucide-react v1.25.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Pw=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M9 17V7h4a3 3 0 0 1 0 6H9",key:"1dfk2c"}]],So=P("circle-parking",Pw);/**
 * @license lucide-react v1.25.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ow=[["path",{d:"M17.925 20.056a6 6 0 0 0-11.851.001",key:"z69sun"}],["circle",{cx:"12",cy:"11",r:"4",key:"1gt34v"}],["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}]],Iw=P("circle-user-round",Ow);/**
 * @license lucide-react v1.25.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Mw=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m15 9-6 6",key:"1uzhvr"}],["path",{d:"m9 9 6 6",key:"z0biqf"}]],Aw=P("circle-x",Mw);/**
 * @license lucide-react v1.25.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Lw=[["rect",{width:"8",height:"4",x:"8",y:"2",rx:"1",ry:"1",key:"tgr4d6"}],["path",{d:"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2",key:"116196"}],["path",{d:"M12 11h4",key:"1jrz19"}],["path",{d:"M12 16h4",key:"n85exb"}],["path",{d:"M8 11h.01",key:"1dfujw"}],["path",{d:"M8 16h.01",key:"18s6g9"}]],ar=P("clipboard-list",Lw);/**
 * @license lucide-react v1.25.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $w=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 6v6l4 2",key:"mmk7yg"}]],Pe=P("clock",$w);/**
 * @license lucide-react v1.25.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Dw=[["path",{d:"M10 2v2",key:"7u0qdc"}],["path",{d:"M14 2v2",key:"6buw04"}],["path",{d:"M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1",key:"pwadti"}],["path",{d:"M6 2v2",key:"colzsn"}]],Fw=P("coffee",Dw);/**
 * @license lucide-react v1.25.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Bw=[["path",{d:"M13.744 17.736a6 6 0 1 1-7.48-7.48",key:"bq4yh3"}],["path",{d:"M15 6h1v4",key:"11y1tn"}],["path",{d:"m6.134 14.768.866-.5 2 3.464",key:"17snzx"}],["circle",{cx:"16",cy:"8",r:"6",key:"14bfc9"}]],ne=P("coins",Bw);/**
 * @license lucide-react v1.25.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vw=[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]],Uw=P("copy",Vw);/**
 * @license lucide-react v1.25.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Hw=[["rect",{width:"20",height:"14",x:"2",y:"5",rx:"2",key:"ynyp8z"}],["line",{x1:"2",x2:"22",y1:"10",y2:"10",key:"1b3vmo"}]],kx=P("credit-card",Hw);/**
 * @license lucide-react v1.25.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qw=[["path",{d:"M11.562 3.266a.5.5 0 0 1 .876 0L15.39 8.87a1 1 0 0 0 1.516.294L21.183 5.5a.5.5 0 0 1 .798.519l-2.834 10.246a1 1 0 0 1-.956.734H5.81a1 1 0 0 1-.957-.734L2.02 6.02a.5.5 0 0 1 .798-.519l4.276 3.664a1 1 0 0 0 1.516-.294z",key:"1vdc57"}],["path",{d:"M5 21h14",key:"11awu3"}]],Se=P("crown",qw);/**
 * @license lucide-react v1.25.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ww=[["path",{d:"M12 16h.01",key:"1drbdi"}],["path",{d:"M16 16h.01",key:"1f9h7w"}],["path",{d:"M3 19a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8.5a.5.5 0 0 0-.769-.422l-4.462 2.844A.5.5 0 0 1 15 10.5v-2a.5.5 0 0 0-.769-.422L9.77 10.922A.5.5 0 0 1 9 10.5V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2z",key:"1iv0i2"}],["path",{d:"M8 16h.01",key:"18s6g9"}]],Gw=P("factory",Ww);/**
 * @license lucide-react v1.25.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Kw=[["path",{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z",key:"1oefj6"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5",key:"wfsgrz"}],["path",{d:"M8 13h2",key:"yr2amv"}],["path",{d:"M14 13h2",key:"un5t4a"}],["path",{d:"M8 17h2",key:"2yhykz"}],["path",{d:"M14 17h2",key:"10kma7"}]],Yw=P("file-spreadsheet",Kw);/**
 * @license lucide-react v1.25.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qw=[["path",{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z",key:"1oefj6"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5",key:"wfsgrz"}],["path",{d:"M10 9H8",key:"b1mrlr"}],["path",{d:"M16 13H8",key:"t4e002"}],["path",{d:"M16 17H8",key:"z1uh3a"}]],jx=P("file-text",Qw);/**
 * @license lucide-react v1.25.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xw=[["path",{d:"M4 22V4a1 1 0 0 1 .4-.8A6 6 0 0 1 8 2c3 0 5 2 7.333 2q2 0 3.067-.8A1 1 0 0 1 20 4v10a1 1 0 0 1-.4.8A6 6 0 0 1 16 16c-3 0-5-2-8-2a6 6 0 0 0-4 1.528",key:"1jaruq"}]],uh=P("flag",Xw);/**
 * @license lucide-react v1.25.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Jw=[["path",{d:"M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4",key:"1slcih"}]],Zw=P("flame",Jw);/**
 * @license lucide-react v1.25.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ek=[["path",{d:"M10 20a1 1 0 0 0 .553.895l2 1A1 1 0 0 0 14 21v-7a2 2 0 0 1 .517-1.341L21.74 4.67A1 1 0 0 0 21 3H3a1 1 0 0 0-.742 1.67l7.225 7.989A2 2 0 0 1 10 14z",key:"sc7q7i"}]],tk=P("funnel",ek);/**
 * @license lucide-react v1.25.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nk=[["path",{d:"M12 7v14",key:"1akyts"}],["path",{d:"M20 11v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8",key:"1sqzm4"}],["path",{d:"M7.5 7a1 1 0 0 1 0-5A4.8 8 0 0 1 12 7a4.8 8 0 0 1 4.5-5 1 1 0 0 1 0 5",key:"kc0143"}],["rect",{x:"3",y:"7",width:"18",height:"4",rx:"1",key:"1hberx"}]],pe=P("gift",nk);/**
 * @license lucide-react v1.25.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rk=[["path",{d:"M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3",key:"1xhozi"}]],Pi=P("headphones",rk);/**
 * @license lucide-react v1.25.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sk=[["path",{d:"M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5",key:"mvr1a0"}]],or=P("heart",sk);/**
 * @license lucide-react v1.25.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ik=[["path",{d:"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8",key:"5wwlr5"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",key:"r6nss1"}]],Nx=P("house",ik);/**
 * @license lucide-react v1.25.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ak=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",ry:"2",key:"1m3agn"}],["circle",{cx:"9",cy:"9",r:"2",key:"af1f0g"}],["path",{d:"m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21",key:"1xmnt7"}]],ok=P("image",ak);/**
 * @license lucide-react v1.25.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lk=[["path",{d:"M10 18v-7",key:"wt116b"}],["path",{d:"M11.119 2.205a2 2 0 0 1 1.762 0l7.84 3.846A.5.5 0 0 1 20.5 7h-17a.5.5 0 0 1-.22-.949z",key:"yxxwt6"}],["path",{d:"M14 18v-7",key:"vav6t3"}],["path",{d:"M18 18v-7",key:"aexdmj"}],["path",{d:"M3 22h18",key:"8prr45"}],["path",{d:"M6 18v-7",key:"1ivflk"}]],ck=P("landmark",lk);/**
 * @license lucide-react v1.25.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dk=[["rect",{width:"7",height:"7",x:"3",y:"3",rx:"1",key:"1g98yp"}],["rect",{width:"7",height:"7",x:"14",y:"3",rx:"1",key:"6d4xhi"}],["rect",{width:"7",height:"7",x:"14",y:"14",rx:"1",key:"nxv5o0"}],["rect",{width:"7",height:"7",x:"3",y:"14",rx:"1",key:"1bb6yr"}]],uk=P("layout-grid",dk);/**
 * @license lucide-react v1.25.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pk=[["path",{d:"m16 17 5-5-5-5",key:"1bji2h"}],["path",{d:"M21 12H9",key:"dn1m92"}],["path",{d:"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4",key:"1uf3rs"}]],rp=P("log-out",pk);/**
 * @license lucide-react v1.25.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fk=[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",key:"1r0f0z"}],["circle",{cx:"12",cy:"10",r:"3",key:"ilqhr7"}]],rn=P("map-pin",fk);/**
 * @license lucide-react v1.25.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hk=[["path",{d:"M11 6a13 13 0 0 0 8.4-2.8A1 1 0 0 1 21 4v12a1 1 0 0 1-1.6.8A13 13 0 0 0 11 14H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z",key:"q8bfy3"}],["path",{d:"M6 14a12 12 0 0 0 2.4 7.2 2 2 0 0 0 3.2-2.4A8 8 0 0 1 10 14",key:"1853fq"}],["path",{d:"M8 6v8",key:"15ugcq"}]],Sx=P("megaphone",hk);/**
 * @license lucide-react v1.25.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mk=[["path",{d:"M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719",key:"1sd12s"}]],ph=P("message-circle",mk);/**
 * @license lucide-react v1.25.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gk=[["path",{d:"M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z",key:"18887p"}],["path",{d:"M12 15h.01",key:"q59x07"}],["path",{d:"M12 7v4",key:"xawao1"}]],xk=P("message-square-warning",gk);/**
 * @license lucide-react v1.25.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vk=[["path",{d:"M2 6h4",key:"aawbzj"}],["path",{d:"M2 10h4",key:"l0bgd4"}],["path",{d:"M2 14h4",key:"1gsvsf"}],["path",{d:"M2 18h4",key:"1bu2t1"}],["rect",{width:"16",height:"20",x:"4",y:"2",rx:"2",key:"1nb95v"}],["path",{d:"M16 2v20",key:"rotuqe"}]],yk=P("notebook",vk);/**
 * @license lucide-react v1.25.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bk=[["path",{d:"M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z",key:"1a0edw"}],["path",{d:"M12 22V12",key:"d0xqtd"}],["polyline",{points:"3.29 7 12 12 20.71 7",key:"ousv84"}],["path",{d:"m7.5 4.27 9 5.15",key:"1c824w"}]],Xt=P("package",bk);/**
 * @license lucide-react v1.25.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wk=[["path",{d:"M5.8 11.3 2 22l10.7-3.79",key:"gwxi1d"}],["path",{d:"M4 3h.01",key:"1vcuye"}],["path",{d:"M22 8h.01",key:"1mrtc2"}],["path",{d:"M15 2h.01",key:"1cjtqr"}],["path",{d:"M22 20h.01",key:"1mrys2"}],["path",{d:"m22 2-2.24.75a2.9 2.9 0 0 0-1.96 3.12c.1.86-.57 1.63-1.45 1.63h-.38c-.86 0-1.6.6-1.76 1.44L14 10",key:"hbicv8"}],["path",{d:"m22 13-.82-.33c-.86-.34-1.82.2-1.98 1.11c-.11.7-.72 1.22-1.43 1.22H17",key:"1i94pl"}],["path",{d:"m11 2 .33.82c.34.86-.2 1.82-1.11 1.98C9.52 4.9 9 5.52 9 6.23V7",key:"1cofks"}],["path",{d:"M11 13c1.93 1.93 2.83 4.17 2 5-.83.83-3.07-.07-5-2-1.93-1.93-2.83-4.17-2-5 .83-.83 3.07.07 5 2Z",key:"4kbmks"}]],kk=P("party-popper",wk);/**
 * @license lucide-react v1.25.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jk=[["path",{d:"M13 21h8",key:"1jsn5i"}],["path",{d:"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",key:"1a8usu"}]],sp=P("pen-line",jk);/**
 * @license lucide-react v1.25.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Nk=[["line",{x1:"19",x2:"5",y1:"5",y2:"19",key:"1x9vlm"}],["circle",{cx:"6.5",cy:"6.5",r:"2.5",key:"4mh3h7"}],["circle",{cx:"17.5",cy:"17.5",r:"2.5",key:"1mdrzq"}]],ws=P("percent",Nk);/**
 * @license lucide-react v1.25.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Sk=[["path",{d:"M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384",key:"9njp5v"}]],ls=P("phone",Sk);/**
 * @license lucide-react v1.25.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _k=[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z",key:"10ikf1"}]],Ck=P("play",_k);/**
 * @license lucide-react v1.25.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ek=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]],zk=P("plus",Ek);/**
 * @license lucide-react v1.25.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Tk=[["rect",{width:"5",height:"5",x:"3",y:"3",rx:"1",key:"1tu5fj"}],["rect",{width:"5",height:"5",x:"16",y:"3",rx:"1",key:"1v8r4q"}],["rect",{width:"5",height:"5",x:"3",y:"16",rx:"1",key:"1x03jg"}],["path",{d:"M21 16h-3a2 2 0 0 0-2 2v3",key:"177gqh"}],["path",{d:"M21 21v.01",key:"ents32"}],["path",{d:"M12 7v3a2 2 0 0 1-2 2H7",key:"8crl2c"}],["path",{d:"M3 12h.01",key:"nlz23k"}],["path",{d:"M12 3h.01",key:"n36tog"}],["path",{d:"M12 16v.01",key:"133mhm"}],["path",{d:"M16 12h1",key:"1slzba"}],["path",{d:"M21 12v.01",key:"1lwtk9"}],["path",{d:"M12 21v-1",key:"1880an"}]],Rk=P("qr-code",Tk);/**
 * @license lucide-react v1.25.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Pk=[["path",{d:"m21 21-4.34-4.34",key:"14j7rj"}],["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}]],cs=P("search",Pk);/**
 * @license lucide-react v1.25.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ok=[["path",{d:"M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",key:"1ffxy3"}],["path",{d:"m21.854 2.147-10.94 10.939",key:"12cjpa"}]],_x=P("send",Ok);/**
 * @license lucide-react v1.25.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ik=[["path",{d:"M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915",key:"1i5ecw"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]],Xi=P("settings",Ik);/**
 * @license lucide-react v1.25.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Mk=[["circle",{cx:"18",cy:"5",r:"3",key:"gq8acd"}],["circle",{cx:"6",cy:"12",r:"3",key:"w7nqdw"}],["circle",{cx:"18",cy:"19",r:"3",key:"1xt0gg"}],["line",{x1:"8.59",x2:"15.42",y1:"13.51",y2:"17.49",key:"47mynk"}],["line",{x1:"15.41",x2:"8.59",y1:"6.51",y2:"10.49",key:"1n3mei"}]],Ak=P("share-2",Mk);/**
 * @license lucide-react v1.25.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Lk=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"M12 8v4",key:"1got3b"}],["path",{d:"M12 16h.01",key:"1drbdi"}]],$k=P("shield-alert",Lk);/**
 * @license lucide-react v1.25.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Dk=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]],Jt=P("shield-check",Dk);/**
 * @license lucide-react v1.25.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Fk=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}]],Cx=P("shield",Fk);/**
 * @license lucide-react v1.25.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Bk=[["path",{d:"M16 10a4 4 0 0 1-8 0",key:"1ltviw"}],["path",{d:"M3.103 6.034h17.794",key:"awc11p"}],["path",{d:"M3.4 5.467a2 2 0 0 0-.4 1.2V20a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6.667a2 2 0 0 0-.4-1.2l-2-2.667A2 2 0 0 0 17 2H7a2 2 0 0 0-1.6.8z",key:"o988cm"}]],Vk=P("shopping-bag",Bk);/**
 * @license lucide-react v1.25.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Uk=[["circle",{cx:"8",cy:"21",r:"1",key:"jimo8o"}],["circle",{cx:"19",cy:"21",r:"1",key:"13723u"}],["path",{d:"M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12",key:"9zh506"}]],Hk=P("shopping-cart",Uk);/**
 * @license lucide-react v1.25.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qk=[["path",{d:"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z",key:"1s2grr"}],["path",{d:"M20 2v4",key:"1rf3ol"}],["path",{d:"M22 4h-4",key:"gwowj6"}],["circle",{cx:"4",cy:"20",r:"2",key:"6kqj1y"}]],Zt=P("sparkles",qk);/**
 * @license lucide-react v1.25.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Wk=[["path",{d:"M21 10.656V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h12.344",key:"2acyp4"}],["path",{d:"m9 11 3 3L22 4",key:"1pflzl"}]],Gk=P("square-check-big",Wk);/**
 * @license lucide-react v1.25.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Kk=[["path",{d:"M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z",key:"r04s7s"}]],yn=P("star",Kk);/**
 * @license lucide-react v1.25.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Yk=[["path",{d:"M15 21v-5a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v5",key:"slp6dd"}],["path",{d:"M17.774 10.31a1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.451 0 1.12 1.12 0 0 0-1.548 0 2.5 2.5 0 0 1-3.452 0 1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.77-3.248l2.889-4.184A2 2 0 0 1 7 2h10a2 2 0 0 1 1.653.873l2.895 4.192a2.5 2.5 0 0 1-3.774 3.244",key:"o0xfot"}],["path",{d:"M4 10.95V19a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8.05",key:"wn3emo"}]],Vn=P("store",Yk);/**
 * @license lucide-react v1.25.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qk=[["path",{d:"M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z",key:"vktsd0"}],["circle",{cx:"7.5",cy:"7.5",r:".5",fill:"currentColor",key:"kqv944"}]],Ex=P("tag",Qk);/**
 * @license lucide-react v1.25.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xk=[["path",{d:"M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z",key:"qn84l0"}],["path",{d:"M13 5v2",key:"dyzc3o"}],["path",{d:"M13 17v2",key:"1ont0d"}],["path",{d:"M13 11v2",key:"1wjjxi"}]],Ae=P("ticket",Xk);/**
 * @license lucide-react v1.25.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Jk=[["path",{d:"M16 7h6v6",key:"box55l"}],["path",{d:"m22 7-8.5 8.5-5-5L2 17",key:"1t1m79"}]],ip=P("trending-up",Jk);/**
 * @license lucide-react v1.25.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zk=[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",key:"wmoenq"}],["path",{d:"M12 9v4",key:"juzpu7"}],["path",{d:"M12 17h.01",key:"p32p05"}]],fh=P("triangle-alert",Zk);/**
 * @license lucide-react v1.25.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ej=[["path",{d:"M10 14.66v1.626a2 2 0 0 1-.976 1.696A5 5 0 0 0 7 21.978",key:"1n3hpd"}],["path",{d:"M14 14.66v1.626a2 2 0 0 0 .976 1.696A5 5 0 0 1 17 21.978",key:"rfe1zi"}],["path",{d:"M18 9h1.5a1 1 0 0 0 0-5H18",key:"7xy6bh"}],["path",{d:"M4 22h16",key:"57wxv0"}],["path",{d:"M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1z",key:"1mhfuq"}],["path",{d:"M6 9H4.5a1 1 0 0 1 0-5H6",key:"tex48p"}]],hh=P("trophy",ej);/**
 * @license lucide-react v1.25.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tj=[["path",{d:"M12 13v7a2 2 0 0 0 4 0",key:"rpgb42"}],["path",{d:"M12 2v2",key:"tus03m"}],["path",{d:"M20.992 13a1 1 0 0 0 .97-1.274 10.284 10.284 0 0 0-19.923 0A1 1 0 0 0 3 13z",key:"124nyo"}]],zx=P("umbrella",tj);/**
 * @license lucide-react v1.25.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nj=[["path",{d:"M9 14 4 9l5-5",key:"102s5s"}],["path",{d:"M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11",key:"f3b9sd"}]],rj=P("undo-2",nj);/**
 * @license lucide-react v1.25.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sj=[["path",{d:"m16 11 2 2 4-4",key:"9rsbq5"}],["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",key:"1yyitq"}],["circle",{cx:"9",cy:"7",r:"4",key:"nufk8"}]],ij=P("user-check",sj);/**
 * @license lucide-react v1.25.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const aj=[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",key:"1yyitq"}],["circle",{cx:"9",cy:"7",r:"4",key:"nufk8"}],["line",{x1:"19",x2:"19",y1:"8",y2:"14",key:"1bvyxn"}],["line",{x1:"22",x2:"16",y1:"11",y2:"11",key:"1shjgl"}]],ap=P("user-plus",aj);/**
 * @license lucide-react v1.25.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const oj=[["path",{d:"M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2",key:"975kel"}],["circle",{cx:"12",cy:"7",r:"4",key:"17ys0d"}]],pn=P("user",oj);/**
 * @license lucide-react v1.25.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lj=[["path",{d:"M18 21a8 8 0 0 0-16 0",key:"3ypg7q"}],["circle",{cx:"10",cy:"8",r:"5",key:"o932ke"}],["path",{d:"M22 20c0-3.37-2-6.5-4-8a5 5 0 0 0-.45-8.3",key:"10s06x"}]],cj=P("users-round",lj);/**
 * @license lucide-react v1.25.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dj=[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",key:"1yyitq"}],["path",{d:"M16 3.128a4 4 0 0 1 0 7.744",key:"16gr8j"}],["path",{d:"M22 21v-2a4 4 0 0 0-3-3.87",key:"kshegd"}],["circle",{cx:"9",cy:"7",r:"4",key:"nufk8"}]],fn=P("users",dj);/**
 * @license lucide-react v1.25.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const uj=[["path",{d:"m16 2-2.3 2.3a3 3 0 0 0 0 4.2l1.8 1.8a3 3 0 0 0 4.2 0L22 8",key:"n7qcjb"}],["path",{d:"M15 15 3.3 3.3a4.2 4.2 0 0 0 0 6l7.3 7.3c.7.7 2 .7 2.8 0L15 15Zm0 0 7 7",key:"d0u48b"}],["path",{d:"m2.1 21.8 6.4-6.3",key:"yn04lh"}],["path",{d:"m19 5-7 7",key:"194lzd"}]],_o=P("utensils-crossed",uj);/**
 * @license lucide-react v1.25.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pj=[["path",{d:"M13 6v5a1 1 0 0 0 1 1h6.102a1 1 0 0 1 .712.298l.898.91a1 1 0 0 1 .288.702V17a1 1 0 0 1-1 1h-3",key:"k3s650"}],["path",{d:"M5 18H3a1 1 0 0 1-1-1V8a2 2 0 0 1 2-2h12c1.1 0 2.1.8 2.4 1.8l1.176 4.2",key:"fnd93u"}],["path",{d:"M9 18h5",key:"lrx6i"}],["circle",{cx:"16",cy:"18",r:"2",key:"1v4tcr"}],["circle",{cx:"7",cy:"18",r:"2",key:"19iecd"}]],fj=P("van",pj);/**
 * @license lucide-react v1.25.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hj=[["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}],["path",{d:"M5 7c0-1.1.9-2 2-2h10a2 2 0 0 1 2 2v12H5V7Z",key:"1ezoue"}],["path",{d:"M22 19H2",key:"nuriw5"}]],Co=P("vote",hj);/**
 * @license lucide-react v1.25.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mj=[["path",{d:"M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1",key:"18etb6"}],["path",{d:"M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4",key:"xoc0q4"}]],Ji=P("wallet",mj);/**
 * @license lucide-react v1.25.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gj=[["path",{d:"M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.91a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z",key:"1ngwbx"}]],xj=P("wrench",gj);/**
 * @license lucide-react v1.25.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vj=[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]],Rd=P("x",vj);/**
 * @license lucide-react v1.25.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yj=[["path",{d:"M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",key:"1xq2db"}]],Eo=P("zap",yj);function Tx(e,t){return function(){return e.apply(t,arguments)}}const{toString:bj}=Object.prototype,{getPrototypeOf:op}=Object,pl=(e=>t=>{const n=bj.call(t);return e[n]||(e[n]=n.slice(8,-1).toLowerCase())})(Object.create(null)),$t=e=>(e=e.toLowerCase(),t=>pl(t)===e),fl=e=>t=>typeof t===e,{isArray:ks}=Array,Oi=fl("undefined");function wj(e){return e!==null&&!Oi(e)&&e.constructor!==null&&!Oi(e.constructor)&&ut(e.constructor.isBuffer)&&e.constructor.isBuffer(e)}const Rx=$t("ArrayBuffer");function kj(e){let t;return typeof ArrayBuffer<"u"&&ArrayBuffer.isView?t=ArrayBuffer.isView(e):t=e&&e.buffer&&Rx(e.buffer),t}const jj=fl("string"),ut=fl("function"),Px=fl("number"),hl=e=>e!==null&&typeof e=="object",Nj=e=>e===!0||e===!1,Ka=e=>{if(pl(e)!=="object")return!1;const t=op(e);return(t===null||t===Object.prototype||Object.getPrototypeOf(t)===null)&&!(Symbol.toStringTag in e)&&!(Symbol.iterator in e)},Sj=$t("Date"),_j=$t("File"),Cj=$t("Blob"),Ej=$t("FileList"),zj=e=>hl(e)&&ut(e.pipe),Tj=e=>{let t;return e&&(typeof FormData=="function"&&e instanceof FormData||ut(e.append)&&((t=pl(e))==="formdata"||t==="object"&&ut(e.toString)&&e.toString()==="[object FormData]"))},Rj=$t("URLSearchParams"),[Pj,Oj,Ij,Mj]=["ReadableStream","Request","Response","Headers"].map($t),Aj=e=>e.trim?e.trim():e.replace(/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,"");function Zi(e,t,{allOwnKeys:n=!1}={}){if(e===null||typeof e>"u")return;let r,i;if(typeof e!="object"&&(e=[e]),ks(e))for(r=0,i=e.length;r<i;r++)t.call(null,e[r],r,e);else{const a=n?Object.getOwnPropertyNames(e):Object.keys(e),o=a.length;let l;for(r=0;r<o;r++)l=a[r],t.call(null,e[l],l,e)}}function Ox(e,t){t=t.toLowerCase();const n=Object.keys(e);let r=n.length,i;for(;r-- >0;)if(i=n[r],t===i.toLowerCase())return i;return null}const lr=typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:global,Ix=e=>!Oi(e)&&e!==lr;function Pd(){const{caseless:e}=Ix(this)&&this||{},t={},n=(r,i)=>{const a=e&&Ox(t,i)||i;Ka(t[a])&&Ka(r)?t[a]=Pd(t[a],r):Ka(r)?t[a]=Pd({},r):ks(r)?t[a]=r.slice():t[a]=r};for(let r=0,i=arguments.length;r<i;r++)arguments[r]&&Zi(arguments[r],n);return t}const Lj=(e,t,n,{allOwnKeys:r}={})=>(Zi(t,(i,a)=>{n&&ut(i)?e[a]=Tx(i,n):e[a]=i},{allOwnKeys:r}),e),$j=e=>(e.charCodeAt(0)===65279&&(e=e.slice(1)),e),Dj=(e,t,n,r)=>{e.prototype=Object.create(t.prototype,r),e.prototype.constructor=e,Object.defineProperty(e,"super",{value:t.prototype}),n&&Object.assign(e.prototype,n)},Fj=(e,t,n,r)=>{let i,a,o;const l={};if(t=t||{},e==null)return t;do{for(i=Object.getOwnPropertyNames(e),a=i.length;a-- >0;)o=i[a],(!r||r(o,e,t))&&!l[o]&&(t[o]=e[o],l[o]=!0);e=n!==!1&&op(e)}while(e&&(!n||n(e,t))&&e!==Object.prototype);return t},Bj=(e,t,n)=>{e=String(e),(n===void 0||n>e.length)&&(n=e.length),n-=t.length;const r=e.indexOf(t,n);return r!==-1&&r===n},Vj=e=>{if(!e)return null;if(ks(e))return e;let t=e.length;if(!Px(t))return null;const n=new Array(t);for(;t-- >0;)n[t]=e[t];return n},Uj=(e=>t=>e&&t instanceof e)(typeof Uint8Array<"u"&&op(Uint8Array)),Hj=(e,t)=>{const r=(e&&e[Symbol.iterator]).call(e);let i;for(;(i=r.next())&&!i.done;){const a=i.value;t.call(e,a[0],a[1])}},qj=(e,t)=>{let n;const r=[];for(;(n=e.exec(t))!==null;)r.push(n);return r},Wj=$t("HTMLFormElement"),Gj=e=>e.toLowerCase().replace(/[-_\s]([a-z\d])(\w*)/g,function(n,r,i){return r.toUpperCase()+i}),mh=(({hasOwnProperty:e})=>(t,n)=>e.call(t,n))(Object.prototype),Kj=$t("RegExp"),Mx=(e,t)=>{const n=Object.getOwnPropertyDescriptors(e),r={};Zi(n,(i,a)=>{let o;(o=t(i,a,e))!==!1&&(r[a]=o||i)}),Object.defineProperties(e,r)},Yj=e=>{Mx(e,(t,n)=>{if(ut(e)&&["arguments","caller","callee"].indexOf(n)!==-1)return!1;const r=e[n];if(ut(r)){if(t.enumerable=!1,"writable"in t){t.writable=!1;return}t.set||(t.set=()=>{throw Error("Can not rewrite read-only method '"+n+"'")})}})},Qj=(e,t)=>{const n={},r=i=>{i.forEach(a=>{n[a]=!0})};return ks(e)?r(e):r(String(e).split(t)),n},Xj=()=>{},Jj=(e,t)=>e!=null&&Number.isFinite(e=+e)?e:t,oc="abcdefghijklmnopqrstuvwxyz",gh="0123456789",Ax={DIGIT:gh,ALPHA:oc,ALPHA_DIGIT:oc+oc.toUpperCase()+gh},Zj=(e=16,t=Ax.ALPHA_DIGIT)=>{let n="";const{length:r}=t;for(;e--;)n+=t[Math.random()*r|0];return n};function eN(e){return!!(e&&ut(e.append)&&e[Symbol.toStringTag]==="FormData"&&e[Symbol.iterator])}const tN=e=>{const t=new Array(10),n=(r,i)=>{if(hl(r)){if(t.indexOf(r)>=0)return;if(!("toJSON"in r)){t[i]=r;const a=ks(r)?[]:{};return Zi(r,(o,l)=>{const d=n(o,i+1);!Oi(d)&&(a[l]=d)}),t[i]=void 0,a}}return r};return n(e,0)},nN=$t("AsyncFunction"),rN=e=>e&&(hl(e)||ut(e))&&ut(e.then)&&ut(e.catch),Lx=((e,t)=>e?setImmediate:t?((n,r)=>(lr.addEventListener("message",({source:i,data:a})=>{i===lr&&a===n&&r.length&&r.shift()()},!1),i=>{r.push(i),lr.postMessage(n,"*")}))(`axios@${Math.random()}`,[]):n=>setTimeout(n))(typeof setImmediate=="function",ut(lr.postMessage)),sN=typeof queueMicrotask<"u"?queueMicrotask.bind(lr):typeof process<"u"&&process.nextTick||Lx,E={isArray:ks,isArrayBuffer:Rx,isBuffer:wj,isFormData:Tj,isArrayBufferView:kj,isString:jj,isNumber:Px,isBoolean:Nj,isObject:hl,isPlainObject:Ka,isReadableStream:Pj,isRequest:Oj,isResponse:Ij,isHeaders:Mj,isUndefined:Oi,isDate:Sj,isFile:_j,isBlob:Cj,isRegExp:Kj,isFunction:ut,isStream:zj,isURLSearchParams:Rj,isTypedArray:Uj,isFileList:Ej,forEach:Zi,merge:Pd,extend:Lj,trim:Aj,stripBOM:$j,inherits:Dj,toFlatObject:Fj,kindOf:pl,kindOfTest:$t,endsWith:Bj,toArray:Vj,forEachEntry:Hj,matchAll:qj,isHTMLForm:Wj,hasOwnProperty:mh,hasOwnProp:mh,reduceDescriptors:Mx,freezeMethods:Yj,toObjectSet:Qj,toCamelCase:Gj,noop:Xj,toFiniteNumber:Jj,findKey:Ox,global:lr,isContextDefined:Ix,ALPHABET:Ax,generateString:Zj,isSpecCompliantForm:eN,toJSONObject:tN,isAsyncFn:nN,isThenable:rN,setImmediate:Lx,asap:sN};function G(e,t,n,r,i){Error.call(this),Error.captureStackTrace?Error.captureStackTrace(this,this.constructor):this.stack=new Error().stack,this.message=e,this.name="AxiosError",t&&(this.code=t),n&&(this.config=n),r&&(this.request=r),i&&(this.response=i,this.status=i.status?i.status:null)}E.inherits(G,Error,{toJSON:function(){return{message:this.message,name:this.name,description:this.description,number:this.number,fileName:this.fileName,lineNumber:this.lineNumber,columnNumber:this.columnNumber,stack:this.stack,config:E.toJSONObject(this.config),code:this.code,status:this.status}}});const $x=G.prototype,Dx={};["ERR_BAD_OPTION_VALUE","ERR_BAD_OPTION","ECONNABORTED","ETIMEDOUT","ERR_NETWORK","ERR_FR_TOO_MANY_REDIRECTS","ERR_DEPRECATED","ERR_BAD_RESPONSE","ERR_BAD_REQUEST","ERR_CANCELED","ERR_NOT_SUPPORT","ERR_INVALID_URL"].forEach(e=>{Dx[e]={value:e}});Object.defineProperties(G,Dx);Object.defineProperty($x,"isAxiosError",{value:!0});G.from=(e,t,n,r,i,a)=>{const o=Object.create($x);return E.toFlatObject(e,o,function(d){return d!==Error.prototype},l=>l!=="isAxiosError"),G.call(o,e.message,t,n,r,i),o.cause=e,o.name=e.name,a&&Object.assign(o,a),o};const iN=null;function Od(e){return E.isPlainObject(e)||E.isArray(e)}function Fx(e){return E.endsWith(e,"[]")?e.slice(0,-2):e}function xh(e,t,n){return e?e.concat(t).map(function(i,a){return i=Fx(i),!n&&a?"["+i+"]":i}).join(n?".":""):t}function aN(e){return E.isArray(e)&&!e.some(Od)}const oN=E.toFlatObject(E,{},null,function(t){return/^is[A-Z]/.test(t)});function ml(e,t,n){if(!E.isObject(e))throw new TypeError("target must be an object");t=t||new FormData,n=E.toFlatObject(n,{metaTokens:!0,dots:!1,indexes:!1},!1,function(y,b){return!E.isUndefined(b[y])});const r=n.metaTokens,i=n.visitor||u,a=n.dots,o=n.indexes,d=(n.Blob||typeof Blob<"u"&&Blob)&&E.isSpecCompliantForm(t);if(!E.isFunction(i))throw new TypeError("visitor must be a function");function c(g){if(g===null)return"";if(E.isDate(g))return g.toISOString();if(!d&&E.isBlob(g))throw new G("Blob is not supported. Use a Buffer instead.");return E.isArrayBuffer(g)||E.isTypedArray(g)?d&&typeof Blob=="function"?new Blob([g]):Buffer.from(g):g}function u(g,y,b){let m=g;if(g&&!b&&typeof g=="object"){if(E.endsWith(y,"{}"))y=r?y:y.slice(0,-2),g=JSON.stringify(g);else if(E.isArray(g)&&aN(g)||(E.isFileList(g)||E.endsWith(y,"[]"))&&(m=E.toArray(g)))return y=Fx(y),m.forEach(function(f,k){!(E.isUndefined(f)||f===null)&&t.append(o===!0?xh([y],k,a):o===null?y:y+"[]",c(f))}),!1}return Od(g)?!0:(t.append(xh(b,y,a),c(g)),!1)}const p=[],h=Object.assign(oN,{defaultVisitor:u,convertValue:c,isVisitable:Od});function w(g,y){if(!E.isUndefined(g)){if(p.indexOf(g)!==-1)throw Error("Circular reference detected in "+y.join("."));p.push(g),E.forEach(g,function(m,v){(!(E.isUndefined(m)||m===null)&&i.call(t,m,E.isString(v)?v.trim():v,y,h))===!0&&w(m,y?y.concat(v):[v])}),p.pop()}}if(!E.isObject(e))throw new TypeError("data must be an object");return w(e),t}function vh(e){const t={"!":"%21","'":"%27","(":"%28",")":"%29","~":"%7E","%20":"+","%00":"\0"};return encodeURIComponent(e).replace(/[!'()~]|%20|%00/g,function(r){return t[r]})}function lp(e,t){this._pairs=[],e&&ml(e,this,t)}const Bx=lp.prototype;Bx.append=function(t,n){this._pairs.push([t,n])};Bx.toString=function(t){const n=t?function(r){return t.call(this,r,vh)}:vh;return this._pairs.map(function(i){return n(i[0])+"="+n(i[1])},"").join("&")};function lN(e){return encodeURIComponent(e).replace(/%3A/gi,":").replace(/%24/g,"$").replace(/%2C/gi,",").replace(/%20/g,"+").replace(/%5B/gi,"[").replace(/%5D/gi,"]")}function Vx(e,t,n){if(!t)return e;const r=n&&n.encode||lN,i=n&&n.serialize;let a;if(i?a=i(t,n):a=E.isURLSearchParams(t)?t.toString():new lp(t,n).toString(r),a){const o=e.indexOf("#");o!==-1&&(e=e.slice(0,o)),e+=(e.indexOf("?")===-1?"?":"&")+a}return e}class yh{constructor(){this.handlers=[]}use(t,n,r){return this.handlers.push({fulfilled:t,rejected:n,synchronous:r?r.synchronous:!1,runWhen:r?r.runWhen:null}),this.handlers.length-1}eject(t){this.handlers[t]&&(this.handlers[t]=null)}clear(){this.handlers&&(this.handlers=[])}forEach(t){E.forEach(this.handlers,function(r){r!==null&&t(r)})}}const Ux={silentJSONParsing:!0,forcedJSONParsing:!0,clarifyTimeoutError:!1},cN=typeof URLSearchParams<"u"?URLSearchParams:lp,dN=typeof FormData<"u"?FormData:null,uN=typeof Blob<"u"?Blob:null,pN={isBrowser:!0,classes:{URLSearchParams:cN,FormData:dN,Blob:uN},protocols:["http","https","file","blob","url","data"]},cp=typeof window<"u"&&typeof document<"u",Id=typeof navigator=="object"&&navigator||void 0,fN=cp&&(!Id||["ReactNative","NativeScript","NS"].indexOf(Id.product)<0),hN=typeof WorkerGlobalScope<"u"&&self instanceof WorkerGlobalScope&&typeof self.importScripts=="function",mN=cp&&window.location.href||"http://localhost",gN=Object.freeze(Object.defineProperty({__proto__:null,hasBrowserEnv:cp,hasStandardBrowserEnv:fN,hasStandardBrowserWebWorkerEnv:hN,navigator:Id,origin:mN},Symbol.toStringTag,{value:"Module"})),nt={...gN,...pN};function xN(e,t){return ml(e,new nt.classes.URLSearchParams,Object.assign({visitor:function(n,r,i,a){return nt.isNode&&E.isBuffer(n)?(this.append(r,n.toString("base64")),!1):a.defaultVisitor.apply(this,arguments)}},t))}function vN(e){return E.matchAll(/\w+|\[(\w*)]/g,e).map(t=>t[0]==="[]"?"":t[1]||t[0])}function yN(e){const t={},n=Object.keys(e);let r;const i=n.length;let a;for(r=0;r<i;r++)a=n[r],t[a]=e[a];return t}function Hx(e){function t(n,r,i,a){let o=n[a++];if(o==="__proto__")return!0;const l=Number.isFinite(+o),d=a>=n.length;return o=!o&&E.isArray(i)?i.length:o,d?(E.hasOwnProp(i,o)?i[o]=[i[o],r]:i[o]=r,!l):((!i[o]||!E.isObject(i[o]))&&(i[o]=[]),t(n,r,i[o],a)&&E.isArray(i[o])&&(i[o]=yN(i[o])),!l)}if(E.isFormData(e)&&E.isFunction(e.entries)){const n={};return E.forEachEntry(e,(r,i)=>{t(vN(r),i,n,0)}),n}return null}function bN(e,t,n){if(E.isString(e))try{return(t||JSON.parse)(e),E.trim(e)}catch(r){if(r.name!=="SyntaxError")throw r}return(n||JSON.stringify)(e)}const ea={transitional:Ux,adapter:["xhr","http","fetch"],transformRequest:[function(t,n){const r=n.getContentType()||"",i=r.indexOf("application/json")>-1,a=E.isObject(t);if(a&&E.isHTMLForm(t)&&(t=new FormData(t)),E.isFormData(t))return i?JSON.stringify(Hx(t)):t;if(E.isArrayBuffer(t)||E.isBuffer(t)||E.isStream(t)||E.isFile(t)||E.isBlob(t)||E.isReadableStream(t))return t;if(E.isArrayBufferView(t))return t.buffer;if(E.isURLSearchParams(t))return n.setContentType("application/x-www-form-urlencoded;charset=utf-8",!1),t.toString();let l;if(a){if(r.indexOf("application/x-www-form-urlencoded")>-1)return xN(t,this.formSerializer).toString();if((l=E.isFileList(t))||r.indexOf("multipart/form-data")>-1){const d=this.env&&this.env.FormData;return ml(l?{"files[]":t}:t,d&&new d,this.formSerializer)}}return a||i?(n.setContentType("application/json",!1),bN(t)):t}],transformResponse:[function(t){const n=this.transitional||ea.transitional,r=n&&n.forcedJSONParsing,i=this.responseType==="json";if(E.isResponse(t)||E.isReadableStream(t))return t;if(t&&E.isString(t)&&(r&&!this.responseType||i)){const o=!(n&&n.silentJSONParsing)&&i;try{return JSON.parse(t)}catch(l){if(o)throw l.name==="SyntaxError"?G.from(l,G.ERR_BAD_RESPONSE,this,null,this.response):l}}return t}],timeout:0,xsrfCookieName:"XSRF-TOKEN",xsrfHeaderName:"X-XSRF-TOKEN",maxContentLength:-1,maxBodyLength:-1,env:{FormData:nt.classes.FormData,Blob:nt.classes.Blob},validateStatus:function(t){return t>=200&&t<300},headers:{common:{Accept:"application/json, text/plain, */*","Content-Type":void 0}}};E.forEach(["delete","get","head","post","put","patch"],e=>{ea.headers[e]={}});const wN=E.toObjectSet(["age","authorization","content-length","content-type","etag","expires","from","host","if-modified-since","if-unmodified-since","last-modified","location","max-forwards","proxy-authorization","referer","retry-after","user-agent"]),kN=e=>{const t={};let n,r,i;return e&&e.split(`
`).forEach(function(o){i=o.indexOf(":"),n=o.substring(0,i).trim().toLowerCase(),r=o.substring(i+1).trim(),!(!n||t[n]&&wN[n])&&(n==="set-cookie"?t[n]?t[n].push(r):t[n]=[r]:t[n]=t[n]?t[n]+", "+r:r)}),t},bh=Symbol("internals");function Ls(e){return e&&String(e).trim().toLowerCase()}function Ya(e){return e===!1||e==null?e:E.isArray(e)?e.map(Ya):String(e)}function jN(e){const t=Object.create(null),n=/([^\s,;=]+)\s*(?:=\s*([^,;]+))?/g;let r;for(;r=n.exec(e);)t[r[1]]=r[2];return t}const NN=e=>/^[-_a-zA-Z0-9^`|~,!#$%&'*+.]+$/.test(e.trim());function lc(e,t,n,r,i){if(E.isFunction(r))return r.call(this,t,n);if(i&&(t=n),!!E.isString(t)){if(E.isString(r))return t.indexOf(r)!==-1;if(E.isRegExp(r))return r.test(t)}}function SN(e){return e.trim().toLowerCase().replace(/([a-z\d])(\w*)/g,(t,n,r)=>n.toUpperCase()+r)}function _N(e,t){const n=E.toCamelCase(" "+t);["get","set","has"].forEach(r=>{Object.defineProperty(e,r+n,{value:function(i,a,o){return this[r].call(this,t,i,a,o)},configurable:!0})})}let rt=class{constructor(t){t&&this.set(t)}set(t,n,r){const i=this;function a(l,d,c){const u=Ls(d);if(!u)throw new Error("header name must be a non-empty string");const p=E.findKey(i,u);(!p||i[p]===void 0||c===!0||c===void 0&&i[p]!==!1)&&(i[p||d]=Ya(l))}const o=(l,d)=>E.forEach(l,(c,u)=>a(c,u,d));if(E.isPlainObject(t)||t instanceof this.constructor)o(t,n);else if(E.isString(t)&&(t=t.trim())&&!NN(t))o(kN(t),n);else if(E.isHeaders(t))for(const[l,d]of t.entries())a(d,l,r);else t!=null&&a(n,t,r);return this}get(t,n){if(t=Ls(t),t){const r=E.findKey(this,t);if(r){const i=this[r];if(!n)return i;if(n===!0)return jN(i);if(E.isFunction(n))return n.call(this,i,r);if(E.isRegExp(n))return n.exec(i);throw new TypeError("parser must be boolean|regexp|function")}}}has(t,n){if(t=Ls(t),t){const r=E.findKey(this,t);return!!(r&&this[r]!==void 0&&(!n||lc(this,this[r],r,n)))}return!1}delete(t,n){const r=this;let i=!1;function a(o){if(o=Ls(o),o){const l=E.findKey(r,o);l&&(!n||lc(r,r[l],l,n))&&(delete r[l],i=!0)}}return E.isArray(t)?t.forEach(a):a(t),i}clear(t){const n=Object.keys(this);let r=n.length,i=!1;for(;r--;){const a=n[r];(!t||lc(this,this[a],a,t,!0))&&(delete this[a],i=!0)}return i}normalize(t){const n=this,r={};return E.forEach(this,(i,a)=>{const o=E.findKey(r,a);if(o){n[o]=Ya(i),delete n[a];return}const l=t?SN(a):String(a).trim();l!==a&&delete n[a],n[l]=Ya(i),r[l]=!0}),this}concat(...t){return this.constructor.concat(this,...t)}toJSON(t){const n=Object.create(null);return E.forEach(this,(r,i)=>{r!=null&&r!==!1&&(n[i]=t&&E.isArray(r)?r.join(", "):r)}),n}[Symbol.iterator](){return Object.entries(this.toJSON())[Symbol.iterator]()}toString(){return Object.entries(this.toJSON()).map(([t,n])=>t+": "+n).join(`
`)}get[Symbol.toStringTag](){return"AxiosHeaders"}static from(t){return t instanceof this?t:new this(t)}static concat(t,...n){const r=new this(t);return n.forEach(i=>r.set(i)),r}static accessor(t){const r=(this[bh]=this[bh]={accessors:{}}).accessors,i=this.prototype;function a(o){const l=Ls(o);r[l]||(_N(i,o),r[l]=!0)}return E.isArray(t)?t.forEach(a):a(t),this}};rt.accessor(["Content-Type","Content-Length","Accept","Accept-Encoding","User-Agent","Authorization"]);E.reduceDescriptors(rt.prototype,({value:e},t)=>{let n=t[0].toUpperCase()+t.slice(1);return{get:()=>e,set(r){this[n]=r}}});E.freezeMethods(rt);function cc(e,t){const n=this||ea,r=t||n,i=rt.from(r.headers);let a=r.data;return E.forEach(e,function(l){a=l.call(n,a,i.normalize(),t?t.status:void 0)}),i.normalize(),a}function qx(e){return!!(e&&e.__CANCEL__)}function js(e,t,n){G.call(this,e??"canceled",G.ERR_CANCELED,t,n),this.name="CanceledError"}E.inherits(js,G,{__CANCEL__:!0});function Wx(e,t,n){const r=n.config.validateStatus;!n.status||!r||r(n.status)?e(n):t(new G("Request failed with status code "+n.status,[G.ERR_BAD_REQUEST,G.ERR_BAD_RESPONSE][Math.floor(n.status/100)-4],n.config,n.request,n))}function CN(e){const t=/^([-+\w]{1,25})(:?\/\/|:)/.exec(e);return t&&t[1]||""}function EN(e,t){e=e||10;const n=new Array(e),r=new Array(e);let i=0,a=0,o;return t=t!==void 0?t:1e3,function(d){const c=Date.now(),u=r[a];o||(o=c),n[i]=d,r[i]=c;let p=a,h=0;for(;p!==i;)h+=n[p++],p=p%e;if(i=(i+1)%e,i===a&&(a=(a+1)%e),c-o<t)return;const w=u&&c-u;return w?Math.round(h*1e3/w):void 0}}function zN(e,t){let n=0,r=1e3/t,i,a;const o=(c,u=Date.now())=>{n=u,i=null,a&&(clearTimeout(a),a=null),e.apply(null,c)};return[(...c)=>{const u=Date.now(),p=u-n;p>=r?o(c,u):(i=c,a||(a=setTimeout(()=>{a=null,o(i)},r-p)))},()=>i&&o(i)]}const zo=(e,t,n=3)=>{let r=0;const i=EN(50,250);return zN(a=>{const o=a.loaded,l=a.lengthComputable?a.total:void 0,d=o-r,c=i(d),u=o<=l;r=o;const p={loaded:o,total:l,progress:l?o/l:void 0,bytes:d,rate:c||void 0,estimated:c&&l&&u?(l-o)/c:void 0,event:a,lengthComputable:l!=null,[t?"download":"upload"]:!0};e(p)},n)},wh=(e,t)=>{const n=e!=null;return[r=>t[0]({lengthComputable:n,total:e,loaded:r}),t[1]]},kh=e=>(...t)=>E.asap(()=>e(...t)),TN=nt.hasStandardBrowserEnv?function(){const t=nt.navigator&&/(msie|trident)/i.test(nt.navigator.userAgent),n=document.createElement("a");let r;function i(a){let o=a;return t&&(n.setAttribute("href",o),o=n.href),n.setAttribute("href",o),{href:n.href,protocol:n.protocol?n.protocol.replace(/:$/,""):"",host:n.host,search:n.search?n.search.replace(/^\?/,""):"",hash:n.hash?n.hash.replace(/^#/,""):"",hostname:n.hostname,port:n.port,pathname:n.pathname.charAt(0)==="/"?n.pathname:"/"+n.pathname}}return r=i(window.location.href),function(o){const l=E.isString(o)?i(o):o;return l.protocol===r.protocol&&l.host===r.host}}():function(){return function(){return!0}}(),RN=nt.hasStandardBrowserEnv?{write(e,t,n,r,i,a){const o=[e+"="+encodeURIComponent(t)];E.isNumber(n)&&o.push("expires="+new Date(n).toGMTString()),E.isString(r)&&o.push("path="+r),E.isString(i)&&o.push("domain="+i),a===!0&&o.push("secure"),document.cookie=o.join("; ")},read(e){const t=document.cookie.match(new RegExp("(^|;\\s*)("+e+")=([^;]*)"));return t?decodeURIComponent(t[3]):null},remove(e){this.write(e,"",Date.now()-864e5)}}:{write(){},read(){return null},remove(){}};function PN(e){return/^([a-z][a-z\d+\-.]*:)?\/\//i.test(e)}function ON(e,t){return t?e.replace(/\/?\/$/,"")+"/"+t.replace(/^\/+/,""):e}function Gx(e,t){return e&&!PN(t)?ON(e,t):t}const jh=e=>e instanceof rt?{...e}:e;function br(e,t){t=t||{};const n={};function r(c,u,p){return E.isPlainObject(c)&&E.isPlainObject(u)?E.merge.call({caseless:p},c,u):E.isPlainObject(u)?E.merge({},u):E.isArray(u)?u.slice():u}function i(c,u,p){if(E.isUndefined(u)){if(!E.isUndefined(c))return r(void 0,c,p)}else return r(c,u,p)}function a(c,u){if(!E.isUndefined(u))return r(void 0,u)}function o(c,u){if(E.isUndefined(u)){if(!E.isUndefined(c))return r(void 0,c)}else return r(void 0,u)}function l(c,u,p){if(p in t)return r(c,u);if(p in e)return r(void 0,c)}const d={url:a,method:a,data:a,baseURL:o,transformRequest:o,transformResponse:o,paramsSerializer:o,timeout:o,timeoutMessage:o,withCredentials:o,withXSRFToken:o,adapter:o,responseType:o,xsrfCookieName:o,xsrfHeaderName:o,onUploadProgress:o,onDownloadProgress:o,decompress:o,maxContentLength:o,maxBodyLength:o,beforeRedirect:o,transport:o,httpAgent:o,httpsAgent:o,cancelToken:o,socketPath:o,responseEncoding:o,validateStatus:l,headers:(c,u)=>i(jh(c),jh(u),!0)};return E.forEach(Object.keys(Object.assign({},e,t)),function(u){const p=d[u]||i,h=p(e[u],t[u],u);E.isUndefined(h)&&p!==l||(n[u]=h)}),n}const Kx=e=>{const t=br({},e);let{data:n,withXSRFToken:r,xsrfHeaderName:i,xsrfCookieName:a,headers:o,auth:l}=t;t.headers=o=rt.from(o),t.url=Vx(Gx(t.baseURL,t.url),e.params,e.paramsSerializer),l&&o.set("Authorization","Basic "+btoa((l.username||"")+":"+(l.password?unescape(encodeURIComponent(l.password)):"")));let d;if(E.isFormData(n)){if(nt.hasStandardBrowserEnv||nt.hasStandardBrowserWebWorkerEnv)o.setContentType(void 0);else if((d=o.getContentType())!==!1){const[c,...u]=d?d.split(";").map(p=>p.trim()).filter(Boolean):[];o.setContentType([c||"multipart/form-data",...u].join("; "))}}if(nt.hasStandardBrowserEnv&&(r&&E.isFunction(r)&&(r=r(t)),r||r!==!1&&TN(t.url))){const c=i&&a&&RN.read(a);c&&o.set(i,c)}return t},IN=typeof XMLHttpRequest<"u",MN=IN&&function(e){return new Promise(function(n,r){const i=Kx(e);let a=i.data;const o=rt.from(i.headers).normalize();let{responseType:l,onUploadProgress:d,onDownloadProgress:c}=i,u,p,h,w,g;function y(){w&&w(),g&&g(),i.cancelToken&&i.cancelToken.unsubscribe(u),i.signal&&i.signal.removeEventListener("abort",u)}let b=new XMLHttpRequest;b.open(i.method.toUpperCase(),i.url,!0),b.timeout=i.timeout;function m(){if(!b)return;const f=rt.from("getAllResponseHeaders"in b&&b.getAllResponseHeaders()),j={data:!l||l==="text"||l==="json"?b.responseText:b.response,status:b.status,statusText:b.statusText,headers:f,config:e,request:b};Wx(function(N){n(N),y()},function(N){r(N),y()},j),b=null}"onloadend"in b?b.onloadend=m:b.onreadystatechange=function(){!b||b.readyState!==4||b.status===0&&!(b.responseURL&&b.responseURL.indexOf("file:")===0)||setTimeout(m)},b.onabort=function(){b&&(r(new G("Request aborted",G.ECONNABORTED,e,b)),b=null)},b.onerror=function(){r(new G("Network Error",G.ERR_NETWORK,e,b)),b=null},b.ontimeout=function(){let k=i.timeout?"timeout of "+i.timeout+"ms exceeded":"timeout exceeded";const j=i.transitional||Ux;i.timeoutErrorMessage&&(k=i.timeoutErrorMessage),r(new G(k,j.clarifyTimeoutError?G.ETIMEDOUT:G.ECONNABORTED,e,b)),b=null},a===void 0&&o.setContentType(null),"setRequestHeader"in b&&E.forEach(o.toJSON(),function(k,j){b.setRequestHeader(j,k)}),E.isUndefined(i.withCredentials)||(b.withCredentials=!!i.withCredentials),l&&l!=="json"&&(b.responseType=i.responseType),c&&([h,g]=zo(c,!0),b.addEventListener("progress",h)),d&&b.upload&&([p,w]=zo(d),b.upload.addEventListener("progress",p),b.upload.addEventListener("loadend",w)),(i.cancelToken||i.signal)&&(u=f=>{b&&(r(!f||f.type?new js(null,e,b):f),b.abort(),b=null)},i.cancelToken&&i.cancelToken.subscribe(u),i.signal&&(i.signal.aborted?u():i.signal.addEventListener("abort",u)));const v=CN(i.url);if(v&&nt.protocols.indexOf(v)===-1){r(new G("Unsupported protocol "+v+":",G.ERR_BAD_REQUEST,e));return}b.send(a||null)})},AN=(e,t)=>{const{length:n}=e=e?e.filter(Boolean):[];if(t||n){let r=new AbortController,i;const a=function(c){if(!i){i=!0,l();const u=c instanceof Error?c:this.reason;r.abort(u instanceof G?u:new js(u instanceof Error?u.message:u))}};let o=t&&setTimeout(()=>{o=null,a(new G(`timeout ${t} of ms exceeded`,G.ETIMEDOUT))},t);const l=()=>{e&&(o&&clearTimeout(o),o=null,e.forEach(c=>{c.unsubscribe?c.unsubscribe(a):c.removeEventListener("abort",a)}),e=null)};e.forEach(c=>c.addEventListener("abort",a));const{signal:d}=r;return d.unsubscribe=()=>E.asap(l),d}},LN=function*(e,t){let n=e.byteLength;if(n<t){yield e;return}let r=0,i;for(;r<n;)i=r+t,yield e.slice(r,i),r=i},$N=async function*(e,t){for await(const n of DN(e))yield*LN(n,t)},DN=async function*(e){if(e[Symbol.asyncIterator]){yield*e;return}const t=e.getReader();try{for(;;){const{done:n,value:r}=await t.read();if(n)break;yield r}}finally{await t.cancel()}},Nh=(e,t,n,r)=>{const i=$N(e,t);let a=0,o,l=d=>{o||(o=!0,r&&r(d))};return new ReadableStream({async pull(d){try{const{done:c,value:u}=await i.next();if(c){l(),d.close();return}let p=u.byteLength;if(n){let h=a+=p;n(h)}d.enqueue(new Uint8Array(u))}catch(c){throw l(c),c}},cancel(d){return l(d),i.return()}},{highWaterMark:2})},gl=typeof fetch=="function"&&typeof Request=="function"&&typeof Response=="function",Yx=gl&&typeof ReadableStream=="function",FN=gl&&(typeof TextEncoder=="function"?(e=>t=>e.encode(t))(new TextEncoder):async e=>new Uint8Array(await new Response(e).arrayBuffer())),Qx=(e,...t)=>{try{return!!e(...t)}catch{return!1}},BN=Yx&&Qx(()=>{let e=!1;const t=new Request(nt.origin,{body:new ReadableStream,method:"POST",get duplex(){return e=!0,"half"}}).headers.has("Content-Type");return e&&!t}),Sh=64*1024,Md=Yx&&Qx(()=>E.isReadableStream(new Response("").body)),To={stream:Md&&(e=>e.body)};gl&&(e=>{["text","arrayBuffer","blob","formData","stream"].forEach(t=>{!To[t]&&(To[t]=E.isFunction(e[t])?n=>n[t]():(n,r)=>{throw new G(`Response type '${t}' is not supported`,G.ERR_NOT_SUPPORT,r)})})})(new Response);const VN=async e=>{if(e==null)return 0;if(E.isBlob(e))return e.size;if(E.isSpecCompliantForm(e))return(await new Request(nt.origin,{method:"POST",body:e}).arrayBuffer()).byteLength;if(E.isArrayBufferView(e)||E.isArrayBuffer(e))return e.byteLength;if(E.isURLSearchParams(e)&&(e=e+""),E.isString(e))return(await FN(e)).byteLength},UN=async(e,t)=>{const n=E.toFiniteNumber(e.getContentLength());return n??VN(t)},HN=gl&&(async e=>{let{url:t,method:n,data:r,signal:i,cancelToken:a,timeout:o,onDownloadProgress:l,onUploadProgress:d,responseType:c,headers:u,withCredentials:p="same-origin",fetchOptions:h}=Kx(e);c=c?(c+"").toLowerCase():"text";let w=AN([i,a&&a.toAbortSignal()],o),g;const y=w&&w.unsubscribe&&(()=>{w.unsubscribe()});let b;try{if(d&&BN&&n!=="get"&&n!=="head"&&(b=await UN(u,r))!==0){let j=new Request(t,{method:"POST",body:r,duplex:"half"}),S;if(E.isFormData(r)&&(S=j.headers.get("content-type"))&&u.setContentType(S),j.body){const[N,C]=wh(b,zo(kh(d)));r=Nh(j.body,Sh,N,C)}}E.isString(p)||(p=p?"include":"omit");const m="credentials"in Request.prototype;g=new Request(t,{...h,signal:w,method:n.toUpperCase(),headers:u.normalize().toJSON(),body:r,duplex:"half",credentials:m?p:void 0});let v=await fetch(g);const f=Md&&(c==="stream"||c==="response");if(Md&&(l||f&&y)){const j={};["status","statusText","headers"].forEach(O=>{j[O]=v[O]});const S=E.toFiniteNumber(v.headers.get("content-length")),[N,C]=l&&wh(S,zo(kh(l),!0))||[];v=new Response(Nh(v.body,Sh,N,()=>{C&&C(),y&&y()}),j)}c=c||"text";let k=await To[E.findKey(To,c)||"text"](v,e);return!f&&y&&y(),await new Promise((j,S)=>{Wx(j,S,{data:k,headers:rt.from(v.headers),status:v.status,statusText:v.statusText,config:e,request:g})})}catch(m){throw y&&y(),m&&m.name==="TypeError"&&/fetch/i.test(m.message)?Object.assign(new G("Network Error",G.ERR_NETWORK,e,g),{cause:m.cause||m}):G.from(m,m&&m.code,e,g)}}),Ad={http:iN,xhr:MN,fetch:HN};E.forEach(Ad,(e,t)=>{if(e){try{Object.defineProperty(e,"name",{value:t})}catch{}Object.defineProperty(e,"adapterName",{value:t})}});const _h=e=>`- ${e}`,qN=e=>E.isFunction(e)||e===null||e===!1,Xx={getAdapter:e=>{e=E.isArray(e)?e:[e];const{length:t}=e;let n,r;const i={};for(let a=0;a<t;a++){n=e[a];let o;if(r=n,!qN(n)&&(r=Ad[(o=String(n)).toLowerCase()],r===void 0))throw new G(`Unknown adapter '${o}'`);if(r)break;i[o||"#"+a]=r}if(!r){const a=Object.entries(i).map(([l,d])=>`adapter ${l} `+(d===!1?"is not supported by the environment":"is not available in the build"));let o=t?a.length>1?`since :
`+a.map(_h).join(`
`):" "+_h(a[0]):"as no adapter specified";throw new G("There is no suitable adapter to dispatch the request "+o,"ERR_NOT_SUPPORT")}return r},adapters:Ad};function dc(e){if(e.cancelToken&&e.cancelToken.throwIfRequested(),e.signal&&e.signal.aborted)throw new js(null,e)}function Ch(e){return dc(e),e.headers=rt.from(e.headers),e.data=cc.call(e,e.transformRequest),["post","put","patch"].indexOf(e.method)!==-1&&e.headers.setContentType("application/x-www-form-urlencoded",!1),Xx.getAdapter(e.adapter||ea.adapter)(e).then(function(r){return dc(e),r.data=cc.call(e,e.transformResponse,r),r.headers=rt.from(r.headers),r},function(r){return qx(r)||(dc(e),r&&r.response&&(r.response.data=cc.call(e,e.transformResponse,r.response),r.response.headers=rt.from(r.response.headers))),Promise.reject(r)})}const Jx="1.7.7",dp={};["object","boolean","number","function","string","symbol"].forEach((e,t)=>{dp[e]=function(r){return typeof r===e||"a"+(t<1?"n ":" ")+e}});const Eh={};dp.transitional=function(t,n,r){function i(a,o){return"[Axios v"+Jx+"] Transitional option '"+a+"'"+o+(r?". "+r:"")}return(a,o,l)=>{if(t===!1)throw new G(i(o," has been removed"+(n?" in "+n:"")),G.ERR_DEPRECATED);return n&&!Eh[o]&&(Eh[o]=!0,console.warn(i(o," has been deprecated since v"+n+" and will be removed in the near future"))),t?t(a,o,l):!0}};function WN(e,t,n){if(typeof e!="object")throw new G("options must be an object",G.ERR_BAD_OPTION_VALUE);const r=Object.keys(e);let i=r.length;for(;i-- >0;){const a=r[i],o=t[a];if(o){const l=e[a],d=l===void 0||o(l,a,e);if(d!==!0)throw new G("option "+a+" must be "+d,G.ERR_BAD_OPTION_VALUE);continue}if(n!==!0)throw new G("Unknown option "+a,G.ERR_BAD_OPTION)}}const Ld={assertOptions:WN,validators:dp},jn=Ld.validators;let fr=class{constructor(t){this.defaults=t,this.interceptors={request:new yh,response:new yh}}async request(t,n){try{return await this._request(t,n)}catch(r){if(r instanceof Error){let i;Error.captureStackTrace?Error.captureStackTrace(i={}):i=new Error;const a=i.stack?i.stack.replace(/^.+\n/,""):"";try{r.stack?a&&!String(r.stack).endsWith(a.replace(/^.+\n.+\n/,""))&&(r.stack+=`
`+a):r.stack=a}catch{}}throw r}}_request(t,n){typeof t=="string"?(n=n||{},n.url=t):n=t||{},n=br(this.defaults,n);const{transitional:r,paramsSerializer:i,headers:a}=n;r!==void 0&&Ld.assertOptions(r,{silentJSONParsing:jn.transitional(jn.boolean),forcedJSONParsing:jn.transitional(jn.boolean),clarifyTimeoutError:jn.transitional(jn.boolean)},!1),i!=null&&(E.isFunction(i)?n.paramsSerializer={serialize:i}:Ld.assertOptions(i,{encode:jn.function,serialize:jn.function},!0)),n.method=(n.method||this.defaults.method||"get").toLowerCase();let o=a&&E.merge(a.common,a[n.method]);a&&E.forEach(["delete","get","head","post","put","patch","common"],g=>{delete a[g]}),n.headers=rt.concat(o,a);const l=[];let d=!0;this.interceptors.request.forEach(function(y){typeof y.runWhen=="function"&&y.runWhen(n)===!1||(d=d&&y.synchronous,l.unshift(y.fulfilled,y.rejected))});const c=[];this.interceptors.response.forEach(function(y){c.push(y.fulfilled,y.rejected)});let u,p=0,h;if(!d){const g=[Ch.bind(this),void 0];for(g.unshift.apply(g,l),g.push.apply(g,c),h=g.length,u=Promise.resolve(n);p<h;)u=u.then(g[p++],g[p++]);return u}h=l.length;let w=n;for(p=0;p<h;){const g=l[p++],y=l[p++];try{w=g(w)}catch(b){y.call(this,b);break}}try{u=Ch.call(this,w)}catch(g){return Promise.reject(g)}for(p=0,h=c.length;p<h;)u=u.then(c[p++],c[p++]);return u}getUri(t){t=br(this.defaults,t);const n=Gx(t.baseURL,t.url);return Vx(n,t.params,t.paramsSerializer)}};E.forEach(["delete","get","head","options"],function(t){fr.prototype[t]=function(n,r){return this.request(br(r||{},{method:t,url:n,data:(r||{}).data}))}});E.forEach(["post","put","patch"],function(t){function n(r){return function(a,o,l){return this.request(br(l||{},{method:t,headers:r?{"Content-Type":"multipart/form-data"}:{},url:a,data:o}))}}fr.prototype[t]=n(),fr.prototype[t+"Form"]=n(!0)});let GN=class Zx{constructor(t){if(typeof t!="function")throw new TypeError("executor must be a function.");let n;this.promise=new Promise(function(a){n=a});const r=this;this.promise.then(i=>{if(!r._listeners)return;let a=r._listeners.length;for(;a-- >0;)r._listeners[a](i);r._listeners=null}),this.promise.then=i=>{let a;const o=new Promise(l=>{r.subscribe(l),a=l}).then(i);return o.cancel=function(){r.unsubscribe(a)},o},t(function(a,o,l){r.reason||(r.reason=new js(a,o,l),n(r.reason))})}throwIfRequested(){if(this.reason)throw this.reason}subscribe(t){if(this.reason){t(this.reason);return}this._listeners?this._listeners.push(t):this._listeners=[t]}unsubscribe(t){if(!this._listeners)return;const n=this._listeners.indexOf(t);n!==-1&&this._listeners.splice(n,1)}toAbortSignal(){const t=new AbortController,n=r=>{t.abort(r)};return this.subscribe(n),t.signal.unsubscribe=()=>this.unsubscribe(n),t.signal}static source(){let t;return{token:new Zx(function(i){t=i}),cancel:t}}};function KN(e){return function(n){return e.apply(null,n)}}function YN(e){return E.isObject(e)&&e.isAxiosError===!0}const $d={Continue:100,SwitchingProtocols:101,Processing:102,EarlyHints:103,Ok:200,Created:201,Accepted:202,NonAuthoritativeInformation:203,NoContent:204,ResetContent:205,PartialContent:206,MultiStatus:207,AlreadyReported:208,ImUsed:226,MultipleChoices:300,MovedPermanently:301,Found:302,SeeOther:303,NotModified:304,UseProxy:305,Unused:306,TemporaryRedirect:307,PermanentRedirect:308,BadRequest:400,Unauthorized:401,PaymentRequired:402,Forbidden:403,NotFound:404,MethodNotAllowed:405,NotAcceptable:406,ProxyAuthenticationRequired:407,RequestTimeout:408,Conflict:409,Gone:410,LengthRequired:411,PreconditionFailed:412,PayloadTooLarge:413,UriTooLong:414,UnsupportedMediaType:415,RangeNotSatisfiable:416,ExpectationFailed:417,ImATeapot:418,MisdirectedRequest:421,UnprocessableEntity:422,Locked:423,FailedDependency:424,TooEarly:425,UpgradeRequired:426,PreconditionRequired:428,TooManyRequests:429,RequestHeaderFieldsTooLarge:431,UnavailableForLegalReasons:451,InternalServerError:500,NotImplemented:501,BadGateway:502,ServiceUnavailable:503,GatewayTimeout:504,HttpVersionNotSupported:505,VariantAlsoNegotiates:506,InsufficientStorage:507,LoopDetected:508,NotExtended:510,NetworkAuthenticationRequired:511};Object.entries($d).forEach(([e,t])=>{$d[t]=e});function e1(e){const t=new fr(e),n=Tx(fr.prototype.request,t);return E.extend(n,fr.prototype,t,{allOwnKeys:!0}),E.extend(n,t,null,{allOwnKeys:!0}),n.create=function(i){return e1(br(e,i))},n}const be=e1(ea);be.Axios=fr;be.CanceledError=js;be.CancelToken=GN;be.isCancel=qx;be.VERSION=Jx;be.toFormData=ml;be.AxiosError=G;be.Cancel=be.CanceledError;be.all=function(t){return Promise.all(t)};be.spread=KN;be.isAxiosError=YN;be.mergeConfig=br;be.AxiosHeaders=rt;be.formToJSON=e=>Hx(E.isHTMLForm(e)?new FormData(e):e);be.getAdapter=Xx.getAdapter;be.HttpStatusCode=$d;be.default=be;const{Axios:zC,AxiosError:TC,CanceledError:RC,isCancel:PC,CancelToken:OC,VERSION:IC,all:MC,Cancel:AC,isAxiosError:LC,spread:$C,toFormData:DC,AxiosHeaders:FC,HttpStatusCode:BC,formToJSON:VC,getAdapter:UC,mergeConfig:HC}=be,_r="capp-token",Ns="capp-user",up=be.create({baseURL:"/v1",timeout:15e3,headers:{"Content-Type":"application/json"}});up.interceptors.request.use(e=>{const t=localStorage.getItem(_r);return t&&(e.headers.Authorization=`Bearer ${t}`),e},e=>Promise.reject(e));up.interceptors.response.use(e=>{const t=e.data;return t&&typeof t=="object"&&"code"in t?t.code===200?t.data:Promise.reject(new Error(t.message||"请求失败")):t},e=>{var r,i,a;((r=e==null?void 0:e.response)==null?void 0:r.status)===401&&(localStorage.removeItem(_r),localStorage.removeItem(Ns),!window.location.hash.includes("/login")&&!window.location.pathname.includes("/login")&&(window.location.href="/login"));const n=((a=(i=e==null?void 0:e.response)==null?void 0:i.data)==null?void 0:a.message)||e.message||"网络异常";return Promise.reject(new Error(n))});const U=up,xl="capp-demo-logout";async function QN(e,t){if(await new Promise(i=>setTimeout(i,400)),t!=="123456")throw new Error("验证码错误，演示验证码为 123456");const n={id:888,phone:e||"18888888887",name:"尊贵会员",avatar:"",level:"D",levelName:"钻石会员",points:45892,balance:1280.5,growthValue:8860,cardNo:"VIP2024"+(e||"18888888887").slice(-6)},r="mock-token-"+Date.now();return localStorage.setItem(_r,r),localStorage.setItem(Ns,JSON.stringify(n)),localStorage.removeItem(xl),{token:r,tokenType:"Bearer",expiresIn:86400,userInfo:n}}function pp(e,t){localStorage.setItem(_r,e),localStorage.setItem(Ns,JSON.stringify(t)),localStorage.removeItem(xl)}function vl(){return localStorage.getItem(_r)}function Ro(){const e=localStorage.getItem(Ns);if(!e)return null;try{return JSON.parse(e)}catch{return null}}function XN(){localStorage.removeItem(_r),localStorage.removeItem(Ns),localStorage.setItem(xl,"1")}function JN(){const e={id:888,phone:"18888888887",name:"尊贵会员",avatar:"",level:"D",levelName:"钻石会员",points:45892,balance:1280.5,growthValue:8860,cardNo:"VIP202488887"};localStorage.setItem(_r,"mock-token-"+Date.now()),localStorage.setItem(Ns,JSON.stringify(e)),localStorage.removeItem(xl)}const ta=!!(typeof window<"u"&&typeof document<"u"&&window.document&&window.document.createElement);ta&&document.addEventListener("touchstart",()=>{},!0);var Po=function(){return Po=Object.assign||function(t){for(var n,r=1,i=arguments.length;r<i;r++){n=arguments[r];for(var a in n)Object.prototype.hasOwnProperty.call(n,a)&&(t[a]=n[a])}return t},Po.apply(this,arguments)};function ZN(e,t){var n={};for(var r in e)Object.prototype.hasOwnProperty.call(e,r)&&t.indexOf(r)<0&&(n[r]=e[r]);if(e!=null&&typeof Object.getOwnPropertySymbols=="function")for(var i=0,r=Object.getOwnPropertySymbols(e);i<r.length;i++)t.indexOf(r[i])<0&&Object.prototype.propertyIsEnumerable.call(e,r[i])&&(n[r[i]]=e[r[i]]);return n}function Kt(e,t,n,r){function i(a){return a instanceof n?a:new n(function(o){o(a)})}return new(n||(n=Promise))(function(a,o){function l(u){try{c(r.next(u))}catch(p){o(p)}}function d(u){try{c(r.throw(u))}catch(p){o(p)}}function c(u){u.done?a(u.value):i(u.value).then(l,d)}c((r=r.apply(e,t||[])).next())})}function e5(e){var t=typeof Symbol=="function"&&Symbol.iterator,n=t&&e[t],r=0;if(n)return n.call(e);if(e&&typeof e.length=="number")return{next:function(){return e&&r>=e.length&&(e=void 0),{value:e&&e[r++],done:!e}}};throw new TypeError(t?"Object is not iterable.":"Symbol.iterator is not defined.")}function ds(e,t){var n=typeof Symbol=="function"&&e[Symbol.iterator];if(!n)return e;var r=n.call(e),i,a=[],o;try{for(;(t===void 0||t-- >0)&&!(i=r.next()).done;)a.push(i.value)}catch(l){o={error:l}}finally{try{i&&!i.done&&(n=r.return)&&n.call(r)}finally{if(o)throw o.error}}return a}const it="${label}不是一个有效的${type}",t5={locale:"zh-CH",common:{confirm:"确定",cancel:"取消",loading:"加载中",close:"关闭"},Calendar:{title:"日期选择",confirm:"确认",start:"开始",end:"结束",today:"今日",markItems:["一","二","三","四","五","六","日"],yearAndMonth:"${year}年${month}月"},Cascader:{placeholder:"请选择"},Dialog:{ok:"我知道了"},DatePicker:{tillNow:"至今"},ErrorBlock:{default:{title:"页面遇到一些小问题",description:"待会来试试"},busy:{title:"前方拥堵",description:"刷新试试"},disconnected:{title:"网络有点忙",description:"动动手指帮忙修复"},empty:{title:"没有找到你需要的东西",description:"找找其他的吧"}},Form:{required:"必填",optional:"选填",defaultValidateMessages:{default:"字段验证错误${label}",required:"请输入${label}",enum:"${label}必须是其中一个[${enum}]",whitespace:"${label}不能为空字符",date:{format:"${label}日期格式无效",parse:"${label}不能转换为日期",invalid:"${label}是一个无效日期"},types:{string:it,method:it,array:it,object:it,number:it,date:it,boolean:it,integer:it,float:it,regexp:it,email:it,url:it,hex:it},string:{len:"${label}须为${len}个字符",min:"${label}最少${min}个字符",max:"${label}最多${max}个字符",range:"${label}须在${min}-${max}字符之间"},number:{len:"${label}必须等于${len}",min:"${label}最小值为${min}",max:"${label}最大值为${max}",range:"${label}须在${min}-${max}之间"},array:{len:"须为${len}个${label}",min:"最少${min}个${label}",max:"最多${max}个${label}",range:"${label}数量须在${min}-${max}之间"},pattern:{mismatch:"${label}与模式不匹配${pattern}"}}},ImageUploader:{uploading:"上传中...",upload:"上传"},InfiniteScroll:{noMore:"没有更多了",failedToLoad:"加载失败",retry:"重新加载"},Input:{clear:"清除"},Mask:{name:"背景蒙层"},Modal:{ok:"我知道了"},PasscodeInput:{name:"密码输入框"},PullToRefresh:{pulling:"下拉刷新",canRelease:"释放立即刷新",complete:"刷新成功"},SearchBar:{name:"搜索框"},Slider:{name:"滑动输入条"},Stepper:{decrease:"减少",increase:"增加"},Switch:{name:"开关"},Selector:{name:"选择组"}},n5={current:{locale:t5}};function fp(){return n5.current}const r5=_.createContext(null);function na(){var e;return(e=x.useContext(r5))!==null&&e!==void 0?e:fp()}function ra(e,t){const n=e;for(const r in t)t.hasOwnProperty(r)&&(n[r]=t[r]);return n}var t1={exports:{}};/*!
	Copyright (c) 2018 Jed Watson.
	Licensed under the MIT License (MIT), see
	http://jedwatson.github.io/classnames
*/(function(e){(function(){var t={}.hasOwnProperty;function n(){for(var a="",o=0;o<arguments.length;o++){var l=arguments[o];l&&(a=i(a,r(l)))}return a}function r(a){if(typeof a=="string"||typeof a=="number")return a;if(typeof a!="object")return"";if(Array.isArray(a))return n.apply(null,a);if(a.toString!==Object.prototype.toString&&!a.toString.toString().includes("[native code]"))return a.toString();var o="";for(var l in a)t.call(a,l)&&a[l]&&(o=i(o,l));return o}function i(a,o){return o?a?a+" "+o:a+o:a}e.exports?(n.default=n,e.exports=n):window.classNames=n})()})(t1);var s5=t1.exports;const ce=ru(s5);function Le(e,t){const n=Object.assign({},t.props);e.className&&(n.className=ce(t.props.className,e.className)),e.style&&(n.style=Object.assign(Object.assign({},n.style),e.style)),e.tabIndex!==void 0&&(n.tabIndex=e.tabIndex);for(const r in e)e.hasOwnProperty(r)&&(r.startsWith("data-")||r.startsWith("aria-"))&&(n[r]=e[r]);return _.cloneElement(t,n)}function Ee(...e){const t={};return e.forEach(n=>{n&&Object.keys(n).forEach(r=>{n[r]!==void 0&&(t[r]=n[r])})}),t}var i5=function(e){return function(t,n){var r=x.useRef(!1);e(function(){return function(){r.current=!1}},[]),e(function(){if(!r.current)r.current=!0;else return t()},n)}},a5=function(e){return typeof e=="function"},n1=function(e){var t=x.useRef(e);t.current=x.useMemo(function(){return e},[e]);var n=x.useRef(void 0);return n.current||(n.current=function(){for(var r=[],i=0;i<arguments.length;i++)r[i]=arguments[i];return t.current.apply(this,r)}),n.current};function zh(e,t){if(e===t)return!0;for(var n=0;n<e.length;n++)if(!Object.is(e[n],t[n]))return!1;return!0}function r1(e){var t=x.useRef(e);return t.current=e,t}var hp=function(e){var t=r1(e);x.useEffect(function(){return function(){t.current()}},[])},mp=!!(typeof window<"u"&&window.document&&window.document.createElement),o5=function(){var e=ds(x.useState({}),2),t=e[1];return n1(function(){return t({})})};function Ii(e,t){if(mp){if(!e)return t;var n;return a5(e)?n=e():"current"in e?n=e.current:n=e,n}}var s1=function(e){var t=function(n,r,i){var a=x.useRef(!1),o=x.useRef([]),l=x.useRef([]),d=x.useRef(void 0);e(function(){var c,u=Array.isArray(i)?i:[i],p=u.map(function(h){return Ii(h)});if(!a.current){a.current=!0,o.current=p,l.current=r,d.current=n();return}(p.length!==o.current.length||!zh(o.current,p)||!zh(l.current,r))&&((c=d.current)===null||c===void 0||c.call(d),o.current=p,l.current=r,d.current=n())}),hp(function(){var c;(c=d.current)===null||c===void 0||c.call(d),a.current=!1})};return t},i1=s1(x.useEffect);function l5(e){var t=ds(x.useState(e),2),n=t[0],r=t[1],i=r1(n),a=x.useCallback(function(){return i.current},[]);return[n,r,a]}(function(){if(typeof window!="object")return;if("IntersectionObserver"in window&&"IntersectionObserverEntry"in window&&"intersectionRatio"in window.IntersectionObserverEntry.prototype){"isIntersecting"in window.IntersectionObserverEntry.prototype||Object.defineProperty(window.IntersectionObserverEntry.prototype,"isIntersecting",{get:function(){return this.intersectionRatio>0}});return}function e(f){try{return f.defaultView&&f.defaultView.frameElement||null}catch{return null}}var t=function(f){for(var k=f,j=e(k);j;)k=j.ownerDocument,j=e(k);return k}(window.document),n=[],r=null,i=null;function a(f){this.time=f.time,this.target=f.target,this.rootBounds=g(f.rootBounds),this.boundingClientRect=g(f.boundingClientRect),this.intersectionRect=g(f.intersectionRect||w()),this.isIntersecting=!!f.intersectionRect;var k=this.boundingClientRect,j=k.width*k.height,S=this.intersectionRect,N=S.width*S.height;j?this.intersectionRatio=Number((N/j).toFixed(4)):this.intersectionRatio=this.isIntersecting?1:0}function o(f,k){var j=k||{};if(typeof f!="function")throw new Error("callback must be a function");if(j.root&&j.root.nodeType!=1&&j.root.nodeType!=9)throw new Error("root must be a Document or Element");this._checkForIntersections=d(this._checkForIntersections.bind(this),this.THROTTLE_TIMEOUT),this._callback=f,this._observationTargets=[],this._queuedEntries=[],this._rootMarginValues=this._parseRootMargin(j.rootMargin),this.thresholds=this._initThresholds(j.threshold),this.root=j.root||null,this.rootMargin=this._rootMarginValues.map(function(S){return S.value+S.unit}).join(" "),this._monitoringDocuments=[],this._monitoringUnsubscribes=[]}o.prototype.THROTTLE_TIMEOUT=100,o.prototype.POLL_INTERVAL=null,o.prototype.USE_MUTATION_OBSERVER=!0,o._setupCrossOriginUpdater=function(){return r||(r=function(f,k){!f||!k?i=w():i=y(f,k),n.forEach(function(j){j._checkForIntersections()})}),r},o._resetCrossOriginUpdater=function(){r=null,i=null},o.prototype.observe=function(f){var k=this._observationTargets.some(function(j){return j.element==f});if(!k){if(!(f&&f.nodeType==1))throw new Error("target must be an Element");this._registerInstance(),this._observationTargets.push({element:f,entry:null}),this._monitorIntersections(f.ownerDocument),this._checkForIntersections()}},o.prototype.unobserve=function(f){this._observationTargets=this._observationTargets.filter(function(k){return k.element!=f}),this._unmonitorIntersections(f.ownerDocument),this._observationTargets.length==0&&this._unregisterInstance()},o.prototype.disconnect=function(){this._observationTargets=[],this._unmonitorAllIntersections(),this._unregisterInstance()},o.prototype.takeRecords=function(){var f=this._queuedEntries.slice();return this._queuedEntries=[],f},o.prototype._initThresholds=function(f){var k=f||[0];return Array.isArray(k)||(k=[k]),k.sort().filter(function(j,S,N){if(typeof j!="number"||isNaN(j)||j<0||j>1)throw new Error("threshold must be a number between 0 and 1 inclusively");return j!==N[S-1]})},o.prototype._parseRootMargin=function(f){var k=f||"0px",j=k.split(/\s+/).map(function(S){var N=/^(-?\d*\.?\d+)(px|%)$/.exec(S);if(!N)throw new Error("rootMargin must be specified in pixels or percent");return{value:parseFloat(N[1]),unit:N[2]}});return j[1]=j[1]||j[0],j[2]=j[2]||j[0],j[3]=j[3]||j[1],j},o.prototype._monitorIntersections=function(f){var k=f.defaultView;if(k&&this._monitoringDocuments.indexOf(f)==-1){var j=this._checkForIntersections,S=null,N=null;this.POLL_INTERVAL?S=k.setInterval(j,this.POLL_INTERVAL):(c(k,"resize",j,!0),c(f,"scroll",j,!0),this.USE_MUTATION_OBSERVER&&"MutationObserver"in k&&(N=new k.MutationObserver(j),N.observe(f,{attributes:!0,childList:!0,characterData:!0,subtree:!0}))),this._monitoringDocuments.push(f),this._monitoringUnsubscribes.push(function(){var z=f.defaultView;z&&(S&&z.clearInterval(S),u(z,"resize",j,!0)),u(f,"scroll",j,!0),N&&N.disconnect()});var C=this.root&&(this.root.ownerDocument||this.root)||t;if(f!=C){var O=e(f);O&&this._monitorIntersections(O.ownerDocument)}}},o.prototype._unmonitorIntersections=function(f){var k=this._monitoringDocuments.indexOf(f);if(k!=-1){var j=this.root&&(this.root.ownerDocument||this.root)||t,S=this._observationTargets.some(function(O){var z=O.element.ownerDocument;if(z==f)return!0;for(;z&&z!=j;){var F=e(z);if(z=F&&F.ownerDocument,z==f)return!0}return!1});if(!S){var N=this._monitoringUnsubscribes[k];if(this._monitoringDocuments.splice(k,1),this._monitoringUnsubscribes.splice(k,1),N(),f!=j){var C=e(f);C&&this._unmonitorIntersections(C.ownerDocument)}}}},o.prototype._unmonitorAllIntersections=function(){var f=this._monitoringUnsubscribes.slice(0);this._monitoringDocuments.length=0,this._monitoringUnsubscribes.length=0;for(var k=0;k<f.length;k++)f[k]()},o.prototype._checkForIntersections=function(){if(!(!this.root&&r&&!i)){var f=this._rootIsInDom(),k=f?this._getRootRect():w();this._observationTargets.forEach(function(j){var S=j.element,N=h(S),C=this._rootContainsTarget(S),O=j.entry,z=f&&C&&this._computeTargetAndRootIntersection(S,N,k),F=null;this._rootContainsTarget(S)?(!r||this.root)&&(F=k):F=w();var K=j.entry=new a({time:l(),target:S,boundingClientRect:N,rootBounds:F,intersectionRect:z});O?f&&C?this._hasCrossedThreshold(O,K)&&this._queuedEntries.push(K):O&&O.isIntersecting&&this._queuedEntries.push(K):this._queuedEntries.push(K)},this),this._queuedEntries.length&&this._callback(this.takeRecords(),this)}},o.prototype._computeTargetAndRootIntersection=function(f,k,j){if(window.getComputedStyle(f).display!="none"){for(var S=k,N=m(f),C=!1;!C&&N;){var O=null,z=N.nodeType==1?window.getComputedStyle(N):{};if(z.display=="none")return null;if(N==this.root||N.nodeType==9)if(C=!0,N==this.root||N==t)r&&!this.root?!i||i.width==0&&i.height==0?(N=null,O=null,S=null):O=i:O=j;else{var F=m(N),K=F&&h(F),D=F&&this._computeTargetAndRootIntersection(F,K,j);K&&D?(N=F,O=y(K,D)):(N=null,S=null)}else{var q=N.ownerDocument;N!=q.body&&N!=q.documentElement&&z.overflow!="visible"&&(O=h(N))}if(O&&(S=p(O,S)),!S)break;N=N&&m(N)}return S}},o.prototype._getRootRect=function(){var f;if(this.root&&!v(this.root))f=h(this.root);else{var k=v(this.root)?this.root:t,j=k.documentElement,S=k.body;f={top:0,left:0,right:j.clientWidth||S.clientWidth,width:j.clientWidth||S.clientWidth,bottom:j.clientHeight||S.clientHeight,height:j.clientHeight||S.clientHeight}}return this._expandRectByRootMargin(f)},o.prototype._expandRectByRootMargin=function(f){var k=this._rootMarginValues.map(function(S,N){return S.unit=="px"?S.value:S.value*(N%2?f.width:f.height)/100}),j={top:f.top-k[0],right:f.right+k[1],bottom:f.bottom+k[2],left:f.left-k[3]};return j.width=j.right-j.left,j.height=j.bottom-j.top,j},o.prototype._hasCrossedThreshold=function(f,k){var j=f&&f.isIntersecting?f.intersectionRatio||0:-1,S=k.isIntersecting?k.intersectionRatio||0:-1;if(j!==S)for(var N=0;N<this.thresholds.length;N++){var C=this.thresholds[N];if(C==j||C==S||C<j!=C<S)return!0}},o.prototype._rootIsInDom=function(){return!this.root||b(t,this.root)},o.prototype._rootContainsTarget=function(f){var k=this.root&&(this.root.ownerDocument||this.root)||t;return b(k,f)&&(!this.root||k==f.ownerDocument)},o.prototype._registerInstance=function(){n.indexOf(this)<0&&n.push(this)},o.prototype._unregisterInstance=function(){var f=n.indexOf(this);f!=-1&&n.splice(f,1)};function l(){return window.performance&&performance.now&&performance.now()}function d(f,k){var j=null;return function(){j||(j=setTimeout(function(){f(),j=null},k))}}function c(f,k,j,S){typeof f.addEventListener=="function"?f.addEventListener(k,j,S):typeof f.attachEvent=="function"&&f.attachEvent("on"+k,j)}function u(f,k,j,S){typeof f.removeEventListener=="function"?f.removeEventListener(k,j,S):typeof f.detachEvent=="function"&&f.detachEvent("on"+k,j)}function p(f,k){var j=Math.max(f.top,k.top),S=Math.min(f.bottom,k.bottom),N=Math.max(f.left,k.left),C=Math.min(f.right,k.right),O=C-N,z=S-j;return O>=0&&z>=0&&{top:j,bottom:S,left:N,right:C,width:O,height:z}||null}function h(f){var k;try{k=f.getBoundingClientRect()}catch{}return k?(k.width&&k.height||(k={top:k.top,right:k.right,bottom:k.bottom,left:k.left,width:k.right-k.left,height:k.bottom-k.top}),k):w()}function w(){return{top:0,bottom:0,left:0,right:0,width:0,height:0}}function g(f){return!f||"x"in f?f:{top:f.top,y:f.top,bottom:f.bottom,left:f.left,x:f.left,right:f.right,width:f.width,height:f.height}}function y(f,k){var j=k.top-f.top,S=k.left-f.left;return{top:j,left:S,height:k.height,width:k.width,bottom:j+k.height,right:S+k.width}}function b(f,k){for(var j=k;j;){if(j==f)return!0;j=m(j)}return!1}function m(f){var k=f.parentNode;return f.nodeType==9&&f!=t?e(f):(k&&k.assignedSlot&&(k=k.assignedSlot.parentNode),k&&k.nodeType==11&&k.host?k.host:k)}function v(f){return f&&f.nodeType===9}window.IntersectionObserver=o,window.IntersectionObserverEntry=a})();function c5(e,t){var n={},r=n.callback,i=ZN(n,["callback"]),a=ds(x.useState(),2),o=a[0],l=a[1],d=ds(x.useState(),2),c=d[0],u=d[1];return i1(function(){var p=Array.isArray(e)?e:[e],h=p.map(function(g){return Ii(g)}).filter(Boolean);if(h.length){var w=new IntersectionObserver(function(g){var y,b;try{for(var m=e5(g),v=m.next();!v.done;v=m.next()){var f=v.value;u(f.intersectionRatio),l(f.isIntersecting),r==null||r(f)}}catch(k){y={error:k}}finally{try{v&&!v.done&&(b=m.return)&&b.call(m)}finally{if(y)throw y.error}}},Po(Po({},i),{root:Ii(void 0)}));return h.forEach(function(g){return w.observe(g)}),function(){w.disconnect()}}},[void 0,void 0,r],e),[o,c]}var d5=function(){},Un=mp?x.useLayoutEffect:d5;function u5(e){var t=x.useRef(0),n=ds(x.useState(e),2),r=n[0],i=n[1],a=x.useCallback(function(o){cancelAnimationFrame(t.current),t.current=requestAnimationFrame(function(){i(o)})},[]);return hp(function(){cancelAnimationFrame(t.current)}),[r,a]}var gp=function(){var e=x.useRef(!1);return x.useEffect(function(){return e.current=!1,function(){e.current=!0}},[]),e},a1=function(){if(typeof Map<"u")return Map;function e(t,n){var r=-1;return t.some(function(i,a){return i[0]===n?(r=a,!0):!1}),r}return function(){function t(){this.__entries__=[]}return Object.defineProperty(t.prototype,"size",{get:function(){return this.__entries__.length},enumerable:!0,configurable:!0}),t.prototype.get=function(n){var r=e(this.__entries__,n),i=this.__entries__[r];return i&&i[1]},t.prototype.set=function(n,r){var i=e(this.__entries__,n);~i?this.__entries__[i][1]=r:this.__entries__.push([n,r])},t.prototype.delete=function(n){var r=this.__entries__,i=e(r,n);~i&&r.splice(i,1)},t.prototype.has=function(n){return!!~e(this.__entries__,n)},t.prototype.clear=function(){this.__entries__.splice(0)},t.prototype.forEach=function(n,r){r===void 0&&(r=null);for(var i=0,a=this.__entries__;i<a.length;i++){var o=a[i];n.call(r,o[1],o[0])}},t}()}(),Dd=typeof window<"u"&&typeof document<"u"&&window.document===document,Oo=function(){return typeof global<"u"&&global.Math===Math?global:typeof self<"u"&&self.Math===Math?self:typeof window<"u"&&window.Math===Math?window:Function("return this")()}(),p5=function(){return typeof requestAnimationFrame=="function"?requestAnimationFrame.bind(Oo):function(e){return setTimeout(function(){return e(Date.now())},1e3/60)}}(),f5=2;function h5(e,t){var n=!1,r=!1,i=0;function a(){n&&(n=!1,e()),r&&l()}function o(){p5(a)}function l(){var d=Date.now();if(n){if(d-i<f5)return;r=!0}else n=!0,r=!1,setTimeout(o,t);i=d}return l}var m5=20,g5=["top","right","bottom","left","width","height","size","weight"],x5=typeof MutationObserver<"u",v5=function(){function e(){this.connected_=!1,this.mutationEventsAdded_=!1,this.mutationsObserver_=null,this.observers_=[],this.onTransitionEnd_=this.onTransitionEnd_.bind(this),this.refresh=h5(this.refresh.bind(this),m5)}return e.prototype.addObserver=function(t){~this.observers_.indexOf(t)||this.observers_.push(t),this.connected_||this.connect_()},e.prototype.removeObserver=function(t){var n=this.observers_,r=n.indexOf(t);~r&&n.splice(r,1),!n.length&&this.connected_&&this.disconnect_()},e.prototype.refresh=function(){var t=this.updateObservers_();t&&this.refresh()},e.prototype.updateObservers_=function(){var t=this.observers_.filter(function(n){return n.gatherActive(),n.hasActive()});return t.forEach(function(n){return n.broadcastActive()}),t.length>0},e.prototype.connect_=function(){!Dd||this.connected_||(document.addEventListener("transitionend",this.onTransitionEnd_),window.addEventListener("resize",this.refresh),x5?(this.mutationsObserver_=new MutationObserver(this.refresh),this.mutationsObserver_.observe(document,{attributes:!0,childList:!0,characterData:!0,subtree:!0})):(document.addEventListener("DOMSubtreeModified",this.refresh),this.mutationEventsAdded_=!0),this.connected_=!0)},e.prototype.disconnect_=function(){!Dd||!this.connected_||(document.removeEventListener("transitionend",this.onTransitionEnd_),window.removeEventListener("resize",this.refresh),this.mutationsObserver_&&this.mutationsObserver_.disconnect(),this.mutationEventsAdded_&&document.removeEventListener("DOMSubtreeModified",this.refresh),this.mutationsObserver_=null,this.mutationEventsAdded_=!1,this.connected_=!1)},e.prototype.onTransitionEnd_=function(t){var n=t.propertyName,r=n===void 0?"":n,i=g5.some(function(a){return!!~r.indexOf(a)});i&&this.refresh()},e.getInstance=function(){return this.instance_||(this.instance_=new e),this.instance_},e.instance_=null,e}(),o1=function(e,t){for(var n=0,r=Object.keys(t);n<r.length;n++){var i=r[n];Object.defineProperty(e,i,{value:t[i],enumerable:!1,writable:!1,configurable:!0})}return e},us=function(e){var t=e&&e.ownerDocument&&e.ownerDocument.defaultView;return t||Oo},l1=yl(0,0,0,0);function Io(e){return parseFloat(e)||0}function Th(e){for(var t=[],n=1;n<arguments.length;n++)t[n-1]=arguments[n];return t.reduce(function(r,i){var a=e["border-"+i+"-width"];return r+Io(a)},0)}function y5(e){for(var t=["top","right","bottom","left"],n={},r=0,i=t;r<i.length;r++){var a=i[r],o=e["padding-"+a];n[a]=Io(o)}return n}function b5(e){var t=e.getBBox();return yl(0,0,t.width,t.height)}function w5(e){var t=e.clientWidth,n=e.clientHeight;if(!t&&!n)return l1;var r=us(e).getComputedStyle(e),i=y5(r),a=i.left+i.right,o=i.top+i.bottom,l=Io(r.width),d=Io(r.height);if(r.boxSizing==="border-box"&&(Math.round(l+a)!==t&&(l-=Th(r,"left","right")+a),Math.round(d+o)!==n&&(d-=Th(r,"top","bottom")+o)),!j5(e)){var c=Math.round(l+a)-t,u=Math.round(d+o)-n;Math.abs(c)!==1&&(l-=c),Math.abs(u)!==1&&(d-=u)}return yl(i.left,i.top,l,d)}var k5=function(){return typeof SVGGraphicsElement<"u"?function(e){return e instanceof us(e).SVGGraphicsElement}:function(e){return e instanceof us(e).SVGElement&&typeof e.getBBox=="function"}}();function j5(e){return e===us(e).document.documentElement}function N5(e){return Dd?k5(e)?b5(e):w5(e):l1}function S5(e){var t=e.x,n=e.y,r=e.width,i=e.height,a=typeof DOMRectReadOnly<"u"?DOMRectReadOnly:Object,o=Object.create(a.prototype);return o1(o,{x:t,y:n,width:r,height:i,top:n,right:t+r,bottom:i+n,left:t}),o}function yl(e,t,n,r){return{x:e,y:t,width:n,height:r}}var _5=function(){function e(t){this.broadcastWidth=0,this.broadcastHeight=0,this.contentRect_=yl(0,0,0,0),this.target=t}return e.prototype.isActive=function(){var t=N5(this.target);return this.contentRect_=t,t.width!==this.broadcastWidth||t.height!==this.broadcastHeight},e.prototype.broadcastRect=function(){var t=this.contentRect_;return this.broadcastWidth=t.width,this.broadcastHeight=t.height,t},e}(),C5=function(){function e(t,n){var r=S5(n);o1(this,{target:t,contentRect:r})}return e}(),E5=function(){function e(t,n,r){if(this.activeObservations_=[],this.observations_=new a1,typeof t!="function")throw new TypeError("The callback provided as parameter 1 is not a function.");this.callback_=t,this.controller_=n,this.callbackCtx_=r}return e.prototype.observe=function(t){if(!arguments.length)throw new TypeError("1 argument required, but only 0 present.");if(!(typeof Element>"u"||!(Element instanceof Object))){if(!(t instanceof us(t).Element))throw new TypeError('parameter 1 is not of type "Element".');var n=this.observations_;n.has(t)||(n.set(t,new _5(t)),this.controller_.addObserver(this),this.controller_.refresh())}},e.prototype.unobserve=function(t){if(!arguments.length)throw new TypeError("1 argument required, but only 0 present.");if(!(typeof Element>"u"||!(Element instanceof Object))){if(!(t instanceof us(t).Element))throw new TypeError('parameter 1 is not of type "Element".');var n=this.observations_;n.has(t)&&(n.delete(t),n.size||this.controller_.removeObserver(this))}},e.prototype.disconnect=function(){this.clearActive(),this.observations_.clear(),this.controller_.removeObserver(this)},e.prototype.gatherActive=function(){var t=this;this.clearActive(),this.observations_.forEach(function(n){n.isActive()&&t.activeObservations_.push(n)})},e.prototype.broadcastActive=function(){if(this.hasActive()){var t=this.callbackCtx_,n=this.activeObservations_.map(function(r){return new C5(r.target,r.broadcastRect())});this.callback_.call(t,n,t),this.clearActive()}},e.prototype.clearActive=function(){this.activeObservations_.splice(0)},e.prototype.hasActive=function(){return this.activeObservations_.length>0},e}(),c1=typeof WeakMap<"u"?new WeakMap:new a1,d1=function(){function e(t){if(!(this instanceof e))throw new TypeError("Cannot call a class as a function.");if(!arguments.length)throw new TypeError("1 argument required, but only 0 present.");var n=v5.getInstance(),r=new E5(t,n,this);c1.set(this,r)}return e}();["observe","unobserve","disconnect"].forEach(function(e){d1.prototype[e]=function(){var t;return(t=c1.get(this))[e].apply(t,arguments)}});var z5=function(){return typeof Oo.ResizeObserver<"u"?Oo.ResizeObserver:d1}(),T5=s1(x.useLayoutEffect),R5=mp?T5:i1;function Fd(e){var t=ds(u5(function(){var i=Ii(e);return i?{width:i.clientWidth,height:i.clientHeight}:void 0}),2),n=t[0],r=t[1];return R5(function(){var i=Ii(e);if(i){var a=new z5(function(o){o.forEach(function(l){var d=l.target,c=d.clientWidth,u=d.clientHeight;r({width:c,height:u})})});return a.observe(i),function(){a.disconnect()}}},[],e),n}const Rh=10;function P5(e,t){return e>t&&e>Rh?"horizontal":t>e&&t>Rh?"vertical":""}function O5(){const e=x.useRef(0),t=x.useRef(0),n=x.useRef(0),r=x.useRef(0),i=x.useRef(0),a=x.useRef(0),o=x.useRef(""),l=()=>o.current==="vertical",d=()=>o.current==="horizontal",c=()=>{n.current=0,r.current=0,i.current=0,a.current=0,o.current=""};return{move:h=>{const w=h.touches[0];n.current=w.clientX<0?0:w.clientX-e.current,r.current=w.clientY-t.current,i.current=Math.abs(n.current),a.current=Math.abs(r.current),o.current||(o.current=P5(i.current,a.current))},start:h=>{c(),e.current=h.touches[0].clientX,t.current=h.touches[0].clientY},reset:c,startX:e,startY:t,deltaX:n,deltaY:r,offsetX:i,offsetY:a,direction:o,isVertical:l,isHorizontal:d}}const I5=ta?window:void 0,M5=["scroll","auto","overlay"];function A5(e){return e.nodeType===1}function L5(e,t=I5){let n=e;for(;n&&n!==t&&A5(n);){if(n===document.body)return t;const{overflowY:r}=window.getComputedStyle(n);if(M5.includes(r)&&n.scrollHeight>n.clientHeight)return n;n=n.parentNode}return t}let Bd=!1;if(ta)try{const e={};Object.defineProperty(e,"passive",{get(){Bd=!0}}),window.addEventListener("test-passive",null,e)}catch{}let $s=0;const Ph="adm-overflow-hidden";function $5(e){let t=e==null?void 0:e.parentElement;for(;t;){if(t.clientHeight<t.scrollHeight)return t;t=t.parentElement}return null}function xp(e,t){const n=O5(),r=o=>{n.move(o);const l=n.deltaY.current>0?"10":"01",d=L5(o.target,e.current);if(!d)return;if(t==="strict"){const g=$5(o.target);if(g===document.body||g===document.documentElement){o.preventDefault();return}}const{scrollHeight:c,offsetHeight:u,scrollTop:p}=d,{height:h}=d.getBoundingClientRect();let w="11";p===0?w=u>=c?"00":"01":c<=Math.round(h+p)&&(w="10"),w!=="11"&&n.isVertical()&&!(parseInt(w,2)&parseInt(l,2))&&o.cancelable&&Bd&&o.preventDefault()},i=()=>{document.addEventListener("touchstart",n.start),document.addEventListener("touchmove",r,Bd?{passive:!1}:!1),$s||document.body.classList.add(Ph),$s++},a=()=>{$s&&(document.removeEventListener("touchstart",n.start),document.removeEventListener("touchmove",r),$s--,$s||document.body.classList.remove(Ph))};x.useEffect(()=>{if(t)return i(),()=>{a()}},[t])}let vp=ia();const H=e=>sa(e,vp);let yp=ia();H.write=e=>sa(e,yp);let bl=ia();H.onStart=e=>sa(e,bl);let bp=ia();H.onFrame=e=>sa(e,bp);let wp=ia();H.onFinish=e=>sa(e,wp);let Jr=[];H.setTimeout=(e,t)=>{let n=H.now()+t,r=()=>{let a=Jr.findIndex(o=>o.cancel==r);~a&&Jr.splice(a,1),On-=~a?1:0},i={time:n,handler:e,cancel:r};return Jr.splice(u1(n),0,i),On+=1,p1(),i};let u1=e=>~(~Jr.findIndex(t=>t.time>e)||~Jr.length);H.cancel=e=>{bl.delete(e),bp.delete(e),wp.delete(e),vp.delete(e),yp.delete(e)};H.sync=e=>{Vd=!0,H.batchedUpdates(e),Vd=!1};H.throttle=e=>{let t;function n(){try{e(...t)}finally{t=null}}function r(...i){t=i,H.onStart(n)}return r.handler=e,r.cancel=()=>{bl.delete(n),t=null},r};let kp=typeof window<"u"?window.requestAnimationFrame:()=>{};H.use=e=>kp=e;H.now=typeof performance<"u"?()=>performance.now():Date.now;H.batchedUpdates=e=>e();H.catch=console.error;H.frameLoop="always";H.advance=()=>{H.frameLoop!=="demand"?console.warn("Cannot call the manual advancement of rafz whilst frameLoop is not set as demand"):h1()};let Pn=-1,On=0,Vd=!1;function sa(e,t){Vd?(t.delete(e),e(0)):(t.add(e),p1())}function p1(){Pn<0&&(Pn=0,H.frameLoop!=="demand"&&kp(f1))}function D5(){Pn=-1}function f1(){~Pn&&(kp(f1),H.batchedUpdates(h1))}function h1(){let e=Pn;Pn=H.now();let t=u1(Pn);if(t&&(m1(Jr.splice(0,t),n=>n.handler()),On-=t),!On){D5();return}bl.flush(),vp.flush(e?Math.min(64,Pn-e):16.667),bp.flush(),yp.flush(),wp.flush()}function ia(){let e=new Set,t=e;return{add(n){On+=t==e&&!e.has(n)?1:0,e.add(n)},delete(n){return On-=t==e&&e.has(n)?1:0,e.delete(n)},flush(n){t.size&&(e=new Set,On-=t.size,m1(t,r=>r(n)&&e.add(r)),On+=e.size,t=e)}}}function m1(e,t){e.forEach(n=>{try{t(n)}catch(r){H.catch(r)}})}function Ud(){}const F5=(e,t,n)=>Object.defineProperty(e,t,{value:n,writable:!0,configurable:!0}),M={arr:Array.isArray,obj:e=>!!e&&e.constructor.name==="Object",fun:e=>typeof e=="function",str:e=>typeof e=="string",num:e=>typeof e=="number",und:e=>e===void 0};function ln(e,t){if(M.arr(e)){if(!M.arr(t)||e.length!==t.length)return!1;for(let n=0;n<e.length;n++)if(e[n]!==t[n])return!1;return!0}return e===t}const Q=(e,t)=>e.forEach(t);function en(e,t,n){if(M.arr(e)){for(let r=0;r<e.length;r++)t.call(n,e[r],`${r}`);return}for(const r in e)e.hasOwnProperty(r)&&t.call(n,e[r],r)}const ct=e=>M.und(e)?[]:M.arr(e)?e:[e];function oi(e,t){if(e.size){const n=Array.from(e);e.clear(),Q(n,t)}}const Xs=(e,...t)=>oi(e,n=>n(...t)),jp=()=>typeof window>"u"||!window.navigator||/ServerSideRendering|^Deno\//.test(window.navigator.userAgent);let Np,g1,Hn=null,x1=!1,Sp=Ud;const B5=e=>{e.to&&(g1=e.to),e.now&&(H.now=e.now),e.colors!==void 0&&(Hn=e.colors),e.skipAnimation!=null&&(x1=e.skipAnimation),e.createStringInterpolator&&(Np=e.createStringInterpolator),e.requestAnimationFrame&&H.use(e.requestAnimationFrame),e.batchedUpdates&&(H.batchedUpdates=e.batchedUpdates),e.willAdvance&&(Sp=e.willAdvance),e.frameLoop&&(H.frameLoop=e.frameLoop)};var tn=Object.freeze({__proto__:null,get createStringInterpolator(){return Np},get to(){return g1},get colors(){return Hn},get skipAnimation(){return x1},get willAdvance(){return Sp},assign:B5});const li=new Set;let wt=[],uc=[],Mo=0;const wl={get idle(){return!li.size&&!wt.length},start(e){Mo>e.priority?(li.add(e),H.onStart(V5)):(v1(e),H(Hd))},advance:Hd,sort(e){if(Mo)H.onFrame(()=>wl.sort(e));else{const t=wt.indexOf(e);~t&&(wt.splice(t,1),y1(e))}},clear(){wt=[],li.clear()}};function V5(){li.forEach(v1),li.clear(),H(Hd)}function v1(e){wt.includes(e)||y1(e)}function y1(e){wt.splice(U5(wt,t=>t.priority>e.priority),0,e)}function Hd(e){const t=uc;for(let n=0;n<wt.length;n++){const r=wt[n];Mo=r.priority,r.idle||(Sp(r),r.advance(e),r.idle||t.push(r))}return Mo=0,uc=wt,uc.length=0,wt=t,wt.length>0}function U5(e,t){const n=e.findIndex(t);return n<0?e.length:n}const H5={transparent:0,aliceblue:4042850303,antiquewhite:4209760255,aqua:16777215,aquamarine:2147472639,azure:4043309055,beige:4126530815,bisque:4293182719,black:255,blanchedalmond:4293643775,blue:65535,blueviolet:2318131967,brown:2771004159,burlywood:3736635391,burntsienna:3934150143,cadetblue:1604231423,chartreuse:2147418367,chocolate:3530104575,coral:4286533887,cornflowerblue:1687547391,cornsilk:4294499583,crimson:3692313855,cyan:16777215,darkblue:35839,darkcyan:9145343,darkgoldenrod:3095792639,darkgray:2846468607,darkgreen:6553855,darkgrey:2846468607,darkkhaki:3182914559,darkmagenta:2332068863,darkolivegreen:1433087999,darkorange:4287365375,darkorchid:2570243327,darkred:2332033279,darksalmon:3918953215,darkseagreen:2411499519,darkslateblue:1211993087,darkslategray:793726975,darkslategrey:793726975,darkturquoise:13554175,darkviolet:2483082239,deeppink:4279538687,deepskyblue:12582911,dimgray:1768516095,dimgrey:1768516095,dodgerblue:512819199,firebrick:2988581631,floralwhite:4294635775,forestgreen:579543807,fuchsia:4278255615,gainsboro:3705462015,ghostwhite:4177068031,gold:4292280575,goldenrod:3668254975,gray:2155905279,green:8388863,greenyellow:2919182335,grey:2155905279,honeydew:4043305215,hotpink:4285117695,indianred:3445382399,indigo:1258324735,ivory:4294963455,khaki:4041641215,lavender:3873897215,lavenderblush:4293981695,lawngreen:2096890111,lemonchiffon:4294626815,lightblue:2916673279,lightcoral:4034953471,lightcyan:3774873599,lightgoldenrodyellow:4210742015,lightgray:3553874943,lightgreen:2431553791,lightgrey:3553874943,lightpink:4290167295,lightsalmon:4288707327,lightseagreen:548580095,lightskyblue:2278488831,lightslategray:2005441023,lightslategrey:2005441023,lightsteelblue:2965692159,lightyellow:4294959359,lime:16711935,limegreen:852308735,linen:4210091775,magenta:4278255615,maroon:2147483903,mediumaquamarine:1724754687,mediumblue:52735,mediumorchid:3126187007,mediumpurple:2473647103,mediumseagreen:1018393087,mediumslateblue:2070474495,mediumspringgreen:16423679,mediumturquoise:1221709055,mediumvioletred:3340076543,midnightblue:421097727,mintcream:4127193855,mistyrose:4293190143,moccasin:4293178879,navajowhite:4292783615,navy:33023,oldlace:4260751103,olive:2155872511,olivedrab:1804477439,orange:4289003775,orangered:4282712319,orchid:3664828159,palegoldenrod:4008225535,palegreen:2566625535,paleturquoise:2951671551,palevioletred:3681588223,papayawhip:4293907967,peachpuff:4292524543,peru:3448061951,pink:4290825215,plum:3718307327,powderblue:2967529215,purple:2147516671,rebeccapurple:1714657791,red:4278190335,rosybrown:3163525119,royalblue:1097458175,saddlebrown:2336560127,salmon:4202722047,sandybrown:4104413439,seagreen:780883967,seashell:4294307583,sienna:2689740287,silver:3233857791,skyblue:2278484991,slateblue:1784335871,slategray:1887473919,slategrey:1887473919,snow:4294638335,springgreen:16744447,steelblue:1182971135,tan:3535047935,teal:8421631,thistle:3636451583,tomato:4284696575,turquoise:1088475391,violet:4001558271,wheat:4125012991,white:4294967295,whitesmoke:4126537215,yellow:4294902015,yellowgreen:2597139199},Pt="[-+]?\\d*\\.?\\d+",Ao=Pt+"%";function kl(...e){return"\\(\\s*("+e.join(")\\s*,\\s*(")+")\\s*\\)"}const q5=new RegExp("rgb"+kl(Pt,Pt,Pt)),W5=new RegExp("rgba"+kl(Pt,Pt,Pt,Pt)),G5=new RegExp("hsl"+kl(Pt,Ao,Ao)),K5=new RegExp("hsla"+kl(Pt,Ao,Ao,Pt)),Y5=/^#([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})$/,Q5=/^#([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})$/,X5=/^#([0-9a-fA-F]{6})$/,J5=/^#([0-9a-fA-F]{8})$/;function Z5(e){let t;return typeof e=="number"?e>>>0===e&&e>=0&&e<=4294967295?e:null:(t=X5.exec(e))?parseInt(t[1]+"ff",16)>>>0:Hn&&Hn[e]!==void 0?Hn[e]:(t=q5.exec(e))?(Tr(t[1])<<24|Tr(t[2])<<16|Tr(t[3])<<8|255)>>>0:(t=W5.exec(e))?(Tr(t[1])<<24|Tr(t[2])<<16|Tr(t[3])<<8|Mh(t[4]))>>>0:(t=Y5.exec(e))?parseInt(t[1]+t[1]+t[2]+t[2]+t[3]+t[3]+"ff",16)>>>0:(t=J5.exec(e))?parseInt(t[1],16)>>>0:(t=Q5.exec(e))?parseInt(t[1]+t[1]+t[2]+t[2]+t[3]+t[3]+t[4]+t[4],16)>>>0:(t=G5.exec(e))?(Oh(Ih(t[1]),Ta(t[2]),Ta(t[3]))|255)>>>0:(t=K5.exec(e))?(Oh(Ih(t[1]),Ta(t[2]),Ta(t[3]))|Mh(t[4]))>>>0:null}function pc(e,t,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*(2/3-n)*6:e}function Oh(e,t,n){const r=n<.5?n*(1+t):n+t-n*t,i=2*n-r,a=pc(i,r,e+1/3),o=pc(i,r,e),l=pc(i,r,e-1/3);return Math.round(a*255)<<24|Math.round(o*255)<<16|Math.round(l*255)<<8}function Tr(e){const t=parseInt(e,10);return t<0?0:t>255?255:t}function Ih(e){return(parseFloat(e)%360+360)%360/360}function Mh(e){const t=parseFloat(e);return t<0?0:t>1?255:Math.round(t*255)}function Ta(e){const t=parseFloat(e);return t<0?0:t>100?1:t/100}function Ah(e){let t=Z5(e);if(t===null)return e;t=t||0;let n=(t&4278190080)>>>24,r=(t&16711680)>>>16,i=(t&65280)>>>8,a=(t&255)/255;return`rgba(${n}, ${r}, ${i}, ${a})`}const Mi=(e,t,n)=>{if(M.fun(e))return e;if(M.arr(e))return Mi({range:e,output:t,extrapolate:n});if(M.str(e.output[0]))return Np(e);const r=e,i=r.output,a=r.range||[0,1],o=r.extrapolateLeft||r.extrapolate||"extend",l=r.extrapolateRight||r.extrapolate||"extend",d=r.easing||(c=>c);return c=>{const u=t4(c,a);return e4(c,a[u],a[u+1],i[u],i[u+1],d,o,l,r.map)}};function e4(e,t,n,r,i,a,o,l,d){let c=d?d(e):e;if(c<t){if(o==="identity")return c;o==="clamp"&&(c=t)}if(c>n){if(l==="identity")return c;l==="clamp"&&(c=n)}return r===i?r:t===n?e<=t?r:i:(t===-1/0?c=-c:n===1/0?c=c-t:c=(c-t)/(n-t),c=a(c),r===-1/0?c=-c:i===1/0?c=c+r:c=c*(i-r)+r,c)}function t4(e,t){for(var n=1;n<t.length-1&&!(t[n]>=e);++n);return n-1}const n4={linear:e=>e};function qd(){return qd=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)Object.prototype.hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},qd.apply(this,arguments)}const ps=Symbol.for("FluidValue.get"),wr=Symbol.for("FluidValue.observers"),yt=e=>!!(e&&e[ps]),Ye=e=>e&&e[ps]?e[ps]():e,Lh=e=>e[wr]||null;function r4(e,t){e.eventObserved?e.eventObserved(t):e(t)}function Ai(e,t){let n=e[wr];n&&n.forEach(r=>{r4(r,t)})}class b1{constructor(t){if(this[ps]=void 0,this[wr]=void 0,!t&&!(t=this.get))throw Error("Unknown getter");s4(this,t)}}const s4=(e,t)=>w1(e,ps,t);function Ss(e,t){if(e[ps]){let n=e[wr];n||w1(e,wr,n=new Set),n.has(t)||(n.add(t),e.observerAdded&&e.observerAdded(n.size,t))}return t}function Li(e,t){let n=e[wr];if(n&&n.has(t)){const r=n.size-1;r?n.delete(t):e[wr]=null,e.observerRemoved&&e.observerRemoved(r,t)}}const w1=(e,t,n)=>Object.defineProperty(e,t,{value:n,writable:!0,configurable:!0}),Qa=/[+\-]?(?:0|[1-9]\d*)(?:\.\d*)?(?:[eE][+\-]?\d+)?/g,i4=/(#(?:[0-9a-f]{2}){2,4}|(#[0-9a-f]{3})|(rgb|hsl)a?\((-?\d+%?[,\s]+){2,3}\s*[\d\.]+%?\))/gi,$h=new RegExp(`(${Qa.source})(%|[a-z]+)`,"i"),a4=/rgba\(([0-9\.-]+), ([0-9\.-]+), ([0-9\.-]+), ([0-9\.-]+)\)/gi,jl=/var\((--[a-zA-Z0-9-_]+),? ?([a-zA-Z0-9 ()%#.,-]+)?\)/,k1=e=>{const[t,n]=o4(e);if(!t||jp())return e;const r=window.getComputedStyle(document.documentElement).getPropertyValue(t);if(r)return r.trim();if(n&&n.startsWith("--")){const i=window.getComputedStyle(document.documentElement).getPropertyValue(n);return i||e}else{if(n&&jl.test(n))return k1(n);if(n)return n}return e},o4=e=>{const t=jl.exec(e);if(!t)return[,];const[,n,r]=t;return[n,r]};let fc;const l4=(e,t,n,r,i)=>`rgba(${Math.round(t)}, ${Math.round(n)}, ${Math.round(r)}, ${i})`,j1=e=>{fc||(fc=Hn?new RegExp(`(${Object.keys(Hn).join("|")})(?!\\w)`,"g"):/^\b$/);const t=e.output.map(a=>Ye(a).replace(jl,k1).replace(i4,Ah).replace(fc,Ah)),n=t.map(a=>a.match(Qa).map(Number)),i=n[0].map((a,o)=>n.map(l=>{if(!(o in l))throw Error('The arity of each "output" value must be equal');return l[o]})).map(a=>Mi(qd({},e,{output:a})));return a=>{var o;const l=!$h.test(t[0])&&((o=t.find(c=>$h.test(c)))==null?void 0:o.replace(Qa,""));let d=0;return t[0].replace(Qa,()=>`${i[d++](a)}${l||""}`).replace(a4,l4)}},_p="react-spring: ",N1=e=>{const t=e;let n=!1;if(typeof t!="function")throw new TypeError(`${_p}once requires a function parameter`);return(...r)=>{n||(t(...r),n=!0)}},c4=N1(console.warn);function d4(){c4(`${_p}The "interpolate" function is deprecated in v9 (use "to" instead)`)}const u4=N1(console.warn);function p4(){u4(`${_p}Directly calling start instead of using the api object is deprecated in v9 (use ".start" instead), this will be removed in later 0.X.0 versions`)}function Nl(e){return M.str(e)&&(e[0]=="#"||/\d/.test(e)||!jp()&&jl.test(e)||e in(Hn||{}))}const Cp=jp()?x.useEffect:x.useLayoutEffect,f4=()=>{const e=x.useRef(!1);return Cp(()=>(e.current=!0,()=>{e.current=!1}),[]),e};function S1(){const e=x.useState()[1],t=f4();return()=>{t.current&&e(Math.random())}}function h4(e,t){const[n]=x.useState(()=>({inputs:t,result:e()})),r=x.useRef(),i=r.current;let a=i;return a?t&&a.inputs&&m4(t,a.inputs)||(a={inputs:t,result:e()}):a=n,x.useEffect(()=>{r.current=a,i==n&&(n.inputs=n.result=void 0)},[a]),a.result}function m4(e,t){if(e.length!==t.length)return!1;for(let n=0;n<e.length;n++)if(e[n]!==t[n])return!1;return!0}const _1=e=>x.useEffect(e,g4),g4=[];function Dh(e){const t=x.useRef();return x.useEffect(()=>{t.current=e}),t.current}const $i=Symbol.for("Animated:node"),x4=e=>!!e&&e[$i]===e,qt=e=>e&&e[$i],Ep=(e,t)=>F5(e,$i,t),Sl=e=>e&&e[$i]&&e[$i].getPayload();class C1{constructor(){this.payload=void 0,Ep(this,this)}getPayload(){return this.payload||[]}}class _s extends C1{constructor(t){super(),this.done=!0,this.elapsedTime=void 0,this.lastPosition=void 0,this.lastVelocity=void 0,this.v0=void 0,this.durationProgress=0,this._value=t,M.num(this._value)&&(this.lastPosition=this._value)}static create(t){return new _s(t)}getPayload(){return[this]}getValue(){return this._value}setValue(t,n){return M.num(t)&&(this.lastPosition=t,n&&(t=Math.round(t/n)*n,this.done&&(this.lastPosition=t))),this._value===t?!1:(this._value=t,!0)}reset(){const{done:t}=this;this.done=!1,M.num(this._value)&&(this.elapsedTime=0,this.durationProgress=0,this.lastPosition=this._value,t&&(this.lastVelocity=null),this.v0=null)}}class fs extends _s{constructor(t){super(0),this._string=null,this._toString=void 0,this._toString=Mi({output:[t,t]})}static create(t){return new fs(t)}getValue(){let t=this._string;return t??(this._string=this._toString(this._value))}setValue(t){if(M.str(t)){if(t==this._string)return!1;this._string=t,this._value=1}else if(super.setValue(t))this._string=null;else return!1;return!0}reset(t){t&&(this._toString=Mi({output:[this.getValue(),t]})),this._value=0,super.reset()}}const Lo={dependencies:null};class _l extends C1{constructor(t){super(),this.source=t,this.setValue(t)}getValue(t){const n={};return en(this.source,(r,i)=>{x4(r)?n[i]=r.getValue(t):yt(r)?n[i]=Ye(r):t||(n[i]=r)}),n}setValue(t){this.source=t,this.payload=this._makePayload(t)}reset(){this.payload&&Q(this.payload,t=>t.reset())}_makePayload(t){if(t){const n=new Set;return en(t,this._addToPayload,n),Array.from(n)}}_addToPayload(t){Lo.dependencies&&yt(t)&&Lo.dependencies.add(t);const n=Sl(t);n&&Q(n,r=>this.add(r))}}class zp extends _l{constructor(t){super(t)}static create(t){return new zp(t)}getValue(){return this.source.map(t=>t.getValue())}setValue(t){const n=this.getPayload();return t.length==n.length?n.map((r,i)=>r.setValue(t[i])).some(Boolean):(super.setValue(t.map(v4)),!0)}}function v4(e){return(Nl(e)?fs:_s).create(e)}function Wd(e){const t=qt(e);return t?t.constructor:M.arr(e)?zp:Nl(e)?fs:_s}function $o(){return $o=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)Object.prototype.hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},$o.apply(this,arguments)}const Fh=(e,t)=>{const n=!M.fun(e)||e.prototype&&e.prototype.isReactComponent;return x.forwardRef((r,i)=>{const a=x.useRef(null),o=n&&x.useCallback(g=>{a.current=w4(i,g)},[i]),[l,d]=b4(r,t),c=S1(),u=()=>{const g=a.current;if(n&&!g)return;(g?t.applyAnimatedValues(g,l.getValue(!0)):!1)===!1&&c()},p=new y4(u,d),h=x.useRef();Cp(()=>(h.current=p,Q(d,g=>Ss(g,p)),()=>{h.current&&(Q(h.current.deps,g=>Li(g,h.current)),H.cancel(h.current.update))})),x.useEffect(u,[]),_1(()=>()=>{const g=h.current;Q(g.deps,y=>Li(y,g))});const w=t.getComponentProps(l.getValue());return x.createElement(e,$o({},w,{ref:o}))})};class y4{constructor(t,n){this.update=t,this.deps=n}eventObserved(t){t.type=="change"&&H.write(this.update)}}function b4(e,t){const n=new Set;return Lo.dependencies=n,e.style&&(e=$o({},e,{style:t.createAnimatedStyle(e.style)})),e=new _l(e),Lo.dependencies=null,[e,n]}function w4(e,t){return e&&(M.fun(e)?e(t):e.current=t),t}const Bh=Symbol.for("AnimatedComponent"),k4=(e,{applyAnimatedValues:t=()=>!1,createAnimatedStyle:n=i=>new _l(i),getComponentProps:r=i=>i}={})=>{const i={applyAnimatedValues:t,createAnimatedStyle:n,getComponentProps:r},a=o=>{const l=Vh(o)||"Anonymous";return M.str(o)?o=a[o]||(a[o]=Fh(o,i)):o=o[Bh]||(o[Bh]=Fh(o,i)),o.displayName=`Animated(${l})`,o};return en(e,(o,l)=>{M.arr(e)&&(l=Vh(o)),a[l]=a(o)}),{animated:a}},Vh=e=>M.str(e)?e:e&&M.str(e.displayName)?e.displayName:M.fun(e)&&e.name||null;function Te(){return Te=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)Object.prototype.hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},Te.apply(this,arguments)}function nr(e,...t){return M.fun(e)?e(...t):e}const ci=(e,t)=>e===!0||!!(t&&e&&(M.fun(e)?e(t):ct(e).includes(t))),E1=(e,t)=>M.obj(e)?t&&e[t]:e,z1=(e,t)=>e.default===!0?e[t]:e.default?e.default[t]:void 0,j4=e=>e,Tp=(e,t=j4)=>{let n=N4;e.default&&e.default!==!0&&(e=e.default,n=Object.keys(e));const r={};for(const i of n){const a=t(e[i],i);M.und(a)||(r[i]=a)}return r},N4=["config","onProps","onStart","onChange","onPause","onResume","onRest"],S4={config:1,from:1,to:1,ref:1,loop:1,reset:1,pause:1,cancel:1,reverse:1,immediate:1,default:1,delay:1,onProps:1,onStart:1,onChange:1,onPause:1,onResume:1,onRest:1,onResolve:1,items:1,trail:1,sort:1,expires:1,initial:1,enter:1,update:1,leave:1,children:1,onDestroyed:1,keys:1,callId:1,parentId:1};function _4(e){const t={};let n=0;if(en(e,(r,i)=>{S4[i]||(t[i]=r,n++)}),n)return t}function T1(e){const t=_4(e);if(t){const n={to:t};return en(e,(r,i)=>i in t||(n[i]=r)),n}return Te({},e)}function Di(e){return e=Ye(e),M.arr(e)?e.map(Di):Nl(e)?tn.createStringInterpolator({range:[0,1],output:[e,e]})(1):e}function C4(e){for(const t in e)return!0;return!1}function Gd(e){return M.fun(e)||M.arr(e)&&M.obj(e[0])}function E4(e,t){var n;(n=e.ref)==null||n.delete(e),t==null||t.delete(e)}function z4(e,t){if(t&&e.ref!==t){var n;(n=e.ref)==null||n.delete(e),t.add(e),e.ref=t}}const T4={default:{tension:170,friction:26}},Kd=Te({},T4.default,{mass:1,damping:1,easing:n4.linear,clamp:!1});class R4{constructor(){this.tension=void 0,this.friction=void 0,this.frequency=void 0,this.damping=void 0,this.mass=void 0,this.velocity=0,this.restVelocity=void 0,this.precision=void 0,this.progress=void 0,this.duration=void 0,this.easing=void 0,this.clamp=void 0,this.bounce=void 0,this.decay=void 0,this.round=void 0,Object.assign(this,Kd)}}function P4(e,t,n){n&&(n=Te({},n),Uh(n,t),t=Te({},n,t)),Uh(e,t),Object.assign(e,t);for(const o in Kd)e[o]==null&&(e[o]=Kd[o]);let{mass:r,frequency:i,damping:a}=e;return M.und(i)||(i<.01&&(i=.01),a<0&&(a=0),e.tension=Math.pow(2*Math.PI/i,2)*r,e.friction=4*Math.PI*a*r/i),e}function Uh(e,t){if(!M.und(t.decay))e.duration=void 0;else{const n=!M.und(t.tension)||!M.und(t.friction);(n||!M.und(t.frequency)||!M.und(t.damping)||!M.und(t.mass))&&(e.duration=void 0,e.decay=void 0),n&&(e.frequency=void 0)}}const Hh=[];class O4{constructor(){this.changed=!1,this.values=Hh,this.toValues=null,this.fromValues=Hh,this.to=void 0,this.from=void 0,this.config=new R4,this.immediate=!1}}function R1(e,{key:t,props:n,defaultProps:r,state:i,actions:a}){return new Promise((o,l)=>{var d;let c,u,p=ci((d=n.cancel)!=null?d:r==null?void 0:r.cancel,t);if(p)g();else{M.und(n.pause)||(i.paused=ci(n.pause,t));let y=r==null?void 0:r.pause;y!==!0&&(y=i.paused||ci(y,t)),c=nr(n.delay||0,t),y?(i.resumeQueue.add(w),a.pause()):(a.resume(),w())}function h(){i.resumeQueue.add(w),i.timeouts.delete(u),u.cancel(),c=u.time-H.now()}function w(){c>0&&!tn.skipAnimation?(i.delayed=!0,u=H.setTimeout(g,c),i.pauseQueue.add(h),i.timeouts.add(u)):g()}function g(){i.delayed&&(i.delayed=!1),i.pauseQueue.delete(h),i.timeouts.delete(u),e<=(i.cancelId||0)&&(p=!0);try{a.start(Te({},n,{callId:e,cancel:p}),o)}catch(y){l(y)}}})}const Rp=(e,t)=>t.length==1?t[0]:t.some(n=>n.cancelled)?Zr(e.get()):t.every(n=>n.noop)?P1(e.get()):Rt(e.get(),t.every(n=>n.finished)),P1=e=>({value:e,noop:!0,finished:!0,cancelled:!1}),Rt=(e,t,n=!1)=>({value:e,finished:t,cancelled:n}),Zr=e=>({value:e,cancelled:!0,finished:!1});function O1(e,t,n,r){const{callId:i,parentId:a,onRest:o}=t,{asyncTo:l,promise:d}=n;return!a&&e===l&&!t.reset?d:n.promise=(async()=>{n.asyncId=i,n.asyncTo=e;const c=Tp(t,(b,m)=>m==="onRest"?void 0:b);let u,p;const h=new Promise((b,m)=>(u=b,p=m)),w=b=>{const m=i<=(n.cancelId||0)&&Zr(r)||i!==n.asyncId&&Rt(r,!1);if(m)throw b.result=m,p(b),b},g=(b,m)=>{const v=new qh,f=new Wh;return(async()=>{if(tn.skipAnimation)throw Fi(n),f.result=Rt(r,!1),p(f),f;w(v);const k=M.obj(b)?Te({},b):Te({},m,{to:b});k.parentId=i,en(c,(S,N)=>{M.und(k[N])&&(k[N]=S)});const j=await r.start(k);return w(v),n.paused&&await new Promise(S=>{n.resumeQueue.add(S)}),j})()};let y;if(tn.skipAnimation)return Fi(n),Rt(r,!1);try{let b;M.arr(e)?b=(async m=>{for(const v of m)await g(v)})(e):b=Promise.resolve(e(g,r.stop.bind(r))),await Promise.all([b.then(u),h]),y=Rt(r.get(),!0,!1)}catch(b){if(b instanceof qh)y=b.result;else if(b instanceof Wh)y=b.result;else throw b}finally{i==n.asyncId&&(n.asyncId=a,n.asyncTo=a?l:void 0,n.promise=a?d:void 0)}return M.fun(o)&&H.batchedUpdates(()=>{o(y,r,r.item)}),y})()}function Fi(e,t){oi(e.timeouts,n=>n.cancel()),e.pauseQueue.clear(),e.resumeQueue.clear(),e.asyncId=e.asyncTo=e.promise=void 0,t&&(e.cancelId=t)}class qh extends Error{constructor(){super("An async animation has been interrupted. You see this error because you forgot to use `await` or `.catch(...)` on its returned promise."),this.result=void 0}}class Wh extends Error{constructor(){super("SkipAnimationSignal"),this.result=void 0}}const Yd=e=>e instanceof Pp;let I4=1;class Pp extends b1{constructor(...t){super(...t),this.id=I4++,this.key=void 0,this._priority=0}get priority(){return this._priority}set priority(t){this._priority!=t&&(this._priority=t,this._onPriorityChange(t))}get(){const t=qt(this);return t&&t.getValue()}to(...t){return tn.to(this,t)}interpolate(...t){return d4(),tn.to(this,t)}toJSON(){return this.get()}observerAdded(t){t==1&&this._attach()}observerRemoved(t){t==0&&this._detach()}_attach(){}_detach(){}_onChange(t,n=!1){Ai(this,{type:"change",parent:this,value:t,idle:n})}_onPriorityChange(t){this.idle||wl.sort(this),Ai(this,{type:"priority",parent:this,priority:t})}}const kr=Symbol.for("SpringPhase"),I1=1,Qd=2,Xd=4,hc=e=>(e[kr]&I1)>0,Nn=e=>(e[kr]&Qd)>0,Ds=e=>(e[kr]&Xd)>0,Gh=(e,t)=>t?e[kr]|=Qd|I1:e[kr]&=~Qd,Kh=(e,t)=>t?e[kr]|=Xd:e[kr]&=~Xd;class M4 extends Pp{constructor(t,n){if(super(),this.key=void 0,this.animation=new O4,this.queue=void 0,this.defaultProps={},this._state={paused:!1,delayed:!1,pauseQueue:new Set,resumeQueue:new Set,timeouts:new Set},this._pendingCalls=new Set,this._lastCallId=0,this._lastToId=0,this._memoizedDuration=0,!M.und(t)||!M.und(n)){const r=M.obj(t)?Te({},t):Te({},n,{from:t});M.und(r.default)&&(r.default=!0),this.start(r)}}get idle(){return!(Nn(this)||this._state.asyncTo)||Ds(this)}get goal(){return Ye(this.animation.to)}get velocity(){const t=qt(this);return t instanceof _s?t.lastVelocity||0:t.getPayload().map(n=>n.lastVelocity||0)}get hasAnimated(){return hc(this)}get isAnimating(){return Nn(this)}get isPaused(){return Ds(this)}get isDelayed(){return this._state.delayed}advance(t){let n=!0,r=!1;const i=this.animation;let{config:a,toValues:o}=i;const l=Sl(i.to);!l&&yt(i.to)&&(o=ct(Ye(i.to))),i.values.forEach((u,p)=>{if(u.done)return;const h=u.constructor==fs?1:l?l[p].lastPosition:o[p];let w=i.immediate,g=h;if(!w){if(g=u.lastPosition,a.tension<=0){u.done=!0;return}let y=u.elapsedTime+=t;const b=i.fromValues[p],m=u.v0!=null?u.v0:u.v0=M.arr(a.velocity)?a.velocity[p]:a.velocity;let v;const f=a.precision||(b==h?.005:Math.min(1,Math.abs(h-b)*.001));if(M.und(a.duration))if(a.decay){const k=a.decay===!0?.998:a.decay,j=Math.exp(-(1-k)*y);g=b+m/(1-k)*(1-j),w=Math.abs(u.lastPosition-g)<=f,v=m*j}else{v=u.lastVelocity==null?m:u.lastVelocity;const k=a.restVelocity||f/10,j=a.clamp?0:a.bounce,S=!M.und(j),N=b==h?u.v0>0:b<h;let C,O=!1;const z=1,F=Math.ceil(t/z);for(let K=0;K<F&&(C=Math.abs(v)>k,!(!C&&(w=Math.abs(h-g)<=f,w)));++K){S&&(O=g==h||g>h==N,O&&(v=-v*j,g=h));const D=-a.tension*1e-6*(g-h),q=-a.friction*.001*v,I=(D+q)/a.mass;v=v+I*z,g=g+v*z}}else{let k=1;a.duration>0&&(this._memoizedDuration!==a.duration&&(this._memoizedDuration=a.duration,u.durationProgress>0&&(u.elapsedTime=a.duration*u.durationProgress,y=u.elapsedTime+=t)),k=(a.progress||0)+y/this._memoizedDuration,k=k>1?1:k<0?0:k,u.durationProgress=k),g=b+a.easing(k)*(h-b),v=(g-u.lastPosition)/t,w=k==1}u.lastVelocity=v,Number.isNaN(g)&&(console.warn("Got NaN while animating:",this),w=!0)}l&&!l[p].done&&(w=!1),w?u.done=!0:n=!1,u.setValue(g,a.round)&&(r=!0)});const d=qt(this),c=d.getValue();if(n){const u=Ye(i.to);(c!==u||r)&&!a.decay?(d.setValue(u),this._onChange(u)):r&&a.decay&&this._onChange(c),this._stop()}else r&&this._onChange(c)}set(t){return H.batchedUpdates(()=>{this._stop(),this._focus(t),this._set(t)}),this}pause(){this._update({pause:!0})}resume(){this._update({pause:!1})}finish(){if(Nn(this)){const{to:t,config:n}=this.animation;H.batchedUpdates(()=>{this._onStart(),n.decay||this._set(t,!1),this._stop()})}return this}update(t){return(this.queue||(this.queue=[])).push(t),this}start(t,n){let r;return M.und(t)?(r=this.queue||[],this.queue=[]):r=[M.obj(t)?t:Te({},n,{to:t})],Promise.all(r.map(i=>this._update(i))).then(i=>Rp(this,i))}stop(t){const{to:n}=this.animation;return this._focus(this.get()),Fi(this._state,t&&this._lastCallId),H.batchedUpdates(()=>this._stop(n,t)),this}reset(){this._update({reset:!0})}eventObserved(t){t.type=="change"?this._start():t.type=="priority"&&(this.priority=t.priority+1)}_prepareNode(t){const n=this.key||"";let{to:r,from:i}=t;r=M.obj(r)?r[n]:r,(r==null||Gd(r))&&(r=void 0),i=M.obj(i)?i[n]:i,i==null&&(i=void 0);const a={to:r,from:i};return hc(this)||(t.reverse&&([r,i]=[i,r]),i=Ye(i),M.und(i)?qt(this)||this._set(r):this._set(i)),a}_update(t,n){let r=Te({},t);const{key:i,defaultProps:a}=this;r.default&&Object.assign(a,Tp(r,(d,c)=>/^on/.test(c)?E1(d,i):d)),Qh(this,r,"onProps"),Bs(this,"onProps",r,this);const o=this._prepareNode(r);if(Object.isFrozen(this))throw Error("Cannot animate a `SpringValue` object that is frozen. Did you forget to pass your component to `animated(...)` before animating its props?");const l=this._state;return R1(++this._lastCallId,{key:i,props:r,defaultProps:a,state:l,actions:{pause:()=>{Ds(this)||(Kh(this,!0),Xs(l.pauseQueue),Bs(this,"onPause",Rt(this,Fs(this,this.animation.to)),this))},resume:()=>{Ds(this)&&(Kh(this,!1),Nn(this)&&this._resume(),Xs(l.resumeQueue),Bs(this,"onResume",Rt(this,Fs(this,this.animation.to)),this))},start:this._merge.bind(this,o)}}).then(d=>{if(r.loop&&d.finished&&!(n&&d.noop)){const c=M1(r);if(c)return this._update(c,!0)}return d})}_merge(t,n,r){if(n.cancel)return this.stop(!0),r(Zr(this));const i=!M.und(t.to),a=!M.und(t.from);if(i||a)if(n.callId>this._lastToId)this._lastToId=n.callId;else return r(Zr(this));const{key:o,defaultProps:l,animation:d}=this,{to:c,from:u}=d;let{to:p=c,from:h=u}=t;a&&!i&&(!n.default||M.und(p))&&(p=h),n.reverse&&([p,h]=[h,p]);const w=!ln(h,u);w&&(d.from=h),h=Ye(h);const g=!ln(p,c);g&&this._focus(p);const y=Gd(n.to),{config:b}=d,{decay:m,velocity:v}=b;(i||a)&&(b.velocity=0),n.config&&!y&&P4(b,nr(n.config,o),n.config!==l.config?nr(l.config,o):void 0);let f=qt(this);if(!f||M.und(p))return r(Rt(this,!0));const k=M.und(n.reset)?a&&!n.default:!M.und(h)&&ci(n.reset,o),j=k?h:this.get(),S=Di(p),N=M.num(S)||M.arr(S)||Nl(S),C=!y&&(!N||ci(l.immediate||n.immediate,o));if(g){const K=Wd(p);if(K!==f.constructor)if(C)f=this._set(S);else throw Error(`Cannot animate between ${f.constructor.name} and ${K.name}, as the "to" prop suggests`)}const O=f.constructor;let z=yt(p),F=!1;if(!z){const K=k||!hc(this)&&w;(g||K)&&(F=ln(Di(j),S),z=!F),(!ln(d.immediate,C)&&!C||!ln(b.decay,m)||!ln(b.velocity,v))&&(z=!0)}if(F&&Nn(this)&&(d.changed&&!k?z=!0:z||this._stop(c)),!y&&((z||yt(c))&&(d.values=f.getPayload(),d.toValues=yt(p)?null:O==fs?[1]:ct(S)),d.immediate!=C&&(d.immediate=C,!C&&!k&&this._set(c)),z)){const{onRest:K}=d;Q(L4,q=>Qh(this,n,q));const D=Rt(this,Fs(this,c));Xs(this._pendingCalls,D),this._pendingCalls.add(r),d.changed&&H.batchedUpdates(()=>{d.changed=!k,K==null||K(D,this),k?nr(l.onRest,D):d.onStart==null||d.onStart(D,this)})}k&&this._set(j),y?r(O1(n.to,n,this._state,this)):z?this._start():Nn(this)&&!g?this._pendingCalls.add(r):r(P1(j))}_focus(t){const n=this.animation;t!==n.to&&(Lh(this)&&this._detach(),n.to=t,Lh(this)&&this._attach())}_attach(){let t=0;const{to:n}=this.animation;yt(n)&&(Ss(n,this),Yd(n)&&(t=n.priority+1)),this.priority=t}_detach(){const{to:t}=this.animation;yt(t)&&Li(t,this)}_set(t,n=!0){const r=Ye(t);if(!M.und(r)){const i=qt(this);if(!i||!ln(r,i.getValue())){const a=Wd(r);!i||i.constructor!=a?Ep(this,a.create(r)):i.setValue(r),i&&H.batchedUpdates(()=>{this._onChange(r,n)})}}return qt(this)}_onStart(){const t=this.animation;t.changed||(t.changed=!0,Bs(this,"onStart",Rt(this,Fs(this,t.to)),this))}_onChange(t,n){n||(this._onStart(),nr(this.animation.onChange,t,this)),nr(this.defaultProps.onChange,t,this),super._onChange(t,n)}_start(){const t=this.animation;qt(this).reset(Ye(t.to)),t.immediate||(t.fromValues=t.values.map(n=>n.lastPosition)),Nn(this)||(Gh(this,!0),Ds(this)||this._resume())}_resume(){tn.skipAnimation?this.finish():wl.start(this)}_stop(t,n){if(Nn(this)){Gh(this,!1);const r=this.animation;Q(r.values,a=>{a.done=!0}),r.toValues&&(r.onChange=r.onPause=r.onResume=void 0),Ai(this,{type:"idle",parent:this});const i=n?Zr(this.get()):Rt(this.get(),Fs(this,t??r.to));Xs(this._pendingCalls,i),r.changed&&(r.changed=!1,Bs(this,"onRest",i,this))}}}function Fs(e,t){const n=Di(t),r=Di(e.get());return ln(r,n)}function M1(e,t=e.loop,n=e.to){let r=nr(t);if(r){const i=r!==!0&&T1(r),a=(i||e).reverse,o=!i||i.reset;return Bi(Te({},e,{loop:t,default:!1,pause:void 0,to:!a||Gd(n)?n:void 0,from:o?e.from:void 0,reset:o},i))}}function Bi(e){const{to:t,from:n}=e=T1(e),r=new Set;return M.obj(t)&&Yh(t,r),M.obj(n)&&Yh(n,r),e.keys=r.size?Array.from(r):null,e}function A4(e){const t=Bi(e);return M.und(t.default)&&(t.default=Tp(t)),t}function Yh(e,t){en(e,(n,r)=>n!=null&&t.add(r))}const L4=["onStart","onRest","onChange","onPause","onResume"];function Qh(e,t,n){e.animation[n]=t[n]!==z1(t,n)?E1(t[n],e.key):void 0}function Bs(e,t,...n){var r,i,a,o;(r=(i=e.animation)[t])==null||r.call(i,...n),(a=(o=e.defaultProps)[t])==null||a.call(o,...n)}const $4=["onStart","onChange","onRest"];let D4=1,F4=class{constructor(t,n){this.id=D4++,this.springs={},this.queue=[],this.ref=void 0,this._flush=void 0,this._initialProps=void 0,this._lastAsyncId=0,this._active=new Set,this._changed=new Set,this._started=!1,this._item=void 0,this._state={paused:!1,pauseQueue:new Set,resumeQueue:new Set,timeouts:new Set},this._events={onStart:new Map,onChange:new Map,onRest:new Map},this._onFrame=this._onFrame.bind(this),n&&(this._flush=n),t&&this.start(Te({default:!0},t))}get idle(){return!this._state.asyncTo&&Object.values(this.springs).every(t=>t.idle&&!t.isDelayed&&!t.isPaused)}get item(){return this._item}set item(t){this._item=t}get(){const t={};return this.each((n,r)=>t[r]=n.get()),t}set(t){for(const n in t){const r=t[n];M.und(r)||this.springs[n].set(r)}}update(t){return t&&this.queue.push(Bi(t)),this}start(t){let{queue:n}=this;return t?n=ct(t).map(Bi):this.queue=[],this._flush?this._flush(this,n):(F1(this,n),Jd(this,n))}stop(t,n){if(t!==!!t&&(n=t),n){const r=this.springs;Q(ct(n),i=>r[i].stop(!!t))}else Fi(this._state,this._lastAsyncId),this.each(r=>r.stop(!!t));return this}pause(t){if(M.und(t))this.start({pause:!0});else{const n=this.springs;Q(ct(t),r=>n[r].pause())}return this}resume(t){if(M.und(t))this.start({pause:!1});else{const n=this.springs;Q(ct(t),r=>n[r].resume())}return this}each(t){en(this.springs,t)}_onFrame(){const{onStart:t,onChange:n,onRest:r}=this._events,i=this._active.size>0,a=this._changed.size>0;(i&&!this._started||a&&!this._started)&&(this._started=!0,oi(t,([d,c])=>{c.value=this.get(),d(c,this,this._item)}));const o=!i&&this._started,l=a||o&&r.size?this.get():null;a&&n.size&&oi(n,([d,c])=>{c.value=l,d(c,this,this._item)}),o&&(this._started=!1,oi(r,([d,c])=>{c.value=l,d(c,this,this._item)}))}eventObserved(t){if(t.type=="change")this._changed.add(t.parent),t.idle||this._active.add(t.parent);else if(t.type=="idle")this._active.delete(t.parent);else return;H.onFrame(this._onFrame)}};function Jd(e,t){return Promise.all(t.map(n=>A1(e,n))).then(n=>Rp(e,n))}async function A1(e,t,n){const{keys:r,to:i,from:a,loop:o,onRest:l,onResolve:d}=t,c=M.obj(t.default)&&t.default;o&&(t.loop=!1),i===!1&&(t.to=null),a===!1&&(t.from=null);const u=M.arr(i)||M.fun(i)?i:void 0;u?(t.to=void 0,t.onRest=void 0,c&&(c.onRest=void 0)):Q($4,y=>{const b=t[y];if(M.fun(b)){const m=e._events[y];t[y]=({finished:v,cancelled:f})=>{const k=m.get(b);k?(v||(k.finished=!1),f&&(k.cancelled=!0)):m.set(b,{value:null,finished:v||!1,cancelled:f||!1})},c&&(c[y]=t[y])}});const p=e._state;t.pause===!p.paused?(p.paused=t.pause,Xs(t.pause?p.pauseQueue:p.resumeQueue)):p.paused&&(t.pause=!0);const h=(r||Object.keys(e.springs)).map(y=>e.springs[y].start(t)),w=t.cancel===!0||z1(t,"cancel")===!0;(u||w&&p.asyncId)&&h.push(R1(++e._lastAsyncId,{props:t,state:p,actions:{pause:Ud,resume:Ud,start(y,b){w?(Fi(p,e._lastAsyncId),b(Zr(e))):(y.onRest=l,b(O1(u,y,p,e)))}}})),p.paused&&await new Promise(y=>{p.resumeQueue.add(y)});const g=Rp(e,await Promise.all(h));if(o&&g.finished&&!(n&&g.noop)){const y=M1(t,o,i);if(y)return F1(e,[y]),A1(e,y,!0)}return d&&H.batchedUpdates(()=>d(g,e,e.item)),g}function Xh(e,t){const n=Te({},e.springs);return t&&Q(ct(t),r=>{M.und(r.keys)&&(r=Bi(r)),M.obj(r.to)||(r=Te({},r,{to:void 0})),D1(n,r,i=>$1(i))}),L1(e,n),n}function L1(e,t){en(t,(n,r)=>{e.springs[r]||(e.springs[r]=n,Ss(n,e))})}function $1(e,t){const n=new M4;return n.key=e,t&&Ss(n,t),n}function D1(e,t,n){t.keys&&Q(t.keys,r=>{(e[r]||(e[r]=n(r)))._prepareNode(t)})}function F1(e,t){Q(t,n=>{D1(e.springs,n,r=>$1(r,e))})}function B4(e,t){if(e==null)return{};var n={},r=Object.keys(e),i,a;for(a=0;a<r.length;a++)i=r[a],!(t.indexOf(i)>=0)&&(n[i]=e[i]);return n}const V4=["children"],Cl=e=>{let{children:t}=e,n=B4(e,V4);const r=x.useContext(Do),i=n.pause||!!r.pause,a=n.immediate||!!r.immediate;n=h4(()=>({pause:i,immediate:a}),[i,a]);const{Provider:o}=Do;return x.createElement(o,{value:n},t)},Do=U4(Cl,{});Cl.Provider=Do.Provider;Cl.Consumer=Do.Consumer;function U4(e,t){return Object.assign(e,x.createContext(t)),e.Provider._context=e,e.Consumer._context=e,e}const H4=()=>{const e=[],t=function(i){p4();const a=[];return Q(e,(o,l)=>{if(M.und(i))a.push(o.start());else{const d=n(i,o,l);d&&a.push(o.start(d))}}),a};t.current=e,t.add=function(r){e.includes(r)||e.push(r)},t.delete=function(r){const i=e.indexOf(r);~i&&e.splice(i,1)},t.pause=function(){return Q(e,r=>r.pause(...arguments)),this},t.resume=function(){return Q(e,r=>r.resume(...arguments)),this},t.set=function(r){Q(e,i=>i.set(r))},t.start=function(r){const i=[];return Q(e,(a,o)=>{if(M.und(r))i.push(a.start());else{const l=this._getProps(r,a,o);l&&i.push(a.start(l))}}),i},t.stop=function(){return Q(e,r=>r.stop(...arguments)),this},t.update=function(r){return Q(e,(i,a)=>i.update(this._getProps(r,i,a))),this};const n=function(i,a,o){return M.fun(i)?i(o,a):i};return t._getProps=n,t};function q4(e,t,n){const r=M.fun(t)&&t;r&&!n&&(n=[]);const i=x.useMemo(()=>r||arguments.length==3?H4():void 0,[]),a=x.useRef(0),o=S1(),l=x.useMemo(()=>({ctrls:[],queue:[],flush(m,v){const f=Xh(m,v);return a.current>0&&!l.queue.length&&!Object.keys(f).some(j=>!m.springs[j])?Jd(m,v):new Promise(j=>{L1(m,f),l.queue.push(()=>{j(Jd(m,v))}),o()})}}),[]),d=x.useRef([...l.ctrls]),c=[],u=Dh(e)||0;x.useMemo(()=>{Q(d.current.slice(e,u),m=>{E4(m,i),m.stop(!0)}),d.current.length=e,p(u,e)},[e]),x.useMemo(()=>{p(0,Math.min(u,e))},n);function p(m,v){for(let f=m;f<v;f++){const k=d.current[f]||(d.current[f]=new F4(null,l.flush)),j=r?r(f,k):t[f];j&&(c[f]=A4(j))}}const h=d.current.map((m,v)=>Xh(m,c[v])),w=x.useContext(Cl),g=Dh(w),y=w!==g&&C4(w);Cp(()=>{a.current++,l.ctrls=d.current;const{queue:m}=l;m.length&&(l.queue=[],Q(m,v=>v())),Q(d.current,(v,f)=>{i==null||i.add(v),y&&v.start({default:w});const k=c[f];k&&(z4(v,k.ref),v.ref?v.queue.push(k):v.start(k))})}),_1(()=>()=>{Q(l.ctrls,m=>m.stop(!0))});const b=h.map(m=>Te({},m));return i?[b,i]:b}function Cr(e,t){const n=M.fun(e),[[r],i]=q4(1,n?e:[e],n?t||[]:t);return n||arguments.length==2?[r,i]:r}let Jh;(function(e){e.MOUNT="mount",e.ENTER="enter",e.UPDATE="update",e.LEAVE="leave"})(Jh||(Jh={}));class W4 extends Pp{constructor(t,n){super(),this.key=void 0,this.idle=!0,this.calc=void 0,this._active=new Set,this.source=t,this.calc=Mi(...n);const r=this._get(),i=Wd(r);Ep(this,i.create(r))}advance(t){const n=this._get(),r=this.get();ln(n,r)||(qt(this).setValue(n),this._onChange(n,this.idle)),!this.idle&&Zh(this._active)&&mc(this)}_get(){const t=M.arr(this.source)?this.source.map(Ye):ct(Ye(this.source));return this.calc(...t)}_start(){this.idle&&!Zh(this._active)&&(this.idle=!1,Q(Sl(this),t=>{t.done=!1}),tn.skipAnimation?(H.batchedUpdates(()=>this.advance()),mc(this)):wl.start(this))}_attach(){let t=1;Q(ct(this.source),n=>{yt(n)&&Ss(n,this),Yd(n)&&(n.idle||this._active.add(n),t=Math.max(t,n.priority+1))}),this.priority=t,this._start()}_detach(){Q(ct(this.source),t=>{yt(t)&&Li(t,this)}),this._active.clear(),mc(this)}eventObserved(t){t.type=="change"?t.idle?this.advance():(this._active.add(t.parent),this._start()):t.type=="idle"?this._active.delete(t.parent):t.type=="priority"&&(this.priority=ct(this.source).reduce((n,r)=>Math.max(n,(Yd(r)?r.priority:0)+1),0))}}function G4(e){return e.idle!==!1}function Zh(e){return!e.size||Array.from(e).every(G4)}function mc(e){e.idle||(e.idle=!0,Q(Sl(e),t=>{t.done=!0}),Ai(e,{type:"idle",parent:e}))}tn.assign({createStringInterpolator:j1,to:(e,t)=>new W4(e,t)});function Op(e,t){if(e==null)return{};var n={},r=Object.keys(e),i,a;for(a=0;a<r.length;a++)i=r[a],!(t.indexOf(i)>=0)&&(n[i]=e[i]);return n}const K4=["style","children","scrollTop","scrollLeft","viewBox"],B1=/^--/;function Y4(e,t){return t==null||typeof t=="boolean"||t===""?"":typeof t=="number"&&t!==0&&!B1.test(e)&&!(di.hasOwnProperty(e)&&di[e])?t+"px":(""+t).trim()}const em={};function Q4(e,t){if(!e.nodeType||!e.setAttribute)return!1;const n=e.nodeName==="filter"||e.parentNode&&e.parentNode.nodeName==="filter",r=t,{style:i,children:a,scrollTop:o,scrollLeft:l,viewBox:d}=r,c=Op(r,K4),u=Object.values(c),p=Object.keys(c).map(h=>n||e.hasAttribute(h)?h:em[h]||(em[h]=h.replace(/([A-Z])/g,w=>"-"+w.toLowerCase())));a!==void 0&&(e.textContent=a);for(let h in i)if(i.hasOwnProperty(h)){const w=Y4(h,i[h]);B1.test(h)?e.style.setProperty(h,w):e.style[h]=w}p.forEach((h,w)=>{e.setAttribute(h,u[w])}),o!==void 0&&(e.scrollTop=o),l!==void 0&&(e.scrollLeft=l),d!==void 0&&e.setAttribute("viewBox",d)}let di={animationIterationCount:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0};const X4=(e,t)=>e+t.charAt(0).toUpperCase()+t.substring(1),J4=["Webkit","Ms","Moz","O"];di=Object.keys(di).reduce((e,t)=>(J4.forEach(n=>e[X4(n,t)]=e[t]),e),di);const Z4=["x","y","z"],e3=/^(matrix|translate|scale|rotate|skew)/,t3=/^(translate)/,n3=/^(rotate|skew)/,gc=(e,t)=>M.num(e)&&e!==0?e+t:e,Xa=(e,t)=>M.arr(e)?e.every(n=>Xa(n,t)):M.num(e)?e===t:parseFloat(e)===t;class r3 extends _l{constructor(t){let{x:n,y:r,z:i}=t,a=Op(t,Z4);const o=[],l=[];(n||r||i)&&(o.push([n||0,r||0,i||0]),l.push(d=>[`translate3d(${d.map(c=>gc(c,"px")).join(",")})`,Xa(d,0)])),en(a,(d,c)=>{if(c==="transform")o.push([d||""]),l.push(u=>[u,u===""]);else if(e3.test(c)){if(delete a[c],M.und(d))return;const u=t3.test(c)?"px":n3.test(c)?"deg":"";o.push(ct(d)),l.push(c==="rotate3d"?([p,h,w,g])=>[`rotate3d(${p},${h},${w},${gc(g,u)})`,Xa(g,0)]:p=>[`${c}(${p.map(h=>gc(h,u)).join(",")})`,Xa(p,c.startsWith("scale")?1:0)])}}),o.length&&(a.transform=new s3(o,l)),super(a)}}class s3 extends b1{constructor(t,n){super(),this._value=null,this.inputs=t,this.transforms=n}get(){return this._value||(this._value=this._get())}_get(){let t="",n=!0;return Q(this.inputs,(r,i)=>{const a=Ye(r[0]),[o,l]=this.transforms[i](M.arr(a)?a:r.map(Ye));t+=" "+o,n=n&&l}),n?"none":t}observerAdded(t){t==1&&Q(this.inputs,n=>Q(n,r=>yt(r)&&Ss(r,this)))}observerRemoved(t){t==0&&Q(this.inputs,n=>Q(n,r=>yt(r)&&Li(r,this)))}eventObserved(t){t.type=="change"&&(this._value=null),Ai(this,t)}}const i3=["a","abbr","address","area","article","aside","audio","b","base","bdi","bdo","big","blockquote","body","br","button","canvas","caption","cite","code","col","colgroup","data","datalist","dd","del","details","dfn","dialog","div","dl","dt","em","embed","fieldset","figcaption","figure","footer","form","h1","h2","h3","h4","h5","h6","head","header","hgroup","hr","html","i","iframe","img","input","ins","kbd","keygen","label","legend","li","link","main","map","mark","menu","menuitem","meta","meter","nav","noscript","object","ol","optgroup","option","output","p","param","picture","pre","progress","q","rp","rt","ruby","s","samp","script","section","select","small","source","span","strong","style","sub","summary","sup","table","tbody","td","textarea","tfoot","th","thead","time","title","tr","track","u","ul","var","video","wbr","circle","clipPath","defs","ellipse","foreignObject","g","image","line","linearGradient","mask","path","pattern","polygon","polyline","radialGradient","rect","stop","svg","text","tspan"],a3=["scrollTop","scrollLeft"];tn.assign({batchedUpdates:Ki.unstable_batchedUpdates,createStringInterpolator:j1,colors:H5});const o3=k4(i3,{applyAnimatedValues:Q4,createAnimatedStyle:e=>new r3(e),getComponentProps:e=>Op(e,a3)}),nn=o3.animated;function l3(e){return(typeof e=="function"?e():e)||document.body}function aa(e,t){if(ta&&e){const n=l3(e);return Ki.createPortal(t,n)}return t}function c3(e){const t=x.useRef(e);return e&&(t.current=!0),!!t.current}const Ip=e=>d3(e.active,e.forceRender,e.destroyOnClose)?e.children:null;function d3(e,t,n){const r=c3(e);return t||e?!0:r?!n:!1}const u3={click:"onClick",touchstart:"onTouchStart"};function Mp(e,t){const n=Object.assign({},t.props);for(const r of e){const i=u3[r];n[i]=function(a){var o,l;a.stopPropagation(),(l=(o=t.props)[i])===null||l===void 0||l.call(o,a)}}return _.cloneElement(t,n)}const xc="adm-mask",p3={default:.55,thin:.35,thick:.75},f3={black:"0, 0, 0",white:"255, 255, 255"},h3={visible:!0,destroyOnClose:!1,forceRender:!1,color:"black",opacity:"default",disableBodyScroll:!0,getContainer:null,stopPropagation:["click"]},oa=e=>{const t=Ee(h3,e),{locale:n}=na(),r=x.useRef(null);xp(r,t.visible&&t.disableBodyScroll);const i=x.useMemo(()=>{var u;const p=(u=p3[t.opacity])!==null&&u!==void 0?u:t.opacity,h=f3[t.color];return h?`rgba(${h}, ${p})`:t.color},[t.color,t.opacity]),[a,o]=x.useState(t.visible),l=gp(),{opacity:d}=Cr({opacity:t.visible?1:0,config:{precision:.01,mass:1,tension:250,friction:30,clamp:!0},onStart:()=>{o(!0)},onRest:()=>{var u,p;l.current||(o(t.visible),t.visible?(u=t.afterShow)===null||u===void 0||u.call(t):(p=t.afterClose)===null||p===void 0||p.call(t))}}),c=Mp(t.stopPropagation,Le(t,_.createElement(nn.div,{className:xc,ref:r,"aria-hidden":!0,style:Object.assign(Object.assign({},t.style),{background:i,opacity:d,display:a?void 0:"none"}),onClick:u=>{var p;u.target===u.currentTarget&&((p=t.onMaskClick)===null||p===void 0||p.call(t,u))}},t.onMaskClick&&_.createElement("div",{className:`${xc}-aria-button`,role:"button","aria-label":n.Mask.name,onClick:t.onMaskClick}),_.createElement("div",{className:`${xc}-content`},t.children))));return _.createElement(Ip,{active:a,forceRender:t.forceRender,destroyOnClose:t.destroyOnClose},aa(t.getContainer,c))};function m3(e){return x.createElement("svg",Object.assign({width:"1em",height:"1em",viewBox:"0 0 48 48",xmlns:"http://www.w3.org/2000/svg",xmlnsXlink:"http://www.w3.org/1999/xlink"},e,{style:Object.assign({verticalAlign:"-0.125em"},e.style),className:["antd-mobile-icon",e.className].filter(Boolean).join(" ")}),x.createElement("g",{id:"AddOutline-AddOutline",stroke:"none",strokeWidth:1,fill:"none",fillRule:"evenodd"},x.createElement("g",{id:"AddOutline-add"},x.createElement("rect",{id:"AddOutline-矩形",fill:"#FFFFFF",opacity:0,x:0,y:0,width:48,height:48}),x.createElement("path",{d:"M25.1,6.5 C25.3209139,6.5 25.5,6.6790861 25.5,6.9 L25.5,22.5 L41.1,22.5 C41.3209139,22.5 41.5,22.6790861 41.5,22.9 L41.5,25.1 C41.5,25.3209139 41.3209139,25.5 41.1,25.5 L25.5,25.5 L25.5,41.1 C25.5,41.3209139 25.3209139,41.5 25.1,41.5 L22.9,41.5 C22.6790861,41.5 22.5,41.3209139 22.5,41.1 L22.5,25.5 L6.9,25.5 C6.6790861,25.5 6.5,25.3209139 6.5,25.1 L6.5,22.9 C6.5,22.6790861 6.6790861,22.5 6.9,22.5 L22.5,22.5 L22.5,6.9 C22.5,6.6790861 22.6790861,6.5 22.9,6.5 L25.1,6.5 Z",id:"AddOutline-路径",fill:"currentColor",fillRule:"nonzero"}))))}function g3(e){return x.createElement("svg",Object.assign({width:"1em",height:"1em",viewBox:"0 0 48 48",xmlns:"http://www.w3.org/2000/svg",xmlnsXlink:"http://www.w3.org/1999/xlink"},e,{style:Object.assign({verticalAlign:"-0.125em"},e.style),className:["antd-mobile-icon",e.className].filter(Boolean).join(" ")}),x.createElement("g",{id:"CheckOutline-CheckOutline",stroke:"none",strokeWidth:1,fill:"none",fillRule:"evenodd"},x.createElement("g",{id:"CheckOutline-编组"},x.createElement("rect",{id:"CheckOutline-矩形",fill:"#FFFFFF",opacity:0,x:0,y:0,width:48,height:48}),x.createElement("path",{d:"M44.309608,12.6841286 L21.2180499,35.5661955 L21.2180499,35.5661955 C20.6343343,36.1446015 19.6879443,36.1446015 19.1042286,35.5661955 C19.0538201,35.5162456 19.0077648,35.4636155 18.9660627,35.4087682 C18.9113105,35.368106 18.8584669,35.3226694 18.808302,35.2729607 L3.6903839,20.2920499 C3.53346476,20.1365529 3.53231192,19.8832895 3.68780898,19.7263704 C3.7629255,19.6505669 3.86521855,19.6079227 3.97193622,19.6079227 L7.06238923,19.6079227 C7.16784214,19.6079227 7.26902895,19.6495648 7.34393561,19.7237896 L20.160443,32.4236157 L20.160443,32.4236157 L40.656066,12.115858 C40.7309719,12.0416387 40.8321549,12 40.9376034,12 L44.0280571,12 C44.248971,12 44.4280571,12.1790861 44.4280571,12.4 C44.4280571,12.5067183 44.3854124,12.609012 44.309608,12.6841286 Z",id:"CheckOutline-路径",fill:"currentColor",fillRule:"nonzero"}))))}function Ap(e){return x.createElement("svg",Object.assign({width:"1em",height:"1em",viewBox:"0 0 48 48",xmlns:"http://www.w3.org/2000/svg",xmlnsXlink:"http://www.w3.org/1999/xlink"},e,{style:Object.assign({verticalAlign:"-0.125em"},e.style),className:["antd-mobile-icon",e.className].filter(Boolean).join(" ")}),x.createElement("g",{id:"CloseOutline-CloseOutline",stroke:"none",strokeWidth:1,fill:"none",fillRule:"evenodd"},x.createElement("g",{id:"CloseOutline-编组"},x.createElement("rect",{id:"CloseOutline-矩形",fill:"#FFFFFF",opacity:0,x:0,y:0,width:48,height:48}),x.createElement("path",{d:"M10.6085104,8.11754663 L24.1768397,21.8195031 L24.1768397,21.8195031 L37.7443031,8.1175556 C37.8194278,8.04168616 37.9217669,7.999 38.0285372,7.999 L41.1040268,7.999 C41.3249407,7.999 41.5040268,8.1780861 41.5040268,8.399 C41.5040268,8.50440471 41.4624226,8.60554929 41.3882578,8.68044752 L26.2773302,23.9408235 L26.2773302,23.9408235 L41.5021975,39.3175645 C41.65763,39.4745475 41.6563731,39.7278104 41.4993901,39.8832429 C41.4244929,39.9574004 41.3233534,39.999 41.2179546,39.999 L38.1434012,39.999 C38.0366291,39.999 37.9342885,39.9563124 37.8591634,39.8804408 L24.1768397,26.0621438 L24.1768397,26.0621438 L10.4936501,39.8804497 C10.4185257,39.9563159 10.3161889,39.999 10.2094212,39.999 L7.13584526,39.999 C6.91493136,39.999 6.73584526,39.8199139 6.73584526,39.599 C6.73584526,39.4936017 6.77744443,39.3924627 6.85160121,39.3175656 L22.0763492,23.9408235 L22.0763492,23.9408235 L6.96554081,8.68044639 C6.81010226,8.52346929 6.81134951,8.27020637 6.9683266,8.11476782 C7.04322474,8.04060377 7.14436883,7.999 7.24977299,7.999 L10.3242852,7.999 C10.4310511,7.999 10.5333863,8.04168267 10.6085104,8.11754663 Z",id:"CloseOutline-路径",fill:"currentColor",fillRule:"nonzero"}))))}const V1={closeOnMaskClick:!1,closeIcon:_.createElement(Ap,null),destroyOnClose:!1,disableBodyScroll:!0,forceRender:!1,getContainer:()=>document.body,mask:!0,showCloseButton:!1,stopPropagation:["click"],visible:!1};function U1(e){const[t,n]=x.useState(e);return Un(()=>{n(e)},[e]),t}function x3(e,t,n){return Math.max(t,Math.min(e,n))}const _e={toVector(e,t){return e===void 0&&(e=t),Array.isArray(e)?e:[e,e]},add(e,t){return[e[0]+t[0],e[1]+t[1]]},sub(e,t){return[e[0]-t[0],e[1]-t[1]]},addTo(e,t){e[0]+=t[0],e[1]+=t[1]},subTo(e,t){e[0]-=t[0],e[1]-=t[1]}};function tm(e,t,n){return t===0||Math.abs(t)===1/0?Math.pow(e,n*5):e*t*n/(t+n*e)}function nm(e,t,n,r=.15){return r===0?x3(e,t,n):e<t?-tm(t-e,n-t,r)+t:e>n?+tm(e-n,n-t,r)+n:e}function v3(e,[t,n],[r,i]){const[[a,o],[l,d]]=e;return[nm(t,a,o,r),nm(n,l,d,i)]}function y3(e,t){if(typeof e!="object"||e===null)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var r=n.call(e,t);if(typeof r!="object")return r;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}function b3(e){var t=y3(e,"string");return typeof t=="symbol"?t:String(t)}function Fe(e,t,n){return t=b3(t),t in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function rm(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(i){return Object.getOwnPropertyDescriptor(e,i).enumerable})),n.push.apply(n,r)}return n}function me(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?rm(Object(n),!0).forEach(function(r){Fe(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):rm(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}const H1={pointer:{start:"down",change:"move",end:"up"},mouse:{start:"down",change:"move",end:"up"},touch:{start:"start",change:"move",end:"end"},gesture:{start:"start",change:"change",end:"end"}};function sm(e){return e?e[0].toUpperCase()+e.slice(1):""}const w3=["enter","leave"];function k3(e=!1,t){return e&&!w3.includes(t)}function j3(e,t="",n=!1){const r=H1[e],i=r&&r[t]||t;return"on"+sm(e)+sm(i)+(k3(n,i)?"Capture":"")}const N3=["gotpointercapture","lostpointercapture"];function S3(e){let t=e.substring(2).toLowerCase();const n=!!~t.indexOf("passive");n&&(t=t.replace("passive",""));const r=N3.includes(t)?"capturecapture":"capture",i=!!~t.indexOf(r);return i&&(t=t.replace("capture","")),{device:t,capture:i,passive:n}}function _3(e,t=""){const n=H1[e],r=n&&n[t]||t;return e+r}function El(e){return"touches"in e}function q1(e){return El(e)?"touch":"pointerType"in e?e.pointerType:"mouse"}function C3(e){return Array.from(e.touches).filter(t=>{var n,r;return t.target===e.currentTarget||((n=e.currentTarget)===null||n===void 0||(r=n.contains)===null||r===void 0?void 0:r.call(n,t.target))})}function E3(e){return e.type==="touchend"||e.type==="touchcancel"?e.changedTouches:e.targetTouches}function W1(e){return El(e)?E3(e)[0]:e}function Zd(e,t){try{const n=t.clientX-e.clientX,r=t.clientY-e.clientY,i=(t.clientX+e.clientX)/2,a=(t.clientY+e.clientY)/2,o=Math.hypot(n,r);return{angle:-(Math.atan2(n,r)*180)/Math.PI,distance:o,origin:[i,a]}}catch{}return null}function z3(e){return C3(e).map(t=>t.identifier)}function im(e,t){const[n,r]=Array.from(e.touches).filter(i=>t.includes(i.identifier));return Zd(n,r)}function vc(e){const t=W1(e);return El(e)?t.identifier:t.pointerId}function am(e){const t=W1(e);return[t.clientX,t.clientY]}const om=40,lm=800;function T3(e){let{deltaX:t,deltaY:n,deltaMode:r}=e;return r===1?(t*=om,n*=om):r===2&&(t*=lm,n*=lm),[t,n]}function R3(e){const t={};if("buttons"in e&&(t.buttons=e.buttons),"shiftKey"in e){const{shiftKey:n,altKey:r,metaKey:i,ctrlKey:a}=e;Object.assign(t,{shiftKey:n,altKey:r,metaKey:i,ctrlKey:a})}return t}function Fo(e,...t){return typeof e=="function"?e(...t):e}function P3(){}function O3(...e){return e.length===0?P3:e.length===1?e[0]:function(){let t;for(const n of e)t=n.apply(this,arguments)||t;return t}}function cm(e,t){return Object.assign({},t,e||{})}const I3=32;class G1{constructor(t,n,r){this.ctrl=t,this.args=n,this.key=r,this.state||(this.state={},this.computeValues([0,0]),this.computeInitial(),this.init&&this.init(),this.reset())}get state(){return this.ctrl.state[this.key]}set state(t){this.ctrl.state[this.key]=t}get shared(){return this.ctrl.state.shared}get eventStore(){return this.ctrl.gestureEventStores[this.key]}get timeoutStore(){return this.ctrl.gestureTimeoutStores[this.key]}get config(){return this.ctrl.config[this.key]}get sharedConfig(){return this.ctrl.config.shared}get handler(){return this.ctrl.handlers[this.key]}reset(){const{state:t,shared:n,ingKey:r,args:i}=this;n[r]=t._active=t.active=t._blocked=t._force=!1,t._step=[!1,!1],t.intentional=!1,t._movement=[0,0],t._distance=[0,0],t._direction=[0,0],t._delta=[0,0],t._bounds=[[-1/0,1/0],[-1/0,1/0]],t.args=i,t.axis=void 0,t.memo=void 0,t.elapsedTime=t.timeDelta=0,t.direction=[0,0],t.distance=[0,0],t.overflow=[0,0],t._movementBound=[!1,!1],t.velocity=[0,0],t.movement=[0,0],t.delta=[0,0],t.timeStamp=0}start(t){const n=this.state,r=this.config;n._active||(this.reset(),this.computeInitial(),n._active=!0,n.target=t.target,n.currentTarget=t.currentTarget,n.lastOffset=r.from?Fo(r.from,n):n.offset,n.offset=n.lastOffset,n.startTime=n.timeStamp=t.timeStamp)}computeValues(t){const n=this.state;n._values=t,n.values=this.config.transform(t)}computeInitial(){const t=this.state;t._initial=t._values,t.initial=t.values}compute(t){const{state:n,config:r,shared:i}=this;n.args=this.args;let a=0;if(t&&(n.event=t,r.preventDefault&&t.cancelable&&n.event.preventDefault(),n.type=t.type,i.touches=this.ctrl.pointerIds.size||this.ctrl.touchIds.size,i.locked=!!document.pointerLockElement,Object.assign(i,R3(t)),i.down=i.pressed=i.buttons%2===1||i.touches>0,a=t.timeStamp-n.timeStamp,n.timeStamp=t.timeStamp,n.elapsedTime=n.timeStamp-n.startTime),n._active){const S=n._delta.map(Math.abs);_e.addTo(n._distance,S)}this.axisIntent&&this.axisIntent(t);const[o,l]=n._movement,[d,c]=r.threshold,{_step:u,values:p}=n;if(r.hasCustomTransform?(u[0]===!1&&(u[0]=Math.abs(o)>=d&&p[0]),u[1]===!1&&(u[1]=Math.abs(l)>=c&&p[1])):(u[0]===!1&&(u[0]=Math.abs(o)>=d&&Math.sign(o)*d),u[1]===!1&&(u[1]=Math.abs(l)>=c&&Math.sign(l)*c)),n.intentional=u[0]!==!1||u[1]!==!1,!n.intentional)return;const h=[0,0];if(r.hasCustomTransform){const[S,N]=p;h[0]=u[0]!==!1?S-u[0]:0,h[1]=u[1]!==!1?N-u[1]:0}else h[0]=u[0]!==!1?o-u[0]:0,h[1]=u[1]!==!1?l-u[1]:0;this.restrictToAxis&&!n._blocked&&this.restrictToAxis(h);const w=n.offset,g=n._active&&!n._blocked||n.active;g&&(n.first=n._active&&!n.active,n.last=!n._active&&n.active,n.active=i[this.ingKey]=n._active,t&&(n.first&&("bounds"in r&&(n._bounds=Fo(r.bounds,n)),this.setup&&this.setup()),n.movement=h,this.computeOffset()));const[y,b]=n.offset,[[m,v],[f,k]]=n._bounds;n.overflow=[y<m?-1:y>v?1:0,b<f?-1:b>k?1:0],n._movementBound[0]=n.overflow[0]?n._movementBound[0]===!1?n._movement[0]:n._movementBound[0]:!1,n._movementBound[1]=n.overflow[1]?n._movementBound[1]===!1?n._movement[1]:n._movementBound[1]:!1;const j=n._active?r.rubberband||[0,0]:[0,0];if(n.offset=v3(n._bounds,n.offset,j),n.delta=_e.sub(n.offset,w),this.computeMovement(),g&&(!n.last||a>I3)){n.delta=_e.sub(n.offset,w);const S=n.delta.map(Math.abs);_e.addTo(n.distance,S),n.direction=n.delta.map(Math.sign),n._direction=n._delta.map(Math.sign),!n.first&&a>0&&(n.velocity=[S[0]/a,S[1]/a],n.timeDelta=a)}}emit(){const t=this.state,n=this.shared,r=this.config;if(t._active||this.clean(),(t._blocked||!t.intentional)&&!t._force&&!r.triggerAllEvents)return;const i=this.handler(me(me(me({},n),t),{},{[this.aliasKey]:t.values}));i!==void 0&&(t.memo=i)}clean(){this.eventStore.clean(),this.timeoutStore.clean()}}function M3([e,t],n){const r=Math.abs(e),i=Math.abs(t);if(r>i&&r>n)return"x";if(i>r&&i>n)return"y"}class A3 extends G1{constructor(...t){super(...t),Fe(this,"aliasKey","xy")}reset(){super.reset(),this.state.axis=void 0}init(){this.state.offset=[0,0],this.state.lastOffset=[0,0]}computeOffset(){this.state.offset=_e.add(this.state.lastOffset,this.state.movement)}computeMovement(){this.state.movement=_e.sub(this.state.offset,this.state.lastOffset)}axisIntent(t){const n=this.state,r=this.config;if(!n.axis&&t){const i=typeof r.axisThreshold=="object"?r.axisThreshold[q1(t)]:r.axisThreshold;n.axis=M3(n._movement,i)}n._blocked=(r.lockDirection||!!r.axis)&&!n.axis||!!r.axis&&r.axis!==n.axis}restrictToAxis(t){if(this.config.axis||this.config.lockDirection)switch(this.state.axis){case"x":t[1]=0;break;case"y":t[0]=0;break}}}const L3=e=>e,dm=.15,K1={enabled(e=!0){return e},eventOptions(e,t,n){return me(me({},n.shared.eventOptions),e)},preventDefault(e=!1){return e},triggerAllEvents(e=!1){return e},rubberband(e=0){switch(e){case!0:return[dm,dm];case!1:return[0,0];default:return _e.toVector(e)}},from(e){if(typeof e=="function")return e;if(e!=null)return _e.toVector(e)},transform(e,t,n){const r=e||n.shared.transform;return this.hasCustomTransform=!!r,r||L3},threshold(e){return _e.toVector(e,0)}},$3=0,la=me(me({},K1),{},{axis(e,t,{axis:n}){if(this.lockDirection=n==="lock",!this.lockDirection)return n},axisThreshold(e=$3){return e},bounds(e={}){if(typeof e=="function")return a=>la.bounds(e(a));if("current"in e)return()=>e.current;if(typeof HTMLElement=="function"&&e instanceof HTMLElement)return e;const{left:t=-1/0,right:n=1/0,top:r=-1/0,bottom:i=1/0}=e;return[[t,n],[r,i]]}}),um={ArrowRight:(e,t=1)=>[e*t,0],ArrowLeft:(e,t=1)=>[-1*e*t,0],ArrowUp:(e,t=1)=>[0,-1*e*t],ArrowDown:(e,t=1)=>[0,e*t]};class D3 extends A3{constructor(...t){super(...t),Fe(this,"ingKey","dragging")}reset(){super.reset();const t=this.state;t._pointerId=void 0,t._pointerActive=!1,t._keyboardActive=!1,t._preventScroll=!1,t._delayed=!1,t.swipe=[0,0],t.tap=!1,t.canceled=!1,t.cancel=this.cancel.bind(this)}setup(){const t=this.state;if(t._bounds instanceof HTMLElement){const n=t._bounds.getBoundingClientRect(),r=t.currentTarget.getBoundingClientRect(),i={left:n.left-r.left+t.offset[0],right:n.right-r.right+t.offset[0],top:n.top-r.top+t.offset[1],bottom:n.bottom-r.bottom+t.offset[1]};t._bounds=la.bounds(i)}}cancel(){const t=this.state;t.canceled||(t.canceled=!0,t._active=!1,setTimeout(()=>{this.compute(),this.emit()},0))}setActive(){this.state._active=this.state._pointerActive||this.state._keyboardActive}clean(){this.pointerClean(),this.state._pointerActive=!1,this.state._keyboardActive=!1,super.clean()}pointerDown(t){const n=this.config,r=this.state;if(t.buttons!=null&&(Array.isArray(n.pointerButtons)?!n.pointerButtons.includes(t.buttons):n.pointerButtons!==-1&&n.pointerButtons!==t.buttons))return;const i=this.ctrl.setEventIds(t);n.pointerCapture&&t.target.setPointerCapture(t.pointerId),!(i&&i.size>1&&r._pointerActive)&&(this.start(t),this.setupPointer(t),r._pointerId=vc(t),r._pointerActive=!0,this.computeValues(am(t)),this.computeInitial(),n.preventScrollAxis&&q1(t)!=="mouse"?(r._active=!1,this.setupScrollPrevention(t)):n.delay>0?(this.setupDelayTrigger(t),n.triggerAllEvents&&(this.compute(t),this.emit())):this.startPointerDrag(t))}startPointerDrag(t){const n=this.state;n._active=!0,n._preventScroll=!0,n._delayed=!1,this.compute(t),this.emit()}pointerMove(t){const n=this.state,r=this.config;if(!n._pointerActive)return;const i=vc(t);if(n._pointerId!==void 0&&i!==n._pointerId)return;const a=am(t);if(document.pointerLockElement===t.target?n._delta=[t.movementX,t.movementY]:(n._delta=_e.sub(a,n._values),this.computeValues(a)),_e.addTo(n._movement,n._delta),this.compute(t),n._delayed&&n.intentional){this.timeoutStore.remove("dragDelay"),n.active=!1,this.startPointerDrag(t);return}if(r.preventScrollAxis&&!n._preventScroll)if(n.axis)if(n.axis===r.preventScrollAxis||r.preventScrollAxis==="xy"){n._active=!1,this.clean();return}else{this.timeoutStore.remove("startPointerDrag"),this.startPointerDrag(t);return}else return;this.emit()}pointerUp(t){this.ctrl.setEventIds(t);try{this.config.pointerCapture&&t.target.hasPointerCapture(t.pointerId)&&t.target.releasePointerCapture(t.pointerId)}catch{}const n=this.state,r=this.config;if(!n._active||!n._pointerActive)return;const i=vc(t);if(n._pointerId!==void 0&&i!==n._pointerId)return;this.state._pointerActive=!1,this.setActive(),this.compute(t);const[a,o]=n._distance;if(n.tap=a<=r.tapsThreshold&&o<=r.tapsThreshold,n.tap&&r.filterTaps)n._force=!0;else{const[l,d]=n._delta,[c,u]=n._movement,[p,h]=r.swipe.velocity,[w,g]=r.swipe.distance,y=r.swipe.duration;if(n.elapsedTime<y){const b=Math.abs(l/n.timeDelta),m=Math.abs(d/n.timeDelta);b>p&&Math.abs(c)>w&&(n.swipe[0]=Math.sign(l)),m>h&&Math.abs(u)>g&&(n.swipe[1]=Math.sign(d))}}this.emit()}pointerClick(t){!this.state.tap&&t.detail>0&&(t.preventDefault(),t.stopPropagation())}setupPointer(t){const n=this.config,r=n.device;n.pointerLock&&t.currentTarget.requestPointerLock(),n.pointerCapture||(this.eventStore.add(this.sharedConfig.window,r,"change",this.pointerMove.bind(this)),this.eventStore.add(this.sharedConfig.window,r,"end",this.pointerUp.bind(this)),this.eventStore.add(this.sharedConfig.window,r,"cancel",this.pointerUp.bind(this)))}pointerClean(){this.config.pointerLock&&document.pointerLockElement===this.state.currentTarget&&document.exitPointerLock()}preventScroll(t){this.state._preventScroll&&t.cancelable&&t.preventDefault()}setupScrollPrevention(t){this.state._preventScroll=!1,F3(t);const n=this.eventStore.add(this.sharedConfig.window,"touch","change",this.preventScroll.bind(this),{passive:!1});this.eventStore.add(this.sharedConfig.window,"touch","end",n),this.eventStore.add(this.sharedConfig.window,"touch","cancel",n),this.timeoutStore.add("startPointerDrag",this.startPointerDrag.bind(this),this.config.preventScrollDelay,t)}setupDelayTrigger(t){this.state._delayed=!0,this.timeoutStore.add("dragDelay",()=>{this.state._step=[0,0],this.startPointerDrag(t)},this.config.delay)}keyDown(t){const n=um[t.key];if(n){const r=this.state,i=t.shiftKey?10:t.altKey?.1:1;this.start(t),r._delta=n(this.config.keyboardDisplacement,i),r._keyboardActive=!0,_e.addTo(r._movement,r._delta),this.compute(t),this.emit()}}keyUp(t){t.key in um&&(this.state._keyboardActive=!1,this.setActive(),this.compute(t),this.emit())}bind(t){const n=this.config.device;t(n,"start",this.pointerDown.bind(this)),this.config.pointerCapture&&(t(n,"change",this.pointerMove.bind(this)),t(n,"end",this.pointerUp.bind(this)),t(n,"cancel",this.pointerUp.bind(this)),t("lostPointerCapture","",this.pointerUp.bind(this))),this.config.keys&&(t("key","down",this.keyDown.bind(this)),t("key","up",this.keyUp.bind(this))),this.config.filterTaps&&t("click","",this.pointerClick.bind(this),{capture:!0,passive:!1})}}function F3(e){"persist"in e&&typeof e.persist=="function"&&e.persist()}const ca=typeof window<"u"&&window.document&&window.document.createElement;function Y1(){return ca&&"ontouchstart"in window}function B3(){return Y1()||ca&&window.navigator.maxTouchPoints>1}function V3(){return ca&&"onpointerdown"in window}function U3(){return ca&&"exitPointerLock"in window.document}function H3(){try{return"constructor"in GestureEvent}catch{return!1}}const bt={isBrowser:ca,gesture:H3(),touch:Y1(),touchscreen:B3(),pointer:V3(),pointerLock:U3()},q3=250,W3=180,G3=.5,K3=50,Y3=250,Q3=10,pm={mouse:0,touch:0,pen:8},X3=me(me({},la),{},{device(e,t,{pointer:{touch:n=!1,lock:r=!1,mouse:i=!1}={}}){return this.pointerLock=r&&bt.pointerLock,bt.touch&&n?"touch":this.pointerLock?"mouse":bt.pointer&&!i?"pointer":bt.touch?"touch":"mouse"},preventScrollAxis(e,t,{preventScroll:n}){if(this.preventScrollDelay=typeof n=="number"?n:n||n===void 0&&e?q3:void 0,!(!bt.touchscreen||n===!1))return e||(n!==void 0?"y":void 0)},pointerCapture(e,t,{pointer:{capture:n=!0,buttons:r=1,keys:i=!0}={}}){return this.pointerButtons=r,this.keys=i,!this.pointerLock&&this.device==="pointer"&&n},threshold(e,t,{filterTaps:n=!1,tapsThreshold:r=3,axis:i=void 0}){const a=_e.toVector(e,n?r:i?1:0);return this.filterTaps=n,this.tapsThreshold=r,a},swipe({velocity:e=G3,distance:t=K3,duration:n=Y3}={}){return{velocity:this.transform(_e.toVector(e)),distance:this.transform(_e.toVector(t)),duration:n}},delay(e=0){switch(e){case!0:return W3;case!1:return 0;default:return e}},axisThreshold(e){return e?me(me({},pm),e):pm},keyboardDisplacement(e=Q3){return e}});function J3(e){const[t,n]=e.overflow,[r,i]=e._delta,[a,o]=e._direction;(t<0&&r>0&&a<0||t>0&&r<0&&a>0)&&(e._movement[0]=e._movementBound[0]),(n<0&&i>0&&o<0||n>0&&i<0&&o>0)&&(e._movement[1]=e._movementBound[1])}const Z3=30,e6=100;class t6 extends G1{constructor(...t){super(...t),Fe(this,"ingKey","pinching"),Fe(this,"aliasKey","da")}init(){this.state.offset=[1,0],this.state.lastOffset=[1,0],this.state._pointerEvents=new Map}reset(){super.reset();const t=this.state;t._touchIds=[],t.canceled=!1,t.cancel=this.cancel.bind(this),t.turns=0}computeOffset(){const{type:t,movement:n,lastOffset:r}=this.state;t==="wheel"?this.state.offset=_e.add(n,r):this.state.offset=[(1+n[0])*r[0],n[1]+r[1]]}computeMovement(){const{offset:t,lastOffset:n}=this.state;this.state.movement=[t[0]/n[0],t[1]-n[1]]}axisIntent(){const t=this.state,[n,r]=t._movement;if(!t.axis){const i=Math.abs(n)*Z3-Math.abs(r);i<0?t.axis="angle":i>0&&(t.axis="scale")}}restrictToAxis(t){this.config.lockDirection&&(this.state.axis==="scale"?t[1]=0:this.state.axis==="angle"&&(t[0]=0))}cancel(){const t=this.state;t.canceled||setTimeout(()=>{t.canceled=!0,t._active=!1,this.compute(),this.emit()},0)}touchStart(t){this.ctrl.setEventIds(t);const n=this.state,r=this.ctrl.touchIds;if(n._active&&n._touchIds.every(a=>r.has(a))||r.size<2)return;this.start(t),n._touchIds=Array.from(r).slice(0,2);const i=im(t,n._touchIds);i&&this.pinchStart(t,i)}pointerStart(t){if(t.buttons!=null&&t.buttons%2!==1)return;this.ctrl.setEventIds(t),t.target.setPointerCapture(t.pointerId);const n=this.state,r=n._pointerEvents,i=this.ctrl.pointerIds;if(n._active&&Array.from(r.keys()).every(o=>i.has(o))||(r.size<2&&r.set(t.pointerId,t),n._pointerEvents.size<2))return;this.start(t);const a=Zd(...Array.from(r.values()));a&&this.pinchStart(t,a)}pinchStart(t,n){const r=this.state;r.origin=n.origin,this.computeValues([n.distance,n.angle]),this.computeInitial(),this.compute(t),this.emit()}touchMove(t){if(!this.state._active)return;const n=im(t,this.state._touchIds);n&&this.pinchMove(t,n)}pointerMove(t){const n=this.state._pointerEvents;if(n.has(t.pointerId)&&n.set(t.pointerId,t),!this.state._active)return;const r=Zd(...Array.from(n.values()));r&&this.pinchMove(t,r)}pinchMove(t,n){const r=this.state,i=r._values[1],a=n.angle-i;let o=0;Math.abs(a)>270&&(o+=Math.sign(a)),this.computeValues([n.distance,n.angle-360*o]),r.origin=n.origin,r.turns=o,r._movement=[r._values[0]/r._initial[0]-1,r._values[1]-r._initial[1]],this.compute(t),this.emit()}touchEnd(t){this.ctrl.setEventIds(t),this.state._active&&this.state._touchIds.some(n=>!this.ctrl.touchIds.has(n))&&(this.state._active=!1,this.compute(t),this.emit())}pointerEnd(t){const n=this.state;this.ctrl.setEventIds(t);try{t.target.releasePointerCapture(t.pointerId)}catch{}n._pointerEvents.has(t.pointerId)&&n._pointerEvents.delete(t.pointerId),n._active&&n._pointerEvents.size<2&&(n._active=!1,this.compute(t),this.emit())}gestureStart(t){t.cancelable&&t.preventDefault();const n=this.state;n._active||(this.start(t),this.computeValues([t.scale,t.rotation]),n.origin=[t.clientX,t.clientY],this.compute(t),this.emit())}gestureMove(t){if(t.cancelable&&t.preventDefault(),!this.state._active)return;const n=this.state;this.computeValues([t.scale,t.rotation]),n.origin=[t.clientX,t.clientY];const r=n._movement;n._movement=[t.scale-1,t.rotation],n._delta=_e.sub(n._movement,r),this.compute(t),this.emit()}gestureEnd(t){this.state._active&&(this.state._active=!1,this.compute(t),this.emit())}wheel(t){const n=this.config.modifierKey;n&&(Array.isArray(n)?!n.find(r=>t[r]):!t[n])||(this.state._active?this.wheelChange(t):this.wheelStart(t),this.timeoutStore.add("wheelEnd",this.wheelEnd.bind(this)))}wheelStart(t){this.start(t),this.wheelChange(t)}wheelChange(t){"uv"in t||t.cancelable&&t.preventDefault();const r=this.state;r._delta=[-T3(t)[1]/e6*r.offset[0],0],_e.addTo(r._movement,r._delta),J3(r),this.state.origin=[t.clientX,t.clientY],this.compute(t),this.emit()}wheelEnd(){this.state._active&&(this.state._active=!1,this.compute(),this.emit())}bind(t){const n=this.config.device;n&&(t(n,"start",this[n+"Start"].bind(this)),t(n,"change",this[n+"Move"].bind(this)),t(n,"end",this[n+"End"].bind(this)),t(n,"cancel",this[n+"End"].bind(this)),t("lostPointerCapture","",this[n+"End"].bind(this))),this.config.pinchOnWheel&&t("wheel","",this.wheel.bind(this),{passive:!1})}}const n6=me(me({},K1),{},{device(e,t,{shared:n,pointer:{touch:r=!1}={}}){if(n.target&&!bt.touch&&bt.gesture)return"gesture";if(bt.touch&&r)return"touch";if(bt.touchscreen){if(bt.pointer)return"pointer";if(bt.touch)return"touch"}},bounds(e,t,{scaleBounds:n={},angleBounds:r={}}){const i=o=>{const l=cm(Fo(n,o),{min:-1/0,max:1/0});return[l.min,l.max]},a=o=>{const l=cm(Fo(r,o),{min:-1/0,max:1/0});return[l.min,l.max]};return typeof n!="function"&&typeof r!="function"?[i(),a()]:o=>[i(o),a(o)]},threshold(e,t,n){return this.lockDirection=n.axis==="lock",_e.toVector(e,this.lockDirection?[.1,3]:0)},modifierKey(e){return e===void 0?"ctrlKey":e},pinchOnWheel(e=!0){return e}});me(me({},la),{},{mouseOnly:(e=!0)=>e});me(me({},la),{},{mouseOnly:(e=!0)=>e});const Lp=new Map,eu=new Map;function Q1(e){Lp.set(e.key,e.engine),eu.set(e.key,e.resolver)}const X1={key:"drag",engine:D3,resolver:X3},r6={key:"pinch",engine:t6,resolver:n6};function s6(e,t){if(e==null)return{};var n={},r=Object.keys(e),i,a;for(a=0;a<r.length;a++)i=r[a],!(t.indexOf(i)>=0)&&(n[i]=e[i]);return n}function i6(e,t){if(e==null)return{};var n=s6(e,t),r,i;if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);for(i=0;i<a.length;i++)r=a[i],!(t.indexOf(r)>=0)&&Object.prototype.propertyIsEnumerable.call(e,r)&&(n[r]=e[r])}return n}const a6={target(e){if(e)return()=>"current"in e?e.current:e},enabled(e=!0){return e},window(e=bt.isBrowser?window:void 0){return e},eventOptions({passive:e=!0,capture:t=!1}={}){return{passive:e,capture:t}},transform(e){return e}},o6=["target","eventOptions","window","enabled","transform"];function Ja(e={},t){const n={};for(const[r,i]of Object.entries(t))switch(typeof i){case"function":n[r]=i.call(n,e[r],r,e);break;case"object":n[r]=Ja(e[r],i);break;case"boolean":i&&(n[r]=e[r]);break}return n}function l6(e,t,n={}){const r=e,{target:i,eventOptions:a,window:o,enabled:l,transform:d}=r,c=i6(r,o6);if(n.shared=Ja({target:i,eventOptions:a,window:o,enabled:l,transform:d},a6),t){const u=eu.get(t);n[t]=Ja(me({shared:n.shared},c),u)}else for(const u in c){const p=eu.get(u);p&&(n[u]=Ja(me({shared:n.shared},c[u]),p))}return n}class J1{constructor(t,n){Fe(this,"_listeners",new Set),this._ctrl=t,this._gestureKey=n}add(t,n,r,i,a){const o=this._listeners,l=_3(n,r),d=this._gestureKey?this._ctrl.config[this._gestureKey].eventOptions:{},c=me(me({},d),a);t.addEventListener(l,i,c);const u=()=>{t.removeEventListener(l,i,c),o.delete(u)};return o.add(u),u}clean(){this._listeners.forEach(t=>t()),this._listeners.clear()}}class c6{constructor(){Fe(this,"_timeouts",new Map)}add(t,n,r=140,...i){this.remove(t),this._timeouts.set(t,window.setTimeout(n,r,...i))}remove(t){const n=this._timeouts.get(t);n&&window.clearTimeout(n)}clean(){this._timeouts.forEach(t=>void window.clearTimeout(t)),this._timeouts.clear()}}class d6{constructor(t){Fe(this,"gestures",new Set),Fe(this,"_targetEventStore",new J1(this)),Fe(this,"gestureEventStores",{}),Fe(this,"gestureTimeoutStores",{}),Fe(this,"handlers",{}),Fe(this,"config",{}),Fe(this,"pointerIds",new Set),Fe(this,"touchIds",new Set),Fe(this,"state",{shared:{shiftKey:!1,metaKey:!1,ctrlKey:!1,altKey:!1}}),u6(this,t)}setEventIds(t){if(El(t))return this.touchIds=new Set(z3(t)),this.touchIds;if("pointerId"in t)return t.type==="pointerup"||t.type==="pointercancel"?this.pointerIds.delete(t.pointerId):t.type==="pointerdown"&&this.pointerIds.add(t.pointerId),this.pointerIds}applyHandlers(t,n){this.handlers=t,this.nativeHandlers=n}applyConfig(t,n){this.config=l6(t,n,this.config)}clean(){this._targetEventStore.clean();for(const t of this.gestures)this.gestureEventStores[t].clean(),this.gestureTimeoutStores[t].clean()}effect(){return this.config.shared.target&&this.bind(),()=>this._targetEventStore.clean()}bind(...t){const n=this.config.shared,r={};let i;if(!(n.target&&(i=n.target(),!i))){if(n.enabled){for(const o of this.gestures){const l=this.config[o],d=fm(r,l.eventOptions,!!i);if(l.enabled){const c=Lp.get(o);new c(this,t,o).bind(d)}}const a=fm(r,n.eventOptions,!!i);for(const o in this.nativeHandlers)a(o,"",l=>this.nativeHandlers[o](me(me({},this.state.shared),{},{event:l,args:t})),void 0,!0)}for(const a in r)r[a]=O3(...r[a]);if(!i)return r;for(const a in r){const{device:o,capture:l,passive:d}=S3(a);this._targetEventStore.add(i,o,"",r[a],{capture:l,passive:d})}}}}function Rr(e,t){e.gestures.add(t),e.gestureEventStores[t]=new J1(e,t),e.gestureTimeoutStores[t]=new c6}function u6(e,t){t.drag&&Rr(e,"drag"),t.wheel&&Rr(e,"wheel"),t.scroll&&Rr(e,"scroll"),t.move&&Rr(e,"move"),t.pinch&&Rr(e,"pinch"),t.hover&&Rr(e,"hover")}const fm=(e,t,n)=>(r,i,a,o={},l=!1)=>{var d,c;const u=(d=o.capture)!==null&&d!==void 0?d:t.capture,p=(c=o.passive)!==null&&c!==void 0?c:t.passive;let h=l?r:j3(r,i,u);n&&p&&(h+="Passive"),e[h]=e[h]||[],e[h].push(a)},p6=/^on(Drag|Wheel|Scroll|Move|Pinch|Hover)/;function f6(e){const t={},n={},r=new Set;for(let i in e)p6.test(i)?(r.add(RegExp.lastMatch),n[i]=e[i]):t[i]=e[i];return[n,t,r]}function Pr(e,t,n,r,i,a){if(!e.has(n)||!Lp.has(r))return;const o=n+"Start",l=n+"End",d=c=>{let u;return c.first&&o in t&&t[o](c),n in t&&(u=t[n](c)),c.last&&l in t&&t[l](c),u};i[r]=d,a[r]=a[r]||{}}function h6(e,t){const[n,r,i]=f6(e),a={};return Pr(i,n,"onDrag","drag",a,t),Pr(i,n,"onWheel","wheel",a,t),Pr(i,n,"onScroll","scroll",a,t),Pr(i,n,"onPinch","pinch",a,t),Pr(i,n,"onMove","move",a,t),Pr(i,n,"onHover","hover",a,t),{handlers:a,config:t,nativeHandlers:r}}function Z1(e,t={},n,r){const i=_.useMemo(()=>new d6(e),[]);if(i.applyHandlers(e,r),i.applyConfig(t,n),_.useEffect(i.effect.bind(i)),_.useEffect(()=>i.clean.bind(i),[]),t.target===void 0)return i.bind.bind(i)}function $p(e,t){return Q1(X1),Z1({drag:e},t||{},"drag")}function m6(e){return e.forEach(Q1),function(n,r){const{handlers:i,nativeHandlers:a,config:o}=h6(n,r||{});return Z1(i,o,void 0,a)}}const Ra="adm-popup",g6=Object.assign(Object.assign({},V1),{closeOnSwipe:!1,position:"bottom"}),ev=e=>{const{locale:t,popup:n={}}=na(),r=Ee(g6,n,e),i=ce(`${Ra}-body`,r.bodyClassName,`${Ra}-body-position-${r.position}`),[a,o]=x.useState(r.visible),l=x.useRef(null);xp(l,r.disableBodyScroll&&a?"strict":!1),Un(()=>{r.visible&&o(!0)},[r.visible]);const d=gp(),{percent:c}=Cr({percent:r.visible?0:100,config:{precision:.1,mass:.4,tension:300,friction:30},onRest:()=>{var w,g;d.current||(o(r.visible),r.visible?(w=r.afterShow)===null||w===void 0||w.call(r):(g=r.afterClose)===null||g===void 0||g.call(r))}}),u=$p(({swipe:[,w]})=>{var g;r.closeOnSwipe&&(w===1&&r.position==="bottom"||w===-1&&r.position==="top")&&((g=r.onClose)===null||g===void 0||g.call(r))},{axis:"y",enabled:["top","bottom"].includes(r.position)}),p=U1(a&&r.visible),h=Mp(r.stopPropagation,Le(r,_.createElement("div",Object.assign({className:Ra,onClick:r.onClick,style:{display:a?void 0:"none",touchAction:["top","bottom"].includes(r.position)?"none":"auto"}},u()),r.mask&&_.createElement(oa,{visible:p,forceRender:r.forceRender,destroyOnClose:r.destroyOnClose,onMaskClick:w=>{var g,y;(g=r.onMaskClick)===null||g===void 0||g.call(r,w),r.closeOnMaskClick&&((y=r.onClose)===null||y===void 0||y.call(r))},className:r.maskClassName,style:r.maskStyle,disableBodyScroll:!1,stopPropagation:r.stopPropagation}),_.createElement(nn.div,{className:i,style:Object.assign(Object.assign({},r.bodyStyle),{pointerEvents:c.to(w=>w===0?"unset":"none"),transform:c.to(w=>r.position==="bottom"?`translate(0, ${w}%)`:r.position==="top"?`translate(0, -${w}%)`:r.position==="left"?`translate(-${w}%, 0)`:r.position==="right"?`translate(${w}%, 0)`:"none")}),ref:l},r.showCloseButton&&_.createElement("a",{className:ce(`${Ra}-close-icon`,"adm-plain-anchor"),onClick:()=>{var w;(w=r.onClose)===null||w===void 0||w.call(r)},role:"button","aria-label":t.common.close},r.closeIcon),r.children))));return _.createElement(Ip,{active:a,forceRender:r.forceRender,destroyOnClose:r.destroyOnClose},aa(r.getContainer,h))},hm="adm-safe-area",tv=e=>Le(e,_.createElement("div",{className:ce(hm,`${hm}-position-${e.position}`)})),Bo=Object.assign({},Yb),{version:x6,render:v6,unmountComponentAtNode:y6}=Bo;let zl;try{Number((x6||"").split(".")[0])>=18&&Bo.createRoot&&(zl=Bo.createRoot)}catch{}function mm(e){const{__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED:t}=Bo;t&&typeof t=="object"&&(t.usingClientEntryPoint=e)}const Vo="__antd_mobile_root__";function b6(e,t){v6(e,t)}function w6(e,t){mm(!0);const n=t[Vo]||zl(t);mm(!1),n.render(e),t[Vo]=n}function k6(e,t){if(zl){w6(e,t);return}b6(e,t)}function j6(e){return y6(e)}function N6(e){return Kt(this,void 0,void 0,function*(){return Promise.resolve().then(()=>{var t;(t=e[Vo])===null||t===void 0||t.unmount(),delete e[Vo]})})}function S6(e){return zl?N6(e):j6(e)}function _6(e){const t=document.createElement("div");document.body.appendChild(t);function n(){S6(t)&&t.parentNode&&t.parentNode.removeChild(t)}return k6(e,t),n}function Vi(e){const t=_.forwardRef((i,a)=>{const[o,l]=x.useState(!1),d=x.useRef(!1),[c,u]=x.useState(e),p=x.useRef(0);x.useEffect(()=>{d.current?w():l(!0)},[]);function h(){var g,y;d.current=!0,l(!1),(y=(g=c.props).onClose)===null||y===void 0||y.call(g)}function w(){var g,y;r(),(y=(g=c.props).afterClose)===null||y===void 0||y.call(g)}return x.useImperativeHandle(a,()=>({close:h,replace:g=>{var y,b;p.current++,(b=(y=c.props).afterClose)===null||b===void 0||b.call(y),u(g)}})),_.cloneElement(c,Object.assign(Object.assign({},c.props),{key:p.current,visible:o,onClose:h,afterClose:w}))}),n=_.createRef(),r=_6(_.createElement(t,{ref:n}));return{close:()=>Kt(this,void 0,void 0,function*(){var i,a,o;n.current?(o=n.current)===null||o===void 0||o.close():(r(),(a=(i=e.props).afterClose)===null||a===void 0||a.call(i))}),replace:i=>{var a;(a=n.current)===null||a===void 0||a.replace(i)},isRendered:()=>!!n.current}}const gm="adm-auto-center",tu=e=>Le(e,_.createElement("div",{className:gm},_.createElement("div",{className:`${gm}-content`},e.children)));var Dp={},C6=Hp&&Hp.__importDefault||function(e){return e&&e.__esModule?e:{default:e}};Object.defineProperty(Dp,"__esModule",{value:!0});var Fp=Dp.staged=void 0;const E6=C6(x);function nv(e){return typeof e=="function"?E6.default.createElement(z6,{stage:e}):e}function z6(e){const t=e.stage();return nv(t)}function T6(e){return function(n,r){const i=e(n,r);return nv(i)}}Fp=Dp.staged=T6;function cr(e){return typeof e=="number"?`${e}px`:e}const R6=e=>{const t=x.useRef(null),[n]=c5(t);return x.useEffect(()=>{n&&e.onActive()},[n]),_.createElement("div",{ref:t})},P6=i5(Un),O6=()=>_.createElement("svg",{viewBox:"0 0 48 48",xmlns:"http://www.w3.org/2000/svg"},_.createElement("path",{d:"M41.396 6.234c1.923 0 3.487 1.574 3.487 3.505v29.14c0 1.937-1.568 3.51-3.491 3.51H6.604c-1.923 0-3.487-1.573-3.487-3.51V9.745c0-1.936 1.564-3.51 3.487-3.51Zm0 2.847H6.604c-.355 0-.654.3-.654.658V34.9l5.989-8.707a2.373 2.373 0 0 1 1.801-1.005 2.405 2.405 0 0 1 1.933.752l4.182 4.525 7.58-11.005a2.374 2.374 0 0 1 1.96-1.01c.79 0 1.532.38 1.966 1.01L42.05 34.89V9.74a.664.664 0 0 0-.654-.658Zm-28.305 2.763a3.119 3.119 0 0 1 3.117 3.117 3.119 3.119 0 0 1-3.117 3.117 3.122 3.122 0 0 1-3.117-3.117 3.119 3.119 0 0 1 3.117-3.117Z",fill:"#DBDBDB",fillRule:"nonzero"})),I6=()=>_.createElement("svg",{viewBox:"0 0 48 48",xmlns:"http://www.w3.org/2000/svg"},_.createElement("path",{d:"M19.233 6.233 17.42 9.08l-10.817.001a.665.665 0 0 0-.647.562l-.007.096V34.9l5.989-8.707a2.373 2.373 0 0 1 1.801-1.005 2.415 2.415 0 0 1 1.807.625l.126.127 4.182 4.525 2.267-3.292 5.461 7.841-4.065 7.375H6.604c-1.86 0-3.382-1.47-3.482-3.317l-.005-.192V9.744c0-1.872 1.461-3.405 3.296-3.505l.19-.005h12.63Zm22.163 0c1.86 0 3.382 1.472 3.482 3.314l.005.192v29.14a3.507 3.507 0 0 1-3.3 3.505l-.191.006H27.789l3.63-6.587.06-.119a1.87 1.87 0 0 0-.163-1.853l-6.928-9.949 3.047-4.422a2.374 2.374 0 0 1 1.96-1.01 2.4 2.4 0 0 1 1.86.87l.106.14L42.05 34.89V9.74a.664.664 0 0 0-.654-.658H21.855l1.812-2.848h17.73Zm-28.305 5.611c.794 0 1.52.298 2.07.788l-.843 1.325-.067.114a1.87 1.87 0 0 0 .11 1.959l.848 1.217c-.556.515-1.3.83-2.118.83a3.122 3.122 0 0 1-3.117-3.116 3.119 3.119 0 0 1 3.117-3.117Z",fill:"#DBDBDB",fillRule:"nonzero"})),Uo="adm-image",M6={fit:"fill",placeholder:_.createElement("div",{className:`${Uo}-tip`},_.createElement(O6,null)),fallback:_.createElement("div",{className:`${Uo}-tip`},_.createElement(I6,null)),lazy:!1,draggable:!1},rv=Fp(e=>{const t=Ee(M6,e),[n,r]=x.useState(!1),[i,a]=x.useState(!1),o=x.useRef(null),l=x.useRef(null);let d=t.src,c=t.srcSet;const[u,p]=x.useState(!t.lazy);d=u?t.src:void 0,c=u?t.srcSet:void 0,P6(()=>{r(!1),a(!1)},[d]),x.useEffect(()=>{var g;!((g=l.current)===null||g===void 0)&&g.complete&&r(!0)},[]);function h(){if(i)return _.createElement(_.Fragment,null,t.fallback);const g=_.createElement("img",{ref:l,id:t.id,className:`${Uo}-img`,src:d,alt:t.alt,onClick:t.onClick,onLoad:y=>{var b;r(!0),(b=t.onLoad)===null||b===void 0||b.call(t,y)},onError:y=>{var b;a(!0),(b=t.onError)===null||b===void 0||b.call(t,y)},style:{objectFit:t.fit,display:n?"block":"none"},crossOrigin:t.crossOrigin,decoding:t.decoding,loading:t.loading,referrerPolicy:t.referrerPolicy,sizes:t.sizes,srcSet:c,useMap:t.useMap,draggable:t.draggable});return _.createElement(_.Fragment,null,!n&&t.placeholder,g)}const w={};return t.width&&(w["--width"]=cr(t.width),w.width=cr(t.width)),t.height&&(w["--height"]=cr(t.height),w.height=cr(t.height)),Le(t,_.createElement("div",{ref:o,className:Uo,style:w,onClick:t.onContainerClick},t.lazy&&!u&&_.createElement(R6,{onActive:()=>{p(!0)}}),h()))}),A6="adm-dot-loading",L6={default:"var(--adm-color-weak)",primary:"var(--adm-color-primary)",white:"var(--adm-color-white)"},$6={color:"default"},D6=x.memo(e=>{var t;const n=Ee($6,e);return Le(n,_.createElement("div",{style:{color:(t=L6[n.color])!==null&&t!==void 0?t:n.color},className:ce("adm-loading",A6)},_.createElement("svg",{height:"1em",viewBox:"0 0 100 40",style:{verticalAlign:"-0.125em"}},_.createElement("g",{stroke:"none",strokeWidth:"1",fill:"none",fillRule:"evenodd"},_.createElement("g",{transform:"translate(-100.000000, -71.000000)"},_.createElement("g",{transform:"translate(95.000000, 71.000000)"},_.createElement("g",{transform:"translate(5.000000, 0.000000)"},[0,1,2].map(r=>_.createElement("rect",{key:r,fill:"currentColor",x:20+r*26,y:"16",width:"8",height:"8",rx:"2"},_.createElement("animate",{attributeName:"y",from:"16",to:"16",dur:"2s",begin:`${r*.2}s`,repeatCount:"indefinite",values:"16; 6; 26; 16; 16",keyTimes:"0; 0.1; 0.3; 0.4; 1"}))))))))))});function F6(e){return!!e&&typeof e=="object"&&typeof e.then=="function"}const gt="adm-button",B6={color:"default",fill:"solid",block:!1,loading:!1,loadingIcon:_.createElement(D6,{color:"currentColor"}),type:"button",shape:"default",size:"middle"},hr=x.forwardRef((e,t)=>{const n=Ee(B6,e),[r,i]=x.useState(!1),a=x.useRef(null),o=n.loading==="auto"?r:n.loading,l=n.disabled||o;x.useImperativeHandle(t,()=>({get nativeElement(){return a.current}}));const d=c=>Kt(void 0,void 0,void 0,function*(){if(!n.onClick)return;const u=n.onClick(c);if(F6(u))try{i(!0),yield u,i(!1)}catch(p){throw i(!1),p}});return Le(n,_.createElement("button",{ref:a,type:n.type,onClick:d,className:ce(gt,{[`${gt}-${n.color}`]:n.color,[`${gt}-block`]:n.block,[`${gt}-disabled`]:l,[`${gt}-fill-outline`]:n.fill==="outline",[`${gt}-fill-none`]:n.fill==="none",[`${gt}-mini`]:n.size==="mini",[`${gt}-small`]:n.size==="small",[`${gt}-large`]:n.size==="large",[`${gt}-loading`]:o},`${gt}-shape-${n.shape}`),disabled:l,onMouseDown:n.onMouseDown,onMouseUp:n.onMouseUp,onTouchStart:n.onTouchStart,onTouchEnd:n.onTouchEnd},o?_.createElement("div",{className:`${gt}-loading-wrapper`},n.loadingIcon,n.loadingText):_.createElement("span",null,n.children)))});function V6(e){const{value:t,defaultValue:n,onChange:r}=e,i=o5(),a=x.useRef(t!==void 0?t:n);t!==void 0&&(a.current=t);const o=n1((l,d=!1)=>{const c=typeof l=="function"?l(a.current):l;if(!(!d&&c===a.current))return a.current=c,i(),r==null?void 0:r(c)});return[a.current,o]}function kt(e,t,n){let r=e;return t!==void 0&&(r=Math.max(e,t)),n!==void 0&&(r=Math.min(r,n)),r}function xm(e,t,n){return e*t*n/(t+n*e)}function vm(e,t,n,r,i=.15){return i===0?kt(e,t,n):e<t?-xm(t-e,r,i)+t:e>n?+xm(e-n,r,i)+n:e}function U6(e){if(e==null||e==="")return 0;const t=e.trim();return t.endsWith("px")?parseFloat(t):t.endsWith("rem")?parseFloat(t)*parseFloat(window.getComputedStyle(document.documentElement).fontSize):t.endsWith("vw")?parseFloat(t)*window.innerWidth/100:0}var sv={exports:{}},iv={};/**
 * @license React
 * use-sync-external-store-shim.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var hs=x;function H6(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var q6=typeof Object.is=="function"?Object.is:H6,W6=hs.useState,G6=hs.useEffect,K6=hs.useLayoutEffect,Y6=hs.useDebugValue;function Q6(e,t){var n=t(),r=W6({inst:{value:n,getSnapshot:t}}),i=r[0].inst,a=r[1];return K6(function(){i.value=n,i.getSnapshot=t,yc(i)&&a({inst:i})},[e,n,t]),G6(function(){return yc(i)&&a({inst:i}),e(function(){yc(i)&&a({inst:i})})},[e]),Y6(n),n}function yc(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!q6(e,n)}catch{return!0}}function X6(e,t){return t()}var J6=typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"?X6:Q6;iv.useSyncExternalStore=hs.useSyncExternalStore!==void 0?hs.useSyncExternalStore:J6;sv.exports=iv;var Z6=sv.exports;let e8=!1;const ym=new Set;function bm(){return e8}function t8(e){return ym.add(e),()=>{ym.delete(e)}}function n8(){return Z6.useSyncExternalStore(t8,bm,bm)}const bc="adm-spin-loading",r8={default:"var(--adm-color-weak)",primary:"var(--adm-color-primary)",white:"var(--adm-color-white)"},s8={color:"default"},i8=15*3.14159265358979*2,av=x.memo(e=>{var t;const n=Ee(s8,e),r=n8(),{percent:i}=Cr({cancel:r,loop:{reverse:!0},from:{percent:80},to:{percent:30},config:{duration:1200}});return Le(n,_.createElement(nn.div,{className:bc,style:{"--color":(t=r8[n.color])!==null&&t!==void 0?t:n.color,"--percent":i}},_.createElement("svg",{className:`${bc}-svg`,viewBox:"0 0 32 32"},_.createElement(nn.circle,{className:`${bc}-fill`,fill:"transparent",strokeWidth:"2",strokeDasharray:i8,strokeDashoffset:i,strokeLinecap:"square",r:15,cx:16,cy:16}))))}),Vs="adm-center-popup",a8=Object.assign(Object.assign({},V1),{getContainer:null}),o8=e=>{const{popup:t={}}=na(),n=Ee(a8,t,e),r=gp(),i=Cr({scale:n.visible?1:.8,opacity:n.visible?1:0,config:{mass:1.2,tension:200,friction:25,clamp:!0},onRest:()=>{var p,h;r.current||(o(n.visible),n.visible?(p=n.afterShow)===null||p===void 0||p.call(n):(h=n.afterClose)===null||h===void 0||h.call(n))}}),[a,o]=x.useState(n.visible);Un(()=>{n.visible&&o(!0)},[n.visible]);const l=x.useRef(null);xp(l,n.disableBodyScroll&&a);const d=U1(a&&n.visible),c=_.createElement("div",{className:ce(`${Vs}-body`,n.bodyClassName),style:n.bodyStyle},n.children),u=Mp(n.stopPropagation,Le(n,_.createElement("div",{className:Vs,style:{display:a?void 0:"none",pointerEvents:a?void 0:"none"}},n.mask&&_.createElement(oa,{visible:d,forceRender:n.forceRender,destroyOnClose:n.destroyOnClose,onMaskClick:p=>{var h,w;(h=n.onMaskClick)===null||h===void 0||h.call(n,p),n.closeOnMaskClick&&((w=n.onClose)===null||w===void 0||w.call(n))},style:n.maskStyle,className:ce(`${Vs}-mask`,n.maskClassName),disableBodyScroll:!1,stopPropagation:n.stopPropagation}),_.createElement("div",{className:`${Vs}-wrap`,role:n.role,"aria-label":n["aria-label"]},_.createElement(nn.div,{style:Object.assign(Object.assign({},i),{pointerEvents:i.opacity.to(p=>p===1?"unset":"none")}),ref:l},n.showCloseButton&&_.createElement("a",{className:ce(`${Vs}-close`,"adm-plain-anchor"),onClick:()=>{var p;(p=n.onClose)===null||p===void 0||p.call(n)}},n.closeIcon),c)))));return _.createElement(Ip,{active:a,forceRender:n.forceRender,destroyOnClose:n.destroyOnClose},aa(n.getContainer,u))},l8=e=>{const{action:t}=e;return Le(e.action,_.createElement(hr,{key:t.key,onClick:e.onAction,className:ce("adm-dialog-button",{"adm-dialog-button-bold":t.bold}),fill:"none",shape:"rectangular",block:!0,color:t.danger?"danger":"primary",loading:"auto",disabled:t.disabled},t.text))},c8={actions:[],closeOnAction:!1,closeOnMaskClick:!1,getContainer:null},ov=e=>{const t=Ee(c8,e),n=_.createElement(_.Fragment,null,!!t.image&&_.createElement("div",{className:Bt("image-container")},_.createElement(rv,{src:t.image,alt:"dialog header image",width:"100%"})),!!t.header&&_.createElement("div",{className:Bt("header")},_.createElement(tu,null,t.header)),!!t.title&&_.createElement("div",{className:Bt("title")},t.title),_.createElement("div",{className:ce(Bt("content"),!t.content&&Bt("content-empty"))},typeof t.content=="string"?_.createElement(tu,null,t.content):t.content),_.createElement("div",{className:Bt("footer")},t.actions.map((r,i)=>{const a=Array.isArray(r)?r:[r];return _.createElement("div",{className:Bt("action-row"),key:i},a.map((o,l)=>_.createElement(l8,{key:o.key,action:o,onAction:()=>Kt(void 0,void 0,void 0,function*(){var d,c,u;yield Promise.all([(d=o.onClick)===null||d===void 0?void 0:d.call(o),(c=t.onAction)===null||c===void 0?void 0:c.call(t,o,l)]),t.closeOnAction&&((u=t.onClose)===null||u===void 0||u.call(t))})})))})));return _.createElement(o8,{className:ce(Bt(),t.className),style:t.style,afterClose:t.afterClose,afterShow:t.afterShow,onMaskClick:t.closeOnMaskClick?()=>{var r;(r=t.onClose)===null||r===void 0||r.call(t)}:void 0,visible:t.visible,getContainer:t.getContainer,bodyStyle:t.bodyStyle,bodyClassName:ce(Bt("body"),t.image&&Bt("with-image"),t.bodyClassName),maskStyle:t.maskStyle,maskClassName:t.maskClassName,stopPropagation:t.stopPropagation,disableBodyScroll:t.disableBodyScroll,destroyOnClose:t.destroyOnClose,forceRender:t.forceRender,role:"dialog","aria-label":t["aria-label"]},n)};function Bt(e=""){return"adm-dialog"+(e&&"-")+e}const nu=new Set;function Bp(e){const t=Vi(_.createElement(ov,Object.assign({},e,{afterClose:()=>{var n;nu.delete(t.close),(n=e.afterClose)===null||n===void 0||n.call(e)}})));return nu.add(t.close),t}function d8(e){const t={confirmText:fp().locale.Dialog.ok},n=Ee(t,e);return new Promise(r=>{Bp(Object.assign(Object.assign({},n),{closeOnAction:!0,actions:[{key:"confirm",text:n.confirmText}],onAction:n.onConfirm,onClose:()=>{var i;(i=n.onClose)===null||i===void 0||i.call(n),r()}}))})}const u8={confirmText:"确认",cancelText:"取消"};function p8(e){const{locale:t}=fp(),n=Ee(u8,{confirmText:t.common.confirm,cancelText:t.common.cancel},e);return new Promise(r=>{Bp(Object.assign(Object.assign({},n),{closeOnAction:!0,onClose:()=>{var i;(i=n.onClose)===null||i===void 0||i.call(n),r(!1)},actions:[[{key:"cancel",text:n.cancelText,onClick:()=>Kt(this,void 0,void 0,function*(){var i;yield(i=n.onCancel)===null||i===void 0?void 0:i.call(n),r(!1)})},{key:"confirm",text:n.confirmText,bold:!0,onClick:()=>Kt(this,void 0,void 0,function*(){var i;yield(i=n.onConfirm)===null||i===void 0?void 0:i.call(n),r(!0)})}]]}))})}function f8(){nu.forEach(e=>{e()})}const h8=ra(ov,{show:Bp,alert:d8,confirm:p8,clear:f8});let qr=null,es=null;ta&&(qr=document.createElement("div"),qr.className="adm-px-tester",qr.style.setProperty("--size","10"),document.body.appendChild(qr),es=document.createElement("div"),es.className="adm-px-tester",document.body.appendChild(es));function m8(e){return qr===null||es===null||qr.getBoundingClientRect().height===10?e:(es.style.setProperty("--size",e.toString()),es.getBoundingClientRect().height)}const lv="adm-grid",g8=e=>{const t={"--columns":e.columns.toString()},{gap:n}=e;return n!==void 0&&(Array.isArray(n)?(t["--gap-horizontal"]=cr(n[0]),t["--gap-vertical"]=cr(n[1])):t["--gap"]=cr(n)),Le(e,_.createElement("div",{className:lv,style:t},e.children))},x8=e=>{const t=Ee({span:1},e),n={"--item-span":t.span};return Le(t,_.createElement("div",{className:`${lv}-item`,style:n,onClick:t.onClick},t.children))},v8=ra(g8,{Item:x8}),y8=m6([X1,r6]),Pa=()=>[1,0,0,1,0,0],wm=e=>e[4],km=e=>e[5],Us=e=>e[0],Hs=(e,t,n)=>cv([1,0,0,1,t,n],e),b8=(e,t,n=t)=>cv([t,0,0,n,0,0],e),w8=(e,[t,n])=>[e[0]*t+e[2]*n+e[4],e[1]*t+e[3]*n+e[5]],cv=(e,t)=>[e[0]*t[0]+e[2]*t[1],e[1]*t[0]+e[3]*t[1],e[0]*t[2]+e[2]*t[3],e[1]*t[2]+e[3]*t[3],e[0]*t[4]+e[2]*t[5]+e[4],e[1]*t[4]+e[3]*t[5]+e[5]],wc="adm-image-viewer",dv=e=>{const{dragLockRef:t,maxZoom:n}=e,r=x.useRef([]),i=x.useRef(null),a=x.useRef(null),[{matrix:o},l]=Cr(()=>({matrix:Pa(),config:{tension:200}})),d=Fd(i),c=Fd(a),u=x.useRef(!1),p=g=>{if(!d||!c)return{x:{position:0,minX:0,maxX:0},y:{position:0,minY:0,maxY:0}};const y=-d.width/2,b=-d.height/2,m=-c.width/2,v=-c.height/2,f=Us(g),k=f*c.width,j=f*c.height,S=y-(k-d.width),N=y,C=b-(j-d.height),O=b,[z,F]=w8(g,[m,v]);return{x:{position:z,minX:S,maxX:N},y:{position:F,minY:C,maxY:O}}},h=(g,y,b,m=0)=>[g<=y-m,g>=b+m],w=(g,y,b=!1)=>{if(!d||!c)return g;const m=Us(g),v=m*c.width,f=m*c.height,{x:{position:k,minX:j,maxX:S},y:{position:N,minY:C,maxY:O}}=p(g);if(y==="translate"){let z=k,F=N;return v>d.width?z=b?kt(k,j,S):vm(k,j,S,m*50):z=-v/2,f>d.height?F=b?kt(N,C,O):vm(N,C,O,m*50):F=-f/2,Hs(g,z-k,F-N)}if(y==="scale"&&b){const[z,F]=[v>d.width?kt(k,j,S):-v/2,f>d.height?kt(N,C,O):-f/2];return Hs(g,z-k,F-N)}return g};return y8({onDrag:g=>{var y;if(g.first){const{x:{position:m,minX:v,maxX:f}}=p(o.get());r.current=h(m,v,f);return}if(g.pinching)return g.cancel();if(g.tap&&g.elapsedTime>0&&g.elapsedTime<1e3){(y=e.onTap)===null||y===void 0||y.call(e);return}const b=Us(o.get());if(t&&(t.current=b!==1),!u.current&&b<=1)l.start({matrix:Pa()});else{const m=o.get(),v=[g.offset[0]-wm(m),g.offset[1]-km(m)],f=Hs(m,...g.last?[v[0]+g.velocity[0]*g.direction[0]*200,v[1]+g.velocity[1]*g.direction[1]*200]:v);l.start({matrix:w(f,"translate",g.last),immediate:!g.last});const{x:{position:k,minX:j,maxX:S}}=p(f);g.last&&r.current.some(N=>N)&&h(k,j,S).some(N=>N)&&(t&&(t.current=!1),l.start({matrix:Pa()}))}},onPinch:g=>{var y;u.current=!g.last;const[b]=g.offset;if(b<0)return;let m;n==="auto"?m=d&&c?Math.max(d.height/c.height,d.width/c.width):1:m=n;const v=g.last?kt(b,1,m):b;if((y=e.onZoomChange)===null||y===void 0||y.call(e,v),g.last&&v<=1)l.start({matrix:Pa()}),t&&(t.current=!1);else{if(!d)return;const f=o.get(),k=Us(f),j=g.origin[0]-d.width/2,S=g.origin[1]-d.height/2;let N=Hs(f,-j,-S);N=b8(N,v/k),N=Hs(N,j,S),l.start({matrix:w(N,"scale",g.last),immediate:!g.last}),t&&(t.current=!0)}}},{target:i,drag:{from:()=>[wm(o.get()),km(o.get())],pointer:{touch:!0}},pinch:{from:()=>[Us(o.get()),0],pointer:{touch:!0}}}),_.createElement("div",{className:`${wc}-slide`},_.createElement("div",{className:`${wc}-control`,ref:i},_.createElement(nn.div,{className:`${wc}-image-wrapper`,style:{matrix:o}},_.createElement("img",{ref:a,src:e.image,draggable:!1,alt:e.image}))))},kc="adm-image-viewer",k8=x.forwardRef((e,t)=>{const n=window.innerWidth+m8(16),[{x:r},i]=Cr(()=>({x:e.defaultIndex*n,config:{tension:250,clamp:!0}})),a=e.images.length;function o(c,u=!1){var p;const h=kt(c,0,a-1);(p=e.onIndexChange)===null||p===void 0||p.call(e,h),i.start({x:h*n,immediate:u})}x.useImperativeHandle(t,()=>({swipeTo:o}));const l=x.useRef(!1),d=$p(c=>{if(l.current)return;const[u]=c.offset;if(c.last){const p=Math.floor(u/n),h=p+1,w=Math.min(c.velocity[0]*2e3,n)*c.direction[0];o(kt(Math.round((u+w)/n),p,h))}else i.start({x:u,immediate:!0})},{transform:([c,u])=>[-c,u],from:()=>[r.get(),0],bounds:()=>({left:0,right:(a-1)*n}),rubberband:!0,axis:"x",pointer:{touch:!0}});return _.createElement("div",Object.assign({className:`${kc}-slides`},d()),_.createElement(nn.div,{className:`${kc}-indicator`},r.to(c=>`${kt(Math.round(c/n),0,a-1)+1} / ${a}`)),_.createElement(nn.div,{className:`${kc}-slides-inner`,style:{x:r.to(c=>-c)}},e.images.map((c,u)=>_.createElement(dv,{key:u,image:c,onTap:e.onTap,maxZoom:e.maxZoom,onZoomChange:p=>{if(p!==1){const h=Math.round(r.get()/n);i.start({x:h*n})}},dragLockRef:l}))))}),Ho="adm-image-viewer",uv={maxZoom:3,getContainer:null,visible:!1},pv=e=>{var t,n,r;const i=Ee(uv,e),a=_.createElement(oa,{visible:i.visible,disableBodyScroll:!1,opacity:"thick",afterClose:i.afterClose,destroyOnClose:!0,className:(t=i==null?void 0:i.classNames)===null||t===void 0?void 0:t.mask},_.createElement("div",{className:ce(`${Ho}-content`,(n=i==null?void 0:i.classNames)===null||n===void 0?void 0:n.body)},i.image&&_.createElement(dv,{image:i.image,onTap:i.onClose,maxZoom:i.maxZoom})),i.image&&_.createElement("div",{className:`${Ho}-footer`},(r=i.renderFooter)===null||r===void 0?void 0:r.call(i,i.image),_.createElement(tv,{position:"bottom"})));return aa(i.getContainer,a)},j8=Object.assign(Object.assign({},uv),{defaultIndex:0}),fv=x.forwardRef((e,t)=>{var n,r,i;const a=Ee(j8,e),[o,l]=x.useState(a.defaultIndex),d=x.useRef(null);x.useImperativeHandle(t,()=>({swipeTo:(p,h)=>{var w;l(p),(w=d.current)===null||w===void 0||w.swipeTo(p,h)}}));const c=x.useCallback(p=>{var h;p!==o&&(l(p),(h=a.onIndexChange)===null||h===void 0||h.call(a,p))},[a.onIndexChange,o]),u=_.createElement(oa,{visible:a.visible,disableBodyScroll:!1,opacity:"thick",afterClose:a.afterClose,destroyOnClose:!0,className:(n=a==null?void 0:a.classNames)===null||n===void 0?void 0:n.mask},_.createElement("div",{className:ce(`${Ho}-content`,(r=a==null?void 0:a.classNames)===null||r===void 0?void 0:r.body)},a.images&&_.createElement(k8,{ref:d,defaultIndex:o,onIndexChange:c,images:a.images,onTap:a.onClose,maxZoom:a.maxZoom})),a.images&&_.createElement("div",{className:`${Ho}-footer`},(i=a.renderFooter)===null||i===void 0?void 0:i.call(a,a.images[o],o),_.createElement(tv,{position:"bottom"})));return aa(a.getContainer,u)}),ms=new Set;function N8(e){Vp();const t=Vi(_.createElement(pv,Object.assign({},e,{afterClose:()=>{var n;ms.delete(t),(n=e.afterClose)===null||n===void 0||n.call(e)}})));return ms.add(t),t}function S8(e){Vp();const t=Vi(_.createElement(fv,Object.assign({},e,{afterClose:()=>{var n;ms.delete(t),(n=e.afterClose)===null||n===void 0||n.call(e)}})));return ms.add(t),t}function Vp(){ms.forEach(e=>{e.close()}),ms.clear()}const _8=ra(fv,{show:S8}),C8=ra(pv,{Multi:_8,show:N8,clear:Vp}),Xn="adm-image-uploader",jm=e=>{const{locale:t}=na(),{url:n,file:r,deletable:i,deleteIcon:a,onDelete:o,imageFit:l}=e,d=x.useMemo(()=>n||(r?URL.createObjectURL(r):""),[n,r]);x.useEffect(()=>()=>{r&&URL.revokeObjectURL(d)},[d,r]);function c(){return e.status==="pending"&&_.createElement("div",{className:`${Xn}-cell-mask`},_.createElement("span",{className:`${Xn}-cell-loading`},_.createElement(av,{color:"white"}),_.createElement("span",{className:`${Xn}-cell-mask-message`},t.ImageUploader.uploading)))}function u(){return i&&_.createElement("span",{className:`${Xn}-cell-delete`,onClick:o},a)}return _.createElement("div",{className:ce(`${Xn}-cell`,e.status==="fail"&&`${Xn}-cell-fail`)},_.createElement(rv,{className:`${Xn}-cell-image`,src:d,fit:l,onClick:e.onClick}),c(),u())},Jn="adm-space",E8={direction:"horizontal"},z8=e=>{const t=Ee(E8,e),{direction:n,onClick:r}=t;return Le(t,_.createElement("div",{className:ce(Jn,{[`${Jn}-wrap`]:t.wrap,[`${Jn}-block`]:t.block,[`${Jn}-${n}`]:!0,[`${Jn}-align-${t.align}`]:!!t.align,[`${Jn}-justify-${t.justify}`]:!!t.justify}),onClick:r},_.Children.map(t.children,i=>i!=null&&_.createElement("div",{className:`${Jn}-item`},i))))},Ut="adm-image-uploader",T8={disableUpload:!1,deletable:!0,deleteIcon:_.createElement(Ap,{className:`${Ut}-cell-delete-icon`}),showUpload:!0,multiple:!1,maxCount:0,defaultValue:[],accept:"image/*",preview:!0,showFailed:!0,imageFit:"cover"},R8=x.forwardRef((e,t)=>{const{locale:n}=na(),r=Ee(T8,e),{columns:i}=r,[a,o]=V6(r),[l,d]=x.useState([]),c=x.useRef(null),u=Fd(c),p=x.useRef(null),[h,w]=x.useState(80),g=x.useRef(null);Un(()=>{const D=p.current;if(i&&u&&D){const q=u.width,I=U6(window.getComputedStyle(D).getPropertyValue("height"));w((q-I*(i-1))/i)}},[u==null?void 0:u.width]);const y={"--cell-size":h+"px"};Un(()=>{d(D=>D.filter(q=>q.url===void 0?!0:!a.some(I=>I.url===q.url)))},[a]),Un(()=>{var D;(D=r.onUploadQueueChange)===null||D===void 0||D.call(r,l.map(q=>({id:q.id,status:q.status})))},[l]);const b=x.useRef(0),{maxCount:m,onPreview:v,renderItem:f}=r;function k(D,q){return Kt(this,void 0,void 0,function*(){const{beforeUpload:I}=r;let ie=D;return ie=yield I==null?void 0:I(D,q),ie})}function j(D){return r.showFailed?D:D.filter(q=>q.status!=="fail")}function S(D){var q;return Kt(this,void 0,void 0,function*(){D.persist();const{files:I}=D.target;if(!I)return;let ie=[].slice.call(I);if(D.target.value="",r.beforeUpload){const $=ie.map(B=>k(B,ie));yield Promise.all($).then(B=>{ie=B.filter(Boolean)})}if(ie.length===0)return;if(m>0){const $=a.length+ie.length-m;$>0&&(ie=ie.slice(0,ie.length-$),(q=r.onCountExceed)===null||q===void 0||q.call(r,$))}const mt=ie.map($=>({id:b.current++,status:"pending",file:$}));d($=>[...j($),...mt]);const A=[];yield Promise.all(mt.map(($,B)=>Kt(this,void 0,void 0,function*(){try{const Z=yield r.upload($.file);A[B]=Z,d(ae=>ae.map(Ge=>Ge.id===$.id?Object.assign(Object.assign({},Ge),{status:"success",url:Z.url}):Ge))}catch(Z){throw d(ae=>ae.map(Ge=>Ge.id===$.id?Object.assign(Object.assign({},Ge),{status:"fail"}):Ge)),Z}}))).catch($=>console.error($)),o($=>$.concat(A))})}const N=x.useRef(null);function C(D){N.current=C8.Multi.show({images:a.map(q=>q.url),defaultIndex:D,onClose:()=>{N.current=null}})}hp(()=>{var D;(D=N.current)===null||D===void 0||D.close()});const O=j(l),z=r.showUpload&&(m===0||a.length+O.length<m),F=()=>a.map((D,q)=>{var I,ie;const mt=_.createElement(jm,{key:(I=D.key)!==null&&I!==void 0?I:q,url:(ie=D.thumbnailUrl)!==null&&ie!==void 0?ie:D.url,deletable:r.deletable,deleteIcon:r.deleteIcon,imageFit:r.imageFit,onClick:()=>{r.preview&&C(q),v&&v(q,D)},onDelete:()=>Kt(void 0,void 0,void 0,function*(){var A;(yield(A=r.onDelete)===null||A===void 0?void 0:A.call(r,D))!==!1&&o(a.filter((B,Z)=>Z!==q))})});return f?f(mt,D,a):mt}),K=_.createElement(_.Fragment,null,F(),l.map(D=>!r.showFailed&&D.status==="fail"?null:_.createElement(jm,{key:D.id,file:D.file,deletable:D.status!=="pending",deleteIcon:r.deleteIcon,status:D.status,imageFit:r.imageFit,onDelete:()=>{d(l.filter(q=>q.id!==D.id))}})),_.createElement("div",{className:`${Ut}-upload-button-wrap`,style:z?void 0:{display:"none"}},r.children||_.createElement("span",{className:`${Ut}-cell ${Ut}-upload-button`,role:"button","aria-label":n.ImageUploader.upload},_.createElement("span",{className:`${Ut}-upload-button-icon`},_.createElement(m3,null))),!r.disableUpload&&_.createElement("input",{"aria-label":n.ImageUploader.upload,ref:g,capture:r.capture,accept:r.accept,multiple:r.multiple,type:"file",className:`${Ut}-input`,onChange:S})));return x.useImperativeHandle(t,()=>({get nativeElement(){return g.current}})),Le(r,_.createElement("div",{className:Ut,ref:c},i?_.createElement(v8,{className:`${Ut}-grid`,columns:i,style:y},_.createElement("div",{className:`${Ut}-gap-measure`,ref:p}),K.props.children):_.createElement(z8,{className:`${Ut}-space`,wrap:!0,block:!0},K.props.children)))}),qs="adm-page-indicator",P8={color:"primary",direction:"horizontal"},O8=x.memo(e=>{const t=Ee(P8,e),n=[];for(let r=0;r<t.total;r++)n.push(_.createElement("div",{key:r,className:ce(`${qs}-dot`,{[`${qs}-dot-active`]:t.current===r})}));return Le(t,_.createElement("div",{className:ce(qs,`${qs}-${t.direction}`,`${qs}-color-${t.color}`)},n))}),hv=e=>Le(e,_.createElement("div",{className:"adm-swiper-item",onClick:e.onClick},e.children));function I8(e){const[t,n]=x.useState(e),r=x.useRef(t);return x.useEffect(()=>{r.current=t},[t]),[t,n,r]}function M8(e,t){const n=Object.keys(e),r=Object.keys(t),i=new Set([...n,...r]),a={};return i.forEach(o=>{const l=e[o],d=t[o];typeof l=="function"&&typeof d=="function"?a[o]=function(...c){l(...c),d(...c)}:a[o]=l||d}),a}const Vt="adm-swiper",A8={mousedown:"onMouseDown",mousemove:"onMouseMove",mouseup:"onMouseUp"},L8={defaultIndex:0,allowTouchMove:!0,autoplay:!1,autoplayInterval:3e3,loop:!1,direction:"horizontal",slideSize:100,trackOffset:0,stuckAtBoundary:!0,rubberband:!0,stopPropagation:[]};let Oa;const $8=x.forwardRef(Fp((e,t)=>{const n=Ee(L8,e),{direction:r,total:i,children:a,indicator:o}=n,[l]=x.useState({}),d=x.useRef(null),c=r==="vertical",u=n.slideSize/100,p=n.trackOffset/100,{validChildren:h,count:w,renderChildren:g}=x.useMemo(()=>{let b=0,m,v;return typeof a=="function"?m=a:v=_.Children.map(a,f=>!_.isValidElement(f)||f.type!==hv?null:(b++,f)),{renderChildren:m,validChildren:v,count:b}},[a]),y=i??w;return y===0||!h&&!g?null:()=>{let b=n.loop;u*(y-1)<1&&(b=!1);const m=x.useRef(null);function v(){const V=m.current;return V?(c?V.offsetHeight:V.offsetWidth)*n.slideSize/100:0}const[f,k,j]=l5(n.defaultIndex),[S,N,C]=I8(!1);function O(V){let re=0,fe=y-1;return n.stuckAtBoundary&&(re+=p/u,fe-=(1-u-p)/u),kt(V,re,fe)}const[{position:z},F]=Cr(()=>({position:O(f)*100,config:{tension:200,friction:30},onRest:()=>{if(C.current||!b)return;const V=z.get(),re=100*y,fe=jc(V,re);fe!==V&&F.start({position:fe,immediate:!0})}}),[y]),K=x.useRef(null);function D(){var V;(V=K.current)===null||V===void 0||V.call(K),C.current=!1}const q=$p(V=>{if(K.current=V.cancel,!V.intentional||(V.first&&!Oa&&(Oa=l),Oa!==l))return;Oa=V.last?void 0:l;const re=v();if(!re)return;const fe=c?1:0,st=V.offset[fe],Ke=V.direction[fe],pa=V.velocity[fe];if(N(!0),!V.last)F.start({position:st*100/re,immediate:!0});else{const Es=Math.floor(st/re),bv=Es+1,wv=Math.round((st+pa*2e3*Ke)/re);I(kt(wv,Es,bv)),window.setTimeout(()=>{N(!1)})}},{transform:([V,re])=>[-V,-re],from:()=>{const V=v();return[z.get()/100*V,z.get()/100*V]},triggerAllEvents:!0,bounds:()=>{if(b)return{};const V=v(),re=O(0)*V,fe=O(y-1)*V;return c?{top:re,bottom:fe}:{left:re,right:fe}},rubberband:n.rubberband,axis:c?"y":"x",preventScroll:!c,pointer:{touch:!0}});function I(V,re=!1){var fe;const st=Math.round(V),Ke=b?jc(st,y):kt(st,0,y-1);Ke!==j()&&((fe=n.onIndexChange)===null||fe===void 0||fe.call(n,Ke)),k(Ke),F.start({position:(b?st:O(st))*100,immediate:re})}function ie(){I(Math.round(z.get()/100)+1)}function mt(){I(Math.round(z.get()/100)-1)}x.useImperativeHandle(t,()=>({swipeTo:I,swipeNext:ie,swipePrev:mt})),Un(()=>{const V=y-1;f>V&&I(V,!0)});const{autoplay:A,autoplayInterval:$}=n,B=()=>{d.current=window.setTimeout(()=>{A==="reverse"?mt():ie(),B()},$)};x.useEffect(()=>{if(!(!A||S))return B(),()=>{d.current&&window.clearTimeout(d.current)}},[A,$,S,y]);function Z(V,re){let fe={};return b&&(fe={[c?"y":"x"]:z.to(st=>{let Ke=-st+V*100;const pa=y*100,Es=pa/2;return Ke=jc(Ke+Es,pa)-Es,`${Ke}%`}),[c?"top":"left"]:`-${V*100}%`}),_.createElement(nn.div,{className:ce(`${Vt}-slide`,{[`${Vt}-slide-active`]:f===V}),style:fe,key:V},re)}function ae(){if(g&&i){const re=Math.max(f-2,0),fe=Math.min(f+2,i-1),st=[];for(let Ke=re;Ke<=fe;Ke+=1)st.push(Z(Ke,g(Ke)));return _.createElement(_.Fragment,null,_.createElement("div",{className:`${Vt}-slide-placeholder`,style:{width:`${re*100}%`}}),st)}return _.Children.map(h,(V,re)=>Z(re,V))}function Ge(){return b?_.createElement("div",{className:`${Vt}-track-inner`},ae()):_.createElement(nn.div,{className:`${Vt}-track-inner`,style:{[c?"y":"x"]:z.to(V=>`${-V}%`)}},ae())}const sn={"--slide-size":`${n.slideSize}%`,"--track-offset":`${n.trackOffset}%`},Cs=Object.assign({},n.allowTouchMove?q():{}),Dt={};for(const V of n.stopPropagation){const re=A8[V];Dt[re]=function(fe){fe.stopPropagation()}}const Er=M8(Cs,Dt);let Rl=null;return typeof o=="function"?Rl=o(y,f):o!==!1&&(Rl=_.createElement("div",{className:`${Vt}-indicator`},_.createElement(O8,Object.assign({},n.indicatorProps,{total:y,current:f,direction:r})))),Le(n,_.createElement("div",{className:ce(Vt,`${Vt}-${r}`),style:sn},_.createElement("div",Object.assign({ref:m,className:ce(`${Vt}-track`,{[`${Vt}-track-allow-touch-move`]:n.allowTouchMove}),onClickCapture:V=>{C.current&&V.stopPropagation(),D()}},Er),Ge()),Rl))}}));function jc(e,t){const n=e%t;return n<0?n+t:n}const qo=ra($8,{Item:hv}),an="adm-toast",D8={maskClickable:!0,stopPropagation:["click"]},F8=e=>{const t=Ee(D8,e),{maskClickable:n,content:r,icon:i,position:a}=t,o=x.useMemo(()=>{if(i==null)return null;switch(i){case"success":return _.createElement(g3,{className:`${an}-icon-success`});case"fail":return _.createElement(Ap,{className:`${an}-icon-fail`});case"loading":return _.createElement(av,{color:"white",className:`${an}-loading`});default:return i}},[i]),l=x.useMemo(()=>{switch(a){case"top":return"20%";case"bottom":return"80%";default:return"50%"}},[a]);return _.createElement(oa,{visible:t.visible,destroyOnClose:!0,opacity:0,disableBodyScroll:!n,getContainer:t.getContainer,afterClose:t.afterClose,style:Object.assign({pointerEvents:n?"none":"auto"},t.maskStyle),className:ce(`${an}-mask`,t.maskClassName),stopPropagation:t.stopPropagation},_.createElement("div",{className:ce(`${an}-wrap`)},_.createElement("div",{style:{top:l},className:ce(`${an}-main`,i?`${an}-main-icon`:`${an}-main-text`)},o&&_.createElement("div",{className:`${an}-icon`},o),_.createElement(tu,null,r))))};let at=null,Nc=null;const Za={duration:2e3,position:"center",maskClickable:!0},B8=e=>_.createElement(F8,Object.assign({},e));function V8(e){var t;const n=Ee(Za,typeof e=="string"?{content:e}:e),r=_.createElement(B8,Object.assign({},n,{onClose:()=>{at=null}}));return at?!((t=at.isRendered)===null||t===void 0)&&t.call(at)?at.replace(r):(at.close(),at=Vi(r)):at=Vi(r),Nc&&window.clearTimeout(Nc),n.duration!==0&&(Nc=window.setTimeout(()=>{mv()},n.duration)),at}function mv(){at==null||at.close(),at=null}function U8(e){e.duration!==void 0&&(Za.duration=e.duration),e.position!==void 0&&(Za.position=e.position),e.maskClickable!==void 0&&(Za.maskClickable=e.maskClickable)}const T={show:V8,clear:mv,config:U8};function H8(){const e=ee(),[t,n]=x.useState(""),[r,i]=x.useState(""),[a,o]=x.useState(0),[l,d]=x.useState(!1),c=x.useRef(null);x.useEffect(()=>(vl()&&e("/home",{replace:!0}),()=>{c.current&&window.clearInterval(c.current)}),[e]);const u=()=>{if(!/^1\d{10}$/.test(t)){T.show({content:"请输入正确的手机号",icon:"fail"});return}T.show({content:"验证码已发送"}),o(60),c.current=window.setInterval(()=>{o(h=>h<=1?(c.current&&window.clearInterval(c.current),0):h-1)},1e3)},p=async()=>{if(!/^1\d{10}$/.test(t)){T.show({content:"请输入正确的手机号",icon:"fail"});return}if(!r){T.show({content:"请输入验证码",icon:"fail"});return}d(!0);try{const h=await QN(t,r);pp(h.token,h.userInfo),T.show({content:"欢迎回来",icon:"success"}),e("/home",{replace:!0})}catch(h){T.show({content:h.message||"登录失败",icon:"fail"})}finally{d(!1)}};return s.jsxs("div",{className:"app-shell login-page",children:[s.jsx("div",{className:"login-bg"}),s.jsxs("div",{className:"login-content",children:[s.jsxs("div",{className:"login-brand",children:[s.jsx("div",{className:"login-brand-icon",children:s.jsx(Se,{size:30,strokeWidth:1.6})}),s.jsx("h1",{className:"login-brand-title",children:"会员中心"}),s.jsx("p",{className:"login-brand-sub",children:"尊享品质生活 · 璀璨每一刻"})]}),s.jsxs("div",{className:"login-card",children:[s.jsxs("div",{className:"login-field",children:[s.jsx(ls,{size:18,className:"login-field-icon"}),s.jsx("input",{className:"login-input",type:"tel",maxLength:11,placeholder:"请输入手机号",value:t,onChange:h=>n(h.target.value.replace(/\D/g,""))})]}),s.jsxs("div",{className:"login-field",children:[s.jsx(Jt,{size:18,className:"login-field-icon"}),s.jsx("input",{className:"login-input",type:"tel",maxLength:6,placeholder:"请输入验证码",value:r,onChange:h=>i(h.target.value.replace(/\D/g,""))}),s.jsx("button",{className:"login-code-btn",disabled:a>0,onClick:u,children:a>0?`${a}s`:"获取验证码"})]}),s.jsx("button",{className:"login-submit btn-primary",disabled:l,onClick:p,children:l?"登录中…":"登 录"}),s.jsxs("div",{className:"login-hint",children:[s.jsx(Ce,{size:12}),s.jsx("span",{children:"演示验证码为 123456，任意手机号均可登录"})]}),s.jsx("button",{className:"login-to-register",onClick:()=>e("/register"),children:"还没有账号？立即注册"})]}),s.jsxs("p",{className:"login-terms",children:["登录即表示同意 ",s.jsx("span",{className:"login-terms-link",children:"《会员服务协议》"})," 与"," ",s.jsx("span",{className:"login-terms-link",children:"《隐私政策》"})]})]})]})}const gv=[{id:"org-kaide",label:"洋湖水街商业体",type:"commercial",code:"COM-001",status:"active",address:"湖南省长沙市岳麓区河西商圈",createTime:"2025-01-01 00:00:00",city:"长沙",longitude:112.9421,latitude:28.1462,children:[{id:"org-kaide-a",label:"A座",type:"building",code:"BD-A01",status:"active",buildingNo:"A座",floorCount:8,createTime:"2025-01-01 00:00:00",children:[{id:"org-kaide-a-f1",label:"1F",type:"floor",code:"FL-A01-1F",status:"active",floorNo:"1F",area:1800,children:[{id:"org-kaide-a-f1-01",label:"洋湖水街-瑞幸咖啡",type:"store",code:"ST-001",status:"active",businessType:"饮品甜点",leaseStart:"2025-01-15",leaseEnd:"2027-01-14",manager:"张伟",phone:"400-888-0001",createTime:"2025-01-15 09:00:00",dialNumber:"4008880001",hours:"07:00-22:00",storeAddress:"长沙市岳麓区河西商圈洋湖水街A座1F-01号",avgCost:22,cuisines:["咖啡茶饮"],dishesCount:48,story:"以「自提+外送」为核心模式，主打高性价比精品咖啡，全国门店超万家。",rating:4.7,tags:["连锁","24小时","自提免排队"],todayOrders:680,todayRevenue:18950,isHot:!0},{id:"org-kaide-a-f1-02",label:"洋湖水街-喜茶",type:"store",code:"ST-003",status:"active",businessType:"饮品甜点",leaseStart:"2025-05-20",leaseEnd:"2027-05-19",manager:"王芳",phone:"400-888-0003",createTime:"2025-05-20 08:30:00",dialNumber:"4008880003",hours:"10:00-22:00",storeAddress:"长沙市岳麓区河西商圈洋湖水街A座1F-03号",avgCost:28,cuisines:["茶饮"],dishesCount:62,story:"灵感之茶，坚持「鲜果+鲜奶+现制」的匠心品质。",rating:4.8,tags:["网红","排队王"],todayOrders:520,todayRevenue:15680,isHot:!0}]},{id:"org-kaide-a-f2",label:"2F",type:"floor",code:"FL-A01-2F",status:"active",floorNo:"2F",area:2200,children:[{id:"org-kaide-a-f2-01",label:"洋湖水街-海底捞火锅",type:"store",code:"ST-002",status:"active",businessType:"火锅烧烤",leaseStart:"2025-03-15",leaseEnd:"2026-09-14",manager:"李娜",phone:"400-888-0002",createTime:"2025-03-15 10:00:00",dialNumber:"4008880002",hours:"10:00-22:00",storeAddress:"长沙市岳麓区河西商圈洋湖水街A座2F-01号",avgCost:128,cuisines:["火锅","川菜"],dishesCount:96,story:"服务至上的火锅品牌，川味麻辣汤底 + 招牌虾滑，生日还送蛋糕。",rating:4.6,tags:["排队王","生日福利","儿童友好"],todayOrders:320,todayRevenue:41260}]}]},{id:"org-kaide-b",label:"B座",type:"building",code:"BD-B01",status:"active",buildingNo:"B座",floorCount:12,createTime:"2025-01-01 00:00:00",children:[{id:"org-kaide-b-f1",label:"1F",type:"floor",code:"FL-B01-1F",status:"active",floorNo:"1F",area:2e3,children:[{id:"org-kaide-b-f1-01",label:"洋湖水街-屈臣氏",type:"store",code:"ST-006",status:"active",businessType:"美妆护肤",leaseStart:"2025-02-01",leaseEnd:"2027-01-31",manager:"赵磊",phone:"400-888-0006",createTime:"2025-02-01 09:00:00",dialNumber:"4008880006",hours:"10:00-22:00",storeAddress:"长沙市岳麓区河西商圈洋湖水街B座1F-06号",avgCost:85,cuisines:[],dishesCount:1200,story:"全国领先的保健及美容产品零售商，汇聚全球美妆个护名品。",rating:4.4,tags:["大牌云集","会员专享"],todayOrders:156,todayRevenue:13260},{id:"org-kaide-b-f1-02",label:"洋湖水街-优衣库",type:"store",code:"ST-007",status:"active",businessType:"服饰鞋包",leaseStart:"2025-04-01",leaseEnd:"2027-03-31",manager:"孙丽",phone:"400-888-0007",createTime:"2025-04-01 09:00:00",dialNumber:"4008880007",hours:"10:00-22:00",storeAddress:"长沙市岳麓区河西商圈洋湖水街B座1F-07号",avgCost:180,cuisines:[],dishesCount:2800,story:"「服适人生」LifeWear 理念，简约百搭的基础款满足日常所需。",rating:4.5,tags:["基础款","面料舒适"],todayOrders:210,todayRevenue:37800}]}]}]},{id:"org-bixiang",label:"天心阁古玩城商业体",type:"commercial",code:"COM-002",status:"active",address:"湖南省长沙市天心区白沙路",createTime:"2025-01-01 00:00:00",city:"长沙",longitude:112.9829,latitude:28.1831,children:[{id:"org-bixiang-a",label:"A栋",type:"building",code:"BD-C01",status:"active",buildingNo:"A栋",floorCount:4,createTime:"2025-01-01 00:00:00",children:[{id:"org-bixiang-a-f1",label:"1F",type:"floor",code:"FL-C01-1F",status:"active",floorNo:"1F",area:1500,children:[{id:"org-bixiang-a-f1-01",label:"天心阁古玩城-吉野家",type:"store",code:"ST-004",status:"active",businessType:"快餐小吃",leaseStart:"2025-07-01",leaseEnd:"2026-06-30",manager:"刘强",phone:"400-888-0004",createTime:"2025-07-01 14:00:00",dialNumber:"4008880004",hours:"07:00-22:00",storeAddress:"长沙市天心区白沙路天心阁古玩城A栋1F-04号",avgCost:38,cuisines:["日料","快餐"],dishesCount:42,story:"日式经典牛肉饭，汤汁浓郁，牛肉嫩滑，15 分钟快速出餐。",rating:4.3,tags:["快速出餐","性价比高"],todayOrders:890,todayRevenue:33820,isNew:!0},{id:"org-bixiang-a-f1-02",label:"天心阁古玩城-CoCo都可茶饮",type:"store",code:"ST-005",status:"closed",businessType:"饮品甜点",leaseStart:"2025-09-10",leaseEnd:"2026-03-09",manager:"陈静",phone:"400-888-0005",createTime:"2025-09-10 11:00:00",dialNumber:"4008880005",hours:"暂停营业",storeAddress:"长沙市天心区白沙路天心阁古玩城A栋1F-05号",avgCost:18,cuisines:["茶饮"],dishesCount:50,story:"",rating:4,tags:["停业装修"],todayOrders:0,todayRevenue:0}]}]}]},{id:"org-taiping",label:"太平老街商业体",type:"commercial",code:"COM-003",status:"active",address:"湖南省长沙市天心区太平街",createTime:"2025-01-01 00:00:00",city:"长沙",longitude:112.9759,latitude:28.1948,children:[{id:"org-taiping-a",label:"主街",type:"building",code:"BD-T01",status:"active",buildingNo:"主街",floorCount:2,createTime:"2025-01-01 00:00:00",children:[{id:"org-taiping-a-f1",label:"1F",type:"floor",code:"FL-T01-1F",status:"active",floorNo:"1F",area:2600,children:[{id:"org-taiping-a-f1-01",label:"太平老街-茶颜悦色",type:"store",code:"ST-T01",status:"active",businessType:"饮品甜点",leaseStart:"2025-02-01",leaseEnd:"2027-01-31",manager:"周敏",phone:"400-888-1001",createTime:"2025-02-01 09:00:00",dialNumber:"4008881001",hours:"09:00-23:00",storeAddress:"长沙市天心区太平街主街1F-01号",avgCost:20,cuisines:["茶饮"],dishesCount:36,story:"长沙本土茶饮代表，中式鲜茶与国风包装深受年轻客群喜爱。",rating:4.9,tags:["网红","长沙必打卡"],todayOrders:960,todayRevenue:22600,isHot:!0},{id:"org-taiping-a-f1-02",label:"太平老街-黑色经典臭豆腐",type:"store",code:"ST-T02",status:"active",businessType:"快餐小吃",leaseStart:"2025-03-10",leaseEnd:"2027-03-09",manager:"吴刚",phone:"400-888-1002",createTime:"2025-03-10 10:00:00",dialNumber:"4008881002",hours:"10:00-22:30",storeAddress:"长沙市天心区太平街主街1F-08号",avgCost:15,cuisines:["长沙小吃"],dishesCount:12,story:"长沙臭豆腐金字招牌，外焦里嫩，闻起来臭吃起来香。",rating:4.6,tags:["长沙小吃","排队王"],todayOrders:830,todayRevenue:12450,isHot:!0},{id:"org-taiping-a-f1-03",label:"太平老街-贾谊故居文创店",type:"store",code:"ST-T03",status:"active",businessType:"零售购物",leaseStart:"2025-04-01",leaseEnd:"2027-03-31",manager:"孙丽",phone:"400-888-1003",createTime:"2025-04-01 14:00:00",dialNumber:"4008881003",hours:"09:00-21:00",storeAddress:"长沙市天心区太平街主街1F-15号",avgCost:45,cuisines:["文创零售"],dishesCount:80,story:"依托贾谊故居历史文化IP，主打湖湘文创伴手礼。",rating:4.4,tags:["文创","伴手礼"],todayOrders:210,todayRevenue:9450}]}]}]}],q8={pointMall:"point_mall_decorations",mall:"hw_miniapp_pages_v2",store:"mall_decorations",member:"member_page_decorations"};function W8(e){try{const t=localStorage.getItem(e);if(!t)return[];const n=JSON.parse(t);return Array.isArray(n)?n:[]}catch{return[]}}function G8(e,t){try{const n=new XMLHttpRequest;let r="/v1/decoration/render?pageType="+encodeURIComponent(e);if(t&&(r+="&biz="+encodeURIComponent(t)),n.open("GET",r,!1),n.send(null),n.status!==200)return null;const i=JSON.parse(n.responseText),a=i==null?void 0:i.data;return!a||!a.components||!Array.isArray(a.components)?null:{id:e+"_server",name:a.name||(e==="pointMall"?"积分商城首页":"商城首页"),status:"已发布",isDefault:!0,components:a.components}}catch{return null}}function Nm(e){const t=r=>{const i=String(r.status||"");return i.includes("发布")||i==="published"};let n=e.find(r=>t(r)&&r.isDefault===!0);return n||(n=e.find(r=>t(r))),n||null}function da(e,t){const n=G8(e,t);if(n&&n.components.length)return n;const r=q8[e],i=W8(r);if(!i.length)return null;if(t){const a=i.filter(l=>String(l.biz||"")===t),o=Nm(a);if(o)return o}return Nm(i)}const xv="hw_current_complex";function vv(){try{return localStorage.getItem(xv)||""}catch{return""}}function K8(e){try{localStorage.setItem(xv,e)}catch{}}function Y8(){let e=[];try{const t=localStorage.getItem("hw_org_tree_v1");if(t){const n=JSON.parse(t);Array.isArray(n)&&(e=n.filter(r=>(r==null?void 0:r.type)==="commercial"))}}catch{}return e.length||(e=(gv||[]).filter(t=>t.type==="commercial")),e.map(t=>{const n=String(t.label||"").replace(/商业体$/,""),r=String(t.city||"");return{name:n,label:r?r+n:n}})}const Ot={MapPin:rn,Search:cs,ChevronRight:Ce,Bell:Gn,User:pn,Crown:Se,Coins:ne,Ticket:Ae,Gift:pe,Star:yn,ParkingCircle:So,Car:Lt,QrCode:Rk,CalendarCheck:np,LogOut:rp,Settings:Xi,Edit3:sp,Heart:or,Headphones:Pi,Vote:Co,Calendar:Gt,UserPlus:ap,ClipboardList:ar,Building2:Ti,Sparkles:Zt,Package:Xt,ShieldCheck:Jt,Award:ul,Percent:ws,TrendingUp:ip,Wallet:Ji,Shield:Cx,ShoppingCart:Hk,Tag:Ex,Store:Vn,Coffee:Fw,FileText:jx,CreditCard:kx,Landmark:ck,Factory:Gw,Wrench:xj,FileSpreadsheet:Yw,CircleUserRound:Iw,CalendarDays:wx,Notebook:yk,Megaphone:Sx,PartyPopper:kk,Users2:cj,ArrowUpRight:rw,GiftBox:pe,BatteryCharging:lw,LayoutGrid:uk},Wo=[{id:1,name:"月饼礼盒",price:268,discount:199,image:"🥮"},{id:2,name:"玉兔保温杯",price:168,discount:null,image:"🐰"},{id:3,name:"中秋茶叶礼盒",price:388,discount:288,image:"🍵"},{id:4,name:"茶具套装",price:588,discount:null,image:"🫖"},{id:5,name:"香薰蜡烛礼盒",price:158,discount:99,image:"🕯️"},{id:6,name:"陶瓷餐具套装",price:199,discount:null,image:"🍽️"},{id:7,name:"中秋限定满减券",price:0,discount:0,image:"🎟️"},{id:8,name:"中秋停车全天券",price:0,discount:0,image:"🅿️"}],Q8=[{id:"C1",name:"满299减30券",faceValue:30,threshold:299,type:"满减券"},{id:"C2",name:"¥50 月饼抵扣券",faceValue:50,threshold:0,type:"无门槛"},{id:"C3",name:"中秋专属8折券",faceValue:.8,threshold:200,type:"折扣券"},{id:"C4",name:"¥20 停车抵扣券",faceValue:20,threshold:0,type:"停车券"}];function X(e,t,n){if(!e&&t&&t.startsWith("/")&&(e="route"),!t||t==="none"){T.show({content:n?`${n}·敬请期待`:"敬请期待"});return}if(e==="route"){try{const r=t.startsWith("/")?t:"/"+t;window.location.hash="#"+r}catch{}return}T.show({content:`跳转: ${t}`})}function ua({components:e,pageData:t}){return!e||e.length===0?s.jsx("div",{className:"dr-empty",children:s.jsxs("div",{className:"dr-empty-placeholder",children:[s.jsx("div",{className:"dr-empty-icon",children:"📋"}),s.jsx("div",{className:"dr-empty-text",children:"后台尚未装修此页面"}),s.jsx("div",{className:"dr-empty-hint",children:"请在 PC 后台 → 装修管理 中配置页面组件"})]})}):s.jsx("div",{className:"dr-root",children:e.map(n=>s.jsx(X8,{comp:n,pageData:t},n.id))})}function X8({comp:e,pageData:t}){const n=e.props||{},r={marginTop:Number(n.marginTop??0),marginBottom:Number(n.marginBottom??0)},i=Z8(e.type,n,t);return i?s.jsx("div",{style:r,children:i}):null}const J8={pointCarousel:"carousel",pointTitle:"title",pointGoods:"goods",pointGoodsWaterfall:"goodsWaterfall",pointFloor:"goods",pointFlashSale:"limitedDiscount",pointCoupon:"coupon",pointLimitedDiscount:"limitedDiscount",pointNav:"nav",pointServiceNav:"nav",pointLabelNav:"labelNav",pointImageLabel:"imageLabel",pointHotarea:"hotarea",pointBroadcast:"broadcast",pointAnnouncement:"broadcast",pointSearch:"search",pointMemberInfo:"memberInfo",pointMember:"memberInfo",pointParking:"parking",pointVideo:"video",pointSingleImage:"singleImage",pointImage:"image",pointImageText:"image",pointCarouselTheme:"carouselTheme",pointCategoryGrid:"nav",pointPointsRank:"title",announcement:"broadcast",couponZone:"coupon",parkingTicketZone:"parking",productGroup:"goods",memberCard:"memberCard",memberStats:"memberStats",memberBenefits:"memberBenefits",memberMenu:"memberMenu",memberProfile:"memberProfile",quickActions:"quickActions",activityList:"activityList"};function Z8(e,t,n){switch(J8[e]||e){case"title":return s.jsx(oS,{p:t});case"image":return s.jsx(lS,{p:t});case"singleImage":return s.jsx(cS,{p:t});case"carousel":return s.jsx(dS,{p:t});case"hotarea":return s.jsx(pS,{p:t});case"nav":return s.jsx(fS,{p:t});case"labelNav":return s.jsx(mS,{p:t});case"imageLabel":return s.jsx(gS,{p:t});case"carouselTheme":return s.jsx(xS,{p:t});case"video":return s.jsx(vS,{p:t});case"goods":return s.jsx(bS,{p:t});case"goodsWaterfall":return s.jsx(wS,{p:t});case"coupon":return s.jsx(kS,{p:t});case"limitedDiscount":return s.jsx(jS,{p:t});case"broadcast":return s.jsx(NS,{p:t});case"search":return s.jsx(SS,{p:t});case"memberInfo":return s.jsx(_S,{p:t});case"parking":return s.jsx(CS,{p:t});case"memberCard":return s.jsx(ES,{p:t,data:n});case"memberStats":return s.jsx(zS,{p:t,data:n});case"memberBenefits":return s.jsx(TS,{p:t,data:n});case"memberMenu":return s.jsx(RS,{p:t,data:n});case"memberProfile":return s.jsx(PS,{p:t,data:n});case"quickActions":return s.jsx(OS,{p:t});case"activityList":return s.jsx(IS,{p:t});case"statusBar":return s.jsx(eS,{p:t});case"bannerImage":return s.jsx(tS,{p:t});case"quickGrid":return s.jsx(nS,{p:t});case"calendarEvent":return s.jsx(rS,{p:t});case"brandCard":return s.jsx(sS,{p:t});case"mineGrid":return s.jsx(iS,{p:t});case"earnSection":return s.jsx(aS,{p:t});case"topBar":return s.jsx(MS,{p:t});case"locationBar":return s.jsx(AS,{p:t});case"leftImageRightCards":return s.jsx(LS,{p:t});case"doubleBlock":return s.jsx($S,{p:t});case"pointsHeader":return s.jsx(DS,{p:t});case"storeGuide":return s.jsx(FS,{p:t});case"brandDirectory":return s.jsx(VS,{p:t});case"recommendCards":return s.jsx(US,{p:t});default:return null}}function eS({p:e}){let t=e.location||"";if(!t)try{t=localStorage.getItem("hw_city")||""}catch{}t||(t="长沙");const n=e.placeholder||"商品/服务",r=e.showBell===!0;let i=0;try{const a=localStorage.getItem("hw_member_messages");a&&(i=JSON.parse(a).unreadCount||0)}catch{}return s.jsx("div",{className:"dr-statusbar",children:s.jsxs("div",{className:"dr-statusbar-inner",children:[s.jsxs("div",{className:"dr-sb-loc",children:[s.jsx(rn,{size:14})," ",t," ",s.jsx(Ce,{size:12})]}),s.jsxs("div",{className:"dr-sb-search",children:[s.jsx(cs,{size:13})," ",n]}),r&&s.jsxs("div",{className:"dr-sb-bell",onClick:()=>X("route","/messages","消息"),"aria-label":"消息",children:[s.jsx(Gn,{size:16}),i>0&&s.jsx("span",{className:"dr-sb-bell-badge",children:i>99?"99+":i})]})]})})}function tS({p:e}){const t=e.title||"会员专属福利",n=e.subtitle||"优惠券集合",r=e.bgColor||"linear-gradient(135deg, #1e40af 0%, #3b82f6 50%, #1e3a8a 100%)",i=e.image||"",a=e.height||140,o=e.style==="hero",l={backgroundImage:i?`url(${i})`:r,backgroundSize:i?"cover":void 0,backgroundPosition:i?"center":void 0,height:a};if(o){const d=e.imgStrip||[];return s.jsx("div",{className:"dr-banner",onClick:()=>X("route",e.linkValue||""),children:s.jsxs("div",{className:"dr-banner-hero2",style:{height:a},children:[s.jsx("div",{className:"dr-hero2-title",children:t}),s.jsx("div",{className:"dr-hero2-subtitle",children:n}),i&&s.jsx("div",{className:"dr-hero2-photo",style:{backgroundImage:`url(${i})`}}),!i&&d.length>0&&s.jsx("div",{className:"dr-hero2-strip",children:d.map((c,u)=>s.jsx("img",{src:c,className:"dr-hero2-strip-img",alt:"",loading:"lazy"},u))}),s.jsx("div",{className:"dr-hero2-dots",children:[0,1,2,3,4].map(c=>s.jsx("span",{className:`dr-hero2-dot ${c===0?"on":""}`},c))})]})})}return s.jsx("div",{className:"dr-banner",onClick:()=>X("route",e.linkValue||""),children:s.jsxs("div",{className:"dr-banner-inner",style:l,children:[i&&s.jsx("div",{className:"dr-banner-mask"}),s.jsx("div",{className:"dr-banner-title",children:t}),s.jsx("div",{className:"dr-banner-subtitle",children:n})]})})}function nS({p:e}){const t=e.items||[{name:"停车缴费",icon:"ParkingCircle"},{name:"快速积分",icon:"Zap"},{name:"会员码",icon:"QrCode"},{name:"会员权益",icon:"Crown"},{name:"联系客服",icon:"Headphones"},{name:"积分商城",icon:"Gift"},{name:"优惠券",icon:"Ticket"},{name:"活动报名",icon:"Calendar"},{name:"门店导航",icon:"MapPin"},{name:"全部服务",icon:"Store"}],n=e.count===10?5:Math.min(t.length,5);return s.jsx("div",{className:"dr-nav dr-nav-grid",style:{gridTemplateColumns:`repeat(${n}, 1fr)`},children:t.map((r,i)=>{const a=Ot[r.icon];return s.jsxs("div",{className:"dr-nav-item",onClick:()=>X(r.linkType,r.linkValue,r.name),children:[s.jsx("div",{className:"dr-nav-icon",children:a?s.jsx(a,{size:26}):Up(r.name,i,r.icon)}),s.jsx("span",{className:"dr-nav-name",children:r.name})]},i)})})}function rS({p:e}){const t=e.title||"活动预告",n=e.items||[];return s.jsxs("div",{className:"dr-calendar",children:[s.jsx("div",{className:"dr-cal-title",children:t}),s.jsx("div",{className:"dr-cal-grid",children:n.map((r,i)=>{const a=new Date(r.date||r.time||Date.now());return s.jsxs("div",{className:"dr-cal-item",onClick:()=>X("route",r.linkValue,r.name),children:[s.jsxs("div",{className:"dr-cal-date",children:[s.jsx("span",{className:"dr-cal-day",children:String(a.getDate()).padStart(2,"0")}),s.jsx("span",{className:"dr-cal-month",children:["JAN","FEB","MAR","APR","MAY","JUN","JUL","AUG","SEP","OCT","NOV","DEC"][a.getMonth()]})]}),s.jsxs("div",{className:"dr-cal-info",children:[s.jsx("div",{className:"dr-cal-name",children:r.name||r.title||"活动"}),s.jsx("div",{className:"dr-cal-loc",children:r.location||r.desc||""})]})]},i)})})]})}function sS({p:e}){const t=e.items||[];return s.jsx("div",{className:"dr-brandcard",children:t.map((n,r)=>{const i=n.bgColor||"linear-gradient(135deg, #1e3a8a, #0f172a)";return s.jsx("div",{className:"dr-brand-item",onClick:()=>X("route",n.linkValue,n.name),children:s.jsxs("div",{className:"dr-brand-bg",style:{background:i},children:[s.jsx("div",{className:"dr-brand-title",children:n.name||n.title||"新店开业"}),s.jsx("div",{className:"dr-brand-sub",children:n.subtitle||n.desc||""})]})},r)})})}function iS({p:e}){const t=e.items||[];return s.jsx("div",{className:"dr-minegrid",children:t.map((n,r)=>{const i=Ot[n.icon];return s.jsxs("div",{className:"dr-mg-item",onClick:()=>X(n.linkType||"route",n.linkValue,n.name),children:[s.jsx("div",{className:"dr-mg-icon",children:i?s.jsx(i,{size:20}):Up(n.name,r,n.icon)}),s.jsx("span",{className:"dr-mg-label",children:n.name})]},r)})})}function aS({p:e}){const t=e.title||"赚积分",n=e.items||[{name:"每日签到赚积分",desc:"日签得 5 积分",icon:"Edit3",cta:"去签到"},{name:"积分商城购物",desc:"购物返积分",icon:"Zap",cta:"去参与"}];return s.jsxs("div",{className:"dr-earn",children:[s.jsx("div",{className:"dr-earn-title",children:t}),s.jsx("div",{className:"dr-earn-list",children:n.map((r,i)=>{const a=Ot[r.icon];return s.jsxs("div",{className:"dr-earn-item",children:[s.jsx("div",{className:"dr-earn-icon",children:a?s.jsx(a,{size:18}):s.jsx(pe,{size:18})}),s.jsxs("div",{className:"dr-earn-info",children:[s.jsx("div",{className:"dr-earn-name",children:r.name}),s.jsx("div",{className:"dr-earn-desc",children:r.desc})]}),s.jsx("button",{className:"dr-earn-btn",onClick:()=>X("route",r.linkValue,r.name),children:r.cta||"去完成"})]},i)})})]})}function oS({p:e}){const t=e.text||"标题",n=!!e.showMore,r=e.moreText||"查看更多",i=e.moreLink||"",a={fontSize:e.style==="bold"?16:14,fontWeight:e.style==="bold"?700:500,color:e.color||"#333333",textAlign:e.position==="center"?"center":e.position==="right"?"right":"left",paddingTop:Number(e.paddingTop??10),paddingBottom:Number(e.paddingBottom??10),paddingLeft:14,paddingRight:14,display:"flex",alignItems:"center",justifyContent:e.position==="center"?"center":e.position==="right"?"flex-end":"space-between",gap:6},o=s.jsxs(s.Fragment,{children:[s.jsxs("span",{style:{display:"flex",alignItems:"center",gap:6},children:[e.position==="left"?s.jsx("span",{className:"dr-title-bar"}):null,t]}),n&&s.jsxs("span",{className:"dr-title-more",onClick:l=>{if(l.stopPropagation(),i)try{window.location.hash="#/"+i.replace(/^\//,"")}catch{}},children:[r," ",s.jsx(Ce,{size:12})]})]});return s.jsx("div",{style:a,className:"dr-title",children:o})}function lS(e){return s.jsx("div",{className:"dr-image",children:"image placeholder"})}function cS({p:e}){return s.jsx("div",{className:"dr-single-img",onClick:()=>X(e.linkType,e.linkValue),children:e.layout==="full"?s.jsxs("div",{className:"dr-single-img-ph",children:[s.jsx(pe,{size:32}),s.jsx("span",{children:e.linkValue||"图片占位"})]}):null})}function dS({p:e}){const t=e.images||[];return t.length?s.jsx("div",{className:"dr-carousel",children:s.jsx(qo,{loop:!0,autoplay:!0,slideSize:100,style:{borderRadius:e.cornerStyle==="round"?16:8},children:t.map((n,r)=>s.jsx(qo.Item,{children:s.jsxs("div",{className:"dr-carousel-item",onClick:()=>X(n.linkType,n.linkValue),children:[n.url?s.jsx("div",{className:"dr-carousel-bg",style:{backgroundImage:`url(${n.url})`,backgroundSize:"cover",backgroundPosition:"center"}}):s.jsx("div",{className:"dr-carousel-bg",style:uS(r)}),s.jsx("div",{className:"dr-carousel-mask"}),s.jsxs("div",{className:"dr-carousel-content",children:[s.jsx("div",{className:"dr-carousel-eyebrow",children:n.eyebrow||"精选推荐"}),s.jsx("div",{className:"dr-carousel-title",children:n.linkValue||"限时特惠"}),s.jsxs("div",{className:"dr-carousel-cta",children:["立即查看 ",s.jsx(Ce,{size:13})]})]})]})},r))})}):null}function uS(e){const t=["linear-gradient(135deg, #1e3a8a 0%, #0f172a 100%)","linear-gradient(135deg, #1e40af 0%, #1e3a8a 100%)","linear-gradient(135deg, #3b82f6 0%, #1e3a8a 100%)","linear-gradient(135deg, #0ea5e9 0%, #1e40af 100%)","linear-gradient(135deg, #6366f1 0%, #1e3a8a 100%)"];return{background:t[e%t.length]}}function pS({p:e}){return s.jsxs("div",{className:"dr-hotarea",onClick:()=>X(e.linkType,e.linkValue),children:[s.jsx(rn,{size:18}),s.jsx("span",{children:e.linkValue?`点击跳转: ${e.linkValue}`:"热区占位"})]})}function fS({p:e}){const t=e.items||[],n=e.style==="grid"?"grid":"list";return e.theme==="mall"?s.jsx("div",{className:"dr-nav-mall",style:{marginTop:e.marginTop??8,marginBottom:e.marginBottom??12},children:s.jsx("div",{className:"dr-nav-mall-grid",children:t.map((r,i)=>{const a=Ot[r.icon]||Vn;return s.jsxs("div",{className:"dr-nav-mall-item",onClick:()=>X(r.linkType||"route",r.linkValue||r.link,r.name),children:[s.jsx(a,{size:22,strokeWidth:1.8,color:r.color||"#ff6e26"}),s.jsx("span",{className:"dr-nav-mall-name",children:r.name})]},i)})})}):s.jsx("div",{className:`dr-nav dr-nav-${n}`,children:t.map((r,i)=>s.jsxs("div",{className:"dr-nav-item",onClick:()=>X(r.linkType,r.linkValue||r.link,r.name),children:[s.jsx("div",{className:"dr-nav-icon",children:Up(r.name,i,r.icon)}),s.jsx("span",{className:"dr-nav-name",children:r.name})]},i))})}function Up(e,t,n){if(n&&Ot[n]){const o=Ot[n];return s.jsx(o,{size:22})}const i={停车缴费:"ParkingCircle",金币:"Coins",会员权益:"Crown",领券中心:"Ticket",每日签到:"CalendarCheck",消息中心:"Bell",餐饮导览:"Coffee",门店导航:"MapPin",新品上架:"Sparkles",限时特惠:"Timer",会员专区:"User",全部商品:"Package",快速积分:"Zap",会员码:"QrCode",联系客服:"Headphones",积分商城:"Gift",优惠券:"Ticket",活动报名:"Calendar",全部服务:"Store",品牌导览:"Store",新人礼包:"Gift",邀请有礼:"UserPlus",助力券:"Heart"}[e];if(i&&Ot[i]){const o=Ot[i];return s.jsx(o,{size:22})}const a=["🎁","🏷️","⭐","🛒","🎉","💰","🎯","📦"];return a[t%a.length]}function hS(e){const t={name:e||"商户导览",linkValue:""};try{let n=function(d){var c;for(const u of d)u.type==="floor"&&a.push({name:u.label||u.floorNo,linkValue:`/store-guide?floor=${encodeURIComponent(u.label||u.floorNo)}`}),(c=u.children)!=null&&c.length&&n(u.children)};const r=localStorage.getItem("hw_org_tree_v1");if(!r)return[t];const i=JSON.parse(r),a=[];Array.isArray(i)&&n(i);const o=new Set,l=a.filter(d=>o.has(d.name)?!1:(o.add(d.name),!0));return l.sort((d,c)=>{const u=parseInt(d.name.replace(/\D/g,""),10)||999,p=parseInt(c.name.replace(/\D/g,""),10)||999;return u-p}),[t,...l]}catch{return[t]}}function mS({p:e}){const t=e.sourceFromOrgTree?hS(e.header):e.items||[],[n,r]=_.useState(()=>Math.max(0,t.findIndex(a=>a.active===!0))),i=a=>{r(a);const o=t[a];o.linkValue&&X(o.linkType,o.linkValue,o.name)};return s.jsx("div",{className:"dr-labelnav",children:t.map((a,o)=>s.jsx("div",{className:`dr-labelnav-item ${o===n?"is-active":""}`,onClick:()=>i(o),children:a.name},o))})}function gS({p:e}){const t=e.items||[];return s.jsx("div",{className:"dr-imagelabel",children:t.map((n,r)=>s.jsxs("div",{className:"dr-imagelabel-item",onClick:()=>X(n.linkType,n.linkValue,n.name),children:[s.jsx("div",{className:"dr-imagelabel-img",children:n.image||"🖼️"}),s.jsx("span",{children:n.name})]},r))})}function xS({p:e}){return s.jsxs("div",{className:"dr-carousel-theme",children:[s.jsx("div",{className:"dr-theme-label",children:"🎨 主题轮播"}),s.jsx("div",{className:"dr-theme-name",children:e.theme||"default"})]})}function vS({p:e}){return s.jsxs("div",{className:"dr-video",onClick:()=>T.show({content:"视频播放占位"}),children:[s.jsx(Ck,{size:40,className:"dr-video-play"}),e.videoUrl?s.jsx("div",{className:"dr-video-url",children:e.videoUrl}):null]})}function yS(e){const t=e.image||"";return t.startsWith("http")||t.startsWith("data:image")?s.jsx("img",{src:t,alt:e.name,className:"dr-goods-real-img",loading:"lazy"}):t||"🛍️"}function bS({p:e}){const t=Number(e.count??6),n=(e.items&&e.items.length?e.items:Wo).slice(0,t);return s.jsx("div",{className:"dr-goods",children:s.jsx("div",{className:"dr-goods-grid",children:n.map(r=>s.jsxs("div",{className:"dr-goods-card",onClick:()=>{try{window.location.hash="#/goods-detail/"+r.id}catch{}},children:[s.jsx("div",{className:"dr-goods-img",children:yS(r)}),s.jsxs("div",{className:"dr-goods-body",children:[s.jsx("div",{className:"dr-goods-name",children:r.name}),e.showPrice!==!1&&s.jsx("div",{className:"dr-goods-price",children:r.discount?s.jsxs(s.Fragment,{children:[s.jsxs("span",{children:["¥",r.discount]}),s.jsxs("small",{children:["¥",r.price]})]}):s.jsxs("span",{children:["¥",r.price]})}),r.tag&&s.jsx("div",{className:"dr-goods-tag",children:r.tag})]})]},r.id))})})}function wS({p:e}){const t=Number(e.count??10),n=Number(e.columns??2),r=e.priceUnit??"¥",a=(e.items&&e.items.length?e.items:Wo).slice(0,t).map(o=>({id:o.id||Math.random().toString(36).slice(2),name:o.name||o.title||"商品",price:o.price??0,discount:o.discount??null,image:o.image||o.img||Wo[0].image,stock:o.stock??null,priceUnit:o.priceUnit??r}));return s.jsx("div",{className:"dr-waterfall",style:{columnCount:n},children:a.map(o=>s.jsxs("div",{className:"dr-waterfall-item",onClick:()=>{try{window.location.hash="#/goods-detail/"+o.id}catch{}},children:[s.jsx("div",{className:"dr-waterfall-img",style:{height:80+Number(o.id)%3*40},children:typeof o.image=="string"&&(o.image.startsWith("http")||o.image.startsWith("/"))?s.jsx("img",{src:o.image,alt:"",style:{width:"100%",height:"100%",objectFit:"cover"}}):o.image}),s.jsx("div",{className:"dr-waterfall-name",children:o.name}),o.stock!=null&&s.jsxs("div",{className:"dr-waterfall-stock",children:["限量",o.stock,"件"]}),s.jsxs("div",{className:"dr-waterfall-price",children:[s.jsx("span",{className:"dr-waterfall-unit",children:o.priceUnit}),(o.discount||o.price).toLocaleString(),o.discount&&o.discount!==o.price&&s.jsxs("span",{className:"dr-waterfall-org",children:[o.priceUnit,o.price]})]})]},o.id))})}function kS({p:e}){const t=Number(e.couponCount??3),r=(e.items&&e.items.length?e.items:Q8).slice(0,t).map(i=>({id:i.id||Math.random().toString(36).slice(2),name:i.name||i.title||"优惠券",faceValue:i.faceValue??i.discount??0,threshold:i.threshold??0,type:i.type||i.tag||"",expireText:i.expireText||i.expire||"",actionText:i.actionText||"立即领取",isDiscount:(i.type||i.tag)==="折扣券"||i.isDiscount===!0}));return e.layout==="horizontal"?s.jsx("div",{className:"dr-coupon-horizontal",children:r.map(i=>s.jsxs("div",{className:"dr-coupon-h-card",onClick:()=>T.show({content:i.actionText+" "+i.name}),children:[s.jsx("div",{className:"dr-coupon-h-value",children:i.isDiscount?`${i.faceValue}折`:`¥${i.faceValue}`}),s.jsxs("div",{className:"dr-coupon-h-body",children:[s.jsx("div",{className:"dr-coupon-h-name",children:i.name}),i.threshold>0&&s.jsxs("div",{className:"dr-coupon-h-thr",children:["满",i.threshold,"元可用"]}),i.expireText&&s.jsx("div",{className:"dr-coupon-h-expire",children:i.expireText})]}),s.jsx("button",{className:`dr-coupon-h-btn ${i.actionText==="去使用"?"is-use":""}`,children:i.actionText})]},i.id))}):e.layout==="slide"?s.jsx("div",{className:"dr-coupon-slide",children:s.jsx(qo,{slideSize:80,style:{paddingLeft:14},children:r.map(i=>s.jsx(qo.Item,{children:s.jsxs("div",{className:"dr-coupon-card",onClick:()=>T.show({content:i.actionText+" "+i.name}),children:[s.jsxs("div",{className:"dr-coupon-left",children:[s.jsx("div",{className:"dr-coupon-value",children:i.isDiscount?`${i.faceValue}折`:`¥${i.faceValue}`}),i.threshold>0&&s.jsxs("div",{className:"dr-coupon-thr",children:["满",i.threshold,"可用"]})]}),s.jsxs("div",{className:"dr-coupon-right",children:[s.jsx("div",{className:"dr-coupon-name",children:i.name}),i.type&&s.jsx("div",{className:"dr-coupon-type",children:i.type}),i.expireText&&s.jsx("div",{className:"dr-coupon-expire",children:i.expireText}),s.jsx("button",{className:"dr-coupon-btn",children:i.actionText})]})]})},i.id))})}):s.jsx("div",{className:"dr-coupon-grid",children:r.map(i=>s.jsxs("div",{className:"dr-coupon-card",children:[s.jsxs("div",{className:"dr-coupon-left",children:[s.jsx("div",{className:"dr-coupon-value",children:i.isDiscount?`${i.faceValue}折`:`¥${i.faceValue}`}),i.threshold>0&&s.jsxs("div",{className:"dr-coupon-thr",children:["满",i.threshold,"可用"]})]}),s.jsxs("div",{className:"dr-coupon-right",children:[s.jsx("div",{className:"dr-coupon-name",children:i.name}),i.type&&s.jsx("div",{className:"dr-coupon-type",children:i.type}),i.expireText&&s.jsx("div",{className:"dr-coupon-expire",children:i.expireText}),s.jsx("button",{className:"dr-coupon-btn",children:i.actionText})]})]},i.id))})}function jS({p:e}){const t=Number(e.goodsCount??4),n=Wo.filter(r=>r.discount).slice(0,t);return s.jsxs("div",{className:"dr-limitdiscount",children:[s.jsxs("div",{className:"dr-limitdiscount-head",children:[s.jsxs("div",{className:"dr-limitdiscount-title",children:[s.jsx(Eo,{size:14})," 限时折扣"]}),s.jsxs("div",{className:"dr-limitdiscount-more",children:["全部 ",s.jsx(Ce,{size:12})]})]}),s.jsx("div",{className:"dr-limitdiscount-list",children:n.map(r=>s.jsxs("div",{className:"dr-limitdiscount-item",children:[s.jsx("div",{className:"dr-ld-img",children:r.image}),s.jsxs("div",{className:"dr-ld-info",children:[s.jsx("div",{className:"dr-ld-name",children:r.name}),s.jsxs("div",{className:"dr-ld-price",children:[s.jsxs("span",{className:"dr-ld-cur",children:["¥",r.discount]}),s.jsxs("span",{className:"dr-ld-org",children:["¥",r.price]}),s.jsx("span",{className:"dr-ld-off",children:"限时"})]})]})]},r.id))})]})}function NS({p:e}){return s.jsxs("div",{className:"dr-broadcast",style:{background:e.bgColor||"#fff9e6",color:e.textColor||"#ff9900"},children:[s.jsx(Gn,{size:13}),s.jsx("span",{children:e.text||"广播公告"})]})}function SS({p:e}){return s.jsxs("div",{className:"dr-search",style:{borderRadius:e.style==="round"?24:6},onClick:()=>T.show({content:"搜索功能·敬请期待"}),children:[s.jsx(cs,{size:15}),s.jsx("span",{className:"dr-search-ph",children:e.placeholder||"搜索"})]})}function _S({p:e}){return s.jsxs("div",{className:"dr-member",children:[e.showAvatar&&s.jsx("div",{className:"dr-member-avatar",children:s.jsx(pn,{size:20})}),s.jsxs("div",{className:"dr-member-info",children:[s.jsx("div",{className:"dr-member-name",children:"会员先生"}),e.showLevel&&s.jsxs("div",{className:"dr-member-level",children:[s.jsx(Se,{size:12})," 金卡会员"]})]}),e.showPoint&&s.jsxs("div",{className:"dr-member-point",children:[s.jsx(ne,{size:14})," 12,580 积分"]})]})}function CS(e){return s.jsxs("div",{className:"dr-parking",children:[s.jsxs("div",{className:"dr-parking-head",children:[s.jsx(So,{size:16}),s.jsx("span",{children:"我的停车"})]}),s.jsx("div",{className:"dr-parking-bodies",children:s.jsxs("div",{className:"dr-parking-body",children:[s.jsx("div",{className:"dr-parking-num",children:"粤B·8888A"}),s.jsx("div",{className:"dr-parking-zone",children:"B1区 · 088 车位"}),s.jsx("div",{className:"dr-parking-enter",children:"入场: 10:32"})]})})]})}function ES({data:e}){if(!e)return s.jsx("div",{className:"dr-member-card dr-skeleton",children:"加载会员信息中..."});const t=e.name||"会员",n=t.slice(0,1),r=e.levelName||"普通会员",i=e.levelThemeColor||"#1e3a8a",a=Math.min(100,e.progress??0),o=(e.nextLevelPoints??0)-(e.growthValue??0);return s.jsxs("header",{className:"dr-member-card",style:{background:`linear-gradient(135deg, ${i}dd, #0f172add)`},children:[s.jsx("div",{className:"dr-member-card-glow"}),s.jsxs("div",{className:"dr-member-top",children:[s.jsx("div",{className:"dr-member-avatar",children:e.avatar?s.jsx("img",{src:e.avatar,alt:t}):s.jsx("span",{children:n})}),s.jsxs("div",{className:"dr-member-info",children:[s.jsxs("div",{className:"dr-member-name-row",children:[s.jsx("h2",{className:"dr-member-name",children:t}),s.jsxs("span",{className:"dr-member-level-badge",style:{background:i},children:[s.jsx(Se,{size:12}),r]})]}),s.jsx("p",{className:"dr-member-phone",children:e.phone||""}),s.jsxs("p",{className:"dr-member-cardno",children:["No. ",e.cardNo||"––"]})]})]}),s.jsxs("div",{className:"dr-member-progress",children:[s.jsxs("div",{className:"dr-member-progress-head",children:[s.jsxs("span",{className:"dr-member-progress-cur",children:[s.jsx(Zt,{size:12})," ",r]}),s.jsx("span",{className:"dr-member-progress-next",children:e.nextLevel?`距下一等级还差 ${o} 积分`:"已是最高等级"})]}),s.jsx("div",{className:"dr-member-progress-bar",children:s.jsx("div",{className:"dr-member-progress-fill",style:{width:`${a}%`,background:`linear-gradient(90deg, ${i}, #3b82f6)`}})})]}),e.downgradeTarget&&e.levelExpireTime&&s.jsxs("div",{className:"dr-member-warning",children:[s.jsx("span",{children:"⚠️"}),s.jsxs("span",{children:["您的会员等级将于 ",s.jsx("b",{children:e.levelExpireTime})," 到期，未达标将降级为 ",s.jsx("b",{children:e.downgradeTarget})]})]})]})}function zS({data:e}){if(!e)return null;const t=[{label:"积分",value:e.points??0,icon:"coins",route:"/points"},{label:"卡券",value:e.couponCount??0,icon:"ticket",route:"/coupons"},{label:"订单",value:e.orderCount??0,icon:"package",route:"/orders"},{label:"余额",value:`¥${e.balance??0}`,icon:"wallet",route:""}],n={coins:ne,ticket:Ae,package:Xt,wallet:Ji};return s.jsx("section",{className:"dr-member-stats",children:t.map(r=>{const i=n[r.icon]||yn;return s.jsxs("button",{className:"dr-member-stat",onClick:()=>r.route?X("route",r.route):T.show({content:"敬请期待"}),children:[s.jsx("span",{className:"dr-member-stat-icon",children:s.jsx(i,{size:18})}),s.jsx("span",{className:"dr-member-stat-value",children:typeof r.value=="number"?r.value.toLocaleString():r.value}),s.jsx("span",{className:"dr-member-stat-label",children:r.label})]},r.label)})})}function TS({data:e}){var r;if(!((r=e==null?void 0:e.benefits)!=null&&r.length))return null;const t=e.levelThemeColor||"#1e3a8a",n={Discount:ws,Star:yn,Ticket:Ae,Van:Lt,Service:Jt,Gift:pe,Crown:Se,Sparkles:Zt,Coins:ne,ShieldCheck:Jt,Car:Lt,Award:ul,TrendingUp:ip,ShieldAlert:$k};return s.jsxs("section",{className:"dr-member-benefits",children:[s.jsx("div",{className:"dr-section-head",children:s.jsxs("div",{className:"dr-section-title",children:[s.jsx("span",{className:"dr-accent-bar",style:{background:`linear-gradient(180deg, ${t}, #3b82f6)`}}),s.jsx(Se,{size:17}),s.jsx("span",{children:"会员权益"}),s.jsxs("span",{className:"dr-level-tag",style:{color:t},children:["· ",e.levelName]})]})}),s.jsx("div",{className:"dr-benefit-list",children:e.benefits.map((i,a)=>{if(typeof i=="string")return s.jsxs("div",{className:"dr-benefit",children:[s.jsx("span",{className:"dr-benefit-dot",style:{background:t},children:s.jsx(Se,{size:12})}),s.jsx("span",{className:"dr-benefit-text",children:i})]},a);const o=n[i.icon]||Se;return s.jsxs("div",{className:"dr-benefit",children:[s.jsx("span",{className:"dr-benefit-dot",style:{background:t},children:s.jsx(o,{size:12})}),s.jsxs("span",{className:"dr-benefit-text",children:[i.name,i.value&&s.jsx("span",{className:"dr-benefit-value",children:i.value})]})]},i.code||a)})})]})}function RS({p:e,data:t}){const n=e.title||"",r=[{label:"我的卡券",icon:"Ticket",route:"/coupons"},{label:"我的积分",icon:"Coins",route:"/points"},{label:"停车缴费",icon:"ParkingCircle",route:"/parking"},{label:"投诉反馈",icon:"ShieldCheck",route:"/complaint"},{label:"联系客服",icon:"Headphones",route:"/online-service"}],i=e.items&&e.items.length?e.items:r,a={Crown:Se,Coins:ne,Ticket:Ae,Package:Xt,Wallet:Ji,Edit3:sp,CalendarCheck:np,Bell:Gn,ShieldCheck:Jt,Headphones:Pi,Settings:Xi,Building2:Ti,Users:fn,ClipboardList:ar,Vote:Co,Calendar:Gt,Gift:pe,UserPlus:ap,Heart:or,Star:yn,Sparkles:Zt,Percent:ws,Award:ul,LogOut:rp};return s.jsxs("section",{className:"dr-member-menu",children:[n&&s.jsx("div",{className:"dr-section-head",children:s.jsxs("div",{className:"dr-section-title",children:[s.jsx("span",{className:"dr-accent-bar"}),s.jsx("span",{children:n})]})}),i.map((o,l)=>{const d=a[o.icon]||Zt,c=o.route==="__logout__"||o.action==="logout";return s.jsxs("button",{className:"dr-member-menu-item",onClick:()=>{var u,p;c?(p=(u=t==null?void 0:t.__actions)==null?void 0:u.logout)==null||p.call(u):X("route",o.route||o.link,o.label)},children:[s.jsx("span",{className:"dr-member-menu-icon",style:c?{color:"#ef4444",background:"linear-gradient(135deg,#fef2f2,#fee2e2)"}:void 0,children:s.jsx(d,{size:18})}),s.jsx("span",{className:"dr-member-menu-label",style:c?{color:"#ef4444",fontWeight:600}:void 0,children:o.label}),s.jsx(Ce,{size:16,className:"dr-member-menu-arrow"})]},o.label||l)})]})}function PS({data:e}){if(!e||!(e.registerSource||e.guide||e.gender||e.age>0||e.birthday||e.mailProvince||e.mailCity||e.mailDistrict||e.mailDetail))return null;const n=[{label:"注册来源",value:e.registerSource},{label:"推荐人",value:e.guide},{label:"性别",value:e.gender},{label:"年龄",value:e.age>0?`${e.age}岁`:null},{label:"生日",value:e.birthday}].filter(i=>i.value),r=[e.mailProvince,e.mailCity,e.mailDistrict,e.mailDetail].filter(Boolean).join(" ");return s.jsxs("section",{className:"dr-member-profile",children:[s.jsx("div",{className:"dr-section-head",children:s.jsxs("div",{className:"dr-section-title",children:[s.jsx("span",{className:"dr-accent-bar"}),s.jsx(sp,{size:16}),s.jsx("span",{children:"我的资料"})]})}),s.jsxs("div",{className:"dr-profile-grid",children:[n.map(i=>s.jsxs("div",{className:"dr-profile-item",children:[s.jsx("span",{className:"dr-profile-label",children:i.label}),s.jsx("span",{className:"dr-profile-value",children:i.value})]},i.label)),r&&s.jsxs("div",{className:"dr-profile-item dr-profile-item-full",children:[s.jsx("span",{className:"dr-profile-label",children:"邮寄地址"}),s.jsx("span",{className:"dr-profile-value",children:r})]})]})]})}function OS({p:e}){const t=e.items||[],n={Car:Lt,Building2:Ti,Ticket:Ae,ShieldCheck:Jt,Sparkles:Zt,Calendar:Gt,Gift:pe,Coins:ne,Crown:Se,Star:yn,Package:Xt,Wallet:Ji,ParkingCircle:Lt,CalendarCheck:Gt,Store:Ti,Bell:yn,UserPlus:ap,Megaphone:Sx,Wrench:Xt,ClipboardList:ar,Headphones:Pi,Settings:Xi,LogOut:rp,CheckCircle:bs,Award:ul,BarChart3:bw,FileText:jx,Filter:tk,CheckSquare:Gk};return s.jsx("nav",{className:"dr-quick-actions",children:t.map((r,i)=>{const a=r.name||r.label||"",o=r.linkValue||r.link||r.route||"",l=n[r.icon]||Zt;return s.jsxs("button",{className:"dr-quick-item",onClick:()=>X(r.linkType||"route",o,a),children:[s.jsx("div",{className:"dr-quick-icon",style:{background:r.color||"linear-gradient(135deg,#1e3a8a,#0f172a)"},children:s.jsx(l,{size:20})}),s.jsx("span",{className:"dr-quick-label",children:a})]},a||i)})})}function IS({p:e}){let t=e.items||[];if(e.filter)try{const n=localStorage.getItem("hw_activity_list");n&&(t=JSON.parse(n).filter(i=>i.category===e.filter||i.scope===e.filter))}catch{}return s.jsx("div",{className:"dr-activity-list",children:t.map((n,r)=>{var i,a;return s.jsxs("div",{className:"dr-activity-card",onClick:()=>X("route",n.link||n.route,n.title),children:[s.jsx("div",{className:"dr-activity-icon",style:{background:n.typeColor||"linear-gradient(135deg,#f59e0b,#ef4444)"},children:n.icon||"🎉"}),s.jsxs("div",{className:"dr-activity-info",children:[s.jsxs("div",{className:"dr-activity-title-row",children:[s.jsx("span",{className:"dr-activity-title",children:n.title}),n.status&&s.jsx("span",{className:`dr-badge dr-badge-${n.status}`,children:n.status})]}),s.jsx("div",{className:"dr-activity-desc",children:n.description||n.desc||""}),(((i=n.reward)==null?void 0:i.points)||((a=n.reward)==null?void 0:a.coupons))&&s.jsxs("div",{className:"dr-activity-reward",children:[n.reward.points&&s.jsxs("span",{className:"dr-reward-tag",children:["🎁 ",n.reward.points,"积分"]}),n.reward.coupons&&s.jsxs("span",{className:"dr-reward-tag",children:["🎫 ",n.reward.coupons,"张券"]})]}),n.deadline&&s.jsxs("div",{className:"dr-activity-deadline",children:[s.jsx(Pe,{size:12})," 截止：",n.deadline]})]}),s.jsx(Ce,{className:"dr-activity-arrow",size:18})]},n.id||r)})})}function MS({p:e}){const t=e.tabs||[{name:"商场",linkValue:"/home"},{name:"社区",linkValue:"/community"},{name:"租房",linkValue:"/rental"}],n=e.showSearch!==!1,r=e.showBell!==!1,i=e.showSettings!==!1,a=e.showAvatar!==!1;let o=0;try{const c=localStorage.getItem("hw_member_messages");c&&(o=JSON.parse(c).unreadCount||0)}catch{}const l=window.location.hash.replace("#",""),d=t.find(c=>l===c.linkValue||l.startsWith(c.linkValue+"/"))||t[0];return s.jsxs("div",{className:"dr-topbar",children:[s.jsx("div",{className:"dr-topbar-tabs",children:t.map(c=>s.jsx("div",{className:`dr-topbar-tab ${(d==null?void 0:d.linkValue)===c.linkValue?"is-active":""}`,onClick:()=>X("route",c.linkValue,c.name),children:c.name},c.linkValue))}),s.jsxs("div",{className:"dr-topbar-right",children:[n&&s.jsx("div",{className:"dr-topbar-btn",onClick:()=>X("route","/search","搜索"),"aria-label":"搜索",children:s.jsx(cs,{size:18})}),r&&s.jsxs("div",{className:"dr-topbar-btn",onClick:()=>X("route","/messages","消息"),"aria-label":"消息",children:[s.jsx(Gn,{size:18}),o>0&&s.jsx("span",{className:"dr-topbar-badge",children:o>99?"99+":o})]}),i&&s.jsx("div",{className:"dr-topbar-btn",onClick:()=>T.show({content:"设置·敬请期待"}),"aria-label":"设置",children:s.jsx(Xi,{size:18})}),a&&s.jsx("div",{className:"dr-topbar-btn dr-topbar-avatar",onClick:()=>X("route","/member","我的"),"aria-label":"我的",children:s.jsx(pn,{size:18})})]})]})}function AS({p:e}){const[t,n]=_.useState(!1),[r,i]=_.useState(vv()),a=Y8(),o=_.useMemo(()=>{const d=a.find(c=>c.name===r);return d?d.label:e.location||"洋湖水街"},[r,e.location]);function l(d,c){i(d),K8(d),window.dispatchEvent(new CustomEvent("hw_complex_change")),n(!1),T.show({content:`已切换到${c}`,icon:"success"})}return s.jsxs(s.Fragment,{children:[s.jsxs("div",{className:"dr-locationbar",onClick:()=>{e.clickable!==!1&&!e.linkValue?n(!0):X("route",e.linkValue||"","切换城市")},children:[e.showIcon!==!1&&s.jsx(rn,{size:14,className:"dr-locationbar-icon"}),s.jsx("span",{className:"dr-locationbar-text",children:o}),e.clickable!==!1&&s.jsx(_w,{size:12,className:"dr-locationbar-arrow"})]}),s.jsx(ev,{visible:t,onMaskClick:()=>n(!1),bodyStyle:{borderTopLeftRadius:16,borderTopRightRadius:16,padding:"16px 16px 20px"},children:s.jsxs("div",{className:"dr-complex-picker",children:[s.jsx("div",{className:"dr-cp-title",children:"选择商业体"}),a.map(d=>{const c=d.name===r;return s.jsxs("div",{className:`dr-cp-item ${c?"on":""}`,onClick:()=>l(d.name,d.label),children:[s.jsxs("div",{className:"dr-cp-info",children:[s.jsx("div",{className:"dr-cp-name",children:d.label}),s.jsx("div",{className:"dr-cp-sub",children:d.name})]}),c&&s.jsx(bs,{size:18,color:"#6366f1"})]},d.name)})]})})]})}function LS({p:e}){const t=e.cards||[{title:"费大厨",subtitle:"湖南菜",tag:"全场菜品5折起",bgColor:"#DC2626",linkValue:"/shop-detail"},{title:"STARBUCKS",subtitle:"咖啡",tag:"买一送一",bgColor:"#1E3A2E",linkValue:"/shop-detail"}];if(e.theme==="calendar"){const n=e.entries||[{text:"数码品类满199减20",sub:"9.06 - 9.09"},{text:"咖啡月卡 · 9.9 元",sub:"9.10 - 9.19"}];return s.jsxs("div",{className:"dr-lirc-cal",style:{marginTop:e.marginTop??0,marginBottom:e.marginBottom??12},children:[s.jsxs("div",{className:"dr-cal-card",onClick:()=>X("route",e.linkValue||"/activity-signup","月活动预告"),children:[s.jsx("div",{className:"dr-cal-year",children:e.year||"2026"}),s.jsx("div",{className:"dr-cal-month",children:e.month||"09"}),s.jsx("div",{className:"dr-cal-entries",children:n.map((r,i)=>s.jsxs("div",{className:"dr-cal-entry",children:[s.jsx("span",{className:"dr-cal-entry-dot"}),s.jsxs("div",{className:"dr-cal-entry-txt",children:[s.jsx("div",{className:"dr-cal-entry-t",children:r.text}),r.sub&&s.jsx("div",{className:"dr-cal-entry-s",children:r.sub})]})]},i))}),s.jsxs("div",{className:"dr-cal-foot",children:[s.jsx("div",{className:"dr-cal-title",children:e.title||"09月活动预告"}),e.subtitle&&s.jsx("div",{className:"dr-cal-sub",children:e.subtitle})]})]}),s.jsx("div",{className:"dr-cal-right",children:t.map((r,i)=>s.jsxs("div",{className:"dr-cal-shop",style:{background:r.image?void 0:r.bgColor||"linear-gradient(135deg,#f59e0b,#ef4444)"},onClick:()=>X("route",r.linkValue||"/shop-detail",r.title),children:[r.image&&s.jsx("div",{className:"dr-cal-shop-img",style:{backgroundImage:`url(${r.image})`}}),s.jsx("div",{className:"dr-cal-shop-badge",children:"新店开业"}),s.jsx("div",{className:"dr-cal-shop-name",children:r.title}),r.tag&&s.jsx("div",{className:"dr-cal-shop-tag",children:r.tag})]},i))})]})}return s.jsxs("div",{className:"dr-lirc",children:[s.jsx("div",{className:"dr-lirc-left",onClick:()=>X("route",e.linkValue||"","嗨购节"),children:s.jsx("div",{className:"dr-lirc-left-img",style:{background:e.image?`url(${e.image}) center/cover`:"linear-gradient(135deg, #8B5CF6, #EC4899)"},children:s.jsxs("div",{className:"dr-lirc-left-overlay",children:[s.jsx("div",{className:"dr-lirc-left-title",children:e.title||"首届嗨购节"}),e.subtitle&&s.jsx("div",{className:"dr-lirc-left-sub",children:e.subtitle}),s.jsxs("div",{className:"dr-lirc-left-action",children:[e.actionText||"前往查看"," →"]})]})})}),s.jsxs("div",{className:"dr-lirc-right",children:[s.jsx("div",{className:"dr-lirc-right-title",children:e.rightTitle||"新店开业"}),t.map((n,r)=>s.jsxs("div",{className:"dr-lirc-card",style:{background:n.bgColor||"#6366F1"},onClick:()=>X("route",n.linkValue||"",n.title),children:[s.jsxs("div",{className:"dr-lirc-card-main",children:[s.jsx("div",{className:"dr-lirc-card-title",children:n.title}),n.subtitle&&s.jsx("div",{className:"dr-lirc-card-sub",children:n.subtitle})]}),n.tag&&s.jsx("div",{className:"dr-lirc-card-tag",children:n.tag})]},r))]})]})}function $S({p:e}){const t=e.left||{icon:pe,title:"8月活动",points:"32999",linkValue:"/activity-signup"},n=e.right||{icon:ne,title:"5200积分商品",points:"",linkValue:"/mall"},r=Ot[t.icon]||pe,i=Ot[n.icon]||ne;return s.jsxs("div",{className:"dr-doubleblock",children:[s.jsxs("div",{className:"dr-db-item dr-db-left",style:{background:t.bgColor||"linear-gradient(135deg, #6366F1, #8B5CF6)"},onClick:()=>X("route",t.linkValue||"",t.title),children:[s.jsx("div",{className:"dr-db-icon",children:s.jsx(r,{size:28})}),s.jsxs("div",{className:"dr-db-body",children:[s.jsx("div",{className:"dr-db-title",children:t.title}),t.points&&s.jsxs("div",{className:"dr-db-points",children:[t.points,s.jsx(or,{size:12,className:"dr-db-heart"})]})]})]}),s.jsxs("div",{className:"dr-db-item dr-db-right",style:{background:n.bgColor||"linear-gradient(135deg, #F59E0B, #EF4444)"},onClick:()=>X("route",n.linkValue||"",n.title),children:[s.jsx("div",{className:"dr-db-icon",children:s.jsx(i,{size:28})}),s.jsxs("div",{className:"dr-db-body",children:[s.jsx("div",{className:"dr-db-title",children:n.title}),n.points&&s.jsxs("div",{className:"dr-db-points",children:[n.points," 积分"]})]})]})]})}function DS({p:e}){var a;let t=26868;try{const o=window;((a=o.__MINIA_PAGE_DATA__)==null?void 0:a.total)!=null?t=Number(o.__MINIA_PAGE_DATA__.total):o.__USER_POINTS__!=null?t=Number(o.__USER_POINTS__):e.points!=null?t=Number(e.points):localStorage.getItem("mid_autumn_points_seeded")&&(t=26868)}catch{}const n=e.gradient||"linear-gradient(135deg, #065F46 0%, #047857 50%, #10B981 100%)",r=e.title||"我的积分",i=e.detailLink||"/points-history";return s.jsxs("div",{className:"dr-points-header",style:{background:n},onClick:()=>{try{window.location.hash="#/"+i.replace(/^\//,"")}catch{}},children:[s.jsx("div",{className:"dr-points-coin-decor","aria-hidden":!0,children:s.jsxs("svg",{viewBox:"0 0 120 120",width:"120",height:"120",fill:"none",children:[s.jsx("defs",{children:s.jsxs("radialGradient",{id:"coinGrad",cx:"35%",cy:"35%",children:[s.jsx("stop",{offset:"0%",stopColor:"#FDE68A"}),s.jsx("stop",{offset:"60%",stopColor:"#F59E0B"}),s.jsx("stop",{offset:"100%",stopColor:"#B45309"})]})}),s.jsx("circle",{cx:"60",cy:"60",r:"52",fill:"url(#coinGrad)",stroke:"#92400E",strokeWidth:"2"}),s.jsx("circle",{cx:"60",cy:"60",r:"42",fill:"none",stroke:"#FCD34D",strokeWidth:"1.5",opacity:"0.7"}),s.jsx("circle",{cx:"60",cy:"60",r:"48",fill:"none",stroke:"#FBBF24",strokeWidth:"1",opacity:"0.5",strokeDasharray:"3 4"}),s.jsx("text",{x:"60",y:"72",textAnchor:"middle",fontSize:"36",fontWeight:"900",fill:"#78350F",fontFamily:"serif",children:"★"})]})}),s.jsx("div",{className:"dr-points-coin-decor-small","aria-hidden":!0,children:s.jsxs("svg",{viewBox:"0 0 60 60",width:"48",height:"48",children:[s.jsx("defs",{children:s.jsxs("radialGradient",{id:"coinGradS",cx:"35%",cy:"35%",children:[s.jsx("stop",{offset:"0%",stopColor:"#FDE68A"}),s.jsx("stop",{offset:"100%",stopColor:"#D97706"})]})}),s.jsx("circle",{cx:"30",cy:"30",r:"26",fill:"url(#coinGradS)",stroke:"#92400E",strokeWidth:"1.5"}),s.jsx("text",{x:"30",y:"38",textAnchor:"middle",fontSize:"18",fontWeight:"900",fill:"#78350F",fontFamily:"serif",children:"★"})]})}),s.jsxs("div",{className:"dr-points-body",children:[s.jsx("div",{className:"dr-points-label",children:r}),s.jsx("div",{className:"dr-points-number",children:t.toLocaleString()}),e.showDetailLink!==!1&&s.jsxs("div",{className:"dr-points-detail",children:["积分明细 ",s.jsx(Ce,{size:12})]})]})]})}function Tl(){return s.jsx("style",{children:`

    /* ==================== 全局容器 ==================== */
    .dr-root {
      display: flex; flex-direction: column;
      padding: 12px 0 24px;
    }
    .dr-empty { padding: 80px 20px; display: flex; justify-content: center; }
    .dr-empty-placeholder { text-align: center; color: var(--ink-3); }
    .dr-empty-icon { font-size: 40px; margin-bottom: 12px; }
    .dr-empty-text { font-size: 15px; font-weight: 600; color: var(--ink-2); }
    .dr-empty-hint { font-size: 12px; margin-top: 6px; }

    /* ==================== 通用标题 ==================== */
    .dr-title {
      margin: 4px 16px 12px; padding: 2px 0;
      display: flex; align-items: center; gap: 10px;
      font-size: 16px; font-weight: 700; color: var(--ink); letter-spacing: 0.5px;
    }
    .dr-title::before {
      content: ''; width: 4px; height: 16px; border-radius: 2px;
      background: linear-gradient(180deg, var(--gold-light), var(--gold-dark));
    }

    /* ==================== section-head 通用 ==================== */
    .dr-section-head { padding: 16px 16px 10px; }
    .dr-section-title {
      display: flex; align-items: center; gap: 8px;
      font-size: 16px; font-weight: 700; color: var(--ink); letter-spacing: 0.5px;
    }
    .dr-accent-bar {
      width: 4px; height: 16px; border-radius: 2px;
      background: linear-gradient(180deg, var(--gold-light), var(--gold-dark));
    }
    .dr-level-tag { font-size: 12px; font-weight: 500; }

    /* ==================== 公告条 ==================== */
    .dr-broadcast {
      margin: 0 16px 16px; padding: 11px 14px;
      background: linear-gradient(135deg, var(--gold-soft), #F9F2E4);
      border-radius: var(--radius);
      display: flex; align-items: center; gap: 8px;
      font-size: 13px; color: var(--gold-deep); font-weight: 500;
      box-shadow: var(--shadow-sm);
    }

    /* ==================== 搜索栏 ==================== */
    .dr-search {
      margin: 4px 16px 16px; background: #fff; border-radius: var(--radius);
      box-shadow: var(--shadow-sm);
      display: flex; align-items: center; gap: 10px;
      padding: 0 14px; height: 42px;
    }
    .dr-search input { flex: 1; border: none; outline: none; background: none; font-size: 14px; color: var(--ink); }

    /* ==================== 轮播图 ==================== */
    .dr-carousel { margin: 0 16px 16px; border-radius: var(--radius-l); overflow: hidden; box-shadow: var(--shadow-lg); }
    .dr-carousel-slide {
      height: 160px; display: flex; flex-direction: column;
      align-items: center; justify-content: center;
      font-size: 20px; font-weight: 700; color: #fff;
      text-shadow: 0 2px 8px rgba(0,0,0,.2); padding: 0 24px; text-align: center;
    }
    .dr-carousel-slide span { font-size: 13px; font-weight: 400; opacity: .9; margin-top: 6px; letter-spacing: 0.5px; }

    /* ==================== nav 快捷入口 ==================== */
    .dr-nav {
      margin: 0 16px 16px; background: #fff; border-radius: var(--radius-l);
      box-shadow: var(--shadow);
      display: grid; grid-template-columns: repeat(5, 1fr);
      padding: 18px 4px 14px; gap: 4px;
    }
    .dr-nav-item { border: none; background: none; cursor: pointer; display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 4px 0; transition: transform .2s ease-out; }
    .dr-nav-item:active { transform: scale(.92); }
    .dr-nav-icon {
  width: 52px; height: 52px; border-radius: 16px;
  background: linear-gradient(135deg, #1e3a8a 0%, #3b82f6 100%);
  display: flex; align-items: center; justify-content: center;
  color: #fff; font-size: 24px;
  box-shadow: 0 4px 10px rgba(59, 130, 246, 0.35);
  transition: transform .2s, box-shadow .2s;
}
.dr-nav-grid .dr-nav-item:nth-child(2) .dr-nav-icon { background: linear-gradient(135deg, #065f46 0%, #10b981 100%); box-shadow: 0 4px 10px rgba(16, 185, 129, 0.35); }
.dr-nav-grid .dr-nav-item:nth-child(3) .dr-nav-icon { background: linear-gradient(135deg, #7c3aed 0%, #a855f7 100%); box-shadow: 0 4px 10px rgba(168, 85, 247, 0.35); }
.dr-nav-grid .dr-nav-item:nth-child(4) .dr-nav-icon { background: linear-gradient(135deg, #b45309 0%, #f59e0b 100%); box-shadow: 0 4px 10px rgba(245, 158, 11, 0.35); }
    .dr-nav-name { font-size: 12px; color: var(--ink-2); font-weight: 500; text-align: center; }

    /* ==================== labelNav ==================== */
    .dr-labelnav { margin: 0 16px 16px; background: #fff; border-radius: var(--radius); padding: 4px; display: flex; flex-wrap: wrap; gap: 8px; }
    .dr-labelnav { padding: 0 14px; display: flex; gap: 24px; border-bottom: 1px solid #F1F5F9; }
.dr-labelnav-item {
  padding: 10px 0; color: #64748B; font-size: 14px; font-weight: 600; cursor: pointer;
  border: none; background: transparent; position: relative; transition: color .2s;
}
.dr-labelnav-item:hover { color: #334155; }
.dr-labelnav-item.is-active, .dr-labelnav-item.active { color: #0F172A; font-weight: 800; font-size: 15px; }
.dr-labelnav-item.is-active::after, .dr-labelnav-item.active::after {
  content: ''; position: absolute; left: 50%; bottom: -1px; transform: translateX(-50%);
  width: 24px; height: 3px; border-radius: 2px;
  background: linear-gradient(90deg, #6366f1, #8b5cf6);
}

    /* ==================== imageLabel ==================== */
    .dr-image-label { margin: 0 16px 16px; background: #fff; border-radius: var(--radius); box-shadow: var(--shadow); overflow: hidden; }
    .dr-image-label-img { height: 120px; background: linear-gradient(135deg, var(--gold-light), var(--gold)); }
    .dr-image-label-text { padding: 10px 14px; font-size: 14px; font-weight: 600; color: var(--ink); }

    /* ==================== hotarea ==================== */
    .dr-hotarea { margin: 0 16px 16px; padding: 24px; background: #fff; border-radius: var(--radius); border: 1px dashed var(--border); text-align: center; color: var(--ink-3); font-size: 13px; }

    /* ==================== coupon ==================== */
    .dr-coupon { margin: 0 16px 16px; background: #fff; border-radius: var(--radius-l); box-shadow: var(--shadow); overflow: hidden; }
    .dr-coupon-slide { padding: 16px; display: flex; gap: 12px; }
    .dr-coupon-card {
      flex: 1; padding: 14px; border-radius: 12px;
      background: linear-gradient(135deg, var(--gold), var(--gold-deep));
      color: #fff; text-align: center; position: relative; overflow: hidden;
    }
    .dr-coupon-card::before { content: ''; position: absolute; top: -10px; right: -10px; width: 60px; height: 60px; border-radius: 50%; background: rgba(255,255,255,.12); }
    .dr-coupon-face { font-size: 22px; font-weight: 800; letter-spacing: -1px; }
    .dr-coupon-face small { font-size: 12px; font-weight: 500; margin-right: 2px; }
    .dr-coupon-name { font-size: 12px; opacity: .9; margin-top: 4px; font-weight: 500; }
    .dr-coupon-thumb { font-size: 11px; opacity: .75; margin-top: 2px; }

    /* ==================== goods / 商品 ==================== */
    .dr-goods { margin: 0 16px 16px; background: #fff; border-radius: var(--radius-l); box-shadow: var(--shadow); padding: 16px; }
    .dr-goods-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px; }
    .dr-goods-card { background: var(--bg-soft); border-radius: var(--radius); overflow: hidden; transition: transform .2s ease-out; cursor: pointer; }
    .dr-goods-card:active { transform: scale(.98); }
    .dr-goods-img { height: 120px; background: linear-gradient(135deg, var(--gold-soft), var(--gold-light)); display: flex; align-items: center; justify-content: center; font-size: 32px; }
    .dr-goods-body { padding: 10px 12px 12px; }
    .dr-goods-name { font-size: 13px; font-weight: 600; color: var(--ink); display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; line-height: 1.4; }
    .dr-goods-price { margin-top: 8px; color: var(--gold-deep); font-size: 17px; font-weight: 700; letter-spacing: -0.5px; }
    .dr-goods-price small { font-size: 12px; font-weight: 500; }
    .dr-goods-tag { display: inline-block; margin-top: 6px; padding: 2px 8px; border-radius: 10px; background: var(--gold-soft); color: var(--gold-deep); font-size: 11px; font-weight: 500; }

    /* ==================== limitedDiscount 秒杀 ==================== */
    .dr-limited { margin: 0 16px 16px; background: linear-gradient(135deg, var(--dark), var(--dark-soft)); border-radius: var(--radius-l); padding: 16px; color: #fff; box-shadow: var(--shadow-lg); }
    .dr-limited-head { display: flex; align-items: center; justify-content: space-between; margin-bottom: 12px; }
    .dr-limited-title { display: flex; align-items: center; gap: 6px; font-size: 16px; font-weight: 700; letter-spacing: 0.5px; }
    .dr-limited-title .dot { width: 8px; height: 8px; border-radius: 50%; background: var(--gold); box-shadow: 0 0 12px var(--gold); }
    .dr-limited-timer { display: flex; align-items: center; gap: 4px; font-size: 12px; opacity: .85; }
    .dr-limited-timer .num { background: rgba(255,255,255,.15); padding: 2px 6px; border-radius: 4px; font-variant-numeric: tabular-nums; }
    .dr-limited-list { display: flex; gap: 12px; overflow-x: auto; }
    .dr-limited-item { flex-shrink: 0; width: 100px; background: rgba(255,255,255,.08); border-radius: var(--radius); padding: 8px; }
    .dr-limited-img { height: 80px; border-radius: 8px; background: linear-gradient(135deg, var(--gold), var(--gold-dark)); display: flex; align-items: center; justify-content: center; font-size: 24px; }
    .dr-limited-name { font-size: 12px; margin-top: 6px; opacity: .95; }
    .dr-limited-price { font-size: 15px; font-weight: 700; color: var(--gold-light); margin-top: 2px; }

    /* ==================== goodsWaterfall ==================== */
    .dr-waterfall { margin: 0 16px 16px; display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px; }
    .dr-waterfall-card { background: #fff; border-radius: var(--radius); box-shadow: var(--shadow-sm); overflow: hidden; }
    .dr-waterfall-img { height: 110px; background: linear-gradient(135deg, var(--gold-soft), var(--gold-light)); display: flex; align-items: center; justify-content: center; font-size: 28px; }
    .dr-waterfall-body { padding: 10px 12px 12px; }
    .dr-waterfall-name { font-size: 13px; font-weight: 600; color: var(--ink); }
    .dr-waterfall-price { font-size: 16px; font-weight: 700; color: var(--gold-deep); margin-top: 4px; }

    /* ==================== image / singleImage ==================== */
    .dr-image { margin: 0 16px 16px; height: 140px; border-radius: var(--radius-l); background: linear-gradient(135deg, var(--gold-soft), var(--gold-light)); display: flex; align-items: center; justify-content: center; color: var(--gold-deep); font-size: 14px; font-weight: 500; box-shadow: var(--shadow-sm); }
    .dr-single-img { margin: 0 16px 16px; height: 100px; border-radius: var(--radius); background: #fff; display: flex; align-items: center; justify-content: center; color: var(--ink-3); }

    /* ==================== carouselTheme ==================== */
    .dr-carousel-theme { margin: 0 16px 16px; padding: 18px; background: linear-gradient(135deg, var(--dark), var(--dark-soft)); border-radius: var(--radius-l); color: var(--gold-light); box-shadow: var(--shadow-lg); }
    .dr-theme-label { font-size: 12px; opacity: .6; }
    .dr-theme-name { font-size: 18px; font-weight: 700; margin-top: 4px; letter-spacing: 0.5px; }

    /* ==================== video ==================== */
    .dr-video { margin: 0 16px 16px; height: 160px; border-radius: var(--radius-l); background: linear-gradient(135deg, var(--dark), var(--dark-soft)); display: flex; align-items: center; justify-content: center; color: #fff; flex-direction: column; gap: 10px; }
    .dr-video-play { opacity: .7; }
    .dr-video-url { font-size: 11px; opacity: .5; }

    /* ==================== memberInfo ==================== */
    .dr-member-info-card { margin: 0 16px 16px; background: linear-gradient(135deg, var(--dark), var(--dark-soft)); border-radius: var(--radius-l); color: #fff; padding: 20px; box-shadow: var(--shadow-lg); }
    .dr-member-info-top { display: flex; align-items: center; gap: 14px; }
    .dr-member-info-avatar { width: 48px; height: 48px; border-radius: 50%; background: var(--gold); color: var(--dark); display: flex; align-items: center; justify-content: center; font-size: 20px; font-weight: 700; }
    .dr-member-info-name { font-size: 17px; font-weight: 700; }
    .dr-member-info-level { font-size: 12px; padding: 2px 10px; border-radius: 20px; background: rgba(255,255,255,.15); margin-top: 4px; display: inline-block; }
    .dr-member-info-stats { margin-top: 16px; padding-top: 14px; border-top: 1px solid rgba(255,255,255,.12); display: grid; grid-template-columns: repeat(4, 1fr); gap: 4px; }
    .dr-member-stat-num { font-size: 18px; font-weight: 700; color: var(--gold-light); }
    .dr-member-stat-label { font-size: 11px; opacity: .6; margin-top: 2px; }

    /* ==================== parking ==================== */
    .dr-parking { margin: 0 16px 16px; padding: 16px; background: #fff; border-radius: var(--radius-l); box-shadow: var(--shadow); }
    .dr-parking-head { display: flex; align-items: center; justify-content: space-between; margin-bottom: 12px; }
    .dr-parking-title { font-size: 15px; font-weight: 700; color: var(--ink); }
    .dr-parking-link { font-size: 12px; color: var(--gold-deep); }
    .dr-parking-bodies { display: flex; flex-direction: column; gap: 8px; }
    .dr-parking-body { padding: 12px; border-radius: var(--radius); background: var(--gold-soft); }
    .dr-parking-num { font-size: 16px; font-weight: 700; color: var(--ink); letter-spacing: 2px; }
    .dr-parking-zone { font-size: 12px; color: var(--ink-2); margin-top: 4px; }
    .dr-parking-enter { font-size: 11px; color: var(--ink-3); margin-top: 4px; }

    /* ==================== memberCard ==================== */
    .dr-member-card { position: relative; margin: 0 16px 16px; padding: 24px 22px 18px; border-radius: var(--radius-xl); color: #fff; overflow: hidden; box-shadow: var(--shadow-gold); min-height: 220px; }
    .dr-member-card.dr-skeleton { background: linear-gradient(135deg, var(--gold-soft), var(--border)); color: var(--ink-3); display: flex; align-items: center; justify-content: center; }
    .dr-member-card-glow { position: absolute; top: -40%; right: -30%; width: 220px; height: 220px; background: radial-gradient(circle, rgba(255,255,255,.22), transparent 70%); border-radius: 50%; pointer-events: none; }
    .dr-member-top { display: flex; align-items: center; gap: 16px; }
    .dr-member-avatar { width: 60px; height: 60px; border-radius: 50%; background: rgba(255,255,255,.28); border: 2px solid rgba(255,255,255,.45); display: flex; align-items: center; justify-content: center; font-size: 26px; font-weight: 700; color: #fff; overflow: hidden; flex-shrink: 0; }
    .dr-member-avatar img { width: 100%; height: 100%; object-fit: cover; }
    .dr-member-info { flex: 1; min-width: 0; }
    .dr-member-name-row { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
    .dr-member-name { font-size: 19px; font-weight: 700; margin: 0; text-shadow: 0 1px 4px rgba(0,0,0,.15); letter-spacing: 0.5px; }
    .dr-member-level-badge { display: inline-flex; align-items: center; gap: 3px; padding: 3px 11px; border-radius: 20px; font-size: 11px; font-weight: 600; color: var(--dark); box-shadow: 0 2px 8px rgba(0,0,0,.15); }
    .dr-member-phone { font-size: 13px; opacity: .85; margin: 5px 0 0; }
    .dr-member-cardno { font-size: 11px; opacity: .55; margin: 2px 0 0; letter-spacing: 1.5px; }
    .dr-member-progress { margin-top: 18px; padding-top: 16px; border-top: 1px solid rgba(255,255,255,.15); }
    .dr-member-progress-head { display: flex; justify-content: space-between; align-items: center; font-size: 12px; opacity: .88; }
    .dr-member-progress-cur { display: inline-flex; align-items: center; gap: 4px; font-weight: 500; }
    .dr-member-progress-next { font-size: 11px; opacity: .75; }
    .dr-member-progress-bar { margin-top: 10px; height: 6px; border-radius: 3px; background: rgba(255,255,255,.2); overflow: hidden; }
    .dr-member-progress-fill { height: 100%; border-radius: 3px; transition: width .4s ease; }
    .dr-member-warning { margin-top: 14px; padding: 10px 14px; background: rgba(255,245,220,.96); color: var(--gold-deep); border-radius: var(--radius); font-size: 12px; display: flex; align-items: flex-start; gap: 8px; border: 1px solid rgba(201,168,106,.3); }
    .dr-member-warning b { color: var(--gold-dark); font-weight: 700; }

    /* ==================== memberProfile ==================== */
    .dr-member-profile { margin: 0 16px 16px; background: #fff; border-radius: var(--radius-l); box-shadow: var(--shadow); overflow: hidden; }
    .dr-profile-grid { display: grid; grid-template-columns: 1fr 1fr; padding: 4px 16px 14px; gap: 12px 16px; }
    .dr-profile-item { display: flex; flex-direction: column; gap: 3px; }
    .dr-profile-item-full { grid-column: 1 / -1; }
    .dr-profile-label { font-size: 12px; color: var(--ink-3); }
    .dr-profile-value { font-size: 14px; color: var(--ink); font-weight: 500; }

    /* ==================== memberStats ==================== */
    .dr-member-stats { margin: 0 16px 16px; background: #fff; border-radius: var(--radius-l); box-shadow: var(--shadow); display: grid; grid-template-columns: repeat(4, 1fr); padding: 18px 4px 14px; gap: 4px; }
    .dr-member-stat { border: none; background: none; cursor: pointer; display: flex; flex-direction: column; align-items: center; gap: 6px; padding: 6px 0; transition: transform .2s ease-out; }
    .dr-member-stat:active { transform: scale(.95); }
    .dr-member-stat-icon { width: 40px; height: 40px; border-radius: 12px; background: var(--gold-soft); color: var(--gold-deep); display: flex; align-items: center; justify-content: center; }
    .dr-member-stat-value { font-size: 17px; font-weight: 700; color: var(--ink); letter-spacing: -0.5px; }
    .dr-member-stat-label { font-size: 11px; color: var(--ink-3); font-weight: 500; }

    /* ==================== memberBenefits ==================== */
    .dr-member-benefits { margin: 0 16px 16px; background: #fff; border-radius: var(--radius-l); box-shadow: var(--shadow); overflow: hidden; }
    /* 圆形徽章横向排列 */
    .dr-benefit-list { padding: 4px 10px 14px; display: flex; flex-wrap: wrap; gap: 12px 8px; }
    .dr-benefit { flex: 1 1 calc(33.33% - 8px); min-width: 0; display: flex; flex-direction: column; align-items: center; gap: 6px; padding: 12px 6px; font-size: 12px; color: var(--ink-2); border-bottom: none; background: var(--gold-soft); border-radius: 14px; }
    .dr-benefit-dot { width: 44px; height: 44px; border-radius: 50%; display: flex; align-items: center; justify-content: center; color: #fff; flex-shrink: 0; box-shadow: 0 4px 12px rgba(30,58,138,.25); }
    .dr-benefit-text { text-align: center; font-weight: 600; color: var(--ink); font-size: 12px; line-height: 1.4; }
    .dr-benefit-value { color: var(--gold); display: block; font-size: 11px; font-weight: 700; margin-top: 2px; }

    /* ==================== memberMenu ==================== */
    .dr-member-menu { margin: 0 16px 16px; background: #fff; border-radius: var(--radius-l); box-shadow: var(--shadow); overflow: hidden; }
    .dr-member-menu-item { width: 100%; border: none; background: none; cursor: pointer; display: flex; align-items: center; gap: 12px; padding: 15px 16px; text-align: left; font-size: 14px; color: var(--ink); font-weight: 500; transition: background .2s ease-out; }
    .dr-member-menu-item + .dr-member-menu-item { border-top: 1px solid var(--line); }
    .dr-member-menu-item:active { background: var(--bg-soft); }
    .dr-member-menu-icon { width: 34px; height: 34px; border-radius: 10px; background: var(--gold-soft); color: var(--gold-deep); display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
    .dr-member-menu-label { flex: 1; }
    .dr-member-menu-arrow { color: var(--ink-4); }

    /* ==================== quickActions ==================== */
    .dr-quick-actions { margin: 0 16px 16px; background: #fff; border-radius: var(--radius-l); box-shadow: var(--shadow); display: grid; grid-template-columns: repeat(6, 1fr); padding: 18px 4px 14px; gap: 4px; }
    .dr-quick-item { border: none; background: none; cursor: pointer; display: flex; flex-direction: column; align-items: center; gap: 7px; padding: 4px 0; transition: transform .2s ease-out; }
    .dr-quick-item:active { transform: scale(.92); }
    .dr-quick-icon { width: 42px; height: 42px; border-radius: 13px; color: #fff; display: flex; align-items: center; justify-content: center; box-shadow: 0 6px 14px rgba(0,0,0,.12); }
    .dr-quick-label { font-size: 11px; color: var(--ink-2); font-weight: 500; text-align: center; line-height: 1.3; }

    /* ==================== activityList ==================== */
    .dr-activity-list { margin: 0 16px 16px; display: flex; flex-direction: column; gap: 12px; }
    .dr-activity-card { background: #fff; border-radius: var(--radius-l); box-shadow: var(--shadow); padding: 16px; display: flex; align-items: center; gap: 14px; cursor: pointer; transition: all .2s ease-out; }
    .dr-activity-card:active { transform: scale(.98); box-shadow: var(--shadow-sm); }
    .dr-activity-icon { width: 50px; height: 50px; border-radius: 14px; color: #fff; display: flex; align-items: center; justify-content: center; font-size: 24px; flex-shrink: 0; box-shadow: 0 4px 14px rgba(0,0,0,.12); }
    .dr-activity-info { flex: 1; min-width: 0; }
    .dr-activity-title-row { display: flex; align-items: center; gap: 8px; margin-bottom: 5px; }
    .dr-activity-title { font-size: 15px; font-weight: 700; color: var(--ink); }
    .dr-activity-desc { font-size: 12px; color: var(--ink-2); margin-bottom: 5px; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; line-height: 1.5; }
    .dr-activity-reward { display: flex; gap: 6px; flex-wrap: wrap; margin-bottom: 4px; }
    .dr-reward-tag { font-size: 11px; padding: 3px 10px; border-radius: 10px; background: var(--gold-soft); color: var(--gold-deep); font-weight: 500; }
    .dr-activity-deadline { font-size: 11px; color: var(--ink-3); display: flex; align-items: center; gap: 3px; }
    .dr-activity-arrow { color: var(--ink-4); flex-shrink: 0; }

    /* ==================== badge 状态 ==================== */
    .dr-badge { font-size: 11px; padding: 2px 10px; border-radius: 20px; font-weight: 600; }
    .dr-badge-pending { background: var(--gold-soft); color: var(--gold-deep); }
    .dr-badge-approved { background: #E7F5EF; color: var(--success); }
    .dr-badge-onGoing, .dr-badge-ongoing { background: #EFF4FE; color: var(--info); }
    .dr-badge-completed { background: var(--bg-soft); color: var(--ink-3); }

    /* ==================== TopBar 顶栏（紧凑化 —— 紧贴 banner） ==================== */
    .dr-topbar {
      display: flex; align-items: center; justify-content: space-between;
      padding: 6px 16px 2px; background: transparent;
      border-bottom: none; margin-bottom: 0;
    }
    .dr-topbar-tabs { display: flex; align-items: center; gap: 18px; flex: 1; }
    .dr-topbar-tab { font-size: 15px; font-weight: 500; color: #64748B; position: relative; cursor: pointer; padding: 4px 0; transition: color .2s; }
.dr-topbar-tab:hover { color: #334155; }
.dr-topbar-tab.is-active { color: #0F172A; font-weight: 800; font-size: 17px; }
.dr-topbar-tab.is-active::after { content: ''; position: absolute; left: 50%; bottom: -8px; transform: translateX(-50%); width: 28px; height: 3px; border-radius: 2px; background: linear-gradient(90deg, #6366f1, #8b5cf6); }
    .dr-topbar-right { display: flex; align-items: center; gap: 14px; }
    .dr-topbar-btn {
      position: relative; width: 32px; height: 32px;
      display: flex; align-items: center; justify-content: center;
      border-radius: 50%; background: rgba(255,255,255,0.6);
      color: #333; cursor: pointer; transition: all 0.2s;
    }
    .dr-topbar-btn:active { transform: scale(0.92); }
    .dr-topbar-badge {
      position: absolute; top: -2px; right: -2px;
      min-width: 16px; height: 16px; padding: 0 4px;
      background: #EF4444; color: #fff; font-size: 10px; font-weight: 700;
      border-radius: 8px; display: flex; align-items: center; justify-content: center;
    }

    /* ==================== LocationBar 定位条 ==================== */
    .dr-locationbar {
      display: flex; align-items: center; gap: 4px;
      padding: 4px 16px 6px; font-size: 13px; color: rgba(0,0,0,0.7);
      cursor: pointer;
    }
    .dr-locationbar-icon { color: #6366F1; }
    .dr-locationbar-text { font-weight: 500; }
    .dr-locationbar-arrow { color: rgba(0,0,0,0.4); }

    /* ==================== LeftImageRightCards 左图右侧品牌 ==================== */
    .dr-lirc {
      display: flex; gap: 10px; margin: 4px 16px 0;
    }
    .dr-lirc-left { flex: 1; min-width: 0; border-radius: 12px; overflow: hidden; }
    .dr-lirc-left-img { width: 100%; height: 120px; border-radius: 12px; }
    .dr-lirc-left-overlay {
      width: 100%; height: 100%; padding: 12px;
      display: flex; flex-direction: column; justify-content: flex-end;
      background: linear-gradient(180deg, transparent 30%, rgba(0,0,0,0.7) 100%);
    }
    .dr-lirc-left-title { color: #fff; font-size: 16px; font-weight: 700; }
    .dr-lirc-left-sub { color: rgba(255,255,255,0.8); font-size: 12px; margin-top: 2px; }
    .dr-lirc-left-action { color: #fff; font-size: 12px; margin-top: 6px; font-weight: 500; }
    .dr-lirc-right { flex: 0 0 110px; display: flex; flex-direction: column; gap: 8px; }
    .dr-lirc-right-title { font-size: 12px; color: rgba(0,0,0,0.6); margin-bottom: 2px; font-weight: 500; }
    .dr-lirc-card {
      border-radius: 10px; padding: 8px 10px; color: #fff;
      display: flex; flex-direction: column; justify-content: center;
      min-height: 48px; cursor: pointer;
    }
    .dr-lirc-card-title { font-size: 13px; font-weight: 700; letter-spacing: 0.5px; }
    .dr-lirc-card-sub { font-size: 10px; opacity: 0.85; }
    .dr-lirc-card-tag { font-size: 10px; margin-top: 3px; background: rgba(255,255,255,0.2); padding: 2px 6px; border-radius: 4px; align-self: flex-start; }

    /* ==================== DoubleBlock 双块 ==================== */
    .dr-doubleblock { display: flex; gap: 10px; margin: 10px 16px 0; }
    .dr-db-item {
      flex: 1; border-radius: 12px; padding: 14px;
      display: flex; align-items: center; gap: 10px;
      color: #fff; cursor: pointer; min-height: 80px;
      box-shadow: 0 2px 8px rgba(0,0,0,0.08);
    }
    .dr-db-item:active { transform: scale(0.98); }
    .dr-db-icon { opacity: 0.9; }
    .dr-db-body { flex: 1; min-width: 0; }
    .dr-db-title { font-size: 14px; font-weight: 700; }
    .dr-db-points { font-size: 12px; margin-top: 4px; opacity: 0.9; display: flex; align-items: center; gap: 3px; }
    .dr-db-heart { display: inline; }

    /* ===== CompTitle showMore ===== */
    .dr-title-more {
      display: inline-flex; align-items: center; gap: 2px;
      font-size: 12px; color: #9CA3AF; font-weight: 400;
    }

    /* ===== CompCoupon horizontal —— 积分商城横排券卡 ===== */
    .dr-coupon-horizontal {
      display: flex; gap: 12px; padding: 0 14px;
    }
    .dr-coupon-h-card {
      flex: 1; min-width: 0;
      background: linear-gradient(135deg, #FFF7ED 0%, #FED7AA 100%);
      border-radius: 12px;
      padding: 14px 14px 14px 0;
      display: flex; align-items: center; gap: 12px;
      cursor: pointer; position: relative; overflow: hidden;
      box-shadow: 0 2px 8px rgba(251, 146, 60, 0.15);
      border: 1px solid rgba(251, 146, 60, 0.25);
      transition: transform 0.2s;
    }
    .dr-coupon-h-card:active { transform: scale(0.97); }
    .dr-coupon-h-value {
      width: 76px; flex-shrink: 0;
      font-size: 28px; font-weight: 900;
      color: #EA580C; text-align: center;
      border-right: 1px dashed #FDBA74;
      padding-right: 12px;
      font-family: 'DIN Alternate', 'Oswald', sans-serif;
      line-height: 1;
    }
    .dr-coupon-h-body { flex: 1; min-width: 0; padding-left: 2px; }
    .dr-coupon-h-name {
      font-size: 13px; font-weight: 700; color: #7C2D12;
      white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
    }
    .dr-coupon-h-thr { font-size: 11px; color: #C2410C; margin-top: 2px; }
    .dr-coupon-h-expire { font-size: 10px; color: #FB923C; margin-top: 2px; }

    .dr-empty-tip { padding: 30px; text-align: center; color: #9CA3AF; font-size: 13px; }

    .dr-coupon-h-btn {
      flex-shrink: 0;
      background: linear-gradient(135deg, #F97316, #EA580C);
      color: #fff; font-size: 12px; font-weight: 700;
      border: none; border-radius: 14px; padding: 5px 12px;
      box-shadow: 0 2px 6px rgba(249, 115, 22, 0.3);
    }
    .dr-coupon-h-btn.is-use {
      background: linear-gradient(135deg, #10B981, #059669);
      box-shadow: 0 2px 6px rgba(16, 185, 129, 0.3);
    }
    .dr-coupon-expire { font-size: 10px; color: #9CA3AF; margin-top: 2px; }

    /* ===== GoodsWaterfall priceUnit + stock ===== */
    .dr-waterfall-price .dr-waterfall-unit {
      font-size: 11px; margin-right: 1px; font-weight: 500;
    }
    .dr-waterfall-stock {
      font-size: 11px; color: #9CA3AF; margin-top: 2px;
    }

    /* ===== CompPointsHeader —— 积分大卡 ===== */
    .dr-points-header {
      position: relative;
      margin: 0 14px 12px;
      padding: 20px 18px 22px;
      border-radius: 16px;
      overflow: hidden;
      cursor: pointer;
      box-shadow: 0 4px 16px rgba(5, 150, 105, 0.25);
      transition: transform 0.2s;
      min-height: 130px;
    }
    .dr-points-header:active { transform: scale(0.98); }
    .dr-points-coin-decor {
      position: absolute;
      top: -30px;
      right: -20px;
      opacity: 0.55;
      pointer-events: none;
      animation: pointsCoinFloat 6s ease-in-out infinite;
    }
    .dr-points-coin-decor-small {
      position: absolute;
      bottom: -10px;
      right: 60px;
      opacity: 0.35;
      pointer-events: none;
      animation: pointsCoinFloat 8s ease-in-out infinite reverse;
    }
    @keyframes pointsCoinFloat {
      0%, 100% { transform: translateY(0) rotate(0deg); }
      50% { transform: translateY(-6px) rotate(5deg); }
    }
    .dr-points-body { position: relative; z-index: 2; }
    .dr-points-label {
      font-size: 13px;
      color: rgba(255, 255, 255, 0.85);
      letter-spacing: 1px;
      margin-bottom: 4px;
    }
    .dr-points-number {
      font-size: 38px;
      font-weight: 900;
      color: #fff;
      letter-spacing: 1px;
      text-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
      font-family: 'DIN Alternate', 'Oswald', sans-serif;
      line-height: 1.1;
    }
    .dr-points-detail {
      display: inline-flex;
      align-items: center;
      gap: 2px;
      margin-top: 8px;
      font-size: 12px;
      color: rgba(255, 255, 255, 0.7);
    }

    /* ==================== Banner 遮罩 ==================== */
    .dr-banner-mask {
      position: absolute; inset: 0;
      background: linear-gradient(135deg, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.25) 50%, rgba(0,0,0,0.45) 100%);
      border-radius: 12px;
      pointer-events: none;
    }

    /* ===== 天街风：品牌目录 brandDirectory ===== */
    .dr-brand-dir { padding: 0 2px; }
    .dr-bd-tabs2 { display: flex; gap: 14px; overflow-x: auto; margin-bottom: 10px; scrollbar-width: none; align-items: baseline; }
    .dr-bd-tabs2::-webkit-scrollbar { display: none; }
    .dr-bd-tab2 { flex-shrink: 0; font-size: 15px; color: #94a3b8; cursor: pointer; transition: all .15s; white-space: nowrap; }
    .dr-bd-tab2.on { font-size: 17px; font-weight: 800; color: #0f172a; }
    .dr-bd-floorrow { gap: 8px; margin-bottom: 10px; }
    .dr-bd-pill { flex-shrink: 0; font-size: 11px; color: #475569; background: #f1f5f9; border-radius: 999px; padding: 5px 14px; cursor: pointer; transition: all .15s; }
    .dr-bd-pill.on { background: #fff7ed; color: #ea580c; font-weight: 600; box-shadow: inset 0 0 0 1px #fdba74; }
    .dr-bd-empty { text-align: center; font-size: 12px; color: #94a3b8; padding: 24px 0; }
    .dr-bd-grid2 { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
    .dr-bd-card2 { background: #fff; border-radius: 12px; overflow: hidden; cursor: pointer; transition: transform .12s; box-shadow: 0 1px 4px rgba(15,23,42,.06); }
    .dr-bd-card2:active { transform: scale(.97); }
    .dr-bd-cover { position: relative; height: 64px; display: flex; align-items: center; justify-content: center; }
    .dr-bd-cover-word { font-size: 24px; font-weight: 800; }
    .dr-bd-cover-floor { position: absolute; right: 6px; bottom: 6px; font-size: 10px; font-weight: 700; color: #0f172a; background: rgba(255,255,255,.92); border-radius: 4px; padding: 1px 6px; }
    .dr-bd-body { padding: 8px 10px 10px; }
    .dr-bd-bname { font-size: 13px; font-weight: 700; color: #0f172a; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .dr-bd-hot { display: inline-block; margin-left: 4px; font-size: 9px; color: #fff; background: linear-gradient(135deg, #ef4444, #f97316); border-radius: 3px; padding: 0 3px; vertical-align: middle; }
    .dr-bd-btags { display: flex; gap: 5px; margin-top: 4px; align-items: center; flex-wrap: wrap; }
    .dr-bd-tag { font-size: 10px; font-weight: 600; }
    .dr-bd-tag2 { font-size: 10px; color: #64748b; background: #f1f5f9; border-radius: 999px; padding: 1px 6px; }
    .dr-bd-rating { font-size: 10px; color: #f59e0b; font-weight: 600; margin-left: auto; }
    .dr-bd-more2 { margin: 12px auto 0; width: 60%; text-align: center; font-size: 12px; color: #475569; background: #fff; border: 1px solid #e2e8f0; border-radius: 999px; padding: 8px 0; cursor: pointer; }
    .dr-bd-more2:active { background: #f8fafc; }

    /* ===== 天街风：10宫格 nav-mall ===== */
    .dr-nav-mall { margin: 0 12px; background: #fff; border-radius: 16px; padding: 14px 6px 8px; box-shadow: 0 1px 4px rgba(15,23,42,.05); }
    .dr-nav-mall-grid { display: grid; grid-template-columns: repeat(5, 1fr); row-gap: 14px; }
    .dr-nav-mall-item { display: flex; flex-direction: column; align-items: center; gap: 5px; cursor: pointer; }
    .dr-nav-mall-item:active { opacity: .7; }
    .dr-nav-mall-name { font-size: 11px; color: #334155; }

    /* ===== 天街风：hero 大字 KV ===== */
    .dr-banner-hero2 { position: relative; margin: 0 12px; border-radius: 0; overflow: hidden; background: linear-gradient(180deg, #fafbfc 0%, #f1f3f5 100%); display: flex; flex-direction: column; align-items: center; justify-content: flex-start; padding-top: 26px; cursor: pointer; }
    .dr-hero2-photo { width: calc(100% - 24px); flex: 1; margin: 14px 12px 0; border-radius: 14px 14px 0 0; background-size: cover; background-position: center 20%; box-shadow: 0 4px 16px rgba(15,23,42,.10); }
    .dr-hero2-title { position: relative; font-size: 30px; font-weight: 900; color: #0f172a; letter-spacing: 3px; line-height: 1.2; }
    .dr-hero2-subtitle { position: relative; font-size: 13px; color: #475569; letter-spacing: 2px; margin-top: 8px; font-weight: 500; }
    .dr-hero2-dots { position: absolute; bottom: 10px; display: flex; gap: 5px; }
    .dr-hero2-dot { width: 5px; height: 5px; border-radius: 50%; background: #cbd5e1; }
    .dr-hero2-dot.on { width: 14px; border-radius: 3px; background: #0f172a; }
    .dr-hero2-strip { display: flex; gap: 8px; justify-content: center; margin-top: 14px; position: relative; }
    .dr-hero2-strip-img { width: 56px; height: 70px; object-fit: cover; border-radius: 10px; box-shadow: 0 2px 8px rgba(15,23,42,.12); background: #e2e8f0; }

    /* ===== 天街风：日历风月活动预告 + 新店图片卡 ===== */
    .dr-lirc-cal { display: flex; gap: 10px; margin: 0 12px; }
    .dr-cal-card { flex: 1.15; background: linear-gradient(170deg, #eaf2fe 0%, #dbe9fd 100%); border-radius: 14px; padding: 14px 14px 12px; cursor: pointer; display: flex; flex-direction: column; }
    .dr-cal-card:active { opacity: .9; }
    .dr-cal-year { font-size: 11px; color: #64748b; letter-spacing: 2px; }
    .dr-cal-month { font-size: 34px; font-weight: 900; color: #0f172a; line-height: 1.05; margin-bottom: 10px; }
    .dr-cal-entries { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; margin-bottom: 10px; }
    .dr-cal-entry { display: flex; gap: 6px; background: rgba(255,255,255,.85); border-radius: 8px; padding: 6px 8px; align-items: center; }
    .dr-cal-entry-dot { width: 4px; height: 4px; border-radius: 50%; background: #ef4444; flex-shrink: 0; }
    .dr-cal-entry-t { font-size: 11px; color: #0f172a; font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .dr-cal-entry-s { font-size: 9px; color: #94a3b8; margin-top: 1px; }
    .dr-cal-foot { margin-top: auto; }
    .dr-cal-title { font-size: 14px; font-weight: 800; color: #0f172a; }
    .dr-cal-sub { font-size: 10px; color: #64748b; margin-top: 2px; }
    .dr-cal-right { flex: 1; display: flex; flex-direction: column; gap: 10px; }
    .dr-cal-shop { flex: 1; border-radius: 14px; overflow: hidden; position: relative; cursor: pointer; min-height: 78px; display: flex; flex-direction: column; justify-content: flex-end; padding: 10px; box-sizing: border-box; }
    .dr-cal-shop:active { opacity: .9; }
    .dr-cal-shop-img { position: absolute; inset: 0; background-size: cover; background-position: center; }
    .dr-cal-shop-badge { position: absolute; top: 8px; right: 8px; font-size: 9px; color: #fff; background: rgba(15,23,42,.55); border-radius: 999px; padding: 2px 8px; z-index: 1; }
    .dr-cal-shop-name { position: relative; font-size: 14px; font-weight: 800; color: #fff; text-shadow: 0 1px 4px rgba(0,0,0,.4); }
    .dr-cal-shop-tag { position: relative; font-size: 10px; color: rgba(255,255,255,.85); margin-top: 3px; }

    /* ===== 天街风：热门推荐大图卡 recommendCards ===== */
    .dr-rec-cards { margin: 0 12px; }
    .dr-rc-tabs { display: flex; gap: 14px; margin-bottom: 10px; align-items: baseline; }
    .dr-rc-tab { font-size: 15px; color: #94a3b8; cursor: pointer; white-space: nowrap; }
    .dr-rc-tab.on { font-size: 17px; font-weight: 800; color: #0f172a; }
    .dr-rc-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
    .dr-rc-card { border-radius: 14px; padding: 14px 12px 12px; min-height: 110px; display: flex; flex-direction: column; cursor: pointer; position: relative; overflow: hidden; }
    .dr-rc-card:active { opacity: .92; }
    .dr-rc-badge { align-self: flex-start; font-size: 9px; color: rgba(255,255,255,.9); border: 1px solid rgba(255,255,255,.4); border-radius: 999px; padding: 1px 8px; margin-bottom: 8px; }
    .dr-rc-title { font-size: 15px; font-weight: 800; color: #fff; line-height: 1.3; }
    .dr-rc-sub { font-size: 10px; color: rgba(255,255,255,.75); margin-top: 4px; }
    .dr-rc-price-row { margin-top: auto; display: flex; align-items: center; justify-content: space-between; padding-top: 10px; }
    .dr-rc-price { font-size: 22px; font-weight: 900; color: #fff; }
    .dr-rc-price small { font-size: 11px; font-weight: 500; margin-left: 1px; }
    .dr-rc-btn { font-size: 10px; color: #0f172a; background: #fbbf24; border-radius: 999px; padding: 4px 10px; font-weight: 700; }
    .dr-rc-card-img { position: absolute; bottom: 0; right: 0; width: 96px; height: 72px; object-fit: cover; border-radius: 10px 0 14px 0; opacity: .95; }
    .dr-rc-card-img-wide { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; opacity: .85; }

    /* ===== 商业体选择弹层（locationBar） ===== */
    .dr-complex-picker { padding-top: 4px; }
    .dr-cp-title { font-size: 16px; font-weight: 800; color: #0f172a; text-align: center; margin-bottom: 12px; }
    .dr-cp-item {
      display: flex; align-items: center; justify-content: space-between;
      background: #f8fafc; border: 1px solid #f1f5f9; border-radius: 12px;
      padding: 12px 14px; margin-bottom: 8px; cursor: pointer; transition: all .15s;
    }
    .dr-cp-item:active { transform: scale(.98); }
    .dr-cp-item.on { background: #eef2ff; border-color: #c7d2fe; }
    .dr-cp-info { min-width: 0; }
    .dr-cp-name { font-size: 15px; font-weight: 700; color: #0f172a; }
    .dr-cp-item.on .dr-cp-name { color: #6366f1; }
    .dr-cp-sub { font-size: 11px; color: #94a3b8; margin-top: 2px; }

`})}function FS({p:e}){const t=(e==null?void 0:e.items)||[{name:"门店导航",icon:"MapPin"},{name:"商户列表",icon:"Store"},{name:"停车缴费",icon:"ParkingCircle"},{name:"楼层导览",icon:"Building2"}],n=(e==null?void 0:e.columns)||4;return s.jsx("div",{className:"dr-store-guide",style:{padding:"12px",marginTop:(e==null?void 0:e.marginTop)??0,marginBottom:(e==null?void 0:e.marginBottom)??0,display:"grid",gridTemplateColumns:`repeat(${n}, 1fr)`,gap:"8px"},children:t.map((r,i)=>{const a=Ot[r.icon]||rn;return s.jsxs("div",{className:"dr-sg-item",onClick:()=>T.show(r.name),style:{display:"flex",flexDirection:"column",alignItems:"center",padding:"12px 4px",background:"#fff",borderRadius:"10px",boxShadow:"0 1px 3px rgba(0,0,0,0.06)",cursor:"pointer"},children:[s.jsx("span",{style:{color:"#6366f1"},children:s.jsx(a,{size:22})}),s.jsx("span",{style:{fontSize:"12px",color:"#334155",marginTop:"6px"},children:r.name})]},i)})})}const Sm=["#6366f1","#f59e0b","#10b981","#ef4444","#8b5cf6","#06b6d4","#f97316","#ec4899"];function BS(){const e=[];try{let t=function(i,a){var o;for(const l of i||[])l.type==="floor"?t(l.children||[],l.label||l.floorNo||""):l.type==="store"?e.push({id:l.code||l.id,name:(l.label||"").replace(/^[^-]+-/,""),biz:l.businessType||"其他",floor:a,tags:l.tags||[],rating:l.rating,hot:l.isHot===!0}):(o=l.children)!=null&&o.length&&t(l.children,a)};const n=localStorage.getItem("hw_org_tree_v1");if(!n)return e;const r=JSON.parse(n);Array.isArray(r)&&t(r,"")}catch{}return e}function VS({p:e}){const t=_.useMemo(()=>{var h;return(h=e==null?void 0:e.items)!=null&&h.length?e.items.map((w,g)=>({id:w.id||"bi-"+g,name:w.name||"",biz:w.biz||"其他",floor:w.floor||"",tags:w.tags||[],rating:w.rating,hot:w.hot===!0,image:w.image||""})):BS()},[]),[n,r]=_.useState(""),[i,a]=_.useState(""),o=_.useMemo(()=>{var w;if((w=e==null?void 0:e.bizTabs)!=null&&w.length)return e.bizTabs.map(g=>({name:g.name??"",label:g.label??g.name??""}));const h=new Map;return t.forEach(g=>h.set(g.biz,(h.get(g.biz)||0)+1)),[{name:"",label:`全部(${t.length})`},...[...h.entries()].sort((g,y)=>y[1]-g[1]).map(([g,y])=>({name:g,label:`${g}(${y})`}))]},[t,e]),l=_.useMemo(()=>{var g;return(g=e==null?void 0:e.floorTabs)!=null&&g.length?e.floorTabs:["",...[...new Set(t.map(y=>y.floor).filter(Boolean))].sort((y,b)=>(parseInt(y.replace(/\D/g,""),10)||999)-(parseInt(b.replace(/\D/g,""),10)||999))]},[t,e]),d=t.filter(h=>(!n||h.biz===n)&&(!i||h.floor===i)),c=Number((e==null?void 0:e.count)??8),u=d.slice(0,c),p=d.length>c;return s.jsxs("div",{className:"dr-brand-dir",style:{marginTop:(e==null?void 0:e.marginTop)??8,marginBottom:(e==null?void 0:e.marginBottom)??8},children:[s.jsx("div",{className:"dr-bd-tabs2",children:o.map(h=>s.jsx("span",{className:`dr-bd-tab2 ${n===h.name?"on":""}`,onClick:()=>r(h.name),children:h.label},h.name))}),s.jsx("div",{className:"dr-bd-tabs2 dr-bd-floorrow",children:l.map(h=>s.jsx("span",{className:`dr-bd-pill ${i===h?"on":""}`,onClick:()=>a(h),children:h===""?"全部楼层":h},h))}),u.length===0?s.jsx("div",{className:"dr-bd-empty",children:"暂无匹配商户"}):s.jsx("div",{className:"dr-bd-grid2",children:u.map((h,w)=>{const g=Sm[w%Sm.length];return s.jsxs("div",{className:"dr-bd-card2",onClick:()=>X("route","/shop-detail",h.name),children:[s.jsxs("div",{className:"dr-bd-cover",style:h.image?{background:`url(${h.image}) center/cover`}:{background:`linear-gradient(135deg, ${g}22, ${g}55)`},children:[!h.image&&s.jsx("span",{className:"dr-bd-cover-word",style:{color:g},children:h.name.slice(0,1)}),h.floor&&s.jsx("span",{className:"dr-bd-cover-floor",children:h.floor})]}),s.jsxs("div",{className:"dr-bd-body",children:[s.jsxs("div",{className:"dr-bd-bname",children:[h.name,h.hot&&s.jsx("span",{className:"dr-bd-hot",children:"热"})]}),s.jsxs("div",{className:"dr-bd-btags",children:[s.jsx("span",{className:"dr-bd-tag",style:{color:g},children:h.biz}),h.tags.slice(0,1).map(y=>s.jsx("span",{className:"dr-bd-tag2",children:y},y)),h.rating&&s.jsxs("span",{className:"dr-bd-rating",children:["★",h.rating]})]})]})]},h.id+w)})}),p&&s.jsx("div",{className:"dr-bd-more2",onClick:()=>X("route","/community","全部品牌"),children:"查看全部品牌"})]})}function US({p:e}){const t=e.tabs||[{label:"热门推荐"},{label:"品牌优惠"},{label:"会员福利"}],n=e.cards||[{title:"参与活动赢新机",sub:"龙光小米之家已开启预约",badge:"Xiaomi 15 系列",price:"36.6",priceLabel:"元",btnText:"立即抢购",bgColor:"#111827",linkValue:"/coupon-center"},{title:"中秋节月饼礼盒券",badge:"新客专享",price:"36.6",priceLabel:"元",btnText:"马上兑换",bgColor:"#7c2d12",linkValue:"/points"}],[r,i]=_.useState(0);return s.jsxs("div",{className:"dr-rec-cards",style:{marginTop:(e==null?void 0:e.marginTop)??8,marginBottom:(e==null?void 0:e.marginBottom)??0},children:[s.jsx("div",{className:"dr-rc-tabs",children:t.map((a,o)=>s.jsx("span",{className:`dr-rc-tab ${r===o?"on":""}`,onClick:()=>{i(o),a.linkValue&&X("route",a.linkValue,a.label)},children:a.label},o))}),s.jsx("div",{className:"dr-rc-grid",children:n.map((a,o)=>s.jsxs("div",{className:"dr-rc-card",style:{background:a.bgColor||"#111827"},onClick:()=>X("route",a.linkValue||"/coupon-center",a.title),children:[a.image&&s.jsx("img",{src:a.image,className:"dr-rc-card-img",alt:"",loading:"lazy"}),a.badge&&s.jsx("span",{className:"dr-rc-badge",children:a.badge}),s.jsx("div",{className:"dr-rc-title",children:a.title}),a.sub&&s.jsx("div",{className:"dr-rc-sub",children:a.sub}),a.price&&s.jsxs("div",{className:"dr-rc-price-row",children:[s.jsxs("span",{className:"dr-rc-price",children:[a.price,s.jsx("small",{children:a.priceLabel||"元"})]}),s.jsx("span",{className:"dr-rc-btn",children:a.btnText||"立即抢购"})]})]},o))})]})}function HS(){const[e,t]=x.useState([]);return x.useEffect(()=>{const n=()=>{const a=da("mall",vv()||void 0);t((a==null?void 0:a.components)||[])};n();const r=a=>{(a.key==="hw_miniapp_pages_v2"||a.key==="hw_current_complex")&&n()},i=()=>n();return window.addEventListener("storage",r),window.addEventListener("hw_complex_change",i),()=>{window.removeEventListener("storage",r),window.removeEventListener("hw_complex_change",i)}},[]),s.jsxs("div",{className:"page home-page",children:[s.jsx(ua,{components:e,pageType:"mall"}),s.jsx(Tl,{}),s.jsx("style",{children:`
        .home-page { padding-bottom: 0; }
      `})]})}const qS="point_mall_decorations";function WS(){const e=ee(),[t,n]=x.useState([]);return x.useEffect(()=>{const r=()=>{const a=da("pointMall");n((a==null?void 0:a.components)||[])};r();const i=a=>{a.key===qS&&r()};return window.addEventListener("storage",i),()=>window.removeEventListener("storage",i)},[]),s.jsxs("div",{className:"page points-page",children:[s.jsxs("div",{className:"points-shell",children:[s.jsx("button",{className:"points-back",onClick:()=>e(-1),"aria-label":"返回",children:s.jsx(ue,{size:22})}),s.jsx("div",{className:"points-shell-title",children:"积分商城"}),s.jsx("div",{className:"points-shell-spacer"})]}),s.jsx(ua,{components:t,pageType:"pointMall"}),s.jsx(Tl,{}),s.jsx("style",{children:`
        .points-page { padding-top: 0; padding-bottom: 0; }
        .points-shell {
          display: flex; align-items: center;
          height: 44px; padding: 0 12px;
          background: #fff;
          border-bottom: 1px solid #F1F5F9;
          position: sticky; top: 0; z-index: 10;
        }
        .points-back {
          width: 32px; height: 32px; border: none; background: transparent;
          display: flex; align-items: center; justify-content: center;
          color: #334155; cursor: pointer; border-radius: 50%;
        }
        .points-back:active { background: #F1F5F9; }
        .points-shell-title {
          flex: 1; text-align: center;
          font-size: 16px; font-weight: 700; color: #0F172A;
          letter-spacing: 0.5px;
        }
        .points-shell-spacer { width: 32px; }
      `})]})}const Go=[{id:"C-MID-001",name:"中秋团圆满减券",type:"fullcut",value:30,minSpend:299,expireDate:"2026-09-30",remaining:856,total:1e3,claimed:!1,brandColor:"#dc2626",subtitle:"花好月圆·满299立减30"},{id:"C-MID-002",name:"月饼礼盒抵扣券",type:"cash",value:50,minSpend:0,expireDate:"2026-09-30",remaining:120,total:500,claimed:!1,brandColor:"#f59e0b",subtitle:"¥50 抵扣任意月饼礼盒"},{id:"C-MID-003",name:"中秋停车免费券",type:"parking",value:400,minSpend:0,expireDate:"2026-10-07",remaining:234,total:300,claimed:!1,brandColor:"#2563eb",subtitle:"中秋假期·4小时免费停车"}],GS=[{id:"A-MID-001",title:"中秋月圆·扫码领券",date:"2026-09-15 至 2026-09-30",time:"09:00 - 22:00",location:"洋湖水街·全部门店",joined:268,limit:1e3,signed:!1,reward:100,subtitle:"防转发·每人限领1张",icon:"🎯"},{id:"A-MID-002",title:"玉兔奔月·会员码专属",date:"2026-09-15 至 2026-10-15",time:"全天开放",location:"全部门店·会员码核销",joined:89,limit:500,signed:!1,reward:200,subtitle:"老带新·新老会员各得¥20券",icon:"🐰"}],KS=[{key:"unused",label:"未使用"},{key:"used",label:"已使用"},{key:"expired",label:"已过期"}];function YS(e){return e.type==="parking"?`${e.value}分钟`:e.type==="goods"?"兑换券":`¥${e.value}`}function QS(e){return e.type==="parking"?"停车":e.type==="goods"?"":"元"}function XS(){const[e,t]=x.useState([]),[n,r]=x.useState("unused");x.useEffect(()=>{U.get("/capp/coupons").then(o=>{const l=o||[];if(l.length===0){const d=localStorage.getItem("mid_autumn_my_coupons_seed")==="1"?JSON.parse(localStorage.getItem("mid_autumn_my_coupons")||"[]"):Go.map(c=>({id:Number(c.id.replace("C-MID-","")),name:c.name,type:c.type,value:c.value,minSpend:c.minSpend,expireDate:c.expireDate,status:"unused"}));t(d),localStorage.setItem("mid_autumn_my_coupons_seed","1"),localStorage.setItem("mid_autumn_my_coupons",JSON.stringify(d))}else t(l)}).catch(()=>{const o=Go.map(l=>({id:Number(l.id.replace("C-MID-","")),name:l.name,type:l.type,value:l.value,minSpend:l.minSpend,expireDate:l.expireDate,status:"unused"}));t(o)})},[]);const i=x.useMemo(()=>({unused:e.filter(o=>o.status==="unused").length,used:e.filter(o=>o.status==="used").length,expired:e.filter(o=>o.status==="expired").length}),[e]),a=e.filter(o=>o.status===n);return s.jsxs("div",{className:"page coupons-page",children:[s.jsxs("header",{className:"coupons-header",children:[s.jsx("div",{className:"coupons-header-glow"}),s.jsxs("div",{className:"coupons-header-title",children:[s.jsx(Ae,{size:22}),s.jsx("span",{children:"我的卡券"})]}),s.jsx("p",{className:"coupons-header-sub",children:"尊享权益 · 一券在手"})]}),s.jsx("div",{className:"coupons-tabs",children:KS.map(o=>s.jsxs("button",{className:`coupons-tab ${n===o.key?"active":""}`,onClick:()=>r(o.key),children:[o.label,s.jsx("span",{className:"coupons-tab-count",children:i[o.key]})]},o.key))}),s.jsx("div",{className:"coupons-list",children:a.length?a.map(o=>s.jsxs("div",{className:`coupon-card coupon--${o.status}`,children:[s.jsxs("div",{className:"coupon-left",children:[s.jsx(ws,{size:14,className:"coupon-left-icon"}),s.jsx("span",{className:"coupon-value",children:YS(o)}),s.jsx("span",{className:"coupon-unit",children:QS(o)})]}),s.jsx("div",{className:"coupon-notch coupon-notch-top"}),s.jsx("div",{className:"coupon-notch coupon-notch-bottom"}),s.jsx("div",{className:"coupon-divider"}),s.jsxs("div",{className:"coupon-right",children:[s.jsx("p",{className:"coupon-name",children:o.name}),s.jsx("p",{className:"coupon-cond",children:o.minSpend>0?`满${o.minSpend}元可用`:"无门槛使用"}),s.jsxs("p",{className:"coupon-expire",children:["有效期至 ",o.expireDate]}),o.status==="unused"?s.jsxs("button",{className:"coupon-use-btn",onClick:()=>T.show({content:"去使用·敬请期待"}),children:["立即使用 ",s.jsx(Ce,{size:13})]}):s.jsx("span",{className:"coupon-stamp",children:o.status==="used"?"已使用":"已过期"})]})]},o.id)):s.jsxs("div",{className:"empty-state",children:[s.jsx(Ae,{size:36,color:"var(--ink-4)"}),s.jsx("span",{className:"empty-text",children:"暂无卡券"})]})})]})}function JS(){const[e,t]=x.useState([]),n=12580;return x.useEffect(()=>{const r=()=>{const a=da("pointMall");t((a==null?void 0:a.components)||[])};r();const i=a=>{a.key==="point_mall_decorations"&&r()};return window.addEventListener("storage",i),()=>window.removeEventListener("storage",i)},[]),s.jsxs("div",{className:"page page--no-tab mall-page",children:[s.jsxs("div",{className:"mall-balance",children:[s.jsxs("div",{className:"mall-balance-left",children:[s.jsx("span",{className:"mall-balance-icon",children:s.jsx(ne,{size:18})}),s.jsxs("div",{children:[s.jsx("p",{className:"mall-balance-label",children:"可用积分"}),s.jsx("p",{className:"mall-balance-value",children:n.toLocaleString()})]})]}),s.jsxs("button",{className:"mall-balance-more",onClick:()=>alert("赚积分·敬请期待"),children:["赚积分 ",s.jsx(Ce,{size:13})]})]}),s.jsx(ua,{components:e,pageType:"pointMall"}),s.jsx(Tl,{}),s.jsx("style",{children:`
        .mall-page { padding-bottom: 0; }
        .mall-balance {
          margin: 14px;
          padding: 14px 16px;
          border-radius: 14px;
          background: linear-gradient(135deg, #fbbf24 0%, #f59e0b 60%, #d97706 100%);
          color: #fff;
          display: flex;
          align-items: center;
          justify-content: space-between;
          box-shadow: 0 4px 16px rgba(245,158,11,.3);
        }
        .mall-balance-left {
          display: flex; align-items: center; gap: 12px;
        }
        .mall-balance-icon {
          width: 40px; height: 40px;
          border-radius: 10px;
          background: rgba(255,255,255,.25);
          display: flex; align-items: center; justify-content: center;
        }
        .mall-balance-label { font-size: 12px; opacity: .9; }
        .mall-balance-value {
          font-size: 24px; font-weight: 700;
          font-family: 'SF Mono', Consolas, monospace;
          letter-spacing: 1px;
        }
        .mall-balance-more {
          font-size: 12px;
          background: rgba(255,255,255,.2);
          color: #fff;
          border: none;
          border-radius: 20px;
          padding: 6px 12px;
          display: flex; align-items: center;
          cursor: pointer;
        }
      `})]})}function ZS(){var o;const e=ee(),[t,n]=x.useState(null),[r,i]=x.useState(null);x.useEffect(()=>{try{const l=Ro();if(l){const d=[{code:"b1",name:"生日礼券",type:"coupon",icon:"Gift",value:"每年1张",rule:"生日当天自动发放"},{code:"b2",name:"专属折扣",type:"discount",icon:"Percent",value:"全场9折",rule:"钻石会员专享"},{code:"b3",name:"停车减免",type:"service",icon:"Car",value:"每月3次",rule:"每次减免5元"},{code:"b4",name:"积分加速",type:"point",icon:"Coins",value:"2倍积分",rule:"会员日全场加速"},{code:"b5",name:"优先服务",type:"service",icon:"ShieldCheck",value:"专属客服",rule:"7×24小时绿色通道"}],c=l.totalGrowth||1e4,u=Math.min(100,Math.round((l.growthValue||0)/c*100)),p={id:l.id||888,name:l.name||"尊贵会员",phone:l.phone||"188****8887",avatar:"",level:l.level||"D",levelName:l.levelName||"钻石会员",levelThemeColor:"#1e3a8a",points:l.points??45892,balance:l.balance??1280.5,growthValue:l.growthValue??8860,totalGrowth:c,cardNo:l.cardNo||"VIP20241234",couponCount:12,orderCount:38,totalSpent:12886,benefits:d,nextLevel:"至尊会员",nextLevelPoints:c,progress:u};n(p)}}catch{}},[]),x.useEffect(()=>{try{const l=da("member");l&&l.components&&l.components.length&&i(l)}catch{}},[]);const a=async()=>{await h8.confirm({content:"确定要退出登录吗？"})&&(XN(),e("/login",{replace:!0}))};return s.jsx("div",{className:"page member-page",children:((o=r==null?void 0:r.components)==null?void 0:o.length)>0?s.jsx(ua,{components:r.components,pageType:"member",pageData:{...t||{},__actions:{logout:a}}}):s.jsx("div",{className:"dr-empty",children:s.jsxs("div",{className:"dr-empty-placeholder",children:[s.jsx("div",{className:"dr-empty-icon",children:"📋"}),s.jsx("div",{className:"dr-empty-text",children:"后台尚未装修此页面"}),s.jsx("div",{className:"dr-empty-hint",children:'请在 PC 后台 → 装修管理 中配置"我的"页面组件'})]})})})}const e_={GOLD:"金卡会员",SILVER:"银卡会员",DIAMOND:"钻石会员",NORMAL:"普通会员"};function t_(){var r;const[e,t]=x.useState(null);x.useEffect(()=>{U.get("/capp/parking").then(i=>t(i)).catch(i=>T.show({content:i.message,icon:"fail"}))},[]);const n=e==null?void 0:e.current;return s.jsxs("div",{className:"page page--no-tab parking-page",children:[s.jsxs("section",{className:"section parking-current",children:[s.jsx("div",{className:"parking-current-glow"}),s.jsxs("div",{className:"parking-current-top",children:[s.jsxs("span",{className:"parking-current-eyebrow",children:[s.jsx(So,{size:14})," 当前停车"]}),s.jsx("span",{className:"parking-plate",children:(n==null?void 0:n.plate)||"––"})]}),n?s.jsxs(s.Fragment,{children:[s.jsxs("div",{className:"parking-duration",children:[s.jsx(Pe,{size:16}),s.jsxs("div",{children:[s.jsx("p",{className:"parking-duration-val",children:n.duration}),s.jsxs("p",{className:"parking-duration-sub",children:["入场时间 ",n.inTime]})]})]}),s.jsxs("div",{className:"parking-fee",children:[s.jsxs("div",{className:"parking-fee-row",children:[s.jsxs("span",{children:[s.jsx(Ji,{size:14})," 应付费用"]}),s.jsxs("span",{children:["¥",n.fee]})]}),s.jsxs("div",{className:"parking-fee-row discount",children:[s.jsxs("span",{children:[s.jsx(Ex,{size:14})," 会员优惠"]}),s.jsxs("span",{children:["-¥",n.discount]})]}),s.jsxs("div",{className:"parking-fee-row total",children:[s.jsx("span",{children:"实付金额"}),s.jsxs("span",{className:"parking-fee-final",children:["¥",n.finalFee]})]})]}),s.jsxs("button",{className:"btn-primary parking-pay-btn",onClick:()=>T.show({content:"缴费·敬请期待"}),children:["立即缴费 ¥",n.finalFee]})]}):s.jsxs("div",{className:"parking-empty-inline",children:[s.jsx(Lt,{size:28,color:"rgba(255,255,255,0.5)"}),s.jsx("span",{children:"暂无在场车辆"})]})]}),e!=null&&e.benefit?s.jsxs("section",{className:"section card parking-benefit",children:[s.jsx("div",{className:"parking-benefit-icon",children:s.jsx(Se,{})}),s.jsxs("div",{className:"parking-benefit-info",children:[s.jsxs("p",{className:"parking-benefit-title",children:[e_[e.benefit.level]||"会员"," 停车权益"]}),s.jsxs("p",{className:"parking-benefit-desc",children:["每日免费停车 ",e.benefit.freeHours," 小时 · 消费 ",e.benefit.pointsRate," 元获 1 金币"]})]})]}):null,s.jsxs("section",{className:"section card parking-history",children:[s.jsx("div",{className:"section-head",style:{padding:"16px 16px 8px"},children:s.jsxs("div",{className:"section-title",children:[s.jsx("span",{className:"accent-bar"}),s.jsx(Pe,{size:17}),s.jsx("span",{children:"停车记录"})]})}),(r=e==null?void 0:e.records)!=null&&r.length?e.records.map(i=>s.jsxs("div",{className:"parking-record",children:[s.jsxs("div",{className:"parking-record-left",children:[s.jsx("span",{className:"parking-record-plate",children:i.plate}),s.jsxs("span",{className:"parking-record-time",children:[i.inTime," → ",i.outTime]}),s.jsxs("span",{className:"parking-record-dur",children:["停放 ",i.duration]})]}),s.jsxs("div",{className:"parking-record-right",children:[s.jsxs("span",{className:"parking-record-fee",children:["¥",i.fee]}),s.jsxs("span",{className:"parking-record-disc",children:["优惠 ¥",i.discount]})]}),s.jsx(Ce,{size:15,className:"parking-record-arrow"})]},i.id)):s.jsxs("div",{className:"empty-state",children:[s.jsx(So,{size:36,color:"var(--ink-4)"}),s.jsx("span",{className:"empty-text",children:"暂无停车记录"})]})]})]})}const n_={热门:"tag-danger",推荐:"tag-gold",亲子:"tag-info",网红:"tag-danger",便捷:"tag-ghost",新店:"tag-success"},_m=["linear-gradient(135deg, #1e3a8a, #0f172a)","linear-gradient(135deg, #0e7490, #164e63)","linear-gradient(135deg, #4338ca, #312e81)","linear-gradient(135deg, #0f766e, #134e4a)"],r_=[{id:1,name:"泓盈·洋湖公寓 · 湘菜小院",cuisine:"湘菜",floor:"2F",avgCost:88,tag:"热门",image:""},{id:2,name:"川味轩 · 麻辣鲜香",cuisine:"川菜",floor:"3F",avgCost:92,tag:"推荐",image:""},{id:3,name:"樱花日式料理",cuisine:"日料",floor:"4F",avgCost:168,tag:"网红",image:""},{id:4,name:"粤港茶餐厅",cuisine:"粤菜",floor:"1F",avgCost:68,tag:"亲子",image:""},{id:5,name:"海底捞火锅",cuisine:"火锅",floor:"3F",avgCost:128,tag:"热门",image:""},{id:6,name:"喜茶 · 咖啡茶饮",cuisine:"咖啡茶饮",floor:"1F",avgCost:22,tag:"便捷",image:""}];function s_(){const e=ee(),[t,n]=x.useState([]);x.useEffect(()=>{n(r_)},[]);function r(i){localStorage.setItem("shop_profile_current",JSON.stringify({name:i.name,phone:"0731-88888888",dialNumber:"073188888888",address:`泓盈·洋湖公寓 ${i.floor}`,businessHours:"10:00 - 22:00",avgCost:i.avgCost,status:"online",cuisines:[i.cuisine],logo:"",banner:"",story:"欢迎光临，期待您的到来！",dishes:[{id:"d1",name:"招牌推荐",price:Math.round(i.avgCost*.8),image:"",desc:"店长力荐"},{id:"d2",name:"人气菜品",price:Math.round(i.avgCost*.6),image:"",desc:"销量 TOP"}]})),e("/shop-detail",{state:{id:i.id}})}return s.jsxs("div",{className:"page page--no-tab restaurant-page",children:[s.jsxs("div",{className:"restaurant-intro",children:[s.jsx(_o,{size:18}),s.jsxs("span",{children:["甄选 ",t.length||"–"," 家品质餐厅，满足您的味蕾"]})]}),s.jsx("div",{className:"restaurant-list",children:t.length?t.map((i,a)=>s.jsxs("div",{className:"card restaurant-card",onClick:()=>r(i),role:"button",children:[s.jsxs("div",{className:"restaurant-cover",style:{background:_m[a%_m.length]},children:[s.jsx(_o,{size:28,color:"rgba(255,255,255,0.85)"}),i.tag?s.jsx("span",{className:`tag ${n_[i.tag]||"tag-gold"} restaurant-tag`,children:i.tag}):null]}),s.jsxs("div",{className:"restaurant-info",children:[s.jsxs("div",{className:"restaurant-info-top",children:[s.jsx("h3",{className:"restaurant-name",children:i.name}),s.jsxs("span",{className:"restaurant-cost",children:["¥",i.avgCost,"/人"]})]}),s.jsxs("div",{className:"restaurant-meta",children:[s.jsx("span",{className:"restaurant-cuisine",children:i.cuisine}),s.jsx("span",{className:"restaurant-dot"}),s.jsxs("span",{className:"restaurant-floor",children:[s.jsx(rn,{size:12})," ",i.floor]})]})]}),s.jsx("div",{className:"restaurant-arrow",children:s.jsx(Ce,{size:18})})]},i.id)):Array.from({length:4}).map((i,a)=>s.jsxs("div",{className:"card restaurant-card",children:[s.jsx("span",{className:"skeleton restaurant-cover"}),s.jsxs("div",{className:"restaurant-info",children:[s.jsx("span",{className:"skeleton",style:{width:"40%",height:16}}),s.jsx("span",{className:"skeleton",style:{width:"60%",height:12,marginTop:10}})]})]},a))}),s.jsx("style",{children:`
        .restaurant-card { cursor: pointer; transition: transform .15s; position: relative; }
        .restaurant-card:active { transform: scale(.98); }
        .restaurant-arrow { position: absolute; right: 14px; top: 50%; transform: translateY(-50%);
          color: #cbd5e1; pointer-events: none; }
      `})]})}const i_="shop_profile_current",a_="shop_coupons_current",o_="shop_activities_current";function l_(){const e=Date.now();return{name:"泓盈·洋湖公寓 · 湘菜小院",phone:"0731-88888888",dialNumber:"073188888888",address:"湖南省长沙市岳麓区岳麓大道 88 号泓盈·洋湖公寓 8 栋 2 层",businessHours:"10:00 - 22:00",avgCost:88,status:"online",cuisines:["湘菜","川菜"],logo:"",banner:"",story:"10 年湘味传承，主打地道家常湘菜，选用本地新鲜食材，明档厨房看得见的美味。",dishes:[{id:`d1-${e}`,name:"招牌剁椒鱼头",price:128,image:"",desc:"新鲜雄鱼头 + 手工剁椒，蒸 15 分钟"},{id:`d2-${e}`,name:"小炒黄牛肉",price:68,image:"",desc:"招牌下饭菜，嫩滑牛肉 + 小米椒"},{id:`d3-${e}`,name:"干锅花菜",price:38,image:"",desc:"家常干锅系列，微辣"}]}}function c_(){return[{id:"c1",title:"满 100 减 20",discount:"20",tag:"满减券"},{id:"c2",title:"新人到店礼",discount:"50",tag:"到店礼"}]}function d_(){return[{id:"a1",title:"周末全场 8 折",date:"每周六/日",status:"进行中"},{id:"a2",title:"生日月 7.5 折",date:"2026-02 整月",status:"进行中"}]}function Sc(e,t){try{const r=localStorage.getItem(e);if(r)return JSON.parse(r)}catch{}const n=t();return localStorage.setItem(e,JSON.stringify(n)),n}function u_(){const e=ee(),[t]=x.useState(()=>Sc(i_,l_)),[n]=x.useState(()=>Sc(a_,c_)),[r]=x.useState(()=>Sc(o_,d_)),i=t.status==="online",a=t.banner?t.banner:"linear-gradient(135deg, #1e3a8a 0%, #0f172a 100%)";return s.jsxs("div",{className:"page shop-detail",children:[s.jsx("button",{className:"sd-back",onClick:()=>e(-1),"aria-label":"返回",children:s.jsx(ue,{size:22})}),s.jsxs("div",{className:"sd-banner",style:t.banner?{backgroundImage:`url(${t.banner})`}:{background:a},children:[s.jsx("div",{className:"sd-banner-grad"}),s.jsx("div",{className:"sd-banner-content",children:s.jsxs("div",{className:"sd-banner-top",children:[t.logo?s.jsx("img",{className:"sd-logo",src:t.logo,alt:t.name}):s.jsx("div",{className:"sd-logo sd-logo-fallback",children:s.jsx(_o,{size:22})}),s.jsxs("div",{className:"sd-banner-meta",children:[s.jsx("h1",{className:"sd-shop-name",children:t.name}),s.jsxs("div",{className:"sd-banner-tags",children:[t.cuisines.map(o=>s.jsx("span",{className:"sd-cuisine-tag",children:o},o)),s.jsxs("span",{className:"sd-star",children:[s.jsx(yn,{size:11,fill:"currentColor"})," 人均 ¥",t.avgCost]})]})]})]})})]}),s.jsxs("div",{className:"sd-info-card",children:[s.jsxs("div",{className:"sd-info-row",children:[s.jsx("div",{className:"sd-info-icon",children:s.jsx(Pe,{size:16})}),s.jsxs("div",{className:"sd-info-text",children:[s.jsx("div",{className:"sd-info-label",children:"营业时间"}),s.jsx("div",{className:"sd-info-val",children:t.businessHours||"未设置"})]}),s.jsx("span",{className:`sd-status ${i?"online":"offline"}`,children:i?"● 营业中":"○ 休息中"})]}),s.jsxs("div",{className:"sd-info-row",children:[s.jsx("div",{className:"sd-info-icon",children:s.jsx(rn,{size:16})}),s.jsxs("div",{className:"sd-info-text",children:[s.jsx("div",{className:"sd-info-label",children:"门店地址"}),s.jsx("div",{className:"sd-info-val",children:t.address||"未设置"})]})]}),s.jsxs("a",{href:`tel:${t.dialNumber||t.phone||""}`,className:"sd-info-row sd-call",children:[s.jsx("div",{className:"sd-info-icon sd-icon-call",children:s.jsx(ls,{size:16})}),s.jsxs("div",{className:"sd-info-text",children:[s.jsx("div",{className:"sd-info-label",children:"联系电话"}),s.jsx("div",{className:"sd-info-val sd-call-val",children:t.phone||"未设置"})]}),s.jsxs("span",{className:"sd-call-btn",children:[s.jsx(ls,{size:14,fill:"currentColor"})," 一键拨号"]})]}),s.jsxs("div",{className:"sd-info-row sd-complaint",onClick:()=>e(`/complaint?merchant=${encodeURIComponent(t.name)}`),children:[s.jsx("div",{className:"sd-info-icon sd-icon-complaint",children:s.jsx(uh,{size:16})}),s.jsxs("div",{className:"sd-info-text",children:[s.jsx("div",{className:"sd-info-label",children:"投诉与反馈"}),s.jsx("div",{className:"sd-info-val",children:"对该商户有任何问题都可以告诉我们"})]}),s.jsxs("span",{className:"sd-call-btn sd-complaint-btn",children:[s.jsx(uh,{size:14})," 我要投诉"]})]})]}),t.story&&s.jsxs("div",{className:"sd-section",children:[s.jsxs("div",{className:"sd-section-head",children:[s.jsx(uw,{size:15})," 品牌故事"]}),s.jsx("div",{className:"sd-story",children:t.story})]}),t.dishes.length>0&&s.jsxs("div",{className:"sd-section",children:[s.jsxs("div",{className:"sd-section-head",children:[s.jsx(Nw,{size:15})," 推荐菜品（",t.dishes.length,"）"]}),s.jsx("div",{className:"sd-dishes-scroll",children:t.dishes.map(o=>s.jsxs("div",{className:"sd-dish-card",children:[s.jsx("div",{className:"sd-dish-img",children:o.image?s.jsx("img",{src:o.image,alt:o.name}):s.jsx(_o,{size:22})}),s.jsx("div",{className:"sd-dish-name",children:o.name||"未命名"}),o.desc&&s.jsx("div",{className:"sd-dish-desc",children:o.desc}),s.jsxs("div",{className:"sd-dish-price",children:["¥",o.price]})]},o.id))})]}),n.length>0&&s.jsxs("div",{className:"sd-section",children:[s.jsxs("div",{className:"sd-section-head",children:[s.jsx(Ae,{size:15})," 本店优惠券"]}),s.jsx("div",{className:"sd-coupons",children:n.map(o=>s.jsxs("div",{className:"sd-coupon",children:[s.jsxs("div",{className:"sd-coupon-left",children:[s.jsxs("div",{className:"sd-coupon-amt",children:[s.jsx("span",{children:"¥"}),o.discount]}),s.jsx("div",{className:"sd-coupon-tag",children:o.tag})]}),s.jsxs("div",{className:"sd-coupon-right",children:[s.jsx("div",{className:"sd-coupon-title",children:o.title}),s.jsx("div",{className:"sd-coupon-get",children:"去领取"})]})]},o.id))})]}),r.length>0&&s.jsxs("div",{className:"sd-section",children:[s.jsxs("div",{className:"sd-section-head",children:[s.jsx(wx,{size:15})," 本店活动"]}),s.jsx("div",{className:"sd-activities",children:r.map(o=>s.jsxs("div",{className:"sd-activity",children:[s.jsx("div",{className:"sd-activity-dot"}),s.jsxs("div",{className:"sd-activity-main",children:[s.jsx("div",{className:"sd-activity-title",children:o.title}),s.jsx("div",{className:"sd-activity-date",children:o.date})]}),s.jsx("span",{className:`sd-activity-badge ${o.status==="进行中"?"on":""}`,children:o.status})]},o.id))})]}),s.jsx("div",{className:"sd-safe"}),s.jsx("style",{children:`
        .shop-detail { min-height: 100vh; padding-bottom: 24px; background: #f8fafc; position: relative; }

        .sd-back { position: fixed; top: 12px; left: 12px; z-index: 20;
          width: 40px; height: 40px; border-radius: 50%; background: rgba(255,255,255,.9);
          backdrop-filter: blur(10px); border: none; display: flex; align-items: center; justify-content: center;
          box-shadow: 0 4px 12px rgba(0,0,0,.15); color: #0f172a; cursor: pointer; }

        /* Banner */
        .sd-banner { position: relative; width: 100%; height: 220px; background-size: cover; background-position: center; overflow: hidden; }
        .sd-banner-grad { position: absolute; inset: 0; background: linear-gradient(180deg, rgba(0,0,0,.1) 0%, rgba(0,0,0,.55) 100%); }
        .sd-banner-content { position: relative; z-index: 2; padding: 0 16px; display: flex; align-items: flex-end; height: 100%; }
        .sd-banner-top { display: flex; gap: 12px; align-items: flex-end; }
        .sd-logo { width: 56px; height: 56px; border-radius: 14px; object-fit: cover; flex-shrink: 0; background: #fff; box-shadow: 0 4px 12px rgba(0,0,0,.2); }
        .sd-logo-fallback { background: rgba(255,255,255,.2); color: #fff; display: flex; align-items: center; justify-content: center; }
        .sd-banner-meta { padding-bottom: 2px; }
        .sd-shop-name { font-size: 19px; font-weight: 700; color: #fff; margin: 0; text-shadow: 0 1px 4px rgba(0,0,0,.3); }
        .sd-banner-tags { display: flex; align-items: center; gap: 6px; margin-top: 6px; }
        .sd-cuisine-tag { padding: 2px 8px; background: rgba(255,255,255,.2); backdrop-filter: blur(6px);
          border-radius: 999px; font-size: 11px; font-weight: 500; color: #fff; }
        .sd-star { font-size: 11px; font-weight: 600; color: #fde68a; display: inline-flex; align-items: center; gap: 3px; }

        /* 信息卡 */
        .sd-info-card { margin: -18px 14px 16px; position: relative; z-index: 3;
          background: #fff; border-radius: 16px; padding: 4px 16px; box-shadow: 0 8px 24px rgba(15,23,42,.12); }
        .sd-info-row { display: flex; align-items: center; gap: 12px; padding: 14px 0; border-bottom: 1px solid #f1f5f9; text-decoration: none; color: inherit; }
        .sd-info-row:last-child { border-bottom: none; }
        .sd-info-row.sd-call { cursor: pointer; }
        .sd-info-row.sd-call:active { background: #f8fafc; border-radius: 10px; }
        .sd-info-row.sd-complaint { cursor: pointer; margin-top: 8px; }
        .sd-info-row.sd-complaint:active { background: #f8fafc; border-radius: 10px; }
        .sd-icon-complaint { color: #ea580c; }
        .sd-complaint-btn { display: inline-flex; align-items: center; gap: 4px; padding: 6px 12px; border-radius: 999px; background: #fff7ed; color: #ea580c; font-size: 12px; font-weight: 600; }
        .sd-info-icon { width: 32px; height: 32px; border-radius: 10px; background: #eff6ff; color: #1e3a8a;
          display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
        .sd-icon-call { background: #dcfce7; color: #16a34a; }
        .sd-info-text { flex: 1; min-width: 0; }
        .sd-info-label { font-size: 11px; color: #94a3b8; font-weight: 500; }
        .sd-info-val { font-size: 13px; font-weight: 600; color: #0f172a; margin-top: 2px; }
        .sd-call-val { color: #16a34a; }
        .sd-status { padding: 3px 10px; border-radius: 999px; font-size: 11px; font-weight: 600; }
        .sd-status.online { background: #dcfce7; color: #16a34a; }
        .sd-status.offline { background: #fef3c7; color: #d97706; }
        .sd-call-btn { display: inline-flex; align-items: center; gap: 4px; padding: 6px 12px;
          background: #16a34a; color: #fff; border-radius: 999px; font-size: 11px; font-weight: 600; flex-shrink: 0; }

        /* 通用 section */
        .sd-section { margin: 0 14px 16px; background: #fff; border-radius: 16px; padding: 16px; box-shadow: 0 2px 10px rgba(15,23,42,.05); }
        .sd-section-head { display: inline-flex; align-items: center; gap: 6px; font-size: 14px; font-weight: 700; color: #0f172a; margin-bottom: 12px; }
        .sd-story { font-size: 13px; color: #475569; line-height: 1.7; }

        /* 菜品 */
        .sd-dishes-scroll { display: flex; gap: 10px; overflow-x: auto; padding-bottom: 4px; margin: 0 -2px; }
        .sd-dishes-scroll::-webkit-scrollbar { display: none; }
        .sd-dish-card { flex-shrink: 0; width: 120px; background: #f8fafc; border-radius: 12px; padding: 8px; text-align: center; }
        .sd-dish-img { width: 100%; aspect-ratio: 1; border-radius: 10px; overflow: hidden;
          background: linear-gradient(135deg,#1e3a8a,#0f172a); color: #fff;
          display: flex; align-items: center; justify-content: center; margin-bottom: 6px; }
        .sd-dish-img img { width: 100%; height: 100%; object-fit: cover; }
        .sd-dish-name { font-size: 12px; font-weight: 700; color: #0f172a; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
        .sd-dish-desc { font-size: 10px; color: #94a3b8; margin-top: 2px; line-height: 1.3; display: -webkit-box; -webkit-line-clamp: 1; -webkit-box-orient: vertical; overflow: hidden; }
        .sd-dish-price { font-size: 13px; font-weight: 700; color: #ef4444; margin-top: 4px; }

        /* 优惠券 */
        .sd-coupons { display: flex; flex-direction: column; gap: 10px; }
        .sd-coupon { display: flex; background: linear-gradient(135deg,#1e3a8a,#0f172a); color: #fff; border-radius: 12px; overflow: hidden; }
        .sd-coupon-left { padding: 12px 14px; border-right: 1px dashed rgba(255,255,255,.2); display: flex; flex-direction: column; align-items: center; justify-content: center; min-width: 90px; }
        .sd-coupon-amt { font-size: 28px; font-weight: 800; letter-spacing: -1px; line-height: 1; }
        .sd-coupon-amt span { font-size: 14px; margin-right: 2px; font-weight: 600; }
        .sd-coupon-tag { font-size: 10px; padding: 2px 8px; background: rgba(255,255,255,.2); border-radius: 999px; margin-top: 4px; }
        .sd-coupon-right { flex: 1; padding: 12px 14px; display: flex; flex-direction: column; justify-content: center; gap: 6px; }
        .sd-coupon-title { font-size: 13px; font-weight: 600; }
        .sd-coupon-get { align-self: flex-start; padding: 3px 10px; background: #fff; color: #1e3a8a; border-radius: 999px; font-size: 11px; font-weight: 700; }

        /* 活动 */
        .sd-activities { display: flex; flex-direction: column; gap: 10px; }
        .sd-activity { display: flex; align-items: center; gap: 12px; padding: 12px; background: #f8fafc; border-radius: 10px; }
        .sd-activity-dot { width: 8px; height: 8px; border-radius: 50%; background: #1e3a8a; flex-shrink: 0; }
        .sd-activity-main { flex: 1; min-width: 0; }
        .sd-activity-title { font-size: 13px; font-weight: 600; color: #0f172a; }
        .sd-activity-date { font-size: 11px; color: #94a3b8; margin-top: 2px; }
        .sd-activity-badge { font-size: 11px; padding: 3px 10px; border-radius: 999px; background: #e2e8f0; color: #64748b; font-weight: 600; }
        .sd-activity-badge.on { background: #dbeafe; color: #1e3a8a; }

        .sd-safe { height: env(safe-area-inset-bottom, 24px); }
      `})]})}const p_={已完成:"tag-success",已退款:"tag-ghost",已取消:"tag-ghost",待支付:"tag-danger",已支付:"tag-gold"};function f_(){const[e,t]=x.useState([]);return x.useEffect(()=>{U.get("/capp/orders").then(n=>t(n)).catch(n=>T.show({content:n.message,icon:"fail"}))},[]),s.jsxs("div",{className:"page page--no-tab orders-page",children:[s.jsxs("div",{className:"orders-intro",children:[s.jsx(Xt,{size:18}),s.jsxs("span",{children:["共 ",e.length||0," 笔订单"]})]}),s.jsx("div",{className:"orders-list",children:e.length?e.map(n=>s.jsxs("div",{className:"card order-card",children:[s.jsxs("div",{className:"order-head",children:[s.jsxs("span",{className:"order-no",children:["订单号 ",n.orderNo]}),s.jsx("span",{className:`tag ${p_[n.status]||"tag-ghost"}`,children:n.status})]}),s.jsxs("div",{className:"order-body",children:[s.jsx("span",{className:"order-goods-icon",children:s.jsx(Xt,{size:20})}),s.jsxs("div",{className:"order-goods-info",children:[s.jsx("p",{className:"order-goods-name",children:n.goods}),s.jsx("p",{className:"order-time",children:n.time})]}),s.jsxs("div",{className:"order-amount",children:[s.jsx("span",{className:"order-amount-sym",children:"¥"}),s.jsx("span",{className:"order-amount-val",children:n.amount})]})]}),s.jsxs("div",{className:"order-foot",children:[n.status==="已完成"?s.jsx("button",{className:"order-action",onClick:()=>T.show({content:"再次购买·敬请期待"}),children:"再次购买"}):null,s.jsxs("button",{className:"order-action ghost",onClick:()=>T.show({content:"查看详情·敬请期待"}),children:["查看详情 ",s.jsx(Ce,{size:13})]})]})]},n.id)):s.jsxs("div",{className:"empty-state",children:[s.jsx(Xt,{size:36,color:"var(--ink-4)"}),s.jsx("span",{className:"empty-text",children:"暂无订单"})]})})]})}const Cm={basePoints:20,day3Bonus:30,day7Bonus:100,day15Bonus:300,monthFullBonus:500,makeupCost:50,makeupLimit:3};function _c(){try{const e=localStorage.getItem("checkin_rules");if(e)return{...Cm,...JSON.parse(e)}}catch{}return Cm}function h_(){const[e,t]=x.useState(null),[n,r]=x.useState(!1),[i,a]=x.useState(_c());x.useEffect(()=>{a(_c());const w=g=>{g.key==="checkin_rules"&&a(_c())};return window.addEventListener("storage",w),()=>window.removeEventListener("storage",w)},[]);function o(){const w=(e==null?void 0:e.continuousDays)??0,g=y=>y===1?i.basePoints:y===3?i.day3Bonus:y===7?i.day7Bonus:i.day15Bonus;return[1,3,7,15].map(y=>({day:y,points:g(y),claimed:w>=y}))}async function l(){try{const w=await U.get("/capp/checkin");t(w)}catch{t(u())}}x.useEffect(()=>{l()},[]);async function d(){if(!(e!=null&&e.checkedToday||n)){r(!0);try{const w=await U.post("/capp/checkin");T.show({content:w.message,icon:"success"}),l()}catch{const w=new Date().toISOString().slice(0,10);try{const g=JSON.parse(localStorage.getItem("hw_checkin_days")||"[]");g.includes(w)||g.push(w),localStorage.setItem("hw_checkin_days",JSON.stringify(g))}catch{}T.show({content:`签到成功 +${i.basePoints} 积分`,icon:"success"}),t(u())}finally{r(!1)}}}function c(w){if(((e==null?void 0:e.makeupUsed)??0)>=i.makeupLimit){T.show({content:`本月补签已达上限 ${i.makeupLimit} 次`});return}T.show({content:`花 ${i.makeupCost} 积分补签 ${w.slice(5)}？`,afterClose:()=>{try{const y=Number(localStorage.getItem("lw_member_points")||"3280");if(y<i.makeupCost){T.show({content:"积分不足"});return}localStorage.setItem("lw_member_points",String(y-i.makeupCost));const b=JSON.parse(localStorage.getItem("hw_checkin_makeup")||"[]");b.push(w),localStorage.setItem("hw_checkin_makeup",JSON.stringify(b)),T.show({content:"补签成功！",icon:"success"}),t(u())}catch{}}})}function u(){const w=new Date,g=w.toISOString().slice(0,10);let y=[],b=[];try{y=JSON.parse(localStorage.getItem("hw_checkin_days")||"[]"),b=JSON.parse(localStorage.getItem("hw_checkin_makeup")||"[]")}catch{}y.includes(g)||(y=y);const m=g.slice(0,7),v=new Set([...y,...b]);let f=0;const k=new Date(w);for(v.has(g)||k.setDate(k.getDate()-1);v.has(k.toISOString().slice(0,10));)f++,k.setDate(k.getDate()-1);const j=new Date(w.getFullYear(),w.getMonth()+1,0).getDate(),S=[];for(let C=1;C<=j;C++){const O=`${m}-${String(C).padStart(2,"0")}`;S.push({date:O,checked:v.has(O)})}const N=S.filter(C=>C.checked).length;return{checkedToday:v.has(g),continuousDays:f,totalDays:y.length,todayPoints:i.basePoints,monthCheckedDays:N,makeupUsed:b.length,rewards:[],monthCalendar:S}}const p=new Date,h=`${p.getFullYear()}年${p.getMonth()+1}月`;return s.jsxs("div",{className:"page checkin-page",children:[s.jsxs("header",{className:"checkin-header",children:[s.jsx("div",{className:"checkin-header-glow"}),s.jsxs("div",{className:"checkin-header-top",children:[s.jsx("div",{className:"checkin-coin-icon",children:s.jsx(np,{size:26})}),s.jsx("span",{className:"checkin-header-label",children:"每日签到"})]}),s.jsxs("div",{className:"checkin-stats",children:[s.jsxs("div",{className:"checkin-stat",children:[s.jsx(Zw,{size:16}),s.jsx("span",{className:"checkin-stat-val",children:(e==null?void 0:e.continuousDays)??0}),s.jsx("span",{className:"checkin-stat-lbl",children:"连续签到"})]}),s.jsx("div",{className:"checkin-stat-divider"}),s.jsxs("div",{className:"checkin-stat",children:[s.jsx(tt,{size:16}),s.jsx("span",{className:"checkin-stat-val",children:(e==null?void 0:e.totalDays)??0}),s.jsx("span",{className:"checkin-stat-lbl",children:"累计签到"})]})]}),s.jsx("button",{className:`checkin-btn ${e!=null&&e.checkedToday?"checked":""}`,disabled:(e==null?void 0:e.checkedToday)||n,onClick:d,children:e!=null&&e.checkedToday?"今日已签到":n?"签到中…":`立即签到 +${i.basePoints} 积分`})]}),s.jsxs("section",{className:"section card checkin-full",children:[s.jsxs("div",{className:"checkin-full-row",children:[s.jsxs("span",{className:"checkin-full-label",children:[s.jsx(pe,{size:13})," 月满勤奖励"]}),s.jsxs("span",{className:"checkin-full-val",children:[i.monthFullBonus," 积分"]})]}),s.jsx("div",{className:"checkin-full-bar",children:s.jsx("div",{className:"checkin-full-fill",style:{width:`${Math.min(100,((e==null?void 0:e.monthCheckedDays)??0)/new Date(new Date().getFullYear(),new Date().getMonth()+1,0).getDate()*100)}%`}})}),s.jsxs("div",{className:"checkin-full-desc",children:["本月已签 ",(e==null?void 0:e.monthCheckedDays)??0," 天 / 共 ",new Date(new Date().getFullYear(),new Date().getMonth()+1,0).getDate()," 天 · 补签 ",i.makeupCost," 积分/次（本月已用 ",(e==null?void 0:e.makeupUsed)??0,"/",i.makeupLimit,"）"]})]}),s.jsxs("section",{className:"section card checkin-rewards",children:[s.jsx("div",{className:"section-head",style:{padding:"16px 16px 10px"},children:s.jsxs("div",{className:"section-title",children:[s.jsx("span",{className:"accent-bar"}),s.jsx("span",{children:"连续签到阶梯奖励"})]})}),s.jsx("div",{className:"checkin-week",children:o().map(w=>s.jsxs("div",{className:`checkin-day ${w.claimed?"claimed":""}`,children:[s.jsx("div",{className:"checkin-day-circle",children:w.claimed?s.jsx(tt,{size:18}):s.jsx("span",{className:"checkin-day-num",children:w.day})}),s.jsxs("span",{className:"checkin-day-pts",children:[s.jsx(ne,{size:10}),"+",w.points]}),s.jsx("span",{className:"checkin-day-label",children:w.day===1?"每日":`连${w.day}天`})]},w.day))})]}),s.jsxs("section",{className:"section card checkin-calendar",children:[s.jsx("div",{className:"section-head",style:{padding:"16px 16px 10px"},children:s.jsxs("div",{className:"section-title",children:[s.jsx("span",{className:"accent-bar"}),s.jsxs("span",{children:[h,"签到日历"]})]})}),s.jsx("div",{className:"checkin-cal-grid",children:((e==null?void 0:e.monthCalendar)||[]).map(w=>{const g=w.date.split("-")[2],y=w.date<new Date().toISOString().slice(0,10);return s.jsxs("div",{className:`checkin-cal-cell ${w.checked?"checked":""}`,children:[s.jsx("span",{className:"checkin-cal-day",children:g}),w.checked?s.jsx(tt,{size:12,className:"checkin-cal-mark"}):y&&s.jsxs("button",{className:"checkin-cal-makeup",onClick:()=>c(w.date),children:[s.jsx(rj,{size:9})," 补"]})]},w.date)})})]}),s.jsxs("p",{className:"checkin-tip",children:[s.jsx(ue,{size:12}),"每日签到 +",i.basePoints," 积分，连续3天 +",i.day3Bonus," / 连续7天 +",i.day7Bonus," / 连续15天 +",i.day15Bonus,"，中断可用补签卡续上"]}),s.jsx("style",{children:`
        .checkin-header {
          position: relative;
          margin: 4px 0 0;
          padding: 28px 20px 24px;
          border-radius: var(--radius-lg);
          overflow: hidden;
          background: linear-gradient(135deg, #1d4ed8 0%, #2563eb 55%, #3b82f6 100%);
          text-align: center;
        }
        .checkin-header-glow {
          position: absolute;
          inset: 0;
          background:
            radial-gradient(100% 80% at 100% 0%, rgba(201, 168, 106, 0.2) 0%, transparent 55%),
            radial-gradient(80% 60% at 0% 100%, rgba(255, 255, 255, 0.08) 0%, transparent 55%);
        }
        .checkin-header-top {
          position: relative;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 8px;
        }
        .checkin-coin-icon {
          width: 56px; height: 56px;
          border-radius: 16px;
          background: rgba(255, 255, 255, 0.18);
          backdrop-filter: blur(10px);
          display: flex; align-items: center; justify-content: center;
          color: #fff;
        }
        .checkin-header-label {
          color: #fff; font-size: 16px; font-weight: 600;
        }
        .checkin-stats {
          position: relative;
          display: flex; align-items: center; justify-content: center;
          gap: 20px; margin-top: 20px;
        }
        .checkin-stat {
          display: flex; flex-direction: column; align-items: center; gap: 2px;
          color: #fff;
        }
        .checkin-stat-val { font-size: 24px; font-weight: 700; }
        .checkin-stat-lbl { font-size: 11px; opacity: 0.8; }
        .checkin-stat-divider {
          width: 1px; height: 32px;
          background: rgba(255, 255, 255, 0.2);
        }
        .checkin-btn {
          position: relative;
          margin-top: 20px;
          width: 100%;
          padding: 13px;
          border: none;
          border-radius: 12px;
          background: rgba(255, 255, 255, 0.95);
          color: #1d4ed8;
          font-size: 16px;
          font-weight: 700;
          cursor: pointer;
          transition: all .2s;
        }
        .checkin-btn:active { transform: scale(.98); }
        .checkin-btn.checked {
          background: rgba(255, 255, 255, 0.2);
          color: rgba(255, 255, 255, 0.7);
        }
        .checkin-btn:disabled { cursor: not-allowed; }
        .checkin-week {
          display: flex; justify-content: space-between;
          padding: 4px 12px 16px;
          gap: 6px;
        }
        .checkin-day {
          display: flex; flex-direction: column; align-items: center; gap: 4px;
          flex: 1;
        }
        .checkin-day-circle {
          width: 40px; height: 40px;
          border-radius: 50%;
          background: var(--bg);
          border: 2px solid var(--line);
          display: flex; align-items: center; justify-content: center;
          color: var(--text-muted);
        }
        .checkin-day.claimed .checkin-day-circle {
          background: var(--success-soft);
          border-color: var(--success);
          color: var(--success);
        }
        .checkin-day-num { font-size: 14px; font-weight: 600; }
        .checkin-day-pts {
          display: flex; align-items: center; gap: 2px;
          font-size: 11px; color: var(--accent-deep); font-weight: 600;
        }
        .checkin-day-label { font-size: 10px; color: var(--text-muted); }
        .checkin-cal-grid {
          display: grid; grid-template-columns: repeat(7, 1fr);
          gap: 6px; padding: 4px 12px 16px;
        }
        .checkin-cal-cell {
          aspect-ratio: 1;
          border-radius: 8px;
          background: var(--bg);
          border: 1px solid var(--line-soft);
          display: flex; flex-direction: column; align-items: center; justify-content: center;
          gap: 2px; position: relative;
        }
        .checkin-cal-cell.checked {
          background: var(--primary-soft);
          border-color: var(--primary);
        }
        .checkin-cal-day { font-size: 13px; font-weight: 600; color: var(--ink); }
        .checkin-cal-mark { color: var(--primary); }
        .checkin-tip {
          display: flex; align-items: center; gap: 4px;
          padding: 12px 16px;
          font-size: 12px; color: var(--text-muted);
        }
        .checkin-full { padding: 14px 16px; }
        .checkin-full-row { display: flex; justify-content: space-between; align-items: center; }
        .checkin-full-label { display: flex; align-items: center; gap: 5px; font-size: 13px; font-weight: 700; color: var(--ink); }
        .checkin-full-val { font-size: 13px; font-weight: 800; color: var(--accent-deep); }
        .checkin-full-bar { margin-top: 10px; height: 8px; border-radius: 999px; background: var(--bg); overflow: hidden; }
        .checkin-full-fill { height: 100%; border-radius: 999px; background: linear-gradient(90deg, #10b981, #059669); transition: width .4s ease-out; }
        .checkin-full-desc { margin-top: 7px; font-size: 11px; color: var(--text-muted); }
        .checkin-cal-makeup { border: none; background: transparent; color: #f59e0b; font-size: 9px; font-weight: 700; cursor: pointer; display: flex; align-items: center; gap: 1px; padding: 0; }
      `})]})}const m_={merchant:Vn,goods:pe,activity:Gt},g_={merchant:"商户",goods:"商品",activity:"活动"};function x_(){var u,p,h,w;const e=ee(),[t,n]=x.useState(""),[r,i]=x.useState(null),[a,o]=x.useState(!1),l=x.useRef(null);x.useEffect(()=>{var g;(g=l.current)==null||g.focus(),U.get("/capp/search").then(y=>i(y)).catch(y=>T.show({content:y.message,icon:"fail"}))},[]);async function d(g){if(n(g),!g.trim()){o(!1);return}try{const y=await U.get("/capp/search",{params:{keyword:g}});i(y),o(!0)}catch(y){T.show({content:y.message,icon:"fail"})}}const c=()=>{r&&i({...r,historyKeywords:[]}),T.show({content:"已清空搜索历史"})};return s.jsxs("div",{className:"page search-page",children:[s.jsxs("header",{className:"search-bar",children:[s.jsx("button",{className:"search-back",onClick:()=>e(-1),"aria-label":"返回",children:s.jsx(ue,{size:22})}),s.jsxs("div",{className:"search-input-wrap",children:[s.jsx(cs,{size:16,className:"search-input-icon"}),s.jsx("input",{ref:l,className:"search-input",type:"text",placeholder:"搜索品牌 / 商品 / 活动",value:t,onChange:g=>d(g.target.value)}),t&&s.jsx("button",{className:"search-clear",onClick:()=>d(""),children:s.jsx(Rd,{size:16})})]})]}),s.jsx("div",{className:"search-body",children:a?s.jsxs(s.Fragment,{children:[s.jsxs("div",{className:"search-result-count",children:["共找到 ",((h=r==null?void 0:r.results)==null?void 0:h.length)??0," 条结果"]}),(w=r==null?void 0:r.results)!=null&&w.length?r.results.map(g=>{const y=m_[g.type]||Vn;return s.jsxs("div",{className:"search-result-item card",children:[s.jsx("div",{className:"search-result-icon",children:s.jsx(y,{size:18})}),s.jsxs("div",{className:"search-result-info",children:[s.jsxs("div",{className:"search-result-name-row",children:[s.jsx("p",{className:"search-result-name",children:g.name}),s.jsx("span",{className:"search-result-type",children:g_[g.type]})]}),s.jsxs("p",{className:"search-result-meta",children:[g.category&&s.jsx("span",{children:g.category}),g.floor&&s.jsxs("span",{children:[" · ",g.floor]}),g.points&&s.jsxs("span",{children:[" · ",g.points,"金币"]}),g.location&&s.jsxs("span",{children:[" · ",g.location]}),g.date&&s.jsxs("span",{children:[" · ",g.date]})]})]}),s.jsx(Ce,{size:16,className:"search-result-arrow"})]},`${g.type}-${g.id}`)}):s.jsxs("div",{className:"empty-state",children:[s.jsx(cs,{size:36,color:"var(--ink-4)"}),s.jsx("span",{className:"empty-text",children:"未找到相关结果"})]})]}):s.jsxs(s.Fragment,{children:[(u=r==null?void 0:r.hotKeywords)!=null&&u.length?s.jsxs("section",{className:"section search-section",children:[s.jsxs("div",{className:"search-section-head",children:[s.jsx(ip,{size:15}),s.jsx("span",{children:"热门搜索"})]}),s.jsx("div",{className:"search-tags",children:r.hotKeywords.map((g,y)=>s.jsx("button",{className:"search-tag hot",onClick:()=>d(g),children:g},y))})]}):null,(p=r==null?void 0:r.historyKeywords)!=null&&p.length?s.jsxs("section",{className:"section search-section",children:[s.jsxs("div",{className:"search-section-head",children:[s.jsx("span",{children:"搜索历史"}),s.jsxs("button",{className:"search-clear-btn",onClick:c,children:[s.jsx(Rd,{size:14}),"清空"]})]}),s.jsx("div",{className:"search-tags",children:r.historyKeywords.map((g,y)=>s.jsx("button",{className:"search-tag",onClick:()=>d(g),children:g},y))})]}):null]})}),s.jsx("style",{children:`
        .search-bar {
          display: flex; align-items: center; gap: 10px;
          padding: 8px 12px;
          background: var(--bg-elevated);
          border-bottom: 1px solid var(--line);
          position: sticky; top: 0; z-index: 10;
        }
        .search-back {
          width: 32px; height: 32px;
          display: flex; align-items: center; justify-content: center;
          color: var(--ink); border: none; background: none; cursor: pointer;
        }
        .search-input-wrap {
          flex: 1;
          display: flex; align-items: center; gap: 6px;
          background: var(--bg);
          border: 1px solid var(--line);
          border-radius: 10px;
          padding: 0 10px;
          height: 36px;
        }
        .search-input-icon { color: var(--text-muted); flex-shrink: 0; }
        .search-input {
          flex: 1; border: none; background: none; outline: none;
          font-size: 14px; color: var(--ink);
        }
        .search-clear {
          border: none; background: none; cursor: pointer;
          color: var(--text-muted); padding: 2px;
        }
        .search-body { padding: 12px; }
        .search-section { margin-bottom: 20px; }
        .search-section-head {
          display: flex; align-items: center; gap: 6px;
          font-size: 14px; font-weight: 600; color: var(--ink);
          margin-bottom: 12px;
        }
        .search-section-head button { margin-left: auto; }
        .search-clear-btn {
          display: flex; align-items: center; gap: 2px;
          font-size: 12px; color: var(--text-muted);
          border: none; background: none; cursor: pointer;
        }
        .search-tags {
          display: flex; flex-wrap: wrap; gap: 8px;
        }
        .search-tag {
          padding: 6px 14px;
          border-radius: 16px;
          background: var(--bg);
          border: 1px solid var(--line);
          font-size: 13px; color: var(--ink);
          cursor: pointer; transition: all .2s;
        }
        .search-tag.hot {
          background: var(--primary-soft);
          border-color: transparent;
          color: var(--primary);
        }
        .search-tag:active { transform: scale(.96); }
        .search-result-count {
          font-size: 12px; color: var(--text-muted);
          margin-bottom: 10px;
        }
        .search-result-item {
          display: flex; align-items: center; gap: 12px;
          padding: 14px;
          margin-bottom: 8px;
        }
        .search-result-icon {
          width: 40px; height: 40px;
          border-radius: 10px;
          background: var(--primary-soft);
          color: var(--primary);
          display: flex; align-items: center; justify-content: center;
          flex-shrink: 0;
        }
        .search-result-info { flex: 1; min-width: 0; }
        .search-result-name-row {
          display: flex; align-items: center; gap: 6px;
        }
        .search-result-name {
          font-size: 15px; font-weight: 600; color: var(--ink);
          white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
        }
        .search-result-type {
          font-size: 10px; color: var(--primary);
          background: var(--primary-soft);
          padding: 1px 6px; border-radius: 4px;
          flex-shrink: 0;
        }
        .search-result-meta {
          margin-top: 2px;
          font-size: 12px; color: var(--text-muted);
        }
        .search-result-arrow { color: var(--text-muted); flex-shrink: 0; }
      `})]})}const v_={activity:Gn,coupon:Ae,system:Xi},y_={activity:"var(--primary)",coupon:"var(--accent-deep)",system:"var(--text-muted)"},b_={activity:"var(--primary-soft)",coupon:"var(--accent-soft)",system:"var(--bg)"};function w_(){var c;const e=ee(),[t,n]=x.useState(null),[r,i]=x.useState("all");async function a(){try{const u=await U.get("/capp/messages");n(u)}catch(u){T.show({content:u.message,icon:"fail"})}}x.useEffect(()=>{a()},[]);async function o(u){if(!u.read)try{await U.put(`/capp/messages/${u.id}/read`),a()}catch{}}async function l(){try{await U.put("/capp/messages/read-all"),T.show({content:"全部已读",icon:"success"}),a()}catch(u){T.show({content:u.message,icon:"fail"})}}const d=r==="all"?t==null?void 0:t.list:(c=t==null?void 0:t.list)==null?void 0:c.filter(u=>u.type===r);return s.jsxs("div",{className:"page messages-page",children:[s.jsxs("header",{className:"msg-header",children:[s.jsx("button",{className:"msg-back",onClick:()=>e(-1),"aria-label":"返回",children:s.jsx(ue,{size:22})}),s.jsx("span",{className:"msg-title",children:"消息中心"}),s.jsxs("button",{className:"msg-read-all",onClick:l,children:[s.jsx(kw,{size:16}),"全部已读"]})]}),s.jsx("div",{className:"msg-tabs no-scrollbar",children:((t==null?void 0:t.categories)||[]).map(u=>s.jsxs("button",{className:`msg-tab ${r===u.key?"active":""}`,onClick:()=>i(u.key),children:[u.label,u.count>0&&s.jsx("span",{className:"msg-tab-badge",children:u.count})]},u.key))}),s.jsx("div",{className:"msg-list",children:d!=null&&d.length?d.map(u=>{const p=v_[u.type]||Gn;return s.jsxs("div",{className:`msg-item card ${u.read?"read":""}`,onClick:()=>o(u),children:[s.jsx("div",{className:"msg-item-icon",style:{background:b_[u.type],color:y_[u.type]},children:s.jsx(p,{size:18})}),s.jsxs("div",{className:"msg-item-body",children:[s.jsxs("div",{className:"msg-item-head",children:[s.jsx("p",{className:"msg-item-title",children:u.title}),!u.read&&s.jsx("span",{className:"msg-dot"})]}),s.jsx("p",{className:"msg-item-content",children:u.content}),s.jsx("p",{className:"msg-item-time",children:u.time})]})]},u.id)}):s.jsxs("div",{className:"empty-state",children:[s.jsx(Gn,{size:36,color:"var(--ink-4)"}),s.jsx("span",{className:"empty-text",children:"暂无消息"})]})}),s.jsx("style",{children:`
        .msg-header {
          display: flex; align-items: center; justify-content: space-between;
          padding: 10px 12px;
          background: var(--bg-elevated);
          border-bottom: 1px solid var(--line);
          position: sticky; top: 0; z-index: 10;
        }
        .msg-back {
          width: 32px; height: 32px;
          display: flex; align-items: center; justify-content: center;
          color: var(--ink); border: none; background: none; cursor: pointer;
        }
        .msg-title { font-size: 17px; font-weight: 700; color: var(--ink); }
        .msg-read-all {
          display: flex; align-items: center; gap: 3px;
          font-size: 12px; color: var(--primary);
          border: none; background: none; cursor: pointer;
        }
        .msg-tabs {
          display: flex; gap: 8px;
          padding: 10px 12px;
          overflow-x: auto;
          border-bottom: 1px solid var(--line-soft);
        }
        .msg-tab {
          display: flex; align-items: center; gap: 4px;
          padding: 6px 14px;
          border-radius: 16px;
          background: var(--bg);
          border: 1px solid var(--line);
          font-size: 13px; color: var(--ink);
          cursor: pointer; white-space: nowrap; transition: all .2s;
        }
        .msg-tab.active {
          background: var(--primary);
          border-color: var(--primary);
          color: #fff;
        }
        .msg-tab-badge {
          font-size: 10px;
          background: var(--warning);
          color: #fff;
          padding: 0 5px; border-radius: 8px;
          min-width: 16px; text-align: center;
        }
        .msg-tab.active .msg-tab-badge { background: rgba(255,255,255,0.3); }
        .msg-list { padding: 10px 12px; }
        .msg-item {
          display: flex; gap: 12px;
          padding: 14px;
          margin-bottom: 8px;
          transition: all .2s;
        }
        .msg-item.read { opacity: 0.6; }
        .msg-item-icon {
          width: 40px; height: 40px;
          border-radius: 10px;
          display: flex; align-items: center; justify-content: center;
          flex-shrink: 0;
        }
        .msg-item-body { flex: 1; min-width: 0; }
        .msg-item-head {
          display: flex; align-items: center; gap: 6px;
        }
        .msg-item-title {
          font-size: 15px; font-weight: 600; color: var(--ink);
          flex: 1;
        }
        .msg-dot {
          width: 8px; height: 8px;
          border-radius: 50%;
          background: var(--warning);
          flex-shrink: 0;
        }
        .msg-item-content {
          margin-top: 4px;
          font-size: 13px; color: var(--text-muted);
          line-height: 1.5;
        }
        .msg-item-time {
          margin-top: 6px;
          font-size: 11px; color: var(--text-muted);
        }
      `})]})}const k_={fullcut:"满减券",cash:"现金券",parking:"停车券",goods:"商品券"};function j_(){const e=ee(),[t,n]=x.useState([]),[r,i]=x.useState(!1);async function a(){try{const d=await U.get("/capp/coupon-center")||[];if(d.length===0){const c=Go.map((u,p)=>({id:Number(u.id.replace("C-MID-",""))||p+1,name:u.name,type:u.type,value:u.type==="parking"?400:u.value,minSpend:u.minSpend,expireDate:u.expireDate,remaining:u.remaining,total:u.total,claimed:!1}));n(c),localStorage.setItem("mid_autumn_coupon_center",JSON.stringify(c))}else n(d)}catch{const l=Go.map((d,c)=>({id:Number(d.id.replace("C-MID-",""))||c+1,name:d.name,type:d.type,value:d.type==="parking"?400:d.value,minSpend:d.minSpend,expireDate:d.expireDate,remaining:d.remaining,total:d.total,claimed:!1}));n(l)}}x.useEffect(()=>{a()},[]);async function o(l){if(!(l.claimed||l.remaining<=0||r)){i(!0);try{await U.post(`/capp/coupon-claim/${l.id}`),T.show({content:"领取成功",icon:"success"}),a()}catch(d){T.show({content:d.message,icon:"fail"})}finally{i(!1)}}}return s.jsxs("div",{className:"page coupon-center-page",children:[s.jsxs("header",{className:"cc-header",children:[s.jsx("button",{className:"cc-back",onClick:()=>e(-1),"aria-label":"返回",children:s.jsx(ue,{size:22})}),s.jsx("span",{className:"cc-title",children:"领券中心"}),s.jsx("span",{className:"cc-placeholder"})]}),s.jsxs("div",{className:"cc-body",children:[s.jsxs("div",{className:"cc-banner",children:[s.jsx(Ae,{size:20}),s.jsx("span",{children:"精选好券，先到先得"})]}),t.length?t.map(l=>{const d=l.remaining<=0;return s.jsxs("div",{className:`cc-coupon ${d?"soldout":""} ${l.claimed?"claimed":""}`,children:[s.jsxs("div",{className:"cc-coupon-left",children:[s.jsx("div",{className:"cc-coupon-value",children:l.type==="parking"?s.jsxs("span",{className:"cc-coupon-num",children:[l.value,s.jsx("span",{className:"cc-coupon-unit",children:"分"})]}):s.jsxs("span",{className:"cc-coupon-num",children:["¥",l.value]})}),s.jsx("span",{className:"cc-coupon-type",children:k_[l.type]||"优惠券"})]}),s.jsxs("div",{className:"cc-coupon-right",children:[s.jsxs("div",{className:"cc-coupon-info",children:[s.jsx("p",{className:"cc-coupon-name",children:l.name}),s.jsx("p",{className:"cc-coupon-cond",children:l.minSpend>0?`满${l.minSpend}元可用`:"无门槛"}),s.jsxs("p",{className:"cc-coupon-expire",children:[s.jsx(Pe,{size:11}),l.expireDate,"到期"]})]}),s.jsx("div",{className:"cc-coupon-action",children:l.claimed?s.jsxs("button",{className:"cc-btn claimed",disabled:!0,children:[s.jsx(tt,{size:14}),"已领取"]}):d?s.jsx("button",{className:"cc-btn soldout",disabled:!0,children:"已抢光"}):s.jsxs(s.Fragment,{children:[s.jsx("div",{className:"cc-progress",children:s.jsx("div",{className:"cc-progress-fill",style:{width:`${(l.total-l.remaining)/l.total*100}%`}})}),s.jsxs("span",{className:"cc-remaining",children:["剩",l.remaining,"张"]}),s.jsx("button",{className:"cc-btn",disabled:r,onClick:()=>o(l),children:"立即领取"})]})})]})]},l.id)}):s.jsxs("div",{className:"empty-state",children:[s.jsx(Ae,{size:36,color:"var(--ink-4)"}),s.jsx("span",{className:"empty-text",children:"暂无可领取的优惠券"})]})]}),s.jsx("style",{children:`
        .cc-header {
          display: flex; align-items: center; justify-content: space-between;
          padding: 10px 12px;
          background: var(--bg-elevated);
          border-bottom: 1px solid var(--line);
          position: sticky; top: 0; z-index: 10;
        }
        .cc-back, .cc-placeholder {
          width: 32px; height: 32px;
        }
        .cc-back {
          display: flex; align-items: center; justify-content: center;
          color: var(--ink); border: none; background: none; cursor: pointer;
        }
        .cc-title { font-size: 17px; font-weight: 700; color: var(--ink); }
        .cc-body { padding: 12px; }
        .cc-banner {
          display: flex; align-items: center; gap: 6px;
          padding: 10px 14px;
          margin-bottom: 12px;
          background: var(--primary-soft);
          border-radius: 10px;
          color: var(--primary);
          font-size: 13px; font-weight: 600;
        }
        .cc-coupon {
          display: flex;
          margin-bottom: 10px;
          border-radius: 12px;
          overflow: hidden;
          background: var(--bg-elevated);
          box-shadow: 0 1px 3px rgba(0,0,0,0.06);
        }
        .cc-coupon.soldout { opacity: 0.5; }
        .cc-coupon.claimed { opacity: 0.7; }
        .cc-coupon-left {
          width: 90px;
          background: linear-gradient(135deg, #1d4ed8, #2563eb);
          display: flex; flex-direction: column; align-items: center; justify-content: center;
          padding: 14px 8px;
          color: #fff;
          flex-shrink: 0;
          position: relative;
        }
        .cc-coupon-left::after {
          content: '';
          position: absolute;
          right: -4px; top: 50%;
          transform: translateY(-50%);
          width: 8px; height: 8px;
          border-radius: 50%;
          background: var(--bg-elevated);
        }
        .cc-coupon.soldout .cc-coupon-left,
        .cc-coupon.claimed .cc-coupon-left {
          background: linear-gradient(135deg, #94a3b8, #64748b);
        }
        .cc-coupon-num {
          font-size: 24px; font-weight: 700;
          display: flex; align-items: baseline; gap: 1px;
        }
        .cc-coupon-unit { font-size: 12px; }
        .cc-coupon-type {
          font-size: 11px; opacity: 0.85; margin-top: 4px;
        }
        .cc-coupon-right {
          flex: 1;
          display: flex; align-items: center; gap: 10px;
          padding: 12px 14px;
        }
        .cc-coupon-info { flex: 1; min-width: 0; }
        .cc-coupon-name {
          font-size: 15px; font-weight: 600; color: var(--ink);
        }
        .cc-coupon-cond {
          margin-top: 3px;
          font-size: 12px; color: var(--text-muted);
        }
        .cc-coupon-expire {
          display: flex; align-items: center; gap: 3px;
          margin-top: 4px;
          font-size: 11px; color: var(--text-muted);
        }
        .cc-coupon-action {
          display: flex; flex-direction: column; align-items: center; gap: 4px;
          flex-shrink: 0;
        }
        .cc-progress {
          width: 70px; height: 4px;
          border-radius: 2px;
          background: var(--line);
          overflow: hidden;
        }
        .cc-progress-fill {
          height: 100%;
          background: var(--warning);
          border-radius: 2px;
        }
        .cc-remaining {
          font-size: 10px; color: var(--text-muted);
        }
        .cc-btn {
          margin-top: 4px;
          padding: 6px 16px;
          border: none;
          border-radius: 16px;
          background: var(--primary);
          color: #fff;
          font-size: 12px; font-weight: 600;
          cursor: pointer; transition: all .2s;
          display: flex; align-items: center; gap: 3px;
        }
        .cc-btn:active { transform: scale(.96); }
        .cc-btn.claimed {
          background: var(--success-soft);
          color: var(--success);
        }
        .cc-btn.soldout {
          background: var(--line);
          color: var(--text-muted);
        }
        .cc-btn:disabled { cursor: not-allowed; }
      `})]})}function N_(){const e=ee(),[t,n]=x.useState(""),[r,i]=x.useState(""),[a,o]=x.useState(""),[l,d]=x.useState(""),[c,u]=x.useState(0),[p,h]=x.useState(!1),w=x.useRef(null);x.useEffect(()=>(vl()&&e("/home",{replace:!0}),()=>{w.current&&window.clearInterval(w.current)}),[e]);const g=async()=>{if(!/^1\d{10}$/.test(t)){T.show({content:"请输入正确的手机号",icon:"fail"});return}try{await U.post("/capp/sms-code"),T.show({content:"验证码已发送"}),u(60),w.current=window.setInterval(()=>{u(b=>b<=1?(w.current&&window.clearInterval(w.current),0):b-1)},1e3)}catch(b){T.show({content:b.message,icon:"fail"})}},y=async()=>{if(!/^1\d{10}$/.test(t)){T.show({content:"请输入正确的手机号",icon:"fail"});return}if(!r){T.show({content:"请输入验证码",icon:"fail"});return}h(!0);try{const b=await U.post("/capp/register",{phone:t,code:r,name:a,inviteCode:l});pp(b.token,b.userInfo),T.show({content:"注册成功，欢迎加入",icon:"success"}),e("/home",{replace:!0})}catch(b){T.show({content:b.message||"注册失败",icon:"fail"})}finally{h(!1)}};return s.jsxs("div",{className:"app-shell register-page",children:[s.jsx("div",{className:"reg-bg"}),s.jsxs("div",{className:"reg-content",children:[s.jsxs("div",{className:"reg-brand",children:[s.jsx("div",{className:"reg-brand-icon",children:s.jsx(Se,{size:30,strokeWidth:1.6})}),s.jsx("h1",{className:"reg-brand-title",children:"新会员注册"}),s.jsx("p",{className:"reg-brand-sub",children:"注册即送100金币 · 尊享会员权益"})]}),s.jsxs("div",{className:"reg-benefits",children:[s.jsxs("div",{className:"reg-benefit",children:[s.jsx(pe,{size:16}),s.jsx("span",{children:"100金币"})]}),s.jsxs("div",{className:"reg-benefit",children:[s.jsx(Se,{size:16}),s.jsx("span",{children:"新人专享券"})]}),s.jsxs("div",{className:"reg-benefit",children:[s.jsx(Jt,{size:16}),s.jsx("span",{children:"会员保障"})]})]}),s.jsxs("div",{className:"reg-card",children:[s.jsxs("div",{className:"reg-field",children:[s.jsx(ls,{size:18,className:"reg-field-icon"}),s.jsx("input",{className:"reg-input",type:"tel",maxLength:11,placeholder:"请输入手机号",value:t,onChange:b=>n(b.target.value.replace(/\D/g,""))})]}),s.jsxs("div",{className:"reg-field",children:[s.jsx(Jt,{size:18,className:"reg-field-icon"}),s.jsx("input",{className:"reg-input",type:"tel",maxLength:6,placeholder:"请输入验证码",value:r,onChange:b=>i(b.target.value.replace(/\D/g,""))}),s.jsx("button",{className:"reg-code-btn",disabled:c>0,onClick:g,children:c>0?`${c}s`:"获取验证码"})]}),s.jsxs("div",{className:"reg-field",children:[s.jsx(pn,{size:18,className:"reg-field-icon"}),s.jsx("input",{className:"reg-input",type:"text",maxLength:20,placeholder:"请输入昵称（选填）",value:a,onChange:b=>o(b.target.value)})]}),s.jsxs("div",{className:"reg-field",children:[s.jsx(pe,{size:18,className:"reg-field-icon"}),s.jsx("input",{className:"reg-input",type:"text",maxLength:20,placeholder:"邀请码（选填）",value:l,onChange:b=>d(b.target.value)})]}),s.jsx("button",{className:"reg-submit btn-primary",disabled:p,onClick:y,children:p?"注册中…":"注 册"}),s.jsxs("div",{className:"reg-hint",children:[s.jsx(Ce,{size:12}),s.jsx("span",{children:"演示验证码为 123456"})]}),s.jsx("button",{className:"reg-to-login",onClick:()=>e("/login"),children:"已有账号？去登录"})]}),s.jsxs("p",{className:"reg-terms",children:["注册即表示同意 ",s.jsx("span",{className:"reg-terms-link",children:"《会员服务协议》"})," 与"," ",s.jsx("span",{className:"reg-terms-link",children:"《隐私政策》"})]})]}),s.jsx("style",{children:`
        .register-page { background: var(--bg); }
        .reg-bg {
          position: fixed; inset: 0;
          background:
            radial-gradient(60% 40% at 50% 0%, rgba(29, 78, 216, 0.06) 0%, transparent 100%);
          z-index: 0;
        }
        .reg-content {
          position: relative; z-index: 1;
          padding: 40px 24px 20px;
          display: flex; flex-direction: column; align-items: center;
        }
        .reg-brand {
          text-align: center; margin-bottom: 20px;
        }
        .reg-brand-icon {
          width: 64px; height: 64px;
          border-radius: 20px;
          background: linear-gradient(135deg, #1d4ed8, #2563eb);
          display: flex; align-items: center; justify-content: center;
          margin: 0 auto 14px;
          color: #fff;
          box-shadow: 0 8px 24px rgba(29, 78, 216, 0.25);
        }
        .reg-brand-title {
          font-size: 22px; font-weight: 700; color: var(--ink);
          letter-spacing: -0.01em;
        }
        .reg-brand-sub {
          margin-top: 6px; font-size: 13px; color: var(--text-muted);
        }
        .reg-benefits {
          display: flex; gap: 12px; margin-bottom: 24px;
        }
        .reg-benefit {
          display: flex; align-items: center; gap: 4px;
          padding: 6px 12px;
          border-radius: 16px;
          background: var(--primary-soft);
          color: var(--primary);
          font-size: 12px; font-weight: 600;
        }
        .reg-card {
          width: 100%;
          background: var(--bg-elevated);
          border-radius: var(--radius-lg);
          padding: 20px;
          box-shadow: 0 2px 12px rgba(0,0,0,0.04);
        }
        .reg-field {
          display: flex; align-items: center; gap: 8px;
          background: var(--bg);
          border: 1px solid var(--line);
          border-radius: 12px;
          padding: 0 12px;
          height: 48px;
          margin-bottom: 12px;
        }
        .reg-field-icon { color: var(--text-muted); flex-shrink: 0; }
        .reg-input {
          flex: 1; border: none; background: none; outline: none;
          font-size: 15px; color: var(--ink);
        }
        .reg-code-btn {
          flex-shrink: 0;
          padding: 6px 10px;
          border: 1px solid var(--primary);
          border-radius: 8px;
          background: none;
          color: var(--primary);
          font-size: 12px; font-weight: 600;
          cursor: pointer; white-space: nowrap;
        }
        .reg-code-btn:disabled {
          border-color: var(--line);
          color: var(--text-muted);
          cursor: not-allowed;
        }
        .reg-submit {
          width: 100%;
          height: 48px;
          border: none;
          border-radius: 12px;
          background: linear-gradient(135deg, #1d4ed8, #2563eb);
          color: #fff;
          font-size: 16px; font-weight: 700;
          cursor: pointer; transition: all .2s;
          margin-top: 4px;
        }
        .reg-submit:active { transform: scale(.98); }
        .reg-submit:disabled { opacity: 0.6; cursor: not-allowed; }
        .reg-hint {
          display: flex; align-items: center; gap: 4px; justify-content: center;
          margin-top: 12px;
          font-size: 12px; color: var(--text-muted);
        }
        .reg-to-login {
          display: block; width: 100%; text-align: center;
          margin-top: 10px;
          border: none; background: none;
          font-size: 13px; color: var(--primary);
          cursor: pointer;
        }
        .reg-terms {
          margin-top: 20px;
          font-size: 11px; color: var(--text-muted);
          text-align: center;
        }
        .reg-terms-link { color: var(--primary); }
      `})]})}const S_=["北京市","上海市","广东省","浙江省","江苏省","四川省","湖北省","湖南省"],Em={广东省:["广州市","深圳市","东莞市","佛山市","珠海市"],浙江省:["杭州市","宁波市","温州市","绍兴市"],江苏省:["南京市","苏州市","无锡市","常州市"]},zm={深圳市:["南山区","福田区","罗湖区","宝安区","龙岗区","龙华区"],广州市:["天河区","越秀区","海珠区","番禺区"],杭州市:["西湖区","滨江区","余杭区","上城区"]};function __(){const e=ee(),[t,n]=x.useState(""),[r,i]=x.useState(""),[a,o]=x.useState(""),[l,d]=x.useState(""),[c,u]=x.useState(""),[p,h]=x.useState(0),[w,g]=x.useState(""),[y,b]=x.useState(""),[m,v]=x.useState(""),[f,k]=x.useState(""),[j,S]=x.useState(""),[N,C]=x.useState(""),[O,z]=x.useState(""),[F,K]=x.useState(!1);x.useEffect(()=>{U.get("/capp/member").then(I=>{n(I.wechatName||I.name||""),i(I.phone||""),o(I.avatar||""),d(I.gender||""),u(I.birthday||""),h(I.age||0),g(I.registerSource||""),b(I.guide||""),v(I.mailProvince||""),k(I.mailCity||""),S(I.mailDistrict||""),C(I.mailDetail||""),z(I.levelName||"")}).catch(()=>{const I=Ro();I&&(n(I.name||""),i(I.phone||""),o(I.avatar||""),z(I.levelName||""))})},[]),x.useEffect(()=>{var I;m&&!((I=Em[m])!=null&&I.includes(f))&&(k(""),S(""))},[m]),x.useEffect(()=>{var I;f&&!((I=zm[f])!=null&&I.includes(j))&&S("")},[f]);const D=async()=>{if(!t.trim()){T.show({content:"请输入昵称",icon:"fail"});return}K(!0);try{await U.put("/capp/profile",{wechatName:t.trim(),gender:l,birthday:c,mailProvince:m,mailCity:f,mailDistrict:j,mailDetail:N});const I=Ro();I&&pp(vl()||"",{...I,name:t.trim(),avatar:a}),T.show({content:"保存成功",icon:"success"}),e(-1)}catch(I){T.show({content:I.message,icon:"fail"})}finally{K(!1)}},q=()=>{T.show({content:"头像上传功能开发中"})};return s.jsxs("div",{className:"page profile-edit-page",children:[s.jsxs("header",{className:"pe-header",children:[s.jsx("button",{className:"pe-back",onClick:()=>e(-1),"aria-label":"返回",children:s.jsx(ue,{size:22})}),s.jsx("span",{className:"pe-title",children:"编辑资料"}),s.jsx("button",{className:"pe-save",disabled:F,onClick:D,children:"保存"})]}),s.jsxs("div",{className:"pe-body",children:[s.jsxs("div",{className:"pe-avatar-section",onClick:q,children:[s.jsx("div",{className:"pe-avatar",children:a?s.jsx("img",{src:a,alt:"头像"}):s.jsx("span",{children:t.slice(0,1)||"U"})}),s.jsx("div",{className:"pe-avatar-camera",children:s.jsx(Ri,{size:14})}),s.jsx("span",{className:"pe-avatar-hint",children:"点击更换头像"})]}),s.jsxs("section",{className:"card pe-section",children:[s.jsx("div",{className:"pe-section-title",children:"基础信息"}),s.jsxs("div",{className:"pe-field",children:[s.jsxs("div",{className:"pe-field-left",children:[s.jsx(pn,{size:17,className:"pe-field-icon"}),s.jsx("span",{className:"pe-field-label",children:"昵称"})]}),s.jsx("input",{className:"pe-field-input",type:"text",maxLength:20,placeholder:"请输入昵称",value:t,onChange:I=>n(I.target.value)})]}),s.jsxs("div",{className:"pe-field",children:[s.jsxs("div",{className:"pe-field-left",children:[s.jsx(ls,{size:17,className:"pe-field-icon"}),s.jsx("span",{className:"pe-field-label",children:"手机号"})]}),s.jsx("span",{className:"pe-field-value",children:r||"未绑定"})]}),s.jsxs("div",{className:"pe-field",children:[s.jsxs("div",{className:"pe-field-left",children:[s.jsx(Se,{size:17,className:"pe-field-icon"}),s.jsx("span",{className:"pe-field-label",children:"会员等级"})]}),s.jsx("span",{className:"pe-field-value pe-field-level",children:O||"金卡会员"})]}),s.jsxs("div",{className:"pe-field",children:[s.jsxs("div",{className:"pe-field-left",children:[s.jsx(pn,{size:17,className:"pe-field-icon"}),s.jsx("span",{className:"pe-field-label",children:"性别"})]}),s.jsx("div",{className:"pe-field-radio",children:["男","女","保密"].map(I=>s.jsx("button",{className:`pe-radio-btn ${l===I?"pe-radio-active":""}`,onClick:()=>d(I),type:"button",children:I},I))})]}),s.jsxs("div",{className:"pe-field",children:[s.jsxs("div",{className:"pe-field-left",children:[s.jsx(pn,{size:17,className:"pe-field-icon"}),s.jsx("span",{className:"pe-field-label",children:"生日"})]}),s.jsx("input",{className:"pe-field-input",type:"date",value:c,onChange:I=>u(I.target.value)})]}),s.jsxs("div",{className:"pe-field",children:[s.jsxs("div",{className:"pe-field-left",children:[s.jsx(pn,{size:17,className:"pe-field-icon"}),s.jsx("span",{className:"pe-field-label",children:"年龄"})]}),s.jsx("span",{className:"pe-field-value",children:p>0?`${p}岁（自动计算）`:"—"})]})]}),s.jsxs("section",{className:"card pe-section",children:[s.jsx("div",{className:"pe-section-title",children:"来源信息"}),s.jsxs("div",{className:"pe-field",children:[s.jsxs("div",{className:"pe-field-left",children:[s.jsx(Ti,{size:17,className:"pe-field-icon"}),s.jsx("span",{className:"pe-field-label",children:"注册来源"})]}),s.jsx("span",{className:"pe-field-value",children:w||"—"})]}),s.jsxs("div",{className:"pe-field",children:[s.jsxs("div",{className:"pe-field-left",children:[s.jsx(ij,{size:17,className:"pe-field-icon"}),s.jsx("span",{className:"pe-field-label",children:"推荐人"})]}),s.jsx("span",{className:"pe-field-value",children:y||"—"})]})]}),s.jsxs("section",{className:"card pe-section",children:[s.jsx("div",{className:"pe-section-title",children:"邮寄地址"}),s.jsxs("div",{className:"pe-address-row",children:[s.jsxs("select",{className:"pe-address-select",value:m,onChange:I=>v(I.target.value),children:[s.jsx("option",{value:"",children:"省"}),S_.map(I=>s.jsx("option",{value:I,children:I},I))]}),s.jsxs("select",{className:"pe-address-select",value:f,onChange:I=>k(I.target.value),disabled:!m,children:[s.jsx("option",{value:"",children:"市"}),(Em[m]||[]).map(I=>s.jsx("option",{value:I,children:I},I))]}),s.jsxs("select",{className:"pe-address-select",value:j,onChange:I=>S(I.target.value),disabled:!f,children:[s.jsx("option",{value:"",children:"区"}),(zm[f]||[]).map(I=>s.jsx("option",{value:I,children:I},I))]})]}),s.jsxs("div",{className:"pe-field",children:[s.jsxs("div",{className:"pe-field-left",children:[s.jsx(rn,{size:17,className:"pe-field-icon"}),s.jsx("span",{className:"pe-field-label",children:"详细地址"})]}),s.jsx("input",{className:"pe-field-input",type:"text",placeholder:"街道、门牌等",maxLength:100,value:N,onChange:I=>C(I.target.value)})]})]}),s.jsx("button",{className:"pe-save-btn",disabled:F,onClick:D,children:F?"保存中…":"保存修改"})]}),s.jsx("style",{children:`
        .pe-header {
          display: flex; align-items: center; justify-content: space-between;
          padding: 10px 12px;
          background: var(--bg-elevated);
          border-bottom: 1px solid var(--line);
          position: sticky; top: 0; z-index: 10;
        }
        .pe-back { width: 32px; height: 32px; display: flex; align-items: center; justify-content: center; color: var(--ink); border: none; background: none; cursor: pointer; }
        .pe-title { font-size: 17px; font-weight: 700; color: var(--ink); }
        .pe-save { font-size: 14px; font-weight: 600; color: var(--primary); border: none; background: none; cursor: pointer; }
        .pe-save:disabled { color: var(--text-muted); cursor: not-allowed; }
        .pe-body { padding: 16px 12px; display: flex; flex-direction: column; gap: 12px; }
        .pe-avatar-section { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 20px 0; cursor: pointer; }
        .pe-avatar { width: 72px; height: 72px; border-radius: 50%; background: linear-gradient(135deg, #1d4ed8, #2563eb); display: flex; align-items: center; justify-content: center; color: #fff; font-size: 28px; font-weight: 700; overflow: hidden; position: relative; }
        .pe-avatar img { width: 100%; height: 100%; object-fit: cover; }
        .pe-avatar-camera { position: absolute; bottom: 28px; right: calc(50% - 36px - 14px); width: 24px; height: 24px; border-radius: 50%; background: var(--primary); color: #fff; display: flex; align-items: center; justify-content: center; border: 2px solid var(--bg-elevated); }
        .pe-avatar-hint { font-size: 12px; color: var(--text-muted); }
        .pe-section { padding: 0; overflow: hidden; }
        .pe-section-title { padding: 12px 16px 0; font-size: 13px; font-weight: 600; color: var(--text-muted); text-transform: uppercase; letter-spacing: 0.5px; }
        .pe-field { display: flex; align-items: center; gap: 10px; padding: 14px 16px; border-bottom: 1px solid var(--line-soft); }
        .pe-field:last-child { border-bottom: none; }
        .pe-field-left { display: flex; align-items: center; gap: 8px; width: 90px; flex-shrink: 0; }
        .pe-field-icon { color: var(--text-muted); }
        .pe-field-label { font-size: 14px; color: var(--ink); }
        .pe-field-input { flex: 1; border: none; background: none; outline: none; font-size: 14px; color: var(--ink); text-align: right; padding: 4px 0; }
        .pe-field-value { flex: 1; text-align: right; font-size: 14px; color: var(--text-muted); }
        .pe-field-level { color: var(--primary); font-weight: 600; }
        .pe-field-radio { flex: 1; display: flex; gap: 8px; justify-content: flex-end; }
        .pe-radio-btn { padding: 4px 12px; border-radius: 999px; font-size: 13px; border: 1px solid var(--line); background: transparent; color: var(--text-muted); cursor: pointer; transition: all .15s; }
        .pe-radio-active { border-color: var(--primary); color: var(--primary); background: rgba(37,99,235,.08); }
        .pe-address-row { display: flex; gap: 8px; padding: 12px 16px; border-bottom: 1px solid var(--line-soft); }
        .pe-address-select { flex: 1; padding: 8px 10px; border: 1px solid var(--line); border-radius: 8px; font-size: 13px; color: var(--ink); background: var(--bg); outline: none; }
        .pe-address-select:disabled { opacity: 0.4; cursor: not-allowed; }
        .pe-save-btn { width: 100%; margin-top: 8px; height: 46px; border: none; border-radius: 12px; background: linear-gradient(135deg, #1d4ed8, #2563eb); color: #fff; font-size: 16px; font-weight: 700; cursor: pointer; transition: all .2s; }
        .pe-save-btn:active { transform: scale(.98); }
        .pe-save-btn:disabled { opacity: 0.6; cursor: not-allowed; }
      `})]})}function C_(){const e=ee(),[t,n]=x.useState([]),[r,i]=x.useState(!1);async function a(){try{const l=await U.get("/capp/group-buy");n(l||[])}catch(l){T.show({content:l.message,icon:"fail"})}}x.useEffect(()=>{a()},[]);async function o(l){if(!(l.status==="success"||r)){i(!0);try{await U.post(`/capp/group-buy/${l.id}/join`),T.show({content:"参与成功",icon:"success"}),a()}catch(d){T.show({content:d.message,icon:"fail"})}finally{i(!1)}}}return s.jsxs("div",{className:"page group-buy-page",children:[s.jsxs("header",{className:"gb-header",children:[s.jsx("button",{className:"gb-back",onClick:()=>e(-1),"aria-label":"返回",children:s.jsx(ue,{size:22})}),s.jsx("span",{className:"gb-title",children:"拼团专区"}),s.jsx("span",{className:"gb-placeholder"})]}),s.jsxs("div",{className:"gb-body",children:[s.jsxs("div",{className:"gb-banner",children:[s.jsx(fn,{size:20}),s.jsx("span",{children:"邀请好友拼团，享受超值低价"})]}),t.length?t.map(l=>{const d=Math.min(100,Math.round(l.joined/l.minCount*100)),c=l.status==="success";return s.jsxs("div",{className:"card gb-card",children:[s.jsxs("div",{className:"gb-card-top",children:[s.jsx("div",{className:"gb-img",style:l.image?{backgroundImage:`url(${l.image})`}:void 0,children:!l.image&&s.jsx(fn,{size:28,color:"var(--ink-4)"})}),s.jsxs("div",{className:"gb-info",children:[s.jsx("p",{className:"gb-name",children:l.name}),s.jsxs("div",{className:"gb-price-row",children:[s.jsxs("span",{className:"gb-price",children:["¥",l.price]}),s.jsxs("span",{className:"gb-origin",children:["¥",l.originalPrice]})]}),s.jsxs("div",{className:"gb-meta",children:[s.jsx(Pe,{size:11}),s.jsxs("span",{children:[l.endTime,"结束"]})]})]}),s.jsx("span",{className:`gb-badge ${c?"success":"ongoing"}`,children:c?"已成团":"进行中"})]}),s.jsxs("div",{className:"gb-progress-wrap",children:[s.jsxs("div",{className:"gb-progress-info",children:[s.jsx(fn,{size:12}),s.jsxs("span",{children:["已参团 ",l.joined,"/",l.minCount," 人"]})]}),s.jsx("div",{className:"gb-progress",children:s.jsx("div",{className:"gb-progress-fill",style:{width:`${d}%`}})})]}),s.jsx("button",{className:`gb-btn ${c?"success":""}`,disabled:c||r,onClick:()=>o(l),children:c?"已成团":"参与拼团"})]},l.id)}):s.jsxs("div",{className:"empty-state",children:[s.jsx(fn,{size:36,color:"var(--ink-4)"}),s.jsx("span",{className:"empty-text",children:"暂无拼团活动"})]})]}),s.jsx("style",{children:`
        .gb-header {
          display: flex; align-items: center; justify-content: space-between;
          padding: 10px 12px;
          background: var(--bg-elevated);
          border-bottom: 1px solid var(--line);
          position: sticky; top: 0; z-index: 10;
        }
        .gb-back, .gb-placeholder {
          width: 32px; height: 32px;
        }
        .gb-back {
          display: flex; align-items: center; justify-content: center;
          color: var(--ink); border: none; background: none; cursor: pointer;
        }
        .gb-title { font-size: 17px; font-weight: 700; color: var(--ink); }
        .gb-body { padding: 12px; }
        .gb-banner {
          display: flex; align-items: center; gap: 6px;
          padding: 10px 14px;
          margin-bottom: 12px;
          background: var(--primary-soft);
          border-radius: 10px;
          color: var(--primary);
          font-size: 13px; font-weight: 600;
        }
        .gb-card {
          margin-bottom: 12px;
          padding: 14px;
          background: var(--bg-elevated);
          border-radius: var(--radius-lg);
          box-shadow: 0 1px 3px rgba(0,0,0,0.06);
        }
        .gb-card-top {
          display: flex; gap: 12px; align-items: flex-start;
          position: relative;
        }
        .gb-img {
          width: 84px; height: 84px;
          border-radius: 10px;
          background-size: cover; background-position: center;
          background-color: var(--bg);
          flex-shrink: 0;
          display: flex; align-items: center; justify-content: center;
        }
        .gb-info { flex: 1; min-width: 0; }
        .gb-name {
          font-size: 15px; font-weight: 600; color: var(--ink);
          line-height: 1.4;
          padding-right: 60px;
        }
        .gb-price-row {
          display: flex; align-items: baseline; gap: 6px;
          margin-top: 6px;
        }
        .gb-price {
          font-size: 20px; font-weight: 700; color: var(--accent-deep);
        }
        .gb-origin {
          font-size: 12px; color: var(--text-muted);
          text-decoration: line-through;
        }
        .gb-meta {
          display: flex; align-items: center; gap: 3px;
          margin-top: 6px;
          font-size: 11px; color: var(--text-muted);
        }
        .gb-badge {
          position: absolute; top: 0; right: 0;
          padding: 3px 8px;
          border-radius: 10px;
          font-size: 11px; font-weight: 600;
        }
        .gb-badge.ongoing {
          background: var(--primary-soft);
          color: var(--primary);
        }
        .gb-badge.success {
          background: var(--success-soft);
          color: var(--success);
        }
        .gb-progress-wrap {
          margin-top: 14px;
        }
        .gb-progress-info {
          display: flex; align-items: center; gap: 4px;
          font-size: 12px; color: var(--text-muted);
          margin-bottom: 6px;
        }
        .gb-progress {
          width: 100%; height: 6px;
          border-radius: 3px;
          background: var(--line);
          overflow: hidden;
        }
        .gb-progress-fill {
          height: 100%;
          background: var(--primary);
          border-radius: 3px;
          transition: width .3s;
        }
        .gb-btn {
          margin-top: 12px;
          width: 100%;
          padding: 11px;
          border: none;
          border-radius: 10px;
          background: var(--primary);
          color: #fff;
          font-size: 15px; font-weight: 600;
          cursor: pointer; transition: all .2s;
        }
        .gb-btn:active { transform: scale(.98); }
        .gb-btn.success {
          background: var(--success-soft);
          color: var(--success);
        }
        .gb-btn:disabled { cursor: not-allowed; }
      `})]})}function E_(){const e=ee(),[t,n]=x.useState([]);async function r(){try{const i=await U.get("/capp/survey");n(i||[])}catch(i){T.show({content:i.message,icon:"fail"})}}return x.useEffect(()=>{r()},[]),s.jsxs("div",{className:"page survey-page",children:[s.jsxs("header",{className:"sv-header",children:[s.jsx("button",{className:"sv-back",onClick:()=>e(-1),"aria-label":"返回",children:s.jsx(ue,{size:22})}),s.jsx("span",{className:"sv-title",children:"问卷调查"}),s.jsx("span",{className:"sv-placeholder"})]}),s.jsxs("div",{className:"sv-body",children:[s.jsxs("div",{className:"sv-banner",children:[s.jsx(ar,{size:20}),s.jsx("span",{children:"答题赢金币，让您的声音被听见"})]}),t.length?t.map(i=>{const a=i.status==="expired";return s.jsxs("div",{className:"card sv-card",children:[s.jsxs("div",{className:"sv-card-top",children:[s.jsx("div",{className:"sv-card-icon",children:s.jsx(ar,{size:20})}),s.jsxs("div",{className:"sv-card-info",children:[s.jsx("p",{className:"sv-title-text",children:i.title}),s.jsxs("div",{className:"sv-meta",children:[s.jsxs("span",{className:"sv-meta-item",children:[s.jsx(ne,{size:11}),"奖励 ",i.reward," 金币"]}),s.jsxs("span",{className:"sv-meta-item",children:[s.jsx(ar,{size:11}),i.questions," 题"]}),s.jsxs("span",{className:"sv-meta-item",children:[s.jsx(Pe,{size:11}),i.endTime,"截止"]})]})]})]}),s.jsx("div",{className:"sv-card-action",children:i.answered?s.jsxs("button",{className:"sv-btn answered",disabled:!0,children:[s.jsx(tt,{size:14}),"已答题"]}):a?s.jsx("button",{className:"sv-btn expired",disabled:!0,children:"已结束"}):s.jsx("button",{className:"sv-btn",onClick:()=>e(`/survey/${i.id}`),children:"去答题"})})]},i.id)}):s.jsxs("div",{className:"empty-state",children:[s.jsx(ar,{size:36,color:"var(--ink-4)"}),s.jsx("span",{className:"empty-text",children:"暂无问卷"})]})]}),s.jsx("style",{children:`
        .sv-header {
          display: flex; align-items: center; justify-content: space-between;
          padding: 10px 12px;
          background: var(--bg-elevated);
          border-bottom: 1px solid var(--line);
          position: sticky; top: 0; z-index: 10;
        }
        .sv-back, .sv-placeholder {
          width: 32px; height: 32px;
        }
        .sv-back {
          display: flex; align-items: center; justify-content: center;
          color: var(--ink); border: none; background: none; cursor: pointer;
        }
        .sv-title { font-size: 17px; font-weight: 700; color: var(--ink); }
        .sv-body { padding: 12px; }
        .sv-banner {
          display: flex; align-items: center; gap: 6px;
          padding: 10px 14px;
          margin-bottom: 12px;
          background: var(--primary-soft);
          border-radius: 10px;
          color: var(--primary);
          font-size: 13px; font-weight: 600;
        }
        .sv-card {
          margin-bottom: 12px;
          padding: 14px;
          background: var(--bg-elevated);
          border-radius: var(--radius-lg);
          box-shadow: 0 1px 3px rgba(0,0,0,0.06);
        }
        .sv-card-top {
          display: flex; gap: 12px; align-items: flex-start;
        }
        .sv-card-icon {
          width: 44px; height: 44px;
          border-radius: 10px;
          background: var(--primary-soft);
          color: var(--primary);
          display: flex; align-items: center; justify-content: center;
          flex-shrink: 0;
        }
        .sv-card-info { flex: 1; min-width: 0; }
        .sv-title-text {
          font-size: 15px; font-weight: 600; color: var(--ink);
          line-height: 1.4;
        }
        .sv-meta {
          display: flex; flex-wrap: wrap; gap: 10px;
          margin-top: 8px;
        }
        .sv-meta-item {
          display: flex; align-items: center; gap: 3px;
          font-size: 11px; color: var(--text-muted);
        }
        .sv-card-action {
          margin-top: 12px;
          display: flex; justify-content: flex-end;
        }
        .sv-btn {
          padding: 8px 18px;
          border: none;
          border-radius: 16px;
          background: var(--primary);
          color: #fff;
          font-size: 13px; font-weight: 600;
          cursor: pointer; transition: all .2s;
          display: flex; align-items: center; gap: 4px;
        }
        .sv-btn:active { transform: scale(.96); }
        .sv-btn.answered {
          background: var(--success-soft);
          color: var(--success);
        }
        .sv-btn.expired {
          background: var(--line);
          color: var(--text-muted);
        }
        .sv-btn:disabled { cursor: not-allowed; }
      `})]})}function z_(){const e=ee(),[t,n]=x.useState([]),[r,i]=x.useState(!1);async function a(){try{const l=await U.get("/capp/vote");n(l||[])}catch(l){T.show({content:l.message,icon:"fail"})}}x.useEffect(()=>{a()},[]);async function o(l,d){if(!(l.voted||r)){i(!0);try{await U.post(`/v1/capp/vote/${l.id}/vote`,{optionId:d}),T.show({content:"投票成功",icon:"success"}),a()}catch(c){T.show({content:c.message,icon:"fail"})}finally{i(!1)}}}return s.jsxs("div",{className:"page vote-page",children:[s.jsxs("header",{className:"vt-header",children:[s.jsx("button",{className:"vt-back",onClick:()=>e(-1),"aria-label":"返回",children:s.jsx(ue,{size:22})}),s.jsx("span",{className:"vt-title",children:"投票"}),s.jsx("span",{className:"vt-placeholder"})]}),s.jsxs("div",{className:"vt-body",children:[s.jsxs("div",{className:"vt-banner",children:[s.jsx(Co,{size:20}),s.jsx("span",{children:"参与投票，表达您的观点"})]}),t.length?t.map(l=>s.jsxs("div",{className:"card vt-card",children:[s.jsxs("div",{className:"vt-card-head",children:[s.jsxs("div",{className:"vt-card-title-row",children:[s.jsx("p",{className:"vt-card-title",children:l.title}),l.voted&&s.jsxs("span",{className:"vt-voted-badge",children:[s.jsx(tt,{size:12}),"已投票"]})]}),s.jsxs("div",{className:"vt-meta",children:[s.jsxs("span",{className:"vt-meta-item",children:[s.jsx(fn,{size:11}),l.totalVotes," 人参与"]}),s.jsxs("span",{className:"vt-meta-item",children:["截止 ",l.endTime]})]})]}),s.jsx("div",{className:"vt-options",children:l.options.map(d=>{const c=l.totalVotes>0?Math.round(d.votes/l.totalVotes*100):0;return s.jsx("div",{className:"vt-option",children:l.voted?s.jsxs(s.Fragment,{children:[s.jsxs("div",{className:"vt-option-row",children:[s.jsx("span",{className:"vt-option-text",children:d.text}),s.jsxs("span",{className:"vt-option-pct",children:[c,"%"]})]}),s.jsx("div",{className:"vt-option-bar",children:s.jsx("div",{className:"vt-option-fill",style:{width:`${c}%`}})}),s.jsxs("span",{className:"vt-option-votes",children:[d.votes," 票"]})]}):s.jsxs("button",{className:"vt-option-btn",disabled:r,onClick:()=>o(l,d.id),children:[s.jsx("span",{className:"vt-option-text",children:d.text}),s.jsxs("span",{className:"vt-option-votes",children:[d.votes," 票"]})]})},d.id)})})]},l.id)):s.jsxs("div",{className:"empty-state",children:[s.jsx(Co,{size:36,color:"var(--ink-4)"}),s.jsx("span",{className:"empty-text",children:"暂无投票"})]})]}),s.jsx("style",{children:`
        .vt-header {
          display: flex; align-items: center; justify-content: space-between;
          padding: 10px 12px;
          background: var(--bg-elevated);
          border-bottom: 1px solid var(--line);
          position: sticky; top: 0; z-index: 10;
        }
        .vt-back, .vt-placeholder {
          width: 32px; height: 32px;
        }
        .vt-back {
          display: flex; align-items: center; justify-content: center;
          color: var(--ink); border: none; background: none; cursor: pointer;
        }
        .vt-title { font-size: 17px; font-weight: 700; color: var(--ink); }
        .vt-body { padding: 12px; }
        .vt-banner {
          display: flex; align-items: center; gap: 6px;
          padding: 10px 14px;
          margin-bottom: 12px;
          background: var(--primary-soft);
          border-radius: 10px;
          color: var(--primary);
          font-size: 13px; font-weight: 600;
        }
        .vt-card {
          margin-bottom: 12px;
          padding: 14px;
          background: var(--bg-elevated);
          border-radius: var(--radius-lg);
          box-shadow: 0 1px 3px rgba(0,0,0,0.06);
        }
        .vt-card-head {
          border-bottom: 1px solid var(--line-soft);
          padding-bottom: 10px;
        }
        .vt-card-title-row {
          display: flex; align-items: flex-start; justify-content: space-between;
          gap: 8px;
        }
        .vt-card-title {
          flex: 1;
          font-size: 15px; font-weight: 600; color: var(--ink);
          line-height: 1.4;
        }
        .vt-voted-badge {
          display: flex; align-items: center; gap: 3px;
          padding: 3px 8px;
          border-radius: 10px;
          background: var(--success-soft);
          color: var(--success);
          font-size: 11px; font-weight: 600;
          flex-shrink: 0;
        }
        .vt-meta {
          display: flex; flex-wrap: wrap; gap: 12px;
          margin-top: 6px;
        }
        .vt-meta-item {
          display: flex; align-items: center; gap: 3px;
          font-size: 11px; color: var(--text-muted);
        }
        .vt-options {
          margin-top: 12px;
          display: flex; flex-direction: column; gap: 10px;
        }
        .vt-option {
          width: 100%;
        }
        .vt-option-row {
          display: flex; align-items: center; justify-content: space-between;
          gap: 8px;
          margin-bottom: 5px;
        }
        .vt-option-text {
          font-size: 13px; color: var(--ink);
        }
        .vt-option-pct {
          font-size: 12px; font-weight: 600; color: var(--primary);
        }
        .vt-option-bar {
          width: 100%; height: 6px;
          border-radius: 3px;
          background: var(--line);
          overflow: hidden;
        }
        .vt-option-fill {
          height: 100%;
          background: var(--primary);
          border-radius: 3px;
          transition: width .3s;
        }
        .vt-option-votes {
          display: block;
          margin-top: 4px;
          font-size: 11px; color: var(--text-muted);
          text-align: right;
        }
        .vt-option-btn {
          width: 100%;
          padding: 10px 12px;
          border: 1px solid var(--line);
          border-radius: 8px;
          background: var(--bg);
          cursor: pointer; transition: all .2s;
          display: flex; align-items: center; justify-content: space-between;
          gap: 8px;
          text-align: left;
        }
        .vt-option-btn:active {
          background: var(--primary-soft);
          border-color: var(--primary);
        }
        .vt-option-btn:disabled { cursor: not-allowed; }
      `})]})}function T_(){const e=ee(),[t,n]=x.useState([]),[r,i]=x.useState(!1);async function a(){try{const l=await U.get("/capp/activity-signup");if(l&&l.length>0){n(l);return}}catch{}n(GS)}x.useEffect(()=>{a()},[]);async function o(l){if(!(l.signed||r)){i(!0);try{await U.post(`/capp/activity-signup/${l.id}/signup`),T.show({content:"报名成功",icon:"success"}),a()}catch{T.show({content:"报名成功（演示模式）",icon:"success"}),n(d=>d.map(c=>c.id===l.id?{...c,signed:!0,joined:c.joined+1}:c))}finally{i(!1)}}}return s.jsxs("div",{className:"page activity-page",children:[s.jsxs("header",{className:"as-header",children:[s.jsx("button",{className:"as-back",onClick:()=>e(-1),"aria-label":"返回",children:s.jsx(ue,{size:22})}),s.jsx("span",{className:"as-title",children:"活动报名"}),s.jsx("span",{className:"as-placeholder"})]}),s.jsxs("div",{className:"as-body",children:[s.jsxs("div",{className:"as-banner",children:[s.jsx(Gt,{size:20}),s.jsx("span",{children:"精彩活动等你参与，立即报名"})]}),t.length?t.map(l=>{const d=l.limit>0?Math.min(100,Math.round(l.joined/l.limit*100)):0,c=l.joined>=l.limit;return s.jsxs("div",{className:"card as-card",children:[s.jsxs("div",{className:"as-card-head",children:[s.jsx("div",{className:"as-card-icon",children:s.jsx(Gt,{size:20})}),s.jsx("p",{className:"as-card-title",children:l.title})]}),s.jsxs("div",{className:"as-info",children:[s.jsxs("div",{className:"as-info-row",children:[s.jsx(Gt,{size:13}),s.jsxs("span",{children:[l.date," ",l.time]})]}),s.jsxs("div",{className:"as-info-row",children:[s.jsx(rn,{size:13}),s.jsx("span",{children:l.location})]}),l.reward>0&&s.jsxs("div",{className:"as-info-row reward",children:[s.jsx(tt,{size:13}),s.jsxs("span",{children:["参与奖励 ",l.reward," 金币"]})]})]}),s.jsxs("div",{className:"as-progress-wrap",children:[s.jsxs("div",{className:"as-progress-info",children:[s.jsx(fn,{size:12}),s.jsxs("span",{children:["已报名 ",l.joined,"/",l.limit," 人"]})]}),s.jsx("div",{className:"as-progress",children:s.jsx("div",{className:"as-progress-fill",style:{width:`${d}%`}})})]}),s.jsx("button",{className:`as-btn ${l.signed?"signed":""}`,disabled:l.signed||c||r,onClick:()=>o(l),children:l.signed?s.jsxs(s.Fragment,{children:[s.jsx(tt,{size:14}),"已报名"]}):c?"名额已满":"立即报名"})]},l.id)}):s.jsxs("div",{className:"empty-state",children:[s.jsx(Gt,{size:36,color:"var(--ink-4)"}),s.jsx("span",{className:"empty-text",children:"暂无活动"})]})]}),s.jsx("style",{children:`
        .as-header {
          display: flex; align-items: center; justify-content: space-between;
          padding: 10px 12px;
          background: var(--bg-elevated);
          border-bottom: 1px solid var(--line);
          position: sticky; top: 0; z-index: 10;
        }
        .as-back, .as-placeholder {
          width: 32px; height: 32px;
        }
        .as-back {
          display: flex; align-items: center; justify-content: center;
          color: var(--ink); border: none; background: none; cursor: pointer;
        }
        .as-title { font-size: 17px; font-weight: 700; color: var(--ink); }
        .as-body { padding: 12px; }
        .as-banner {
          display: flex; align-items: center; gap: 6px;
          padding: 10px 14px;
          margin-bottom: 12px;
          background: var(--primary-soft);
          border-radius: 10px;
          color: var(--primary);
          font-size: 13px; font-weight: 600;
        }
        .as-card {
          margin-bottom: 12px;
          padding: 14px;
          background: var(--bg-elevated);
          border-radius: var(--radius-lg);
          box-shadow: 0 1px 3px rgba(0,0,0,0.06);
        }
        .as-card-head {
          display: flex; gap: 10px; align-items: center;
        }
        .as-card-icon {
          width: 40px; height: 40px;
          border-radius: 10px;
          background: var(--primary-soft);
          color: var(--primary);
          display: flex; align-items: center; justify-content: center;
          flex-shrink: 0;
        }
        .as-card-title {
          flex: 1;
          font-size: 15px; font-weight: 600; color: var(--ink);
          line-height: 1.4;
        }
        .as-info {
          margin-top: 12px;
          padding: 10px 12px;
          background: var(--bg);
          border-radius: 8px;
          display: flex; flex-direction: column; gap: 6px;
        }
        .as-info-row {
          display: flex; align-items: center; gap: 6px;
          font-size: 12px; color: var(--text-muted);
        }
        .as-info-row.reward {
          color: var(--accent-deep);
          font-weight: 600;
        }
        .as-progress-wrap {
          margin-top: 12px;
        }
        .as-progress-info {
          display: flex; align-items: center; gap: 4px;
          font-size: 12px; color: var(--text-muted);
          margin-bottom: 6px;
        }
        .as-progress {
          width: 100%; height: 6px;
          border-radius: 3px;
          background: var(--line);
          overflow: hidden;
        }
        .as-progress-fill {
          height: 100%;
          background: var(--primary);
          border-radius: 3px;
          transition: width .3s;
        }
        .as-btn {
          margin-top: 12px;
          width: 100%;
          padding: 11px;
          border: none;
          border-radius: 10px;
          background: var(--primary);
          color: #fff;
          font-size: 15px; font-weight: 600;
          cursor: pointer; transition: all .2s;
          display: flex; align-items: center; justify-content: center; gap: 4px;
        }
        .as-btn:active { transform: scale(.98); }
        .as-btn.signed {
          background: var(--success-soft);
          color: var(--success);
        }
        .as-btn:disabled { cursor: not-allowed; }
      `})]})}const R_={coupon:"优惠券",points:"金币",cash:"现金",goods:"商品"},Tm={enabled:!0,title:"新会员专属大礼包",points:500,coupons:["5元无门槛券","满100减20券","停车2小时券"],validDays:15,remark:"注册即送，券在新会员专区领取，7天内在任意商户可用"};function Ia(){try{const e=localStorage.getItem("new_member_gift_config");if(e)return{...Tm,...JSON.parse(e)}}catch{}return Tm}function P_(e){if(!e.enabled)return[];const t=[];return e.points>0&&t.push({name:"注册送积分",type:"points",value:e.points}),e.coupons.forEach(n=>{const r=n.match(/(\d+)元(?:无门槛)?券/);t.push({name:n,type:"coupon",value:r?Number(r[1]):0})}),t}function O_(){const e=ee(),[t,n]=x.useState(null),[r,i]=x.useState(!1),[a,o]=x.useState(Ia());x.useEffect(()=>{o(Ia());const h=w=>{w.key==="new_member_gift_config"&&o(Ia())};return window.addEventListener("storage",h),()=>window.removeEventListener("storage",h)},[]);async function l(){try{const h=await U.get("/capp/new-member-gift");n(h)}catch{const h=Ia(),w=localStorage.getItem("hw_new_gift_claimed")==="1";n({eligible:h.enabled,claimed:w,gifts:P_(h)})}}x.useEffect(()=>{l()},[]);async function d(){if(!(!(t!=null&&t.eligible)||t!=null&&t.claimed||r)){i(!0);try{await U.post("/capp/new-member-gift/claim"),T.show({content:"领取成功",icon:"success"}),l()}catch{try{localStorage.setItem("hw_new_gift_claimed","1")}catch{}T.show({content:`领取成功！${a.points} 积分已到账`,icon:"success"}),l()}finally{i(!1)}}}const c=(t==null?void 0:t.eligible)??!1,u=(t==null?void 0:t.claimed)??!1,p=(t==null?void 0:t.gifts)||[];return s.jsxs("div",{className:"page new-gift-page",children:[s.jsxs("header",{className:"ng-header",children:[s.jsx("button",{className:"ng-back",onClick:()=>e(-1),"aria-label":"返回",children:s.jsx(ue,{size:22})}),s.jsx("span",{className:"ng-title",children:"新人礼包"}),s.jsx("span",{className:"ng-placeholder"})]}),s.jsxs("div",{className:"ng-body",children:[s.jsxs("div",{className:"ng-hero",children:[s.jsx("div",{className:"ng-hero-glow"}),s.jsxs("div",{className:"ng-hero-top",children:[s.jsx("div",{className:"ng-crown",children:s.jsx(Se,{size:32})}),s.jsx("span",{className:"ng-hero-label",children:"新人专享"})]}),s.jsxs("div",{className:"ng-hero-title",children:[s.jsx(Zt,{size:18}),s.jsx("span",{children:a.title})]}),s.jsx("p",{className:"ng-hero-sub",children:u?"礼包已领取，请到「我的」查看":`积分 + 券已备好，有效期 ${a.validDays} 天，立即领取吧`})]}),s.jsxs("section",{className:"card ng-gift-card",children:[s.jsx("div",{className:"section-head",style:{padding:"16px 16px 10px"},children:s.jsxs("div",{className:"section-title",children:[s.jsx("span",{className:"accent-bar"}),s.jsx("span",{children:"礼包内容"})]})}),p.length?s.jsx("div",{className:"ng-gift-list",children:p.map((h,w)=>s.jsxs("div",{className:"ng-gift-item",children:[s.jsx("div",{className:"ng-gift-icon",children:s.jsx(pe,{size:20})}),s.jsxs("div",{className:"ng-gift-info",children:[s.jsx("p",{className:"ng-gift-name",children:h.name}),s.jsx("span",{className:"ng-gift-type",children:R_[h.type]||"礼品"})]}),s.jsx("span",{className:"ng-gift-value",children:h.type==="points"?`${h.value} 金币`:`¥${h.value}`})]},w))}):s.jsxs("div",{className:"empty-state",children:[s.jsx(pe,{size:36,color:"var(--ink-4)"}),s.jsx("span",{className:"empty-text",children:"暂无礼包"})]})]}),s.jsx("button",{className:"ng-claim-btn",disabled:!c||u||r,onClick:d,children:c?u?s.jsxs(s.Fragment,{children:[s.jsx(tt,{size:16}),"已领取"]}):r?"领取中…":"立即领取":"不满足领取条件"}),!c&&s.jsx("p",{className:"ng-tip",children:a.enabled?"仅限新注册会员领取，如有疑问请联系客服":"新客礼包暂未开启，敬请期待"}),a.remark&&s.jsxs("p",{className:"ng-remark",children:["📌 ",a.remark]})]}),s.jsx("style",{children:`
        .ng-header {
          display: flex; align-items: center; justify-content: space-between;
          padding: 10px 12px;
          background: var(--bg-elevated);
          border-bottom: 1px solid var(--line);
          position: sticky; top: 0; z-index: 10;
        }
        .ng-back, .ng-placeholder {
          width: 32px; height: 32px;
        }
        .ng-back {
          display: flex; align-items: center; justify-content: center;
          color: var(--ink); border: none; background: none; cursor: pointer;
        }
        .ng-title { font-size: 17px; font-weight: 700; color: var(--ink); }
        .ng-body { padding: 12px; }
        .ng-hero {
          position: relative;
          margin: 4px 0 12px;
          padding: 28px 20px 24px;
          border-radius: var(--radius-lg);
          overflow: hidden;
          background: linear-gradient(135deg, #b45309 0%, #d97706 55%, #f59e0b 100%);
          text-align: center;
        }
        .ng-hero-glow {
          position: absolute;
          inset: 0;
          background:
            radial-gradient(100% 80% at 100% 0%, rgba(255, 255, 255, 0.25) 0%, transparent 55%),
            radial-gradient(80% 60% at 0% 100%, rgba(255, 255, 255, 0.1) 0%, transparent 55%);
        }
        .ng-hero-top {
          position: relative;
          display: flex; flex-direction: column; align-items: center; gap: 8px;
        }
        .ng-crown {
          width: 60px; height: 60px;
          border-radius: 16px;
          background: rgba(255, 255, 255, 0.25);
          backdrop-filter: blur(10px);
          display: flex; align-items: center; justify-content: center;
          color: #fff;
        }
        .ng-hero-label {
          color: #fff; font-size: 14px; font-weight: 600;
          opacity: 0.9;
        }
        .ng-hero-title {
          position: relative;
          display: flex; align-items: center; justify-content: center; gap: 6px;
          margin-top: 14px;
          color: #fff;
          font-size: 20px; font-weight: 700;
        }
        .ng-hero-sub {
          position: relative;
          margin-top: 8px;
          color: rgba(255, 255, 255, 0.85);
          font-size: 12px;
        }
        .ng-gift-card {
          padding: 0;
          background: var(--bg-elevated);
          border-radius: var(--radius-lg);
          box-shadow: 0 1px 3px rgba(0,0,0,0.06);
        }
        .ng-gift-list {
          padding: 4px 12px 12px;
          display: flex; flex-direction: column; gap: 10px;
        }
        .ng-gift-item {
          display: flex; align-items: center; gap: 12px;
          padding: 12px;
          background: var(--bg);
          border-radius: var(--radius-md);
        }
        .ng-gift-icon {
          width: 40px; height: 40px;
          border-radius: 10px;
          background: var(--accent-soft);
          color: var(--accent-deep);
          display: flex; align-items: center; justify-content: center;
          flex-shrink: 0;
        }
        .ng-gift-info { flex: 1; min-width: 0; }
        .ng-gift-name {
          font-size: 14px; font-weight: 600; color: var(--ink);
        }
        .ng-gift-type {
          display: block; margin-top: 2px;
          font-size: 11px; color: var(--text-muted);
        }
        .ng-gift-value {
          font-size: 15px; font-weight: 700; color: var(--accent-deep);
        }
        .ng-claim-btn {
          margin-top: 16px;
          width: 100%;
          padding: 13px;
          border: none;
          border-radius: 12px;
          background: linear-gradient(135deg, #d97706, #f59e0b);
          color: #fff;
          font-size: 16px; font-weight: 700;
          cursor: pointer; transition: all .2s;
          display: flex; align-items: center; justify-content: center; gap: 5px;
        }
        .ng-claim-btn:active { transform: scale(.98); }
        .ng-claim-btn:disabled {
          background: var(--line);
          color: var(--text-muted);
          cursor: not-allowed;
        }
        .ng-tip {
          margin-top: 10px;
          text-align: center;
          font-size: 12px; color: var(--text-muted);
        }
        .ng-remark {
          margin-top: 8px;
          text-align: center;
          font-size: 11px; color: var(--ink-4);
        }
      `})]})}const Rm=["#fef3c7","#ffffff","#fde68a","#ffffff","#fef3c7","#ffffff","#fde68a","#ffffff"],Pm={coupon:s.jsx(Ae,{size:14}),points:s.jsx(ne,{size:14}),goods:s.jsx(pe,{size:14}),none:s.jsx(Rd,{size:14})},Om={enabled:!0,name:"积分大转盘·幸运一夏",costPoints:100,dailyLimit:3,remark:"每消耗100积分抽奖1次，奖品数量有限抽完即止"},I_=[{name:"5元无门槛券",type:"coupon",value:"5元",rate:20,stock:500,enabled:!0},{name:"100积分",type:"points",value:"100",rate:18,stock:999,enabled:!0},{name:"满100减20券",type:"coupon",value:"满100减20",rate:12,stock:200,enabled:!0},{name:"50积分",type:"points",value:"50",rate:15,stock:999,enabled:!0},{name:"停车2小时券",type:"coupon",value:"2小时",rate:10,stock:300,enabled:!0},{name:"精美保温杯",type:"goods",value:"兑换码",rate:3,stock:50,enabled:!0},{name:"20积分",type:"points",value:"20",rate:15,stock:999,enabled:!0},{name:"谢谢参与",type:"none",value:"-",rate:7,stock:999,enabled:!0}];function M_(){const e=ee(),[t,n]=x.useState(Om),[r,i]=x.useState(I_),[a,o]=x.useState(3280),[l,d]=x.useState(0),[c,u]=x.useState(!1),[p,h]=x.useState(0),[w,g]=x.useState(null),[y,b]=x.useState([]),m=x.useRef(null);x.useEffect(()=>{try{const C=localStorage.getItem("lucky_wheel_config");C&&n({...Om,...JSON.parse(C)});const O=localStorage.getItem("lucky_wheel_config_prizes");O&&i(JSON.parse(O));const z=localStorage.getItem("lw_member_points");z&&o(Number(z)||3280);const F=localStorage.getItem("lw_wheel_today_count");F&&d(Number(F)||0)}catch{}return()=>{m.current&&clearTimeout(m.current)}},[]);const v=r.filter(C=>C.enabled),f=t.enabled&&a>=t.costPoints&&l<t.dailyLimit&&!c;function k(){const C=v.reduce((z,F)=>z+F.rate,0)||1;let O=Math.random()*C;for(let z=0;z<v.length;z++)if(O-=v[z].rate,O<=0)return r.indexOf(v[z]);return r.indexOf(v[0])}function j(){if(c)return;if(!t.enabled){T.show({content:"活动已关闭"});return}if(l>=t.dailyLimit){T.show({content:`今日 ${t.dailyLimit} 次已用完，明天再来~`});return}if(a<t.costPoints){T.show({content:`积分不足，还差 ${t.costPoints-a} 分`});return}const C=k(),O=r[C],z=360/r.length,F=360*5+(360-C*z-z/2);u(!0),g(null),h(K=>K+F-K%360),m.current=setTimeout(()=>{u(!1),g(O);const K=Math.max(0,a-t.costPoints),D=O.type==="points"?K+(Number(O.value)||0):K;o(D),d(q=>q+1);try{localStorage.setItem("lw_member_points",String(D)),localStorage.setItem("lw_wheel_today_count",String(l+1));const q={memberName:"当前会员",phone:"138****6621",level:"金卡",prizeName:O.name,prizeType:O.type,cost:t.costPoints,time:new Date().toLocaleString("zh-CN"),status:"待发放"},I=JSON.parse(localStorage.getItem("lucky_wheel_records")||"[]");I.unshift(q),localStorage.setItem("lucky_wheel_records",JSON.stringify(I)),b(I.filter(ie=>ie.memberName==="当前会员").slice(0,10))}catch{}},4200)}const S=360/r.length,N=r.map((C,O)=>`${Rm[O%Rm.length]} ${O*S}deg ${(O+1)*S}deg`).join(", ");return s.jsxs("div",{className:"page wheel-page",children:[s.jsxs("header",{className:"wheel-shell",children:[s.jsx("button",{className:"wheel-back",onClick:()=>e(-1),"aria-label":"返回",children:s.jsx(ue,{size:22})}),s.jsx("div",{className:"wheel-shell-title",children:"积分大转盘"}),s.jsx("div",{className:"wheel-shell-spacer"})]}),s.jsxs("div",{className:"wheel-banner",children:[s.jsx("div",{className:"wheel-banner-title",children:t.name}),s.jsxs("div",{className:"wheel-banner-balance",children:[s.jsx(ne,{size:14})," 我的积分 ",s.jsx("b",{children:a.toLocaleString()})]})]}),s.jsxs("div",{className:"wheel-wrap",children:[s.jsx("div",{className:"wheel-lights",children:Array.from({length:12}).map((C,O)=>s.jsx("span",{className:`wheel-light ${O%2===0?"on":""}`},O))}),s.jsx("div",{className:"wheel-disc",style:{transform:`rotate(${p}deg)`,background:`conic-gradient(${N})`,transition:c?"transform 4s cubic-bezier(0.25, 0.1, 0.1, 1)":"none"},children:r.map((C,O)=>s.jsx("div",{className:"wheel-sector",style:{transform:`rotate(${O*S+S/2}deg)`},children:s.jsxs("div",{className:"wheel-sector-inner",children:[s.jsx("span",{className:"wheel-sector-icon",children:Pm[C.type]||s.jsx(pe,{size:14})}),s.jsx("span",{className:"wheel-sector-name",children:C.type==="points"?`${C.value}积分`:C.name})]})},O))}),s.jsx("button",{className:`wheel-btn ${c?"spinning":""}`,onClick:j,disabled:!f,children:c?"转动中…":s.jsxs(s.Fragment,{children:[t.costPoints,s.jsx("br",{}),s.jsx("span",{style:{fontSize:10},children:"积分/次"})]})})]}),s.jsxs("div",{className:"wheel-meta",children:[s.jsxs("span",{children:["今日剩余 ",s.jsx("b",{children:Math.max(0,t.dailyLimit-l)})," 次"]}),s.jsx("span",{children:"·"}),s.jsxs("span",{children:["每日限抽 ",t.dailyLimit," 次"]})]}),s.jsx("p",{className:"wheel-remark",children:t.remark}),y.length>0&&s.jsxs("section",{className:"card wheel-records",children:[s.jsxs("div",{className:"wheel-records-head",children:[s.jsx(hh,{size:14})," 我的中奖记录"]}),y.map((C,O)=>s.jsxs("div",{className:"wheel-record-row",children:[s.jsx("span",{className:"wheel-record-name",children:C.prizeType==="none"?"谢谢参与":C.prizeName}),s.jsx("span",{className:"wheel-record-time",children:C.time})]},O))]}),w&&s.jsx("div",{className:"wheel-mask",onClick:()=>g(null),children:s.jsxs("div",{className:"wheel-result",onClick:C=>C.stopPropagation(),children:[s.jsx("div",{className:"wheel-result-glow"}),s.jsx("div",{className:"wheel-result-icon",children:Pm[w.type]||s.jsx(hh,{size:32})}),s.jsx("div",{className:"wheel-result-title",children:w.type==="none"?"很遗憾~":"🎉 恭喜中奖！"}),s.jsx("div",{className:"wheel-result-prize",children:w.type==="none"?"谢谢参与，再来一次":w.name}),s.jsx("button",{className:"wheel-result-btn",onClick:()=>g(null),children:w.type==="none"?"再来一次":"开心收下"})]})}),s.jsx("style",{children:`
        .wheel-page { padding-top: 0; padding-bottom: 24px; background: linear-gradient(180deg, #fef3c7 0%, #fff7ed 40%, var(--bg) 100%); }
        .wheel-shell { display: flex; align-items: center; height: 44px; padding: 0 12px; background: transparent; }
        .wheel-back { width: 32px; height: 32px; border: none; background: rgba(255,255,255,.7); display: flex; align-items: center; justify-content: center; color: #92400e; cursor: pointer; border-radius: 50%; }
        .wheel-shell-title { flex: 1; text-align: center; font-size: 16px; font-weight: 700; color: #92400e; }
        .wheel-shell-spacer { width: 32px; }
        .wheel-banner { text-align: center; padding: 16px 20px 4px; }
        .wheel-banner-title { font-size: 22px; font-weight: 800; color: #92400e; letter-spacing: 1px; text-shadow: 0 2px 8px rgba(245,158,11,.3); }
        .wheel-banner-balance { display: inline-flex; align-items: center; gap: 4px; margin-top: 8px; padding: 5px 14px; background: rgba(255,255,255,.75); border-radius: 999px; font-size: 12px; color: #a16207; }
        .wheel-banner-balance b { color: #f59e0b; font-size: 14px; }
        .wheel-wrap { position: relative; width: 300px; height: 300px; margin: 20px auto 0; }
        .wheel-lights { position: absolute; inset: -6px; }
        .wheel-light { position: absolute; width: 10px; height: 10px; border-radius: 50%; background: #fde68a; top: 50%; left: 50%; }
        .wheel-light.on { background: #f59e0b; box-shadow: 0 0 8px #fbbf24; }
        .wheel-light:nth-child(1) { transform: rotate(0deg) translate(-150px); } .wheel-light:nth-child(2) { transform: rotate(30deg) translate(-150px); }
        .wheel-light:nth-child(3) { transform: rotate(60deg) translate(-150px); } .wheel-light:nth-child(4) { transform: rotate(90deg) translate(-150px); }
        .wheel-light:nth-child(5) { transform: rotate(120deg) translate(-150px); } .wheel-light:nth-child(6) { transform: rotate(150deg) translate(-150px); }
        .wheel-light:nth-child(7) { transform: rotate(180deg) translate(-150px); } .wheel-light:nth-child(8) { transform: rotate(210deg) translate(-150px); }
        .wheel-light:nth-child(9) { transform: rotate(240deg) translate(-150px); } .wheel-light:nth-child(10) { transform: rotate(270deg) translate(-150px); }
        .wheel-light:nth-child(11) { transform: rotate(300deg) translate(-150px); } .wheel-light:nth-child(12) { transform: rotate(330deg) translate(-150px); }
        .wheel-disc { width: 100%; height: 100%; border-radius: 50%; border: 8px solid #f59e0b; box-shadow: 0 8px 30px rgba(245,158,11,.35), inset 0 0 0 4px #fff7ed; position: relative; }
        .wheel-sector { position: absolute; top: 50%; left: 50%; width: 0; height: 0; }
        .wheel-sector-inner { position: absolute; bottom: 12px; left: 0; transform: translateX(-50%); display: flex; flex-direction: column; align-items: center; gap: 2px; width: 70px; }
        .wheel-sector-icon { color: #b45309; }
        .wheel-sector-name { font-size: 10px; font-weight: 700; color: #92400e; text-align: center; line-height: 1.2; }
        .wheel-btn { position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); width: 84px; height: 84px; border-radius: 50%; border: 4px solid #fff7ed; background: linear-gradient(135deg, #f59e0b, #ef4444); color: #fff; font-size: 18px; font-weight: 800; cursor: pointer; box-shadow: 0 4px 16px rgba(239,68,68,.4); transition: transform .2s; line-height: 1.15; }
        .wheel-btn:active { transform: translate(-50%, -50%) scale(0.96); }
        .wheel-btn:disabled { filter: grayscale(.5); cursor: not-allowed; }
        .wheel-btn.spinning { filter: brightness(.92); }
        .wheel-meta { display: flex; justify-content: center; gap: 8px; margin-top: 18px; font-size: 12px; color: #a16207; }
        .wheel-remark { text-align: center; font-size: 11px; color: #b8a06a; padding: 4px 20px 0; }
        .wheel-records { margin: 16px 12px 0; padding: 0 14px 8px; border-radius: var(--radius-lg); }
        .wheel-records-head { display: flex; align-items: center; gap: 6px; padding: 14px 0 8px; font-size: 14px; font-weight: 700; color: #b45309; }
        .wheel-record-row { display: flex; justify-content: space-between; padding: 9px 0; border-bottom: 1px dashed #f1f5f9; font-size: 12px; }
        .wheel-record-row:last-child { border-bottom: none; }
        .wheel-record-name { color: #b45309; font-weight: 600; }
        .wheel-record-time { color: var(--text-muted); }
        .wheel-mask { position: fixed; inset: 0; background: rgba(15,23,42,.55); backdrop-filter: blur(2px); display: flex; align-items: center; justify-content: center; z-index: 100; animation: wheelFadeIn .2s ease-out; }
        @keyframes wheelFadeIn { from { opacity: 0; } to { opacity: 1; } }
        .wheel-result { position: relative; width: 280px; padding: 28px 20px 24px; background: linear-gradient(160deg, #fffbeb, #fef3c7); border-radius: 20px; text-align: center; overflow: hidden; animation: wheelPop .3s cubic-bezier(.34,1.56,.64,1); }
        @keyframes wheelPop { from { transform: scale(.7); opacity: 0; } to { transform: scale(1); opacity: 1; } }
        .wheel-result-glow { position: absolute; top: -40px; right: -40px; width: 120px; height: 120px; border-radius: 50%; background: radial-gradient(circle, rgba(245,158,11,.35), transparent 70%); }
        .wheel-result-icon { color: #f59e0b; margin-bottom: 10px; }
        .wheel-result-title { font-size: 18px; font-weight: 800; color: #92400e; }
        .wheel-result-prize { margin-top: 8px; font-size: 15px; font-weight: 700; color: #b45309; }
        .wheel-result-btn { margin-top: 18px; width: 100%; padding: 11px; border: none; border-radius: 12px; background: linear-gradient(135deg, #f59e0b, #ef4444); color: #fff; font-size: 15px; font-weight: 700; cursor: pointer; }
        .wheel-result-btn:active { transform: scale(.98); }
      `})]})}async function A_(e){return{url:URL.createObjectURL(e)}}const Cc={name:"张三",phone:"13800138000"},Ec=[{id:1,name:"洋湖水街-海底捞火锅"},{id:2,name:"洋湖水街-星巴克咖啡"}];function zc(e){return e==="已提交"?{text:"待处理",cls:"st-pending"}:e==="已处理"?{text:"已处理",cls:"st-done"}:{text:"已完成",cls:"st-finish"}}function L_(){const e=ee(),[t]=tp(),n=t.get("merchant")||"",[r,i]=x.useState("list"),[a,o]=x.useState([]),[l,d]=x.useState(!1),[c,u]=x.useState(null),[p,h]=x.useState(null),[w,g]=x.useState(""),[y,b]=x.useState([]),m=x.useRef(!1);x.useEffect(()=>{const N=Ec.find(C=>n&&n.includes(C.name.split("-")[1]));N&&(h(N.id),i("submit")),v()},[]);async function v(){d(!0);try{const N=await U.get("/complaint/list",{params:{phone:Cc.phone}});o(Array.isArray(N)?N:[])}catch(N){T.show({content:N.message||"加载失败",icon:"fail"})}finally{d(!1)}}async function f(N){u(N)}async function k(N){try{const C=await U.post("/complaint/remind",{id:N.id});T.show({content:(C==null?void 0:C.message)||"已提醒商户",icon:"success"}),u(null),v()}catch(C){T.show({content:C.message,icon:"fail"})}}async function j(N){try{const C=await U.post("/complaint/confirm",{id:N.id,by:"会员确认"});T.show({content:(C==null?void 0:C.message)||"感谢您的确认",icon:"success"}),u(null),v()}catch(C){T.show({content:C.message,icon:"fail"})}}async function S(){if(!p){T.show({content:"请选择投诉商户",icon:"fail"});return}if(!w.trim()&&y.length===0){T.show({content:"请填写投诉描述或上传图片",icon:"fail"});return}if(!m.current){m.current=!0;try{const N=Ec.find(C=>C.id===p);await U.post("/complaint/create",{source:"会员投诉",memberName:Cc.name,memberPhone:Cc.phone,merchantId:N.id,merchantName:N.name,content:w.trim(),images:y.map(C=>C.url)}),T.show({content:"投诉提交成功，商户与平台会尽快处理",icon:"success"}),g(""),b([]),h(null),i("list"),v()}catch(N){T.show({content:N.message,icon:"fail"})}finally{m.current=!1}}}return s.jsxs("div",{className:"page complaint-page",children:[s.jsxs("div",{className:"cp-topbar",children:[s.jsx("button",{className:"cp-back",onClick:()=>e(-1),"aria-label":"返回",children:s.jsx(ue,{size:20})}),s.jsx("span",{className:"cp-title",children:"投诉反馈"})]}),s.jsxs("div",{className:"cp-tabs",children:[s.jsx("button",{className:`cp-tab ${r==="list"?"on":""}`,onClick:()=>i("list"),children:"我的投诉"}),s.jsx("button",{className:`cp-tab ${r==="submit"?"on":""}`,onClick:()=>i("submit"),children:"提交投诉"})]}),r==="list"&&s.jsxs("div",{className:"cp-list",children:[a.length===0&&!l&&s.jsxs("div",{className:"cp-empty",children:[s.jsx(xk,{size:40}),s.jsx("p",{children:"还没有投诉记录"}),s.jsx("button",{className:"cp-empty-btn",onClick:()=>i("submit"),children:"去投诉"})]}),a.map(N=>{const C=zc(N.status);return s.jsxs("div",{className:"cp-card",onClick:()=>f(N),children:[s.jsxs("div",{className:"cp-card-head",children:[s.jsx("span",{className:"cp-no",children:N.complaintNo}),s.jsx("span",{className:`cp-status ${C.cls}`,children:C.text})]}),s.jsxs("div",{className:"cp-merchant",children:[s.jsx(Vn,{size:13})," ",N.merchantName]}),s.jsx("div",{className:"cp-content",children:N.content||"（仅图片）"}),s.jsxs("div",{className:"cp-card-foot",children:[s.jsxs("span",{className:"cp-time",children:[s.jsx(Pe,{size:12})," ",N.createdAt]}),(N.remindCount||0)>0&&s.jsxs("span",{className:"cp-remind",children:[s.jsx(fh,{size:12})," 已催办 ",N.remindCount," 次"]})]})]},N.id)}),a.length>0&&s.jsxs("button",{className:"cp-new-btn",onClick:()=>i("submit"),children:[s.jsx(zk,{size:16})," 新建投诉"]})]}),r==="submit"&&s.jsxs("div",{className:"cp-submit",children:[s.jsxs("div",{className:"cp-field",children:[s.jsx("label",{className:"cp-label",children:"投诉商户"}),s.jsx("div",{className:"cp-merchant-select",children:Ec.map(N=>s.jsxs("button",{className:`cp-merchant-chip ${p===N.id?"on":""}`,onClick:()=>h(N.id),children:[s.jsx(Vn,{size:14})," ",N.name]},N.id))})]}),s.jsxs("div",{className:"cp-field",children:[s.jsx("label",{className:"cp-label",children:"投诉描述"}),s.jsx("textarea",{className:"cp-textarea",value:w,onChange:N=>g(N.target.value),placeholder:"请描述您遇到的问题（门店、时间、经过等）",rows:5})]}),s.jsxs("div",{className:"cp-field",children:[s.jsxs("label",{className:"cp-label",children:[s.jsx(Ri,{size:14})," 上传图片（最多3张）"]}),s.jsx(R8,{upload:A_,value:y,onChange:N=>b(N.map(C=>({url:C.url}))),maxCount:3,style:{"--cell-size":"76px"}})]}),s.jsx("button",{className:`cp-submit-btn ${m.current?"disabled":""}`,onClick:S,children:"提交投诉"}),s.jsx("p",{className:"cp-tip",children:'提交后商户与平台会尽快处理，处理结果可在"我的投诉"中查看'})]}),s.jsx(ev,{visible:!!c,onMaskClick:()=>u(null),bodyStyle:{borderTopLeftRadius:16,borderTopRightRadius:16,maxHeight:"82vh",overflowY:"auto",padding:"16px"},children:c&&s.jsxs("div",{className:"cp-detail",children:[s.jsxs("div",{className:"cp-detail-head",children:[s.jsx("span",{className:"cp-no",children:c.complaintNo}),s.jsx("span",{className:`cp-status ${zc(c.status).cls}`,children:zc(c.status).text})]}),s.jsxs("div",{className:"cp-detail-merchant",children:[s.jsx(Vn,{size:14})," ",c.merchantName]}),s.jsxs("div",{className:"cp-detail-block",children:[s.jsx("div",{className:"cp-block-title",children:"我的投诉"}),s.jsx("div",{className:"cp-block-text",children:c.content||"（仅图片）"}),(c.images||[]).length>0&&s.jsx("div",{className:"cp-detail-imgs",children:c.images.map((N,C)=>s.jsx("img",{src:N,className:"cp-img",alt:""},C))}),s.jsxs("div",{className:"cp-block-meta",children:["提交时间：",c.createdAt]})]}),s.jsxs("div",{className:"cp-detail-block",children:[s.jsx("div",{className:"cp-block-title",children:"商户处理结果"}),c.processContent||(c.processImages||[]).length?s.jsxs(s.Fragment,{children:[s.jsxs("div",{className:"cp-block-text ok",children:[s.jsx(bs,{size:14})," ",c.processContent]}),(c.processImages||[]).length>0&&s.jsx("div",{className:"cp-detail-imgs",children:c.processImages.map((N,C)=>s.jsx("img",{src:N,className:"cp-img",alt:""},C))}),s.jsxs("div",{className:"cp-block-meta",children:["处理时间：",c.processTime]})]}):s.jsx("div",{className:"cp-block-meta",children:"商户处理中，请耐心等待…"})]}),(c.remindCount||0)>0&&s.jsxs("div",{className:"cp-detail-remind",children:[s.jsx(fh,{size:13})," 已催办 ",c.remindCount," 次"]}),s.jsxs("div",{className:"cp-detail-actions",children:[c.status!=="已完成"&&s.jsx("button",{className:"cp-action-btn warn",onClick:()=>k(c),children:"提醒商户"}),c.status==="已处理"&&s.jsx("button",{className:"cp-action-btn primary",onClick:()=>j(c),children:"确认解决"}),c.status==="已完成"&&s.jsxs("div",{className:"cp-detail-finish",children:["已解决 · 感谢您的反馈（",c.confirmedBy,"）"]})]})]})}),s.jsx("style",{children:`
        .complaint-page { background: #f6f7fb; min-height: 100vh; padding-bottom: 24px; }
        .cp-topbar { display: flex; align-items: center; gap: 8px; padding: 14px 16px; background: #fff; position: sticky; top: 0; z-index: 10; }
        .cp-back { border: none; background: #f1f5f9; border-radius: 999px; width: 30px; height: 30px; display: flex; align-items: center; justify-content: center; cursor: pointer; color: #0f172a; }
        .cp-title { font-size: 16px; font-weight: 800; color: #0f172a; }
        .cp-tabs { display: flex; gap: 8px; padding: 12px 16px 0; }
        .cp-tab { flex: 1; border: none; background: #fff; border-radius: 999px; padding: 9px 0; font-size: 14px; font-weight: 600; color: #64748b; cursor: pointer; }
        .cp-tab.on { background: linear-gradient(135deg, #6366f1, #8b5cf6); color: #fff; }
        .cp-list { padding: 12px 16px; display: flex; flex-direction: column; gap: 10px; }
        .cp-card { background: #fff; border-radius: 14px; padding: 14px; cursor: pointer; box-shadow: 0 1px 4px rgba(15,23,42,.05); }
        .cp-card:active { opacity: .85; }
        .cp-card-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px; }
        .cp-no { font-size: 12px; color: #94a3b8; }
        .cp-status { font-size: 11px; font-weight: 700; border-radius: 999px; padding: 2px 10px; }
        .st-pending { background: #fef3c7; color: #b45309; }
        .st-done { background: #dbeafe; color: #1d4ed8; }
        .st-finish { background: #dcfce7; color: #15803d; }
        .cp-merchant { display: flex; align-items: center; gap: 5px; font-size: 13px; font-weight: 700; color: #0f172a; margin-bottom: 6px; }
        .cp-content { font-size: 13px; color: #475569; line-height: 1.5; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
        .cp-card-foot { display: flex; justify-content: space-between; margin-top: 8px; font-size: 11px; color: #94a3b8; }
        .cp-time, .cp-remind { display: inline-flex; align-items: center; gap: 3px; }
        .cp-remind { color: #ea580c; }
        .cp-empty { background: #fff; border-radius: 14px; padding: 40px 0; text-align: center; color: #94a3b8; }
        .cp-empty p { font-size: 13px; margin: 10px 0 14px; }
        .cp-empty-btn { border: none; background: linear-gradient(135deg, #6366f1, #8b5cf6); color: #fff; border-radius: 999px; padding: 8px 26px; font-size: 13px; font-weight: 600; cursor: pointer; }
        .cp-new-btn { margin-top: 2px; border: 1px dashed #c7d2fe; background: #eef2ff; color: #6366f1; border-radius: 999px; padding: 10px 0; font-size: 13px; font-weight: 600; cursor: pointer; display: flex; align-items: center; justify-content: center; gap: 5px; }
        .cp-submit { padding: 12px 16px; display: flex; flex-direction: column; gap: 14px; }
        .cp-field { background: #fff; border-radius: 14px; padding: 14px; }
        .cp-label { display: inline-flex; align-items: center; gap: 4px; font-size: 13px; font-weight: 700; color: #0f172a; margin-bottom: 10px; }
        .cp-merchant-select { display: flex; flex-direction: column; gap: 8px; }
        .cp-merchant-chip { display: flex; align-items: center; gap: 6px; border: 1px solid #e2e8f0; background: #f8fafc; border-radius: 10px; padding: 10px 12px; font-size: 13px; color: #475569; cursor: pointer; }
        .cp-merchant-chip.on { border-color: #6366f1; background: #eef2ff; color: #4f46e5; font-weight: 600; }
        .cp-textarea { width: 100%; border: none; resize: none; font-size: 13px; line-height: 1.6; color: #0f172a; outline: none; min-height: 90px; }
        .cp-submit-btn { border: none; background: linear-gradient(135deg, #6366f1, #8b5cf6); color: #fff; border-radius: 999px; padding: 13px 0; font-size: 15px; font-weight: 700; cursor: pointer; }
        .cp-submit-btn.disabled { opacity: .6; }
        .cp-tip { font-size: 11px; color: #94a3b8; text-align: center; margin: 0; }
        .cp-detail-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px; }
        .cp-detail-merchant { display: flex; align-items: center; gap: 5px; font-size: 14px; font-weight: 700; color: #0f172a; margin-bottom: 12px; }
        .cp-detail-block { background: #f8fafc; border-radius: 12px; padding: 12px; margin-bottom: 10px; }
        .cp-block-title { font-size: 12px; font-weight: 700; color: #64748b; margin-bottom: 6px; }
        .cp-block-text { font-size: 13px; line-height: 1.6; color: #0f172a; }
        .cp-block-text.ok { color: #15803d; display: flex; align-items: flex-start; gap: 5px; }
        .cp-block-meta { font-size: 11px; color: #94a3b8; margin-top: 6px; }
        .cp-detail-imgs { display: flex; gap: 8px; margin-top: 8px; flex-wrap: wrap; }
        .cp-img { width: 76px; height: 76px; object-fit: cover; border-radius: 8px; }
        .cp-detail-remind { font-size: 12px; color: #ea580c; background: #fff7ed; border-radius: 8px; padding: 8px 10px; display: flex; align-items: center; gap: 5px; margin-bottom: 10px; }
        .cp-detail-actions { display: flex; gap: 10px; margin-top: 4px; }
        .cp-action-btn { flex: 1; border: none; border-radius: 999px; padding: 11px 0; font-size: 14px; font-weight: 700; cursor: pointer; }
        .cp-action-btn.warn { background: #fff7ed; color: #ea580c; border: 1px solid #fdba74; }
        .cp-action-btn.primary { background: linear-gradient(135deg, #6366f1, #8b5cf6); color: #fff; }
        .cp-detail-finish { flex: 1; text-align: center; font-size: 13px; color: #15803d; background: #f0fdf4; border-radius: 999px; padding: 11px 0; }
      `})]})}const Tc={active:"助力中",success:"成功",expired:"过期"};function $_(){const e=ee(),[t,n]=x.useState(null),[r,i]=x.useState(!1);async function a(){try{const c=await U.get("/capp/help-coupon");n(c)}catch(c){T.show({content:c.message,icon:"fail"})}}x.useEffect(()=>{a()},[]);async function o(c){if(!(c.status!=="active"||r)){i(!0);try{await U.post(`/capp/help-coupon/${c.id}/help`),T.show({content:"助力成功",icon:"success"}),a()}catch(u){T.show({content:u.message,icon:"fail"})}finally{i(!1)}}}const l=(t==null?void 0:t.active)||[],d=(t==null?void 0:t.history)||[];return s.jsxs("div",{className:"page help-coupon-page",children:[s.jsxs("header",{className:"hc-header",children:[s.jsx("button",{className:"hc-back",onClick:()=>e(-1),"aria-label":"返回",children:s.jsx(ue,{size:22})}),s.jsx("span",{className:"hc-title",children:"助力券"}),s.jsx("span",{className:"hc-placeholder"})]}),s.jsxs("div",{className:"hc-body",children:[s.jsxs("div",{className:"hc-banner",children:[s.jsx(or,{size:20}),s.jsx("span",{children:"邀请好友助力，免费领好券"})]}),s.jsxs("section",{className:"card hc-section",children:[s.jsx("div",{className:"section-head",style:{padding:"16px 16px 10px"},children:s.jsxs("div",{className:"section-title",children:[s.jsx("span",{className:"accent-bar"}),s.jsx("span",{children:"进行中"})]})}),l.length?s.jsx("div",{className:"hc-list",children:l.map(c=>{const u=Math.min(100,Math.round(c.helped/c.needHelp*100)),p=c.helped>=c.needHelp;return s.jsxs("div",{className:"hc-card",children:[s.jsxs("div",{className:"hc-card-top",children:[s.jsx("div",{className:"hc-card-icon",children:s.jsx(or,{size:20})}),s.jsxs("div",{className:"hc-card-info",children:[s.jsx("p",{className:"hc-card-name",children:c.couponName}),s.jsxs("div",{className:"hc-card-meta",children:[s.jsx(Pe,{size:11}),s.jsxs("span",{children:[c.endTime,"结束"]})]})]}),s.jsx("span",{className:"hc-badge active",children:Tc[c.status]})]}),s.jsxs("div",{className:"hc-progress-wrap",children:[s.jsxs("div",{className:"hc-progress-info",children:[s.jsx(fn,{size:12}),s.jsxs("span",{children:["已助力 ",c.helped,"/",c.needHelp," 人"]})]}),s.jsx("div",{className:"hc-progress",children:s.jsx("div",{className:"hc-progress-fill",style:{width:`${u}%`}})})]}),s.jsx("button",{className:"hc-btn",disabled:p||r,onClick:()=>o(c),children:p?"助力已完成":"邀请助力"})]},c.id)})}):s.jsxs("div",{className:"empty-state",children:[s.jsx(or,{size:36,color:"var(--ink-4)"}),s.jsx("span",{className:"empty-text",children:"暂无进行中的助力"})]})]}),s.jsxs("section",{className:"card hc-section",children:[s.jsx("div",{className:"section-head",style:{padding:"16px 16px 10px"},children:s.jsxs("div",{className:"section-title",children:[s.jsx("span",{className:"accent-bar"}),s.jsx("span",{children:"历史记录"})]})}),d.length?s.jsx("div",{className:"hc-list",children:d.map(c=>{const u=c.status==="success";return s.jsxs("div",{className:`hc-card history ${u?"success":"expired"}`,children:[s.jsxs("div",{className:"hc-card-top",children:[s.jsx("div",{className:"hc-card-icon",children:s.jsx(or,{size:20})}),s.jsxs("div",{className:"hc-card-info",children:[s.jsx("p",{className:"hc-card-name",children:c.couponName}),s.jsxs("div",{className:"hc-card-meta",children:[s.jsx(Pe,{size:11}),s.jsxs("span",{children:[c.endTime,"结束"]})]})]}),s.jsx("span",{className:`hc-badge ${u?"success":"expired"}`,children:u?s.jsxs(s.Fragment,{children:[s.jsx(tt,{size:11}),Tc[c.status]]}):Tc[c.status]})]}),s.jsxs("div",{className:"hc-progress-wrap",children:[s.jsxs("div",{className:"hc-progress-info",children:[s.jsx(fn,{size:12}),s.jsxs("span",{children:["助力 ",c.helped,"/",c.needHelp," 人"]})]}),s.jsx("div",{className:"hc-progress",children:s.jsx("div",{className:"hc-progress-fill",style:{width:`${Math.min(100,Math.round(c.helped/c.needHelp*100))}%`}})})]})]},c.id)})}):s.jsxs("div",{className:"empty-state",children:[s.jsx(Pe,{size:36,color:"var(--ink-4)"}),s.jsx("span",{className:"empty-text",children:"暂无历史记录"})]})]})]}),s.jsx("style",{children:`
        .hc-header {
          display: flex; align-items: center; justify-content: space-between;
          padding: 10px 12px;
          background: var(--bg-elevated);
          border-bottom: 1px solid var(--line);
          position: sticky; top: 0; z-index: 10;
        }
        .hc-back, .hc-placeholder {
          width: 32px; height: 32px;
        }
        .hc-back {
          display: flex; align-items: center; justify-content: center;
          color: var(--ink); border: none; background: none; cursor: pointer;
        }
        .hc-title { font-size: 17px; font-weight: 700; color: var(--ink); }
        .hc-body { padding: 12px; }
        .hc-banner {
          display: flex; align-items: center; gap: 6px;
          padding: 10px 14px;
          margin-bottom: 12px;
          background: var(--primary-soft);
          border-radius: 10px;
          color: var(--primary);
          font-size: 13px; font-weight: 600;
        }
        .hc-section {
          margin-bottom: 12px;
          padding: 0;
          background: var(--bg-elevated);
          border-radius: var(--radius-lg);
          box-shadow: 0 1px 3px rgba(0,0,0,0.06);
        }
        .hc-list {
          padding: 4px 12px 14px;
          display: flex; flex-direction: column; gap: 10px;
        }
        .hc-card {
          padding: 12px;
          background: var(--bg);
          border-radius: var(--radius-md);
          border: 1px solid var(--line-soft);
        }
        .hc-card.history { opacity: 0.85; }
        .hc-card-top {
          display: flex; gap: 10px; align-items: flex-start;
          position: relative;
        }
        .hc-card-icon {
          width: 40px; height: 40px;
          border-radius: 10px;
          background: var(--primary-soft);
          color: var(--primary);
          display: flex; align-items: center; justify-content: center;
          flex-shrink: 0;
        }
        .hc-card.history.expired .hc-card-icon {
          background: var(--line);
          color: var(--text-muted);
        }
        .hc-card.history.success .hc-card-icon {
          background: var(--success-soft);
          color: var(--success);
        }
        .hc-card-info { flex: 1; min-width: 0; padding-right: 50px; }
        .hc-card-name {
          font-size: 14px; font-weight: 600; color: var(--ink);
          line-height: 1.4;
        }
        .hc-card-meta {
          display: flex; align-items: center; gap: 3px;
          margin-top: 4px;
          font-size: 11px; color: var(--text-muted);
        }
        .hc-badge {
          position: absolute; top: 0; right: 0;
          padding: 3px 8px;
          border-radius: 10px;
          font-size: 11px; font-weight: 600;
          display: flex; align-items: center; gap: 3px;
        }
        .hc-badge.active {
          background: var(--primary-soft);
          color: var(--primary);
        }
        .hc-badge.success {
          background: var(--success-soft);
          color: var(--success);
        }
        .hc-badge.expired {
          background: var(--line);
          color: var(--text-muted);
        }
        .hc-progress-wrap {
          margin-top: 12px;
        }
        .hc-progress-info {
          display: flex; align-items: center; gap: 4px;
          font-size: 12px; color: var(--text-muted);
          margin-bottom: 6px;
        }
        .hc-progress {
          width: 100%; height: 6px;
          border-radius: 3px;
          background: var(--line);
          overflow: hidden;
        }
        .hc-progress-fill {
          height: 100%;
          background: var(--primary);
          border-radius: 3px;
          transition: width .3s;
        }
        .hc-card.history.success .hc-progress-fill {
          background: var(--success);
        }
        .hc-card.history.expired .hc-progress-fill {
          background: var(--text-muted);
        }
        .hc-btn {
          margin-top: 12px;
          width: 100%;
          padding: 10px;
          border: none;
          border-radius: 8px;
          background: var(--primary);
          color: #fff;
          font-size: 14px; font-weight: 600;
          cursor: pointer; transition: all .2s;
        }
        .hc-btn:active { transform: scale(.98); }
        .hc-btn:disabled {
          background: var(--line);
          color: var(--text-muted);
          cursor: not-allowed;
        }
      `})]})}function D_(){var p,h,w,g,y;const e=ee(),[t,n]=x.useState(null),[r,i]=x.useState(!1),[a,o]=x.useState(null),[l,d]=x.useState(!1);async function c(){var b;try{const m=await U.get("/capp/parking-pay");n(m),(b=m.paymentMethods)!=null&&b.length&&o(m.paymentMethods[0].id)}catch(m){T.show({content:m.message,icon:"fail"})}}x.useEffect(()=>{c()},[]);async function u(){if(!(l||a==null)){d(!0);try{const b=await U.post("/capp/parking-pay",{usePoints:r,paymentMethod:a});T.show({content:b.message||"缴费成功",icon:"success"}),c()}catch(b){T.show({content:b.message,icon:"fail"})}finally{d(!1)}}}return s.jsxs("div",{className:"page parking-pay-page",children:[s.jsxs("header",{className:"pp-header",children:[s.jsx("button",{className:"pp-back",onClick:()=>e(-1),"aria-label":"返回",children:s.jsx(ue,{size:22})}),s.jsx("span",{className:"pp-title",children:"停车缴费"}),s.jsx("span",{className:"pp-placeholder"})]}),s.jsxs("div",{className:"pp-body",children:[s.jsxs("div",{className:"pp-plate-card",children:[s.jsx("div",{className:"pp-plate-icon",children:s.jsx(Lt,{size:24})}),s.jsxs("div",{className:"pp-plate-info",children:[s.jsx("span",{className:"pp-plate-label",children:"车牌号"}),s.jsx("span",{className:"pp-plate-num",children:(t==null?void 0:t.plate)||"——"})]})]}),s.jsxs("section",{className:"section card pp-info-card",children:[s.jsxs("div",{className:"pp-info-row",children:[s.jsx(Pe,{size:16,color:"var(--text-muted)"}),s.jsx("span",{className:"pp-info-label",children:"入场时间"}),s.jsx("span",{className:"pp-info-val",children:(t==null?void 0:t.inTime)||"——"})]}),s.jsx("div",{className:"pp-info-divider"}),s.jsxs("div",{className:"pp-info-row",children:[s.jsx(Pe,{size:16,color:"var(--text-muted)"}),s.jsx("span",{className:"pp-info-label",children:"停车时长"}),s.jsx("span",{className:"pp-info-val",children:(t==null?void 0:t.duration)||"——"})]})]}),s.jsxs("section",{className:"section card pp-fee-card",children:[s.jsx("div",{className:"section-head",style:{padding:"14px 16px 8px"},children:s.jsxs("div",{className:"section-title",children:[s.jsx("span",{className:"accent-bar"}),s.jsx("span",{children:"费用明细"})]})}),s.jsxs("div",{className:"pp-fee-list",children:[s.jsxs("div",{className:"pp-fee-row",children:[s.jsx("span",{className:"pp-fee-label",children:"原停车费"}),s.jsxs("span",{className:"pp-fee-val",children:["¥",((t==null?void 0:t.fee)??0).toFixed(2)]})]}),s.jsxs("div",{className:"pp-fee-row",children:[s.jsxs("span",{className:"pp-fee-label",children:["金币抵扣（",((p=t==null?void 0:t.discount)==null?void 0:p.points)??0,"金币 / ",((h=t==null?void 0:t.discount)==null?void 0:h.hours)??0,"小时）"]}),s.jsxs("span",{className:"pp-fee-val discount",children:["-¥",(((w=t==null?void 0:t.discount)==null?void 0:w.deduct)??0).toFixed(2)]})]}),s.jsx("div",{className:"pp-fee-divider"}),s.jsxs("div",{className:"pp-fee-row total",children:[s.jsx("span",{className:"pp-fee-label",children:"实付金额"}),s.jsxs("span",{className:"pp-fee-val total",children:["¥",((t==null?void 0:t.finalFee)??0).toFixed(2)]})]})]})]}),s.jsx("section",{className:"section card pp-points-card",children:s.jsxs("div",{className:"pp-points-row",children:[s.jsxs("div",{className:"pp-points-left",children:[s.jsx(ne,{size:18,color:"var(--accent-deep)"}),s.jsxs("div",{className:"pp-points-text",children:[s.jsx("span",{className:"pp-points-title",children:"使用金币抵扣"}),s.jsxs("span",{className:"pp-points-desc",children:["消耗",((g=t==null?void 0:t.discount)==null?void 0:g.points)??0,"金币抵扣",((y=t==null?void 0:t.discount)==null?void 0:y.hours)??0,"小时停车费"]})]})]}),s.jsxs("label",{className:"pp-checkbox",children:[s.jsx("input",{type:"checkbox",checked:r,onChange:b=>i(b.target.checked)}),s.jsx("span",{className:"pp-checkbox-box",children:r&&s.jsx(tt,{size:14,color:"#fff"})})]})]})}),s.jsxs("section",{className:"section card pp-pay-card",children:[s.jsx("div",{className:"section-head",style:{padding:"14px 16px 8px"},children:s.jsxs("div",{className:"section-title",children:[s.jsx("span",{className:"accent-bar"}),s.jsx("span",{children:"支付方式"})]})}),s.jsx("div",{className:"pp-pay-list",children:((t==null?void 0:t.paymentMethods)||[]).map(b=>s.jsxs("label",{className:`pp-pay-item ${a===b.id?"active":""}`,children:[s.jsx("span",{className:"pp-pay-name",children:b.name}),s.jsx("input",{type:"radio",name:"payment",checked:a===b.id,onChange:()=>o(b.id)}),s.jsx("span",{className:"pp-radio-box",children:a===b.id&&s.jsx("span",{className:"pp-radio-dot"})})]},b.id))})]}),s.jsx("button",{className:"pp-pay-btn",disabled:l||a==null,onClick:u,children:l?"支付中…":`确认缴费 ¥${((t==null?void 0:t.finalFee)??0).toFixed(2)}`})]}),s.jsx("style",{children:`
        .pp-header {
          display: flex; align-items: center; justify-content: space-between;
          padding: 10px 12px;
          background: var(--bg-elevated);
          border-bottom: 1px solid var(--line);
          position: sticky; top: 0; z-index: 10;
        }
        .pp-back, .pp-placeholder { width: 32px; height: 32px; }
        .pp-back {
          display: flex; align-items: center; justify-content: center;
          color: var(--ink); border: none; background: none; cursor: pointer;
        }
        .pp-title { font-size: 17px; font-weight: 700; color: var(--ink); }
        .pp-body { padding: 12px; padding-bottom: 100px; }
        .pp-plate-card {
          display: flex; align-items: center; gap: 14px;
          padding: 18px 16px;
          margin-bottom: 12px;
          border-radius: var(--radius-lg);
          background: linear-gradient(135deg, #1d4ed8 0%, #2563eb 60%, #3b82f6 100%);
          color: #fff;
          box-shadow: 0 4px 14px rgba(37, 99, 235, 0.25);
        }
        .pp-plate-icon {
          width: 48px; height: 48px;
          border-radius: 12px;
          background: rgba(255, 255, 255, 0.2);
          display: flex; align-items: center; justify-content: center;
        }
        .pp-plate-info { display: flex; flex-direction: column; gap: 4px; }
        .pp-plate-label { font-size: 12px; opacity: 0.85; }
        .pp-plate-num { font-size: 22px; font-weight: 700; letter-spacing: 1px; }
        .pp-info-card { padding: 4px 16px; }
        .pp-info-row {
          display: flex; align-items: center; gap: 8px;
          padding: 12px 0;
        }
        .pp-info-label { font-size: 14px; color: var(--text-muted); flex: 1; }
        .pp-info-val { font-size: 14px; font-weight: 600; color: var(--ink); }
        .pp-info-divider { height: 1px; background: var(--line-soft); }
        .pp-fee-card { padding: 0 0 14px; }
        .pp-fee-list { padding: 4px 16px 0; }
        .pp-fee-row {
          display: flex; align-items: center; justify-content: space-between;
          padding: 10px 0;
        }
        .pp-fee-label { font-size: 13px; color: var(--text-muted); }
        .pp-fee-val { font-size: 14px; font-weight: 600; color: var(--ink); }
        .pp-fee-val.discount { color: var(--success); }
        .pp-fee-divider { height: 1px; background: var(--line-soft); margin: 4px 0; }
        .pp-fee-row.total .pp-fee-label { font-size: 14px; font-weight: 600; color: var(--ink); }
        .pp-fee-val.total { font-size: 18px; color: var(--warning); }
        .pp-points-card { padding: 14px 16px; }
        .pp-points-row {
          display: flex; align-items: center; justify-content: space-between; gap: 10px;
        }
        .pp-points-left { display: flex; align-items: center; gap: 10px; min-width: 0; }
        .pp-points-text { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
        .pp-points-title { font-size: 14px; font-weight: 600; color: var(--ink); }
        .pp-points-desc { font-size: 12px; color: var(--text-muted); }
        .pp-checkbox { cursor: pointer; flex-shrink: 0; }
        .pp-checkbox input { display: none; }
        .pp-checkbox-box {
          display: flex; align-items: center; justify-content: center;
          width: 22px; height: 22px;
          border-radius: 6px;
          border: 1.5px solid var(--line);
          background: var(--bg);
          transition: all .2s;
        }
        .pp-checkbox input:checked + .pp-checkbox-box {
          background: var(--primary);
          border-color: var(--primary);
        }
        .pp-pay-card { padding: 0 0 6px; }
        .pp-pay-list { padding: 4px 16px 8px; }
        .pp-pay-item {
          display: flex; align-items: center; justify-content: space-between;
          padding: 12px 0;
          border-bottom: 1px solid var(--line-soft);
          cursor: pointer;
        }
        .pp-pay-item:last-child { border-bottom: none; }
        .pp-pay-name { font-size: 14px; color: var(--ink); }
        .pp-pay-item input { display: none; }
        .pp-radio-box {
          width: 20px; height: 20px;
          border-radius: 50%;
          border: 1.5px solid var(--line);
          display: flex; align-items: center; justify-content: center;
          transition: all .2s;
        }
        .pp-pay-item.active .pp-radio-box { border-color: var(--primary); }
        .pp-radio-dot {
          width: 10px; height: 10px;
          border-radius: 50%;
          background: var(--primary);
        }
        .pp-pay-btn {
          position: fixed; left: 12px; right: 12px; bottom: 16px;
          padding: 14px;
          border: none;
          border-radius: 12px;
          background: var(--primary);
          color: #fff;
          font-size: 16px; font-weight: 700;
          cursor: pointer;
          transition: all .2s;
          box-shadow: 0 4px 14px rgba(37, 99, 235, 0.3);
        }
        .pp-pay-btn:active { transform: scale(.98); }
        .pp-pay-btn:disabled {
          background: var(--line); color: var(--text-muted);
          box-shadow: none; cursor: not-allowed;
        }
      `})]})}function F_(){const e=ee(),[t,n]=x.useState(null),[r,i]=x.useState(1),[a,o]=x.useState(!1);async function l(){try{const p=await U.get("/capp/parking-exchange");n(p)}catch(p){T.show({content:p.message,icon:"fail"})}}x.useEffect(()=>{l()},[]);async function d(){if(!(a||r<=0)){o(!0);try{const p=await U.post("/capp/parking-exchange",{hours:r});T.show({content:p.message||"兑换成功",icon:"success"}),i(1),l()}catch(p){T.show({content:p.message,icon:"fail"})}finally{o(!1)}}}const c=(t==null?void 0:t.exchangeRate)??500,u=r*c;return s.jsxs("div",{className:"page parking-exchange-page",children:[s.jsxs("header",{className:"pe-header",children:[s.jsx("button",{className:"pe-back",onClick:()=>e(-1),"aria-label":"返回",children:s.jsx(ue,{size:22})}),s.jsx("span",{className:"pe-title",children:"金币兑换停车时长"}),s.jsx("span",{className:"pe-placeholder"})]}),s.jsxs("div",{className:"pe-body",children:[s.jsxs("div",{className:"pe-points-card",children:[s.jsx("div",{className:"pe-points-glow"}),s.jsx("div",{className:"pe-points-icon",children:s.jsx(ne,{size:26})}),s.jsx("span",{className:"pe-points-label",children:"当前金币"}),s.jsx("span",{className:"pe-points-val",children:(t==null?void 0:t.currentPoints)??0}),s.jsxs("span",{className:"pe-points-level",children:[(t==null?void 0:t.level)||"普通会员"," · 每月",(t==null?void 0:t.freeHours)??0,"小时免费停车"]})]}),s.jsxs("section",{className:"section card pe-rate-card",children:[s.jsxs("div",{className:"pe-rate-row",children:[s.jsxs("div",{className:"pe-rate-block",children:[s.jsx(ne,{size:18,color:"var(--accent-deep)"}),s.jsx("span",{className:"pe-rate-val",children:c}),s.jsx("span",{className:"pe-rate-unit",children:"金币"})]}),s.jsx(tw,{size:18,color:"var(--text-muted)"}),s.jsxs("div",{className:"pe-rate-block",children:[s.jsx(Pe,{size:18,color:"var(--primary)"}),s.jsx("span",{className:"pe-rate-val",children:"1"}),s.jsx("span",{className:"pe-rate-unit",children:"小时"})]})]}),s.jsx("p",{className:"pe-rate-tip",children:"兑换后停车时长将自动抵扣停车费"})]}),s.jsxs("section",{className:"section card pe-exchange-card",children:[s.jsx("div",{className:"section-head",style:{padding:"14px 16px 8px"},children:s.jsxs("div",{className:"section-title",children:[s.jsx("span",{className:"accent-bar"}),s.jsx("span",{children:"立即兑换"})]})}),s.jsxs("div",{className:"pe-input-wrap",children:[s.jsx("button",{className:"pe-step-btn",onClick:()=>i(p=>Math.max(1,p-1)),disabled:r<=1,children:"−"}),s.jsxs("div",{className:"pe-input-box",children:[s.jsx("input",{type:"number",value:r,min:1,onChange:p=>i(Math.max(1,parseInt(p.target.value)||1))}),s.jsx("span",{className:"pe-input-unit",children:"小时"})]}),s.jsx("button",{className:"pe-step-btn",onClick:()=>i(p=>p+1),children:"+"})]}),s.jsxs("div",{className:"pe-cost-row",children:[s.jsx("span",{className:"pe-cost-label",children:"需要金币"}),s.jsxs("span",{className:"pe-cost-val",children:[u," 金币"]})]}),s.jsx("button",{className:"pe-exchange-btn",disabled:a||!t||u>((t==null?void 0:t.currentPoints)??0),onClick:d,children:a?"兑换中…":"确认兑换"})]}),s.jsxs("section",{className:"section card pe-records-card",children:[s.jsx("div",{className:"section-head",style:{padding:"14px 16px 8px"},children:s.jsxs("div",{className:"section-title",children:[s.jsx("span",{className:"accent-bar"}),s.jsx("span",{children:"兑换记录"})]})}),((t==null?void 0:t.records)||[]).length?s.jsx("div",{className:"pe-records-list",children:((t==null?void 0:t.records)||[]).map(p=>s.jsxs("div",{className:"pe-record-item",children:[s.jsx("div",{className:"pe-record-icon",children:s.jsx(Lt,{size:16})}),s.jsxs("div",{className:"pe-record-info",children:[s.jsx("span",{className:"pe-record-plate",children:p.plate}),s.jsx("span",{className:"pe-record-time",children:p.time})]}),s.jsxs("div",{className:"pe-record-cost",children:[s.jsxs("span",{className:"pe-record-points",children:["-",p.points,"金币"]}),s.jsxs("span",{className:"pe-record-hours",children:["+",p.hours,"小时"]})]})]},p.id))}):s.jsxs("div",{className:"empty-state",children:[s.jsx(Lt,{size:36,color:"var(--ink-4)"}),s.jsx("span",{className:"empty-text",children:"暂无兑换记录"})]})]})]}),s.jsx("style",{children:`
        .pe-header {
          display: flex; align-items: center; justify-content: space-between;
          padding: 10px 12px;
          background: var(--bg-elevated);
          border-bottom: 1px solid var(--line);
          position: sticky; top: 0; z-index: 10;
        }
        .pe-back, .pe-placeholder { width: 32px; height: 32px; }
        .pe-back {
          display: flex; align-items: center; justify-content: center;
          color: var(--ink); border: none; background: none; cursor: pointer;
        }
        .pe-title { font-size: 17px; font-weight: 700; color: var(--ink); }
        .pe-body { padding: 12px; padding-bottom: 24px; }
        .pe-points-card {
          position: relative;
          padding: 24px 20px;
          margin-bottom: 12px;
          border-radius: var(--radius-lg);
          overflow: hidden;
          background: linear-gradient(135deg, #1d4ed8 0%, #2563eb 55%, #3b82f6 100%);
          color: #fff;
          text-align: center;
          box-shadow: 0 4px 14px rgba(37, 99, 235, 0.25);
        }
        .pe-points-glow {
          position: absolute; inset: 0;
          background:
            radial-gradient(100% 80% at 100% 0%, rgba(201, 168, 106, 0.22) 0%, transparent 55%),
            radial-gradient(80% 60% at 0% 100%, rgba(255, 255, 255, 0.08) 0%, transparent 55%);
        }
        .pe-points-icon {
          position: relative;
          width: 56px; height: 56px;
          margin: 0 auto 8px;
          border-radius: 16px;
          background: rgba(255, 255, 255, 0.2);
          display: flex; align-items: center; justify-content: center;
        }
        .pe-points-label { position: relative; font-size: 12px; opacity: 0.85; }
        .pe-points-val {
          position: relative;
          display: block;
          font-size: 32px; font-weight: 700;
          margin-top: 2px;
        }
        .pe-points-level {
          position: relative;
          display: block;
          margin-top: 6px;
          font-size: 12px;
          opacity: 0.9;
        }
        .pe-rate-card { padding: 18px 16px; }
        .pe-rate-row {
          display: flex; align-items: center; justify-content: center; gap: 16px;
        }
        .pe-rate-block {
          display: flex; align-items: center; gap: 4px;
        }
        .pe-rate-val { font-size: 22px; font-weight: 700; color: var(--ink); }
        .pe-rate-unit { font-size: 12px; color: var(--text-muted); }
        .pe-rate-tip {
          text-align: center;
          margin-top: 10px;
          font-size: 12px; color: var(--text-muted);
        }
        .pe-exchange-card { padding: 0 0 16px; }
        .pe-input-wrap {
          display: flex; align-items: center; justify-content: center; gap: 14px;
          padding: 8px 16px 14px;
        }
        .pe-step-btn {
          width: 36px; height: 36px;
          border-radius: 50%;
          border: 1.5px solid var(--line);
          background: var(--bg-elevated);
          color: var(--ink);
          font-size: 20px; font-weight: 600;
          cursor: pointer;
          transition: all .2s;
        }
        .pe-step-btn:active { transform: scale(.95); }
        .pe-step-btn:disabled { opacity: 0.4; cursor: not-allowed; }
        .pe-input-box {
          display: flex; align-items: baseline; gap: 4px;
          padding: 8px 16px;
          border-radius: 10px;
          background: var(--bg);
          border: 1px solid var(--line);
        }
        .pe-input-box input {
          width: 60px;
          border: none; outline: none; background: none;
          font-size: 20px; font-weight: 700;
          color: var(--ink);
          text-align: center;
        }
        .pe-input-unit { font-size: 13px; color: var(--text-muted); }
        .pe-cost-row {
          display: flex; align-items: center; justify-content: space-between;
          padding: 10px 16px;
          margin: 0 16px;
          border-radius: 8px;
          background: var(--primary-soft);
        }
        .pe-cost-label { font-size: 13px; color: var(--text-muted); }
        .pe-cost-val { font-size: 14px; font-weight: 700; color: var(--accent-deep); }
        .pe-exchange-btn {
          display: block;
          margin: 14px 16px 0;
          width: calc(100% - 32px);
          padding: 13px;
          border: none;
          border-radius: 12px;
          background: var(--primary);
          color: #fff;
          font-size: 16px; font-weight: 700;
          cursor: pointer;
          transition: all .2s;
        }
        .pe-exchange-btn:active { transform: scale(.98); }
        .pe-exchange-btn:disabled {
          background: var(--line); color: var(--text-muted); cursor: not-allowed;
        }
        .pe-records-card { padding: 0 0 8px; }
        .pe-records-list { padding: 4px 16px 8px; }
        .pe-record-item {
          display: flex; align-items: center; gap: 10px;
          padding: 12px 0;
          border-bottom: 1px solid var(--line-soft);
        }
        .pe-record-item:last-child { border-bottom: none; }
        .pe-record-icon {
          width: 32px; height: 32px;
          border-radius: 8px;
          background: var(--primary-soft);
          color: var(--primary);
          display: flex; align-items: center; justify-content: center;
          flex-shrink: 0;
        }
        .pe-record-info { flex: 1; display: flex; flex-direction: column; gap: 2px; min-width: 0; }
        .pe-record-plate { font-size: 14px; font-weight: 600; color: var(--ink); }
        .pe-record-time { font-size: 11px; color: var(--text-muted); }
        .pe-record-cost { display: flex; flex-direction: column; align-items: flex-end; gap: 2px; }
        .pe-record-points { font-size: 13px; font-weight: 600; color: var(--warning); }
        .pe-record-hours { font-size: 12px; color: var(--success); }
      `})]})}function B_(){const e=ee(),[t,n]=x.useState(null),[r,i]=x.useState(null);async function a(){try{const u=await U.get("/capp/photo-points");n(u)}catch(u){T.show({content:u.message,icon:"fail"})}}x.useEffect(()=>{a()},[]);async function o(u){if(!(u.uploaded||r!=null)){i(u.id);try{const p=await U.post("/capp/photo-points",{activityId:u.id});T.show({content:p.message||`获得${p.points}金币`,icon:"success"}),a()}catch(p){T.show({content:p.message,icon:"fail"})}finally{i(null)}}}const l=(t==null?void 0:t.todayUploaded)??0,d=(t==null?void 0:t.todayLimit)??0,c=d>0?Math.min(100,l/d*100):0;return s.jsxs("div",{className:"page photo-points-page",children:[s.jsxs("header",{className:"php-header",children:[s.jsx("button",{className:"php-back",onClick:()=>e(-1),"aria-label":"返回",children:s.jsx(ue,{size:22})}),s.jsx("span",{className:"php-title",children:"拍照金币"}),s.jsx("span",{className:"php-placeholder"})]}),s.jsxs("div",{className:"php-body",children:[s.jsxs("div",{className:"php-progress-card",children:[s.jsx("div",{className:"php-progress-glow"}),s.jsxs("div",{className:"php-progress-top",children:[s.jsx("div",{className:"php-progress-icon",children:s.jsx(Ri,{size:26})}),s.jsxs("div",{className:"php-progress-info",children:[s.jsx("span",{className:"php-progress-label",children:"今日已拍照"}),s.jsxs("span",{className:"php-progress-val",children:[l," / ",d]})]}),s.jsxs("div",{className:"php-points-info",children:[s.jsx(ne,{size:16,color:"#fbbf24"}),s.jsxs("span",{children:["+",(t==null?void 0:t.pointsPerPhoto)??0,"/张"]})]})]}),s.jsx("div",{className:"php-progress-bar",children:s.jsx("div",{className:"php-progress-fill",style:{width:`${c}%`}})}),s.jsxs("p",{className:"php-progress-tip",children:["每完成一次拍照可获得",(t==null?void 0:t.pointsPerPhoto)??0,"金币，每日上限",d,"次"]})]}),s.jsxs("section",{className:"section card php-activities-card",children:[s.jsx("div",{className:"section-head",style:{padding:"14px 16px 8px"},children:s.jsxs("div",{className:"section-title",children:[s.jsx("span",{className:"accent-bar"}),s.jsx("span",{children:"拍照任务"})]})}),((t==null?void 0:t.activities)||[]).length?s.jsx("div",{className:"php-activities-list",children:((t==null?void 0:t.activities)||[]).map(u=>s.jsxs("div",{className:`php-activity-item ${u.uploaded?"uploaded":""}`,children:[s.jsx("div",{className:"php-activity-icon",children:u.uploaded?s.jsx(tt,{size:20}):s.jsx(ok,{size:20})}),s.jsxs("div",{className:"php-activity-info",children:[s.jsx("span",{className:"php-activity-title",children:u.title}),s.jsx("span",{className:"php-activity-desc",children:u.desc}),s.jsxs("span",{className:"php-activity-points",children:[s.jsx(ne,{size:11}),"+",u.points,"金币"]})]}),s.jsx("button",{className:"php-activity-btn",disabled:u.uploaded||r===u.id,onClick:()=>o(u),children:u.uploaded?"已完成":r===u.id?"上传中…":"拍照"})]},u.id))}):s.jsxs("div",{className:"empty-state",children:[s.jsx(Ri,{size:36,color:"var(--ink-4)"}),s.jsx("span",{className:"empty-text",children:"暂无拍照任务"})]})]})]}),s.jsx("style",{children:`
        .php-header {
          display: flex; align-items: center; justify-content: space-between;
          padding: 10px 12px;
          background: var(--bg-elevated);
          border-bottom: 1px solid var(--line);
          position: sticky; top: 0; z-index: 10;
        }
        .php-back, .php-placeholder { width: 32px; height: 32px; }
        .php-back {
          display: flex; align-items: center; justify-content: center;
          color: var(--ink); border: none; background: none; cursor: pointer;
        }
        .php-title { font-size: 17px; font-weight: 700; color: var(--ink); }
        .php-body { padding: 12px; padding-bottom: 24px; }
        .php-progress-card {
          position: relative;
          padding: 18px 18px 16px;
          margin-bottom: 12px;
          border-radius: var(--radius-lg);
          overflow: hidden;
          background: linear-gradient(135deg, #1d4ed8 0%, #2563eb 55%, #3b82f6 100%);
          color: #fff;
          box-shadow: 0 4px 14px rgba(37, 99, 235, 0.25);
        }
        .php-progress-glow {
          position: absolute; inset: 0;
          background:
            radial-gradient(100% 80% at 100% 0%, rgba(201, 168, 106, 0.22) 0%, transparent 55%),
            radial-gradient(80% 60% at 0% 100%, rgba(255, 255, 255, 0.08) 0%, transparent 55%);
        }
        .php-progress-top {
          position: relative;
          display: flex; align-items: center; gap: 12px;
        }
        .php-progress-icon {
          width: 48px; height: 48px;
          border-radius: 12px;
          background: rgba(255, 255, 255, 0.2);
          display: flex; align-items: center; justify-content: center;
          flex-shrink: 0;
        }
        .php-progress-info { flex: 1; display: flex; flex-direction: column; gap: 2px; }
        .php-progress-label { font-size: 12px; opacity: 0.85; }
        .php-progress-val { font-size: 20px; font-weight: 700; }
        .php-points-info {
          display: flex; align-items: center; gap: 4px;
          padding: 6px 10px;
          border-radius: 14px;
          background: rgba(255, 255, 255, 0.2);
          font-size: 12px; font-weight: 600;
        }
        .php-progress-bar {
          position: relative;
          margin-top: 16px;
          height: 6px;
          border-radius: 3px;
          background: rgba(255, 255, 255, 0.2);
          overflow: hidden;
        }
        .php-progress-fill {
          height: 100%;
          border-radius: 3px;
          background: linear-gradient(90deg, #fbbf24, #f59e0b);
          transition: width .3s;
        }
        .php-progress-tip {
          position: relative;
          margin-top: 10px;
          font-size: 12px; opacity: 0.85;
        }
        .php-activities-card { padding: 0 0 8px; }
        .php-activities-list { padding: 4px 16px 8px; }
        .php-activity-item {
          display: flex; align-items: center; gap: 12px;
          padding: 14px 0;
          border-bottom: 1px solid var(--line-soft);
        }
        .php-activity-item:last-child { border-bottom: none; }
        .php-activity-icon {
          width: 40px; height: 40px;
          border-radius: 10px;
          background: var(--primary-soft);
          color: var(--primary);
          display: flex; align-items: center; justify-content: center;
          flex-shrink: 0;
        }
        .php-activity-item.uploaded .php-activity-icon {
          background: var(--success-soft);
          color: var(--success);
        }
        .php-activity-info { flex: 1; display: flex; flex-direction: column; gap: 3px; min-width: 0; }
        .php-activity-title { font-size: 14px; font-weight: 600; color: var(--ink); }
        .php-activity-desc { font-size: 12px; color: var(--text-muted); }
        .php-activity-points {
          display: flex; align-items: center; gap: 2px;
          font-size: 11px; font-weight: 600; color: var(--accent-deep);
        }
        .php-activity-btn {
          flex-shrink: 0;
          padding: 7px 16px;
          border: none;
          border-radius: 16px;
          background: var(--primary);
          color: #fff;
          font-size: 12px; font-weight: 600;
          cursor: pointer;
          transition: all .2s;
        }
        .php-activity-btn:active { transform: scale(.96); }
        .php-activity-btn:disabled {
          background: var(--line);
          color: var(--text-muted);
          cursor: not-allowed;
        }
        .php-activity-item.uploaded .php-activity-btn {
          background: var(--success-soft);
          color: var(--success);
        }
      `})]})}const V_={id:1,name:"满100减20优惠券",points:200,cash:0,originalPrice:20,stock:1e3,category:"优惠券",description:"泓盈商场通用券，全场大部分商户可使用，单笔消费满100元即可抵扣20元，有效期长达6个月。",details:[{label:"适用范围",value:"全场通用"},{label:"有效期",value:"6个月"},{label:"最低消费",value:"100元"},{label:"使用限制",value:"不与其他优惠同享"}],images:[],giftType:"coupon",exchangeMode:"pure_points",couponInfo:{usageInstructions:["1. 本券仅限泓盈商场内商户使用","2. 单笔消费满100元可使用本券","3. 本券不与其他优惠同享","4. 有效期内可使用，过期作废","5. 优惠券兑换后不支持退换"],expireDate:"2026-12-31",merchantList:["泓盈商场全场商户","泓盈超市","泓盈餐饮广场"]}};function U_(){var b;const{id:e}=_2(),t=ee(),[n,r]=x.useState(null),[i,a]=x.useState(!1),[o,l]=x.useState(!1),d=((b=Ro())==null?void 0:b.points)??0;x.useEffect(()=>{r(V_),e&&U.get(`/capp/goods-detail/${e}`).then(m=>r(m)).catch(m=>console.error(m))},[e]);const c=m=>({physical:"实物礼品",coupon:"优惠券",parking:"停车券"})[m]||m,u=m=>({physical:"#faad14",coupon:"#52c41a",parking:"#1890ff"})[m]||"#999",p=()=>n?d<n.points?{canExchange:!1,reason:`积分不足，需要${n.points}积分`}:n.exchangeMode==="mixed"&&n.cash?{canExchange:!0,reason:""}:{canExchange:!0,reason:""}:{canExchange:!1,reason:"商品信息加载中"},h=()=>{const m=p();if(!m.canExchange){T.show({content:m.reason,icon:"fail"});return}l(!0)},w=async()=>{if(!(i||!n)){a(!0);try{const m=await U.post(`/capp/goods-exchange/${e}`);T.show({content:m.message||"兑换成功",icon:"success"}),l(!1),m.orderNo&&t(`/mall/order/${m.orderNo}`)}catch(m){T.show({content:m.message,icon:"fail"})}finally{a(!1)}}},g=((n==null?void 0:n.stock)??0)<=0,y=p();return s.jsxs("div",{className:"page goods-detail-page",children:[s.jsxs("header",{className:"gd-header",children:[s.jsx("button",{className:"gd-back",onClick:()=>t(-1),"aria-label":"返回",children:s.jsx(ue,{size:22})}),s.jsx("span",{className:"gd-title",children:"商品详情"}),s.jsx("span",{className:"gd-placeholder"})]}),s.jsxs("div",{className:"gd-body",children:[s.jsxs("div",{className:"gd-hero",style:{background:`linear-gradient(135deg, ${u((n==null?void 0:n.giftType)||"physical")}cc 0%, ${u((n==null?void 0:n.giftType)||"physical")} 100%)`},children:[s.jsx("div",{className:"gd-hero-glow"}),s.jsx("div",{className:"gd-hero-icon",children:s.jsx(pe,{size:48})}),s.jsx("span",{className:"gd-hero-cat",children:(n==null?void 0:n.category)||"精选好物"}),s.jsx("span",{className:"gift-type-tag",style:{background:u((n==null?void 0:n.giftType)||"physical")},children:c((n==null?void 0:n.giftType)||"physical")})]}),s.jsxs("section",{className:"section card gd-info-card",children:[s.jsx("h1",{className:"gd-name",children:(n==null?void 0:n.name)||"——"}),s.jsxs("div",{className:"gd-price-row",children:[(n==null?void 0:n.exchangeMode)==="mixed"&&(n!=null&&n.cash)?s.jsxs("div",{className:"mixed-price-display",children:[s.jsxs("div",{className:"mixed-price-item",children:[s.jsx(ne,{size:18,color:"#faad14"}),s.jsx("span",{className:"gd-points-val",children:n.points}),s.jsx("span",{className:"gd-points-unit",children:"积分"})]}),s.jsx("span",{className:"mixed-plus",children:"+"}),s.jsxs("div",{className:"mixed-price-item",children:[s.jsxs("span",{className:"cash-val",children:["¥",n.cash]}),s.jsx("span",{className:"cash-unit",children:"现金"})]})]}):s.jsxs("div",{className:"gd-points-price",children:[s.jsx(ne,{size:18,color:"var(--accent-deep)"}),s.jsx("span",{className:"gd-points-val",children:(n==null?void 0:n.points)??0}),s.jsx("span",{className:"gd-points-unit",children:"金币"})]}),n!=null&&n.originalPrice?s.jsxs("span",{className:"gd-original",children:["¥",n.originalPrice.toFixed(2)]}):null]}),s.jsxs("div",{className:"gd-meta-row",children:[s.jsxs("div",{className:"gd-stock",children:[s.jsx(Xt,{size:14,color:"var(--text-muted)"}),s.jsxs("span",{children:["库存：",g?"0":n==null?void 0:n.stock,"件"]})]}),g&&s.jsx("span",{className:"gd-soldout-tag",children:"已兑完"})]}),s.jsxs("div",{className:"user-points-hint",children:[s.jsx("span",{children:"当前积分："}),s.jsx("span",{className:"user-points-val",children:d.toLocaleString()}),n&&d<n.points&&s.jsxs("span",{className:"points-not-enough",children:["（积分不足，还差",(n.points-d).toLocaleString(),"积分）"]})]})]}),(n==null?void 0:n.giftType)==="coupon"&&n.couponInfo&&s.jsxs("section",{className:"section card gd-coupon-card",children:[s.jsx("div",{className:"section-head",style:{padding:"14px 16px 8px"},children:s.jsxs("div",{className:"section-title",children:[s.jsx(kx,{size:16,color:"#52c41a"}),s.jsx("span",{children:"优惠券信息"})]})}),s.jsxs("div",{className:"coupon-preview",children:[s.jsxs("div",{className:"coupon-left",children:[s.jsxs("div",{className:"coupon-amount",children:[s.jsx("span",{className:"currency",children:"¥"}),s.jsx("span",{className:"amount",children:"20"})]}),s.jsx("div",{className:"coupon-condition",children:"满100元可用"})]}),s.jsxs("div",{className:"coupon-right",children:[s.jsx("div",{className:"coupon-title",children:n.name}),s.jsxs("div",{className:"coupon-expire",children:[s.jsx(Pe,{size:12})," 有效期至 ",n.couponInfo.expireDate]})]})]})]}),(n==null?void 0:n.giftType)==="parking"&&n.parkingInfo&&s.jsxs("section",{className:"section card gd-parking-card",children:[s.jsx("div",{className:"section-head",style:{padding:"14px 16px 8px"},children:s.jsxs("div",{className:"section-title",children:[s.jsx(Pe,{size:16,color:"#1890ff"}),s.jsx("span",{children:"停车券信息"})]})}),s.jsxs("div",{className:"parking-preview",children:[s.jsxs("div",{className:"parking-hours-big",children:[n.parkingInfo.validHours,"小时"]}),s.jsxs("div",{className:"parking-lot-info",children:[s.jsx(rn,{size:14})," ",n.parkingInfo.parkingLot]}),s.jsxs("div",{className:"parking-expire",children:["有效期至 ",n.parkingInfo.expireDate]})]})]}),s.jsxs("section",{className:"section card gd-desc-card",children:[s.jsx("div",{className:"section-head",style:{padding:"14px 16px 8px"},children:s.jsxs("div",{className:"section-title",children:[s.jsx("span",{className:"accent-bar"}),s.jsx("span",{children:"商品介绍"})]})}),s.jsx("p",{className:"gd-desc-text",children:(n==null?void 0:n.description)||"暂无介绍"})]}),(n==null?void 0:n.giftType)==="coupon"&&n.couponInfo&&s.jsxs("section",{className:"section card gd-instructions-card",children:[s.jsx("div",{className:"section-head",style:{padding:"14px 16px 8px"},children:s.jsxs("div",{className:"section-title",children:[s.jsx("span",{className:"accent-bar"}),s.jsx("span",{children:"使用说明"})]})}),s.jsx("div",{className:"instructions-list",children:n.couponInfo.usageInstructions.map((m,v)=>s.jsx("div",{className:"instruction-item",children:m},v))})]}),s.jsxs("section",{className:"section card gd-details-card",children:[s.jsx("div",{className:"section-head",style:{padding:"14px 16px 8px"},children:s.jsxs("div",{className:"section-title",children:[s.jsx("span",{className:"accent-bar"}),s.jsx("span",{children:"规格参数"})]})}),((n==null?void 0:n.details)||[]).length?s.jsx("div",{className:"gd-details-list",children:((n==null?void 0:n.details)||[]).map((m,v)=>s.jsxs("div",{className:"gd-detail-row",children:[s.jsx("span",{className:"gd-detail-label",children:m.label}),s.jsx("span",{className:"gd-detail-val",children:m.value})]},v))}):s.jsxs("div",{className:"empty-state",children:[s.jsx(Xt,{size:36,color:"var(--ink-4)"}),s.jsx("span",{className:"empty-text",children:"暂无规格信息"})]})]})]}),s.jsxs("div",{className:"gd-action-bar",children:[s.jsx("div",{className:"gd-action-price",children:(n==null?void 0:n.exchangeMode)==="mixed"&&(n!=null&&n.cash)?s.jsxs(s.Fragment,{children:[s.jsx(ne,{size:16,color:"var(--accent-deep)"}),s.jsx("span",{className:"gd-action-val",children:n.points}),s.jsx("span",{className:"gd-action-unit",children:"积分"}),s.jsx("span",{className:"mixed-sep",children:"+"}),s.jsxs("span",{className:"cash-action-val",children:["¥",n.cash]})]}):s.jsxs(s.Fragment,{children:[s.jsx(ne,{size:16,color:"var(--accent-deep)"}),s.jsx("span",{className:"gd-action-val",children:(n==null?void 0:n.points)??0}),s.jsx("span",{className:"gd-action-unit",children:"金币"})]})}),s.jsx("button",{className:`gd-action-btn ${g?"soldout":""} ${y.canExchange?"":"disabled"}`,disabled:g||i||!y.canExchange,onClick:h,children:g?s.jsxs(s.Fragment,{children:[s.jsx(tt,{size:16}),"已兑完"]}):i?"兑换中…":y.canExchange?"立即兑换":y.reason||"无法兑换"})]}),o&&n&&s.jsx("div",{className:"modal-overlay",onClick:()=>!i&&l(!1),children:s.jsxs("div",{className:"modal-content",onClick:m=>m.stopPropagation(),children:[s.jsx("div",{className:"modal-title",children:"确认兑换"}),s.jsxs("div",{className:"modal-body",children:[s.jsxs("div",{className:"confirm-goods",children:[s.jsx(pe,{size:40,color:"#faad14"}),s.jsxs("div",{className:"confirm-goods-info",children:[s.jsx("div",{className:"confirm-goods-name",children:n.name}),s.jsx("div",{className:"confirm-goods-stock",children:"库存充足"})]})]}),s.jsx("div",{className:"confirm-price",children:n.exchangeMode==="mixed"&&n.cash?s.jsxs("div",{className:"confirm-mixed",children:[s.jsxs("span",{className:"confirm-points",children:[s.jsx(ne,{size:14})," ",n.points," 积分"]}),s.jsx("span",{className:"confirm-plus",children:"+"}),s.jsxs("span",{className:"confirm-cash",children:["¥",n.cash]})]}):s.jsxs("div",{className:"confirm-points",children:[s.jsx(ne,{size:16})," ",n.points," 积分"]})}),s.jsxs("div",{className:"confirm-user-points",children:["当前积分：",d.toLocaleString(),n.exchangeMode!=="mixed"&&d>=n.points&&s.jsx("span",{className:"enough-tip",children:" 足够兑换"})]}),n.giftType==="coupon"&&s.jsxs("div",{className:"confirm-notice",children:[s.jsx(dh,{size:14}),s.jsx("span",{children:"兑换成功后券码将发送至您的账户，请注意查收"})]}),n.giftType==="parking"&&s.jsxs("div",{className:"confirm-notice",children:[s.jsx(dh,{size:14}),s.jsx("span",{children:"停车券需在有效期内使用，过期作废"})]})]}),s.jsxs("div",{className:"modal-actions",children:[s.jsx("button",{className:"modal-btn cancel",onClick:()=>!i&&l(!1),disabled:i,children:"取消"}),s.jsx("button",{className:"modal-btn confirm",onClick:w,disabled:i,children:i?"兑换中…":"确认兑换"})]})]})}),s.jsx("style",{children:`
        .gd-header {
          display: flex; align-items: center; justify-content: space-between;
          padding: 10px 12px;
          background: var(--bg-elevated);
          border-bottom: 1px solid var(--line);
          position: sticky; top: 0; z-index: 10;
        }
        .gd-back, .gd-placeholder { width: 32px; height: 32px; }
        .gd-back {
          display: flex; align-items: center; justify-content: center;
          color: var(--ink); border: none; background: none; cursor: pointer;
        }
        .gd-title { font-size: 17px; font-weight: 700; color: var(--ink); }
        .gd-body { padding: 12px; padding-bottom: 100px; }
        .gd-hero {
          position: relative;
          padding: 36px 20px;
          margin-bottom: 12px;
          border-radius: var(--radius-lg);
          overflow: hidden;
          color: #fff;
          text-align: center;
          box-shadow: 0 4px 14px rgba(0, 0, 0, 0.15);
        }
        .gd-hero-glow {
          position: absolute; inset: 0;
          background:
            radial-gradient(100% 80% at 100% 0%, rgba(255, 255, 255, 0.15) 0%, transparent 55%),
            radial-gradient(80% 60% at 0% 100%, rgba(255, 255, 255, 0.08) 0%, transparent 55%);
        }
        .gd-hero-icon {
          position: relative;
          width: 88px; height: 88px;
          margin: 0 auto 10px;
          border-radius: 24px;
          background: rgba(255, 255, 255, 0.2);
          display: flex; align-items: center; justify-content: center;
        }
        .gd-hero-cat {
          position: relative;
          display: inline-block;
          padding: 4px 12px;
          border-radius: 12px;
          background: rgba(255, 255, 255, 0.2);
          font-size: 12px;
        }
        .gift-type-tag {
          position: absolute;
          top: 12px;
          right: 12px;
          padding: 4px 10px;
          border-radius: 12px;
          font-size: 11px;
          background: rgba(255, 255, 255, 0.3);
        }
        .gd-info-card { padding: 16px; }
        .gd-name {
          margin: 0;
          font-size: 18px; font-weight: 700;
          color: var(--ink);
          line-height: 1.4;
        }
        .gd-price-row {
          display: flex; align-items: baseline; gap: 10px;
          margin-top: 10px;
          flex-wrap: wrap;
        }
        .gd-points-price {
          display: flex; align-items: baseline; gap: 3px;
        }
        .gd-points-val { font-size: 26px; font-weight: 700; color: var(--accent-deep); }
        .gd-points-unit { font-size: 13px; color: var(--accent-deep); font-weight: 600; }
        .gd-original {
          font-size: 13px; color: var(--text-muted);
          text-decoration: line-through;
        }
        .mixed-price-display {
          display: flex;
          align-items: center;
          gap: 8px;
        }
        .mixed-price-item {
          display: flex;
          align-items: baseline;
          gap: 2px;
        }
        .mixed-plus {
          color: #999;
          font-weight: 600;
        }
        .cash-val {
          font-size: 20px;
          font-weight: 700;
          color: #f56c6c;
        }
        .cash-unit {
          font-size: 12px;
          color: #f56c6c;
          font-weight: 600;
        }
        .gd-meta-row {
          display: flex; align-items: center; gap: 10px;
          margin-top: 12px;
        }
        .gd-stock {
          display: flex; align-items: center; gap: 4px;
          font-size: 12px; color: var(--text-muted);
        }
        .gd-soldout-tag {
          padding: 2px 8px;
          border-radius: 10px;
          background: var(--line);
          color: var(--text-muted);
          font-size: 11px;
        }
        .user-points-hint {
          margin-top: 12px;
          padding: 10px 12px;
          background: #f9f9f9;
          border-radius: 8px;
          font-size: 13px;
          color: #666;
        }
        .user-points-val {
          font-weight: 600;
          color: #faad14;
        }
        .points-not-enough {
          color: #f56c6c;
        }
        .gd-coupon-card { padding: 0; }
        .coupon-preview {
          display: flex;
          align-items: stretch;
          margin: 12px 16px 16px;
          border-radius: 12px;
          overflow: hidden;
          box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
        }
        .coupon-left {
          flex: 0 0 120px;
          background: linear-gradient(135deg, #ff7875 0%, #f5222d 100%);
          color: #fff;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 16px;
          position: relative;
        }
        .coupon-left::after {
          content: '';
          position: absolute;
          right: -6px;
          top: 50%;
          transform: translateY(-50%);
          width: 12px;
          height: 12px;
          background: #fff;
          border-radius: 50%;
        }
        .coupon-amount {
          display: flex;
          align-items: baseline;
        }
        .coupon-amount .currency {
          font-size: 20px;
          font-weight: 600;
        }
        .coupon-amount .amount {
          font-size: 36px;
          font-weight: 700;
          line-height: 1;
        }
        .coupon-condition {
          font-size: 12px;
          margin-top: 4px;
          opacity: 0.9;
        }
        .coupon-right {
          flex: 1;
          background: #fff;
          padding: 16px;
          display: flex;
          flex-direction: column;
          justify-content: center;
        }
        .coupon-title {
          font-size: 16px;
          font-weight: 600;
          color: #333;
          margin-bottom: 8px;
        }
        .coupon-expire {
          display: flex;
          align-items: center;
          gap: 4px;
          font-size: 12px;
          color: #999;
        }
        .gd-parking-card { padding: 0; }
        .parking-preview {
          margin: 12px 16px 16px;
          padding: 24px;
          background: linear-gradient(135deg, #e6f7ff 0%, #bae7ff 100%);
          border-radius: 12px;
          text-align: center;
        }
        .parking-hours-big {
          font-size: 32px;
          font-weight: 700;
          color: #1890ff;
          margin-bottom: 12px;
        }
        .parking-lot-info {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 4px;
          font-size: 14px;
          color: #666;
          margin-bottom: 8px;
        }
        .parking-expire {
          font-size: 12px;
          color: #999;
        }
        .gd-desc-card { padding: 0 0 14px; }
        .gd-desc-text {
          padding: 4px 16px 0;
          margin: 0;
          font-size: 14px;
          line-height: 1.7;
          color: var(--ink);
        }
        .gd-instructions-card { padding: 0 0 8px; }
        .instructions-list {
          padding: 4px 16px 12px;
        }
        .instruction-item {
          font-size: 13px;
          color: #666;
          line-height: 1.8;
          padding: 4px 0;
        }
        .gd-details-card { padding: 0 0 8px; }
        .gd-details-list { padding: 4px 16px 8px; }
        .gd-detail-row {
          display: flex; align-items: center; justify-content: space-between;
          padding: 10px 0;
          border-bottom: 1px solid var(--line-soft);
        }
        .gd-detail-row:last-child { border-bottom: none; }
        .gd-detail-label { font-size: 13px; color: var(--text-muted); }
        .gd-detail-val { font-size: 13px; font-weight: 600; color: var(--ink); }
        .gd-action-bar {
          position: fixed; left: 0; right: 0; bottom: 0;
          display: flex; align-items: center; gap: 12px;
          padding: 10px 14px;
          background: var(--bg-elevated);
          border-top: 1px solid var(--line);
          box-shadow: 0 -2px 12px rgba(0, 0, 0, 0.06);
          z-index: 20;
        }
        .gd-action-price {
          display: flex; align-items: baseline; gap: 3px;
          flex: 1;
        }
        .gd-action-val { font-size: 22px; font-weight: 700; color: var(--accent-deep); }
        .gd-action-unit { font-size: 13px; color: var(--accent-deep); font-weight: 600; }
        .mixed-sep {
          font-size: 16px;
          color: #999;
          margin: 0 4px;
        }
        .cash-action-val {
          font-size: 20px;
          font-weight: 700;
          color: #f56c6c;
        }
        .gd-action-btn {
          padding: 12px 28px;
          border: none;
          border-radius: 24px;
          background: var(--primary);
          color: #fff;
          font-size: 15px; font-weight: 700;
          cursor: pointer;
          transition: all .2s;
          display: flex; align-items: center; gap: 4px;
        }
        .gd-action-btn:active { transform: scale(.98); }
        .gd-action-btn:disabled {
          background: var(--line); color: var(--text-muted);
          cursor: not-allowed;
        }
        .gd-action-btn.soldout { background: var(--line); color: var(--text-muted); }
        .gd-action-btn.disabled {
          background: #e0e0e0;
          color: #999;
        }

        /* Modal styles */
        .modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.5);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 100;
          padding: 20px;
        }
        .modal-content {
          width: 100%;
          max-width: 340px;
          background: #fff;
          border-radius: 16px;
          overflow: hidden;
        }
        .modal-title {
          padding: 20px 16px 0;
          font-size: 17px;
          font-weight: 600;
          text-align: center;
        }
        .modal-body {
          padding: 16px;
        }
        .confirm-goods {
          display: flex;
          gap: 12px;
          padding: 12px;
          background: #f9f9f9;
          border-radius: 12px;
          margin-bottom: 16px;
        }
        .confirm-goods-info {
          flex: 1;
        }
        .confirm-goods-name {
          font-size: 15px;
          font-weight: 600;
          margin-bottom: 4px;
        }
        .confirm-goods-stock {
          font-size: 12px;
          color: #52c41a;
        }
        .confirm-price {
          text-align: center;
          margin-bottom: 12px;
        }
        .confirm-points {
          display: inline-flex;
          align-items: center;
          gap: 4px;
          font-size: 24px;
          font-weight: 700;
          color: #faad14;
        }
        .confirm-mixed {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          font-size: 20px;
          font-weight: 600;
        }
        .confirm-plus {
          color: #999;
        }
        .confirm-cash {
          color: #f56c6c;
        }
        .confirm-user-points {
          text-align: center;
          font-size: 13px;
          color: #666;
          margin-bottom: 12px;
        }
        .enough-tip {
          color: #52c41a;
          margin-left: 4px;
        }
        .confirm-notice {
          display: flex;
          align-items: center;
          gap: 6px;
          padding: 10px 12px;
          background: #fffbe6;
          border-radius: 8px;
          font-size: 12px;
          color: #fa8c16;
        }
        .modal-actions {
          display: flex;
          gap: 12px;
          padding: 16px;
          border-top: 1px solid #f0f0f0;
        }
        .modal-btn {
          flex: 1;
          height: 44px;
          border-radius: 22px;
          font-size: 15px;
          font-weight: 600;
          border: none;
          cursor: pointer;
          transition: all 0.2s;
        }
        .modal-btn.cancel {
          background: #f5f5f5;
          color: #666;
        }
        .modal-btn.confirm {
          background: linear-gradient(135deg, #faad14 0%, #ff8c00 100%);
          color: #fff;
        }
        .modal-btn:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }
      `})]})}function H_(){const e=ee(),[t,n]=x.useState(null),[r,i]=x.useState(null),[a,o]=x.useState([]),[l,d]=x.useState(""),[c,u]=x.useState(!1),p=x.useRef(null);async function h(){try{const y=await U.get("/capp/online-service");n(y)}catch(y){T.show({content:y.message,icon:"fail"})}}x.useEffect(()=>{h()},[]),x.useEffect(()=>{p.current&&(p.current.scrollTop=p.current.scrollHeight)},[a]);async function w(){const y=l.trim();if(!y||c)return;u(!0);const b={role:"user",content:y};o(m=>[...m,b]),d("");try{const m=await U.post("/capp/online-service/message",{message:y});o(v=>[...v,{role:"service",content:m.reply,time:m.time}])}catch(m){T.show({content:m.message,icon:"fail"})}finally{u(!1)}}function g(){t!=null&&t.phone&&(window.location.href=`tel:${t.phone}`)}return s.jsxs("div",{className:"page online-service-page",children:[s.jsxs("header",{className:"os-header",children:[s.jsx("button",{className:"os-back",onClick:()=>e(-1),"aria-label":"返回",children:s.jsx(ue,{size:22})}),s.jsxs("div",{className:"os-header-title",children:[s.jsx(Pi,{size:18}),s.jsx("span",{children:"在线客服"})]}),s.jsx("button",{className:"os-call-btn",onClick:g,"aria-label":"电话",children:s.jsx(ls,{size:20})})]}),s.jsxs("div",{className:"os-body",ref:p,children:[s.jsxs("div",{className:"os-hours-card",children:[s.jsx(Pe,{size:14,color:"var(--primary)"}),s.jsxs("span",{children:["客服服务时间：",(t==null?void 0:t.serviceHours)||"——"]})]}),s.jsxs("section",{className:"section card os-faq-card",children:[s.jsx("div",{className:"section-head",style:{padding:"14px 16px 8px"},children:s.jsxs("div",{className:"section-title",children:[s.jsx("span",{className:"accent-bar"}),s.jsx("span",{children:"常见问题"})]})}),((t==null?void 0:t.faqs)||[]).length?s.jsx("div",{className:"os-faq-list",children:((t==null?void 0:t.faqs)||[]).map(y=>s.jsxs("div",{className:`os-faq-item ${r===y.id?"open":""}`,children:[s.jsxs("button",{className:"os-faq-q",onClick:()=>i(r===y.id?null:y.id),children:[s.jsx("span",{className:"os-faq-q-text",children:y.q}),s.jsx(ue,{size:16,color:"var(--text-muted)",style:{transform:(r===y.id,"rotate(-90deg)"),transition:"transform .2s"}})]}),r===y.id&&s.jsx("div",{className:"os-faq-a",children:y.a})]},y.id))}):s.jsxs("div",{className:"empty-state",children:[s.jsx(ph,{size:36,color:"var(--ink-4)"}),s.jsx("span",{className:"empty-text",children:"暂无常见问题"})]})]}),s.jsxs("section",{className:"section card os-chat-card",children:[s.jsx("div",{className:"section-head",style:{padding:"14px 16px 8px"},children:s.jsxs("div",{className:"section-title",children:[s.jsx("span",{className:"accent-bar"}),s.jsx("span",{children:"在线咨询"})]})}),s.jsx("div",{className:"os-chat-list",children:a.length?a.map((y,b)=>s.jsxs("div",{className:`os-msg ${y.role}`,children:[s.jsx("div",{className:"os-msg-avatar",children:y.role==="user"?"我":s.jsx(Pi,{size:16})}),s.jsxs("div",{className:"os-msg-bubble",children:[s.jsx("p",{className:"os-msg-text",children:y.content}),y.time&&s.jsx("span",{className:"os-msg-time",children:y.time})]})]},b)):s.jsxs("div",{className:"os-chat-empty",children:[s.jsx(ph,{size:36,color:"var(--ink-4)"}),s.jsx("span",{className:"empty-text",children:"请输入您的问题，客服将尽快回复"})]})})]})]}),s.jsxs("div",{className:"os-input-bar",children:[s.jsx("input",{className:"os-input",placeholder:"请输入您的问题…",value:l,onChange:y=>d(y.target.value),onKeyDown:y=>{y.key==="Enter"&&w()}}),s.jsx("button",{className:"os-send-btn",disabled:!l.trim()||c,onClick:w,children:s.jsx(_x,{size:18})})]}),s.jsx("style",{children:`
        .os-header {
          display: flex; align-items: center; justify-content: space-between;
          padding: 10px 12px;
          background: var(--bg-elevated);
          border-bottom: 1px solid var(--line);
          position: sticky; top: 0; z-index: 10;
        }
        .os-back {
          width: 32px; height: 32px;
          display: flex; align-items: center; justify-content: center;
          color: var(--ink); border: none; background: none; cursor: pointer;
        }
        .os-header-title {
          display: flex; align-items: center; gap: 6px;
          font-size: 17px; font-weight: 700; color: var(--ink);
        }
        .os-call-btn {
          width: 32px; height: 32px;
          display: flex; align-items: center; justify-content: center;
          color: var(--primary); border: none; background: none; cursor: pointer;
        }
        .os-body {
          padding: 12px;
          padding-bottom: 80px;
          max-height: calc(100vh - 56px);
          overflow-y: auto;
        }
        .os-hours-card {
          display: flex; align-items: center; gap: 6px;
          padding: 10px 14px;
          margin-bottom: 12px;
          background: var(--primary-soft);
          border-radius: 10px;
          color: var(--primary);
          font-size: 13px; font-weight: 600;
        }
        .os-faq-card { padding: 0 0 8px; }
        .os-faq-list { padding: 4px 16px 8px; }
        .os-faq-item {
          border-bottom: 1px solid var(--line-soft);
        }
        .os-faq-item:last-child { border-bottom: none; }
        .os-faq-q {
          display: flex; align-items: center; justify-content: space-between; gap: 8px;
          width: 100%;
          padding: 14px 0;
          background: none; border: none; cursor: pointer;
          text-align: left;
        }
        .os-faq-q-text {
          flex: 1;
          font-size: 14px; font-weight: 600; color: var(--ink);
        }
        .os-faq-a {
          padding: 0 0 14px;
          font-size: 13px; line-height: 1.7; color: var(--text-muted);
        }
        .os-chat-card { padding: 0 0 8px; margin-top: 12px; }
        .os-chat-list { padding: 4px 16px 12px; min-height: 120px; }
        .os-chat-empty {
          display: flex; flex-direction: column; align-items: center; gap: 8px;
          padding: 24px 0;
        }
        .os-msg {
          display: flex; gap: 8px;
          margin-bottom: 14px;
        }
        .os-msg.user { flex-direction: row-reverse; }
        .os-msg-avatar {
          width: 32px; height: 32px;
          border-radius: 50%;
          background: var(--primary-soft);
          color: var(--primary);
          display: flex; align-items: center; justify-content: center;
          font-size: 12px; font-weight: 700;
          flex-shrink: 0;
        }
        .os-msg.user .os-msg-avatar {
          background: var(--primary);
          color: #fff;
        }
        .os-msg-bubble {
          max-width: 70%;
          padding: 10px 12px;
          border-radius: 12px;
          background: var(--bg);
          font-size: 14px; color: var(--ink);
          line-height: 1.5;
        }
        .os-msg.user .os-msg-bubble {
          background: var(--primary);
          color: #fff;
        }
        .os-msg-text { margin: 0; }
        .os-msg-time {
          display: block;
          margin-top: 4px;
          font-size: 10px; opacity: 0.7;
        }
        .os-input-bar {
          position: fixed; left: 0; right: 0; bottom: 0;
          display: flex; align-items: center; gap: 8px;
          padding: 10px 12px;
          background: var(--bg-elevated);
          border-top: 1px solid var(--line);
          z-index: 20;
        }
        .os-input {
          flex: 1;
          padding: 10px 14px;
          border: 1px solid var(--line);
          border-radius: 20px;
          background: var(--bg);
          font-size: 14px; color: var(--ink);
          outline: none;
        }
        .os-input:focus { border-color: var(--primary); }
        .os-send-btn {
          width: 40px; height: 40px;
          border: none;
          border-radius: 50%;
          background: var(--primary);
          color: #fff;
          display: flex; align-items: center; justify-content: center;
          cursor: pointer;
          transition: all .2s;
        }
        .os-send-btn:active { transform: scale(.95); }
        .os-send-btn:disabled {
          background: var(--line); color: var(--text-muted); cursor: not-allowed;
        }
      `})]})}const q_=[{key:"会员",text:"会员"},{key:"金币",text:"金币"},{key:"停车",text:"停车"},{key:"优惠券",text:"优惠券"},{key:"退款",text:"退款"}];function W_(){const e=ee(),[t,n]=x.useState([{role:"ai",content:"您好，我是AI客服，有什么可以帮您？"}]),[r,i]=x.useState(""),[a,o]=x.useState(!1),l=x.useRef(null);x.useEffect(()=>{l.current&&(l.current.scrollTop=l.current.scrollHeight)},[t]);async function d(p){const h=p.trim();if(!(!h||a)){o(!0),n(w=>[...w,{role:"user",content:h}]),i("");try{const w=await U.post("/capp/ai-service/message",{message:h});n(g=>[...g,{role:"ai",content:w.reply,time:w.time}])}catch(w){T.show({content:w.message,icon:"fail"})}finally{o(!1)}}}function c(){d(r)}function u(p){d(p)}return s.jsxs("div",{className:"page ai-service-page",children:[s.jsxs("header",{className:"ai-header",children:[s.jsx("button",{className:"ai-back",onClick:()=>e(-1),"aria-label":"返回",children:s.jsx(ue,{size:22})}),s.jsxs("div",{className:"ai-header-title",children:[s.jsx("div",{className:"ai-bot-icon",children:s.jsx(ac,{size:20})}),s.jsxs("div",{className:"ai-title-text",children:[s.jsx("span",{className:"ai-title",children:"AI智能客服"}),s.jsxs("span",{className:"ai-subtitle",children:[s.jsx(Zt,{size:11}),"7×24小时在线"]})]})]}),s.jsx("span",{className:"ai-placeholder"})]}),s.jsx("div",{className:"ai-body",ref:l,children:s.jsxs("div",{className:"ai-chat-list",children:[t.map((p,h)=>s.jsxs("div",{className:`ai-msg ${p.role}`,children:[s.jsx("div",{className:"ai-msg-avatar",children:p.role==="user"?"我":s.jsx(ac,{size:16})}),s.jsxs("div",{className:"ai-msg-bubble",children:[s.jsx("p",{className:"ai-msg-text",children:p.content}),p.time&&s.jsx("span",{className:"ai-msg-time",children:p.time})]})]},h)),a&&s.jsxs("div",{className:"ai-msg ai",children:[s.jsx("div",{className:"ai-msg-avatar",children:s.jsx(ac,{size:16})}),s.jsx("div",{className:"ai-msg-bubble",children:s.jsxs("div",{className:"ai-typing",children:[s.jsx("span",{})," ",s.jsx("span",{})," ",s.jsx("span",{})]})})]})]})}),s.jsx("div",{className:"ai-suggestions",children:q_.map(p=>s.jsx("button",{className:"ai-suggestion-btn",disabled:a,onClick:()=>u(p.key),children:p.text},p.key))}),s.jsxs("div",{className:"ai-input-bar",children:[s.jsx("input",{className:"ai-input",placeholder:"请输入您的问题…",value:r,onChange:p=>i(p.target.value),onKeyDown:p=>{p.key==="Enter"&&c()}}),s.jsx("button",{className:"ai-send-btn",disabled:!r.trim()||a,onClick:c,children:s.jsx(_x,{size:18})})]}),s.jsx("style",{children:`
        .ai-header {
          display: flex; align-items: center; justify-content: space-between;
          padding: 10px 12px;
          background: var(--bg-elevated);
          border-bottom: 1px solid var(--line);
          position: sticky; top: 0; z-index: 10;
        }
        .ai-back, .ai-placeholder { width: 32px; height: 32px; }
        .ai-back {
          display: flex; align-items: center; justify-content: center;
          color: var(--ink); border: none; background: none; cursor: pointer;
        }
        .ai-header-title {
          display: flex; align-items: center; gap: 10px;
        }
        .ai-bot-icon {
          width: 36px; height: 36px;
          border-radius: 10px;
          background: linear-gradient(135deg, #1d4ed8, #2563eb);
          color: #fff;
          display: flex; align-items: center; justify-content: center;
        }
        .ai-title-text { display: flex; flex-direction: column; gap: 2px; }
        .ai-title { font-size: 16px; font-weight: 700; color: var(--ink); }
        .ai-subtitle {
          display: flex; align-items: center; gap: 3px;
          font-size: 11px; color: var(--success);
        }
        .ai-body {
          padding: 12px;
          padding-bottom: 120px;
          max-height: calc(100vh - 140px);
          overflow-y: auto;
        }
        .ai-chat-list {
          display: flex; flex-direction: column; gap: 14px;
        }
        .ai-msg {
          display: flex; gap: 8px;
          max-width: 100%;
        }
        .ai-msg.user { flex-direction: row-reverse; }
        .ai-msg-avatar {
          width: 32px; height: 32px;
          border-radius: 50%;
          background: var(--primary-soft);
          color: var(--primary);
          display: flex; align-items: center; justify-content: center;
          font-size: 12px; font-weight: 700;
          flex-shrink: 0;
        }
        .ai-msg.user .ai-msg-avatar {
          background: var(--primary);
          color: #fff;
        }
        .ai-msg-bubble {
          max-width: 75%;
          padding: 10px 14px;
          border-radius: 14px;
          background: var(--bg-elevated);
          font-size: 14px; color: var(--ink);
          line-height: 1.6;
          box-shadow: 0 1px 3px rgba(0,0,0,0.05);
        }
        .ai-msg.user .ai-msg-bubble {
          background: var(--primary);
          color: #fff;
        }
        .ai-msg-text { margin: 0; }
        .ai-msg-time {
          display: block;
          margin-top: 4px;
          font-size: 10px; opacity: 0.7;
        }
        .ai-typing {
          display: flex; align-items: center; gap: 4px;
          padding: 4px 0;
        }
        .ai-typing span {
          width: 7px; height: 7px;
          border-radius: 50%;
          background: var(--text-muted);
          animation: ai-bounce 1.2s infinite;
        }
        .ai-typing span:nth-child(2) { animation-delay: .15s; }
        .ai-typing span:nth-child(3) { animation-delay: .3s; }
        @keyframes ai-bounce {
          0%, 60%, 100% { transform: translateY(0); opacity: .4; }
          30% { transform: translateY(-4px); opacity: 1; }
        }
        .ai-suggestions {
          position: fixed; left: 0; right: 0; bottom: 56px;
          display: flex; gap: 8px;
          padding: 8px 12px;
          background: var(--bg-elevated);
          border-top: 1px solid var(--line-soft);
          overflow-x: auto;
          z-index: 20;
        }
        .ai-suggestions::-webkit-scrollbar { display: none; }
        .ai-suggestion-btn {
          flex-shrink: 0;
          padding: 6px 14px;
          border: 1px solid var(--line);
          border-radius: 16px;
          background: var(--bg);
          color: var(--ink);
          font-size: 12px;
          cursor: pointer;
          transition: all .2s;
        }
        .ai-suggestion-btn:active { transform: scale(.96); }
        .ai-suggestion-btn:disabled { opacity: .5; cursor: not-allowed; }
        .ai-input-bar {
          position: fixed; left: 0; right: 0; bottom: 0;
          display: flex; align-items: center; gap: 8px;
          padding: 10px 12px;
          background: var(--bg-elevated);
          border-top: 1px solid var(--line);
          z-index: 20;
        }
        .ai-input {
          flex: 1;
          padding: 10px 14px;
          border: 1px solid var(--line);
          border-radius: 20px;
          background: var(--bg);
          font-size: 14px; color: var(--ink);
          outline: none;
        }
        .ai-input:focus { border-color: var(--primary); }
        .ai-send-btn {
          width: 40px; height: 40px;
          border: none;
          border-radius: 50%;
          background: var(--primary);
          color: #fff;
          display: flex; align-items: center; justify-content: center;
          cursor: pointer;
          transition: all .2s;
        }
        .ai-send-btn:active { transform: scale(.95); }
        .ai-send-btn:disabled {
          background: var(--line); color: var(--text-muted); cursor: not-allowed;
        }
      `})]})}const G_={umbrella:zx,baby:aw,accessibility:Z2,zap:Eo};function K_(){const e=ee(),[t,n]=x.useState([]),[r,i]=x.useState(null);async function a(){try{const l=await U.get("/capp/rental");n(l||[])}catch(l){T.show({content:l.message,icon:"fail"})}}x.useEffect(()=>{a()},[]);async function o(l){if(!(l.available<=0||r!=null)){i(l.id);try{const d=await U.post(`/capp/rental/${l.id}/borrow`);T.show({content:d.message||"租借成功",icon:"success"}),a()}catch(d){T.show({content:d.message,icon:"fail"})}finally{i(null)}}}return s.jsxs("div",{className:"page rental-page",children:[s.jsxs("header",{className:"rt-header",children:[s.jsx("button",{className:"rt-back",onClick:()=>e(-1),"aria-label":"返回",children:s.jsx(ue,{size:22})}),s.jsx("span",{className:"rt-title",children:"租借服务"}),s.jsx("span",{className:"rt-placeholder"})]}),s.jsxs("div",{className:"rt-body",children:[s.jsxs("div",{className:"rt-banner",children:[s.jsx(Eo,{size:18}),s.jsx("span",{children:"便捷租借，扫码即用，方便省心"})]}),t.length?s.jsx("div",{className:"rt-grid",children:t.map(l=>{const d=G_[l.icon]||Eo,c=l.available<=0;return s.jsxs("div",{className:`rt-card ${c?"soldout":""}`,children:[s.jsx("div",{className:"rt-card-icon",children:s.jsx(d,{size:28})}),s.jsx("h3",{className:"rt-card-name",children:l.name}),s.jsxs("div",{className:"rt-card-fee",children:[s.jsxs("span",{className:"rt-card-fee-val",children:["¥",l.fee]}),s.jsxs("span",{className:"rt-card-fee-unit",children:["/",l.unit]})]}),s.jsxs("div",{className:"rt-card-deposit",children:["押金 ¥",l.deposit]}),s.jsxs("div",{className:"rt-card-stock",children:[s.jsx("div",{className:"rt-stock-bar",children:s.jsx("div",{className:"rt-stock-fill",style:{width:`${l.total>0?l.available/l.total*100:0}%`}})}),s.jsx("span",{className:`rt-stock-text ${c?"out":""}`,children:c?"已借完":`可借 ${l.available}/${l.total}`})]}),s.jsx("button",{className:`rt-btn ${c?"soldout":""}`,disabled:c||r===l.id,onClick:()=>o(l),children:c?s.jsxs(s.Fragment,{children:[s.jsx(tt,{size:14}),"已借完"]}):r===l.id?"租借中…":"租借"})]},l.id)})}):s.jsxs("div",{className:"empty-state",children:[s.jsx(zx,{size:36,color:"var(--ink-4)"}),s.jsx("span",{className:"empty-text",children:"暂无可租借物品"})]})]}),s.jsx("style",{children:`
        .rt-header {
          display: flex; align-items: center; justify-content: space-between;
          padding: 10px 12px;
          background: var(--bg-elevated);
          border-bottom: 1px solid var(--line);
          position: sticky; top: 0; z-index: 10;
        }
        .rt-back, .rt-placeholder { width: 32px; height: 32px; }
        .rt-back {
          display: flex; align-items: center; justify-content: center;
          color: var(--ink); border: none; background: none; cursor: pointer;
        }
        .rt-title { font-size: 17px; font-weight: 700; color: var(--ink); }
        .rt-body { padding: 12px; padding-bottom: 24px; }
        .rt-banner {
          display: flex; align-items: center; gap: 6px;
          padding: 10px 14px;
          margin-bottom: 14px;
          background: var(--primary-soft);
          border-radius: 10px;
          color: var(--primary);
          font-size: 13px; font-weight: 600;
        }
        .rt-grid {
          display: grid; grid-template-columns: repeat(2, 1fr);
          gap: 12px;
        }
        .rt-card {
          display: flex; flex-direction: column; align-items: center;
          padding: 18px 12px 14px;
          border-radius: var(--radius-lg);
          background: var(--bg-elevated);
          box-shadow: 0 1px 4px rgba(0,0,0,0.06);
        }
        .rt-card.soldout { opacity: 0.7; }
        .rt-card-icon {
          width: 56px; height: 56px;
          border-radius: 16px;
          background: linear-gradient(135deg, var(--primary-soft), var(--accent-soft));
          color: var(--primary);
          display: flex; align-items: center; justify-content: center;
          margin-bottom: 10px;
        }
        .rt-card.soldout .rt-card-icon {
          background: var(--bg);
          color: var(--text-muted);
        }
        .rt-card-name {
          margin: 0 0 8px;
          font-size: 15px; font-weight: 700; color: var(--ink);
          text-align: center;
        }
        .rt-card-fee {
          display: flex; align-items: baseline; gap: 2px;
          margin-bottom: 4px;
        }
        .rt-card-fee-val { font-size: 22px; font-weight: 700; color: var(--accent-deep); }
        .rt-card-fee-unit { font-size: 12px; color: var(--text-muted); }
        .rt-card-deposit {
          font-size: 12px; color: var(--text-muted);
          margin-bottom: 10px;
        }
        .rt-card-stock {
          width: 100%;
          margin-bottom: 12px;
        }
        .rt-stock-bar {
          width: 100%; height: 4px;
          border-radius: 2px;
          background: var(--line);
          overflow: hidden;
          margin-bottom: 4px;
        }
        .rt-stock-fill {
          height: 100%;
          background: var(--success);
          border-radius: 2px;
          transition: width .3s;
        }
        .rt-card.soldout .rt-stock-fill { background: var(--warning); }
        .rt-stock-text {
          display: block;
          text-align: center;
          font-size: 11px; color: var(--success);
        }
        .rt-stock-text.out { color: var(--warning); }
        .rt-btn {
          width: 100%;
          padding: 9px 0;
          border: none;
          border-radius: 18px;
          background: var(--primary);
          color: #fff;
          font-size: 13px; font-weight: 600;
          cursor: pointer;
          transition: all .2s;
          display: flex; align-items: center; justify-content: center; gap: 4px;
        }
        .rt-btn:active { transform: scale(.97); }
        .rt-btn:disabled { cursor: not-allowed; }
        .rt-btn.soldout {
          background: var(--line); color: var(--text-muted);
        }
      `})]})}const Rc={FOOD:"https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80",GIFT_BOX:"https://images.unsplash.com/photo-1563245372-f21724e3856d?w=800&q=80",DESSERT:"https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=800&q=80"},Y_=[{name:"停车缴费",icon:"ParkingCircle",color:"#ff8c1a",linkType:"route",linkValue:"parking"},{name:"快速积分",icon:"Zap",color:"#3b82f6",linkType:"route",linkValue:"photo-points"},{name:"逛商城",icon:"Store",color:"#ef4444",linkType:"route",linkValue:"/mall"},{name:"会员权益…",icon:"Crown",color:"#f59e0b",linkType:"route",linkValue:"member-benefits"},{name:"联系客服",icon:"Headphones",color:"#8b5cf6",linkType:"route",linkValue:"online-service"},{name:"自助导购",icon:"Heart",color:"#ec4899",linkType:"route",linkValue:"community"},{name:"我要打车",icon:"Car",color:"#06b6d4",linkType:"route",linkValue:"parking"},{name:"我要充电",icon:"BatteryCharging",color:"#10b981",linkType:"route",linkValue:"parking-pay"},{name:"我要租借",icon:"Package",color:"#f97316",linkType:"route",linkValue:"rental"},{name:"全部服务",icon:"LayoutGrid",color:"#6366f1",linkType:"route",linkValue:"/member"}],Im={洋湖水街:{location:"长沙洋湖水街",hero:{title:"2026 水街数码节",subtitle:"狂撒千万补贴 礼遇百万会员",image:"https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=800&q=80"},calendar:{title:"09月活动预告",subtitle:"洋湖水街会员活动等你来",linkValue:"/activity-signup",entries:[{text:"数码品类礼遇199减20",sub:"09.06"},{text:"开学礼遇 会员卡5折",sub:"09.12"},{text:"数码惊喜 餐饮组合",sub:"09.18"},{text:"数码甩卖 会员日好礼",sub:"09.19"}]},brand:{bizTabs:[{name:"",label:"全部(148)"},{name:"餐饮美食",label:"餐饮美食(46)"},{name:"服饰鞋包",label:"服饰鞋包(38)"},{name:"生活服务",label:"生活服务"}],items:[{id:"b1",name:"费大厨",biz:"餐饮美食",floor:"4F",tags:["中餐粗粮"],image:"https://images.unsplash.com/photo-1512058564366-18510be2db19?w=400&q=80"},{id:"b2",name:"星巴克 BESTAR",biz:"餐饮美食",floor:"4F",tags:["咖啡"],image:"https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=400&q=80"},{id:"b3",name:"赛大厨",biz:"餐饮美食",floor:"4F",tags:["中餐精至"],image:"https://images.unsplash.com/photo-1585032226651-759b368d7246?w=400&q=80"},{id:"b4",name:"粥粉",biz:"餐饮美食",floor:"4F",tags:["中餐精至"],image:"https://images.unsplash.com/photo-1547592180-85f173990554?w=400&q=80"},{id:"b5",name:"慕缔戈汉堡",biz:"餐饮美食",floor:"8F",tags:["西式快餐"],image:"https://images.unsplash.com/photo-1550547660-d9450f859349?w=400&q=80"},{id:"b6",name:"新一·一番转",biz:"餐饮美食",floor:"B1",tags:["日式牛肉寿喜自"],image:"https://images.unsplash.com/photo-1531482615713-2afd69097998?w=400&q=80"},{id:"b7",name:"魏家凉皮",biz:"餐饮美食",floor:"8F",tags:["凉皮"],image:"https://images.unsplash.com/photo-1555126634-323283e090fa?w=400&q=80"},{id:"b8",name:"泰香米卡",biz:"餐饮美食",floor:"8F",tags:["泰餐"],image:"https://images.unsplash.com/photo-1559847844-5315695dadae?w=400&q=80"},{id:"b9",name:"奈雪的茶",biz:"餐饮美食",floor:"1F",tags:["奈雪的茶"],image:"https://images.unsplash.com/photo-1544145945-f90425340c7e?w=400&q=80"}]},rec:{cards:[{title:"参与活动赢新机 百元打造金榜特权",sub:"水街小米之家已开启预约",badge:"Xiaomi 15 系列",image:"https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&q=80",bgColor:"linear-gradient(150deg,#111827,#1f2937)",linkValue:"/coupon-center"},{title:"中秋节月饼礼盒券",badge:"新客专享",price:"36.6",btnText:"领取",image:"https://images.unsplash.com/photo-1551024506-0bccd828d307?w=400&q=80",bgColor:"linear-gradient(150deg,#1c1917,#292524)",linkValue:"/points"}]}},太平老街:{location:"长沙太平老街",hero:{title:"2026 老街年货节",subtitle:"千年老街烟火气 会员好礼天天领",image:"https://images.unsplash.com/photo-1533106497176-45ae19e68ba2?w=800&q=80"},calendar:{title:"12月活动预告",subtitle:"太平老街会员活动等你来",linkValue:"/activity-signup",entries:[{text:"年货礼盒 满199减30",sub:"12.06"},{text:"小吃券包 9.9元抢购",sub:"12.12"},{text:"文创伴手礼 会员8折",sub:"12.18"},{text:"跨年狂欢 抽免单大奖",sub:"12.24"}]},brand:{bizTabs:[{name:"",label:"全部(96)"},{name:"长沙小吃",label:"长沙小吃(32)"},{name:"饮品甜点",label:"饮品甜点(24)"},{name:"文创零售",label:"文创零售"}],items:[{id:"t1",name:"茶颜悦色",biz:"饮品甜点",floor:"1F",tags:["网红","长沙必打卡"],image:"https://images.unsplash.com/photo-1544145945-f90425340c7e?w=400&q=80"},{id:"t2",name:"黑色经典臭豆腐",biz:"长沙小吃",floor:"1F",tags:["长沙小吃"],image:"https://images.unsplash.com/photo-1541544741938-0af808871cc0?w=400&q=80"},{id:"t3",name:"贾谊故居文创店",biz:"文创零售",floor:"1F",tags:["文创","伴手礼"],image:"https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=400&q=80"},{id:"t4",name:"糖油粑粑老铺",biz:"长沙小吃",floor:"1F",tags:["传统小吃"],image:"https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=400&q=80"},{id:"t5",name:"文和友大香肠",biz:"长沙小吃",floor:"1F",tags:["排队王"],image:"https://images.unsplash.com/photo-1529006557810-274b9752ac35?w=400&q=80"},{id:"t6",name:"梅菜扣肉饼",biz:"长沙小吃",floor:"1F",tags:["现做现卖"],image:"https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&q=80"},{id:"t7",name:"胡记炸炸炸",biz:"长沙小吃",floor:"1F",tags:["本地推荐"],image:"https://images.unsplash.com/photo-1562967914-608f82629710?w=400&q=80"},{id:"t8",name:"老长沙大香肠",biz:"长沙小吃",floor:"1F",tags:["风味小吃"],image:"https://images.unsplash.com/photo-1529042410759-befb1204b468?w=400&q=80"},{id:"t9",name:"太平街手作工坊",biz:"文创零售",floor:"1F",tags:["手作体验"],image:"https://images.unsplash.com/photo-1452860606245-08befc0ff44b?w=400&q=80"}]},rec:{cards:[{title:"老街年货礼盒券 满199减30",sub:"太平老街特产严选",badge:"年货节专享",price:"59",btnText:"领取",image:"https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=400&q=80",bgColor:"linear-gradient(150deg,#7c2d12,#9a3412)",linkValue:"/coupon-center"},{title:"小吃券包 9.9元抢购",badge:"会员日特惠",price:"9.9",btnText:"抢购",image:"https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=400&q=80",bgColor:"linear-gradient(150deg,#1c1917,#292524)",linkValue:"/points"}]}},天心阁古玩城:{location:"长沙天心阁古玩城",hero:{title:"2026 古玩城收藏节",subtitle:"藏尽千年文脉 会员专属礼遇",image:"https://images.unsplash.com/photo-1518998053901-5348d3961a04?w=800&q=80"},calendar:{title:"12月活动预告",subtitle:"天心阁古玩城会员活动等你来",linkValue:"/activity-signup",entries:[{text:"收藏品鉴会 会员免费入场",sub:"12.06"},{text:"古玩集市 满赠鉴定券",sub:"12.12"},{text:"文房四宝 会员8折",sub:"12.18"},{text:"年末珍品拍卖会",sub:"12.26"}]},brand:{bizTabs:[{name:"",label:"全部(58)"},{name:"古玩收藏",label:"古玩收藏(26)"},{name:"餐饮美食",label:"餐饮美食(18)"},{name:"文房字画",label:"文房字画"}],items:[{id:"g1",name:"吉野家",biz:"餐饮美食",floor:"1F",tags:["快速出餐"],image:"https://images.unsplash.com/photo-1552611052-33e04de081de?w=400&q=80"},{id:"g2",name:"CoCo都可茶饮",biz:"餐饮美食",floor:"1F",tags:["茶饮"],image:"https://images.unsplash.com/photo-1544145945-f90425340c7e?w=400&q=80"},{id:"g3",name:"古玩斋",biz:"古玩收藏",floor:"2F",tags:["瓷器","鉴定"],image:"https://images.unsplash.com/photo-1566127992631-137a642a90f4?w=400&q=80"},{id:"g4",name:"翰墨轩",biz:"文房字画",floor:"2F",tags:["字画","书法"],image:"https://images.unsplash.com/photo-1519682337058-a94d519337bc?w=400&q=80"},{id:"g5",name:"聚宝阁",biz:"古玩收藏",floor:"2F",tags:["玉器"],image:"https://images.unsplash.com/photo-1610375461246-83df859d849d?w=400&q=80"},{id:"g6",name:"文房四宝堂",biz:"文房字画",floor:"1F",tags:["笔墨纸砚"],image:"https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=400&q=80"},{id:"g7",name:"钱币收藏社",biz:"古玩收藏",floor:"2F",tags:["钱币","邮票"],image:"https://images.unsplash.com/photo-1589086820839-b2e649f5cda4?w=400&q=80"},{id:"g8",name:"湘绣苑",biz:"文房字画",floor:"1F",tags:["湘绣","非遗"],image:"https://images.unsplash.com/photo-1528459801416-a9e53bbf4e17?w=400&q=80"},{id:"g9",name:"老茶客茶馆",biz:"餐饮美食",floor:"1F",tags:["品茗"],image:"https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?w=400&q=80"}]},rec:{cards:[{title:"收藏节鉴定券 免费领",sub:"古玩城专业鉴定服务",badge:"会员专享",price:"0",btnText:"领取",image:"https://images.unsplash.com/photo-1566127992631-137a642a90f4?w=400&q=80",bgColor:"linear-gradient(150deg,#1e293b,#334155)",linkValue:"/coupon-center"},{title:"文房四宝礼盒 会员8折",badge:"年末钜惠",price:"128",btnText:"兑换",image:"https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=400&q=80",bgColor:"linear-gradient(150deg,#1c1917,#292524)",linkValue:"/points"}]}}};function Q_(e){const t=Im[e]||Im.洋湖水街;return{id:"tab_home__"+e,name:e+"-官方首页",biz:e,pageType:"tab",route:"/home",isDefault:e==="洋湖水街",status:"published",publishTime:new Date().toISOString(),components:[{id:"h1",type:"statusBar",props:{location:t.location,placeholder:"会员 / 卡券",showBell:!0,marginTop:0,marginBottom:8}},{id:"h2",type:"bannerImage",props:{style:"hero",title:t.hero.title,subtitle:t.hero.subtitle,height:300,image:t.hero.image,linkType:"route",linkValue:"/activity-signup",marginTop:0,marginBottom:8}},{id:"h3",type:"nav",props:{theme:"mall",columns:5,items:Y_,marginTop:8,marginBottom:16}},{id:"h4",type:"leftImageRightCards",props:{theme:"calendar",year:"2026",month:t.calendar.title.slice(0,2),title:t.calendar.title,subtitle:t.calendar.subtitle,linkValue:t.calendar.linkValue,entries:t.calendar.entries,cards:[{title:"新店开业",tag:"即将开业 敬请期待",image:"https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&q=80",linkValue:"/shop-detail"},{title:"人气新店",tag:"会员专享优惠",image:"https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=400&q=80",linkValue:"/shop-detail"}],marginTop:0,marginBottom:18}},{id:"h5",type:"brandDirectory",props:{bizTabs:t.brand.bizTabs,floorTabs:["全部楼层","1F","2F","3F","4F","5F","B1"],count:9,items:t.brand.items,marginTop:0,marginBottom:18}},{id:"h6",type:"recommendCards",props:{tabs:[{label:"热门推荐"},{label:"品牌优惠",linkValue:"/coupon-center"},{label:"会员福利",linkValue:"/member-benefits"}],cards:t.rec.cards,marginTop:0,marginBottom:0}}]}}function X_(){return{id:"tab_member",name:"我的",pageType:"tab",route:"/member",isDefault:!1,status:"published",publishTime:new Date().toISOString(),components:[{id:"m1",type:"memberCard",props:{marginTop:0,marginBottom:16}},{id:"m2",type:"memberStats",props:{marginTop:0,marginBottom:16}},{id:"m3",type:"memberBenefits",props:{marginTop:0,marginBottom:16}},{id:"m4",type:"memberMenu",props:{marginTop:0,marginBottom:0}}]}}function J_(){return{id:"tab_points",name:"积分商城",pageType:"tab",route:"/points",isDefault:!1,status:"published",publishTime:new Date().toISOString(),components:[{id:"pp1",type:"pointsHeader",props:{gradient:"linear-gradient(135deg, #065F46 0%, #047857 50%, #10B981 100%)",showCoin:!0,showDetailLink:!0,title:"我的积分",detailLink:"/points-history"}},{id:"pp2",type:"broadcast",props:{text:"您有 1,280 积分将于 9月30日到期，及时兑换避免浪费",bgColor:"#FEF3C7",textColor:"#92400E"}},{id:"pp3",type:"bannerImage",props:{title:"💕 甜蜜告白专场",subtitle:"满200减20元 · 情人节专享限时优惠",bgColor:"linear-gradient(135deg, #FCE7F3 0%, #F472B6 50%, #EC4899 100%)",linkValue:"/activity-signup",marginTop:12,marginBottom:0}},{id:"pp4",type:"title",props:{text:"七夕限定专区",style:"bold",showMore:!0,moreText:"查看更多",moreLink:"/mall",paddingTop:16,paddingBottom:12}},{id:"pp5",type:"goodsWaterfall",props:{columns:3,count:3,priceUnit:"积分",marginTop:0,marginBottom:0,items:[{id:"gp1",name:"玫瑰花束",price:999,stock:100,image:Rc.FOOD},{id:"gp2",name:"进口巧克力礼盒",price:2999,stock:50,image:Rc.GIFT_BOX},{id:"gp3",name:"情侣套餐",price:5999,stock:30,image:Rc.DESSERT}]}},{id:"pp6",type:"title",props:{text:"七夕专属卡券",style:"bold",position:"left",paddingTop:20,paddingBottom:12}},{id:"pp7",type:"coupon",props:{layout:"horizontal",couponCount:2,items:[{id:"cp1",name:"50元餐饮福利券",faceValue:50,threshold:399,expireText:"有效期至 2026.08.31",actionText:"去使用"},{id:"cp2",name:"20元服饰购物福利券",faceValue:20,threshold:199,expireText:"有效期至 2026.08.31",actionText:"去使用"}]}}]}}const Pc="hw_org_tree_v1",Mm="hw_org_tree_seed_version",Am="20261209-complex-v2";function Z_(){try{const e=localStorage.getItem(Mm)!==Am,t=localStorage.getItem(Pc);(e||!t)&&(localStorage.setItem(Pc,JSON.stringify(gv)),localStorage.setItem(Mm,Am),console.log("[OrgTree] 注入楼层/门店组织树 → "+Pc))}catch(e){console.error("[OrgTree] 注入失败:",e)}}const Ws="hw_activity_list",Lm="20260929-activity-v3";function eC(){try{const e=localStorage.getItem(Ws+"_version")!==Lm,t=localStorage.getItem(Ws);if(e||!t){const n=[{id:"act-mall-001",title:"首届嗨购节",description:"满200返20元代金券",status:"进行中",scope:"商场",category:"商场",reward:{points:500},deadline:"2026-10-31",typeColor:"linear-gradient(135deg,#dc2626,#ef4444)",icon:"🛍️"}];localStorage.setItem(Ws,JSON.stringify(n)),localStorage.setItem(Ws+"_version",Lm),console.log("[DecorSeed] 注入活动数据 → "+Ws)}}catch(e){console.error("[DecorSeed] 活动种子失败:",e)}}const Oc="hw_city",$m="20260929-v1",Dm="hw_city_seed_version";function tC(){try{const e=localStorage.getItem(Dm)!==$m,t=localStorage.getItem(Oc);(e||!t)&&(localStorage.setItem(Oc,"长沙"),localStorage.setItem(Dm,$m),console.log("[DecorSeed] 注入 GPS 定位城市 → "+Oc+" = 长沙"))}catch(e){console.error("[DecorSeed] 城市种子失败:",e)}}const nC=[{key:"hw_miniapp_pages_v2",builder:()=>["洋湖水街","太平老街","天心阁古玩城"].map(Q_),label:"首页(mall)"},{key:"point_mall_decorations",builder:J_,label:"积分商城(pointMall)"},{key:"member_page_decorations",builder:X_,label:"我的(member)"}],Ic="20261209-decor-v19",Fm="hw_decor_seed_version";function rC(){try{Z_(),tC(),eC();let e=0;const t=localStorage.getItem(Fm)!==Ic;t&&console.log("[DecorSeed] 版本变更，强制刷新全部种子数据");for(const n of nC){t&&localStorage.removeItem(n.key);const r=localStorage.getItem(n.key);if(!(r&&(()=>{try{const a=JSON.parse(r);return Array.isArray(a)&&a.some(o=>{var l;return o.status==="published"&&((l=o.components)==null?void 0:l.length)>0})}catch{return!1}})())){const a=n.builder(),o=Array.isArray(a)?a:[a];localStorage.setItem(n.key,JSON.stringify(o)),e++,console.log(`[DecorSeed] 注入 ${n.label}（${o.length} 页） → ${n.key}`)}}localStorage.setItem(Fm,Ic),e>0&&console.log(`[DecorSeed] 共注入 ${e} 个页面（版本=${Ic}）`)}catch(e){console.error("[DecorSeed] 注入失败:",e)}}const Bm="hw_member_messages",Zn=[{id:1,type:"points",title:"积分到账",content:"新春签到福利 +88 积分，继续打卡可领更多",time:"刚刚",read:!1},{id:2,type:"points",title:"积分消耗",content:"兑换「精品手冲咖啡豆礼盒」 -2,680 积分",time:"2 小时前",read:!1},{id:3,type:"coupon",title:"优惠券到账",content:"新年专享 · 餐饮 7 折券 1 张已发放",time:"10 分钟前",read:!1},{id:4,type:"coupon",title:"优惠券已核销",content:"「满 299 减 30」已在喜茶消费使用",time:"昨天 18:32",read:!0},{id:5,type:"coupon",title:"优惠券即将过期",content:"「¥50 新人专享券」还剩 3 天，记得使用哦",time:"3 天前",read:!0},{id:6,type:"system",title:"会员等级升级",content:"您已升级为金卡会员，可享受专属折扣与积分加速",time:"1 周前",read:!0}];function sC(){try{const e=localStorage.getItem(Bm);if(e)try{const i=JSON.parse(e);if(i&&Array.isArray(i.list)&&i.list.length>0)return}catch{}const t=Zn.filter(i=>!i.read).length,n=[{key:"all",label:"全部",count:Zn.length},{key:"points",label:"积分",count:Zn.filter(i=>i.type==="points").length},{key:"coupon",label:"优惠券",count:Zn.filter(i=>i.type==="coupon").length},{key:"system",label:"系统",count:Zn.filter(i=>i.type==="system").length}],r={unreadCount:t,categories:n,list:Zn};localStorage.setItem(Bm,JSON.stringify(r)),console.log(`[MessageSeed] 注入 ${Zn.length} 条站内信（未读 ${t}）`)}catch(e){console.error("[MessageSeed] 注入失败:",e)}}const iC=[{id:1,name:"泓盈商场购物团抵券",code:"TV20260801001",image:"shopping",tiers:[{threshold:500,discount:30,label:"团500抵30"},{threshold:1e3,discount:80,label:"团1000抵80"},{threshold:2e3,discount:200,label:"团2000抵200"}],status:"ongoing",statusText:"进行中",startDate:"2026-08-01",endDate:"2026-08-31",store:"泓盈商场(常兴店)",category:"购百",claimedCount:128,usedCount:56,description:"全场通用，可与店内其他优惠同享"},{id:2,name:"餐饮美食团抵券",code:"TV20260801002",image:"food",tiers:[{threshold:200,discount:20,label:"团200抵20"},{threshold:500,discount:60,label:"团500抵60"}],status:"ongoing",statusText:"进行中",startDate:"2026-08-05",endDate:"2026-09-05",store:"泓盈商场(购物公园店)",category:"餐饮",claimedCount:89,usedCount:32,description:"餐饮专区指定商户适用"},{id:3,name:"超市日用团抵券",code:"TV20260701003",image:"grocery",tiers:[{threshold:300,discount:20,label:"团300抵20"},{threshold:800,discount:60,label:"团800抵60"},{threshold:1500,discount:150,label:"团1500抵150"}],status:"ended",statusText:"已结束",startDate:"2026-07-01",endDate:"2026-07-31",store:"泓盈商场(中心店)",category:"超市",claimedCount:256,usedCount:198,description:"超市全场通用"},{id:4,name:"黄金珠宝团抵券",code:"TV20260901004",image:"jewelry",tiers:[{threshold:2e3,discount:100,label:"团2000抵100"},{threshold:5e3,discount:300,label:"团5000抵300"}],status:"upcoming",statusText:"待发布",startDate:"2026-09-01",endDate:"2026-09-30",store:"泓盈商场(常兴店)",category:"珠宝",claimedCount:0,usedCount:0,description:"黄金珠宝专区适用，限量发售"}],aC=[{key:"all",label:"全部"},{key:"ongoing",label:"进行中"},{key:"ended",label:"已结束"}],Ma={shopping:"linear-gradient(135deg, #667eea 0%, #764ba2 100%)",food:"linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",grocery:"linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",jewelry:"linear-gradient(135deg, #fa709a 0%, #fee140 100%)"};function oC(){const[e,t]=x.useState("all"),[n,r]=x.useState(null),i=iC.filter(c=>e==="all"?!0:c.status===e),a=c=>{r(c)},o=(c,u)=>{if(c.status!=="ongoing"){T.show({content:"活动未在进行中",icon:"none"});return}T.show({content:`领取成功！${u.label}`,icon:"success"}),r(null)},l=c=>{switch(c){case"ongoing":return s.jsx(bs,{size:14});case"ended":return s.jsx(Aw,{size:14});default:return s.jsx(Pe,{size:14})}},d=c=>{switch(c){case"ongoing":return"#52c41a";case"ended":return"#999";default:return"#faad14"}};return s.jsxs("div",{className:"page group-voucher-page",children:[s.jsxs("div",{className:"page-header",children:[s.jsx("div",{className:"header-bg"}),s.jsxs("div",{className:"header-content",children:[s.jsxs("div",{className:"header-title",children:[s.jsx(Ae,{size:22}),s.jsx("span",{children:"团抵券专区"})]}),s.jsx("div",{className:"header-subtitle",children:"组团更优惠，满额立减"})]})]}),s.jsx("div",{className:"tabs-container",children:aC.map(c=>s.jsx("button",{className:`tab-item ${e===c.key?"active":""}`,onClick:()=>t(c.key),children:c.label},c.key))}),s.jsx("div",{className:"voucher-list",children:i.length===0?s.jsxs("div",{className:"empty-state",children:[s.jsx(Ae,{size:48,color:"#d0d0d0"}),s.jsx("p",{children:"暂无相关团抵券"})]}):i.map(c=>s.jsxs("div",{className:"voucher-card",onClick:()=>a(c),children:[s.jsxs("div",{className:"voucher-image",style:{background:Ma[c.image]||Ma.shopping},children:[s.jsx(pe,{size:32,color:"#fff"}),s.jsxs("div",{className:"voucher-status",style:{background:d(c.status)},children:[l(c.status),s.jsx("span",{children:c.statusText})]})]}),s.jsxs("div",{className:"voucher-info",children:[s.jsx("div",{className:"voucher-name",children:c.name}),s.jsxs("div",{className:"voucher-meta",children:[s.jsxs("span",{className:"meta-item",children:[s.jsx(Vn,{size:12})," ",c.store]}),s.jsxs("span",{className:"meta-item",children:[s.jsx(Gt,{size:12})," ",c.startDate," 至 ",c.endDate]})]}),s.jsx("div",{className:"voucher-tiers",children:c.tiers.map((u,p)=>s.jsx("span",{className:"tier-tag",children:u.label},p))}),s.jsxs("div",{className:"voucher-stats",children:[s.jsxs("span",{children:["已领取 ",c.claimedCount]}),s.jsxs("span",{children:["已使用 ",c.usedCount]})]})]}),s.jsx(Ce,{className:"card-arrow",size:18})]},c.id))}),n&&s.jsx("div",{className:"modal-overlay",onClick:()=>r(null),children:s.jsxs("div",{className:"modal-content",onClick:c=>c.stopPropagation(),children:[s.jsxs("div",{className:"modal-header",children:[s.jsx("div",{className:"modal-title",children:n.name}),s.jsx("button",{className:"modal-close",onClick:()=>r(null),children:"×"})]}),s.jsxs("div",{className:"modal-body",children:[s.jsx("div",{className:"detail-image",style:{background:Ma[n.image]||Ma.shopping},children:s.jsx(pe,{size:48,color:"#fff"})}),s.jsxs("div",{className:"detail-section",children:[s.jsxs("div",{className:"detail-row",children:[s.jsx("span",{className:"detail-label",children:"活动编码"}),s.jsx("span",{className:"detail-value",children:n.code})]}),s.jsxs("div",{className:"detail-row",children:[s.jsx("span",{className:"detail-label",children:"活动时间"}),s.jsxs("span",{className:"detail-value",children:[n.startDate," 至 ",n.endDate]})]}),s.jsxs("div",{className:"detail-row",children:[s.jsx("span",{className:"detail-label",children:"适用门店"}),s.jsx("span",{className:"detail-value",children:n.store})]}),s.jsxs("div",{className:"detail-row",children:[s.jsx("span",{className:"detail-label",children:"活动业态"}),s.jsx("span",{className:"detail-value",children:n.category})]})]}),s.jsx("div",{className:"detail-desc",children:s.jsx("p",{children:n.description})}),s.jsxs("div",{className:"tiers-section",children:[s.jsx("h4",{children:"选择挡位"}),s.jsx("div",{className:"tiers-list",children:n.tiers.map((c,u)=>s.jsxs("div",{className:"tier-card",children:[s.jsxs("div",{className:"tier-info",children:[s.jsxs("div",{className:"tier-threshold",children:["满 ",s.jsxs("strong",{children:["¥",c.threshold]})," 可用"]}),s.jsxs("div",{className:"tier-discount",children:["立减 ",s.jsxs("strong",{children:["¥",c.discount]})]})]}),s.jsx("button",{className:"claim-btn",onClick:()=>o(n,c),disabled:n.status!=="ongoing",children:n.status==="ongoing"?"立即领取":"已结束"})]},u))})]}),s.jsxs("div",{className:"usage-tips",children:[s.jsx("h4",{children:"使用说明"}),s.jsxs("ul",{children:[s.jsx("li",{children:"领取后7天内有效"}),s.jsx("li",{children:"单笔消费满对应金额可使用"}),s.jsx("li",{children:"不可与其他优惠同享"}),s.jsx("li",{children:"仅限指定门店使用"})]})]})]})]})}),s.jsx("style",{children:`
        .group-voucher-page {
          min-height: 100vh;
          background: #f5f7fa;
          padding-bottom: 40px;
        }

        .page-header {
          position: relative;
          padding: 32px 20px 40px;
          overflow: hidden;
        }

        .header-bg {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        }

        .header-content {
          position: relative;
          z-index: 1;
          color: #fff;
        }

        .header-title {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 20px;
          font-weight: 600;
        }

        .header-subtitle {
          margin-top: 6px;
          font-size: 13px;
          opacity: 0.9;
        }

        .tabs-container {
          display: flex;
          background: #fff;
          padding: 0 16px;
          margin: -20px 16px 0;
          border-radius: 12px 12px 0 0;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
          position: relative;
          z-index: 2;
        }

        .tab-item {
          flex: 1;
          padding: 14px 0;
          background: none;
          border: none;
          font-size: 15px;
          color: #606266;
          cursor: pointer;
          position: relative;
          transition: color 0.2s;
        }

        .tab-item.active {
          color: #667eea;
          font-weight: 600;
        }

        .tab-item.active::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 50%;
          transform: translateX(-50%);
          width: 30px;
          height: 3px;
          background: #667eea;
          border-radius: 2px;
        }

        .voucher-list {
          padding: 0 16px;
        }

        .voucher-card {
          display: flex;
          align-items: center;
          background: #fff;
          margin-bottom: 12px;
          border-radius: 16px;
          padding: 14px;
          box-shadow: 0 2px 12px rgba(0, 0, 0, 0.06);
          cursor: pointer;
          transition: transform 0.2s;
        }

        .voucher-card:active {
          transform: scale(0.98);
        }

        .voucher-image {
          width: 80px;
          height: 80px;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #fff;
          flex-shrink: 0;
          position: relative;
        }

        .voucher-status {
          position: absolute;
          top: -6px;
          right: -6px;
          display: flex;
          align-items: center;
          gap: 2px;
          padding: 2px 6px;
          border-radius: 10px;
          font-size: 10px;
          color: #fff;
        }

        .voucher-info {
          flex: 1;
          margin: 0 12px;
          min-width: 0;
        }

        .voucher-name {
          font-size: 15px;
          font-weight: 500;
          color: #303133;
          margin-bottom: 6px;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .voucher-meta {
          display: flex;
          gap: 12px;
          margin-bottom: 6px;
          font-size: 12px;
          color: #909399;
        }

        .meta-item {
          display: flex;
          align-items: center;
          gap: 3px;
        }

        .voucher-tiers {
          display: flex;
          gap: 6px;
          flex-wrap: wrap;
          margin-bottom: 6px;
        }

        .tier-tag {
          background: linear-gradient(135deg, #fff7e6 0%, #ffe7ba 100%);
          color: #d46b08;
          padding: 3px 8px;
          border-radius: 8px;
          font-size: 11px;
          font-weight: 500;
        }

        .voucher-stats {
          display: flex;
          gap: 16px;
          font-size: 11px;
          color: #c0c4cc;
        }

        .card-arrow {
          color: #c0c4cc;
          flex-shrink: 0;
        }

        .empty-state {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 60px 20px;
          color: #909399;
        }

        .empty-state p {
          margin-top: 12px;
          font-size: 14px;
        }

        /* Modal */
        .modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.5);
          display: flex;
          align-items: flex-end;
          z-index: 1000;
        }

        .modal-content {
          width: 100%;
          background: #fff;
          border-radius: 20px 20px 0 0;
          max-height: 85vh;
          overflow: hidden;
          display: flex;
          flex-direction: column;
        }

        .modal-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 18px 20px;
          border-bottom: 1px solid #f0f0f0;
        }

        .modal-title {
          font-size: 17px;
          font-weight: 600;
          color: #303133;
        }

        .modal-close {
          background: none;
          border: none;
          font-size: 24px;
          color: #999;
          cursor: pointer;
          padding: 0;
          width: 32px;
          height: 32px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .modal-body {
          flex: 1;
          overflow-y: auto;
          padding: 20px;
        }

        .detail-image {
          width: 100%;
          height: 120px;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 16px;
        }

        .detail-section {
          background: #f8f9fa;
          border-radius: 12px;
          padding: 14px;
          margin-bottom: 14px;
        }

        .detail-row {
          display: flex;
          justify-content: space-between;
          padding: 6px 0;
          font-size: 13px;
        }

        .detail-label {
          color: #909399;
        }

        .detail-value {
          color: #303133;
        }

        .detail-desc {
          background: #fffbe6;
          border-radius: 12px;
          padding: 12px 14px;
          margin-bottom: 16px;
        }

        .detail-desc p {
          margin: 0;
          font-size: 13px;
          color: #614700;
          line-height: 1.6;
        }

        .tiers-section {
          margin-bottom: 16px;
        }

        .tiers-section h4 {
          margin: 0 0 10px;
          font-size: 15px;
          color: #303133;
        }

        .tiers-list {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .tier-card {
          display: flex;
          align-items: center;
          justify-content: space-between;
          background: #f8f9fa;
          border-radius: 12px;
          padding: 14px;
        }

        .tier-info {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .tier-threshold {
          font-size: 14px;
          color: #606266;
        }

        .tier-threshold strong {
          color: #303133;
        }

        .tier-discount {
          font-size: 18px;
          color: #f56c6c;
          font-weight: 600;
        }

        .tier-discount strong {
          font-size: 22px;
        }

        .claim-btn {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: #fff;
          border: none;
          border-radius: 20px;
          padding: 8px 20px;
          font-size: 14px;
          cursor: pointer;
        }

        .claim-btn:disabled {
          background: #dcdfe6;
          cursor: not-allowed;
        }

        .usage-tips {
          background: #f8f9fa;
          border-radius: 12px;
          padding: 14px;
        }

        .usage-tips h4 {
          margin: 0 0 10px;
          font-size: 14px;
          color: #303133;
        }

        .usage-tips ul {
          margin: 0;
          padding-left: 18px;
          font-size: 12px;
          color: #909399;
          line-height: 1.8;
        }
      `})]})}const lC={Percent:ws,Star:yn,Ticket:Ae,Gift:pe,Van:fj,Car:Lt,Crown:Se,ShieldCheck:Jt,Coins:ne,Sparkles:Zt,CheckCircle:bs,ChevronRight:Ce,Shield:Cx};function cC(e){const t={Discount:ws,Service:Jt};return t[e]?t[e]:lC[e]||yn}const dC={积分:"points",折扣:"discount",优惠券:"discount",服务:"service"},uC={points:{key:"points",label:"积分类",color:"#faad14",bgColor:"#fffbe6"},discount:{key:"discount",label:"折扣类",color:"#52c41a",bgColor:"#f6ffed"},service:{key:"service",label:"服务类",color:"#1890ff",bgColor:"#e6f7ff"}};function Vm(e){return`linear-gradient(135deg, ${e+"cc"} 0%, ${e} 100%)`}function pC(){const[e,t]=x.useState([]),[n,r]=x.useState([]),[i,a]=x.useState(null),[o,l]=x.useState(!0);x.useEffect(()=>{Promise.all([U.get("/capp/vip-levels"),U.get("/capp/benefits"),U.get("/capp/member")]).then(([b,m,v])=>{t(Array.isArray(b)?b:[]),r(Array.isArray(m)?m:[]);const f=v&&typeof v=="object"?v:{};a({levelName:f.levelName||"普通会员",levelCode:f.levelCode||"LEVEL_01",levelThemeColor:f.levelThemeColor||"#94a3b8",growthValue:f.growthValue??f.currentGrowth??0,totalGrowth:f.totalGrowth??f.growthValue??0,progress:f.progress??0,nextLevelName:f.nextLevelName,nextLevelThreshold:f.nextLevelThreshold,levelExpireTime:f.levelExpireTime??null,downgradeTarget:f.downgradeTarget??null})}).catch(b=>{console.error("Failed to fetch member benefits data",b)}).finally(()=>l(!1))},[]);const d=x.useMemo(()=>{if(!(!i||!e.length))return e.find(b=>b.levelCode===i.levelCode)||e[0]},[e,i]),c=x.useMemo(()=>{if(!(!i||!e.length))return e.find(b=>b.levelName===i.nextLevelName)},[e,i]),u=x.useMemo(()=>d?new Set(d.benefitIds||[]):new Set,[d]),p=x.useMemo(()=>{const b={points:[],discount:[],service:[]};for(const m of n){const v=dC[m.type];v&&b[v]&&b[v].push(m)}return b},[n]),h=x.useMemo(()=>{if(!i)return 0;if(i.progress&&i.progress>0)return Math.min(i.progress,100);if(d&&c&&i.nextLevelThreshold){const b=d.growthThreshold,m=i.nextLevelThreshold-b;if(m>0)return Math.min(100,Math.max(0,(i.growthValue-b)/m*100))}return 0},[i,d,c]),w=x.useMemo(()=>i!=null&&i.nextLevelThreshold?i.nextLevelThreshold:c==null?void 0:c.growthThreshold,[i,c]),g=()=>{T.show({content:"升级礼包领取成功！",icon:"success"})};if(o)return s.jsxs("div",{className:"page member-benefits-page",children:[s.jsx("div",{className:"loading",children:"加载中..."}),s.jsx("style",{children:`
          .member-benefits-page { min-height: 100vh; background: #f5f7fa; padding-bottom: 40px; display: flex; align-items: center; justify-content: center; }
          .loading { font-size: 14px; color: #909399; }
        `})]});const y=i?Vm(i.levelThemeColor||"#94a3b8"):"linear-gradient(135deg, #d0d0d0 0%, #a0a0a0 100%)";return s.jsxs("div",{className:"page member-benefits-page",children:[(i==null?void 0:i.levelExpireTime)&&s.jsxs("div",{className:"expire-banner",style:{background:"#fff2e8",color:"#d46b08",padding:"10px 16px",fontSize:12},children:["⚠️ 您的",i.levelName,"将于 ",i.levelExpireTime,i.downgradeTarget?`到期，未达标将降级为 ${i.downgradeTarget}`:"到期"]}),s.jsx("div",{className:"level-section",children:s.jsxs("div",{className:"level-card",style:{background:y},children:[s.jsx("div",{className:"level-card-glow"}),s.jsxs("div",{className:"level-content",children:[s.jsxs("div",{className:"level-badge",children:[s.jsx(Se,{size:20}),s.jsx("span",{children:(i==null?void 0:i.levelName)??"会员"})]}),s.jsxs("div",{className:"level-growth",children:[s.jsx("div",{className:"growth-label",children:"当前成长值"}),s.jsx("div",{className:"growth-value",children:(i==null?void 0:i.growthValue)??0}),s.jsxs("div",{className:"growth-progress",children:[s.jsx("div",{className:"progress-bar",children:s.jsx("div",{className:"progress-fill",style:{width:`${h}%`}})}),s.jsx("div",{className:"progress-info",children:c?s.jsxs(s.Fragment,{children:[s.jsxs("span",{children:["距",c.levelName,"还差 ",Math.max((w??0)-((i==null?void 0:i.growthValue)??0),0)," 成长值"]}),s.jsx("span",{children:w??0})]}):s.jsxs(s.Fragment,{children:[s.jsx("span",{children:"已是最高等级 🎉"}),s.jsx("span",{children:(i==null?void 0:i.growthValue)??0})]})})]})]}),s.jsx("div",{className:"level-tips",children:d!=null&&d.validityRuleName?`等级规则：${d.validityRuleName}`:"累计消费越多，享受的权益越多"})]})]})}),s.jsxs("div",{className:"comparison-section",children:[s.jsx("h3",{className:"section-title",children:"等级对比"}),s.jsx("div",{className:"level-comparison",children:e.map(b=>{const m=Se,v=i?b.levelCode===i.levelCode:!1,f=c?b.levelCode===c.levelCode:!1;return s.jsxs("div",{className:`comparison-item ${v?"current":""} ${f?"next":""}`,children:[s.jsx("div",{className:"comparison-icon",style:{background:Vm(b.themeColor)},children:s.jsx(m,{size:16,color:"#fff"})}),s.jsx("div",{className:"comparison-name",children:b.levelName}),s.jsxs("div",{className:"comparison-growth",children:[b.growthThreshold,"+"]}),v&&s.jsx("div",{className:"current-tag",children:"当前"}),f&&s.jsx("div",{className:"next-tag",children:"下一级"})]},b.id)})})]}),s.jsxs("div",{className:"benefits-section",children:[s.jsx("h3",{className:"section-title",children:"我的权益"}),Object.values(uC).map(b=>{const m=p[b.key]||[];return m.length===0?null:s.jsxs("div",{className:"benefit-category",children:[s.jsx("div",{className:"category-header",style:{borderLeftColor:b.color},children:s.jsx("span",{className:"category-label",style:{background:b.bgColor,color:b.color},children:b.label})}),s.jsx("div",{className:"benefit-list",children:m.map(v=>{const f=cC(v.icon),k=u.has(v.code);return s.jsxs("div",{className:`benefit-item ${k?"":"disabled"}`,children:[s.jsx("div",{className:"benefit-icon",style:{background:b.bgColor,color:b.color},children:s.jsx(f,{size:18})}),s.jsxs("div",{className:"benefit-info",children:[s.jsxs("div",{className:"benefit-title",children:[v.name,k?s.jsx(bs,{size:14,className:"enabled-icon"}):s.jsx("span",{className:"lock-tag",children:"升级解锁"})]}),s.jsx("div",{className:"benefit-desc",children:v.rule})]}),s.jsx("div",{className:"benefit-value",style:{color:k?b.color:"#c0c4cc"},children:v.value})]},v.code)})})]},b.key)})]}),(()=>{const b=c||d;return!b||!b.giftItems||b.giftItems.length===0?null:s.jsxs("div",{className:"gift-section",children:[s.jsx("h3",{className:"section-title",children:c?"升级礼包预览":"当前等级礼包"}),s.jsxs("div",{className:"gift-card",children:[s.jsxs("div",{className:"gift-header",children:[s.jsx("div",{className:"gift-icon",children:s.jsx(pe,{size:24})}),s.jsxs("div",{className:"gift-info",children:[s.jsxs("div",{className:"gift-title",children:[b.levelName,"升级礼包"]}),s.jsx("div",{className:"gift-desc",children:"升级后立即发放"})]})]}),s.jsx("div",{className:"gift-list",children:b.giftItems.map((m,v)=>{const f=m.type==="points"?ne:m.type==="parking"?Lt:m.type==="physical"?pe:Ae;return s.jsxs("div",{className:"gift-item",children:[s.jsx("div",{className:`gift-mini-icon ${m.type}`,children:s.jsx(f,{size:14})}),s.jsx("span",{className:"gift-name",children:m.name}),s.jsxs("span",{className:"gift-count",children:["x",m.count]})]},v)})}),s.jsxs("button",{className:"claim-gift-btn",onClick:g,children:[c?"立即升级享受":"领取当前等级礼包",s.jsx(Ce,{size:16})]})]})]})})(),s.jsx("div",{className:"bottom-spacer"}),s.jsx("style",{children:`
        .member-benefits-page {
          min-height: 100vh;
          background: #f5f7fa;
          padding-bottom: 40px;
        }

        .level-section {
          padding: 20px 16px 0;
        }

        .level-card {
          position: relative;
          border-radius: 20px;
          padding: 24px;
          color: #fff;
          overflow: hidden;
        }

        .level-card-glow {
          position: absolute;
          top: -50px;
          right: -50px;
          width: 150px;
          height: 150px;
          background: rgba(255, 255, 255, 0.15);
          border-radius: 50%;
        }

        .level-content {
          position: relative;
          z-index: 1;
        }

        .level-badge {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          background: rgba(255, 255, 255, 0.25);
          padding: 6px 14px;
          border-radius: 20px;
          font-size: 14px;
          font-weight: 600;
          margin-bottom: 16px;
        }

        .level-growth {
          margin-bottom: 16px;
        }

        .growth-label {
          font-size: 13px;
          opacity: 0.9;
          margin-bottom: 6px;
        }

        .growth-value {
          font-size: 32px;
          font-weight: 700;
          margin-bottom: 12px;
        }

        .growth-progress {
          width: 100%;
        }

        .progress-bar {
          height: 8px;
          background: rgba(255, 255, 255, 0.3);
          border-radius: 4px;
          overflow: hidden;
          margin-bottom: 8px;
        }

        .progress-fill {
          height: 100%;
          background: #fff;
          border-radius: 4px;
          transition: width 0.3s ease;
        }

        .progress-info {
          display: flex;
          justify-content: space-between;
          font-size: 12px;
          opacity: 0.9;
        }

        .level-tips {
          background: rgba(255, 255, 255, 0.15);
          padding: 10px 14px;
          border-radius: 10px;
          font-size: 12px;
        }

        .comparison-section {
          margin: 20px 16px;
        }

        .section-title {
          font-size: 17px;
          font-weight: 600;
          color: #303133;
          margin: 0 0 12px;
        }

        .level-comparison {
          display: flex;
          justify-content: space-between;
          background: #fff;
          border-radius: 16px;
          padding: 20px 12px;
          box-shadow: 0 2px 12px rgba(0, 0, 0, 0.05);
        }

        .comparison-item {
          position: relative;
          text-align: center;
          flex: 1;
        }

        .comparison-icon {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 6px;
          color: #fff;
        }

        .comparison-name {
          font-size: 12px;
          color: #303133;
          margin-bottom: 4px;
        }

        .comparison-growth {
          font-size: 11px;
          color: #909399;
        }

        .comparison-item.current .comparison-name {
          color: #667eea;
          font-weight: 600;
        }

        .comparison-item.next .comparison-name {
          color: #faad14;
          font-weight: 600;
        }

        .current-tag, .next-tag {
          position: absolute;
          top: -8px;
          left: 50%;
          transform: translateX(-50%);
          font-size: 10px;
          padding: 2px 6px;
          border-radius: 8px;
          color: #fff;
          white-space: nowrap;
        }

        .current-tag {
          background: #667eea;
        }

        .next-tag {
          background: #faad14;
        }

        .benefits-section {
          margin: 20px 16px;
        }

        .benefit-category {
          margin-bottom: 16px;
        }

        .category-header {
          margin-bottom: 10px;
          padding-left: 10px;
          border-left: 3px solid;
        }

        .category-label {
          display: inline-block;
          padding: 3px 10px;
          border-radius: 10px;
          font-size: 12px;
          font-weight: 500;
        }

        .benefit-list {
          background: #fff;
          border-radius: 16px;
          overflow: hidden;
          box-shadow: 0 2px 12px rgba(0, 0, 0, 0.05);
        }

        .benefit-item {
          display: flex;
          align-items: center;
          padding: 14px 16px;
          border-bottom: 1px solid #f0f0f0;
        }

        .benefit-item:last-child {
          border-bottom: none;
        }

        .benefit-item.disabled {
          opacity: 0.6;
        }

        .benefit-icon {
          width: 40px;
          height: 40px;
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .benefit-info {
          flex: 1;
          margin: 0 12px;
          min-width: 0;
        }

        .benefit-title {
          font-size: 14px;
          font-weight: 500;
          color: #303133;
          margin-bottom: 4px;
          display: flex;
          align-items: center;
          gap: 6px;
        }

        .enabled-icon {
          color: #52c41a;
        }

        .lock-tag {
          font-size: 11px;
          color: #faad14;
          background: #fffbe6;
          padding: 2px 6px;
          border-radius: 6px;
        }

        .benefit-desc {
          font-size: 12px;
          color: #909399;
        }

        .benefit-value {
          font-size: 13px;
          font-weight: 500;
          flex-shrink: 0;
        }

        .gift-section {
          margin: 20px 16px;
        }

        .gift-card {
          background: linear-gradient(135deg, #fff9e6 0%, #fff3cd 100%);
          border-radius: 16px;
          padding: 20px;
          border: 1px solid #ffe58f;
        }

        .gift-header {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 16px;
        }

        .gift-icon {
          width: 48px;
          height: 48px;
          background: linear-gradient(135deg, #faad14 0%, #ff8c00 100%);
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #fff;
        }

        .gift-title {
          font-size: 16px;
          font-weight: 600;
          color: #303133;
        }

        .gift-desc {
          font-size: 12px;
          color: #909399;
        }

        .gift-list {
          display: flex;
          flex-direction: column;
          gap: 10px;
          margin-bottom: 16px;
        }

        .gift-item {
          display: flex;
          align-items: center;
          gap: 8px;
          background: rgba(255, 255, 255, 0.7);
          padding: 10px 12px;
          border-radius: 10px;
        }

        .gift-mini-icon {
          width: 24px;
          height: 24px;
          border-radius: 6px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #fff;
        }

        .gift-mini-icon.points { background: #faad14; }
        .gift-mini-icon.coupon { background: #52c41a; }
        .gift-mini-icon.parking { background: #1890ff; }
        .gift-mini-icon.physical { background: #722ed1; }

        .gift-name {
          flex: 1;
          font-size: 13px;
          color: #606266;
        }

        .gift-count {
          font-size: 13px;
          font-weight: 500;
          color: #f56c6c;
        }

        .claim-gift-btn {
          width: 100%;
          background: linear-gradient(135deg, #faad14 0%, #ff8c00 100%);
          color: #fff;
          border: none;
          border-radius: 12px;
          padding: 14px;
          font-size: 15px;
          font-weight: 600;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 4px;
          cursor: pointer;
        }

        .claim-gift-btn:active {
          opacity: 0.9;
        }

        .bottom-spacer {
          height: 20px;
        }
      `})]})}const Um="http://localhost:8080";function fC(){const[e]=tp(),t=ee(),[n,r]=x.useState({status:"loading",title:"正在处理...",desc:"请稍候"}),[i,a]=x.useState(""),[o,l]=x.useState(!1),[d,c]=x.useState(!1),u=e.get("token")||e.get("code");x.useEffect(()=>{if(!u){r({status:"invalid",title:"二维码无效",desc:"链接缺少 token 参数"});return}p()},[u]);async function p(){var y;c(!0),r({status:"loading",title:"正在处理...",desc:"请稍候"});try{const v=(y=(await(await fetch(`${Um}/v1/qrcode/${encodeURIComponent(u)}/status`)).json()).data)==null?void 0:y.status;if(v==="expired"){r({status:"expired",title:"二维码已失效",desc:"此二维码已过期（30秒自动刷新），请让商家展示最新二维码"});return}if(v==="used"){r({status:"used",title:"该二维码已被他人领取",desc:"转发无效，请在现场重新扫码"});return}if(v!=="valid"){r({status:"invalid",title:"二维码无效",desc:"二维码不存在或格式错误"});return}const f=localStorage.getItem("lw_member_phone");if(!f){l(!0),r({status:"no_phone",title:"请输入手机号领券",desc:"首次使用需要验证手机号，领券后会自动保存"});return}await h(f)}catch(b){r({status:"error",title:"网络异常",desc:(b==null?void 0:b.message)||"请检查网络后重试"})}finally{c(!1)}}async function h(y){var b,m;c(!0),r({status:"loading",title:"正在领券...",desc:"请稍候"});try{const k=(await(await fetch(`${Um}/v1/coupon/receive`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({token:u,phone:y})})).json()).data;if(k!=null&&k.ok){localStorage.setItem("lw_member_phone",y);const j=((m=(b=k.results)==null?void 0:b[0])==null?void 0:m.couponName)||"活动优惠券";r({status:"success",title:"🎉 领券成功！",desc:`恭喜获得 ${j}${k.receiveCount>1?` 等 ${k.receiveCount} 张券`:""}`,couponName:j,token:u}),T.show("领券成功！")}else switch(k==null?void 0:k.code){case"TOKEN_INVALID":r({status:"invalid",title:"二维码无效",desc:k.message});break;case"TOKEN_EXPIRED":r({status:"expired",title:"二维码已失效",desc:k.message});break;case"TOKEN_USED":r({status:"used",title:"该二维码已被他人领取",desc:k.message});break;case"ALREADY_RECEIVED":r({status:"already",title:"您已领过此券",desc:k.message});break;default:r({status:"error",title:"领券失败",desc:(k==null?void 0:k.message)||"未知错误"})}}catch(v){r({status:"error",title:"网络异常",desc:(v==null?void 0:v.message)||"请检查网络后重试"})}finally{c(!1)}}function w(){const y=i.replace(/\D/g,"");if(!/^1\d{10}$/.test(y)){T.show("请输入正确的手机号");return}h(y)}function g(){const y={loading:{emoji:"⏳",color:"#6366f1"},success:{emoji:"🎉",color:"#10b981"},invalid:{emoji:"❌",color:"#ef4444"},expired:{emoji:"⏰",color:"#f59e0b"},used:{emoji:"🔒",color:"#ef4444"},already:{emoji:"ℹ️",color:"#f59e0b"},no_phone:{emoji:"📱",color:"#6366f1"},error:{emoji:"⚠️",color:"#ef4444"}},{emoji:b,color:m}=y[n.status];return s.jsxs("div",{className:"scan-receive",children:[s.jsxs("div",{className:"result-card",children:[s.jsx("div",{className:"big-emoji",children:b}),s.jsx("h1",{className:"result-title",style:{color:m},children:n.title}),s.jsx("p",{className:"result-desc",children:n.desc}),n.status==="success"&&n.couponName&&s.jsxs("div",{className:"coupon-preview",children:[s.jsxs("div",{className:"coupon-badge",children:["🎫 ",n.couponName]}),s.jsx("div",{className:"coupon-hint",children:"券已放入「我的卡券」，可在小程序内查看使用"})]}),n.status==="no_phone"&&o&&s.jsxs("div",{className:"phone-input-wrap",children:[s.jsx("input",{type:"tel",placeholder:"请输入您的手机号",value:i,onChange:v=>a(v.target.value),maxLength:11,className:"phone-input"}),s.jsx(hr,{className:"primary-btn",block:!0,onClick:w,loading:d,children:"验证并领券"})]}),s.jsxs("div",{className:"action-btns",children:[s.jsx(hr,{className:"primary-btn",block:!0,onClick:()=>t("/coupons"),children:"查看我的卡券"}),s.jsx(hr,{className:"ghost-btn",block:!0,onClick:()=>t("/home"),style:{marginTop:10},children:"返回首页"})]})]}),s.jsx("div",{className:"footer-tip",children:"活动主办方：泓盈会员系统 · 领券后请在有效期内使用"}),s.jsx("style",{children:`
          .scan-receive { min-height: 100vh; background: linear-gradient(135deg,#f5f3ff 0%,#f8fafc 100%); display:flex; flex-direction:column; align-items:center; padding:40px 20px; font-family:-apple-system,'PingFang SC','Helvetica Neue',sans-serif; }
          .result-card { width:100%; max-width:360px; background:#fff; border-radius:16px; padding:36px 24px; box-shadow:0 8px 30px rgba(99,102,241,.12); text-align:center; }
          .big-emoji { font-size:64px; margin-bottom:16px; }
          .result-title { font-size:22px; font-weight:700; margin:0 0 12px; }
          .result-desc { font-size:14px; color:#64748b; line-height:1.6; margin:0 0 20px; }
          .coupon-preview { background:linear-gradient(135deg,#fef3c7,#fef9c3); border:1px solid #fde68a; border-radius:10px; padding:16px; margin-bottom:20px; }
          .coupon-badge { font-size:16px; font-weight:700; color:#78350f; }
          .coupon-hint { font-size:12px; color:#92400e; margin-top:6px; }
          .phone-input-wrap { margin-bottom:16px; }
          .phone-input { width:100%; padding:12px 14px; border:1px solid #e2e8f0; border-radius:8px; font-size:16px; margin-bottom:12px; box-sizing:border-box; outline:none; }
          .phone-input:focus { border-color:#6366f1; }
          .action-btns { margin-top:16px; }
          .footer-tip { margin-top:24px; font-size:12px; color:#94a3b8; }
          .primary-btn.am-button { --border-color:#6366f1; --background-color:#6366f1; --text-color:#fff; }
          .ghost-btn.am-button { --border-color:#e2e8f0; --background-color:#fff; --text-color:#64748b; }
        `})]})}return g()}const hC="modulepreload",mC=function(e){return"/hongying-member-system/member/"+e},Hm={},gC=function(t,n,r){let i=Promise.resolve();if(n&&n.length>0){document.getElementsByTagName("link");const o=document.querySelector("meta[property=csp-nonce]"),l=(o==null?void 0:o.nonce)||(o==null?void 0:o.getAttribute("nonce"));i=Promise.allSettled(n.map(d=>{if(d=mC(d),d in Hm)return;Hm[d]=!0;const c=d.endsWith(".css"),u=c?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${d}"]${u}`))return;const p=document.createElement("link");if(p.rel=c?"stylesheet":hC,c||(p.as="script"),p.crossOrigin="",p.href=d,l&&p.setAttribute("nonce",l),document.head.appendChild(p),c)return new Promise((h,w)=>{p.addEventListener("load",h),p.addEventListener("error",()=>w(new Error(`Unable to preload CSS for ${d}`)))})}))}function a(o){const l=new Event("vite:preloadError",{cancelable:!0});if(l.payload=o,window.dispatchEvent(l),!l.defaultPrevented)throw o}return i.then(o=>{for(const l of o||[])l.status==="rejected"&&a(l.reason);return t().catch(a)})},qm="http://localhost:8080";function xC(){const[e]=tp(),t=ee(),[n,r]=x.useState(null),[i,a]=x.useState([]),[o,l]=x.useState(""),[d,c]=x.useState(!0),u=e.get("code"),p=localStorage.getItem("lw_member_phone")||"13900001234";x.useEffect(()=>{h()},[]);async function h(){c(!0);try{let m=p;u&&u.startsWith("MC_")&&(m=u.replace("MC_",""));const k=(await(await fetch(`${qm}/v1/member/code/${m}`)).json()).data;r(k),localStorage.setItem("lw_member_phone",m),await w(k.memberCode),await g(k.phone)}catch(m){T.show("加载失败："+((m==null?void 0:m.message)||""))}finally{c(!1)}}async function w(m){try{const f=await(await gC(()=>import("./browser-BXdiCFWD.js").then(k=>k.b),[])).toString(m,{type:"svg",width:260});l(f)}catch{l("")}}async function g(m){try{const f=await(await fetch(`${qm}/v1/member/receives/${m}`)).json();a((f.data||[]).slice(0,10))}catch{}}async function y(){if(n)try{await navigator.clipboard.writeText(n.memberUrl),T.show("链接已复制")}catch{T.show("请手动复制："+n.memberUrl)}}function b(){T.show("请截图分享给好友")}return d?s.jsx("div",{style:{padding:40,textAlign:"center",color:"#64748b"},children:"加载中..."}):n?s.jsxs("div",{className:"my-member-code",children:[s.jsxs("div",{className:"code-card",children:[s.jsxs("div",{className:"code-header",children:[s.jsx("div",{className:"header-title",children:"我的专属会员码"}),s.jsx("div",{className:"header-badge",children:"老带新推荐"})]}),s.jsx("div",{className:"qr-wrap",children:o?s.jsx("div",{className:"qr-svg",dangerouslySetInnerHTML:{__html:o}}):s.jsxs("div",{className:"qr-placeholder",children:[s.jsx(Ri,{size:48,color:"#94a3b8"}),s.jsx("p",{children:"二维码加载中"})]})}),s.jsxs("div",{className:"code-text",children:[s.jsx("span",{className:"code-label",children:"专属码："}),s.jsx("span",{className:"code-value",children:n.memberCode})]}),s.jsx("div",{className:"phone-text",children:s.jsxs("span",{children:["绑定手机号：",n.phone]})}),s.jsxs("div",{className:"tip-box",children:["💡 让好友扫描此码领券，他们领到的券会归属到你名下",s.jsx("br",{}),"适合老带新、亲友推荐等场景"]}),s.jsxs("div",{className:"action-btns",children:[s.jsxs(hr,{onClick:y,style:{flex:1},children:[s.jsx(Uw,{size:16,style:{marginRight:4,verticalAlign:"-3px"}})," 复制链接"]}),s.jsxs(hr,{onClick:b,style:{flex:1},color:"warning",children:[s.jsx(Ak,{size:16,style:{marginRight:4,verticalAlign:"-3px"}})," 分享给好友"]})]})]}),s.jsxs("div",{className:"records-card",children:[s.jsxs("div",{className:"records-title",children:["通过此码领取的记录",s.jsxs("span",{className:"records-count",children:["共 ",i.length," 条"]})]}),i.length===0?s.jsx("div",{className:"empty-hint",children:"暂无领取记录，分享给好友试试～"}):s.jsx("div",{className:"records-list",children:i.map(m=>{var v;return s.jsxs("div",{className:"record-item",children:[s.jsxs("div",{className:"record-left",children:[s.jsxs("div",{className:"record-coupon",children:["🎫 ",m.couponName]}),s.jsxs("div",{className:"record-phone",children:[m.actualReceiverPhone||m.phone," 扫了你的码"]})]}),s.jsxs("div",{className:"record-right",children:[s.jsx("div",{className:"record-time",children:(v=m.receiveAt)==null?void 0:v.slice(5,16)}),s.jsx("div",{className:"record-source",children:m.sourceType==="member_code"?"推荐奖励":"扫码领取"})]})]},m.id)})})]}),s.jsx("style",{children:`
        .my-member-code {
          min-height: 100vh;
          background: linear-gradient(135deg, #fef3c7 0%, #fff7ed 60%, #f8fafc 100%);
          padding: 20px 16px 40px;
          font-family: -apple-system, 'PingFang SC', sans-serif;
        }
        .code-card {
          background: #fff;
          border-radius: 16px;
          padding: 24px;
          box-shadow: 0 8px 30px rgba(245,158,11,.12);
          text-align: center;
        }
        .code-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 20px;
        }
        .header-title { font-size: 16px; font-weight: 700; color: #1e293b; }
        .header-badge {
          background: linear-gradient(135deg, #f59e0b, #f97316);
          color: #fff;
          padding: 4px 10px;
          border-radius: 12px;
          font-size: 12px;
        }
        .qr-wrap {
          display: flex;
          justify-content: center;
          align-items: center;
          margin: 16px 0;
          padding: 16px;
          background: linear-gradient(135deg, #fff7ed, #fffbeb);
          border-radius: 12px;
        }
        .qr-svg svg { width: 200px; height: 200px; }
        .qr-placeholder { text-align: center; color: #94a3b8; padding: 20px; }
        .code-text {
          font-size: 18px;
          color: #475569;
          margin-top: 8px;
        }
        .code-label { color: #94a3b8; font-size: 13px; }
        .code-value {
          font-family: 'SF Mono', Consolas, monospace;
          font-weight: 700;
          color: #6366f1;
          letter-spacing: 1px;
        }
        .phone-text { font-size: 13px; color: #64748b; margin-top: 4px; }
        .tip-box {
          background: #fffbeb;
          border: 1px solid #fde68a;
          border-radius: 8px;
          padding: 12px;
          margin: 16px 0;
          font-size: 12px;
          color: #92400e;
          line-height: 1.7;
          text-align: left;
        }
        .action-btns { display: flex; gap: 10px; }

        .records-card {
          margin-top: 16px;
          background: #fff;
          border-radius: 16px;
          padding: 16px;
        }
        .records-title {
          font-size: 15px;
          font-weight: 700;
          color: #1e293b;
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 12px;
        }
        .records-count { font-size: 12px; color: #94a3b8; font-weight: normal; }
        .empty-hint { padding: 30px; text-align: center; color: #94a3b8; font-size: 14px; }
        .record-item {
          display: flex;
          justify-content: space-between;
          padding: 10px 0;
          border-bottom: 1px solid #f1f5f9;
        }
        .record-item:last-child { border-bottom: none; }
        .record-coupon { font-size: 14px; color: #1e293b; font-weight: 500; }
        .record-phone { font-size: 12px; color: #64748b; margin-top: 4px; }
        .record-time { font-size: 12px; color: #94a3b8; }
        .record-source {
          font-size: 12px;
          color: #f59e0b;
          background: #fef3c7;
          padding: 2px 8px;
          border-radius: 10px;
          margin-top: 4px;
          text-align: right;
        }
      `})]}):s.jsxs("div",{style:{padding:40,textAlign:"center",color:"#ef4444"},children:["加载失败，请返回首页重试",s.jsx(hr,{onClick:()=>t("/home"),style:{marginTop:16},children:"返回首页"})]})}function vC(){const[e,t]=x.useState([]);return x.useEffect(()=>{const n=()=>{const i=da("mall");t((i==null?void 0:i.components)||[])};n();const r=i=>{i.key==="hw_miniapp_pages_v2"&&n()};return window.addEventListener("storage",r),()=>window.removeEventListener("storage",r)},[]),s.jsxs("div",{className:"page home-page",children:[s.jsx(ua,{components:e,pageType:"mall"}),s.jsx(Tl,{}),s.jsx("style",{children:".home-page { padding-bottom: 0; }"})]})}rC();sC();const yv="miniapp_tabs_v2",Wm=[{path:"/home",label:"首页",iconName:"home",sort:1,enabled:!0},{path:"/mall",label:"积分商城",iconName:"shopping",sort:2,enabled:!0},{path:"/coupons",label:"卡券",iconName:"ticket",sort:3,enabled:!0},{path:"/member",label:"我的",iconName:"crown",sort:4,enabled:!0,fixed:!0}],yC={home:Nx,coins:ne,shopping:Vk,ticket:Ae,crown:Se,user:pn},bC=["/member"];function wC(){let e=Wm;try{const n=localStorage.getItem(yv);n&&(e=JSON.parse(n))}catch{}let t=e.filter(n=>n.enabled!==!1);return bC.forEach(n=>{const r=t.find(i=>i.path===n);if(r)r.fixed=!0;else{const i=Wm.find(a=>a.path===n);i&&t.push({...i,fixed:!0})}}),t.sort((n,r)=>n.sort-r.sort),t}function kC(){const e=ys(),t=ee(),n="/"+e.pathname.split("/")[1],[,r]=x.useState(0);x.useEffect(()=>{const a=o=>{o.key===yv&&r(l=>l+1)};return window.addEventListener("storage",a),()=>window.removeEventListener("storage",a)},[]);const i=wC();return s.jsx("nav",{className:"tabbar",children:i.map(a=>{const o=yC[a.iconName]||Nx,l=n===a.path;return s.jsxs("button",{className:`tabbar-item ${l?"active":""}`,onClick:()=>t(a.path),children:[s.jsx(o,{size:22,strokeWidth:l?2.4:1.8}),s.jsx("span",{children:a.label})]},a.path)})})}function jC(){return s.jsxs("div",{className:"app-shell",children:[s.jsx(ep,{}),s.jsx(kC,{})]})}const NC={"/points":"我的金币","/parking":"智慧停车","/restaurant":"餐饮导览","/orders":"我的订单","/checkin":"每日签到","/messages":"消息中心","/coupon-center":"领券中心","/profile-edit":"编辑资料","/group-buy":"拼团专区","/survey":"问卷调查","/vote":"投票","/activity-signup":"活动报名","/new-member-gift":"新人礼包","/help-coupon":"助力券","/parking-pay":"停车缴费","/parking-exchange":"金币兑停车","/photo-points":"拍照金币","/online-service":"在线客服","/ai-service":"AI客服","/rental":"租借服务","/group-voucher":"团抵券专区","/member-benefits":"会员等级权益","/member-code":"我的会员码"};function SC(){const e=ys(),t=ee(),n=NC[e.pathname]||"";return s.jsxs("div",{className:"app-shell",children:[s.jsxs("header",{className:"sub-header",children:[s.jsx("button",{className:"sub-back",onClick:()=>t(-1),"aria-label":"返回",children:s.jsx(ue,{size:22})}),s.jsx("span",{className:"sub-title",children:n}),s.jsx("span",{className:"sub-placeholder"})]}),s.jsx(ep,{})]})}function Gm({children:e}){const t=vl(),n=e!==void 0?s.jsx(s.Fragment,{children:e}):s.jsx(ep,{});return t?n:localStorage.getItem("capp-demo-logout")?s.jsx(Ed,{to:"/login",replace:!0}):(JN(),n)}function _C(){return s.jsx(q2,{basename:"/",children:s.jsxs(B2,{children:[s.jsx(W,{path:"/scan-receive",element:s.jsx(fC,{})}),s.jsx(W,{path:"/login",element:s.jsx(H8,{})}),s.jsx(W,{path:"/register",element:s.jsx(N_,{})}),s.jsxs(W,{element:s.jsx(Gm,{}),children:[s.jsxs(W,{element:s.jsx(jC,{}),children:[s.jsx(W,{path:"/home",element:s.jsx(HS,{})}),s.jsx(W,{path:"/mall",element:s.jsx(JS,{})}),s.jsx(W,{path:"/coupons",element:s.jsx(XS,{})}),s.jsx(W,{path:"/member",element:s.jsx(ZS,{})})]}),s.jsxs(W,{element:s.jsx(SC,{}),children:[s.jsx(W,{path:"/points",element:s.jsx(WS,{})}),s.jsx(W,{path:"/parking",element:s.jsx(t_,{})}),s.jsx(W,{path:"/restaurant",element:s.jsx(s_,{})}),s.jsx(W,{path:"/orders",element:s.jsx(f_,{})}),s.jsx(W,{path:"/checkin",element:s.jsx(h_,{})}),s.jsx(W,{path:"/messages",element:s.jsx(w_,{})}),s.jsx(W,{path:"/coupon-center",element:s.jsx(j_,{})}),s.jsx(W,{path:"/profile-edit",element:s.jsx(__,{})}),s.jsx(W,{path:"/group-buy",element:s.jsx(C_,{})}),s.jsx(W,{path:"/survey",element:s.jsx(E_,{})}),s.jsx(W,{path:"/vote",element:s.jsx(z_,{})}),s.jsx(W,{path:"/activity-signup",element:s.jsx(T_,{})}),s.jsx(W,{path:"/new-member-gift",element:s.jsx(O_,{})}),s.jsx(W,{path:"/lucky-wheel",element:s.jsx(M_,{})}),s.jsx(W,{path:"/complaint",element:s.jsx(L_,{})}),s.jsx(W,{path:"/help-coupon",element:s.jsx($_,{})}),s.jsx(W,{path:"/parking-pay",element:s.jsx(D_,{})}),s.jsx(W,{path:"/parking-exchange",element:s.jsx(F_,{})}),s.jsx(W,{path:"/photo-points",element:s.jsx(B_,{})}),s.jsx(W,{path:"/goods-detail/:id",element:s.jsx(U_,{})}),s.jsx(W,{path:"/online-service",element:s.jsx(H_,{})}),s.jsx(W,{path:"/ai-service",element:s.jsx(W_,{})}),s.jsx(W,{path:"/shop-detail",element:s.jsx(u_,{})}),s.jsx(W,{path:"/rental",element:s.jsx(K_,{})}),s.jsx(W,{path:"/community",element:s.jsx(vC,{})}),s.jsx(W,{path:"/group-voucher",element:s.jsx(oC,{})}),s.jsx(W,{path:"/member-benefits",element:s.jsx(pC,{})}),s.jsx(W,{path:"/member-code",element:s.jsx(xC,{})})]}),s.jsx(W,{path:"/search",element:s.jsx(Gm,{children:s.jsx(x_,{})})})]}),s.jsx(W,{path:"/",element:s.jsx(Ed,{to:"/home",replace:!0})}),s.jsx(W,{path:"*",element:s.jsx(Ed,{to:"/home",replace:!0})})]})})}ox(document.getElementById("root")).render(s.jsx(x.StrictMode,{children:s.jsx(_C,{})}));
