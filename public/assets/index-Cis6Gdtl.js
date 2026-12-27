var e=(e,t)=>()=>(t||(e((t={exports:{}}).exports,t,t.exports),e=null),t.exports);(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var c=e((e=>{function t(e,t){var n=e.length;for(e.push(t);0<n;){var r=n-1>>>1,a=e[r];if(0<i(a,t))e[r]=t,e[n]=a,n=r;else break}}function n(e){return e.length===0?null:e[0]}function r(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;for(var r=0,a=e.length,o=a>>>1;r<o;){var s=2*(r+1)-1,c=e[s],l=s+1,u=e[l];if(0>i(c,n))l<a&&0>i(u,c)?(e[r]=u,e[l]=n,r=l):(e[r]=c,e[s]=n,r=s);else if(l<a&&0>i(u,n))e[r]=u,e[l]=n,r=l;else break}}return t}function i(e,t){var n=e.sortIndex-t.sortIndex;return n===0?e.id-t.id:n}if(e.unstable_now=void 0,typeof performance==`object`&&typeof performance.now==`function`){var a=performance;e.unstable_now=function(){return a.now()}}else{var o=Date,s=o.now();e.unstable_now=function(){return o.now()-s}}var c=[],l=[],u=1,d=null,f=3,p=!1,m=!1,h=!1,g=!1,_=typeof setTimeout==`function`?setTimeout:null,v=typeof clearTimeout==`function`?clearTimeout:null,y=typeof setImmediate<`u`?setImmediate:null;function b(e){for(var i=n(l);i!==null;){if(i.callback===null)r(l);else if(i.startTime<=e)r(l),i.sortIndex=i.expirationTime,t(c,i);else break;i=n(l)}}function x(e){if(h=!1,b(e),!m){if(n(c)!==null)m=!0,S||(S=!0,O());else{var t=n(l);t!==null&&j(x,t.startTime-e)}}}var S=!1,C=-1,w=5,T=-1;function E(){return g?!0:!(e.unstable_now()-T<w)}function D(){if(g=!1,S){var t=e.unstable_now();T=t;var i=!0;try{e:{m=!1,h&&(h=!1,v(C),C=-1),p=!0;var a=f;try{t:{for(b(t),d=n(c);d!==null&&!(d.expirationTime>t&&E());){var o=d.callback;if(typeof o==`function`){d.callback=null,f=d.priorityLevel;var s=o(d.expirationTime<=t);if(t=e.unstable_now(),typeof s==`function`){d.callback=s,b(t),i=!0;break t}d===n(c)&&r(c),b(t)}else r(c);d=n(c)}if(d!==null)i=!0;else{var u=n(l);u!==null&&j(x,u.startTime-t),i=!1}}break e}finally{d=null,f=a,p=!1}i=void 0}}finally{i?O():S=!1}}}var O;if(typeof y==`function`)O=function(){y(D)};else if(typeof MessageChannel<`u`){var k=new MessageChannel,A=k.port2;k.port1.onmessage=D,O=function(){A.postMessage(null)}}else O=function(){_(D,0)};function j(t,n){C=_(function(){t(e.unstable_now())},n)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(e){e.callback=null},e.unstable_forceFrameRate=function(e){0>e||125<e?console.error(`forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported`):w=0<e?Math.floor(1e3/e):5},e.unstable_getCurrentPriorityLevel=function(){return f},e.unstable_next=function(e){switch(f){case 1:case 2:case 3:var t=3;break;default:t=f}var n=f;f=t;try{return e()}finally{f=n}},e.unstable_requestPaint=function(){g=!0},e.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=f;f=e;try{return t()}finally{f=n}},e.unstable_scheduleCallback=function(r,i,a){var o=e.unstable_now();switch(typeof a==`object`&&a?(a=a.delay,a=typeof a==`number`&&0<a?o+a:o):a=o,r){case 1:var s=-1;break;case 2:s=250;break;case 5:s=0x3fffffff;break;case 4:s=1e4;break;default:s=5e3}return s=a+s,r={id:u++,callback:i,priorityLevel:r,startTime:a,expirationTime:s,sortIndex:-1},a>o?(r.sortIndex=a,t(l,r),n(c)===null&&r===n(l)&&(h?(v(C),C=-1):h=!0,j(x,a-o))):(r.sortIndex=s,t(c,r),m||p||(m=!0,S||(S=!0,O()))),r},e.unstable_shouldYield=E,e.unstable_wrapCallback=function(e){var t=f;return function(){var n=f;f=t;try{return e.apply(this,arguments)}finally{f=n}}}})),ut=e(((e,t)=>{t.exports=c()})),dt=e((e=>{var t=Symbol.for(`react.transitional.element`),n=Symbol.for(`react.portal`),r=Symbol.for(`react.fragment`),i=Symbol.for(`react.strict_mode`),a=Symbol.for(`react.profiler`),o=Symbol.for(`react.consumer`),s=Symbol.for(`react.context`),c=Symbol.for(`react.forward_ref`),l=Symbol.for(`react.suspense`),u=Symbol.for(`react.memo`),d=Symbol.for(`react.lazy`),f=Symbol.for(`react.activity`),p=Symbol.for(`react.view_transition`),m=Symbol.iterator,h={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},g=Object.assign,_={};function v(e,t,n){this.props=e,this.context=t,this.refs=_,this.updater=n||h}function y(){}v.prototype.isReactComponent={},v.prototype.setState=function(e,t){if(typeof e!=`object`&&typeof e!=`function`&&e!=null)throw Error(`takes an object of state variables to update or a function which returns an object of state variables.`);this.updater.enqueueSetState(this,e,t,`setState`)},v.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,`forceUpdate`)},y.prototype=v.prototype;function b(e,t,n){this.props=e,this.context=t,this.refs=_,this.updater=n||h}var x=b.prototype=new y;x.constructor=b,g(x,v.prototype),x.isPureReactComponent=!0;var S=Array.isArray;function C(){}var w={H:null,A:null,T:null,S:null},T=Object.prototype.hasOwnProperty;function E(e,n,r){var i=r.ref;return{$$typeof:t,type:e,key:n,ref:i===void 0?null:i,props:r}}function D(e){return typeof e==`object`&&!!e&&e.$$typeof===t}var O=/\/+/g;function k(e,t){return typeof e==`object`&&e&&e.key!=null?function(e){var t={"=":`=0`,":":`=2`};return`$`+e.replace(/[=:]/g,function(e){return t[e]})}(``+e.key):t.toString(36)}function A(e,r,i,a,o){var s=typeof e;(s===`undefined`||s===`boolean`)&&(e=null);var c=!1;if(e===null)c=!0;else switch(s){case`bigint`:case`string`:case`number`:c=!0;break;case`object`:switch(e.$$typeof){case t:case n:c=!0;break;case d:return c=e._init,A(c(e._payload),r,i,a,o)}}if(c)return o=o(e),c=a===``?`.`+k(e,0):a,S(o)?(i=``,c!=null&&(i=c.replace(O,`$&/`)+`/`),A(o,r,i,``,function(e){return e})):o!=null&&(D(o)&&(o=function(e,t){return E(e.type,t,e.props)}(o,i+(o.key==null||e&&e.key===o.key?``:(``+o.key).replace(O,`$&/`)+`/`)+c)),r.push(o)),1;c=0;var l=a===``?`.`:a+`:`;if(S(e))for(var u=0;u<e.length;u++)a=e[u],s=l+k(a,u),c+=A(a,r,i,s,o);else if(typeof(u=function(e){return typeof e!=`object`||!e?null:typeof(e=m&&e[m]||e[`@@iterator`])==`function`?e:null}(e))==`function`)for(e=u.call(e),u=0;!(a=e.next()).done;)a=a.value,s=l+k(a,u++),c+=A(a,r,i,s,o);else if(s===`object`){if(typeof e.then==`function`)return A(function(e){switch(e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason;default:switch(typeof e.status==`string`?e.then(C,C):(e.status=`pending`,e.then(function(t){e.status===`pending`&&(e.status=`fulfilled`,e.value=t)},function(t){e.status===`pending`&&(e.status=`rejected`,e.reason=t)})),e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason}}throw e}(e),r,i,a,o);throw r=String(e),Error(`Objects are not valid as a React child (found: `+(r===`[object Object]`?`object with keys {`+Object.keys(e).join(`, `)+`}`:r)+`). If you meant to render a collection of children, use an array instead.`)}return c}function j(e,t,n){if(e==null)return e;var r=[],i=0;return A(e,r,``,``,function(e){return t.call(n,e,i++)}),r}function M(e){if(e._status===-1){var t=(0,e._result)();t.then(function(n){(e._status===0||e._status===-1)&&(e._status=1,e._result=n,t.status===void 0&&(t.status=`fulfilled`,t.value=n))},function(n){(e._status===0||e._status===-1)&&(e._status=2,e._result=n,t.status===void 0&&(t.status=`rejected`,t.reason=n))}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var ee=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)};function N(e){var t=w.T,n={};n.types=t===null?null:t.types,w.T=n;try{var r=e(),i=w.S;i!==null&&i(n,r),typeof r==`object`&&r&&typeof r.then==`function`&&r.then(C,ee)}catch(e){ee(e)}finally{t!==null&&n.types!==null&&(t.types=n.types),w.T=t}}function te(e){var t=w.T;if(t!==null){var n=t.types;n===null?t.types=[e]:n.indexOf(e)===-1&&n.push(e)}else N(te.bind(null,e))}var ne={map:j,forEach:function(e,t,n){j(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return j(e,function(){t++}),t},toArray:function(e){return j(e,function(e){return e})||[]},only:function(e){if(!D(e))throw Error(`React.Children.only expected to receive a single React element child.`);return e}};e.Activity=f,e.Children=ne,e.Component=v,e.Fragment=r,e.Profiler=a,e.PureComponent=b,e.StrictMode=i,e.Suspense=l,e.ViewTransition=p,e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=w,e.__COMPILER_RUNTIME={__proto__:null,c:function(e){return w.H.useMemoCache(e)}},e.addTransitionType=te,e.cache=function(e){return function(){return e.apply(null,arguments)}},e.cacheSignal=function(){return null},e.cloneElement=function(e,t,n){if(e==null)throw Error(`The argument must be a React element, but you passed `+e+`.`);var r=g({},e.props),i=e.key;if(t!=null)for(a in t.key!==void 0&&(i=``+t.key),t)!T.call(t,a)||a===`key`||a===`__self`||a===`__source`||a===`ref`&&t.ref===void 0||(r[a]=t[a]);var a=arguments.length-2;if(a===1)r.children=n;else if(1<a){for(var o=Array(a),s=0;s<a;s++)o[s]=arguments[s+2];r.children=o}return E(e.type,i,r)},e.createContext=function(e){return e={$$typeof:s,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:o,_context:e},e},e.createElement=function(e,t,n){var r,i={},a=null;if(t!=null)for(r in t.key!==void 0&&(a=``+t.key),t)T.call(t,r)&&r!==`key`&&r!==`__self`&&r!==`__source`&&(i[r]=t[r]);var o=arguments.length-2;if(o===1)i.children=n;else if(1<o){for(var s=Array(o),c=0;c<o;c++)s[c]=arguments[c+2];i.children=s}if(e&&e.defaultProps)for(r in o=e.defaultProps)i[r]===void 0&&(i[r]=o[r]);return E(e,a,i)},e.createRef=function(){return{current:null}},e.forwardRef=function(e){return{$$typeof:c,render:e}},e.isValidElement=D,e.lazy=function(e){return{$$typeof:d,_payload:{_status:-1,_result:e},_init:M}},e.memo=function(e,t){return{$$typeof:u,type:e,compare:t===void 0?null:t}},e.startTransition=N,e.unstable_useCacheRefresh=function(){return w.H.useCacheRefresh()},e.use=function(e){return w.H.use(e)},e.useActionState=function(e,t,n){return w.H.useActionState(e,t,n)},e.useCallback=function(e,t){return w.H.useCallback(e,t)},e.useContext=function(e){return w.H.useContext(e)},e.useDebugValue=function(){},e.useDeferredValue=function(e,t){return w.H.useDeferredValue(e,t)},e.useEffect=function(e,t){return w.H.useEffect(e,t)},e.useEffectEvent=function(e){return w.H.useEffectEvent(e)},e.useId=function(){return w.H.useId()},e.useImperativeHandle=function(e,t,n){return w.H.useImperativeHandle(e,t,n)},e.useInsertionEffect=function(e,t){return w.H.useInsertionEffect(e,t)},e.useLayoutEffect=function(e,t){return w.H.useLayoutEffect(e,t)},e.useMemo=function(e,t){return w.H.useMemo(e,t)},e.useOptimistic=function(e,t){return w.H.useOptimistic(e,t)},e.useReducer=function(e,t,n){return w.H.useReducer(e,t,n)},e.useRef=function(e){return w.H.useRef(e)},e.useState=function(e){return w.H.useState(e)},e.useSyncExternalStore=function(e,t,n){return w.H.useSyncExternalStore(e,t,n)},e.useTransition=function(){return w.H.useTransition()},e.version=`19.3.1`})),i=e(((e,t)=>{t.exports=dt()})),a=e((e=>{var t=i();function n(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function r(){}var a={d:{f:r,r:function(){throw Error(n(522))},D:r,C:r,L:r,m:r,X:r,S:r,M:r},p:0,findDOMNode:null},o=Symbol.for(`react.portal`),s=Symbol.for(`react.recoverable`),c=Symbol.for(`react.optimistic_key`),l=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function u(e,t){if(e===`font`)return``;if(typeof t==`string`)return t===`use-credentials`?t:``}e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=a,e.browser=function(e){return{$$typeof:s,_reason:e}},e.createPortal=function(e,t){var r=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(n(299));return function(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:o,key:r==null?null:r===c?c:``+r,children:e,containerInfo:t,implementation:n}}(e,t,null,r)},e.flushSync=function(e){var t=l.T,n=a.p;try{if(l.T=null,a.p=2,e)return e()}finally{l.T=t,a.p=n,a.d.f()}},e.preconnect=function(e,t){typeof e==`string`&&(t?(t=t.crossOrigin,t=typeof t==`string`?t===`use-credentials`?t:``:void 0):t=null,a.d.C(e,t))},e.prefetchDNS=function(e){typeof e==`string`&&a.d.D(e)},e.preinit=function(e,t){if(typeof e==`string`&&t&&typeof t.as==`string`){var n=t.as,r=u(n,t.crossOrigin),i=typeof t.integrity==`string`?t.integrity:void 0,o=typeof t.fetchPriority==`string`?t.fetchPriority:void 0;n===`style`?a.d.S(e,typeof t.precedence==`string`?t.precedence:void 0,{crossOrigin:r,integrity:i,fetchPriority:o}):n===`script`&&a.d.X(e,{crossOrigin:r,integrity:i,fetchPriority:o,nonce:typeof t.nonce==`string`?t.nonce:void 0})}},e.preinitModule=function(e,t){if(typeof e==`string`){if(typeof t==`object`&&t){if(t.as==null||t.as===`script`){var n=u(t.as,t.crossOrigin);a.d.M(e,{crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0})}}else t??a.d.M(e)}},e.preload=function(e,t){if(typeof e==`string`&&typeof t==`object`&&t&&typeof t.as==`string`){var n=t.as,r=u(n,t.crossOrigin);a.d.L(e,n,{crossOrigin:r,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,type:typeof t.type==`string`?t.type:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy==`string`?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet==`string`?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes==`string`?t.imageSizes:void 0,media:typeof t.media==`string`?t.media:void 0})}},e.preloadModule=function(e,t){if(typeof e==`string`){if(t){var n=u(t.as,t.crossOrigin);a.d.m(e,{as:typeof t.as==`string`&&t.as!==`script`?t.as:void 0,crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0})}else a.d.m(e)}},e.requestFormReset=function(e){a.d.r(e)},e.unstable_batchedUpdates=function(e,t){return e(t)},e.useFormState=function(e,t,n){return l.H.useFormState(e,t,n)},e.useFormStatus=function(){return l.H.useHostTransitionStatus()},e.version=`19.3.1`})),o=e(((e,t)=>{function n(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`&&typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE==`function`)try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=a()})),s=e((e=>{var t=ut(),n=i(),r=o();function a(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function s(e){for(var t=e,n=t;n&&!n.alternate;)(t=n).flags&4098&&(e=t.return),n=t.return;for(;t.return;)t=t.return;return t.tag===3?e:null}function c(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate)!==null&&(t=e.memoizedState),t!==null)return t.dehydrated}return null}function l(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate)!==null&&(t=e.memoizedState),t!==null)return t.dehydrated}return null}function u(e){if(s(e)!==e)throw Error(a(188))}function d(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if((t=d(e))!==null)return t;e=e.sibling}return null}function f(e,t,n,r,i,a){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&n(e,r,i,a)||(e.tag!==22||e.memoizedState===null)&&(t||e.tag!==5&&e.tag!==27)&&f(e.child,t,n,r,i,a))return!0;e=e.sibling}return!1}function p(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function m(e){var t=!1;for(e=e.return;e!==null&&(e.tag===4&&(t=!0),e.tag!==3&&e.tag!==5&&e.tag!==27);)e=e.return;return t}function h(e){var t=[null,null],n=p(e);return n===null||g(t,e,n.child,{foundSelf:!1}),t}function g(e,t,n,r){for(;n!==null;){if(n===t)r.foundSelf=!0;else if(n.tag===5||n.tag===27||n.tag===6){if(r.foundSelf)return e[1]=n,!0;e[0]=n}else if((n.tag!==22||n.memoizedState===null)&&g(e,t,n.child,r))return!0;n=n.sibling}return!1}function _(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(a(559))}}var v=null,y=null;function b(e,t,n){return e===n||e===t&&(v=e,!0)}function x(e,t,n){return e===n?(y=e,!1):e===t&&(y!==null&&(v=e),!0)}function S(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function C(e,t,n){for(var r=0,i=e;i;i=n(i))r++;i=0;for(var a=t;a;a=n(a))i++;for(;0<r-i;)e=n(e),r--;for(;0<i-r;)t=n(t),i--;for(;r--;){if(e===t||t!==null&&e===t.alternate)return e;e=n(e),t=n(t)}return null}var w=Object.assign,T=Symbol.for(`react.element`),E=Symbol.for(`react.transitional.element`),D=Symbol.for(`react.portal`),O=Symbol.for(`react.fragment`),k=Symbol.for(`react.strict_mode`),A=Symbol.for(`react.profiler`),j=Symbol.for(`react.consumer`),M=Symbol.for(`react.context`),ee=Symbol.for(`react.forward_ref`),N=Symbol.for(`react.suspense`),te=Symbol.for(`react.suspense_list`),ne=Symbol.for(`react.memo`),re=Symbol.for(`react.lazy`),ie=Symbol.for(`react.activity`),P=Symbol.for(`react.legacy_hidden`),F=Symbol.for(`react.memo_cache_sentinel`),I=Symbol.for(`react.view_transition`),ae=Symbol.for(`react.recoverable`),oe=Symbol.iterator;function se(e){return typeof e!=`object`||!e?null:typeof(e=oe&&e[oe]||e[`@@iterator`])==`function`?e:null}var ce=Symbol.for(`react.client.reference`);function le(e){if(e==null)return null;if(typeof e==`function`)return e.$$typeof===ce?null:e.displayName||e.name||null;if(typeof e==`string`)return e;switch(e){case O:return`Fragment`;case A:return`Profiler`;case k:return`StrictMode`;case N:return`Suspense`;case te:return`SuspenseList`;case ie:return`Activity`;case I:return`ViewTransition`}if(typeof e==`object`)switch(e.$$typeof){case D:return`Portal`;case M:return e.displayName||`Context`;case j:return(e._context.displayName||`Context`)+`.Consumer`;case ee:var t=e.render;return e=e.displayName,e||=(e=t.displayName||t.name||``)===``?`ForwardRef`:`ForwardRef(`+e+`)`;case ne:return(t=e.displayName||null)===null?le(e.type)||`Memo`:t;case re:t=e._payload,e=e._init;try{return le(e(t))}catch{}}return null}var ue=Array.isArray,L=n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,R=r.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,de={pending:!1,data:null,method:null,action:null},fe=[],pe=-1;function me(e){return{current:e}}function z(e){0>pe||(e.current=fe[pe],fe[pe]=null,pe--)}function B(e,t){pe++,fe[pe]=e.current,e.current=t}var he=me(null),ge=me(null),_e=me(null),ve=me(null);function ye(e,t){switch(B(_e,t),B(ge,e),B(he,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?g6(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=g6(t),e=_6(t,e);else switch(e){case`svg`:e=1;break;case`math`:e=2;break;default:e=0}}z(he),B(he,e)}function be(){z(he),z(ge),z(_e)}function xe(e){var t=e.memoizedState;t!==null&&(Cx._currentValue=t.memoizedState,B(ve,e)),t=he.current;var n=_6(t,e.type);t!==n&&(B(ge,e),B(he,n))}function Se(e){ge.current===e&&(z(he),z(ge)),ve.current===e&&(z(ve),Cx._currentValue=de)}var Ce,we;function Te(e){if(Ce===void 0)try{throw Error()}catch(e){var t=e.stack.trim().match(/\n( *(at )?)/);Ce=t&&t[1]||``,we=-1<e.stack.indexOf(`
    at`)?` (<anonymous>)`:-1<e.stack.indexOf(`@`)?`@unknown:0:0`:``}return`
`+Ce+e+we}var Ee=!1;function et(e,t){if(!e||Ee)return``;Ee=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(t){var n=function(){throw Error()};if(Object.defineProperty(n.prototype,"props",{set:function(){throw Error()}}),typeof Reflect==`object`&&Reflect.construct){try{Reflect.construct(n,[])}catch(e){var r=e}Reflect.construct(e,[],n)}else{try{n.call()}catch(e){r=e}n=!1;try{var i=Object.getOwnPropertyDescriptor(e.prototype,`props`);Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),n=!0,new e}finally{n&&(i===void 0?delete e.prototype.props:Object.defineProperty(e.prototype,"props",i))}}}else{try{throw Error()}catch(e){r=e}(n=e())&&typeof n.catch==`function`&&n.catch(function(){})}}catch(e){if(e&&r&&typeof e.stack==`string`)return[e.stack,r.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName=`DetermineComponentFrameRoot`;var i=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,`name`);i&&i.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:`DetermineComponentFrameRoot`});var a=r.DetermineComponentFrameRoot(),o=a[0],s=a[1];if(o&&s){var c=o.split(`
`),l=s.split(`
`);for(i=r=0;r<c.length&&!c[r].includes(`DetermineComponentFrameRoot`);)r++;for(;i<l.length&&!l[i].includes(`DetermineComponentFrameRoot`);)i++;if(r===c.length||i===l.length)for(r=c.length-1,i=l.length-1;1<=r&&0<=i&&c[r]!==l[i];)i--;for(;1<=r&&0<=i;r--,i--)if(c[r]!==l[i]){if(r!==1||i!==1)do if(r--,i--,0>i||c[r]!==l[i]){var u=`
`+c[r].replace(` at new `,` at `);return e.displayName&&u.includes(`<anonymous>`)&&(u=u.replace(`<anonymous>`,e.displayName)),u}while(1<=r&&0<=i);break}}}finally{Ee=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:``)?Te(n):``}function tt(e,t){switch(e.tag){case 26:case 27:case 5:return Te(e.type);case 16:return Te(`Lazy`);case 13:return e.child!==t&&t!==null?Te(`Suspense Fallback`):Te(`Suspense`);case 19:return Te(`SuspenseList`);case 0:case 15:return et(e.type,!1);case 11:return et(e.type.render,!1);case 1:return et(e.type,!0);case 31:return Te(`Activity`);case 30:return Te(`ViewTransition`);default:return``}}function nt(e){try{var t=``,n=null;do t+=tt(e,n),n=e,e=e.return;while(e);return t}catch(e){return`
Error generating stack: `+e.message+`
`+e.stack}}var rt=Object.prototype.hasOwnProperty,it=t.unstable_scheduleCallback,at=t.unstable_cancelCallback,ot=t.unstable_shouldYield,st=t.unstable_requestPaint,ct=t.unstable_now,lt=t.unstable_getCurrentPriorityLevel,dt=t.unstable_ImmediatePriority,ft=t.unstable_UserBlockingPriority,pt=t.unstable_NormalPriority,mt=t.unstable_LowPriority,ht=t.unstable_IdlePriority,gt=t.log,_t=t.unstable_setDisableYieldValue,vt=null,yt=null;function bt(e){if(typeof gt==`function`&&_t(e),yt&&typeof yt.setStrictMode==`function`)try{yt.setStrictMode(vt,e)}catch{}}var xt=Math.clz32?Math.clz32:function(e){return(e>>>=0)==0?32:31-(St(e)/Ct|0)|0},St=Math.log,Ct=Math.LN2,wt=256,Tt=262144,Et=4194304;function en(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 0x8000000:return 0x8000000;case 268435456:return 268435456;case 536870912:return 536870912;case 0x40000000:return 0;default:return e}}function tn(e,t,n){var r=e.pendingLanes;if(r===0)return 0;var i=0,a=e.suspendedLanes,o=e.pingedLanes;e=e.warmLanes;var s=r&0x7ffffff;return s===0?(s=r&~a)===0?o===0?n||(n=r&~e)!==0&&(i=en(n)):i=en(o):i=en(s):(r=s&~a)===0?(o&=s)===0?n||(n=s&~e)!==0&&(i=en(n)):i=en(o):i=en(r),i===0?0:t!==0&&t!==i&&(t&a)===0&&(a=i&-i,n=t&-t,a>=n||a===32&&n&4194048)?t:i}function nn(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function rn(e,t){t&8&&(t|=t&32);var n=e.entangledLanes;if(n!==0)for(e=e.entanglements,n&=t;0<n;){var r=31-xt(n),i=1<<r;t|=e[r],n&=~i}return t}function an(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;default:return-1}}function on(){var e=Et;return!((Et<<=1)&62914560)&&(Et=4194304),e}function sn(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function cn(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function ln(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var r=31-xt(t);e.entangledLanes|=t,e.entanglements[r]=e.entanglements[r]|0x40000000|n&261930}function un(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-xt(n),i=1<<r;i&t|e[r]&t&&(e[r]|=t),n&=~i}}function dn(e,t){var n=t&-t;return((n=n&42?1:fn(n))&(e.suspendedLanes|t))===0?n:0}function fn(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=0x8000000;break;default:e=0}return e}function pn(e){return e&=-e,2<e?8<e?e&0x7ffffff?32:268435456:8:2}function mn(){var e=R.p;return e===0?(e=window.event)===void 0?32:u5(e.type):e}function hn(e,t){var n=R.p;try{return R.p=e,t()}finally{R.p=n}}var gn=Math.random().toString(36).slice(2),_n=`__reactFiber$`+gn,vn=`__reactProps$`+gn,yn=`__reactContainer$`+gn,bn=`__reactEvents$`+gn,xn=`__reactListeners$`+gn,Sn=`__reactHandles$`+gn,Cn=`__reactResources$`+gn,wn=`__reactMarker$`+gn,Tn=`__reactLoad$`+gn;function En(e){delete e[_n],delete e[vn],delete e[xn],delete e[Sn]}function er(e){var t;if(t=e[_n])return t;for(var n=e.parentNode;n;){if(t=n[yn]||n[_n]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=m8(e);e!==null;){if(n=e[_n])return n;e=m8(e)}return t}e=n,n=e.parentNode}return null}function tr(e){if(e=e[_n]||e[yn]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function nr(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(a(33))}function rr(e){var t=e[Cn];return t||=e[Cn]={hoistableStyles:new Map,hoistableScripts:new Map}}function ir(e){e[wn]=!0}function ar(e){e[Tn]=void 0}var or=new Set,sr={};function cr(e,t){lr(e,t),lr(e+`Capture`,t)}function lr(e,t){for(sr[e]=t,e=0;e<t.length;e++)or.add(t[e])}var ur=RegExp(`^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$`),dr={},fr={},V=!1;function pr(){var e=V;return V=!1,e}function mr(e,t,n){if(rt.call(fr,t)||!rt.call(dr,t)&&(ur.test(t)?fr[t]=!0:(dr[t]=!0,0))){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:e.removeAttribute(t);return;case`boolean`:var r=t.toLowerCase().slice(0,5);if(r!==`data-`&&r!==`aria-`){e.removeAttribute(t);return}}e.setAttribute(t,n)}}}function hr(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(t);return}e.setAttribute(t,n)}}function gr(e,t,n,r){if(r===null)e.removeAttribute(n);else{switch(typeof r){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(n);return}e.setAttributeNS(t,n,r)}}function _r(e){switch(typeof e){case`bigint`:case`boolean`:case`number`:case`string`:case`undefined`:case`object`:return e;default:return``}}function vr(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()===`input`&&(t===`checkbox`||t===`radio`)}function yr(e){if(!e._valueTracker){var t=vr(e)?`checked`:`value`;e._valueTracker=function(e,t,n){var r=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&r!==void 0&&typeof r.get==`function`&&typeof r.set==`function`){var i=r.get,a=r.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return i.call(this)},set:function(e){n=``+e,a.call(this,e)}}),Object.defineProperty(e,t,{enumerable:r.enumerable}),{getValue:function(){return n},setValue:function(e){n=``+e},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}(e,t,``+e[t])}}function br(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r=``;return e&&(r=vr(e)?e.checked?`true`:`false`:e.value),(e=r)!==n&&(t.setValue(e),!0)}var xr=/[\n"\\]/g;function Sr(e){return e.replace(xr,function(e){return`\\`+e.charCodeAt(0).toString(16)+` `})}function Cr(e,t,n,r,i,a,o,s){e.name=``,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`?e.type=o:e.removeAttribute(`type`),t==null?o!==`submit`&&o!==`reset`||e.removeAttribute(`value`):o===`number`?(t===0&&e.value===``||e.value!=t)&&(e.value=``+_r(t)):e.value!==``+_r(t)&&(e.value=``+_r(t)),t==null?n==null?r!=null&&e.removeAttribute(`value`):Tr(e,_r(n)):o===`number`&&e.value==t?Tr(e,_r(e.value)):Tr(e,_r(t)),i==null&&a!=null&&(e.defaultChecked=!!a),i!=null&&(e.checked=i&&typeof i!=`function`&&typeof i!=`symbol`),s!=null&&typeof s!=`function`&&typeof s!=`symbol`&&typeof s!=`boolean`?e.name=``+_r(s):e.removeAttribute(`name`)}function wr(e,t,n,r,i,a,o,s){if(a!=null&&typeof a!=`function`&&typeof a!=`symbol`&&typeof a!=`boolean`&&(e.type=a),t!=null||n!=null){if(!(a!==`submit`&&a!==`reset`||t!=null)){yr(e);return}n=n==null?``:``+_r(n),t=t==null?n:``+_r(t),s||t===e.value||(e.value=t),e.defaultValue=t}r??=i,r=typeof r!=`function`&&typeof r!=`symbol`&&!!r,e.checked=s?e.checked:!!r,e.defaultChecked=!!r,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`&&(e.name=o),yr(e)}function Tr(e,t){e.defaultValue!==``+t&&(e.defaultValue=``+t)}function Er(e,t,n,r){if(e=e.options,t){t={};for(var i=0;i<n.length;i++)t[`$`+n[i]]=!0;for(n=0;n<e.length;n++)i=t.hasOwnProperty(`$`+e[n].value),e[n].selected!==i&&(e[n].selected=i),i&&r&&(e[n].defaultSelected=!0)}else{for(n=``+_r(n),t=null,i=0;i<e.length;i++){if(e[i].value===n){e[i].selected=!0,r&&(e[i].defaultSelected=!0);return}t!==null||e[i].disabled||(t=e[i])}t!==null&&(t.selected=!0)}}function ei(e,t,n){t!=null&&((t=``+_r(t))!==e.value&&(e.value=t),n==null)?e.defaultValue!==t&&(e.defaultValue=t):e.defaultValue=n==null?``:``+_r(n)}function ti(e,t,n,r){if(t==null){if(r!=null){if(n!=null)throw Error(a(92));if(ue(r)){if(1<r.length)throw Error(a(93));r=r[0]}n=r}t=n??=``}n=_r(t),e.defaultValue=n,(r=e.textContent)===n&&r!==``&&r!==null&&(e.value=r),yr(e)}function ni(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var ri=new Set(`animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp`.split(` `));function ii(e,t,n){var r=t.indexOf(`--`)===0;n==null||typeof n==`boolean`||n===``?r?e.setProperty(t,``):t===`float`?e.cssFloat=``:e[t]=``:r?e.setProperty(t,n):typeof n!=`number`||n===0||ri.has(t)?t===`float`?e.cssFloat=n:e[t]=(``+n).trim():e[t]=n+`px`}function ai(e,t,n){if(t!=null&&typeof t!=`object`)throw Error(a(62));if(e=e.style,n!=null){for(var r in n)!n.hasOwnProperty(r)||t!=null&&t.hasOwnProperty(r)||(r.indexOf(`--`)===0?e.setProperty(r,``):r===`float`?e.cssFloat=``:e[r]=``,V=!0);for(var i in t)r=t[i],t.hasOwnProperty(i)&&n[i]!==r&&(ii(e,i,r),V=!0)}else for(var o in t)t.hasOwnProperty(o)&&ii(e,o,t[o])}function oi(e){if(e.indexOf(`-`)===-1)return!1;switch(e){case`annotation-xml`:case`color-profile`:case`font-face`:case`font-face-src`:case`font-face-uri`:case`font-face-format`:case`font-face-name`:case`missing-glyph`:return!1;default:return!0}}var si=new Map([[`acceptCharset`,`accept-charset`],[`htmlFor`,`for`],[`httpEquiv`,`http-equiv`],[`crossOrigin`,`crossorigin`],[`accentHeight`,`accent-height`],[`alignmentBaseline`,`alignment-baseline`],[`arabicForm`,`arabic-form`],[`baselineShift`,`baseline-shift`],[`capHeight`,`cap-height`],[`clipPath`,`clip-path`],[`clipRule`,`clip-rule`],[`colorInterpolation`,`color-interpolation`],[`colorInterpolationFilters`,`color-interpolation-filters`],[`colorProfile`,`color-profile`],[`colorRendering`,`color-rendering`],[`dominantBaseline`,`dominant-baseline`],[`enableBackground`,`enable-background`],[`fillOpacity`,`fill-opacity`],[`fillRule`,`fill-rule`],[`floodColor`,`flood-color`],[`floodOpacity`,`flood-opacity`],[`fontFamily`,`font-family`],[`fontSize`,`font-size`],[`fontSizeAdjust`,`font-size-adjust`],[`fontStretch`,`font-stretch`],[`fontStyle`,`font-style`],[`fontVariant`,`font-variant`],[`fontWeight`,`font-weight`],[`glyphName`,`glyph-name`],[`glyphOrientationHorizontal`,`glyph-orientation-horizontal`],[`glyphOrientationVertical`,`glyph-orientation-vertical`],[`horizAdvX`,`horiz-adv-x`],[`horizOriginX`,`horiz-origin-x`],[`imageRendering`,`image-rendering`],[`letterSpacing`,`letter-spacing`],[`lightingColor`,`lighting-color`],[`markerEnd`,`marker-end`],[`markerMid`,`marker-mid`],[`markerStart`,`marker-start`],[`maskType`,`mask-type`],[`overlinePosition`,`overline-position`],[`overlineThickness`,`overline-thickness`],[`paintOrder`,`paint-order`],[`panose-1`,`panose-1`],[`pointerEvents`,`pointer-events`],[`renderingIntent`,`rendering-intent`],[`shapeRendering`,`shape-rendering`],[`stopColor`,`stop-color`],[`stopOpacity`,`stop-opacity`],[`strikethroughPosition`,`strikethrough-position`],[`strikethroughThickness`,`strikethrough-thickness`],[`strokeDasharray`,`stroke-dasharray`],[`strokeDashoffset`,`stroke-dashoffset`],[`strokeLinecap`,`stroke-linecap`],[`strokeLinejoin`,`stroke-linejoin`],[`strokeMiterlimit`,`stroke-miterlimit`],[`strokeOpacity`,`stroke-opacity`],[`strokeWidth`,`stroke-width`],[`textAnchor`,`text-anchor`],[`textDecoration`,`text-decoration`],[`textRendering`,`text-rendering`],[`transformOrigin`,`transform-origin`],[`underlinePosition`,`underline-position`],[`underlineThickness`,`underline-thickness`],[`unicodeBidi`,`unicode-bidi`],[`unicodeRange`,`unicode-range`],[`unitsPerEm`,`units-per-em`],[`vAlphabetic`,`v-alphabetic`],[`vHanging`,`v-hanging`],[`vIdeographic`,`v-ideographic`],[`vMathematical`,`v-mathematical`],[`vectorEffect`,`vector-effect`],[`vertAdvY`,`vert-adv-y`],[`vertOriginX`,`vert-origin-x`],[`vertOriginY`,`vert-origin-y`],[`wordSpacing`,`word-spacing`],[`writingMode`,`writing-mode`],[`xmlnsXlink`,`xmlns:xlink`],[`xHeight`,`x-height`]]),ci=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function li(e){return ci.test(``+e)?`javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')`:e}function ui(){}var di=null;function fi(e){return(e=e.target||e.srcElement||window).correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var pi=null,mi=null;function hi(e){var t=tr(e);if(t&&(e=t.stateNode)){var n=e[vn]||null;switch(e=t.stateNode,t.type){case`input`:if(Cr(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type===`radio`&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll(`input[name="`+Sr(``+t)+`"][type="radio"]`),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var i=r[vn]||null;if(!i)throw Error(a(90));Cr(r,i.value,i.defaultValue,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name)}}for(t=0;t<n.length;t++)(r=n[t]).form===e.form&&br(r)}break;case`textarea`:ei(e,n.value,n.defaultValue);break;case`select`:(t=n.value)!=null&&Er(e,!!n.multiple,t,!1)}}}var gi=!1;function _i(e,t,n){if(gi)return e(t,n);gi=!0;try{return e(t)}finally{if(gi=!1,(pi!==null||mi!==null)&&(T2(),pi&&(t=pi,e=mi,mi=pi=null,hi(t),e)))for(t=0;t<e.length;t++)hi(e[t])}}function vi(e,t){var n=e.stateNode;if(n===null)return null;var r=n[vn]||null;if(r===null)return null;switch(n=r[t],t){case`onClick`:case`onClickCapture`:case`onDoubleClick`:case`onDoubleClickCapture`:case`onMouseDown`:case`onMouseDownCapture`:case`onMouseMove`:case`onMouseMoveCapture`:case`onMouseUp`:case`onMouseUpCapture`:case`onMouseEnter`:(r=!r.disabled)||(e=e.type,r=e!==`button`&&e!==`input`&&e!==`select`&&e!==`textarea`),e=!r;break;default:e=!1}if(e)return null;if(n&&typeof n!=`function`)throw Error(a(231,t,typeof n));return n}var yi=typeof window<`u`&&window.document!==void 0&&window.document.createElement!==void 0,bi=!1;if(yi)try{var xi={};Object.defineProperty(xi,"passive",{get:function(){bi=!0}}),window.addEventListener(`test`,xi,xi),window.removeEventListener(`test`,xi,xi)}catch{bi=!1}var Si=null,Ci=null,wi=null;function Ti(){if(wi)return wi;var e,t=Ci,n=t.length,r,i=`value`in Si?Si.value:Si.textContent,a=i.length;for(e=0;e<n&&t[e]===i[e];e++);var o=n-e;for(r=1;r<=o&&t[n-r]===i[a-r];r++);return wi=i.slice(e,1<r?1-r:void 0)}function Ei(e){var t=e.keyCode;return`charCode`in e?(e=e.charCode)===0&&t===13&&(e=13):e=t,e===10&&(e=13),32<=e||e===13?e:0}function ea(){return!0}function ta(){return!1}function na(e){function t(t,n,r,i,a){for(var o in this._reactName=t,this._targetInst=r,this.type=n,this.nativeEvent=i,this.target=a,this.currentTarget=null,e)e.hasOwnProperty(o)&&(t=e[o],this[o]=t?t(i):i[o]);return this.isDefaultPrevented=(i.defaultPrevented==null?!1===i.returnValue:i.defaultPrevented)?ea:ta,this.isPropagationStopped=ta,this}return w(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var e=this.nativeEvent;e&&(e.preventDefault?e.preventDefault():typeof e.returnValue!=`unknown`&&(e.returnValue=!1),this.isDefaultPrevented=ea)},stopPropagation:function(){var e=this.nativeEvent;e&&(e.stopPropagation?e.stopPropagation():typeof e.cancelBubble!=`unknown`&&(e.cancelBubble=!0),this.isPropagationStopped=ea)},persist:function(){},isPersistent:ea}),t}var ra={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},ia=na(ra),aa=w({},ra,{view:0,detail:0}),oa=na(aa),sa,ca,la,ua=w({},aa,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:xa,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return`movementX`in e?e.movementX:(e!==la&&(la&&e.type===`mousemove`?(sa=e.screenX-la.screenX,ca=e.screenY-la.screenY):ca=sa=0,la=e),sa)},movementY:function(e){return`movementY`in e?e.movementY:ca}}),da=na(ua),fa=na(w({},ua,{dataTransfer:0})),pa=na(w({},aa,{relatedTarget:0})),ma=na(w({},ra,{animationName:0,elapsedTime:0,pseudoElement:0})),ha=na(w({},ra,{clipboardData:function(e){return`clipboardData`in e?e.clipboardData:window.clipboardData}})),ga=na(w({},ra,{data:0})),_a={Esc:`Escape`,Spacebar:` `,Left:`ArrowLeft`,Up:`ArrowUp`,Right:`ArrowRight`,Down:`ArrowDown`,Del:`Delete`,Win:`OS`,Menu:`ContextMenu`,Apps:`ContextMenu`,Scroll:`ScrollLock`,MozPrintableKey:`Unidentified`},va={8:`Backspace`,9:`Tab`,12:`Clear`,13:`Enter`,16:`Shift`,17:`Control`,18:`Alt`,19:`Pause`,20:`CapsLock`,27:`Escape`,32:` `,33:`PageUp`,34:`PageDown`,35:`End`,36:`Home`,37:`ArrowLeft`,38:`ArrowUp`,39:`ArrowRight`,40:`ArrowDown`,45:`Insert`,46:`Delete`,112:`F1`,113:`F2`,114:`F3`,115:`F4`,116:`F5`,117:`F6`,118:`F7`,119:`F8`,120:`F9`,121:`F10`,122:`F11`,123:`F12`,144:`NumLock`,145:`ScrollLock`,224:`Meta`},ya={Alt:`altKey`,Control:`ctrlKey`,Meta:`metaKey`,Shift:`shiftKey`};function ba(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=ya[e])?!!t[e]:!1}function xa(){return ba}var Sa=na(w({},aa,{key:function(e){if(e.key){var t=_a[e.key]||e.key;if(t!==`Unidentified`)return t}return e.type===`keypress`?(e=Ei(e))===13?`Enter`:String.fromCharCode(e):e.type===`keydown`||e.type===`keyup`?va[e.keyCode]||`Unidentified`:``},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:xa,charCode:function(e){return e.type===`keypress`?Ei(e):0},keyCode:function(e){return e.type===`keydown`||e.type===`keyup`?e.keyCode:0},which:function(e){return e.type===`keypress`?Ei(e):e.type===`keydown`||e.type===`keyup`?e.keyCode:0}})),Ca=na(w({},ua,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0})),wa=na(w({},ra,{submitter:0})),Ta=na(w({},aa,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:xa})),Ea=na(w({},ra,{propertyName:0,elapsedTime:0,pseudoElement:0})),eo=na(w({},ua,{deltaX:function(e){return`deltaX`in e?e.deltaX:`wheelDeltaX`in e?-e.wheelDeltaX:0},deltaY:function(e){return`deltaY`in e?e.deltaY:`wheelDeltaY`in e?-e.wheelDeltaY:`wheelDelta`in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0})),to=na(w({},ra,{newState:0,oldState:0,source:0})),no=[9,13,27,32],ro=yi&&`CompositionEvent`in window,io=null;yi&&`documentMode`in document&&(io=document.documentMode);var ao=yi&&`TextEvent`in window&&!io,oo=yi&&(!ro||io&&8<io&&11>=io),so=` `,co=!1;function lo(e,t){switch(e){case`keyup`:return no.indexOf(t.keyCode)!==-1;case`keydown`:return t.keyCode!==229;case`keypress`:case`mousedown`:case`focusout`:return!0;default:return!1}}function uo(e){return typeof(e=e.detail)==`object`&&`data`in e?e.data:null}var fo=!1,po={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function mo(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t===`input`?!!po[e.type]:t===`textarea`}function ho(e,t,n,r){pi?mi?mi.push(r):mi=[r]:pi=r,t=t6(t,`onChange`),0<t.length&&(n=new ia(`onChange`,`change`,null,n,r),e.push({event:n,listeners:t}))}var go=null,_o=null;function vo(e){x3(e,0)}function yo(e){if(br(nr(e)))return e}function bo(e,t){if(e===`change`)return t}var xo=!1;if(yi){var So;if(yi){var Co=`oninput`in document;if(!Co){var wo=document.createElement(`div`);wo.setAttribute(`oninput`,`return;`),Co=typeof wo.oninput==`function`}So=Co}else So=!1;xo=So&&(!document.documentMode||9<document.documentMode)}function To(){go&&(go.detachEvent(`onpropertychange`,Eo),_o=go=null)}function Eo(e){if(e.propertyName===`value`&&yo(_o)){var t=[];ho(t,_o,e,fi(e)),_i(vo,t)}}function es(e,t,n){e===`focusin`?(To(),go=t,_o=n,go.attachEvent(`onpropertychange`,Eo)):e===`focusout`&&To()}function ts(e){if(e===`selectionchange`||e===`keyup`||e===`keydown`)return yo(_o)}function ns(e,t){if(e===`click`)return yo(t)}function rs(e,t){if(e===`input`||e===`change`)return yo(t)}var is=typeof Object.is==`function`?Object.is:function(e,t){return e===t&&(e!==0||1/e==1/t)||e!==e&&t!==t};function as(e,t){if(is(e,t))return!0;if(typeof e!=`object`||!e||typeof t!=`object`||!t)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var i=n[r];if(!rt.call(t,i)||!is(e[i],t[i]))return!1}return!0}function os(e){if((e||=typeof document<`u`?document:void 0)===void 0)return null;try{return e.activeElement||e.body}catch{return e.body}}function ss(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function cs(e,t){var n=ss(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=ss(n)}}function ls(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?ls(e,t.parentNode):`contains`in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function us(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=os(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href==`string`}catch{n=!1}if(n)e=t.contentWindow;else break;t=os(e.document)}return t}function ds(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t===`input`&&(e.type===`text`||e.type===`search`||e.type===`tel`||e.type===`url`||e.type===`password`)||t===`textarea`||e.contentEditable===`true`)}var fs=yi&&`documentMode`in document&&11>=document.documentMode,ps=null,ms=null,hs=null,gs=!1;function _s(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;gs||ps==null||ps!==os(r)||(r=ps,`selectionStart`in r&&ds(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),hs&&as(hs,r)||(hs=r,r=t6(ms,`onSelect`),0<r.length&&(t=new ia(`onSelect`,`select`,null,t,n),e.push({event:t,listeners:r}),t.target=ps)))}function vs(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n[`Webkit`+e]=`webkit`+t,n[`Moz`+e]=`moz`+t,n}var ys={animationend:vs(`Animation`,`AnimationEnd`),animationiteration:vs(`Animation`,`AnimationIteration`),animationstart:vs(`Animation`,`AnimationStart`),transitionrun:vs(`Transition`,`TransitionRun`),transitionstart:vs(`Transition`,`TransitionStart`),transitioncancel:vs(`Transition`,`TransitionCancel`),transitionend:vs(`Transition`,`TransitionEnd`)},bs={},xs={};yi&&(xs=document.createElement(`div`).style,`AnimationEvent`in window||(delete ys.animationend.animation,delete ys.animationiteration.animation,delete ys.animationstart.animation),`TransitionEvent`in window||delete ys.transitionend.transition);function Ss(e){if(bs[e])return bs[e];if(!ys[e])return e;var t=ys[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in xs)return bs[e]=t[n];return e}var Cs=Ss(`animationend`),ws=Ss(`animationiteration`),Ts=Ss(`animationstart`),Es=Ss(`transitionrun`),ec=Ss(`transitionstart`),tc=Ss(`transitioncancel`),nc=Ss(`transitionend`),rc=new Map,ic=`abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel`.split(` `);ic.push(`scrollEnd`);function ac(e,t){rc.set(e,t),cr(t,[e])}var oc=0;function sc(e,t){if(e.name!=null&&e.name!==`auto`)return e.name;if(t.autoName!==null)return t.autoName;e=o2.identifierPrefix;var n=oc++;return e=`_`+e+`t_`+n.toString(32)+`_`,t.autoName=e}function cc(e){if(e==null||typeof e==`string`)return e;var t=null,n=m2;if(n!==null)for(var r=0;r<n.length;r++){var i=e[n[r]];if(i!=null){if(i===`none`)return`none`;t=t==null?i:t+(` `+i)}}return t??e.default}function lc(e,t){return e=cc(e),(t=cc(t))==null?e===`auto`?null:e:t===`auto`?null:t}var uc=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)},dc=[],fc=0,pc=0;function mc(){for(var e=fc,t=pc=fc=0;t<e;){var n=dc[t];dc[t++]=null;var r=dc[t];dc[t++]=null;var i=dc[t];dc[t++]=null;var a=dc[t];if(dc[t++]=null,r!==null&&i!==null){var o=r.pending;o===null?i.next=i:(i.next=o.next,o.next=i),r.pending=i}a!==0&&vc(n,i,a)}}function hc(e,t,n,r){dc[fc++]=e,dc[fc++]=t,dc[fc++]=n,dc[fc++]=r,pc|=r,e.lanes|=r,(e=e.alternate)!==null&&(e.lanes|=r)}function gc(e,t,n,r){return hc(e,t,n,r),yc(e)}function _c(e,t){return hc(e,null,null,t),yc(e)}function vc(e,t,n){e.lanes|=n;var r=e.alternate;r!==null&&(r.lanes|=n);for(var i=!1,a=e.return;a!==null;)a.childLanes|=n,(r=a.alternate)!==null&&(r.childLanes|=n),a.tag===22&&((e=a.stateNode)===null||e._visibility&1||(i=!0)),e=a,a=a.return;return e.tag===3?(a=e.stateNode,i&&t!==null&&(i=31-xt(n),e=a.hiddenUpdates,(r=e[i])===null?e[i]=[t]:r.push(t),t.lane=n|536870912),a):null}function yc(e){if(50<h2)throw h2=0,g2=null,Error(a(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var bc={};function xc(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Sc(e,t,n,r){return new xc(e,t,n,r)}function Cc(e){return!(!(e=e.prototype)||!e.isReactComponent)}function wc(e,t){var n=e.alternate;return n===null?(n=Sc(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&0x47f00000,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function Tc(e,t){e.flags&=0x47f00002;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function Ec(e,t,n,r,i,o){var s=0;if(typeof(r=e)==`function`)Cc(r)&&(s=1);else if(typeof r==`string`)s=function(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case`meta`:case`title`:return!0;case`style`:if(typeof t.precedence!=`string`||typeof t.href!=`string`||t.href===``)break;return!0;case`link`:if(typeof t.rel!=`string`||typeof t.href!=`string`||t.href===``||t.onLoad||t.onError)break;return t.rel!==`stylesheet`||(e=t.disabled,typeof t.precedence==`string`&&e==null);case`script`:if(t.async&&typeof t.async!=`function`&&typeof t.async!=`symbol`&&!t.onLoad&&!t.onError&&t.src&&typeof t.src==`string`)return!0}return!1}(e,n,he.current)?26:e===`html`||e===`head`||e===`body`?27:5;else e:switch(r){case ie:return e=Sc(31,n,t,i),e.elementType=ie,e.lanes=o,e;case O:return el(n.children,i,o,t);case k:s=8,i|=24;break;case A:return e=Sc(12,n,t,i|2),e.elementType=A,e.lanes=o,e;case N:return e=Sc(13,n,t,i),e.elementType=N,e.lanes=o,e;case te:return e=Sc(19,n,t,i),e.elementType=te,e.lanes=o,e;case P:case I:return e=i|32,e=Sc(30,n,t,e),e.elementType=I,e.lanes=o,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof r==`object`&&r)switch(r.$$typeof){case M:s=10;break e;case j:s=9;break e;case ee:s=11;break e;case ne:s=14;break e;case re:s=16,r=null;break e}s=29,n=Error(a(130,e===null?`null`:typeof e,``)),r=null}return t=Sc(s,n,t,i),t.elementType=e,t.type=r,t.lanes=o,t}function el(e,t,n,r){return e=Sc(7,e,r,t),e.lanes=n,e}function tl(e,t,n){return e=Sc(6,e,null,t),e.lanes=n,e}function nl(e){var t=Sc(18,null,null,0);return t.stateNode=e,t}function rl(e,t,n){return t=Sc(4,e.children===null?[]:e.children,e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var il=new WeakMap;function al(e,t){if(typeof e==`object`&&e){var n=il.get(e);return n===void 0?(t={value:e,source:t,stack:nt(t)},il.set(e,t),t):n}return{value:e,source:t,stack:nt(t)}}var ol=[],sl=0,cl=null,ll=0,ul=[],dl=0,fl=null,pl=1,ml=``;function hl(e,t){ol[sl++]=ll,ol[sl++]=cl,cl=e,ll=t}function gl(e,t,n){ul[dl++]=pl,ul[dl++]=ml,ul[dl++]=fl,fl=e;var r=pl;e=ml;var i=32-xt(r)-1;r&=~(1<<i),n+=1;var a=32-xt(t)+i;if(30<a){var o=i-i%5;a=(r&(1<<o)-1).toString(32),r>>=o,i-=o,pl=1<<32-xt(t)+i|n<<i|r,ml=a+e}else pl=1<<a|n<<i|r,ml=e}function _l(e){e.return!==null&&(hl(e,1),gl(e,1,0))}function vl(e){for(;e===cl;)cl=ol[--sl],ol[sl]=null,ll=ol[--sl],ol[sl]=null;for(;e===fl;)fl=ul[--dl],ul[dl]=null,ml=ul[--dl],ul[dl]=null,pl=ul[--dl],ul[dl]=null}function yl(e,t){ul[dl++]=pl,ul[dl++]=ml,ul[dl++]=fl,pl=t.id,ml=t.overflow,fl=e}var bl=null,xl=null,H=!1,Sl=null,Cl=!1,wl=Error(a(519));function Tl(e){throw iu(al(Error(a(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?`text`:`HTML`,``)),e)),wl}function El(e){var t=e.stateNode,n=e.type,r=e.memoizedProps;switch(t[_n]=e,t[vn]=r,n){case`dialog`:Q(`cancel`,t),Q(`close`,t);break;case`iframe`:case`object`:case`embed`:Q(`load`,t);break;case`video`:case`audio`:for(n=0;n<y3.length;n++)Q(y3[n],t);break;case`source`:Q(`error`,t);break;case`img`:case`image`:case`link`:Q(`error`,t),Q(`load`,t);break;case`details`:Q(`toggle`,t);break;case`input`:Q(`invalid`,t),wr(t,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case`select`:Q(`invalid`,t);break;case`textarea`:Q(`invalid`,t),ti(t,r.value,r.defaultValue,r.children)}typeof(n=r.children)!=`string`&&typeof n!=`number`&&typeof n!=`bigint`||t.textContent===``+n||!0===r.suppressHydrationWarning||s6(t.textContent,n)?(r.popover!=null&&(Q(`beforetoggle`,t),Q(`toggle`,t)),r.onScroll!=null&&Q(`scroll`,t),r.onScrollEnd!=null&&Q(`scrollend`,t),r.onClick!=null&&(t.onclick=ui),t=!0):t=!1,t||Tl(e,!0)}function eu(e){for(bl=e.return;bl;)switch(bl.tag){case 5:case 31:case 13:Cl=!1;return;case 27:case 3:Cl=!0;return;default:bl=bl.return}}function tu(e){if(e!==bl)return!1;if(!H)return eu(e),H=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=n===`form`||n===`button`||y6(e.type,e.memoizedProps)),n=!n),n&&xl&&Tl(e),eu(e),t===13){if(e=e.memoizedState,!(e=e===null?null:e.dehydrated))throw Error(a(317));xl=p8(e)}else if(t===31){if(e=e.memoizedState,!(e=e===null?null:e.dehydrated))throw Error(a(317));xl=p8(e)}else t===27?(t=xl,eb(e.type)?(e=f8,f8=null,xl=e):xl=t):xl=bl?d8(e.stateNode.nextSibling):null;return!0}function nu(){xl=bl=null,H=!1}function ru(){var e=Sl;return e!==null&&(Ty===null?Ty=e:Ty.push.apply(Ty,e),Sl=null),e}function iu(e){Sl===null?Sl=[e]:Sl.push(e)}var au=me(null),ou=null,su=null;function cu(e,t,n){B(au,t._currentValue),t._currentValue=n}function lu(e){e._currentValue=au.current,z(au)}function uu(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)===t?r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t):(e.childLanes|=t,r!==null&&(r.childLanes|=t)),e===n)break;e=e.return}}function du(e,t,n,r){var i=e.child;for(i!==null&&(i.return=e);i!==null;){var o=i.dependencies;if(o!==null){var s=i.child;o=o.firstContext;e:for(;o!==null;){var c=o;o=i;for(var l=0;l<t.length;l++)if(c.context===t[l]){o.lanes|=n,(c=o.alternate)!==null&&(c.lanes|=n),uu(o.return,n,e),r||(s=null);break e}o=c.next}}else if(i.tag===18){if((s=i.return)===null)throw Error(a(341));s.lanes|=n,(o=s.alternate)!==null&&(o.lanes|=n),uu(s,n,e),s=null}else i.tag===13&&i.memoizedState!==null&&i.memoizedState.dehydrated===null?(i.lanes|=n,(s=i.alternate)!==null&&(s.lanes|=n),uu(i.return,n,e),s=i.child,s=s===null?null:s.sibling):s=i.child;if(s!==null)s.return=i;else for(s=i;s!==null;){if(s===e){s=null;break}if((i=s.sibling)!==null){i.return=s.return,s=i;break}s=s.return}i=s}}function fu(e,t,n,r){e=null;for(var i=t,o=!1;i!==null;){if(!o){if(i.flags&524288)o=!0;else if(i.flags&262144)break}if(i.tag===10){var s=i.alternate;if(s===null)throw Error(a(387));if((s=s.memoizedProps)!==null){var c=i.type;is(i.pendingProps.value,s.value)||(e===null?e=[c]:e.push(c))}}else if(i===ve.current){if((s=i.alternate)===null)throw Error(a(387));s.memoizedState.memoizedState!==i.memoizedState.memoizedState&&(e===null?e=[Cx]:e.push(Cx))}i=i.return}return e!==null&&du(t,e,n,r),t.flags|=262144,e!==null}function pu(e){for(e=e.firstContext;e!==null;){if(!is(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function mu(e){ou=e,su=null,(e=e.dependencies)!==null&&(e.firstContext=null)}function hu(e){return _u(ou,e)}function gu(e,t){return ou===null&&mu(e),_u(e,t)}function _u(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},su===null){if(e===null)throw Error(a(308));su=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else su=su.next=t;return n}var vu=typeof AbortController<`u`?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(t,n){e.push(n)}};this.abort=function(){t.aborted=!0,e.forEach(function(e){return e()})}},yu=t.unstable_scheduleCallback,bu=t.unstable_NormalPriority,xu={$$typeof:M,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Su(){return{controller:new vu,data:new Map,refCount:0}}function Cu(e){e.refCount--,e.refCount===0&&yu(bu,function(){e.controller.abort()})}function wu(e,t){if(e.pendingLanes&4194048){var n=e.transitionTypes;for(n===null&&(n=e.transitionTypes=[]),e=0;e<t.length;e++){var r=t[e];n.indexOf(r)===-1&&n.push(r)}}}var Tu=null,Eu=null,ed=0,td=0,nd=null;function rd(){if(--ed===0&&(Tu=null,Eu!==null)){nd!==null&&(nd.status=`fulfilled`);var e=Eu;Eu=null,td=0,nd=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function id(e,t){var n=[],r={status:`pending`,value:null,reason:null,then:function(e){n.push(e)}};return e.then(function(){r.status=`fulfilled`,r.value=t;for(var e=0;e<n.length;e++)(0,n[e])(t)},function(e){for(r.status=`rejected`,r.reason=e,e=0;e<n.length;e++)(0,n[e])(void 0)}),r}var ad=L.S;L.S=function(e,t){if(t2=ct(),typeof t==`object`&&t&&typeof t.then==`function`&&function(e,t){if(Eu===null){var n=Eu=[];ed=0,td=h3(),nd={status:`pending`,value:void 0,then:function(e){n.push(e)}}}return ed++,t.then(rd,rd),t}(e,t),Tu!==null)for(var n=n3;n!==null;)wu(n,Tu),n=n.next;if((n=e.types)!==null){for(var r=n3;r!==null;)wu(r,n),r=r.next;if(td!==0){(r=Tu)===null&&(r=Tu=[]);for(var i=0;i<n.length;i++){var a=n[i];r.indexOf(a)===-1&&r.push(a)}}}ad!==null&&ad(e,t)};var od=me(null);function sd(){var e=od.current;return e===null?q.pooledCache:e}function cd(e,t){t===null?B(od,od.current):B(od,t.pool)}function ld(){var e=sd();return e===null?null:{parent:xu._currentValue,pool:e}}var ud=Error(a(460)),dd=Error(a(474)),fd=Error(a(542)),pd={then:function(){}};function md(e){return(e=e.status)===`fulfilled`||e===`rejected`}function hd(e,t,n){switch((n=e[n])===void 0?e.push(t):n!==t&&(t.then(ui,ui),t=n),t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,yd(e),e===void 0&&!(`reason`in t)?Error(a(600)):e;default:if(typeof t.status==`string`)t.then(ui,ui);else{if((e=q)!==null&&100<e.shellSuspendCounter)throw Error(a(482));e=t,e.status=`pending`,e.then(function(e){if(t.status===`pending`){var n=t;n.status=`fulfilled`,n.value=e}},function(e){if(t.status===`pending`){var n=t;n.status=`rejected`,n.reason=e}})}switch(t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,yd(e),e}throw _d=t,ud}}function gd(e){try{return(0,e._init)(e._payload)}catch(e){throw typeof e==`object`&&e&&typeof e.then==`function`?(_d=e,ud):e}}var _d=null;function vd(){if(_d===null)throw Error(a(459));var e=_d;return _d=null,e}function yd(e){if(e===ud||e===fd)throw Error(a(483))}var bd=null,xd=0;function Sd(e){var t=xd;return xd+=1,bd===null&&(bd=[]),hd(bd,e,t)}function Cd(e,t){t=t.props.ref,e.ref=t===void 0?null:t}function wd(e,t){throw t.$$typeof===T?Error(a(525)):(e=Object.prototype.toString.call(t),Error(a(31,e===`[object Object]`?`object with keys {`+Object.keys(t).join(`, `)+`}`:e)))}function Td(e){function t(t,n){if(e){var r=t.deletions;r===null?(t.deletions=[n],t.flags|=16):r.push(n)}}function n(n,r){if(!e)return null;for(;r!==null;)t(n,r),r=r.sibling;return null}function r(e){for(var t=new Map;e!==null;)e.key===null?t.set(e.index,e):t.set(e.key,e),e=e.sibling;return t}function i(e,t){return e=wc(e,t),e.index=0,e.sibling=null,e}function o(t,n,r){return t.index=r,e?(r=t.alternate)===null?(t.flags|=0x8000002,n):(r=r.index)<n?(t.flags|=2,n):r:(t.flags|=1048576,n)}function s(t){return e&&t.alternate===null&&(t.flags|=0x8000002),t}function c(e,t,n,r){return t=t===null||t.tag!==6?tl(n,e.mode,r):i(t,n),t.return=e,t}function l(e,t,n,r){var a=n.type;return a===O?(e=d(e,t,n.props.children,r,n.key),Cd(e,n),e):(t=t!==null&&(t.elementType===a||typeof a==`object`&&a&&a.$$typeof===re&&gd(a)===t.type)?i(t,n.props):Ec(n.type,n.key,n.props,null,e.mode,r),Cd(t,n),t.return=e,t)}function u(e,t,n,r){return t=t===null||t.tag!==4||t.stateNode.containerInfo!==n.containerInfo||t.stateNode.implementation!==n.implementation?rl(n,e.mode,r):i(t,n.children||[]),t.return=e,t}function d(e,t,n,r,a){return t=t===null||t.tag!==7?el(n,e.mode,r,a):i(t,n),t.return=e,t}function f(e,t,n){if(typeof t==`string`&&t!==``||typeof t==`number`||typeof t==`bigint`)return t=tl(``+t,e.mode,n),t.return=e,t;if(typeof t==`object`&&t){switch(t.$$typeof){case E:return n=Ec(t.type,t.key,t.props,null,e.mode,n),Cd(n,t),n.return=e,n;case D:return t=rl(t,e.mode,n),t.return=e,t;case re:return t=gd(t),f(e,t,n)}if(ue(t)||se(t))return t=el(t,e.mode,n,null),t.return=e,t;if(typeof t.then==`function`)return f(e,Sd(t),n);if(t.$$typeof===M)return f(e,gu(e,t),n);wd(e,t)}return null}function p(e,t,n,r){var i=t===null?null:t.key;if(typeof n==`string`&&n!==``||typeof n==`number`||typeof n==`bigint`)return i===null?c(e,t,``+n,r):null;if(typeof n==`object`&&n){switch(n.$$typeof){case E:return n.key===i?l(e,t,n,r):null;case D:return n.key===i?u(e,t,n,r):null;case re:return n=gd(n),p(e,t,n,r)}if(ue(n)||se(n))return i===null?d(e,t,n,r,null):null;if(typeof n.then==`function`)return p(e,t,Sd(n),r);if(n.$$typeof===M)return p(e,t,gu(e,n),r);wd(e,n)}return null}function m(e,t,n,r,i){if(typeof r==`string`&&r!==``||typeof r==`number`||typeof r==`bigint`)return e=e.get(n)||null,c(t,e,``+r,i);if(typeof r==`object`&&r){switch(r.$$typeof){case E:return e=e.get(r.key===null?n:r.key)||null,l(t,e,r,i);case D:return e=e.get(r.key===null?n:r.key)||null,u(t,e,r,i);case re:return r=gd(r),m(e,t,n,r,i)}if(ue(r)||se(r))return e=e.get(n)||null,d(t,e,r,i,null);if(typeof r.then==`function`)return m(e,t,n,Sd(r),i);if(r.$$typeof===M)return m(e,t,n,gu(t,r),i);wd(t,r)}return null}function h(c,l,u,d){if(typeof u==`object`&&u&&u.type===O&&u.key===null&&u.props.ref===void 0&&(u=u.props.children),typeof u==`object`&&u){switch(u.$$typeof){case E:e:{for(var g=u.key;l!==null;){if(l.key===g){if((g=u.type)===O){if(l.tag===7){n(c,l.sibling),d=i(l,u.props.children),Cd(d,u),d.return=c,c=d;break e}}else if(l.elementType===g||typeof g==`object`&&g&&g.$$typeof===re&&gd(g)===l.type){n(c,l.sibling),d=i(l,u.props),Cd(d,u),d.return=c,c=d;break e}n(c,l);break}t(c,l),l=l.sibling}d=u.type===O?el(u.props.children,c.mode,d,u.key):Ec(u.type,u.key,u.props,null,c.mode,d),Cd(d,u),d.return=c,c=d}return s(c);case D:e:{for(g=u.key;l!==null;){if(l.key===g){if(l.tag===4&&l.stateNode.containerInfo===u.containerInfo&&l.stateNode.implementation===u.implementation){n(c,l.sibling),d=i(l,u.children||[]),d.return=c,c=d;break e}n(c,l);break}t(c,l),l=l.sibling}d=rl(u,c.mode,d),d.return=c,c=d}return s(c);case re:return u=gd(u),h(c,l,u,d)}if(ue(u))return function(i,a,s,c){for(var l=null,u=null,d=a,h=a=0,g=null;d!==null&&h<s.length;h++){d.index>h?(g=d,d=null):g=d.sibling;var _=p(i,d,s[h],c);if(_===null){d===null&&(d=g);break}e&&d&&_.alternate===null&&t(i,d),a=o(_,a,h),u===null?l=_:u.sibling=_,u=_,d=g}if(h===s.length)return n(i,d),H&&hl(i,h),l;if(d===null){for(;h<s.length;h++)(d=f(i,s[h],c))!==null&&(a=o(d,a,h),u===null?l=d:u.sibling=d,u=d);return H&&hl(i,h),l}for(d=r(d);h<s.length;h++)(g=m(d,i,h,s[h],c))!==null&&(e&&(_=g.alternate)!==null&&d.delete(_.key===null?h:_.key),a=o(g,a,h),u===null?l=g:u.sibling=g,u=g);return e&&d.forEach(function(e){return t(i,e)}),H&&hl(i,h),l}(c,l,u,d);if(se(u)){if(typeof(g=se(u))!=`function`)throw Error(a(150));return u=g.call(u),function(i,s,c,l){if(c==null)throw Error(a(151));for(var u=null,d=null,h=s,g=s=0,_=null,v=c.next();h!==null&&!v.done;g++,v=c.next()){h.index>g?(_=h,h=null):_=h.sibling;var y=p(i,h,v.value,l);if(y===null){h===null&&(h=_);break}e&&h&&y.alternate===null&&t(i,h),s=o(y,s,g),d===null?u=y:d.sibling=y,d=y,h=_}if(v.done)return n(i,h),H&&hl(i,g),u;if(h===null){for(;!v.done;g++,v=c.next())(v=f(i,v.value,l))!==null&&(s=o(v,s,g),d===null?u=v:d.sibling=v,d=v);return H&&hl(i,g),u}for(h=r(h);!v.done;g++,v=c.next())(v=m(h,i,g,v.value,l))!==null&&(e&&(_=v.alternate)!==null&&h.delete(_.key===null?g:_.key),s=o(v,s,g),d===null?u=v:d.sibling=v,d=v);return e&&h.forEach(function(e){return t(i,e)}),H&&hl(i,g),u}(c,l,u,d)}if(typeof u.then==`function`)return h(c,l,Sd(u),d);if(u.$$typeof===M)return h(c,l,gu(c,u),d);wd(c,u)}return typeof u==`string`&&u!==``||typeof u==`number`||typeof u==`bigint`?(u=``+u,l!==null&&l.tag===6?(n(c,l.sibling),d=i(l,u)):(n(c,l),d=tl(u,c.mode,d)),d.return=c,c=d,s(c)):n(c,l)}return function(e,t,n,r){try{xd=0;var i=h(e,t,n,r);return bd=null,i}catch(t){if(t===ud||t===fd)throw t;var a=Sc(29,t,null,e.mode);return a.lanes=r,a.return=e,a}}}var Ed=Td(!0),ef=Td(!1),tf=!1;function nf(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function rf(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function af(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function of(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,K&2){var i=r.pending;return i===null?t.next=t:(t.next=i.next,i.next=t),r.pending=t,t=yc(e),vc(e,null,n),t}return hc(e,r,t,n),yc(e)}function sf(e,t,n){if((t=t.updateQueue)!==null&&(t=t.shared,n&4194048)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,un(e,n)}}function cf(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var i=null,a=null;if((n=n.firstBaseUpdate)!==null){do{var o={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};a===null?i=a=o:a=a.next=o,n=n.next}while(n!==null);a===null?i=a=t:a=a.next=t}else i=a=t;n={baseState:r.baseState,firstBaseUpdate:i,lastBaseUpdate:a,shared:r.shared,callbacks:r.callbacks},e.updateQueue=n}else(e=n.lastBaseUpdate)===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var lf=!1;function uf(){if(lf){var e=nd;if(e!==null)throw e}}function df(e,t,n,r){lf=!1;var i=e.updateQueue;tf=!1;var a=i.firstBaseUpdate,o=i.lastBaseUpdate,s=i.shared.pending;if(s!==null){i.shared.pending=null;var c=s,l=c.next;c.next=null,o===null?a=l:o.next=l,o=c;var u=e.alternate;u!==null&&(u=u.updateQueue,(s=u.lastBaseUpdate)!==o&&(s===null?u.firstBaseUpdate=l:s.next=l,u.lastBaseUpdate=c))}if(a!==null){var d=i.baseState;o=0,u=l=c=null,s=a;do{var f=s.lane&-536870913,p=f!==s.lane;if(p?(Y&f)===f:(r&f)===f){f!==0&&f===td&&(lf=!0),u!==null&&(u=u.next={lane:0,tag:s.tag,payload:s.payload,callback:null,next:null});e:{var m=e,h=s;f=t;var g=n;switch(h.tag){case 1:if(typeof(m=h.payload)==`function`){d=m.call(g,d,f);break e}d=m;break e;case 3:m.flags=m.flags&-65537|128;case 0:if(m=h.payload,(f=typeof m==`function`?m.call(g,d,f):m)==null)break e;d=w({},d,f);break e;case 2:tf=!0}}(f=s.callback)!==null&&(e.flags|=64,p&&(e.flags|=8192),(p=i.callbacks)===null?i.callbacks=[f]:p.push(f))}else p={lane:f,tag:s.tag,payload:s.payload,callback:s.callback,next:null},u===null?(l=u=p,c=d):u=u.next=p,o|=f;if((s=s.next)===null){if((s=i.shared.pending)===null)break;p=s,s=p.next,p.next=null,i.lastBaseUpdate=p,i.shared.pending=null}}while(1);u===null&&(c=d),i.baseState=c,i.firstBaseUpdate=l,i.lastBaseUpdate=u,a===null&&(i.shared.lanes=0),yy|=o,e.lanes=o,e.memoizedState=d}}function ff(e,t){if(typeof e!=`function`)throw Error(a(191,e));e.call(t)}function pf(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)ff(n[e],t)}var mf=me(null),hf=me(0);function gf(e,t){e=_y,B(hf,e),B(mf,t),_y=e|t.baseLanes}function _f(){B(hf,_y),B(mf,mf.current)}function vf(){_y=hf.current,z(mf),z(hf)}var yf=me(null),bf=null;function xf(e){var t=e.alternate;B(Ef,Ef.current&1),B(yf,e),bf===null&&(t===null||mf.current!==null||t.memoizedState!==null)&&(bf=e)}function Sf(e){B(Ef,Ef.current),B(yf,e),bf===null&&(bf=e)}function Cf(e){e.tag===22?(B(Ef,Ef.current),B(yf,e),bf===null&&(bf=e)):wf()}function wf(){B(Ef,Ef.current),B(yf,yf.current)}function Tf(e){z(yf),bf===e&&(bf=null),z(Ef)}var Ef=me(0);function ep(e,t){B(yf,yf.current),B(Ef,t)}function tp(e){z(Ef),z(yf),bf===e&&(bf=null)}function np(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&((n=n.dehydrated)===null||c8(n)||l8(n)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==`independent`){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var rp=0,U=null,W=null,ip=null,ap=!1,op=!1,sp=!1,cp=0,lp=0,up=null,dp=0;function fp(){throw Error(a(321))}function pp(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!is(e[n],t[n]))return!1;return!0}function mp(e,t,n,r,i,a){return rp=a,U=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,L.H=e===null||e.memoizedState===null?rg:ig,sp=!1,a=n(r,i),sp=!1,op&&(a=gp(t,n,r,i)),hp(e),a}function hp(e){L.H=ng;var t=W!==null&&W.next!==null;if(rp=0,ip=W=U=null,ap=!1,lp=0,up=null,t)throw Error(a(300));e===null||xg||(e=e.dependencies)!==null&&pu(e)&&(xg=!0)}function gp(e,t,n,r){U=e;var i=0;do{if(op&&(up=null),lp=0,op=!1,25<=i)throw Error(a(301));if(i+=1,ip=W=null,e.updateQueue!=null){var o=e.updateQueue;o.lastEffect=null,o.events=null,o.stores=null,o.memoCache!=null&&(o.memoCache.index=0)}L.H=ag,o=t(n,r)}while(op);return o}function _p(){var e=L.H,t=e.useState()[0];return t=typeof t.then==`function`?wp(t):t,e=e.useState()[0],(W===null?null:W.memoizedState)!==e&&(U.flags|=1024),t}function vp(){var e=cp!==0;return cp=0,e}function yp(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function bp(e){if(ap){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}ap=!1}rp=0,ip=W=U=null,op=!1,lp=cp=0,up=null}function xp(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return ip===null?U.memoizedState=ip=e:ip=ip.next=e,ip}function Sp(){if(W===null){var e=U.alternate;e=e===null?null:e.memoizedState}else e=W.next;var t=ip===null?U.memoizedState:ip.next;if(t!==null)ip=t,W=e;else{if(e===null)throw U.alternate===null?Error(a(467)):Error(a(310));W=e,e={memoizedState:W.memoizedState,baseState:W.baseState,baseQueue:W.baseQueue,queue:W.queue,next:null},ip===null?U.memoizedState=ip=e:ip=ip.next=e}return ip}function Cp(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function wp(e){var t=lp;return lp+=1,up===null&&(up=[]),e=hd(up,e,t),t=U,(ip===null?t.memoizedState:ip.next)===null&&(t=t.alternate,L.H=t===null||t.memoizedState===null?rg:ig),e}function Tp(e){if(typeof e==`object`&&e){if(typeof e.then==`function`)return wp(e);if(e.$$typeof===ae)return;if(e.$$typeof===M)return hu(e)}throw Error(a(438,String(e)))}function Ep(e){var t=null,n=U.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var r=U.alternate;r!==null&&(r=r.updateQueue)!==null&&(r=r.memoCache)!=null&&(t={data:r.data.map(function(e){return e.slice()}),index:0})}if(t??={data:[],index:0},n===null&&(n=Cp(),U.updateQueue=n),n.memoCache=t,(n=t.data[t.index])===void 0)for(n=t.data[t.index]=Array(e),r=0;r<e;r++)n[r]=F;return t.index++,n}function em(e,t){return typeof t==`function`?t(e):t}function tm(e){return nm(Sp(),W,e)}function nm(e,t,n){var r=e.queue;if(r===null)throw Error(a(311));r.lastRenderedReducer=n;var i=e.baseQueue,o=r.pending;if(o!==null){if(i!==null){var s=i.next;i.next=o.next,o.next=s}t.baseQueue=i=o,r.pending=null}if(o=e.baseState,i===null)e.memoizedState=o;else{t=i.next;var c=s=null,l=null,u=t,d=!1;do{var f=u.lane&-536870913;if(f===u.lane?(rp&f)===f:(Y&f)===f){var p=u.revertLane;if(p===0)l!==null&&(l=l.next={lane:0,revertLane:0,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),f===td&&(d=!0);else if((rp&p)===p){u=u.next,p===td&&(d=!0);continue}else f={lane:0,revertLane:u.revertLane,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=f,s=o):l=l.next=f,U.lanes|=p,yy|=p;f=u.action,sp&&n(o,f),o=u.hasEagerState?u.eagerState:n(o,f)}else p={lane:f,revertLane:u.revertLane,gesture:u.gesture,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=p,s=o):l=l.next=p,U.lanes|=f,yy|=f;u=u.next}while(u!==null&&u!==t);if(l===null?s=o:l.next=c,!is(o,e.memoizedState)&&(xg=!0,d&&(n=nd)!==null))throw n;e.memoizedState=o,e.baseState=s,e.baseQueue=l,r.lastRenderedState=o}return i===null&&(r.lanes=0),[e.memoizedState,r.dispatch]}function rm(e){var t=Sp(),n=t.queue;if(n===null)throw Error(a(311));n.lastRenderedReducer=e;var r=n.dispatch,i=n.pending,o=t.memoizedState;if(i!==null){n.pending=null;var s=i=i.next;do o=e(o,s.action),s=s.next;while(s!==i);is(o,t.memoizedState)||(xg=!0),t.memoizedState=o,t.baseQueue===null&&(t.baseState=o),n.lastRenderedState=o}return[o,r]}function im(e,t,n){var r=U,i=Sp(),o=H;if(o){if(n===void 0)throw Error(a(407));n=n()}else n=t();var s=!is((W||i).memoizedState,n);if(s&&(i.memoizedState=n,xg=!0),i=i.queue,nh(sm.bind(null,r,i,e),[e]),e=i.getSnapshot!==t||s||ip!==null&&!!(ip.memoizedState.tag&1),wm(e?9:8,{destroy:void 0},om.bind(null,r,i,n,t),null),e){if(r.flags|=2048,q===null)throw Error(a(349));o||rp&127||am(r,t,n)}return n}function am(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},(t=U.updateQueue)===null?(t=Cp(),U.updateQueue=t,t.stores=[e]):(n=t.stores)===null?t.stores=[e]:n.push(e)}function om(e,t,n,r){t.value=n,t.getSnapshot=r,cm(t)&&lm(e)}function sm(e,t,n){return n(function(){cm(t)&&lm(e)})}function cm(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!is(e,n)}catch{return!0}}function lm(e){var t=_c(e,2);t!==null&&b2(t,e,2)}function um(e){var t=xp();if(typeof e==`function`){var n=e;if(e=n(),sp){bt(!0);try{n()}finally{bt(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:em,lastRenderedState:e},t}function dm(e,t,n,r){return e.baseState=n,nm(e,W,typeof r==`function`?r:em)}function fm(e,t,n,r,i){if(Eh(e))throw Error(a(485));if((e=t.action)!==null){var o={payload:i,action:e,next:null,isTransition:!0,status:`pending`,value:null,reason:null,listeners:[],then:function(e){o.listeners.push(e)}};L.T===null?o.isTransition=!1:n(!0),r(o),(n=t.pending)===null?(o.next=t.pending=o,pm(t,o)):(o.next=n.next,t.pending=n.next=o)}}function pm(e,t){var n=t.action,r=t.payload,i=e.state;if(t.isTransition){var a=L.T,o={};o.types=a===null?null:a.types,L.T=o;try{var s=n(i,r),c=L.S;c!==null&&c(o,s),mm(e,t,s)}catch(n){gm(e,t,n)}finally{a!==null&&o.types!==null&&(a.types=o.types),L.T=a}}else try{a=n(i,r),mm(e,t,a)}catch(n){gm(e,t,n)}}function mm(e,t,n){typeof n==`object`&&n&&typeof n.then==`function`?n.then(function(n){hm(e,t,n)},function(n){return gm(e,t,n)}):hm(e,t,n)}function hm(e,t,n){t.status=`fulfilled`,t.value=n,_m(t),e.state=n,(t=e.pending)!==null&&((n=t.next)===t?e.pending=null:(n=n.next,t.next=n,pm(e,n)))}function gm(e,t,n){var r=e.pending;if(e.pending=null,r!==null){r=r.next;do t.status=`rejected`,t.reason=n,_m(t),t=t.next;while(t!==r)}e.action=null}function _m(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function vm(e,t){return t}function ym(e,t){if(H){var n=q.formState;if(n!==null){e:{var r=U;if(H){if(xl){t:{for(var i=xl,a=Cl;i.nodeType!==8;)if(!a||(i=d8(i.nextSibling))===null){i=null;break t}a=i.data,i=a===`F!`||a===`F`?i:null}if(i){xl=d8(i.nextSibling),r=i.data===`F!`;break e}}Tl(r)}r=!1}r&&(t=n[0])}}return n=xp(),n.memoizedState=n.baseState=t,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:vm,lastRenderedState:t},n.queue=r,n=Ch.bind(null,U,r),r.dispatch=n,r=um(!1),a=Th.bind(null,U,!1,r.queue),r=xp(),i={state:t,dispatch:null,action:e,pending:null},r.queue=i,n=fm.bind(null,U,i,a,n),i.dispatch=n,r.memoizedState=e,[t,n,!1]}function bm(e){return xm(Sp(),W,e)}function xm(e,t,n){if(t=nm(e,t,vm)[0],e=tm(em)[0],typeof t==`object`&&t&&typeof t.then==`function`)try{var r=wp(t)}catch(e){throw e===ud?fd:e}else r=t;t=Sp();var i=t.queue,a=i.dispatch;return n!==t.memoizedState&&(U.flags|=2048,wm(9,{destroy:void 0},Sm.bind(null,i,n),null)),[r,a,e]}function Sm(e,t){e.action=t}function Cm(e){var t=Sp(),n=W;if(n!==null)return xm(t,n,e);Sp(),t=t.memoizedState,n=Sp();var r=n.queue.dispatch;return n.memoizedState=e,[t,r,!1]}function wm(e,t,n,r){return e={tag:e,create:n,deps:r,inst:t,next:null},(t=U.updateQueue)===null&&(t=Cp(),U.updateQueue=t),(n=t.lastEffect)===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e),e}function Tm(){return Sp().memoizedState}function Em(e,t,n,r){var i=xp();U.flags|=e,i.memoizedState=wm(1|t,{destroy:void 0},n,r===void 0?null:r)}function eh(e,t,n,r){var i=Sp();r=r===void 0?null:r;var a=i.memoizedState.inst;W!==null&&r!==null&&pp(r,W.memoizedState.deps)?i.memoizedState=wm(t,a,n,r):(U.flags|=e,i.memoizedState=wm(1|t,a,n,r))}function th(e,t){Em(8390656,8,e,t)}function nh(e,t){eh(2048,8,e,t)}function rh(e){var t=Sp().memoizedState;return function(e){U.flags|=4;var t=U.updateQueue;if(t===null)t=Cp(),U.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}({ref:t,nextImpl:e}),function(){if(K&2)throw Error(a(440));return t.impl.apply(void 0,arguments)}}function ih(e,t){return eh(4,2,e,t)}function ah(e,t){return eh(4,4,e,t)}function oh(e,t){if(typeof t==`function`){e=e();var n=t(e);return function(){typeof n==`function`?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function sh(e,t,n){n=n==null?null:n.concat([e]),eh(4,4,oh.bind(null,t,e),n)}function ch(){}function lh(e,t){var n=Sp();t=t===void 0?null:t;var r=n.memoizedState;return t!==null&&pp(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function uh(e,t){var n=Sp();t=t===void 0?null:t;var r=n.memoizedState;if(t!==null&&pp(t,r[1]))return r[0];if(r=e(),sp){bt(!0);try{e()}finally{bt(!1)}}return n.memoizedState=[r,t],r}function dh(e,t,n){return n===void 0||rp&0x40000000&&!(Y&261930)?e.memoizedState=t:(e.memoizedState=n,e=v2(),U.lanes|=e,yy|=e,n)}function fh(e,t,n,r){return is(n,t)?n:mf.current===null?!(rp&106)||rp&0x40000000&&!(Y&261930)?(xg=!0,e.memoizedState=n):(e=v2(),U.lanes|=e,yy|=e,t):(e=dh(e,n,r),is(e,t)||(xg=!0),e)}function ph(e,t,n,r,i){var a=R.p;R.p=a!==0&&8>a?a:8;var o=L.T,s={};s.types=o===null?null:o.types,L.T=s,Th(e,!1,t,n);try{var c=i(),l=L.S;l!==null&&l(s,c),typeof c==`object`&&c&&typeof c.then==`function`?wh(e,t,id(c,r),_2(e)):wh(e,t,r,_2(e))}catch(n){wh(e,t,{then:function(){},status:`rejected`,reason:n},_2())}finally{R.p=a,o!==null&&s.types!==null&&(o.types=s.types),L.T=o}}function mh(){}function hh(e,t,n,r){if(e.tag!==5)throw Error(a(476));ph(e,gh(e).queue,t,de,n===null?mh:function(){return _h(e),n(r)})}function gh(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:de,baseState:de,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:em,lastRenderedState:de},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:em,lastRenderedState:n},next:null},e.memoizedState=t,(e=e.alternate)!==null&&(e.memoizedState=t),t}function _h(e){var t=gh(e);t.next===null&&(t=e.alternate.memoizedState),wh(e,t.next.queue,{},_2())}function vh(){return hu(Cx)}function yh(){return Sp().memoizedState}function bh(){return Sp().memoizedState}function xh(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=_2();e=af(n);var r=of(t,e,n);r!==null&&(b2(r,t,n),sf(r,t,n)),t={cache:Su()},e.payload=t;return}t=t.return}}function Sh(e,t,n){var r=_2();n={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},Eh(e)?eg(t,n):(n=gc(e,t,n,r))!==null&&(b2(n,e,r),tg(n,t,r))}function Ch(e,t,n){wh(e,t,n,_2())}function wh(e,t,n,r){var i={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(Eh(e))eg(t,i);else{var a=e.alternate;if(e.lanes===0&&(a===null||a.lanes===0)&&(a=t.lastRenderedReducer)!==null)try{var o=t.lastRenderedState,s=a(o,n);if(i.hasEagerState=!0,i.eagerState=s,is(s,o))return hc(e,t,i,0),q===null&&mc(),!1}catch{}if((n=gc(e,t,i,r))!==null)return b2(n,e,r),tg(n,t,r),!0}return!1}function Th(e,t,n,r){if(r={lane:2,revertLane:h3(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},Eh(e)){if(t)throw Error(a(479))}else(t=gc(e,n,r,2))!==null&&b2(t,e,2)}function Eh(e){var t=e.alternate;return e===U||t!==null&&t===U}function eg(e,t){op=ap=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function tg(e,t,n){if(n&4194048){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,un(e,n)}}var ng={readContext:hu,use:Tp,useCallback:fp,useContext:fp,useEffect:fp,useImperativeHandle:fp,useLayoutEffect:fp,useInsertionEffect:fp,useMemo:fp,useReducer:fp,useRef:fp,useState:fp,useDebugValue:fp,useDeferredValue:fp,useTransition:fp,useSyncExternalStore:fp,useId:fp,useHostTransitionStatus:fp,useFormState:fp,useActionState:fp,useOptimistic:fp,useMemoCache:fp,useCacheRefresh:fp,useEffectEvent:fp},rg={readContext:hu,use:Tp,useCallback:function(e,t){return xp().memoizedState=[e,t===void 0?null:t],e},useContext:hu,useEffect:th,useImperativeHandle:function(e,t,n){n=n==null?null:n.concat([e]),Em(4194308,4,oh.bind(null,t,e),n)},useLayoutEffect:function(e,t){return Em(4194308,4,e,t)},useInsertionEffect:function(e,t){Em(4,2,e,t)},useMemo:function(e,t){var n=xp();t=t===void 0?null:t;var r=e();if(sp){bt(!0);try{e()}finally{bt(!1)}}return n.memoizedState=[r,t],r},useReducer:function(e,t,n){var r=xp();if(n!==void 0){var i=n(t);if(sp){bt(!0);try{n(t)}finally{bt(!1)}}}else i=t;return r.memoizedState=r.baseState=i,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:i},r.queue=e,e=e.dispatch=Sh.bind(null,U,e),[r.memoizedState,e]},useRef:function(e){var t=xp();return e={current:e},t.memoizedState=e},useState:function(e){e=um(e);var t=e.queue,n=Ch.bind(null,U,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:ch,useDeferredValue:function(e,t){return dh(xp(),e,t)},useTransition:function(){var e=um(!1);return e=ph.bind(null,U,e.queue,!0,!1),xp().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var r=U,i=xp();if(H){if(n===void 0)throw Error(a(407));n=n()}else{if(n=t(),q===null)throw Error(a(349));Y&127||am(r,t,n)}i.memoizedState=n;var o={value:n,getSnapshot:t};return i.queue=o,th(sm.bind(null,r,o,e),[e]),r.flags|=2048,wm(9,{destroy:void 0},om.bind(null,r,o,n,t),null),n},useId:function(){var e=xp(),t=q.identifierPrefix;if(H){var n=ml,r=pl;n=(r&~(1<<32-xt(r)-1)).toString(32)+n,t=`_`+t+`R_`+n,n=cp++,0<n&&(t+=`H`+n.toString(32)),t+=`_`}else n=dp++,t=`_`+t+`r_`+n.toString(32)+`_`;return e.memoizedState=t},useHostTransitionStatus:vh,useFormState:ym,useActionState:ym,useOptimistic:function(e){var t=xp();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=Th.bind(null,U,!0,n),n.dispatch=t,[e,t]},useMemoCache:Ep,useCacheRefresh:function(){return xp().memoizedState=xh.bind(null,U)},useEffectEvent:function(e){var t=xp(),n={impl:e};return t.memoizedState=n,function(){if(K&2)throw Error(a(440));return n.impl.apply(void 0,arguments)}}},ig={readContext:hu,use:Tp,useCallback:lh,useContext:hu,useEffect:nh,useImperativeHandle:sh,useInsertionEffect:ih,useLayoutEffect:ah,useMemo:uh,useReducer:tm,useRef:Tm,useState:function(){return tm(em)},useDebugValue:ch,useDeferredValue:function(e,t){return fh(Sp(),W.memoizedState,e,t)},useTransition:function(){var e=tm(em)[0],t=Sp().memoizedState;return[typeof e==`boolean`?e:wp(e),t]},useSyncExternalStore:im,useId:yh,useHostTransitionStatus:vh,useFormState:bm,useActionState:bm,useOptimistic:function(e,t){return dm(Sp(),W,e,t)},useMemoCache:Ep,useCacheRefresh:bh,useEffectEvent:rh},ag={readContext:hu,use:Tp,useCallback:lh,useContext:hu,useEffect:nh,useImperativeHandle:sh,useInsertionEffect:ih,useLayoutEffect:ah,useMemo:uh,useReducer:rm,useRef:Tm,useState:function(){return rm(em)},useDebugValue:ch,useDeferredValue:function(e,t){var n=Sp();return W===null?dh(n,e,t):fh(n,W.memoizedState,e,t)},useTransition:function(){var e=rm(em)[0],t=Sp().memoizedState;return[typeof e==`boolean`?e:wp(e),t]},useSyncExternalStore:im,useId:yh,useHostTransitionStatus:vh,useFormState:Cm,useActionState:Cm,useOptimistic:function(e,t){var n=Sp();return W===null?(n.baseState=e,[e,n.queue.dispatch]):dm(n,W,e,t)},useMemoCache:Ep,useCacheRefresh:bh,useEffectEvent:rh};function og(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:w({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var sg={enqueueSetState:function(e,t,n){e=e._reactInternals;var r=_2(),i=af(r);i.payload=t,n!=null&&(i.callback=n),(t=of(e,i,r))!==null&&(b2(t,e,r),sf(t,e,r))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=_2(),i=af(r);i.tag=1,i.payload=t,n!=null&&(i.callback=n),(t=of(e,i,r))!==null&&(b2(t,e,r),sf(t,e,r))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=_2(),r=af(n);r.tag=2,t!=null&&(r.callback=t),(t=of(e,r,n))!==null&&(b2(t,e,n),sf(t,e,n))}};function cg(e,t,n,r,i,a,o){return typeof(e=e.stateNode).shouldComponentUpdate==`function`?e.shouldComponentUpdate(r,a,o):t.prototype&&t.prototype.isPureReactComponent?!as(n,r)||!as(i,a):!0}function lg(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps==`function`&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps==`function`&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&sg.enqueueReplaceState(t,t.state,null)}function ug(e,t){var n=t;if(`ref`in t)for(var r in n={},t)r!==`ref`&&(n[r]=t[r]);if(e=e.defaultProps)for(var i in n===t&&(n=w({},n)),e)n[i]===void 0&&(n[i]=e[i]);return n}function dg(e){uc(e)}function fg(e){console.error(e)}function pg(e){uc(e)}function mg(e,t){try{(0,e.onUncaughtError)(t.value,{componentStack:t.stack})}catch(e){setTimeout(function(){throw e})}}function hg(e,t,n){try{(0,e.onCaughtError)(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(e){setTimeout(function(){throw e})}}function gg(e,t,n){return n=af(n),n.tag=3,n.payload={element:null},n.callback=function(){mg(e,t)},n}function _g(e){return e=af(e),e.tag=3,e}function vg(e,t,n,r){var i=n.type.getDerivedStateFromError;if(typeof i==`function`){var a=r.value;e.payload=function(){return i(a)},e.callback=function(){hg(t,n,r)}}var o=n.stateNode;o!==null&&typeof o.componentDidCatch==`function`&&(e.callback=function(){hg(t,n,r),typeof i!=`function`&&(i2===null?i2=new Set([this]):i2.add(this));var e=r.stack;this.componentDidCatch(r.value,{componentStack:e===null?``:e})})}function yg(e,t,n,r,i){if(n.flags|=32768,typeof r==`object`&&r&&typeof r.then==`function`){if((t=n.alternate)!==null&&fu(t,n,i,!0),(n=yf.current)!==null){switch(n.tag){case 31:case 13:case 19:return bf===null?a4():n.alternate===null&&vy===0&&(vy=3),n.flags&=-257,n.flags|=65536,n.lanes=i,r===pd?n.flags|=16384:((t=n.updateQueue)===null?n.updateQueue=new Set([r]):t.add(r),w4(e,r,i)),!1;case 22:return n.flags|=65536,r===pd?n.flags|=16384:((t=n.updateQueue)===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([r])},n.updateQueue=t):(n=t.retryQueue)===null?t.retryQueue=new Set([r]):n.add(r),w4(e,r,i)),!1}throw Error(a(435,n.tag))}return w4(e,r,i),a4(),!1}if(H)return(t=yf.current)===null?(r!==wl&&(t=Error(a(423),{cause:r}),iu(al(t,n))),e=e.current.alternate,e.flags|=65536,i&=-i,e.lanes|=i,r=al(r,n),i=gg(e.stateNode,r,i),cf(e,i),vy!==4&&(vy=2)):(!(t.flags&65536)&&(t.flags|=256),t.flags|=65536,t.lanes=i,r!==wl&&(e=Error(a(422),{cause:r}),iu(al(e,n)))),!1;var o=Error(a(520),{cause:r});if(o=al(o,n),wy===null?wy=[o]:wy.push(o),vy!==4&&(vy=2),t===null)return!0;r=al(r,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=i&-i,n.lanes|=e,e=gg(n.stateNode,r,e),cf(n,e),!1;case 1:if(t=n.type,o=n.stateNode,!(n.flags&128)&&(typeof t.getDerivedStateFromError==`function`||o!==null&&typeof o.componentDidCatch==`function`&&(i2===null||!i2.has(o))))return n.flags|=65536,i&=-i,n.lanes|=i,i=_g(i),vg(i,e,n,r),cf(n,i),!1;break;case 22:if(n.memoizedState!==null)return n.flags|=65536,!1}n=n.return}while(n!==null);return!1}var bg=Error(a(461)),xg=!1;function Sg(e,t,n,r){t.child=e===null?ef(t,null,n,r):Ed(t,e.child,n,r)}function Cg(e,t,n,r,i){n=n.render;var a=t.ref;if(`ref`in r){var o={};for(var s in r)s!==`ref`&&(o[s]=r[s])}else o=r;return mu(t),r=mp(e,t,n,o,a,i),s=vp(),e!==null&&!xg?(yp(e,t,i),C_(e,t,i)):(H&&s&&_l(t),t.flags|=1,Sg(e,t,r,i),t.child)}function wg(e,t,n,r,i){if(e===null){var a=n.type;return typeof a==`function`&&!Cc(a)&&a.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=a,Tg(e,t,a,r,i)):(e=Ec(n.type,null,r,t,t.mode,i),e.ref=t.ref,e.return=t,t.child=e)}if(a=e.child,!w_(e,i)){var o=a.memoizedProps;if(n=n.compare,n=n===null?as:n,n(o,r)&&e.ref===t.ref)return C_(e,t,i)}return t.flags|=1,e=wc(a,r),e.ref=t.ref,e.return=t,t.child=e}function Tg(e,t,n,r,i){if(e!==null){var a=e.memoizedProps;if(as(a,r)&&e.ref===t.ref){if(xg=!1,t.pendingProps=r=a,w_(e,i))e.flags&131072&&(xg=!0);else return t.lanes=e.lanes,C_(e,t,i)}}return o_(e,t,n,r,i)}function Eg(e,t,n,r){var i=r.children,a=e===null?null:e.memoizedState;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode===`hidden`){if(t.flags&128){if(a=a===null?n:a.baseLanes|n,e!==null){for(r=t.child=e.child,i=0;r!==null;)i=i|r.lanes|r.childLanes,r=r.sibling;r=i&~a}else r=0,t.child=null;return t_(e,t,a,n,r)}if(n&536870912)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&cd(t,a===null?null:a.cachePool),a===null?_f():gf(t,a),Cf(t);else return r=t.lanes=536870912,t_(e,t,a===null?n:a.baseLanes|n,n,r)}else a===null?(e!==null&&cd(t,null),_f(),wf()):(cd(t,a.cachePool),gf(t,a),wf(),t.memoizedState=null);return Sg(e,t,i,n),t.child}function e_(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function t_(e,t,n,r,i){var a=sd();return a=a===null?null:{parent:xu._currentValue,pool:a},t.memoizedState={baseLanes:n,cachePool:a},e!==null&&cd(t,null),_f(),Cf(t),e!==null&&fu(e,t,r,!0),t.childLanes=i,null}function n_(e,t){return t=h_({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function r_(e,t,n){return Ed(t,e.child,null,n),e=n_(t,t.pendingProps),e.flags|=2,Tf(t),t.memoizedState=null,e}function i_(e,t,n){var r=t.pendingProps,i=!!(t.flags&128);if(t.flags&=-129,e===null){if(H){if(r.mode===`hidden`)return e=n_(t,r),t.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},e_(null,e);if(Sf(t),(e=xl)?(e=s8(e,Cl),(e=e!==null&&e.data===`&`?e:null)!==null&&(t.memoizedState={dehydrated:e,treeContext:fl===null?null:{id:pl,overflow:ml},retryLane:536870912,hydrationErrors:null},n=nl(e),n.return=t,t.child=n,bl=t,xl=null)):e=null,e===null)throw Tl(t);return t.lanes=536870912,null}return n_(t,r)}var o=e.memoizedState;if(o!==null){var s=o.dehydrated;if(Sf(t),i){if(t.flags&256)t.flags&=-257,t=r_(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(a(558))}else if(xg||fu(e,t,n,!1),i=(n&e.childLanes)!==0,xg||i){if(mf.current===null){if((r=q)!==null&&(s=dn(r,n))!==0&&s!==o.retryLane)throw o.retryLane=s,_c(e,s),b2(r,e,s),bg;a4()}t=r_(e,t,n)}else e=o.treeContext,xl=d8(s.nextSibling),bl=t,H=!0,Sl=null,Cl=!1,e!==null&&yl(t,e),t=n_(t,r),t.flags|=0x8001000;return t}return e=wc(e.child,{mode:r.mode,children:r.children}),e.ref=t.ref,t.child=e,e.return=t,e}function a_(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!=`function`&&typeof n!=`object`)throw Error(a(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function o_(e,t,n,r,i){return mu(t),n=mp(e,t,n,r,void 0,i),r=vp(),e!==null&&!xg?(yp(e,t,i),C_(e,t,i)):(H&&r&&_l(t),t.flags|=1,Sg(e,t,n,i),t.child)}function s_(e,t,n,r,i,a){return mu(t),t.updateQueue=null,n=gp(t,r,n,i),hp(e),r=vp(),e!==null&&!xg?(yp(e,t,a),C_(e,t,a)):(H&&r&&_l(t),t.flags|=1,Sg(e,t,n,a),t.child)}function c_(e,t,n,r,i){if(mu(t),t.stateNode===null){var a=bc,o=n.contextType;typeof o==`object`&&o&&(a=hu(o)),a=new n(r,a),t.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,a.updater=sg,t.stateNode=a,a._reactInternals=t,a=t.stateNode,a.props=r,a.state=t.memoizedState,a.refs={},nf(t),o=n.contextType,a.context=typeof o==`object`&&o?hu(o):bc,a.state=t.memoizedState,typeof(o=n.getDerivedStateFromProps)==`function`&&(og(t,n,o,r),a.state=t.memoizedState),typeof n.getDerivedStateFromProps==`function`||typeof a.getSnapshotBeforeUpdate==`function`||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(o=a.state,typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount(),o!==a.state&&sg.enqueueReplaceState(a,a.state,null),df(t,r,a,i),uf(),a.state=t.memoizedState),typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!0}else if(e===null){a=t.stateNode;var s=t.memoizedProps,c=ug(n,s);a.props=c;var l=a.context,u=n.contextType;o=bc,typeof u==`object`&&u&&(o=hu(u));var d=n.getDerivedStateFromProps;u=typeof d==`function`||typeof a.getSnapshotBeforeUpdate==`function`,s=t.pendingProps!==s,u||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(s||l!==o)&&lg(t,a,r,o),tf=!1;var f=t.memoizedState;a.state=f,df(t,r,a,i),uf(),l=t.memoizedState,s||f!==l||tf?(typeof d==`function`&&(og(t,n,d,r),l=t.memoizedState),(c=tf||cg(t,n,c,r,f,l,o))?(u||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount==`function`&&(t.flags|=4194308)):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=l),a.props=r,a.state=l,a.context=o,r=c):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!1)}else{a=t.stateNode,rf(e,t),o=t.memoizedProps,u=ug(n,o),a.props=u,d=t.pendingProps,f=a.context,l=n.contextType,c=bc,typeof l==`object`&&l&&(c=hu(l)),s=n.getDerivedStateFromProps,(l=typeof s==`function`||typeof a.getSnapshotBeforeUpdate==`function`)||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(o!==d||f!==c)&&lg(t,a,r,c),tf=!1,f=t.memoizedState,a.state=f,df(t,r,a,i),uf();var p=t.memoizedState;o!==d||f!==p||tf||e!==null&&e.dependencies!==null&&pu(e.dependencies)?(typeof s==`function`&&(og(t,n,s,r),p=t.memoizedState),(u=tf||cg(t,n,u,r,f,p,c)||e!==null&&e.dependencies!==null&&pu(e.dependencies))?(l||typeof a.UNSAFE_componentWillUpdate!=`function`&&typeof a.componentWillUpdate!=`function`||(typeof a.componentWillUpdate==`function`&&a.componentWillUpdate(r,p,c),typeof a.UNSAFE_componentWillUpdate==`function`&&a.UNSAFE_componentWillUpdate(r,p,c)),typeof a.componentDidUpdate==`function`&&(t.flags|=4),typeof a.getSnapshotBeforeUpdate==`function`&&(t.flags|=1024)):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=p),a.props=r,a.state=p,a.context=c,r=u):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),r=!1)}return a=r,a_(e,t),r=!!(t.flags&128),a||r?(a=t.stateNode,n=r&&typeof n.getDerivedStateFromError!=`function`?null:a.render(),t.flags|=1,e!==null&&r?(t.child=Ed(t,e.child,null,i),t.child=Ed(t,null,n,i)):Sg(e,t,n,i),t.memoizedState=a.state,e=t.child):e=C_(e,t,i),e}function l_(e,t,n,r){return nu(),t.flags|=256,Sg(e,t,n,r),t.child}var u_={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function d_(e){return{baseLanes:e,cachePool:ld()}}function f_(e,t,n){return e=e===null?0:e.childLanes&~n,t&&(e|=Sy),e}function p_(e,t,n){var r=t.pendingProps,i=!1,o=!!(t.flags&128),s;if((s=o)||(s=e!==null&&e.memoizedState===null?!1:!!(Ef.current&2)),s&&(i=!0,t.flags&=-129),s=!!(t.flags&32),t.flags&=-33,e===null){if(H){if(i?xf(t):wf(),(e=xl)?(e=s8(e,Cl),(e=e!==null&&e.data!==`&`?e:null)!==null&&(t.memoizedState={dehydrated:e,treeContext:fl===null?null:{id:pl,overflow:ml},retryLane:536870912,hydrationErrors:null},n=nl(e),n.return=t,t.child=n,bl=t,xl=null)):e=null,e===null)throw Tl(t);return t.lanes=l8(e)?32:536870912,null}return o=r.children,r=r.fallback,i?(wf(),i=t.mode,o=h_({mode:`hidden`,children:o},i),r=el(r,i,n,null),o.return=t,r.return=t,o.sibling=r,t.child=o,r=t.child,r.memoizedState=d_(n),r.childLanes=f_(e,s,n),t.memoizedState=u_,e_(null,r)):(xf(t),m_(t,o))}var c=e.memoizedState;if(c!==null){var l=c.dehydrated;if(l!==null)return function(e,t,n,r,i,o,s,c){if(n)return t.flags&256?(xf(t),t.flags&=-257,g_(e,t,c)):t.memoizedState===null?(wf(),o=i.fallback,s=t.mode,i=h_({mode:`visible`,children:i.children},s),o=el(o,s,c,null),o.flags|=2,i.return=t,o.return=t,i.sibling=o,t.child=i,Ed(t,e.child,null,c),i=t.child,i.memoizedState=d_(c),i.childLanes=f_(e,r,c),t.memoizedState=u_,e_(null,i)):(wf(),t.child=e.child,t.flags|=128,null);if(xf(t),l8(o)){if(r=o.nextSibling&&o.nextSibling.dataset)var l=r.dgst;return(r=l)!==``&&(i=Error(a(419)),i.stack=``,i.digest=r,iu({value:i,source:null,stack:null})),g_(e,t,c)}if(xg||fu(e,t,c,!1),r=(c&e.childLanes)!==0,xg||r){if(mf.current!==null)return g_(e,t,c);if((r=q)!==null&&(i=dn(r,c))!==0&&i!==s.retryLane)throw s.retryLane=i,_c(e,i),b2(r,e,i),bg;return c8(o)||a4(),g_(e,t,c)}return c8(o)?(t.flags|=192,t.child=e.child,null):(e=s.treeContext,xl=d8(o.nextSibling),bl=t,H=!0,Sl=null,Cl=!1,e!==null&&yl(t,e),t=m_(t,i.children),t.flags|=0x8001000,t)}(e,t,o,s,r,l,c,n)}return i?(wf(),i=r.fallback,o=t.mode,c=e.child,l=c.sibling,r=wc(c,{mode:`hidden`,children:r.children}),r.subtreeFlags=c.subtreeFlags&0x47f00000,l===null?(i=el(i,o,n,null),i.flags|=2):i=wc(l,i),i.return=t,r.return=t,r.sibling=i,t.child=r,e_(null,r),r=t.child,(i=e.child.memoizedState)===null?i=d_(n):((o=i.cachePool)===null?o=ld():(c=xu._currentValue,o=o.parent===c?o:{parent:c,pool:c}),i={baseLanes:i.baseLanes|n,cachePool:o}),r.memoizedState=i,r.childLanes=f_(e,s,n),t.memoizedState=u_,e_(e.child,r)):(xf(t),n=e.child,e=n.sibling,n=wc(n,{mode:`visible`,children:r.children}),n.return=t,n.sibling=null,e!==null&&((s=t.deletions)===null?(t.deletions=[e],t.flags|=16):s.push(e)),t.child=n,t.memoizedState=null,n)}function m_(e,t){return t=h_({mode:`visible`,children:t},e.mode),t.return=e,e.child=t}function h_(e,t){return e=Sc(22,e,null,t),e.lanes=0,e}function g_(e,t,n){return Ed(t,e.child,null,n),e=m_(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function __(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),uu(e.return,t,n)}function v_(e){for(var t=null;e!==null;){var n=e.alternate;n!==null&&np(n)===null&&(t=e),e=e.sibling}return t}function y_(e,t,n,r,i,a){var o=e.memoizedState;o===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:i,treeForkCount:a}:(o.isBackwards=t,o.rendering=null,o.renderingStartTime=0,o.last=r,o.tail=n,o.tailMode=i,o.treeForkCount=a)}function b_(e){var t=e.child;for(e.child=null;t!==null;){var n=t.sibling;t.sibling=e.child,e.child=t,t=n}}function x_(e,t,n){var r=t.pendingProps,i=r.revealOrder,a=r.tail;r=r.children;var o=Ef.current;if(t.flags&128)return ep(t,o),null;var s=!!(o&2);if(s?(o=o&1|2,t.flags|=128):o&=1,ep(t,o),i===`backwards`&&e!==null?(b_(e),Sg(e,t,r,n),b_(e)):Sg(e,t,r,n),r=H?ll:0,!s&&e!==null&&e.flags&128)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&__(e,n,t);else if(e.tag===19)__(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(i){case`backwards`:(n=v_(t.child))===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null,b_(t)),y_(t,!0,i,null,a,r);break;case`unstable_legacy-backwards`:for(n=null,i=t.child,t.child=null;i!==null;){if((e=i.alternate)!==null&&np(e)===null){t.child=i;break}e=i.sibling,i.sibling=n,n=i,i=e}y_(t,!0,n,null,a,r);break;case`together`:y_(t,!1,null,null,void 0,r);break;case`independent`:t.memoizedState=null;break;default:(n=v_(t.child))===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null),y_(t,!1,i,n,a,r)}return t.child}function S_(e,t,n){var r=t.pendingProps;return cu(t,t.type,r.value),Sg(e,t,r.children,n),t.child}function C_(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),yy|=t.lanes,(n&t.childLanes)===0){if(e!==null){if(fu(e,t,n,!1),(n&t.childLanes)===0)return null}else return null}if(e!==null&&t.child!==e.child)throw Error(a(153));if(t.child!==null){for(e=t.child,n=wc(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=wc(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function w_(e,t){return(e.lanes&t)!==0||!!((e=e.dependencies)!==null&&pu(e))}function T_(e,t,n){if(e!==null){if(e.memoizedProps!==t.pendingProps)xg=!0;else{if(!w_(e,n)&&!(t.flags&128))return xg=!1,function(e,t,n){switch(t.tag){case 3:ye(t,t.stateNode.containerInfo),cu(t,xu,e.memoizedState.cache),nu();break;case 27:case 5:xe(t);break;case 4:ye(t,t.stateNode.containerInfo);break;case 10:cu(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,Sf(t),null;break;case 13:var r=t.memoizedState;if(r!==null){if(r.dehydrated!==null)return xf(t),t.flags|=128,null;r=fu(e,t,n,!1);var i=t.child.childLanes;return r||(n&i)!==0?p_(e,t,n):(xf(t),(e=C_(e,t,n))===null?null:e.sibling)}xf(t);break;case 19:if(t.flags&128)return x_(e,t,n);if(i=!!(e.flags&128),r=(n&t.childLanes)!==0,r||=(fu(e,t,n,!1),(n&t.childLanes)!==0),i){if(r)return x_(e,t,n);t.flags|=128}if((i=t.memoizedState)!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),ep(t,Ef.current),r)break;return null;case 22:return t.lanes=0,Eg(e,t,n,t.pendingProps);case 24:cu(t,xu,e.memoizedState.cache)}return C_(e,t,n)}(e,t,n);xg=!!(e.flags&131072)}}else xg=!1,H&&t.flags&1048576&&gl(t,ll,t.index);switch(t.lanes=0,t.tag){case 16:e:{var r=t.pendingProps;if(e=gd(t.elementType),t.type=e,typeof e==`function`)Cc(e)?(r=ug(e,r),t.tag=1,t=c_(null,t,e,r,n)):(t.tag=0,t=o_(null,t,e,r,n));else{if(e!=null){var i=e.$$typeof;if(i===ee){t.tag=11,t=Cg(null,t,e,r,n);break e}if(i===ne){t.tag=14,t=wg(null,t,e,r,n);break e}if(i===M){t.tag=10,t.type=e,t=S_(null,t,n);break e}}throw t=le(e)||e,Error(a(306,t,``))}}return t;case 0:return o_(e,t,t.type,t.pendingProps,n);case 1:return r=t.type,i=ug(r,t.pendingProps),c_(e,t,r,i,n);case 3:e:{if(ye(t,t.stateNode.containerInfo),e===null)throw Error(a(387));r=t.pendingProps;var o=t.memoizedState;i=o.element,rf(e,t),df(t,r,null,n);var s=t.memoizedState;if(r=s.cache,cu(t,xu,r),r!==o.cache&&du(t,[xu],n,!0),uf(),r=s.element,o.isDehydrated){if(o={element:r,isDehydrated:!1,cache:s.cache},t.updateQueue.baseState=o,t.memoizedState=o,t.flags&256){t=l_(e,t,r,n);break e}if(r!==i){i=al(Error(a(424)),t),iu(i),t=l_(e,t,r,n);break e}for(e=(e=t.stateNode.containerInfo).nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,xl=d8(e.firstChild),bl=t,H=!0,Sl=null,Cl=!0,n=ef(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|0x8001000,n=n.sibling}else{if(nu(),r===i){t=C_(e,t,n);break e}Sg(e,t,r,n)}t=t.child}return t;case 26:return a_(e,t),e===null?(n=w8(t.type,null,t.pendingProps,null))?t.memoizedState=n:H||(t.stateNode=v6(t.type,t.pendingProps,_e.current,t)):t.memoizedState=w8(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return xe(t),e===null&&H&&(r=t.stateNode=h8(t.type,t.pendingProps,_e.current),bl=t,Cl=!0,i=xl,eb(t.type)?(f8=i,xl=d8(r.firstChild)):xl=i),Sg(e,t,t.pendingProps.children,n),a_(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&H&&((i=r=xl)&&((r=a8(r,t.type,t.pendingProps,Cl))===null?i=!1:(t.stateNode=r,bl=t,xl=d8(r.firstChild),Cl=!1,i=!0)),i||Tl(t)),xe(t),i=t.type,o=t.pendingProps,s=e===null?null:e.memoizedProps,r=o.children,y6(i,o)?r=null:s!==null&&y6(i,s)&&(t.flags|=32),t.memoizedState!==null&&(i=mp(e,t,_p,null,null,n),Cx._currentValue=i),a_(e,t),Sg(e,t,r,n),t.child;case 6:return e===null&&H&&((e=n=xl)&&((n=o8(n,t.pendingProps,Cl))===null?e=!1:(t.stateNode=n,bl=t,xl=null,e=!0)),e||Tl(t)),null;case 13:return p_(e,t,n);case 4:return ye(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=Ed(t,null,r,n):Sg(e,t,r,n),t.child;case 11:return Cg(e,t,t.type,t.pendingProps,n);case 7:return r=t.pendingProps,a_(e,t),Sg(e,t,r,n),t.child;case 8:case 12:return Sg(e,t,t.pendingProps.children,n),t.child;case 10:return S_(e,t,n);case 9:return i=t.type._context,r=t.pendingProps.children,mu(t),i=hu(i),r=r(i),t.flags|=1,Sg(e,t,r,n),t.child;case 14:return wg(e,t,t.type,t.pendingProps,n);case 15:return Tg(e,t,t.type,t.pendingProps,n);case 19:return x_(e,t,n);case 31:return i_(e,t,n);case 22:return Eg(e,t,n,t.pendingProps);case 24:return mu(t),r=hu(xu),e===null?((i=sd())===null&&(i=q,o=Su(),i.pooledCache=o,o.refCount++,o!==null&&(i.pooledCacheLanes|=n),i=o),t.memoizedState={parent:r,cache:i},nf(t),cu(t,xu,i)):((e.lanes&n)!==0&&(rf(e,t),df(t,null,null,n),uf()),i=e.memoizedState,o=t.memoizedState,i.parent===r?(r=o.cache,cu(t,xu,r),r!==i.cache&&du(t,[xu],n,!0)):(i={parent:r,cache:r},t.memoizedState=i,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=i),cu(t,xu,r))),Sg(e,t,t.pendingProps.children,n),t.child;case 30:return t.stateNode===null&&(t.stateNode={autoName:null,paired:null,clones:null,ref:null}),(r=t.pendingProps).name!=null&&r.name!==`auto`?t.flags|=e===null?18882560:18874368:H&&_l(t),e!==null&&e.memoizedProps.name!==r.name?t.flags|=4194816:a_(e,t),Sg(e,t,r.children,n),t.child;case 29:throw t.pendingProps}throw Error(a(156,t.tag))}function E_(e){e.flags|=4}function e1(e,t,n,r,i){var a;if((a=!!(e.mode&32))&&(a=n===null?dx(t,r):dx(t,r)&&(r.src!==n.src||r.srcSet!==n.srcSet)),a){if(e.flags|=16777216,(i&335544128)===i){if(e.stateNode.complete)e.flags|=8192;else if(n4())e.flags|=8192;else throw _d=pd,dd}}else e.flags&=-16777217}function t1(e,t){if(t.type!==`stylesheet`||t.state.loading&4)e.flags&=-16777217;else if(e.flags|=16777216,!fx(t)){if(n4())e.flags|=8192;else throw _d=pd,dd}}function n1(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag===22?536870912:on(),e.lanes|=t,Cy|=t)}function r1(e,t){if(!H)switch(e.tailMode){case`visible`:break;case`collapsed`:for(var n=e.tail,r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null;break;default:for(t=e.tail,n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null}}function i1(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags&0x47f00000,r|=i.flags&0x47f00000,i.return=e,i=i.sibling;else for(i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags,r|=i.flags,i.return=e,i=i.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function a1(e,t,n){var r=t.pendingProps;switch(vl(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:case 1:return i1(t),null;case 3:return n=t.stateNode,r=null,e!==null&&(r=e.memoizedState.cache),t.memoizedState.cache!==r&&(t.flags|=2048),lu(xu),be(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(tu(t)?E_(t):e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,ru())),i1(t),null;case 26:var i=t.type,o=t.memoizedState;return e===null?(E_(t),o===null?(i1(t),e1(t,i,null,r,n)):(i1(t),t1(t,o))):o?o===e.memoizedState?(i1(t),t.flags&=-16777217):(E_(t),i1(t),t1(t,o)):((e=e.memoizedProps)!==r&&E_(t),i1(t),e1(t,i,e,r,n)),null;case 27:if(Se(t),n=_e.current,i=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&E_(t);else{if(!r){if(t.stateNode===null)throw Error(a(166));return i1(t),t.subtreeFlags&=-33554433,null}e=he.current,tu(t)?El(t,e):(e=h8(i,r,n),t.stateNode=e,E_(t))}return i1(t),t.subtreeFlags&=-33554433,null;case 5:if(Se(t),i=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&E_(t);else{if(!r){if(t.stateNode===null)throw Error(a(166));return i1(t),t.subtreeFlags&=-33554433,null}if(o=he.current,tu(t))El(t,o);else{var s=h6(_e.current);switch(o){case 1:o=s.createElementNS(`http://www.w3.org/2000/svg`,i);break;case 2:o=s.createElementNS(`http://www.w3.org/1998/Math/MathML`,i);break;default:switch(i){case`svg`:o=s.createElementNS(`http://www.w3.org/2000/svg`,i);break;case`math`:o=s.createElementNS(`http://www.w3.org/1998/Math/MathML`,i);break;case`script`:o=s.createElement(`div`),o.innerHTML=`<script><\/script>`,o=o.removeChild(o.firstChild);break;case`select`:o=typeof r.is==`string`?s.createElement(`select`,{is:r.is}):s.createElement(`select`),r.multiple?o.multiple=!0:r.size&&(o.size=r.size);break;default:o=typeof r.is==`string`?s.createElement(i,{is:r.is}):s.createElement(i)}}o[_n]=t,o[vn]=r;e:for(s=t.child;s!==null;){if(s.tag===5||s.tag===6)o.appendChild(s.stateNode);else if(s.tag!==4&&s.tag!==27&&s.child!==null){s.child.return=s,s=s.child;continue}if(s===t)break;for(;s.sibling===null;){if(s.return===null||s.return===t)break e;s=s.return}s.sibling.return=s.return,s=s.sibling}switch(t.stateNode=o,l6(o,i,r),i){case`button`:case`input`:case`select`:case`textarea`:r=!!r.autoFocus;break;case`img`:r=!0;break;default:r=!1}r&&E_(t)}}return i1(t),t.subtreeFlags&=-33554433,e1(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==r&&E_(t);else{if(typeof r!=`string`&&t.stateNode===null)throw Error(a(166));if(e=_e.current,tu(t)){if(e=t.stateNode,n=t.memoizedProps,r=null,(i=bl)!==null)switch(i.tag){case 27:case 5:r=i.memoizedProps}e[_n]=t,(e=!!(e.nodeValue===n||r!==null&&!0===r.suppressHydrationWarning||s6(e.nodeValue,n)))||Tl(t,!0)}else e=h6(e).createTextNode(r),e[_n]=t,t.stateNode=e}return i1(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(r=tu(t),n!==null){if(e===null){if(!r)throw Error(a(318));if(e=t.memoizedState,!(e=e===null?null:e.dehydrated))throw Error(a(557));e[_n]=t}else nu(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;i1(t),e=!1}else n=ru(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(Tf(t),t):(Tf(t),null);if(t.flags&128)throw Error(a(558))}return i1(t),null;case 13:if(r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(i=tu(t),r!==null&&r.dehydrated!==null){if(e===null){if(!i)throw Error(a(318));if(i=t.memoizedState,!(i=i===null?null:i.dehydrated))throw Error(a(317));i[_n]=t}else nu(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;i1(t),i=!1}else i=ru(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=i),i=!0;if(!i)return t.flags&256?(Tf(t),t):(Tf(t),null)}return Tf(t),t.flags&128?(t.lanes=n,t):(n=r!==null,e=e!==null&&e.memoizedState!==null,n&&(r=t.child,i=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(i=r.alternate.memoizedState.cachePool.pool),o=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(o=r.memoizedState.cachePool.pool),o!==i&&(r.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),n1(t,t.updateQueue),i1(t),null);case 4:return be(),e===null&&w3(t.stateNode.containerInfo),t.flags|=67108864,i1(t),null;case 10:return lu(t.type),i1(t),null;case 19:if(tp(t),(r=t.memoizedState)===null)return i1(t),null;if(i=!!(t.flags&128),(o=r.rendering)===null){if(i)r1(r,!1);else{if(vy!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if((o=np(e))!==null){for(t.flags|=128,r1(r,!1),e=o.updateQueue,t.updateQueue=e,n1(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)Tc(n,e),n=n.sibling;return ep(t,Ef.current&1|2),H&&hl(t,r.treeForkCount),t.child}e=e.sibling}r.tail!==null&&ct()>n2&&(t.flags|=128,i=!0,r1(r,!1),t.lanes=4194304)}}else{if(!i){if((e=np(o))!==null){if(t.flags|=128,i=!0,e=e.updateQueue,t.updateQueue=e,n1(t,e),r1(r,!0),r.tail===null&&r.tailMode!==`collapsed`&&r.tailMode!==`visible`&&!o.alternate&&!H)return i1(t),null}else 2*ct()-r.renderingStartTime>n2&&n!==536870912&&(t.flags|=128,i=!0,r1(r,!1),t.lanes=4194304)}r.isBackwards?(o.sibling=t.child,t.child=o):((e=r.last)===null?t.child=o:e.sibling=o,r.last=o)}if(r.tail!==null){e=r.tail;e:{for(n=e;n!==null;){if(n.alternate!==null){n=!1;break e}n=n.sibling}n=!0}return r.rendering=e,r.tail=e.sibling,r.renderingStartTime=ct(),e.sibling=null,o=Ef.current,o=i?o&1|2:o&1,r.tailMode===`visible`||r.tailMode===`collapsed`||!n||H?ep(t,o):(n=o,B(yf,t),B(Ef,n),bf===null&&(bf=t)),H&&hl(t,r.treeForkCount),e}return i1(t),null;case 22:case 23:return Tf(t),vf(),r=t.memoizedState!==null,e===null?r&&(t.flags|=8192):e.memoizedState!==null!==r&&(t.flags|=8192),r?n&536870912&&!(t.flags&128)&&(i1(t),t.subtreeFlags&6&&(t.flags|=8192)):i1(t),(n=t.updateQueue)!==null&&n1(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),r=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(r=t.memoizedState.cachePool.pool),r!==n&&(t.flags|=2048),e!==null&&z(od),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),lu(xu),i1(t),null;case 25:return null;case 30:return t.flags|=33554432,i1(t),null}throw Error(a(156,t.tag))}function o1(e,t){switch(vl(t),t.tag){case 1:return(e=t.flags)&65536?(t.flags=e&-65537|128,t):null;case 3:return lu(xu),be(),(e=t.flags)&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return Se(t),null;case 31:if(t.memoizedState!==null){if(Tf(t),t.alternate===null)throw Error(a(340));nu()}return(e=t.flags)&65536?(t.flags=e&-65537|128,t):null;case 13:if(Tf(t),(e=t.memoizedState)!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(a(340));nu()}return(e=t.flags)&65536?(t.flags=e&-65537|128,t):null;case 19:return tp(t),(e=t.flags)&65536?(t.flags=e&-65537|128,(e=t.memoizedState)!==null&&(e.rendering=null,e.tail=null),t.flags|=4,t):null;case 4:return be(),null;case 10:return lu(t.type),null;case 22:case 23:return Tf(t),vf(),e!==null&&z(od),(e=t.flags)&65536?(t.flags=e&-65537|128,t):null;case 24:return lu(xu),null;default:return null}}function s1(e,t){switch(vl(t),t.tag){case 3:lu(xu),be();break;case 26:case 27:case 5:Se(t);break;case 4:be();break;case 31:t.memoizedState!==null&&Tf(t);break;case 13:Tf(t);break;case 19:tp(t);break;case 10:lu(t.type);break;case 22:case 23:Tf(t),vf(),e!==null&&z(od);break;case 24:lu(xu)}}function c1(e,t){try{var n=t.updateQueue,r=n===null?null:n.lastEffect;if(r!==null){var i=r.next;n=i;do{if((n.tag&e)===e){r=void 0;var a=n.create,o=n.inst;r=a(),o.destroy=r}n=n.next}while(n!==i)}}catch(e){Z(t,t.return,e)}}function l1(e,t,n){try{var r=t.updateQueue,i=r===null?null:r.lastEffect;if(i!==null){var a=i.next;r=a;do{if((r.tag&e)===e){var o=r.inst,s=o.destroy;if(s!==void 0){o.destroy=void 0,i=t;var c=n,l=s;try{l()}catch(e){Z(i,c,e)}}}r=r.next}while(r!==a)}}catch(e){Z(t,t.return,e)}}function u1(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{pf(t,n)}catch(t){Z(e,e.return,t)}}}function d1(e,t,n){n.props=ug(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(n){Z(e,t,n)}}function f1(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var r=e.stateNode;break;case 30:var i=e.stateNode,a=sc(e.memoizedProps,i);(i.ref===null||i.ref.name!==a)&&(i.ref=db(a)),r=i.ref;break;case 7:if(e.stateNode===null){var o=new fb(e);f(e.child,!1,e8,o,void 0,void 0),e.stateNode=o}r=e.stateNode;break;default:r=e.stateNode}typeof n==`function`?e.refCleanup=n(r):n.current=r}}catch(n){Z(e,t,n)}}function p1(e,t){var n=e.ref,r=e.refCleanup;if(n!==null){if(typeof r==`function`)try{r()}catch(n){Z(e,t,n)}finally{e.refCleanup=null,(e=e.alternate)!=null&&(e.refCleanup=null)}else if(typeof n==`function`)try{n(null)}catch(n){Z(e,t,n)}else n.current=null}}function m1(e,t){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&t!==null)for(var n=0;n<t.length;n++)n8(e.stateNode,t[n])}function h1(e){for(var t=e.return;t!==null&&(v1(t)&&n8(e.stateNode,t.stateNode),!_1(t));)t=t.return}function g1(e){for(var t=e.return;t!==null&&(v1(t)&&r8(e.stateNode,t.stateNode),!_1(t));)t=t.return}function _1(e){return e.tag===5||e.tag===3||e.tag===27}function v1(e){return e&&e.tag===7&&e.stateNode!==null}function y1(e){var t=e.type,n=e.memoizedProps,r=e.stateNode;try{switch(t){case`button`:case`input`:case`select`:case`textarea`:n.autoFocus&&r.focus();break;case`img`:n.src?r.src=n.src:n.srcSet&&(r.srcset=n.srcSet)}}catch(t){Z(e,e.return,t)}}function b1(e,t,n){try{var r=e.stateNode;d6(r,e.type,n,t),r[vn]=t}catch(t){Z(e,e.return,t)}}function x1(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&eb(e.type)||e.tag===4}function S1(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||x1(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&eb(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function C1(e,t,n,r){var i=e.tag;if(i===5||i===6)i=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n).insertBefore(i,t):((t=n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n).appendChild(i),(n=n._reactRootContainer)!=null||t.onclick!==null||(t.onclick=ui)),m1(e,r),V=!0;else if(i!==4&&(i===27&&(m1(e,r),r=null,eb(e.type)&&(n=e.stateNode,t=null)),(e=e.child)!==null))for(C1(e,t,n,r),e=e.sibling;e!==null;)C1(e,t,n,r),e=e.sibling}function w1(e,t,n,r){var i=e.tag;if(i===5||i===6)i=e.stateNode,t?n.insertBefore(i,t):n.appendChild(i),m1(e,r),V=!0;else if(i!==4&&(i===27&&(m1(e,r),r=null,eb(e.type)&&(n=e.stateNode)),(e=e.child)!==null))for(w1(e,t,n,r),e=e.sibling;e!==null;)w1(e,t,n,r),e=e.sibling}function T1(e){var t=e.stateNode,n=e.memoizedProps;try{for(var r=e.type,i=t.attributes;i.length;)t.removeAttributeNode(i[0]);l6(t,r,n),t[_n]=e,t[vn]=n}catch(t){Z(e,e.return,t)}}var E1=!1,e0=null;function t0(e){(e.tag===30||e.subtreeFlags&33554432)&&(E1=!0)}var n0=null;function r0(){var e=n0;return n0=null,e}var i0=0;function a0(e,t,n,r,i){return i0=0,o0(e.child,t,n,r,i)}function o0(e,t,n,r,i){for(var a=!1;e!==null;){if(e.tag===5){var o=e.stateNode;if(r!==null){var s=ob(o);r.push(s),s.view&&(a=!0)}else a||ob(o).view&&(a=!0);E1=!0,rb(o,i0===0?t:t+`_`+i0,n),i0++}else e.tag===22&&e.memoizedState!==null||e.tag===30&&i||o0(e.child,t,n,r,i)&&(a=!0);e=e.sibling}return a}function s0(e,t){for(;e!==null;)e.tag===5?ib(e.stateNode,e.memoizedProps):e.tag===22&&e.memoizedState!==null||e.tag===30&&t||s0(e.child,t),e=e.sibling}function c0(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(c0(e),e.tag===30&&e.flags&18874368&&e.stateNode.paired)){var t=e.memoizedProps;if(t.name==null||t.name===`auto`)throw Error(a(544));var n=t.name;(t=lc(t.default,t.share))!==`none`&&(a0(e,n,t,null,!1)||s0(e.child,!1))}e=e.sibling}}function l0(e,t){if(e.tag===30){var n=e.stateNode,r=e.memoizedProps,i=sc(r,n),a=lc(r.default,n.paired?r.share:r.enter);a===`none`?c0(e):a0(e,i,a,null,!1)?(c0(e),n.paired||t||y2(e,r.onEnter)):s0(e.child,!1)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)l0(e,t),e=e.sibling;else c0(e)}function u0(e){if(e0!==null&&e0.size!==0){var t=e0;if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var n=e.memoizedProps,r=n.name;if(r!=null&&r!==`auto`){var i=t.get(r);if(i!==void 0){var a=lc(n.default,n.share);if(a!==`none`&&(a0(e,r,a,null,!1)?(a=e.stateNode,i.paired=a,a.paired=i,y2(e,n.onShare)):s0(e.child,!1)),t.delete(r),t.size===0)break}}}u0(e)}e=e.sibling}}}function d0(e){if(e.tag===30){var t=e.memoizedProps,n=sc(t,e.stateNode),r=e0===null?void 0:e0.get(n),i=lc(t.default,r===void 0?t.exit:t.share);i!==`none`&&(a0(e,n,i,null,!1)?r===void 0?y2(e,t.onExit):(i=e.stateNode,r.paired=i,i.paired=r,e0.delete(n),y2(e,t.onShare)):s0(e.child,!1)),e0!==null&&u0(e)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)d0(e),e=e.sibling;else e0!==null&&u0(e)}function f0(e){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,n=sc(t,e.stateNode);t=lc(t.default,t.update),e.flags&=-5,t!==`none`&&a0(e,n,t,e.memoizedState=[],!1)}else e.subtreeFlags&33554432&&f0(e);e=e.sibling}}function p0(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var t=e.stateNode;t.paired!==null&&(t.paired=null,s0(e.child,!1))}p0(e)}e=e.sibling}}function m0(e){if(e.tag===30)e.stateNode.paired=null,s0(e.child,!1),p0(e);else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)m0(e),e=e.sibling;else p0(e)}function h0(e){for(e=e.child;e!==null;)e.tag===30?s0(e.child,!1):e.subtreeFlags&33554432&&h0(e),e=e.sibling}function g0(e,t,n,r,i,a,o){for(var s=!1;t!==null;){if(t.tag===5){var c=t.stateNode;if(a!==null&&i0<a.length){var l=a[i0],u=ob(c);(l.view||u.view)&&(s=!0);var d;if(d=!(e.flags&4)){if(u.clip)d=!0;else{d=l.rect;var f=u.rect;d=d.y!==f.y||d.x!==f.x||d.height!==f.height||d.width!==f.width}}d&&(e.flags|=4),u.abs?u=!l.abs:(l=l.rect,u=u.rect,u=l.height!==u.height||l.width!==u.width),u&&(e.flags|=32)}else e.flags|=32;e.flags&4&&rb(c,i0===0?n:n+`_`+i0,i),s&&e.flags&4||(n0===null&&(n0=[]),n0.push(c,i0===0?r:r+`_`+i0,t.memoizedProps)),i0++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&o?e.flags|=t.flags&32:g0(e,t.child,n,r,i,a,o)&&(s=!0));t=t.sibling}return s}function _0(e,t){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,r=e.stateNode,i=sc(n,r),a=lc(n.default,n.update);if(t){r=r.clones;var o=r===null?null:r.map(sb)}else o=e.memoizedState,e.memoizedState=null;r=e;var s=e.child;i0=0,i=g0(r,s,i,i,a,o,!1),e.flags&4&&i&&(t||y2(e,n.onUpdate))}else e.subtreeFlags&33554432&&_0(e,t);e=e.sibling}}var v0=!1,G=!1,y0=!1,b0=!1,x0=typeof WeakSet==`function`?WeakSet:Set,S0=null,C0=!1,w0=!1,T0=!1,E0=!1;function ev(e,t,n){if(e=e.containerInfo,p6=r5,e=us(e),ds(e)){if(`selectionStart`in e)var r={start:e.selectionStart,end:e.selectionEnd};else e:{r=(r=e.ownerDocument)&&r.defaultView||window;var i=r.getSelection&&r.getSelection();if(i&&i.rangeCount!==0){r=i.anchorNode;var a=i.anchorOffset,o=i.focusNode;i=i.focusOffset;try{r.nodeType,o.nodeType}catch{r=null;break e}var s=0,c=-1,l=-1,u=0,d=0,f=e,p=null;t:for(;;){for(var m;f!==r||a!==0&&f.nodeType!==3||(c=s+a),f!==o||i!==0&&f.nodeType!==3||(l=s+i),f.nodeType===3&&(s+=f.nodeValue.length),(m=f.firstChild)!==null;)p=f,f=m;for(;;){if(f===e)break t;if(p===r&&++u===a&&(c=s),p===o&&++d===i&&(l=s),(m=f.nextSibling)!==null)break;f=p,p=f.parentNode}f=m}r=c===-1||l===-1?null:{start:c,end:l}}else r=null}r||={start:0,end:0}}else r=null;for(m6={focusedElem:e,selectionRange:r},r5=!1,n=(n&335544064)===n,S0=t,t=n?9270:1024;S0!==null;){if(e=S0,n&&(r=e.deletions)!==null)for(a=0;a<r.length;a++)n&&d0(r[a]);if(e.alternate===null&&e.flags&2)n&&t0(e),tv(n);else{if(e.tag===22){if(r=e.alternate,e.memoizedState!==null){r!==null&&r.memoizedState===null&&n&&d0(r),tv(n);continue}if(r!==null&&r.memoizedState!==null){n&&t0(e),tv(n);continue}}r=e.child,(e.subtreeFlags&t)!==0&&r!==null?(r.return=e,S0=r):(n&&f0(e),tv(n))}}e0=null}function tv(e){for(;S0!==null;){var t=S0,n=e,r=t.alternate,i=t.flags;switch(t.tag){case 0:case 11:case 15:break;case 1:if(i&1024&&r!==null){n=void 0,i=r.memoizedProps,r=r.memoizedState;var o=t.stateNode;try{var s=ug(t.type,i);n=o.getSnapshotBeforeUpdate(s,r),o.__reactInternalSnapshotBeforeUpdate=n}catch(e){Z(t,t.return,e)}}break;case 3:if(i&1024){if(r=t.stateNode.containerInfo,(n=r.nodeType)===9)i8(r);else if(n===1)switch(r.nodeName){case`HEAD`:case`HTML`:case`BODY`:i8(r);break;default:r.textContent=``}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:n&&r!==null&&(n=sc(r.memoizedProps,r.stateNode),i=t.memoizedProps,(i=lc(i.default,i.update))!==`none`&&a0(r,n,i,r.memoizedState=[],!0));break;default:if(i&1024)throw Error(a(163))}if((r=t.sibling)!==null){r.return=t.return,S0=r;break}S0=t.return}}function nv(e,t,n){var r=n.flags;switch(n.tag){case 0:case 11:case 15:xv(e,n),r&4&&c1(5,n);break;case 1:if(xv(e,n),r&4){if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(e){Z(n,n.return,e)}else{var i=ug(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(i,t,e.__reactInternalSnapshotBeforeUpdate)}catch(e){Z(n,n.return,e)}}}r&64&&u1(n),r&512&&f1(n,n.return);break;case 3:if(xv(e,n),r&64&&(e=n.updateQueue)!==null){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:case 1:t=n.child.stateNode}try{pf(e,t)}catch(e){Z(n,n.return,e)}}break;case 27:t===null&&r&4&&T1(n);case 26:case 5:xv(e,n),t===null&&r&4&&y1(n),r&512&&f1(n,n.return);break;case 12:xv(e,n);break;case 31:xv(e,n),r&4&&dv(e,n);break;case 13:xv(e,n),r&4&&fv(e,n),r&64&&(e=n.memoizedState)!==null&&(e=e.dehydrated)!==null&&(n=e3.bind(null,n),u8(e,n));break;case 22:if(!(r=n.memoizedState!==null||v0)){var a=t!==null&&t.memoizedState!==null||G;t=v0,i=G,v0=r,(G=a)&&!i?(r=2,n.subtreeFlags&8772&&(r|=1),Cv(e,n,r)):xv(e,n),v0=t,G=i}break;case 30:xv(e,n),r&512&&f1(n,n.return);break;case 7:r&512&&f1(n,n.return);default:xv(e,n)}}function rv(e,t){for(e=e.child;e!==null;)iv(e,t),e=e.sibling}function iv(e,t){switch(e.tag){case 5:case 26:try{var n=e.stateNode;if(t){var r=n.style;typeof r.setProperty==`function`?r.setProperty(`display`,`none`,`important`):r.display=`none`}else{var i=e.stateNode,a=e.memoizedProps.style,o=a!=null&&a.hasOwnProperty(`display`)?a.display:null;i.style.display=o==null||typeof o==`boolean`?``:(``+o).trim()}}catch(t){Z(e,e.return,t)}av(e,t);break;case 6:try{e.stateNode.nodeValue=t?``:e.memoizedProps,V=!0}catch(t){Z(e,e.return,t)}break;case 18:try{var s=e.stateNode;t?nb(s,!0):nb(e.stateNode,!1)}catch(t){Z(e,e.return,t)}break;case 22:case 23:e.memoizedState===null&&rv(e,t);break;default:rv(e,t)}}function av(e,t){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var n=e,r=t;switch(n.tag){case 4:iv(n,r);break e;case 22:n.memoizedState===null&&av(n,r);break e;default:av(n,r)}}e=e.sibling}}function ov(e){var t=e.alternate;t!==null&&(e.alternate=null,ov(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode)!==null&&En(t),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var sv=null,cv=!1;function lv(e,t,n){for(n=n.child;n!==null;)uv(e,t,n),n=n.sibling}function uv(e,t,n){if(yt&&typeof yt.onCommitFiberUnmount==`function`)try{yt.onCommitFiberUnmount(vt,n)}catch{}switch(n.tag){case 26:G||p1(n,t),lv(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&!G&&(n=n.stateNode).parentNode.removeChild(n);break;case 27:G||p1(n,t),g1(n);var r=sv,i=cv;eb(n.type)&&(sv=n.stateNode,cv=!1),lv(e,t,n),g8(n.stateNode,n.type,n.memoizedProps),sv=r,cv=i;break;case 5:G||p1(n,t),g1(n);case 6:if(n.tag===6&&g1(n),r=sv,i=cv,sv=null,lv(e,t,n),sv=r,cv=i,sv!==null){if(cv)try{(sv.nodeType===9?sv.body:sv.nodeName===`HTML`?sv.ownerDocument.body:sv).removeChild(n.stateNode),V=!0}catch(e){Z(n,t,e)}else try{sv.removeChild(n.stateNode),V=!0}catch(e){Z(n,t,e)}}break;case 18:sv!==null&&(cv?(e=sv,tb(e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,n.stateNode),t7(e)):tb(sv,n.stateNode));break;case 4:r=sv,i=cv,sv=n.stateNode.containerInfo,cv=!0,lv(e,t,n),sv=r,cv=i;break;case 0:case 11:case 14:case 15:l1(2,n,t),G||l1(4,n,t),lv(e,t,n);break;case 1:G||(p1(n,t),typeof(r=n.stateNode).componentWillUnmount==`function`&&d1(n,t,r)),lv(e,t,n);break;case 21:lv(e,t,n);break;case 22:G=(r=G)||n.memoizedState!==null,lv(e,t,n),G=r;break;case 30:p1(n,t),lv(e,t,n);break;case 7:G||p1(n,t),lv(e,t,n);break;default:lv(e,t,n)}}function dv(e,t){if(t.memoizedState===null&&(e=t.alternate)!==null&&(e=e.memoizedState)!==null){e=e.dehydrated;try{t7(e)}catch(e){Z(t,t.return,e)}}}function fv(e,t){if(t.memoizedState===null&&(e=t.alternate)!==null&&(e=e.memoizedState)!==null&&(e=e.dehydrated)!==null)try{t7(e)}catch(e){Z(t,t.return,e)}}function pv(e,t){var n=function(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new x0),t;case 22:return e=e.stateNode,(t=e._retryCache)===null&&(t=e._retryCache=new x0),t;default:throw Error(a(435,e.tag))}}(e);t.forEach(function(t){if(!n.has(t)){n.add(t);var r=t3.bind(null,e,t);t.then(r,r)}})}function mv(e,t,n){var r=t.deletions;if(r!==null)for(var i=0;i<r.length;i++){var o=r[i],s=e,c=t,l=c;e:for(;l!==null;){switch(l.tag){case 27:if(eb(l.type)){sv=l.stateNode,cv=!1;break e}break;case 5:sv=l.stateNode,cv=!1;break e;case 3:case 4:sv=l.stateNode.containerInfo,cv=!0;break e}l=l.return}if(sv===null)throw Error(a(160));uv(s,c,o),sv=null,cv=!1,(s=o.alternate)!==null&&(s.return=null),o.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)gv(t,e,n),t=t.sibling}var hv=null;function gv(e,t,n){var r=e.alternate,i=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(i&4&&(r=e.updateQueue,(r=r===null?null:r.events)!==null))for(var o=0;o<r.length;o++){var s=r[o];s.ref.impl=s.nextImpl}mv(t,e,n),_v(e),i&4&&(l1(3,e,e.return),c1(3,e),l1(5,e,e.return));break;case 1:mv(t,e,n),_v(e),i&512&&(G||r===null||p1(r,r.return)),i&64&&v0&&(e=e.updateQueue)!==null&&(t=e.callbacks)!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?t:n.concat(t));break;case 26:if(o=hv,mv(t,e,n),_v(e),i&512&&(G||r===null||p1(r,r.return)),i&4){if(i=r===null?null:r.memoizedState,n=e.memoizedState,r===null){if(n===null){if(e.stateNode===null){if(v0)e.stateNode=v6(e.type,e.memoizedProps,t.containerInfo,e);else{e:{t=e.type,n=e.memoizedProps,i=o.ownerDocument||o;t:switch(t){case`title`:(!(r=i.getElementsByTagName(`title`)[0])||r[wn]||r[_n]||r.namespaceURI===`http://www.w3.org/2000/svg`||r.hasAttribute(`itemprop`))&&(r=i.createElement(t),i.head.insertBefore(r,i.querySelector(`head > title`))),l6(r,t,n),r[_n]=e,ir(r),t=r;break e;case`link`:if(o=lx(`link`,`href`,i).get(t+(n.href||``))){for(s=0;s<o.length;s++)if((r=o[s]).getAttribute(`href`)===(n.href==null||n.href===``?null:n.href)&&r.getAttribute(`rel`)===(n.rel==null?null:n.rel)&&r.getAttribute(`title`)===(n.title==null?null:n.title)&&r.getAttribute(`crossorigin`)===(n.crossOrigin==null?null:n.crossOrigin)){o.splice(s,1);break t}}r=i.createElement(t),l6(r,t,n),i.head.appendChild(r);break;case`meta`:if(o=lx(`meta`,`content`,i).get(t+(n.content||``))){for(s=0;s<o.length;s++)if((r=o[s]).getAttribute(`content`)===(n.content==null?null:``+n.content)&&r.getAttribute(`name`)===(n.name==null?null:n.name)&&r.getAttribute(`property`)===(n.property==null?null:n.property)&&r.getAttribute(`http-equiv`)===(n.httpEquiv==null?null:n.httpEquiv)&&r.getAttribute(`charset`)===(n.charSet==null?null:n.charSet)){o.splice(s,1);break t}}r=i.createElement(t),l6(r,t,n),i.head.appendChild(r);break;default:throw Error(a(468,t))}r[_n]=e,ir(r),t=r}e.stateNode=t}}else v0||ux(o,e.type,e.stateNode)}else e.stateNode=ix(o,n,e.memoizedProps)}else i===n?n===null&&e.stateNode!==null&&b1(e,e.memoizedProps,r.memoizedProps):(i===null?(t=r.stateNode)===null||G||t.parentNode.removeChild(t):i.count--,n===null?v0||ux(o,e.type,e.stateNode):ix(o,n,e.memoizedProps))}break;case 27:mv(t,e,n),_v(e),i&512&&(G||r===null||p1(r,r.return)),r!==null&&i&4&&b1(e,e.memoizedProps,r.memoizedProps);break;case 5:if(o=y0,y0=!1,mv(t,e,n),y0=o,_v(e),i&512&&(G||r===null||p1(r,r.return)),e.flags&32){t=e.stateNode;try{ni(t,``),V=!0}catch(t){Z(e,e.return,t)}}i&4&&e.stateNode!=null&&(t=e.memoizedProps,b1(e,t,r===null?t:r.memoizedProps)),i&1024&&(b0=!0);break;case 6:if(mv(t,e,n),_v(e),i&4){if(e.stateNode===null)throw Error(a(162));t=e.memoizedProps,n=e.stateNode;try{n.nodeValue=t,V=!0}catch(t){Z(e,e.return,t)}}break;case 3:if(V=!1,cx=null,o=hv,hv=b8(t.containerInfo),mv(t,e,n),hv=o,_v(e),i&4&&r!==null&&r.memoizedState.isDehydrated)try{t7(t.containerInfo)}catch(t){Z(e,e.return,t)}b0&&(b0=!1,vv(e)),V=!1;break;case 4:i=y0,y0=v0,r=pr(),o=hv,hv=b8(e.stateNode.containerInfo),mv(t,e,n),_v(e),hv=o,V&&w0&&(T0=!0),V=r,y0=i;break;case 12:mv(t,e,n),_v(e);break;case 31:mv(t,e,n),_v(e),i&4&&(t=e.updateQueue)!==null&&(e.updateQueue=null,pv(e,t));break;case 13:mv(t,e,n),_v(e),e.child.flags&8192&&e.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(e2=ct()),i&4&&(t=e.updateQueue)!==null&&(e.updateQueue=null,pv(e,t));break;case 22:o=e.memoizedState!==null,s=r!==null&&r.memoizedState!==null;var c=v0,l=G,u=y0;v0=c||o,y0=u||o,G=l||s,mv(t,e,n),G=l,y0=u,v0=c,_v(e),i&8192&&(t=e.stateNode,t._visibility=o?t._visibility&-2:t._visibility|1,!o||r===null||s||v0||G||(t=s||G,n=v0,r=G,v0=o||v0,G=t,Sv(e,2),v0=n,G=r),!o&&y0||rv(e,o)),i&4&&(t=e.updateQueue)!==null&&(n=t.retryQueue)!==null&&(t.retryQueue=null,pv(e,n));break;case 19:mv(t,e,n),_v(e),i&4&&(t=e.updateQueue)!==null&&(e.updateQueue=null,pv(e,t));break;case 30:i&512&&(G||r===null||p1(r,r.return)),i=pr(),o=w0,s=(n&335544064)===n,c=e.memoizedProps,w0=s&&lc(c.default,c.update)!==`none`,mv(t,e,n),_v(e),s&&r!==null&&V&&(e.flags|=4),w0=o,V=i;break;case 21:break;case 7:i&512&&(G||r===null||p1(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=e);default:mv(t,e,n),_v(e)}}function _v(e){var t=e.flags;if(t&2){try{for(var n,r=e.return;r!==null;){if(x1(r)){n=r;break}r=r.return}r=null;for(var i=e.return;i!==null;){if(v1(i)){var o=i.stateNode;r===null?r=[o]:r.push(o)}if(_1(i))break;i=i.return}var s=r;if(n==null)throw Error(a(160));switch(n.tag){case 27:var c=n.stateNode;w1(e,S1(e),c,s);break;case 5:var l=n.stateNode;n.flags&32&&(ni(l,``),n.flags&=-33),w1(e,S1(e),l,s);break;case 3:case 4:var u=n.stateNode.containerInfo;C1(e,S1(e),u,s);break;default:throw Error(a(161))}}catch(t){Z(e,e.return,t)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function vv(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;vv(t),t.tag===5&&t.flags&1024&&(t=t.stateNode,r5=!0,t.reset(),r5=!1),e=e.sibling}}function yv(e,t){if(t.subtreeFlags&9270)for(t=t.child;t!==null;)bv(t,e),t=t.sibling;else _0(t,!1)}function bv(e,t){var n=e.alternate;if(n===null)l0(e,!1);else switch(e.tag){case 3:if(E0=C0=!1,r0(),yv(t,e),!C0&&!T0){if((e=n0)!==null)for(var r=0;r<e.length;r+=3){n=e[r];var i=e[r+1];ib(n,e[r+2]),(n=n.ownerDocument.documentElement)!==null&&n.animate({opacity:[0,0],pointerEvents:[`none`,`none`]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition-group(`+i+`)`})}e=t.containerInfo,(e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement)!==null&&e.style.viewTransitionName===``&&(e.style.viewTransitionName=`none`,e.animate({opacity:[0,0],pointerEvents:[`none`,`none`]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition-group(root)`}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition`})),E0=!0}n0=null;break;case 5:yv(t,e);break;case 4:r=C0,C0=!1,yv(t,e),C0&&(T0=!0),C0=r;break;case 22:e.memoizedState===null&&(n.memoizedState===null?yv(t,e):l0(e,!1));break;case 30:r=C0,i=r0(),C0=!1,yv(t,e),C0&&(e.flags|=4);var a=e.memoizedProps,o=e.stateNode;t=sc(a,o),o=sc(n.memoizedProps,o);var s=lc(a.default,a.update);s===`none`?t=!1:(a=n.memoizedState,n.memoizedState=null,n=e.child,i0=0,t=g0(e,n,t,o,s,a,!0),i0!==(a===null?0:a.length)&&(e.flags|=32)),e.flags&4&&t?(y2(e,e.memoizedProps.onUpdate),n0=i):i!==null&&(i.push.apply(i,n0),n0=i),C0=e.flags&32?!0:r;break;default:yv(t,e)}}function xv(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)nv(e,t.alternate,t),t=t.sibling}function Sv(e,t){for(e=e.child;e!==null;){var n=e,r=t;switch(n.tag){case 0:case 11:case 14:case 15:l1(4,n,n.return),Sv(n,r);break;case 1:p1(n,n.return);var i=n.stateNode;typeof i.componentWillUnmount==`function`&&d1(n,n.return,i),Sv(n,r);break;case 27:r&2&&g8(n.stateNode,n.type,n.memoizedProps);case 5:p1(n,n.return),n.tag!==5&&n.tag!==27||g1(n),Sv(n,r);break;case 6:g1(n);break;case 26:p1(n,n.return),i=n.stateNode,n.memoizedState!==null||i===null||G||i.parentNode.removeChild(i),Sv(n,r);break;case 22:n.memoizedState===null&&Sv(n,r);break;case 30:p1(n,n.return),Sv(n,r);break;case 7:p1(n,n.return);default:Sv(n,r)}e=e.sibling}}function Cv(e,t,n){for(n=t.subtreeFlags&8772?n:n&-2,t=t.child;t!==null;){var r=t.alternate,i=e,a=t,o=a.flags,s=!!(n&1);switch(a.tag){case 0:case 11:case 15:Cv(i,a,n),c1(4,a);break;case 1:if(Cv(i,a,n),r=a,typeof(i=r.stateNode).componentDidMount==`function`)try{i.componentDidMount()}catch(e){Z(r,r.return,e)}if(r=a,(i=r.updateQueue)!==null){var c=r.stateNode;try{var l=i.shared.hiddenCallbacks;if(l!==null)for(i.shared.hiddenCallbacks=null,i=0;i<l.length;i++)ff(l[i],c)}catch(e){Z(r,r.return,e)}}s&&o&64&&u1(a),f1(a,a.return);break;case 27:n&2&&T1(a);case 5:a.tag!==5&&a.tag!==27||h1(a),Cv(i,a,n),s&&r===null&&o&4&&y1(a),f1(a,a.return);break;case 6:h1(a);break;case 26:c=a.stateNode,a.memoizedState!==null||c===null||v0||ux(b8(c.ownerDocument),a.type,c),Cv(i,a,n),s&&r===null&&o&4&&y1(a),f1(a,a.return);break;case 12:Cv(i,a,n);break;case 31:Cv(i,a,n),s&&o&4&&dv(i,a);break;case 13:Cv(i,a,n),s&&o&4&&fv(i,a);break;case 22:a.memoizedState===null&&Cv(i,a,n),f1(a,a.return);break;case 30:Cv(i,a,n),f1(a,a.return);break;case 7:f1(a,a.return);default:Cv(i,a,n)}t=t.sibling}}function wv(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&Cu(n))}function Tv(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),(t=t.memoizedState.cache)!==e&&(t.refCount++,e!=null&&Cu(e))}function Ev(e,t,n,r){var i=(n&335544064)===n;if(t.subtreeFlags&(i?10262:10256))for(t=t.child;t!==null;)ey(e,t,n,r),t=t.sibling;else i&&h0(t)}function ey(e,t,n,r){var i=(n&335544064)===n;i&&t.alternate===null&&t.return!==null&&t.return.alternate!==null&&m0(t);var a=t.flags;switch(t.tag){case 0:case 11:case 15:Ev(e,t,n,r),a&2048&&c1(9,t);break;case 1:Ev(e,t,n,r);break;case 3:Ev(e,t,n,r),i&&E0&&(e=e.containerInfo,(e=e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e).style.viewTransitionName===`root`&&(e.style.viewTransitionName=``),(e=e.ownerDocument.documentElement)!==null&&e.style.viewTransitionName===`none`&&(e.style.viewTransitionName=``)),a&2048&&(a=null,t.alternate!==null&&(a=t.alternate.memoizedState.cache),(t=t.memoizedState.cache)!==a&&(t.refCount++,a!=null&&Cu(a)));break;case 12:if(a&2048){Ev(e,t,n,r),a=t.stateNode;try{var o=t.memoizedProps,s=o.id,c=o.onPostCommit;typeof c==`function`&&c(s,t.alternate===null?`mount`:`update`,a.passiveEffectDuration,-0)}catch(e){Z(t,t.return,e)}}else Ev(e,t,n,r);break;case 31:case 13:Ev(e,t,n,r);break;case 23:break;case 22:o=t.stateNode,s=t.alternate,t.memoizedState===null?(i&&s!==null&&s.memoizedState!==null&&m0(t),o._visibility&2?Ev(e,t,n,r):(o._visibility|=2,ty(e,t,n,r,!!(t.subtreeFlags&10256)))):(i&&s!==null&&s.memoizedState===null&&m0(s),o._visibility&2?Ev(e,t,n,r):ny(e,t)),a&2048&&wv(s,t);break;case 24:Ev(e,t,n,r),a&2048&&Tv(t.alternate,t);break;case 30:i&&(a=t.alternate)!==null&&(s0(a.child,!0),s0(t.child,!0)),Ev(e,t,n,r);break;default:Ev(e,t,n,r)}}function ty(e,t,n,r,i){for(i&&=!!(t.subtreeFlags&10256),t=t.child;t!==null;){var a=e,o=t,s=n,c=r,l=o.flags;switch(o.tag){case 0:case 11:case 15:ty(a,o,s,c,i),c1(8,o);break;case 23:break;case 22:var u=o.stateNode;o.memoizedState===null?(u._visibility|=2,ty(a,o,s,c,i)):u._visibility&2?ty(a,o,s,c,i):ny(a,o),i&&l&2048&&wv(o.alternate,o);break;case 24:ty(a,o,s,c,i),i&&l&2048&&Tv(o.alternate,o);break;default:ty(a,o,s,c,i)}t=t.sibling}}function ny(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,r=t,i=r.flags;switch(r.tag){case 22:ny(n,r),i&2048&&wv(r.alternate,r);break;case 24:ny(n,r),i&2048&&Tv(r.alternate,r);break;default:ny(n,r)}t=t.sibling}}var ry=8192;function iy(e,t,n){if(e.subtreeFlags&ry)for(e=e.child;e!==null;)ay(e,t,n),e=e.sibling}function ay(e,t,n){switch(e.tag){case 26:iy(e,t,n),e.flags&ry&&(e.memoizedState===null?(e=e.stateNode,(t&335544128)===t&&mx(n,e)):hx(n,hv,e.memoizedState,e.memoizedProps));break;case 5:iy(e,t,n),e.flags&ry&&(e=e.stateNode,(t&335544128)===t&&mx(n,e));break;case 3:case 4:var r=hv;hv=b8(e.stateNode.containerInfo),iy(e,t,n),hv=r;break;case 22:e.memoizedState===null&&((r=e.alternate)!==null&&r.memoizedState!==null?(r=ry,ry=16777216,iy(e,t,n),ry=r):iy(e,t,n));break;case 30:if((e.flags&ry)!==0&&(r=e.memoizedProps.name)!=null&&r!==`auto`){var i=e.stateNode;i.paired=null,e0===null&&(e0=new Map),e0.set(r,i)}iy(e,t,n);break;default:iy(e,t,n)}}function oy(e){var t=e.alternate;if(t!==null&&(e=t.child)!==null){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function sy(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];S0=r,uy(r,e)}oy(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)cy(e),e=e.sibling}function cy(e){switch(e.tag){case 0:case 11:case 15:sy(e),e.flags&2048&&l1(9,e,e.return);break;case 3:case 12:sy(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,ly(e)):sy(e);break;default:sy(e)}}function ly(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];S0=r,uy(r,e)}oy(e)}for(e=e.child;e!==null;){switch((t=e).tag){case 0:case 11:case 15:l1(8,t,t.return),ly(t);break;case 22:(n=t.stateNode)._visibility&2&&(n._visibility&=-3,ly(t));break;default:ly(t)}e=e.sibling}}function uy(e,t){for(;S0!==null;){var n=S0;switch(n.tag){case 0:case 11:case 15:l1(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var r=n.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:Cu(n.memoizedState.cache)}if((r=n.child)!==null)r.return=n,S0=r;else for(n=e;S0!==null;){r=S0;var i=r.sibling,a=r.return;if(ov(r),r===n){S0=null;break}if(i!==null){i.return=a,S0=i;break}S0=a}}}var dy={getCacheForType:function(e){var t=hu(xu),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return hu(xu).controller.signal}},fy=typeof WeakMap==`function`?WeakMap:Map,K=0,q=null,J=null,Y=0,X=0,py=null,my=!1,hy=!1,gy=!1,_y=0,vy=0,yy=0,by=0,xy=0,Sy=0,Cy=0,wy=null,Ty=null,Ey=!1,e2=0,t2=0,n2=1/0,r2=null,i2=null,a2=0,o2=null,s2=null,c2=0,l2=0,u2=null,d2=null,f2=null,p2=null,m2=null,h2=0,g2=null;function _2(){return K&2&&Y!==0?Y&-Y:L.T===null?mn():h3()}function v2(){if(Sy===0){if(!(Y&536870912)||H){var e=Tt;!((Tt<<=1)&3932160)&&(Tt=262144),Sy=e}else Sy=536870912}return(e=yf.current)!==null&&(e.flags|=32),Sy}function y2(e,t){if(t!=null){var n=e.stateNode,r=n.ref;r===null&&(r=n.ref=db(sc(e.memoizedProps,n))),p2===null&&(p2=[]),p2.push(t.bind(null,r))}}function b2(e,t,n){(e===q&&(X===2||X===9)||e.cancelPendingCommit!==null)&&(e4(e,0),w2(e,Y,Sy,!1)),cn(e,n),K&2&&e===q||(e===q&&(!(K&2)&&(by|=n),vy===4&&w2(e,Y,Sy,!1)),c3(e))}function x2(e,t,n){if(K&6)throw Error(a(327));var r=!n&&!(t&127)&&(t&e.expiredLanes)===0||nn(e,t),i=r?function(e,t){var n=K;K|=2;var r=r4(),i=i4();q!==e||Y!==t?(r2=null,n2=ct()+500,e4(e,t)):hy=nn(e,t);e:do try{if(X!==0&&J!==null){t=J;var o=py;t:switch(X){case 1:X=0,py=null,d4(e,t,o,1);break;case 2:case 9:if(md(o)){X=0,py=null,u4(t);break}t=function(){X!==2&&X!==9||q!==e||(X=7),c3(e)},o.then(t,t);break e;case 3:X=7;break e;case 4:X=5;break e;case 7:md(o)?(X=0,py=null,u4(t)):(X=0,py=null,d4(e,t,o,7));break;case 5:var s=null;switch(J.tag){case 26:s=J.memoizedState;case 5:case 27:var c=J;if(s?fx(s):c.stateNode.complete){X=0,py=null;var l=c.sibling;if(l!==null)J=l;else{var u=c.return;u===null?J=null:(J=u,f4(u))}break t}}X=0,py=null,d4(e,t,o,5);break;case 6:X=0,py=null,d4(e,t,o,6);break;case 8:E2(),vy=6;break e;default:throw Error(a(462))}}c4();break}catch(t){t4(e,t)}while(1);return su=ou=null,L.H=r,L.A=i,K=n,J===null?(q=null,Y=0,mc(),vy):0}(e,t):o4(e,t,!0),o=r;do{if(i===0){hy&&!r&&w2(e,t,0,!1);break}if(n=e.current.alternate,o&&!C2(n))i=o4(e,t,!1),o=!1;else{if(i===2){if(o=t,e.errorRecoveryDisabledLanes&o)var s=0;else s=e.pendingLanes&-536870913,s=s===0?s&536870912?536870912:0:s;if(s!==0){t=s;e:{var c=e;i=wy;var l=c.current.memoizedState.isDehydrated;if(l&&(e4(c,s).flags|=256),(s=o4(c,s,!1))!==2&&s!==6){if(gy&&!l){c.errorRecoveryDisabledLanes|=o,by|=o,i=4;break e}o=Ty,Ty=i,o!==null&&(Ty===null?Ty=o:Ty.push.apply(Ty,o))}i=s}if(o=!1,i!==2)continue}}if(i===1){e4(e,0),w2(e,t,0,!0);break}e:{switch(r=e,o=i){case 0:case 1:throw Error(a(345));case 4:if((t&4194048)!==t&&(t&62914560)!==t)break;case 6:w2(r,t,Sy,!my);break e;case 2:Ty=null;break;case 3:case 5:break;default:throw Error(a(329))}if((t&62914560)===t&&(i=e2+300-ct(),10<i)){if(w2(r,t,Sy,!my),tn(r,0,!0)!==0)break e;c2=t,r.timeoutHandle=x6(S2.bind(null,r,n,Ty,r2,Ey,t,Sy,by,Cy,my,o,`Throttled`,-0,0),i);break e}S2(r,n,Ty,r2,Ey,t,Sy,by,Cy,my,o,null,-0,0)}break}}while(1);c3(e)}function S2(e,t,n,r,i,a,o,s,c,l,u,d,f,p){e.timeoutHandle=-1;var m=t.subtreeFlags,h=(a&335544064)===a;d=null,(h||m&8192||(m&16785408)==16785408)&&(d={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:ui},e0=null,ay(t,a,d),h&&(m=d,h=e.containerInfo,(h=(h.nodeType===9?h:h.ownerDocument).__reactViewTransition)!=null&&(m.count++,m.waitingForViewTransition=!0,m=vx.bind(m),h.finished.then(m,m))),m=(a&62914560)===a?e2-ct():(a&4194048)===a?t2-ct():0,(m=function(e,t){return e.stylesheets&&e.count===0&&xx(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var r=setTimeout(function(){if(e.stylesheets&&xx(e,e.stylesheets),e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}},6e4+t);0<e.imgBytes&&gx===0&&(gx=62500*function(){if(typeof performance.getEntriesByType==`function`){for(var e=0,t=0,n=performance.getEntriesByType(`resource`),r=0;r<n.length;r++){var i=n[r],a=i.transferSize,o=i.initiatorType,s=i.duration;if(a&&s&&f6(o)){for(o=0,s=i.responseEnd,r+=1;r<n.length;r++){var c=n[r],l=c.startTime;if(l>s)break;var u=c.transferSize,d=c.initiatorType;u&&f6(d)&&(c=c.responseEnd,o+=u*(c<s?1:(s-l)/(c-l)))}if(--r,t+=8*(a+o)/(i.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&typeof(e=navigator.connection.downlink)==`number`?e:5}());var i=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&xx(e,e.stylesheets),e.unsuspend)){var t=e.unsuspend;e.unsuspend=null,t()}},(e.imgBytes>gx?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(r),clearTimeout(i)}}:null}(d,m))!==null)?(c2=a,e.cancelPendingCommit=m(m4.bind(null,e,t,a,n,r,i,o,s,c,l,u,d,null,f,p)),w2(e,a,o,!l)):m4(e,t,a,n,r,i,o,s,c,l,u,d)}function C2(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue)!==null&&(n=n.stores)!==null)for(var r=0;r<n.length;r++){var i=n[r],a=i.getSnapshot;i=i.value;try{if(!is(a(),i))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function w2(e,t,n,r){t=rn(e,t),t&=~xy,t&=~by,e.suspendedLanes|=t,e.pingedLanes&=~t,r&&(e.warmLanes|=t),r=e.expirationTimes;for(var i=t;0<i;){var a=31-xt(i),o=1<<a;r[a]=-1,i&=~o}n!==0&&ln(e,n,t)}function T2(){return K&6?!0:(l3(0,!1),!1)}function E2(){if(J!==null){if(X===0)var e=J.return;else e=J,su=ou=null,bp(e),bd=null,xd=0,e=J;for(;e!==null;)s1(e.alternate,e),e=e.return;J=null}}function e4(e,t){var n=e.timeoutHandle;return n!==-1&&(e.timeoutHandle=-1,S6(n)),(n=e.cancelPendingCommit)!==null&&(e.cancelPendingCommit=null,n()),c2=0,E2(),q=e,J=n=wc(e.current,null),Y=t,X=0,py=null,my=!1,hy=nn(e,t),gy=!1,Cy=Sy=xy=by=yy=vy=0,Ty=wy=null,Ey=!1,_y=rn(e,t),mc(),n}function t4(e,t){U=null,L.H=ng,t===ud||t===fd?(t=vd(),X=3):t===dd?(t=vd(),X=4):X=t===bg?8:typeof t==`object`&&t&&typeof t.then==`function`?6:1,py=t,J===null&&(vy=1,mg(e,al(t,e.current)))}function n4(){var e=yf.current;return e===null?!0:(Y&4194048)===Y?bf===null:(Y&62914560)===Y||Y&536870912?e===bf:!1}function r4(){var e=L.H;return L.H=ng,e===null?ng:e}function i4(){var e=L.A;return L.A=dy,e}function a4(){vy=4,my||(Y&4194048)!==Y&&yf.current!==null||(hy=!0),!(yy&0x7ffffff)&&!(by&0x7ffffff)||q===null||w2(q,Y,Sy,!1)}function o4(e,t,n){var r=K;K|=2;var i=r4(),a=i4();(q!==e||Y!==t)&&(r2=null,e4(e,t)),t=!1;var o=vy;e:do try{if(X!==0&&J!==null){var s=J,c=py;switch(X){case 8:E2(),o=6;break e;case 3:case 2:case 9:case 6:yf.current===null&&(t=!0);var l=X;if(X=0,py=null,d4(e,s,c,l),n&&hy){o=0;break e}break;default:l=X,X=0,py=null,d4(e,s,c,l)}}s4(),o=vy;break}catch(t){t4(e,t)}while(1);return t&&e.shellSuspendCounter++,su=ou=null,K=r,L.H=i,L.A=a,J===null&&(q=null,Y=0,mc()),o}function s4(){for(;J!==null;)l4(J)}function c4(){for(;J!==null&&!ot();)l4(J)}function l4(e){var t=T_(e.alternate,e,_y);e.memoizedProps=e.pendingProps,t===null?f4(e):J=t}function u4(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=s_(n,t,t.pendingProps,t.type,void 0,Y);break;case 11:t=s_(n,t,t.pendingProps,t.type.render,t.ref,Y);break;case 5:bp(t);var r=t;r===bl&&(H?(eu(r),r.tag===5&&r.stateNode!=null&&(xl=r.stateNode)):(eu(r),H=!0));default:s1(n,t),t=J=Tc(t,_y),t=T_(n,t,_y)}e.memoizedProps=e.pendingProps,t===null?f4(e):J=t}function d4(e,t,n,r){su=ou=null,bp(t),bd=null,xd=0;var i=t.return;try{if(yg(e,i,t,n,Y)){vy=1,mg(e,al(n,e.current)),J=null;return}}catch(t){if(i!==null)throw J=i,t;vy=1,mg(e,al(n,e.current)),J=null;return}t.flags&32768?(H||r===1?e=!0:hy||Y&536870912?e=!1:(my=e=!0,(r===2||r===9||r===3||r===6)&&(r=yf.current)!==null&&r.tag===13&&(r.flags|=16384)),p4(t,e)):f4(t)}function f4(e){var t=e;do{if(t.flags&32768){p4(t,my);return}e=t.return;var n=a1(t.alternate,t,_y);if(n!==null){J=n;return}if((t=t.sibling)!==null){J=t;return}J=t=e}while(t!==null);vy===0&&(vy=5)}function p4(e,t){do{var n=o1(e.alternate,e);if(n!==null){n.flags&=32767,J=n;return}if((n=e.return)!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling)!==null){J=e;return}J=e=n}while(e!==null);vy=6,J=null}function m4(e,t,n,r,i,o,s,c,l,u,d,f){e.cancelPendingCommit=null;do x4();while(a2!==0);if(K&6)throw Error(a(327));if(t!==null){if(t===e.current)throw Error(a(177));e===q&&(J=q=null,Y=0),s2=t,o2=e,c2=n,u2=i,d2=r,function(e,t,n,r,i,a,o){var s=t.lanes|t.childLanes;if(l2=s,s|=pc,function(e,t,n,r,i,a){var o=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var s=e.entanglements,c=e.expirationTimes,l=e.hiddenUpdates;for(n=o&~n;0<n;){var u=31-xt(n),d=1<<u;s[u]=0,c[u]=-1;var f=l[u];if(f!==null)for(l[u]=null,u=0;u<f.length;u++){var p=f[u];p!==null&&(p.lane&=-536870913)}n&=~d}r!==0&&ln(e,r,0),a!==0&&i===0&&e.tag!==0&&(e.suspendedLanes|=a&~(o&~t))}(e,n,s,r,i,a),p2=null,(n&335544064)===n?(m2=function(e){var t=e.transitionTypes;return e.transitionTypes=null,t}(e),r=10262):(m2=null,r=10256),(t.subtreeFlags&r)!==0||(t.flags&r)!==0?(e.callbackNode=null,e.callbackPriority=0,function(e,t){return it(e,t)}(pt,function(){return S4(),null})):(e.callbackNode=null,e.callbackPriority=0),E1=!1,r=!!(t.flags&13878),t.subtreeFlags&13878||r){r=L.T,L.T=null,i=R.p,R.p=2,a=K,K|=4;try{ev(e,t,n)}finally{K=a,R.p=i,L.T=r}}a2=1,E1?f2=function(e,t,n,r,i,a,o,s,c){var l=t.nodeType===9?t:t.ownerDocument;try{var u=l.startViewTransition({update:function(){var t=l.defaultView,n=t.navigation&&t.navigation.transition,o=l.fonts.status;r();var s=[];if(o===`loaded`&&(cb(l),l.fonts.status===`loading`&&s.push(l.fonts.ready)),o=s.length,e!==null)for(var c=e.suspenseyImages,u=0,d=0;d<c.length;d++){var f=c[d];if(!f.complete){var p=f.getBoundingClientRect();if(0<p.bottom&&0<p.right&&p.top<t.innerHeight&&p.left<t.innerWidth){if((u+=px(f))>gx){s.length=o;break}f=new Promise(lb.bind(f)),s.push(f)}}}if(0<s.length)return t=Promise.race([Promise.all(s),new Promise(function(e){return setTimeout(e,500)})]).then(i,i),(n?Promise.allSettled([n.finished,t]):t).then(a,a);if(i(),n)return n.finished.then(a,a);a()},types:n});l.__reactViewTransition=u;var d=[];return u.ready.then(function(){for(var e=l.documentElement.getAnimations({subtree:!0}),t=0;t<e.length;t++){var n=e[t],r=n.effect,i=r.pseudoElement;if(i!=null&&i.startsWith(`::view-transition`)){d.push(n),n=r.getKeyframes();for(var a=i=void 0,s=!0,c=0;c<n.length;c++){var u=n[c],f=u.width;if(i===void 0)i=f;else if(i!==f){s=!1;break}if(f=u.height,a===void 0)a=f;else if(a!==f){s=!1;break}delete u.width,delete u.height,u.transform===`none`&&delete u.transform}s&&i!==void 0&&a!==void 0&&(r.setKeyframes(n),(s=getComputedStyle(r.target,r.pseudoElement)).width!==i||s.height!==a)&&(s=n[0],s.width=i,s.height=a,s=n[n.length-1],s.width=i,s.height=a,r.setKeyframes(n))}}o()},function(e){l.__reactViewTransition===u&&(l.__reactViewTransition=null);try{if(typeof e==`object`&&e)switch(e.name){case`InvalidStateError`:(e.message===`View transition was skipped because document visibility state is hidden.`||e.message===`Skipping view transition because document visibility state has become hidden.`||e.message===`Skipping view transition because viewport size changed.`||e.message===`Transition was aborted because of invalid state`)&&(e=null)}e!==null&&c(e)}finally{r(),i(),o()}}),u.finished.finally(function(){for(var e=0;e<d.length;e++)d[e].cancel();l.__reactViewTransition===u&&(l.__reactViewTransition=null),s()}),u}catch{return r(),i(),o(),null}}(o,e.containerInfo,m2,_4,v4,g4,y4,S4,h4,null,null):(_4(),v4(),y4())}(e,t,n,s,c,l,f)}}function h4(e){a2!==0&&(0,o2.onRecoverableError)(e,{componentStack:null})}function g4(){a2===3&&(a2=0,bv(s2,o2),a2=4)}function _4(){if(a2===1){a2=0;var e=o2,t=s2,n=c2,r=!!(t.flags&13878);if(t.subtreeFlags&13878||r){r=L.T,L.T=null;var i=R.p;R.p=2;var a=K;K|=4;try{w0=T0=!1,gv(t,e,n),n=m6;var o=us(e.containerInfo),s=n.focusedElem,c=n.selectionRange;if(o!==s&&s&&s.ownerDocument&&ls(s.ownerDocument.documentElement,s)){if(c!==null&&ds(s)){var l=c.start,u=c.end;if(u===void 0&&(u=l),`selectionStart`in s)s.selectionStart=l,s.selectionEnd=Math.min(u,s.value.length);else{var d=s.ownerDocument||document,f=d&&d.defaultView||window;if(f.getSelection){var p=f.getSelection(),m=s.textContent.length,h=Math.min(c.start,m),g=c.end===void 0?h:Math.min(c.end,m);!p.extend&&h>g&&(o=g,g=h,h=o);var _=cs(s,h),v=cs(s,g);if(_&&v&&(p.rangeCount!==1||p.anchorNode!==_.node||p.anchorOffset!==_.offset||p.focusNode!==v.node||p.focusOffset!==v.offset)){var y=d.createRange();y.setStart(_.node,_.offset),p.removeAllRanges(),h>g?(p.addRange(y),p.extend(v.node,v.offset)):(y.setEnd(v.node,v.offset),p.addRange(y))}}}}for(d=[],p=s;p=p.parentNode;)p.nodeType===1&&d.push({element:p,left:p.scrollLeft,top:p.scrollTop});for(typeof s.focus==`function`&&s.focus(),s=0;s<d.length;s++){var b=d[s];b.element.scrollLeft=b.left,b.element.scrollTop=b.top}}r5=!!p6,m6=p6=null}finally{K=a,R.p=i,L.T=r}}e.current=t,a2=2}}function v4(){if(a2===2){a2=0;var e=o2,t=s2,n=!!(t.flags&8772);if(t.subtreeFlags&8772||n){n=L.T,L.T=null;var r=R.p;R.p=2;var i=K;K|=4;try{nv(e,t.alternate,t)}finally{K=i,R.p=r,L.T=n}}a2=3}}function y4(){if(a2===4||a2===3){a2=0;var e=f2;f2=null,st();var t=o2,n=s2,r=c2,i=d2,a=(r&335544064)===r?10262:10256;if((n.subtreeFlags&a)!==0||(n.flags&a)!==0?a2=5:(a2=0,s2=o2=null,b4(t,t.pendingLanes)),(a=t.pendingLanes)===0&&(i2=null),pn(r),n=n.stateNode,yt&&typeof yt.onCommitFiberRoot==`function`)try{yt.onCommitFiberRoot(vt,n,void 0,(n.current.flags&128)==128)}catch{}if(i!==null){n=L.T,a=R.p,R.p=2,L.T=null;try{for(var o=t.onRecoverableError,s=0;s<i.length;s++){var c=i[s];o(c.value,{componentStack:c.stack})}}finally{L.T=n,R.p=a}}if(i=p2,o=m2,m2=null,i!==null&&(p2=null,o===null&&(o=[]),e!==null))for(c=0;c<i.length;c++)(n=(0,i[c])(o))!==void 0&&e.finished.finally(n);c2&3&&x4(),c3(t),a=t.pendingLanes,r&261930&&a&42?t===g2?h2++:(h2=0,g2=t):(h2=0,g2=null),l3(0,!1)}}function b4(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache)!=null&&(e.pooledCache=null,Cu(t))}function x4(){return f2!==null&&(f2.skipTransition(),f2=null),_4(),v4(),y4(),S4()}function S4(){if(a2!==5)return!1;var e=o2,t=l2;l2=0;var n=pn(c2),r=L.T,i=R.p;try{R.p=32>n?32:n,L.T=null,n=u2,u2=null;var o=o2,s=c2;if(a2=0,s2=o2=null,c2=0,K&6)throw Error(a(331));var c=K;if(K|=4,cy(o.current),ey(o,o.current,s,n),K=c,l3(0,!1),yt&&typeof yt.onPostCommitFiberRoot==`function`)try{yt.onPostCommitFiberRoot(vt,o)}catch{}return!0}finally{R.p=i,L.T=r,b4(e,t)}}function C4(e,t,n){t=al(n,t),t=gg(e.stateNode,t,2),(e=of(e,t,2))!==null&&(cn(e,2),c3(e))}function Z(e,t,n){if(e.tag===3)C4(e,e,n);else for(;t!==null;){if(t.tag===3){C4(t,e,n);break}if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError==`function`||typeof r.componentDidCatch==`function`&&(i2===null||!i2.has(r))){e=al(n,e),n=_g(2),(r=of(t,n,2))!==null&&(vg(n,r,t,e),cn(r,2),c3(r));break}}t=t.return}}function w4(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new fy;var i=new Set;r.set(t,i)}else(i=r.get(t))===void 0&&(i=new Set,r.set(t,i));i.has(n)||(gy=!0,i.add(n),e=T4.bind(null,e,t,n),t.then(e,e))}function T4(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,q===e&&(Y&n)===n&&(vy===4||vy===3&&(Y&62914560)===Y&&300>ct()-e2?K&2?xy|=n:e4(e,0):xy|=n,Cy===Y&&(Cy=0)),c3(e)}function E4(e,t){t===0&&(t=on()),(e=_c(e,t))!==null&&(cn(e,t),c3(e))}function e3(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),E4(e,n)}function t3(e,t){var n=0;switch(e.tag){case 31:case 13:var r=e.stateNode,i=e.memoizedState;i!==null&&(n=i.retryLane);break;case 19:r=e.stateNode;break;case 22:r=e.stateNode._retryCache;break;default:throw Error(a(314))}r!==null&&r.delete(t),E4(e,n)}var n3=null,r3=null,i3=!1,a3=!1,o3=!1,s3=0;function c3(e){e!==r3&&e.next===null&&(r3===null?n3=r3=e:r3=r3.next=e),a3=!0,i3||(i3=!0,T6(function(){K&6?it(dt,u3):d3()}))}function l3(e,t){if(!o3&&a3){o3=!0;do for(var n=!1,r=n3;r!==null;){if(!t){if(e!==0){var i=r.pendingLanes;if(i===0)var a=0;else{var o=r.suspendedLanes,s=r.pingedLanes;a=(1<<31-xt(42|e)+1)-1,a&=i&~(o&~s),a=a&0xc000095?a&0xc000095|1:a?a|2:0}a!==0&&(n=!0,m3(r,a))}else a=Y,!((a=tn(r,r===q?a:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1))&3)||nn(r,a)||(n=!0,m3(r,a))}r=r.next}while(n);o3=!1}}function u3(){d3()}function d3(){a3=i3=!1;var e=0;s3!==0&&function(){var e=window.event;return e&&e.type===`popstate`?e!==b6&&(b6=e,!0):(b6=null,!1)}()&&(e=s3);for(var t=ct(),n=null,r=n3;r!==null;){var i=r.next,a=f3(r,t);a===0?(r.next=null,n===null?n3=i:n.next=i,i===null&&(r3=n)):(n=r,(e!==0||a&3)&&(a3=!0)),r=i}a2!==0&&a2!==5||l3(e,!1),s3!==0&&(s3=0)}function f3(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,i=e.expirationTimes,a=e.pendingLanes&-62914561;0<a;){var o=31-xt(a),s=1<<o,c=i[o];c===-1?((s&n)===0||(s&r)!==0)&&(i[o]=an(s,t)):c<=t&&(e.expiredLanes|=s),a&=~s}if(t=q,n=Y,n=tn(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r=e.callbackNode,n===0||e===t&&(X===2||X===9)||e.cancelPendingCommit!==null)return r!==null&&r!==null&&at(r),e.callbackNode=null,e.callbackPriority=0;if(!(n&3)||nn(e,n)){if((t=n&-n)===e.callbackPriority)return t;switch(r!==null&&at(r),pn(n)){case 2:case 8:n=ft;break;case 32:n=pt;break;case 268435456:n=ht;break;default:n=pt}return r=p3.bind(null,e),n=it(n,r),e.callbackPriority=t,e.callbackNode=n,t}return r!==null&&r!==null&&at(r),e.callbackPriority=2,e.callbackNode=null,2}function p3(e,t){if(a2!==0&&a2!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(x4()&&e.callbackNode!==n)return null;var r=Y;return(r=tn(e,e===q?r:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1))===0?null:(x2(e,r,t),f3(e,ct()),e.callbackNode!=null&&e.callbackNode===n?p3.bind(null,e):null)}function m3(e,t){if(x4())return null;x2(e,t,!0)}function h3(){if(s3===0){var e=td;e===0&&(e=wt,!((wt<<=1)&261888)&&(wt=256)),s3=e}return s3}function g3(e){return e==null||typeof e==`symbol`||typeof e==`boolean`?null:typeof e==`function`?e:li(e)}for(var _3=0;_3<ic.length;_3++){var v3=ic[_3];ac(v3.toLowerCase(),`on`+(v3[0].toUpperCase()+v3.slice(1)))}ac(Cs,`onAnimationEnd`),ac(ws,`onAnimationIteration`),ac(Ts,`onAnimationStart`),ac(`dblclick`,`onDoubleClick`),ac(`focusin`,`onFocus`),ac(`focusout`,`onBlur`),ac(Es,`onTransitionRun`),ac(ec,`onTransitionStart`),ac(tc,`onTransitionCancel`),ac(nc,`onTransitionEnd`),lr(`onMouseEnter`,[`mouseout`,`mouseover`]),lr(`onMouseLeave`,[`mouseout`,`mouseover`]),lr(`onPointerEnter`,[`pointerout`,`pointerover`]),lr(`onPointerLeave`,[`pointerout`,`pointerover`]),cr(`onChange`,`change click focusin focusout input keydown keyup selectionchange`.split(` `)),cr(`onSelect`,`focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange`.split(` `)),cr(`onBeforeInput`,[`compositionend`,`keypress`,`textInput`,`paste`]),cr(`onCompositionEnd`,`compositionend focusout keydown keypress keyup mousedown`.split(` `)),cr(`onCompositionStart`,`compositionstart focusout keydown keypress keyup mousedown`.split(` `)),cr(`onCompositionUpdate`,`compositionupdate focusout keydown keypress keyup mousedown`.split(` `));var y3=`abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting`.split(` `),b3=new Set(`beforetoggle cancel close invalid load scroll scrollend toggle`.split(` `).concat(y3));function x3(e,t){t=!!(t&4);for(var n=0;n<e.length;n++){var r=e[n],i=r.event;r=r.listeners;e:{var a=void 0;if(t)for(var o=r.length-1;0<=o;o--){var s=r[o],c=s.instance,l=s.currentTarget;if(s=s.listener,c!==a&&i.isPropagationStopped())break e;a=s,i.currentTarget=l;try{a(i)}catch(e){uc(e)}i.currentTarget=null,a=c}else for(o=0;o<r.length;o++){if(s=r[o],c=s.instance,l=s.currentTarget,s=s.listener,c!==a&&i.isPropagationStopped())break e;a=s,i.currentTarget=l;try{a(i)}catch(e){uc(e)}i.currentTarget=null,a=c}}}}function Q(e,t){var n=t[bn];n===void 0&&(n=t[bn]=new Set);var r=e+`__bubble`;n.has(r)||(T3(t,e,2,!1),n.add(r))}function S3(e,t,n){var r=0;t&&(r|=4),T3(n,e,r,t)}var C3=`_reactListening`+Math.random().toString(36).slice(2);function w3(e){if(!e[C3]){e[C3]=!0,or.forEach(function(t){t!==`selectionchange`&&(b3.has(t)||S3(t,!1,e),S3(t,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[C3]||(t[C3]=!0,S3(`selectionchange`,!1,t))}}function T3(e,t,n,r){switch(u5(t)){case 2:var i=i5;break;case 8:i=a5;break;default:i=o5}n=i.bind(null,t,n,e),i=void 0,!bi||t!==`touchstart`&&t!==`touchmove`&&t!==`wheel`||(i=!0),r?i===void 0?e.addEventListener(t,n,!0):e.addEventListener(t,n,{capture:!0,passive:i}):i===void 0?e.addEventListener(t,n,!1):e.addEventListener(t,n,{passive:i})}function E3(e,t,n,r,i){var a=r;if(!(t&1)&&!(t&2)&&r!==null)e:for(;;){if(r===null)return;var o=r.tag;if(o===3||o===4){var c=r.stateNode.containerInfo;if(c===i)break;if(o===4)for(o=r.return;o!==null;){var l=o.tag;if((l===3||l===4)&&o.stateNode.containerInfo===i)return;o=o.return}for(;c!==null;){if((o=er(c))===null)return;if((l=o.tag)===5||l===6||l===26||l===27){r=a=o;continue e}c=c.parentNode}}r=r.return}_i(function(){var r=a,i=fi(n),o=[];e:{var c=rc.get(e);if(c!==void 0){var l=ia,u=e;switch(e){case`keypress`:if(Ei(n)===0)break e;case`keydown`:case`keyup`:l=Sa;break;case`focusin`:u=`focus`,l=pa;break;case`focusout`:u=`blur`,l=pa;break;case`beforeblur`:case`afterblur`:l=pa;break;case`click`:if(n.button===2)break e;case`auxclick`:case`dblclick`:case`mousedown`:case`mousemove`:case`mouseup`:case`mouseout`:case`mouseover`:case`contextmenu`:l=da;break;case`drag`:case`dragend`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`dragstart`:case`drop`:l=fa;break;case`touchcancel`:case`touchend`:case`touchmove`:case`touchstart`:l=Ta;break;case Cs:case ws:case Ts:l=ma;break;case nc:l=Ea;break;case`scroll`:case`scrollend`:l=oa;break;case`wheel`:l=eo;break;case`copy`:case`cut`:case`paste`:l=ha;break;case`gotpointercapture`:case`lostpointercapture`:case`pointercancel`:case`pointerdown`:case`pointermove`:case`pointerout`:case`pointerover`:case`pointerup`:l=Ca;break;case`submit`:l=wa;break;case`toggle`:case`beforetoggle`:l=to}var d=!!(t&4),f=!d&&(e===`scroll`||e===`scrollend`),p=d?c===null?null:c+`Capture`:c;d=[];for(var m=r,h;m!==null;){var g=m;if(h=g.stateNode,(g=g.tag)!==5&&g!==26&&g!==27||h===null||p===null||(g=vi(m,p))!=null&&d.push(e6(m,g,h)),f)break;m=m.return}0<d.length&&(c=new l(c,u,null,n,i),o.push({event:c,listeners:d}))}}if(!(t&7)){e:{if(l=e===`mouseover`||e===`pointerover`,c=e===`mouseout`||e===`pointerout`,l&&n!==di&&(u=n.relatedTarget||n.fromElement)&&(er(u)||u[yn]))break e;(c||l)&&(u=i.window===i?i:(l=i.ownerDocument)?l.defaultView||l.parentWindow:window,c?(l=n.relatedTarget||n.toElement,c=r,(l=l?er(l):null)!==null&&(f=s(l),d=l.tag,l!==f||d!==5&&d!==27&&d!==6)&&(l=null)):(c=null,l=r),c!==l&&(d=da,g=`onMouseLeave`,p=`onMouseEnter`,m=`mouse`,(e===`pointerout`||e===`pointerover`)&&(d=Ca,g=`onPointerLeave`,p=`onPointerEnter`,m=`pointer`),f=c==null?u:nr(c),h=l==null?u:nr(l),u=new d(g,m+`leave`,c,n,i),u.target=f,u.relatedTarget=h,g=null,er(i)===r&&(d=new d(p,m+`enter`,l,n,i),d.target=h,d.relatedTarget=f,g=d),f=g,d=c&&l?C(c,l,n6):null,c!==null&&r6(o,u,c,d,!1),l!==null&&f!==null&&r6(o,f,l,d,!0)))}e:{if(c=r?nr(r):window,(l=c.nodeName&&c.nodeName.toLowerCase())===`select`||l===`input`&&c.type===`file`)var _=bo;else if(mo(c)){if(xo)_=rs;else{_=ts;var v=es}}else!(l=c.nodeName)||l.toLowerCase()!==`input`||c.type!==`checkbox`&&c.type!==`radio`?r&&oi(r.elementType)&&(_=bo):_=ns;if(_&&=_(e,r)){ho(o,_,n,i);break e}v&&v(e,c,r)}switch(v=r?nr(r):window,e){case`focusin`:(mo(v)||v.contentEditable===`true`)&&(ps=v,ms=r,hs=null);break;case`focusout`:hs=ms=ps=null;break;case`mousedown`:gs=!0;break;case`contextmenu`:case`mouseup`:case`dragend`:gs=!1,_s(o,n,i);break;case`selectionchange`:if(fs)break;case`keydown`:case`keyup`:_s(o,n,i)}var y;if(ro)e:{switch(e){case`compositionstart`:var b=`onCompositionStart`;break e;case`compositionend`:b=`onCompositionEnd`;break e;case`compositionupdate`:b=`onCompositionUpdate`;break e}b=void 0}else fo?lo(e,n)&&(b=`onCompositionEnd`):e===`keydown`&&n.keyCode===229&&(b=`onCompositionStart`);b&&(oo&&n.locale!==`ko`&&(fo||b!==`onCompositionStart`?b===`onCompositionEnd`&&fo&&(y=Ti()):(Si=i,Ci=`value`in Si?Si.value:Si.textContent,fo=!0)),v=t6(r,b),0<v.length&&(b=new ga(b,e,null,n,i),o.push({event:b,listeners:v}),(y||(y=uo(n))!==null)&&(b.data=y))),(y=ao?function(e,t){switch(e){case`compositionend`:return uo(t);case`keypress`:return t.which===32?(co=!0,so):null;case`textInput`:return(e=t.data)===so&&co?null:e;default:return null}}(e,n):function(e,t){if(fo)return e===`compositionend`||!ro&&lo(e,t)?(e=Ti(),wi=Ci=Si=null,fo=!1,e):null;switch(e){case`paste`:return null;case`keypress`:if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case`compositionend`:return oo&&t.locale!==`ko`?null:t.data;default:return null}}(e,n))&&(b=t6(r,`onBeforeInput`),0<b.length&&(v=new ga(`onBeforeInput`,`beforeinput`,null,n,i),o.push({event:v,listeners:b}),v.data=y)),function(e,t,n,r,i){if(t===`submit`&&n&&n.stateNode===i){var a=g3((i[vn]||null).action),o=r.submitter;o&&(t=(t=o[vn]||null)?g3(t.formAction):o.getAttribute(`formAction`))!==null&&(a=t,o=null);var s=new ia(`action`,`action`,null,r,i);e.push({event:s,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(s3!==0){var e=new FormData(i,o);hh(n,{pending:!0,data:e,method:i.method,action:a},null,e)}}else typeof a==`function`&&(s.preventDefault(),e=new FormData(i,o),hh(n,{pending:!0,data:e,method:i.method,action:a},a,e))},currentTarget:i}]})}}(o,e,r,n,i)}x3(o,t)})}function e6(e,t,n){return{instance:e,listener:t,currentTarget:n}}function t6(e,t){for(var n=t+`Capture`,r=[];e!==null;){var i=e,a=i.stateNode;if((i=i.tag)!==5&&i!==26&&i!==27||a===null||((i=vi(e,n))!=null&&r.unshift(e6(e,i,a)),(i=vi(e,t))!=null&&r.push(e6(e,i,a))),e.tag===3)return r;e=e.return}return[]}function n6(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function r6(e,t,n,r,i){for(var a=t._reactName,o=[];n!==null&&n!==r;){var s=n,c=s.alternate,l=s.stateNode;if(s=s.tag,c!==null&&c===r)break;s!==5&&s!==26&&s!==27||l===null||(c=l,i?(l=vi(n,a))!=null&&o.unshift(e6(n,l,c)):i||(l=vi(n,a))!=null&&o.push(e6(n,l,c))),n=n.return}o.length!==0&&e.push({event:t,listeners:o})}var i6=/\r\n?/g,a6=/\u0000|\uFFFD/g;function o6(e){return(typeof e==`string`?e:``+e).replace(i6,`
`).replace(a6,``)}function s6(e,t){return t=o6(t),o6(e)===t}function $(e,t,n,r,i,o){switch(n){case`children`:if(typeof r==`string`)t===`body`||t===`textarea`&&r===``||ni(e,r);else if(typeof r==`number`||typeof r==`bigint`)t!==`body`&&ni(e,``+r);else return;break;case`className`:hr(e,`class`,r);break;case`tabIndex`:hr(e,`tabindex`,r);break;case`dir`:case`role`:case`viewBox`:case`width`:case`height`:hr(e,n,r);break;case`style`:ai(e,r,o);return;case`data`:if(t!==`object`){hr(e,`data`,r);break}case`src`:case`href`:if(r===``&&(t!==`a`||n!==`href`)||r==null||typeof r==`function`||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=li(r),e.setAttribute(n,r);break;case`action`:case`formAction`:if(typeof r==`function`){e.setAttribute(n,`javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')`);break}if(typeof o==`function`&&(n===`formAction`?(t!==`input`&&$(e,t,`name`,i.name,i,null),$(e,t,`formEncType`,i.formEncType,i,null),$(e,t,`formMethod`,i.formMethod,i,null),$(e,t,`formTarget`,i.formTarget,i,null)):($(e,t,`encType`,i.encType,i,null),$(e,t,`method`,i.method,i,null),$(e,t,`target`,i.target,i,null))),r==null||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=li(r),e.setAttribute(n,r);break;case`onClick`:r!=null&&(e.onclick=ui);return;case`onScroll`:r!=null&&Q(`scroll`,e);return;case`onScrollEnd`:r!=null&&Q(`scrollend`,e);return;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(a(61));if((n=r.__html)!=null){if(i.children!=null)throw Error(a(60));o?.__html!==n&&(e.innerHTML=n)}}break;case`multiple`:e.multiple=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`muted`:e.muted=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`defaultValue`:case`defaultChecked`:case`innerHTML`:case`ref`:case`autoFocus`:break;case`xlinkHref`:if(r==null||typeof r==`function`||typeof r==`boolean`||typeof r==`symbol`){e.removeAttribute(`xlink:href`);break}n=li(r),e.setAttributeNS(`http://www.w3.org/1999/xlink`,`xlink:href`,n);break;case`contentEditable`:case`spellCheck`:case`draggable`:case`value`:case`autoReverse`:case`externalResourcesRequired`:case`focusable`:case`preserveAlpha`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,r):e.removeAttribute(n);break;case`inert`:case`allowFullScreen`:case`async`:case`autoPlay`:case`controls`:case`credentialless`:case`default`:case`defer`:case`disabled`:case`disablePictureInPicture`:case`disableRemotePlayback`:case`formNoValidate`:case`hidden`:case`loop`:case`noModule`:case`noValidate`:case`open`:case`playsInline`:case`readOnly`:case`required`:case`reversed`:case`scoped`:case`seamless`:case`itemScope`:r&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,``):e.removeAttribute(n);break;case`capture`:case`download`:!0===r?e.setAttribute(n,``):!1!==r&&r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,r):e.removeAttribute(n);break;case`cols`:case`rows`:case`size`:case`span`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`&&!isNaN(r)&&1<=r?e.setAttribute(n,r):e.removeAttribute(n);break;case`rowSpan`:case`start`:r==null||typeof r==`function`||typeof r==`symbol`||isNaN(r)?e.removeAttribute(n):e.setAttribute(n,r);break;case`popover`:Q(`beforetoggle`,e),Q(`toggle`,e),mr(e,`popover`,r);break;case`xlinkActuate`:gr(e,`http://www.w3.org/1999/xlink`,`xlink:actuate`,r);break;case`xlinkArcrole`:gr(e,`http://www.w3.org/1999/xlink`,`xlink:arcrole`,r);break;case`xlinkRole`:gr(e,`http://www.w3.org/1999/xlink`,`xlink:role`,r);break;case`xlinkShow`:gr(e,`http://www.w3.org/1999/xlink`,`xlink:show`,r);break;case`xlinkTitle`:gr(e,`http://www.w3.org/1999/xlink`,`xlink:title`,r);break;case`xlinkType`:gr(e,`http://www.w3.org/1999/xlink`,`xlink:type`,r);break;case`xmlBase`:gr(e,`http://www.w3.org/XML/1998/namespace`,`xml:base`,r);break;case`xmlLang`:gr(e,`http://www.w3.org/XML/1998/namespace`,`xml:lang`,r);break;case`xmlSpace`:gr(e,`http://www.w3.org/XML/1998/namespace`,`xml:space`,r);break;case`is`:mr(e,`is`,r);break;case`innerText`:case`textContent`:return;default:if(!(2<n.length)||n[0]!==`o`&&n[0]!==`O`||n[1]!==`n`&&n[1]!==`N`)n=si.get(n)||n,mr(e,n,r);else return}V=!0}function c6(e,t,n,r,i,o){switch(n){case`style`:ai(e,r,o);return;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(a(61));if((n=r.__html)!=null){if(i.children!=null)throw Error(a(60));o?.__html!==n&&(e.innerHTML=n)}}break;case`children`:if(typeof r==`string`)ni(e,r);else if(typeof r==`number`||typeof r==`bigint`)ni(e,``+r);else return;break;case`onScroll`:r!=null&&Q(`scroll`,e);return;case`onScrollEnd`:r!=null&&Q(`scrollend`,e);return;case`onClick`:r!=null&&(e.onclick=ui);return;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`innerHTML`:case`ref`:case`innerText`:case`textContent`:return;default:if(!sr.hasOwnProperty(n))e:{if(n[0]===`o`&&n[1]===`n`&&(i=n.endsWith(`Capture`),o=n.slice(2,i?n.length-7:void 0),t=e[vn]||null,typeof(t=t==null?null:t[n])==`function`&&e.removeEventListener(o,t,i),typeof r==`function`)){typeof t!=`function`&&t!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(o,r,i);break e}V=!0,n in e?e[n]=r:!0===r?e.setAttribute(n,``):mr(e,n,r)}return}V=!0}function l6(e,t,n){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`img`:Q(`error`,e),Q(`load`,e);var r=!1,i=!1,o;for(o in n)if(n.hasOwnProperty(o)){var s=n[o];if(s!=null)switch(o){case`src`:r=!0;break;case`srcSet`:i=!0;break;case`children`:case`dangerouslySetInnerHTML`:throw Error(a(137,t));default:$(e,t,o,s,n,null)}}i&&$(e,t,`srcSet`,n.srcSet,n,null),r&&$(e,t,`src`,n.src,n,null);return;case`input`:Q(`invalid`,e);var c=o=s=i=null,l=null,u=null;for(r in n)if(n.hasOwnProperty(r)){var d=n[r];if(d!=null)switch(r){case`name`:i=d;break;case`type`:s=d;break;case`checked`:l=d;break;case`defaultChecked`:u=d;break;case`value`:o=d;break;case`defaultValue`:c=d;break;case`children`:case`dangerouslySetInnerHTML`:if(d!=null)throw Error(a(137,t));break;default:$(e,t,r,d,n,null)}}wr(e,o,c,l,u,s,i,!1);return;case`select`:for(i in Q(`invalid`,e),r=s=o=null,n)if(n.hasOwnProperty(i)&&(c=n[i])!=null)switch(i){case`value`:o=c;break;case`defaultValue`:s=c;break;case`multiple`:r=c;default:$(e,t,i,c,n,null)}t=o,n=s,e.multiple=!!r,t==null?n!=null&&Er(e,!!r,n,!0):Er(e,!!r,t,!1);return;case`textarea`:for(s in Q(`invalid`,e),o=i=r=null,n)if(n.hasOwnProperty(s)&&(c=n[s])!=null)switch(s){case`value`:r=c;break;case`defaultValue`:i=c;break;case`children`:o=c;break;case`dangerouslySetInnerHTML`:if(c!=null)throw Error(a(91));break;default:$(e,t,s,c,n,null)}ti(e,r,i,o);return;case`option`:for(l in n)n.hasOwnProperty(l)&&(r=n[l])!=null&&(l===`selected`?e.selected=r&&typeof r!=`function`&&typeof r!=`symbol`:$(e,t,l,r,n,null));return;case`dialog`:Q(`beforetoggle`,e),Q(`toggle`,e),Q(`cancel`,e),Q(`close`,e);break;case`iframe`:case`object`:Q(`load`,e);break;case`video`:case`audio`:for(r=0;r<y3.length;r++)Q(y3[r],e);break;case`image`:Q(`error`,e),Q(`load`,e);break;case`details`:Q(`toggle`,e);break;case`embed`:case`source`:case`link`:Q(`error`,e),Q(`load`,e);case`area`:case`base`:case`br`:case`col`:case`hr`:case`keygen`:case`meta`:case`param`:case`track`:case`wbr`:case`menuitem`:for(u in n)if(n.hasOwnProperty(u)&&(r=n[u])!=null)switch(u){case`children`:case`dangerouslySetInnerHTML`:throw Error(a(137,t));default:$(e,t,u,r,n,null)}return;default:if(oi(t)){for(d in n)n.hasOwnProperty(d)&&(r=n[d])!==void 0&&c6(e,t,d,r,n,void 0);return}}for(c in n)n.hasOwnProperty(c)&&(r=n[c])!=null&&$(e,t,c,r,n,null)}var u6={};function d6(e,t,n,r){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`input`:var i=null,o=null,s=null,c=null,l=null,u=null,d=null;for(m in n){var f=n[m];if(n.hasOwnProperty(m)&&f!=null)switch(m){case`checked`:case`value`:break;case`defaultValue`:l=f;default:r.hasOwnProperty(m)||$(e,t,m,null,r,f)}}for(var p in r){var m=r[p];if(f=n[p],r.hasOwnProperty(p)&&(m!=null||f!=null))switch(p){case`type`:m!==f&&(V=!0),o=m;break;case`name`:m!==f&&(V=!0),i=m;break;case`checked`:m!==f&&(V=!0),u=m;break;case`defaultChecked`:m!==f&&(V=!0),d=m;break;case`value`:m!==f&&(V=!0),s=m;break;case`defaultValue`:m!==f&&(V=!0),c=m;break;case`children`:case`dangerouslySetInnerHTML`:if(m!=null)throw Error(a(137,t));break;default:m!==f&&$(e,t,p,m,r,f)}}Cr(e,s,c,l,u,d,o,i);return;case`select`:for(o in m=s=c=p=null,n)if(l=n[o],n.hasOwnProperty(o)&&l!=null)switch(o){case`value`:break;case`multiple`:m=l;default:r.hasOwnProperty(o)||$(e,t,o,null,r,l)}for(i in r)if(o=r[i],l=n[i],r.hasOwnProperty(i)&&(o!=null||l!=null))switch(i){case`value`:o!==l&&(V=!0),p=o;break;case`defaultValue`:o!==l&&(V=!0),c=o;break;case`multiple`:o!==l&&(V=!0),s=o;default:o!==l&&$(e,t,i,o,r,l)}t=c,n=s,r=m,p==null?!!r!=!!n&&(t==null?Er(e,!!n,n?[]:``,!1):Er(e,!!n,t,!0)):Er(e,!!n,p,!1);return;case`textarea`:for(c in m=p=null,n)if(i=n[c],n.hasOwnProperty(c)&&i!=null&&!r.hasOwnProperty(c))switch(c){case`value`:case`children`:break;default:$(e,t,c,null,r,i)}for(s in r)if(i=r[s],o=n[s],r.hasOwnProperty(s)&&(i!=null||o!=null))switch(s){case`value`:i!==o&&(V=!0),p=i;break;case`defaultValue`:i!==o&&(V=!0),m=i;break;case`children`:break;case`dangerouslySetInnerHTML`:if(i!=null)throw Error(a(91));break;default:i!==o&&$(e,t,s,i,r,o)}ei(e,p,m);return;case`option`:for(var h in n)p=n[h],n.hasOwnProperty(h)&&p!=null&&!r.hasOwnProperty(h)&&(h===`selected`?e.selected=!1:$(e,t,h,null,r,p));for(l in r)p=r[l],m=n[l],r.hasOwnProperty(l)&&p!==m&&(p!=null||m!=null)&&(l===`selected`?(p!==m&&(V=!0),e.selected=p&&typeof p!=`function`&&typeof p!=`symbol`):$(e,t,l,p,r,m));return;case`img`:case`link`:case`area`:case`base`:case`br`:case`col`:case`embed`:case`hr`:case`keygen`:case`meta`:case`param`:case`source`:case`track`:case`wbr`:case`menuitem`:for(var g in n)p=n[g],n.hasOwnProperty(g)&&p!=null&&!r.hasOwnProperty(g)&&$(e,t,g,null,r,p);for(u in r)if(p=r[u],m=n[u],r.hasOwnProperty(u)&&p!==m&&(p!=null||m!=null))switch(u){case`children`:case`dangerouslySetInnerHTML`:if(p!=null)throw Error(a(137,t));break;default:$(e,t,u,p,r,m)}return;default:if(oi(t)){for(var _ in n)p=n[_],n.hasOwnProperty(_)&&p!==void 0&&!r.hasOwnProperty(_)&&c6(e,t,_,void 0,r,p);for(d in r)p=r[d],m=n[d],!r.hasOwnProperty(d)||p===m||p===void 0&&m===void 0||c6(e,t,d,p,r,m);return}}for(var v in n)p=n[v],n.hasOwnProperty(v)&&p!=null&&!r.hasOwnProperty(v)&&$(e,t,v,null,r,p);for(f in r)p=r[f],m=n[f],!r.hasOwnProperty(f)||p===m||p==null&&m==null||$(e,t,f,p,r,m)}function f6(e){switch(e){case`css`:case`script`:case`font`:case`img`:case`image`:case`input`:case`link`:return!0;default:return!1}}var p6=null,m6=null;function h6(e){return e.nodeType===9?e:e.ownerDocument}function g6(e){switch(e){case`http://www.w3.org/2000/svg`:return 1;case`http://www.w3.org/1998/Math/MathML`:return 2;default:return 0}}function _6(e,t){if(e===0)switch(t){case`svg`:return 1;case`math`:return 2;default:return 0}return e===1&&t===`foreignObject`?0:e}function v6(e,t,n,r){return n=h6(n).createElement(e),n[_n]=r,n[vn]=t,l6(n,e,t),ir(n),n}function y6(e,t){return e===`textarea`||e===`noscript`||typeof t.children==`string`||typeof t.children==`number`||typeof t.children==`bigint`||typeof t.dangerouslySetInnerHTML==`object`&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var b6=null,x6=typeof setTimeout==`function`?setTimeout:void 0,S6=typeof clearTimeout==`function`?clearTimeout:void 0,C6=typeof Promise==`function`?Promise:void 0,w6=typeof requestAnimationFrame==`function`?requestAnimationFrame:x6,T6=typeof queueMicrotask==`function`?queueMicrotask:C6===void 0?x6:function(e){return C6.resolve(null).then(e).catch(E6)};function E6(e){setTimeout(function(){throw e})}function eb(e){return e===`head`}function tb(e,t){var n=t,r=0;do{var i=n.nextSibling;if(e.removeChild(n),i&&i.nodeType===8){if((n=i.data)===`/$`||n===`/&`){if(r===0){e.removeChild(i),t7(t);return}r--}else if(n===`$`||n===`$?`||n===`$~`||n===`$!`||n===`&`)r++;else if(n===`html`)_8(e.ownerDocument.documentElement);else if(n===`head`){n=e.ownerDocument.head,_8(n);for(var a=n.firstChild;a;){var o=a.nextSibling,s=a.nodeName;a[wn]||s===`SCRIPT`||s===`STYLE`||s===`LINK`&&a.rel.toLowerCase()===`stylesheet`||n.removeChild(a),a=o}}else n===`body`&&_8(e.ownerDocument.body)}n=i}while(n);t7(t)}function nb(e,t){var n=e;e=0;do{var r=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display=`none`):(n.style.display=n._stashedDisplay||``,n.getAttribute(`style`)===``&&n.removeAttribute(`style`)):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=``):n.nodeValue=n._stashedText||``),r&&r.nodeType===8){if((n=r.data)===`/$`){if(e===0)break;e--}else n!==`$`&&n!==`$?`&&n!==`$~`&&n!==`$!`||e++}n=r}while(n)}function rb(e,t,n){if(t=CSS.escape(t)===t?t:`r-`+btoa(t).replace(/=/g,``),e.style.viewTransitionName=t,n!=null&&(e.style.viewTransitionClass=n),(n=getComputedStyle(e)).display===`inline`){if((t=e.getClientRects()).length===1)var r=1;else for(var i=r=0;i<t.length;i++){var a=t[i];0<a.width&&0<a.height&&r++}r===1&&(e=e.style,e.display=t.length===1?`inline-block`:`block`,e.marginTop=`-`+n.paddingTop,e.marginBottom=`-`+n.paddingBottom)}}function ib(e,t){e=e.style,t=t.style;var n=t==null?null:t.hasOwnProperty(`viewTransitionName`)?t.viewTransitionName:t.hasOwnProperty(`view-transition-name`)?t[`view-transition-name`]:null;e.viewTransitionName=n==null||typeof n==`boolean`?``:(``+n).trim(),n=t==null?null:t.hasOwnProperty(`viewTransitionClass`)?t.viewTransitionClass:t.hasOwnProperty(`view-transition-class`)?t[`view-transition-class`]:null,e.viewTransitionClass=n==null||typeof n==`boolean`?``:(``+n).trim(),e.display===`inline-block`&&(t==null?e.display=e.margin=``:(n=t.display,e.display=n==null||typeof n==`boolean`?``:n,(n=t.margin)==null?(n=t.hasOwnProperty(`marginTop`)?t.marginTop:t[`margin-top`],e.marginTop=n==null||typeof n==`boolean`?``:n,t=t.hasOwnProperty(`marginBottom`)?t.marginBottom:t[`margin-bottom`],e.marginBottom=t==null||typeof t==`boolean`?``:t):e.margin=n))}function ab(e,t,n){return n=n.ownerDocument.defaultView,{rect:e,abs:t.position===`absolute`||t.position===`fixed`,clip:t.clipPath!==`none`||t.overflow!==`visible`||t.filter!==`none`||t.mask!==`none`||t.mask!==`none`||t.borderRadius!==`0px`,view:0<=e.bottom&&0<=e.right&&e.top<=n.innerHeight&&e.left<=n.innerWidth}}function ob(e){return ab(e.getBoundingClientRect(),getComputedStyle(e),e)}function sb(e){var t=e.getBoundingClientRect();t=new DOMRect(t.x+2e4,t.y+2e4,t.width,t.height);var n=getComputedStyle(e);return ab(t,n,e)}function cb(e){return e.documentElement.clientHeight}function lb(e){this.addEventListener(`load`,e),this.addEventListener(`error`,e)}function ub(e,t){this._scope=document.documentElement,this._selector=`::view-transition-`+e+`(`+t+`)`}function db(e){return{name:e,group:new ub(`group`,e),imagePair:new ub(`image-pair`,e),old:new ub(`old`,e),new:new ub(`new`,e)}}function fb(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}function pb(e,t,n,r){return _(e).addEventListener(t,n,r),!1}function mb(e,t,n,r){return _(e).removeEventListener(t,n,r),!1}function hb(e){return e!=null&&typeof e!=`boolean`&&(!0===e.once||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function gb(e){return e==null?`c=0`:typeof e==`boolean`?`c=`+(e?`1`:`0`):`c=`+(e.capture?`1`:`0`)}function _b(e,t,n,r){if(e.length===0)return-1;r=gb(r);for(var i=0;i<e.length;i++){var a=e[i];if(a.type===t&&a.listener===n&&gb(a.optionsOrUseCapture)===r)return i}return-1}function vb(e,t){return e.tag!==6&&(e=_(e),function(e,t){function n(){r=!0}if(e.ownerDocument.activeElement===e)return!0;var r=!1;try{e.ownerDocument.addEventListener(`focus`,n,!0),(e.focus||HTMLElement.prototype.focus).call(e,t)}finally{e.ownerDocument.removeEventListener(`focus`,n,!0)}return r}(e,t))}function yb(e,t){return t.push(e),!1}function bb(e,t){return e.tag===6?!1:(e=_(e))===t||e.contains(t)?(t.blur(),!0):!1}function xb(e,t){return e.tag===6||(e=_(e),t.observe(e)),!1}ub.prototype.animate=function(e,t){return t=typeof t==`number`?{duration:t}:w({},t),t.pseudoElement=this._selector,this._scope.animate(e,t)},ub.prototype.getAnimations=function(){for(var e=this._scope,t=this._selector,n=e.getAnimations({subtree:!0}),r=[],i=0;i<n.length;i++){var a=n[i].effect;a!==null&&a.target===e&&a.pseudoElement===t&&r.push(n[i])}return r},ub.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)},fb.prototype.addEventListener=function(e,t,n){var r=null,i=null;if(!(n!=null&&typeof n!=`boolean`&&(r=n.signal||null)!==null&&r.aborted)){this._eventListeners===null&&(this._eventListeners=[]);var a=this._eventListeners;if(_b(a,e,t,n)===-1){var o=this,s=t;n!=null&&typeof n!=`boolean`&&!0===n.once&&(s=function(r){o.removeEventListener(e,t,n),typeof t==`function`?t.call(this,r):t.handleEvent(r)}),r!==null&&(i=o.removeEventListener.bind(o,e,t,n),r.addEventListener(`abort`,i,{once:!0}),i=r.removeEventListener.bind(r,`abort`,i)),r=hb(n),a.push({type:e,listener:t,optionsOrUseCapture:n,attachedListener:s,cleanup:i}),f(this._fragmentFiber.child,!1,pb,e,s,r)}this._eventListeners=a}},fb.prototype.removeEventListener=function(e,t,n){var r=this._eventListeners;if(r!==null&&(t=_b(r,e,t,n))!==-1){var i=r[t];n=i.attachedListener;var a=i.cleanup;i=hb(i.optionsOrUseCapture),f(this._fragmentFiber.child,!1,mb,e,n,i),r.splice(t,1),a!==null&&a()}},fb.prototype.dispatchEvent=function(e){var t=p(this._fragmentFiber);if(t===null)return!0;t=_(t);var n=this._eventListeners;if(n!==null&&0<n.length||!e.bubbles){var r=t.nodeType===9?t.createComment(``):document.createTextNode(``);if(n)for(var i=0;i<n.length;i++){var a=n[i];r.addEventListener(a.type,a.attachedListener,hb(a.optionsOrUseCapture))}if(t.appendChild(r),e=r.dispatchEvent(e),n)for(i=0;i<n.length;i++)a=n[i],r.removeEventListener(a.type,a.attachedListener,hb(a.optionsOrUseCapture));return t.removeChild(r),e}return t.dispatchEvent(e)},fb.prototype.focus=function(e){f(this._fragmentFiber.child,!0,vb,e,void 0,void 0)},fb.prototype.focusLast=function(e){var t=[];f(this._fragmentFiber.child,!0,yb,t,void 0,void 0);for(var n=t.length-1;0<=n&&!vb(t[n],e);n--);},fb.prototype.blur=function(){var e=p(this._fragmentFiber);e!==null&&(e=_(e),(e=h6(e).activeElement)!==null&&f(this._fragmentFiber.child,!1,bb,e,void 0,void 0))},fb.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),f(this._fragmentFiber.child,!1,xb,e,void 0,void 0)},fb.prototype.unobserveUsing=function(e){var t=this._observers;if(t!==null&&t.has(e)){t.delete(e),f(this._fragmentFiber.child,!1,Sb,e,void 0,void 0);for(var n=t=0;n<Cb.length;n++){var r=Cb[n];r.fragmentInstance===this&&r.observer===e?e.unobserve(r.instance):Cb[t++]=r}Cb.length=t}};function Sb(e,t){return e.tag===6||(e=_(e),t.unobserve(e)),!1}var Cb=[],wb=!1;function Tb(e,t){if(e.tag===6){e=e.stateNode;var n=e.ownerDocument.createRange();n.selectNodeContents(e),t.push.apply(t,n.getClientRects())}else e=_(e),t.push.apply(t,e.getClientRects());return!1}function Eb(e,t){var n=e.ownerDocument.createRange();n.selectNodeContents(e),e=n.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,t?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}fb.prototype.getClientRects=function(){var e=[];return f(this._fragmentFiber.child,!1,Tb,e,void 0,void 0),e},fb.prototype.getRootNode=function(e){var t=p(this._fragmentFiber);return t===null?this:_(t).getRootNode(e)},fb.prototype.compareDocumentPosition=function(e){var t=p(this._fragmentFiber);if(t===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var n=[];f(this._fragmentFiber.child,!1,yb,n,void 0,void 0);var r=_(t);if(n.length===0){if(n=r,m(this._fragmentFiber)){e:{for(t=this._fragmentFiber.return;t!==null;){if(t.tag===4){t=t.stateNode.containerInfo;break e}if(t.tag===3||t.tag===5||t.tag===27)break;t=t.return}t=null}t!=null&&(n=t)}t=this._fragmentFiber;var i=r=n.compareDocumentPosition(e);return n===e?i=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&((n=h(t)[1])===null?i=Node.DOCUMENT_POSITION_PRECEDING:(e=_(n).compareDocumentPosition(e),i=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),i|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}t=_(n[0]),i=_(n[n.length-1]);var a=m(this._fragmentFiber)?t.parentElement:r;if(a==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=a.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_CONTAINED_BY,a=a.compareDocumentPosition(i)&Node.DOCUMENT_POSITION_CONTAINED_BY;var o=t.compareDocumentPosition(e),s=i.compareDocumentPosition(e),c=o&Node.DOCUMENT_POSITION_CONTAINED_BY||s&Node.DOCUMENT_POSITION_CONTAINED_BY;return s=r&&a&&o&Node.DOCUMENT_POSITION_FOLLOWING&&s&Node.DOCUMENT_POSITION_PRECEDING,(t=r&&t===e||a&&i===e||c||s?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&t===e||!a&&i===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:o)&Node.DOCUMENT_POSITION_DISCONNECTED||t&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||function(e,t,n,r,i){var a=er(i);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(n=!!a)e:{for(;a!==null;){if(a.tag===7&&(a===t||a.alternate===t)){n=!0;break e}a=a.return}n=!1}return n}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(a===null)return a=i.ownerDocument,i===a||i===a.documentElement||i===a.body;e:{for(a=t,t=p(t);a!==null;){if(!(a.tag!==5&&a.tag!==3&&a.tag!==27||a!==t&&a.alternate!==t)){a=!0;break e}a=a.return}a=!1}return a}return e&Node.DOCUMENT_POSITION_PRECEDING?((t=!!a)&&!(t=a===n)&&((t=C(n,a,S))===null?t=!1:(f(t,!0,b,a,n),a=v,v=null,t=a!==null)),t):e&Node.DOCUMENT_POSITION_FOLLOWING?((t=!!a)&&!(t=a===r)&&((t=C(r,a,S))===null?t=!1:(f(t,!0,x,a,r),a=v,y=v=null,t=a!==null)),t):!1}(t,this._fragmentFiber,n[0],n[n.length-1],e)?t:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC},fb.prototype.scrollIntoView=function(e){if(typeof e==`object`)throw Error(a(566));var t=[];f(this._fragmentFiber.child,!1,yb,t,void 0,void 0);var n=!1!==e;if(t.length===0){var r=h(this._fragmentFiber);if((r=n?r[1]||r[0]||p(this._fragmentFiber):r[0]||r[1])===null)return;if(r.tag===6){e=_(r),Eb(e,n);return}if((r=_(r)).nodeType!==9){if(r.nodeType===11){(n=`host`in r?r.host:null)!==null&&n.scrollIntoView(e);return}r.scrollIntoView(e)}}for(r=n?t.length-1:0;r!==(n?-1:t.length);){var i=t[r];i.tag===6?(i=_(i),Eb(i,n)):_(i).scrollIntoView(e),r+=n?-1:1}};function e8(e,t){return e=_(e),t8(e,t),!1}function t8(e,t){e.reactFragments??=new Set,e.reactFragments.add(t)}function n8(e,t){var n=t._eventListeners;if(n!==null)for(var r=0;r<n.length;r++){var i=n[r];e.addEventListener(i.type,i.attachedListener,hb(i.optionsOrUseCapture))}e.nodeType!==3&&((n=t._observers)!==null&&n.forEach(function(n){for(var r=0,i=0;i<Cb.length;i++){var a=Cb[i];(a.fragmentInstance!==t||a.observer!==n||a.instance!==e)&&(Cb[r++]=a)}Cb.length=r,n.observe(e)}),t8(e,t))}function r8(e,t){var n=t._eventListeners;if(n!==null)for(var r=0;r<n.length;r++){var i=n[r];e.removeEventListener(i.type,i.attachedListener,hb(i.optionsOrUseCapture))}e.nodeType!==3&&((n=t._observers)!==null&&n.forEach(function(n){typeof n.rootMargin==`string`?function(e,t,n){Cb.push({fragmentInstance:e,observer:t,instance:n}),wb||(wb=!0,function(e){w6(function(){w6(function(t){return e(t)})})}(function(){wb=!1;var e=Cb;Cb=[];for(var t=0;t<e.length;t++){var n=e[t];n.observer.unobserve(n.instance)}}))}(t,n,e):n.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(t))}function i8(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case`HTML`:case`HEAD`:case`BODY`:i8(n),En(n);continue;case`SCRIPT`:case`STYLE`:continue;case`LINK`:if(n.rel.toLowerCase()===`stylesheet`)continue}e.removeChild(n)}}function a8(e,t,n,r){for(;e.nodeType===1;){var i=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!r&&(e.nodeName!==`INPUT`||e.type!==`hidden`))break}else if(!r){if(t===`input`&&e.type===`hidden`){var a=i.name==null?null:``+i.name;if(i.type===`hidden`&&e.getAttribute(`name`)===a)return e}else return e}else if(!e[wn])switch(t){case`meta`:if(!e.hasAttribute(`itemprop`))break;return e;case`link`:if((a=e.getAttribute(`rel`))===`stylesheet`&&e.hasAttribute(`data-precedence`)||a!==i.rel||e.getAttribute(`href`)!==(i.href==null||i.href===``?null:i.href)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin)||e.getAttribute(`title`)!==(i.title==null?null:i.title))break;return e;case`style`:if(e.hasAttribute(`data-precedence`))break;return e;case`script`:if(((a=e.getAttribute(`src`))!==(i.src==null?null:i.src)||e.getAttribute(`type`)!==(i.type==null?null:i.type)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin))&&a&&e.hasAttribute(`async`)&&!e.hasAttribute(`itemprop`))break;return e;default:return e}if((e=d8(e.nextSibling))===null)break}return null}function o8(e,t,n){if(t===``)return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!n||(e=d8(e.nextSibling))===null)return null;return e}function s8(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!t||(e=d8(e.nextSibling))===null)return null;return e}function c8(e){return e.data===`$?`||e.data===`$~`}function l8(e){return e.data===`$!`||e.data===`$?`&&e.ownerDocument.readyState!==`loading`}function u8(e,t){var n=e.ownerDocument;if(e.data===`$~`)e._reactRetry=t;else if(e.data!==`$?`||n.readyState!==`loading`)t();else{var r=function(){t(),n.removeEventListener(`DOMContentLoaded`,r)};n.addEventListener(`DOMContentLoaded`,r),e._reactRetry=r}}function d8(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if((t=e.data)===`$`||t===`$!`||t===`$?`||t===`$~`||t===`&`||t===`F!`||t===`F`)break;if(t===`/$`||t===`/&`)return null}}return e}var f8=null;function p8(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`/$`||n===`/&`){if(t===0)return d8(e.nextSibling);t--}else n!==`$`&&n!==`$!`&&n!==`$?`&&n!==`$~`&&n!==`&`||t++}e=e.nextSibling}return null}function m8(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`$`||n===`$!`||n===`$?`||n===`$~`||n===`&`){if(t===0)return e;t--}else n!==`/$`&&n!==`/&`||t++}e=e.previousSibling}return null}function h8(e,t,n){switch(t=h6(n),e){case`html`:if(!(e=t.documentElement))throw Error(a(452));return e;case`head`:if(!(e=t.head))throw Error(a(453));return e;case`body`:if(!(e=t.body))throw Error(a(454));return e;default:throw Error(a(451))}}function g8(e,t,n){for(var r in n){var i=n[r];n.hasOwnProperty(r)&&i!=null&&$(e,t,r,null,u6,i)}n.dangerouslySetInnerHTML!=null&&(e.textContent=``),e.onclick===ui&&(e.onclick=null),En(e)}function _8(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);En(e)}var v8=new Map,y8=new Set;function b8(e){if(typeof e.getRootNode==`function`){var t=e.getRootNode();if(t.nodeType===9||t.nodeType===11)return t}return e.nodeType===9?e:e.ownerDocument}var x8=R.d;R.d={f:function(){var e=x8.f(),t=T2();return e||t},r:function(e){var t=tr(e);t!==null&&t.tag===5&&t.type===`form`?_h(t):x8.r(e)},D:function(e){x8.D(e),C8(`dns-prefetch`,e,null)},C:function(e,t){x8.C(e,t),C8(`preconnect`,e,t)},L:function(e,t,n){x8.L(e,t,n);var r=S8;if(r&&e&&t){var i=`link[rel="preload"][as="`+Sr(t)+`"]`;t===`image`&&n&&n.imageSrcSet?(i+=`[imagesrcset="`+Sr(n.imageSrcSet)+`"]`,typeof n.imageSizes==`string`&&(i+=`[imagesizes="`+Sr(n.imageSizes)+`"]`)):i+=`[href="`+Sr(e)+`"]`;var a=i;switch(t){case`style`:a=T8(e);break;case`script`:a=nx(e)}if(!(v8.has(a)||(e=w({rel:`preload`,href:t===`image`&&n&&n.imageSrcSet?void 0:e,as:t},n),v8.set(a,e),r.querySelector(i)!==null||t===`style`&&r.querySelector(E8(a))||t===`script`&&r.querySelector(rx(a))))){var o=r.createElement(`link`);l6(o,`link`,e),t===`style`&&(o[Tn]=!0,o.onload=o.onerror=function(){ar(o)}),ir(o),r.head.appendChild(o)}}},m:function(e,t){x8.m(e,t);var n=S8;if(n&&e){var r=t&&typeof t.as==`string`?t.as:`script`,i=`link[rel="modulepreload"][as="`+Sr(r)+`"][href="`+Sr(e)+`"]`,a=i;switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:a=nx(e)}if(!v8.has(a)&&(e=w({rel:`modulepreload`,href:e},t),v8.set(a,e),n.querySelector(i)===null)){switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:if(n.querySelector(rx(a)))return}r=n.createElement(`link`),l6(r,`link`,e),ir(r),n.head.appendChild(r)}}},X:function(e,t){x8.X(e,t);var n=S8;if(n&&e){var r=rr(n).hoistableScripts,i=nx(e),a=r.get(i);a||((a=n.querySelector(rx(i)))||(e=w({src:e,async:!0},t),(t=v8.get(i))&&sx(e,t),a=n.createElement(`script`),ir(a),l6(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}},S:function(e,t,n){x8.S(e,t,n);var r=S8;if(r&&e){var i=rr(r).hoistableStyles,a=T8(e);t||=`default`;var o=i.get(a);if(!o){var s={loading:0,preload:null};if(o=r.querySelector(E8(a)))s.loading=5;else{e=w({rel:`stylesheet`,href:e,"data-precedence":t},n),(n=v8.get(a))&&ox(e,n);var c=o=r.createElement(`link`);ir(c),l6(c,`link`,e),c._p=new Promise(function(e,t){c.onload=e,c.onerror=t}),c.addEventListener(`load`,function(){s.loading|=1}),c.addEventListener(`error`,function(){s.loading|=2}),s.loading|=4,ax(o,t,r)}o={type:`stylesheet`,instance:o,count:1,state:s},i.set(a,o)}}},M:function(e,t){x8.M(e,t);var n=S8;if(n&&e){var r=rr(n).hoistableScripts,i=nx(e),a=r.get(i);a||((a=n.querySelector(rx(i)))||(e=w({src:e,async:!0,type:`module`},t),(t=v8.get(i))&&sx(e,t),a=n.createElement(`script`),ir(a),l6(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}}};var S8=typeof document>`u`?null:document;function C8(e,t,n){var r=S8;if(r&&typeof t==`string`&&t){var i=Sr(t);i=`link[rel="`+e+`"][href="`+i+`"]`,typeof n==`string`&&(i+=`[crossorigin="`+n+`"]`),y8.has(i)||(y8.add(i),e={rel:e,crossOrigin:n,href:t},r.querySelector(i)===null&&(t=r.createElement(`link`),l6(t,`link`,e),ir(t),r.head.appendChild(t)))}}function w8(e,t,n,r){var i=(i=_e.current)?b8(i):null;if(!i)throw Error(a(446));switch(e){case`meta`:case`title`:return null;case`style`:return typeof n.precedence==`string`&&typeof n.href==`string`?(n=T8(n.href),t=rr(i).hoistableStyles,(r=t.get(n))||(r={type:`style`,instance:null,count:0,state:null},t.set(n,r)),r):{type:`void`,instance:null,count:0,state:null};case`link`:if(n.rel===`stylesheet`&&typeof n.href==`string`&&typeof n.precedence==`string`){e=T8(n.href);var o=rr(i).hoistableStyles,s=o.get(e);if(s||(i=i.ownerDocument||i,s={type:`stylesheet`,instance:null,count:0,state:{loading:0,preload:null}},o.set(e,s),(o=i.querySelector(E8(e)))?o._p||(s.instance=o,s.state.loading=5):((o=v8.get(e))||(o={rel:`preload`,as:`style`,href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},v8.set(e,o)),tx(i,e,o,s.state))),t&&r===null)throw Error(a(528,``));return s}if(t&&r!==null)throw Error(a(529,``));return null;case`script`:return t=n.async,typeof(n=n.src)==`string`&&t&&typeof t!=`function`&&typeof t!=`symbol`?(n=nx(n),t=rr(i).hoistableScripts,(r=t.get(n))||(r={type:`script`,instance:null,count:0,state:null},t.set(n,r)),r):{type:`void`,instance:null,count:0,state:null};default:throw Error(a(444,e))}}function T8(e){return`href="`+Sr(e)+`"`}function E8(e){return`link[rel="stylesheet"][`+e+`]`}function ex(e){return w({},e,{"data-precedence":e.precedence,precedence:null})}function tx(e,t,n,r){if(t=e.querySelector(`link[rel="preload"][as="style"][`+t+`]`)){if(!0!==t[Tn]){r.loading=1;return}}else t=e.createElement(`link`),t[Tn]=!0,t.onload=t.onerror=ar.bind(null,t),l6(t,`link`,n),ir(t),e.head.appendChild(t);r.preload=t,t.addEventListener(`load`,function(){return r.loading|=1}),t.addEventListener(`error`,function(){return r.loading|=2})}function nx(e){return`[src="`+Sr(e)+`"]`}function rx(e){return`script[async]`+e}function ix(e,t,n){if(t.count++,t.instance===null)switch(t.type){case`style`:var r=e.querySelector(`style[data-href~="`+Sr(n.href)+`"]`);if(r)return t.instance=r,ir(r),r;var i=w({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return r=(e.ownerDocument||e).createElement(`style`),ir(r),l6(r,`style`,i),ax(r,n.precedence,e),t.instance=r;case`stylesheet`:i=T8(n.href);var o=e.querySelector(E8(i));if(o)return t.state.loading|=4,t.instance=o,ir(o),o;r=ex(n),(i=v8.get(i))&&ox(r,i),o=(e.ownerDocument||e).createElement(`link`),ir(o);var s=o;return s._p=new Promise(function(e,t){s.onload=e,s.onerror=t}),l6(o,`link`,r),t.state.loading|=4,ax(o,n.precedence,e),t.instance=o;case`script`:return o=nx(n.src),(i=e.querySelector(rx(o)))?(t.instance=i,ir(i),i):(r=n,(i=v8.get(o))&&(r=w({},n),sx(r,i)),e=e.ownerDocument||e,i=e.createElement(`script`),ir(i),l6(i,`link`,r),e.head.appendChild(i),t.instance=i);case`void`:return null;default:throw Error(a(443,t.type))}else t.type===`stylesheet`&&!(t.state.loading&4)&&(r=t.instance,t.state.loading|=4,ax(r,n.precedence,e));return t.instance}function ax(e,t,n){for(var r=n.querySelectorAll(`link[rel="stylesheet"][data-precedence],style[data-precedence]`),i=r.length?r[r.length-1]:null,a=i,o=0;o<r.length;o++){var s=r[o];if(s.dataset.precedence===t)a=s;else if(a!==i)break}a?a.parentNode.insertBefore(e,a.nextSibling):(t=n.nodeType===9?n.head:n).insertBefore(e,t.firstChild)}function ox(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.title??=t.title}function sx(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.integrity??=t.integrity}var cx=null;function lx(e,t,n){if(cx===null){var r=new Map,i=cx=new Map;i.set(n,r)}else i=cx,(r=i.get(n))||(r=new Map,i.set(n,r));if(r.has(e))return r;for(r.set(e,null),n=n.getElementsByTagName(e),i=0;i<n.length;i++){var a=n[i];if(!(a[wn]||a[_n]||e===`link`&&a.getAttribute(`rel`)===`stylesheet`)&&a.namespaceURI!==`http://www.w3.org/2000/svg`){var o=a.getAttribute(t)||``;o=e+o;var s=r.get(o);s?s.push(a):r.set(o,[a])}}return r}function ux(e,t,n){(e=e.ownerDocument||e).head.insertBefore(n,t===`title`?e.querySelector(`head > title`):null)}function dx(e,t){return e===`img`&&t.src!=null&&t.src!==``&&t.onLoad==null&&t.loading!==`lazy`}function fx(e){return!(e.type===`stylesheet`&&!(e.state.loading&3))}function px(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio==`number`?devicePixelRatio:1)*.25}function mx(e,t){typeof t.decode==`function`&&(e.imgCount++,t.complete||(e.imgBytes+=px(t),e.suspenseyImages.push(t)),e=yx.bind(e),t.decode().then(e,e))}function hx(e,t,n,r){if(n.type===`stylesheet`&&(typeof r.media!=`string`||!1!==matchMedia(r.media).matches)&&!(n.state.loading&4)){if(n.instance===null){var i=T8(r.href),a=t.querySelector(E8(i));if(a){typeof(t=a._p)==`object`&&t&&typeof t.then==`function`&&(e.count++,e=vx.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=a,ir(a);return}a=t.ownerDocument||t,r=ex(r),(i=v8.get(i))&&ox(r,i),a=a.createElement(`link`),ir(a);var o=a;o._p=new Promise(function(e,t){o.onload=e,o.onerror=t}),l6(a,`link`,r),n.instance=a}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&!(n.state.loading&3)&&(e.count++,n=vx.bind(e),t.addEventListener(`load`,n),t.addEventListener(`error`,n))}}var gx=0;function _x(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)xx(e,e.stylesheets);else if(e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}}}function vx(){this.count--,_x(this)}function yx(){this.imgCount--,_x(this)}var bx=null;function xx(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,bx=new Map,t.forEach(Sx,e),bx=null,vx.call(e))}function Sx(e,t){if(!(t.state.loading&4)){var n=bx.get(e);if(n)var r=n.get(null);else{n=new Map,bx.set(e,n);for(var i=e.querySelectorAll(`link[data-precedence],style[data-precedence]`),a=0;a<i.length;a++){var o=i[a];(o.nodeName===`LINK`||o.getAttribute(`media`)!==`not all`)&&(n.set(o.dataset.precedence,o),r=o)}r&&n.set(null,r)}i=t.instance,o=i.getAttribute(`data-precedence`),(a=n.get(o)||r)===r&&n.set(null,i),n.set(o,i),this.count++,r=vx.bind(this),i.addEventListener(`load`,r),i.addEventListener(`error`,r),a?a.parentNode.insertBefore(i,a.nextSibling):(e=e.nodeType===9?e.head:e).insertBefore(i,e.firstChild),t.state.loading|=4}}var Cx={$$typeof:M,Provider:null,Consumer:null,_currentValue:de,_currentValue2:de,_threadCount:0};function wx(e,t,n,r,i,a,o,s,c){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=sn(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=sn(0),this.hiddenUpdates=sn(null),this.identifierPrefix=r,this.onUncaughtError=i,this.onCaughtError=a,this.onRecoverableError=o,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=c,this.transitionTypes=null,this.incompleteTransitions=new Map}function Tx(e,t,n,r,i,a){i=function(e){return e?e=bc:bc}(i),r.context===null?r.context=i:r.pendingContext=i,r=af(t),r.payload={element:n},(a=a===void 0?null:a)!==null&&(r.callback=a),(n=of(e,r,t))!==null&&(b2(n,e,t),sf(n,e,t))}function Ex(e,t){if((e=e.memoizedState)!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function e5(e,t){Ex(e,t),(e=e.alternate)&&Ex(e,t)}function t5(e){if(e.tag===13||e.tag===31){var t=_c(e,67108864);t!==null&&b2(t,e,67108864),e5(e,67108864)}}function n5(e){if(e.tag===13||e.tag===31){var t=_2();t=fn(t);var n=_c(e,t);n!==null&&b2(n,e,t),e5(e,t)}}var r5=!0;function i5(e,t,n,r){var i=L.T;L.T=null;var a=R.p;try{R.p=2,o5(e,t,n,r)}finally{R.p=a,L.T=i}}function a5(e,t,n,r){var i=L.T;L.T=null;var a=R.p;try{R.p=8,o5(e,t,n,r)}finally{R.p=a,L.T=i}}function o5(e,t,n,r){if(r5){var i=s5(r);if(i===null)E3(e,t,r,c5,n),y5(e,r);else if(function(e,t,n,r,i){switch(t){case`focusin`:return f5=b5(f5,e,t,n,r,i),!0;case`dragenter`:return p5=b5(p5,e,t,n,r,i),!0;case`mouseover`:return m5=b5(m5,e,t,n,r,i),!0;case`pointerover`:var a=i.pointerId;return h5.set(a,b5(h5.get(a)||null,e,t,n,r,i)),!0;case`gotpointercapture`:return a=i.pointerId,g5.set(a,b5(g5.get(a)||null,e,t,n,r,i)),!0}return!1}(i,e,t,n,r))r.stopPropagation();else if(y5(e,r),t&4&&-1<v5.indexOf(e)){for(;i!==null;){var a=tr(i);if(a!==null)switch(a.tag){case 3:if((a=a.stateNode).current.memoizedState.isDehydrated){var o=en(a.pendingLanes);if(o!==0){var s=a;for(s.pendingLanes|=2,s.entangledLanes|=2;o;){var c=1<<31-xt(o);s.entanglements[1]|=c,o&=~c}c3(a),!(K&6)&&(n2=ct()+500,l3(0,!1))}}break;case 31:case 13:(s=_c(a,2))!==null&&b2(s,a,2),T2(),e5(a,2)}if((a=s5(r))===null&&E3(e,t,r,c5,n),a===i)break;i=a}i!==null&&r.stopPropagation()}else E3(e,t,r,null,n)}}function s5(e){return e=fi(e),l5(e)}var c5=null;function l5(e){if(c5=null,(e=er(e))!==null){var t=s(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if((e=c(t))!==null)return e;e=null}else if(n===31){if((e=l(t))!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return c5=e,null}function u5(e){switch(e){case`beforetoggle`:case`cancel`:case`click`:case`close`:case`contextmenu`:case`copy`:case`cut`:case`auxclick`:case`dblclick`:case`dragend`:case`dragstart`:case`drop`:case`focusin`:case`focusout`:case`input`:case`invalid`:case`keydown`:case`keypress`:case`keyup`:case`mousedown`:case`mouseup`:case`paste`:case`pause`:case`play`:case`pointercancel`:case`pointerdown`:case`pointerup`:case`ratechange`:case`reset`:case`seeked`:case`submit`:case`toggle`:case`touchcancel`:case`touchend`:case`touchstart`:case`volumechange`:case`change`:case`selectionchange`:case`textInput`:case`compositionstart`:case`compositionend`:case`compositionupdate`:case`beforeblur`:case`afterblur`:case`beforeinput`:case`blur`:case`fullscreenchange`:case`fullscreenerror`:case`focus`:case`hashchange`:case`popstate`:case`select`:case`selectstart`:return 2;case`drag`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`mousemove`:case`mouseout`:case`mouseover`:case`pointermove`:case`pointerout`:case`pointerover`:case`resize`:case`scroll`:case`touchmove`:case`wheel`:case`mouseenter`:case`mouseleave`:case`pointerenter`:case`pointerleave`:return 8;case`message`:switch(lt()){case dt:return 2;case ft:return 8;case pt:case mt:return 32;case ht:return 268435456;default:return 32}default:return 32}}var d5=!1,f5=null,p5=null,m5=null,h5=new Map,g5=new Map,_5=[],v5=`mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset`.split(` `);function y5(e,t){switch(e){case`focusin`:case`focusout`:f5=null;break;case`dragenter`:case`dragleave`:p5=null;break;case`mouseover`:case`mouseout`:m5=null;break;case`pointerover`:case`pointerout`:h5.delete(t.pointerId);break;case`gotpointercapture`:case`lostpointercapture`:g5.delete(t.pointerId)}}function b5(e,t,n,r,i,a){return e===null||e.nativeEvent!==a?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:a,targetContainers:[i]},t!==null&&(t=tr(t))!==null&&t5(t)):(e.eventSystemFlags|=r,t=e.targetContainers,i!==null&&t.indexOf(i)===-1&&t.push(i)),e}function x5(e){var t=er(e.target);if(t!==null){var n=s(t);if(n!==null){if((t=n.tag)===13){if((t=c(n))!==null){e.blockedOn=t,hn(e.priority,function(){n5(n)});return}}else if(t===31){if((t=l(n))!==null){e.blockedOn=t,hn(e.priority,function(){n5(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function S5(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=s5(e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);di=r,n.target.dispatchEvent(r),di=null}else return(t=tr(n))!==null&&t5(t),e.blockedOn=n,!1;t.shift()}return!0}function C5(e,t,n){S5(e)&&n.delete(t)}function w5(){d5=!1,f5!==null&&S5(f5)&&(f5=null),p5!==null&&S5(p5)&&(p5=null),m5!==null&&S5(m5)&&(m5=null),h5.forEach(C5),g5.forEach(C5)}function T5(e,n){e.blockedOn===n&&(e.blockedOn=null,d5||(d5=!0,t.unstable_scheduleCallback(t.unstable_NormalPriority,w5)))}var E5=null;function e7(e){E5!==e&&(E5=e,t.unstable_scheduleCallback(t.unstable_NormalPriority,function(){E5===e&&(E5=null);for(var t=0;t<e.length;t+=3){var n=e[t],r=e[t+1],i=e[t+2];if(typeof r!=`function`){if(l5(r||n)===null)continue;break}var a=tr(n);a!==null&&(e.splice(t,3),t-=3,hh(a,{pending:!0,data:i,method:n.method,action:r},r,i))}}))}function t7(e){function t(t){return T5(t,e)}f5!==null&&T5(f5,e),p5!==null&&T5(p5,e),m5!==null&&T5(m5,e),h5.forEach(t),g5.forEach(t);for(var n=0;n<_5.length;n++){var r=_5[n];r.blockedOn===e&&(r.blockedOn=null)}for(;0<_5.length&&(n=_5[0]).blockedOn===null;)x5(n),n.blockedOn===null&&_5.shift();if((n=(e.ownerDocument||e).$$reactFormReplay)!=null)for(r=0;r<n.length;r+=3){var i=n[r],a=n[r+1],o=i[vn]||null;if(typeof a==`function`)o||e7(n);else if(o){var s=null;if(a&&a.hasAttribute(`formAction`)){if(i=a,o=a[vn]||null)s=o.formAction;else if(l5(i)!==null)continue}else s=o.action;typeof s==`function`?n[r+1]=s:(n.splice(r,3),r-=3),e7(n)}}}function n7(){function e(e){e.canIntercept&&e.info===`react-transition`&&e.intercept({handler:function(){return new Promise(function(e){return i=e})},focusReset:`manual`,scroll:`manual`})}function t(){i!==null&&(i(),i=null),r||setTimeout(n,20)}function n(){if(!r&&!navigation.transition){var e=navigation.currentEntry;e&&e.url!=null&&navigation.navigate(e.url,{state:e.getState(),info:`react-transition`,history:`replace`})}}if(typeof navigation==`object`){var r=!1,i=null;return navigation.addEventListener(`navigate`,e),navigation.addEventListener(`navigatesuccess`,t),navigation.addEventListener(`navigateerror`,t),setTimeout(n,100),function(){r=!0,navigation.removeEventListener(`navigate`,e),navigation.removeEventListener(`navigatesuccess`,t),navigation.removeEventListener(`navigateerror`,t),i!==null&&(i(),i=null)}}}function r7(e){this._internalRoot=e}function i7(e){this._internalRoot=e}i7.prototype.render=r7.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(a(409));Tx(t.current,_2(),e,t,null,null)},i7.prototype.unmount=r7.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;Tx(e.current,2,null,e,null,null),T2(),t[yn]=null}},i7.prototype.unstable_scheduleHydration=function(e){if(e){var t=mn();e={blockedOn:null,target:e,priority:t};for(var n=0;n<_5.length&&t!==0&&t<_5[n].priority;n++);_5.splice(n,0,e),n===0&&x5(e)}};var a7=n.version;if(a7!==`19.3.1`)throw Error(a(527,a7,`19.3.1`));R.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render==`function`?Error(a(188)):(e=Object.keys(e).join(`,`),Error(a(268,e)));return e=function(e){var t=e.alternate;if(!t){if((t=s(e))===null)throw Error(a(188));return t===e?e:null}for(var n=e,r=t;;){var i=n.return;if(i===null)break;var o=i.alternate;if(o===null){if((r=i.return)!==null){n=r;continue}break}if(i.child===o.child){for(o=i.child;o;){if(o===n)return u(i),e;if(o===r)return u(i),t;o=o.sibling}throw Error(a(188))}if(n.return!==r.return)n=i,r=o;else{for(var c=!1,l=i.child;l;){if(l===n){c=!0,n=i,r=o;break}if(l===r){c=!0,r=i,n=o;break}l=l.sibling}if(!c){for(l=o.child;l;){if(l===n){c=!0,n=o,r=i;break}if(l===r){c=!0,r=o,n=i;break}l=l.sibling}if(!c)throw Error(a(189))}}if(n.alternate!==r)throw Error(a(190))}if(n.tag!==3)throw Error(a(188));return n.stateNode.current===n?e:t}(t),e=e===null?null:d(e),e=e===null?null:e.stateNode};var o7={bundleType:0,version:`19.3.1`,rendererPackageName:`react-dom`,currentDispatcherRef:L,reconcilerVersion:`19.3.1`};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`){var s7=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!s7.isDisabled&&s7.supportsFiber)try{vt=s7.inject(o7),yt=s7}catch{}}e.createRoot=function(e,t){if(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)throw Error(a(299));var n=!1,r=``,i=dg,o=fg,s=pg;return t!=null&&(!0===t.unstable_strictMode&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onUncaughtError!==void 0&&(i=t.onUncaughtError),t.onCaughtError!==void 0&&(o=t.onCaughtError),t.onRecoverableError!==void 0&&(s=t.onRecoverableError)),t=function(e,t,n,r,i,a,o,s,c,l,u,d){return e=new wx(e,t,n,o,c,l,u,d,s),t=1,!0===a&&(t|=24),a=Sc(3,null,null,t),e.current=a,a.stateNode=e,t=Su(),t.refCount++,e.pooledCache=t,t.refCount++,a.memoizedState={element:r,isDehydrated:n,cache:t},nf(a),e}(e,1,!1,null,null,n,r,null,i,o,s,n7),e[yn]=t.current,w3(e),new r7(t)}})),t=e(((e,t)=>{function n(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`&&typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE==`function`)try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=s()}))(),l=i(),u=[[`path`,{d:`M21 11.002V12.4981C21 15.3265 21 16.7407 20.1213 17.6194C19.2426 18.4981 17.8284 18.4981 15 18.4981H11L7.20567 21.8181C7.07308 21.9341 6.90289 21.9981 6.72671 21.9981C6.32501 21.9981 5.99937 21.6724 5.99937 21.2707V18.4981C5.06999 18.4981 4.6053 18.4981 4.22402 18.396C3.18836 18.1187 2.37942 17.3097 2.10209 16.2741C2 15.8928 2 15.4281 2 14.4987V9.00195C2 6.17353 2 4.75931 2.87868 3.88063C3.75736 3.00195 5.17157 3.00195 8 3.00195H13`,stroke:`currentColor`,strokeLinecap:`round`,strokeLinejoin:`round`,strokeWidth:`1.5`,key:`0`}],[`path`,{d:`M19 3.12695V5.00195M19 5.00195V6.87695M19 5.00195H17.5M19 5.00195H20.5M22 5.00195L20.6987 4.56818C20.1015 4.36911 19.6328 3.90048 19.4338 3.30327L19 2.00195L18.5662 3.30327C18.3672 3.90048 17.8985 4.36911 17.3013 4.56818L16 5.00195L17.3013 5.43573C17.8985 5.6348 18.3672 6.10343 18.5662 6.70064L19 8.00195L19.4338 6.70064C19.6328 6.10343 20.1015 5.6348 20.6987 5.43573L22 5.00195Z`,stroke:`currentColor`,strokeLinecap:`round`,strokeLinejoin:`round`,strokeWidth:`1.5`,key:`1`}]],d=[[`path`,{d:`M9 3V21`,stroke:`currentColor`,strokeLinecap:`round`,strokeLinejoin:`round`,strokeWidth:`1.5`,key:`0`}],[`path`,{d:`M6 7V17`,stroke:`currentColor`,strokeLinecap:`round`,strokeLinejoin:`round`,strokeWidth:`1.5`,key:`1`}],[`path`,{d:`M12 6V18`,stroke:`currentColor`,strokeLinecap:`round`,strokeLinejoin:`round`,strokeWidth:`1.5`,key:`2`}],[`path`,{d:`M15 9L15 15`,stroke:`currentColor`,strokeLinecap:`round`,strokeLinejoin:`round`,strokeWidth:`1.5`,key:`3`}],[`path`,{d:`M18 7L18 17`,stroke:`currentColor`,strokeLinecap:`round`,strokeLinejoin:`round`,strokeWidth:`1.5`,key:`4`}],[`path`,{d:`M21 11L21 13`,stroke:`currentColor`,strokeLinecap:`round`,strokeLinejoin:`round`,strokeWidth:`1.5`,key:`5`}],[`path`,{d:`M3 11L3 13`,stroke:`currentColor`,strokeLinecap:`round`,strokeLinejoin:`round`,strokeWidth:`1.5`,key:`6`}]],f=[[`path`,{d:`M4.5 18.212V8.23515C4.5 5.53157 4.5 4.17979 5.32376 3.33989C6.14752 2.5 7.47335 2.5 10.125 2.5H13.875C16.5267 2.5 17.8525 2.5 18.6762 3.33989C19.5 4.17979 19.5 5.53158 19.5 8.23515V18.212C19.5 20.1274 19.5 21.0852 18.8987 21.4076C18.2975 21.7301 17.5234 21.1875 15.9753 20.1024L14.1245 18.805C13.0964 18.0843 12.5824 17.724 12 17.724C11.4176 17.724 10.9036 18.0843 9.87552 18.805L8.02469 20.1024C6.47657 21.1875 5.70252 21.7301 5.10126 21.4076C4.5 21.0852 4.5 20.1274 4.5 18.212Z`,stroke:`currentColor`,strokeLinecap:`round`,strokeLinejoin:`round`,strokeWidth:`1.5`,key:`0`}]],p=[[`path`,{d:`M4.5 18.212V8.23515C4.5 5.53157 4.5 4.17979 5.32376 3.33989C6.14752 2.5 7.47335 2.5 10.125 2.5H13.875C16.5267 2.5 17.8525 2.5 18.6762 3.33989C19.5 4.17979 19.5 5.53158 19.5 8.23515V18.212C19.5 20.1274 19.5 21.0852 18.8987 21.4076C18.2975 21.7301 17.5234 21.1875 15.9753 20.1024L14.1245 18.805C13.0964 18.0843 12.5824 17.724 12 17.724C11.4176 17.724 10.9036 18.0843 9.87552 18.805L8.02469 20.1024C6.47657 21.1875 5.70252 21.7301 5.10126 21.4076C4.5 21.0852 4.5 20.1274 4.5 18.212Z`,stroke:`currentColor`,strokeLinecap:`round`,strokeLinejoin:`round`,strokeWidth:`1.5`,key:`0`}],[`path`,{d:`M12 7V10M12 10V13M12 10H9M12 10H15`,stroke:`currentColor`,strokeLinecap:`round`,strokeLinejoin:`round`,strokeWidth:`1.5`,key:`1`}]],m=[[`path`,{d:`M7.5 14.5C7.5 11.2002 7.5 9.55025 8.52513 8.52513C9.55025 7.5 11.2002 7.5 14.5 7.5C17.7998 7.5 19.4497 7.5 20.4749 8.52513C21.5 9.55025 21.5 11.2002 21.5 14.5C21.5 17.7998 21.5 19.4497 20.4749 20.4749C19.4497 21.5 17.7998 21.5 14.5 21.5C11.2002 21.5 9.55025 21.5 8.52513 20.4749C7.5 19.4497 7.5 17.7998 7.5 14.5Z`,stroke:`currentColor`,strokeLinecap:`round`,strokeLinejoin:`round`,strokeWidth:`1.5`,key:`0`}],[`path`,{d:`M7.5 16.5C6.10355 16.5 5.40533 16.5 4.84402 16.3036C3.83866 15.9518 3.0482 15.1613 2.69641 14.156C2.5 13.5947 2.5 12.8964 2.5 11.5V9.5C2.5 6.20017 2.5 4.55025 3.52513 3.52513C4.55025 2.5 6.20017 2.5 9.5 2.5H11.5C12.8964 2.5 13.5947 2.5 14.156 2.69641C15.1613 3.0482 15.9518 3.83866 16.3036 4.84402C16.5 5.40533 16.5 6.10355 16.5 7.5`,stroke:`currentColor`,strokeLinecap:`round`,strokeLinejoin:`round`,strokeWidth:`1.5`,key:`1`}]],h=[[`path`,{d:`M18.8516 16.3743L19.5 6H4.5L5.14839 16.3743C5.315 19.0401 5.39831 20.373 6.26426 21.1865C7.13021 22 8.46571 22 11.1367 22H12.8633C15.5343 22 16.8698 22 17.7357 21.1865C18.6017 20.373 18.685 19.0401 18.8516 16.3743Z`,stroke:`currentColor`,strokeLinecap:`round`,strokeLinejoin:`round`,strokeWidth:`1.5`,key:`0`}],[`path`,{d:`M16 6H21M16 6L15.3778 4.34082C15.0007 3.33524 14.8122 2.83245 14.4402 2.50292C14.3213 2.39765 14.1904 2.3069 14.0501 2.2326C13.6109 2 13.074 2 12 2C10.926 2 10.3891 2 9.9499 2.2326C9.8096 2.3069 9.67865 2.39765 9.55982 2.50292C9.18783 2.83245 8.99928 3.33524 8.62219 4.34082L8 6M16 6H8M3 6H8`,stroke:`currentColor`,strokeLinecap:`round`,strokeLinejoin:`round`,strokeWidth:`1.5`,key:`1`}],[`path`,{d:`M9.5 11V17M14.5 11V17`,stroke:`currentColor`,strokeLinecap:`round`,strokeLinejoin:`round`,strokeWidth:`1.5`,key:`2`}]],g=[[`path`,{d:`M2.99969 17.0002C2.99969 17.9302 2.99969 18.3952 3.10192 18.7767C3.37932 19.8119 4.18796 20.6206 5.22324 20.898C5.60474 21.0002 6.06972 21.0002 6.99969 21.0002L16.9997 21.0002C17.9297 21.0002 18.3947 21.0002 18.7762 20.898C19.8114 20.6206 20.6201 19.8119 20.8975 18.7767C20.9997 18.3952 20.9997 17.9302 20.9997 17.0002`,stroke:`currentColor`,strokeLinecap:`round`,strokeLinejoin:`round`,strokeWidth:`1.5`,key:`0`}],[`path`,{d:`M16.4998 11.5002C16.4998 11.5002 13.1856 16.0002 11.9997 16.0002C10.8139 16.0002 7.49976 11.5002 7.49976 11.5002M11.9997 15.0002V3.00016`,stroke:`currentColor`,strokeLinecap:`round`,strokeLinejoin:`round`,strokeWidth:`1.5`,key:`1`}]],_=[[`path`,{d:`M15.5 14.5C18.8137 14.5 21.5 11.8137 21.5 8.5C21.5 5.18629 18.8137 2.5 15.5 2.5C12.1863 2.5 9.5 5.18629 9.5 8.5C9.5 9.38041 9.68962 10.2165 10.0303 10.9697L2.5 18.5V21.5H5.5V19.5H7.5V17.5H9.5L13.0303 13.9697C13.7835 14.3104 14.6196 14.5 15.5 14.5Z`,stroke:`currentColor`,strokeLinecap:`round`,strokeLinejoin:`round`,strokeWidth:`1.5`,key:`0`}],[`path`,{d:`M17.5 6.5L16.5 7.5`,stroke:`currentColor`,strokeLinecap:`round`,strokeLinejoin:`round`,strokeWidth:`1.5`,key:`1`}]],v=[[`path`,{d:`M6.00449 12.5V12M18.0045 12.5V12M12.0045 12.5V12M7.00449 12.5C7.00449 11.9477 6.55677 11.5 6.00449 11.5C5.4522 11.5 5.00449 11.9477 5.00449 12.5C5.00449 13.0523 5.4522 13.5 6.00449 13.5C6.55677 13.5 7.00449 13.0523 7.00449 12.5ZM19.0045 12.5C19.0045 11.9477 18.5568 11.5 18.0045 11.5C17.4522 11.5 17.0045 11.9477 17.0045 12.5C17.0045 13.0523 17.4522 13.5 18.0045 13.5C18.5568 13.5 19.0045 13.0523 19.0045 12.5ZM13.0045 12.5C13.0045 11.9477 12.5568 11.5 12.0045 11.5C11.4522 11.5 11.0045 11.9477 11.0045 12.5C11.0045 13.0523 11.4522 13.5 12.0045 13.5C12.5568 13.5 13.0045 13.0523 13.0045 12.5Z`,stroke:`currentColor`,strokeLinecap:`round`,strokeLinejoin:`round`,strokeWidth:`1.5`,key:`0`}]],y=[[`path`,{d:`M4 7C4 5.58579 4 4.87868 4.43934 4.43934C4.87868 4 5.58579 4 7 4C8.41421 4 9.12132 4 9.56066 4.43934C10 4.87868 10 5.58579 10 7V17C10 18.4142 10 19.1213 9.56066 19.5607C9.12132 20 8.41421 20 7 20C5.58579 20 4.87868 20 4.43934 19.5607C4 19.1213 4 18.4142 4 17V7Z`,stroke:`currentColor`,strokeWidth:`1.5`,key:`0`}],[`path`,{d:`M14 7C14 5.58579 14 4.87868 14.4393 4.43934C14.8787 4 15.5858 4 17 4C18.4142 4 19.1213 4 19.5607 4.43934C20 4.87868 20 5.58579 20 7V17C20 18.4142 20 19.1213 19.5607 19.5607C19.1213 20 18.4142 20 17 20C15.5858 20 14.8787 20 14.4393 19.5607C14 19.1213 14 18.4142 14 17V7Z`,stroke:`currentColor`,strokeWidth:`1.5`,key:`1`}]],b=[[`path`,{d:`M18.8906 12.846C18.5371 14.189 16.8667 15.138 13.5257 17.0361C10.296 18.8709 8.6812 19.7884 7.37983 19.4196C6.8418 19.2671 6.35159 18.9776 5.95624 18.5787C5 17.6139 5 15.7426 5 12C5 8.2574 5 6.3861 5.95624 5.42132C6.35159 5.02245 6.8418 4.73288 7.37983 4.58042C8.6812 4.21165 10.296 5.12907 13.5257 6.96393C16.8667 8.86197 18.5371 9.811 18.8906 11.154C19.0365 11.7084 19.0365 12.2916 18.8906 12.846Z`,stroke:`currentColor`,strokeLinejoin:`round`,strokeWidth:`1.5`,key:`0`}]],x=[[`path`,{d:`M16.3884 3L17.3913 3.97574C17.8393 4.41165 18.0633 4.62961 17.9844 4.81481C17.9056 5 17.5888 5 16.9552 5H9.19422C5.22096 5 2 8.13401 2 12C2 13.4872 2.47668 14.8662 3.2895 16`,stroke:`currentColor`,strokeLinecap:`round`,strokeLinejoin:`round`,strokeWidth:`1.5`,key:`0`}],[`path`,{d:`M7.61156 21L6.60875 20.0243C6.16074 19.5883 5.93673 19.3704 6.01557 19.1852C6.09441 19 6.4112 19 7.04478 19H14.8058C18.779 19 22 15.866 22 12C22 10.5128 21.5233 9.13383 20.7105 8`,stroke:`currentColor`,strokeLinecap:`round`,strokeLinejoin:`round`,strokeWidth:`1.5`,key:`1`}]],S=[[`path`,{d:`M17 17L21 21`,stroke:`currentColor`,strokeLinecap:`round`,strokeLinejoin:`round`,strokeWidth:`1.5`,key:`0`}],[`path`,{d:`M19 11C19 6.58172 15.4183 3 11 3C6.58172 3 3 6.58172 3 11C3 15.4183 6.58172 19 11 19C15.4183 19 19 15.4183 19 11Z`,stroke:`currentColor`,strokeLinecap:`round`,strokeLinejoin:`round`,strokeWidth:`1.5`,key:`1`}]],C=[[`path`,{d:`M5 14L8.5 17.5L19 6.5`,stroke:`currentColor`,strokeLinecap:`round`,strokeLinejoin:`round`,strokeWidth:`1.5`,key:`0`}]],w=[[`path`,{d:`M18 14C18 14 13.5811 19 12 19C10.4188 19 6 14 6 14`,stroke:`currentColor`,strokeLinecap:`round`,strokeLinejoin:`round`,strokeWidth:`1.5`,key:`0`}],[`path`,{d:`M18 9.99996C18 9.99996 13.5811 5.00001 12 5C10.4188 4.99999 6 10 6 10`,stroke:`currentColor`,strokeLinecap:`round`,strokeLinejoin:`round`,strokeWidth:`1.5`,key:`1`}]],T={xmlns:`http://www.w3.org/2000/svg`,width:24,height:24,viewBox:`0 0 24 24`,fill:`none`},E=l.forwardRef(({color:e=`currentColor`,size:t=24,strokeWidth:n,absoluteStrokeWidth:r=!1,className:i=``,altIcon:a,showAlt:o=!1,icon:s,primaryColor:c,secondaryColor:u,disableSecondaryOpacity:d=!1,...f},p)=>{let m=n===void 0?void 0:r?Number(n)*24/Number(t):n,h=m===void 0?{}:{strokeWidth:m,stroke:`currentColor`},g={ref:p,...T,width:t,height:t,color:c||e,className:i,...h,...f},_=[...o&&a?a:s].sort(([,e],[,t])=>{let n=e.opacity!==void 0;return t.opacity===void 0?n?-1:0:1}).map(([t,n])=>{let r=n.opacity!==void 0,i=r&&!d?n.opacity:void 0,a=u?{...n.stroke===void 0?{fill:r?u:c||e}:{stroke:r?u:c||e}}:{};return l.createElement(t,{...n,...h,...a,opacity:i,key:n.key})});return l.createElement(`svg`,g,_)});E.displayName=`HugeiconsIcon`;var D=e((e=>{var t=Symbol.for(`react.transitional.element`);function n(e,n,r){var i=null;if(r!==void 0&&(i=``+r),n.key!==void 0&&(i=``+n.key),`key`in n)for(var a in r={},n)a!==`key`&&(r[a]=n[a]);else r=n;return n=r.ref,{$$typeof:t,type:e,key:i,ref:n===void 0?null:n,props:r}}e.Fragment=Symbol.for(`react.fragment`),e.jsx=n,e.jsxs=n})),O=e(((e,t)=>{t.exports=D()}))();function k({variant:e=`primary`,size:t=`md`,loading:n=!1,icon:r,iconRight:i,children:a,className:o,disabled:s,onClick:c,onPointerEnter:u,type:d=`button`,ref:f,...p}){let m=typeof a==`string`?a:void 0,h=a!=null&&a!==!1&&a!==``,g=!h&&!!(r||i),_=A.includes(e)?e:`primary`,v=j.includes(t)?t:`md`,y=l.useRef(null),b=l.useRef(0),[x,S]=l.useState(!1);l.useEffect(()=>S(!0),[]);let C=m??`label`,w=n&&r?`spinner`:ne(r),T=ne(i),E=`${C}|${w}|${T}`,D=l.useRef(E);return l.useLayoutEffect(()=>{let e=y.current;if(!e)return;let t=e.getBoundingClientRect().width,n=b.current,r=D.current!==E;b.current=t,D.current=E,!r||!n||Math.abs(n-t)<.5||window.matchMedia(`(prefers-reduced-motion: reduce)`).matches||e.animate([{width:`${n}px`},{width:`${t}px`}],{duration:480,easing:`cubic-bezier(0.25, 1, 0.5, 1)`})}),O.jsxs(O.Fragment,{children:[O.jsx(`style`,{href:`ui-button-clean`,precedence:`default`,children:re}),O.jsxs(`button`,{type:d,className:[`ui-buttonc`,o].filter(Boolean).join(` `),"data-variant":_,"data-size":v,"data-loading":n||void 0,"data-icon-only":g||void 0,"data-icon-left":!g&&!!r||void 0,"data-icon-right":!g&&!!i||void 0,"data-ready":x||void 0,ref:e=>{y.current=e,typeof f==`function`?f(e):f&&(f.current=e)},disabled:s,"aria-busy":n||void 0,"aria-disabled":n||void 0,onClick:e=>{n?e.preventDefault():c?.(e)},onPointerEnter:e=>{let t=e.currentTarget.querySelector(`.ui-buttonc__label`);t&&m&&!p.title&&(t.title=t.scrollWidth>t.clientWidth+1?m:``),u?.(e)},...p,children:[r&&O.jsx(`span`,{className:`ui-buttonc__icon`,"aria-hidden":`true`,onErrorCapture:M,children:n?O.jsx(ee,{}):r},`icon-${w}`),h&&O.jsx(`span`,{className:`ui-buttonc__label`,"data-text":m,dir:`auto`,children:a},`label-${C}`),i&&O.jsx(`span`,{className:`ui-buttonc__icon`,"aria-hidden":`true`,onErrorCapture:M,children:i},`icon-right-${T}`)]})]})}var A=[`primary`,`secondary`,`ghost`,`destructive`],j=[`sm`,`md`,`lg`],M=e=>{e.target instanceof HTMLImageElement&&(e.target.style.visibility=`hidden`)},ee=()=>O.jsxs(`svg`,{className:`ui-buttonc__spinner`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:2,strokeLinecap:`round`,children:[O.jsx(`circle`,{cx:`12`,cy:`12`,r:`8.5`,opacity:.2}),O.jsx(`path`,{d:`M12 3.5a8.5 8.5 0 0 1 8.5 8.5`})]}),N=new WeakMap,te=1;function ne(e){if(!l.isValidElement(e)||typeof e.type==`string`)return 0;let t=e.type;return N.has(t)||N.set(t,te++),N.get(t)}var re=`
/* Colors and motion as variables – override them on .ui-buttonc (see Theming in the docs) */
.ui-buttonc {
  --ui-btnc-title: var(--aui-ink, #000);
  --ui-btnc-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-btnc-muted: var(--aui-muted, rgba(0, 0, 0, 0.61));
  --ui-btnc-icon: var(--aui-muted, rgba(0, 0, 0, 0.447));
  --ui-btnc-solid: var(--aui-primary, rgba(0, 0, 0, 0.88));
  --ui-btnc-solid-hover: rgba(0, 0, 0, 0.8);
  --ui-btnc-on-solid: var(--aui-on-primary, #fcfcfc);
  --ui-btnc-surface: var(--aui-surface, #ffffff);
  --ui-btnc-shadow: 0 0 0 0.5px var(--aui-border, rgba(0, 0, 0, 0.06)), 0 1px 1px -1px rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --ui-btnc-shadow-hover: 0 0 0 0.5px var(--aui-border-strong, rgba(0, 0, 0, 0.1)), 0 1px 1px -1px rgba(0, 0, 0, 0.12), 0 1px 3px 0 rgba(0, 0, 0, 0.07);
  --ui-btnc-wash: rgba(0, 0, 0, 0.03);
  --ui-btnc-danger: var(--aui-danger, #c4320a);
  --ui-btnc-danger-bg: color-mix(in srgb, var(--aui-red, #f04438) 8%, transparent);
  --ui-btnc-danger-bg-hover: color-mix(in srgb, var(--aui-red, #f04438) 12%, transparent);
  --ui-btnc-shine: rgba(255, 255, 255, 0.82);
  --ui-btnc-shine-on-solid: #ffffff;
  --ui-btnc-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-btnc-ease: cubic-bezier(0.22, 1, 0.36, 1);
  --ui-btnc-load: 650ms;

  --h: 28px;
  --px: 10px;
  --gap: 6px;
  --fs: 13px;
  --lh: 20px;
  --icon: 16px;
  --radius: var(--aui-radius, 6px);

  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--gap);
  box-sizing: border-box;
  height: var(--h);
  padding: 0 var(--px);
  margin: 0;
  border: 0;
  border-radius: var(--radius);
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: var(--fs);
  font-weight: 500;
  line-height: var(--lh);
  letter-spacing: 0;
  max-width: 100%;
  min-width: 0;
  white-space: nowrap;
  text-decoration: none;
  cursor: pointer;
  user-select: none;
  -webkit-tap-highlight-color: transparent;
  -webkit-font-smoothing: antialiased;
  transition:
    background-color 140ms ease,
    color 140ms ease,
    box-shadow 140ms ease,
    transform 160ms var(--ui-btnc-ease),
    opacity 140ms ease;
}

/* Sizes: 24 · 28 · 32 high (taller on touch screens, see below) */
.ui-buttonc[data-size="sm"] {
  --h: 24px;
  --px: 8px;
  --gap: 4px;
  --fs: 12px;
  --lh: 16px;
  --icon: 14px;
  --radius: var(--aui-radius, 6px);
}
.ui-buttonc[data-size="lg"] {
  --h: 32px;
  --px: 12px;
  --gap: 6px;
  --fs: 13px;
  --icon: 16px;
  --radius: var(--aui-radius, 6px);
}
/* Touch screens: every size grows to a comfortable tap height – 32 · 34 · 36 – the look stays the same */
@media (pointer: coarse) {
  .ui-buttonc[data-size="sm"] { --h: 32px; }
  .ui-buttonc[data-size="md"] { --h: 34px; }
  .ui-buttonc[data-size="lg"] { --h: 36px; }
}
/* An icon sits closer to the edge than the text, so both look evenly spaced */
.ui-buttonc[data-icon-left] {
  padding-left: calc(var(--px) - 2px);
}
.ui-buttonc[data-icon-right] {
  padding-right: calc(var(--px) - 2px);
}
.ui-buttonc[data-icon-only] {
  width: var(--h);
  padding: 0;
}

/* primary: a dark chip */
.ui-buttonc[data-variant="primary"] {
  background: var(--ui-btnc-solid);
  color: var(--ui-btnc-on-solid);
}
.ui-buttonc[data-variant="primary"]:hover:not(:disabled) {
  background: var(--ui-btnc-solid-hover);
}

/* secondary: white with the card's hairline shadow */
.ui-buttonc[data-variant="secondary"] {
  background: var(--ui-btnc-surface);
  color: var(--ui-btnc-title);
  box-shadow: var(--ui-btnc-shadow);
}
.ui-buttonc[data-variant="secondary"] .ui-buttonc__icon {
  color: var(--ui-btnc-icon);
}
.ui-buttonc[data-variant="secondary"]:hover:not(:disabled) {
  box-shadow: var(--ui-btnc-shadow-hover);
}

/* ghost: a muted label, a soft wash appears on hover */
.ui-buttonc[data-variant="ghost"] {
  background: transparent;
  color: var(--ui-btnc-muted);
}
.ui-buttonc[data-variant="ghost"] .ui-buttonc__icon {
  color: var(--ui-btnc-icon);
}
.ui-buttonc[data-variant="ghost"]:hover:not(:disabled) {
  background: var(--ui-btnc-wash);
  color: var(--ui-btnc-ink);
}
.ui-buttonc[data-variant="ghost"]:hover:not(:disabled) .ui-buttonc__icon {
  color: var(--ui-btnc-ink);
}

/* destructive: red label on a minimal red fill, no stroke */
.ui-buttonc[data-variant="destructive"] {
  background: var(--ui-btnc-danger-bg);
  color: var(--ui-btnc-danger);
}
.ui-buttonc[data-variant="destructive"]:hover:not(:disabled) {
  background: var(--ui-btnc-danger-bg-hover);
}

.ui-buttonc .ui-buttonc__icon {
  transition: color 140ms ease;
}
.ui-buttonc:active:not(:disabled):not([data-loading]) {
  transform: scale(0.97);
}
.ui-buttonc:focus-visible {
  outline: 2px solid var(--ui-btnc-focus);
  outline-offset: 2px;
}
.ui-buttonc:disabled {
  opacity: 0.4;
  cursor: default;
}
.ui-buttonc[data-loading] {
  cursor: default;
}

.ui-buttonc__icon {
  display: grid;
  place-items: center;
  flex: none;
  width: var(--icon);
  height: var(--icon);
}
.ui-buttonc__icon {
  overflow: hidden;
}
.ui-buttonc__icon > svg,
.ui-buttonc__icon > img {
  display: block;
  width: 100%;
  height: 100%;
}
.ui-buttonc__icon > img {
  object-fit: contain;
}

/* Morph: the button clips while its width glides; changed parts blur in */
.ui-buttonc {
  overflow: clip;
}
.ui-buttonc[data-ready] .ui-buttonc__label {
  animation: ui-buttonc-label-in 480ms cubic-bezier(0.25, 1, 0.5, 1) both;
}
.ui-buttonc[data-ready] .ui-buttonc__icon {
  animation: ui-buttonc-icon-in 520ms cubic-bezier(0.25, 1, 0.5, 1) both;
}

/* Loading: a light band sweeps across a copy of the dimmed label */
/* A label too long for its parent ends in "…" – the full text shows on hover */
.ui-buttonc__label {
  position: relative;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
}
.ui-buttonc__label::after {
  content: attr(data-text);
  content: attr(data-text) / "";
  position: absolute;
  inset: 0;
  white-space: nowrap;
  color: transparent;
  background: linear-gradient(90deg, transparent 38%, var(--ui-btnc-shine) 50%, transparent 62%) 100% 0 / 300% 100%
    no-repeat;
  -webkit-background-clip: text;
  background-clip: text;
  opacity: 0;
  pointer-events: none;
}
.ui-buttonc[data-variant="primary"] .ui-buttonc__label::after {
  --ui-btnc-shine: var(--ui-btnc-shine-on-solid);
}
.ui-buttonc[data-loading] .ui-buttonc__label {
  color: color-mix(in srgb, currentColor 50%, transparent);
}
.ui-buttonc[data-loading] .ui-buttonc__label::after {
  opacity: 1;
  animation: ui-buttonc-sweep calc(var(--ui-btnc-load) * 1.6) linear infinite;
}
.ui-buttonc__spinner {
  animation: ui-buttonc-spin 900ms linear infinite;
}

@keyframes ui-buttonc-label-in {
  from {
    opacity: 0;
    filter: blur(3px);
    transform: translateY(25%);
  }
}
@keyframes ui-buttonc-icon-in {
  from {
    opacity: 0;
    filter: blur(2px);
    transform: scale(0.7);
  }
}

@keyframes ui-buttonc-spin {
  to {
    transform: rotate(1turn);
  }
}

@keyframes ui-buttonc-sweep {
  from {
    background-position: 100% 0;
  }
  to {
    background-position: 0% 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  .ui-buttonc[data-ready] .ui-buttonc__label,
  .ui-buttonc[data-ready] .ui-buttonc__icon {
    animation: none;
  }
  .ui-buttonc {
    transition-duration: 1ms;
  }
  .ui-buttonc[data-loading] .ui-buttonc__label::after {
    animation: none;
    opacity: 0;
  }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-buttonc {
  /* primary inverts: a light chip with dark text */
  --ui-btnc-solid: var(--aui-primary, rgba(255, 255, 255, 0.9));
  --ui-btnc-solid-hover: rgba(255, 255, 255, 0.82);
  --ui-btnc-on-solid: var(--aui-on-primary, #161618);
  --ui-btnc-shine-on-solid: #ffffff;

  --ui-btnc-title: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-btnc-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-btnc-muted: var(--aui-muted, rgba(255, 255, 255, 0.62));
  --ui-btnc-icon: var(--aui-muted, rgba(255, 255, 255, 0.5));
  --ui-btnc-surface: var(--aui-surface, #1c1c1e);
  --ui-btnc-shadow: 0 0 0 0.5px var(--aui-border, rgba(255, 255, 255, 0.1)), 0 1px 2px 0 rgba(0, 0, 0, 0.4);
  --ui-btnc-shadow-hover: 0 0 0 0.5px var(--aui-border-strong, rgba(255, 255, 255, 0.16)), 0 1px 2px 0 rgba(0, 0, 0, 0.4);
  --ui-btnc-wash: rgba(255, 255, 255, 0.06);
  --ui-btnc-danger: var(--aui-danger, #ff8a7a);
  --ui-btnc-danger-bg: color-mix(in srgb, var(--aui-red, #ff6b5f) 14%, transparent);
  --ui-btnc-danger-bg-hover: color-mix(in srgb, var(--aui-red, #ff6b5f) 20%, transparent);
  --ui-btnc-shine: #ffffff;
  --ui-btnc-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
}

/* Hover of the primary button follows its fill – also a brand color from --aui-primary. Browsers without
   color-mix() (Safari before 16.2) keep the fixed hover above */
@supports (color: color-mix(in srgb, red 50%, transparent)) {
  .ui-buttonc {
    --ui-btnc-solid-hover: color-mix(in srgb, var(--ui-btnc-solid) 91%, transparent);
  }
}
`,ie=[`style`,`temperature`,`stability`,`similarity`],P=e=>Object.fromEntries(ie.filter(t=>e[t]!==void 0).map(t=>[t,e[t]]));async function F(e,t={}){let n=await fetch(`/api/${e}`,{method:`POST`,headers:{"content-type":`application/json`},body:JSON.stringify(t)}).catch(()=>{throw Error(`Không kết nối được studio. Kiểm tra cửa sổ đang chạy "npm start".`)}),r=await n.json();if(!n.ok)throw Error(r.error);return r}var I=e=>e instanceof Error?e.message:String(e);function ae({open:e,defaultOpen:t,onOpenChange:n,trigger:r,title:i,description:a,size:o=`md`,width:s,initialFocus:c,contained:l,children:u,footer:d,closeOnBackdrop:f=!0,closeButton:p=!0,closeLabel:m=`Close`,...h}){let[g,_,v]=le(e,t,n);return O.jsxs(O.Fragment,{children:[ue(r,g,_,v),O.jsx(ce,{...h,open:g,onDismiss:()=>_(!1),title:i,description:a,size:o,width:s,initialFocus:c,contained:l,closeOnBackdrop:f,opener:v,close:p?{label:m,onClick:()=>_(!1)}:void 0,footer:d,children:u})]})}function oe({open:e,defaultOpen:t,onOpenChange:n,trigger:r,title:i,description:a,size:o=`sm`,width:s,initialFocus:c,contained:u,children:d,confirmLabel:f=`Confirm`,cancelLabel:p=`Cancel`,onConfirm:m,onCancel:h,danger:g,..._}){let[v,y,b]=le(e,t,n),[x,S]=l.useState(!1),C=l.useRef(null),w=()=>{x||(h?.(),y(!1))},T=async()=>{if(x)return;let e=m?.();if(!e||typeof e.then!=`function`)return y(!1);S(!0);try{await e,y(!1)}catch{}finally{S(!1)}};return O.jsxs(O.Fragment,{children:[ue(r,v,y,b),O.jsx(ce,{..._,alert:!0,open:v,onDismiss:w,title:i,description:a,size:o,width:s,initialFocus:c??C,contained:u,closeOnBackdrop:!1,busy:x,opener:b,footer:O.jsxs(O.Fragment,{children:[O.jsx(`button`,{ref:C,type:`button`,className:`ui-dlgc__btn`,disabled:x,onClick:w,children:p}),O.jsxs(`button`,{type:`button`,className:`ui-dlgc__btn`,"data-tone":g?`danger`:`primary`,"data-busy":x||void 0,"aria-disabled":x||void 0,onClick:T,children:[O.jsx(`span`,{className:`ui-dlgc__btn-label`,children:f}),x&&O.jsx(`span`,{className:`ui-dlgc__spin`,"aria-hidden":`true`})]})]}),children:d})]})}var se=200;function ce({open:e,onDismiss:t,title:n,description:r,size:i=`md`,width:a,initialFocus:o,contained:s,closeOnBackdrop:c,opener:u,alert:d,busy:f,close:p,footer:m,children:h,className:g,style:_,...v}){let y=l.useId(),b=`${y}-title`,x=`${y}-desc`,S=l.useRef(null),C=l.useRef(null),w=l.useRef(t);w.current=t;let T=l.useRef(f);T.current=f;let E=l.useRef(e),[D,k]=l.useState(e),[A,j]=l.useState(!1),[M,ee]=l.useState(e);e!==M&&(ee(e),e?(k(!0),j(!1)):D&&j(!0)),l.useEffect(()=>{if(!A)return;let e=window.setTimeout(()=>{k(!1),j(!1)},R()?0:se);return()=>window.clearTimeout(e)},[A]),l.useLayoutEffect(()=>{let e=S.current;if(!D||!e)return;let t=u.current??document.activeElement;u.current=null;let n=!s;e.open||(n?e.showModal():e.show()),n&&function(){if(me++>0)return;let e=document.documentElement,t=window.innerWidth-e.clientWidth;z={overflow:e.style.overflow,gutter:e.style.scrollbarGutter},e.style.overflow=`hidden`,t>0&&(e.style.scrollbarGutter=`stable`)}(),(n||!E.current)&&(o?.current??e.querySelector(`[data-autofocus]`)??pe(e.querySelector(`.ui-dlgc__body`))??pe(e.querySelector(`.ui-dlgc__foot`))??pe(e)??C.current)?.focus({preventScroll:!0}),E.current=!1;let r=!1,i=0,a=t=>{let n=t instanceof Element?t.closest(`[aria-expanded="true"], :popover-open`):null;return!!n&&n!==e&&e.contains(n)},c=e=>{e.preventDefault(),r?r=!1:T.current||w.current()},l=()=>{if(!e.open){if(!T.current)return w.current();n?e.showModal():e.show()}},d=t=>{if(t.key===`Escape`){if(a(t.target)){r=!0,window.clearTimeout(i),i=window.setTimeout(()=>r=!1);return}t.stopPropagation(),!n&&!t.defaultPrevented&&c(t)}t.key===`Tab`&&!n&&function(e,t){let n=fe(t);if(!n.length)return e.preventDefault();let r=n[0],i=n[n.length-1],a=document.activeElement,o=!a||!n.includes(a);e.shiftKey&&(a===r||o)?(e.preventDefault(),i.focus()):!e.shiftKey&&(a===i||o)&&(e.preventDefault(),r.focus())}(t,e)};return e.addEventListener(`cancel`,c),e.addEventListener(`close`,l),e.addEventListener(`keydown`,d),()=>{window.clearTimeout(i),e.removeEventListener(`cancel`,c),e.removeEventListener(`close`,l),e.removeEventListener(`keydown`,d);let r=e.contains(document.activeElement);e.open&&e.close(),n&&function(){if(--me>0||!z)return;me=0;let e=document.documentElement;e.style.overflow=z.overflow,e.style.scrollbarGutter=z.gutter,z=null}();let a=document.activeElement;t?.isConnected&&(r||!a||a===document.body)&&t.focus({preventScroll:!0})}},[D]);let N=l.useRef(!1),te=e=>{let t=N.current&&e.target===e.currentTarget;if(N.current=!1,t&&!A){if(c&&!f)return w.current();R()||C.current?.animate([{transform:`scale(1)`},{transform:`scale(1.012)`},{transform:`scale(1)`}],{duration:240,easing:`ease-out`})}};if(!D)return null;let ne=a==null?void 0:{"--ui-dlgc-w":typeof a==`number`?`${a}px`:a};return O.jsxs(`dialog`,{...v,ref:S,className:[`ui-dlgc`,g].filter(Boolean).join(` `),style:_,role:d?`alertdialog`:v.role,"aria-modal":s?!0:void 0,"aria-labelledby":b,"aria-describedby":L(r)?x:v[`aria-describedby`],"aria-busy":f||void 0,"data-contained":s||void 0,"data-leaving":A||void 0,onPointerDown:e=>N.current=e.target===e.currentTarget,onClick:te,children:[O.jsx(`style`,{href:`ui-dialog-clean`,precedence:`default`,children:B}),O.jsxs(`div`,{ref:C,className:`ui-dlgc__panel`,"data-size":i,"data-alert":d||void 0,tabIndex:-1,style:ne,children:[O.jsxs(`div`,{className:`ui-dlgc__head`,children:[O.jsxs(`div`,{className:`ui-dlgc__heading`,children:[O.jsx(`h2`,{className:`ui-dlgc__title`,id:b,children:n}),L(r)&&O.jsx(`p`,{className:`ui-dlgc__desc`,id:x,children:r})]}),p&&O.jsx(`button`,{type:`button`,className:`ui-dlgc__close`,"aria-label":p.label,title:p.label,onClick:p.onClick,children:O.jsx(`svg`,{viewBox:`0 0 24 24`,fill:`none`,"aria-hidden":`true`,focusable:`false`,children:O.jsx(`path`,{d:`M18 6L6.00081 17.9992M17.9992 18L6 6.00085`,stroke:`currentColor`,strokeWidth:`1.9`,strokeLinecap:`round`,strokeLinejoin:`round`})})})]}),L(h)&&O.jsx(`div`,{className:`ui-dlgc__body`,children:h}),L(m)&&O.jsx(`div`,{className:`ui-dlgc__foot`,children:m})]})]})}function le(e,t,n){let[r,i]=l.useState(t??!1),a=l.useRef(null),o=e!==void 0,s=o?e:r;return[s,e=>{e!==s&&(o||i(e),n?.(e))},a]}function ue(e,t,n,r){return l.isValidElement(e)?l.cloneElement(e,{"aria-haspopup":`dialog`,"aria-expanded":t,onClick:t=>{e.props.onClick?.(t),t.defaultPrevented||(r.current=t.currentTarget,n(!0))}}):null}var L=e=>e!=null&&typeof e!=`boolean`&&e!==``,R=()=>typeof window<`u`&&window.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches,de=`input, textarea, select, button, [href], [tabindex], [contenteditable='true']`,fe=e=>e?[...e.querySelectorAll(de)].filter(e=>e.tabIndex>=0&&!e.disabled&&e.getClientRects().length>0):[],pe=e=>fe(e)[0]??null,me=0,z=null,B=`
/* Colors and motion as variables – override them on .ui-dlgc (see Theming in the docs) */
.ui-dlgc {
  --ui-dlgc-scrim: rgba(0, 0, 0, 0.16);
  --ui-dlgc-surface: var(--aui-overlay, var(--aui-surface, #ffffff));
  --ui-dlgc-strong: var(--aui-ink, #000000);
  --ui-dlgc-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-dlgc-text: rgba(0, 0, 0, 0.61);
  --ui-dlgc-icon: var(--aui-muted, rgba(0, 0, 0, 0.45));
  --ui-dlgc-line: var(--aui-border, rgba(0, 0, 0, 0.07));
  --ui-dlgc-wash: rgba(0, 0, 0, 0.04);
  --ui-dlgc-shadow: var(--aui-shadow-popover, 0 0 0 0.5px var(--aui-border-strong, rgba(0, 0, 0, 0.1)), 0 24px 48px -12px rgba(0, 0, 0, 0.22), 0 4px 12px -4px rgba(0, 0, 0, 0.06));
  --ui-dlgc-btn: var(--aui-surface, #ffffff);
  --ui-dlgc-btn-shadow: 0 0 0 0.5px var(--aui-border, rgba(0, 0, 0, 0.06)), 0 1px 1px -1px rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --ui-dlgc-btn-shadow-hover: 0 0 0 0.5px var(--aui-border-strong, rgba(0, 0, 0, 0.1)), 0 1px 1px -1px rgba(0, 0, 0, 0.12), 0 1px 3px 0 rgba(0, 0, 0, 0.07);
  --ui-dlgc-solid: var(--aui-primary, rgba(0, 0, 0, 0.88));
  --ui-dlgc-solid-hover: rgba(0, 0, 0, 0.8);
  --ui-dlgc-on-solid: var(--aui-on-primary, #fcfcfc);
  --ui-dlgc-danger: var(--aui-danger, #c4320a);
  --ui-dlgc-danger-bg: rgba(240, 68, 56, 0.08);
  --ui-dlgc-danger-bg-hover: rgba(240, 68, 56, 0.13);
  --ui-dlgc-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-dlgc-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));

  /* The layer: the whole window (or its frame when contained), dimmed, the card in the middle */
  position: fixed;
  inset: 0;
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  max-width: none;
  max-height: none;
  margin: 0;
  padding: 24px 16px;
  border: 0;
  background: var(--ui-dlgc-scrim);
  color: var(--ui-dlgc-ink);
  overflow: hidden;
  overscroll-behavior: contain;
  container: ui-dlgc / size;
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  line-height: 20px;
  font-weight: 400;
  text-align: start;
  -webkit-font-smoothing: antialiased;
  animation: ui-dlgc-scrim 180ms ease both;
}
.ui-dlgc:not([open]) { display: none; }
.ui-dlgc::backdrop { background: transparent; }
.ui-dlgc[data-contained] { position: absolute; z-index: 70; }
.ui-dlgc *, .ui-dlgc *::before, .ui-dlgc *::after { box-sizing: border-box; }

/* The card: white with a 0.5px edge and a soft drop; the header and the actions stay, the content scrolls */
.ui-dlgc__panel {
  --ui-dlgc-w: 480px;
  position: relative;
  display: flex;
  flex-direction: column;
  width: var(--ui-dlgc-w);
  max-width: 100%;
  max-height: 100%;
  min-height: 0;
  border-radius: calc(var(--aui-radius-lg, 10px) + 4px);
  background: var(--ui-dlgc-surface);
  box-shadow: var(--ui-dlgc-shadow);
  /* Normally only the content scrolls; when even the title and the actions don't fit (a short frame, a phone on its
     side) the whole card scrolls, so the actions stay reachable */
  overflow: hidden auto;
  animation: ui-dlgc-in 240ms var(--ui-dlgc-ease) both;
}
.ui-dlgc__panel[data-size="sm"] { --ui-dlgc-w: 400px; }
.ui-dlgc__panel[data-size="lg"] { --ui-dlgc-w: 720px; }
.ui-dlgc__panel:focus { outline: none; }

/* Title and quiet line; the × sits on the title's first line */
.ui-dlgc__head {
  display: flex;
  flex: none;
  align-items: flex-start;
  gap: 12px;
  padding-block: 16px 0;
  padding-inline: 20px 12px;
}
.ui-dlgc__head:not(:has(.ui-dlgc__close)) { padding-inline-end: 20px; }
.ui-dlgc__head:last-child { padding-bottom: 20px; }
.ui-dlgc__panel[data-alert] .ui-dlgc__head { padding-top: 20px; }
.ui-dlgc__heading { display: grid; flex: 1; gap: 4px; min-width: 0; }
.ui-dlgc__title { margin: 0; font-size: 15px; line-height: 22px; font-weight: 500; letter-spacing: -0.005em; color: var(--ui-dlgc-strong); overflow-wrap: anywhere; }
.ui-dlgc__desc { margin: 0; color: var(--ui-dlgc-text); overflow-wrap: anywhere; }

.ui-dlgc__close {
  position: relative;
  display: grid;
  flex: none;
  place-items: center;
  width: 28px;
  height: 28px;
  margin: -3px 0 0;
  padding: 0;
  border: 0;
  border-radius: var(--aui-radius, 6px);
  background: transparent;
  color: var(--ui-dlgc-icon);
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  transition: background-color 140ms ease, color 140ms ease, transform 160ms var(--ui-dlgc-ease);
}
.ui-dlgc__close svg { display: block; width: 15px; height: 15px; }
.ui-dlgc__close:hover { background: var(--ui-dlgc-wash); color: var(--ui-dlgc-ink); }
.ui-dlgc__close:active { transform: scale(0.94); }

/*
 * The content scrolls between the fixed header and footer. A hairline shows at the top once it is scrolled and at
 * the bottom while there is more – drawn by covers that scroll along with the content, so no script is needed
 */
.ui-dlgc__body {
  flex: 1 1 auto;
  min-height: 0;
  padding: 12px 20px 20px;
  overflow: auto;
  overscroll-behavior: contain;
  overflow-wrap: anywhere;
  background:
    linear-gradient(var(--ui-dlgc-surface) 0 0) top / 100% 2px no-repeat local,
    linear-gradient(var(--ui-dlgc-surface) 0 0) bottom / 100% 2px no-repeat local,
    linear-gradient(var(--ui-dlgc-line) 0 0) top / 100% 1px no-repeat scroll,
    linear-gradient(var(--ui-dlgc-line) 0 0) bottom / 100% 1px no-repeat scroll,
    var(--ui-dlgc-surface);
}

/* The actions, aligned to the end; they wrap onto a second line rather than squeezing */
.ui-dlgc__foot {
  display: flex;
  flex: none;
  flex-wrap: wrap;
  align-items: center;
  justify-content: flex-end;
  gap: 8px;
  padding: 0 16px 16px;
}
.ui-dlgc__body + .ui-dlgc__foot { padding-top: 0; }
.ui-dlgc__head + .ui-dlgc__foot { padding-top: 20px; }

/* AlertDialog's own two buttons – the clean Button's secondary, dark chip and red fill */
.ui-dlgc__btn {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 28px;
  min-width: 0;
  max-width: 100%;
  margin: 0;
  padding: 0 10px;
  border: 0;
  border-radius: var(--aui-radius, 6px);
  background: var(--ui-dlgc-btn);
  box-shadow: var(--ui-dlgc-btn-shadow);
  color: var(--ui-dlgc-strong);
  font: inherit;
  font-weight: 500;
  white-space: nowrap;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  transition: background-color 140ms ease, box-shadow 140ms ease, color 140ms ease, transform 160ms var(--ui-dlgc-ease), opacity 140ms ease;
}
.ui-dlgc__btn:hover:not(:disabled) { box-shadow: var(--ui-dlgc-btn-shadow-hover); }
.ui-dlgc__btn[data-tone="primary"] { background: var(--ui-dlgc-solid); box-shadow: none; color: var(--ui-dlgc-on-solid); }
.ui-dlgc__btn[data-tone="primary"]:hover { background: var(--ui-dlgc-solid-hover); box-shadow: none; }
.ui-dlgc__btn[data-tone="danger"] { background: var(--ui-dlgc-danger-bg); box-shadow: none; color: var(--ui-dlgc-danger); }
.ui-dlgc__btn[data-tone="danger"]:hover { background: var(--ui-dlgc-danger-bg-hover); box-shadow: none; }
.ui-dlgc__btn:active:not(:disabled):not([data-busy]) { transform: scale(0.97); }
.ui-dlgc__btn:disabled { opacity: 0.4; cursor: default; }
.ui-dlgc__btn-label { overflow: hidden; text-overflow: ellipsis; }
/* Busy: the label keeps the width, a small arc turns in its place */
.ui-dlgc__btn[data-busy] { cursor: progress; }
.ui-dlgc__btn[data-busy] .ui-dlgc__btn-label { visibility: hidden; }
.ui-dlgc__spin {
  position: absolute;
  inset: 0;
  width: 14px;
  height: 14px;
  margin: auto;
  border: 1.5px solid currentColor;
  border-inline-end-color: transparent;
  border-radius: 50%;
  animation: ui-dlgc-turn 700ms linear infinite;
}

.ui-dlgc :is(.ui-dlgc__close, .ui-dlgc__btn):focus-visible {
  outline: 2px solid var(--ui-dlgc-focus);
  outline-offset: 2px;
}

/* The way out: the backdrop fades, the card shrinks a little as it goes */
.ui-dlgc[data-leaving] { pointer-events: none; animation: ui-dlgc-scrim-out ${se}ms ease both; }
.ui-dlgc[data-leaving] .ui-dlgc__panel { animation: ui-dlgc-out 150ms ease-in both; }

@keyframes ui-dlgc-scrim { from { background-color: transparent; } }
@keyframes ui-dlgc-scrim-out { to { background-color: transparent; } }
@keyframes ui-dlgc-in { from { opacity: 0; transform: translateY(6px) scale(0.97); } }
@keyframes ui-dlgc-out { to { opacity: 0; transform: scale(0.98); } }
@keyframes ui-dlgc-sheet-in { from { transform: translateY(100%); } }
@keyframes ui-dlgc-sheet-out { to { transform: translateY(100%); } }
@keyframes ui-dlgc-turn { to { transform: rotate(1turn); } }

/*
 * Phones (or a narrow frame): a sheet from the bottom – full width, the actions within the thumb's reach and above
 * the home bar, the content scrolling under the title
 */
@container ui-dlgc (max-width: 520px) {
  .ui-dlgc__panel {
    /* Out over the layer's padding to the edges and the bottom; at least 40px of backdrop stay above it */
    width: calc(100% + 32px);
    max-width: none;
    max-height: calc(100% + 8px);
    margin: auto -16px -24px;
    border-end-start-radius: 0;
    border-end-end-radius: 0;
    animation: ui-dlgc-sheet-in 320ms var(--ui-dlgc-ease) both;
  }
  .ui-dlgc__foot, .ui-dlgc__head:last-child { padding-bottom: max(16px, env(safe-area-inset-bottom)); }
  .ui-dlgc__panel[data-alert] .ui-dlgc__btn { flex: 1 1 0; }
  .ui-dlgc[data-leaving] .ui-dlgc__panel { animation: ui-dlgc-sheet-out ${se}ms cubic-bezier(0.4, 0, 1, 1) both; }
}

/* Touch screens: bigger targets – the look stays */
@media (pointer: coarse) {
  .ui-dlgc__btn { height: 36px; padding: 0 14px; }
  .ui-dlgc__close { width: 32px; height: 32px; margin: -5px -2px 0 0; }
}

@media (prefers-reduced-motion: reduce) {
  .ui-dlgc, .ui-dlgc__panel, .ui-dlgc[data-leaving], .ui-dlgc[data-leaving] .ui-dlgc__panel { animation-duration: 1ms; }
  .ui-dlgc__spin { animation-duration: 1.6s; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-dlgc {
  --ui-dlgc-scrim: rgba(0, 0, 0, 0.5);
  --ui-dlgc-surface: var(--aui-overlay, var(--aui-surface, #1b1b1e));
  --ui-dlgc-strong: var(--aui-ink, #ffffff);
  --ui-dlgc-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-dlgc-text: rgba(255, 255, 255, 0.62);
  --ui-dlgc-icon: var(--aui-muted, rgba(255, 255, 255, 0.46));
  --ui-dlgc-line: var(--aui-border, rgba(255, 255, 255, 0.08));
  --ui-dlgc-wash: rgba(255, 255, 255, 0.06);
  --ui-dlgc-shadow: var(--aui-shadow-popover, 0 0 0 0.5px var(--aui-border-strong, rgba(255, 255, 255, 0.14)), 0 24px 48px -12px rgba(0, 0, 0, 0.6));
  --ui-dlgc-btn: #232326;
  --ui-dlgc-btn-shadow: 0 0 0 0.5px var(--aui-border, rgba(255, 255, 255, 0.12)), 0 1px 2px rgba(0, 0, 0, 0.4);
  --ui-dlgc-btn-shadow-hover: 0 0 0 0.5px var(--aui-border-strong, rgba(255, 255, 255, 0.18)), 0 1px 3px rgba(0, 0, 0, 0.45);
  --ui-dlgc-solid: var(--aui-primary, rgba(255, 255, 255, 0.9));
  --ui-dlgc-solid-hover: rgba(255, 255, 255, 0.82);
  --ui-dlgc-on-solid: var(--aui-on-primary, #161618);
  --ui-dlgc-danger: var(--aui-danger, #ff8a7a);
  --ui-dlgc-danger-bg: rgba(255, 107, 95, 0.14);
  --ui-dlgc-danger-bg-hover: rgba(255, 107, 95, 0.2);
  --ui-dlgc-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
  color-scheme: dark;
}

/* Hover of the dark chip follows its fill – also a brand color from --aui-primary */
@supports (color: color-mix(in srgb, red 50%, transparent)) {
  .ui-dlgc { --ui-dlgc-solid-hover: color-mix(in srgb, var(--ui-dlgc-solid) 91%, transparent); }
}
`;function he({label:e,hint:t,error:n,prefix:r,suffix:i,size:a=`md`,optional:o=!1,clearable:s=!1,copyable:c=!1,counter:u=!1,onClear:d,onKeyDown:f,className:p,inputClassName:m,id:h,type:g=`text`,value:_,defaultValue:v,onChange:y,disabled:b,readOnly:x,maxLength:S,ref:C,"aria-describedby":w,...T}){let E=l.useId(),D=h??`${E}-input`,k=`${E}-message`,A=`${E}-count`,j=l.useRef(null),[M,ee]=l.useState(String(v??``)),N=_==null?M:String(_),te=g===`password`,[ne,re]=l.useState(!1),[ie,P]=l.useState(!1),F=l.useRef(0);l.useEffect(()=>()=>window.clearTimeout(F.current),[]);let I=!!n||T[`aria-invalid`]===!0||T[`aria-invalid`]===`true`,ae=_e(n)?n:_e(t)?t:null,oe=u&&typeof S==`number`,se=e==null&&!T[`aria-label`]&&!T[`aria-labelledby`]&&typeof T.placeholder==`string`?T.placeholder:void 0;l.useEffect(()=>{let e=j.current?.form;if(!e||_!==void 0)return;let t=()=>window.setTimeout(()=>ee(j.current?.value??``));return e.addEventListener(`reset`,t),()=>e.removeEventListener(`reset`,t)},[_]);let ce=s&&!b&&!x&&N.length>0,le=ge.includes(a)?a:`md`,ue=()=>{let e=j.current;e&&(Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,`value`)?.set?.call(e,``),e.dispatchEvent(new Event(`input`,{bubbles:!0})),e.focus(),d?.())},L=async()=>{try{await navigator.clipboard.writeText(N)}catch{j.current?.select();return}P(!0),window.clearTimeout(F.current),F.current=window.setTimeout(()=>P(!1),1600)};return O.jsxs(`div`,{className:[`ui-tfc`,p].filter(Boolean).join(` `),"data-size":le,"data-invalid":I||void 0,"data-disabled":b||void 0,"data-readonly":x||void 0,children:[O.jsx(`style`,{href:`ui-text-field-clean`,precedence:`default`,children:Ce}),e!=null&&O.jsxs(`div`,{className:`ui-tfc__head`,children:[O.jsx(`label`,{className:`ui-tfc__label`,htmlFor:D,children:e}),o&&O.jsx(`span`,{className:`ui-tfc__optional`,children:`Không bắt buộc`})]}),O.jsxs(`div`,{className:`ui-tfc__box`,onPointerDown:e=>{e.target===j.current||e.target.closest(`button`)||(e.preventDefault(),j.current?.focus())},children:[r!=null&&O.jsx(`span`,{className:`ui-tfc__affix`,"data-side":`start`,children:typeof r==`string`?O.jsx(`span`,{className:`ui-tfc__affix-text`,children:r}):r}),O.jsx(`input`,{...T,ref:e=>{j.current=e,typeof C==`function`?C(e):C&&(C.current=e)},id:D,className:[`ui-tfc__input`,m].filter(Boolean).join(` `),type:te&&ne?`text`:g,value:_,defaultValue:v,disabled:b,readOnly:x,maxLength:S,"aria-label":T[`aria-label`]??se,"aria-invalid":I||void 0,"aria-describedby":[w,ae?k:null,oe?A:null].filter(Boolean).join(` `)||void 0,dir:T.dir??`auto`,"data-revealed":te?ne?`true`:`false`:void 0,onKeyDown:e=>{e.key===`Escape`&&ce&&(e.preventDefault(),ue()),f?.(e)},onChange:e=>{_===void 0&&ee(e.target.value),y?.(e)}}),i!=null&&O.jsx(`span`,{className:`ui-tfc__affix`,"data-side":`end`,children:i}),ce&&O.jsx(`button`,{type:`button`,className:`ui-tfc__action`,"aria-label":`Xóa chữ`,tabIndex:-1,onClick:ue,children:O.jsx(ve,{})}),te&&!b&&O.jsx(`button`,{type:`button`,className:`ui-tfc__action`,"aria-label":ne?`Ẩn key`:`Hiện key`,"aria-pressed":ne,onClick:()=>re(e=>!e),children:O.jsx(`span`,{className:`ui-tfc__swap`,children:ne?O.jsx(be,{}):O.jsx(ye,{})},ne?`hide`:`show`)}),c&&O.jsx(`button`,{type:`button`,className:`ui-tfc__action`,"data-copied":ie||void 0,"aria-label":ie?`Đã sao chép`:`Sao chép`,onClick:L,disabled:b||!N,children:O.jsx(`span`,{className:`ui-tfc__swap`,children:ie?O.jsx(Se,{}):O.jsx(xe,{})},ie?`done`:`copy`)}),c&&O.jsx(`span`,{className:`ui-tfc__sr`,role:`status`,children:ie?`Đã sao chép`:``})]}),(ae||oe)&&O.jsxs(`div`,{className:`ui-tfc__foot`,children:[O.jsx(`p`,{className:`ui-tfc__message`,id:k,dir:`auto`,"aria-live":_e(n)?`polite`:void 0,children:ae},_e(n)?`error`:`hint`),oe&&O.jsxs(`span`,{className:`ui-tfc__count`,id:A,"data-full":N.length===S||void 0,"data-over":N.length>S||void 0,children:[N.length,`/`,S]})]})]})}var ge=[`sm`,`md`,`lg`],_e=e=>e!=null&&typeof e!=`boolean`&&e!==``;function ve(){return O.jsx(`svg`,{viewBox:`0 0 24 24`,width:`16`,height:`16`,fill:`currentColor`,"aria-hidden":`true`,children:O.jsx(`path`,{d:`M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25Zm3.53 12.22a.75.75 0 1 1-1.06 1.06L12 13.06l-2.47 2.47a.75.75 0 0 1-1.06-1.06L10.94 12 8.47 9.53a.75.75 0 0 1 1.06-1.06L12 10.94l2.47-2.47a.75.75 0 1 1 1.06 1.06L13.06 12l2.47 2.47Z`})})}function ye(){return O.jsxs(`svg`,{viewBox:`0 0 24 24`,width:`16`,height:`16`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.6`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:[O.jsx(`path`,{d:`M21.544 11.045C21.848 11.471 22 11.685 22 12c0 .316-.152.529-.456.955C20.178 14.871 16.689 19 12 19c-4.69 0-8.178-4.13-9.544-6.045C2.152 12.529 2 12.315 2 12c0-.316.152-.529.456-.955C3.822 9.129 7.311 5 12 5c4.69 0 8.178 4.13 9.544 6.045Z`}),O.jsx(`path`,{d:`M15 12a3 3 0 1 0-6 0 3 3 0 0 0 6 0Z`})]})}function be(){return O.jsxs(`svg`,{viewBox:`0 0 24 24`,width:`16`,height:`16`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.6`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:[O.jsx(`path`,{d:`M19.439 15.439c.996-.91 1.719-1.82 2.105-2.36.304-.426.456-.64.456-.955 0-.316-.152-.529-.456-.955C20.178 9.253 16.689 5.124 12 5.124c-.908 0-1.77.155-2.582.418M6.74 6.869c-2.09 1.267-3.6 3.083-4.284 4.04-.304.426-.456.64-.456.955 0 .316.152.529.456.955C3.822 14.735 7.311 18.864 12 18.864c2.008 0 3.786-.757 5.26-1.746`}),O.jsx(`path`,{d:`M9.858 10a2.98 2.98 0 0 0-.858 2.124 3 3 0 0 0 5.124 2.12M3 3l18 18`})]})}function xe(){return O.jsxs(`svg`,{viewBox:`0 0 24 24`,width:`16`,height:`16`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.6`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:[O.jsx(`path`,{d:`M9 15c0-2.828 0-4.243.879-5.121C10.757 9 12.172 9 15 9h1c2.828 0 4.243 0 5.121.879C22 10.757 22 12.172 22 15v1c0 2.828 0 4.243-.879 5.121C20.243 22 18.828 22 16 22h-1c-2.828 0-4.243 0-5.121-.879C9 20.243 9 18.828 9 16v-1Z`}),O.jsx(`path`,{d:`M17 9c-.003-2.957-.047-4.489-.908-5.538a4 4 0 0 0-.554-.554C14.43 2 12.788 2 9.5 2c-3.287 0-4.931 0-6.038.908a4 4 0 0 0-.554.554C2 4.57 2 6.212 2 9.5c0 3.287 0 4.931.908 6.038a4 4 0 0 0 .554.554c1.05.86 2.58.906 5.538.908`})]})}function Se(){return O.jsx(`svg`,{viewBox:`0 0 24 24`,width:`16`,height:`16`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.8`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:O.jsx(`path`,{className:`ui-tfc__check`,d:`M5 12.5 9.5 17 19 7`,pathLength:1})})}var Ce=`
/* Colors and motion as variables – override them on .ui-tfc (see Theming in the docs) */
.ui-tfc {
  --ui-tfc-title: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-tfc-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-tfc-muted: var(--aui-muted, rgba(0, 0, 0, 0.61));
  --ui-tfc-subtle: var(--aui-muted, rgba(0, 0, 0, 0.45));
  --ui-tfc-faint: var(--aui-placeholder, rgba(0, 0, 0, 0.3));
  --ui-tfc-icon: var(--aui-muted, rgba(0, 0, 0, 0.447));
  --ui-tfc-surface: var(--aui-surface, #ffffff);
  --ui-tfc-wash: rgba(0, 0, 0, 0.04);
  --ui-tfc-readonly: rgba(0, 0, 0, 0.02);
  --ui-tfc-shadow: 0 0 0 0.5px var(--aui-border, rgba(0, 0, 0, 0.08)), 0 1px 1px -1px rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --ui-tfc-shadow-hover: 0 0 0 0.5px var(--aui-border-strong, rgba(0, 0, 0, 0.13)), 0 1px 1px -1px rgba(0, 0, 0, 0.12), 0 1px 2px 0 rgba(0, 0, 0, 0.06);
  --ui-tfc-shadow-focus: 0 0 0 1px var(--aui-border-strong, rgba(0, 0, 0, 0.28)), 0 1px 2px 0 rgba(0, 0, 0, 0.06);
  --ui-tfc-danger: var(--aui-danger, #c4320a);
  --ui-tfc-danger-edge: color-mix(in srgb, var(--aui-red, #f04438) 55%, transparent);
  --ui-tfc-danger-edge-focus: rgba(229, 72, 77, 0.8);
  --ui-tfc-success: var(--aui-success, #1e8a4f);
  --ui-tfc-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-tfc-ease: cubic-bezier(0.22, 1, 0.36, 1);

  --h: 32px;
  --px: 10px;
  --fs: 13px;
  --radius: var(--aui-radius, 7px);

  display: flex;
  flex-direction: column;
  gap: 6px;
  min-width: 0;
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  line-height: 20px;
  color: var(--ui-tfc-ink);
  -webkit-font-smoothing: antialiased;
}
.ui-tfc[data-size="sm"] { --h: 28px; --px: 8px; --fs: 13px; --radius: calc(var(--aui-radius, 7px) - 1px); }
.ui-tfc[data-size="lg"] { --h: 36px; --px: 12px; --fs: 14px; --radius: calc(var(--aui-radius, 7px) + 1px); }
/* Touch screens: a comfortable tap height, and 16px text so iOS doesn't zoom in on focus */
@media (pointer: coarse) {
  .ui-tfc { --fs: 16px; }
  .ui-tfc[data-size="sm"] { --h: 34px; }
  .ui-tfc[data-size="md"] { --h: 38px; }
  .ui-tfc[data-size="lg"] { --h: 40px; }
}

.ui-tfc__head { display: flex; align-items: baseline; gap: 6px; min-width: 0; }
.ui-tfc__label { min-width: 0; font-weight: 500; color: var(--ui-tfc-title); overflow-wrap: anywhere; cursor: default; }
.ui-tfc__optional { flex: none; font-size: 12px; line-height: 16px; color: var(--ui-tfc-subtle); }

/* The box: white, a hairline shadow as its edge; hover and focus only make that edge firmer */
.ui-tfc__box {
  display: flex;
  align-items: center;
  gap: 6px;
  box-sizing: border-box;
  height: var(--h);
  min-width: 0;
  padding-block: 0;
  padding-inline: var(--px) calc(var(--px) - 4px);
  border-radius: var(--radius);
  background: var(--ui-tfc-surface);
  box-shadow: var(--ui-tfc-shadow);
  cursor: text;
  transition: box-shadow 140ms ease, background-color 140ms ease;
}
/* Without a button at the end, both sides sit at the same distance */
.ui-tfc__box:not(:has(.ui-tfc__action)) { padding-inline-end: var(--px); }
.ui-tfc__box:hover { box-shadow: var(--ui-tfc-shadow-hover); }
.ui-tfc__box:focus-within { box-shadow: var(--ui-tfc-shadow-focus); }
.ui-tfc[data-invalid] .ui-tfc__box { box-shadow: 0 0 0 1px var(--ui-tfc-danger-edge), 0 1px 2px 0 rgba(0, 0, 0, 0.05); }
.ui-tfc[data-invalid] .ui-tfc__box:focus-within { box-shadow: 0 0 0 1px var(--ui-tfc-danger-edge-focus), 0 1px 2px 0 rgba(0, 0, 0, 0.05); }
.ui-tfc[data-readonly] .ui-tfc__box { background: var(--ui-tfc-readonly); box-shadow: 0 0 0 0.5px rgba(0, 0, 0, 0.08); cursor: default; }
.ui-tfc[data-disabled] .ui-tfc__box { background: var(--ui-tfc-readonly); box-shadow: 0 0 0 0.5px rgba(0, 0, 0, 0.06); cursor: not-allowed; }
.ui-tfc[data-disabled] { opacity: 0.55; }
.ui-tfc[data-invalid] .ui-tfc__box { animation: ui-tfc-nudge 320ms var(--ui-tfc-ease); }

.ui-tfc__input {
  flex: 1;
  min-width: 0;
  height: 100%;
  margin: 0;
  padding: 0;
  border: 0;
  outline: 0;
  background: transparent;
  font: inherit;
  font-size: var(--fs);
  color: var(--ui-tfc-ink);
  text-overflow: ellipsis;
  -webkit-appearance: none;
  appearance: none;
}
/* Next to a prefix or suffix the value keeps at least 6em – they shrink first */
.ui-tfc__box:has(> .ui-tfc__affix) .ui-tfc__input { flex: 1 0 6em; min-width: 6em; }
.ui-tfc__input::placeholder { color: var(--ui-tfc-faint); opacity: 1; }
.ui-tfc__input:disabled { cursor: not-allowed; }
.ui-tfc__input[type="search"]::-webkit-search-cancel-button { display: none; }
.ui-tfc__input[type="number"] { -moz-appearance: textfield; font-variant-numeric: tabular-nums; }
.ui-tfc__input[type="number"]::-webkit-inner-spin-button,
.ui-tfc__input[type="number"]::-webkit-outer-spin-button { -webkit-appearance: none; margin: 0; }
/* Revealing a password: the characters come out of a short blur */
.ui-tfc__input[data-revealed] { animation: ui-tfc-reveal 260ms var(--ui-tfc-ease); }
.ui-tfc__input[data-revealed="false"] { animation-name: ui-tfc-reveal-hide; }

/* Prefix and suffix: quiet text or an icon inside the box */
.ui-tfc__affix {
  display: inline-flex;
  flex: 0 1 auto;
  align-items: center;
  min-width: 0;
  max-width: 70%;
  font-size: var(--fs);
  color: var(--ui-tfc-subtle);
  white-space: nowrap;
  user-select: none;
  overflow: hidden;
  text-overflow: ellipsis;
}
/* Text right against the value, as if it were part of it ("https://" + "acme") */
.ui-tfc__affix[data-side="start"] { margin-inline-end: -6px; }
.ui-tfc__affix[data-side="end"] { max-width: 40%; margin-inline-start: -6px; }
/* A long prefix loses its start: "…/workspaces/" stays next to the value */
.ui-tfc__affix-text { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.ui-tfc__affix[data-side="start"]:dir(ltr) .ui-tfc__affix-text { direction: rtl; text-align: left; }
.ui-tfc__affix[data-side="start"]:dir(ltr) .ui-tfc__affix-text::after { content: "\\200E"; }
/* An icon keeps its distance */
.ui-tfc__affix[data-side]:has(> svg) { margin: 0; color: var(--ui-tfc-icon); }
.ui-tfc__affix > svg { display: block; width: 16px; height: 16px; flex: none; }

/* Clear, reveal and copy: small ghost buttons at the end */
.ui-tfc__action {
  display: grid;
  place-items: center;
  flex: none;
  width: calc(var(--h) - 8px);
  height: calc(var(--h) - 8px);
  position: relative;
  max-width: 26px;
  max-height: 26px;
  margin: 0;
  padding: 0;
  border: 0;
  border-radius: 5px;
  background: transparent;
  color: var(--ui-tfc-icon);
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  transition: background-color 140ms ease, color 140ms ease;
}
.ui-tfc__action + .ui-tfc__action { margin-left: -4px; }
/* Touch screens: bigger buttons and a hit area that reaches past them */
@media (pointer: coarse) {
  .ui-tfc__action { width: 32px; height: 32px; max-width: none; max-height: none; }
  .ui-tfc__action::before { content: ""; position: absolute; inset: -4px; }
}
.ui-tfc__action:hover:not(:disabled) { background: var(--ui-tfc-wash); color: var(--ui-tfc-ink); }
.ui-tfc__action:focus-visible { outline: 2px solid var(--ui-tfc-focus); outline-offset: -2px; }
.ui-tfc__action:disabled { opacity: 0.4; cursor: default; }
.ui-tfc__action[data-copied] { color: var(--ui-tfc-success); }
.ui-tfc__action svg { display: block; }
.ui-tfc__swap { display: grid; animation: ui-tfc-swap 280ms var(--ui-tfc-ease); }
.ui-tfc__check { stroke-dasharray: 1; animation: ui-tfc-draw 320ms 60ms var(--ui-tfc-ease) both; }

/* Under the field: the hint, or the error in its place, and the count */
.ui-tfc__foot { display: flex; align-items: flex-start; gap: 12px; min-width: 0; }
.ui-tfc__message {
  flex: 1;
  min-width: 0;
  margin: 0;
  font-size: 12px;
  line-height: 16px;
  color: var(--ui-tfc-subtle);
  overflow-wrap: anywhere;
  animation: ui-tfc-message 260ms var(--ui-tfc-ease);
}
.ui-tfc[data-invalid] .ui-tfc__message { color: var(--ui-tfc-danger); }
.ui-tfc__count { flex: none; margin-left: auto; font-size: 12px; line-height: 16px; font-variant-numeric: tabular-nums; color: var(--ui-tfc-faint); transition: color 140ms ease; }
.ui-tfc__count[data-over] { color: var(--ui-tfc-danger); }
.ui-tfc__sr { position: absolute; width: 1px; height: 1px; margin: -1px; padding: 0; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; border: 0; }
.ui-tfc__count[data-full] { color: var(--ui-tfc-muted); }

@keyframes ui-tfc-nudge {
  30% { transform: translateX(-3px); }
  65% { transform: translateX(2px); }
}
@keyframes ui-tfc-message {
  from { opacity: 0; transform: translateY(-3px); filter: blur(2px); }
}
@keyframes ui-tfc-reveal {
  from { filter: blur(4px); opacity: 0.4; }
}
@keyframes ui-tfc-reveal-hide {
  from { filter: blur(3px); opacity: 0.5; }
}
@keyframes ui-tfc-swap {
  from { opacity: 0; transform: scale(0.6); filter: blur(2px); }
}
@keyframes ui-tfc-draw {
  from { stroke-dashoffset: 1; }
  to { stroke-dashoffset: 0; }
}

@media (prefers-reduced-motion: reduce) {
  .ui-tfc *, .ui-tfc[data-invalid] .ui-tfc__box { animation-duration: 1ms !important; }
  .ui-tfc__box { transition-duration: 1ms; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-tfc {
  --ui-tfc-title: var(--aui-ink, rgba(255, 255, 255, 0.92));
  --ui-tfc-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-tfc-muted: var(--aui-muted, rgba(255, 255, 255, 0.62));
  --ui-tfc-subtle: var(--aui-muted, rgba(255, 255, 255, 0.46));
  --ui-tfc-faint: var(--aui-placeholder, rgba(255, 255, 255, 0.3));
  --ui-tfc-icon: var(--aui-muted, rgba(255, 255, 255, 0.5));
  --ui-tfc-surface: var(--aui-surface, #1c1c1e);
  --ui-tfc-wash: rgba(255, 255, 255, 0.07);
  --ui-tfc-readonly: rgba(255, 255, 255, 0.03);
  --ui-tfc-shadow: 0 0 0 0.5px var(--aui-border, rgba(255, 255, 255, 0.14)), 0 1px 2px 0 rgba(0, 0, 0, 0.4);
  --ui-tfc-shadow-hover: 0 0 0 0.5px var(--aui-border-strong, rgba(255, 255, 255, 0.2)), 0 1px 2px 0 rgba(0, 0, 0, 0.4);
  --ui-tfc-shadow-focus: 0 0 0 1px var(--aui-border-strong, rgba(255, 255, 255, 0.3)), 0 1px 2px 0 rgba(0, 0, 0, 0.4);
  --ui-tfc-danger: var(--aui-danger, #ff8a7a);
  --ui-tfc-danger-edge: color-mix(in srgb, var(--aui-red, #ff6b5f) 50%, transparent);
  --ui-tfc-danger-edge-focus: rgba(255, 99, 105, 0.75);
  --ui-tfc-success: var(--aui-success, #7dcf9f);
  --ui-tfc-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
}
:where(.dark, [data-theme="dark"]) .ui-tfc[data-readonly] .ui-tfc__box,
:where(.dark, [data-theme="dark"]) .ui-tfc[data-disabled] .ui-tfc__box { box-shadow: 0 0 0 0.5px rgba(255, 255, 255, 0.12); }
`;function we({text:e,action:t}){return e?O.jsxs(`div`,{className:`notice`,role:`alert`,children:[O.jsx(`span`,{children:e}),t]}):null}function Te({studio:e,keys:t,open:n,onOpenChange:r}){return O.jsx(ae,{open:n,onOpenChange:r,closeLabel:`Đóng`,title:`API key`,description:`Key chỉ lưu trong máy này. Dùng model của nơi nào thì nhập key của nơi đó.`,children:O.jsx(`div`,{className:`stack`,style:{gap:24},children:t.map(t=>O.jsx(Ee,{studio:e,item:t},t.service))})})}function Ee({studio:e,item:t}){let[n,r]=l.useState(``),[i,a]=l.useState(``),[o,s]=l.useState(!1),c=`Dùng cho ${t.used_for.join(`, `)}.`;async function u(t){s(!0),a(``);try{await e.run(t),r(``)}catch(e){a(I(e))}s(!1)}return t.key?O.jsxs(`div`,{className:`stack`,style:{gap:8},children:[O.jsxs(`div`,{className:`row`,style:{flexWrap:`nowrap`,alignItems:`flex-start`},children:[O.jsxs(`div`,{children:[O.jsx(`b`,{children:t.name}),` `,O.jsx(`span`,{className:`quiet wrap`,children:t.key}),O.jsx(`p`,{className:`quiet`,children:c})]}),O.jsx(k,{className:`push`,variant:`secondary`,size:`sm`,loading:o,onClick:()=>u(()=>F(`remove_api_key`,{service:t.service})),children:`Xóa key`})]}),O.jsx(we,{text:i})]}):O.jsxs(`form`,{className:`stack`,style:{gap:8},onSubmit:e=>{e.preventDefault(),u(()=>F(`set_api_key`,{service:t.service,key:n}))},children:[O.jsx(he,{label:t.name,type:`password`,autoComplete:`off`,spellCheck:!1,placeholder:t.placeholder,hint:c,error:i||void 0,value:n,onChange:e=>r(e.target.value)}),O.jsxs(`div`,{className:`row`,children:[O.jsx(k,{type:`submit`,size:`sm`,loading:o,disabled:!n.trim(),children:o?`Đang kiểm tra`:`Lưu key`}),O.jsx(`a`,{className:`quiet`,href:t.page,target:`_blank`,rel:`noopener`,children:`Lấy key`})]})]})}function et({as:e=`div`,interactive:t,selected:n,className:r,children:i,...a}){let o=[`div`,`section`,`article`,`li`].includes(e)?e:`div`;return O.jsxs(O.Fragment,{children:[O.jsx(`style`,{href:`ui-card-clean`,precedence:`default`,children:it}),O.jsx(o,{className:[`ui-crdc`,r].filter(Boolean).join(` `),"data-interactive":t?``:void 0,"data-selected":n?``:void 0,...a,children:i})]})}function tt({title:e,description:t,icon:n,action:r,titleAs:i=`h3`,className:a,children:o,...s}){let c=[`h2`,`h3`,`h4`,`p`].includes(i)?i:`h3`,l=e=>e!=null&&e!==!1&&e!==``;return O.jsxs(`div`,{className:[`ui-crdc__head`,a].filter(Boolean).join(` `),...s,children:[l(n)&&O.jsx(`span`,{className:`ui-crdc__icon`,children:n}),O.jsxs(`div`,{className:`ui-crdc__titles`,children:[l(e)&&O.jsx(c,{className:`ui-crdc__title`,children:e}),l(t)&&O.jsx(`p`,{className:`ui-crdc__desc`,children:t}),o]}),l(r)&&O.jsx(`div`,{className:`ui-crdc__action`,children:r})]})}function nt({className:e,...t}){return O.jsx(`div`,{className:[`ui-crdc__body`,e].filter(Boolean).join(` `),...t})}function rt({className:e,...t}){return O.jsx(`div`,{className:[`ui-crdc__foot`,e].filter(Boolean).join(` `),...t})}var it=`
/* Colors as variables – override them on .ui-crdc (see Theming in the docs) */
.ui-crdc {
  --ui-crdc-surface: var(--aui-surface, #ffffff);
  --ui-crdc-strong: var(--aui-ink, #000000);
  --ui-crdc-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-crdc-muted: var(--aui-muted, rgba(0, 0, 0, 0.61));
  --ui-crdc-shadow: var(--aui-shadow-card, 0 0 0 0.5px var(--aui-border, rgba(0, 0, 0, 0.06)), 0 1px 1px -1px rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.05));
  --ui-crdc-shadow-hover: 0 0 0 0.5px var(--aui-border-strong, rgba(0, 0, 0, 0.1)), 0 2px 6px -1px rgba(0, 0, 0, 0.08), 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --ui-crdc-selected: color-mix(in srgb, var(--ui-crdc-ink) 3.5%, var(--ui-crdc-surface));
  --ui-crdc-shadow-selected: 0 0 0 0.5px var(--aui-border-strong, rgba(0, 0, 0, 0.14)), 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --ui-crdc-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-crdc-radius: var(--aui-radius-lg, 10px);
  --ui-crdc-pad: 16px;

  position: relative;
  display: flex;
  flex-direction: column;
  gap: 12px;
  box-sizing: border-box;
  min-width: 0;
  margin: 0;
  padding: var(--ui-crdc-pad);
  border-radius: var(--ui-crdc-radius);
  background: var(--ui-crdc-surface);
  box-shadow: var(--ui-crdc-shadow);
  color: var(--ui-crdc-ink);
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  line-height: 20px;
  text-align: start;
  list-style: none;
  -webkit-font-smoothing: antialiased;
  transition: box-shadow 160ms ease, background-color 160ms ease;
}
.ui-crdc *, .ui-crdc *::before, .ui-crdc *::after { box-sizing: border-box; }

/* ----- Header: icon · title and quiet line · action ----- */
.ui-crdc__head { display: flex; align-items: flex-start; gap: 12px; min-width: 0; }
.ui-crdc__icon { display: flex; flex: none; align-items: center; justify-content: center; min-width: 20px; min-height: 20px; color: var(--ui-crdc-muted); }
/* A larger icon tile sits beside both lines; a 16px icon on the title's line */
.ui-crdc__icon > svg { display: block; width: 16px; height: 16px; }
.ui-crdc__titles { display: grid; flex: 1; gap: 2px; min-width: 0; }
.ui-crdc__title { margin: 0; font-size: 13px; line-height: 20px; font-weight: 500; letter-spacing: 0; color: var(--ui-crdc-strong); overflow-wrap: anywhere; }
.ui-crdc__desc { margin: 0; font-size: 13px; line-height: 20px; color: var(--ui-crdc-muted); overflow-wrap: anywhere; }
/* The action sits on the title's line, centred on it – a 28px button reaches 4px above and below */
.ui-crdc__action { display: flex; flex: none; align-items: center; gap: 4px; height: 20px; }

/* ----- Content and footer ----- */
.ui-crdc__body { min-width: 0; overflow-wrap: anywhere; }
.ui-crdc__foot { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; min-width: 0; min-height: 28px; font-size: 12px; line-height: 16px; color: var(--ui-crdc-muted); }

/* ----- Interactive: the whole card is a click target ----- */
.ui-crdc[data-interactive] { cursor: pointer; }
.ui-crdc[data-interactive]:hover { box-shadow: var(--ui-crdc-shadow-hover); }
/* The title's link or button reads like the title and stretches over the whole card */
.ui-crdc[data-interactive] .ui-crdc__title :is(a, button) {
  margin: 0;
  padding: 0;
  border: 0;
  background: none;
  font: inherit;
  color: inherit;
  text-align: inherit;
  text-decoration: none;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
}
.ui-crdc[data-interactive] .ui-crdc__title :is(a, button)::after {
  content: "";
  position: absolute;
  inset: 0;
  z-index: 0;
  border-radius: var(--ui-crdc-radius);
}
/* Other controls in the card stay clickable above the stretched title */
.ui-crdc[data-interactive] :is(a, button, input, select, textarea, label, summary, [tabindex]):not(.ui-crdc__title *) {
  position: relative;
  z-index: 1;
}
/* The ring goes around the whole card, not the title text */
.ui-crdc[data-interactive] .ui-crdc__title :is(a, button):focus-visible { outline: none; }
.ui-crdc[data-interactive] .ui-crdc__title :is(a, button):focus-visible::after {
  outline: 2px solid var(--ui-crdc-focus);
  outline-offset: 2px;
}

/* ----- Selected: a gray fill and a firmer edge, no colored ring ----- */
.ui-crdc[data-selected] { background: var(--ui-crdc-selected); box-shadow: var(--ui-crdc-shadow-selected); }
.ui-crdc[data-selected][data-interactive]:hover { box-shadow: var(--ui-crdc-shadow-selected); }

/* Touch screens: no hover lift that sticks after a tap */
@media (hover: none) {
  .ui-crdc[data-interactive]:hover:not([data-selected]) { box-shadow: var(--ui-crdc-shadow); }
}
@media (prefers-reduced-motion: reduce) {
  .ui-crdc { transition: none; }
}
/* Windows high contrast: shadows are dropped – a border keeps the card's edge */
@media (forced-colors: active) {
  .ui-crdc { border: 1px solid CanvasText; }
  .ui-crdc[data-selected] { border: 2px solid Highlight; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-crdc {
  --ui-crdc-surface: var(--aui-surface, #1b1b1e);
  --ui-crdc-strong: var(--aui-ink, #ffffff);
  --ui-crdc-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-crdc-muted: var(--aui-muted, rgba(255, 255, 255, 0.62));
  --ui-crdc-shadow: var(--aui-shadow-card, 0 0 0 0.5px var(--aui-border, rgba(255, 255, 255, 0.1)), 0 1px 2px rgba(0, 0, 0, 0.4));
  --ui-crdc-shadow-hover: 0 0 0 0.5px var(--aui-border-strong, rgba(255, 255, 255, 0.16)), 0 2px 6px rgba(0, 0, 0, 0.4);
  --ui-crdc-selected: color-mix(in srgb, var(--ui-crdc-ink) 6%, var(--ui-crdc-surface));
  --ui-crdc-shadow-selected: 0 0 0 0.5px var(--aui-border-strong, rgba(255, 255, 255, 0.2)), 0 1px 2px rgba(0, 0, 0, 0.4);
  --ui-crdc-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
}
`;function at({code:e,language:t,filename:n,showLineNumbers:r=!1,highlightLines:i,wrap:a=!1,maxHeight:o,copyable:s=!0,onCopy:c,className:u,style:d}){let f=typeof e==`string`?e:e==null?``:String(e),p=f.replace(/\r\n?/g,`
`).replace(/\n$/,``),m=ct(t),h=l.useMemo(()=>function(e){let t=[[]];for(let[n,r]of e)r.split(`
`).forEach((e,r)=>{r&&t.push([]),e&&t[t.length-1].push([n,e])});return t}(function(e,t){if(!t||!e)return[[null,e]];let{re:n,kinds:r}=function(e){let t=pt.get(e);if(!t){let n=ft[e];t={re:new RegExp(n.map(([,e])=>`(${e})`).join(`|`),`gm`),kinds:n.map(([e])=>e)},pt.set(e,t)}return t}(t);n.lastIndex=0;let i=[],a=0,o;for(;o=n.exec(e);){if(!o[0]){n.lastIndex++;continue}o.index>a&&i.push([null,e.slice(a,o.index)]);let t=o.findIndex((e,t)=>t>0&&e!==void 0);i.push([r[t-1]??null,o[0]]),a=o.index+o[0].length}return a<e.length&&i.push([null,e.slice(a)]),i}(p,m)),[p,m]),g=l.useMemo(()=>new Set(Array.isArray(i)?i:[]),[i]),_=n||lt(t),v=l.useRef(null),[y,b]=l.useState(!1),[x,S]=l.useState(!1);l.useLayoutEffect(()=>{let e=v.current;if(!e)return;let t=()=>b(e.scrollWidth>e.clientWidth+1||e.scrollHeight>e.clientHeight+1);t();let n=new ResizeObserver(t);return n.observe(e),e.firstElementChild&&n.observe(e.firstElementChild),()=>n.disconnect()},[p,a,o,r]),l.useEffect(()=>{if(!x)return;let e=window.setTimeout(()=>S(!1),1400);return()=>window.clearTimeout(e)},[x]);let C=()=>mt(f).then(e=>{e&&(S(!0),c?.(f))}),w=!!_||s,T=String(h.length).length;return O.jsxs(`figure`,{className:[`ui-codec`,u].filter(Boolean).join(` `),"data-wrap":a||void 0,"data-numbers":r||void 0,style:{...d,"--ui-codec-digits":T},children:[O.jsx(`style`,{href:`ui-code-block-clean`,precedence:`default`,children:ht}),w&&O.jsxs(`figcaption`,{className:`ui-codec__head`,children:[O.jsx(`span`,{className:`ui-codec__label`,dir:`auto`,title:_||void 0,children:_}),s&&O.jsxs(`button`,{type:`button`,className:`ui-codec__copy`,"data-copied":x||void 0,"aria-label":x?`Đã sao chép`:`Sao chép`,title:x?`Đã sao chép`:`Sao chép`,onClick:C,children:[O.jsxs(`svg`,{className:`ui-codec__copy-icon`,viewBox:`0 0 16 16`,"aria-hidden":`true`,children:[O.jsx(`rect`,{x:`5.5`,y:`5.5`,width:`8.5`,height:`8.5`,rx:`2`}),O.jsx(`path`,{d:`M10.5 3.75v-.25A1.5 1.5 0 0 0 9 2H3.5A1.5 1.5 0 0 0 2 3.5V9a1.5 1.5 0 0 0 1.5 1.5h.25`})]}),O.jsx(`svg`,{className:`ui-codec__copy-done`,viewBox:`0 0 16 16`,"aria-hidden":`true`,children:O.jsx(`path`,{d:`M3.5 8.4 6.6 11.3 12.5 4.9`})})]})]}),s&&O.jsx(`span`,{className:`ui-codec__sr`,role:`status`,children:x?`Đã sao chép`:``}),O.jsx(`div`,{ref:v,className:`ui-codec__scroll`,style:o==null?void 0:{maxHeight:o},tabIndex:y?0:void 0,role:y?`region`:void 0,"aria-label":y?`${_||`Code`}, code`:void 0,children:O.jsx(`pre`,{className:`ui-codec__pre`,dir:`ltr`,children:O.jsx(`code`,{className:`ui-codec__code`,children:h.map((e,t)=>O.jsxs(`span`,{className:`ui-codec__line`,"data-marked":g.has(t+1)||void 0,children:[r&&O.jsx(`span`,{className:`ui-codec__ln`,"aria-hidden":`true`,children:t+1}),O.jsx(`span`,{className:`ui-codec__text`,children:e.map(([e,t],n)=>e?O.jsx(`span`,{className:`ui-codec__t-${e}`,children:t},n):t)})]},t))})})})]})}var ot={ts:`js`,tsx:`js`,typescript:`js`,js:`js`,jsx:`js`,javascript:`js`,mjs:`js`,cjs:`js`,json:`json`,jsonc:`json`,bash:`bash`,sh:`bash`,shell:`bash`,zsh:`bash`,console:`bash`,python:`python`,py:`python`},st={ts:`TypeScript`,typescript:`TypeScript`,tsx:`TSX`,js:`JavaScript`,javascript:`JavaScript`,jsx:`JSX`,mjs:`JavaScript`,cjs:`JavaScript`,json:`JSON`,jsonc:`JSON`,bash:`Bash`,sh:`Shell`,shell:`Shell`,zsh:`Zsh`,console:`Terminal`,python:`Python`,py:`Python`},ct=e=>e?ot[e.toLowerCase()]??null:null,lt=e=>e?st[e.toLowerCase()]??e:``,n=`(?![\\s\\S])`,r=`\\/\\*[\\s\\S]*?(?:\\*\\/|${n})`,ft={js:[[`com`,`\\/\\/[^\\n]*|${r}`],[`str`,`"(?:[^"\\\\\\n]|\\\\.)*"?|'(?:[^'\\\\\\n]|\\\\.)*'?|\`(?:[^\`\\\\]|\\\\[\\s\\S])*\`?`],[`num`,`\\b0[xXbBoO][\\da-fA-F_]+n?\\b|\\b\\d[\\d_]*(?:\\.\\d+)?(?:[eE][+-]?\\d+)?n?\\b`],[`lit`,`\\b(?:true|false|null|undefined|NaN|Infinity)\\b`],[`kw`,`\\b(?:abstract|as|async|await|break|case|catch|class|const|continue|debugger|declare|default|delete|do|else|enum|export|extends|finally|for|from|function|if|implements|import|in|instanceof|interface|keyof|let|new|of|private|protected|public|readonly|return|satisfies|static|super|switch|this|throw|try|type|typeof|var|void|while|with|yield)\\b`],[`fn`,`(?<![\\w$])[A-Za-z_$][\\w$]*(?=\\s*\\()`]],json:[[`com`,`\\/\\/[^\\n]*|${r}`],[`key`,`"(?:[^"\\\\\\n]|\\\\.)*"(?=\\s*:)`],[`str`,`"(?:[^"\\\\\\n]|\\\\.)*"?`],[`num`,`-?\\b\\d+(?:\\.\\d+)?(?:[eE][+-]?\\d+)?\\b`],[`lit`,`\\b(?:true|false|null)\\b`]],bash:[[`com`,`(?<![^\\s;|&(])#[^\\n]*`],[`str`,`"(?:[^"\\\\]|\\\\[\\s\\S])*"?|'[^']*'?`],[`var`,`\\$\\{[^}\\n]*\\}?|\\$[A-Za-z_]\\w*|\\$[0-9@#?*$!-]`],[`kw`,`\\b(?:if|then|else|elif|fi|for|in|do|done|while|until|case|esac|function|return|export|local|readonly|unset|exit)\\b`],[`fn`,`(?<=^[ \\t]*|[|;&(][ \\t]*)[A-Za-z_.\\/~][\\w.\\/~+-]*(?![\\w=])`]],python:[[`com`,`#[^\\n]*`],[`str`,`(?:\\b[rRbBuUfF]{1,2})?(?:"""[\\s\\S]*?(?:"""|${n})|'''[\\s\\S]*?(?:'''|${n})|"(?:[^"\\\\\\n]|\\\\.)*"?|'(?:[^'\\\\\\n]|\\\\.)*'?)`],[`fn`,`@[A-Za-z_][\\w.]*`],[`num`,`\\b0[xXoObB][\\da-fA-F_]+\\b|\\b\\d[\\d_]*(?:\\.\\d+)?(?:[eE][+-]?\\d+)?j?\\b`],[`lit`,`\\b(?:True|False|None|self|cls)\\b`],[`kw`,`\\b(?:and|as|assert|async|await|break|case|class|continue|def|del|elif|else|except|finally|for|from|global|if|import|in|is|lambda|match|nonlocal|not|or|pass|raise|return|try|while|with|yield)\\b`],[`fn`,`\\b[A-Za-z_]\\w*(?=\\s*\\()`]]},pt=new Map;async function mt(e){try{return await navigator.clipboard.writeText(e),!0}catch{let t=document.createElement(`textarea`);t.value=e,t.setAttribute(`readonly`,``),t.style.cssText=`position:fixed;opacity:0;pointer-events:none`,document.body.appendChild(t),t.select();let n=!1;try{n=document.execCommand(`copy`)}catch{n=!1}return t.remove(),n}}var ht=`
/* Colors as variables – override them on .ui-codec (see Theming in the docs) */
.ui-codec {
  --ui-codec-bg: #fafafa;
  --ui-codec-line: var(--aui-border, rgba(0, 0, 0, 0.06));
  --ui-codec-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-codec-muted: var(--aui-muted, rgba(0, 0, 0, 0.45));
  --ui-codec-faint: var(--aui-placeholder, rgba(0, 0, 0, 0.27));
  --ui-codec-icon: var(--aui-muted, rgba(0, 0, 0, 0.447));
  --ui-codec-wash: rgba(0, 0, 0, 0.04);
  --ui-codec-mark: rgba(0, 96, 226, 0.06);
  --ui-codec-mark-edge: rgba(0, 96, 226, 0.5);
  --ui-codec-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-codec-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));
  --ui-codec-mono: var(--aui-font-mono, ui-monospace, "SF Mono", SFMono-Regular, Menlo, Consolas, monospace);
  /* Tokens */
  --ui-codec-com: rgba(0, 0, 0, 0.42);
  --ui-codec-str: #0b8576;
  --ui-codec-kw: #8a35d6;
  --ui-codec-num: #b25e00;
  --ui-codec-lit: #b25e00;
  --ui-codec-fn: #1f63c9;
  --ui-codec-key: rgba(0, 0, 0, 0.88);
  --ui-codec-var: #1f63c9;

  box-sizing: border-box;
  position: relative;
  display: flex;
  flex-direction: column;
  min-width: 0;
  margin: 0;
  overflow: hidden;
  border-radius: var(--aui-radius-lg, 10px);
  background: var(--ui-codec-bg);
  box-shadow: 0 0 0 0.5px var(--ui-codec-line);
  color: var(--ui-codec-ink);
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  line-height: 20px;
  -webkit-font-smoothing: antialiased;
}
.ui-codec *, .ui-codec *::before, .ui-codec *::after { box-sizing: border-box; }

/* Header: the name on the left, copy on the right – 36px, the button as far from the right edge as from the top */
.ui-codec__head {
  position: relative;
  display: flex;
  flex: none;
  align-items: center;
  gap: 8px;
  height: 36px;
  padding: 0 6px 0 14px;
  box-shadow: inset 0 -0.5px 0 var(--ui-codec-line);
}
.ui-codec__label {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  font-size: 12px;
  line-height: 16px;
  font-weight: 500;
  color: var(--ui-codec-muted);
  white-space: nowrap;
  text-overflow: ellipsis;
}
.ui-codec__sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }

/* Copy: a quiet ghost button; the copy glyph blurs into a check */
.ui-codec__copy {
  all: unset;
  position: relative;
  display: grid;
  flex: none;
  place-items: center;
  width: 24px;
  height: 24px;
  border-radius: calc(var(--aui-radius-sm, 5px) + 1px);
  color: var(--ui-codec-icon);
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  transition: background-color 140ms ease, color 140ms ease;
}
.ui-codec__copy svg {
  position: absolute;
  width: 15px;
  height: 15px;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.4;
  stroke-linecap: round;
  stroke-linejoin: round;
  transition: opacity 200ms ease, transform 320ms var(--ui-codec-ease), filter 200ms ease;
}
.ui-codec__copy-icon rect { fill: currentColor; stroke: none; }
.ui-codec__copy .ui-codec__copy-done { opacity: 0; transform: scale(0.6); filter: blur(2px); stroke-width: 1.7; }
.ui-codec__copy[data-copied] { color: var(--ui-codec-ink); }
.ui-codec__copy[data-copied] .ui-codec__copy-icon { opacity: 0; transform: scale(0.6); filter: blur(2px); }
.ui-codec__copy[data-copied] .ui-codec__copy-done { opacity: 1; transform: none; filter: none; }
.ui-codec__copy:focus-visible { outline: 2px solid var(--ui-codec-focus); outline-offset: 2px; }
@media (hover: hover) {
  .ui-codec__copy:hover { background: var(--ui-codec-wash); color: var(--ui-codec-ink); }
}

/* The code: scrolls sideways (or wraps) and, past maxHeight, down – never wider than its container */
.ui-codec__scroll {
  position: relative;
  flex: 1 1 auto;
  min-width: 0;
  min-height: 0;
  overflow: auto;
  overscroll-behavior-x: contain;
  scrollbar-width: thin;
  scrollbar-color: rgba(0, 0, 0, 0.16) transparent;
}
.ui-codec__scroll:focus-visible { outline: 2px solid var(--ui-codec-focus); outline-offset: -2px; }
.ui-codec__pre {
  margin: 0;
  padding: 10px 0;
  font-family: var(--ui-codec-mono);
  font-size: 12px;
  line-height: 20px;
  color: var(--ui-codec-ink);
  tab-size: 2;
  text-align: left;
}
.ui-codec__code { display: block; width: max-content; min-width: 100%; font: inherit; }
.ui-codec[data-wrap] .ui-codec__code { width: auto; }

.ui-codec__line { display: flex; min-height: 20px; padding: 0 14px; }
.ui-codec__text { flex: 1 0 auto; white-space: pre; }
.ui-codec[data-wrap] .ui-codec__text { flex: 1 1 auto; min-width: 0; white-space: pre-wrap; overflow-wrap: anywhere; }
.ui-codec__line[data-marked] { background: var(--ui-codec-mark); box-shadow: inset 2px 0 0 var(--ui-codec-mark-edge); }

/* Line numbers stay in place while long lines scroll sideways */
.ui-codec[data-numbers] .ui-codec__line { padding-left: 0; }
.ui-codec__ln {
  position: sticky;
  left: 0;
  z-index: 1;
  flex: none;
  min-width: calc(var(--ui-codec-digits, 2) * 1ch + 30px);
  padding: 0 14px 0 16px;
  background: var(--ui-codec-bg);
  color: var(--ui-codec-faint);
  text-align: right;
  font-variant-numeric: tabular-nums;
  -webkit-user-select: none;
  user-select: none;
}
.ui-codec__line[data-marked] .ui-codec__ln {
  background: linear-gradient(var(--ui-codec-mark), var(--ui-codec-mark)), var(--ui-codec-bg);
  box-shadow: inset 2px 0 0 var(--ui-codec-mark-edge);
  color: var(--ui-codec-muted);
}

.ui-codec__t-com { color: var(--ui-codec-com); }
.ui-codec__t-str { color: var(--ui-codec-str); }
.ui-codec__t-kw { color: var(--ui-codec-kw); }
.ui-codec__t-num { color: var(--ui-codec-num); }
.ui-codec__t-lit { color: var(--ui-codec-lit); }
.ui-codec__t-fn { color: var(--ui-codec-fn); }
.ui-codec__t-key { color: var(--ui-codec-key); }
.ui-codec__t-var { color: var(--ui-codec-var); }

/* Touch screens: a bigger hit area around the copy button, the look stays */
@media (pointer: coarse) {
  .ui-codec__copy::after { content: ""; position: absolute; inset: -6px; }
}

@media (prefers-reduced-motion: reduce) {
  .ui-codec__copy, .ui-codec__copy svg { transition: none; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-codec {
  --ui-codec-bg: #1c1c1e;
  --ui-codec-line: var(--aui-border, rgba(255, 255, 255, 0.08));
  --ui-codec-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-codec-muted: var(--aui-muted, rgba(255, 255, 255, 0.46));
  --ui-codec-faint: var(--aui-placeholder, rgba(255, 255, 255, 0.28));
  --ui-codec-icon: var(--aui-muted, rgba(255, 255, 255, 0.5));
  --ui-codec-wash: rgba(255, 255, 255, 0.06);
  --ui-codec-mark: rgba(77, 141, 255, 0.1);
  --ui-codec-mark-edge: rgba(77, 141, 255, 0.6);
  --ui-codec-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
  --ui-codec-com: rgba(255, 255, 255, 0.38);
  --ui-codec-str: #4fc3b4;
  --ui-codec-kw: #cfaef5;
  --ui-codec-num: #f2a15c;
  --ui-codec-lit: #f2a15c;
  --ui-codec-fn: #7cb4ff;
  --ui-codec-key: rgba(255, 255, 255, 0.9);
  --ui-codec-var: #7cb4ff;
}
:where(.dark, [data-theme="dark"]) .ui-codec__scroll { scrollbar-color: rgba(255, 255, 255, 0.18) transparent; }
`;function gt({label:e,hint:t,error:n,optional:r=!1,counter:i=!1,minRows:a=3,maxRows:o=10,expandable:s=!1,expandedRows:c=16,expanded:u,onExpandedChange:d,onSubmitShortcut:f,className:p,inputClassName:m,id:h,value:g,defaultValue:_,onChange:v,onKeyDown:y,disabled:b,readOnly:x,maxLength:S,ref:C,"aria-describedby":w,...T}){let E=l.useId(),D=h??`${E}-input`,k=`${E}-message`,A=`${E}-count`,j=l.useRef(null),[M,ee]=l.useState(String(_??``)),N=g==null?M:String(g),[te,ne]=l.useState(!1),re=s&&(u??te),[ie,P]=l.useState(!1),F=l.useRef(0);l.useEffect(()=>()=>window.clearTimeout(F.current),[]);let I=!!n||T[`aria-invalid`]===!0||T[`aria-invalid`]===`true`,ae=_t(n)?n:_t(t)?t:null,oe=i&&typeof S==`number`,se=e==null&&!T[`aria-label`]&&!T[`aria-labelledby`]&&typeof T.placeholder==`string`?T.placeholder:void 0,ce=()=>{let e=j.current;if(!e)return;let t=getComputedStyle(e),n=parseFloat(t.lineHeight)||20,r=parseFloat(t.paddingTop)+parseFloat(t.paddingBottom),i=(re?Math.max(c,a):a)*n+r,s=(re?Math.max(c,o):Math.max(o,a))*n+r,l=e.style.height;e.style.height=`auto`;let u=e.scrollHeight,d=Math.min(Math.max(u,i),s);e.style.height=l,e.offsetHeight,e.style.height=`${d}px`,e.style.overflowY=u>s+1?`auto`:`hidden`};l.useLayoutEffect(ce,[N,re,a,o,c]),l.useEffect(()=>{let e=j.current;if(!e||typeof ResizeObserver>`u`)return;let t=e.clientWidth,n=new ResizeObserver(()=>{e.clientWidth!==t&&(t=e.clientWidth,ce())}),r=window.matchMedia(`(pointer: coarse)`);return r.addEventListener(`change`,ce),n.observe(e),()=>{n.disconnect(),r.removeEventListener(`change`,ce)}}),l.useEffect(()=>{let e=j.current?.form;if(!e||g!==void 0)return;let t=()=>window.setTimeout(()=>ee(j.current?.value??``));return e.addEventListener(`reset`,t),()=>e.removeEventListener(`reset`,t)},[g]);let le=()=>{let e=!re;P(!0),window.clearTimeout(F.current),F.current=window.setTimeout(()=>P(!1),320),u===void 0&&ne(e),d?.(e)};return O.jsxs(`div`,{className:[`ui-tac`,p].filter(Boolean).join(` `),"data-invalid":I||void 0,"data-disabled":b||void 0,"data-readonly":x||void 0,"data-expandable":s||void 0,children:[O.jsx(`style`,{href:`ui-text-area-clean`,precedence:`default`,children:bt}),e!=null&&O.jsxs(`div`,{className:`ui-tac__head`,children:[O.jsx(`label`,{className:`ui-tac__label`,htmlFor:D,children:e}),r&&O.jsx(`span`,{className:`ui-tac__optional`,children:`Không bắt buộc`})]}),O.jsxs(`div`,{className:`ui-tac__box`,children:[O.jsx(`textarea`,{...T,ref:e=>{j.current=e,typeof C==`function`?C(e):C&&(C.current=e)},id:D,className:[`ui-tac__input`,m].filter(Boolean).join(` `),rows:a,value:g,defaultValue:_,disabled:b,readOnly:x,maxLength:S,dir:T.dir??`auto`,"aria-label":T[`aria-label`]??se,"aria-invalid":I||void 0,"aria-describedby":[w,ae?k:null,oe?A:null].filter(Boolean).join(` `)||void 0,"aria-keyshortcuts":f?`Meta+Enter Control+Enter`:T[`aria-keyshortcuts`],"data-gliding":ie||void 0,onChange:e=>{g===void 0&&ee(e.target.value),v?.(e)},onKeyDown:e=>{f&&e.key===`Enter`&&(e.metaKey||e.ctrlKey)&&!e.nativeEvent.isComposing&&(e.preventDefault(),f(e.currentTarget.value)),y?.(e)}}),s&&!b&&O.jsx(`button`,{type:`button`,className:`ui-tac__expand`,"aria-label":re?`Less room`:`More room`,"aria-pressed":re,"aria-controls":D,onClick:le,children:O.jsx(`span`,{className:`ui-tac__swap`,children:re?O.jsx(yt,{}):O.jsx(vt,{})},re?`less`:`more`)})]}),(ae||oe)&&O.jsxs(`div`,{className:`ui-tac__foot`,children:[O.jsx(`p`,{className:`ui-tac__message`,id:k,dir:`auto`,"aria-live":_t(n)?`polite`:void 0,children:ae},_t(n)?`error`:`hint`),oe&&O.jsxs(`span`,{className:`ui-tac__count`,id:A,"data-full":N.length===S||void 0,"data-over":N.length>S||void 0,children:[N.length.toLocaleString(),`/`,S.toLocaleString()]})]})]})}var _t=e=>e!=null&&typeof e!=`boolean`&&e!==``;function vt(){return O.jsx(`svg`,{viewBox:`0 0 24 24`,width:`16`,height:`16`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.6`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:O.jsx(`path`,{d:`M16.5 3h4.5v4.5M21 3l-6 6M7.5 21H3v-4.5M3 21l6-6`})})}function yt(){return O.jsx(`svg`,{viewBox:`0 0 24 24`,width:`16`,height:`16`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.6`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:O.jsx(`path`,{d:`M14.5 5v4.5H19M14.5 9.5 20 4M9.5 19v-4.5H5M9.5 14.5 4 20`})})}var bt=`
/* Colors and motion as variables – override them on .ui-tac (see Theming in the docs) */
.ui-tac {
  --ui-tac-title: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-tac-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-tac-muted: var(--aui-muted, rgba(0, 0, 0, 0.61));
  --ui-tac-subtle: var(--aui-muted, rgba(0, 0, 0, 0.45));
  --ui-tac-faint: var(--aui-placeholder, rgba(0, 0, 0, 0.3));
  --ui-tac-icon: var(--aui-muted, rgba(0, 0, 0, 0.447));
  --ui-tac-surface: var(--aui-surface, #ffffff);
  --ui-tac-wash: rgba(0, 0, 0, 0.04);
  --ui-tac-readonly: rgba(0, 0, 0, 0.02);
  --ui-tac-shadow: 0 0 0 0.5px var(--aui-border, rgba(0, 0, 0, 0.08)), 0 1px 1px -1px rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --ui-tac-shadow-hover: 0 0 0 0.5px var(--aui-border-strong, rgba(0, 0, 0, 0.13)), 0 1px 1px -1px rgba(0, 0, 0, 0.12), 0 1px 2px 0 rgba(0, 0, 0, 0.06);
  --ui-tac-shadow-focus: 0 0 0 1px var(--aui-border-strong, rgba(0, 0, 0, 0.28)), 0 1px 2px 0 rgba(0, 0, 0, 0.06);
  --ui-tac-danger: var(--aui-danger, #c4320a);
  --ui-tac-danger-edge: color-mix(in srgb, var(--aui-red, #f04438) 55%, transparent);
  --ui-tac-danger-edge-focus: rgba(229, 72, 77, 0.8);
  --ui-tac-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-tac-ease: cubic-bezier(0.22, 1, 0.36, 1);

  --fs: 13px;
  --lh: 20px;

  display: flex;
  flex-direction: column;
  gap: 6px;
  min-width: 0;
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  line-height: 20px;
  color: var(--ui-tac-ink);
  -webkit-font-smoothing: antialiased;
}
/* Touch screens: 16px text, so iOS doesn't zoom in on focus */
@media (pointer: coarse) {
  .ui-tac { --fs: 16px; --lh: 24px; }
}

.ui-tac__head { display: flex; align-items: baseline; gap: 6px; min-width: 0; }
.ui-tac__label { min-width: 0; font-weight: 500; color: var(--ui-tac-title); overflow-wrap: anywhere; cursor: default; }
.ui-tac__optional { flex: none; font-size: 12px; line-height: 16px; color: var(--ui-tac-subtle); }

/* The box: white, a hairline shadow as its edge; hover and focus only make that edge firmer */
.ui-tac__box {
  position: relative;
  display: flex;
  min-width: 0;
  border-radius: var(--aui-radius, 8px);
  background: var(--ui-tac-surface);
  box-shadow: var(--ui-tac-shadow);
  cursor: text;
  transition: box-shadow 140ms ease, background-color 140ms ease;
}
.ui-tac__box:hover { box-shadow: var(--ui-tac-shadow-hover); }
.ui-tac__box:focus-within { box-shadow: var(--ui-tac-shadow-focus); }
.ui-tac[data-invalid] .ui-tac__box { box-shadow: 0 0 0 1px var(--ui-tac-danger-edge), 0 1px 2px 0 rgba(0, 0, 0, 0.05); animation: ui-tac-nudge 320ms var(--ui-tac-ease); }
.ui-tac[data-invalid] .ui-tac__box:focus-within { box-shadow: 0 0 0 1px var(--ui-tac-danger-edge-focus), 0 1px 2px 0 rgba(0, 0, 0, 0.05); }
.ui-tac[data-readonly] .ui-tac__box { background: var(--ui-tac-readonly); box-shadow: 0 0 0 0.5px rgba(0, 0, 0, 0.08); cursor: default; }
.ui-tac[data-disabled] .ui-tac__box { background: var(--ui-tac-readonly); box-shadow: 0 0 0 0.5px rgba(0, 0, 0, 0.06); cursor: not-allowed; }
.ui-tac[data-disabled] { opacity: 0.55; }

.ui-tac__input {
  display: block;
  flex: 1;
  box-sizing: border-box;
  width: 100%;
  min-width: 0;
  margin: 0;
  padding: 7px 10px;
  border: 0;
  border-radius: inherit;
  outline: 0;
  background: transparent;
  font: inherit;
  font-size: var(--fs);
  line-height: var(--lh);
  color: var(--ui-tac-ink);
  overflow-wrap: anywhere;
  resize: none;
  overflow-y: hidden;
  scrollbar-width: thin;
  -webkit-appearance: none;
  appearance: none;
}
/* The corner button keeps clear of the text */
.ui-tac[data-expandable] .ui-tac__input { padding-inline-end: 36px; }
.ui-tac__input::placeholder { color: var(--ui-tac-faint); opacity: 1; }
.ui-tac__input:disabled { cursor: not-allowed; }
.ui-tac__input[data-gliding] { transition: height 300ms var(--ui-tac-ease); }

/* More room: a small ghost button in the top corner */
.ui-tac__expand {
  position: absolute;
  top: 4px;
  inset-inline-end: 4px;
  display: grid;
  place-items: center;
  width: 26px;
  height: 26px;
  margin: 0;
  padding: 0;
  border: 0;
  border-radius: 5px;
  background: transparent;
  color: var(--ui-tac-icon);
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  transition: background-color 140ms ease, color 140ms ease;
}
.ui-tac__expand:hover { background: var(--ui-tac-wash); color: var(--ui-tac-ink); }
.ui-tac__expand:focus-visible { outline: 2px solid var(--ui-tac-focus); outline-offset: -2px; }
.ui-tac__expand svg { display: block; }
.ui-tac__swap { display: grid; animation: ui-tac-swap 280ms var(--ui-tac-ease); }
@media (pointer: coarse) {
  .ui-tac__expand { width: 32px; height: 32px; }
  .ui-tac__expand::before { content: ""; position: absolute; inset: -4px; }
  .ui-tac[data-expandable] .ui-tac__input { padding-inline-end: 42px; }
}

/* Under the field: the hint, or the error in its place, and the count */
.ui-tac__foot { display: flex; align-items: flex-start; gap: 12px; min-width: 0; }
.ui-tac__message {
  flex: 1;
  min-width: 0;
  margin: 0;
  font-size: 12px;
  line-height: 16px;
  color: var(--ui-tac-subtle);
  overflow-wrap: anywhere;
  animation: ui-tac-message 260ms var(--ui-tac-ease);
}
.ui-tac[data-invalid] .ui-tac__message { color: var(--ui-tac-danger); }
.ui-tac__count { flex: none; margin-left: auto; font-size: 12px; line-height: 16px; font-variant-numeric: tabular-nums; color: var(--ui-tac-faint); transition: color 140ms ease; }
.ui-tac__count[data-full] { color: var(--ui-tac-muted); }
.ui-tac__count[data-over] { color: var(--ui-tac-danger); }

@keyframes ui-tac-nudge {
  30% { transform: translateX(-3px); }
  65% { transform: translateX(2px); }
}
@keyframes ui-tac-message {
  from { opacity: 0; transform: translateY(-3px); filter: blur(2px); }
}
@keyframes ui-tac-swap {
  from { opacity: 0; transform: scale(0.6); filter: blur(2px); }
}

@media (prefers-reduced-motion: reduce) {
  .ui-tac *, .ui-tac[data-invalid] .ui-tac__box { animation-duration: 1ms !important; }
  .ui-tac__box, .ui-tac__input[data-gliding] { transition-duration: 1ms; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-tac {
  --ui-tac-title: var(--aui-ink, rgba(255, 255, 255, 0.92));
  --ui-tac-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-tac-muted: var(--aui-muted, rgba(255, 255, 255, 0.62));
  --ui-tac-subtle: var(--aui-muted, rgba(255, 255, 255, 0.46));
  --ui-tac-faint: var(--aui-placeholder, rgba(255, 255, 255, 0.3));
  --ui-tac-icon: var(--aui-muted, rgba(255, 255, 255, 0.5));
  --ui-tac-surface: var(--aui-surface, #1c1c1e);
  --ui-tac-wash: rgba(255, 255, 255, 0.07);
  --ui-tac-readonly: rgba(255, 255, 255, 0.03);
  --ui-tac-shadow: 0 0 0 0.5px var(--aui-border, rgba(255, 255, 255, 0.14)), 0 1px 2px 0 rgba(0, 0, 0, 0.4);
  --ui-tac-shadow-hover: 0 0 0 0.5px var(--aui-border-strong, rgba(255, 255, 255, 0.2)), 0 1px 2px 0 rgba(0, 0, 0, 0.4);
  --ui-tac-shadow-focus: 0 0 0 1px var(--aui-border-strong, rgba(255, 255, 255, 0.3)), 0 1px 2px 0 rgba(0, 0, 0, 0.4);
  --ui-tac-danger: var(--aui-danger, #ff8a7a);
  --ui-tac-danger-edge: color-mix(in srgb, var(--aui-red, #ff6b5f) 50%, transparent);
  --ui-tac-danger-edge-focus: rgba(255, 99, 105, 0.75);
  --ui-tac-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
}
:where(.dark, [data-theme="dark"]) .ui-tac[data-readonly] .ui-tac__box,
:where(.dark, [data-theme="dark"]) .ui-tac[data-disabled] .ui-tac__box { box-shadow: 0 0 0 0.5px rgba(255, 255, 255, 0.12); }
`,xt=(e,t=1)=>e.toLocaleString(`vi`,{maximumFractionDigits:t}),St=e=>xt(e,0),Ct=e=>`${Math.floor(e/60)}:${String(Math.floor(e%60)).padStart(2,`0`)}`,wt={minute:`phút`,request:`lần`,"1000_chars":`1.000 ký tự`},Tt=e=>`${e.price_unit===`request`?``:`~`}${St(e.price_vnd)} ₫/${wt[e.price_unit]}`;function Et(e){let[t,...n]=e.split(`, `);return{title:t,traits:n.join(`, `)}}function en(e,t){let n=e.find(e=>e.id===t.provider);return[Et(t.voice_name).title,n?.styles&&function(e,t){if(!t)return``;let n=e.flatMap(e=>e.styles??[]).find(e=>e.text===t);return n?n.name.split(` (`)[0]:t}(e,t.style),n?.name??t.provider].filter(Boolean).join(` · `)}function tn({text:e,label:t,autoFocus:n}){let[r,i]=l.useState(`idle`);return O.jsx(k,{"data-autofocus":n||void 0,onClick:async function(){i(await navigator.clipboard.writeText(e).then(()=>`done`,()=>`failed`)),setTimeout(()=>i(`idle`),1800)},icon:O.jsx(E,{icon:r===`done`?C:m,size:16}),children:{idle:t,done:`Đã sao chép`,failed:`Hãy bôi đen và chép tay`}[r]})}function nn({studio:e,state:t,onNeedKey:n}){let{text:r,providers:i}=e,[a,o]=l.useState(!1),[s,c]=l.useState(``),[u,d]=l.useState(``),[f,p]=l.useState(!1),m=i.find(e=>e.id===t.provider),h=t.api_keys.find(e=>e.service===m.service&&!e.key);l.useEffect(()=>c(``),[t.provider,t.voice]);async function g(){if(!a){if(h)return n();o(!0),c(``);try{await e.saveText();let t=await e.run(()=>F(`generate`));c(t.warning??``)}catch(e){c(I(e))}o(!1)}}return O.jsxs(`section`,{className:`compose`,children:[O.jsx(`div`,{className:`heading`,children:O.jsx(`h2`,{children:`Đoạn văn`})}),O.jsxs(et,{children:[O.jsxs(nt,{className:`stack`,children:[O.jsx(gt,{"aria-label":`Đoạn văn`,placeholder:`Dán đoạn văn cần đọc vào đây…`,inputClassName:`passage`,minRows:9,maxRows:20,value:r,onChange:t=>e.setText(t.target.value),onSubmitShortcut:g}),O.jsx(we,{text:s})]}),O.jsxs(rt,{className:`compose-foot`,children:[O.jsxs(`span`,{children:[St(r.length),` ký tự`]}),O.jsx(`span`,{className:`push`}),O.jsx(k,{variant:`secondary`,onClick:async function(){c(``);try{await e.saveText(),d((await F(`get_intonation_guide`)).prompt),p(!0)}catch(e){c(I(e))}},children:`Hướng dẫn tạo ngữ điệu`}),O.jsx(k,{loading:a,onClick:g,children:a?`Đang tạo audio`:h?`Nhập key ${h.name}`:`Tạo audio (${function(e,t){if(e.price_unit===`request`)return`${St(e.price_vnd)} ₫`;let n=e.price_unit===`minute`?t.length/17/60:t.length/1e3;return`~${St(Math.max(1,Math.ceil(n*e.price_vnd)))} ₫`}(m,r)})`})]})]}),O.jsx(ae,{open:f,onOpenChange:p,size:`lg`,closeLabel:`Đóng`,title:`Cách tạo ngữ điệu cho ${m.name}`,description:`Dán toàn bộ vào một AI bất kỳ, rồi dán kết quả trở lại ô Đoạn văn.`,footer:O.jsx(tn,{text:u,label:`Sao chép`,autoFocus:!0}),children:O.jsx(at,{code:u,filename:`Prompt`,wrap:!0,copyable:!1,maxHeight:`52vh`})})]})}function rn({state:e,open:t,onOpenChange:n}){let r=e.presets[0]?.name??`tên mẫu`;return O.jsx(ae,{open:t,onOpenChange:n,closeLabel:`Đóng`,title:`Cho AI dùng studio này`,description:`AI làm được mọi thao tác trên trang này qua MCP. Chạy lệnh một lần trong terminal.`,children:O.jsxs(`div`,{className:`stack`,children:[O.jsxs(`div`,{children:[O.jsx(at,{filename:`Claude Code`,language:`bash`,wrap:!0,code:e.connect.claude}),O.jsx(`p`,{className:`quiet`,style:{marginTop:6},children:`Sau đó mở phiên Claude Code mới.`})]}),O.jsxs(`div`,{children:[O.jsx(at,{filename:`ChatGPT (app trên máy) và Codex`,language:`bash`,wrap:!0,code:e.connect.chatgpt}),O.jsx(`p`,{className:`quiet`,style:{marginTop:6},children:`Sau đó thoát hẳn ChatGPT rồi mở lại. ChatGPT trên web và điện thoại không kết nối được, vì studio chỉ chạy trong máy này.`})]}),O.jsx(at,{filename:`Câu lệnh mẫu cho AI`,wrap:!0,code:`Dùng mẫu "${r}" trong tts-studio, tạo audio cho đoạn này: …`})]})})}function an({title:e,text:t,action:n,icon:r=un,bare:i,tall:a,className:o,...s}){return O.jsxs(O.Fragment,{children:[O.jsx(`style`,{href:`ui-empty-state-clean`,precedence:`default`,children:dn}),O.jsxs(`div`,{className:[`ui-estc`,o].filter(Boolean).join(` `),"data-bare":i||void 0,"data-tall":a||void 0,...s,children:[r!=null&&r!==!1&&O.jsx(`span`,{className:`ui-estc__icon`,"aria-hidden":`true`,children:O.jsx(sn,{icon:r})}),O.jsx(`p`,{className:`ui-estc__title`,children:e}),t!=null&&t!==!1&&O.jsx(`p`,{className:`ui-estc__text`,children:t}),n!=null&&n!==!1&&O.jsx(`div`,{className:`ui-estc__action`,children:n})]})]})}var on=e=>Array.isArray(e)&&e.length>0&&e.every(e=>Array.isArray(e)&&typeof e[0]==`string`);function sn({icon:e}){return on(e)?O.jsx(`svg`,{viewBox:`0 0 24 24`,fill:`none`,focusable:`false`,children:e.map(([e,{key:t,...n}],r)=>l.createElement(e,{...n,key:String(t??r),...`strokeWidth`in n?{strokeWidth:cn}:null}))}):O.jsx(O.Fragment,{children:e})}var cn=1.9,ln={stroke:`currentColor`,strokeLinecap:`round`,strokeLinejoin:`round`,strokeWidth:`1.5`},un=[[`path`,{d:`M8 17H16`,...ln}],[`path`,{d:`M8 13H12`,...ln}],[`path`,{d:`M13 2.5V3C13 5.82843 13 7.24264 13.8787 8.12132C14.7574 9 16.1716 9 19 9H19.5M20 10.6569V14C20 17.7712 20 19.6569 18.8284 20.8284C17.6569 22 15.7712 22 12 22C8.22876 22 6.34315 22 5.17157 20.8284C4 19.6569 4 17.7712 4 14V9.45584C4 6.21082 4 4.58831 4.88607 3.48933C5.06508 3.26731 5.26731 3.06508 5.48933 2.88607C6.58831 2 8.21082 2 11.4558 2C12.1614 2 12.5141 2 12.8372 2.11401C12.9044 2.13772 12.9702 2.165 13.0345 2.19575C13.3436 2.34355 13.593 2.593 14.0919 3.09188L18.8284 7.82843C19.4065 8.40649 19.6955 8.69552 19.8478 9.06306C20 9.4306 20 9.83935 20 10.6569Z`,...ln}]],dn=`
/* Colors as variables – override them on .ui-estc (see Theming in the docs) */
.ui-estc {
  --ui-estc-title: var(--aui-ink, #000000);
  --ui-estc-text: var(--aui-muted, rgba(0, 0, 0, 0.45));
  --ui-estc-icon: var(--aui-muted, rgba(0, 0, 0, 0.45));
  --ui-estc-tile: var(--aui-subtle, rgba(0, 0, 0, 0.04));
  --ui-estc-frame: rgba(0, 0, 0, 0.02);
  --ui-estc-line: var(--aui-border, rgba(0, 0, 0, 0.06));

  display: flex;
  flex-direction: column;
  align-items: center;
  box-sizing: border-box;
  min-width: 0;
  padding: 48px 24px 52px;
  border-radius: calc(var(--aui-radius-lg, 10px) + 2px);
  background: var(--ui-estc-frame);
  box-shadow: inset 0 0 0 0.5px var(--ui-estc-line);
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  line-height: 20px;
  text-align: center;
  -webkit-font-smoothing: antialiased;
}
/* bare: no frame – the panel or page around it is the frame */
.ui-estc[data-bare] {
  padding: 0;
  background: none;
  box-shadow: none;
}
/* tall: fills its parent's height, the content in the middle */
.ui-estc[data-tall] {
  justify-content: center;
  min-height: 100%;
}

.ui-estc__icon {
  display: grid;
  place-items: center;
  flex: none;
  width: 42px;
  height: 42px;
  border-radius: 11px;
  background: var(--ui-estc-tile);
  color: var(--ui-estc-icon);
}
.ui-estc__icon > svg,
.ui-estc__icon > img {
  display: block;
  width: 18px;
  height: 18px;
}
.ui-estc__title {
  max-width: 100%;
  margin: 0;
  font-weight: 500;
  color: var(--ui-estc-title);
  overflow-wrap: anywhere;
}
.ui-estc__icon + .ui-estc__title { margin-top: 16px; }
.ui-estc__text {
  max-width: 430px;
  margin: 4px 0 0;
  color: var(--ui-estc-text);
  text-wrap: balance;
  overflow-wrap: anywhere;
}
.ui-estc__action {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 8px;
  margin-top: 18px;
}

/* Small screens: a tighter frame */
@media (max-width: 560px) {
  .ui-estc:not([data-bare]) {
    padding: 36px 18px 40px;
  }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-estc {
  --ui-estc-title: var(--aui-ink, #ffffff);
  --ui-estc-text: var(--aui-muted, rgba(255, 255, 255, 0.45));
  --ui-estc-icon: var(--aui-muted, rgba(255, 255, 255, 0.45));
  --ui-estc-tile: var(--aui-subtle, rgba(255, 255, 255, 0.06));
  --ui-estc-frame: rgba(255, 255, 255, 0.03);
  --ui-estc-line: var(--aui-border, rgba(255, 255, 255, 0.08));
}
`;function fn({icon:e,label:t,variant:n=`ghost`,size:r=`md`,pressed:i,title:a,className:o,type:s=`button`,...c}){let l=pn.includes(n)?n:`ghost`,u=r===`sm`?`sm`:`md`;return O.jsxs(O.Fragment,{children:[O.jsx(`style`,{href:`ui-icon-button-clean`,precedence:`default`,children:_n}),O.jsx(`button`,{type:s,className:[`ui-icbc`,o].filter(Boolean).join(` `),"data-variant":l,"data-size":u,"aria-label":t,title:a??t,"aria-pressed":i,...c,children:O.jsx(`span`,{className:`ui-icbc__icon`,"aria-hidden":`true`,children:O.jsx(hn,{icon:e})})})]})}var pn=[`ghost`,`secondary`,`primary`],mn=e=>Array.isArray(e)&&e.length>0&&e.every(e=>Array.isArray(e)&&typeof e[0]==`string`);function hn({icon:e}){return mn(e)?O.jsx(`svg`,{viewBox:`0 0 24 24`,fill:`none`,focusable:`false`,children:e.map(([e,{key:t,...n}],r)=>l.createElement(e,{...n,key:String(t??r),...`strokeWidth`in n?{strokeWidth:gn}:null}))}):O.jsx(O.Fragment,{children:e})}var gn=1.9,_n=`
/* Colors as variables – override them on .ui-icbc (see Theming in the docs) */
.ui-icbc {
  --ui-icbc-icon: var(--aui-muted, rgba(0, 0, 0, 0.45));
  --ui-icbc-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-icbc-wash: rgba(0, 0, 0, 0.04);
  --ui-icbc-pressed: var(--aui-subtle, rgba(0, 0, 0, 0.06));
  --ui-icbc-surface: var(--aui-surface, #ffffff);
  --ui-icbc-shadow: 0 0 0 0.5px var(--aui-border, rgba(0, 0, 0, 0.06)), 0 1px 1px -1px rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --ui-icbc-shadow-hover: 0 0 0 0.5px var(--aui-border-strong, rgba(0, 0, 0, 0.1)), 0 2px 6px -1px rgba(0, 0, 0, 0.08), 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --ui-icbc-line: var(--aui-border, rgba(0, 0, 0, 0.06));
  --ui-icbc-solid: var(--aui-primary, rgba(0, 0, 0, 0.88));
  --ui-icbc-solid-hover: rgba(0, 0, 0, 0.8);
  --ui-icbc-on-solid: var(--aui-on-primary, #fcfcfc);
  --ui-icbc-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-icbc-ease: cubic-bezier(0.22, 1, 0.36, 1);

  --size: 28px;
  --icon: 15px;
  --radius: var(--aui-radius, 6px);

  position: relative;
  display: inline-grid;
  place-items: center;
  flex: none;
  box-sizing: border-box;
  width: var(--size);
  height: var(--size);
  padding: 0;
  margin: 0;
  border: 0;
  border-radius: var(--radius);
  background: transparent;
  color: var(--ui-icbc-icon);
  font: inherit;
  cursor: pointer;
  user-select: none;
  -webkit-tap-highlight-color: transparent;
  transition:
    background-color 140ms ease,
    color 140ms ease,
    box-shadow 140ms ease,
    transform 160ms var(--ui-icbc-ease),
    opacity 140ms ease;
}
.ui-icbc[data-size="sm"] {
  --size: 24px;
  --icon: 14px;
}

.ui-icbc__icon {
  display: grid;
  place-items: center;
  width: var(--icon);
  height: var(--icon);
  pointer-events: none;
}
.ui-icbc__icon > svg,
.ui-icbc__icon > img {
  display: block;
  width: 100%;
  height: 100%;
}

/* ghost: just the icon, a soft wash on hover */
.ui-icbc[data-variant="ghost"]:hover:not(:disabled) {
  background: var(--ui-icbc-wash);
  color: var(--ui-icbc-ink);
}
.ui-icbc[data-variant="ghost"][aria-pressed="true"] {
  background: var(--ui-icbc-pressed);
  color: var(--ui-icbc-ink);
}

/* secondary: the white tool with the card's hairline shadow */
.ui-icbc[data-variant="secondary"] {
  background: var(--ui-icbc-surface);
  box-shadow: var(--ui-icbc-shadow);
}
.ui-icbc[data-variant="secondary"]:hover:not(:disabled) {
  box-shadow: var(--ui-icbc-shadow-hover);
  color: var(--ui-icbc-ink);
}
/* Pressed sinks into a gray fill with only the hairline left */
.ui-icbc[data-variant="secondary"][aria-pressed="true"] {
  background: var(--ui-icbc-pressed);
  box-shadow: inset 0 0 0 0.5px var(--ui-icbc-line);
  color: var(--ui-icbc-ink);
}

/* primary: a dark chip */
.ui-icbc[data-variant="primary"] {
  background: var(--ui-icbc-solid);
  color: var(--ui-icbc-on-solid);
}
.ui-icbc[data-variant="primary"]:hover:not(:disabled) {
  background: var(--ui-icbc-solid-hover);
}

.ui-icbc:active:not(:disabled) {
  transform: scale(0.94);
}
.ui-icbc:focus-visible {
  outline: 2px solid var(--ui-icbc-focus);
  outline-offset: 2px;
}
.ui-icbc:disabled {
  opacity: 0.4;
  cursor: default;
}

/* Touch screens: the look stays, an invisible ring around it takes the tap (36 × 36 at least) */
@media (pointer: coarse) {
  .ui-icbc::after {
    content: "";
    position: absolute;
    inset: -4px;
  }
  .ui-icbc[data-size="sm"]::after {
    inset: -6px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .ui-icbc {
    transition-duration: 1ms;
  }
  .ui-icbc:active:not(:disabled) {
    transform: none;
  }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-icbc {
  --ui-icbc-icon: var(--aui-muted, rgba(255, 255, 255, 0.45));
  --ui-icbc-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-icbc-wash: rgba(255, 255, 255, 0.06);
  --ui-icbc-pressed: var(--aui-subtle, rgba(255, 255, 255, 0.09));
  --ui-icbc-surface: var(--aui-surface, #1b1b1e);
  --ui-icbc-shadow: 0 0 0 0.5px var(--aui-border, rgba(255, 255, 255, 0.1)), 0 1px 2px rgba(0, 0, 0, 0.4);
  --ui-icbc-shadow-hover: 0 0 0 0.5px var(--aui-border-strong, rgba(255, 255, 255, 0.16)), 0 2px 6px rgba(0, 0, 0, 0.4);
  --ui-icbc-line: var(--aui-border, rgba(255, 255, 255, 0.08));
  --ui-icbc-solid: var(--aui-primary, rgba(255, 255, 255, 0.9));
  --ui-icbc-solid-hover: rgba(255, 255, 255, 0.82);
  --ui-icbc-on-solid: var(--aui-on-primary, #161618);
  --ui-icbc-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
}

/* Hover of the dark chip follows its fill – also a brand color from --aui-primary */
@supports (color: color-mix(in srgb, red 50%, transparent)) {
  .ui-icbc {
    --ui-icbc-solid-hover: color-mix(in srgb, var(--ui-icbc-solid) 91%, transparent);
  }
}
`,vn=(e,t)=>e.provider===t.provider&&e.voice===t.voice&&e.boost===t.boost&&Object.entries(P(e)).every(([e,n])=>t[e]===n);function yn({studio:e,state:t}){let[n,r]=l.useState(``),[i,a]=l.useState(``),[o,s]=l.useState(!1);async function c(t){r(``);try{await e.run(()=>F(`use_preset`,{name:t}))}catch(e){r(I(e))}}return O.jsxs(`section`,{children:[O.jsx(`div`,{className:`heading`,children:O.jsx(`h2`,{children:`Mẫu đã lưu`})}),t.presets.length===0&&O.jsx(an,{style:{paddingBlock:20},icon:f,title:`Chưa có mẫu nào`,text:`Chọn giọng và style ưng ý bên dưới rồi lưu lại. AI gọi được mẫu theo tên.`}),O.jsx(`ul`,{className:`presets`,children:t.presets.map(n=>O.jsx(et,{as:`li`,interactive:!0,selected:vn(n,t),children:O.jsx(tt,{title:O.jsx(`button`,{type:`button`,"aria-pressed":vn(n,t),onClick:()=>c(n.name),children:n.name}),description:O.jsxs(O.Fragment,{children:[en(e.providers,n),n.note&&O.jsx(`p`,{className:`wrap`,children:n.note})]}),action:O.jsx(fn,{size:`sm`,icon:h,label:`Xóa mẫu ${n.name}`,onClick:()=>{a(n.name),s(!0)}})})},n.id))}),O.jsx(we,{text:n}),O.jsx(oe,{open:o,onOpenChange:s,title:`Xóa mẫu "${i}"?`,description:`AI sẽ không gọi được mẫu này nữa. Các bản audio đã tạo vẫn còn.`,confirmLabel:`Xóa mẫu`,cancelLabel:`Giữ lại`,danger:!0,onConfirm:()=>e.run(()=>F(`delete_preset`,{name:i})).catch(e=>r(I(e)))})]})}function bn({studio:e,setup:t,onClose:n}){let[r,i]=l.useState(null),[a,o]=l.useState(``),[s,c]=l.useState(``),[u,d]=l.useState(``),[f,p]=l.useState(!1),m=u.startsWith(`Đã có mẫu`);l.useEffect(()=>{t&&(i(t),o(``),c(``),d(``))},[t]);async function h(){if(!r||!a.trim()||f)return;let{provider:t,voice:i,boost:o}=r;p(!0);try{await e.run(()=>F(`save_preset`,{name:a,provider:t,voice:i,boost:o,...s.trim()&&{note:s},...P(r),...m&&{replace:!0}})),n()}catch(e){d(I(e))}p(!1)}return O.jsx(ae,{open:!!t,onOpenChange:e=>{e||n()},size:`sm`,closeLabel:`Đóng`,title:`Lưu thành mẫu`,description:r?en(e.providers,r):void 0,footer:O.jsxs(O.Fragment,{children:[O.jsx(k,{variant:`secondary`,onClick:n,children:`Hủy`}),O.jsx(k,{type:`submit`,form:`save-preset`,loading:f,disabled:!a.trim(),children:m?`Thay mẫu cũ`:`Lưu mẫu`})]}),children:O.jsxs(`form`,{id:`save-preset`,className:`stack`,onSubmit:e=>{e.preventDefault(),h()},children:[O.jsx(he,{label:`Tên mẫu`,placeholder:`Quảng cáo Riko`,maxLength:60,autoComplete:`off`,value:a,error:u||void 0,onChange:e=>{o(e.target.value),d(``)}}),O.jsx(he,{label:`Dùng khi nào`,optional:!0,placeholder:`Clip bán hàng ngắn`,maxLength:200,autoComplete:`off`,hint:`AI đọc dòng này để chọn mẫu hợp với nội dung.`,value:s,onChange:e=>c(e.target.value)})]})})}function xn({trigger:e,items:t,align:n=`start`,side:r=`bottom`,title:i,header:a,open:o,defaultOpen:s=!1,onOpenChange:c,menuClassName:u,width:d,empty:f=`Nothing here yet`,className:p,"aria-label":m}){let h=l.useId(),g=`${h}-trigger`,_=`${h}-menu`,v=`${h}-title`,[y,b]=l.useState(s),x=o??y,S=l.useRef(null),C=l.useRef(null),w=l.useRef(`first`),T=l.useRef(!x);x||(T.current=!0);let E=l.useRef(g),D=Array.isArray(t)?t.filter(Boolean):[],k=e=>{e!==x&&(o===void 0&&b(e),c?.(e))},A=()=>function(e,t){if(!e)return null;let n=e.querySelectorAll(`button, [href], input, [tabindex]`);for(let e of n)if(!t?.contains(e))return e;return null}(S.current,C.current),j=e=>{e===`now`&&A()?.focus({preventScroll:!0}),k(!1),e===!0&&En(A())},M=e=>{w.current=e?.detail?`menu`:`first`,k(!x)};l.useEffect(()=>{let e=A();e&&(e.id||=g,e.hasAttribute(`aria-haspopup`)||e.setAttribute(`aria-haspopup`,`menu`),E.current=e.id)},[]),l.useLayoutEffect(()=>{let e=C.current;if(!x||!e)return;er(e);let t=()=>S.current&&nr(e,S.current.getBoundingClientRect(),r,n,6);t(),window.addEventListener(`resize`,t),window.addEventListener(`scroll`,t,!0);let i=typeof ResizeObserver>`u`?null:new ResizeObserver(t);return i?.observe(e),()=>{window.removeEventListener(`resize`,t),window.removeEventListener(`scroll`,t,!0),i?.disconnect(),tr(e)}},[x,r,n]),l.useEffect(()=>{if(!x)return;let e=C.current?.querySelector(`:scope > .ui-dmc__list`),t=w.current;if(!e||!T.current)return;if(t===`menu`)return e.focus({preventScroll:!0});let n=wn(e),r=n.find(e=>e.getAttribute(`aria-checked`)===`true`);Tn((t===`last`?n[n.length-1]:r??n[0])??e)},[x]),l.useEffect(()=>{if(!x)return;let e=e=>{S.current?.contains(e.target)||j(!1)};return document.addEventListener(`pointerdown`,e,!0),()=>document.removeEventListener(`pointerdown`,e,!0)});let ee=e=>{x||e.key!==`ArrowDown`&&e.key!==`ArrowUp`||C.current?.contains(e.target)||(e.preventDefault(),w.current=e.key===`ArrowUp`?`last`:`first`,k(!0))},N=e=>{let t=e.relatedTarget;x&&t&&!S.current?.contains(t)&&j(!1)},te={id:g,"aria-haspopup":`menu`,"aria-expanded":x,"aria-controls":x?_:void 0,onClick:M};return O.jsxs(`span`,{ref:S,className:[`ui-dmc`,p].filter(Boolean).join(` `),onKeyDown:ee,onBlur:N,children:[O.jsx(`style`,{href:`ui-dropdown-menu-clean`,precedence:`default`,children:sr}),e({open:x,toggle:M,triggerProps:te}),x&&O.jsxs(`div`,{ref:C,className:[`ui-dmc__panel`,u].filter(Boolean).join(` `),popover:`manual`,"data-side":r,"data-align":n,style:d==null?void 0:{width:d,maxWidth:`calc(100vw - 16px)`},children:[a,i&&O.jsx(`span`,{className:`ui-dmc__title`,id:v,children:i}),O.jsx(Sn,{id:_,items:D,empty:f,labelledBy:i?v:m?void 0:E.current,label:i?void 0:m,onPick:()=>j(!0),onClose:j})]})]})}function Sn({id:e,items:t,empty:n,labelledBy:r,label:i,onPick:a,onClose:o,onBack:s}){let c=l.useId(),u=l.useRef(null),[d,f]=l.useState(null),[p,m]=l.useState(null),h=l.useRef(0),g=l.useRef(null),_=l.useRef({text:``,at:0});l.useEffect(()=>()=>window.clearTimeout(h.current),[]);let v=()=>{window.clearTimeout(h.current),g.current=null},y=(e,t,n)=>{window.clearTimeout(h.current),g.current=n,h.current=window.setTimeout(()=>{g.current=null,e()},t)},b=e=>u.current?.querySelector(`:scope > [data-index="${e}"]`)??null,x=(e,t)=>{v(),m(n=>n?.index===e?t?{index:e,focus:t}:n:{index:e,focus:t}),t&&p?.index===e&&Tn(wn(document.getElementById(`${c}-sub`)?.querySelector(`.ui-dmc__list`)??null)[0])},S=()=>{let e=p?.index;m(null),e!=null&&Tn(b(e))},C=(e,n)=>{let r=t[e];r&&!r.disabled&&(r.submenu?!n&&p?.index===e&&!p.focus?m(null):x(e,n):(r.onSelect?.(),r.keepOpen||a()))},w=e=>{let n=Date.now();_.current.text=n-_.current.at>700?e:_.current.text+e,_.current.at=n;let r=_.current.text.toLowerCase(),i=wn(u.current),a=i.indexOf(document.activeElement),o=r.length===1?a+1:Math.max(a,0);for(let e=0;e<i.length;e++){let n=i[(o+e)%i.length];if((t[Number(n.dataset.index)]?.label??``).toLowerCase().startsWith(r))return Tn(n)}},T=e=>{let n=wn(u.current),r=n.indexOf(document.activeElement),i=r>=0?Number(n[r].dataset.index):-1,a=i>=0?t[i]:void 0,c=()=>{e.preventDefault(),e.stopPropagation()},l=e=>{c(),p&&m(null),n.length&&Tn(n[(e+n.length)%n.length])};switch(e.key){case`ArrowDown`:return l(r+1);case`ArrowUp`:return l(r<0?-1:r-1);case`Home`:case`PageUp`:return l(0);case`End`:case`PageDown`:return l(-1);case`ArrowRight`:a?.submenu&&(c(),x(i,!0));return;case`ArrowLeft`:s&&(c(),s());return;case`Escape`:return c(),s?s():o(`now`);case`Enter`:case` `:return c(),e.key===` `&&Date.now()-_.current.at<700?w(` `):C(i,!0);case`Tab`:return o(`now`);default:e.key.length!==1||e.metaKey||e.ctrlKey||e.altKey||(c(),w(e.key))}},E=e=>{let t=e.target;if(t===u.current||t.parentElement!==u.current)return f(null);f({top:t.offsetTop,height:t.offsetHeight,danger:t.hasAttribute(`data-danger`)})},D=e=>{let t=e.relatedTarget;t&&t.parentElement===u.current||f(null)},k=p?t[p.index]?.submenu:void 0;return O.jsxs(O.Fragment,{children:[O.jsxs(`div`,{ref:u,id:e,className:`ui-dmc__list`,role:`menu`,"aria-orientation":`vertical`,"aria-labelledby":r,"aria-label":i,tabIndex:-1,onKeyDown:T,onFocus:E,onBlur:D,onPointerLeave:()=>{v(),u.current?.contains(document.activeElement)&&document.activeElement!==u.current&&u.current?.focus({preventScroll:!0})},children:[d&&O.jsx(`span`,{className:`ui-dmc__glow`,"aria-hidden":`true`,"data-danger":d.danger||void 0,style:{transform:`translateY(${d.top}px)`,height:d.height}}),t.length===0&&O.jsx(`span`,{className:`ui-dmc__empty`,children:n}),t.map((e,t)=>{let n=e.checked!==void 0&&!e.submenu,r=n?e.type===`checkbox`?`menuitemcheckbox`:`menuitemradio`:`menuitem`,i=p?.index===t;return O.jsxs(l.Fragment,{children:[e.divider&&t>0&&O.jsx(`span`,{className:`ui-dmc__sep`,role:`separator`}),O.jsxs(`div`,{className:`ui-dmc__item`,role:r,tabIndex:-1,"data-index":t,"aria-checked":n?!!e.checked:void 0,"aria-disabled":e.disabled||void 0,"aria-haspopup":e.submenu?`menu`:void 0,"aria-expanded":e.submenu?i:void 0,"aria-controls":e.submenu&&i?`${c}-sub-list`:void 0,"data-danger":e.danger||void 0,"data-rich":e.description?``:void 0,"data-open":i||void 0,onPointerDown:e=>e.preventDefault(),onPointerMove:n=>{let r=n.currentTarget;e.disabled?document.activeElement!==u.current&&u.current?.focus({preventScroll:!0}):(document.activeElement!==r&&r.focus({preventScroll:!0}),e.submenu?i?v():g.current!==t&&y(()=>x(t,!1),90,t):p?g.current!==-1&&y(()=>m(null),220,-1):v())},onClick:e=>C(t,e.detail===0),children:[(e.logo||e.icon)&&O.jsx(`span`,{className:`ui-dmc__icon`,"data-logo":e.logo?``:void 0,"aria-hidden":`true`,children:e.logo??O.jsx(ir,{icon:e.icon})}),O.jsxs(`span`,{className:`ui-dmc__label`,children:[O.jsx(`span`,{className:`ui-dmc__text`,title:e.label,children:e.label}),e.description&&O.jsx(`span`,{className:`ui-dmc__desc`,title:e.description,children:e.description})]}),e.shortcut&&O.jsx(`kbd`,{className:`ui-dmc__kbd`,children:e.shortcut}),e.submenu&&O.jsx(`span`,{className:`ui-dmc__more`,"aria-hidden":`true`,children:O.jsx(ar,{})}),n&&O.jsx(`span`,{className:`ui-dmc__check`,"aria-hidden":`true`,children:e.checked&&O.jsx(or,{})})]})]},`${t}-${e.label}`)})]}),p&&k&&O.jsx(Cn,{id:`${c}-sub`,listId:`${c}-sub-list`,row:()=>b(p.index),items:k,focus:p.focus,label:t[p.index]?.label,onEnter:()=>v(),onBack:S,onPick:a,onClose:o})]})}function Cn({id:e,listId:t,row:n,items:r,focus:i,label:a,onEnter:o,onBack:s,onPick:c,onClose:u}){let d=l.useRef(null);return l.useLayoutEffect(()=>{let e=d.current;if(!e)return;er(e);let t=()=>{let t=n()?.getBoundingClientRect();t&&nr(e,new DOMRect(t.left-4,t.top-4,t.width+8,t.height+8),`right`,`start`,4)};return t(),window.addEventListener(`resize`,t),window.addEventListener(`scroll`,t,!0),()=>{window.removeEventListener(`resize`,t),window.removeEventListener(`scroll`,t,!0),tr(e)}},[]),l.useEffect(()=>{i&&Tn(wn(d.current?.querySelector(`.ui-dmc__list`)??null)[0])},[i]),O.jsx(`div`,{ref:d,id:e,className:`ui-dmc__panel`,"data-sub":``,popover:`manual`,onPointerEnter:o,children:O.jsx(Sn,{id:t,items:r,label:a,onPick:c,onClose:u,onBack:s})})}var wn=e=>e?[...e.querySelectorAll(`:scope > [role^="menuitem"]:not([aria-disabled="true"])`)]:[];function Tn(e){e&&(e.focus({preventScroll:!0}),e.scrollIntoView?.({block:`nearest`}))}var En=e=>window.setTimeout(()=>{let t=document.activeElement;e?.isConnected&&(!t||t===document.body)&&e.focus({preventScroll:!0})});function er(e){`showPopover`in e&&!e.matches(`:popover-open`)&&e.showPopover()}function tr(e){`hidePopover`in e&&e.isConnected&&e.matches(`:popover-open`)&&e.hidePopover()}function nr(e,t,n,r,i){e.style.setProperty(`--ui-dmc-trigger-w`,`${Math.round(t.width)}px`);let a=document.documentElement.clientWidth||window.innerWidth,o=window.innerHeight;e.style.maxHeight=``;let s=e.offsetWidth,c=e.offsetHeight,l={bottom:o-t.bottom-i-8,top:t.top-i-8,right:a-t.right-i-8,left:t.left-i-8},u={top:`bottom`,bottom:`top`,left:`right`,right:`left`},d=n,f=r,p,m,h=d===`top`||d===`bottom`;if(l[d]<(h?c:s)&&l[u[d]]>l[d]&&(d=u[d]),!h&&l[d]<s)d=`bottom`,p=t.bottom-2,m=Math.min(Math.max(8,t.left+16),a-8-s),e.style.maxHeight=`${Math.max(120,o-p-8)}px`;else if(d===`top`||d===`bottom`){let n=Math.min(c,Math.max(120,l[d]));p=d===`bottom`?t.bottom+i:t.top-i-n,m=f===`start`?t.left:t.right-s,f===`start`&&m+s>a-8&&t.right-s>=8?(f=`end`,m=t.right-s):f===`end`&&m<8&&t.left+s<=a-8&&(f=`start`,m=t.left),m=Math.min(Math.max(8,m),a-8-s),c>n&&(e.style.maxHeight=`${n}px`)}else m=d===`right`?t.right+i:t.left-i-s,(p=f===`start`?t.top:t.bottom-c)+c>o-8&&(p=Math.max(8,o-8-c)),p<8&&(p=8),c>o-16&&(e.style.maxHeight=`${o-16}px`);e.style.top=`${Math.round(p)}px`,e.style.left=`${Math.round(m)}px`,e.dataset.side=d,e.dataset.align=f}var rr=e=>Array.isArray(e)&&e.length>0&&e.every(e=>Array.isArray(e)&&typeof e[0]==`string`);function ir({icon:e}){return rr(e)?O.jsx(`svg`,{viewBox:`0 0 24 24`,fill:`none`,focusable:`false`,children:e.map(([e,{key:t,...n}],r)=>l.createElement(e,{...n,key:String(t??r)}))}):O.jsx(O.Fragment,{children:e})}function ar(){return O.jsx(`svg`,{viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.5`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:O.jsx(`path`,{d:`M9 6s6 4.42 6 6-6 6-6 6`})})}function or(){return O.jsx(`svg`,{viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.8`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:O.jsx(`path`,{className:`ui-dmc__tick`,d:`M5 14 8.5 17.5 19 6.5`,pathLength:1})})}var sr=`
/* Colors and motion as variables – override them on .ui-dmc (see Theming in the docs) */
.ui-dmc {
  --ui-dmc-surface: var(--aui-overlay, var(--aui-surface, #ffffff));
  --ui-dmc-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-dmc-text: var(--aui-muted, rgba(0, 0, 0, 0.61));
  --ui-dmc-icon: var(--aui-muted, rgba(0, 0, 0, 0.45));
  --ui-dmc-faint: var(--aui-placeholder, rgba(0, 0, 0, 0.27));
  --ui-dmc-line: var(--aui-border, rgba(0, 0, 0, 0.06));
  --ui-dmc-glow: rgba(0, 0, 0, 0.035);
  --ui-dmc-danger: var(--aui-red, #f04438);
  --ui-dmc-danger-glow: color-mix(in srgb, var(--aui-red, #f04438) 8%, transparent);
  --ui-dmc-shadow: var(--aui-shadow-popover, 0 0 0 0.5px var(--aui-border-strong, rgba(0, 0, 0, 0.1)), 0 12px 32px -8px rgba(0, 0, 0, 0.16));
  --ui-dmc-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-dmc-ease: var(--aui-ease, cubic-bezier(0.22, 1, 0.36, 1));
  --ui-dmc-radius: calc(var(--aui-radius-lg, 10px) + 2px);
  --ui-dmc-row-radius: calc(var(--aui-radius-sm, 5px) + 3px);

  position: relative;
  display: inline-flex;
  min-width: 0;
}

/* The menu: a white card in the top layer, a 0.5px edge and a soft drop */
.ui-dmc__panel {
  position: fixed;
  inset: auto;
  z-index: 1000;
  display: flex;
  flex-direction: column;
  box-sizing: border-box;
  min-width: 168px;
  /* Fits its content up to 320px – long items shorten with … (full text on hover) instead of stretching it; the width prop lifts the cap */
  max-width: min(320px, calc(100vw - 16px));
  max-height: calc(100vh - 16px);
  margin: 0;
  padding: 4px;
  border: 0;
  border-radius: var(--ui-dmc-radius);
  background: var(--ui-dmc-surface);
  box-shadow: var(--ui-dmc-shadow);
  color: var(--ui-dmc-ink);
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  line-height: 20px;
  font-weight: 400;
  text-align: start;
  overflow: visible;
  -webkit-font-smoothing: antialiased;
  transform-origin: top left;
  animation: ui-dmc-in 220ms var(--ui-dmc-ease) both;
}
.ui-dmc__panel::backdrop { display: none; }
.ui-dmc__panel[data-align="end"] { transform-origin: top right; }
.ui-dmc__panel[data-side="top"] { transform-origin: bottom left; animation-name: ui-dmc-in-up; }
.ui-dmc__panel[data-side="top"][data-align="end"] { transform-origin: bottom right; }
.ui-dmc__panel[data-side="right"] { transform-origin: top left; animation-name: ui-dmc-in-side; animation-duration: 160ms; }
.ui-dmc__panel[data-side="left"] { transform-origin: top right; animation-name: ui-dmc-in-side; animation-duration: 160ms; }

.ui-dmc__title { display: block; flex: none; padding: 6px 10px 4px; font-size: 12px; line-height: 16px; font-weight: 500; color: var(--ui-dmc-faint); }

/* The rows; a long menu scrolls inside the card */
.ui-dmc__list {
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  align-content: start;
  gap: 1px;
  flex: 1 1 auto;
  min-height: 0;
  overflow-x: hidden; overflow-y: auto;
  overscroll-behavior: contain;
  scrollbar-width: thin;
}
.ui-dmc__list:focus { outline: none; }

/* One soft highlight that glides between the rows */
.ui-dmc__glow {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  border-radius: var(--ui-dmc-row-radius);
  background: var(--ui-dmc-glow);
  pointer-events: none;
  transition: transform 180ms var(--ui-dmc-ease), height 180ms var(--ui-dmc-ease), background-color 120ms ease;
}
.ui-dmc__glow[data-danger] { background: var(--ui-dmc-danger-glow); }

.ui-dmc__item {
  position: relative;
  display: flex;
  align-items: center;
  gap: 9px;
  box-sizing: border-box;
  min-width: 0;
  min-height: 32px;
  padding: 0 10px;
  border-radius: var(--ui-dmc-row-radius);
  color: var(--ui-dmc-text);
  white-space: nowrap;
  cursor: pointer;
  user-select: none;
  -webkit-tap-highlight-color: transparent;
  transition: color 120ms ease;
}
.ui-dmc__item[data-rich] { min-height: 44px; padding: 6px 10px; }
.ui-dmc__item:focus { outline: none; color: var(--ui-dmc-ink); }
.ui-dmc__item:focus-visible { outline: 2px solid var(--ui-dmc-focus); outline-offset: -2px; }
/* The item whose submenu is open keeps a highlight while the focus is in the submenu */
.ui-dmc__item[data-open] { color: var(--ui-dmc-ink); }
.ui-dmc__item[data-open]:not(:focus) { background: var(--ui-dmc-glow); }
.ui-dmc__item[aria-checked="true"] { color: var(--ui-dmc-ink); font-weight: 500; }
.ui-dmc__item[data-danger], .ui-dmc__item[data-danger]:focus { color: var(--ui-dmc-danger); }
.ui-dmc__item[aria-disabled="true"] { color: var(--ui-dmc-faint); cursor: default; }

.ui-dmc__icon { display: grid; flex: none; place-items: center; width: 16px; height: 16px; color: var(--ui-dmc-icon); transition: color 120ms ease; }
.ui-dmc__icon > svg { display: block; width: 15px; height: 15px; }
.ui-dmc__icon[data-logo] > svg, .ui-dmc__icon[data-logo] > img { width: 14px; height: 14px; }
.ui-dmc__item:focus .ui-dmc__icon:not([data-logo]), .ui-dmc__item[data-open] .ui-dmc__icon:not([data-logo]) { color: var(--ui-dmc-ink); }
.ui-dmc__item[data-danger] .ui-dmc__icon { color: var(--ui-dmc-danger); }
.ui-dmc__item[aria-disabled="true"] .ui-dmc__icon { opacity: 0.5; color: var(--ui-dmc-icon); }

/* Long names stay on one line – the full name on hover */
.ui-dmc__label { display: grid; flex: 1; gap: 1px; min-width: 0; }
.ui-dmc__text, .ui-dmc__desc { overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }
.ui-dmc__desc { font-size: 12px; line-height: 16px; font-weight: 400; color: var(--ui-dmc-faint); }

.ui-dmc__kbd { flex: none; padding-left: 16px; font: inherit; font-size: 12px; font-weight: 400; letter-spacing: 0.04em; color: var(--ui-dmc-faint); }
.ui-dmc__more, .ui-dmc__check { display: grid; flex: none; place-items: center; width: 14px; height: 14px; }
.ui-dmc__more { color: var(--ui-dmc-faint); }
.ui-dmc__check { color: var(--ui-dmc-ink); }
.ui-dmc__more > svg, .ui-dmc__check > svg { display: block; width: 14px; height: 14px; }
.ui-dmc__tick { stroke-dasharray: 1; animation: ui-dmc-draw 280ms 40ms var(--ui-dmc-ease) both; }

.ui-dmc__sep { display: block; height: 1px; margin: 4px 6px; background: var(--ui-dmc-line); }
.ui-dmc__empty { display: block; padding: 6px 8px; color: var(--ui-dmc-faint); }

@keyframes ui-dmc-in { from { opacity: 0; transform: scale(0.96) translateY(-4px); } }
@keyframes ui-dmc-in-up { from { opacity: 0; transform: scale(0.96) translateY(4px); } }
@keyframes ui-dmc-in-side { from { opacity: 0; transform: scale(0.98); } }
@keyframes ui-dmc-draw { from { stroke-dashoffset: 1; } to { stroke-dashoffset: 0; } }

/* Touch screens: rows a finger can hit */
@media (pointer: coarse) {
  .ui-dmc__item { min-height: 40px; }
  .ui-dmc__item[data-rich] { min-height: 48px; }
}

@media (prefers-reduced-motion: reduce) {
  .ui-dmc__panel, .ui-dmc__tick { animation-duration: 1ms; }
  .ui-dmc__glow, .ui-dmc__item, .ui-dmc__icon { transition-duration: 1ms; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-dmc {
  --ui-dmc-surface: var(--aui-overlay, var(--aui-surface, #1b1b1e));
  --ui-dmc-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-dmc-text: var(--aui-muted, rgba(255, 255, 255, 0.62));
  --ui-dmc-icon: var(--aui-muted, rgba(255, 255, 255, 0.45));
  --ui-dmc-faint: var(--aui-placeholder, rgba(255, 255, 255, 0.28));
  --ui-dmc-line: var(--aui-border, rgba(255, 255, 255, 0.08));
  --ui-dmc-glow: rgba(255, 255, 255, 0.06);
  --ui-dmc-danger: var(--aui-red, #ff6b5f);
  --ui-dmc-danger-glow: color-mix(in srgb, var(--aui-red, #ff6b5f) 14%, transparent);
  --ui-dmc-shadow: var(--aui-shadow-popover, 0 0 0 0.5px var(--aui-border-strong, rgba(255, 255, 255, 0.14)), 0 12px 32px -8px rgba(0, 0, 0, 0.6));
  --ui-dmc-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
  color-scheme: dark;
}
`;function cr({src:e,length:t,label:n}){let r=l.useRef(null),[i,a]=l.useState(!1),[o,s]=l.useState(!1),[c,u]=l.useState(0),[d,f]=l.useState(t),p=()=>{let e=r.current;e.paused?e.play().then(()=>s(!1),()=>s(!0)):e.pause()},m=e=>{r.current.currentTime=e,u(e)};return O.jsxs(`div`,{className:`player`,children:[O.jsx(`audio`,{ref:r,src:e,preload:t?`none`:`metadata`,onPlay:()=>a(!0),onPause:()=>a(!1),onEnded:()=>m(0),onTimeUpdate:e=>u(e.currentTarget.currentTime),onLoadedMetadata:e=>{Number.isFinite(e.currentTarget.duration)&&f(e.currentTarget.duration)}}),O.jsx(fn,{variant:`secondary`,icon:i?y:b,label:i?`Dừng`:`Nghe ${n}`,title:``,onClick:p}),O.jsx(`input`,{type:`range`,className:`seek`,"aria-label":`Vị trí phát`,"aria-valuetext":`${Ct(c)} trên ${Ct(d)}`,min:0,max:d||1,step:.1,value:Math.min(c,d||1),style:{"--at":`${d?c/d*100:0}%`},onChange:e=>m(Number(e.target.value))}),O.jsx(`time`,{children:o?`Không phát được`:`${Ct(c)} / ${Ct(d)}`})]})}function lr({studio:e,state:t,onSave:n}){let[r,i]=l.useState(``),[a,o]=l.useState(null),[s,c]=l.useState(!1),u=t=>{let{provider:n,voice:r,text:a}=t;i(``),e.change({provider:n,voice:r,text:a,...P(t)}).catch(e=>i(I(e)))};return O.jsxs(`section`,{className:`takes`,children:[O.jsx(`div`,{className:`heading`,children:O.jsx(`h2`,{children:`Bản đã tạo`})}),O.jsx(we,{text:r}),t.takes.length===0?O.jsx(an,{icon:d,title:`Chưa có bản nào`,text:`Audio bạn hoặc AI tạo sẽ hiện ở đây.`}):O.jsx(et,{children:O.jsx(nt,{children:O.jsx(`ul`,{children:t.takes.map(t=>O.jsx(ur,{take:t,title:en(e.providers,t),onReuse:()=>u(t),onSave:()=>n({...t,boost:t.boosted}),onDelete:()=>{o(t),c(!0)}},t.id))})})}),O.jsx(oe,{open:s,onOpenChange:c,title:`Xóa hẳn bản audio này?`,description:a?`${en(e.providers,a)}. Không hoàn tác được.`:void 0,confirmLabel:`Xóa audio`,cancelLabel:`Giữ lại`,danger:!0,onConfirm:()=>e.run(()=>F(`delete_take`,{id:a.id})).catch(e=>i(I(e)))})]})}function ur({take:e,title:t,onReuse:n,onSave:r,onDelete:i}){let[a,o]=l.useState(!0),[s,c]=l.useState(!1),u=l.useRef(null);l.useEffect(()=>{if(!a)return;let e=new ResizeObserver(([{target:e}])=>c(e.scrollHeight>e.clientHeight+1));return e.observe(u.current),()=>e.disconnect()},[a]);let d=new Date(e.created).toLocaleString(`vi`,{dateStyle:`short`,timeStyle:`short`});return O.jsxs(`li`,{children:[O.jsxs(`div`,{className:`take-head`,children:[O.jsxs(`div`,{children:[O.jsx(`b`,{children:e.preset??t}),O.jsxs(`p`,{className:`quiet`,children:[e.preset?`${t}, `:``,d]})]}),O.jsx(xn,{align:`end`,items:[{label:`Dùng lại giọng và đoạn văn`,icon:x,onSelect:n},{label:`Lưu thành mẫu`,icon:p,onSelect:r},{label:`Tải về`,icon:g,onSelect:()=>Object.assign(document.createElement(`a`),{href:e.url,download:`${t} ${e.url.split(`/`).pop()}`}).click()},{label:`Xóa`,icon:h,danger:!0,divider:!0,onSelect:i}],trigger:({triggerProps:e})=>O.jsx(fn,{icon:v,label:`Thao tác với bản ${t}, ${d}`,title:``,...e})})]}),O.jsx(cr,{src:e.url,length:e.seconds??0,label:t}),O.jsx(`p`,{ref:u,className:a?`take-text short`:`take-text`,children:e.text}),(s||!a)&&O.jsx(k,{variant:`ghost`,size:`sm`,style:{marginInlineStart:-8},onClick:()=>o(!a),children:a?`Xem hết`:`Thu gọn`})]})}function dr({value:e,defaultValue:t=null,onValueChange:n,min:r,max:i,step:a=1,largeStep:o,unit:s,prefix:c,locale:u,formatOptions:d,label:f,hint:p,error:m,optional:h=!1,size:g=`md`,className:_,inputClassName:v,id:y,name:b,form:x,disabled:S,readOnly:C,placeholder:w,onKeyDown:T,onBlur:E,ref:D,"aria-describedby":k,...A}){let j=l.useId(),M=y??`${j}-input`,ee=`${j}-message`,N=l.useRef(null),[te,ne]=l.useState(t),re=e!==void 0,ie=re?e:te,P=ie!=null&&Number.isFinite(ie)?ie:null,[F,I]=l.useState(null),ae=a>0&&Number.isFinite(a)?a:1,oe=o&&o>0?o:ae*10,se=r??-1/0,ce=i??1/0,le=l.useMemo(()=>{try{return new Intl.NumberFormat(u,d)}catch{return new Intl.NumberFormat(void 0,d)}},[u,d]),ue=d?.style===`percent`,L=l.useMemo(()=>{var e=le,t=e.formatToParts(-12345.6789);return{group:t.find(e=>e.type===`group`)?.value??``,decimal:t.find(e=>e.type===`decimal`)?.value??`.`,decimals:(e.resolvedOptions().minimumFractionDigits??0)>0}},[le]),R=F??(P===null?``:le.format(P)),de=!!m||A[`aria-invalid`]===!0||A[`aria-invalid`]===`true`,fe=pr(m)?m:pr(p)?p:null,pe=fr.includes(g)?g:`md`,me=f==null&&!A[`aria-label`]&&!A[`aria-labelledby`]&&typeof w==`string`?w:void 0,z=e=>Math.min(ce,Math.max(se,e)),B=e=>{re||ne(e),e!==P&&n?.(e)},he=e=>{let t=e.replace(/[\s  ]/g,``);if(t===``)return null;L.group&&(t=t.split(L.group).join(``)),L.decimal!==`.`&&(t=t.split(L.decimal).join(`.`));let n=/^[-−]|[-−]$|^\(.*\)$/.test(t);if((t=t.replace(/[^\d.]/g,``))===``||t===`.`||(t.match(/\./g)?.length??0)>1)return NaN;let r=Number(t)*(n?-1:1);return ue?r/100:r},ge=()=>{if(F===null)return;let e=he(F);if(I(null),e===null)return B(null);Number.isFinite(e)&&B(z(mr(e,ae)))},_e=(e,t=ae)=>{if(S||C)return;let n=F===null?P:he(F),r=n!==null&&Number.isFinite(n)?n:null,i=Number.isFinite(se)?se:0,a;if(r===null)a=z(Number.isFinite(se)?se:0);else if(t!==ae)a=z(mr(i+Math.round((r+e*t-i)/ae)*ae,ae));else{let n=(r-i)/t,o=e>0?Math.floor(n+1e-9)+1:Math.ceil(n-1e-9)-1;a=z(mr(i+o*t,t))}I(null),a===r?F!==null&&B(a):(B(a),hr(N.current,e))},ve=P!==null&&P<=se,ye=P!==null&&P>=ce,be=l.useRef(null),xe=()=>{be.current&&window.clearTimeout(be.current.timer),be.current=null},Se=l.useRef(_e);Se.current=_e;let Ce=e=>{xe(),Se.current(e);let t=n=>{be.current={dir:e,timer:window.setTimeout(()=>{Se.current(e),t(n>=400?120:Math.max(40,n*.9))},n)}};t(400)};l.useEffect(()=>xe,[]),l.useEffect(()=>{be.current&&(be.current.dir>0&&ye||be.current.dir<0&&ve)&&xe()},[ye,ve]);let we=typeof s==`string`?s:``,Te=P===null?void 0:`${typeof c==`string`?c:``}${le.format(P)}${we?` ${we}`:``}`,Ee=e=>{let t=S||C||(e>0?ye:ve);return O.jsx(`button`,{type:`button`,className:`ui-nmic__step`,tabIndex:-1,"aria-label":e>0?`Tăng`:`Giảm`,"aria-controls":M,"aria-disabled":t||void 0,disabled:S,onPointerDown:n=>{n.button===0&&(n.preventDefault(),t||Ce(e))},onPointerUp:xe,onPointerLeave:xe,onPointerCancel:xe,onContextMenu:e=>e.preventDefault(),onClick:n=>{n.detail===0&&!t&&_e(e)},children:e>0?O.jsx(_r,{}):O.jsx(gr,{})})};return O.jsxs(`div`,{className:[`ui-nmic`,_].filter(Boolean).join(` `),"data-size":pe,"data-invalid":de||void 0,"data-disabled":S||void 0,"data-readonly":C||void 0,children:[O.jsx(`style`,{href:`ui-number-input-clean`,precedence:`default`,children:vr}),f!=null&&O.jsxs(`div`,{className:`ui-nmic__head`,children:[O.jsx(`label`,{className:`ui-nmic__label`,htmlFor:M,children:f}),h&&O.jsx(`span`,{className:`ui-nmic__optional`,children:`Không bắt buộc`})]}),O.jsxs(`div`,{className:`ui-nmic__box`,onPointerDown:e=>{e.target===N.current||e.target.closest(`button`)||(e.preventDefault(),N.current?.focus())},children:[c!=null&&O.jsx(`span`,{className:`ui-nmic__affix`,"data-side":`start`,children:c}),O.jsx(`input`,{...A,ref:e=>{N.current=e,typeof D==`function`?D(e):D&&(D.current=e)},id:M,className:[`ui-nmic__input`,v].filter(Boolean).join(` `),type:`text`,inputMode:se<0?`text`:!Number.isInteger(ae)||L.decimals||ue?`decimal`:`numeric`,role:`spinbutton`,autoComplete:`off`,autoCorrect:`off`,spellCheck:!1,value:R,placeholder:w,disabled:S,readOnly:C,form:x,"aria-label":A[`aria-label`]??me,"aria-valuenow":P??void 0,"aria-valuemin":Number.isFinite(se)?se:void 0,"aria-valuemax":Number.isFinite(ce)?ce:void 0,"aria-valuetext":Te,"aria-invalid":de||void 0,"aria-describedby":[k,fe?ee:null].filter(Boolean).join(` `)||void 0,style:{width:`calc(${Math.max(2,(R||w||``).length)}ch + 2px)`,...A.style},onChange:e=>I(e.target.value.replace(V,``)),onBlur:e=>{ge(),E?.(e)},onKeyDown:e=>{if(T?.(e),e.defaultPrevented||e.nativeEvent.isComposing)return;let t={ArrowUp:()=>_e(1),ArrowDown:()=>_e(-1),PageUp:()=>_e(1,oe),PageDown:()=>_e(-1,oe),Enter:()=>ge(),Escape:()=>I(null)};Number.isFinite(se)&&(t.Home=()=>(I(null),B(se),hr(N.current,-1))),Number.isFinite(ce)&&(t.End=()=>(I(null),B(ce),hr(N.current,1)));let n=t[e.key];n&&!C&&(e.key!==`Escape`||F!==null)&&(e.key!==`Enter`&&e.preventDefault(),n())}}),s!=null&&O.jsx(`span`,{className:`ui-nmic__affix`,"data-side":`end`,children:s}),O.jsxs(`span`,{className:`ui-nmic__steps`,children:[Ee(-1),Ee(1)]})]}),b&&O.jsx(`input`,{type:`hidden`,name:b,form:x,value:P??``,disabled:S}),fe&&O.jsx(`p`,{className:`ui-nmic__message`,id:ee,dir:`auto`,"aria-live":pr(m)?`polite`:void 0,children:fe},pr(m)?`error`:`hint`)]})}var fr=[`sm`,`md`,`lg`],V=/[^\d.,'’\s  \-−%]/g,pr=e=>e!=null&&typeof e!=`boolean`&&e!==``;function mr(e,t){let n=Math.max(10,(String(t).split(`.`)[1]??``).length);return Number(e.toFixed(Math.min(n,15)))}function hr(e,t){e&&typeof e.animate==`function`&&(window.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches||e.animate([{transform:`translateY(${t*5}px)`,opacity:.35,filter:`blur(1.5px)`},{transform:`none`,opacity:1,filter:`none`}],{duration:220,easing:`cubic-bezier(0.22, 1, 0.36, 1)`}))}function gr(){return O.jsx(`svg`,{viewBox:`0 0 24 24`,width:`16`,height:`16`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.8`,strokeLinecap:`round`,"aria-hidden":`true`,children:O.jsx(`path`,{d:`M20 12H4`})})}function _r(){return O.jsx(`svg`,{viewBox:`0 0 24 24`,width:`16`,height:`16`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.8`,strokeLinecap:`round`,"aria-hidden":`true`,children:O.jsx(`path`,{d:`M12 4v16M20 12H4`})})}var vr=`
/* Colors and motion as variables – override them on .ui-nmic (see Theming in the docs) */
.ui-nmic {
  --ui-nmic-title: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-nmic-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-nmic-subtle: var(--aui-muted, rgba(0, 0, 0, 0.45));
  --ui-nmic-faint: var(--aui-placeholder, rgba(0, 0, 0, 0.3));
  --ui-nmic-icon: var(--aui-muted, rgba(0, 0, 0, 0.447));
  --ui-nmic-surface: var(--aui-surface, #ffffff);
  --ui-nmic-wash: rgba(0, 0, 0, 0.04);
  --ui-nmic-press: rgba(0, 0, 0, 0.07);
  --ui-nmic-readonly: rgba(0, 0, 0, 0.02);
  --ui-nmic-shadow: 0 0 0 0.5px var(--aui-border, rgba(0, 0, 0, 0.08)), 0 1px 1px -1px rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --ui-nmic-shadow-hover: 0 0 0 0.5px var(--aui-border-strong, rgba(0, 0, 0, 0.13)), 0 1px 1px -1px rgba(0, 0, 0, 0.12), 0 1px 2px 0 rgba(0, 0, 0, 0.06);
  --ui-nmic-shadow-focus: 0 0 0 1px var(--aui-border-strong, rgba(0, 0, 0, 0.28)), 0 1px 2px 0 rgba(0, 0, 0, 0.06);
  --ui-nmic-danger: var(--aui-danger, #c4320a);
  --ui-nmic-danger-edge: color-mix(in srgb, var(--aui-red, #f04438) 55%, transparent);
  --ui-nmic-danger-edge-focus: rgba(229, 72, 77, 0.8);
  --ui-nmic-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-nmic-ease: cubic-bezier(0.22, 1, 0.36, 1);

  --h: 32px;
  --px: 10px;
  --fs: 13px;
  --radius: var(--aui-radius, 7px);

  display: flex;
  flex-direction: column;
  gap: 6px;
  min-width: 0;
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  line-height: 20px;
  color: var(--ui-nmic-ink);
  -webkit-font-smoothing: antialiased;
}
.ui-nmic[data-size="sm"] { --h: 28px; --px: 8px; --radius: calc(var(--aui-radius, 7px) - 1px); }
.ui-nmic[data-size="lg"] { --h: 36px; --px: 12px; --fs: 14px; --radius: calc(var(--aui-radius, 7px) + 1px); }
/* Touch screens: a comfortable tap height, and 16px text so iOS doesn't zoom in on focus */
@media (pointer: coarse) {
  .ui-nmic { --fs: 16px; }
  .ui-nmic[data-size="sm"] { --h: 36px; }
  .ui-nmic[data-size="md"] { --h: 40px; }
  .ui-nmic[data-size="lg"] { --h: 44px; }
}

.ui-nmic__head { display: flex; align-items: baseline; gap: 6px; min-width: 0; }
.ui-nmic__label { min-width: 0; font-weight: 500; color: var(--ui-nmic-title); overflow-wrap: anywhere; cursor: default; }
.ui-nmic__optional { flex: none; font-size: 12px; line-height: 16px; color: var(--ui-nmic-subtle); }

/* The box: white, a hairline shadow as its edge; hover and focus only make that edge firmer – no ring */
.ui-nmic__box {
  display: flex;
  align-items: center;
  gap: 4px;
  box-sizing: border-box;
  height: var(--h);
  min-width: 0;
  padding-inline: var(--px) 4px;
  border-radius: var(--radius);
  background: var(--ui-nmic-surface);
  box-shadow: var(--ui-nmic-shadow);
  cursor: text;
  transition: box-shadow 140ms ease, background-color 140ms ease;
}
.ui-nmic__box:hover { box-shadow: var(--ui-nmic-shadow-hover); }
.ui-nmic__box:has(.ui-nmic__input:focus) { box-shadow: var(--ui-nmic-shadow-focus); }
.ui-nmic[data-invalid] .ui-nmic__box { box-shadow: 0 0 0 1px var(--ui-nmic-danger-edge), 0 1px 2px 0 rgba(0, 0, 0, 0.05); }
.ui-nmic[data-invalid] .ui-nmic__box:has(.ui-nmic__input:focus) { box-shadow: 0 0 0 1px var(--ui-nmic-danger-edge-focus), 0 1px 2px 0 rgba(0, 0, 0, 0.05); }
.ui-nmic[data-readonly] .ui-nmic__box { background: var(--ui-nmic-readonly); box-shadow: 0 0 0 0.5px rgba(0, 0, 0, 0.08); cursor: default; }
.ui-nmic[data-disabled] .ui-nmic__box { background: var(--ui-nmic-readonly); box-shadow: 0 0 0 0.5px rgba(0, 0, 0, 0.06); cursor: not-allowed; }
.ui-nmic[data-disabled] { opacity: 0.55; }

/* The value: as wide as its text (set inline), so the unit follows it; it shrinks before the buttons do */
.ui-nmic__input {
  flex: 0 1 auto;
  min-width: 2ch;
  max-width: 100%;
  height: 100%;
  margin: 0;
  padding: 0;
  border: 0;
  outline: 0;
  background: transparent;
  font: inherit;
  font-size: var(--fs);
  font-variant-numeric: tabular-nums;
  color: var(--ui-nmic-ink);
  text-overflow: ellipsis;
  -webkit-appearance: none;
  appearance: none;
}
.ui-nmic__input::placeholder { color: var(--ui-nmic-faint); opacity: 1; }
.ui-nmic__input:disabled { cursor: not-allowed; }

/* Prefix and unit: quiet text right against the value */
.ui-nmic__affix {
  display: inline-flex;
  flex: 0 1 auto;
  align-items: center;
  min-width: 0;
  max-width: 40%;
  font-size: var(--fs);
  color: var(--ui-nmic-subtle);
  white-space: nowrap;
  user-select: none;
  overflow: hidden;
  text-overflow: ellipsis;
}
.ui-nmic__affix[data-side="start"] { margin-inline-end: -2px; }
.ui-nmic__affix > svg { display: block; width: 16px; height: 16px; flex: none; color: var(--ui-nmic-icon); }

/* − and +: two small ghost buttons at the end */
.ui-nmic__steps { display: flex; flex: none; gap: 2px; margin-inline-start: auto; padding-inline-start: 4px; }
.ui-nmic__step {
  display: grid;
  place-items: center;
  position: relative;
  width: calc(var(--h) - 8px);
  height: calc(var(--h) - 8px);
  max-width: 26px;
  max-height: 26px;
  margin: 0;
  padding: 0;
  border: 0;
  border-radius: calc(var(--radius) - 3px);
  background: transparent;
  color: var(--ui-nmic-icon);
  cursor: pointer;
  touch-action: manipulation;
  user-select: none;
  -webkit-user-select: none;
  -webkit-tap-highlight-color: transparent;
  transition: background-color 140ms ease, color 140ms ease;
}
.ui-nmic__step:hover:not([aria-disabled]):not(:disabled) { background: var(--ui-nmic-wash); color: var(--ui-nmic-ink); }
.ui-nmic__step:active:not([aria-disabled]):not(:disabled) { background: var(--ui-nmic-press); }
.ui-nmic__step:focus-visible { outline: 2px solid var(--ui-nmic-focus); outline-offset: -2px; }
.ui-nmic__step[aria-disabled], .ui-nmic__step:disabled { opacity: 0.35; cursor: default; }
.ui-nmic__step svg { display: block; transition: transform 120ms var(--ui-nmic-ease); }
.ui-nmic__step:active:not([aria-disabled]):not(:disabled) svg { transform: scale(0.86); }
.ui-nmic[data-readonly] .ui-nmic__steps { display: none; }
/* Touch screens: bigger buttons and a hit area that reaches past them */
@media (pointer: coarse) {
  .ui-nmic__step { width: 32px; height: 32px; max-width: none; max-height: none; }
  .ui-nmic__step::before { content: ""; position: absolute; inset: -4px 0; }
}

/* Under the field: the hint, or the error in its place */
.ui-nmic__message {
  margin: 0;
  font-size: 12px;
  line-height: 16px;
  color: var(--ui-nmic-subtle);
  overflow-wrap: anywhere;
  animation: ui-nmic-message 260ms var(--ui-nmic-ease);
}
.ui-nmic[data-invalid] .ui-nmic__message { color: var(--ui-nmic-danger); }

@keyframes ui-nmic-message {
  from { opacity: 0; transform: translateY(-3px); filter: blur(2px); }
}

@media (prefers-reduced-motion: reduce) {
  .ui-nmic * { animation-duration: 1ms !important; transition-duration: 1ms !important; }
  .ui-nmic__box { transition-duration: 1ms; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-nmic {
  --ui-nmic-title: var(--aui-ink, rgba(255, 255, 255, 0.92));
  --ui-nmic-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-nmic-subtle: var(--aui-muted, rgba(255, 255, 255, 0.46));
  --ui-nmic-faint: var(--aui-placeholder, rgba(255, 255, 255, 0.3));
  --ui-nmic-icon: var(--aui-muted, rgba(255, 255, 255, 0.5));
  --ui-nmic-surface: var(--aui-surface, #1c1c1e);
  --ui-nmic-wash: rgba(255, 255, 255, 0.07);
  --ui-nmic-press: rgba(255, 255, 255, 0.11);
  --ui-nmic-readonly: rgba(255, 255, 255, 0.03);
  --ui-nmic-shadow: 0 0 0 0.5px var(--aui-border, rgba(255, 255, 255, 0.14)), 0 1px 2px 0 rgba(0, 0, 0, 0.4);
  --ui-nmic-shadow-hover: 0 0 0 0.5px var(--aui-border-strong, rgba(255, 255, 255, 0.2)), 0 1px 2px 0 rgba(0, 0, 0, 0.4);
  --ui-nmic-shadow-focus: 0 0 0 1px var(--aui-border-strong, rgba(255, 255, 255, 0.3)), 0 1px 2px 0 rgba(0, 0, 0, 0.4);
  --ui-nmic-danger: var(--aui-danger, #ff8a7a);
  --ui-nmic-danger-edge: color-mix(in srgb, var(--aui-red, #ff6b5f) 50%, transparent);
  --ui-nmic-danger-edge-focus: rgba(255, 99, 105, 0.75);
  --ui-nmic-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
}
:where(.dark, [data-theme="dark"]) .ui-nmic[data-readonly] .ui-nmic__box,
:where(.dark, [data-theme="dark"]) .ui-nmic[data-disabled] .ui-nmic__box { box-shadow: 0 0 0 0.5px rgba(255, 255, 255, 0.12); }
`;function yr({options:e,value:t,defaultValue:n=null,onChange:r,placeholder:i=`Choose…`,label:a,hint:o,error:s,optional:c=!1,size:u=`md`,disabled:d=!1,name:f,required:p,id:m,className:h,"aria-label":g,ref:_}){let v=l.useId(),y=m??`${v}-trigger`,b=`${v}-list`,x=`${v}-label`,S=`${v}-message`,C=e=>`${v}-option-${e}`,[w,T]=l.useState(n),E=t===void 0?w:t,D=e.find(e=>e.value===E)??null,[k,A]=l.useState(!1),[j,M]=l.useState(-1),[ee,N]=l.useState(null),[te,ne]=l.useState(null),re=l.useRef(null),ie=l.useRef(null),P=l.useRef({text:``,at:0}),F=!!s,I=xr(s)?s:xr(o)?o:null,ae=br.includes(u)?u:`md`,oe=t=>t>=0&&t<e.length&&!e[t].disabled,se=()=>e.findIndex(e=>!e.disabled),ce=()=>{for(let t=e.length-1;t>=0;t--)if(!e[t].disabled)return t;return-1},le=(t,n)=>{for(let r=t+n;r>=0&&r<e.length;r+=n)if(!e[r].disabled)return r;return t},ue=t=>{if(d||!e.length)return;let n=e.findIndex(e=>e.value===E);M(t??(oe(n)?n:se())),A(!0)},L=(e=!0)=>{A(!1),ne(null),N(null),e&&re.current?.focus({preventScroll:!0})},R=n=>{if(!oe(n))return;let i=e[n];t===void 0&&T(i.value),i.value!==E&&r?.(i.value,i),L()},de=()=>{let e=re.current;if(!e)return;let t=e.getBoundingClientRect(),n=window.innerHeight-t.bottom-4-8,r=t.top-4-8,i=Math.min(ie.current?.scrollHeight??400,400),a=n<Math.min(i,160)&&r>n,o=Math.max(t.width,180),s=Math.min(Math.max(8,t.left),window.innerWidth-o-8);N({top:a?t.top-4:t.bottom+4,left:s,width:o,maxHeight:Math.max(120,Math.min(400,a?r:n)),up:a})};l.useLayoutEffect(()=>{if(!k)return;let e=ie.current;e&&`showPopover`in e&&!e.matches(`:popover-open`)&&e.showPopover(),de();let t=()=>de();return window.addEventListener(`resize`,t),window.addEventListener(`scroll`,t,!0),()=>{window.removeEventListener(`resize`,t),window.removeEventListener(`scroll`,t,!0),e&&`hidePopover`in e&&e.matches(`:popover-open`)&&e.hidePopover()}},[k]),l.useEffect(()=>{if(!k)return;let e=e=>{let t=e.target;re.current?.contains(t)||ie.current?.contains(t)||L(!1)};return document.addEventListener(`pointerdown`,e,!0),()=>document.removeEventListener(`pointerdown`,e,!0)},[k]),l.useLayoutEffect(()=>{if(!k||j<0)return;let e=ie.current?.querySelector(`[data-index="${j}"]`);e&&(ne({top:e.offsetTop,height:e.offsetHeight}),e.scrollIntoView({block:`nearest`}))},[j,k,ee]);let fe=t=>{let n=Date.now();P.current.text=n-P.current.at>700?t:P.current.text+t,P.current.at=n;let r=P.current.text.toLowerCase(),i=k?j:e.findIndex(e=>e.value===E),a=[...e.keys()].map(t=>(t+i+ +(r.length===1)+e.length)%e.length).find(t=>oe(t)&&e[t].label.toLowerCase().startsWith(r));a!==void 0&&(k?M(a):R(a))};return O.jsxs(`div`,{className:[`ui-selc`,h].filter(Boolean).join(` `),"data-size":ae,"data-open":k||void 0,"data-invalid":F||void 0,"data-disabled":d||void 0,children:[O.jsx(`style`,{href:`ui-select-clean`,precedence:`default`,children:wr}),a!=null&&O.jsxs(`div`,{className:`ui-selc__head`,children:[O.jsx(`label`,{className:`ui-selc__label`,id:x,htmlFor:y,children:a}),c&&O.jsx(`span`,{className:`ui-selc__optional`,children:`Không bắt buộc`})]}),O.jsxs(`button`,{ref:e=>{re.current=e,typeof _==`function`?_(e):_&&(_.current=e)},id:y,type:`button`,className:`ui-selc__trigger`,role:`combobox`,"aria-haspopup":`listbox`,"aria-expanded":k,"aria-controls":b,"aria-activedescendant":k&&j>=0?C(j):void 0,"aria-label":g,"aria-labelledby":g||a==null?void 0:`${x} ${y}`,"aria-describedby":I?S:void 0,"aria-invalid":F||void 0,"aria-required":p||void 0,disabled:d,onClick:()=>k?L():ue(),onKeyDown:e=>{if(!d){if(!k)e.key===`ArrowDown`||e.key===`ArrowUp`||e.key===`Enter`||e.key===` `?(e.preventDefault(),ue()):e.key.length!==1||e.metaKey||e.ctrlKey||e.altKey||fe(e.key);else switch(e.key){case`ArrowDown`:e.preventDefault(),M(e=>le(e,1));break;case`ArrowUp`:e.preventDefault(),M(e=>le(e,-1));break;case`Home`:case`PageUp`:e.preventDefault(),M(se());break;case`End`:case`PageDown`:e.preventDefault(),M(ce());break;case`Enter`:case` `:e.preventDefault(),e.key===` `&&Date.now()-P.current.at<700?fe(` `):R(j);break;case`Escape`:e.preventDefault(),L();break;case`Tab`:L(!1);break;default:e.key.length!==1||e.metaKey||e.ctrlKey||e.altKey||fe(e.key)}}},children:[D?.icon&&O.jsx(`span`,{className:`ui-selc__icon`,"aria-hidden":`true`,children:D.icon}),O.jsx(`span`,{className:`ui-selc__value`,"data-empty":D?void 0:``,title:D?.label,children:D?D.label:i}),O.jsx(`span`,{className:`ui-selc__chevron`,"aria-hidden":`true`,children:O.jsx(Sr,{})})]}),f&&O.jsx(`input`,{type:`hidden`,name:f,value:E??``}),k&&O.jsxs(`div`,{ref:ie,id:b,className:`ui-selc__list`,role:`listbox`,"aria-labelledby":a==null?void 0:x,"aria-label":a==null?g??i:void 0,popover:`manual`,"data-up":ee?.up||void 0,style:ee?{top:ee.up?void 0:ee.top,bottom:ee.up?window.innerHeight-ee.top:void 0,left:ee.left,width:ee.width,maxHeight:ee.maxHeight}:void 0,onPointerLeave:()=>M(-1),children:[te&&O.jsx(`span`,{className:`ui-selc__glow`,"aria-hidden":`true`,style:{transform:`translateY(${te.top}px)`,height:te.height}}),e.map((e,t)=>O.jsxs(`div`,{id:C(t),className:`ui-selc__option`,role:`option`,"data-index":t,"aria-selected":e.value===E,"aria-disabled":e.disabled||void 0,"data-active":t===j||void 0,onPointerMove:()=>e.disabled||t===j||M(t),onPointerDown:e=>e.preventDefault(),onClick:()=>R(t),children:[e.icon&&O.jsx(`span`,{className:`ui-selc__icon`,"aria-hidden":`true`,children:e.icon}),O.jsxs(`span`,{className:`ui-selc__text`,children:[O.jsx(`span`,{className:`ui-selc__option-label`,children:e.label}),e.description&&O.jsx(`span`,{className:`ui-selc__option-hint`,children:e.description})]}),O.jsx(`span`,{className:`ui-selc__check`,"aria-hidden":`true`,children:e.value===E&&O.jsx(Cr,{})})]},e.value))]}),I&&O.jsx(`p`,{className:`ui-selc__message`,id:S,"aria-live":xr(s)?`polite`:void 0,children:I},xr(s)?`error`:`hint`)]})}var br=[`sm`,`md`,`lg`],xr=e=>e!=null&&typeof e!=`boolean`&&e!==``;function Sr(){return O.jsx(`svg`,{viewBox:`0 0 24 24`,width:`14`,height:`14`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.8`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:O.jsx(`path`,{d:`m7 10 5 5 5-5`})})}function Cr(){return O.jsx(`svg`,{viewBox:`0 0 24 24`,width:`14`,height:`14`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:O.jsx(`path`,{className:`ui-selc__tick`,d:`M5 12.5 9.5 17 19 7`,pathLength:1})})}var wr=`
/* Colors and motion as variables – override them on .ui-selc (see Theming in the docs) */
.ui-selc {
  --ui-selc-title: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-selc-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-selc-subtle: var(--aui-muted, rgba(0, 0, 0, 0.45));
  --ui-selc-faint: var(--aui-placeholder, rgba(0, 0, 0, 0.3));
  --ui-selc-icon: var(--aui-muted, rgba(0, 0, 0, 0.447));
  --ui-selc-surface: var(--aui-surface, #ffffff);
  --ui-selc-menu: var(--aui-surface, #ffffff);
  --ui-selc-glow: rgba(0, 0, 0, 0.045);
  --ui-selc-readonly: rgba(0, 0, 0, 0.02);
  --ui-selc-shadow: 0 0 0 0.5px var(--aui-border, rgba(0, 0, 0, 0.08)), 0 1px 1px -1px rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --ui-selc-shadow-hover: 0 0 0 0.5px var(--aui-border-strong, rgba(0, 0, 0, 0.13)), 0 1px 1px -1px rgba(0, 0, 0, 0.12), 0 1px 2px 0 rgba(0, 0, 0, 0.06);
  --ui-selc-shadow-open: 0 0 0 1px var(--aui-border-strong, rgba(0, 0, 0, 0.28)), 0 1px 2px 0 rgba(0, 0, 0, 0.06);
  --ui-selc-shadow-menu: 0 0 0 0.5px rgba(0, 0, 0, 0.08), 0 8px 24px -6px rgba(0, 0, 0, 0.14), 0 2px 6px -2px rgba(0, 0, 0, 0.06);
  --ui-selc-danger: var(--aui-danger, #c4320a);
  --ui-selc-danger-edge: color-mix(in srgb, var(--aui-red, #f04438) 55%, transparent);
  --ui-selc-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-selc-ease: cubic-bezier(0.22, 1, 0.36, 1);

  --h: 32px;
  --px: 10px;
  --fs: 13px;
  --radius: var(--aui-radius, 7px);

  display: flex;
  flex-direction: column;
  gap: 6px;
  min-width: 0;
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  line-height: 20px;
  color: var(--ui-selc-ink);
  -webkit-font-smoothing: antialiased;
}
.ui-selc[data-size="sm"] { --h: 28px; --px: 8px; --radius: calc(var(--aui-radius, 7px) - 1px); }
.ui-selc[data-size="lg"] { --h: 36px; --px: 12px; --fs: 14px; --radius: calc(var(--aui-radius, 7px) + 1px); }
/* Touch screens: a comfortable tap height and 16px text */
@media (pointer: coarse) {
  .ui-selc { --fs: 16px; }
  .ui-selc[data-size="sm"] { --h: 34px; }
  .ui-selc[data-size="md"] { --h: 38px; }
  .ui-selc[data-size="lg"] { --h: 40px; }
}

.ui-selc__head { display: flex; align-items: baseline; gap: 6px; min-width: 0; }
.ui-selc__label { min-width: 0; font-weight: 500; color: var(--ui-selc-title); overflow-wrap: anywhere; cursor: default; }
.ui-selc__optional { flex: none; font-size: 12px; line-height: 16px; color: var(--ui-selc-subtle); }

/* The field: the Text Field's look – white, a hairline edge that firms up on hover and while open */
.ui-selc__trigger {
  display: flex;
  align-items: center;
  gap: 8px;
  box-sizing: border-box;
  width: 100%;
  height: var(--h);
  min-width: 0;
  margin: 0;
  padding: 0 calc(var(--px) - 2px) 0 var(--px);
  border: 0;
  border-radius: var(--radius);
  background: var(--ui-selc-surface);
  box-shadow: var(--ui-selc-shadow);
  font: inherit;
  font-size: var(--fs);
  color: var(--ui-selc-ink);
  text-align: start;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  transition: box-shadow 140ms ease, background-color 140ms ease;
}
.ui-selc__trigger:hover { box-shadow: var(--ui-selc-shadow-hover); }
.ui-selc[data-open] .ui-selc__trigger { box-shadow: var(--ui-selc-shadow-open); }
.ui-selc__trigger:focus-visible { outline: 2px solid var(--ui-selc-focus); outline-offset: 2px; }
.ui-selc[data-invalid] .ui-selc__trigger { box-shadow: 0 0 0 1px var(--ui-selc-danger-edge), 0 1px 2px 0 rgba(0, 0, 0, 0.05); }
.ui-selc__trigger:disabled { background: var(--ui-selc-readonly); box-shadow: 0 0 0 0.5px rgba(0, 0, 0, 0.06); cursor: not-allowed; }
.ui-selc[data-disabled] { opacity: 0.55; }

.ui-selc__value { flex: 1; min-width: 0; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }
.ui-selc__value[data-empty] { color: var(--ui-selc-faint); }
.ui-selc__icon { display: grid; flex: none; place-items: center; width: 16px; height: 16px; color: var(--ui-selc-icon); }
.ui-selc__icon > svg, .ui-selc__icon > img { display: block; width: 16px; height: 16px; }
.ui-selc__chevron { display: grid; flex: none; place-items: center; width: 16px; height: 16px; color: var(--ui-selc-icon); transition: transform 240ms var(--ui-selc-ease); }
.ui-selc[data-open] .ui-selc__chevron { transform: rotate(180deg); }

/* The list: a white card in the top layer, at the field's edge */
.ui-selc__list {
  position: fixed;
  inset: auto;
  z-index: 1000;
  box-sizing: border-box;
  margin: 0;
  padding: 4px;
  border: 0;
  border-radius: 10px;
  background: var(--ui-selc-menu);
  box-shadow: var(--ui-selc-shadow-menu);
  color: var(--ui-selc-ink);
  font: inherit;
  overflow-x: hidden; overflow-y: auto;
  overscroll-behavior: contain;
  scrollbar-width: thin;
  transform-origin: top center;
  animation: ui-selc-in 200ms var(--ui-selc-ease) both;
}
.ui-selc__list[data-up] { transform-origin: bottom center; }
.ui-selc__list::backdrop { display: none; }

/* One soft highlight that glides between the rows */
.ui-selc__glow {
  position: absolute;
  top: 0;
  left: 4px;
  right: 4px;
  border-radius: 6px;
  background: var(--ui-selc-glow);
  pointer-events: none;
  transition: transform 180ms var(--ui-selc-ease), height 180ms var(--ui-selc-ease);
}

.ui-selc__option {
  position: relative;
  display: flex;
  align-items: center;
  gap: 8px;
  min-height: 32px;
  padding: 6px 8px;
  box-sizing: border-box;
  border-radius: 6px;
  font-size: 13px;
  line-height: 20px;
  cursor: pointer;
  user-select: none;
}
.ui-selc__option[aria-disabled] { color: var(--ui-selc-faint); cursor: default; }
.ui-selc__option[aria-disabled] .ui-selc__icon { opacity: 0.5; }
.ui-selc__text { display: grid; flex: 1; min-width: 0; }
.ui-selc__option-label { overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }
.ui-selc__option[aria-selected="true"] .ui-selc__option-label { font-weight: 500; }
.ui-selc__option-hint { overflow: hidden; font-size: 12px; line-height: 16px; white-space: nowrap; text-overflow: ellipsis; color: var(--ui-selc-subtle); }
.ui-selc__check { display: grid; flex: none; place-items: center; width: 16px; height: 16px; color: var(--ui-selc-ink); }
.ui-selc__tick { stroke-dasharray: 1; animation: ui-selc-draw 280ms 40ms var(--ui-selc-ease) both; }
@media (pointer: coarse) {
  .ui-selc__option { min-height: 40px; font-size: 15px; }
}

.ui-selc__message { margin: 0; font-size: 12px; line-height: 16px; color: var(--ui-selc-subtle); overflow-wrap: anywhere; animation: ui-selc-message 260ms var(--ui-selc-ease); }
.ui-selc[data-invalid] .ui-selc__message { color: var(--ui-selc-danger); }

@keyframes ui-selc-in {
  from { opacity: 0; transform: translateY(-4px) scale(0.98); }
}
.ui-selc__list[data-up] { animation-name: ui-selc-in-up; }
@keyframes ui-selc-in-up {
  from { opacity: 0; transform: translateY(4px) scale(0.98); }
}
@keyframes ui-selc-draw {
  from { stroke-dashoffset: 1; }
  to { stroke-dashoffset: 0; }
}
@keyframes ui-selc-message {
  from { opacity: 0; transform: translateY(-3px); filter: blur(2px); }
}

@media (prefers-reduced-motion: reduce) {
  .ui-selc *, .ui-selc__list { animation-duration: 1ms !important; }
  .ui-selc__glow, .ui-selc__chevron, .ui-selc__trigger { transition-duration: 1ms; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-selc {
  --ui-selc-title: var(--aui-ink, rgba(255, 255, 255, 0.92));
  --ui-selc-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-selc-subtle: var(--aui-muted, rgba(255, 255, 255, 0.46));
  --ui-selc-faint: var(--aui-placeholder, rgba(255, 255, 255, 0.3));
  --ui-selc-icon: var(--aui-muted, rgba(255, 255, 255, 0.5));
  --ui-selc-surface: var(--aui-surface, #1c1c1e);
  --ui-selc-menu: var(--aui-surface, #1f1f22);
  --ui-selc-glow: rgba(255, 255, 255, 0.07);
  --ui-selc-readonly: rgba(255, 255, 255, 0.03);
  --ui-selc-shadow: 0 0 0 0.5px var(--aui-border, rgba(255, 255, 255, 0.14)), 0 1px 2px 0 rgba(0, 0, 0, 0.4);
  --ui-selc-shadow-hover: 0 0 0 0.5px var(--aui-border-strong, rgba(255, 255, 255, 0.2)), 0 1px 2px 0 rgba(0, 0, 0, 0.4);
  --ui-selc-shadow-open: 0 0 0 1px var(--aui-border-strong, rgba(255, 255, 255, 0.3)), 0 1px 2px 0 rgba(0, 0, 0, 0.4);
  --ui-selc-shadow-menu: 0 0 0 0.5px rgba(255, 255, 255, 0.12), 0 12px 32px -8px rgba(0, 0, 0, 0.6);
  --ui-selc-danger: var(--aui-danger, #ff8a7a);
  --ui-selc-danger-edge: color-mix(in srgb, var(--aui-red, #ff6b5f) 50%, transparent);
  --ui-selc-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
}
`;function Tr({label:e,description:t,placement:n=`start`,size:r=`md`,className:i,id:a,disabled:o,ref:s,"aria-describedby":c,...u}){let d=l.useId(),f=a??`${d}-input`,p=`${d}-desc`;return O.jsxs(`div`,{className:[`ui-swc`,i].filter(Boolean).join(` `),"data-placement":n===`end`?`end`:`start`,"data-size":r===`sm`?`sm`:`md`,"data-disabled":o||void 0,children:[O.jsx(`style`,{href:`ui-switch-clean`,precedence:`default`,children:Er}),O.jsxs(`label`,{className:`ui-swc__row`,htmlFor:f,children:[O.jsxs(`span`,{className:`ui-swc__control`,children:[O.jsx(`input`,{...u,ref:s,id:f,type:`checkbox`,role:`switch`,className:`ui-swc__input`,disabled:o,"aria-describedby":[c,t?p:null].filter(Boolean).join(` `)||void 0}),O.jsx(`span`,{className:`ui-swc__track`,"aria-hidden":`true`,children:O.jsx(`span`,{className:`ui-swc__thumb`})})]}),(e!=null||t!=null)&&O.jsxs(`span`,{className:`ui-swc__text`,children:[e!=null&&O.jsx(`span`,{className:`ui-swc__label`,children:e}),t!=null&&O.jsx(`span`,{className:`ui-swc__desc`,id:p,children:t})]})]})]})}var Er=`
/* Colors and motion as variables – override them on .ui-swc (see Theming in the docs) */
.ui-swc {
  --ui-swc-ink: var(--aui-ink, rgba(0, 0, 0, 0.88));
  --ui-swc-subtle: var(--aui-muted, rgba(0, 0, 0, 0.45));
  --ui-swc-off: rgba(0, 0, 0, 0.12);
  --ui-swc-off-hover: rgba(0, 0, 0, 0.18);
  --ui-swc-on: var(--aui-primary, rgba(0, 0, 0, 0.88));
  --ui-swc-on-hover: rgba(0, 0, 0, 0.78);
  --ui-swc-thumb: #ffffff;
  --ui-swc-thumb-shadow: 0 1px 2px rgba(0, 0, 0, 0.18), 0 0 0 0.5px rgba(0, 0, 0, 0.04);
  --ui-swc-focus: var(--aui-focus, rgba(0, 96, 226, 0.7));
  --ui-swc-ease: cubic-bezier(0.22, 1, 0.36, 1);

  /* The track: --w × --h, the thumb --h minus 4px */
  --w: 32px;
  --h: 20px;

  min-width: 0;
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 13px;
  line-height: 20px;
  color: var(--ui-swc-ink);
  -webkit-font-smoothing: antialiased;
}
.ui-swc[data-size="sm"] { --w: 26px; --h: 16px; }

.ui-swc__row { display: flex; align-items: flex-start; gap: 10px; min-width: 0; cursor: pointer; -webkit-tap-highlight-color: transparent; }
/* At the end: the text first, the switch on the far right */
.ui-swc[data-placement="end"] .ui-swc__row { flex-direction: row-reverse; justify-content: space-between; gap: 16px; }
.ui-swc[data-disabled] .ui-swc__row { cursor: not-allowed; opacity: 0.5; }

/* The switch sits on the first line of the label, centered on it */
.ui-swc__control { position: relative; display: grid; flex: none; place-items: center; height: max(var(--h), 20px); }
.ui-swc__input { position: absolute; inset: -6px; width: calc(100% + 12px); height: calc(100% + 12px); margin: 0; opacity: 0; cursor: inherit; }
.ui-swc__track {
  position: relative;
  display: block;
  width: var(--w);
  height: var(--h);
  border-radius: 999px;
  background: var(--ui-swc-off);
  pointer-events: none;
  transition: background-color 200ms ease;
}
.ui-swc__thumb {
  position: absolute;
  top: 2px;
  left: 2px;
  width: calc(var(--h) - 4px);
  height: calc(var(--h) - 4px);
  border-radius: 999px;
  background: var(--ui-swc-thumb);
  box-shadow: var(--ui-swc-thumb-shadow);
  transition: transform 260ms var(--ui-swc-ease), width 160ms var(--ui-swc-ease);
}
.ui-swc__row:hover .ui-swc__input:not(:disabled):not(:checked) + .ui-swc__track { background: var(--ui-swc-off-hover); }
.ui-swc__input:checked + .ui-swc__track { background: var(--ui-swc-on); }
.ui-swc__row:hover .ui-swc__input:not(:disabled):checked + .ui-swc__track { background: var(--ui-swc-on-hover); }
.ui-swc__input:checked + .ui-swc__track .ui-swc__thumb { transform: translateX(calc(var(--w) - var(--h))); }
/* Pressed: the thumb stretches toward where it's going */
.ui-swc__input:active:not(:disabled) + .ui-swc__track .ui-swc__thumb { width: calc(var(--h) + 1px); }
.ui-swc__input:active:not(:disabled):checked + .ui-swc__track .ui-swc__thumb { transform: translateX(calc(var(--w) - var(--h) - 5px)); }
.ui-swc__input:focus-visible + .ui-swc__track { outline: 2px solid var(--ui-swc-focus); outline-offset: 2px; }

.ui-swc__text { display: grid; flex: 1; min-width: 0; }
.ui-swc__label { color: var(--ui-swc-ink); overflow-wrap: anywhere; }
.ui-swc__desc { font-size: 12px; line-height: 16px; color: var(--ui-swc-subtle); overflow-wrap: anywhere; }

/* Touch screens: a bigger switch and 15px text */
@media (pointer: coarse) {
  .ui-swc { --w: 40px; --h: 24px; font-size: 15px; line-height: 22px; }
  .ui-swc[data-size="sm"] { --w: 34px; --h: 20px; }
  .ui-swc__control { height: max(var(--h), 22px); }
}

@media (prefers-reduced-motion: reduce) {
  .ui-swc__track, .ui-swc__thumb { transition-duration: 1ms; }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-swc {
  --ui-swc-ink: var(--aui-ink, rgba(255, 255, 255, 0.9));
  --ui-swc-subtle: var(--aui-muted, rgba(255, 255, 255, 0.46));
  --ui-swc-off: rgba(255, 255, 255, 0.16);
  --ui-swc-off-hover: rgba(255, 255, 255, 0.22);
  --ui-swc-on: var(--aui-primary, rgba(255, 255, 255, 0.9));
  --ui-swc-on-hover: rgba(255, 255, 255, 0.8);
  --ui-swc-thumb: #ffffff;
  --ui-swc-focus: var(--aui-focus, rgba(77, 141, 255, 0.8));
}
:where(.dark, [data-theme="dark"]) .ui-swc__input:checked + .ui-swc__track .ui-swc__thumb { background: #161618; box-shadow: none; }
`;function ei({tone:e=`neutral`,size:t=`sm`,dot:n,live:r,icon:i,count:a,max:o=99,className:s,children:c,...l}){let u=ti.includes(e)?e:`neutral`,d=t===`md`?`md`:`sm`,f=typeof a==`number`&&Number.isFinite(a),p=f?null:r||n?`dot`:i!=null&&i!==!1?`icon`:null;return!f&&!p&&(c==null||c===!1||c===``)?null:O.jsxs(O.Fragment,{children:[O.jsx(`style`,{href:`ui-badge-clean`,precedence:`default`,children:oi}),O.jsxs(`span`,{className:[`ui-bdgc`,s].filter(Boolean).join(` `),"data-tone":u,"data-size":d,"data-count":f?``:void 0,"data-lead":p??void 0,...l,children:[p===`dot`&&O.jsx(`span`,{className:`ui-bdgc__dot`,"data-live":r?``:void 0,"aria-hidden":`true`}),p===`icon`&&O.jsx(`span`,{className:`ui-bdgc__icon`,"aria-hidden":`true`,children:O.jsx(ii,{icon:i})}),f?ni(a,o):O.jsx(`span`,{className:`ui-bdgc__label`,children:c})]})]})}var ti=[`neutral`,`info`,`success`,`warning`,`danger`,`purple`],ni=(e,t)=>{let n=Math.max(0,Math.floor(e)),r=Math.max(0,Math.floor(Number.isFinite(t)?t:99)),i=e=>new Intl.NumberFormat().format(e);return n>r?`${i(r)}+`:i(n)},ri=e=>Array.isArray(e)&&e.length>0&&e.every(e=>Array.isArray(e)&&typeof e[0]==`string`);function ii({icon:e}){return ri(e)?O.jsx(`svg`,{viewBox:`0 0 24 24`,fill:`none`,focusable:`false`,children:e.map(([e,{key:t,...n}],r)=>l.createElement(e,{...n,key:String(t??r),...`strokeWidth`in n?{strokeWidth:ai}:null}))}):O.jsx(O.Fragment,{children:e})}var ai=2,oi=`
/* Colors as variables – override them on .ui-bdgc (see Theming in the docs) */
.ui-bdgc {
  --ui-bdgc-neutral-bg: var(--aui-subtle, rgba(0, 0, 0, 0.06));
  --ui-bdgc-neutral-fg: rgba(0, 0, 0, 0.61);
  --ui-bdgc-neutral-dot: rgba(0, 0, 0, 0.3);
  --ui-bdgc-info-bg: var(--aui-info-soft, #008ff519);
  --ui-bdgc-info-fg: var(--aui-info, #006dcbf2);
  --ui-bdgc-success-bg: var(--aui-success-soft, #00a43319);
  --ui-bdgc-success-fg: var(--aui-success, #007d2ee0);
  --ui-bdgc-warning-bg: var(--aui-warning-soft, #ff9c0029);
  --ui-bdgc-warning-fg: var(--aui-warning, #b25e00);
  --ui-bdgc-danger-bg: var(--aui-danger-soft, #f52b0018);
  --ui-bdgc-danger-fg: var(--aui-danger, #d72400da);
  --ui-bdgc-purple-bg: color-mix(in srgb, var(--aui-purple, #a651f0) 11%, transparent);
  --ui-bdgc-purple-fg: #8a35d6;

  --bg: var(--ui-bdgc-neutral-bg);
  --fg: var(--ui-bdgc-neutral-fg);
  --dot: currentColor;
  --h: 18px;
  --pad: 6px;
  --lead: 4px;
  --mark: 12px;

  display: inline-flex;
  flex: none;
  align-items: center;
  gap: 4px;
  box-sizing: border-box;
  max-width: 100%;
  height: var(--h);
  padding: 0 var(--pad);
  border-radius: calc(var(--aui-radius-sm, 5px) - 1px);
  background: var(--bg);
  color: var(--fg);
  font-family: var(--aui-font, "Inter", "InterVariable", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif);
  font-size: 11px;
  font-weight: 500;
  line-height: 16px;
  letter-spacing: 0;
  white-space: nowrap;
  vertical-align: middle;
  font-variant-numeric: tabular-nums;
  -webkit-font-smoothing: antialiased;
}
.ui-bdgc[data-size="md"] {
  --h: 20px;
  --pad: 7px;
  --lead: 5px;
  --mark: 13px;
  gap: 5px;
  border-radius: var(--aui-radius-sm, 5px);
  font-size: 12px;
}
/* A dot or icon in front sits a little closer to the edge, so it looks as far in as the text on the other side */
.ui-bdgc[data-lead] {
  padding-inline-start: var(--lead);
}

.ui-bdgc[data-tone="neutral"] { --dot: var(--ui-bdgc-neutral-dot); }
.ui-bdgc[data-tone="info"] { --bg: var(--ui-bdgc-info-bg); --fg: var(--ui-bdgc-info-fg); }
.ui-bdgc[data-tone="success"] { --bg: var(--ui-bdgc-success-bg); --fg: var(--ui-bdgc-success-fg); }
.ui-bdgc[data-tone="warning"] { --bg: var(--ui-bdgc-warning-bg); --fg: var(--ui-bdgc-warning-fg); }
.ui-bdgc[data-tone="danger"] { --bg: var(--ui-bdgc-danger-bg); --fg: var(--ui-bdgc-danger-fg); }
.ui-bdgc[data-tone="purple"] { --bg: var(--ui-bdgc-purple-bg); --fg: var(--ui-bdgc-purple-fg); }

/* Long text ends in … instead of pushing the row wider */
.ui-bdgc__label {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
}

.ui-bdgc__dot {
  position: relative;
  flex: none;
  width: 6px;
  height: 6px;
  margin: 0 1px;
  border-radius: 50%;
  background: var(--dot);
}
/* Live: a soft halo grows out of the dot and fades, over and over */
.ui-bdgc__dot[data-live]::after {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: inherit;
  background: var(--dot);
  animation: ui-bdgc-live 1.8s cubic-bezier(0.22, 1, 0.36, 1) infinite;
}
@keyframes ui-bdgc-live {
  0% { transform: scale(1); opacity: 0.5; }
  70%, 100% { transform: scale(2.6); opacity: 0; }
}

.ui-bdgc__icon {
  display: grid;
  flex: none;
  place-items: center;
  width: var(--mark);
  height: var(--mark);
}
.ui-bdgc__icon > svg,
.ui-bdgc__icon > img {
  display: block;
  width: 100%;
  height: 100%;
}

/* Count: round, at least as wide as it is high, the number centred */
.ui-bdgc[data-count] {
  justify-content: center;
  min-width: var(--h);
  padding: 0 5px;
  border-radius: 999px;
}

@media (prefers-reduced-motion: reduce) {
  .ui-bdgc__dot[data-live]::after {
    animation: none;
    opacity: 0;
  }
}

/* Dark mode: follows a .dark class or data-theme="dark" on any ancestor, e.g. <html> */
:where(.dark, [data-theme="dark"]) .ui-bdgc {
  --ui-bdgc-neutral-bg: var(--aui-subtle, rgba(255, 255, 255, 0.08));
  --ui-bdgc-neutral-fg: rgba(255, 255, 255, 0.62);
  --ui-bdgc-neutral-dot: rgba(255, 255, 255, 0.34);
  --ui-bdgc-info-bg: var(--aui-info-soft, #0077ff3a);
  --ui-bdgc-info-fg: var(--aui-info, #70b8ff);
  --ui-bdgc-success-bg: var(--aui-success-soft, #00f04a1f);
  --ui-bdgc-success-fg: var(--aui-success, #5fc88a);
  --ui-bdgc-warning-bg: var(--aui-warning-soft, #fb6a0025);
  --ui-bdgc-warning-fg: var(--aui-warning, #ffb35c);
  --ui-bdgc-danger-bg: var(--aui-danger-soft, #ff35232b);
  --ui-bdgc-danger-fg: var(--aui-danger, #ff8a7a);
  --ui-bdgc-purple-bg: color-mix(in srgb, var(--aui-purple, #b98af0) 16%, transparent);
  --ui-bdgc-purple-fg: #c9a2f5;
}
`,si=[{title:`Đã chạy được`,has:e=>e.status===`ok`},{title:`Giọng trong tài khoản của bạn`,has:e=>e.status===`untested`&&!!e.mine},{title:`Giọng Việt bản xứ`,has:e=>e.status===`untested`&&!e.mine&&!!e.vietnamese},{title:`Giọng khác, chưa thử`,has:e=>e.status===`untested`&&!e.mine&&!e.vietnamese},{title:`Không dùng được`,has:e=>e.status===`unavailable`}];function ci({studio:e,state:t,provider:n}){let[r,i]=l.useState(!1),[a,o]=l.useState(``),[s,c]=l.useState(null),[u,d]=l.useState(``),f=Et(t.voice_name),p=a.trim();l.useEffect(()=>{if(!r)return;let e=!1,t=setTimeout(async()=>{try{let t=await F(`list_voices`,{provider:n.id,...p&&{search:p}});e||c(t)}catch(t){e||d(I(t))}},p?200:0);return()=>{e=!0,clearTimeout(t)}},[r,p,n.id]);function m(e){i(e),e&&(o(``),d(``),c(null))}async function h(t){d(``);try{await e.change({voice:t}),i(!1)}catch(e){d(I(e))}}return O.jsxs(`div`,{className:`stack`,style:{gap:8},children:[O.jsxs(`div`,{className:`voice-field`,children:[O.jsx(`span`,{id:`voice-label`,children:`Giọng`}),O.jsxs(`button`,{type:`button`,className:`voice-button`,"aria-labelledby":`voice-label voice-name`,"aria-haspopup":`dialog`,onClick:()=>m(!0),children:[O.jsxs(`div`,{id:`voice-name`,children:[f.title,f.traits&&O.jsx(`small`,{children:f.traits})]}),O.jsx(E,{icon:w,size:16,className:`quiet`})]})]}),O.jsx(we,{text:t.voice_reason}),O.jsxs(ae,{open:r,onOpenChange:m,closeLabel:`Đóng`,title:`Chọn giọng ${n.name}`,children:[O.jsx(he,{"aria-label":`Tìm giọng`,placeholder:n.service===`elevenlabs`?`Tìm: linh, nam miền bắc, nữ việt…`:`Tìm: riko, nam việt, nữ trẻ trung…`,prefix:O.jsx(E,{icon:S,size:16}),clearable:!0,autoComplete:`off`,spellCheck:!1,value:a,onChange:e=>o(e.target.value),hint:s?function(e,t){return t?e.total?e.total>e.voices.length?`${St(e.total)} giọng, hiện ${e.voices.length} giọng đầu. Gõ thêm để lọc.`:`${St(e.total)} giọng`:`Không có giọng nào khớp. Thử từ khác.`:`${St(e.total)} giọng. Gõ để tìm trong tất cả.`}(s,p):`Đang tải…`}),O.jsx(we,{text:u}),O.jsxs(`div`,{className:`voices`,children:[si.map(e=>{let n=s?.voices.filter(e.has)??[];return n.length?O.jsxs(`section`,{children:[O.jsx(`h3`,{children:e.title}),n.map(e=>O.jsx(li,{voice:e,current:e.id===t.voice,onPick:()=>h(e.id)},e.id))]},e.title):null}),n.custom_voice&&p&&s&&!s.voices.length&&O.jsx(k,{variant:`secondary`,onClick:()=>h(p),children:`Dùng mã giọng "${p}"`})]})]})]})}function li({voice:e,current:t,onPick:n}){let{title:r,traits:i}=Et(e.name);return O.jsxs(`button`,{type:`button`,className:`voice-row`,"aria-pressed":t,onClick:n,children:[O.jsxs(`div`,{children:[r,(e.reason||i)&&O.jsx(`small`,{children:e.reason??i})]}),e.gender&&O.jsx(ei,{children:e.gender})]})}var ui=`none`,di=[{key:`temperature`,label:`Temperature`,hint:`Cao thì mỗi lần đọc mỗi khác, thấp thì đều hơn. Google đặt sẵn 1.`,max:2,step:.1,usual:1},{key:`stability`,label:`Stability (độ ổn định)`,hint:`Thấp thì giàu cảm xúc, cao thì đều và dễ đơn điệu. ElevenLabs đặt sẵn 0,5.`,max:1,step:.05,usual:.5},{key:`similarity`,label:`Similarity (độ giống giọng gốc)`,hint:`Cao thì sát giọng gốc hơn nhưng bớt tự nhiên. ElevenLabs đặt sẵn 0,75.`,max:1,step:.05,usual:.75}];function fi({studio:e,state:t,onSave:n}){let r=e.providers.find(e=>e.id===t.provider),[i,a]=l.useState(``),o=t=>{a(``),e.change(t).catch(e=>a(I(e)))};return O.jsxs(`section`,{children:[O.jsx(`div`,{className:`heading`,children:O.jsx(`h2`,{children:`Giọng đọc`})}),O.jsxs(et,{children:[O.jsxs(nt,{className:`stack`,children:[O.jsx(yr,{label:`Model`,hint:r.note,value:t.provider,onChange:e=>o({provider:e}),options:e.providers.map(e=>({value:e.id,label:e.name,description:Tt(e)+(t.api_keys.find(t=>t.service===e.service)?.key?``:`, chưa nhập key`)}))}),O.jsx(ci,{studio:e,state:t,provider:r}),r.styles&&O.jsx(pi,{styles:r.styles,value:t.style,onChange:e=>o({style:e})}),di.filter(e=>r.options.includes(e.key)).map(e=>O.jsx(dr,{label:e.label,hint:e.hint,locale:`vi`,min:0,max:e.max,step:e.step,value:t[e.key],onValueChange:t=>o({[e.key]:t??e.usual})},e.key)),O.jsx(Tr,{placement:`end`,label:`Tăng âm lượng`,checked:t.boost,onChange:e=>o({boost:e.target.checked})}),O.jsx(we,{text:i})]}),O.jsx(rt,{children:O.jsx(k,{variant:`secondary`,style:{width:`100%`},icon:O.jsx(E,{icon:p,size:16}),onClick:n,children:`Lưu thành mẫu`})})]})]})}function pi({styles:e,value:t,onChange:n}){let r=!t||e.some(e=>e.text===t),[i,a]=l.useState(!1),[o,s]=l.useState(``),c=i||!r;return O.jsxs(O.Fragment,{children:[O.jsx(yr,{label:`Style`,value:c?`own`:t||ui,onChange:function(e){a(e===`own`),e===`own`?s(r?``:t):n(e===ui?``:e)},options:[{value:ui,label:`Tự nhiên (không style)`},...e.map(e=>({value:e.text,label:e.name,description:e.text})),{value:`own`,label:`Tự mô tả…`}]}),c&&O.jsxs(`form`,{className:`row`,onSubmit:e=>{e.preventDefault(),o.trim()&&(a(!1),n(o.trim()))},children:[O.jsx(`div`,{style:{flex:1},children:O.jsx(he,{"aria-label":`Tự mô tả style`,placeholder:`warm, casual, slightly amused`,maxLength:300,value:i?o:t,onChange:e=>{a(!0),s(e.target.value)}})}),O.jsx(k,{type:`submit`,variant:`secondary`,disabled:!i||!o.trim(),children:`Dùng`})]})]})}var mi=matchMedia(`(prefers-color-scheme: dark)`),hi=()=>document.documentElement.classList.toggle(`dark`,mi.matches);hi(),mi.addEventListener(`change`,hi),t.createRoot(document.getElementById(`root`)).render(O.jsx(function(){let e=function(){let[e,t]=l.useState(null),[n,r]=l.useState([]),[i,a]=l.useState(null),[o,s]=l.useState(``),c=l.useRef({draft:null,edits:0,asked:0,shown:0,json:``}).current,u=l.useRef(void 0),d=l.useRef(Promise.resolve()),f=l.useCallback(async(e=!0)=>{let n=c.edits,r=++c.asked,i=await F(`get_state`);if(r<c.shown||!e&&n!==c.edits)return;c.shown=r;let a=JSON.stringify(i);a!==c.json&&(c.json=a,t(i))},[c]),p=l.useCallback(()=>{clearTimeout(u.current);let e=c.draft;return e===null?d.current:(c.edits++,d.current=d.current.catch(()=>{}).then(async()=>{await F(`update_settings`,{text:e}),c.edits++,await f(),c.draft===e&&(c.draft=null,a(null))}))},[c,f]),m=l.useCallback(e=>{c.draft=e,c.edits++,a(e),clearTimeout(u.current),u.current=setTimeout(()=>p().then(()=>s(``),e=>s(I(e))),400)},[c,p]),h=l.useCallback(async e=>{c.edits++;try{return await e()}finally{c.edits++,await f().catch(()=>{})}},[c,f]),g=l.useCallback(e=>(e.text!==void 0&&(clearTimeout(u.current),c.draft=null,a(null)),h(()=>F(`update_settings`,e))),[c,h]);return l.useEffect(()=>{F(`list_providers`).then(({providers:e})=>(r(e),f())).catch(e=>s(I(e)));let e=setInterval(()=>{!document.hidden&&c.draft===null&&f(!1).catch(()=>{})},1500);return()=>clearInterval(e)},[c,f]),{state:e,providers:n,text:i??e?.text??``,problem:o,setText:m,saveText:p,change:g,run:h}}(),[t,n]=l.useState(!1),[r,i]=l.useState(!1),[a,o]=l.useState(null);l.useEffect(()=>{let e=e=>document.querySelectorAll(`audio`).forEach(t=>t!==e.target&&t.pause());return document.addEventListener(`play`,e,!0),()=>document.removeEventListener(`play`,e,!0)},[]);let{state:s}=e;return O.jsxs(`main`,{className:`app`,children:[O.jsxs(`header`,{className:`top`,children:[O.jsx(`h1`,{children:`TTS Studio`}),s&&O.jsxs(`div`,{className:`row`,children:[O.jsx(k,{variant:`secondary`,size:`sm`,icon:O.jsx(E,{icon:_,size:15}),onClick:()=>n(!0),children:`API key`}),O.jsx(k,{variant:`secondary`,size:`sm`,icon:O.jsx(E,{icon:u,size:15}),onClick:()=>i(!0),children:`Kết nối AI`})]})]}),O.jsx(we,{text:e.problem}),s&&O.jsxs(O.Fragment,{children:[O.jsxs(`div`,{className:`layout`,children:[O.jsx(nn,{studio:e,state:s,onNeedKey:()=>n(!0)}),O.jsxs(`div`,{className:`side`,children:[O.jsx(yn,{studio:e,state:s}),O.jsx(fi,{studio:e,state:s,onSave:()=>o(s)})]}),O.jsx(lr,{studio:e,state:s,onSave:o})]}),O.jsx(Te,{studio:e,keys:s.api_keys,open:t,onOpenChange:n}),O.jsx(rn,{state:s,open:r,onOpenChange:i}),O.jsx(bn,{studio:e,setup:a,onClose:()=>o(null)})]})]})},{}));