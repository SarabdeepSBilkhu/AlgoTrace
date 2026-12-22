(function(){const a=document.createElement("link").relList;if(a&&a.supports&&a.supports("modulepreload"))return;for(const c of document.querySelectorAll('link[rel="modulepreload"]'))s(c);new MutationObserver(c=>{for(const f of c)if(f.type==="childList")for(const d of f.addedNodes)d.tagName==="LINK"&&d.rel==="modulepreload"&&s(d)}).observe(document,{childList:!0,subtree:!0});function l(c){const f={};return c.integrity&&(f.integrity=c.integrity),c.referrerPolicy&&(f.referrerPolicy=c.referrerPolicy),c.crossOrigin==="use-credentials"?f.credentials="include":c.crossOrigin==="anonymous"?f.credentials="omit":f.credentials="same-origin",f}function s(c){if(c.ep)return;c.ep=!0;const f=l(c);fetch(c.href,f)}})();function px(i){return i&&i.__esModule&&Object.prototype.hasOwnProperty.call(i,"default")?i.default:i}var qu={exports:{}},cr={};var vm;function mx(){if(vm)return cr;vm=1;var i=Symbol.for("react.transitional.element"),a=Symbol.for("react.fragment");function l(s,c,f){var d=null;if(f!==void 0&&(d=""+f),c.key!==void 0&&(d=""+c.key),"key"in c){f={};for(var m in c)m!=="key"&&(f[m]=c[m])}else f=c;return c=f.ref,{$$typeof:i,type:s,key:d,ref:c!==void 0?c:null,props:f}}return cr.Fragment=a,cr.jsx=l,cr.jsxs=l,cr}var ym;function gx(){return ym||(ym=1,qu.exports=mx()),qu.exports}var A=gx(),Hu={exports:{}},ut={};var xm;function vx(){if(xm)return ut;xm=1;var i=Symbol.for("react.transitional.element"),a=Symbol.for("react.portal"),l=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),c=Symbol.for("react.profiler"),f=Symbol.for("react.consumer"),d=Symbol.for("react.context"),m=Symbol.for("react.forward_ref"),g=Symbol.for("react.suspense"),p=Symbol.for("react.memo"),v=Symbol.for("react.lazy"),x=Symbol.for("react.activity"),j=Symbol.iterator;function C(b){return b===null||typeof b!="object"?null:(b=j&&b[j]||b["@@iterator"],typeof b=="function"?b:null)}var E={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},L=Object.assign,H={};function q(b,V,K){this.props=b,this.context=V,this.refs=H,this.updater=K||E}q.prototype.isReactComponent={},q.prototype.setState=function(b,V){if(typeof b!="object"&&typeof b!="function"&&b!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,b,V,"setState")},q.prototype.forceUpdate=function(b){this.updater.enqueueForceUpdate(this,b,"forceUpdate")};function Y(){}Y.prototype=q.prototype;function U(b,V,K){this.props=b,this.context=V,this.refs=H,this.updater=K||E}var P=U.prototype=new Y;P.constructor=U,L(P,q.prototype),P.isPureReactComponent=!0;var X=Array.isArray;function F(){}var Z={H:null,A:null,T:null,S:null},J=Object.prototype.hasOwnProperty;function rt(b,V,K){var I=K.ref;return{$$typeof:i,type:b,key:V,ref:I!==void 0?I:null,props:K}}function at(b,V){return rt(b.type,V,b.props)}function St(b){return typeof b=="object"&&b!==null&&b.$$typeof===i}function jt(b){var V={"=":"=0",":":"=2"};return"$"+b.replace(/[=:]/g,function(K){return V[K]})}var ae=/\/+/g;function Ht(b,V){return typeof b=="object"&&b!==null&&b.key!=null?jt(""+b.key):V.toString(36)}function ft(b){switch(b.status){case"fulfilled":return b.value;case"rejected":throw b.reason;default:switch(typeof b.status=="string"?b.then(F,F):(b.status="pending",b.then(function(V){b.status==="pending"&&(b.status="fulfilled",b.value=V)},function(V){b.status==="pending"&&(b.status="rejected",b.reason=V)})),b.status){case"fulfilled":return b.value;case"rejected":throw b.reason}}throw b}function R(b,V,K,I,lt){var ot=typeof b;(ot==="undefined"||ot==="boolean")&&(b=null);var yt=!1;if(b===null)yt=!0;else switch(ot){case"bigint":case"string":case"number":yt=!0;break;case"object":switch(b.$$typeof){case i:case a:yt=!0;break;case v:return yt=b._init,R(yt(b._payload),V,K,I,lt)}}if(yt)return lt=lt(b),yt=I===""?"."+Ht(b,0):I,X(lt)?(K="",yt!=null&&(K=yt.replace(ae,"$&/")+"/"),R(lt,V,K,"",function(va){return va})):lt!=null&&(St(lt)&&(lt=at(lt,K+(lt.key==null||b&&b.key===lt.key?"":(""+lt.key).replace(ae,"$&/")+"/")+yt)),V.push(lt)),1;yt=0;var Ft=I===""?".":I+":";if(X(b))for(var kt=0;kt<b.length;kt++)I=b[kt],ot=Ft+Ht(I,kt),yt+=R(I,V,K,ot,lt);else if(kt=C(b),typeof kt=="function")for(b=kt.call(b),kt=0;!(I=b.next()).done;)I=I.value,ot=Ft+Ht(I,kt++),yt+=R(I,V,K,ot,lt);else if(ot==="object"){if(typeof b.then=="function")return R(ft(b),V,K,I,lt);throw V=String(b),Error("Objects are not valid as a React child (found: "+(V==="[object Object]"?"object with keys {"+Object.keys(b).join(", ")+"}":V)+"). If you meant to render a collection of children, use an array instead.")}return yt}function G(b,V,K){if(b==null)return b;var I=[],lt=0;return R(b,I,"","",function(ot){return V.call(K,ot,lt++)}),I}function W(b){if(b._status===-1){var V=b._result;V=V(),V.then(function(K){(b._status===0||b._status===-1)&&(b._status=1,b._result=K)},function(K){(b._status===0||b._status===-1)&&(b._status=2,b._result=K)}),b._status===-1&&(b._status=0,b._result=V)}if(b._status===1)return b._result.default;throw b._result}var Q=typeof reportError=="function"?reportError:function(b){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var V=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof b=="object"&&b!==null&&typeof b.message=="string"?String(b.message):String(b),error:b});if(!window.dispatchEvent(V))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",b);return}console.error(b)},nt={map:G,forEach:function(b,V,K){G(b,function(){V.apply(this,arguments)},K)},count:function(b){var V=0;return G(b,function(){V++}),V},toArray:function(b){return G(b,function(V){return V})||[]},only:function(b){if(!St(b))throw Error("React.Children.only expected to receive a single React element child.");return b}};return ut.Activity=x,ut.Children=nt,ut.Component=q,ut.Fragment=l,ut.Profiler=c,ut.PureComponent=U,ut.StrictMode=s,ut.Suspense=g,ut.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Z,ut.__COMPILER_RUNTIME={__proto__:null,c:function(b){return Z.H.useMemoCache(b)}},ut.cache=function(b){return function(){return b.apply(null,arguments)}},ut.cacheSignal=function(){return null},ut.cloneElement=function(b,V,K){if(b==null)throw Error("The argument must be a React element, but you passed "+b+".");var I=L({},b.props),lt=b.key;if(V!=null)for(ot in V.key!==void 0&&(lt=""+V.key),V)!J.call(V,ot)||ot==="key"||ot==="__self"||ot==="__source"||ot==="ref"&&V.ref===void 0||(I[ot]=V[ot]);var ot=arguments.length-2;if(ot===1)I.children=K;else if(1<ot){for(var yt=Array(ot),Ft=0;Ft<ot;Ft++)yt[Ft]=arguments[Ft+2];I.children=yt}return rt(b.type,lt,I)},ut.createContext=function(b){return b={$$typeof:d,_currentValue:b,_currentValue2:b,_threadCount:0,Provider:null,Consumer:null},b.Provider=b,b.Consumer={$$typeof:f,_context:b},b},ut.createElement=function(b,V,K){var I,lt={},ot=null;if(V!=null)for(I in V.key!==void 0&&(ot=""+V.key),V)J.call(V,I)&&I!=="key"&&I!=="__self"&&I!=="__source"&&(lt[I]=V[I]);var yt=arguments.length-2;if(yt===1)lt.children=K;else if(1<yt){for(var Ft=Array(yt),kt=0;kt<yt;kt++)Ft[kt]=arguments[kt+2];lt.children=Ft}if(b&&b.defaultProps)for(I in yt=b.defaultProps,yt)lt[I]===void 0&&(lt[I]=yt[I]);return rt(b,ot,lt)},ut.createRef=function(){return{current:null}},ut.forwardRef=function(b){return{$$typeof:m,render:b}},ut.isValidElement=St,ut.lazy=function(b){return{$$typeof:v,_payload:{_status:-1,_result:b},_init:W}},ut.memo=function(b,V){return{$$typeof:p,type:b,compare:V===void 0?null:V}},ut.startTransition=function(b){var V=Z.T,K={};Z.T=K;try{var I=b(),lt=Z.S;lt!==null&&lt(K,I),typeof I=="object"&&I!==null&&typeof I.then=="function"&&I.then(F,Q)}catch(ot){Q(ot)}finally{V!==null&&K.types!==null&&(V.types=K.types),Z.T=V}},ut.unstable_useCacheRefresh=function(){return Z.H.useCacheRefresh()},ut.use=function(b){return Z.H.use(b)},ut.useActionState=function(b,V,K){return Z.H.useActionState(b,V,K)},ut.useCallback=function(b,V){return Z.H.useCallback(b,V)},ut.useContext=function(b){return Z.H.useContext(b)},ut.useDebugValue=function(){},ut.useDeferredValue=function(b,V){return Z.H.useDeferredValue(b,V)},ut.useEffect=function(b,V){return Z.H.useEffect(b,V)},ut.useEffectEvent=function(b){return Z.H.useEffectEvent(b)},ut.useId=function(){return Z.H.useId()},ut.useImperativeHandle=function(b,V,K){return Z.H.useImperativeHandle(b,V,K)},ut.useInsertionEffect=function(b,V){return Z.H.useInsertionEffect(b,V)},ut.useLayoutEffect=function(b,V){return Z.H.useLayoutEffect(b,V)},ut.useMemo=function(b,V){return Z.H.useMemo(b,V)},ut.useOptimistic=function(b,V){return Z.H.useOptimistic(b,V)},ut.useReducer=function(b,V,K){return Z.H.useReducer(b,V,K)},ut.useRef=function(b){return Z.H.useRef(b)},ut.useState=function(b){return Z.H.useState(b)},ut.useSyncExternalStore=function(b,V,K){return Z.H.useSyncExternalStore(b,V,K)},ut.useTransition=function(){return Z.H.useTransition()},ut.version="19.2.3",ut}var bm;function Lc(){return bm||(bm=1,Hu.exports=vx()),Hu.exports}var O=Lc();const fa=px(O);var Gu={exports:{}},fr={},Yu={exports:{}},Xu={};var Sm;function yx(){return Sm||(Sm=1,(function(i){function a(R,G){var W=R.length;R.push(G);t:for(;0<W;){var Q=W-1>>>1,nt=R[Q];if(0<c(nt,G))R[Q]=G,R[W]=nt,W=Q;else break t}}function l(R){return R.length===0?null:R[0]}function s(R){if(R.length===0)return null;var G=R[0],W=R.pop();if(W!==G){R[0]=W;t:for(var Q=0,nt=R.length,b=nt>>>1;Q<b;){var V=2*(Q+1)-1,K=R[V],I=V+1,lt=R[I];if(0>c(K,W))I<nt&&0>c(lt,K)?(R[Q]=lt,R[I]=W,Q=I):(R[Q]=K,R[V]=W,Q=V);else if(I<nt&&0>c(lt,W))R[Q]=lt,R[I]=W,Q=I;else break t}}return G}function c(R,G){var W=R.sortIndex-G.sortIndex;return W!==0?W:R.id-G.id}if(i.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var f=performance;i.unstable_now=function(){return f.now()}}else{var d=Date,m=d.now();i.unstable_now=function(){return d.now()-m}}var g=[],p=[],v=1,x=null,j=3,C=!1,E=!1,L=!1,H=!1,q=typeof setTimeout=="function"?setTimeout:null,Y=typeof clearTimeout=="function"?clearTimeout:null,U=typeof setImmediate<"u"?setImmediate:null;function P(R){for(var G=l(p);G!==null;){if(G.callback===null)s(p);else if(G.startTime<=R)s(p),G.sortIndex=G.expirationTime,a(g,G);else break;G=l(p)}}function X(R){if(L=!1,P(R),!E)if(l(g)!==null)E=!0,F||(F=!0,jt());else{var G=l(p);G!==null&&ft(X,G.startTime-R)}}var F=!1,Z=-1,J=5,rt=-1;function at(){return H?!0:!(i.unstable_now()-rt<J)}function St(){if(H=!1,F){var R=i.unstable_now();rt=R;var G=!0;try{t:{E=!1,L&&(L=!1,Y(Z),Z=-1),C=!0;var W=j;try{e:{for(P(R),x=l(g);x!==null&&!(x.expirationTime>R&&at());){var Q=x.callback;if(typeof Q=="function"){x.callback=null,j=x.priorityLevel;var nt=Q(x.expirationTime<=R);if(R=i.unstable_now(),typeof nt=="function"){x.callback=nt,P(R),G=!0;break e}x===l(g)&&s(g),P(R)}else s(g);x=l(g)}if(x!==null)G=!0;else{var b=l(p);b!==null&&ft(X,b.startTime-R),G=!1}}break t}finally{x=null,j=W,C=!1}G=void 0}}finally{G?jt():F=!1}}}var jt;if(typeof U=="function")jt=function(){U(St)};else if(typeof MessageChannel<"u"){var ae=new MessageChannel,Ht=ae.port2;ae.port1.onmessage=St,jt=function(){Ht.postMessage(null)}}else jt=function(){q(St,0)};function ft(R,G){Z=q(function(){R(i.unstable_now())},G)}i.unstable_IdlePriority=5,i.unstable_ImmediatePriority=1,i.unstable_LowPriority=4,i.unstable_NormalPriority=3,i.unstable_Profiling=null,i.unstable_UserBlockingPriority=2,i.unstable_cancelCallback=function(R){R.callback=null},i.unstable_forceFrameRate=function(R){0>R||125<R?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):J=0<R?Math.floor(1e3/R):5},i.unstable_getCurrentPriorityLevel=function(){return j},i.unstable_next=function(R){switch(j){case 1:case 2:case 3:var G=3;break;default:G=j}var W=j;j=G;try{return R()}finally{j=W}},i.unstable_requestPaint=function(){H=!0},i.unstable_runWithPriority=function(R,G){switch(R){case 1:case 2:case 3:case 4:case 5:break;default:R=3}var W=j;j=R;try{return G()}finally{j=W}},i.unstable_scheduleCallback=function(R,G,W){var Q=i.unstable_now();switch(typeof W=="object"&&W!==null?(W=W.delay,W=typeof W=="number"&&0<W?Q+W:Q):W=Q,R){case 1:var nt=-1;break;case 2:nt=250;break;case 5:nt=1073741823;break;case 4:nt=1e4;break;default:nt=5e3}return nt=W+nt,R={id:v++,callback:G,priorityLevel:R,startTime:W,expirationTime:nt,sortIndex:-1},W>Q?(R.sortIndex=W,a(p,R),l(g)===null&&R===l(p)&&(L?(Y(Z),Z=-1):L=!0,ft(X,W-Q))):(R.sortIndex=nt,a(g,R),E||C||(E=!0,F||(F=!0,jt()))),R},i.unstable_shouldYield=at,i.unstable_wrapCallback=function(R){var G=j;return function(){var W=j;j=G;try{return R.apply(this,arguments)}finally{j=W}}}})(Xu)),Xu}var jm;function xx(){return jm||(jm=1,Yu.exports=yx()),Yu.exports}var Zu={exports:{}},re={};var Tm;function bx(){if(Tm)return re;Tm=1;var i=Lc();function a(g){var p="https://react.dev/errors/"+g;if(1<arguments.length){p+="?args[]="+encodeURIComponent(arguments[1]);for(var v=2;v<arguments.length;v++)p+="&args[]="+encodeURIComponent(arguments[v])}return"Minified React error #"+g+"; visit "+p+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(){}var s={d:{f:l,r:function(){throw Error(a(522))},D:l,C:l,L:l,m:l,X:l,S:l,M:l},p:0,findDOMNode:null},c=Symbol.for("react.portal");function f(g,p,v){var x=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:c,key:x==null?null:""+x,children:g,containerInfo:p,implementation:v}}var d=i.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function m(g,p){if(g==="font")return"";if(typeof p=="string")return p==="use-credentials"?p:""}return re.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=s,re.createPortal=function(g,p){var v=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!p||p.nodeType!==1&&p.nodeType!==9&&p.nodeType!==11)throw Error(a(299));return f(g,p,null,v)},re.flushSync=function(g){var p=d.T,v=s.p;try{if(d.T=null,s.p=2,g)return g()}finally{d.T=p,s.p=v,s.d.f()}},re.preconnect=function(g,p){typeof g=="string"&&(p?(p=p.crossOrigin,p=typeof p=="string"?p==="use-credentials"?p:"":void 0):p=null,s.d.C(g,p))},re.prefetchDNS=function(g){typeof g=="string"&&s.d.D(g)},re.preinit=function(g,p){if(typeof g=="string"&&p&&typeof p.as=="string"){var v=p.as,x=m(v,p.crossOrigin),j=typeof p.integrity=="string"?p.integrity:void 0,C=typeof p.fetchPriority=="string"?p.fetchPriority:void 0;v==="style"?s.d.S(g,typeof p.precedence=="string"?p.precedence:void 0,{crossOrigin:x,integrity:j,fetchPriority:C}):v==="script"&&s.d.X(g,{crossOrigin:x,integrity:j,fetchPriority:C,nonce:typeof p.nonce=="string"?p.nonce:void 0})}},re.preinitModule=function(g,p){if(typeof g=="string")if(typeof p=="object"&&p!==null){if(p.as==null||p.as==="script"){var v=m(p.as,p.crossOrigin);s.d.M(g,{crossOrigin:v,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0})}}else p==null&&s.d.M(g)},re.preload=function(g,p){if(typeof g=="string"&&typeof p=="object"&&p!==null&&typeof p.as=="string"){var v=p.as,x=m(v,p.crossOrigin);s.d.L(g,v,{crossOrigin:x,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,type:typeof p.type=="string"?p.type:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0,referrerPolicy:typeof p.referrerPolicy=="string"?p.referrerPolicy:void 0,imageSrcSet:typeof p.imageSrcSet=="string"?p.imageSrcSet:void 0,imageSizes:typeof p.imageSizes=="string"?p.imageSizes:void 0,media:typeof p.media=="string"?p.media:void 0})}},re.preloadModule=function(g,p){if(typeof g=="string")if(p){var v=m(p.as,p.crossOrigin);s.d.m(g,{as:typeof p.as=="string"&&p.as!=="script"?p.as:void 0,crossOrigin:v,integrity:typeof p.integrity=="string"?p.integrity:void 0})}else s.d.m(g)},re.requestFormReset=function(g){s.d.r(g)},re.unstable_batchedUpdates=function(g,p){return g(p)},re.useFormState=function(g,p,v){return d.H.useFormState(g,p,v)},re.useFormStatus=function(){return d.H.useHostTransitionStatus()},re.version="19.2.3",re}var Am;function Jg(){if(Am)return Zu.exports;Am=1;function i(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(i)}catch(a){console.error(a)}}return i(),Zu.exports=bx(),Zu.exports}var Mm;function Sx(){if(Mm)return fr;Mm=1;var i=xx(),a=Lc(),l=Jg();function s(t){var e="https://react.dev/errors/"+t;if(1<arguments.length){e+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)e+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function c(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function f(t){var e=t,n=t;if(t.alternate)for(;e.return;)e=e.return;else{t=e;do e=t,(e.flags&4098)!==0&&(n=e.return),t=e.return;while(t)}return e.tag===3?n:null}function d(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function m(t){if(t.tag===31){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function g(t){if(f(t)!==t)throw Error(s(188))}function p(t){var e=t.alternate;if(!e){if(e=f(t),e===null)throw Error(s(188));return e!==t?null:t}for(var n=t,r=e;;){var o=n.return;if(o===null)break;var u=o.alternate;if(u===null){if(r=o.return,r!==null){n=r;continue}break}if(o.child===u.child){for(u=o.child;u;){if(u===n)return g(o),t;if(u===r)return g(o),e;u=u.sibling}throw Error(s(188))}if(n.return!==r.return)n=o,r=u;else{for(var h=!1,y=o.child;y;){if(y===n){h=!0,n=o,r=u;break}if(y===r){h=!0,r=o,n=u;break}y=y.sibling}if(!h){for(y=u.child;y;){if(y===n){h=!0,n=u,r=o;break}if(y===r){h=!0,r=u,n=o;break}y=y.sibling}if(!h)throw Error(s(189))}}if(n.alternate!==r)throw Error(s(190))}if(n.tag!==3)throw Error(s(188));return n.stateNode.current===n?t:e}function v(t){var e=t.tag;if(e===5||e===26||e===27||e===6)return t;for(t=t.child;t!==null;){if(e=v(t),e!==null)return e;t=t.sibling}return null}var x=Object.assign,j=Symbol.for("react.element"),C=Symbol.for("react.transitional.element"),E=Symbol.for("react.portal"),L=Symbol.for("react.fragment"),H=Symbol.for("react.strict_mode"),q=Symbol.for("react.profiler"),Y=Symbol.for("react.consumer"),U=Symbol.for("react.context"),P=Symbol.for("react.forward_ref"),X=Symbol.for("react.suspense"),F=Symbol.for("react.suspense_list"),Z=Symbol.for("react.memo"),J=Symbol.for("react.lazy"),rt=Symbol.for("react.activity"),at=Symbol.for("react.memo_cache_sentinel"),St=Symbol.iterator;function jt(t){return t===null||typeof t!="object"?null:(t=St&&t[St]||t["@@iterator"],typeof t=="function"?t:null)}var ae=Symbol.for("react.client.reference");function Ht(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===ae?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case L:return"Fragment";case q:return"Profiler";case H:return"StrictMode";case X:return"Suspense";case F:return"SuspenseList";case rt:return"Activity"}if(typeof t=="object")switch(t.$$typeof){case E:return"Portal";case U:return t.displayName||"Context";case Y:return(t._context.displayName||"Context")+".Consumer";case P:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case Z:return e=t.displayName||null,e!==null?e:Ht(t.type)||"Memo";case J:e=t._payload,t=t._init;try{return Ht(t(e))}catch{}}return null}var ft=Array.isArray,R=a.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,G=l.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,W={pending:!1,data:null,method:null,action:null},Q=[],nt=-1;function b(t){return{current:t}}function V(t){0>nt||(t.current=Q[nt],Q[nt]=null,nt--)}function K(t,e){nt++,Q[nt]=t.current,t.current=e}var I=b(null),lt=b(null),ot=b(null),yt=b(null);function Ft(t,e){switch(K(ot,e),K(lt,t),K(I,null),e.nodeType){case 9:case 11:t=(t=e.documentElement)&&(t=t.namespaceURI)?qp(t):0;break;default:if(t=e.tagName,e=e.namespaceURI)e=qp(e),t=Hp(e,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}V(I),K(I,t)}function kt(){V(I),V(lt),V(ot)}function va(t){t.memoizedState!==null&&K(yt,t);var e=I.current,n=Hp(e,t.type);e!==n&&(K(lt,t),K(I,n))}function Or(t){lt.current===t&&(V(I),V(lt)),yt.current===t&&(V(yt),lr._currentValue=W)}var Ss,gf;function Fn(t){if(Ss===void 0)try{throw Error()}catch(n){var e=n.stack.trim().match(/\n( *(at )?)/);Ss=e&&e[1]||"",gf=-1<n.stack.indexOf(`
    at`)?" (<anonymous>)":-1<n.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Ss+t+gf}var js=!1;function Ts(t,e){if(!t||js)return"";js=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(e){var k=function(){throw Error()};if(Object.defineProperty(k.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(k,[])}catch(z){var D=z}Reflect.construct(t,[],k)}else{try{k.call()}catch(z){D=z}t.call(k.prototype)}}else{try{throw Error()}catch(z){D=z}(k=t())&&typeof k.catch=="function"&&k.catch(function(){})}}catch(z){if(z&&D&&typeof z.stack=="string")return[z.stack,D.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var o=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,"name");o&&o.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var u=r.DetermineComponentFrameRoot(),h=u[0],y=u[1];if(h&&y){var S=h.split(`
`),N=y.split(`
`);for(o=r=0;r<S.length&&!S[r].includes("DetermineComponentFrameRoot");)r++;for(;o<N.length&&!N[o].includes("DetermineComponentFrameRoot");)o++;if(r===S.length||o===N.length)for(r=S.length-1,o=N.length-1;1<=r&&0<=o&&S[r]!==N[o];)o--;for(;1<=r&&0<=o;r--,o--)if(S[r]!==N[o]){if(r!==1||o!==1)do if(r--,o--,0>o||S[r]!==N[o]){var _=`
`+S[r].replace(" at new "," at ");return t.displayName&&_.includes("<anonymous>")&&(_=_.replace("<anonymous>",t.displayName)),_}while(1<=r&&0<=o);break}}}finally{js=!1,Error.prepareStackTrace=n}return(n=t?t.displayName||t.name:"")?Fn(n):""}function Zy(t,e){switch(t.tag){case 26:case 27:case 5:return Fn(t.type);case 16:return Fn("Lazy");case 13:return t.child!==e&&e!==null?Fn("Suspense Fallback"):Fn("Suspense");case 19:return Fn("SuspenseList");case 0:case 15:return Ts(t.type,!1);case 11:return Ts(t.type.render,!1);case 1:return Ts(t.type,!0);case 31:return Fn("Activity");default:return""}}function vf(t){try{var e="",n=null;do e+=Zy(t,n),n=t,t=t.return;while(t);return e}catch(r){return`
Error generating stack: `+r.message+`
`+r.stack}}var As=Object.prototype.hasOwnProperty,Ms=i.unstable_scheduleCallback,Es=i.unstable_cancelCallback,Qy=i.unstable_shouldYield,Ky=i.unstable_requestPaint,ve=i.unstable_now,Iy=i.unstable_getCurrentPriorityLevel,yf=i.unstable_ImmediatePriority,xf=i.unstable_UserBlockingPriority,Vr=i.unstable_NormalPriority,Py=i.unstable_LowPriority,bf=i.unstable_IdlePriority,Jy=i.log,Fy=i.unstable_setDisableYieldValue,ya=null,ye=null;function bn(t){if(typeof Jy=="function"&&Fy(t),ye&&typeof ye.setStrictMode=="function")try{ye.setStrictMode(ya,t)}catch{}}var xe=Math.clz32?Math.clz32:t0,Wy=Math.log,$y=Math.LN2;function t0(t){return t>>>=0,t===0?32:31-(Wy(t)/$y|0)|0}var _r=256,Lr=262144,Br=4194304;function Wn(t){var e=t&42;if(e!==0)return e;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&261888;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function kr(t,e,n){var r=t.pendingLanes;if(r===0)return 0;var o=0,u=t.suspendedLanes,h=t.pingedLanes;t=t.warmLanes;var y=r&134217727;return y!==0?(r=y&~u,r!==0?o=Wn(r):(h&=y,h!==0?o=Wn(h):n||(n=y&~t,n!==0&&(o=Wn(n))))):(y=r&~u,y!==0?o=Wn(y):h!==0?o=Wn(h):n||(n=r&~t,n!==0&&(o=Wn(n)))),o===0?0:e!==0&&e!==o&&(e&u)===0&&(u=o&-o,n=e&-e,u>=n||u===32&&(n&4194048)!==0)?e:o}function xa(t,e){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&e)===0}function e0(t,e){switch(t){case 1:case 2:case 4:case 8:case 64:return e+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Sf(){var t=Br;return Br<<=1,(Br&62914560)===0&&(Br=4194304),t}function ws(t){for(var e=[],n=0;31>n;n++)e.push(t);return e}function ba(t,e){t.pendingLanes|=e,e!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function n0(t,e,n,r,o,u){var h=t.pendingLanes;t.pendingLanes=n,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=n,t.entangledLanes&=n,t.errorRecoveryDisabledLanes&=n,t.shellSuspendCounter=0;var y=t.entanglements,S=t.expirationTimes,N=t.hiddenUpdates;for(n=h&~n;0<n;){var _=31-xe(n),k=1<<_;y[_]=0,S[_]=-1;var D=N[_];if(D!==null)for(N[_]=null,_=0;_<D.length;_++){var z=D[_];z!==null&&(z.lane&=-536870913)}n&=~k}r!==0&&jf(t,r,0),u!==0&&o===0&&t.tag!==0&&(t.suspendedLanes|=u&~(h&~e))}function jf(t,e,n){t.pendingLanes|=e,t.suspendedLanes&=~e;var r=31-xe(e);t.entangledLanes|=e,t.entanglements[r]=t.entanglements[r]|1073741824|n&261930}function Tf(t,e){var n=t.entangledLanes|=e;for(t=t.entanglements;n;){var r=31-xe(n),o=1<<r;o&e|t[r]&e&&(t[r]|=e),n&=~o}}function Af(t,e){var n=e&-e;return n=(n&42)!==0?1:Ns(n),(n&(t.suspendedLanes|e))!==0?0:n}function Ns(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function Cs(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function Mf(){var t=G.p;return t!==0?t:(t=window.event,t===void 0?32:cm(t.type))}function Ef(t,e){var n=G.p;try{return G.p=t,e()}finally{G.p=n}}var Sn=Math.random().toString(36).slice(2),Wt="__reactFiber$"+Sn,ce="__reactProps$"+Sn,ji="__reactContainer$"+Sn,Ds="__reactEvents$"+Sn,i0="__reactListeners$"+Sn,a0="__reactHandles$"+Sn,wf="__reactResources$"+Sn,Sa="__reactMarker$"+Sn;function Rs(t){delete t[Wt],delete t[ce],delete t[Ds],delete t[i0],delete t[a0]}function Ti(t){var e=t[Wt];if(e)return e;for(var n=t.parentNode;n;){if(e=n[ji]||n[Wt]){if(n=e.alternate,e.child!==null||n!==null&&n.child!==null)for(t=Ip(t);t!==null;){if(n=t[Wt])return n;t=Ip(t)}return e}t=n,n=t.parentNode}return null}function Ai(t){if(t=t[Wt]||t[ji]){var e=t.tag;if(e===5||e===6||e===13||e===31||e===26||e===27||e===3)return t}return null}function ja(t){var e=t.tag;if(e===5||e===26||e===27||e===6)return t.stateNode;throw Error(s(33))}function Mi(t){var e=t[wf];return e||(e=t[wf]={hoistableStyles:new Map,hoistableScripts:new Map}),e}function Pt(t){t[Sa]=!0}var Nf=new Set,Cf={};function $n(t,e){Ei(t,e),Ei(t+"Capture",e)}function Ei(t,e){for(Cf[t]=e,t=0;t<e.length;t++)Nf.add(e[t])}var r0=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Df={},Rf={};function l0(t){return As.call(Rf,t)?!0:As.call(Df,t)?!1:r0.test(t)?Rf[t]=!0:(Df[t]=!0,!1)}function Ur(t,e,n){if(l0(e))if(n===null)t.removeAttribute(e);else{switch(typeof n){case"undefined":case"function":case"symbol":t.removeAttribute(e);return;case"boolean":var r=e.toLowerCase().slice(0,5);if(r!=="data-"&&r!=="aria-"){t.removeAttribute(e);return}}t.setAttribute(e,""+n)}}function qr(t,e,n){if(n===null)t.removeAttribute(e);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(e);return}t.setAttribute(e,""+n)}}function $e(t,e,n,r){if(r===null)t.removeAttribute(n);else{switch(typeof r){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttributeNS(e,n,""+r)}}function Ne(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function zf(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function s0(t,e,n){var r=Object.getOwnPropertyDescriptor(t.constructor.prototype,e);if(!t.hasOwnProperty(e)&&typeof r<"u"&&typeof r.get=="function"&&typeof r.set=="function"){var o=r.get,u=r.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return o.call(this)},set:function(h){n=""+h,u.call(this,h)}}),Object.defineProperty(t,e,{enumerable:r.enumerable}),{getValue:function(){return n},setValue:function(h){n=""+h},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function zs(t){if(!t._valueTracker){var e=zf(t)?"checked":"value";t._valueTracker=s0(t,e,""+t[e])}}function Of(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var n=e.getValue(),r="";return t&&(r=zf(t)?t.checked?"true":"false":t.value),t=r,t!==n?(e.setValue(t),!0):!1}function Hr(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}var o0=/[\n"\\]/g;function Ce(t){return t.replace(o0,function(e){return"\\"+e.charCodeAt(0).toString(16)+" "})}function Os(t,e,n,r,o,u,h,y){t.name="",h!=null&&typeof h!="function"&&typeof h!="symbol"&&typeof h!="boolean"?t.type=h:t.removeAttribute("type"),e!=null?h==="number"?(e===0&&t.value===""||t.value!=e)&&(t.value=""+Ne(e)):t.value!==""+Ne(e)&&(t.value=""+Ne(e)):h!=="submit"&&h!=="reset"||t.removeAttribute("value"),e!=null?Vs(t,h,Ne(e)):n!=null?Vs(t,h,Ne(n)):r!=null&&t.removeAttribute("value"),o==null&&u!=null&&(t.defaultChecked=!!u),o!=null&&(t.checked=o&&typeof o!="function"&&typeof o!="symbol"),y!=null&&typeof y!="function"&&typeof y!="symbol"&&typeof y!="boolean"?t.name=""+Ne(y):t.removeAttribute("name")}function Vf(t,e,n,r,o,u,h,y){if(u!=null&&typeof u!="function"&&typeof u!="symbol"&&typeof u!="boolean"&&(t.type=u),e!=null||n!=null){if(!(u!=="submit"&&u!=="reset"||e!=null)){zs(t);return}n=n!=null?""+Ne(n):"",e=e!=null?""+Ne(e):n,y||e===t.value||(t.value=e),t.defaultValue=e}r=r??o,r=typeof r!="function"&&typeof r!="symbol"&&!!r,t.checked=y?t.checked:!!r,t.defaultChecked=!!r,h!=null&&typeof h!="function"&&typeof h!="symbol"&&typeof h!="boolean"&&(t.name=h),zs(t)}function Vs(t,e,n){e==="number"&&Hr(t.ownerDocument)===t||t.defaultValue===""+n||(t.defaultValue=""+n)}function wi(t,e,n,r){if(t=t.options,e){e={};for(var o=0;o<n.length;o++)e["$"+n[o]]=!0;for(n=0;n<t.length;n++)o=e.hasOwnProperty("$"+t[n].value),t[n].selected!==o&&(t[n].selected=o),o&&r&&(t[n].defaultSelected=!0)}else{for(n=""+Ne(n),e=null,o=0;o<t.length;o++){if(t[o].value===n){t[o].selected=!0,r&&(t[o].defaultSelected=!0);return}e!==null||t[o].disabled||(e=t[o])}e!==null&&(e.selected=!0)}}function _f(t,e,n){if(e!=null&&(e=""+Ne(e),e!==t.value&&(t.value=e),n==null)){t.defaultValue!==e&&(t.defaultValue=e);return}t.defaultValue=n!=null?""+Ne(n):""}function Lf(t,e,n,r){if(e==null){if(r!=null){if(n!=null)throw Error(s(92));if(ft(r)){if(1<r.length)throw Error(s(93));r=r[0]}n=r}n==null&&(n=""),e=n}n=Ne(e),t.defaultValue=n,r=t.textContent,r===n&&r!==""&&r!==null&&(t.value=r),zs(t)}function Ni(t,e){if(e){var n=t.firstChild;if(n&&n===t.lastChild&&n.nodeType===3){n.nodeValue=e;return}}t.textContent=e}var u0=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Bf(t,e,n){var r=e.indexOf("--")===0;n==null||typeof n=="boolean"||n===""?r?t.setProperty(e,""):e==="float"?t.cssFloat="":t[e]="":r?t.setProperty(e,n):typeof n!="number"||n===0||u0.has(e)?e==="float"?t.cssFloat=n:t[e]=(""+n).trim():t[e]=n+"px"}function kf(t,e,n){if(e!=null&&typeof e!="object")throw Error(s(62));if(t=t.style,n!=null){for(var r in n)!n.hasOwnProperty(r)||e!=null&&e.hasOwnProperty(r)||(r.indexOf("--")===0?t.setProperty(r,""):r==="float"?t.cssFloat="":t[r]="");for(var o in e)r=e[o],e.hasOwnProperty(o)&&n[o]!==r&&Bf(t,o,r)}else for(var u in e)e.hasOwnProperty(u)&&Bf(t,u,e[u])}function _s(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var c0=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),f0=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Gr(t){return f0.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function tn(){}var Ls=null;function Bs(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var Ci=null,Di=null;function Uf(t){var e=Ai(t);if(e&&(t=e.stateNode)){var n=t[ce]||null;t:switch(t=e.stateNode,e.type){case"input":if(Os(t,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),e=n.name,n.type==="radio"&&e!=null){for(n=t;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll('input[name="'+Ce(""+e)+'"][type="radio"]'),e=0;e<n.length;e++){var r=n[e];if(r!==t&&r.form===t.form){var o=r[ce]||null;if(!o)throw Error(s(90));Os(r,o.value,o.defaultValue,o.defaultValue,o.checked,o.defaultChecked,o.type,o.name)}}for(e=0;e<n.length;e++)r=n[e],r.form===t.form&&Of(r)}break t;case"textarea":_f(t,n.value,n.defaultValue);break t;case"select":e=n.value,e!=null&&wi(t,!!n.multiple,e,!1)}}}var ks=!1;function qf(t,e,n){if(ks)return t(e,n);ks=!0;try{var r=t(e);return r}finally{if(ks=!1,(Ci!==null||Di!==null)&&(Cl(),Ci&&(e=Ci,t=Di,Di=Ci=null,Uf(e),t)))for(e=0;e<t.length;e++)Uf(t[e])}}function Ta(t,e){var n=t.stateNode;if(n===null)return null;var r=n[ce]||null;if(r===null)return null;n=r[e];t:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(t=t.type,r=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!r;break t;default:t=!1}if(t)return null;if(n&&typeof n!="function")throw Error(s(231,e,typeof n));return n}var en=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Us=!1;if(en)try{var Aa={};Object.defineProperty(Aa,"passive",{get:function(){Us=!0}}),window.addEventListener("test",Aa,Aa),window.removeEventListener("test",Aa,Aa)}catch{Us=!1}var jn=null,qs=null,Yr=null;function Hf(){if(Yr)return Yr;var t,e=qs,n=e.length,r,o="value"in jn?jn.value:jn.textContent,u=o.length;for(t=0;t<n&&e[t]===o[t];t++);var h=n-t;for(r=1;r<=h&&e[n-r]===o[u-r];r++);return Yr=o.slice(t,1<r?1-r:void 0)}function Xr(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function Zr(){return!0}function Gf(){return!1}function fe(t){function e(n,r,o,u,h){this._reactName=n,this._targetInst=o,this.type=r,this.nativeEvent=u,this.target=h,this.currentTarget=null;for(var y in t)t.hasOwnProperty(y)&&(n=t[y],this[y]=n?n(u):u[y]);return this.isDefaultPrevented=(u.defaultPrevented!=null?u.defaultPrevented:u.returnValue===!1)?Zr:Gf,this.isPropagationStopped=Gf,this}return x(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=Zr)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=Zr)},persist:function(){},isPersistent:Zr}),e}var ti={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Qr=fe(ti),Ma=x({},ti,{view:0,detail:0}),d0=fe(Ma),Hs,Gs,Ea,Kr=x({},Ma,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Xs,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Ea&&(Ea&&t.type==="mousemove"?(Hs=t.screenX-Ea.screenX,Gs=t.screenY-Ea.screenY):Gs=Hs=0,Ea=t),Hs)},movementY:function(t){return"movementY"in t?t.movementY:Gs}}),Yf=fe(Kr),h0=x({},Kr,{dataTransfer:0}),p0=fe(h0),m0=x({},Ma,{relatedTarget:0}),Ys=fe(m0),g0=x({},ti,{animationName:0,elapsedTime:0,pseudoElement:0}),v0=fe(g0),y0=x({},ti,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),x0=fe(y0),b0=x({},ti,{data:0}),Xf=fe(b0),S0={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},j0={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},T0={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function A0(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=T0[t])?!!e[t]:!1}function Xs(){return A0}var M0=x({},Ma,{key:function(t){if(t.key){var e=S0[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=Xr(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?j0[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Xs,charCode:function(t){return t.type==="keypress"?Xr(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Xr(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),E0=fe(M0),w0=x({},Kr,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Zf=fe(w0),N0=x({},Ma,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Xs}),C0=fe(N0),D0=x({},ti,{propertyName:0,elapsedTime:0,pseudoElement:0}),R0=fe(D0),z0=x({},Kr,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),O0=fe(z0),V0=x({},ti,{newState:0,oldState:0}),_0=fe(V0),L0=[9,13,27,32],Zs=en&&"CompositionEvent"in window,wa=null;en&&"documentMode"in document&&(wa=document.documentMode);var B0=en&&"TextEvent"in window&&!wa,Qf=en&&(!Zs||wa&&8<wa&&11>=wa),Kf=" ",If=!1;function Pf(t,e){switch(t){case"keyup":return L0.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Jf(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var Ri=!1;function k0(t,e){switch(t){case"compositionend":return Jf(e);case"keypress":return e.which!==32?null:(If=!0,Kf);case"textInput":return t=e.data,t===Kf&&If?null:t;default:return null}}function U0(t,e){if(Ri)return t==="compositionend"||!Zs&&Pf(t,e)?(t=Hf(),Yr=qs=jn=null,Ri=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return Qf&&e.locale!=="ko"?null:e.data;default:return null}}var q0={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Ff(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!q0[t.type]:e==="textarea"}function Wf(t,e,n,r){Ci?Di?Di.push(r):Di=[r]:Ci=r,e=Ll(e,"onChange"),0<e.length&&(n=new Qr("onChange","change",null,n,r),t.push({event:n,listeners:e}))}var Na=null,Ca=null;function H0(t){Vp(t,0)}function Ir(t){var e=ja(t);if(Of(e))return t}function $f(t,e){if(t==="change")return e}var td=!1;if(en){var Qs;if(en){var Ks="oninput"in document;if(!Ks){var ed=document.createElement("div");ed.setAttribute("oninput","return;"),Ks=typeof ed.oninput=="function"}Qs=Ks}else Qs=!1;td=Qs&&(!document.documentMode||9<document.documentMode)}function nd(){Na&&(Na.detachEvent("onpropertychange",id),Ca=Na=null)}function id(t){if(t.propertyName==="value"&&Ir(Ca)){var e=[];Wf(e,Ca,t,Bs(t)),qf(H0,e)}}function G0(t,e,n){t==="focusin"?(nd(),Na=e,Ca=n,Na.attachEvent("onpropertychange",id)):t==="focusout"&&nd()}function Y0(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Ir(Ca)}function X0(t,e){if(t==="click")return Ir(e)}function Z0(t,e){if(t==="input"||t==="change")return Ir(e)}function Q0(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var be=typeof Object.is=="function"?Object.is:Q0;function Da(t,e){if(be(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var n=Object.keys(t),r=Object.keys(e);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var o=n[r];if(!As.call(e,o)||!be(t[o],e[o]))return!1}return!0}function ad(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function rd(t,e){var n=ad(t);t=0;for(var r;n;){if(n.nodeType===3){if(r=t+n.textContent.length,t<=e&&r>=e)return{node:n,offset:e-t};t=r}t:{for(;n;){if(n.nextSibling){n=n.nextSibling;break t}n=n.parentNode}n=void 0}n=ad(n)}}function ld(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?ld(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function sd(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var e=Hr(t.document);e instanceof t.HTMLIFrameElement;){try{var n=typeof e.contentWindow.location.href=="string"}catch{n=!1}if(n)t=e.contentWindow;else break;e=Hr(t.document)}return e}function Is(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}var K0=en&&"documentMode"in document&&11>=document.documentMode,zi=null,Ps=null,Ra=null,Js=!1;function od(t,e,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Js||zi==null||zi!==Hr(r)||(r=zi,"selectionStart"in r&&Is(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),Ra&&Da(Ra,r)||(Ra=r,r=Ll(Ps,"onSelect"),0<r.length&&(e=new Qr("onSelect","select",null,e,n),t.push({event:e,listeners:r}),e.target=zi)))}function ei(t,e){var n={};return n[t.toLowerCase()]=e.toLowerCase(),n["Webkit"+t]="webkit"+e,n["Moz"+t]="moz"+e,n}var Oi={animationend:ei("Animation","AnimationEnd"),animationiteration:ei("Animation","AnimationIteration"),animationstart:ei("Animation","AnimationStart"),transitionrun:ei("Transition","TransitionRun"),transitionstart:ei("Transition","TransitionStart"),transitioncancel:ei("Transition","TransitionCancel"),transitionend:ei("Transition","TransitionEnd")},Fs={},ud={};en&&(ud=document.createElement("div").style,"AnimationEvent"in window||(delete Oi.animationend.animation,delete Oi.animationiteration.animation,delete Oi.animationstart.animation),"TransitionEvent"in window||delete Oi.transitionend.transition);function ni(t){if(Fs[t])return Fs[t];if(!Oi[t])return t;var e=Oi[t],n;for(n in e)if(e.hasOwnProperty(n)&&n in ud)return Fs[t]=e[n];return t}var cd=ni("animationend"),fd=ni("animationiteration"),dd=ni("animationstart"),I0=ni("transitionrun"),P0=ni("transitionstart"),J0=ni("transitioncancel"),hd=ni("transitionend"),pd=new Map,Ws="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Ws.push("scrollEnd");function He(t,e){pd.set(t,e),$n(e,[t])}var Pr=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var e=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(e))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},De=[],Vi=0,$s=0;function Jr(){for(var t=Vi,e=$s=Vi=0;e<t;){var n=De[e];De[e++]=null;var r=De[e];De[e++]=null;var o=De[e];De[e++]=null;var u=De[e];if(De[e++]=null,r!==null&&o!==null){var h=r.pending;h===null?o.next=o:(o.next=h.next,h.next=o),r.pending=o}u!==0&&md(n,o,u)}}function Fr(t,e,n,r){De[Vi++]=t,De[Vi++]=e,De[Vi++]=n,De[Vi++]=r,$s|=r,t.lanes|=r,t=t.alternate,t!==null&&(t.lanes|=r)}function to(t,e,n,r){return Fr(t,e,n,r),Wr(t)}function ii(t,e){return Fr(t,null,null,e),Wr(t)}function md(t,e,n){t.lanes|=n;var r=t.alternate;r!==null&&(r.lanes|=n);for(var o=!1,u=t.return;u!==null;)u.childLanes|=n,r=u.alternate,r!==null&&(r.childLanes|=n),u.tag===22&&(t=u.stateNode,t===null||t._visibility&1||(o=!0)),t=u,u=u.return;return t.tag===3?(u=t.stateNode,o&&e!==null&&(o=31-xe(n),t=u.hiddenUpdates,r=t[o],r===null?t[o]=[e]:r.push(e),e.lane=n|536870912),u):null}function Wr(t){if(50<$a)throw $a=0,cu=null,Error(s(185));for(var e=t.return;e!==null;)t=e,e=t.return;return t.tag===3?t.stateNode:null}var _i={};function F0(t,e,n,r){this.tag=t,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Se(t,e,n,r){return new F0(t,e,n,r)}function eo(t){return t=t.prototype,!(!t||!t.isReactComponent)}function nn(t,e){var n=t.alternate;return n===null?(n=Se(t.tag,e,t.key,t.mode),n.elementType=t.elementType,n.type=t.type,n.stateNode=t.stateNode,n.alternate=t,t.alternate=n):(n.pendingProps=e,n.type=t.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=t.flags&65011712,n.childLanes=t.childLanes,n.lanes=t.lanes,n.child=t.child,n.memoizedProps=t.memoizedProps,n.memoizedState=t.memoizedState,n.updateQueue=t.updateQueue,e=t.dependencies,n.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},n.sibling=t.sibling,n.index=t.index,n.ref=t.ref,n.refCleanup=t.refCleanup,n}function gd(t,e){t.flags&=65011714;var n=t.alternate;return n===null?(t.childLanes=0,t.lanes=e,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=n.childLanes,t.lanes=n.lanes,t.child=n.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=n.memoizedProps,t.memoizedState=n.memoizedState,t.updateQueue=n.updateQueue,t.type=n.type,e=n.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),t}function $r(t,e,n,r,o,u){var h=0;if(r=t,typeof t=="function")eo(t)&&(h=1);else if(typeof t=="string")h=nx(t,n,I.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(t){case rt:return t=Se(31,n,e,o),t.elementType=rt,t.lanes=u,t;case L:return ai(n.children,o,u,e);case H:h=8,o|=24;break;case q:return t=Se(12,n,e,o|2),t.elementType=q,t.lanes=u,t;case X:return t=Se(13,n,e,o),t.elementType=X,t.lanes=u,t;case F:return t=Se(19,n,e,o),t.elementType=F,t.lanes=u,t;default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case U:h=10;break t;case Y:h=9;break t;case P:h=11;break t;case Z:h=14;break t;case J:h=16,r=null;break t}h=29,n=Error(s(130,t===null?"null":typeof t,"")),r=null}return e=Se(h,n,e,o),e.elementType=t,e.type=r,e.lanes=u,e}function ai(t,e,n,r){return t=Se(7,t,r,e),t.lanes=n,t}function no(t,e,n){return t=Se(6,t,null,e),t.lanes=n,t}function vd(t){var e=Se(18,null,null,0);return e.stateNode=t,e}function io(t,e,n){return e=Se(4,t.children!==null?t.children:[],t.key,e),e.lanes=n,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}var yd=new WeakMap;function Re(t,e){if(typeof t=="object"&&t!==null){var n=yd.get(t);return n!==void 0?n:(e={value:t,source:e,stack:vf(e)},yd.set(t,e),e)}return{value:t,source:e,stack:vf(e)}}var Li=[],Bi=0,tl=null,za=0,ze=[],Oe=0,Tn=null,Qe=1,Ke="";function an(t,e){Li[Bi++]=za,Li[Bi++]=tl,tl=t,za=e}function xd(t,e,n){ze[Oe++]=Qe,ze[Oe++]=Ke,ze[Oe++]=Tn,Tn=t;var r=Qe;t=Ke;var o=32-xe(r)-1;r&=~(1<<o),n+=1;var u=32-xe(e)+o;if(30<u){var h=o-o%5;u=(r&(1<<h)-1).toString(32),r>>=h,o-=h,Qe=1<<32-xe(e)+o|n<<o|r,Ke=u+t}else Qe=1<<u|n<<o|r,Ke=t}function ao(t){t.return!==null&&(an(t,1),xd(t,1,0))}function ro(t){for(;t===tl;)tl=Li[--Bi],Li[Bi]=null,za=Li[--Bi],Li[Bi]=null;for(;t===Tn;)Tn=ze[--Oe],ze[Oe]=null,Ke=ze[--Oe],ze[Oe]=null,Qe=ze[--Oe],ze[Oe]=null}function bd(t,e){ze[Oe++]=Qe,ze[Oe++]=Ke,ze[Oe++]=Tn,Qe=e.id,Ke=e.overflow,Tn=t}var $t=null,Dt=null,vt=!1,An=null,Ve=!1,lo=Error(s(519));function Mn(t){var e=Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Oa(Re(e,t)),lo}function Sd(t){var e=t.stateNode,n=t.type,r=t.memoizedProps;switch(e[Wt]=t,e[ce]=r,n){case"dialog":pt("cancel",e),pt("close",e);break;case"iframe":case"object":case"embed":pt("load",e);break;case"video":case"audio":for(n=0;n<er.length;n++)pt(er[n],e);break;case"source":pt("error",e);break;case"img":case"image":case"link":pt("error",e),pt("load",e);break;case"details":pt("toggle",e);break;case"input":pt("invalid",e),Vf(e,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case"select":pt("invalid",e);break;case"textarea":pt("invalid",e),Lf(e,r.value,r.defaultValue,r.children)}n=r.children,typeof n!="string"&&typeof n!="number"&&typeof n!="bigint"||e.textContent===""+n||r.suppressHydrationWarning===!0||kp(e.textContent,n)?(r.popover!=null&&(pt("beforetoggle",e),pt("toggle",e)),r.onScroll!=null&&pt("scroll",e),r.onScrollEnd!=null&&pt("scrollend",e),r.onClick!=null&&(e.onclick=tn),e=!0):e=!1,e||Mn(t,!0)}function jd(t){for($t=t.return;$t;)switch($t.tag){case 5:case 31:case 13:Ve=!1;return;case 27:case 3:Ve=!0;return;default:$t=$t.return}}function ki(t){if(t!==$t)return!1;if(!vt)return jd(t),vt=!0,!1;var e=t.tag,n;if((n=e!==3&&e!==27)&&((n=e===5)&&(n=t.type,n=!(n!=="form"&&n!=="button")||Mu(t.type,t.memoizedProps)),n=!n),n&&Dt&&Mn(t),jd(t),e===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));Dt=Kp(t)}else if(e===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));Dt=Kp(t)}else e===27?(e=Dt,Un(t.type)?(t=Du,Du=null,Dt=t):Dt=e):Dt=$t?Le(t.stateNode.nextSibling):null;return!0}function ri(){Dt=$t=null,vt=!1}function so(){var t=An;return t!==null&&(me===null?me=t:me.push.apply(me,t),An=null),t}function Oa(t){An===null?An=[t]:An.push(t)}var oo=b(null),li=null,rn=null;function En(t,e,n){K(oo,e._currentValue),e._currentValue=n}function ln(t){t._currentValue=oo.current,V(oo)}function uo(t,e,n){for(;t!==null;){var r=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,r!==null&&(r.childLanes|=e)):r!==null&&(r.childLanes&e)!==e&&(r.childLanes|=e),t===n)break;t=t.return}}function co(t,e,n,r){var o=t.child;for(o!==null&&(o.return=t);o!==null;){var u=o.dependencies;if(u!==null){var h=o.child;u=u.firstContext;t:for(;u!==null;){var y=u;u=o;for(var S=0;S<e.length;S++)if(y.context===e[S]){u.lanes|=n,y=u.alternate,y!==null&&(y.lanes|=n),uo(u.return,n,t),r||(h=null);break t}u=y.next}}else if(o.tag===18){if(h=o.return,h===null)throw Error(s(341));h.lanes|=n,u=h.alternate,u!==null&&(u.lanes|=n),uo(h,n,t),h=null}else h=o.child;if(h!==null)h.return=o;else for(h=o;h!==null;){if(h===t){h=null;break}if(o=h.sibling,o!==null){o.return=h.return,h=o;break}h=h.return}o=h}}function Ui(t,e,n,r){t=null;for(var o=e,u=!1;o!==null;){if(!u){if((o.flags&524288)!==0)u=!0;else if((o.flags&262144)!==0)break}if(o.tag===10){var h=o.alternate;if(h===null)throw Error(s(387));if(h=h.memoizedProps,h!==null){var y=o.type;be(o.pendingProps.value,h.value)||(t!==null?t.push(y):t=[y])}}else if(o===yt.current){if(h=o.alternate,h===null)throw Error(s(387));h.memoizedState.memoizedState!==o.memoizedState.memoizedState&&(t!==null?t.push(lr):t=[lr])}o=o.return}t!==null&&co(e,t,n,r),e.flags|=262144}function el(t){for(t=t.firstContext;t!==null;){if(!be(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function si(t){li=t,rn=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function te(t){return Td(li,t)}function nl(t,e){return li===null&&si(t),Td(t,e)}function Td(t,e){var n=e._currentValue;if(e={context:e,memoizedValue:n,next:null},rn===null){if(t===null)throw Error(s(308));rn=e,t.dependencies={lanes:0,firstContext:e},t.flags|=524288}else rn=rn.next=e;return n}var W0=typeof AbortController<"u"?AbortController:function(){var t=[],e=this.signal={aborted:!1,addEventListener:function(n,r){t.push(r)}};this.abort=function(){e.aborted=!0,t.forEach(function(n){return n()})}},$0=i.unstable_scheduleCallback,t1=i.unstable_NormalPriority,Gt={$$typeof:U,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function fo(){return{controller:new W0,data:new Map,refCount:0}}function Va(t){t.refCount--,t.refCount===0&&$0(t1,function(){t.controller.abort()})}var _a=null,ho=0,qi=0,Hi=null;function e1(t,e){if(_a===null){var n=_a=[];ho=0,qi=gu(),Hi={status:"pending",value:void 0,then:function(r){n.push(r)}}}return ho++,e.then(Ad,Ad),e}function Ad(){if(--ho===0&&_a!==null){Hi!==null&&(Hi.status="fulfilled");var t=_a;_a=null,qi=0,Hi=null;for(var e=0;e<t.length;e++)(0,t[e])()}}function n1(t,e){var n=[],r={status:"pending",value:null,reason:null,then:function(o){n.push(o)}};return t.then(function(){r.status="fulfilled",r.value=e;for(var o=0;o<n.length;o++)(0,n[o])(e)},function(o){for(r.status="rejected",r.reason=o,o=0;o<n.length;o++)(0,n[o])(void 0)}),r}var Md=R.S;R.S=function(t,e){op=ve(),typeof e=="object"&&e!==null&&typeof e.then=="function"&&e1(t,e),Md!==null&&Md(t,e)};var oi=b(null);function po(){var t=oi.current;return t!==null?t:Ct.pooledCache}function il(t,e){e===null?K(oi,oi.current):K(oi,e.pool)}function Ed(){var t=po();return t===null?null:{parent:Gt._currentValue,pool:t}}var Gi=Error(s(460)),mo=Error(s(474)),al=Error(s(542)),rl={then:function(){}};function wd(t){return t=t.status,t==="fulfilled"||t==="rejected"}function Nd(t,e,n){switch(n=t[n],n===void 0?t.push(e):n!==e&&(e.then(tn,tn),e=n),e.status){case"fulfilled":return e.value;case"rejected":throw t=e.reason,Dd(t),t;default:if(typeof e.status=="string")e.then(tn,tn);else{if(t=Ct,t!==null&&100<t.shellSuspendCounter)throw Error(s(482));t=e,t.status="pending",t.then(function(r){if(e.status==="pending"){var o=e;o.status="fulfilled",o.value=r}},function(r){if(e.status==="pending"){var o=e;o.status="rejected",o.reason=r}})}switch(e.status){case"fulfilled":return e.value;case"rejected":throw t=e.reason,Dd(t),t}throw ci=e,Gi}}function ui(t){try{var e=t._init;return e(t._payload)}catch(n){throw n!==null&&typeof n=="object"&&typeof n.then=="function"?(ci=n,Gi):n}}var ci=null;function Cd(){if(ci===null)throw Error(s(459));var t=ci;return ci=null,t}function Dd(t){if(t===Gi||t===al)throw Error(s(483))}var Yi=null,La=0;function ll(t){var e=La;return La+=1,Yi===null&&(Yi=[]),Nd(Yi,t,e)}function Ba(t,e){e=e.props.ref,t.ref=e!==void 0?e:null}function sl(t,e){throw e.$$typeof===j?Error(s(525)):(t=Object.prototype.toString.call(e),Error(s(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)))}function Rd(t){function e(M,T){if(t){var w=M.deletions;w===null?(M.deletions=[T],M.flags|=16):w.push(T)}}function n(M,T){if(!t)return null;for(;T!==null;)e(M,T),T=T.sibling;return null}function r(M){for(var T=new Map;M!==null;)M.key!==null?T.set(M.key,M):T.set(M.index,M),M=M.sibling;return T}function o(M,T){return M=nn(M,T),M.index=0,M.sibling=null,M}function u(M,T,w){return M.index=w,t?(w=M.alternate,w!==null?(w=w.index,w<T?(M.flags|=67108866,T):w):(M.flags|=67108866,T)):(M.flags|=1048576,T)}function h(M){return t&&M.alternate===null&&(M.flags|=67108866),M}function y(M,T,w,B){return T===null||T.tag!==6?(T=no(w,M.mode,B),T.return=M,T):(T=o(T,w),T.return=M,T)}function S(M,T,w,B){var it=w.type;return it===L?_(M,T,w.props.children,B,w.key):T!==null&&(T.elementType===it||typeof it=="object"&&it!==null&&it.$$typeof===J&&ui(it)===T.type)?(T=o(T,w.props),Ba(T,w),T.return=M,T):(T=$r(w.type,w.key,w.props,null,M.mode,B),Ba(T,w),T.return=M,T)}function N(M,T,w,B){return T===null||T.tag!==4||T.stateNode.containerInfo!==w.containerInfo||T.stateNode.implementation!==w.implementation?(T=io(w,M.mode,B),T.return=M,T):(T=o(T,w.children||[]),T.return=M,T)}function _(M,T,w,B,it){return T===null||T.tag!==7?(T=ai(w,M.mode,B,it),T.return=M,T):(T=o(T,w),T.return=M,T)}function k(M,T,w){if(typeof T=="string"&&T!==""||typeof T=="number"||typeof T=="bigint")return T=no(""+T,M.mode,w),T.return=M,T;if(typeof T=="object"&&T!==null){switch(T.$$typeof){case C:return w=$r(T.type,T.key,T.props,null,M.mode,w),Ba(w,T),w.return=M,w;case E:return T=io(T,M.mode,w),T.return=M,T;case J:return T=ui(T),k(M,T,w)}if(ft(T)||jt(T))return T=ai(T,M.mode,w,null),T.return=M,T;if(typeof T.then=="function")return k(M,ll(T),w);if(T.$$typeof===U)return k(M,nl(M,T),w);sl(M,T)}return null}function D(M,T,w,B){var it=T!==null?T.key:null;if(typeof w=="string"&&w!==""||typeof w=="number"||typeof w=="bigint")return it!==null?null:y(M,T,""+w,B);if(typeof w=="object"&&w!==null){switch(w.$$typeof){case C:return w.key===it?S(M,T,w,B):null;case E:return w.key===it?N(M,T,w,B):null;case J:return w=ui(w),D(M,T,w,B)}if(ft(w)||jt(w))return it!==null?null:_(M,T,w,B,null);if(typeof w.then=="function")return D(M,T,ll(w),B);if(w.$$typeof===U)return D(M,T,nl(M,w),B);sl(M,w)}return null}function z(M,T,w,B,it){if(typeof B=="string"&&B!==""||typeof B=="number"||typeof B=="bigint")return M=M.get(w)||null,y(T,M,""+B,it);if(typeof B=="object"&&B!==null){switch(B.$$typeof){case C:return M=M.get(B.key===null?w:B.key)||null,S(T,M,B,it);case E:return M=M.get(B.key===null?w:B.key)||null,N(T,M,B,it);case J:return B=ui(B),z(M,T,w,B,it)}if(ft(B)||jt(B))return M=M.get(w)||null,_(T,M,B,it,null);if(typeof B.then=="function")return z(M,T,w,ll(B),it);if(B.$$typeof===U)return z(M,T,w,nl(T,B),it);sl(T,B)}return null}function tt(M,T,w,B){for(var it=null,xt=null,et=T,dt=T=0,gt=null;et!==null&&dt<w.length;dt++){et.index>dt?(gt=et,et=null):gt=et.sibling;var bt=D(M,et,w[dt],B);if(bt===null){et===null&&(et=gt);break}t&&et&&bt.alternate===null&&e(M,et),T=u(bt,T,dt),xt===null?it=bt:xt.sibling=bt,xt=bt,et=gt}if(dt===w.length)return n(M,et),vt&&an(M,dt),it;if(et===null){for(;dt<w.length;dt++)et=k(M,w[dt],B),et!==null&&(T=u(et,T,dt),xt===null?it=et:xt.sibling=et,xt=et);return vt&&an(M,dt),it}for(et=r(et);dt<w.length;dt++)gt=z(et,M,dt,w[dt],B),gt!==null&&(t&&gt.alternate!==null&&et.delete(gt.key===null?dt:gt.key),T=u(gt,T,dt),xt===null?it=gt:xt.sibling=gt,xt=gt);return t&&et.forEach(function(Xn){return e(M,Xn)}),vt&&an(M,dt),it}function st(M,T,w,B){if(w==null)throw Error(s(151));for(var it=null,xt=null,et=T,dt=T=0,gt=null,bt=w.next();et!==null&&!bt.done;dt++,bt=w.next()){et.index>dt?(gt=et,et=null):gt=et.sibling;var Xn=D(M,et,bt.value,B);if(Xn===null){et===null&&(et=gt);break}t&&et&&Xn.alternate===null&&e(M,et),T=u(Xn,T,dt),xt===null?it=Xn:xt.sibling=Xn,xt=Xn,et=gt}if(bt.done)return n(M,et),vt&&an(M,dt),it;if(et===null){for(;!bt.done;dt++,bt=w.next())bt=k(M,bt.value,B),bt!==null&&(T=u(bt,T,dt),xt===null?it=bt:xt.sibling=bt,xt=bt);return vt&&an(M,dt),it}for(et=r(et);!bt.done;dt++,bt=w.next())bt=z(et,M,dt,bt.value,B),bt!==null&&(t&&bt.alternate!==null&&et.delete(bt.key===null?dt:bt.key),T=u(bt,T,dt),xt===null?it=bt:xt.sibling=bt,xt=bt);return t&&et.forEach(function(hx){return e(M,hx)}),vt&&an(M,dt),it}function Nt(M,T,w,B){if(typeof w=="object"&&w!==null&&w.type===L&&w.key===null&&(w=w.props.children),typeof w=="object"&&w!==null){switch(w.$$typeof){case C:t:{for(var it=w.key;T!==null;){if(T.key===it){if(it=w.type,it===L){if(T.tag===7){n(M,T.sibling),B=o(T,w.props.children),B.return=M,M=B;break t}}else if(T.elementType===it||typeof it=="object"&&it!==null&&it.$$typeof===J&&ui(it)===T.type){n(M,T.sibling),B=o(T,w.props),Ba(B,w),B.return=M,M=B;break t}n(M,T);break}else e(M,T);T=T.sibling}w.type===L?(B=ai(w.props.children,M.mode,B,w.key),B.return=M,M=B):(B=$r(w.type,w.key,w.props,null,M.mode,B),Ba(B,w),B.return=M,M=B)}return h(M);case E:t:{for(it=w.key;T!==null;){if(T.key===it)if(T.tag===4&&T.stateNode.containerInfo===w.containerInfo&&T.stateNode.implementation===w.implementation){n(M,T.sibling),B=o(T,w.children||[]),B.return=M,M=B;break t}else{n(M,T);break}else e(M,T);T=T.sibling}B=io(w,M.mode,B),B.return=M,M=B}return h(M);case J:return w=ui(w),Nt(M,T,w,B)}if(ft(w))return tt(M,T,w,B);if(jt(w)){if(it=jt(w),typeof it!="function")throw Error(s(150));return w=it.call(w),st(M,T,w,B)}if(typeof w.then=="function")return Nt(M,T,ll(w),B);if(w.$$typeof===U)return Nt(M,T,nl(M,w),B);sl(M,w)}return typeof w=="string"&&w!==""||typeof w=="number"||typeof w=="bigint"?(w=""+w,T!==null&&T.tag===6?(n(M,T.sibling),B=o(T,w),B.return=M,M=B):(n(M,T),B=no(w,M.mode,B),B.return=M,M=B),h(M)):n(M,T)}return function(M,T,w,B){try{La=0;var it=Nt(M,T,w,B);return Yi=null,it}catch(et){if(et===Gi||et===al)throw et;var xt=Se(29,et,null,M.mode);return xt.lanes=B,xt.return=M,xt}}}var fi=Rd(!0),zd=Rd(!1),wn=!1;function go(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function vo(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function Nn(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function Cn(t,e,n){var r=t.updateQueue;if(r===null)return null;if(r=r.shared,(Tt&2)!==0){var o=r.pending;return o===null?e.next=e:(e.next=o.next,o.next=e),r.pending=e,e=Wr(t),md(t,null,n),e}return Fr(t,r,e,n),Wr(t)}function ka(t,e,n){if(e=e.updateQueue,e!==null&&(e=e.shared,(n&4194048)!==0)){var r=e.lanes;r&=t.pendingLanes,n|=r,e.lanes=n,Tf(t,n)}}function yo(t,e){var n=t.updateQueue,r=t.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var o=null,u=null;if(n=n.firstBaseUpdate,n!==null){do{var h={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};u===null?o=u=h:u=u.next=h,n=n.next}while(n!==null);u===null?o=u=e:u=u.next=e}else o=u=e;n={baseState:r.baseState,firstBaseUpdate:o,lastBaseUpdate:u,shared:r.shared,callbacks:r.callbacks},t.updateQueue=n;return}t=n.lastBaseUpdate,t===null?n.firstBaseUpdate=e:t.next=e,n.lastBaseUpdate=e}var xo=!1;function Ua(){if(xo){var t=Hi;if(t!==null)throw t}}function qa(t,e,n,r){xo=!1;var o=t.updateQueue;wn=!1;var u=o.firstBaseUpdate,h=o.lastBaseUpdate,y=o.shared.pending;if(y!==null){o.shared.pending=null;var S=y,N=S.next;S.next=null,h===null?u=N:h.next=N,h=S;var _=t.alternate;_!==null&&(_=_.updateQueue,y=_.lastBaseUpdate,y!==h&&(y===null?_.firstBaseUpdate=N:y.next=N,_.lastBaseUpdate=S))}if(u!==null){var k=o.baseState;h=0,_=N=S=null,y=u;do{var D=y.lane&-536870913,z=D!==y.lane;if(z?(mt&D)===D:(r&D)===D){D!==0&&D===qi&&(xo=!0),_!==null&&(_=_.next={lane:0,tag:y.tag,payload:y.payload,callback:null,next:null});t:{var tt=t,st=y;D=e;var Nt=n;switch(st.tag){case 1:if(tt=st.payload,typeof tt=="function"){k=tt.call(Nt,k,D);break t}k=tt;break t;case 3:tt.flags=tt.flags&-65537|128;case 0:if(tt=st.payload,D=typeof tt=="function"?tt.call(Nt,k,D):tt,D==null)break t;k=x({},k,D);break t;case 2:wn=!0}}D=y.callback,D!==null&&(t.flags|=64,z&&(t.flags|=8192),z=o.callbacks,z===null?o.callbacks=[D]:z.push(D))}else z={lane:D,tag:y.tag,payload:y.payload,callback:y.callback,next:null},_===null?(N=_=z,S=k):_=_.next=z,h|=D;if(y=y.next,y===null){if(y=o.shared.pending,y===null)break;z=y,y=z.next,z.next=null,o.lastBaseUpdate=z,o.shared.pending=null}}while(!0);_===null&&(S=k),o.baseState=S,o.firstBaseUpdate=N,o.lastBaseUpdate=_,u===null&&(o.shared.lanes=0),Vn|=h,t.lanes=h,t.memoizedState=k}}function Od(t,e){if(typeof t!="function")throw Error(s(191,t));t.call(e)}function Vd(t,e){var n=t.callbacks;if(n!==null)for(t.callbacks=null,t=0;t<n.length;t++)Od(n[t],e)}var Xi=b(null),ol=b(0);function _d(t,e){t=mn,K(ol,t),K(Xi,e),mn=t|e.baseLanes}function bo(){K(ol,mn),K(Xi,Xi.current)}function So(){mn=ol.current,V(Xi),V(ol)}var je=b(null),_e=null;function Dn(t){var e=t.alternate;K(Ut,Ut.current&1),K(je,t),_e===null&&(e===null||Xi.current!==null||e.memoizedState!==null)&&(_e=t)}function jo(t){K(Ut,Ut.current),K(je,t),_e===null&&(_e=t)}function Ld(t){t.tag===22?(K(Ut,Ut.current),K(je,t),_e===null&&(_e=t)):Rn()}function Rn(){K(Ut,Ut.current),K(je,je.current)}function Te(t){V(je),_e===t&&(_e=null),V(Ut)}var Ut=b(0);function ul(t){for(var e=t;e!==null;){if(e.tag===13){var n=e.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||Nu(n)||Cu(n)))return e}else if(e.tag===19&&(e.memoizedProps.revealOrder==="forwards"||e.memoizedProps.revealOrder==="backwards"||e.memoizedProps.revealOrder==="unstable_legacy-backwards"||e.memoizedProps.revealOrder==="together")){if((e.flags&128)!==0)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var sn=0,ct=null,Et=null,Yt=null,cl=!1,Zi=!1,di=!1,fl=0,Ha=0,Qi=null,i1=0;function _t(){throw Error(s(321))}function To(t,e){if(e===null)return!1;for(var n=0;n<e.length&&n<t.length;n++)if(!be(t[n],e[n]))return!1;return!0}function Ao(t,e,n,r,o,u){return sn=u,ct=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,R.H=t===null||t.memoizedState===null?xh:Uo,di=!1,u=n(r,o),di=!1,Zi&&(u=kd(e,n,r,o)),Bd(t),u}function Bd(t){R.H=Xa;var e=Et!==null&&Et.next!==null;if(sn=0,Yt=Et=ct=null,cl=!1,Ha=0,Qi=null,e)throw Error(s(300));t===null||Xt||(t=t.dependencies,t!==null&&el(t)&&(Xt=!0))}function kd(t,e,n,r){ct=t;var o=0;do{if(Zi&&(Qi=null),Ha=0,Zi=!1,25<=o)throw Error(s(301));if(o+=1,Yt=Et=null,t.updateQueue!=null){var u=t.updateQueue;u.lastEffect=null,u.events=null,u.stores=null,u.memoCache!=null&&(u.memoCache.index=0)}R.H=bh,u=e(n,r)}while(Zi);return u}function a1(){var t=R.H,e=t.useState()[0];return e=typeof e.then=="function"?Ga(e):e,t=t.useState()[0],(Et!==null?Et.memoizedState:null)!==t&&(ct.flags|=1024),e}function Mo(){var t=fl!==0;return fl=0,t}function Eo(t,e,n){e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~n}function wo(t){if(cl){for(t=t.memoizedState;t!==null;){var e=t.queue;e!==null&&(e.pending=null),t=t.next}cl=!1}sn=0,Yt=Et=ct=null,Zi=!1,Ha=fl=0,Qi=null}function se(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Yt===null?ct.memoizedState=Yt=t:Yt=Yt.next=t,Yt}function qt(){if(Et===null){var t=ct.alternate;t=t!==null?t.memoizedState:null}else t=Et.next;var e=Yt===null?ct.memoizedState:Yt.next;if(e!==null)Yt=e,Et=t;else{if(t===null)throw ct.alternate===null?Error(s(467)):Error(s(310));Et=t,t={memoizedState:Et.memoizedState,baseState:Et.baseState,baseQueue:Et.baseQueue,queue:Et.queue,next:null},Yt===null?ct.memoizedState=Yt=t:Yt=Yt.next=t}return Yt}function dl(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Ga(t){var e=Ha;return Ha+=1,Qi===null&&(Qi=[]),t=Nd(Qi,t,e),e=ct,(Yt===null?e.memoizedState:Yt.next)===null&&(e=e.alternate,R.H=e===null||e.memoizedState===null?xh:Uo),t}function hl(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return Ga(t);if(t.$$typeof===U)return te(t)}throw Error(s(438,String(t)))}function No(t){var e=null,n=ct.updateQueue;if(n!==null&&(e=n.memoCache),e==null){var r=ct.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(e={data:r.data.map(function(o){return o.slice()}),index:0})))}if(e==null&&(e={data:[],index:0}),n===null&&(n=dl(),ct.updateQueue=n),n.memoCache=e,n=e.data[e.index],n===void 0)for(n=e.data[e.index]=Array(t),r=0;r<t;r++)n[r]=at;return e.index++,n}function on(t,e){return typeof e=="function"?e(t):e}function pl(t){var e=qt();return Co(e,Et,t)}function Co(t,e,n){var r=t.queue;if(r===null)throw Error(s(311));r.lastRenderedReducer=n;var o=t.baseQueue,u=r.pending;if(u!==null){if(o!==null){var h=o.next;o.next=u.next,u.next=h}e.baseQueue=o=u,r.pending=null}if(u=t.baseState,o===null)t.memoizedState=u;else{e=o.next;var y=h=null,S=null,N=e,_=!1;do{var k=N.lane&-536870913;if(k!==N.lane?(mt&k)===k:(sn&k)===k){var D=N.revertLane;if(D===0)S!==null&&(S=S.next={lane:0,revertLane:0,gesture:null,action:N.action,hasEagerState:N.hasEagerState,eagerState:N.eagerState,next:null}),k===qi&&(_=!0);else if((sn&D)===D){N=N.next,D===qi&&(_=!0);continue}else k={lane:0,revertLane:N.revertLane,gesture:null,action:N.action,hasEagerState:N.hasEagerState,eagerState:N.eagerState,next:null},S===null?(y=S=k,h=u):S=S.next=k,ct.lanes|=D,Vn|=D;k=N.action,di&&n(u,k),u=N.hasEagerState?N.eagerState:n(u,k)}else D={lane:k,revertLane:N.revertLane,gesture:N.gesture,action:N.action,hasEagerState:N.hasEagerState,eagerState:N.eagerState,next:null},S===null?(y=S=D,h=u):S=S.next=D,ct.lanes|=k,Vn|=k;N=N.next}while(N!==null&&N!==e);if(S===null?h=u:S.next=y,!be(u,t.memoizedState)&&(Xt=!0,_&&(n=Hi,n!==null)))throw n;t.memoizedState=u,t.baseState=h,t.baseQueue=S,r.lastRenderedState=u}return o===null&&(r.lanes=0),[t.memoizedState,r.dispatch]}function Do(t){var e=qt(),n=e.queue;if(n===null)throw Error(s(311));n.lastRenderedReducer=t;var r=n.dispatch,o=n.pending,u=e.memoizedState;if(o!==null){n.pending=null;var h=o=o.next;do u=t(u,h.action),h=h.next;while(h!==o);be(u,e.memoizedState)||(Xt=!0),e.memoizedState=u,e.baseQueue===null&&(e.baseState=u),n.lastRenderedState=u}return[u,r]}function Ud(t,e,n){var r=ct,o=qt(),u=vt;if(u){if(n===void 0)throw Error(s(407));n=n()}else n=e();var h=!be((Et||o).memoizedState,n);if(h&&(o.memoizedState=n,Xt=!0),o=o.queue,Oo(Gd.bind(null,r,o,t),[t]),o.getSnapshot!==e||h||Yt!==null&&Yt.memoizedState.tag&1){if(r.flags|=2048,Ki(9,{destroy:void 0},Hd.bind(null,r,o,n,e),null),Ct===null)throw Error(s(349));u||(sn&127)!==0||qd(r,e,n)}return n}function qd(t,e,n){t.flags|=16384,t={getSnapshot:e,value:n},e=ct.updateQueue,e===null?(e=dl(),ct.updateQueue=e,e.stores=[t]):(n=e.stores,n===null?e.stores=[t]:n.push(t))}function Hd(t,e,n,r){e.value=n,e.getSnapshot=r,Yd(e)&&Xd(t)}function Gd(t,e,n){return n(function(){Yd(e)&&Xd(t)})}function Yd(t){var e=t.getSnapshot;t=t.value;try{var n=e();return!be(t,n)}catch{return!0}}function Xd(t){var e=ii(t,2);e!==null&&ge(e,t,2)}function Ro(t){var e=se();if(typeof t=="function"){var n=t;if(t=n(),di){bn(!0);try{n()}finally{bn(!1)}}}return e.memoizedState=e.baseState=t,e.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:on,lastRenderedState:t},e}function Zd(t,e,n,r){return t.baseState=n,Co(t,Et,typeof r=="function"?r:on)}function r1(t,e,n,r,o){if(vl(t))throw Error(s(485));if(t=e.action,t!==null){var u={payload:o,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(h){u.listeners.push(h)}};R.T!==null?n(!0):u.isTransition=!1,r(u),n=e.pending,n===null?(u.next=e.pending=u,Qd(e,u)):(u.next=n.next,e.pending=n.next=u)}}function Qd(t,e){var n=e.action,r=e.payload,o=t.state;if(e.isTransition){var u=R.T,h={};R.T=h;try{var y=n(o,r),S=R.S;S!==null&&S(h,y),Kd(t,e,y)}catch(N){zo(t,e,N)}finally{u!==null&&h.types!==null&&(u.types=h.types),R.T=u}}else try{u=n(o,r),Kd(t,e,u)}catch(N){zo(t,e,N)}}function Kd(t,e,n){n!==null&&typeof n=="object"&&typeof n.then=="function"?n.then(function(r){Id(t,e,r)},function(r){return zo(t,e,r)}):Id(t,e,n)}function Id(t,e,n){e.status="fulfilled",e.value=n,Pd(e),t.state=n,e=t.pending,e!==null&&(n=e.next,n===e?t.pending=null:(n=n.next,e.next=n,Qd(t,n)))}function zo(t,e,n){var r=t.pending;if(t.pending=null,r!==null){r=r.next;do e.status="rejected",e.reason=n,Pd(e),e=e.next;while(e!==r)}t.action=null}function Pd(t){t=t.listeners;for(var e=0;e<t.length;e++)(0,t[e])()}function Jd(t,e){return e}function Fd(t,e){if(vt){var n=Ct.formState;if(n!==null){t:{var r=ct;if(vt){if(Dt){e:{for(var o=Dt,u=Ve;o.nodeType!==8;){if(!u){o=null;break e}if(o=Le(o.nextSibling),o===null){o=null;break e}}u=o.data,o=u==="F!"||u==="F"?o:null}if(o){Dt=Le(o.nextSibling),r=o.data==="F!";break t}}Mn(r)}r=!1}r&&(e=n[0])}}return n=se(),n.memoizedState=n.baseState=e,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Jd,lastRenderedState:e},n.queue=r,n=gh.bind(null,ct,r),r.dispatch=n,r=Ro(!1),u=ko.bind(null,ct,!1,r.queue),r=se(),o={state:e,dispatch:null,action:t,pending:null},r.queue=o,n=r1.bind(null,ct,o,u,n),o.dispatch=n,r.memoizedState=t,[e,n,!1]}function Wd(t){var e=qt();return $d(e,Et,t)}function $d(t,e,n){if(e=Co(t,e,Jd)[0],t=pl(on)[0],typeof e=="object"&&e!==null&&typeof e.then=="function")try{var r=Ga(e)}catch(h){throw h===Gi?al:h}else r=e;e=qt();var o=e.queue,u=o.dispatch;return n!==e.memoizedState&&(ct.flags|=2048,Ki(9,{destroy:void 0},l1.bind(null,o,n),null)),[r,u,t]}function l1(t,e){t.action=e}function th(t){var e=qt(),n=Et;if(n!==null)return $d(e,n,t);qt(),e=e.memoizedState,n=qt();var r=n.queue.dispatch;return n.memoizedState=t,[e,r,!1]}function Ki(t,e,n,r){return t={tag:t,create:n,deps:r,inst:e,next:null},e=ct.updateQueue,e===null&&(e=dl(),ct.updateQueue=e),n=e.lastEffect,n===null?e.lastEffect=t.next=t:(r=n.next,n.next=t,t.next=r,e.lastEffect=t),t}function eh(){return qt().memoizedState}function ml(t,e,n,r){var o=se();ct.flags|=t,o.memoizedState=Ki(1|e,{destroy:void 0},n,r===void 0?null:r)}function gl(t,e,n,r){var o=qt();r=r===void 0?null:r;var u=o.memoizedState.inst;Et!==null&&r!==null&&To(r,Et.memoizedState.deps)?o.memoizedState=Ki(e,u,n,r):(ct.flags|=t,o.memoizedState=Ki(1|e,u,n,r))}function nh(t,e){ml(8390656,8,t,e)}function Oo(t,e){gl(2048,8,t,e)}function s1(t){ct.flags|=4;var e=ct.updateQueue;if(e===null)e=dl(),ct.updateQueue=e,e.events=[t];else{var n=e.events;n===null?e.events=[t]:n.push(t)}}function ih(t){var e=qt().memoizedState;return s1({ref:e,nextImpl:t}),function(){if((Tt&2)!==0)throw Error(s(440));return e.impl.apply(void 0,arguments)}}function ah(t,e){return gl(4,2,t,e)}function rh(t,e){return gl(4,4,t,e)}function lh(t,e){if(typeof e=="function"){t=t();var n=e(t);return function(){typeof n=="function"?n():e(null)}}if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function sh(t,e,n){n=n!=null?n.concat([t]):null,gl(4,4,lh.bind(null,e,t),n)}function Vo(){}function oh(t,e){var n=qt();e=e===void 0?null:e;var r=n.memoizedState;return e!==null&&To(e,r[1])?r[0]:(n.memoizedState=[t,e],t)}function uh(t,e){var n=qt();e=e===void 0?null:e;var r=n.memoizedState;if(e!==null&&To(e,r[1]))return r[0];if(r=t(),di){bn(!0);try{t()}finally{bn(!1)}}return n.memoizedState=[r,e],r}function _o(t,e,n){return n===void 0||(sn&1073741824)!==0&&(mt&261930)===0?t.memoizedState=e:(t.memoizedState=n,t=cp(),ct.lanes|=t,Vn|=t,n)}function ch(t,e,n,r){return be(n,e)?n:Xi.current!==null?(t=_o(t,n,r),be(t,e)||(Xt=!0),t):(sn&42)===0||(sn&1073741824)!==0&&(mt&261930)===0?(Xt=!0,t.memoizedState=n):(t=cp(),ct.lanes|=t,Vn|=t,e)}function fh(t,e,n,r,o){var u=G.p;G.p=u!==0&&8>u?u:8;var h=R.T,y={};R.T=y,ko(t,!1,e,n);try{var S=o(),N=R.S;if(N!==null&&N(y,S),S!==null&&typeof S=="object"&&typeof S.then=="function"){var _=n1(S,r);Ya(t,e,_,Ee(t))}else Ya(t,e,r,Ee(t))}catch(k){Ya(t,e,{then:function(){},status:"rejected",reason:k},Ee())}finally{G.p=u,h!==null&&y.types!==null&&(h.types=y.types),R.T=h}}function o1(){}function Lo(t,e,n,r){if(t.tag!==5)throw Error(s(476));var o=dh(t).queue;fh(t,o,e,W,n===null?o1:function(){return hh(t),n(r)})}function dh(t){var e=t.memoizedState;if(e!==null)return e;e={memoizedState:W,baseState:W,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:on,lastRenderedState:W},next:null};var n={};return e.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:on,lastRenderedState:n},next:null},t.memoizedState=e,t=t.alternate,t!==null&&(t.memoizedState=e),e}function hh(t){var e=dh(t);e.next===null&&(e=t.alternate.memoizedState),Ya(t,e.next.queue,{},Ee())}function Bo(){return te(lr)}function ph(){return qt().memoizedState}function mh(){return qt().memoizedState}function u1(t){for(var e=t.return;e!==null;){switch(e.tag){case 24:case 3:var n=Ee();t=Nn(n);var r=Cn(e,t,n);r!==null&&(ge(r,e,n),ka(r,e,n)),e={cache:fo()},t.payload=e;return}e=e.return}}function c1(t,e,n){var r=Ee();n={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},vl(t)?vh(e,n):(n=to(t,e,n,r),n!==null&&(ge(n,t,r),yh(n,e,r)))}function gh(t,e,n){var r=Ee();Ya(t,e,n,r)}function Ya(t,e,n,r){var o={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(vl(t))vh(e,o);else{var u=t.alternate;if(t.lanes===0&&(u===null||u.lanes===0)&&(u=e.lastRenderedReducer,u!==null))try{var h=e.lastRenderedState,y=u(h,n);if(o.hasEagerState=!0,o.eagerState=y,be(y,h))return Fr(t,e,o,0),Ct===null&&Jr(),!1}catch{}if(n=to(t,e,o,r),n!==null)return ge(n,t,r),yh(n,e,r),!0}return!1}function ko(t,e,n,r){if(r={lane:2,revertLane:gu(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},vl(t)){if(e)throw Error(s(479))}else e=to(t,n,r,2),e!==null&&ge(e,t,2)}function vl(t){var e=t.alternate;return t===ct||e!==null&&e===ct}function vh(t,e){Zi=cl=!0;var n=t.pending;n===null?e.next=e:(e.next=n.next,n.next=e),t.pending=e}function yh(t,e,n){if((n&4194048)!==0){var r=e.lanes;r&=t.pendingLanes,n|=r,e.lanes=n,Tf(t,n)}}var Xa={readContext:te,use:hl,useCallback:_t,useContext:_t,useEffect:_t,useImperativeHandle:_t,useLayoutEffect:_t,useInsertionEffect:_t,useMemo:_t,useReducer:_t,useRef:_t,useState:_t,useDebugValue:_t,useDeferredValue:_t,useTransition:_t,useSyncExternalStore:_t,useId:_t,useHostTransitionStatus:_t,useFormState:_t,useActionState:_t,useOptimistic:_t,useMemoCache:_t,useCacheRefresh:_t};Xa.useEffectEvent=_t;var xh={readContext:te,use:hl,useCallback:function(t,e){return se().memoizedState=[t,e===void 0?null:e],t},useContext:te,useEffect:nh,useImperativeHandle:function(t,e,n){n=n!=null?n.concat([t]):null,ml(4194308,4,lh.bind(null,e,t),n)},useLayoutEffect:function(t,e){return ml(4194308,4,t,e)},useInsertionEffect:function(t,e){ml(4,2,t,e)},useMemo:function(t,e){var n=se();e=e===void 0?null:e;var r=t();if(di){bn(!0);try{t()}finally{bn(!1)}}return n.memoizedState=[r,e],r},useReducer:function(t,e,n){var r=se();if(n!==void 0){var o=n(e);if(di){bn(!0);try{n(e)}finally{bn(!1)}}}else o=e;return r.memoizedState=r.baseState=o,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:o},r.queue=t,t=t.dispatch=c1.bind(null,ct,t),[r.memoizedState,t]},useRef:function(t){var e=se();return t={current:t},e.memoizedState=t},useState:function(t){t=Ro(t);var e=t.queue,n=gh.bind(null,ct,e);return e.dispatch=n,[t.memoizedState,n]},useDebugValue:Vo,useDeferredValue:function(t,e){var n=se();return _o(n,t,e)},useTransition:function(){var t=Ro(!1);return t=fh.bind(null,ct,t.queue,!0,!1),se().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,e,n){var r=ct,o=se();if(vt){if(n===void 0)throw Error(s(407));n=n()}else{if(n=e(),Ct===null)throw Error(s(349));(mt&127)!==0||qd(r,e,n)}o.memoizedState=n;var u={value:n,getSnapshot:e};return o.queue=u,nh(Gd.bind(null,r,u,t),[t]),r.flags|=2048,Ki(9,{destroy:void 0},Hd.bind(null,r,u,n,e),null),n},useId:function(){var t=se(),e=Ct.identifierPrefix;if(vt){var n=Ke,r=Qe;n=(r&~(1<<32-xe(r)-1)).toString(32)+n,e="_"+e+"R_"+n,n=fl++,0<n&&(e+="H"+n.toString(32)),e+="_"}else n=i1++,e="_"+e+"r_"+n.toString(32)+"_";return t.memoizedState=e},useHostTransitionStatus:Bo,useFormState:Fd,useActionState:Fd,useOptimistic:function(t){var e=se();e.memoizedState=e.baseState=t;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return e.queue=n,e=ko.bind(null,ct,!0,n),n.dispatch=e,[t,e]},useMemoCache:No,useCacheRefresh:function(){return se().memoizedState=u1.bind(null,ct)},useEffectEvent:function(t){var e=se(),n={impl:t};return e.memoizedState=n,function(){if((Tt&2)!==0)throw Error(s(440));return n.impl.apply(void 0,arguments)}}},Uo={readContext:te,use:hl,useCallback:oh,useContext:te,useEffect:Oo,useImperativeHandle:sh,useInsertionEffect:ah,useLayoutEffect:rh,useMemo:uh,useReducer:pl,useRef:eh,useState:function(){return pl(on)},useDebugValue:Vo,useDeferredValue:function(t,e){var n=qt();return ch(n,Et.memoizedState,t,e)},useTransition:function(){var t=pl(on)[0],e=qt().memoizedState;return[typeof t=="boolean"?t:Ga(t),e]},useSyncExternalStore:Ud,useId:ph,useHostTransitionStatus:Bo,useFormState:Wd,useActionState:Wd,useOptimistic:function(t,e){var n=qt();return Zd(n,Et,t,e)},useMemoCache:No,useCacheRefresh:mh};Uo.useEffectEvent=ih;var bh={readContext:te,use:hl,useCallback:oh,useContext:te,useEffect:Oo,useImperativeHandle:sh,useInsertionEffect:ah,useLayoutEffect:rh,useMemo:uh,useReducer:Do,useRef:eh,useState:function(){return Do(on)},useDebugValue:Vo,useDeferredValue:function(t,e){var n=qt();return Et===null?_o(n,t,e):ch(n,Et.memoizedState,t,e)},useTransition:function(){var t=Do(on)[0],e=qt().memoizedState;return[typeof t=="boolean"?t:Ga(t),e]},useSyncExternalStore:Ud,useId:ph,useHostTransitionStatus:Bo,useFormState:th,useActionState:th,useOptimistic:function(t,e){var n=qt();return Et!==null?Zd(n,Et,t,e):(n.baseState=t,[t,n.queue.dispatch])},useMemoCache:No,useCacheRefresh:mh};bh.useEffectEvent=ih;function qo(t,e,n,r){e=t.memoizedState,n=n(r,e),n=n==null?e:x({},e,n),t.memoizedState=n,t.lanes===0&&(t.updateQueue.baseState=n)}var Ho={enqueueSetState:function(t,e,n){t=t._reactInternals;var r=Ee(),o=Nn(r);o.payload=e,n!=null&&(o.callback=n),e=Cn(t,o,r),e!==null&&(ge(e,t,r),ka(e,t,r))},enqueueReplaceState:function(t,e,n){t=t._reactInternals;var r=Ee(),o=Nn(r);o.tag=1,o.payload=e,n!=null&&(o.callback=n),e=Cn(t,o,r),e!==null&&(ge(e,t,r),ka(e,t,r))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var n=Ee(),r=Nn(n);r.tag=2,e!=null&&(r.callback=e),e=Cn(t,r,n),e!==null&&(ge(e,t,n),ka(e,t,n))}};function Sh(t,e,n,r,o,u,h){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(r,u,h):e.prototype&&e.prototype.isPureReactComponent?!Da(n,r)||!Da(o,u):!0}function jh(t,e,n,r){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(n,r),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(n,r),e.state!==t&&Ho.enqueueReplaceState(e,e.state,null)}function hi(t,e){var n=e;if("ref"in e){n={};for(var r in e)r!=="ref"&&(n[r]=e[r])}if(t=t.defaultProps){n===e&&(n=x({},n));for(var o in t)n[o]===void 0&&(n[o]=t[o])}return n}function Th(t){Pr(t)}function Ah(t){console.error(t)}function Mh(t){Pr(t)}function yl(t,e){try{var n=t.onUncaughtError;n(e.value,{componentStack:e.stack})}catch(r){setTimeout(function(){throw r})}}function Eh(t,e,n){try{var r=t.onCaughtError;r(n.value,{componentStack:n.stack,errorBoundary:e.tag===1?e.stateNode:null})}catch(o){setTimeout(function(){throw o})}}function Go(t,e,n){return n=Nn(n),n.tag=3,n.payload={element:null},n.callback=function(){yl(t,e)},n}function wh(t){return t=Nn(t),t.tag=3,t}function Nh(t,e,n,r){var o=n.type.getDerivedStateFromError;if(typeof o=="function"){var u=r.value;t.payload=function(){return o(u)},t.callback=function(){Eh(e,n,r)}}var h=n.stateNode;h!==null&&typeof h.componentDidCatch=="function"&&(t.callback=function(){Eh(e,n,r),typeof o!="function"&&(_n===null?_n=new Set([this]):_n.add(this));var y=r.stack;this.componentDidCatch(r.value,{componentStack:y!==null?y:""})})}function f1(t,e,n,r,o){if(n.flags|=32768,r!==null&&typeof r=="object"&&typeof r.then=="function"){if(e=n.alternate,e!==null&&Ui(e,n,o,!0),n=je.current,n!==null){switch(n.tag){case 31:case 13:return _e===null?Dl():n.alternate===null&&Lt===0&&(Lt=3),n.flags&=-257,n.flags|=65536,n.lanes=o,r===rl?n.flags|=16384:(e=n.updateQueue,e===null?n.updateQueue=new Set([r]):e.add(r),hu(t,r,o)),!1;case 22:return n.flags|=65536,r===rl?n.flags|=16384:(e=n.updateQueue,e===null?(e={transitions:null,markerInstances:null,retryQueue:new Set([r])},n.updateQueue=e):(n=e.retryQueue,n===null?e.retryQueue=new Set([r]):n.add(r)),hu(t,r,o)),!1}throw Error(s(435,n.tag))}return hu(t,r,o),Dl(),!1}if(vt)return e=je.current,e!==null?((e.flags&65536)===0&&(e.flags|=256),e.flags|=65536,e.lanes=o,r!==lo&&(t=Error(s(422),{cause:r}),Oa(Re(t,n)))):(r!==lo&&(e=Error(s(423),{cause:r}),Oa(Re(e,n))),t=t.current.alternate,t.flags|=65536,o&=-o,t.lanes|=o,r=Re(r,n),o=Go(t.stateNode,r,o),yo(t,o),Lt!==4&&(Lt=2)),!1;var u=Error(s(520),{cause:r});if(u=Re(u,n),Wa===null?Wa=[u]:Wa.push(u),Lt!==4&&(Lt=2),e===null)return!0;r=Re(r,n),n=e;do{switch(n.tag){case 3:return n.flags|=65536,t=o&-o,n.lanes|=t,t=Go(n.stateNode,r,t),yo(n,t),!1;case 1:if(e=n.type,u=n.stateNode,(n.flags&128)===0&&(typeof e.getDerivedStateFromError=="function"||u!==null&&typeof u.componentDidCatch=="function"&&(_n===null||!_n.has(u))))return n.flags|=65536,o&=-o,n.lanes|=o,o=wh(o),Nh(o,t,n,r),yo(n,o),!1}n=n.return}while(n!==null);return!1}var Yo=Error(s(461)),Xt=!1;function ee(t,e,n,r){e.child=t===null?zd(e,null,n,r):fi(e,t.child,n,r)}function Ch(t,e,n,r,o){n=n.render;var u=e.ref;if("ref"in r){var h={};for(var y in r)y!=="ref"&&(h[y]=r[y])}else h=r;return si(e),r=Ao(t,e,n,h,u,o),y=Mo(),t!==null&&!Xt?(Eo(t,e,o),un(t,e,o)):(vt&&y&&ao(e),e.flags|=1,ee(t,e,r,o),e.child)}function Dh(t,e,n,r,o){if(t===null){var u=n.type;return typeof u=="function"&&!eo(u)&&u.defaultProps===void 0&&n.compare===null?(e.tag=15,e.type=u,Rh(t,e,u,r,o)):(t=$r(n.type,null,r,e,e.mode,o),t.ref=e.ref,t.return=e,e.child=t)}if(u=t.child,!Fo(t,o)){var h=u.memoizedProps;if(n=n.compare,n=n!==null?n:Da,n(h,r)&&t.ref===e.ref)return un(t,e,o)}return e.flags|=1,t=nn(u,r),t.ref=e.ref,t.return=e,e.child=t}function Rh(t,e,n,r,o){if(t!==null){var u=t.memoizedProps;if(Da(u,r)&&t.ref===e.ref)if(Xt=!1,e.pendingProps=r=u,Fo(t,o))(t.flags&131072)!==0&&(Xt=!0);else return e.lanes=t.lanes,un(t,e,o)}return Xo(t,e,n,r,o)}function zh(t,e,n,r){var o=r.children,u=t!==null?t.memoizedState:null;if(t===null&&e.stateNode===null&&(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode==="hidden"){if((e.flags&128)!==0){if(u=u!==null?u.baseLanes|n:n,t!==null){for(r=e.child=t.child,o=0;r!==null;)o=o|r.lanes|r.childLanes,r=r.sibling;r=o&~u}else r=0,e.child=null;return Oh(t,e,u,n,r)}if((n&536870912)!==0)e.memoizedState={baseLanes:0,cachePool:null},t!==null&&il(e,u!==null?u.cachePool:null),u!==null?_d(e,u):bo(),Ld(e);else return r=e.lanes=536870912,Oh(t,e,u!==null?u.baseLanes|n:n,n,r)}else u!==null?(il(e,u.cachePool),_d(e,u),Rn(),e.memoizedState=null):(t!==null&&il(e,null),bo(),Rn());return ee(t,e,o,n),e.child}function Za(t,e){return t!==null&&t.tag===22||e.stateNode!==null||(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),e.sibling}function Oh(t,e,n,r,o){var u=po();return u=u===null?null:{parent:Gt._currentValue,pool:u},e.memoizedState={baseLanes:n,cachePool:u},t!==null&&il(e,null),bo(),Ld(e),t!==null&&Ui(t,e,r,!0),e.childLanes=o,null}function xl(t,e){return e=Sl({mode:e.mode,children:e.children},t.mode),e.ref=t.ref,t.child=e,e.return=t,e}function Vh(t,e,n){return fi(e,t.child,null,n),t=xl(e,e.pendingProps),t.flags|=2,Te(e),e.memoizedState=null,t}function d1(t,e,n){var r=e.pendingProps,o=(e.flags&128)!==0;if(e.flags&=-129,t===null){if(vt){if(r.mode==="hidden")return t=xl(e,r),e.lanes=536870912,Za(null,t);if(jo(e),(t=Dt)?(t=Qp(t,Ve),t=t!==null&&t.data==="&"?t:null,t!==null&&(e.memoizedState={dehydrated:t,treeContext:Tn!==null?{id:Qe,overflow:Ke}:null,retryLane:536870912,hydrationErrors:null},n=vd(t),n.return=e,e.child=n,$t=e,Dt=null)):t=null,t===null)throw Mn(e);return e.lanes=536870912,null}return xl(e,r)}var u=t.memoizedState;if(u!==null){var h=u.dehydrated;if(jo(e),o)if(e.flags&256)e.flags&=-257,e=Vh(t,e,n);else if(e.memoizedState!==null)e.child=t.child,e.flags|=128,e=null;else throw Error(s(558));else if(Xt||Ui(t,e,n,!1),o=(n&t.childLanes)!==0,Xt||o){if(r=Ct,r!==null&&(h=Af(r,n),h!==0&&h!==u.retryLane))throw u.retryLane=h,ii(t,h),ge(r,t,h),Yo;Dl(),e=Vh(t,e,n)}else t=u.treeContext,Dt=Le(h.nextSibling),$t=e,vt=!0,An=null,Ve=!1,t!==null&&bd(e,t),e=xl(e,r),e.flags|=4096;return e}return t=nn(t.child,{mode:r.mode,children:r.children}),t.ref=e.ref,e.child=t,t.return=e,t}function bl(t,e){var n=e.ref;if(n===null)t!==null&&t.ref!==null&&(e.flags|=4194816);else{if(typeof n!="function"&&typeof n!="object")throw Error(s(284));(t===null||t.ref!==n)&&(e.flags|=4194816)}}function Xo(t,e,n,r,o){return si(e),n=Ao(t,e,n,r,void 0,o),r=Mo(),t!==null&&!Xt?(Eo(t,e,o),un(t,e,o)):(vt&&r&&ao(e),e.flags|=1,ee(t,e,n,o),e.child)}function _h(t,e,n,r,o,u){return si(e),e.updateQueue=null,n=kd(e,r,n,o),Bd(t),r=Mo(),t!==null&&!Xt?(Eo(t,e,u),un(t,e,u)):(vt&&r&&ao(e),e.flags|=1,ee(t,e,n,u),e.child)}function Lh(t,e,n,r,o){if(si(e),e.stateNode===null){var u=_i,h=n.contextType;typeof h=="object"&&h!==null&&(u=te(h)),u=new n(r,u),e.memoizedState=u.state!==null&&u.state!==void 0?u.state:null,u.updater=Ho,e.stateNode=u,u._reactInternals=e,u=e.stateNode,u.props=r,u.state=e.memoizedState,u.refs={},go(e),h=n.contextType,u.context=typeof h=="object"&&h!==null?te(h):_i,u.state=e.memoizedState,h=n.getDerivedStateFromProps,typeof h=="function"&&(qo(e,n,h,r),u.state=e.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof u.getSnapshotBeforeUpdate=="function"||typeof u.UNSAFE_componentWillMount!="function"&&typeof u.componentWillMount!="function"||(h=u.state,typeof u.componentWillMount=="function"&&u.componentWillMount(),typeof u.UNSAFE_componentWillMount=="function"&&u.UNSAFE_componentWillMount(),h!==u.state&&Ho.enqueueReplaceState(u,u.state,null),qa(e,r,u,o),Ua(),u.state=e.memoizedState),typeof u.componentDidMount=="function"&&(e.flags|=4194308),r=!0}else if(t===null){u=e.stateNode;var y=e.memoizedProps,S=hi(n,y);u.props=S;var N=u.context,_=n.contextType;h=_i,typeof _=="object"&&_!==null&&(h=te(_));var k=n.getDerivedStateFromProps;_=typeof k=="function"||typeof u.getSnapshotBeforeUpdate=="function",y=e.pendingProps!==y,_||typeof u.UNSAFE_componentWillReceiveProps!="function"&&typeof u.componentWillReceiveProps!="function"||(y||N!==h)&&jh(e,u,r,h),wn=!1;var D=e.memoizedState;u.state=D,qa(e,r,u,o),Ua(),N=e.memoizedState,y||D!==N||wn?(typeof k=="function"&&(qo(e,n,k,r),N=e.memoizedState),(S=wn||Sh(e,n,S,r,D,N,h))?(_||typeof u.UNSAFE_componentWillMount!="function"&&typeof u.componentWillMount!="function"||(typeof u.componentWillMount=="function"&&u.componentWillMount(),typeof u.UNSAFE_componentWillMount=="function"&&u.UNSAFE_componentWillMount()),typeof u.componentDidMount=="function"&&(e.flags|=4194308)):(typeof u.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=r,e.memoizedState=N),u.props=r,u.state=N,u.context=h,r=S):(typeof u.componentDidMount=="function"&&(e.flags|=4194308),r=!1)}else{u=e.stateNode,vo(t,e),h=e.memoizedProps,_=hi(n,h),u.props=_,k=e.pendingProps,D=u.context,N=n.contextType,S=_i,typeof N=="object"&&N!==null&&(S=te(N)),y=n.getDerivedStateFromProps,(N=typeof y=="function"||typeof u.getSnapshotBeforeUpdate=="function")||typeof u.UNSAFE_componentWillReceiveProps!="function"&&typeof u.componentWillReceiveProps!="function"||(h!==k||D!==S)&&jh(e,u,r,S),wn=!1,D=e.memoizedState,u.state=D,qa(e,r,u,o),Ua();var z=e.memoizedState;h!==k||D!==z||wn||t!==null&&t.dependencies!==null&&el(t.dependencies)?(typeof y=="function"&&(qo(e,n,y,r),z=e.memoizedState),(_=wn||Sh(e,n,_,r,D,z,S)||t!==null&&t.dependencies!==null&&el(t.dependencies))?(N||typeof u.UNSAFE_componentWillUpdate!="function"&&typeof u.componentWillUpdate!="function"||(typeof u.componentWillUpdate=="function"&&u.componentWillUpdate(r,z,S),typeof u.UNSAFE_componentWillUpdate=="function"&&u.UNSAFE_componentWillUpdate(r,z,S)),typeof u.componentDidUpdate=="function"&&(e.flags|=4),typeof u.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof u.componentDidUpdate!="function"||h===t.memoizedProps&&D===t.memoizedState||(e.flags|=4),typeof u.getSnapshotBeforeUpdate!="function"||h===t.memoizedProps&&D===t.memoizedState||(e.flags|=1024),e.memoizedProps=r,e.memoizedState=z),u.props=r,u.state=z,u.context=S,r=_):(typeof u.componentDidUpdate!="function"||h===t.memoizedProps&&D===t.memoizedState||(e.flags|=4),typeof u.getSnapshotBeforeUpdate!="function"||h===t.memoizedProps&&D===t.memoizedState||(e.flags|=1024),r=!1)}return u=r,bl(t,e),r=(e.flags&128)!==0,u||r?(u=e.stateNode,n=r&&typeof n.getDerivedStateFromError!="function"?null:u.render(),e.flags|=1,t!==null&&r?(e.child=fi(e,t.child,null,o),e.child=fi(e,null,n,o)):ee(t,e,n,o),e.memoizedState=u.state,t=e.child):t=un(t,e,o),t}function Bh(t,e,n,r){return ri(),e.flags|=256,ee(t,e,n,r),e.child}var Zo={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Qo(t){return{baseLanes:t,cachePool:Ed()}}function Ko(t,e,n){return t=t!==null?t.childLanes&~n:0,e&&(t|=Me),t}function kh(t,e,n){var r=e.pendingProps,o=!1,u=(e.flags&128)!==0,h;if((h=u)||(h=t!==null&&t.memoizedState===null?!1:(Ut.current&2)!==0),h&&(o=!0,e.flags&=-129),h=(e.flags&32)!==0,e.flags&=-33,t===null){if(vt){if(o?Dn(e):Rn(),(t=Dt)?(t=Qp(t,Ve),t=t!==null&&t.data!=="&"?t:null,t!==null&&(e.memoizedState={dehydrated:t,treeContext:Tn!==null?{id:Qe,overflow:Ke}:null,retryLane:536870912,hydrationErrors:null},n=vd(t),n.return=e,e.child=n,$t=e,Dt=null)):t=null,t===null)throw Mn(e);return Cu(t)?e.lanes=32:e.lanes=536870912,null}var y=r.children;return r=r.fallback,o?(Rn(),o=e.mode,y=Sl({mode:"hidden",children:y},o),r=ai(r,o,n,null),y.return=e,r.return=e,y.sibling=r,e.child=y,r=e.child,r.memoizedState=Qo(n),r.childLanes=Ko(t,h,n),e.memoizedState=Zo,Za(null,r)):(Dn(e),Io(e,y))}var S=t.memoizedState;if(S!==null&&(y=S.dehydrated,y!==null)){if(u)e.flags&256?(Dn(e),e.flags&=-257,e=Po(t,e,n)):e.memoizedState!==null?(Rn(),e.child=t.child,e.flags|=128,e=null):(Rn(),y=r.fallback,o=e.mode,r=Sl({mode:"visible",children:r.children},o),y=ai(y,o,n,null),y.flags|=2,r.return=e,y.return=e,r.sibling=y,e.child=r,fi(e,t.child,null,n),r=e.child,r.memoizedState=Qo(n),r.childLanes=Ko(t,h,n),e.memoizedState=Zo,e=Za(null,r));else if(Dn(e),Cu(y)){if(h=y.nextSibling&&y.nextSibling.dataset,h)var N=h.dgst;h=N,r=Error(s(419)),r.stack="",r.digest=h,Oa({value:r,source:null,stack:null}),e=Po(t,e,n)}else if(Xt||Ui(t,e,n,!1),h=(n&t.childLanes)!==0,Xt||h){if(h=Ct,h!==null&&(r=Af(h,n),r!==0&&r!==S.retryLane))throw S.retryLane=r,ii(t,r),ge(h,t,r),Yo;Nu(y)||Dl(),e=Po(t,e,n)}else Nu(y)?(e.flags|=192,e.child=t.child,e=null):(t=S.treeContext,Dt=Le(y.nextSibling),$t=e,vt=!0,An=null,Ve=!1,t!==null&&bd(e,t),e=Io(e,r.children),e.flags|=4096);return e}return o?(Rn(),y=r.fallback,o=e.mode,S=t.child,N=S.sibling,r=nn(S,{mode:"hidden",children:r.children}),r.subtreeFlags=S.subtreeFlags&65011712,N!==null?y=nn(N,y):(y=ai(y,o,n,null),y.flags|=2),y.return=e,r.return=e,r.sibling=y,e.child=r,Za(null,r),r=e.child,y=t.child.memoizedState,y===null?y=Qo(n):(o=y.cachePool,o!==null?(S=Gt._currentValue,o=o.parent!==S?{parent:S,pool:S}:o):o=Ed(),y={baseLanes:y.baseLanes|n,cachePool:o}),r.memoizedState=y,r.childLanes=Ko(t,h,n),e.memoizedState=Zo,Za(t.child,r)):(Dn(e),n=t.child,t=n.sibling,n=nn(n,{mode:"visible",children:r.children}),n.return=e,n.sibling=null,t!==null&&(h=e.deletions,h===null?(e.deletions=[t],e.flags|=16):h.push(t)),e.child=n,e.memoizedState=null,n)}function Io(t,e){return e=Sl({mode:"visible",children:e},t.mode),e.return=t,t.child=e}function Sl(t,e){return t=Se(22,t,null,e),t.lanes=0,t}function Po(t,e,n){return fi(e,t.child,null,n),t=Io(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function Uh(t,e,n){t.lanes|=e;var r=t.alternate;r!==null&&(r.lanes|=e),uo(t.return,e,n)}function Jo(t,e,n,r,o,u){var h=t.memoizedState;h===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:o,treeForkCount:u}:(h.isBackwards=e,h.rendering=null,h.renderingStartTime=0,h.last=r,h.tail=n,h.tailMode=o,h.treeForkCount=u)}function qh(t,e,n){var r=e.pendingProps,o=r.revealOrder,u=r.tail;r=r.children;var h=Ut.current,y=(h&2)!==0;if(y?(h=h&1|2,e.flags|=128):h&=1,K(Ut,h),ee(t,e,r,n),r=vt?za:0,!y&&t!==null&&(t.flags&128)!==0)t:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&Uh(t,n,e);else if(t.tag===19)Uh(t,n,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break t;for(;t.sibling===null;){if(t.return===null||t.return===e)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(o){case"forwards":for(n=e.child,o=null;n!==null;)t=n.alternate,t!==null&&ul(t)===null&&(o=n),n=n.sibling;n=o,n===null?(o=e.child,e.child=null):(o=n.sibling,n.sibling=null),Jo(e,!1,o,n,u,r);break;case"backwards":case"unstable_legacy-backwards":for(n=null,o=e.child,e.child=null;o!==null;){if(t=o.alternate,t!==null&&ul(t)===null){e.child=o;break}t=o.sibling,o.sibling=n,n=o,o=t}Jo(e,!0,n,null,u,r);break;case"together":Jo(e,!1,null,null,void 0,r);break;default:e.memoizedState=null}return e.child}function un(t,e,n){if(t!==null&&(e.dependencies=t.dependencies),Vn|=e.lanes,(n&e.childLanes)===0)if(t!==null){if(Ui(t,e,n,!1),(n&e.childLanes)===0)return null}else return null;if(t!==null&&e.child!==t.child)throw Error(s(153));if(e.child!==null){for(t=e.child,n=nn(t,t.pendingProps),e.child=n,n.return=e;t.sibling!==null;)t=t.sibling,n=n.sibling=nn(t,t.pendingProps),n.return=e;n.sibling=null}return e.child}function Fo(t,e){return(t.lanes&e)!==0?!0:(t=t.dependencies,!!(t!==null&&el(t)))}function h1(t,e,n){switch(e.tag){case 3:Ft(e,e.stateNode.containerInfo),En(e,Gt,t.memoizedState.cache),ri();break;case 27:case 5:va(e);break;case 4:Ft(e,e.stateNode.containerInfo);break;case 10:En(e,e.type,e.memoizedProps.value);break;case 31:if(e.memoizedState!==null)return e.flags|=128,jo(e),null;break;case 13:var r=e.memoizedState;if(r!==null)return r.dehydrated!==null?(Dn(e),e.flags|=128,null):(n&e.child.childLanes)!==0?kh(t,e,n):(Dn(e),t=un(t,e,n),t!==null?t.sibling:null);Dn(e);break;case 19:var o=(t.flags&128)!==0;if(r=(n&e.childLanes)!==0,r||(Ui(t,e,n,!1),r=(n&e.childLanes)!==0),o){if(r)return qh(t,e,n);e.flags|=128}if(o=e.memoizedState,o!==null&&(o.rendering=null,o.tail=null,o.lastEffect=null),K(Ut,Ut.current),r)break;return null;case 22:return e.lanes=0,zh(t,e,n,e.pendingProps);case 24:En(e,Gt,t.memoizedState.cache)}return un(t,e,n)}function Hh(t,e,n){if(t!==null)if(t.memoizedProps!==e.pendingProps)Xt=!0;else{if(!Fo(t,n)&&(e.flags&128)===0)return Xt=!1,h1(t,e,n);Xt=(t.flags&131072)!==0}else Xt=!1,vt&&(e.flags&1048576)!==0&&xd(e,za,e.index);switch(e.lanes=0,e.tag){case 16:t:{var r=e.pendingProps;if(t=ui(e.elementType),e.type=t,typeof t=="function")eo(t)?(r=hi(t,r),e.tag=1,e=Lh(null,e,t,r,n)):(e.tag=0,e=Xo(null,e,t,r,n));else{if(t!=null){var o=t.$$typeof;if(o===P){e.tag=11,e=Ch(null,e,t,r,n);break t}else if(o===Z){e.tag=14,e=Dh(null,e,t,r,n);break t}}throw e=Ht(t)||t,Error(s(306,e,""))}}return e;case 0:return Xo(t,e,e.type,e.pendingProps,n);case 1:return r=e.type,o=hi(r,e.pendingProps),Lh(t,e,r,o,n);case 3:t:{if(Ft(e,e.stateNode.containerInfo),t===null)throw Error(s(387));r=e.pendingProps;var u=e.memoizedState;o=u.element,vo(t,e),qa(e,r,null,n);var h=e.memoizedState;if(r=h.cache,En(e,Gt,r),r!==u.cache&&co(e,[Gt],n,!0),Ua(),r=h.element,u.isDehydrated)if(u={element:r,isDehydrated:!1,cache:h.cache},e.updateQueue.baseState=u,e.memoizedState=u,e.flags&256){e=Bh(t,e,r,n);break t}else if(r!==o){o=Re(Error(s(424)),e),Oa(o),e=Bh(t,e,r,n);break t}else for(t=e.stateNode.containerInfo,t.nodeType===9?t=t.body:t=t.nodeName==="HTML"?t.ownerDocument.body:t,Dt=Le(t.firstChild),$t=e,vt=!0,An=null,Ve=!0,n=zd(e,null,r,n),e.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(ri(),r===o){e=un(t,e,n);break t}ee(t,e,r,n)}e=e.child}return e;case 26:return bl(t,e),t===null?(n=Wp(e.type,null,e.pendingProps,null))?e.memoizedState=n:vt||(n=e.type,t=e.pendingProps,r=Bl(ot.current).createElement(n),r[Wt]=e,r[ce]=t,ne(r,n,t),Pt(r),e.stateNode=r):e.memoizedState=Wp(e.type,t.memoizedProps,e.pendingProps,t.memoizedState),null;case 27:return va(e),t===null&&vt&&(r=e.stateNode=Pp(e.type,e.pendingProps,ot.current),$t=e,Ve=!0,o=Dt,Un(e.type)?(Du=o,Dt=Le(r.firstChild)):Dt=o),ee(t,e,e.pendingProps.children,n),bl(t,e),t===null&&(e.flags|=4194304),e.child;case 5:return t===null&&vt&&((o=r=Dt)&&(r=Y1(r,e.type,e.pendingProps,Ve),r!==null?(e.stateNode=r,$t=e,Dt=Le(r.firstChild),Ve=!1,o=!0):o=!1),o||Mn(e)),va(e),o=e.type,u=e.pendingProps,h=t!==null?t.memoizedProps:null,r=u.children,Mu(o,u)?r=null:h!==null&&Mu(o,h)&&(e.flags|=32),e.memoizedState!==null&&(o=Ao(t,e,a1,null,null,n),lr._currentValue=o),bl(t,e),ee(t,e,r,n),e.child;case 6:return t===null&&vt&&((t=n=Dt)&&(n=X1(n,e.pendingProps,Ve),n!==null?(e.stateNode=n,$t=e,Dt=null,t=!0):t=!1),t||Mn(e)),null;case 13:return kh(t,e,n);case 4:return Ft(e,e.stateNode.containerInfo),r=e.pendingProps,t===null?e.child=fi(e,null,r,n):ee(t,e,r,n),e.child;case 11:return Ch(t,e,e.type,e.pendingProps,n);case 7:return ee(t,e,e.pendingProps,n),e.child;case 8:return ee(t,e,e.pendingProps.children,n),e.child;case 12:return ee(t,e,e.pendingProps.children,n),e.child;case 10:return r=e.pendingProps,En(e,e.type,r.value),ee(t,e,r.children,n),e.child;case 9:return o=e.type._context,r=e.pendingProps.children,si(e),o=te(o),r=r(o),e.flags|=1,ee(t,e,r,n),e.child;case 14:return Dh(t,e,e.type,e.pendingProps,n);case 15:return Rh(t,e,e.type,e.pendingProps,n);case 19:return qh(t,e,n);case 31:return d1(t,e,n);case 22:return zh(t,e,n,e.pendingProps);case 24:return si(e),r=te(Gt),t===null?(o=po(),o===null&&(o=Ct,u=fo(),o.pooledCache=u,u.refCount++,u!==null&&(o.pooledCacheLanes|=n),o=u),e.memoizedState={parent:r,cache:o},go(e),En(e,Gt,o)):((t.lanes&n)!==0&&(vo(t,e),qa(e,null,null,n),Ua()),o=t.memoizedState,u=e.memoizedState,o.parent!==r?(o={parent:r,cache:r},e.memoizedState=o,e.lanes===0&&(e.memoizedState=e.updateQueue.baseState=o),En(e,Gt,r)):(r=u.cache,En(e,Gt,r),r!==o.cache&&co(e,[Gt],n,!0))),ee(t,e,e.pendingProps.children,n),e.child;case 29:throw e.pendingProps}throw Error(s(156,e.tag))}function cn(t){t.flags|=4}function Wo(t,e,n,r,o){if((e=(t.mode&32)!==0)&&(e=!1),e){if(t.flags|=16777216,(o&335544128)===o)if(t.stateNode.complete)t.flags|=8192;else if(pp())t.flags|=8192;else throw ci=rl,mo}else t.flags&=-16777217}function Gh(t,e){if(e.type!=="stylesheet"||(e.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!im(e))if(pp())t.flags|=8192;else throw ci=rl,mo}function jl(t,e){e!==null&&(t.flags|=4),t.flags&16384&&(e=t.tag!==22?Sf():536870912,t.lanes|=e,Fi|=e)}function Qa(t,e){if(!vt)switch(t.tailMode){case"hidden":e=t.tail;for(var n=null;e!==null;)e.alternate!==null&&(n=e),e=e.sibling;n===null?t.tail=null:n.sibling=null;break;case"collapsed":n=t.tail;for(var r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:r.sibling=null}}function Rt(t){var e=t.alternate!==null&&t.alternate.child===t.child,n=0,r=0;if(e)for(var o=t.child;o!==null;)n|=o.lanes|o.childLanes,r|=o.subtreeFlags&65011712,r|=o.flags&65011712,o.return=t,o=o.sibling;else for(o=t.child;o!==null;)n|=o.lanes|o.childLanes,r|=o.subtreeFlags,r|=o.flags,o.return=t,o=o.sibling;return t.subtreeFlags|=r,t.childLanes=n,e}function p1(t,e,n){var r=e.pendingProps;switch(ro(e),e.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Rt(e),null;case 1:return Rt(e),null;case 3:return n=e.stateNode,r=null,t!==null&&(r=t.memoizedState.cache),e.memoizedState.cache!==r&&(e.flags|=2048),ln(Gt),kt(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(t===null||t.child===null)&&(ki(e)?cn(e):t===null||t.memoizedState.isDehydrated&&(e.flags&256)===0||(e.flags|=1024,so())),Rt(e),null;case 26:var o=e.type,u=e.memoizedState;return t===null?(cn(e),u!==null?(Rt(e),Gh(e,u)):(Rt(e),Wo(e,o,null,r,n))):u?u!==t.memoizedState?(cn(e),Rt(e),Gh(e,u)):(Rt(e),e.flags&=-16777217):(t=t.memoizedProps,t!==r&&cn(e),Rt(e),Wo(e,o,t,r,n)),null;case 27:if(Or(e),n=ot.current,o=e.type,t!==null&&e.stateNode!=null)t.memoizedProps!==r&&cn(e);else{if(!r){if(e.stateNode===null)throw Error(s(166));return Rt(e),null}t=I.current,ki(e)?Sd(e):(t=Pp(o,r,n),e.stateNode=t,cn(e))}return Rt(e),null;case 5:if(Or(e),o=e.type,t!==null&&e.stateNode!=null)t.memoizedProps!==r&&cn(e);else{if(!r){if(e.stateNode===null)throw Error(s(166));return Rt(e),null}if(u=I.current,ki(e))Sd(e);else{var h=Bl(ot.current);switch(u){case 1:u=h.createElementNS("http://www.w3.org/2000/svg",o);break;case 2:u=h.createElementNS("http://www.w3.org/1998/Math/MathML",o);break;default:switch(o){case"svg":u=h.createElementNS("http://www.w3.org/2000/svg",o);break;case"math":u=h.createElementNS("http://www.w3.org/1998/Math/MathML",o);break;case"script":u=h.createElement("div"),u.innerHTML="<script><\/script>",u=u.removeChild(u.firstChild);break;case"select":u=typeof r.is=="string"?h.createElement("select",{is:r.is}):h.createElement("select"),r.multiple?u.multiple=!0:r.size&&(u.size=r.size);break;default:u=typeof r.is=="string"?h.createElement(o,{is:r.is}):h.createElement(o)}}u[Wt]=e,u[ce]=r;t:for(h=e.child;h!==null;){if(h.tag===5||h.tag===6)u.appendChild(h.stateNode);else if(h.tag!==4&&h.tag!==27&&h.child!==null){h.child.return=h,h=h.child;continue}if(h===e)break t;for(;h.sibling===null;){if(h.return===null||h.return===e)break t;h=h.return}h.sibling.return=h.return,h=h.sibling}e.stateNode=u;t:switch(ne(u,o,r),o){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break t;case"img":r=!0;break t;default:r=!1}r&&cn(e)}}return Rt(e),Wo(e,e.type,t===null?null:t.memoizedProps,e.pendingProps,n),null;case 6:if(t&&e.stateNode!=null)t.memoizedProps!==r&&cn(e);else{if(typeof r!="string"&&e.stateNode===null)throw Error(s(166));if(t=ot.current,ki(e)){if(t=e.stateNode,n=e.memoizedProps,r=null,o=$t,o!==null)switch(o.tag){case 27:case 5:r=o.memoizedProps}t[Wt]=e,t=!!(t.nodeValue===n||r!==null&&r.suppressHydrationWarning===!0||kp(t.nodeValue,n)),t||Mn(e,!0)}else t=Bl(t).createTextNode(r),t[Wt]=e,e.stateNode=t}return Rt(e),null;case 31:if(n=e.memoizedState,t===null||t.memoizedState!==null){if(r=ki(e),n!==null){if(t===null){if(!r)throw Error(s(318));if(t=e.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(557));t[Wt]=e}else ri(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;Rt(e),t=!1}else n=so(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=n),t=!0;if(!t)return e.flags&256?(Te(e),e):(Te(e),null);if((e.flags&128)!==0)throw Error(s(558))}return Rt(e),null;case 13:if(r=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(o=ki(e),r!==null&&r.dehydrated!==null){if(t===null){if(!o)throw Error(s(318));if(o=e.memoizedState,o=o!==null?o.dehydrated:null,!o)throw Error(s(317));o[Wt]=e}else ri(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;Rt(e),o=!1}else o=so(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=o),o=!0;if(!o)return e.flags&256?(Te(e),e):(Te(e),null)}return Te(e),(e.flags&128)!==0?(e.lanes=n,e):(n=r!==null,t=t!==null&&t.memoizedState!==null,n&&(r=e.child,o=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(o=r.alternate.memoizedState.cachePool.pool),u=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(u=r.memoizedState.cachePool.pool),u!==o&&(r.flags|=2048)),n!==t&&n&&(e.child.flags|=8192),jl(e,e.updateQueue),Rt(e),null);case 4:return kt(),t===null&&bu(e.stateNode.containerInfo),Rt(e),null;case 10:return ln(e.type),Rt(e),null;case 19:if(V(Ut),r=e.memoizedState,r===null)return Rt(e),null;if(o=(e.flags&128)!==0,u=r.rendering,u===null)if(o)Qa(r,!1);else{if(Lt!==0||t!==null&&(t.flags&128)!==0)for(t=e.child;t!==null;){if(u=ul(t),u!==null){for(e.flags|=128,Qa(r,!1),t=u.updateQueue,e.updateQueue=t,jl(e,t),e.subtreeFlags=0,t=n,n=e.child;n!==null;)gd(n,t),n=n.sibling;return K(Ut,Ut.current&1|2),vt&&an(e,r.treeForkCount),e.child}t=t.sibling}r.tail!==null&&ve()>wl&&(e.flags|=128,o=!0,Qa(r,!1),e.lanes=4194304)}else{if(!o)if(t=ul(u),t!==null){if(e.flags|=128,o=!0,t=t.updateQueue,e.updateQueue=t,jl(e,t),Qa(r,!0),r.tail===null&&r.tailMode==="hidden"&&!u.alternate&&!vt)return Rt(e),null}else 2*ve()-r.renderingStartTime>wl&&n!==536870912&&(e.flags|=128,o=!0,Qa(r,!1),e.lanes=4194304);r.isBackwards?(u.sibling=e.child,e.child=u):(t=r.last,t!==null?t.sibling=u:e.child=u,r.last=u)}return r.tail!==null?(t=r.tail,r.rendering=t,r.tail=t.sibling,r.renderingStartTime=ve(),t.sibling=null,n=Ut.current,K(Ut,o?n&1|2:n&1),vt&&an(e,r.treeForkCount),t):(Rt(e),null);case 22:case 23:return Te(e),So(),r=e.memoizedState!==null,t!==null?t.memoizedState!==null!==r&&(e.flags|=8192):r&&(e.flags|=8192),r?(n&536870912)!==0&&(e.flags&128)===0&&(Rt(e),e.subtreeFlags&6&&(e.flags|=8192)):Rt(e),n=e.updateQueue,n!==null&&jl(e,n.retryQueue),n=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(n=t.memoizedState.cachePool.pool),r=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(r=e.memoizedState.cachePool.pool),r!==n&&(e.flags|=2048),t!==null&&V(oi),null;case 24:return n=null,t!==null&&(n=t.memoizedState.cache),e.memoizedState.cache!==n&&(e.flags|=2048),ln(Gt),Rt(e),null;case 25:return null;case 30:return null}throw Error(s(156,e.tag))}function m1(t,e){switch(ro(e),e.tag){case 1:return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return ln(Gt),kt(),t=e.flags,(t&65536)!==0&&(t&128)===0?(e.flags=t&-65537|128,e):null;case 26:case 27:case 5:return Or(e),null;case 31:if(e.memoizedState!==null){if(Te(e),e.alternate===null)throw Error(s(340));ri()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 13:if(Te(e),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(s(340));ri()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return V(Ut),null;case 4:return kt(),null;case 10:return ln(e.type),null;case 22:case 23:return Te(e),So(),t!==null&&V(oi),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 24:return ln(Gt),null;case 25:return null;default:return null}}function Yh(t,e){switch(ro(e),e.tag){case 3:ln(Gt),kt();break;case 26:case 27:case 5:Or(e);break;case 4:kt();break;case 31:e.memoizedState!==null&&Te(e);break;case 13:Te(e);break;case 19:V(Ut);break;case 10:ln(e.type);break;case 22:case 23:Te(e),So(),t!==null&&V(oi);break;case 24:ln(Gt)}}function Ka(t,e){try{var n=e.updateQueue,r=n!==null?n.lastEffect:null;if(r!==null){var o=r.next;n=o;do{if((n.tag&t)===t){r=void 0;var u=n.create,h=n.inst;r=u(),h.destroy=r}n=n.next}while(n!==o)}}catch(y){Mt(e,e.return,y)}}function zn(t,e,n){try{var r=e.updateQueue,o=r!==null?r.lastEffect:null;if(o!==null){var u=o.next;r=u;do{if((r.tag&t)===t){var h=r.inst,y=h.destroy;if(y!==void 0){h.destroy=void 0,o=e;var S=n,N=y;try{N()}catch(_){Mt(o,S,_)}}}r=r.next}while(r!==u)}}catch(_){Mt(e,e.return,_)}}function Xh(t){var e=t.updateQueue;if(e!==null){var n=t.stateNode;try{Vd(e,n)}catch(r){Mt(t,t.return,r)}}}function Zh(t,e,n){n.props=hi(t.type,t.memoizedProps),n.state=t.memoizedState;try{n.componentWillUnmount()}catch(r){Mt(t,e,r)}}function Ia(t,e){try{var n=t.ref;if(n!==null){switch(t.tag){case 26:case 27:case 5:var r=t.stateNode;break;case 30:r=t.stateNode;break;default:r=t.stateNode}typeof n=="function"?t.refCleanup=n(r):n.current=r}}catch(o){Mt(t,e,o)}}function Ie(t,e){var n=t.ref,r=t.refCleanup;if(n!==null)if(typeof r=="function")try{r()}catch(o){Mt(t,e,o)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof n=="function")try{n(null)}catch(o){Mt(t,e,o)}else n.current=null}function Qh(t){var e=t.type,n=t.memoizedProps,r=t.stateNode;try{t:switch(e){case"button":case"input":case"select":case"textarea":n.autoFocus&&r.focus();break t;case"img":n.src?r.src=n.src:n.srcSet&&(r.srcset=n.srcSet)}}catch(o){Mt(t,t.return,o)}}function $o(t,e,n){try{var r=t.stateNode;B1(r,t.type,n,e),r[ce]=e}catch(o){Mt(t,t.return,o)}}function Kh(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&Un(t.type)||t.tag===4}function tu(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||Kh(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&Un(t.type)||t.flags&2||t.child===null||t.tag===4)continue t;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function eu(t,e,n){var r=t.tag;if(r===5||r===6)t=t.stateNode,e?(n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n).insertBefore(t,e):(e=n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n,e.appendChild(t),n=n._reactRootContainer,n!=null||e.onclick!==null||(e.onclick=tn));else if(r!==4&&(r===27&&Un(t.type)&&(n=t.stateNode,e=null),t=t.child,t!==null))for(eu(t,e,n),t=t.sibling;t!==null;)eu(t,e,n),t=t.sibling}function Tl(t,e,n){var r=t.tag;if(r===5||r===6)t=t.stateNode,e?n.insertBefore(t,e):n.appendChild(t);else if(r!==4&&(r===27&&Un(t.type)&&(n=t.stateNode),t=t.child,t!==null))for(Tl(t,e,n),t=t.sibling;t!==null;)Tl(t,e,n),t=t.sibling}function Ih(t){var e=t.stateNode,n=t.memoizedProps;try{for(var r=t.type,o=e.attributes;o.length;)e.removeAttributeNode(o[0]);ne(e,r,n),e[Wt]=t,e[ce]=n}catch(u){Mt(t,t.return,u)}}var fn=!1,Zt=!1,nu=!1,Ph=typeof WeakSet=="function"?WeakSet:Set,Jt=null;function g1(t,e){if(t=t.containerInfo,Tu=Xl,t=sd(t),Is(t)){if("selectionStart"in t)var n={start:t.selectionStart,end:t.selectionEnd};else t:{n=(n=t.ownerDocument)&&n.defaultView||window;var r=n.getSelection&&n.getSelection();if(r&&r.rangeCount!==0){n=r.anchorNode;var o=r.anchorOffset,u=r.focusNode;r=r.focusOffset;try{n.nodeType,u.nodeType}catch{n=null;break t}var h=0,y=-1,S=-1,N=0,_=0,k=t,D=null;e:for(;;){for(var z;k!==n||o!==0&&k.nodeType!==3||(y=h+o),k!==u||r!==0&&k.nodeType!==3||(S=h+r),k.nodeType===3&&(h+=k.nodeValue.length),(z=k.firstChild)!==null;)D=k,k=z;for(;;){if(k===t)break e;if(D===n&&++N===o&&(y=h),D===u&&++_===r&&(S=h),(z=k.nextSibling)!==null)break;k=D,D=k.parentNode}k=z}n=y===-1||S===-1?null:{start:y,end:S}}else n=null}n=n||{start:0,end:0}}else n=null;for(Au={focusedElem:t,selectionRange:n},Xl=!1,Jt=e;Jt!==null;)if(e=Jt,t=e.child,(e.subtreeFlags&1028)!==0&&t!==null)t.return=e,Jt=t;else for(;Jt!==null;){switch(e=Jt,u=e.alternate,t=e.flags,e.tag){case 0:if((t&4)!==0&&(t=e.updateQueue,t=t!==null?t.events:null,t!==null))for(n=0;n<t.length;n++)o=t[n],o.ref.impl=o.nextImpl;break;case 11:case 15:break;case 1:if((t&1024)!==0&&u!==null){t=void 0,n=e,o=u.memoizedProps,u=u.memoizedState,r=n.stateNode;try{var tt=hi(n.type,o);t=r.getSnapshotBeforeUpdate(tt,u),r.__reactInternalSnapshotBeforeUpdate=t}catch(st){Mt(n,n.return,st)}}break;case 3:if((t&1024)!==0){if(t=e.stateNode.containerInfo,n=t.nodeType,n===9)wu(t);else if(n===1)switch(t.nodeName){case"HEAD":case"HTML":case"BODY":wu(t);break;default:t.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((t&1024)!==0)throw Error(s(163))}if(t=e.sibling,t!==null){t.return=e.return,Jt=t;break}Jt=e.return}}function Jh(t,e,n){var r=n.flags;switch(n.tag){case 0:case 11:case 15:hn(t,n),r&4&&Ka(5,n);break;case 1:if(hn(t,n),r&4)if(t=n.stateNode,e===null)try{t.componentDidMount()}catch(h){Mt(n,n.return,h)}else{var o=hi(n.type,e.memoizedProps);e=e.memoizedState;try{t.componentDidUpdate(o,e,t.__reactInternalSnapshotBeforeUpdate)}catch(h){Mt(n,n.return,h)}}r&64&&Xh(n),r&512&&Ia(n,n.return);break;case 3:if(hn(t,n),r&64&&(t=n.updateQueue,t!==null)){if(e=null,n.child!==null)switch(n.child.tag){case 27:case 5:e=n.child.stateNode;break;case 1:e=n.child.stateNode}try{Vd(t,e)}catch(h){Mt(n,n.return,h)}}break;case 27:e===null&&r&4&&Ih(n);case 26:case 5:hn(t,n),e===null&&r&4&&Qh(n),r&512&&Ia(n,n.return);break;case 12:hn(t,n);break;case 31:hn(t,n),r&4&&$h(t,n);break;case 13:hn(t,n),r&4&&tp(t,n),r&64&&(t=n.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(n=M1.bind(null,n),Z1(t,n))));break;case 22:if(r=n.memoizedState!==null||fn,!r){e=e!==null&&e.memoizedState!==null||Zt,o=fn;var u=Zt;fn=r,(Zt=e)&&!u?pn(t,n,(n.subtreeFlags&8772)!==0):hn(t,n),fn=o,Zt=u}break;case 30:break;default:hn(t,n)}}function Fh(t){var e=t.alternate;e!==null&&(t.alternate=null,Fh(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&Rs(e)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var Ot=null,de=!1;function dn(t,e,n){for(n=n.child;n!==null;)Wh(t,e,n),n=n.sibling}function Wh(t,e,n){if(ye&&typeof ye.onCommitFiberUnmount=="function")try{ye.onCommitFiberUnmount(ya,n)}catch{}switch(n.tag){case 26:Zt||Ie(n,e),dn(t,e,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:Zt||Ie(n,e);var r=Ot,o=de;Un(n.type)&&(Ot=n.stateNode,de=!1),dn(t,e,n),ir(n.stateNode),Ot=r,de=o;break;case 5:Zt||Ie(n,e);case 6:if(r=Ot,o=de,Ot=null,dn(t,e,n),Ot=r,de=o,Ot!==null)if(de)try{(Ot.nodeType===9?Ot.body:Ot.nodeName==="HTML"?Ot.ownerDocument.body:Ot).removeChild(n.stateNode)}catch(u){Mt(n,e,u)}else try{Ot.removeChild(n.stateNode)}catch(u){Mt(n,e,u)}break;case 18:Ot!==null&&(de?(t=Ot,Xp(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,n.stateNode),ra(t)):Xp(Ot,n.stateNode));break;case 4:r=Ot,o=de,Ot=n.stateNode.containerInfo,de=!0,dn(t,e,n),Ot=r,de=o;break;case 0:case 11:case 14:case 15:zn(2,n,e),Zt||zn(4,n,e),dn(t,e,n);break;case 1:Zt||(Ie(n,e),r=n.stateNode,typeof r.componentWillUnmount=="function"&&Zh(n,e,r)),dn(t,e,n);break;case 21:dn(t,e,n);break;case 22:Zt=(r=Zt)||n.memoizedState!==null,dn(t,e,n),Zt=r;break;default:dn(t,e,n)}}function $h(t,e){if(e.memoizedState===null&&(t=e.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{ra(t)}catch(n){Mt(e,e.return,n)}}}function tp(t,e){if(e.memoizedState===null&&(t=e.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{ra(t)}catch(n){Mt(e,e.return,n)}}function v1(t){switch(t.tag){case 31:case 13:case 19:var e=t.stateNode;return e===null&&(e=t.stateNode=new Ph),e;case 22:return t=t.stateNode,e=t._retryCache,e===null&&(e=t._retryCache=new Ph),e;default:throw Error(s(435,t.tag))}}function Al(t,e){var n=v1(t);e.forEach(function(r){if(!n.has(r)){n.add(r);var o=E1.bind(null,t,r);r.then(o,o)}})}function he(t,e){var n=e.deletions;if(n!==null)for(var r=0;r<n.length;r++){var o=n[r],u=t,h=e,y=h;t:for(;y!==null;){switch(y.tag){case 27:if(Un(y.type)){Ot=y.stateNode,de=!1;break t}break;case 5:Ot=y.stateNode,de=!1;break t;case 3:case 4:Ot=y.stateNode.containerInfo,de=!0;break t}y=y.return}if(Ot===null)throw Error(s(160));Wh(u,h,o),Ot=null,de=!1,u=o.alternate,u!==null&&(u.return=null),o.return=null}if(e.subtreeFlags&13886)for(e=e.child;e!==null;)ep(e,t),e=e.sibling}var Ge=null;function ep(t,e){var n=t.alternate,r=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:he(e,t),pe(t),r&4&&(zn(3,t,t.return),Ka(3,t),zn(5,t,t.return));break;case 1:he(e,t),pe(t),r&512&&(Zt||n===null||Ie(n,n.return)),r&64&&fn&&(t=t.updateQueue,t!==null&&(r=t.callbacks,r!==null&&(n=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=n===null?r:n.concat(r))));break;case 26:var o=Ge;if(he(e,t),pe(t),r&512&&(Zt||n===null||Ie(n,n.return)),r&4){var u=n!==null?n.memoizedState:null;if(r=t.memoizedState,n===null)if(r===null)if(t.stateNode===null){t:{r=t.type,n=t.memoizedProps,o=o.ownerDocument||o;e:switch(r){case"title":u=o.getElementsByTagName("title")[0],(!u||u[Sa]||u[Wt]||u.namespaceURI==="http://www.w3.org/2000/svg"||u.hasAttribute("itemprop"))&&(u=o.createElement(r),o.head.insertBefore(u,o.querySelector("head > title"))),ne(u,r,n),u[Wt]=t,Pt(u),r=u;break t;case"link":var h=em("link","href",o).get(r+(n.href||""));if(h){for(var y=0;y<h.length;y++)if(u=h[y],u.getAttribute("href")===(n.href==null||n.href===""?null:n.href)&&u.getAttribute("rel")===(n.rel==null?null:n.rel)&&u.getAttribute("title")===(n.title==null?null:n.title)&&u.getAttribute("crossorigin")===(n.crossOrigin==null?null:n.crossOrigin)){h.splice(y,1);break e}}u=o.createElement(r),ne(u,r,n),o.head.appendChild(u);break;case"meta":if(h=em("meta","content",o).get(r+(n.content||""))){for(y=0;y<h.length;y++)if(u=h[y],u.getAttribute("content")===(n.content==null?null:""+n.content)&&u.getAttribute("name")===(n.name==null?null:n.name)&&u.getAttribute("property")===(n.property==null?null:n.property)&&u.getAttribute("http-equiv")===(n.httpEquiv==null?null:n.httpEquiv)&&u.getAttribute("charset")===(n.charSet==null?null:n.charSet)){h.splice(y,1);break e}}u=o.createElement(r),ne(u,r,n),o.head.appendChild(u);break;default:throw Error(s(468,r))}u[Wt]=t,Pt(u),r=u}t.stateNode=r}else nm(o,t.type,t.stateNode);else t.stateNode=tm(o,r,t.memoizedProps);else u!==r?(u===null?n.stateNode!==null&&(n=n.stateNode,n.parentNode.removeChild(n)):u.count--,r===null?nm(o,t.type,t.stateNode):tm(o,r,t.memoizedProps)):r===null&&t.stateNode!==null&&$o(t,t.memoizedProps,n.memoizedProps)}break;case 27:he(e,t),pe(t),r&512&&(Zt||n===null||Ie(n,n.return)),n!==null&&r&4&&$o(t,t.memoizedProps,n.memoizedProps);break;case 5:if(he(e,t),pe(t),r&512&&(Zt||n===null||Ie(n,n.return)),t.flags&32){o=t.stateNode;try{Ni(o,"")}catch(tt){Mt(t,t.return,tt)}}r&4&&t.stateNode!=null&&(o=t.memoizedProps,$o(t,o,n!==null?n.memoizedProps:o)),r&1024&&(nu=!0);break;case 6:if(he(e,t),pe(t),r&4){if(t.stateNode===null)throw Error(s(162));r=t.memoizedProps,n=t.stateNode;try{n.nodeValue=r}catch(tt){Mt(t,t.return,tt)}}break;case 3:if(ql=null,o=Ge,Ge=kl(e.containerInfo),he(e,t),Ge=o,pe(t),r&4&&n!==null&&n.memoizedState.isDehydrated)try{ra(e.containerInfo)}catch(tt){Mt(t,t.return,tt)}nu&&(nu=!1,np(t));break;case 4:r=Ge,Ge=kl(t.stateNode.containerInfo),he(e,t),pe(t),Ge=r;break;case 12:he(e,t),pe(t);break;case 31:he(e,t),pe(t),r&4&&(r=t.updateQueue,r!==null&&(t.updateQueue=null,Al(t,r)));break;case 13:he(e,t),pe(t),t.child.flags&8192&&t.memoizedState!==null!=(n!==null&&n.memoizedState!==null)&&(El=ve()),r&4&&(r=t.updateQueue,r!==null&&(t.updateQueue=null,Al(t,r)));break;case 22:o=t.memoizedState!==null;var S=n!==null&&n.memoizedState!==null,N=fn,_=Zt;if(fn=N||o,Zt=_||S,he(e,t),Zt=_,fn=N,pe(t),r&8192)t:for(e=t.stateNode,e._visibility=o?e._visibility&-2:e._visibility|1,o&&(n===null||S||fn||Zt||pi(t)),n=null,e=t;;){if(e.tag===5||e.tag===26){if(n===null){S=n=e;try{if(u=S.stateNode,o)h=u.style,typeof h.setProperty=="function"?h.setProperty("display","none","important"):h.display="none";else{y=S.stateNode;var k=S.memoizedProps.style,D=k!=null&&k.hasOwnProperty("display")?k.display:null;y.style.display=D==null||typeof D=="boolean"?"":(""+D).trim()}}catch(tt){Mt(S,S.return,tt)}}}else if(e.tag===6){if(n===null){S=e;try{S.stateNode.nodeValue=o?"":S.memoizedProps}catch(tt){Mt(S,S.return,tt)}}}else if(e.tag===18){if(n===null){S=e;try{var z=S.stateNode;o?Zp(z,!0):Zp(S.stateNode,!1)}catch(tt){Mt(S,S.return,tt)}}}else if((e.tag!==22&&e.tag!==23||e.memoizedState===null||e===t)&&e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break t;for(;e.sibling===null;){if(e.return===null||e.return===t)break t;n===e&&(n=null),e=e.return}n===e&&(n=null),e.sibling.return=e.return,e=e.sibling}r&4&&(r=t.updateQueue,r!==null&&(n=r.retryQueue,n!==null&&(r.retryQueue=null,Al(t,n))));break;case 19:he(e,t),pe(t),r&4&&(r=t.updateQueue,r!==null&&(t.updateQueue=null,Al(t,r)));break;case 30:break;case 21:break;default:he(e,t),pe(t)}}function pe(t){var e=t.flags;if(e&2){try{for(var n,r=t.return;r!==null;){if(Kh(r)){n=r;break}r=r.return}if(n==null)throw Error(s(160));switch(n.tag){case 27:var o=n.stateNode,u=tu(t);Tl(t,u,o);break;case 5:var h=n.stateNode;n.flags&32&&(Ni(h,""),n.flags&=-33);var y=tu(t);Tl(t,y,h);break;case 3:case 4:var S=n.stateNode.containerInfo,N=tu(t);eu(t,N,S);break;default:throw Error(s(161))}}catch(_){Mt(t,t.return,_)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function np(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var e=t;np(e),e.tag===5&&e.flags&1024&&e.stateNode.reset(),t=t.sibling}}function hn(t,e){if(e.subtreeFlags&8772)for(e=e.child;e!==null;)Jh(t,e.alternate,e),e=e.sibling}function pi(t){for(t=t.child;t!==null;){var e=t;switch(e.tag){case 0:case 11:case 14:case 15:zn(4,e,e.return),pi(e);break;case 1:Ie(e,e.return);var n=e.stateNode;typeof n.componentWillUnmount=="function"&&Zh(e,e.return,n),pi(e);break;case 27:ir(e.stateNode);case 26:case 5:Ie(e,e.return),pi(e);break;case 22:e.memoizedState===null&&pi(e);break;case 30:pi(e);break;default:pi(e)}t=t.sibling}}function pn(t,e,n){for(n=n&&(e.subtreeFlags&8772)!==0,e=e.child;e!==null;){var r=e.alternate,o=t,u=e,h=u.flags;switch(u.tag){case 0:case 11:case 15:pn(o,u,n),Ka(4,u);break;case 1:if(pn(o,u,n),r=u,o=r.stateNode,typeof o.componentDidMount=="function")try{o.componentDidMount()}catch(N){Mt(r,r.return,N)}if(r=u,o=r.updateQueue,o!==null){var y=r.stateNode;try{var S=o.shared.hiddenCallbacks;if(S!==null)for(o.shared.hiddenCallbacks=null,o=0;o<S.length;o++)Od(S[o],y)}catch(N){Mt(r,r.return,N)}}n&&h&64&&Xh(u),Ia(u,u.return);break;case 27:Ih(u);case 26:case 5:pn(o,u,n),n&&r===null&&h&4&&Qh(u),Ia(u,u.return);break;case 12:pn(o,u,n);break;case 31:pn(o,u,n),n&&h&4&&$h(o,u);break;case 13:pn(o,u,n),n&&h&4&&tp(o,u);break;case 22:u.memoizedState===null&&pn(o,u,n),Ia(u,u.return);break;case 30:break;default:pn(o,u,n)}e=e.sibling}}function iu(t,e){var n=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(n=t.memoizedState.cachePool.pool),t=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(t=e.memoizedState.cachePool.pool),t!==n&&(t!=null&&t.refCount++,n!=null&&Va(n))}function au(t,e){t=null,e.alternate!==null&&(t=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==t&&(e.refCount++,t!=null&&Va(t))}function Ye(t,e,n,r){if(e.subtreeFlags&10256)for(e=e.child;e!==null;)ip(t,e,n,r),e=e.sibling}function ip(t,e,n,r){var o=e.flags;switch(e.tag){case 0:case 11:case 15:Ye(t,e,n,r),o&2048&&Ka(9,e);break;case 1:Ye(t,e,n,r);break;case 3:Ye(t,e,n,r),o&2048&&(t=null,e.alternate!==null&&(t=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==t&&(e.refCount++,t!=null&&Va(t)));break;case 12:if(o&2048){Ye(t,e,n,r),t=e.stateNode;try{var u=e.memoizedProps,h=u.id,y=u.onPostCommit;typeof y=="function"&&y(h,e.alternate===null?"mount":"update",t.passiveEffectDuration,-0)}catch(S){Mt(e,e.return,S)}}else Ye(t,e,n,r);break;case 31:Ye(t,e,n,r);break;case 13:Ye(t,e,n,r);break;case 23:break;case 22:u=e.stateNode,h=e.alternate,e.memoizedState!==null?u._visibility&2?Ye(t,e,n,r):Pa(t,e):u._visibility&2?Ye(t,e,n,r):(u._visibility|=2,Ii(t,e,n,r,(e.subtreeFlags&10256)!==0||!1)),o&2048&&iu(h,e);break;case 24:Ye(t,e,n,r),o&2048&&au(e.alternate,e);break;default:Ye(t,e,n,r)}}function Ii(t,e,n,r,o){for(o=o&&((e.subtreeFlags&10256)!==0||!1),e=e.child;e!==null;){var u=t,h=e,y=n,S=r,N=h.flags;switch(h.tag){case 0:case 11:case 15:Ii(u,h,y,S,o),Ka(8,h);break;case 23:break;case 22:var _=h.stateNode;h.memoizedState!==null?_._visibility&2?Ii(u,h,y,S,o):Pa(u,h):(_._visibility|=2,Ii(u,h,y,S,o)),o&&N&2048&&iu(h.alternate,h);break;case 24:Ii(u,h,y,S,o),o&&N&2048&&au(h.alternate,h);break;default:Ii(u,h,y,S,o)}e=e.sibling}}function Pa(t,e){if(e.subtreeFlags&10256)for(e=e.child;e!==null;){var n=t,r=e,o=r.flags;switch(r.tag){case 22:Pa(n,r),o&2048&&iu(r.alternate,r);break;case 24:Pa(n,r),o&2048&&au(r.alternate,r);break;default:Pa(n,r)}e=e.sibling}}var Ja=8192;function Pi(t,e,n){if(t.subtreeFlags&Ja)for(t=t.child;t!==null;)ap(t,e,n),t=t.sibling}function ap(t,e,n){switch(t.tag){case 26:Pi(t,e,n),t.flags&Ja&&t.memoizedState!==null&&ix(n,Ge,t.memoizedState,t.memoizedProps);break;case 5:Pi(t,e,n);break;case 3:case 4:var r=Ge;Ge=kl(t.stateNode.containerInfo),Pi(t,e,n),Ge=r;break;case 22:t.memoizedState===null&&(r=t.alternate,r!==null&&r.memoizedState!==null?(r=Ja,Ja=16777216,Pi(t,e,n),Ja=r):Pi(t,e,n));break;default:Pi(t,e,n)}}function rp(t){var e=t.alternate;if(e!==null&&(t=e.child,t!==null)){e.child=null;do e=t.sibling,t.sibling=null,t=e;while(t!==null)}}function Fa(t){var e=t.deletions;if((t.flags&16)!==0){if(e!==null)for(var n=0;n<e.length;n++){var r=e[n];Jt=r,sp(r,t)}rp(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)lp(t),t=t.sibling}function lp(t){switch(t.tag){case 0:case 11:case 15:Fa(t),t.flags&2048&&zn(9,t,t.return);break;case 3:Fa(t);break;case 12:Fa(t);break;case 22:var e=t.stateNode;t.memoizedState!==null&&e._visibility&2&&(t.return===null||t.return.tag!==13)?(e._visibility&=-3,Ml(t)):Fa(t);break;default:Fa(t)}}function Ml(t){var e=t.deletions;if((t.flags&16)!==0){if(e!==null)for(var n=0;n<e.length;n++){var r=e[n];Jt=r,sp(r,t)}rp(t)}for(t=t.child;t!==null;){switch(e=t,e.tag){case 0:case 11:case 15:zn(8,e,e.return),Ml(e);break;case 22:n=e.stateNode,n._visibility&2&&(n._visibility&=-3,Ml(e));break;default:Ml(e)}t=t.sibling}}function sp(t,e){for(;Jt!==null;){var n=Jt;switch(n.tag){case 0:case 11:case 15:zn(8,n,e);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var r=n.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:Va(n.memoizedState.cache)}if(r=n.child,r!==null)r.return=n,Jt=r;else t:for(n=t;Jt!==null;){r=Jt;var o=r.sibling,u=r.return;if(Fh(r),r===n){Jt=null;break t}if(o!==null){o.return=u,Jt=o;break t}Jt=u}}}var y1={getCacheForType:function(t){var e=te(Gt),n=e.data.get(t);return n===void 0&&(n=t(),e.data.set(t,n)),n},cacheSignal:function(){return te(Gt).controller.signal}},x1=typeof WeakMap=="function"?WeakMap:Map,Tt=0,Ct=null,ht=null,mt=0,At=0,Ae=null,On=!1,Ji=!1,ru=!1,mn=0,Lt=0,Vn=0,mi=0,lu=0,Me=0,Fi=0,Wa=null,me=null,su=!1,El=0,op=0,wl=1/0,Nl=null,_n=null,Kt=0,Ln=null,Wi=null,gn=0,ou=0,uu=null,up=null,$a=0,cu=null;function Ee(){return(Tt&2)!==0&&mt!==0?mt&-mt:R.T!==null?gu():Mf()}function cp(){if(Me===0)if((mt&536870912)===0||vt){var t=Lr;Lr<<=1,(Lr&3932160)===0&&(Lr=262144),Me=t}else Me=536870912;return t=je.current,t!==null&&(t.flags|=32),Me}function ge(t,e,n){(t===Ct&&(At===2||At===9)||t.cancelPendingCommit!==null)&&($i(t,0),Bn(t,mt,Me,!1)),ba(t,n),((Tt&2)===0||t!==Ct)&&(t===Ct&&((Tt&2)===0&&(mi|=n),Lt===4&&Bn(t,mt,Me,!1)),Pe(t))}function fp(t,e,n){if((Tt&6)!==0)throw Error(s(327));var r=!n&&(e&127)===0&&(e&t.expiredLanes)===0||xa(t,e),o=r?j1(t,e):du(t,e,!0),u=r;do{if(o===0){Ji&&!r&&Bn(t,e,0,!1);break}else{if(n=t.current.alternate,u&&!b1(n)){o=du(t,e,!1),u=!1;continue}if(o===2){if(u=e,t.errorRecoveryDisabledLanes&u)var h=0;else h=t.pendingLanes&-536870913,h=h!==0?h:h&536870912?536870912:0;if(h!==0){e=h;t:{var y=t;o=Wa;var S=y.current.memoizedState.isDehydrated;if(S&&($i(y,h).flags|=256),h=du(y,h,!1),h!==2){if(ru&&!S){y.errorRecoveryDisabledLanes|=u,mi|=u,o=4;break t}u=me,me=o,u!==null&&(me===null?me=u:me.push.apply(me,u))}o=h}if(u=!1,o!==2)continue}}if(o===1){$i(t,0),Bn(t,e,0,!0);break}t:{switch(r=t,u=o,u){case 0:case 1:throw Error(s(345));case 4:if((e&4194048)!==e)break;case 6:Bn(r,e,Me,!On);break t;case 2:me=null;break;case 3:case 5:break;default:throw Error(s(329))}if((e&62914560)===e&&(o=El+300-ve(),10<o)){if(Bn(r,e,Me,!On),kr(r,0,!0)!==0)break t;gn=e,r.timeoutHandle=Gp(dp.bind(null,r,n,me,Nl,su,e,Me,mi,Fi,On,u,"Throttled",-0,0),o);break t}dp(r,n,me,Nl,su,e,Me,mi,Fi,On,u,null,-0,0)}}break}while(!0);Pe(t)}function dp(t,e,n,r,o,u,h,y,S,N,_,k,D,z){if(t.timeoutHandle=-1,k=e.subtreeFlags,k&8192||(k&16785408)===16785408){k={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:tn},ap(e,u,k);var tt=(u&62914560)===u?El-ve():(u&4194048)===u?op-ve():0;if(tt=ax(k,tt),tt!==null){gn=u,t.cancelPendingCommit=tt(bp.bind(null,t,e,u,n,r,o,h,y,S,_,k,null,D,z)),Bn(t,u,h,!N);return}}bp(t,e,u,n,r,o,h,y,S)}function b1(t){for(var e=t;;){var n=e.tag;if((n===0||n===11||n===15)&&e.flags&16384&&(n=e.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var r=0;r<n.length;r++){var o=n[r],u=o.getSnapshot;o=o.value;try{if(!be(u(),o))return!1}catch{return!1}}if(n=e.child,e.subtreeFlags&16384&&n!==null)n.return=e,e=n;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Bn(t,e,n,r){e&=~lu,e&=~mi,t.suspendedLanes|=e,t.pingedLanes&=~e,r&&(t.warmLanes|=e),r=t.expirationTimes;for(var o=e;0<o;){var u=31-xe(o),h=1<<u;r[u]=-1,o&=~h}n!==0&&jf(t,n,e)}function Cl(){return(Tt&6)===0?(tr(0),!1):!0}function fu(){if(ht!==null){if(At===0)var t=ht.return;else t=ht,rn=li=null,wo(t),Yi=null,La=0,t=ht;for(;t!==null;)Yh(t.alternate,t),t=t.return;ht=null}}function $i(t,e){var n=t.timeoutHandle;n!==-1&&(t.timeoutHandle=-1,q1(n)),n=t.cancelPendingCommit,n!==null&&(t.cancelPendingCommit=null,n()),gn=0,fu(),Ct=t,ht=n=nn(t.current,null),mt=e,At=0,Ae=null,On=!1,Ji=xa(t,e),ru=!1,Fi=Me=lu=mi=Vn=Lt=0,me=Wa=null,su=!1,(e&8)!==0&&(e|=e&32);var r=t.entangledLanes;if(r!==0)for(t=t.entanglements,r&=e;0<r;){var o=31-xe(r),u=1<<o;e|=t[o],r&=~u}return mn=e,Jr(),n}function hp(t,e){ct=null,R.H=Xa,e===Gi||e===al?(e=Cd(),At=3):e===mo?(e=Cd(),At=4):At=e===Yo?8:e!==null&&typeof e=="object"&&typeof e.then=="function"?6:1,Ae=e,ht===null&&(Lt=1,yl(t,Re(e,t.current)))}function pp(){var t=je.current;return t===null?!0:(mt&4194048)===mt?_e===null:(mt&62914560)===mt||(mt&536870912)!==0?t===_e:!1}function mp(){var t=R.H;return R.H=Xa,t===null?Xa:t}function gp(){var t=R.A;return R.A=y1,t}function Dl(){Lt=4,On||(mt&4194048)!==mt&&je.current!==null||(Ji=!0),(Vn&134217727)===0&&(mi&134217727)===0||Ct===null||Bn(Ct,mt,Me,!1)}function du(t,e,n){var r=Tt;Tt|=2;var o=mp(),u=gp();(Ct!==t||mt!==e)&&(Nl=null,$i(t,e)),e=!1;var h=Lt;t:do try{if(At!==0&&ht!==null){var y=ht,S=Ae;switch(At){case 8:fu(),h=6;break t;case 3:case 2:case 9:case 6:je.current===null&&(e=!0);var N=At;if(At=0,Ae=null,ta(t,y,S,N),n&&Ji){h=0;break t}break;default:N=At,At=0,Ae=null,ta(t,y,S,N)}}S1(),h=Lt;break}catch(_){hp(t,_)}while(!0);return e&&t.shellSuspendCounter++,rn=li=null,Tt=r,R.H=o,R.A=u,ht===null&&(Ct=null,mt=0,Jr()),h}function S1(){for(;ht!==null;)vp(ht)}function j1(t,e){var n=Tt;Tt|=2;var r=mp(),o=gp();Ct!==t||mt!==e?(Nl=null,wl=ve()+500,$i(t,e)):Ji=xa(t,e);t:do try{if(At!==0&&ht!==null){e=ht;var u=Ae;e:switch(At){case 1:At=0,Ae=null,ta(t,e,u,1);break;case 2:case 9:if(wd(u)){At=0,Ae=null,yp(e);break}e=function(){At!==2&&At!==9||Ct!==t||(At=7),Pe(t)},u.then(e,e);break t;case 3:At=7;break t;case 4:At=5;break t;case 7:wd(u)?(At=0,Ae=null,yp(e)):(At=0,Ae=null,ta(t,e,u,7));break;case 5:var h=null;switch(ht.tag){case 26:h=ht.memoizedState;case 5:case 27:var y=ht;if(h?im(h):y.stateNode.complete){At=0,Ae=null;var S=y.sibling;if(S!==null)ht=S;else{var N=y.return;N!==null?(ht=N,Rl(N)):ht=null}break e}}At=0,Ae=null,ta(t,e,u,5);break;case 6:At=0,Ae=null,ta(t,e,u,6);break;case 8:fu(),Lt=6;break t;default:throw Error(s(462))}}T1();break}catch(_){hp(t,_)}while(!0);return rn=li=null,R.H=r,R.A=o,Tt=n,ht!==null?0:(Ct=null,mt=0,Jr(),Lt)}function T1(){for(;ht!==null&&!Qy();)vp(ht)}function vp(t){var e=Hh(t.alternate,t,mn);t.memoizedProps=t.pendingProps,e===null?Rl(t):ht=e}function yp(t){var e=t,n=e.alternate;switch(e.tag){case 15:case 0:e=_h(n,e,e.pendingProps,e.type,void 0,mt);break;case 11:e=_h(n,e,e.pendingProps,e.type.render,e.ref,mt);break;case 5:wo(e);default:Yh(n,e),e=ht=gd(e,mn),e=Hh(n,e,mn)}t.memoizedProps=t.pendingProps,e===null?Rl(t):ht=e}function ta(t,e,n,r){rn=li=null,wo(e),Yi=null,La=0;var o=e.return;try{if(f1(t,o,e,n,mt)){Lt=1,yl(t,Re(n,t.current)),ht=null;return}}catch(u){if(o!==null)throw ht=o,u;Lt=1,yl(t,Re(n,t.current)),ht=null;return}e.flags&32768?(vt||r===1?t=!0:Ji||(mt&536870912)!==0?t=!1:(On=t=!0,(r===2||r===9||r===3||r===6)&&(r=je.current,r!==null&&r.tag===13&&(r.flags|=16384))),xp(e,t)):Rl(e)}function Rl(t){var e=t;do{if((e.flags&32768)!==0){xp(e,On);return}t=e.return;var n=p1(e.alternate,e,mn);if(n!==null){ht=n;return}if(e=e.sibling,e!==null){ht=e;return}ht=e=t}while(e!==null);Lt===0&&(Lt=5)}function xp(t,e){do{var n=m1(t.alternate,t);if(n!==null){n.flags&=32767,ht=n;return}if(n=t.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!e&&(t=t.sibling,t!==null)){ht=t;return}ht=t=n}while(t!==null);Lt=6,ht=null}function bp(t,e,n,r,o,u,h,y,S){t.cancelPendingCommit=null;do zl();while(Kt!==0);if((Tt&6)!==0)throw Error(s(327));if(e!==null){if(e===t.current)throw Error(s(177));if(u=e.lanes|e.childLanes,u|=$s,n0(t,n,u,h,y,S),t===Ct&&(ht=Ct=null,mt=0),Wi=e,Ln=t,gn=n,ou=u,uu=o,up=r,(e.subtreeFlags&10256)!==0||(e.flags&10256)!==0?(t.callbackNode=null,t.callbackPriority=0,w1(Vr,function(){return Mp(),null})):(t.callbackNode=null,t.callbackPriority=0),r=(e.flags&13878)!==0,(e.subtreeFlags&13878)!==0||r){r=R.T,R.T=null,o=G.p,G.p=2,h=Tt,Tt|=4;try{g1(t,e,n)}finally{Tt=h,G.p=o,R.T=r}}Kt=1,Sp(),jp(),Tp()}}function Sp(){if(Kt===1){Kt=0;var t=Ln,e=Wi,n=(e.flags&13878)!==0;if((e.subtreeFlags&13878)!==0||n){n=R.T,R.T=null;var r=G.p;G.p=2;var o=Tt;Tt|=4;try{ep(e,t);var u=Au,h=sd(t.containerInfo),y=u.focusedElem,S=u.selectionRange;if(h!==y&&y&&y.ownerDocument&&ld(y.ownerDocument.documentElement,y)){if(S!==null&&Is(y)){var N=S.start,_=S.end;if(_===void 0&&(_=N),"selectionStart"in y)y.selectionStart=N,y.selectionEnd=Math.min(_,y.value.length);else{var k=y.ownerDocument||document,D=k&&k.defaultView||window;if(D.getSelection){var z=D.getSelection(),tt=y.textContent.length,st=Math.min(S.start,tt),Nt=S.end===void 0?st:Math.min(S.end,tt);!z.extend&&st>Nt&&(h=Nt,Nt=st,st=h);var M=rd(y,st),T=rd(y,Nt);if(M&&T&&(z.rangeCount!==1||z.anchorNode!==M.node||z.anchorOffset!==M.offset||z.focusNode!==T.node||z.focusOffset!==T.offset)){var w=k.createRange();w.setStart(M.node,M.offset),z.removeAllRanges(),st>Nt?(z.addRange(w),z.extend(T.node,T.offset)):(w.setEnd(T.node,T.offset),z.addRange(w))}}}}for(k=[],z=y;z=z.parentNode;)z.nodeType===1&&k.push({element:z,left:z.scrollLeft,top:z.scrollTop});for(typeof y.focus=="function"&&y.focus(),y=0;y<k.length;y++){var B=k[y];B.element.scrollLeft=B.left,B.element.scrollTop=B.top}}Xl=!!Tu,Au=Tu=null}finally{Tt=o,G.p=r,R.T=n}}t.current=e,Kt=2}}function jp(){if(Kt===2){Kt=0;var t=Ln,e=Wi,n=(e.flags&8772)!==0;if((e.subtreeFlags&8772)!==0||n){n=R.T,R.T=null;var r=G.p;G.p=2;var o=Tt;Tt|=4;try{Jh(t,e.alternate,e)}finally{Tt=o,G.p=r,R.T=n}}Kt=3}}function Tp(){if(Kt===4||Kt===3){Kt=0,Ky();var t=Ln,e=Wi,n=gn,r=up;(e.subtreeFlags&10256)!==0||(e.flags&10256)!==0?Kt=5:(Kt=0,Wi=Ln=null,Ap(t,t.pendingLanes));var o=t.pendingLanes;if(o===0&&(_n=null),Cs(n),e=e.stateNode,ye&&typeof ye.onCommitFiberRoot=="function")try{ye.onCommitFiberRoot(ya,e,void 0,(e.current.flags&128)===128)}catch{}if(r!==null){e=R.T,o=G.p,G.p=2,R.T=null;try{for(var u=t.onRecoverableError,h=0;h<r.length;h++){var y=r[h];u(y.value,{componentStack:y.stack})}}finally{R.T=e,G.p=o}}(gn&3)!==0&&zl(),Pe(t),o=t.pendingLanes,(n&261930)!==0&&(o&42)!==0?t===cu?$a++:($a=0,cu=t):$a=0,tr(0)}}function Ap(t,e){(t.pooledCacheLanes&=e)===0&&(e=t.pooledCache,e!=null&&(t.pooledCache=null,Va(e)))}function zl(){return Sp(),jp(),Tp(),Mp()}function Mp(){if(Kt!==5)return!1;var t=Ln,e=ou;ou=0;var n=Cs(gn),r=R.T,o=G.p;try{G.p=32>n?32:n,R.T=null,n=uu,uu=null;var u=Ln,h=gn;if(Kt=0,Wi=Ln=null,gn=0,(Tt&6)!==0)throw Error(s(331));var y=Tt;if(Tt|=4,lp(u.current),ip(u,u.current,h,n),Tt=y,tr(0,!1),ye&&typeof ye.onPostCommitFiberRoot=="function")try{ye.onPostCommitFiberRoot(ya,u)}catch{}return!0}finally{G.p=o,R.T=r,Ap(t,e)}}function Ep(t,e,n){e=Re(n,e),e=Go(t.stateNode,e,2),t=Cn(t,e,2),t!==null&&(ba(t,2),Pe(t))}function Mt(t,e,n){if(t.tag===3)Ep(t,t,n);else for(;e!==null;){if(e.tag===3){Ep(e,t,n);break}else if(e.tag===1){var r=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(_n===null||!_n.has(r))){t=Re(n,t),n=wh(2),r=Cn(e,n,2),r!==null&&(Nh(n,r,e,t),ba(r,2),Pe(r));break}}e=e.return}}function hu(t,e,n){var r=t.pingCache;if(r===null){r=t.pingCache=new x1;var o=new Set;r.set(e,o)}else o=r.get(e),o===void 0&&(o=new Set,r.set(e,o));o.has(n)||(ru=!0,o.add(n),t=A1.bind(null,t,e,n),e.then(t,t))}function A1(t,e,n){var r=t.pingCache;r!==null&&r.delete(e),t.pingedLanes|=t.suspendedLanes&n,t.warmLanes&=~n,Ct===t&&(mt&n)===n&&(Lt===4||Lt===3&&(mt&62914560)===mt&&300>ve()-El?(Tt&2)===0&&$i(t,0):lu|=n,Fi===mt&&(Fi=0)),Pe(t)}function wp(t,e){e===0&&(e=Sf()),t=ii(t,e),t!==null&&(ba(t,e),Pe(t))}function M1(t){var e=t.memoizedState,n=0;e!==null&&(n=e.retryLane),wp(t,n)}function E1(t,e){var n=0;switch(t.tag){case 31:case 13:var r=t.stateNode,o=t.memoizedState;o!==null&&(n=o.retryLane);break;case 19:r=t.stateNode;break;case 22:r=t.stateNode._retryCache;break;default:throw Error(s(314))}r!==null&&r.delete(e),wp(t,n)}function w1(t,e){return Ms(t,e)}var Ol=null,ea=null,pu=!1,Vl=!1,mu=!1,kn=0;function Pe(t){t!==ea&&t.next===null&&(ea===null?Ol=ea=t:ea=ea.next=t),Vl=!0,pu||(pu=!0,C1())}function tr(t,e){if(!mu&&Vl){mu=!0;do for(var n=!1,r=Ol;r!==null;){if(t!==0){var o=r.pendingLanes;if(o===0)var u=0;else{var h=r.suspendedLanes,y=r.pingedLanes;u=(1<<31-xe(42|t)+1)-1,u&=o&~(h&~y),u=u&201326741?u&201326741|1:u?u|2:0}u!==0&&(n=!0,Rp(r,u))}else u=mt,u=kr(r,r===Ct?u:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),(u&3)===0||xa(r,u)||(n=!0,Rp(r,u));r=r.next}while(n);mu=!1}}function N1(){Np()}function Np(){Vl=pu=!1;var t=0;kn!==0&&U1()&&(t=kn);for(var e=ve(),n=null,r=Ol;r!==null;){var o=r.next,u=Cp(r,e);u===0?(r.next=null,n===null?Ol=o:n.next=o,o===null&&(ea=n)):(n=r,(t!==0||(u&3)!==0)&&(Vl=!0)),r=o}Kt!==0&&Kt!==5||tr(t),kn!==0&&(kn=0)}function Cp(t,e){for(var n=t.suspendedLanes,r=t.pingedLanes,o=t.expirationTimes,u=t.pendingLanes&-62914561;0<u;){var h=31-xe(u),y=1<<h,S=o[h];S===-1?((y&n)===0||(y&r)!==0)&&(o[h]=e0(y,e)):S<=e&&(t.expiredLanes|=y),u&=~y}if(e=Ct,n=mt,n=kr(t,t===e?n:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r=t.callbackNode,n===0||t===e&&(At===2||At===9)||t.cancelPendingCommit!==null)return r!==null&&r!==null&&Es(r),t.callbackNode=null,t.callbackPriority=0;if((n&3)===0||xa(t,n)){if(e=n&-n,e===t.callbackPriority)return e;switch(r!==null&&Es(r),Cs(n)){case 2:case 8:n=xf;break;case 32:n=Vr;break;case 268435456:n=bf;break;default:n=Vr}return r=Dp.bind(null,t),n=Ms(n,r),t.callbackPriority=e,t.callbackNode=n,e}return r!==null&&r!==null&&Es(r),t.callbackPriority=2,t.callbackNode=null,2}function Dp(t,e){if(Kt!==0&&Kt!==5)return t.callbackNode=null,t.callbackPriority=0,null;var n=t.callbackNode;if(zl()&&t.callbackNode!==n)return null;var r=mt;return r=kr(t,t===Ct?r:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r===0?null:(fp(t,r,e),Cp(t,ve()),t.callbackNode!=null&&t.callbackNode===n?Dp.bind(null,t):null)}function Rp(t,e){if(zl())return null;fp(t,e,!0)}function C1(){H1(function(){(Tt&6)!==0?Ms(yf,N1):Np()})}function gu(){if(kn===0){var t=qi;t===0&&(t=_r,_r<<=1,(_r&261888)===0&&(_r=256)),kn=t}return kn}function zp(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:Gr(""+t)}function Op(t,e){var n=e.ownerDocument.createElement("input");return n.name=e.name,n.value=e.value,t.id&&n.setAttribute("form",t.id),e.parentNode.insertBefore(n,e),t=new FormData(t),n.parentNode.removeChild(n),t}function D1(t,e,n,r,o){if(e==="submit"&&n&&n.stateNode===o){var u=zp((o[ce]||null).action),h=r.submitter;h&&(e=(e=h[ce]||null)?zp(e.formAction):h.getAttribute("formAction"),e!==null&&(u=e,h=null));var y=new Qr("action","action",null,r,o);t.push({event:y,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(kn!==0){var S=h?Op(o,h):new FormData(o);Lo(n,{pending:!0,data:S,method:o.method,action:u},null,S)}}else typeof u=="function"&&(y.preventDefault(),S=h?Op(o,h):new FormData(o),Lo(n,{pending:!0,data:S,method:o.method,action:u},u,S))},currentTarget:o}]})}}for(var vu=0;vu<Ws.length;vu++){var yu=Ws[vu],R1=yu.toLowerCase(),z1=yu[0].toUpperCase()+yu.slice(1);He(R1,"on"+z1)}He(cd,"onAnimationEnd"),He(fd,"onAnimationIteration"),He(dd,"onAnimationStart"),He("dblclick","onDoubleClick"),He("focusin","onFocus"),He("focusout","onBlur"),He(I0,"onTransitionRun"),He(P0,"onTransitionStart"),He(J0,"onTransitionCancel"),He(hd,"onTransitionEnd"),Ei("onMouseEnter",["mouseout","mouseover"]),Ei("onMouseLeave",["mouseout","mouseover"]),Ei("onPointerEnter",["pointerout","pointerover"]),Ei("onPointerLeave",["pointerout","pointerover"]),$n("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),$n("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),$n("onBeforeInput",["compositionend","keypress","textInput","paste"]),$n("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),$n("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),$n("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var er="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),O1=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(er));function Vp(t,e){e=(e&4)!==0;for(var n=0;n<t.length;n++){var r=t[n],o=r.event;r=r.listeners;t:{var u=void 0;if(e)for(var h=r.length-1;0<=h;h--){var y=r[h],S=y.instance,N=y.currentTarget;if(y=y.listener,S!==u&&o.isPropagationStopped())break t;u=y,o.currentTarget=N;try{u(o)}catch(_){Pr(_)}o.currentTarget=null,u=S}else for(h=0;h<r.length;h++){if(y=r[h],S=y.instance,N=y.currentTarget,y=y.listener,S!==u&&o.isPropagationStopped())break t;u=y,o.currentTarget=N;try{u(o)}catch(_){Pr(_)}o.currentTarget=null,u=S}}}}function pt(t,e){var n=e[Ds];n===void 0&&(n=e[Ds]=new Set);var r=t+"__bubble";n.has(r)||(_p(e,t,2,!1),n.add(r))}function xu(t,e,n){var r=0;e&&(r|=4),_p(n,t,r,e)}var _l="_reactListening"+Math.random().toString(36).slice(2);function bu(t){if(!t[_l]){t[_l]=!0,Nf.forEach(function(n){n!=="selectionchange"&&(O1.has(n)||xu(n,!1,t),xu(n,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[_l]||(e[_l]=!0,xu("selectionchange",!1,e))}}function _p(t,e,n,r){switch(cm(e)){case 2:var o=sx;break;case 8:o=ox;break;default:o=_u}n=o.bind(null,e,n,t),o=void 0,!Us||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(o=!0),r?o!==void 0?t.addEventListener(e,n,{capture:!0,passive:o}):t.addEventListener(e,n,!0):o!==void 0?t.addEventListener(e,n,{passive:o}):t.addEventListener(e,n,!1)}function Su(t,e,n,r,o){var u=r;if((e&1)===0&&(e&2)===0&&r!==null)t:for(;;){if(r===null)return;var h=r.tag;if(h===3||h===4){var y=r.stateNode.containerInfo;if(y===o)break;if(h===4)for(h=r.return;h!==null;){var S=h.tag;if((S===3||S===4)&&h.stateNode.containerInfo===o)return;h=h.return}for(;y!==null;){if(h=Ti(y),h===null)return;if(S=h.tag,S===5||S===6||S===26||S===27){r=u=h;continue t}y=y.parentNode}}r=r.return}qf(function(){var N=u,_=Bs(n),k=[];t:{var D=pd.get(t);if(D!==void 0){var z=Qr,tt=t;switch(t){case"keypress":if(Xr(n)===0)break t;case"keydown":case"keyup":z=E0;break;case"focusin":tt="focus",z=Ys;break;case"focusout":tt="blur",z=Ys;break;case"beforeblur":case"afterblur":z=Ys;break;case"click":if(n.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":z=Yf;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":z=p0;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":z=C0;break;case cd:case fd:case dd:z=v0;break;case hd:z=R0;break;case"scroll":case"scrollend":z=d0;break;case"wheel":z=O0;break;case"copy":case"cut":case"paste":z=x0;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":z=Zf;break;case"toggle":case"beforetoggle":z=_0}var st=(e&4)!==0,Nt=!st&&(t==="scroll"||t==="scrollend"),M=st?D!==null?D+"Capture":null:D;st=[];for(var T=N,w;T!==null;){var B=T;if(w=B.stateNode,B=B.tag,B!==5&&B!==26&&B!==27||w===null||M===null||(B=Ta(T,M),B!=null&&st.push(nr(T,B,w))),Nt)break;T=T.return}0<st.length&&(D=new z(D,tt,null,n,_),k.push({event:D,listeners:st}))}}if((e&7)===0){t:{if(D=t==="mouseover"||t==="pointerover",z=t==="mouseout"||t==="pointerout",D&&n!==Ls&&(tt=n.relatedTarget||n.fromElement)&&(Ti(tt)||tt[ji]))break t;if((z||D)&&(D=_.window===_?_:(D=_.ownerDocument)?D.defaultView||D.parentWindow:window,z?(tt=n.relatedTarget||n.toElement,z=N,tt=tt?Ti(tt):null,tt!==null&&(Nt=f(tt),st=tt.tag,tt!==Nt||st!==5&&st!==27&&st!==6)&&(tt=null)):(z=null,tt=N),z!==tt)){if(st=Yf,B="onMouseLeave",M="onMouseEnter",T="mouse",(t==="pointerout"||t==="pointerover")&&(st=Zf,B="onPointerLeave",M="onPointerEnter",T="pointer"),Nt=z==null?D:ja(z),w=tt==null?D:ja(tt),D=new st(B,T+"leave",z,n,_),D.target=Nt,D.relatedTarget=w,B=null,Ti(_)===N&&(st=new st(M,T+"enter",tt,n,_),st.target=w,st.relatedTarget=Nt,B=st),Nt=B,z&&tt)e:{for(st=V1,M=z,T=tt,w=0,B=M;B;B=st(B))w++;B=0;for(var it=T;it;it=st(it))B++;for(;0<w-B;)M=st(M),w--;for(;0<B-w;)T=st(T),B--;for(;w--;){if(M===T||T!==null&&M===T.alternate){st=M;break e}M=st(M),T=st(T)}st=null}else st=null;z!==null&&Lp(k,D,z,st,!1),tt!==null&&Nt!==null&&Lp(k,Nt,tt,st,!0)}}t:{if(D=N?ja(N):window,z=D.nodeName&&D.nodeName.toLowerCase(),z==="select"||z==="input"&&D.type==="file")var xt=$f;else if(Ff(D))if(td)xt=Z0;else{xt=Y0;var et=G0}else z=D.nodeName,!z||z.toLowerCase()!=="input"||D.type!=="checkbox"&&D.type!=="radio"?N&&_s(N.elementType)&&(xt=$f):xt=X0;if(xt&&(xt=xt(t,N))){Wf(k,xt,n,_);break t}et&&et(t,D,N),t==="focusout"&&N&&D.type==="number"&&N.memoizedProps.value!=null&&Vs(D,"number",D.value)}switch(et=N?ja(N):window,t){case"focusin":(Ff(et)||et.contentEditable==="true")&&(zi=et,Ps=N,Ra=null);break;case"focusout":Ra=Ps=zi=null;break;case"mousedown":Js=!0;break;case"contextmenu":case"mouseup":case"dragend":Js=!1,od(k,n,_);break;case"selectionchange":if(K0)break;case"keydown":case"keyup":od(k,n,_)}var dt;if(Zs)t:{switch(t){case"compositionstart":var gt="onCompositionStart";break t;case"compositionend":gt="onCompositionEnd";break t;case"compositionupdate":gt="onCompositionUpdate";break t}gt=void 0}else Ri?Pf(t,n)&&(gt="onCompositionEnd"):t==="keydown"&&n.keyCode===229&&(gt="onCompositionStart");gt&&(Qf&&n.locale!=="ko"&&(Ri||gt!=="onCompositionStart"?gt==="onCompositionEnd"&&Ri&&(dt=Hf()):(jn=_,qs="value"in jn?jn.value:jn.textContent,Ri=!0)),et=Ll(N,gt),0<et.length&&(gt=new Xf(gt,t,null,n,_),k.push({event:gt,listeners:et}),dt?gt.data=dt:(dt=Jf(n),dt!==null&&(gt.data=dt)))),(dt=B0?k0(t,n):U0(t,n))&&(gt=Ll(N,"onBeforeInput"),0<gt.length&&(et=new Xf("onBeforeInput","beforeinput",null,n,_),k.push({event:et,listeners:gt}),et.data=dt)),D1(k,t,N,n,_)}Vp(k,e)})}function nr(t,e,n){return{instance:t,listener:e,currentTarget:n}}function Ll(t,e){for(var n=e+"Capture",r=[];t!==null;){var o=t,u=o.stateNode;if(o=o.tag,o!==5&&o!==26&&o!==27||u===null||(o=Ta(t,n),o!=null&&r.unshift(nr(t,o,u)),o=Ta(t,e),o!=null&&r.push(nr(t,o,u))),t.tag===3)return r;t=t.return}return[]}function V1(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function Lp(t,e,n,r,o){for(var u=e._reactName,h=[];n!==null&&n!==r;){var y=n,S=y.alternate,N=y.stateNode;if(y=y.tag,S!==null&&S===r)break;y!==5&&y!==26&&y!==27||N===null||(S=N,o?(N=Ta(n,u),N!=null&&h.unshift(nr(n,N,S))):o||(N=Ta(n,u),N!=null&&h.push(nr(n,N,S)))),n=n.return}h.length!==0&&t.push({event:e,listeners:h})}var _1=/\r\n?/g,L1=/\u0000|\uFFFD/g;function Bp(t){return(typeof t=="string"?t:""+t).replace(_1,`
`).replace(L1,"")}function kp(t,e){return e=Bp(e),Bp(t)===e}function wt(t,e,n,r,o,u){switch(n){case"children":typeof r=="string"?e==="body"||e==="textarea"&&r===""||Ni(t,r):(typeof r=="number"||typeof r=="bigint")&&e!=="body"&&Ni(t,""+r);break;case"className":qr(t,"class",r);break;case"tabIndex":qr(t,"tabindex",r);break;case"dir":case"role":case"viewBox":case"width":case"height":qr(t,n,r);break;case"style":kf(t,r,u);break;case"data":if(e!=="object"){qr(t,"data",r);break}case"src":case"href":if(r===""&&(e!=="a"||n!=="href")){t.removeAttribute(n);break}if(r==null||typeof r=="function"||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(n);break}r=Gr(""+r),t.setAttribute(n,r);break;case"action":case"formAction":if(typeof r=="function"){t.setAttribute(n,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof u=="function"&&(n==="formAction"?(e!=="input"&&wt(t,e,"name",o.name,o,null),wt(t,e,"formEncType",o.formEncType,o,null),wt(t,e,"formMethod",o.formMethod,o,null),wt(t,e,"formTarget",o.formTarget,o,null)):(wt(t,e,"encType",o.encType,o,null),wt(t,e,"method",o.method,o,null),wt(t,e,"target",o.target,o,null)));if(r==null||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(n);break}r=Gr(""+r),t.setAttribute(n,r);break;case"onClick":r!=null&&(t.onclick=tn);break;case"onScroll":r!=null&&pt("scroll",t);break;case"onScrollEnd":r!=null&&pt("scrollend",t);break;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(n=r.__html,n!=null){if(o.children!=null)throw Error(s(60));t.innerHTML=n}}break;case"multiple":t.multiple=r&&typeof r!="function"&&typeof r!="symbol";break;case"muted":t.muted=r&&typeof r!="function"&&typeof r!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(r==null||typeof r=="function"||typeof r=="boolean"||typeof r=="symbol"){t.removeAttribute("xlink:href");break}n=Gr(""+r),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",n);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(n,""+r):t.removeAttribute(n);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":r&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(n,""):t.removeAttribute(n);break;case"capture":case"download":r===!0?t.setAttribute(n,""):r!==!1&&r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(n,r):t.removeAttribute(n);break;case"cols":case"rows":case"size":case"span":r!=null&&typeof r!="function"&&typeof r!="symbol"&&!isNaN(r)&&1<=r?t.setAttribute(n,r):t.removeAttribute(n);break;case"rowSpan":case"start":r==null||typeof r=="function"||typeof r=="symbol"||isNaN(r)?t.removeAttribute(n):t.setAttribute(n,r);break;case"popover":pt("beforetoggle",t),pt("toggle",t),Ur(t,"popover",r);break;case"xlinkActuate":$e(t,"http://www.w3.org/1999/xlink","xlink:actuate",r);break;case"xlinkArcrole":$e(t,"http://www.w3.org/1999/xlink","xlink:arcrole",r);break;case"xlinkRole":$e(t,"http://www.w3.org/1999/xlink","xlink:role",r);break;case"xlinkShow":$e(t,"http://www.w3.org/1999/xlink","xlink:show",r);break;case"xlinkTitle":$e(t,"http://www.w3.org/1999/xlink","xlink:title",r);break;case"xlinkType":$e(t,"http://www.w3.org/1999/xlink","xlink:type",r);break;case"xmlBase":$e(t,"http://www.w3.org/XML/1998/namespace","xml:base",r);break;case"xmlLang":$e(t,"http://www.w3.org/XML/1998/namespace","xml:lang",r);break;case"xmlSpace":$e(t,"http://www.w3.org/XML/1998/namespace","xml:space",r);break;case"is":Ur(t,"is",r);break;case"innerText":case"textContent":break;default:(!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")&&(n=c0.get(n)||n,Ur(t,n,r))}}function ju(t,e,n,r,o,u){switch(n){case"style":kf(t,r,u);break;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(n=r.__html,n!=null){if(o.children!=null)throw Error(s(60));t.innerHTML=n}}break;case"children":typeof r=="string"?Ni(t,r):(typeof r=="number"||typeof r=="bigint")&&Ni(t,""+r);break;case"onScroll":r!=null&&pt("scroll",t);break;case"onScrollEnd":r!=null&&pt("scrollend",t);break;case"onClick":r!=null&&(t.onclick=tn);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!Cf.hasOwnProperty(n))t:{if(n[0]==="o"&&n[1]==="n"&&(o=n.endsWith("Capture"),e=n.slice(2,o?n.length-7:void 0),u=t[ce]||null,u=u!=null?u[n]:null,typeof u=="function"&&t.removeEventListener(e,u,o),typeof r=="function")){typeof u!="function"&&u!==null&&(n in t?t[n]=null:t.hasAttribute(n)&&t.removeAttribute(n)),t.addEventListener(e,r,o);break t}n in t?t[n]=r:r===!0?t.setAttribute(n,""):Ur(t,n,r)}}}function ne(t,e,n){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":pt("error",t),pt("load",t);var r=!1,o=!1,u;for(u in n)if(n.hasOwnProperty(u)){var h=n[u];if(h!=null)switch(u){case"src":r=!0;break;case"srcSet":o=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(s(137,e));default:wt(t,e,u,h,n,null)}}o&&wt(t,e,"srcSet",n.srcSet,n,null),r&&wt(t,e,"src",n.src,n,null);return;case"input":pt("invalid",t);var y=u=h=o=null,S=null,N=null;for(r in n)if(n.hasOwnProperty(r)){var _=n[r];if(_!=null)switch(r){case"name":o=_;break;case"type":h=_;break;case"checked":S=_;break;case"defaultChecked":N=_;break;case"value":u=_;break;case"defaultValue":y=_;break;case"children":case"dangerouslySetInnerHTML":if(_!=null)throw Error(s(137,e));break;default:wt(t,e,r,_,n,null)}}Vf(t,u,y,S,N,h,o,!1);return;case"select":pt("invalid",t),r=h=u=null;for(o in n)if(n.hasOwnProperty(o)&&(y=n[o],y!=null))switch(o){case"value":u=y;break;case"defaultValue":h=y;break;case"multiple":r=y;default:wt(t,e,o,y,n,null)}e=u,n=h,t.multiple=!!r,e!=null?wi(t,!!r,e,!1):n!=null&&wi(t,!!r,n,!0);return;case"textarea":pt("invalid",t),u=o=r=null;for(h in n)if(n.hasOwnProperty(h)&&(y=n[h],y!=null))switch(h){case"value":r=y;break;case"defaultValue":o=y;break;case"children":u=y;break;case"dangerouslySetInnerHTML":if(y!=null)throw Error(s(91));break;default:wt(t,e,h,y,n,null)}Lf(t,r,o,u);return;case"option":for(S in n)n.hasOwnProperty(S)&&(r=n[S],r!=null)&&(S==="selected"?t.selected=r&&typeof r!="function"&&typeof r!="symbol":wt(t,e,S,r,n,null));return;case"dialog":pt("beforetoggle",t),pt("toggle",t),pt("cancel",t),pt("close",t);break;case"iframe":case"object":pt("load",t);break;case"video":case"audio":for(r=0;r<er.length;r++)pt(er[r],t);break;case"image":pt("error",t),pt("load",t);break;case"details":pt("toggle",t);break;case"embed":case"source":case"link":pt("error",t),pt("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(N in n)if(n.hasOwnProperty(N)&&(r=n[N],r!=null))switch(N){case"children":case"dangerouslySetInnerHTML":throw Error(s(137,e));default:wt(t,e,N,r,n,null)}return;default:if(_s(e)){for(_ in n)n.hasOwnProperty(_)&&(r=n[_],r!==void 0&&ju(t,e,_,r,n,void 0));return}}for(y in n)n.hasOwnProperty(y)&&(r=n[y],r!=null&&wt(t,e,y,r,n,null))}function B1(t,e,n,r){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var o=null,u=null,h=null,y=null,S=null,N=null,_=null;for(z in n){var k=n[z];if(n.hasOwnProperty(z)&&k!=null)switch(z){case"checked":break;case"value":break;case"defaultValue":S=k;default:r.hasOwnProperty(z)||wt(t,e,z,null,r,k)}}for(var D in r){var z=r[D];if(k=n[D],r.hasOwnProperty(D)&&(z!=null||k!=null))switch(D){case"type":u=z;break;case"name":o=z;break;case"checked":N=z;break;case"defaultChecked":_=z;break;case"value":h=z;break;case"defaultValue":y=z;break;case"children":case"dangerouslySetInnerHTML":if(z!=null)throw Error(s(137,e));break;default:z!==k&&wt(t,e,D,z,r,k)}}Os(t,h,y,S,N,_,u,o);return;case"select":z=h=y=D=null;for(u in n)if(S=n[u],n.hasOwnProperty(u)&&S!=null)switch(u){case"value":break;case"multiple":z=S;default:r.hasOwnProperty(u)||wt(t,e,u,null,r,S)}for(o in r)if(u=r[o],S=n[o],r.hasOwnProperty(o)&&(u!=null||S!=null))switch(o){case"value":D=u;break;case"defaultValue":y=u;break;case"multiple":h=u;default:u!==S&&wt(t,e,o,u,r,S)}e=y,n=h,r=z,D!=null?wi(t,!!n,D,!1):!!r!=!!n&&(e!=null?wi(t,!!n,e,!0):wi(t,!!n,n?[]:"",!1));return;case"textarea":z=D=null;for(y in n)if(o=n[y],n.hasOwnProperty(y)&&o!=null&&!r.hasOwnProperty(y))switch(y){case"value":break;case"children":break;default:wt(t,e,y,null,r,o)}for(h in r)if(o=r[h],u=n[h],r.hasOwnProperty(h)&&(o!=null||u!=null))switch(h){case"value":D=o;break;case"defaultValue":z=o;break;case"children":break;case"dangerouslySetInnerHTML":if(o!=null)throw Error(s(91));break;default:o!==u&&wt(t,e,h,o,r,u)}_f(t,D,z);return;case"option":for(var tt in n)D=n[tt],n.hasOwnProperty(tt)&&D!=null&&!r.hasOwnProperty(tt)&&(tt==="selected"?t.selected=!1:wt(t,e,tt,null,r,D));for(S in r)D=r[S],z=n[S],r.hasOwnProperty(S)&&D!==z&&(D!=null||z!=null)&&(S==="selected"?t.selected=D&&typeof D!="function"&&typeof D!="symbol":wt(t,e,S,D,r,z));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var st in n)D=n[st],n.hasOwnProperty(st)&&D!=null&&!r.hasOwnProperty(st)&&wt(t,e,st,null,r,D);for(N in r)if(D=r[N],z=n[N],r.hasOwnProperty(N)&&D!==z&&(D!=null||z!=null))switch(N){case"children":case"dangerouslySetInnerHTML":if(D!=null)throw Error(s(137,e));break;default:wt(t,e,N,D,r,z)}return;default:if(_s(e)){for(var Nt in n)D=n[Nt],n.hasOwnProperty(Nt)&&D!==void 0&&!r.hasOwnProperty(Nt)&&ju(t,e,Nt,void 0,r,D);for(_ in r)D=r[_],z=n[_],!r.hasOwnProperty(_)||D===z||D===void 0&&z===void 0||ju(t,e,_,D,r,z);return}}for(var M in n)D=n[M],n.hasOwnProperty(M)&&D!=null&&!r.hasOwnProperty(M)&&wt(t,e,M,null,r,D);for(k in r)D=r[k],z=n[k],!r.hasOwnProperty(k)||D===z||D==null&&z==null||wt(t,e,k,D,r,z)}function Up(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function k1(){if(typeof performance.getEntriesByType=="function"){for(var t=0,e=0,n=performance.getEntriesByType("resource"),r=0;r<n.length;r++){var o=n[r],u=o.transferSize,h=o.initiatorType,y=o.duration;if(u&&y&&Up(h)){for(h=0,y=o.responseEnd,r+=1;r<n.length;r++){var S=n[r],N=S.startTime;if(N>y)break;var _=S.transferSize,k=S.initiatorType;_&&Up(k)&&(S=S.responseEnd,h+=_*(S<y?1:(y-N)/(S-N)))}if(--r,e+=8*(u+h)/(o.duration/1e3),t++,10<t)break}}if(0<t)return e/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var Tu=null,Au=null;function Bl(t){return t.nodeType===9?t:t.ownerDocument}function qp(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Hp(t,e){if(t===0)switch(e){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&e==="foreignObject"?0:t}function Mu(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.children=="bigint"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var Eu=null;function U1(){var t=window.event;return t&&t.type==="popstate"?t===Eu?!1:(Eu=t,!0):(Eu=null,!1)}var Gp=typeof setTimeout=="function"?setTimeout:void 0,q1=typeof clearTimeout=="function"?clearTimeout:void 0,Yp=typeof Promise=="function"?Promise:void 0,H1=typeof queueMicrotask=="function"?queueMicrotask:typeof Yp<"u"?function(t){return Yp.resolve(null).then(t).catch(G1)}:Gp;function G1(t){setTimeout(function(){throw t})}function Un(t){return t==="head"}function Xp(t,e){var n=e,r=0;do{var o=n.nextSibling;if(t.removeChild(n),o&&o.nodeType===8)if(n=o.data,n==="/$"||n==="/&"){if(r===0){t.removeChild(o),ra(e);return}r--}else if(n==="$"||n==="$?"||n==="$~"||n==="$!"||n==="&")r++;else if(n==="html")ir(t.ownerDocument.documentElement);else if(n==="head"){n=t.ownerDocument.head,ir(n);for(var u=n.firstChild;u;){var h=u.nextSibling,y=u.nodeName;u[Sa]||y==="SCRIPT"||y==="STYLE"||y==="LINK"&&u.rel.toLowerCase()==="stylesheet"||n.removeChild(u),u=h}}else n==="body"&&ir(t.ownerDocument.body);n=o}while(n);ra(e)}function Zp(t,e){var n=t;t=0;do{var r=n.nextSibling;if(n.nodeType===1?e?(n._stashedDisplay=n.style.display,n.style.display="none"):(n.style.display=n._stashedDisplay||"",n.getAttribute("style")===""&&n.removeAttribute("style")):n.nodeType===3&&(e?(n._stashedText=n.nodeValue,n.nodeValue=""):n.nodeValue=n._stashedText||""),r&&r.nodeType===8)if(n=r.data,n==="/$"){if(t===0)break;t--}else n!=="$"&&n!=="$?"&&n!=="$~"&&n!=="$!"||t++;n=r}while(n)}function wu(t){var e=t.firstChild;for(e&&e.nodeType===10&&(e=e.nextSibling);e;){var n=e;switch(e=e.nextSibling,n.nodeName){case"HTML":case"HEAD":case"BODY":wu(n),Rs(n);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(n.rel.toLowerCase()==="stylesheet")continue}t.removeChild(n)}}function Y1(t,e,n,r){for(;t.nodeType===1;){var o=n;if(t.nodeName.toLowerCase()!==e.toLowerCase()){if(!r&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(r){if(!t[Sa])switch(e){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(u=t.getAttribute("rel"),u==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(u!==o.rel||t.getAttribute("href")!==(o.href==null||o.href===""?null:o.href)||t.getAttribute("crossorigin")!==(o.crossOrigin==null?null:o.crossOrigin)||t.getAttribute("title")!==(o.title==null?null:o.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(u=t.getAttribute("src"),(u!==(o.src==null?null:o.src)||t.getAttribute("type")!==(o.type==null?null:o.type)||t.getAttribute("crossorigin")!==(o.crossOrigin==null?null:o.crossOrigin))&&u&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(e==="input"&&t.type==="hidden"){var u=o.name==null?null:""+o.name;if(o.type==="hidden"&&t.getAttribute("name")===u)return t}else return t;if(t=Le(t.nextSibling),t===null)break}return null}function X1(t,e,n){if(e==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!n||(t=Le(t.nextSibling),t===null))return null;return t}function Qp(t,e){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!e||(t=Le(t.nextSibling),t===null))return null;return t}function Nu(t){return t.data==="$?"||t.data==="$~"}function Cu(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function Z1(t,e){var n=t.ownerDocument;if(t.data==="$~")t._reactRetry=e;else if(t.data!=="$?"||n.readyState!=="loading")e();else{var r=function(){e(),n.removeEventListener("DOMContentLoaded",r)};n.addEventListener("DOMContentLoaded",r),t._reactRetry=r}}function Le(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?"||e==="$~"||e==="&"||e==="F!"||e==="F")break;if(e==="/$"||e==="/&")return null}}return t}var Du=null;function Kp(t){t=t.nextSibling;for(var e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="/$"||n==="/&"){if(e===0)return Le(t.nextSibling);e--}else n!=="$"&&n!=="$!"&&n!=="$?"&&n!=="$~"&&n!=="&"||e++}t=t.nextSibling}return null}function Ip(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"){if(e===0)return t;e--}else n!=="/$"&&n!=="/&"||e++}t=t.previousSibling}return null}function Pp(t,e,n){switch(e=Bl(n),t){case"html":if(t=e.documentElement,!t)throw Error(s(452));return t;case"head":if(t=e.head,!t)throw Error(s(453));return t;case"body":if(t=e.body,!t)throw Error(s(454));return t;default:throw Error(s(451))}}function ir(t){for(var e=t.attributes;e.length;)t.removeAttributeNode(e[0]);Rs(t)}var Be=new Map,Jp=new Set;function kl(t){return typeof t.getRootNode=="function"?t.getRootNode():t.nodeType===9?t:t.ownerDocument}var vn=G.d;G.d={f:Q1,r:K1,D:I1,C:P1,L:J1,m:F1,X:$1,S:W1,M:tx};function Q1(){var t=vn.f(),e=Cl();return t||e}function K1(t){var e=Ai(t);e!==null&&e.tag===5&&e.type==="form"?hh(e):vn.r(t)}var na=typeof document>"u"?null:document;function Fp(t,e,n){var r=na;if(r&&typeof e=="string"&&e){var o=Ce(e);o='link[rel="'+t+'"][href="'+o+'"]',typeof n=="string"&&(o+='[crossorigin="'+n+'"]'),Jp.has(o)||(Jp.add(o),t={rel:t,crossOrigin:n,href:e},r.querySelector(o)===null&&(e=r.createElement("link"),ne(e,"link",t),Pt(e),r.head.appendChild(e)))}}function I1(t){vn.D(t),Fp("dns-prefetch",t,null)}function P1(t,e){vn.C(t,e),Fp("preconnect",t,e)}function J1(t,e,n){vn.L(t,e,n);var r=na;if(r&&t&&e){var o='link[rel="preload"][as="'+Ce(e)+'"]';e==="image"&&n&&n.imageSrcSet?(o+='[imagesrcset="'+Ce(n.imageSrcSet)+'"]',typeof n.imageSizes=="string"&&(o+='[imagesizes="'+Ce(n.imageSizes)+'"]')):o+='[href="'+Ce(t)+'"]';var u=o;switch(e){case"style":u=ia(t);break;case"script":u=aa(t)}Be.has(u)||(t=x({rel:"preload",href:e==="image"&&n&&n.imageSrcSet?void 0:t,as:e},n),Be.set(u,t),r.querySelector(o)!==null||e==="style"&&r.querySelector(ar(u))||e==="script"&&r.querySelector(rr(u))||(e=r.createElement("link"),ne(e,"link",t),Pt(e),r.head.appendChild(e)))}}function F1(t,e){vn.m(t,e);var n=na;if(n&&t){var r=e&&typeof e.as=="string"?e.as:"script",o='link[rel="modulepreload"][as="'+Ce(r)+'"][href="'+Ce(t)+'"]',u=o;switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":u=aa(t)}if(!Be.has(u)&&(t=x({rel:"modulepreload",href:t},e),Be.set(u,t),n.querySelector(o)===null)){switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(n.querySelector(rr(u)))return}r=n.createElement("link"),ne(r,"link",t),Pt(r),n.head.appendChild(r)}}}function W1(t,e,n){vn.S(t,e,n);var r=na;if(r&&t){var o=Mi(r).hoistableStyles,u=ia(t);e=e||"default";var h=o.get(u);if(!h){var y={loading:0,preload:null};if(h=r.querySelector(ar(u)))y.loading=5;else{t=x({rel:"stylesheet",href:t,"data-precedence":e},n),(n=Be.get(u))&&Ru(t,n);var S=h=r.createElement("link");Pt(S),ne(S,"link",t),S._p=new Promise(function(N,_){S.onload=N,S.onerror=_}),S.addEventListener("load",function(){y.loading|=1}),S.addEventListener("error",function(){y.loading|=2}),y.loading|=4,Ul(h,e,r)}h={type:"stylesheet",instance:h,count:1,state:y},o.set(u,h)}}}function $1(t,e){vn.X(t,e);var n=na;if(n&&t){var r=Mi(n).hoistableScripts,o=aa(t),u=r.get(o);u||(u=n.querySelector(rr(o)),u||(t=x({src:t,async:!0},e),(e=Be.get(o))&&zu(t,e),u=n.createElement("script"),Pt(u),ne(u,"link",t),n.head.appendChild(u)),u={type:"script",instance:u,count:1,state:null},r.set(o,u))}}function tx(t,e){vn.M(t,e);var n=na;if(n&&t){var r=Mi(n).hoistableScripts,o=aa(t),u=r.get(o);u||(u=n.querySelector(rr(o)),u||(t=x({src:t,async:!0,type:"module"},e),(e=Be.get(o))&&zu(t,e),u=n.createElement("script"),Pt(u),ne(u,"link",t),n.head.appendChild(u)),u={type:"script",instance:u,count:1,state:null},r.set(o,u))}}function Wp(t,e,n,r){var o=(o=ot.current)?kl(o):null;if(!o)throw Error(s(446));switch(t){case"meta":case"title":return null;case"style":return typeof n.precedence=="string"&&typeof n.href=="string"?(e=ia(n.href),n=Mi(o).hoistableStyles,r=n.get(e),r||(r={type:"style",instance:null,count:0,state:null},n.set(e,r)),r):{type:"void",instance:null,count:0,state:null};case"link":if(n.rel==="stylesheet"&&typeof n.href=="string"&&typeof n.precedence=="string"){t=ia(n.href);var u=Mi(o).hoistableStyles,h=u.get(t);if(h||(o=o.ownerDocument||o,h={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},u.set(t,h),(u=o.querySelector(ar(t)))&&!u._p&&(h.instance=u,h.state.loading=5),Be.has(t)||(n={rel:"preload",as:"style",href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},Be.set(t,n),u||ex(o,t,n,h.state))),e&&r===null)throw Error(s(528,""));return h}if(e&&r!==null)throw Error(s(529,""));return null;case"script":return e=n.async,n=n.src,typeof n=="string"&&e&&typeof e!="function"&&typeof e!="symbol"?(e=aa(n),n=Mi(o).hoistableScripts,r=n.get(e),r||(r={type:"script",instance:null,count:0,state:null},n.set(e,r)),r):{type:"void",instance:null,count:0,state:null};default:throw Error(s(444,t))}}function ia(t){return'href="'+Ce(t)+'"'}function ar(t){return'link[rel="stylesheet"]['+t+"]"}function $p(t){return x({},t,{"data-precedence":t.precedence,precedence:null})}function ex(t,e,n,r){t.querySelector('link[rel="preload"][as="style"]['+e+"]")?r.loading=1:(e=t.createElement("link"),r.preload=e,e.addEventListener("load",function(){return r.loading|=1}),e.addEventListener("error",function(){return r.loading|=2}),ne(e,"link",n),Pt(e),t.head.appendChild(e))}function aa(t){return'[src="'+Ce(t)+'"]'}function rr(t){return"script[async]"+t}function tm(t,e,n){if(e.count++,e.instance===null)switch(e.type){case"style":var r=t.querySelector('style[data-href~="'+Ce(n.href)+'"]');if(r)return e.instance=r,Pt(r),r;var o=x({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return r=(t.ownerDocument||t).createElement("style"),Pt(r),ne(r,"style",o),Ul(r,n.precedence,t),e.instance=r;case"stylesheet":o=ia(n.href);var u=t.querySelector(ar(o));if(u)return e.state.loading|=4,e.instance=u,Pt(u),u;r=$p(n),(o=Be.get(o))&&Ru(r,o),u=(t.ownerDocument||t).createElement("link"),Pt(u);var h=u;return h._p=new Promise(function(y,S){h.onload=y,h.onerror=S}),ne(u,"link",r),e.state.loading|=4,Ul(u,n.precedence,t),e.instance=u;case"script":return u=aa(n.src),(o=t.querySelector(rr(u)))?(e.instance=o,Pt(o),o):(r=n,(o=Be.get(u))&&(r=x({},n),zu(r,o)),t=t.ownerDocument||t,o=t.createElement("script"),Pt(o),ne(o,"link",r),t.head.appendChild(o),e.instance=o);case"void":return null;default:throw Error(s(443,e.type))}else e.type==="stylesheet"&&(e.state.loading&4)===0&&(r=e.instance,e.state.loading|=4,Ul(r,n.precedence,t));return e.instance}function Ul(t,e,n){for(var r=n.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),o=r.length?r[r.length-1]:null,u=o,h=0;h<r.length;h++){var y=r[h];if(y.dataset.precedence===e)u=y;else if(u!==o)break}u?u.parentNode.insertBefore(t,u.nextSibling):(e=n.nodeType===9?n.head:n,e.insertBefore(t,e.firstChild))}function Ru(t,e){t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=e.referrerPolicy),t.title==null&&(t.title=e.title)}function zu(t,e){t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=e.referrerPolicy),t.integrity==null&&(t.integrity=e.integrity)}var ql=null;function em(t,e,n){if(ql===null){var r=new Map,o=ql=new Map;o.set(n,r)}else o=ql,r=o.get(n),r||(r=new Map,o.set(n,r));if(r.has(t))return r;for(r.set(t,null),n=n.getElementsByTagName(t),o=0;o<n.length;o++){var u=n[o];if(!(u[Sa]||u[Wt]||t==="link"&&u.getAttribute("rel")==="stylesheet")&&u.namespaceURI!=="http://www.w3.org/2000/svg"){var h=u.getAttribute(e)||"";h=t+h;var y=r.get(h);y?y.push(u):r.set(h,[u])}}return r}function nm(t,e,n){t=t.ownerDocument||t,t.head.insertBefore(n,e==="title"?t.querySelector("head > title"):null)}function nx(t,e,n){if(n===1||e.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof e.precedence!="string"||typeof e.href!="string"||e.href==="")break;return!0;case"link":if(typeof e.rel!="string"||typeof e.href!="string"||e.href===""||e.onLoad||e.onError)break;return e.rel==="stylesheet"?(t=e.disabled,typeof e.precedence=="string"&&t==null):!0;case"script":if(e.async&&typeof e.async!="function"&&typeof e.async!="symbol"&&!e.onLoad&&!e.onError&&e.src&&typeof e.src=="string")return!0}return!1}function im(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function ix(t,e,n,r){if(n.type==="stylesheet"&&(typeof r.media!="string"||matchMedia(r.media).matches!==!1)&&(n.state.loading&4)===0){if(n.instance===null){var o=ia(r.href),u=e.querySelector(ar(o));if(u){e=u._p,e!==null&&typeof e=="object"&&typeof e.then=="function"&&(t.count++,t=Hl.bind(t),e.then(t,t)),n.state.loading|=4,n.instance=u,Pt(u);return}u=e.ownerDocument||e,r=$p(r),(o=Be.get(o))&&Ru(r,o),u=u.createElement("link"),Pt(u);var h=u;h._p=new Promise(function(y,S){h.onload=y,h.onerror=S}),ne(u,"link",r),n.instance=u}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(n,e),(e=n.state.preload)&&(n.state.loading&3)===0&&(t.count++,n=Hl.bind(t),e.addEventListener("load",n),e.addEventListener("error",n))}}var Ou=0;function ax(t,e){return t.stylesheets&&t.count===0&&Yl(t,t.stylesheets),0<t.count||0<t.imgCount?function(n){var r=setTimeout(function(){if(t.stylesheets&&Yl(t,t.stylesheets),t.unsuspend){var u=t.unsuspend;t.unsuspend=null,u()}},6e4+e);0<t.imgBytes&&Ou===0&&(Ou=62500*k1());var o=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&Yl(t,t.stylesheets),t.unsuspend)){var u=t.unsuspend;t.unsuspend=null,u()}},(t.imgBytes>Ou?50:800)+e);return t.unsuspend=n,function(){t.unsuspend=null,clearTimeout(r),clearTimeout(o)}}:null}function Hl(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)Yl(this,this.stylesheets);else if(this.unsuspend){var t=this.unsuspend;this.unsuspend=null,t()}}}var Gl=null;function Yl(t,e){t.stylesheets=null,t.unsuspend!==null&&(t.count++,Gl=new Map,e.forEach(rx,t),Gl=null,Hl.call(t))}function rx(t,e){if(!(e.state.loading&4)){var n=Gl.get(t);if(n)var r=n.get(null);else{n=new Map,Gl.set(t,n);for(var o=t.querySelectorAll("link[data-precedence],style[data-precedence]"),u=0;u<o.length;u++){var h=o[u];(h.nodeName==="LINK"||h.getAttribute("media")!=="not all")&&(n.set(h.dataset.precedence,h),r=h)}r&&n.set(null,r)}o=e.instance,h=o.getAttribute("data-precedence"),u=n.get(h)||r,u===r&&n.set(null,o),n.set(h,o),this.count++,r=Hl.bind(this),o.addEventListener("load",r),o.addEventListener("error",r),u?u.parentNode.insertBefore(o,u.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(o,t.firstChild)),e.state.loading|=4}}var lr={$$typeof:U,Provider:null,Consumer:null,_currentValue:W,_currentValue2:W,_threadCount:0};function lx(t,e,n,r,o,u,h,y,S){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=ws(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=ws(0),this.hiddenUpdates=ws(null),this.identifierPrefix=r,this.onUncaughtError=o,this.onCaughtError=u,this.onRecoverableError=h,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=S,this.incompleteTransitions=new Map}function am(t,e,n,r,o,u,h,y,S,N,_,k){return t=new lx(t,e,n,h,S,N,_,k,y),e=1,u===!0&&(e|=24),u=Se(3,null,null,e),t.current=u,u.stateNode=t,e=fo(),e.refCount++,t.pooledCache=e,e.refCount++,u.memoizedState={element:r,isDehydrated:n,cache:e},go(u),t}function rm(t){return t?(t=_i,t):_i}function lm(t,e,n,r,o,u){o=rm(o),r.context===null?r.context=o:r.pendingContext=o,r=Nn(e),r.payload={element:n},u=u===void 0?null:u,u!==null&&(r.callback=u),n=Cn(t,r,e),n!==null&&(ge(n,t,e),ka(n,t,e))}function sm(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var n=t.retryLane;t.retryLane=n!==0&&n<e?n:e}}function Vu(t,e){sm(t,e),(t=t.alternate)&&sm(t,e)}function om(t){if(t.tag===13||t.tag===31){var e=ii(t,67108864);e!==null&&ge(e,t,67108864),Vu(t,67108864)}}function um(t){if(t.tag===13||t.tag===31){var e=Ee();e=Ns(e);var n=ii(t,e);n!==null&&ge(n,t,e),Vu(t,e)}}var Xl=!0;function sx(t,e,n,r){var o=R.T;R.T=null;var u=G.p;try{G.p=2,_u(t,e,n,r)}finally{G.p=u,R.T=o}}function ox(t,e,n,r){var o=R.T;R.T=null;var u=G.p;try{G.p=8,_u(t,e,n,r)}finally{G.p=u,R.T=o}}function _u(t,e,n,r){if(Xl){var o=Lu(r);if(o===null)Su(t,e,r,Zl,n),fm(t,r);else if(cx(o,t,e,n,r))r.stopPropagation();else if(fm(t,r),e&4&&-1<ux.indexOf(t)){for(;o!==null;){var u=Ai(o);if(u!==null)switch(u.tag){case 3:if(u=u.stateNode,u.current.memoizedState.isDehydrated){var h=Wn(u.pendingLanes);if(h!==0){var y=u;for(y.pendingLanes|=2,y.entangledLanes|=2;h;){var S=1<<31-xe(h);y.entanglements[1]|=S,h&=~S}Pe(u),(Tt&6)===0&&(wl=ve()+500,tr(0))}}break;case 31:case 13:y=ii(u,2),y!==null&&ge(y,u,2),Cl(),Vu(u,2)}if(u=Lu(r),u===null&&Su(t,e,r,Zl,n),u===o)break;o=u}o!==null&&r.stopPropagation()}else Su(t,e,r,null,n)}}function Lu(t){return t=Bs(t),Bu(t)}var Zl=null;function Bu(t){if(Zl=null,t=Ti(t),t!==null){var e=f(t);if(e===null)t=null;else{var n=e.tag;if(n===13){if(t=d(e),t!==null)return t;t=null}else if(n===31){if(t=m(e),t!==null)return t;t=null}else if(n===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null)}}return Zl=t,null}function cm(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Iy()){case yf:return 2;case xf:return 8;case Vr:case Py:return 32;case bf:return 268435456;default:return 32}default:return 32}}var ku=!1,qn=null,Hn=null,Gn=null,sr=new Map,or=new Map,Yn=[],ux="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function fm(t,e){switch(t){case"focusin":case"focusout":qn=null;break;case"dragenter":case"dragleave":Hn=null;break;case"mouseover":case"mouseout":Gn=null;break;case"pointerover":case"pointerout":sr.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":or.delete(e.pointerId)}}function ur(t,e,n,r,o,u){return t===null||t.nativeEvent!==u?(t={blockedOn:e,domEventName:n,eventSystemFlags:r,nativeEvent:u,targetContainers:[o]},e!==null&&(e=Ai(e),e!==null&&om(e)),t):(t.eventSystemFlags|=r,e=t.targetContainers,o!==null&&e.indexOf(o)===-1&&e.push(o),t)}function cx(t,e,n,r,o){switch(e){case"focusin":return qn=ur(qn,t,e,n,r,o),!0;case"dragenter":return Hn=ur(Hn,t,e,n,r,o),!0;case"mouseover":return Gn=ur(Gn,t,e,n,r,o),!0;case"pointerover":var u=o.pointerId;return sr.set(u,ur(sr.get(u)||null,t,e,n,r,o)),!0;case"gotpointercapture":return u=o.pointerId,or.set(u,ur(or.get(u)||null,t,e,n,r,o)),!0}return!1}function dm(t){var e=Ti(t.target);if(e!==null){var n=f(e);if(n!==null){if(e=n.tag,e===13){if(e=d(n),e!==null){t.blockedOn=e,Ef(t.priority,function(){um(n)});return}}else if(e===31){if(e=m(n),e!==null){t.blockedOn=e,Ef(t.priority,function(){um(n)});return}}else if(e===3&&n.stateNode.current.memoizedState.isDehydrated){t.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Ql(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var n=Lu(t.nativeEvent);if(n===null){n=t.nativeEvent;var r=new n.constructor(n.type,n);Ls=r,n.target.dispatchEvent(r),Ls=null}else return e=Ai(n),e!==null&&om(e),t.blockedOn=n,!1;e.shift()}return!0}function hm(t,e,n){Ql(t)&&n.delete(e)}function fx(){ku=!1,qn!==null&&Ql(qn)&&(qn=null),Hn!==null&&Ql(Hn)&&(Hn=null),Gn!==null&&Ql(Gn)&&(Gn=null),sr.forEach(hm),or.forEach(hm)}function Kl(t,e){t.blockedOn===e&&(t.blockedOn=null,ku||(ku=!0,i.unstable_scheduleCallback(i.unstable_NormalPriority,fx)))}var Il=null;function pm(t){Il!==t&&(Il=t,i.unstable_scheduleCallback(i.unstable_NormalPriority,function(){Il===t&&(Il=null);for(var e=0;e<t.length;e+=3){var n=t[e],r=t[e+1],o=t[e+2];if(typeof r!="function"){if(Bu(r||n)===null)continue;break}var u=Ai(n);u!==null&&(t.splice(e,3),e-=3,Lo(u,{pending:!0,data:o,method:n.method,action:r},r,o))}}))}function ra(t){function e(S){return Kl(S,t)}qn!==null&&Kl(qn,t),Hn!==null&&Kl(Hn,t),Gn!==null&&Kl(Gn,t),sr.forEach(e),or.forEach(e);for(var n=0;n<Yn.length;n++){var r=Yn[n];r.blockedOn===t&&(r.blockedOn=null)}for(;0<Yn.length&&(n=Yn[0],n.blockedOn===null);)dm(n),n.blockedOn===null&&Yn.shift();if(n=(t.ownerDocument||t).$$reactFormReplay,n!=null)for(r=0;r<n.length;r+=3){var o=n[r],u=n[r+1],h=o[ce]||null;if(typeof u=="function")h||pm(n);else if(h){var y=null;if(u&&u.hasAttribute("formAction")){if(o=u,h=u[ce]||null)y=h.formAction;else if(Bu(o)!==null)continue}else y=h.action;typeof y=="function"?n[r+1]=y:(n.splice(r,3),r-=3),pm(n)}}}function mm(){function t(u){u.canIntercept&&u.info==="react-transition"&&u.intercept({handler:function(){return new Promise(function(h){return o=h})},focusReset:"manual",scroll:"manual"})}function e(){o!==null&&(o(),o=null),r||setTimeout(n,20)}function n(){if(!r&&!navigation.transition){var u=navigation.currentEntry;u&&u.url!=null&&navigation.navigate(u.url,{state:u.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var r=!1,o=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",e),navigation.addEventListener("navigateerror",e),setTimeout(n,100),function(){r=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",e),navigation.removeEventListener("navigateerror",e),o!==null&&(o(),o=null)}}}function Uu(t){this._internalRoot=t}Pl.prototype.render=Uu.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(s(409));var n=e.current,r=Ee();lm(n,r,t,e,null,null)},Pl.prototype.unmount=Uu.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;lm(t.current,2,null,t,null,null),Cl(),e[ji]=null}};function Pl(t){this._internalRoot=t}Pl.prototype.unstable_scheduleHydration=function(t){if(t){var e=Mf();t={blockedOn:null,target:t,priority:e};for(var n=0;n<Yn.length&&e!==0&&e<Yn[n].priority;n++);Yn.splice(n,0,t),n===0&&dm(t)}};var gm=a.version;if(gm!=="19.2.3")throw Error(s(527,gm,"19.2.3"));G.findDOMNode=function(t){var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(s(188)):(t=Object.keys(t).join(","),Error(s(268,t)));return t=p(e),t=t!==null?v(t):null,t=t===null?null:t.stateNode,t};var dx={bundleType:0,version:"19.2.3",rendererPackageName:"react-dom",currentDispatcherRef:R,reconcilerVersion:"19.2.3"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Jl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Jl.isDisabled&&Jl.supportsFiber)try{ya=Jl.inject(dx),ye=Jl}catch{}}return fr.createRoot=function(t,e){if(!c(t))throw Error(s(299));var n=!1,r="",o=Th,u=Ah,h=Mh;return e!=null&&(e.unstable_strictMode===!0&&(n=!0),e.identifierPrefix!==void 0&&(r=e.identifierPrefix),e.onUncaughtError!==void 0&&(o=e.onUncaughtError),e.onCaughtError!==void 0&&(u=e.onCaughtError),e.onRecoverableError!==void 0&&(h=e.onRecoverableError)),e=am(t,1,!1,null,null,n,r,null,o,u,h,mm),t[ji]=e.current,bu(t),new Uu(e)},fr.hydrateRoot=function(t,e,n){if(!c(t))throw Error(s(299));var r=!1,o="",u=Th,h=Ah,y=Mh,S=null;return n!=null&&(n.unstable_strictMode===!0&&(r=!0),n.identifierPrefix!==void 0&&(o=n.identifierPrefix),n.onUncaughtError!==void 0&&(u=n.onUncaughtError),n.onCaughtError!==void 0&&(h=n.onCaughtError),n.onRecoverableError!==void 0&&(y=n.onRecoverableError),n.formState!==void 0&&(S=n.formState)),e=am(t,1,!0,e,n??null,r,o,S,u,h,y,mm),e.context=rm(null),n=e.current,r=Ee(),r=Ns(r),o=Nn(r),o.callback=null,Cn(n,o,r),n=r,e.current.lanes=n,ba(e,n),Pe(e),t[ji]=e.current,bu(t),new Pl(e)},fr.version="19.2.3",fr}var Em;function jx(){if(Em)return Gu.exports;Em=1;function i(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(i)}catch(a){console.error(a)}}return i(),Gu.exports=Sx(),Gu.exports}var Tx=jx();const Bc=O.createContext({});function kc(i){const a=O.useRef(null);return a.current===null&&(a.current=i()),a.current}const Fg=typeof window<"u",Wg=Fg?O.useLayoutEffect:O.useEffect,ms=O.createContext(null);function Uc(i,a){i.indexOf(a)===-1&&i.push(a)}function qc(i,a){const l=i.indexOf(a);l>-1&&i.splice(l,1)}const We=(i,a,l)=>l>a?a:l<i?i:l;let Hc=()=>{};const xn={},$g=i=>/^-?(?:\d+(?:\.\d+)?|\.\d+)$/u.test(i);function tv(i){return typeof i=="object"&&i!==null}const ev=i=>/^0[^.\s]+$/u.test(i);function Gc(i){let a;return()=>(a===void 0&&(a=i()),a)}const qe=i=>i,Ax=(i,a)=>l=>a(i(l)),Nr=(...i)=>i.reduce(Ax),jr=(i,a,l)=>{const s=a-i;return s===0?1:(l-i)/s};class Yc{constructor(){this.subscriptions=[]}add(a){return Uc(this.subscriptions,a),()=>qc(this.subscriptions,a)}notify(a,l,s){const c=this.subscriptions.length;if(c)if(c===1)this.subscriptions[0](a,l,s);else for(let f=0;f<c;f++){const d=this.subscriptions[f];d&&d(a,l,s)}}getSize(){return this.subscriptions.length}clear(){this.subscriptions.length=0}}const yn=i=>i*1e3,Ue=i=>i/1e3;function nv(i,a){return a?i*(1e3/a):0}const iv=(i,a,l)=>(((1-3*l+3*a)*i+(3*l-6*a))*i+3*a)*i,Mx=1e-7,Ex=12;function wx(i,a,l,s,c){let f,d,m=0;do d=a+(l-a)/2,f=iv(d,s,c)-i,f>0?l=d:a=d;while(Math.abs(f)>Mx&&++m<Ex);return d}function Cr(i,a,l,s){if(i===a&&l===s)return qe;const c=f=>wx(f,0,1,i,l);return f=>f===0||f===1?f:iv(c(f),a,s)}const av=i=>a=>a<=.5?i(2*a)/2:(2-i(2*(1-a)))/2,rv=i=>a=>1-i(1-a),lv=Cr(.33,1.53,.69,.99),Xc=rv(lv),sv=av(Xc),ov=i=>(i*=2)<1?.5*Xc(i):.5*(2-Math.pow(2,-10*(i-1))),Zc=i=>1-Math.sin(Math.acos(i)),uv=rv(Zc),cv=av(Zc),Nx=Cr(.42,0,1,1),Cx=Cr(0,0,.58,1),fv=Cr(.42,0,.58,1),Dx=i=>Array.isArray(i)&&typeof i[0]!="number",dv=i=>Array.isArray(i)&&typeof i[0]=="number",Rx={linear:qe,easeIn:Nx,easeInOut:fv,easeOut:Cx,circIn:Zc,circInOut:cv,circOut:uv,backIn:Xc,backInOut:sv,backOut:lv,anticipate:ov},zx=i=>typeof i=="string",wm=i=>{if(dv(i)){Hc(i.length===4);const[a,l,s,c]=i;return Cr(a,l,s,c)}else if(zx(i))return Rx[i];return i},Fl=["setup","read","resolveKeyframes","preUpdate","update","preRender","render","postRender"];function Ox(i,a){let l=new Set,s=new Set,c=!1,f=!1;const d=new WeakSet;let m={delta:0,timestamp:0,isProcessing:!1};function g(v){d.has(v)&&(p.schedule(v),i()),v(m)}const p={schedule:(v,x=!1,j=!1)=>{const E=j&&c?l:s;return x&&d.add(v),E.has(v)||E.add(v),v},cancel:v=>{s.delete(v),d.delete(v)},process:v=>{if(m=v,c){f=!0;return}c=!0,[l,s]=[s,l],l.forEach(g),l.clear(),c=!1,f&&(f=!1,p.process(v))}};return p}const Vx=40;function hv(i,a){let l=!1,s=!0;const c={delta:0,timestamp:0,isProcessing:!1},f=()=>l=!0,d=Fl.reduce((U,P)=>(U[P]=Ox(f),U),{}),{setup:m,read:g,resolveKeyframes:p,preUpdate:v,update:x,preRender:j,render:C,postRender:E}=d,L=()=>{const U=xn.useManualTiming?c.timestamp:performance.now();l=!1,xn.useManualTiming||(c.delta=s?1e3/60:Math.max(Math.min(U-c.timestamp,Vx),1)),c.timestamp=U,c.isProcessing=!0,m.process(c),g.process(c),p.process(c),v.process(c),x.process(c),j.process(c),C.process(c),E.process(c),c.isProcessing=!1,l&&a&&(s=!1,i(L))},H=()=>{l=!0,s=!0,c.isProcessing||i(L)};return{schedule:Fl.reduce((U,P)=>{const X=d[P];return U[P]=(F,Z=!1,J=!1)=>(l||H(),X.schedule(F,Z,J)),U},{}),cancel:U=>{for(let P=0;P<Fl.length;P++)d[Fl[P]].cancel(U)},state:c,steps:d}}const{schedule:zt,cancel:In,state:ie,steps:Qu}=hv(typeof requestAnimationFrame<"u"?requestAnimationFrame:qe,!0);let is;function _x(){is=void 0}const oe={now:()=>(is===void 0&&oe.set(ie.isProcessing||xn.useManualTiming?ie.timestamp:performance.now()),is),set:i=>{is=i,queueMicrotask(_x)}},pv=i=>a=>typeof a=="string"&&a.startsWith(i),mv=pv("--"),Lx=pv("var(--"),Qc=i=>Lx(i)?Bx.test(i.split("/*")[0].trim()):!1,Bx=/var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu;function Nm(i){return typeof i!="string"?!1:i.split("/*")[0].includes("var(--")}const pa={test:i=>typeof i=="number",parse:parseFloat,transform:i=>i},Tr={...pa,transform:i=>We(0,1,i)},Wl={...pa,default:1},vr=i=>Math.round(i*1e5)/1e5,Kc=/-?(?:\d+(?:\.\d+)?|\.\d+)/gu;function kx(i){return i==null}const Ux=/^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))$/iu,Ic=(i,a)=>l=>!!(typeof l=="string"&&Ux.test(l)&&l.startsWith(i)||a&&!kx(l)&&Object.prototype.hasOwnProperty.call(l,a)),gv=(i,a,l)=>s=>{if(typeof s!="string")return s;const[c,f,d,m]=s.match(Kc);return{[i]:parseFloat(c),[a]:parseFloat(f),[l]:parseFloat(d),alpha:m!==void 0?parseFloat(m):1}},qx=i=>We(0,255,i),Ku={...pa,transform:i=>Math.round(qx(i))},xi={test:Ic("rgb","red"),parse:gv("red","green","blue"),transform:({red:i,green:a,blue:l,alpha:s=1})=>"rgba("+Ku.transform(i)+", "+Ku.transform(a)+", "+Ku.transform(l)+", "+vr(Tr.transform(s))+")"};function Hx(i){let a="",l="",s="",c="";return i.length>5?(a=i.substring(1,3),l=i.substring(3,5),s=i.substring(5,7),c=i.substring(7,9)):(a=i.substring(1,2),l=i.substring(2,3),s=i.substring(3,4),c=i.substring(4,5),a+=a,l+=l,s+=s,c+=c),{red:parseInt(a,16),green:parseInt(l,16),blue:parseInt(s,16),alpha:c?parseInt(c,16)/255:1}}const pc={test:Ic("#"),parse:Hx,transform:xi.transform},Dr=i=>({test:a=>typeof a=="string"&&a.endsWith(i)&&a.split(" ").length===1,parse:parseFloat,transform:a=>`${a}${i}`}),Zn=Dr("deg"),Je=Dr("%"),$=Dr("px"),Gx=Dr("vh"),Yx=Dr("vw"),Cm={...Je,parse:i=>Je.parse(i)/100,transform:i=>Je.transform(i*100)},la={test:Ic("hsl","hue"),parse:gv("hue","saturation","lightness"),transform:({hue:i,saturation:a,lightness:l,alpha:s=1})=>"hsla("+Math.round(i)+", "+Je.transform(vr(a))+", "+Je.transform(vr(l))+", "+vr(Tr.transform(s))+")"},Qt={test:i=>xi.test(i)||pc.test(i)||la.test(i),parse:i=>xi.test(i)?xi.parse(i):la.test(i)?la.parse(i):pc.parse(i),transform:i=>typeof i=="string"?i:i.hasOwnProperty("red")?xi.transform(i):la.transform(i),getAnimatableNone:i=>{const a=Qt.parse(i);return a.alpha=0,Qt.transform(a)}},Xx=/(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))/giu;function Zx(i){return isNaN(i)&&typeof i=="string"&&(i.match(Kc)?.length||0)+(i.match(Xx)?.length||0)>0}const vv="number",yv="color",Qx="var",Kx="var(",Dm="${}",Ix=/var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)/giu;function Ar(i){const a=i.toString(),l=[],s={color:[],number:[],var:[]},c=[];let f=0;const m=a.replace(Ix,g=>(Qt.test(g)?(s.color.push(f),c.push(yv),l.push(Qt.parse(g))):g.startsWith(Kx)?(s.var.push(f),c.push(Qx),l.push(g)):(s.number.push(f),c.push(vv),l.push(parseFloat(g))),++f,Dm)).split(Dm);return{values:l,split:m,indexes:s,types:c}}function xv(i){return Ar(i).values}function bv(i){const{split:a,types:l}=Ar(i),s=a.length;return c=>{let f="";for(let d=0;d<s;d++)if(f+=a[d],c[d]!==void 0){const m=l[d];m===vv?f+=vr(c[d]):m===yv?f+=Qt.transform(c[d]):f+=c[d]}return f}}const Px=i=>typeof i=="number"?0:Qt.test(i)?Qt.getAnimatableNone(i):i;function Jx(i){const a=xv(i);return bv(i)(a.map(Px))}const Pn={test:Zx,parse:xv,createTransformer:bv,getAnimatableNone:Jx};function Iu(i,a,l){return l<0&&(l+=1),l>1&&(l-=1),l<1/6?i+(a-i)*6*l:l<1/2?a:l<2/3?i+(a-i)*(2/3-l)*6:i}function Fx({hue:i,saturation:a,lightness:l,alpha:s}){i/=360,a/=100,l/=100;let c=0,f=0,d=0;if(!a)c=f=d=l;else{const m=l<.5?l*(1+a):l+a-l*a,g=2*l-m;c=Iu(g,m,i+1/3),f=Iu(g,m,i),d=Iu(g,m,i-1/3)}return{red:Math.round(c*255),green:Math.round(f*255),blue:Math.round(d*255),alpha:s}}function ss(i,a){return l=>l>0?a:i}const Vt=(i,a,l)=>i+(a-i)*l,Pu=(i,a,l)=>{const s=i*i,c=l*(a*a-s)+s;return c<0?0:Math.sqrt(c)},Wx=[pc,xi,la],$x=i=>Wx.find(a=>a.test(i));function Rm(i){const a=$x(i);if(!a)return!1;let l=a.parse(i);return a===la&&(l=Fx(l)),l}const zm=(i,a)=>{const l=Rm(i),s=Rm(a);if(!l||!s)return ss(i,a);const c={...l};return f=>(c.red=Pu(l.red,s.red,f),c.green=Pu(l.green,s.green,f),c.blue=Pu(l.blue,s.blue,f),c.alpha=Vt(l.alpha,s.alpha,f),xi.transform(c))},mc=new Set(["none","hidden"]);function tb(i,a){return mc.has(i)?l=>l<=0?i:a:l=>l>=1?a:i}function eb(i,a){return l=>Vt(i,a,l)}function Pc(i){return typeof i=="number"?eb:typeof i=="string"?Qc(i)?ss:Qt.test(i)?zm:ab:Array.isArray(i)?Sv:typeof i=="object"?Qt.test(i)?zm:nb:ss}function Sv(i,a){const l=[...i],s=l.length,c=i.map((f,d)=>Pc(f)(f,a[d]));return f=>{for(let d=0;d<s;d++)l[d]=c[d](f);return l}}function nb(i,a){const l={...i,...a},s={};for(const c in l)i[c]!==void 0&&a[c]!==void 0&&(s[c]=Pc(i[c])(i[c],a[c]));return c=>{for(const f in s)l[f]=s[f](c);return l}}function ib(i,a){const l=[],s={color:0,var:0,number:0};for(let c=0;c<a.values.length;c++){const f=a.types[c],d=i.indexes[f][s[f]],m=i.values[d]??0;l[c]=m,s[f]++}return l}const ab=(i,a)=>{const l=Pn.createTransformer(a),s=Ar(i),c=Ar(a);return s.indexes.var.length===c.indexes.var.length&&s.indexes.color.length===c.indexes.color.length&&s.indexes.number.length>=c.indexes.number.length?mc.has(i)&&!c.values.length||mc.has(a)&&!s.values.length?tb(i,a):Nr(Sv(ib(s,c),c.values),l):ss(i,a)};function jv(i,a,l){return typeof i=="number"&&typeof a=="number"&&typeof l=="number"?Vt(i,a,l):Pc(i)(i,a)}const rb=i=>{const a=({timestamp:l})=>i(l);return{start:(l=!0)=>zt.update(a,l),stop:()=>In(a),now:()=>ie.isProcessing?ie.timestamp:oe.now()}},Tv=(i,a,l=10)=>{let s="";const c=Math.max(Math.round(a/l),2);for(let f=0;f<c;f++)s+=Math.round(i(f/(c-1))*1e4)/1e4+", ";return`linear(${s.substring(0,s.length-2)})`},os=2e4;function Jc(i){let a=0;const l=50;let s=i.next(a);for(;!s.done&&a<os;)a+=l,s=i.next(a);return a>=os?1/0:a}function lb(i,a=100,l){const s=l({...i,keyframes:[0,a]}),c=Math.min(Jc(s),os);return{type:"keyframes",ease:f=>s.next(c*f).value/a,duration:Ue(c)}}const sb=5;function Av(i,a,l){const s=Math.max(a-sb,0);return nv(l-i(s),a-s)}const Bt={stiffness:100,damping:10,mass:1,velocity:0,duration:800,bounce:.3,visualDuration:.3,restSpeed:{granular:.01,default:2},restDelta:{granular:.005,default:.5},minDuration:.01,maxDuration:10,minDamping:.05,maxDamping:1},Ju=.001;function ob({duration:i=Bt.duration,bounce:a=Bt.bounce,velocity:l=Bt.velocity,mass:s=Bt.mass}){let c,f,d=1-a;d=We(Bt.minDamping,Bt.maxDamping,d),i=We(Bt.minDuration,Bt.maxDuration,Ue(i)),d<1?(c=p=>{const v=p*d,x=v*i,j=v-l,C=gc(p,d),E=Math.exp(-x);return Ju-j/C*E},f=p=>{const x=p*d*i,j=x*l+l,C=Math.pow(d,2)*Math.pow(p,2)*i,E=Math.exp(-x),L=gc(Math.pow(p,2),d);return(-c(p)+Ju>0?-1:1)*((j-C)*E)/L}):(c=p=>{const v=Math.exp(-p*i),x=(p-l)*i+1;return-Ju+v*x},f=p=>{const v=Math.exp(-p*i),x=(l-p)*(i*i);return v*x});const m=5/i,g=cb(c,f,m);if(i=yn(i),isNaN(g))return{stiffness:Bt.stiffness,damping:Bt.damping,duration:i};{const p=Math.pow(g,2)*s;return{stiffness:p,damping:d*2*Math.sqrt(s*p),duration:i}}}const ub=12;function cb(i,a,l){let s=l;for(let c=1;c<ub;c++)s=s-i(s)/a(s);return s}function gc(i,a){return i*Math.sqrt(1-a*a)}const fb=["duration","bounce"],db=["stiffness","damping","mass"];function Om(i,a){return a.some(l=>i[l]!==void 0)}function hb(i){let a={velocity:Bt.velocity,stiffness:Bt.stiffness,damping:Bt.damping,mass:Bt.mass,isResolvedFromDuration:!1,...i};if(!Om(i,db)&&Om(i,fb))if(i.visualDuration){const l=i.visualDuration,s=2*Math.PI/(l*1.2),c=s*s,f=2*We(.05,1,1-(i.bounce||0))*Math.sqrt(c);a={...a,mass:Bt.mass,stiffness:c,damping:f}}else{const l=ob(i);a={...a,...l,mass:Bt.mass},a.isResolvedFromDuration=!0}return a}function us(i=Bt.visualDuration,a=Bt.bounce){const l=typeof i!="object"?{visualDuration:i,keyframes:[0,1],bounce:a}:i;let{restSpeed:s,restDelta:c}=l;const f=l.keyframes[0],d=l.keyframes[l.keyframes.length-1],m={done:!1,value:f},{stiffness:g,damping:p,mass:v,duration:x,velocity:j,isResolvedFromDuration:C}=hb({...l,velocity:-Ue(l.velocity||0)}),E=j||0,L=p/(2*Math.sqrt(g*v)),H=d-f,q=Ue(Math.sqrt(g/v)),Y=Math.abs(H)<5;s||(s=Y?Bt.restSpeed.granular:Bt.restSpeed.default),c||(c=Y?Bt.restDelta.granular:Bt.restDelta.default);let U;if(L<1){const X=gc(q,L);U=F=>{const Z=Math.exp(-L*q*F);return d-Z*((E+L*q*H)/X*Math.sin(X*F)+H*Math.cos(X*F))}}else if(L===1)U=X=>d-Math.exp(-q*X)*(H+(E+q*H)*X);else{const X=q*Math.sqrt(L*L-1);U=F=>{const Z=Math.exp(-L*q*F),J=Math.min(X*F,300);return d-Z*((E+L*q*H)*Math.sinh(J)+X*H*Math.cosh(J))/X}}const P={calculatedDuration:C&&x||null,next:X=>{const F=U(X);if(C)m.done=X>=x;else{let Z=X===0?E:0;L<1&&(Z=X===0?yn(E):Av(U,X,F));const J=Math.abs(Z)<=s,rt=Math.abs(d-F)<=c;m.done=J&&rt}return m.value=m.done?d:F,m},toString:()=>{const X=Math.min(Jc(P),os),F=Tv(Z=>P.next(X*Z).value,X,30);return X+"ms "+F},toTransition:()=>{}};return P}us.applyToOptions=i=>{const a=lb(i,100,us);return i.ease=a.ease,i.duration=yn(a.duration),i.type="keyframes",i};function vc({keyframes:i,velocity:a=0,power:l=.8,timeConstant:s=325,bounceDamping:c=10,bounceStiffness:f=500,modifyTarget:d,min:m,max:g,restDelta:p=.5,restSpeed:v}){const x=i[0],j={done:!1,value:x},C=J=>m!==void 0&&J<m||g!==void 0&&J>g,E=J=>m===void 0?g:g===void 0||Math.abs(m-J)<Math.abs(g-J)?m:g;let L=l*a;const H=x+L,q=d===void 0?H:d(H);q!==H&&(L=q-x);const Y=J=>-L*Math.exp(-J/s),U=J=>q+Y(J),P=J=>{const rt=Y(J),at=U(J);j.done=Math.abs(rt)<=p,j.value=j.done?q:at};let X,F;const Z=J=>{C(j.value)&&(X=J,F=us({keyframes:[j.value,E(j.value)],velocity:Av(U,J,j.value),damping:c,stiffness:f,restDelta:p,restSpeed:v}))};return Z(0),{calculatedDuration:null,next:J=>{let rt=!1;return!F&&X===void 0&&(rt=!0,P(J),Z(J)),X!==void 0&&J>=X?F.next(J-X):(!rt&&P(J),j)}}}function pb(i,a,l){const s=[],c=l||xn.mix||jv,f=i.length-1;for(let d=0;d<f;d++){let m=c(i[d],i[d+1]);if(a){const g=Array.isArray(a)?a[d]||qe:a;m=Nr(g,m)}s.push(m)}return s}function mb(i,a,{clamp:l=!0,ease:s,mixer:c}={}){const f=i.length;if(Hc(f===a.length),f===1)return()=>a[0];if(f===2&&a[0]===a[1])return()=>a[1];const d=i[0]===i[1];i[0]>i[f-1]&&(i=[...i].reverse(),a=[...a].reverse());const m=pb(a,s,c),g=m.length,p=v=>{if(d&&v<i[0])return a[0];let x=0;if(g>1)for(;x<i.length-2&&!(v<i[x+1]);x++);const j=jr(i[x],i[x+1],v);return m[x](j)};return l?v=>p(We(i[0],i[f-1],v)):p}function gb(i,a){const l=i[i.length-1];for(let s=1;s<=a;s++){const c=jr(0,a,s);i.push(Vt(l,1,c))}}function vb(i){const a=[0];return gb(a,i.length-1),a}function yb(i,a){return i.map(l=>l*a)}function xb(i,a){return i.map(()=>a||fv).splice(0,i.length-1)}function yr({duration:i=300,keyframes:a,times:l,ease:s="easeInOut"}){const c=Dx(s)?s.map(wm):wm(s),f={done:!1,value:a[0]},d=yb(l&&l.length===a.length?l:vb(a),i),m=mb(d,a,{ease:Array.isArray(c)?c:xb(a,c)});return{calculatedDuration:i,next:g=>(f.value=m(g),f.done=g>=i,f)}}const bb=i=>i!==null;function Fc(i,{repeat:a,repeatType:l="loop"},s,c=1){const f=i.filter(bb),m=c<0||a&&l!=="loop"&&a%2===1?0:f.length-1;return!m||s===void 0?f[m]:s}const Sb={decay:vc,inertia:vc,tween:yr,keyframes:yr,spring:us};function Mv(i){typeof i.type=="string"&&(i.type=Sb[i.type])}class Wc{constructor(){this.updateFinished()}get finished(){return this._finished}updateFinished(){this._finished=new Promise(a=>{this.resolve=a})}notifyFinished(){this.resolve()}then(a,l){return this.finished.then(a,l)}}const jb=i=>i/100;class $c extends Wc{constructor(a){super(),this.state="idle",this.startTime=null,this.isStopped=!1,this.currentTime=0,this.holdTime=null,this.playbackSpeed=1,this.stop=()=>{const{motionValue:l}=this.options;l&&l.updatedAt!==oe.now()&&this.tick(oe.now()),this.isStopped=!0,this.state!=="idle"&&(this.teardown(),this.options.onStop?.())},this.options=a,this.initAnimation(),this.play(),a.autoplay===!1&&this.pause()}initAnimation(){const{options:a}=this;Mv(a);const{type:l=yr,repeat:s=0,repeatDelay:c=0,repeatType:f,velocity:d=0}=a;let{keyframes:m}=a;const g=l||yr;g!==yr&&typeof m[0]!="number"&&(this.mixKeyframes=Nr(jb,jv(m[0],m[1])),m=[0,100]);const p=g({...a,keyframes:m});f==="mirror"&&(this.mirroredGenerator=g({...a,keyframes:[...m].reverse(),velocity:-d})),p.calculatedDuration===null&&(p.calculatedDuration=Jc(p));const{calculatedDuration:v}=p;this.calculatedDuration=v,this.resolvedDuration=v+c,this.totalDuration=this.resolvedDuration*(s+1)-c,this.generator=p}updateTime(a){const l=Math.round(a-this.startTime)*this.playbackSpeed;this.holdTime!==null?this.currentTime=this.holdTime:this.currentTime=l}tick(a,l=!1){const{generator:s,totalDuration:c,mixKeyframes:f,mirroredGenerator:d,resolvedDuration:m,calculatedDuration:g}=this;if(this.startTime===null)return s.next(0);const{delay:p=0,keyframes:v,repeat:x,repeatType:j,repeatDelay:C,type:E,onUpdate:L,finalKeyframe:H}=this.options;this.speed>0?this.startTime=Math.min(this.startTime,a):this.speed<0&&(this.startTime=Math.min(a-c/this.speed,this.startTime)),l?this.currentTime=a:this.updateTime(a);const q=this.currentTime-p*(this.playbackSpeed>=0?1:-1),Y=this.playbackSpeed>=0?q<0:q>c;this.currentTime=Math.max(q,0),this.state==="finished"&&this.holdTime===null&&(this.currentTime=c);let U=this.currentTime,P=s;if(x){const J=Math.min(this.currentTime,c)/m;let rt=Math.floor(J),at=J%1;!at&&J>=1&&(at=1),at===1&&rt--,rt=Math.min(rt,x+1),rt%2&&(j==="reverse"?(at=1-at,C&&(at-=C/m)):j==="mirror"&&(P=d)),U=We(0,1,at)*m}const X=Y?{done:!1,value:v[0]}:P.next(U);f&&(X.value=f(X.value));let{done:F}=X;!Y&&g!==null&&(F=this.playbackSpeed>=0?this.currentTime>=c:this.currentTime<=0);const Z=this.holdTime===null&&(this.state==="finished"||this.state==="running"&&F);return Z&&E!==vc&&(X.value=Fc(v,this.options,H,this.speed)),L&&L(X.value),Z&&this.finish(),X}then(a,l){return this.finished.then(a,l)}get duration(){return Ue(this.calculatedDuration)}get iterationDuration(){const{delay:a=0}=this.options||{};return this.duration+Ue(a)}get time(){return Ue(this.currentTime)}set time(a){a=yn(a),this.currentTime=a,this.startTime===null||this.holdTime!==null||this.playbackSpeed===0?this.holdTime=a:this.driver&&(this.startTime=this.driver.now()-a/this.playbackSpeed),this.driver?.start(!1)}get speed(){return this.playbackSpeed}set speed(a){this.updateTime(oe.now());const l=this.playbackSpeed!==a;this.playbackSpeed=a,l&&(this.time=Ue(this.currentTime))}play(){if(this.isStopped)return;const{driver:a=rb,startTime:l}=this.options;this.driver||(this.driver=a(c=>this.tick(c))),this.options.onPlay?.();const s=this.driver.now();this.state==="finished"?(this.updateFinished(),this.startTime=s):this.holdTime!==null?this.startTime=s-this.holdTime:this.startTime||(this.startTime=l??s),this.state==="finished"&&this.speed<0&&(this.startTime+=this.calculatedDuration),this.holdTime=null,this.state="running",this.driver.start()}pause(){this.state="paused",this.updateTime(oe.now()),this.holdTime=this.currentTime}complete(){this.state!=="running"&&this.play(),this.state="finished",this.holdTime=null}finish(){this.notifyFinished(),this.teardown(),this.state="finished",this.options.onComplete?.()}cancel(){this.holdTime=null,this.startTime=0,this.tick(0),this.teardown(),this.options.onCancel?.()}teardown(){this.state="idle",this.stopDriver(),this.startTime=this.holdTime=null}stopDriver(){this.driver&&(this.driver.stop(),this.driver=void 0)}sample(a){return this.startTime=0,this.tick(a,!0)}attachTimeline(a){return this.options.allowFlatten&&(this.options.type="keyframes",this.options.ease="linear",this.initAnimation()),this.driver?.stop(),a.observe(this)}}function Tb(i){for(let a=1;a<i.length;a++)i[a]??(i[a]=i[a-1])}const bi=i=>i*180/Math.PI,yc=i=>{const a=bi(Math.atan2(i[1],i[0]));return xc(a)},Ab={x:4,y:5,translateX:4,translateY:5,scaleX:0,scaleY:3,scale:i=>(Math.abs(i[0])+Math.abs(i[3]))/2,rotate:yc,rotateZ:yc,skewX:i=>bi(Math.atan(i[1])),skewY:i=>bi(Math.atan(i[2])),skew:i=>(Math.abs(i[1])+Math.abs(i[2]))/2},xc=i=>(i=i%360,i<0&&(i+=360),i),Vm=yc,_m=i=>Math.sqrt(i[0]*i[0]+i[1]*i[1]),Lm=i=>Math.sqrt(i[4]*i[4]+i[5]*i[5]),Mb={x:12,y:13,z:14,translateX:12,translateY:13,translateZ:14,scaleX:_m,scaleY:Lm,scale:i=>(_m(i)+Lm(i))/2,rotateX:i=>xc(bi(Math.atan2(i[6],i[5]))),rotateY:i=>xc(bi(Math.atan2(-i[2],i[0]))),rotateZ:Vm,rotate:Vm,skewX:i=>bi(Math.atan(i[4])),skewY:i=>bi(Math.atan(i[1])),skew:i=>(Math.abs(i[1])+Math.abs(i[4]))/2};function bc(i){return i.includes("scale")?1:0}function Sc(i,a){if(!i||i==="none")return bc(a);const l=i.match(/^matrix3d\(([-\d.e\s,]+)\)$/u);let s,c;if(l)s=Mb,c=l;else{const m=i.match(/^matrix\(([-\d.e\s,]+)\)$/u);s=Ab,c=m}if(!c)return bc(a);const f=s[a],d=c[1].split(",").map(wb);return typeof f=="function"?f(d):d[f]}const Eb=(i,a)=>{const{transform:l="none"}=getComputedStyle(i);return Sc(l,a)};function wb(i){return parseFloat(i.trim())}const ma=["transformPerspective","x","y","z","translateX","translateY","translateZ","scale","scaleX","scaleY","rotate","rotateX","rotateY","rotateZ","skew","skewX","skewY"],ga=new Set(ma),Bm=i=>i===pa||i===$,Nb=new Set(["x","y","z"]),Cb=ma.filter(i=>!Nb.has(i));function Db(i){const a=[];return Cb.forEach(l=>{const s=i.getValue(l);s!==void 0&&(a.push([l,s.get()]),s.set(l.startsWith("scale")?1:0))}),a}const Qn={width:({x:i},{paddingLeft:a="0",paddingRight:l="0"})=>i.max-i.min-parseFloat(a)-parseFloat(l),height:({y:i},{paddingTop:a="0",paddingBottom:l="0"})=>i.max-i.min-parseFloat(a)-parseFloat(l),top:(i,{top:a})=>parseFloat(a),left:(i,{left:a})=>parseFloat(a),bottom:({y:i},{top:a})=>parseFloat(a)+(i.max-i.min),right:({x:i},{left:a})=>parseFloat(a)+(i.max-i.min),x:(i,{transform:a})=>Sc(a,"x"),y:(i,{transform:a})=>Sc(a,"y")};Qn.translateX=Qn.x;Qn.translateY=Qn.y;const Si=new Set;let jc=!1,Tc=!1,Ac=!1;function Ev(){if(Tc){const i=Array.from(Si).filter(s=>s.needsMeasurement),a=new Set(i.map(s=>s.element)),l=new Map;a.forEach(s=>{const c=Db(s);c.length&&(l.set(s,c),s.render())}),i.forEach(s=>s.measureInitialState()),a.forEach(s=>{s.render();const c=l.get(s);c&&c.forEach(([f,d])=>{s.getValue(f)?.set(d)})}),i.forEach(s=>s.measureEndState()),i.forEach(s=>{s.suspendedScrollY!==void 0&&window.scrollTo(0,s.suspendedScrollY)})}Tc=!1,jc=!1,Si.forEach(i=>i.complete(Ac)),Si.clear()}function wv(){Si.forEach(i=>{i.readKeyframes(),i.needsMeasurement&&(Tc=!0)})}function Rb(){Ac=!0,wv(),Ev(),Ac=!1}class tf{constructor(a,l,s,c,f,d=!1){this.state="pending",this.isAsync=!1,this.needsMeasurement=!1,this.unresolvedKeyframes=[...a],this.onComplete=l,this.name=s,this.motionValue=c,this.element=f,this.isAsync=d}scheduleResolve(){this.state="scheduled",this.isAsync?(Si.add(this),jc||(jc=!0,zt.read(wv),zt.resolveKeyframes(Ev))):(this.readKeyframes(),this.complete())}readKeyframes(){const{unresolvedKeyframes:a,name:l,element:s,motionValue:c}=this;if(a[0]===null){const f=c?.get(),d=a[a.length-1];if(f!==void 0)a[0]=f;else if(s&&l){const m=s.readValue(l,d);m!=null&&(a[0]=m)}a[0]===void 0&&(a[0]=d),c&&f===void 0&&c.set(a[0])}Tb(a)}setFinalKeyframe(){}measureInitialState(){}renderEndStyles(){}measureEndState(){}complete(a=!1){this.state="complete",this.onComplete(this.unresolvedKeyframes,this.finalKeyframe,a),Si.delete(this)}cancel(){this.state==="scheduled"&&(Si.delete(this),this.state="pending")}resume(){this.state==="pending"&&this.scheduleResolve()}}const zb=i=>i.startsWith("--");function Ob(i,a,l){zb(a)?i.style.setProperty(a,l):i.style[a]=l}const Vb=Gc(()=>window.ScrollTimeline!==void 0),_b={};function Lb(i,a){const l=Gc(i);return()=>_b[a]??l()}const Nv=Lb(()=>{try{document.createElement("div").animate({opacity:0},{easing:"linear(0, 1)"})}catch{return!1}return!0},"linearEasing"),pr=([i,a,l,s])=>`cubic-bezier(${i}, ${a}, ${l}, ${s})`,km={linear:"linear",ease:"ease",easeIn:"ease-in",easeOut:"ease-out",easeInOut:"ease-in-out",circIn:pr([0,.65,.55,1]),circOut:pr([.55,0,1,.45]),backIn:pr([.31,.01,.66,-.59]),backOut:pr([.33,1.53,.69,.99])};function Cv(i,a){if(i)return typeof i=="function"?Nv()?Tv(i,a):"ease-out":dv(i)?pr(i):Array.isArray(i)?i.map(l=>Cv(l,a)||km.easeOut):km[i]}function Bb(i,a,l,{delay:s=0,duration:c=300,repeat:f=0,repeatType:d="loop",ease:m="easeOut",times:g}={},p=void 0){const v={[a]:l};g&&(v.offset=g);const x=Cv(m,c);Array.isArray(x)&&(v.easing=x);const j={delay:s,duration:c,easing:Array.isArray(x)?"linear":x,fill:"both",iterations:f+1,direction:d==="reverse"?"alternate":"normal"};return p&&(j.pseudoElement=p),i.animate(v,j)}function Dv(i){return typeof i=="function"&&"applyToOptions"in i}function kb({type:i,...a}){return Dv(i)&&Nv()?i.applyToOptions(a):(a.duration??(a.duration=300),a.ease??(a.ease="easeOut"),a)}class Ub extends Wc{constructor(a){if(super(),this.finishedTime=null,this.isStopped=!1,this.manualStartTime=null,!a)return;const{element:l,name:s,keyframes:c,pseudoElement:f,allowFlatten:d=!1,finalKeyframe:m,onComplete:g}=a;this.isPseudoElement=!!f,this.allowFlatten=d,this.options=a,Hc(typeof a.type!="string");const p=kb(a);this.animation=Bb(l,s,c,p,f),p.autoplay===!1&&this.animation.pause(),this.animation.onfinish=()=>{if(this.finishedTime=this.time,!f){const v=Fc(c,this.options,m,this.speed);this.updateMotionValue?this.updateMotionValue(v):Ob(l,s,v),this.animation.cancel()}g?.(),this.notifyFinished()}}play(){this.isStopped||(this.manualStartTime=null,this.animation.play(),this.state==="finished"&&this.updateFinished())}pause(){this.animation.pause()}complete(){this.animation.finish?.()}cancel(){try{this.animation.cancel()}catch{}}stop(){if(this.isStopped)return;this.isStopped=!0;const{state:a}=this;a==="idle"||a==="finished"||(this.updateMotionValue?this.updateMotionValue():this.commitStyles(),this.isPseudoElement||this.cancel())}commitStyles(){this.isPseudoElement||this.animation.commitStyles?.()}get duration(){const a=this.animation.effect?.getComputedTiming?.().duration||0;return Ue(Number(a))}get iterationDuration(){const{delay:a=0}=this.options||{};return this.duration+Ue(a)}get time(){return Ue(Number(this.animation.currentTime)||0)}set time(a){this.manualStartTime=null,this.finishedTime=null,this.animation.currentTime=yn(a)}get speed(){return this.animation.playbackRate}set speed(a){a<0&&(this.finishedTime=null),this.animation.playbackRate=a}get state(){return this.finishedTime!==null?"finished":this.animation.playState}get startTime(){return this.manualStartTime??Number(this.animation.startTime)}set startTime(a){this.manualStartTime=this.animation.startTime=a}attachTimeline({timeline:a,observe:l}){return this.allowFlatten&&this.animation.effect?.updateTiming({easing:"linear"}),this.animation.onfinish=null,a&&Vb()?(this.animation.timeline=a,qe):l(this)}}const Rv={anticipate:ov,backInOut:sv,circInOut:cv};function qb(i){return i in Rv}function Hb(i){typeof i.ease=="string"&&qb(i.ease)&&(i.ease=Rv[i.ease])}const Fu=10;class Gb extends Ub{constructor(a){Hb(a),Mv(a),super(a),a.startTime!==void 0&&(this.startTime=a.startTime),this.options=a}updateMotionValue(a){const{motionValue:l,onUpdate:s,onComplete:c,element:f,...d}=this.options;if(!l)return;if(a!==void 0){l.set(a);return}const m=new $c({...d,autoplay:!1}),g=Math.max(Fu,oe.now()-this.startTime),p=We(0,Fu,g-Fu);l.setWithVelocity(m.sample(Math.max(0,g-p)).value,m.sample(g).value,p),m.stop()}}const Um=(i,a)=>a==="zIndex"?!1:!!(typeof i=="number"||Array.isArray(i)||typeof i=="string"&&(Pn.test(i)||i==="0")&&!i.startsWith("url("));function Yb(i){const a=i[0];if(i.length===1)return!0;for(let l=0;l<i.length;l++)if(i[l]!==a)return!0}function Xb(i,a,l,s){const c=i[0];if(c===null)return!1;if(a==="display"||a==="visibility")return!0;const f=i[i.length-1],d=Um(c,a),m=Um(f,a);return!d||!m?!1:Yb(i)||(l==="spring"||Dv(l))&&s}function Mc(i){i.duration=0,i.type="keyframes"}const Zb=new Set(["opacity","clipPath","filter","transform"]),Qb=Gc(()=>Object.hasOwnProperty.call(Element.prototype,"animate"));function Kb(i){const{motionValue:a,name:l,repeatDelay:s,repeatType:c,damping:f,type:d}=i;if(!(a?.owner?.current instanceof HTMLElement))return!1;const{onUpdate:g,transformTemplate:p}=a.owner.getProps();return Qb()&&l&&Zb.has(l)&&(l!=="transform"||!p)&&!g&&!s&&c!=="mirror"&&f!==0&&d!=="inertia"}const Ib=40;class Pb extends Wc{constructor({autoplay:a=!0,delay:l=0,type:s="keyframes",repeat:c=0,repeatDelay:f=0,repeatType:d="loop",keyframes:m,name:g,motionValue:p,element:v,...x}){super(),this.stop=()=>{this._animation&&(this._animation.stop(),this.stopTimeline?.()),this.keyframeResolver?.cancel()},this.createdAt=oe.now();const j={autoplay:a,delay:l,type:s,repeat:c,repeatDelay:f,repeatType:d,name:g,motionValue:p,element:v,...x},C=v?.KeyframeResolver||tf;this.keyframeResolver=new C(m,(E,L,H)=>this.onKeyframesResolved(E,L,j,!H),g,p,v),this.keyframeResolver?.scheduleResolve()}onKeyframesResolved(a,l,s,c){this.keyframeResolver=void 0;const{name:f,type:d,velocity:m,delay:g,isHandoff:p,onUpdate:v}=s;this.resolvedAt=oe.now(),Xb(a,f,d,m)||((xn.instantAnimations||!g)&&v?.(Fc(a,s,l)),a[0]=a[a.length-1],Mc(s),s.repeat=0);const j={startTime:c?this.resolvedAt?this.resolvedAt-this.createdAt>Ib?this.resolvedAt:this.createdAt:this.createdAt:void 0,finalKeyframe:l,...s,keyframes:a},C=!p&&Kb(j)?new Gb({...j,element:j.motionValue.owner.current}):new $c(j);C.finished.then(()=>this.notifyFinished()).catch(qe),this.pendingTimeline&&(this.stopTimeline=C.attachTimeline(this.pendingTimeline),this.pendingTimeline=void 0),this._animation=C}get finished(){return this._animation?this.animation.finished:this._finished}then(a,l){return this.finished.finally(a).then(()=>{})}get animation(){return this._animation||(this.keyframeResolver?.resume(),Rb()),this._animation}get duration(){return this.animation.duration}get iterationDuration(){return this.animation.iterationDuration}get time(){return this.animation.time}set time(a){this.animation.time=a}get speed(){return this.animation.speed}get state(){return this.animation.state}set speed(a){this.animation.speed=a}get startTime(){return this.animation.startTime}attachTimeline(a){return this._animation?this.stopTimeline=this.animation.attachTimeline(a):this.pendingTimeline=a,()=>this.stop()}play(){this.animation.play()}pause(){this.animation.pause()}complete(){this.animation.complete()}cancel(){this._animation&&this.animation.cancel(),this.keyframeResolver?.cancel()}}const Jb=/^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u;function Fb(i){const a=Jb.exec(i);if(!a)return[,];const[,l,s,c]=a;return[`--${l??s}`,c]}function zv(i,a,l=1){const[s,c]=Fb(i);if(!s)return;const f=window.getComputedStyle(a).getPropertyValue(s);if(f){const d=f.trim();return $g(d)?parseFloat(d):d}return Qc(c)?zv(c,a,l+1):c}function ef(i,a){return i?.[a]??i?.default??i}const Wb={type:"spring",stiffness:500,damping:25,restSpeed:10},$b=i=>({type:"spring",stiffness:550,damping:i===0?2*Math.sqrt(550):30,restSpeed:10}),tS={type:"keyframes",duration:.8},eS={type:"keyframes",ease:[.25,.1,.35,1],duration:.3},nS=(i,{keyframes:a})=>a.length>2?tS:ga.has(i)?i.startsWith("scale")?$b(a[1]):Wb:eS;function iS({when:i,delay:a,delayChildren:l,staggerChildren:s,staggerDirection:c,repeat:f,repeatType:d,repeatDelay:m,from:g,elapsed:p,...v}){return!!Object.keys(v).length}const aS=i=>i!==null;function rS(i,{repeat:a,repeatType:l="loop"},s){const c=i.filter(aS),f=a&&l!=="loop"&&a%2===1?0:c.length-1;return c[f]}function Ov(i,a,l,s=0,c=1){const f=Array.from(i).sort((p,v)=>p.sortNodePosition(v)).indexOf(a),d=i.size,m=(d-1)*s;return typeof l=="function"?l(f,d):c===1?f*s:m-f*s}const nf=(i,a,l,s={},c,f)=>d=>{const m=ef(s,i)||{},g=m.delay||s.delay||0;let{elapsed:p=0}=s;p=p-yn(g);const v={keyframes:Array.isArray(l)?l:[null,l],ease:"easeOut",velocity:a.getVelocity(),...m,delay:-p,onUpdate:j=>{a.set(j),m.onUpdate&&m.onUpdate(j)},onComplete:()=>{d(),m.onComplete&&m.onComplete()},name:i,motionValue:a,element:f?void 0:c};iS(m)||Object.assign(v,nS(i,v)),v.duration&&(v.duration=yn(v.duration)),v.repeatDelay&&(v.repeatDelay=yn(v.repeatDelay)),v.from!==void 0&&(v.keyframes[0]=v.from);let x=!1;if((v.type===!1||v.duration===0&&!v.repeatDelay)&&(Mc(v),v.delay===0&&(x=!0)),(xn.instantAnimations||xn.skipAnimations)&&(x=!0,Mc(v),v.delay=0),v.allowFlatten=!m.type&&!m.ease,x&&!f&&a.get()!==void 0){const j=rS(v.keyframes,m);if(j!==void 0){zt.update(()=>{v.onUpdate(j),v.onComplete()});return}}return m.isSync?new $c(v):new Pb(v)},Vv=new Set(["width","height","top","left","right","bottom",...ma]),qm=30,lS=i=>!isNaN(parseFloat(i));class sS{constructor(a,l={}){this.canTrackVelocity=null,this.events={},this.updateAndNotify=s=>{const c=oe.now();if(this.updatedAt!==c&&this.setPrevFrameValue(),this.prev=this.current,this.setCurrent(s),this.current!==this.prev&&(this.events.change?.notify(this.current),this.dependents))for(const f of this.dependents)f.dirty()},this.hasAnimated=!1,this.setCurrent(a),this.owner=l.owner}setCurrent(a){this.current=a,this.updatedAt=oe.now(),this.canTrackVelocity===null&&a!==void 0&&(this.canTrackVelocity=lS(this.current))}setPrevFrameValue(a=this.current){this.prevFrameValue=a,this.prevUpdatedAt=this.updatedAt}onChange(a){return this.on("change",a)}on(a,l){this.events[a]||(this.events[a]=new Yc);const s=this.events[a].add(l);return a==="change"?()=>{s(),zt.read(()=>{this.events.change.getSize()||this.stop()})}:s}clearListeners(){for(const a in this.events)this.events[a].clear()}attach(a,l){this.passiveEffect=a,this.stopPassiveEffect=l}set(a){this.passiveEffect?this.passiveEffect(a,this.updateAndNotify):this.updateAndNotify(a)}setWithVelocity(a,l,s){this.set(l),this.prev=void 0,this.prevFrameValue=a,this.prevUpdatedAt=this.updatedAt-s}jump(a,l=!0){this.updateAndNotify(a),this.prev=a,this.prevUpdatedAt=this.prevFrameValue=void 0,l&&this.stop(),this.stopPassiveEffect&&this.stopPassiveEffect()}dirty(){this.events.change?.notify(this.current)}addDependent(a){this.dependents||(this.dependents=new Set),this.dependents.add(a)}removeDependent(a){this.dependents&&this.dependents.delete(a)}get(){return this.current}getPrevious(){return this.prev}getVelocity(){const a=oe.now();if(!this.canTrackVelocity||this.prevFrameValue===void 0||a-this.updatedAt>qm)return 0;const l=Math.min(this.updatedAt-this.prevUpdatedAt,qm);return nv(parseFloat(this.current)-parseFloat(this.prevFrameValue),l)}start(a){return this.stop(),new Promise(l=>{this.hasAnimated=!0,this.animation=a(l),this.events.animationStart&&this.events.animationStart.notify()}).then(()=>{this.events.animationComplete&&this.events.animationComplete.notify(),this.clearAnimation()})}stop(){this.animation&&(this.animation.stop(),this.events.animationCancel&&this.events.animationCancel.notify()),this.clearAnimation()}isAnimating(){return!!this.animation}clearAnimation(){delete this.animation}destroy(){this.dependents?.clear(),this.events.destroy?.notify(),this.clearListeners(),this.stop(),this.stopPassiveEffect&&this.stopPassiveEffect()}}function ha(i,a){return new sS(i,a)}function Hm(i){const a=[{},{}];return i?.values.forEach((l,s)=>{a[0][s]=l.get(),a[1][s]=l.getVelocity()}),a}function af(i,a,l,s){if(typeof a=="function"){const[c,f]=Hm(s);a=a(l!==void 0?l:i.custom,c,f)}if(typeof a=="string"&&(a=i.variants&&i.variants[a]),typeof a=="function"){const[c,f]=Hm(s);a=a(l!==void 0?l:i.custom,c,f)}return a}function da(i,a,l){const s=i.getProps();return af(s,a,l!==void 0?l:s.custom,i)}const Ec=i=>Array.isArray(i);function oS(i,a,l){i.hasValue(a)?i.getValue(a).set(l):i.addValue(a,ha(l))}function uS(i){return Ec(i)?i[i.length-1]||0:i}function cS(i,a){const l=da(i,a);let{transitionEnd:s={},transition:c={},...f}=l||{};f={...f,...s};for(const d in f){const m=uS(f[d]);oS(i,d,m)}}const le=i=>!!(i&&i.getVelocity);function fS(i){return!!(le(i)&&i.add)}function wc(i,a){const l=i.getValue("willChange");if(fS(l))return l.add(a);if(!l&&xn.WillChange){const s=new xn.WillChange("auto");i.addValue("willChange",s),s.add(a)}}function rf(i){return i.replace(/([A-Z])/g,a=>`-${a.toLowerCase()}`)}const dS="framerAppearId",_v="data-"+rf(dS);function Lv(i){return i.props[_v]}function hS({protectedKeys:i,needsAnimating:a},l){const s=i.hasOwnProperty(l)&&a[l]!==!0;return a[l]=!1,s}function Bv(i,a,{delay:l=0,transitionOverride:s,type:c}={}){let{transition:f=i.getDefaultTransition(),transitionEnd:d,...m}=a;s&&(f=s);const g=[],p=c&&i.animationState&&i.animationState.getState()[c];for(const v in m){const x=i.getValue(v,i.latestValues[v]??null),j=m[v];if(j===void 0||p&&hS(p,v))continue;const C={delay:l,...ef(f||{},v)},E=x.get();if(E!==void 0&&!x.isAnimating&&!Array.isArray(j)&&j===E&&!C.velocity)continue;let L=!1;if(window.MotionHandoffAnimation){const q=Lv(i);if(q){const Y=window.MotionHandoffAnimation(q,v,zt);Y!==null&&(C.startTime=Y,L=!0)}}wc(i,v),x.start(nf(v,x,j,i.shouldReduceMotion&&Vv.has(v)?{type:!1}:C,i,L));const H=x.animation;H&&g.push(H)}return d&&Promise.all(g).then(()=>{zt.update(()=>{d&&cS(i,d)})}),g}function Nc(i,a,l={}){const s=da(i,a,l.type==="exit"?i.presenceContext?.custom:void 0);let{transition:c=i.getDefaultTransition()||{}}=s||{};l.transitionOverride&&(c=l.transitionOverride);const f=s?()=>Promise.all(Bv(i,s,l)):()=>Promise.resolve(),d=i.variantChildren&&i.variantChildren.size?(g=0)=>{const{delayChildren:p=0,staggerChildren:v,staggerDirection:x}=c;return pS(i,a,g,p,v,x,l)}:()=>Promise.resolve(),{when:m}=c;if(m){const[g,p]=m==="beforeChildren"?[f,d]:[d,f];return g().then(()=>p())}else return Promise.all([f(),d(l.delay)])}function pS(i,a,l=0,s=0,c=0,f=1,d){const m=[];for(const g of i.variantChildren)g.notify("AnimationStart",a),m.push(Nc(g,a,{...d,delay:l+(typeof s=="function"?0:s)+Ov(i.variantChildren,g,s,c,f)}).then(()=>g.notify("AnimationComplete",a)));return Promise.all(m)}function mS(i,a,l={}){i.notify("AnimationStart",a);let s;if(Array.isArray(a)){const c=a.map(f=>Nc(i,f,l));s=Promise.all(c)}else if(typeof a=="string")s=Nc(i,a,l);else{const c=typeof a=="function"?da(i,a,l.custom):a;s=Promise.all(Bv(i,c,l))}return s.then(()=>{i.notify("AnimationComplete",a)})}const gS={test:i=>i==="auto",parse:i=>i},kv=i=>a=>a.test(i),Uv=[pa,$,Je,Zn,Yx,Gx,gS],Gm=i=>Uv.find(kv(i));function vS(i){return typeof i=="number"?i===0:i!==null?i==="none"||i==="0"||ev(i):!0}const yS=new Set(["brightness","contrast","saturate","opacity"]);function xS(i){const[a,l]=i.slice(0,-1).split("(");if(a==="drop-shadow")return i;const[s]=l.match(Kc)||[];if(!s)return i;const c=l.replace(s,"");let f=yS.has(a)?1:0;return s!==l&&(f*=100),a+"("+f+c+")"}const bS=/\b([a-z-]*)\(.*?\)/gu,Cc={...Pn,getAnimatableNone:i=>{const a=i.match(bS);return a?a.map(xS).join(" "):i}},Ym={...pa,transform:Math.round},SS={rotate:Zn,rotateX:Zn,rotateY:Zn,rotateZ:Zn,scale:Wl,scaleX:Wl,scaleY:Wl,scaleZ:Wl,skew:Zn,skewX:Zn,skewY:Zn,distance:$,translateX:$,translateY:$,translateZ:$,x:$,y:$,z:$,perspective:$,transformPerspective:$,opacity:Tr,originX:Cm,originY:Cm,originZ:$},lf={borderWidth:$,borderTopWidth:$,borderRightWidth:$,borderBottomWidth:$,borderLeftWidth:$,borderRadius:$,radius:$,borderTopLeftRadius:$,borderTopRightRadius:$,borderBottomRightRadius:$,borderBottomLeftRadius:$,width:$,maxWidth:$,height:$,maxHeight:$,top:$,right:$,bottom:$,left:$,inset:$,insetBlock:$,insetBlockStart:$,insetBlockEnd:$,insetInline:$,insetInlineStart:$,insetInlineEnd:$,padding:$,paddingTop:$,paddingRight:$,paddingBottom:$,paddingLeft:$,paddingBlock:$,paddingBlockStart:$,paddingBlockEnd:$,paddingInline:$,paddingInlineStart:$,paddingInlineEnd:$,margin:$,marginTop:$,marginRight:$,marginBottom:$,marginLeft:$,marginBlock:$,marginBlockStart:$,marginBlockEnd:$,marginInline:$,marginInlineStart:$,marginInlineEnd:$,backgroundPositionX:$,backgroundPositionY:$,...SS,zIndex:Ym,fillOpacity:Tr,strokeOpacity:Tr,numOctaves:Ym},jS={...lf,color:Qt,backgroundColor:Qt,outlineColor:Qt,fill:Qt,stroke:Qt,borderColor:Qt,borderTopColor:Qt,borderRightColor:Qt,borderBottomColor:Qt,borderLeftColor:Qt,filter:Cc,WebkitFilter:Cc},qv=i=>jS[i];function Hv(i,a){let l=qv(i);return l!==Cc&&(l=Pn),l.getAnimatableNone?l.getAnimatableNone(a):void 0}const TS=new Set(["auto","none","0"]);function AS(i,a,l){let s=0,c;for(;s<i.length&&!c;){const f=i[s];typeof f=="string"&&!TS.has(f)&&Ar(f).values.length&&(c=i[s]),s++}if(c&&l)for(const f of a)i[f]=Hv(l,c)}class MS extends tf{constructor(a,l,s,c,f){super(a,l,s,c,f,!0)}readKeyframes(){const{unresolvedKeyframes:a,element:l,name:s}=this;if(!l||!l.current)return;super.readKeyframes();for(let v=0;v<a.length;v++){let x=a[v];if(typeof x=="string"&&(x=x.trim(),Qc(x))){const j=zv(x,l.current);j!==void 0&&(a[v]=j),v===a.length-1&&(this.finalKeyframe=x)}}if(this.resolveNoneKeyframes(),!Vv.has(s)||a.length!==2)return;const[c,f]=a,d=Gm(c),m=Gm(f),g=Nm(c),p=Nm(f);if(g!==p&&Qn[s]){this.needsMeasurement=!0;return}if(d!==m)if(Bm(d)&&Bm(m))for(let v=0;v<a.length;v++){const x=a[v];typeof x=="string"&&(a[v]=parseFloat(x))}else Qn[s]&&(this.needsMeasurement=!0)}resolveNoneKeyframes(){const{unresolvedKeyframes:a,name:l}=this,s=[];for(let c=0;c<a.length;c++)(a[c]===null||vS(a[c]))&&s.push(c);s.length&&AS(a,s,l)}measureInitialState(){const{element:a,unresolvedKeyframes:l,name:s}=this;if(!a||!a.current)return;s==="height"&&(this.suspendedScrollY=window.pageYOffset),this.measuredOrigin=Qn[s](a.measureViewportBox(),window.getComputedStyle(a.current)),l[0]=this.measuredOrigin;const c=l[l.length-1];c!==void 0&&a.getValue(s,c).jump(c,!1)}measureEndState(){const{element:a,name:l,unresolvedKeyframes:s}=this;if(!a||!a.current)return;const c=a.getValue(l);c&&c.jump(this.measuredOrigin,!1);const f=s.length-1,d=s[f];s[f]=Qn[l](a.measureViewportBox(),window.getComputedStyle(a.current)),d!==null&&this.finalKeyframe===void 0&&(this.finalKeyframe=d),this.removedTransforms?.length&&this.removedTransforms.forEach(([m,g])=>{a.getValue(m).set(g)}),this.resolveNoneKeyframes()}}function ES(i,a,l){if(i instanceof EventTarget)return[i];if(typeof i=="string"){let s=document;const c=l?.[i]??s.querySelectorAll(i);return c?Array.from(c):[]}return Array.from(i)}const Gv=(i,a)=>a&&typeof i=="number"?a.transform(i):i;function Yv(i){return tv(i)&&"offsetHeight"in i}const{schedule:sf}=hv(queueMicrotask,!1),Ze={x:!1,y:!1};function Xv(){return Ze.x||Ze.y}function wS(i){return i==="x"||i==="y"?Ze[i]?null:(Ze[i]=!0,()=>{Ze[i]=!1}):Ze.x||Ze.y?null:(Ze.x=Ze.y=!0,()=>{Ze.x=Ze.y=!1})}function Zv(i,a){const l=ES(i),s=new AbortController,c={passive:!0,...a,signal:s.signal};return[l,c,()=>s.abort()]}function Xm(i){return!(i.pointerType==="touch"||Xv())}function NS(i,a,l={}){const[s,c,f]=Zv(i,l),d=m=>{if(!Xm(m))return;const{target:g}=m,p=a(g,m);if(typeof p!="function"||!g)return;const v=x=>{Xm(x)&&(p(x),g.removeEventListener("pointerleave",v))};g.addEventListener("pointerleave",v,c)};return s.forEach(m=>{m.addEventListener("pointerenter",d,c)}),f}const Qv=(i,a)=>a?i===a?!0:Qv(i,a.parentElement):!1,of=i=>i.pointerType==="mouse"?typeof i.button!="number"||i.button<=0:i.isPrimary!==!1,CS=new Set(["BUTTON","INPUT","SELECT","TEXTAREA","A"]);function Kv(i){return CS.has(i.tagName)||i.isContentEditable===!0}const as=new WeakSet;function Zm(i){return a=>{a.key==="Enter"&&i(a)}}function Wu(i,a){i.dispatchEvent(new PointerEvent("pointer"+a,{isPrimary:!0,bubbles:!0}))}const DS=(i,a)=>{const l=i.currentTarget;if(!l)return;const s=Zm(()=>{if(as.has(l))return;Wu(l,"down");const c=Zm(()=>{Wu(l,"up")}),f=()=>Wu(l,"cancel");l.addEventListener("keyup",c,a),l.addEventListener("blur",f,a)});l.addEventListener("keydown",s,a),l.addEventListener("blur",()=>l.removeEventListener("keydown",s),a)};function Qm(i){return of(i)&&!Xv()}function RS(i,a,l={}){const[s,c,f]=Zv(i,l),d=m=>{const g=m.currentTarget;if(!Qm(m))return;as.add(g);const p=a(g,m),v=(C,E)=>{window.removeEventListener("pointerup",x),window.removeEventListener("pointercancel",j),as.has(g)&&as.delete(g),Qm(C)&&typeof p=="function"&&p(C,{success:E})},x=C=>{v(C,g===window||g===document||l.useGlobalTarget||Qv(g,C.target))},j=C=>{v(C,!1)};window.addEventListener("pointerup",x,c),window.addEventListener("pointercancel",j,c)};return s.forEach(m=>{(l.useGlobalTarget?window:m).addEventListener("pointerdown",d,c),Yv(m)&&(m.addEventListener("focus",p=>DS(p,c)),!Kv(m)&&!m.hasAttribute("tabindex")&&(m.tabIndex=0))}),f}function Iv(i){return tv(i)&&"ownerSVGElement"in i}function zS(i){return Iv(i)&&i.tagName==="svg"}const OS=[...Uv,Qt,Pn],VS=i=>OS.find(kv(i)),Km=()=>({translate:0,scale:1,origin:0,originPoint:0}),sa=()=>({x:Km(),y:Km()}),Im=()=>({min:0,max:0}),It=()=>({x:Im(),y:Im()}),Dc={current:null},Pv={current:!1},_S=typeof window<"u";function LS(){if(Pv.current=!0,!!_S)if(window.matchMedia){const i=window.matchMedia("(prefers-reduced-motion)"),a=()=>Dc.current=i.matches;i.addEventListener("change",a),a()}else Dc.current=!1}const BS=new WeakMap;function gs(i){return i!==null&&typeof i=="object"&&typeof i.start=="function"}function Mr(i){return typeof i=="string"||Array.isArray(i)}const uf=["animate","whileInView","whileFocus","whileHover","whileTap","whileDrag","exit"],cf=["initial",...uf];function vs(i){return gs(i.animate)||cf.some(a=>Mr(i[a]))}function Jv(i){return!!(vs(i)||i.variants)}function kS(i,a,l){for(const s in a){const c=a[s],f=l[s];if(le(c))i.addValue(s,c);else if(le(f))i.addValue(s,ha(c,{owner:i}));else if(f!==c)if(i.hasValue(s)){const d=i.getValue(s);d.liveStyle===!0?d.jump(c):d.hasAnimated||d.set(c)}else{const d=i.getStaticValue(s);i.addValue(s,ha(d!==void 0?d:c,{owner:i}))}}for(const s in l)a[s]===void 0&&i.removeValue(s);return a}const Pm=["AnimationStart","AnimationComplete","Update","BeforeLayoutMeasure","LayoutMeasure","LayoutAnimationStart","LayoutAnimationComplete"];let cs={};function Fv(i){cs=i}function US(){return cs}class qS{scrapeMotionValuesFromProps(a,l,s){return{}}constructor({parent:a,props:l,presenceContext:s,reducedMotionConfig:c,blockInitialAnimation:f,visualState:d},m={}){this.current=null,this.children=new Set,this.isVariantNode=!1,this.isControllingVariants=!1,this.shouldReduceMotion=null,this.values=new Map,this.KeyframeResolver=tf,this.features={},this.valueSubscriptions=new Map,this.prevMotionValues={},this.events={},this.propEventSubscriptions={},this.notifyUpdate=()=>this.notify("Update",this.latestValues),this.render=()=>{this.current&&(this.triggerBuild(),this.renderInstance(this.current,this.renderState,this.props.style,this.projection))},this.renderScheduledAt=0,this.scheduleRender=()=>{const j=oe.now();this.renderScheduledAt<j&&(this.renderScheduledAt=j,zt.render(this.render,!1,!0))};const{latestValues:g,renderState:p}=d;this.latestValues=g,this.baseTarget={...g},this.initialValues=l.initial?{...g}:{},this.renderState=p,this.parent=a,this.props=l,this.presenceContext=s,this.depth=a?a.depth+1:0,this.reducedMotionConfig=c,this.options=m,this.blockInitialAnimation=!!f,this.isControllingVariants=vs(l),this.isVariantNode=Jv(l),this.isVariantNode&&(this.variantChildren=new Set),this.manuallyAnimateOnMount=!!(a&&a.current);const{willChange:v,...x}=this.scrapeMotionValuesFromProps(l,{},this);for(const j in x){const C=x[j];g[j]!==void 0&&le(C)&&C.set(g[j])}}mount(a){this.current=a,BS.set(a,this),this.projection&&!this.projection.instance&&this.projection.mount(a),this.parent&&this.isVariantNode&&!this.isControllingVariants&&(this.removeFromVariantTree=this.parent.addVariantChild(this)),this.values.forEach((l,s)=>this.bindToMotionValue(s,l)),this.reducedMotionConfig==="never"?this.shouldReduceMotion=!1:this.reducedMotionConfig==="always"?this.shouldReduceMotion=!0:(Pv.current||LS(),this.shouldReduceMotion=Dc.current),this.parent?.addChild(this),this.update(this.props,this.presenceContext)}unmount(){this.projection&&this.projection.unmount(),In(this.notifyUpdate),In(this.render),this.valueSubscriptions.forEach(a=>a()),this.valueSubscriptions.clear(),this.removeFromVariantTree&&this.removeFromVariantTree(),this.parent?.removeChild(this);for(const a in this.events)this.events[a].clear();for(const a in this.features){const l=this.features[a];l&&(l.unmount(),l.isMounted=!1)}this.current=null}addChild(a){this.children.add(a),this.enteringChildren??(this.enteringChildren=new Set),this.enteringChildren.add(a)}removeChild(a){this.children.delete(a),this.enteringChildren&&this.enteringChildren.delete(a)}bindToMotionValue(a,l){this.valueSubscriptions.has(a)&&this.valueSubscriptions.get(a)();const s=ga.has(a);s&&this.onBindTransform&&this.onBindTransform();const c=l.on("change",d=>{this.latestValues[a]=d,this.props.onUpdate&&zt.preRender(this.notifyUpdate),s&&this.projection&&(this.projection.isTransformDirty=!0),this.scheduleRender()});let f;typeof window<"u"&&window.MotionCheckAppearSync&&(f=window.MotionCheckAppearSync(this,a,l)),this.valueSubscriptions.set(a,()=>{c(),f&&f(),l.owner&&l.stop()})}sortNodePosition(a){return!this.current||!this.sortInstanceNodePosition||this.type!==a.type?0:this.sortInstanceNodePosition(this.current,a.current)}updateFeatures(){let a="animation";for(a in cs){const l=cs[a];if(!l)continue;const{isEnabled:s,Feature:c}=l;if(!this.features[a]&&c&&s(this.props)&&(this.features[a]=new c(this)),this.features[a]){const f=this.features[a];f.isMounted?f.update():(f.mount(),f.isMounted=!0)}}}triggerBuild(){this.build(this.renderState,this.latestValues,this.props)}measureViewportBox(){return this.current?this.measureInstanceViewportBox(this.current,this.props):It()}getStaticValue(a){return this.latestValues[a]}setStaticValue(a,l){this.latestValues[a]=l}update(a,l){(a.transformTemplate||this.props.transformTemplate)&&this.scheduleRender(),this.prevProps=this.props,this.props=a,this.prevPresenceContext=this.presenceContext,this.presenceContext=l;for(let s=0;s<Pm.length;s++){const c=Pm[s];this.propEventSubscriptions[c]&&(this.propEventSubscriptions[c](),delete this.propEventSubscriptions[c]);const f="on"+c,d=a[f];d&&(this.propEventSubscriptions[c]=this.on(c,d))}this.prevMotionValues=kS(this,this.scrapeMotionValuesFromProps(a,this.prevProps||{},this),this.prevMotionValues),this.handleChildMotionValue&&this.handleChildMotionValue()}getProps(){return this.props}getVariant(a){return this.props.variants?this.props.variants[a]:void 0}getDefaultTransition(){return this.props.transition}getTransformPagePoint(){return this.props.transformPagePoint}getClosestVariantNode(){return this.isVariantNode?this:this.parent?this.parent.getClosestVariantNode():void 0}addVariantChild(a){const l=this.getClosestVariantNode();if(l)return l.variantChildren&&l.variantChildren.add(a),()=>l.variantChildren.delete(a)}addValue(a,l){const s=this.values.get(a);l!==s&&(s&&this.removeValue(a),this.bindToMotionValue(a,l),this.values.set(a,l),this.latestValues[a]=l.get())}removeValue(a){this.values.delete(a);const l=this.valueSubscriptions.get(a);l&&(l(),this.valueSubscriptions.delete(a)),delete this.latestValues[a],this.removeValueFromRenderState(a,this.renderState)}hasValue(a){return this.values.has(a)}getValue(a,l){if(this.props.values&&this.props.values[a])return this.props.values[a];let s=this.values.get(a);return s===void 0&&l!==void 0&&(s=ha(l===null?void 0:l,{owner:this}),this.addValue(a,s)),s}readValue(a,l){let s=this.latestValues[a]!==void 0||!this.current?this.latestValues[a]:this.getBaseTargetFromProps(this.props,a)??this.readValueFromInstance(this.current,a,this.options);return s!=null&&(typeof s=="string"&&($g(s)||ev(s))?s=parseFloat(s):!VS(s)&&Pn.test(l)&&(s=Hv(a,l)),this.setBaseTarget(a,le(s)?s.get():s)),le(s)?s.get():s}setBaseTarget(a,l){this.baseTarget[a]=l}getBaseTarget(a){const{initial:l}=this.props;let s;if(typeof l=="string"||typeof l=="object"){const f=af(this.props,l,this.presenceContext?.custom);f&&(s=f[a])}if(l&&s!==void 0)return s;const c=this.getBaseTargetFromProps(this.props,a);return c!==void 0&&!le(c)?c:this.initialValues[a]!==void 0&&s===void 0?void 0:this.baseTarget[a]}on(a,l){return this.events[a]||(this.events[a]=new Yc),this.events[a].add(l)}notify(a,...l){this.events[a]&&this.events[a].notify(...l)}scheduleRenderMicrotask(){sf.render(this.render)}}class Jn{constructor(a){this.isMounted=!1,this.node=a}update(){}}class Wv extends qS{constructor(){super(...arguments),this.KeyframeResolver=MS}sortInstanceNodePosition(a,l){return a.compareDocumentPosition(l)&2?1:-1}getBaseTargetFromProps(a,l){const s=a.style;return s?s[l]:void 0}removeValueFromRenderState(a,{vars:l,style:s}){delete l[a],delete s[a]}handleChildMotionValue(){this.childSubscription&&(this.childSubscription(),delete this.childSubscription);const{children:a}=this.props;le(a)&&(this.childSubscription=a.on("change",l=>{this.current&&(this.current.textContent=`${l}`)}))}}function $v({top:i,left:a,right:l,bottom:s}){return{x:{min:a,max:l},y:{min:i,max:s}}}function HS({x:i,y:a}){return{top:a.min,right:i.max,bottom:a.max,left:i.min}}function GS(i,a){if(!a)return i;const l=a({x:i.left,y:i.top}),s=a({x:i.right,y:i.bottom});return{top:l.y,left:l.x,bottom:s.y,right:s.x}}function $u(i){return i===void 0||i===1}function Rc({scale:i,scaleX:a,scaleY:l}){return!$u(i)||!$u(a)||!$u(l)}function yi(i){return Rc(i)||ty(i)||i.z||i.rotate||i.rotateX||i.rotateY||i.skewX||i.skewY}function ty(i){return Jm(i.x)||Jm(i.y)}function Jm(i){return i&&i!=="0%"}function fs(i,a,l){const s=i-l,c=a*s;return l+c}function Fm(i,a,l,s,c){return c!==void 0&&(i=fs(i,c,s)),fs(i,l,s)+a}function zc(i,a=0,l=1,s,c){i.min=Fm(i.min,a,l,s,c),i.max=Fm(i.max,a,l,s,c)}function ey(i,{x:a,y:l}){zc(i.x,a.translate,a.scale,a.originPoint),zc(i.y,l.translate,l.scale,l.originPoint)}const Wm=.999999999999,$m=1.0000000000001;function YS(i,a,l,s=!1){const c=l.length;if(!c)return;a.x=a.y=1;let f,d;for(let m=0;m<c;m++){f=l[m],d=f.projectionDelta;const{visualElement:g}=f.options;g&&g.props.style&&g.props.style.display==="contents"||(s&&f.options.layoutScroll&&f.scroll&&f!==f.root&&ua(i,{x:-f.scroll.offset.x,y:-f.scroll.offset.y}),d&&(a.x*=d.x.scale,a.y*=d.y.scale,ey(i,d)),s&&yi(f.latestValues)&&ua(i,f.latestValues))}a.x<$m&&a.x>Wm&&(a.x=1),a.y<$m&&a.y>Wm&&(a.y=1)}function oa(i,a){i.min=i.min+a,i.max=i.max+a}function tg(i,a,l,s,c=.5){const f=Vt(i.min,i.max,c);zc(i,a,l,f,s)}function ua(i,a){tg(i.x,a.x,a.scaleX,a.scale,a.originX),tg(i.y,a.y,a.scaleY,a.scale,a.originY)}function ny(i,a){return $v(GS(i.getBoundingClientRect(),a))}function XS(i,a,l){const s=ny(i,l),{scroll:c}=a;return c&&(oa(s.x,c.offset.x),oa(s.y,c.offset.y)),s}const ZS={x:"translateX",y:"translateY",z:"translateZ",transformPerspective:"perspective"},QS=ma.length;function KS(i,a,l){let s="",c=!0;for(let f=0;f<QS;f++){const d=ma[f],m=i[d];if(m===void 0)continue;let g=!0;if(typeof m=="number"?g=m===(d.startsWith("scale")?1:0):g=parseFloat(m)===0,!g||l){const p=Gv(m,lf[d]);if(!g){c=!1;const v=ZS[d]||d;s+=`${v}(${p}) `}l&&(a[d]=p)}}return s=s.trim(),l?s=l(a,c?"":s):c&&(s="none"),s}function ff(i,a,l){const{style:s,vars:c,transformOrigin:f}=i;let d=!1,m=!1;for(const g in a){const p=a[g];if(ga.has(g)){d=!0;continue}else if(mv(g)){c[g]=p;continue}else{const v=Gv(p,lf[g]);g.startsWith("origin")?(m=!0,f[g]=v):s[g]=v}}if(a.transform||(d||l?s.transform=KS(a,i.transform,l):s.transform&&(s.transform="none")),m){const{originX:g="50%",originY:p="50%",originZ:v=0}=f;s.transformOrigin=`${g} ${p} ${v}`}}function iy(i,{style:a,vars:l},s,c){const f=i.style;let d;for(d in a)f[d]=a[d];c?.applyProjectionStyles(f,s);for(d in l)f.setProperty(d,l[d])}function eg(i,a){return a.max===a.min?0:i/(a.max-a.min)*100}const dr={correct:(i,a)=>{if(!a.target)return i;if(typeof i=="string")if($.test(i))i=parseFloat(i);else return i;const l=eg(i,a.target.x),s=eg(i,a.target.y);return`${l}% ${s}%`}},IS={correct:(i,{treeScale:a,projectionDelta:l})=>{const s=i,c=Pn.parse(i);if(c.length>5)return s;const f=Pn.createTransformer(i),d=typeof c[0]!="number"?1:0,m=l.x.scale*a.x,g=l.y.scale*a.y;c[0+d]/=m,c[1+d]/=g;const p=Vt(m,g,.5);return typeof c[2+d]=="number"&&(c[2+d]/=p),typeof c[3+d]=="number"&&(c[3+d]/=p),f(c)}},Oc={borderRadius:{...dr,applyTo:["borderTopLeftRadius","borderTopRightRadius","borderBottomLeftRadius","borderBottomRightRadius"]},borderTopLeftRadius:dr,borderTopRightRadius:dr,borderBottomLeftRadius:dr,borderBottomRightRadius:dr,boxShadow:IS};function ay(i,{layout:a,layoutId:l}){return ga.has(i)||i.startsWith("origin")||(a||l!==void 0)&&(!!Oc[i]||i==="opacity")}function df(i,a,l){const s=i.style,c=a?.style,f={};if(!s)return f;for(const d in s)(le(s[d])||c&&le(c[d])||ay(d,i)||l?.getValue(d)?.liveStyle!==void 0)&&(f[d]=s[d]);return f}function PS(i){return window.getComputedStyle(i)}class JS extends Wv{constructor(){super(...arguments),this.type="html",this.renderInstance=iy}readValueFromInstance(a,l){if(ga.has(l))return this.projection?.isProjecting?bc(l):Eb(a,l);{const s=PS(a),c=(mv(l)?s.getPropertyValue(l):s[l])||0;return typeof c=="string"?c.trim():c}}measureInstanceViewportBox(a,{transformPagePoint:l}){return ny(a,l)}build(a,l,s){ff(a,l,s.transformTemplate)}scrapeMotionValuesFromProps(a,l,s){return df(a,l,s)}}const FS={offset:"stroke-dashoffset",array:"stroke-dasharray"},WS={offset:"strokeDashoffset",array:"strokeDasharray"};function $S(i,a,l=1,s=0,c=!0){i.pathLength=1;const f=c?FS:WS;i[f.offset]=$.transform(-s);const d=$.transform(a),m=$.transform(l);i[f.array]=`${d} ${m}`}const tj=["offsetDistance","offsetPath","offsetRotate","offsetAnchor"];function ry(i,{attrX:a,attrY:l,attrScale:s,pathLength:c,pathSpacing:f=1,pathOffset:d=0,...m},g,p,v){if(ff(i,m,p),g){i.style.viewBox&&(i.attrs.viewBox=i.style.viewBox);return}i.attrs=i.style,i.style={};const{attrs:x,style:j}=i;x.transform&&(j.transform=x.transform,delete x.transform),(j.transform||x.transformOrigin)&&(j.transformOrigin=x.transformOrigin??"50% 50%",delete x.transformOrigin),j.transform&&(j.transformBox=v?.transformBox??"fill-box",delete x.transformBox);for(const C of tj)x[C]!==void 0&&(j[C]=x[C],delete x[C]);a!==void 0&&(x.x=a),l!==void 0&&(x.y=l),s!==void 0&&(x.scale=s),c!==void 0&&$S(x,c,f,d,!1)}const ly=new Set(["baseFrequency","diffuseConstant","kernelMatrix","kernelUnitLength","keySplines","keyTimes","limitingConeAngle","markerHeight","markerWidth","numOctaves","targetX","targetY","surfaceScale","specularConstant","specularExponent","stdDeviation","tableValues","viewBox","gradientTransform","pathLength","startOffset","textLength","lengthAdjust"]),sy=i=>typeof i=="string"&&i.toLowerCase()==="svg";function ej(i,a,l,s){iy(i,a,void 0,s);for(const c in a.attrs)i.setAttribute(ly.has(c)?c:rf(c),a.attrs[c])}function oy(i,a,l){const s=df(i,a,l);for(const c in i)if(le(i[c])||le(a[c])){const f=ma.indexOf(c)!==-1?"attr"+c.charAt(0).toUpperCase()+c.substring(1):c;s[f]=i[c]}return s}class nj extends Wv{constructor(){super(...arguments),this.type="svg",this.isSVGTag=!1,this.measureInstanceViewportBox=It}getBaseTargetFromProps(a,l){return a[l]}readValueFromInstance(a,l){if(ga.has(l)){const s=qv(l);return s&&s.default||0}return l=ly.has(l)?l:rf(l),a.getAttribute(l)}scrapeMotionValuesFromProps(a,l,s){return oy(a,l,s)}build(a,l,s){ry(a,l,this.isSVGTag,s.transformTemplate,s.style)}renderInstance(a,l,s,c){ej(a,l,s,c)}mount(a){this.isSVGTag=sy(a.tagName),super.mount(a)}}const ij=cf.length;function uy(i){if(!i)return;if(!i.isControllingVariants){const l=i.parent?uy(i.parent)||{}:{};return i.props.initial!==void 0&&(l.initial=i.props.initial),l}const a={};for(let l=0;l<ij;l++){const s=cf[l],c=i.props[s];(Mr(c)||c===!1)&&(a[s]=c)}return a}function cy(i,a){if(!Array.isArray(a))return!1;const l=a.length;if(l!==i.length)return!1;for(let s=0;s<l;s++)if(a[s]!==i[s])return!1;return!0}const aj=[...uf].reverse(),rj=uf.length;function lj(i){return a=>Promise.all(a.map(({animation:l,options:s})=>mS(i,l,s)))}function sj(i){let a=lj(i),l=ng(),s=!0;const c=g=>(p,v)=>{const x=da(i,v,g==="exit"?i.presenceContext?.custom:void 0);if(x){const{transition:j,transitionEnd:C,...E}=x;p={...p,...E,...C}}return p};function f(g){a=g(i)}function d(g){const{props:p}=i,v=uy(i.parent)||{},x=[],j=new Set;let C={},E=1/0;for(let H=0;H<rj;H++){const q=aj[H],Y=l[q],U=p[q]!==void 0?p[q]:v[q],P=Mr(U),X=q===g?Y.isActive:null;X===!1&&(E=H);let F=U===v[q]&&U!==p[q]&&P;if(F&&s&&i.manuallyAnimateOnMount&&(F=!1),Y.protectedKeys={...C},!Y.isActive&&X===null||!U&&!Y.prevProp||gs(U)||typeof U=="boolean")continue;const Z=oj(Y.prevProp,U);let J=Z||q===g&&Y.isActive&&!F&&P||H>E&&P,rt=!1;const at=Array.isArray(U)?U:[U];let St=at.reduce(c(q),{});X===!1&&(St={});const{prevResolvedValues:jt={}}=Y,ae={...jt,...St},Ht=G=>{J=!0,j.has(G)&&(rt=!0,j.delete(G)),Y.needsAnimating[G]=!0;const W=i.getValue(G);W&&(W.liveStyle=!1)};for(const G in ae){const W=St[G],Q=jt[G];if(C.hasOwnProperty(G))continue;let nt=!1;Ec(W)&&Ec(Q)?nt=!cy(W,Q):nt=W!==Q,nt?W!=null?Ht(G):j.add(G):W!==void 0&&j.has(G)?Ht(G):Y.protectedKeys[G]=!0}Y.prevProp=U,Y.prevResolvedValues=St,Y.isActive&&(C={...C,...St}),s&&i.blockInitialAnimation&&(J=!1);const ft=F&&Z;J&&(!ft||rt)&&x.push(...at.map(G=>{const W={type:q};if(typeof G=="string"&&s&&!ft&&i.manuallyAnimateOnMount&&i.parent){const{parent:Q}=i,nt=da(Q,G);if(Q.enteringChildren&&nt){const{delayChildren:b}=nt.transition||{};W.delay=Ov(Q.enteringChildren,i,b)}}return{animation:G,options:W}}))}if(j.size){const H={};if(typeof p.initial!="boolean"){const q=da(i,Array.isArray(p.initial)?p.initial[0]:p.initial);q&&q.transition&&(H.transition=q.transition)}j.forEach(q=>{const Y=i.getBaseTarget(q),U=i.getValue(q);U&&(U.liveStyle=!0),H[q]=Y??null}),x.push({animation:H})}let L=!!x.length;return s&&(p.initial===!1||p.initial===p.animate)&&!i.manuallyAnimateOnMount&&(L=!1),s=!1,L?a(x):Promise.resolve()}function m(g,p){if(l[g].isActive===p)return Promise.resolve();i.variantChildren?.forEach(x=>x.animationState?.setActive(g,p)),l[g].isActive=p;const v=d(g);for(const x in l)l[x].protectedKeys={};return v}return{animateChanges:d,setActive:m,setAnimateFunction:f,getState:()=>l,reset:()=>{l=ng()}}}function oj(i,a){return typeof a=="string"?a!==i:Array.isArray(a)?!cy(a,i):!1}function gi(i=!1){return{isActive:i,protectedKeys:{},needsAnimating:{},prevResolvedValues:{}}}function ng(){return{animate:gi(!0),whileInView:gi(),whileHover:gi(),whileTap:gi(),whileDrag:gi(),whileFocus:gi(),exit:gi()}}const fy=1e-4,uj=1-fy,cj=1+fy,dy=.01,fj=0-dy,dj=0+dy;function ue(i){return i.max-i.min}function hj(i,a,l){return Math.abs(i-a)<=l}function ig(i,a,l,s=.5){i.origin=s,i.originPoint=Vt(a.min,a.max,i.origin),i.scale=ue(l)/ue(a),i.translate=Vt(l.min,l.max,i.origin)-i.originPoint,(i.scale>=uj&&i.scale<=cj||isNaN(i.scale))&&(i.scale=1),(i.translate>=fj&&i.translate<=dj||isNaN(i.translate))&&(i.translate=0)}function xr(i,a,l,s){ig(i.x,a.x,l.x,s?s.originX:void 0),ig(i.y,a.y,l.y,s?s.originY:void 0)}function ag(i,a,l){i.min=l.min+a.min,i.max=i.min+ue(a)}function pj(i,a,l){ag(i.x,a.x,l.x),ag(i.y,a.y,l.y)}function rg(i,a,l){i.min=a.min-l.min,i.max=i.min+ue(a)}function ds(i,a,l){rg(i.x,a.x,l.x),rg(i.y,a.y,l.y)}function lg(i,a,l,s,c){return i-=a,i=fs(i,1/l,s),c!==void 0&&(i=fs(i,1/c,s)),i}function mj(i,a=0,l=1,s=.5,c,f=i,d=i){if(Je.test(a)&&(a=parseFloat(a),a=Vt(d.min,d.max,a/100)-d.min),typeof a!="number")return;let m=Vt(f.min,f.max,s);i===f&&(m-=a),i.min=lg(i.min,a,l,m,c),i.max=lg(i.max,a,l,m,c)}function sg(i,a,[l,s,c],f,d){mj(i,a[l],a[s],a[c],a.scale,f,d)}const gj=["x","scaleX","originX"],vj=["y","scaleY","originY"];function og(i,a,l,s){sg(i.x,a,gj,l?l.x:void 0,s?s.x:void 0),sg(i.y,a,vj,l?l.y:void 0,s?s.y:void 0)}function ug(i,a){i.min=a.min,i.max=a.max}function Xe(i,a){ug(i.x,a.x),ug(i.y,a.y)}function cg(i,a){i.translate=a.translate,i.scale=a.scale,i.originPoint=a.originPoint,i.origin=a.origin}function fg(i){return i.translate===0&&i.scale===1}function hy(i){return fg(i.x)&&fg(i.y)}function dg(i,a){return i.min===a.min&&i.max===a.max}function yj(i,a){return dg(i.x,a.x)&&dg(i.y,a.y)}function hg(i,a){return Math.round(i.min)===Math.round(a.min)&&Math.round(i.max)===Math.round(a.max)}function py(i,a){return hg(i.x,a.x)&&hg(i.y,a.y)}function pg(i){return ue(i.x)/ue(i.y)}function mg(i,a){return i.translate===a.translate&&i.scale===a.scale&&i.originPoint===a.originPoint}function ke(i){return[i("x"),i("y")]}function xj(i,a,l){let s="";const c=i.x.translate/a.x,f=i.y.translate/a.y,d=l?.z||0;if((c||f||d)&&(s=`translate3d(${c}px, ${f}px, ${d}px) `),(a.x!==1||a.y!==1)&&(s+=`scale(${1/a.x}, ${1/a.y}) `),l){const{transformPerspective:p,rotate:v,rotateX:x,rotateY:j,skewX:C,skewY:E}=l;p&&(s=`perspective(${p}px) ${s}`),v&&(s+=`rotate(${v}deg) `),x&&(s+=`rotateX(${x}deg) `),j&&(s+=`rotateY(${j}deg) `),C&&(s+=`skewX(${C}deg) `),E&&(s+=`skewY(${E}deg) `)}const m=i.x.scale*a.x,g=i.y.scale*a.y;return(m!==1||g!==1)&&(s+=`scale(${m}, ${g})`),s||"none"}const my=["TopLeft","TopRight","BottomLeft","BottomRight"],bj=my.length,gg=i=>typeof i=="string"?parseFloat(i):i,vg=i=>typeof i=="number"||$.test(i);function Sj(i,a,l,s,c,f){c?(i.opacity=Vt(0,l.opacity??1,jj(s)),i.opacityExit=Vt(a.opacity??1,0,Tj(s))):f&&(i.opacity=Vt(a.opacity??1,l.opacity??1,s));for(let d=0;d<bj;d++){const m=`border${my[d]}Radius`;let g=yg(a,m),p=yg(l,m);if(g===void 0&&p===void 0)continue;g||(g=0),p||(p=0),g===0||p===0||vg(g)===vg(p)?(i[m]=Math.max(Vt(gg(g),gg(p),s),0),(Je.test(p)||Je.test(g))&&(i[m]+="%")):i[m]=p}(a.rotate||l.rotate)&&(i.rotate=Vt(a.rotate||0,l.rotate||0,s))}function yg(i,a){return i[a]!==void 0?i[a]:i.borderRadius}const jj=gy(0,.5,uv),Tj=gy(.5,.95,qe);function gy(i,a,l){return s=>s<i?0:s>a?1:l(jr(i,a,s))}function Aj(i,a){const l=oe.now(),s=({timestamp:c})=>{const f=c-l;f>=a&&(In(s),i(f-a))};return zt.setup(s,!0),()=>In(s)}function Er(i,a,l,s={passive:!0}){return i.addEventListener(a,l,s),()=>i.removeEventListener(a,l)}function rs(i){return le(i)?i.get():i}function Mj(i,a,l){const s=le(i)?i:ha(i);return s.start(nf("",s,a,l)),s.animation}const Ej=(i,a)=>i.depth-a.depth;class wj{constructor(){this.children=[],this.isDirty=!1}add(a){Uc(this.children,a),this.isDirty=!0}remove(a){qc(this.children,a),this.isDirty=!0}forEach(a){this.isDirty&&this.children.sort(Ej),this.isDirty=!1,this.children.forEach(a)}}class Nj{constructor(){this.members=[]}add(a){Uc(this.members,a),a.scheduleRender()}remove(a){if(qc(this.members,a),a===this.prevLead&&(this.prevLead=void 0),a===this.lead){const l=this.members[this.members.length-1];l&&this.promote(l)}}relegate(a){const l=this.members.findIndex(c=>a===c);if(l===0)return!1;let s;for(let c=l;c>=0;c--){const f=this.members[c];if(f.isPresent!==!1){s=f;break}}return s?(this.promote(s),!0):!1}promote(a,l){const s=this.lead;if(a!==s&&(this.prevLead=s,this.lead=a,a.show(),s)){s.instance&&s.scheduleRender(),a.scheduleRender(),a.resumeFrom=s,l&&(a.resumeFrom.preserveOpacity=!0),s.snapshot&&(a.snapshot=s.snapshot,a.snapshot.latestValues=s.animationValues||s.latestValues),a.root&&a.root.isUpdating&&(a.isLayoutDirty=!0);const{crossfade:c}=a.options;c===!1&&s.hide()}}exitAnimationComplete(){this.members.forEach(a=>{const{options:l,resumingFrom:s}=a;l.onExitComplete&&l.onExitComplete(),s&&s.options.onExitComplete&&s.options.onExitComplete()})}scheduleRender(){this.members.forEach(a=>{a.instance&&a.scheduleRender(!1)})}removeLeadSnapshot(){this.lead&&this.lead.snapshot&&(this.lead.snapshot=void 0)}}const ls={hasAnimatedSinceResize:!0,hasEverUpdated:!1},tc=["","X","Y","Z"],Cj=1e3;let Dj=0;function ec(i,a,l,s){const{latestValues:c}=a;c[i]&&(l[i]=c[i],a.setStaticValue(i,0),s&&(s[i]=0))}function vy(i){if(i.hasCheckedOptimisedAppear=!0,i.root===i)return;const{visualElement:a}=i.options;if(!a)return;const l=Lv(a);if(window.MotionHasOptimisedAnimation(l,"transform")){const{layout:c,layoutId:f}=i.options;window.MotionCancelOptimisedAnimation(l,"transform",zt,!(c||f))}const{parent:s}=i;s&&!s.hasCheckedOptimisedAppear&&vy(s)}function yy({attachResizeListener:i,defaultParent:a,measureScroll:l,checkIsScrollRoot:s,resetTransform:c}){return class{constructor(d={},m=a?.()){this.id=Dj++,this.animationId=0,this.animationCommitId=0,this.children=new Set,this.options={},this.isTreeAnimating=!1,this.isAnimationBlocked=!1,this.isLayoutDirty=!1,this.isProjectionDirty=!1,this.isSharedProjectionDirty=!1,this.isTransformDirty=!1,this.updateManuallyBlocked=!1,this.updateBlockedByResize=!1,this.isUpdating=!1,this.isSVG=!1,this.needsReset=!1,this.shouldResetTransform=!1,this.hasCheckedOptimisedAppear=!1,this.treeScale={x:1,y:1},this.eventHandlers=new Map,this.hasTreeAnimated=!1,this.layoutVersion=0,this.updateScheduled=!1,this.scheduleUpdate=()=>this.update(),this.projectionUpdateScheduled=!1,this.checkUpdateFailed=()=>{this.isUpdating&&(this.isUpdating=!1,this.clearAllSnapshots())},this.updateProjection=()=>{this.projectionUpdateScheduled=!1,this.nodes.forEach(Oj),this.nodes.forEach(Bj),this.nodes.forEach(kj),this.nodes.forEach(Vj)},this.resolvedRelativeTargetAt=0,this.linkedParentVersion=0,this.hasProjected=!1,this.isVisible=!0,this.animationProgress=0,this.sharedNodes=new Map,this.latestValues=d,this.root=m?m.root||m:this,this.path=m?[...m.path,m]:[],this.parent=m,this.depth=m?m.depth+1:0;for(let g=0;g<this.path.length;g++)this.path[g].shouldResetTransform=!0;this.root===this&&(this.nodes=new wj)}addEventListener(d,m){return this.eventHandlers.has(d)||this.eventHandlers.set(d,new Yc),this.eventHandlers.get(d).add(m)}notifyListeners(d,...m){const g=this.eventHandlers.get(d);g&&g.notify(...m)}hasListeners(d){return this.eventHandlers.has(d)}mount(d){if(this.instance)return;this.isSVG=Iv(d)&&!zS(d),this.instance=d;const{layoutId:m,layout:g,visualElement:p}=this.options;if(p&&!p.current&&p.mount(d),this.root.nodes.add(this),this.parent&&this.parent.children.add(this),this.root.hasTreeAnimated&&(g||m)&&(this.isLayoutDirty=!0),i){let v,x=0;const j=()=>this.root.updateBlockedByResize=!1;zt.read(()=>{x=window.innerWidth}),i(d,()=>{const C=window.innerWidth;C!==x&&(x=C,this.root.updateBlockedByResize=!0,v&&v(),v=Aj(j,250),ls.hasAnimatedSinceResize&&(ls.hasAnimatedSinceResize=!1,this.nodes.forEach(Sg)))})}m&&this.root.registerSharedNode(m,this),this.options.animate!==!1&&p&&(m||g)&&this.addEventListener("didUpdate",({delta:v,hasLayoutChanged:x,hasRelativeLayoutChanged:j,layout:C})=>{if(this.isTreeAnimationBlocked()){this.target=void 0,this.relativeTarget=void 0;return}const E=this.options.transition||p.getDefaultTransition()||Yj,{onLayoutAnimationStart:L,onLayoutAnimationComplete:H}=p.getProps(),q=!this.targetLayout||!py(this.targetLayout,C),Y=!x&&j;if(this.options.layoutRoot||this.resumeFrom||Y||x&&(q||!this.currentAnimation)){this.resumeFrom&&(this.resumingFrom=this.resumeFrom,this.resumingFrom.resumingFrom=void 0);const U={...ef(E,"layout"),onPlay:L,onComplete:H};(p.shouldReduceMotion||this.options.layoutRoot)&&(U.delay=0,U.type=!1),this.startAnimation(U),this.setAnimationOrigin(v,Y)}else x||Sg(this),this.isLead()&&this.options.onExitComplete&&this.options.onExitComplete();this.targetLayout=C})}unmount(){this.options.layoutId&&this.willUpdate(),this.root.nodes.remove(this);const d=this.getStack();d&&d.remove(this),this.parent&&this.parent.children.delete(this),this.instance=void 0,this.eventHandlers.clear(),In(this.updateProjection)}blockUpdate(){this.updateManuallyBlocked=!0}unblockUpdate(){this.updateManuallyBlocked=!1}isUpdateBlocked(){return this.updateManuallyBlocked||this.updateBlockedByResize}isTreeAnimationBlocked(){return this.isAnimationBlocked||this.parent&&this.parent.isTreeAnimationBlocked()||!1}startUpdate(){this.isUpdateBlocked()||(this.isUpdating=!0,this.nodes&&this.nodes.forEach(Uj),this.animationId++)}getTransformTemplate(){const{visualElement:d}=this.options;return d&&d.getProps().transformTemplate}willUpdate(d=!0){if(this.root.hasTreeAnimated=!0,this.root.isUpdateBlocked()){this.options.onExitComplete&&this.options.onExitComplete();return}if(window.MotionCancelOptimisedAnimation&&!this.hasCheckedOptimisedAppear&&vy(this),!this.root.isUpdating&&this.root.startUpdate(),this.isLayoutDirty)return;this.isLayoutDirty=!0;for(let v=0;v<this.path.length;v++){const x=this.path[v];x.shouldResetTransform=!0,x.updateScroll("snapshot"),x.options.layoutRoot&&x.willUpdate(!1)}const{layoutId:m,layout:g}=this.options;if(m===void 0&&!g)return;const p=this.getTransformTemplate();this.prevTransformTemplateValue=p?p(this.latestValues,""):void 0,this.updateSnapshot(),d&&this.notifyListeners("willUpdate")}update(){if(this.updateScheduled=!1,this.isUpdateBlocked()){this.unblockUpdate(),this.clearAllSnapshots(),this.nodes.forEach(xg);return}if(this.animationId<=this.animationCommitId){this.nodes.forEach(bg);return}this.animationCommitId=this.animationId,this.isUpdating?(this.isUpdating=!1,this.nodes.forEach(Lj),this.nodes.forEach(Rj),this.nodes.forEach(zj)):this.nodes.forEach(bg),this.clearAllSnapshots();const m=oe.now();ie.delta=We(0,1e3/60,m-ie.timestamp),ie.timestamp=m,ie.isProcessing=!0,Qu.update.process(ie),Qu.preRender.process(ie),Qu.render.process(ie),ie.isProcessing=!1}didUpdate(){this.updateScheduled||(this.updateScheduled=!0,sf.read(this.scheduleUpdate))}clearAllSnapshots(){this.nodes.forEach(_j),this.sharedNodes.forEach(qj)}scheduleUpdateProjection(){this.projectionUpdateScheduled||(this.projectionUpdateScheduled=!0,zt.preRender(this.updateProjection,!1,!0))}scheduleCheckAfterUnmount(){zt.postRender(()=>{this.isLayoutDirty?this.root.didUpdate():this.root.checkUpdateFailed()})}updateSnapshot(){this.snapshot||!this.instance||(this.snapshot=this.measure(),this.snapshot&&!ue(this.snapshot.measuredBox.x)&&!ue(this.snapshot.measuredBox.y)&&(this.snapshot=void 0))}updateLayout(){if(!this.instance||(this.updateScroll(),!(this.options.alwaysMeasureLayout&&this.isLead())&&!this.isLayoutDirty))return;if(this.resumeFrom&&!this.resumeFrom.instance)for(let g=0;g<this.path.length;g++)this.path[g].updateScroll();const d=this.layout;this.layout=this.measure(!1),this.layoutVersion++,this.layoutCorrected=It(),this.isLayoutDirty=!1,this.projectionDelta=void 0,this.notifyListeners("measure",this.layout.layoutBox);const{visualElement:m}=this.options;m&&m.notify("LayoutMeasure",this.layout.layoutBox,d?d.layoutBox:void 0)}updateScroll(d="measure"){let m=!!(this.options.layoutScroll&&this.instance);if(this.scroll&&this.scroll.animationId===this.root.animationId&&this.scroll.phase===d&&(m=!1),m&&this.instance){const g=s(this.instance);this.scroll={animationId:this.root.animationId,phase:d,isRoot:g,offset:l(this.instance),wasRoot:this.scroll?this.scroll.isRoot:g}}}resetTransform(){if(!c)return;const d=this.isLayoutDirty||this.shouldResetTransform||this.options.alwaysMeasureLayout,m=this.projectionDelta&&!hy(this.projectionDelta),g=this.getTransformTemplate(),p=g?g(this.latestValues,""):void 0,v=p!==this.prevTransformTemplateValue;d&&this.instance&&(m||yi(this.latestValues)||v)&&(c(this.instance,p),this.shouldResetTransform=!1,this.scheduleRender())}measure(d=!0){const m=this.measurePageBox();let g=this.removeElementScroll(m);return d&&(g=this.removeTransform(g)),Xj(g),{animationId:this.root.animationId,measuredBox:m,layoutBox:g,latestValues:{},source:this.id}}measurePageBox(){const{visualElement:d}=this.options;if(!d)return It();const m=d.measureViewportBox();if(!(this.scroll?.wasRoot||this.path.some(Zj))){const{scroll:p}=this.root;p&&(oa(m.x,p.offset.x),oa(m.y,p.offset.y))}return m}removeElementScroll(d){const m=It();if(Xe(m,d),this.scroll?.wasRoot)return m;for(let g=0;g<this.path.length;g++){const p=this.path[g],{scroll:v,options:x}=p;p!==this.root&&v&&x.layoutScroll&&(v.wasRoot&&Xe(m,d),oa(m.x,v.offset.x),oa(m.y,v.offset.y))}return m}applyTransform(d,m=!1){const g=It();Xe(g,d);for(let p=0;p<this.path.length;p++){const v=this.path[p];!m&&v.options.layoutScroll&&v.scroll&&v!==v.root&&ua(g,{x:-v.scroll.offset.x,y:-v.scroll.offset.y}),yi(v.latestValues)&&ua(g,v.latestValues)}return yi(this.latestValues)&&ua(g,this.latestValues),g}removeTransform(d){const m=It();Xe(m,d);for(let g=0;g<this.path.length;g++){const p=this.path[g];if(!p.instance||!yi(p.latestValues))continue;Rc(p.latestValues)&&p.updateSnapshot();const v=It(),x=p.measurePageBox();Xe(v,x),og(m,p.latestValues,p.snapshot?p.snapshot.layoutBox:void 0,v)}return yi(this.latestValues)&&og(m,this.latestValues),m}setTargetDelta(d){this.targetDelta=d,this.root.scheduleUpdateProjection(),this.isProjectionDirty=!0}setOptions(d){this.options={...this.options,...d,crossfade:d.crossfade!==void 0?d.crossfade:!0}}clearMeasurements(){this.scroll=void 0,this.layout=void 0,this.snapshot=void 0,this.prevTransformTemplateValue=void 0,this.targetDelta=void 0,this.target=void 0,this.isLayoutDirty=!1}forceRelativeParentToResolveTarget(){this.relativeParent&&this.relativeParent.resolvedRelativeTargetAt!==ie.timestamp&&this.relativeParent.resolveTargetDelta(!0)}resolveTargetDelta(d=!1){const m=this.getLead();this.isProjectionDirty||(this.isProjectionDirty=m.isProjectionDirty),this.isTransformDirty||(this.isTransformDirty=m.isTransformDirty),this.isSharedProjectionDirty||(this.isSharedProjectionDirty=m.isSharedProjectionDirty);const g=!!this.resumingFrom||this!==m;if(!(d||g&&this.isSharedProjectionDirty||this.isProjectionDirty||this.parent?.isProjectionDirty||this.attemptToResolveRelativeTarget||this.root.updateBlockedByResize))return;const{layout:v,layoutId:x}=this.options;if(!this.layout||!(v||x))return;this.resolvedRelativeTargetAt=ie.timestamp;const j=this.getClosestProjectingParent();j&&this.linkedParentVersion!==j.layoutVersion&&!j.options.layoutRoot&&this.removeRelativeTarget(),!this.targetDelta&&!this.relativeTarget&&(j&&j.layout?this.createRelativeTarget(j,this.layout.layoutBox,j.layout.layoutBox):this.removeRelativeTarget()),!(!this.relativeTarget&&!this.targetDelta)&&(this.target||(this.target=It(),this.targetWithTransforms=It()),this.relativeTarget&&this.relativeTargetOrigin&&this.relativeParent&&this.relativeParent.target?(this.forceRelativeParentToResolveTarget(),pj(this.target,this.relativeTarget,this.relativeParent.target)):this.targetDelta?(this.resumingFrom?this.target=this.applyTransform(this.layout.layoutBox):Xe(this.target,this.layout.layoutBox),ey(this.target,this.targetDelta)):Xe(this.target,this.layout.layoutBox),this.attemptToResolveRelativeTarget&&(this.attemptToResolveRelativeTarget=!1,j&&!!j.resumingFrom==!!this.resumingFrom&&!j.options.layoutScroll&&j.target&&this.animationProgress!==1?this.createRelativeTarget(j,this.target,j.target):this.relativeParent=this.relativeTarget=void 0))}getClosestProjectingParent(){if(!(!this.parent||Rc(this.parent.latestValues)||ty(this.parent.latestValues)))return this.parent.isProjecting()?this.parent:this.parent.getClosestProjectingParent()}isProjecting(){return!!((this.relativeTarget||this.targetDelta||this.options.layoutRoot)&&this.layout)}createRelativeTarget(d,m,g){this.relativeParent=d,this.linkedParentVersion=d.layoutVersion,this.forceRelativeParentToResolveTarget(),this.relativeTarget=It(),this.relativeTargetOrigin=It(),ds(this.relativeTargetOrigin,m,g),Xe(this.relativeTarget,this.relativeTargetOrigin)}removeRelativeTarget(){this.relativeParent=this.relativeTarget=void 0}calcProjection(){const d=this.getLead(),m=!!this.resumingFrom||this!==d;let g=!0;if((this.isProjectionDirty||this.parent?.isProjectionDirty)&&(g=!1),m&&(this.isSharedProjectionDirty||this.isTransformDirty)&&(g=!1),this.resolvedRelativeTargetAt===ie.timestamp&&(g=!1),g)return;const{layout:p,layoutId:v}=this.options;if(this.isTreeAnimating=!!(this.parent&&this.parent.isTreeAnimating||this.currentAnimation||this.pendingAnimation),this.isTreeAnimating||(this.targetDelta=this.relativeTarget=void 0),!this.layout||!(p||v))return;Xe(this.layoutCorrected,this.layout.layoutBox);const x=this.treeScale.x,j=this.treeScale.y;YS(this.layoutCorrected,this.treeScale,this.path,m),d.layout&&!d.target&&(this.treeScale.x!==1||this.treeScale.y!==1)&&(d.target=d.layout.layoutBox,d.targetWithTransforms=It());const{target:C}=d;if(!C){this.prevProjectionDelta&&(this.createProjectionDeltas(),this.scheduleRender());return}!this.projectionDelta||!this.prevProjectionDelta?this.createProjectionDeltas():(cg(this.prevProjectionDelta.x,this.projectionDelta.x),cg(this.prevProjectionDelta.y,this.projectionDelta.y)),xr(this.projectionDelta,this.layoutCorrected,C,this.latestValues),(this.treeScale.x!==x||this.treeScale.y!==j||!mg(this.projectionDelta.x,this.prevProjectionDelta.x)||!mg(this.projectionDelta.y,this.prevProjectionDelta.y))&&(this.hasProjected=!0,this.scheduleRender(),this.notifyListeners("projectionUpdate",C))}hide(){this.isVisible=!1}show(){this.isVisible=!0}scheduleRender(d=!0){if(this.options.visualElement?.scheduleRender(),d){const m=this.getStack();m&&m.scheduleRender()}this.resumingFrom&&!this.resumingFrom.instance&&(this.resumingFrom=void 0)}createProjectionDeltas(){this.prevProjectionDelta=sa(),this.projectionDelta=sa(),this.projectionDeltaWithTransform=sa()}setAnimationOrigin(d,m=!1){const g=this.snapshot,p=g?g.latestValues:{},v={...this.latestValues},x=sa();(!this.relativeParent||!this.relativeParent.options.layoutRoot)&&(this.relativeTarget=this.relativeTargetOrigin=void 0),this.attemptToResolveRelativeTarget=!m;const j=It(),C=g?g.source:void 0,E=this.layout?this.layout.source:void 0,L=C!==E,H=this.getStack(),q=!H||H.members.length<=1,Y=!!(L&&!q&&this.options.crossfade===!0&&!this.path.some(Gj));this.animationProgress=0;let U;this.mixTargetDelta=P=>{const X=P/1e3;jg(x.x,d.x,X),jg(x.y,d.y,X),this.setTargetDelta(x),this.relativeTarget&&this.relativeTargetOrigin&&this.layout&&this.relativeParent&&this.relativeParent.layout&&(ds(j,this.layout.layoutBox,this.relativeParent.layout.layoutBox),Hj(this.relativeTarget,this.relativeTargetOrigin,j,X),U&&yj(this.relativeTarget,U)&&(this.isProjectionDirty=!1),U||(U=It()),Xe(U,this.relativeTarget)),L&&(this.animationValues=v,Sj(v,p,this.latestValues,X,Y,q)),this.root.scheduleUpdateProjection(),this.scheduleRender(),this.animationProgress=X},this.mixTargetDelta(this.options.layoutRoot?1e3:0)}startAnimation(d){this.notifyListeners("animationStart"),this.currentAnimation?.stop(),this.resumingFrom?.currentAnimation?.stop(),this.pendingAnimation&&(In(this.pendingAnimation),this.pendingAnimation=void 0),this.pendingAnimation=zt.update(()=>{ls.hasAnimatedSinceResize=!0,this.motionValue||(this.motionValue=ha(0)),this.currentAnimation=Mj(this.motionValue,[0,1e3],{...d,velocity:0,isSync:!0,onUpdate:m=>{this.mixTargetDelta(m),d.onUpdate&&d.onUpdate(m)},onStop:()=>{},onComplete:()=>{d.onComplete&&d.onComplete(),this.completeAnimation()}}),this.resumingFrom&&(this.resumingFrom.currentAnimation=this.currentAnimation),this.pendingAnimation=void 0})}completeAnimation(){this.resumingFrom&&(this.resumingFrom.currentAnimation=void 0,this.resumingFrom.preserveOpacity=void 0);const d=this.getStack();d&&d.exitAnimationComplete(),this.resumingFrom=this.currentAnimation=this.animationValues=void 0,this.notifyListeners("animationComplete")}finishAnimation(){this.currentAnimation&&(this.mixTargetDelta&&this.mixTargetDelta(Cj),this.currentAnimation.stop()),this.completeAnimation()}applyTransformsToTarget(){const d=this.getLead();let{targetWithTransforms:m,target:g,layout:p,latestValues:v}=d;if(!(!m||!g||!p)){if(this!==d&&this.layout&&p&&xy(this.options.animationType,this.layout.layoutBox,p.layoutBox)){g=this.target||It();const x=ue(this.layout.layoutBox.x);g.x.min=d.target.x.min,g.x.max=g.x.min+x;const j=ue(this.layout.layoutBox.y);g.y.min=d.target.y.min,g.y.max=g.y.min+j}Xe(m,g),ua(m,v),xr(this.projectionDeltaWithTransform,this.layoutCorrected,m,v)}}registerSharedNode(d,m){this.sharedNodes.has(d)||this.sharedNodes.set(d,new Nj),this.sharedNodes.get(d).add(m);const p=m.options.initialPromotionConfig;m.promote({transition:p?p.transition:void 0,preserveFollowOpacity:p&&p.shouldPreserveFollowOpacity?p.shouldPreserveFollowOpacity(m):void 0})}isLead(){const d=this.getStack();return d?d.lead===this:!0}getLead(){const{layoutId:d}=this.options;return d?this.getStack()?.lead||this:this}getPrevLead(){const{layoutId:d}=this.options;return d?this.getStack()?.prevLead:void 0}getStack(){const{layoutId:d}=this.options;if(d)return this.root.sharedNodes.get(d)}promote({needsReset:d,transition:m,preserveFollowOpacity:g}={}){const p=this.getStack();p&&p.promote(this,g),d&&(this.projectionDelta=void 0,this.needsReset=!0),m&&this.setOptions({transition:m})}relegate(){const d=this.getStack();return d?d.relegate(this):!1}resetSkewAndRotation(){const{visualElement:d}=this.options;if(!d)return;let m=!1;const{latestValues:g}=d;if((g.z||g.rotate||g.rotateX||g.rotateY||g.rotateZ||g.skewX||g.skewY)&&(m=!0),!m)return;const p={};g.z&&ec("z",d,p,this.animationValues);for(let v=0;v<tc.length;v++)ec(`rotate${tc[v]}`,d,p,this.animationValues),ec(`skew${tc[v]}`,d,p,this.animationValues);d.render();for(const v in p)d.setStaticValue(v,p[v]),this.animationValues&&(this.animationValues[v]=p[v]);d.scheduleRender()}applyProjectionStyles(d,m){if(!this.instance||this.isSVG)return;if(!this.isVisible){d.visibility="hidden";return}const g=this.getTransformTemplate();if(this.needsReset){this.needsReset=!1,d.visibility="",d.opacity="",d.pointerEvents=rs(m?.pointerEvents)||"",d.transform=g?g(this.latestValues,""):"none";return}const p=this.getLead();if(!this.projectionDelta||!this.layout||!p.target){this.options.layoutId&&(d.opacity=this.latestValues.opacity!==void 0?this.latestValues.opacity:1,d.pointerEvents=rs(m?.pointerEvents)||""),this.hasProjected&&!yi(this.latestValues)&&(d.transform=g?g({},""):"none",this.hasProjected=!1);return}d.visibility="";const v=p.animationValues||p.latestValues;this.applyTransformsToTarget();let x=xj(this.projectionDeltaWithTransform,this.treeScale,v);g&&(x=g(v,x)),d.transform=x;const{x:j,y:C}=this.projectionDelta;d.transformOrigin=`${j.origin*100}% ${C.origin*100}% 0`,p.animationValues?d.opacity=p===this?v.opacity??this.latestValues.opacity??1:this.preserveOpacity?this.latestValues.opacity:v.opacityExit:d.opacity=p===this?v.opacity!==void 0?v.opacity:"":v.opacityExit!==void 0?v.opacityExit:0;for(const E in Oc){if(v[E]===void 0)continue;const{correct:L,applyTo:H,isCSSVariable:q}=Oc[E],Y=x==="none"?v[E]:L(v[E],p);if(H){const U=H.length;for(let P=0;P<U;P++)d[H[P]]=Y}else q?this.options.visualElement.renderState.vars[E]=Y:d[E]=Y}this.options.layoutId&&(d.pointerEvents=p===this?rs(m?.pointerEvents)||"":"none")}clearSnapshot(){this.resumeFrom=this.snapshot=void 0}resetTree(){this.root.nodes.forEach(d=>d.currentAnimation?.stop()),this.root.nodes.forEach(xg),this.root.sharedNodes.clear()}}}function Rj(i){i.updateLayout()}function zj(i){const a=i.resumeFrom?.snapshot||i.snapshot;if(i.isLead()&&i.layout&&a&&i.hasListeners("didUpdate")){const{layoutBox:l,measuredBox:s}=i.layout,{animationType:c}=i.options,f=a.source!==i.layout.source;c==="size"?ke(v=>{const x=f?a.measuredBox[v]:a.layoutBox[v],j=ue(x);x.min=l[v].min,x.max=x.min+j}):xy(c,a.layoutBox,l)&&ke(v=>{const x=f?a.measuredBox[v]:a.layoutBox[v],j=ue(l[v]);x.max=x.min+j,i.relativeTarget&&!i.currentAnimation&&(i.isProjectionDirty=!0,i.relativeTarget[v].max=i.relativeTarget[v].min+j)});const d=sa();xr(d,l,a.layoutBox);const m=sa();f?xr(m,i.applyTransform(s,!0),a.measuredBox):xr(m,l,a.layoutBox);const g=!hy(d);let p=!1;if(!i.resumeFrom){const v=i.getClosestProjectingParent();if(v&&!v.resumeFrom){const{snapshot:x,layout:j}=v;if(x&&j){const C=It();ds(C,a.layoutBox,x.layoutBox);const E=It();ds(E,l,j.layoutBox),py(C,E)||(p=!0),v.options.layoutRoot&&(i.relativeTarget=E,i.relativeTargetOrigin=C,i.relativeParent=v)}}}i.notifyListeners("didUpdate",{layout:l,snapshot:a,delta:m,layoutDelta:d,hasLayoutChanged:g,hasRelativeLayoutChanged:p})}else if(i.isLead()){const{onExitComplete:l}=i.options;l&&l()}i.options.transition=void 0}function Oj(i){i.parent&&(i.isProjecting()||(i.isProjectionDirty=i.parent.isProjectionDirty),i.isSharedProjectionDirty||(i.isSharedProjectionDirty=!!(i.isProjectionDirty||i.parent.isProjectionDirty||i.parent.isSharedProjectionDirty)),i.isTransformDirty||(i.isTransformDirty=i.parent.isTransformDirty))}function Vj(i){i.isProjectionDirty=i.isSharedProjectionDirty=i.isTransformDirty=!1}function _j(i){i.clearSnapshot()}function xg(i){i.clearMeasurements()}function bg(i){i.isLayoutDirty=!1}function Lj(i){const{visualElement:a}=i.options;a&&a.getProps().onBeforeLayoutMeasure&&a.notify("BeforeLayoutMeasure"),i.resetTransform()}function Sg(i){i.finishAnimation(),i.targetDelta=i.relativeTarget=i.target=void 0,i.isProjectionDirty=!0}function Bj(i){i.resolveTargetDelta()}function kj(i){i.calcProjection()}function Uj(i){i.resetSkewAndRotation()}function qj(i){i.removeLeadSnapshot()}function jg(i,a,l){i.translate=Vt(a.translate,0,l),i.scale=Vt(a.scale,1,l),i.origin=a.origin,i.originPoint=a.originPoint}function Tg(i,a,l,s){i.min=Vt(a.min,l.min,s),i.max=Vt(a.max,l.max,s)}function Hj(i,a,l,s){Tg(i.x,a.x,l.x,s),Tg(i.y,a.y,l.y,s)}function Gj(i){return i.animationValues&&i.animationValues.opacityExit!==void 0}const Yj={duration:.45,ease:[.4,0,.1,1]},Ag=i=>typeof navigator<"u"&&navigator.userAgent&&navigator.userAgent.toLowerCase().includes(i),Mg=Ag("applewebkit/")&&!Ag("chrome/")?Math.round:qe;function Eg(i){i.min=Mg(i.min),i.max=Mg(i.max)}function Xj(i){Eg(i.x),Eg(i.y)}function xy(i,a,l){return i==="position"||i==="preserve-aspect"&&!hj(pg(a),pg(l),.2)}function Zj(i){return i!==i.root&&i.scroll?.wasRoot}const Qj=yy({attachResizeListener:(i,a)=>Er(i,"resize",a),measureScroll:()=>({x:document.documentElement.scrollLeft||document.body.scrollLeft,y:document.documentElement.scrollTop||document.body.scrollTop}),checkIsScrollRoot:()=>!0}),nc={current:void 0},by=yy({measureScroll:i=>({x:i.scrollLeft,y:i.scrollTop}),defaultParent:()=>{if(!nc.current){const i=new Qj({});i.mount(window),i.setOptions({layoutScroll:!0}),nc.current=i}return nc.current},resetTransform:(i,a)=>{i.style.transform=a!==void 0?a:"none"},checkIsScrollRoot:i=>window.getComputedStyle(i).position==="fixed"}),hf=O.createContext({transformPagePoint:i=>i,isStatic:!1,reducedMotion:"never"});function wg(i,a){if(typeof i=="function")return i(a);i!=null&&(i.current=a)}function Kj(...i){return a=>{let l=!1;const s=i.map(c=>{const f=wg(c,a);return!l&&typeof f=="function"&&(l=!0),f});if(l)return()=>{for(let c=0;c<s.length;c++){const f=s[c];typeof f=="function"?f():wg(i[c],null)}}}}function Ij(...i){return O.useCallback(Kj(...i),i)}class Pj extends O.Component{getSnapshotBeforeUpdate(a){const l=this.props.childRef.current;if(l&&a.isPresent&&!this.props.isPresent){const s=l.offsetParent,c=Yv(s)&&s.offsetWidth||0,f=this.props.sizeRef.current;f.height=l.offsetHeight||0,f.width=l.offsetWidth||0,f.top=l.offsetTop,f.left=l.offsetLeft,f.right=c-f.width-f.left}return null}componentDidUpdate(){}render(){return this.props.children}}function Jj({children:i,isPresent:a,anchorX:l,root:s}){const c=O.useId(),f=O.useRef(null),d=O.useRef({width:0,height:0,top:0,left:0,right:0}),{nonce:m}=O.useContext(hf),g=i.props?.ref??i?.ref,p=Ij(f,g);return O.useInsertionEffect(()=>{const{width:v,height:x,top:j,left:C,right:E}=d.current;if(a||!f.current||!v||!x)return;const L=l==="left"?`left: ${C}`:`right: ${E}`;f.current.dataset.motionPopId=c;const H=document.createElement("style");m&&(H.nonce=m);const q=s??document.head;return q.appendChild(H),H.sheet&&H.sheet.insertRule(`
          [data-motion-pop-id="${c}"] {
            position: absolute !important;
            width: ${v}px !important;
            height: ${x}px !important;
            ${L}px !important;
            top: ${j}px !important;
          }
        `),()=>{q.contains(H)&&q.removeChild(H)}},[a]),A.jsx(Pj,{isPresent:a,childRef:f,sizeRef:d,children:O.cloneElement(i,{ref:p})})}const Fj=({children:i,initial:a,isPresent:l,onExitComplete:s,custom:c,presenceAffectsLayout:f,mode:d,anchorX:m,root:g})=>{const p=kc(Wj),v=O.useId();let x=!0,j=O.useMemo(()=>(x=!1,{id:v,initial:a,isPresent:l,custom:c,onExitComplete:C=>{p.set(C,!0);for(const E of p.values())if(!E)return;s&&s()},register:C=>(p.set(C,!1),()=>p.delete(C))}),[l,p,s]);return f&&x&&(j={...j}),O.useMemo(()=>{p.forEach((C,E)=>p.set(E,!1))},[l]),O.useEffect(()=>{!l&&!p.size&&s&&s()},[l]),d==="popLayout"&&(i=A.jsx(Jj,{isPresent:l,anchorX:m,root:g,children:i})),A.jsx(ms.Provider,{value:j,children:i})};function Wj(){return new Map}function Sy(i=!0){const a=O.useContext(ms);if(a===null)return[!0,null];const{isPresent:l,onExitComplete:s,register:c}=a,f=O.useId();O.useEffect(()=>{if(i)return c(f)},[i]);const d=O.useCallback(()=>i&&s&&s(f),[f,s,i]);return!l&&s?[!1,d]:[!0]}const $l=i=>i.key||"";function Ng(i){const a=[];return O.Children.forEach(i,l=>{O.isValidElement(l)&&a.push(l)}),a}const ys=({children:i,custom:a,initial:l=!0,onExitComplete:s,presenceAffectsLayout:c=!0,mode:f="sync",propagate:d=!1,anchorX:m="left",root:g})=>{const[p,v]=Sy(d),x=O.useMemo(()=>Ng(i),[i]),j=d&&!p?[]:x.map($l),C=O.useRef(!0),E=O.useRef(x),L=kc(()=>new Map),H=O.useRef(new Set),[q,Y]=O.useState(x),[U,P]=O.useState(x);Wg(()=>{C.current=!1,E.current=x;for(let Z=0;Z<U.length;Z++){const J=$l(U[Z]);j.includes(J)?(L.delete(J),H.current.delete(J)):L.get(J)!==!0&&L.set(J,!1)}},[U,j.length,j.join("-")]);const X=[];if(x!==q){let Z=[...x];for(let J=0;J<U.length;J++){const rt=U[J],at=$l(rt);j.includes(at)||(Z.splice(J,0,rt),X.push(rt))}return f==="wait"&&X.length&&(Z=X),P(Ng(Z)),Y(x),null}const{forceRender:F}=O.useContext(Bc);return A.jsx(A.Fragment,{children:U.map(Z=>{const J=$l(Z),rt=d&&!p?!1:x===U||j.includes(J),at=()=>{if(H.current.has(J))return;if(H.current.add(J),L.has(J))L.set(J,!0);else return;let St=!0;L.forEach(jt=>{jt||(St=!1)}),St&&(F?.(),P(E.current),d&&v?.(),s&&s())};return A.jsx(Fj,{isPresent:rt,initial:!C.current||l?void 0:!1,custom:a,presenceAffectsLayout:c,mode:f,root:g,onExitComplete:rt?void 0:at,anchorX:m,children:Z},J)})})},jy=O.createContext({strict:!1}),Cg={animation:["animate","variants","whileHover","whileTap","exit","whileInView","whileFocus","whileDrag"],exit:["exit"],drag:["drag","dragControls"],focus:["whileFocus"],hover:["whileHover","onHoverStart","onHoverEnd"],tap:["whileTap","onTap","onTapStart","onTapCancel"],pan:["onPan","onPanStart","onPanSessionStart","onPanEnd"],inView:["whileInView","onViewportEnter","onViewportLeave"],layout:["layout","layoutId"]};let Dg=!1;function $j(){if(Dg)return;const i={};for(const a in Cg)i[a]={isEnabled:l=>Cg[a].some(s=>!!l[s])};Fv(i),Dg=!0}function Ty(){return $j(),US()}function t2(i){const a=Ty();for(const l in i)a[l]={...a[l],...i[l]};Fv(a)}const e2=new Set(["animate","exit","variants","initial","style","values","variants","transition","transformTemplate","custom","inherit","onBeforeLayoutMeasure","onAnimationStart","onAnimationComplete","onUpdate","onDragStart","onDrag","onDragEnd","onMeasureDragConstraints","onDirectionLock","onDragTransitionEnd","_dragX","_dragY","onHoverStart","onHoverEnd","onViewportEnter","onViewportLeave","globalTapTarget","ignoreStrict","viewport"]);function hs(i){return i.startsWith("while")||i.startsWith("drag")&&i!=="draggable"||i.startsWith("layout")||i.startsWith("onTap")||i.startsWith("onPan")||i.startsWith("onLayout")||e2.has(i)}let Ay=i=>!hs(i);function n2(i){typeof i=="function"&&(Ay=a=>a.startsWith("on")?!hs(a):i(a))}try{n2(require("@emotion/is-prop-valid").default)}catch{}function i2(i,a,l){const s={};for(const c in i)c==="values"&&typeof i.values=="object"||(Ay(c)||l===!0&&hs(c)||!a&&!hs(c)||i.draggable&&c.startsWith("onDrag"))&&(s[c]=i[c]);return s}const xs=O.createContext({});function a2(i,a){if(vs(i)){const{initial:l,animate:s}=i;return{initial:l===!1||Mr(l)?l:void 0,animate:Mr(s)?s:void 0}}return i.inherit!==!1?a:{}}function r2(i){const{initial:a,animate:l}=a2(i,O.useContext(xs));return O.useMemo(()=>({initial:a,animate:l}),[Rg(a),Rg(l)])}function Rg(i){return Array.isArray(i)?i.join(" "):i}const pf=()=>({style:{},transform:{},transformOrigin:{},vars:{}});function My(i,a,l){for(const s in a)!le(a[s])&&!ay(s,l)&&(i[s]=a[s])}function l2({transformTemplate:i},a){return O.useMemo(()=>{const l=pf();return ff(l,a,i),Object.assign({},l.vars,l.style)},[a])}function s2(i,a){const l=i.style||{},s={};return My(s,l,i),Object.assign(s,l2(i,a)),s}function o2(i,a){const l={},s=s2(i,a);return i.drag&&i.dragListener!==!1&&(l.draggable=!1,s.userSelect=s.WebkitUserSelect=s.WebkitTouchCallout="none",s.touchAction=i.drag===!0?"none":`pan-${i.drag==="x"?"y":"x"}`),i.tabIndex===void 0&&(i.onTap||i.onTapStart||i.whileTap)&&(l.tabIndex=0),l.style=s,l}const Ey=()=>({...pf(),attrs:{}});function u2(i,a,l,s){const c=O.useMemo(()=>{const f=Ey();return ry(f,a,sy(s),i.transformTemplate,i.style),{...f.attrs,style:{...f.style}}},[a]);if(i.style){const f={};My(f,i.style,i),c.style={...f,...c.style}}return c}const c2=["animate","circle","defs","desc","ellipse","g","image","line","filter","marker","mask","metadata","path","pattern","polygon","polyline","rect","stop","switch","symbol","svg","text","tspan","use","view"];function mf(i){return typeof i!="string"||i.includes("-")?!1:!!(c2.indexOf(i)>-1||/[A-Z]/u.test(i))}function f2(i,a,l,{latestValues:s},c,f=!1,d){const g=(d??mf(i)?u2:o2)(a,s,c,i),p=i2(a,typeof i=="string",f),v=i!==O.Fragment?{...p,...g,ref:l}:{},{children:x}=a,j=O.useMemo(()=>le(x)?x.get():x,[x]);return O.createElement(i,{...v,children:j})}function d2({scrapeMotionValuesFromProps:i,createRenderState:a},l,s,c){return{latestValues:h2(l,s,c,i),renderState:a()}}function h2(i,a,l,s){const c={},f=s(i,{});for(const j in f)c[j]=rs(f[j]);let{initial:d,animate:m}=i;const g=vs(i),p=Jv(i);a&&p&&!g&&i.inherit!==!1&&(d===void 0&&(d=a.initial),m===void 0&&(m=a.animate));let v=l?l.initial===!1:!1;v=v||d===!1;const x=v?m:d;if(x&&typeof x!="boolean"&&!gs(x)){const j=Array.isArray(x)?x:[x];for(let C=0;C<j.length;C++){const E=af(i,j[C]);if(E){const{transitionEnd:L,transition:H,...q}=E;for(const Y in q){let U=q[Y];if(Array.isArray(U)){const P=v?U.length-1:0;U=U[P]}U!==null&&(c[Y]=U)}for(const Y in L)c[Y]=L[Y]}}}return c}const wy=i=>(a,l)=>{const s=O.useContext(xs),c=O.useContext(ms),f=()=>d2(i,a,s,c);return l?f():kc(f)},p2=wy({scrapeMotionValuesFromProps:df,createRenderState:pf}),m2=wy({scrapeMotionValuesFromProps:oy,createRenderState:Ey}),g2=Symbol.for("motionComponentSymbol");function v2(i,a,l){const s=O.useRef(l);O.useInsertionEffect(()=>{s.current=l});const c=O.useRef(null);return O.useCallback(f=>{f&&i.onMount?.(f),a&&(f?a.mount(f):a.unmount());const d=s.current;if(typeof d=="function")if(f){const m=d(f);typeof m=="function"&&(c.current=m)}else c.current?(c.current(),c.current=null):d(f);else d&&(d.current=f)},[a])}const Ny=O.createContext({});function mr(i){return i&&typeof i=="object"&&Object.prototype.hasOwnProperty.call(i,"current")}function y2(i,a,l,s,c,f){const{visualElement:d}=O.useContext(xs),m=O.useContext(jy),g=O.useContext(ms),p=O.useContext(hf).reducedMotion,v=O.useRef(null);s=s||m.renderer,!v.current&&s&&(v.current=s(i,{visualState:a,parent:d,props:l,presenceContext:g,blockInitialAnimation:g?g.initial===!1:!1,reducedMotionConfig:p,isSVG:f}));const x=v.current,j=O.useContext(Ny);x&&!x.projection&&c&&(x.type==="html"||x.type==="svg")&&x2(v.current,l,c,j);const C=O.useRef(!1);O.useInsertionEffect(()=>{x&&C.current&&x.update(l,g)});const E=l[_v],L=O.useRef(!!E&&!window.MotionHandoffIsComplete?.(E)&&window.MotionHasOptimisedAnimation?.(E));return Wg(()=>{x&&(C.current=!0,window.MotionIsMounted=!0,x.updateFeatures(),x.scheduleRenderMicrotask(),L.current&&x.animationState&&x.animationState.animateChanges())}),O.useEffect(()=>{x&&(!L.current&&x.animationState&&x.animationState.animateChanges(),L.current&&(queueMicrotask(()=>{window.MotionHandoffMarkAsComplete?.(E)}),L.current=!1),x.enteringChildren=void 0)}),x}function x2(i,a,l,s){const{layoutId:c,layout:f,drag:d,dragConstraints:m,layoutScroll:g,layoutRoot:p,layoutCrossfade:v}=a;i.projection=new l(i.latestValues,a["data-framer-portal-id"]?void 0:Cy(i.parent)),i.projection.setOptions({layoutId:c,layout:f,alwaysMeasureLayout:!!d||m&&mr(m),visualElement:i,animationType:typeof f=="string"?f:"both",initialPromotionConfig:s,crossfade:v,layoutScroll:g,layoutRoot:p})}function Cy(i){if(i)return i.options.allowProjection!==!1?i.projection:Cy(i.parent)}function ic(i,{forwardMotionProps:a=!1,type:l}={},s,c){s&&t2(s);const f=l?l==="svg":mf(i),d=f?m2:p2;function m(p,v){let x;const j={...O.useContext(hf),...p,layoutId:b2(p)},{isStatic:C}=j,E=r2(p),L=d(p,C);if(!C&&Fg){S2();const H=j2(j);x=H.MeasureLayout,E.visualElement=y2(i,L,j,c,H.ProjectionNode,f)}return A.jsxs(xs.Provider,{value:E,children:[x&&E.visualElement?A.jsx(x,{visualElement:E.visualElement,...j}):null,f2(i,p,v2(L,E.visualElement,v),L,C,a,f)]})}m.displayName=`motion.${typeof i=="string"?i:`create(${i.displayName??i.name??""})`}`;const g=O.forwardRef(m);return g[g2]=i,g}function b2({layoutId:i}){const a=O.useContext(Bc).id;return a&&i!==void 0?a+"-"+i:i}function S2(i,a){O.useContext(jy).strict}function j2(i){const a=Ty(),{drag:l,layout:s}=a;if(!l&&!s)return{};const c={...l,...s};return{MeasureLayout:l?.isEnabled(i)||s?.isEnabled(i)?c.MeasureLayout:void 0,ProjectionNode:c.ProjectionNode}}function T2(i,a){if(typeof Proxy>"u")return ic;const l=new Map,s=(f,d)=>ic(f,d,i,a),c=(f,d)=>s(f,d);return new Proxy(c,{get:(f,d)=>d==="create"?s:(l.has(d)||l.set(d,ic(d,void 0,i,a)),l.get(d))})}const A2=(i,a)=>a.isSVG??mf(i)?new nj(a):new JS(a,{allowProjection:i!==O.Fragment});class M2 extends Jn{constructor(a){super(a),a.animationState||(a.animationState=sj(a))}updateAnimationControlsSubscription(){const{animate:a}=this.node.getProps();gs(a)&&(this.unmountControls=a.subscribe(this.node))}mount(){this.updateAnimationControlsSubscription()}update(){const{animate:a}=this.node.getProps(),{animate:l}=this.node.prevProps||{};a!==l&&this.updateAnimationControlsSubscription()}unmount(){this.node.animationState.reset(),this.unmountControls?.()}}let E2=0;class w2 extends Jn{constructor(){super(...arguments),this.id=E2++}update(){if(!this.node.presenceContext)return;const{isPresent:a,onExitComplete:l}=this.node.presenceContext,{isPresent:s}=this.node.prevPresenceContext||{};if(!this.node.animationState||a===s)return;const c=this.node.animationState.setActive("exit",!a);l&&!a&&c.then(()=>{l(this.id)})}mount(){const{register:a,onExitComplete:l}=this.node.presenceContext||{};l&&l(this.id),a&&(this.unmount=a(this.id))}unmount(){}}const N2={animation:{Feature:M2},exit:{Feature:w2}};function Rr(i){return{point:{x:i.pageX,y:i.pageY}}}const C2=i=>a=>of(a)&&i(a,Rr(a));function br(i,a,l,s){return Er(i,a,C2(l),s)}const Dy=({current:i})=>i?i.ownerDocument.defaultView:null,zg=(i,a)=>Math.abs(i-a);function D2(i,a){const l=zg(i.x,a.x),s=zg(i.y,a.y);return Math.sqrt(l**2+s**2)}const Og=new Set(["auto","scroll"]);class Ry{constructor(a,l,{transformPagePoint:s,contextWindow:c=window,dragSnapToOrigin:f=!1,distanceThreshold:d=3,element:m}={}){if(this.startEvent=null,this.lastMoveEvent=null,this.lastMoveEventInfo=null,this.handlers={},this.contextWindow=window,this.scrollPositions=new Map,this.removeScrollListeners=null,this.onElementScroll=C=>{this.handleScroll(C.target)},this.onWindowScroll=()=>{this.handleScroll(window)},this.updatePoint=()=>{if(!(this.lastMoveEvent&&this.lastMoveEventInfo))return;const C=rc(this.lastMoveEventInfo,this.history),E=this.startEvent!==null,L=D2(C.offset,{x:0,y:0})>=this.distanceThreshold;if(!E&&!L)return;const{point:H}=C,{timestamp:q}=ie;this.history.push({...H,timestamp:q});const{onStart:Y,onMove:U}=this.handlers;E||(Y&&Y(this.lastMoveEvent,C),this.startEvent=this.lastMoveEvent),U&&U(this.lastMoveEvent,C)},this.handlePointerMove=(C,E)=>{this.lastMoveEvent=C,this.lastMoveEventInfo=ac(E,this.transformPagePoint),zt.update(this.updatePoint,!0)},this.handlePointerUp=(C,E)=>{this.end();const{onEnd:L,onSessionEnd:H,resumeAnimation:q}=this.handlers;if((this.dragSnapToOrigin||!this.startEvent)&&q&&q(),!(this.lastMoveEvent&&this.lastMoveEventInfo))return;const Y=rc(C.type==="pointercancel"?this.lastMoveEventInfo:ac(E,this.transformPagePoint),this.history);this.startEvent&&L&&L(C,Y),H&&H(C,Y)},!of(a))return;this.dragSnapToOrigin=f,this.handlers=l,this.transformPagePoint=s,this.distanceThreshold=d,this.contextWindow=c||window;const g=Rr(a),p=ac(g,this.transformPagePoint),{point:v}=p,{timestamp:x}=ie;this.history=[{...v,timestamp:x}];const{onSessionStart:j}=l;j&&j(a,rc(p,this.history)),this.removeListeners=Nr(br(this.contextWindow,"pointermove",this.handlePointerMove),br(this.contextWindow,"pointerup",this.handlePointerUp),br(this.contextWindow,"pointercancel",this.handlePointerUp)),m&&this.startScrollTracking(m)}startScrollTracking(a){let l=a.parentElement;for(;l;){const s=getComputedStyle(l);(Og.has(s.overflowX)||Og.has(s.overflowY))&&this.scrollPositions.set(l,{x:l.scrollLeft,y:l.scrollTop}),l=l.parentElement}this.scrollPositions.set(window,{x:window.scrollX,y:window.scrollY}),window.addEventListener("scroll",this.onElementScroll,{capture:!0,passive:!0}),window.addEventListener("scroll",this.onWindowScroll,{passive:!0}),this.removeScrollListeners=()=>{window.removeEventListener("scroll",this.onElementScroll,{capture:!0}),window.removeEventListener("scroll",this.onWindowScroll)}}handleScroll(a){const l=this.scrollPositions.get(a);if(!l)return;const s=a===window,c=s?{x:window.scrollX,y:window.scrollY}:{x:a.scrollLeft,y:a.scrollTop},f={x:c.x-l.x,y:c.y-l.y};f.x===0&&f.y===0||(s?this.lastMoveEventInfo&&(this.lastMoveEventInfo.point.x+=f.x,this.lastMoveEventInfo.point.y+=f.y):this.history.length>0&&(this.history[0].x-=f.x,this.history[0].y-=f.y),this.scrollPositions.set(a,c),zt.update(this.updatePoint,!0))}updateHandlers(a){this.handlers=a}end(){this.removeListeners&&this.removeListeners(),this.removeScrollListeners&&this.removeScrollListeners(),this.scrollPositions.clear(),In(this.updatePoint)}}function ac(i,a){return a?{point:a(i.point)}:i}function Vg(i,a){return{x:i.x-a.x,y:i.y-a.y}}function rc({point:i},a){return{point:i,delta:Vg(i,zy(a)),offset:Vg(i,R2(a)),velocity:z2(a,.1)}}function R2(i){return i[0]}function zy(i){return i[i.length-1]}function z2(i,a){if(i.length<2)return{x:0,y:0};let l=i.length-1,s=null;const c=zy(i);for(;l>=0&&(s=i[l],!(c.timestamp-s.timestamp>yn(a)));)l--;if(!s)return{x:0,y:0};const f=Ue(c.timestamp-s.timestamp);if(f===0)return{x:0,y:0};const d={x:(c.x-s.x)/f,y:(c.y-s.y)/f};return d.x===1/0&&(d.x=0),d.y===1/0&&(d.y=0),d}function O2(i,{min:a,max:l},s){return a!==void 0&&i<a?i=s?Vt(a,i,s.min):Math.max(i,a):l!==void 0&&i>l&&(i=s?Vt(l,i,s.max):Math.min(i,l)),i}function _g(i,a,l){return{min:a!==void 0?i.min+a:void 0,max:l!==void 0?i.max+l-(i.max-i.min):void 0}}function V2(i,{top:a,left:l,bottom:s,right:c}){return{x:_g(i.x,l,c),y:_g(i.y,a,s)}}function Lg(i,a){let l=a.min-i.min,s=a.max-i.max;return a.max-a.min<i.max-i.min&&([l,s]=[s,l]),{min:l,max:s}}function _2(i,a){return{x:Lg(i.x,a.x),y:Lg(i.y,a.y)}}function L2(i,a){let l=.5;const s=ue(i),c=ue(a);return c>s?l=jr(a.min,a.max-s,i.min):s>c&&(l=jr(i.min,i.max-c,a.min)),We(0,1,l)}function B2(i,a){const l={};return a.min!==void 0&&(l.min=a.min-i.min),a.max!==void 0&&(l.max=a.max-i.min),l}const Vc=.35;function k2(i=Vc){return i===!1?i=0:i===!0&&(i=Vc),{x:Bg(i,"left","right"),y:Bg(i,"top","bottom")}}function Bg(i,a,l){return{min:kg(i,a),max:kg(i,l)}}function kg(i,a){return typeof i=="number"?i:i[a]||0}const U2=new WeakMap;class q2{constructor(a){this.openDragLock=null,this.isDragging=!1,this.currentDirection=null,this.originPoint={x:0,y:0},this.constraints=!1,this.hasMutatedConstraints=!1,this.elastic=It(),this.latestPointerEvent=null,this.latestPanInfo=null,this.visualElement=a}start(a,{snapToCursor:l=!1,distanceThreshold:s}={}){const{presenceContext:c}=this.visualElement;if(c&&c.isPresent===!1)return;const f=x=>{l?(this.stopAnimation(),this.snapToCursor(Rr(x).point)):this.pauseAnimation()},d=(x,j)=>{this.stopAnimation();const{drag:C,dragPropagation:E,onDragStart:L}=this.getProps();if(C&&!E&&(this.openDragLock&&this.openDragLock(),this.openDragLock=wS(C),!this.openDragLock))return;this.latestPointerEvent=x,this.latestPanInfo=j,this.isDragging=!0,this.currentDirection=null,this.resolveConstraints(),this.visualElement.projection&&(this.visualElement.projection.isAnimationBlocked=!0,this.visualElement.projection.target=void 0),ke(q=>{let Y=this.getAxisMotionValue(q).get()||0;if(Je.test(Y)){const{projection:U}=this.visualElement;if(U&&U.layout){const P=U.layout.layoutBox[q];P&&(Y=ue(P)*(parseFloat(Y)/100))}}this.originPoint[q]=Y}),L&&zt.postRender(()=>L(x,j)),wc(this.visualElement,"transform");const{animationState:H}=this.visualElement;H&&H.setActive("whileDrag",!0)},m=(x,j)=>{this.latestPointerEvent=x,this.latestPanInfo=j;const{dragPropagation:C,dragDirectionLock:E,onDirectionLock:L,onDrag:H}=this.getProps();if(!C&&!this.openDragLock)return;const{offset:q}=j;if(E&&this.currentDirection===null){this.currentDirection=H2(q),this.currentDirection!==null&&L&&L(this.currentDirection);return}this.updateAxis("x",j.point,q),this.updateAxis("y",j.point,q),this.visualElement.render(),H&&H(x,j)},g=(x,j)=>{this.latestPointerEvent=x,this.latestPanInfo=j,this.stop(x,j),this.latestPointerEvent=null,this.latestPanInfo=null},p=()=>ke(x=>this.getAnimationState(x)==="paused"&&this.getAxisMotionValue(x).animation?.play()),{dragSnapToOrigin:v}=this.getProps();this.panSession=new Ry(a,{onSessionStart:f,onStart:d,onMove:m,onSessionEnd:g,resumeAnimation:p},{transformPagePoint:this.visualElement.getTransformPagePoint(),dragSnapToOrigin:v,distanceThreshold:s,contextWindow:Dy(this.visualElement),element:this.visualElement.current})}stop(a,l){const s=a||this.latestPointerEvent,c=l||this.latestPanInfo,f=this.isDragging;if(this.cancel(),!f||!c||!s)return;const{velocity:d}=c;this.startAnimation(d);const{onDragEnd:m}=this.getProps();m&&zt.postRender(()=>m(s,c))}cancel(){this.isDragging=!1;const{projection:a,animationState:l}=this.visualElement;a&&(a.isAnimationBlocked=!1),this.panSession&&this.panSession.end(),this.panSession=void 0;const{dragPropagation:s}=this.getProps();!s&&this.openDragLock&&(this.openDragLock(),this.openDragLock=null),l&&l.setActive("whileDrag",!1)}updateAxis(a,l,s){const{drag:c}=this.getProps();if(!s||!ts(a,c,this.currentDirection))return;const f=this.getAxisMotionValue(a);let d=this.originPoint[a]+s[a];this.constraints&&this.constraints[a]&&(d=O2(d,this.constraints[a],this.elastic[a])),f.set(d)}resolveConstraints(){const{dragConstraints:a,dragElastic:l}=this.getProps(),s=this.visualElement.projection&&!this.visualElement.projection.layout?this.visualElement.projection.measure(!1):this.visualElement.projection?.layout,c=this.constraints;a&&mr(a)?this.constraints||(this.constraints=this.resolveRefConstraints()):a&&s?this.constraints=V2(s.layoutBox,a):this.constraints=!1,this.elastic=k2(l),c!==this.constraints&&s&&this.constraints&&!this.hasMutatedConstraints&&ke(f=>{this.constraints!==!1&&this.getAxisMotionValue(f)&&(this.constraints[f]=B2(s.layoutBox[f],this.constraints[f]))})}resolveRefConstraints(){const{dragConstraints:a,onMeasureDragConstraints:l}=this.getProps();if(!a||!mr(a))return!1;const s=a.current,{projection:c}=this.visualElement;if(!c||!c.layout)return!1;const f=XS(s,c.root,this.visualElement.getTransformPagePoint());let d=_2(c.layout.layoutBox,f);if(l){const m=l(HS(d));this.hasMutatedConstraints=!!m,m&&(d=$v(m))}return d}startAnimation(a){const{drag:l,dragMomentum:s,dragElastic:c,dragTransition:f,dragSnapToOrigin:d,onDragTransitionEnd:m}=this.getProps(),g=this.constraints||{},p=ke(v=>{if(!ts(v,l,this.currentDirection))return;let x=g&&g[v]||{};d&&(x={min:0,max:0});const j=c?200:1e6,C=c?40:1e7,E={type:"inertia",velocity:s?a[v]:0,bounceStiffness:j,bounceDamping:C,timeConstant:750,restDelta:1,restSpeed:10,...f,...x};return this.startAxisValueAnimation(v,E)});return Promise.all(p).then(m)}startAxisValueAnimation(a,l){const s=this.getAxisMotionValue(a);return wc(this.visualElement,a),s.start(nf(a,s,0,l,this.visualElement,!1))}stopAnimation(){ke(a=>this.getAxisMotionValue(a).stop())}pauseAnimation(){ke(a=>this.getAxisMotionValue(a).animation?.pause())}getAnimationState(a){return this.getAxisMotionValue(a).animation?.state}getAxisMotionValue(a){const l=`_drag${a.toUpperCase()}`,s=this.visualElement.getProps(),c=s[l];return c||this.visualElement.getValue(a,(s.initial?s.initial[a]:void 0)||0)}snapToCursor(a){ke(l=>{const{drag:s}=this.getProps();if(!ts(l,s,this.currentDirection))return;const{projection:c}=this.visualElement,f=this.getAxisMotionValue(l);if(c&&c.layout){const{min:d,max:m}=c.layout.layoutBox[l],g=f.get()||0;f.set(a[l]-Vt(d,m,.5)+g)}})}scalePositionWithinConstraints(){if(!this.visualElement.current)return;const{drag:a,dragConstraints:l}=this.getProps(),{projection:s}=this.visualElement;if(!mr(l)||!s||!this.constraints)return;this.stopAnimation();const c={x:0,y:0};ke(d=>{const m=this.getAxisMotionValue(d);if(m&&this.constraints!==!1){const g=m.get();c[d]=L2({min:g,max:g},this.constraints[d])}});const{transformTemplate:f}=this.visualElement.getProps();this.visualElement.current.style.transform=f?f({},""):"none",s.root&&s.root.updateScroll(),s.updateLayout(),this.resolveConstraints(),ke(d=>{if(!ts(d,a,null))return;const m=this.getAxisMotionValue(d),{min:g,max:p}=this.constraints[d];m.set(Vt(g,p,c[d]))})}addListeners(){if(!this.visualElement.current)return;U2.set(this.visualElement,this);const a=this.visualElement.current,l=br(a,"pointerdown",g=>{const{drag:p,dragListener:v=!0}=this.getProps();p&&v&&!Kv(g.target)&&this.start(g)}),s=()=>{const{dragConstraints:g}=this.getProps();mr(g)&&g.current&&(this.constraints=this.resolveRefConstraints())},{projection:c}=this.visualElement,f=c.addEventListener("measure",s);c&&!c.layout&&(c.root&&c.root.updateScroll(),c.updateLayout()),zt.read(s);const d=Er(window,"resize",()=>this.scalePositionWithinConstraints()),m=c.addEventListener("didUpdate",(({delta:g,hasLayoutChanged:p})=>{this.isDragging&&p&&(ke(v=>{const x=this.getAxisMotionValue(v);x&&(this.originPoint[v]+=g[v].translate,x.set(x.get()+g[v].translate))}),this.visualElement.render())}));return()=>{d(),l(),f(),m&&m()}}getProps(){const a=this.visualElement.getProps(),{drag:l=!1,dragDirectionLock:s=!1,dragPropagation:c=!1,dragConstraints:f=!1,dragElastic:d=Vc,dragMomentum:m=!0}=a;return{...a,drag:l,dragDirectionLock:s,dragPropagation:c,dragConstraints:f,dragElastic:d,dragMomentum:m}}}function ts(i,a,l){return(a===!0||a===i)&&(l===null||l===i)}function H2(i,a=10){let l=null;return Math.abs(i.y)>a?l="y":Math.abs(i.x)>a&&(l="x"),l}class G2 extends Jn{constructor(a){super(a),this.removeGroupControls=qe,this.removeListeners=qe,this.controls=new q2(a)}mount(){const{dragControls:a}=this.node.getProps();a&&(this.removeGroupControls=a.subscribe(this.controls)),this.removeListeners=this.controls.addListeners()||qe}update(){const{dragControls:a}=this.node.getProps(),{dragControls:l}=this.node.prevProps||{};a!==l&&(this.removeGroupControls(),a&&(this.removeGroupControls=a.subscribe(this.controls)))}unmount(){this.removeGroupControls(),this.removeListeners()}}const Ug=i=>(a,l)=>{i&&zt.postRender(()=>i(a,l))};class Y2 extends Jn{constructor(){super(...arguments),this.removePointerDownListener=qe}onPointerDown(a){this.session=new Ry(a,this.createPanHandlers(),{transformPagePoint:this.node.getTransformPagePoint(),contextWindow:Dy(this.node)})}createPanHandlers(){const{onPanSessionStart:a,onPanStart:l,onPan:s,onPanEnd:c}=this.node.getProps();return{onSessionStart:Ug(a),onStart:Ug(l),onMove:s,onEnd:(f,d)=>{delete this.session,c&&zt.postRender(()=>c(f,d))}}}mount(){this.removePointerDownListener=br(this.node.current,"pointerdown",a=>this.onPointerDown(a))}update(){this.session&&this.session.updateHandlers(this.createPanHandlers())}unmount(){this.removePointerDownListener(),this.session&&this.session.end()}}let lc=!1;class X2 extends O.Component{componentDidMount(){const{visualElement:a,layoutGroup:l,switchLayoutGroup:s,layoutId:c}=this.props,{projection:f}=a;f&&(l.group&&l.group.add(f),s&&s.register&&c&&s.register(f),lc&&f.root.didUpdate(),f.addEventListener("animationComplete",()=>{this.safeToRemove()}),f.setOptions({...f.options,onExitComplete:()=>this.safeToRemove()})),ls.hasEverUpdated=!0}getSnapshotBeforeUpdate(a){const{layoutDependency:l,visualElement:s,drag:c,isPresent:f}=this.props,{projection:d}=s;return d&&(d.isPresent=f,lc=!0,c||a.layoutDependency!==l||l===void 0||a.isPresent!==f?d.willUpdate():this.safeToRemove(),a.isPresent!==f&&(f?d.promote():d.relegate()||zt.postRender(()=>{const m=d.getStack();(!m||!m.members.length)&&this.safeToRemove()}))),null}componentDidUpdate(){const{projection:a}=this.props.visualElement;a&&(a.root.didUpdate(),sf.postRender(()=>{!a.currentAnimation&&a.isLead()&&this.safeToRemove()}))}componentWillUnmount(){const{visualElement:a,layoutGroup:l,switchLayoutGroup:s}=this.props,{projection:c}=a;lc=!0,c&&(c.scheduleCheckAfterUnmount(),l&&l.group&&l.group.remove(c),s&&s.deregister&&s.deregister(c))}safeToRemove(){const{safeToRemove:a}=this.props;a&&a()}render(){return null}}function Oy(i){const[a,l]=Sy(),s=O.useContext(Bc);return A.jsx(X2,{...i,layoutGroup:s,switchLayoutGroup:O.useContext(Ny),isPresent:a,safeToRemove:l})}const Z2={pan:{Feature:Y2},drag:{Feature:G2,ProjectionNode:by,MeasureLayout:Oy}};function qg(i,a,l){const{props:s}=i;i.animationState&&s.whileHover&&i.animationState.setActive("whileHover",l==="Start");const c="onHover"+l,f=s[c];f&&zt.postRender(()=>f(a,Rr(a)))}class Q2 extends Jn{mount(){const{current:a}=this.node;a&&(this.unmount=NS(a,(l,s)=>(qg(this.node,s,"Start"),c=>qg(this.node,c,"End"))))}unmount(){}}class K2 extends Jn{constructor(){super(...arguments),this.isActive=!1}onFocus(){let a=!1;try{a=this.node.current.matches(":focus-visible")}catch{a=!0}!a||!this.node.animationState||(this.node.animationState.setActive("whileFocus",!0),this.isActive=!0)}onBlur(){!this.isActive||!this.node.animationState||(this.node.animationState.setActive("whileFocus",!1),this.isActive=!1)}mount(){this.unmount=Nr(Er(this.node.current,"focus",()=>this.onFocus()),Er(this.node.current,"blur",()=>this.onBlur()))}unmount(){}}function Hg(i,a,l){const{props:s}=i;if(i.current instanceof HTMLButtonElement&&i.current.disabled)return;i.animationState&&s.whileTap&&i.animationState.setActive("whileTap",l==="Start");const c="onTap"+(l==="End"?"":l),f=s[c];f&&zt.postRender(()=>f(a,Rr(a)))}class I2 extends Jn{mount(){const{current:a}=this.node;a&&(this.unmount=RS(a,(l,s)=>(Hg(this.node,s,"Start"),(c,{success:f})=>Hg(this.node,c,f?"End":"Cancel")),{useGlobalTarget:this.node.props.globalTapTarget}))}unmount(){}}const _c=new WeakMap,sc=new WeakMap,P2=i=>{const a=_c.get(i.target);a&&a(i)},J2=i=>{i.forEach(P2)};function F2({root:i,...a}){const l=i||document;sc.has(l)||sc.set(l,{});const s=sc.get(l),c=JSON.stringify(a);return s[c]||(s[c]=new IntersectionObserver(J2,{root:i,...a})),s[c]}function W2(i,a,l){const s=F2(a);return _c.set(i,l),s.observe(i),()=>{_c.delete(i),s.unobserve(i)}}const $2={some:0,all:1};class tT extends Jn{constructor(){super(...arguments),this.hasEnteredView=!1,this.isInView=!1}startObserver(){this.unmount();const{viewport:a={}}=this.node.getProps(),{root:l,margin:s,amount:c="some",once:f}=a,d={root:l?l.current:void 0,rootMargin:s,threshold:typeof c=="number"?c:$2[c]},m=g=>{const{isIntersecting:p}=g;if(this.isInView===p||(this.isInView=p,f&&!p&&this.hasEnteredView))return;p&&(this.hasEnteredView=!0),this.node.animationState&&this.node.animationState.setActive("whileInView",p);const{onViewportEnter:v,onViewportLeave:x}=this.node.getProps(),j=p?v:x;j&&j(g)};return W2(this.node.current,d,m)}mount(){this.startObserver()}update(){if(typeof IntersectionObserver>"u")return;const{props:a,prevProps:l}=this.node;["amount","margin","root"].some(eT(a,l))&&this.startObserver()}unmount(){}}function eT({viewport:i={}},{viewport:a={}}={}){return l=>i[l]!==a[l]}const nT={inView:{Feature:tT},tap:{Feature:I2},focus:{Feature:K2},hover:{Feature:Q2}},iT={layout:{ProjectionNode:by,MeasureLayout:Oy}},aT={...N2,...nT,...Z2,...iT},Fe=T2(aT,A2);class rT{trace;initialState;initialIds;constructor(a,l){this.trace=a,this.initialState=[...l],this.initialIds=l.map((s,c)=>`item-${c}`)}get stepCount(){return this.trace.length}getStateAt(a){const l={array:[...this.initialState],itemIds:[...this.initialIds],highlightedIndices:[],sortedIndices:[],variables:{},activeLine:-1,graph:{nodes:[],edges:[]}},s=Math.min(a,this.trace.length);for(let c=0;c<s;c++)this.applyStep(l,this.trace[c]);return l}applyStep(a,l){switch(l.type){case"compare":a.highlightedIndices=l.indices,a.activeLine=-1;break;case"swap":{const[s,c]=l.indices;[a.array[s],a.array[c]]=[a.array[c],a.array[s]],a.itemIds&&([a.itemIds[s],a.itemIds[c]]=[a.itemIds[c],a.itemIds[s]]),a.highlightedIndices=[s,c];break}case"set":a.array[l.index]=l.value,a.highlightedIndices=[l.index];break;case"mark-sorted":a.sortedIndices.push(l.index),a.highlightedIndices=[];break;case"variable-update":a.variables[l.name]=l.value;break;case"highlight-line":a.activeLine=l.lineNumber;break;case"highlight-node":a.highlightedIndices=[l.id];break;case"add-node":{const s=a.graph.nodes.find(c=>c.id===l.id);s?(s.value=l.value,l.x!==void 0&&(s.x=l.x),l.y!==void 0&&(s.y=l.y),l.color!==void 0&&(s.color=l.color)):a.graph.nodes.push({id:l.id,value:l.value,x:l.x??0,y:l.y??0,color:l.color})}break;case"add-edge":{const s=a.graph.nodes.find(f=>f.id===l.source),c=a.graph.nodes.find(f=>f.id===l.target);s&&c&&(a.graph.edges.find(f=>f.id===l.id)||a.graph.edges.push({id:l.id,source:l.source,target:l.target}))}break;case"remove-edge":a.graph.edges=a.graph.edges.filter(s=>s.id!==l.id);break}}}const lT=({state:i})=>{const{array:a,highlightedIndices:l,sortedIndices:s,itemIds:c}=i,f=p=>typeof p=="number"?p:typeof p=="string"&&p.length>0?p.charCodeAt(0):0,d=a.map(f),m=Math.max(...d,1),g=a.length<=24;return A.jsx("div",{className:"array-container",children:A.jsx(ys,{children:a.map((p,v)=>{const x=l.includes(v),j=s.includes(v),C=c?c[v]:v,E=Math.max(4,f(p)/m*90),L=`array-bar-wrapper ${j?"is-sorted":""} ${x?"is-highlighted":""}`;return A.jsxs(Fe.div,{layout:!0,className:L,title:`Index ${v}: ${p}`,transition:{type:"spring",stiffness:500,damping:32},children:[g&&A.jsx("span",{className:"array-bar-label",children:String(p)}),A.jsx(Fe.div,{className:"array-bar",style:{height:`${E}%`},initial:{opacity:0,scaleY:.7},animate:{opacity:1,scaleY:1,backgroundColor:x?"#eab308":j?"#22c55e":"#4f8ff7"},transition:{type:"spring",stiffness:500,damping:32}})]},C)})})})},sT=({state:i})=>{const{graph:a,highlightedIndices:l,sortedIndices:s}=i,c=a.nodes.some(v=>v.x!==void 0&&v.x!==0),f=v=>typeof v=="number"&&!isNaN(v)?v:0,d=new Map;let m=0;if(!c){const v=new Map,x=new Set;a.edges.forEach(E=>{v.has(E.source)||v.set(E.source,[]),v.get(E.source).push(E.target),x.add(E.target)}),v.forEach((E,L)=>{a.nodes.find(q=>q.id===L)&&E.sort((q,Y)=>{const U=a.nodes.find(X=>X.id===q),P=a.nodes.find(X=>X.id===Y);return!U||!P?0:U.value<P.value?-1:1})});const j=a.nodes.filter(E=>!x.has(E.id)),C=(E,L)=>{const H=v.get(E)||[],q=a.nodes.find(P=>P.id===E);if(!q)return;const Y=H.filter(P=>{const X=a.nodes.find(F=>F.id===P);return X&&X.value<q.value}),U=H.filter(P=>{const X=a.nodes.find(F=>F.id===P);return X&&X.value>=q.value});Y.forEach(P=>C(P,L+1)),d.set(E,{x:m++*56,y:50+L*66}),U.forEach(P=>C(P,L+1))};j.forEach(E=>C(E.id,0))}const g=a.nodes.map(v=>d.get(v.id)||{x:f(v.x),y:f(v.y)});let p="0 0 800 500";if(g.length>0){const v=g.map(F=>F.x),x=g.map(F=>F.y),j=60,C=50,E=Math.min(...v)-j,L=Math.max(...v)+j,H=Math.min(...x)-C,q=Math.max(...x)+C,Y=Math.max(420,L-E),U=Math.max(320,q-H),P=(E+L)/2,X=(H+q)/2;p=`${P-Y/2} ${X-U/2} ${Y} ${U}`}return A.jsxs("div",{style:{width:"100%",height:"100%",background:"transparent",borderRadius:"8px",overflow:"hidden",position:"relative",display:"flex",alignItems:"center",justifyContent:"center"},children:[A.jsx("svg",{width:"100%",height:"100%",viewBox:p,preserveAspectRatio:"xMidYMid meet",children:A.jsxs(ys,{children:[a.edges.map(v=>{const x=a.nodes.find(L=>L.id===v.source),j=a.nodes.find(L=>L.id===v.target);if(!x||!j)return null;const C=d.get(v.source)||{x:f(x.x),y:f(x.y)},E=d.get(v.target)||{x:f(j.x),y:f(j.y)};return A.jsx(Fe.line,{initial:{pathLength:0,opacity:0},animate:{pathLength:1,opacity:1,x1:f(C.x),y1:f(C.y),x2:f(E.x),y2:f(E.y)},exit:{opacity:0},stroke:"rgba(161, 161, 170, 0.35)",strokeWidth:"2"},v.id)}),a.nodes.map(v=>{const x=l.some(E=>String(E)===String(v.id)),j=s.includes(Number(v.id)),C=d.get(v.id)||{x:f(v.x),y:f(v.y)};return A.jsxs(Fe.g,{initial:{scale:0,opacity:0},animate:{scale:1,opacity:1,x:f(C.x),y:f(C.y)},transition:{type:"spring",stiffness:300,damping:25},children:[A.jsx(Fe.circle,{r:"20",animate:{stroke:x?"#eab308":j?"#22c55e":v.color||"#4f8ff7",strokeWidth:x?2.5:2,fill:x?"#252113":"#13151a"}}),A.jsx("text",{textAnchor:"middle",dy:".32em",fill:"#f4f4f5",fontFamily:"var(--font-mono)",fontWeight:"600",fontSize:"12",style:{pointerEvents:"none",userSelect:"none"},children:String(v.value)})]},v.id)})]})}),a.nodes.length===0&&A.jsxs("div",{style:{position:"absolute",color:"var(--text-muted)",fontSize:"0.88rem",textAlign:"center",padding:"16px"},children:["Click ",A.jsx("strong",{children:"Run Code"})," to build and visualize the tree/graph"]})]})},Vy=({size:i=16,className:a})=>A.jsx("svg",{width:i,height:i,viewBox:"0 0 24 24",fill:"currentColor",className:a,"aria-hidden":"true",children:A.jsx("path",{d:"M8 5.14v14l11-7-11-7z"})}),oT=({size:i=16,className:a})=>A.jsxs("svg",{width:i,height:i,viewBox:"0 0 24 24",fill:"currentColor",className:a,"aria-hidden":"true",children:[A.jsx("rect",{x:"6",y:"5",width:"4",height:"14",rx:"1"}),A.jsx("rect",{x:"14",y:"5",width:"4",height:"14",rx:"1"})]}),uT=({size:i=16,className:a})=>A.jsxs("svg",{width:i,height:i,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",className:a,"aria-hidden":"true",children:[A.jsx("path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}),A.jsx("path",{d:"M3 3v5h5"})]}),cT=({size:i=16,className:a})=>A.jsxs("svg",{width:i,height:i,viewBox:"0 0 24 24",fill:"currentColor",className:a,"aria-hidden":"true",children:[A.jsx("rect",{x:"5",y:"5",width:"2.5",height:"14",rx:"1"}),A.jsx("path",{d:"M18 5.5v13L9.5 12 18 5.5z"})]}),fT=({size:i=16,className:a})=>A.jsxs("svg",{width:i,height:i,viewBox:"0 0 24 24",fill:"currentColor",className:a,"aria-hidden":"true",children:[A.jsx("path",{d:"M6 5.5v13L14.5 12 6 5.5z"}),A.jsx("rect",{x:"16.5",y:"5",width:"2.5",height:"14",rx:"1"})]}),_y=({size:i=14,className:a})=>A.jsx("svg",{width:i,height:i,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",className:a,"aria-hidden":"true",children:A.jsx("polyline",{points:"6 9 12 15 18 9"})}),Gg=({size:i=16,className:a})=>A.jsxs("svg",{width:i,height:i,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",className:a,"aria-hidden":"true",children:[A.jsx("polygon",{points:"12 2 2 7 12 12 22 7 12 2"}),A.jsx("polyline",{points:"2 17 12 22 22 17"}),A.jsx("polyline",{points:"2 12 12 17 22 12"})]}),dT=({size:i=16,className:a})=>A.jsxs("svg",{width:i,height:i,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",className:a,"aria-hidden":"true",children:[A.jsx("polyline",{points:"16 18 22 12 16 6"}),A.jsx("polyline",{points:"8 6 2 12 8 18"})]}),hT=({size:i=16,className:a})=>A.jsxs("svg",{width:i,height:i,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",className:a,"aria-hidden":"true",children:[A.jsx("polyline",{points:"16 3 21 3 21 8"}),A.jsx("line",{x1:"4",y1:"20",x2:"21",y2:"3"}),A.jsx("polyline",{points:"21 16 21 21 16 21"}),A.jsx("line",{x1:"15",y1:"15",x2:"21",y2:"21"}),A.jsx("line",{x1:"4",y1:"4",x2:"9",y2:"9"})]}),pT=({size:i=15,className:a})=>A.jsxs("svg",{width:i,height:i,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",className:a,"aria-hidden":"true",children:[A.jsx("path",{d:"M12 14l4-4"}),A.jsx("path",{d:"M3.34 19a10 10 0 1 1 17.32 0"})]}),mT=({size:i=16,className:a})=>A.jsxs("svg",{width:i,height:i,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",className:a,"aria-hidden":"true",children:[A.jsx("circle",{cx:"12",cy:"12",r:"10"}),A.jsx("line",{x1:"12",y1:"8",x2:"12",y2:"12"}),A.jsx("line",{x1:"12",y1:"16",x2:"12.01",y2:"16"})]}),Ly=({size:i=14,className:a})=>A.jsxs("svg",{width:i,height:i,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",className:a,"aria-hidden":"true",children:[A.jsx("line",{x1:"18",y1:"6",x2:"6",y2:"18"}),A.jsx("line",{x1:"6",y1:"6",x2:"18",y2:"18"})]}),gT=({isPlaying:i,onPlayPause:a,onReset:l,stepIndex:s,maxSteps:c,onSeek:f,speed:d,onSpeedChange:m})=>{const g=(.25+d/100*3.75).toFixed(1),p=()=>{s>0&&f(s-1)},v=()=>{s<c&&f(s+1)};return A.jsxs("div",{className:"controls-container",children:[A.jsxs("div",{className:"control-group",children:[A.jsx("button",{type:"button",className:"icon-btn",onClick:l,title:"Reset to start","aria-label":"Reset to start",disabled:s===0&&!i,children:A.jsx(uT,{size:15})}),A.jsx("button",{type:"button",className:"icon-btn",onClick:p,title:"Previous step","aria-label":"Previous step",disabled:s<=0,children:A.jsx(cT,{size:15})}),A.jsx("button",{type:"button",className:`icon-btn play-btn ${i?"is-playing":""}`,onClick:a,title:i?"Pause":"Play","aria-label":i?"Pause":"Play",disabled:c===0,children:i?A.jsx(oT,{size:15}):A.jsx(Vy,{size:15})}),A.jsx("button",{type:"button",className:"icon-btn",onClick:v,title:"Next step","aria-label":"Next step",disabled:s>=c,children:A.jsx(fT,{size:15})})]}),A.jsxs("div",{className:"scrubber-group",children:[A.jsx("input",{type:"range",min:"0",max:c,value:s,onChange:x=>f(Number(x.target.value)),className:"scrubber","aria-label":"Timeline step scrubber",style:{width:"100%"}}),A.jsxs("span",{className:"step-counter",children:[s," / ",c]})]}),A.jsxs("div",{className:"slider-container",title:"Playback speed",children:[A.jsx(pT,{size:15}),A.jsx("input",{type:"range",min:"1",max:"100",value:d,onChange:x=>m(Number(x.target.value)),"aria-label":"Playback speed",style:{width:"76px"}}),A.jsxs("span",{className:"speed-readout",children:[g,"x"]})]})]})};function Yg(i,a){(a==null||a>i.length)&&(a=i.length);for(var l=0,s=Array(a);l<a;l++)s[l]=i[l];return s}function vT(i){if(Array.isArray(i))return i}function yT(i,a,l){return(a=MT(a))in i?Object.defineProperty(i,a,{value:l,enumerable:!0,configurable:!0,writable:!0}):i[a]=l,i}function xT(i,a){var l=i==null?null:typeof Symbol<"u"&&i[Symbol.iterator]||i["@@iterator"];if(l!=null){var s,c,f,d,m=[],g=!0,p=!1;try{if(f=(l=l.call(i)).next,a!==0)for(;!(g=(s=f.call(l)).done)&&(m.push(s.value),m.length!==a);g=!0);}catch(v){p=!0,c=v}finally{try{if(!g&&l.return!=null&&(d=l.return(),Object(d)!==d))return}finally{if(p)throw c}}return m}}function bT(){throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function Xg(i,a){var l=Object.keys(i);if(Object.getOwnPropertySymbols){var s=Object.getOwnPropertySymbols(i);a&&(s=s.filter(function(c){return Object.getOwnPropertyDescriptor(i,c).enumerable})),l.push.apply(l,s)}return l}function Zg(i){for(var a=1;a<arguments.length;a++){var l=arguments[a]!=null?arguments[a]:{};a%2?Xg(Object(l),!0).forEach(function(s){yT(i,s,l[s])}):Object.getOwnPropertyDescriptors?Object.defineProperties(i,Object.getOwnPropertyDescriptors(l)):Xg(Object(l)).forEach(function(s){Object.defineProperty(i,s,Object.getOwnPropertyDescriptor(l,s))})}return i}function ST(i,a){if(i==null)return{};var l,s,c=jT(i,a);if(Object.getOwnPropertySymbols){var f=Object.getOwnPropertySymbols(i);for(s=0;s<f.length;s++)l=f[s],a.indexOf(l)===-1&&{}.propertyIsEnumerable.call(i,l)&&(c[l]=i[l])}return c}function jT(i,a){if(i==null)return{};var l={};for(var s in i)if({}.hasOwnProperty.call(i,s)){if(a.indexOf(s)!==-1)continue;l[s]=i[s]}return l}function TT(i,a){return vT(i)||xT(i,a)||ET(i,a)||bT()}function AT(i,a){if(typeof i!="object"||!i)return i;var l=i[Symbol.toPrimitive];if(l!==void 0){var s=l.call(i,a);if(typeof s!="object")return s;throw new TypeError("@@toPrimitive must return a primitive value.")}return(a==="string"?String:Number)(i)}function MT(i){var a=AT(i,"string");return typeof a=="symbol"?a:a+""}function ET(i,a){if(i){if(typeof i=="string")return Yg(i,a);var l={}.toString.call(i).slice(8,-1);return l==="Object"&&i.constructor&&(l=i.constructor.name),l==="Map"||l==="Set"?Array.from(i):l==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(l)?Yg(i,a):void 0}}function wT(i,a,l){return a in i?Object.defineProperty(i,a,{value:l,enumerable:!0,configurable:!0,writable:!0}):i[a]=l,i}function Qg(i,a){var l=Object.keys(i);if(Object.getOwnPropertySymbols){var s=Object.getOwnPropertySymbols(i);a&&(s=s.filter(function(c){return Object.getOwnPropertyDescriptor(i,c).enumerable})),l.push.apply(l,s)}return l}function Kg(i){for(var a=1;a<arguments.length;a++){var l=arguments[a]!=null?arguments[a]:{};a%2?Qg(Object(l),!0).forEach(function(s){wT(i,s,l[s])}):Object.getOwnPropertyDescriptors?Object.defineProperties(i,Object.getOwnPropertyDescriptors(l)):Qg(Object(l)).forEach(function(s){Object.defineProperty(i,s,Object.getOwnPropertyDescriptor(l,s))})}return i}function NT(){for(var i=arguments.length,a=new Array(i),l=0;l<i;l++)a[l]=arguments[l];return function(s){return a.reduceRight(function(c,f){return f(c)},s)}}function gr(i){return function a(){for(var l=this,s=arguments.length,c=new Array(s),f=0;f<s;f++)c[f]=arguments[f];return c.length>=i.length?i.apply(this,c):function(){for(var d=arguments.length,m=new Array(d),g=0;g<d;g++)m[g]=arguments[g];return a.apply(l,[].concat(c,m))}}}function ps(i){return{}.toString.call(i).includes("Object")}function CT(i){return!Object.keys(i).length}function wr(i){return typeof i=="function"}function DT(i,a){return Object.prototype.hasOwnProperty.call(i,a)}function RT(i,a){return ps(a)||Kn("changeType"),Object.keys(a).some(function(l){return!DT(i,l)})&&Kn("changeField"),a}function zT(i){wr(i)||Kn("selectorType")}function OT(i){wr(i)||ps(i)||Kn("handlerType"),ps(i)&&Object.values(i).some(function(a){return!wr(a)})&&Kn("handlersType")}function VT(i){i||Kn("initialIsRequired"),ps(i)||Kn("initialType"),CT(i)&&Kn("initialContent")}function _T(i,a){throw new Error(i[a]||i.default)}var LT={initialIsRequired:"initial state is required",initialType:"initial state should be an object",initialContent:"initial state shouldn't be an empty object",handlerType:"handler should be an object or a function",handlersType:"all handlers should be a functions",selectorType:"selector should be a function",changeType:"provided value of changes should be an object",changeField:'it seams you want to change a field in the state which is not specified in the "initial" state',default:"an unknown error accured in `state-local` package"},Kn=gr(_T)(LT),es={changes:RT,selector:zT,handler:OT,initial:VT};function BT(i){var a=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};es.initial(i),es.handler(a);var l={current:i},s=gr(qT)(l,a),c=gr(UT)(l),f=gr(es.changes)(i),d=gr(kT)(l);function m(){var p=arguments.length>0&&arguments[0]!==void 0?arguments[0]:function(v){return v};return es.selector(p),p(l.current)}function g(p){NT(s,c,f,d)(p)}return[m,g]}function kT(i,a){return wr(a)?a(i.current):a}function UT(i,a){return i.current=Kg(Kg({},i.current),a),a}function qT(i,a,l){return wr(a)?a(i.current):Object.keys(l).forEach(function(s){var c;return(c=a[s])===null||c===void 0?void 0:c.call(a,i.current[s])}),l}var HT={create:BT},GT={paths:{vs:"https://cdn.jsdelivr.net/npm/monaco-editor@0.55.1/min/vs"}};function YT(i){return function a(){for(var l=this,s=arguments.length,c=new Array(s),f=0;f<s;f++)c[f]=arguments[f];return c.length>=i.length?i.apply(this,c):function(){for(var d=arguments.length,m=new Array(d),g=0;g<d;g++)m[g]=arguments[g];return a.apply(l,[].concat(c,m))}}}function XT(i){return{}.toString.call(i).includes("Object")}function ZT(i){return i||Ig("configIsRequired"),XT(i)||Ig("configType"),i.urls?(QT(),{paths:{vs:i.urls.monacoBase}}):i}function QT(){console.warn(By.deprecation)}function KT(i,a){throw new Error(i[a]||i.default)}var By={configIsRequired:"the configuration object is required",configType:"the configuration object should be an object",default:"an unknown error accured in `@monaco-editor/loader` package",deprecation:`Deprecation warning!
    You are using deprecated way of configuration.

    Instead of using
      monaco.config({ urls: { monacoBase: '...' } })
    use
      monaco.config({ paths: { vs: '...' } })

    For more please check the link https://github.com/suren-atoyan/monaco-loader#config
  `},Ig=YT(KT)(By),IT={config:ZT},PT=function(){for(var a=arguments.length,l=new Array(a),s=0;s<a;s++)l[s]=arguments[s];return function(c){return l.reduceRight(function(f,d){return d(f)},c)}};function ky(i,a){return Object.keys(a).forEach(function(l){a[l]instanceof Object&&i[l]&&Object.assign(a[l],ky(i[l],a[l]))}),Zg(Zg({},i),a)}var JT={type:"cancelation",msg:"operation is manually canceled"};function oc(i){var a=!1,l=new Promise(function(s,c){i.then(function(f){return a?c(JT):s(f)}),i.catch(c)});return l.cancel=function(){return a=!0},l}var FT=["monaco"],WT=HT.create({config:GT,isInitialized:!1,resolve:null,reject:null,monaco:null}),Uy=TT(WT,2),zr=Uy[0],bs=Uy[1];function $T(i){var a=IT.config(i),l=a.monaco,s=ST(a,FT);bs(function(c){return{config:ky(c.config,s),monaco:l}})}function tA(){var i=zr(function(a){var l=a.monaco,s=a.isInitialized,c=a.resolve;return{monaco:l,isInitialized:s,resolve:c}});if(!i.isInitialized){if(bs({isInitialized:!0}),i.monaco)return i.resolve(i.monaco),oc(uc);if(window.monaco&&window.monaco.editor)return qy(window.monaco),i.resolve(window.monaco),oc(uc);PT(eA,iA)(aA)}return oc(uc)}function eA(i){return document.body.appendChild(i)}function nA(i){var a=document.createElement("script");return i&&(a.src=i),a}function iA(i){var a=zr(function(s){var c=s.config,f=s.reject;return{config:c,reject:f}}),l=nA("".concat(a.config.paths.vs,"/loader.js"));return l.onload=function(){return i()},l.onerror=a.reject,l}function aA(){var i=zr(function(l){var s=l.config,c=l.resolve,f=l.reject;return{config:s,resolve:c,reject:f}}),a=window.require;a.config(i.config),a(["vs/editor/editor.main"],function(l){var s=l.m||l;qy(s),i.resolve(s)},function(l){i.reject(l)})}function qy(i){zr().monaco||bs({monaco:i})}function rA(){return zr(function(i){var a=i.monaco;return a})}var uc=new Promise(function(i,a){return bs({resolve:i,reject:a})}),Hy={config:$T,init:tA,__getMonacoInstance:rA},lA={wrapper:{display:"flex",position:"relative",textAlign:"initial"},fullWidth:{width:"100%"},hide:{display:"none"}},cc=lA,sA={container:{display:"flex",height:"100%",width:"100%",justifyContent:"center",alignItems:"center"}},oA=sA;function uA({children:i}){return fa.createElement("div",{style:oA.container},i)}var cA=uA,fA=cA;function dA({width:i,height:a,isEditorReady:l,loading:s,_ref:c,className:f,wrapperProps:d}){return fa.createElement("section",{style:{...cc.wrapper,width:i,height:a},...d},!l&&fa.createElement(fA,null,s),fa.createElement("div",{ref:c,style:{...cc.fullWidth,...!l&&cc.hide},className:f}))}var hA=dA,Gy=O.memo(hA);function pA(i){O.useEffect(i,[])}var Yy=pA;function mA(i,a,l=!0){let s=O.useRef(!0);O.useEffect(s.current||!l?()=>{s.current=!1}:i,a)}var we=mA;function Sr(){}function ca(i,a,l,s){return gA(i,s)||vA(i,a,l,s)}function gA(i,a){return i.editor.getModel(Xy(i,a))}function vA(i,a,l,s){return i.editor.createModel(a,l,s?Xy(i,s):void 0)}function Xy(i,a){return i.Uri.parse(a)}function yA({original:i,modified:a,language:l,originalLanguage:s,modifiedLanguage:c,originalModelPath:f,modifiedModelPath:d,keepCurrentOriginalModel:m=!1,keepCurrentModifiedModel:g=!1,theme:p="light",loading:v="Loading...",options:x={},height:j="100%",width:C="100%",className:E,wrapperProps:L={},beforeMount:H=Sr,onMount:q=Sr}){let[Y,U]=O.useState(!1),[P,X]=O.useState(!0),F=O.useRef(null),Z=O.useRef(null),J=O.useRef(null),rt=O.useRef(q),at=O.useRef(H),St=O.useRef(!1);Yy(()=>{let ft=Hy.init();return ft.then(R=>(Z.current=R)&&X(!1)).catch(R=>R?.type!=="cancelation"&&console.error("Monaco initialization: error:",R)),()=>F.current?Ht():ft.cancel()}),we(()=>{if(F.current&&Z.current){let ft=F.current.getOriginalEditor(),R=ca(Z.current,i||"",s||l||"text",f||"");R!==ft.getModel()&&ft.setModel(R)}},[f],Y),we(()=>{if(F.current&&Z.current){let ft=F.current.getModifiedEditor(),R=ca(Z.current,a||"",c||l||"text",d||"");R!==ft.getModel()&&ft.setModel(R)}},[d],Y),we(()=>{let ft=F.current.getModifiedEditor();ft.getOption(Z.current.editor.EditorOption.readOnly)?ft.setValue(a||""):a!==ft.getValue()&&(ft.executeEdits("",[{range:ft.getModel().getFullModelRange(),text:a||"",forceMoveMarkers:!0}]),ft.pushUndoStop())},[a],Y),we(()=>{F.current?.getModel()?.original.setValue(i||"")},[i],Y),we(()=>{let{original:ft,modified:R}=F.current.getModel();Z.current.editor.setModelLanguage(ft,s||l||"text"),Z.current.editor.setModelLanguage(R,c||l||"text")},[l,s,c],Y),we(()=>{Z.current?.editor.setTheme(p)},[p],Y),we(()=>{F.current?.updateOptions(x)},[x],Y);let jt=O.useCallback(()=>{if(!Z.current)return;at.current(Z.current);let ft=ca(Z.current,i||"",s||l||"text",f||""),R=ca(Z.current,a||"",c||l||"text",d||"");F.current?.setModel({original:ft,modified:R})},[l,a,c,i,s,f,d]),ae=O.useCallback(()=>{!St.current&&J.current&&(F.current=Z.current.editor.createDiffEditor(J.current,{automaticLayout:!0,...x}),jt(),Z.current?.editor.setTheme(p),U(!0),St.current=!0)},[x,p,jt]);O.useEffect(()=>{Y&&rt.current(F.current,Z.current)},[Y]),O.useEffect(()=>{!P&&!Y&&ae()},[P,Y,ae]);function Ht(){let ft=F.current?.getModel();m||ft?.original?.dispose(),g||ft?.modified?.dispose(),F.current?.dispose()}return fa.createElement(Gy,{width:C,height:j,isEditorReady:Y,loading:v,_ref:J,className:E,wrapperProps:L})}var xA=yA;O.memo(xA);function bA(i){let a=O.useRef();return O.useEffect(()=>{a.current=i},[i]),a.current}var SA=bA,ns=new Map;function jA({defaultValue:i,defaultLanguage:a,defaultPath:l,value:s,language:c,path:f,theme:d="light",line:m,loading:g="Loading...",options:p={},overrideServices:v={},saveViewState:x=!0,keepCurrentModel:j=!1,width:C="100%",height:E="100%",className:L,wrapperProps:H={},beforeMount:q=Sr,onMount:Y=Sr,onChange:U,onValidate:P=Sr}){let[X,F]=O.useState(!1),[Z,J]=O.useState(!0),rt=O.useRef(null),at=O.useRef(null),St=O.useRef(null),jt=O.useRef(Y),ae=O.useRef(q),Ht=O.useRef(),ft=O.useRef(s),R=SA(f),G=O.useRef(!1),W=O.useRef(!1);Yy(()=>{let b=Hy.init();return b.then(V=>(rt.current=V)&&J(!1)).catch(V=>V?.type!=="cancelation"&&console.error("Monaco initialization: error:",V)),()=>at.current?nt():b.cancel()}),we(()=>{let b=ca(rt.current,i||s||"",a||c||"",f||l||"");b!==at.current?.getModel()&&(x&&ns.set(R,at.current?.saveViewState()),at.current?.setModel(b),x&&at.current?.restoreViewState(ns.get(f)))},[f],X),we(()=>{at.current?.updateOptions(p)},[p],X),we(()=>{!at.current||s===void 0||(at.current.getOption(rt.current.editor.EditorOption.readOnly)?at.current.setValue(s):s!==at.current.getValue()&&(W.current=!0,at.current.executeEdits("",[{range:at.current.getModel().getFullModelRange(),text:s,forceMoveMarkers:!0}]),at.current.pushUndoStop(),W.current=!1))},[s],X),we(()=>{let b=at.current?.getModel();b&&c&&rt.current?.editor.setModelLanguage(b,c)},[c],X),we(()=>{m!==void 0&&at.current?.revealLine(m)},[m],X),we(()=>{rt.current?.editor.setTheme(d)},[d],X);let Q=O.useCallback(()=>{if(!(!St.current||!rt.current)&&!G.current){ae.current(rt.current);let b=f||l,V=ca(rt.current,s||i||"",a||c||"",b||"");at.current=rt.current?.editor.create(St.current,{model:V,automaticLayout:!0,...p},v),x&&at.current.restoreViewState(ns.get(b)),rt.current.editor.setTheme(d),m!==void 0&&at.current.revealLine(m),F(!0),G.current=!0}},[i,a,l,s,c,f,p,v,x,d,m]);O.useEffect(()=>{X&&jt.current(at.current,rt.current)},[X]),O.useEffect(()=>{!Z&&!X&&Q()},[Z,X,Q]),ft.current=s,O.useEffect(()=>{X&&U&&(Ht.current?.dispose(),Ht.current=at.current?.onDidChangeModelContent(b=>{W.current||U(at.current.getValue(),b)}))},[X,U]),O.useEffect(()=>{if(X){let b=rt.current.editor.onDidChangeMarkers(V=>{let K=at.current.getModel()?.uri;if(K&&V.find(I=>I.path===K.path)){let I=rt.current.editor.getModelMarkers({resource:K});P?.(I)}});return()=>{b?.dispose()}}return()=>{}},[X,P]);function nt(){Ht.current?.dispose(),j?x&&ns.set(f,at.current.saveViewState()):at.current.getModel()?.dispose(),at.current.dispose()}return fa.createElement(Gy,{width:C,height:E,isEditorReady:X,loading:g,_ref:St,className:L,wrapperProps:H})}var TA=jA,AA=O.memo(TA),MA=AA;const fc={javascript:"JavaScript",python:"Python",java:"Java",cpp:"C++"},EA=({language:i,onLanguageChange:a,disabled:l})=>{const[s,c]=O.useState(!1),f=O.useRef(null);O.useEffect(()=>{const m=p=>{f.current&&!f.current.contains(p.target)&&c(!1)},g=p=>{p.key==="Escape"&&c(!1)};return document.addEventListener("mousedown",m),document.addEventListener("keydown",g),()=>{document.removeEventListener("mousedown",m),document.removeEventListener("keydown",g)}},[]);const d=m=>{a(m),c(!1)};return A.jsxs("div",{ref:f,style:{position:"relative",zIndex:20},children:[A.jsxs("button",{type:"button",className:`selector-btn ${i?"":"is-placeholder"}`,onClick:()=>!l&&c(!s),disabled:l,"aria-expanded":s,"aria-haspopup":"listbox",style:{height:"32px",minWidth:"142px",fontSize:"0.82rem",opacity:l?.55:1,cursor:l?"not-allowed":"pointer"},children:[A.jsx(dT,{size:14}),A.jsx("span",{style:{flex:1,textAlign:"left"},children:i?fc[i]:"Language"}),A.jsx(_y,{size:13})]}),A.jsx(ys,{children:s&&!l&&A.jsx(Fe.div,{initial:{opacity:0,y:6,scale:.98},animate:{opacity:1,y:0,scale:1},exit:{opacity:0,y:6,scale:.98},transition:{duration:.14},role:"listbox","aria-label":"Language",style:{position:"absolute",top:"calc(100% + 6px)",right:0,background:"rgba(20, 20, 25, 0.98)",backdropFilter:"blur(16px)",WebkitBackdropFilter:"blur(16px)",border:"1px solid var(--border-strong)",borderRadius:"10px",boxShadow:"0 16px 36px rgba(0, 0, 0, 0.5)",padding:"6px",minWidth:"150px",display:"flex",flexDirection:"column",gap:"2px"},children:Object.keys(fc).map(m=>A.jsxs("button",{type:"button",role:"option","aria-selected":i===m,className:`dropdown-option ${i===m?"is-selected":""}`,onClick:()=>d(m),children:[i===m&&A.jsx("span",{className:"dropdown-dot"}),A.jsx("span",{children:fc[m]})]},m))})})]})},wA=({code:i,onCodeChange:a,onRun:l,activeLine:s,isPlaying:c,language:f="javascript",onLanguageChange:d})=>{const m=O.useRef(null),g=O.useRef(null),p=x=>{m.current=x,g.current=x.createDecorationsCollection()};O.useEffect(()=>{if(!m.current||!g.current)return;const x=m.current,j=g.current;j.clear(),s!==void 0&&s>0&&(j.set([{range:{startLineNumber:s,startColumn:1,endLineNumber:s,endColumn:1},options:{isWholeLine:!0,className:"active-line-highlight",glyphMarginClassName:"active-line-glyph"}}]),x.revealLineInCenter(s))},[s]);const v=!!(f&&f!=="javascript");return A.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"12px",width:"100%",height:"100%",padding:"16px 20px",boxSizing:"border-box"},children:[A.jsx("style",{children:`
                .active-line-highlight {
                    background-color: rgba(245, 158, 11, 0.16) !important;
                    border-left: 3px solid #f59e0b !important;
                }
                .active-line-glyph {
                    background-color: #f59e0b !important;
                    width: 4px !important;
                }
            `}),A.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",gap:"12px",flexWrap:"wrap",paddingBottom:"10px",borderBottom:"1px solid var(--border-color)"},children:[A.jsxs("div",{style:{display:"flex",gap:"10px",alignItems:"center",flexWrap:"wrap"},children:[A.jsx("span",{style:{fontWeight:600,fontSize:"0.9rem",color:"var(--text-primary)"},children:"Code Editor"}),c&&A.jsx("span",{style:{fontSize:"0.72rem",fontFamily:"var(--font-mono)",color:"#fbbf24",background:"var(--warning-soft)",border:"1px solid rgba(245, 158, 11, 0.3)",padding:"2px 8px",borderRadius:"999px",fontWeight:500},children:"Running"}),v&&A.jsx("span",{title:"Non-JavaScript presets are visualized using their equivalent JavaScript trace",style:{fontSize:"0.72rem",fontFamily:"var(--font-mono)",color:"var(--text-secondary)",background:"rgba(255, 255, 255, 0.05)",border:"1px solid var(--border-color)",padding:"2px 8px",borderRadius:"999px"},children:"JS-backed trace"})]}),A.jsx("div",{children:d&&A.jsx(EA,{language:f,onLanguageChange:d,disabled:c})})]}),A.jsx("div",{style:{flex:1,minHeight:0,border:"1px solid var(--border-color)",borderRadius:"10px",overflow:"hidden",background:"#1e1e1e"},children:A.jsx(MA,{height:"100%",defaultLanguage:"javascript",language:f||"javascript",theme:"vs-dark",value:i,onChange:x=>a(x||""),onMount:p,options:{minimap:{enabled:!1},scrollBeyondLastLine:!1,fontSize:13.5,fontFamily:"'JetBrains Mono', monospace",automaticLayout:!0,lineNumbers:"on",roundedSelection:!1,scrollBeyondLastColumn:5,padding:{top:12,bottom:12},scrollbar:{vertical:"auto",horizontal:"auto",verticalScrollbarSize:6,horizontalScrollbarSize:6,handleMouseWheel:!0},overviewRulerLanes:0,hideCursorInOverviewRuler:!0,readOnly:c||!1,cursorStyle:c?"line-thin":"line"}})}),A.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",gap:"12px"},children:[A.jsx("span",{style:{fontSize:"0.75rem",color:"var(--text-muted)"},children:f==="javascript"?"Editable JavaScript — modify and click Run Code":"Select an algorithm preset to visualize"}),A.jsxs("button",{type:"button",onClick:l,disabled:c,style:{display:"inline-flex",alignItems:"center",gap:"7px",padding:"8px 16px",backgroundColor:c?"#1e222b":"var(--accent-primary)",color:c?"var(--text-muted)":"#fff",border:"none",borderRadius:"6px",cursor:c?"not-allowed":"pointer",fontWeight:600,fontSize:"0.84rem"},children:[A.jsx(Vy,{size:14}),A.jsx("span",{children:c?"Running...":"Run Code"})]})]})]})};class NA{steps=[];stepCount=0;getTrace(){return[...this.steps]}createTimestamp(){return this.stepCount++}compare(a,l){this.steps.push({type:"compare",indices:[a,l],timestamp:this.createTimestamp()})}swap(a,l,s,c){this.steps.push({type:"swap",indices:[a,l],values:[s,c],timestamp:this.createTimestamp()})}set(a,l){this.steps.push({type:"set",index:a,value:l,timestamp:this.createTimestamp()})}markSorted(a){this.steps.push({type:"mark-sorted",index:a,timestamp:this.createTimestamp()})}setVar(a,l){this.steps.push({type:"variable-update",name:a,value:l,timestamp:this.createTimestamp()})}highlight(a){this.steps.push({type:"highlight-line",lineNumber:a,timestamp:this.createTimestamp()})}addNode(a,l,s,c,f){this.steps.push({type:"add-node",id:a,value:l,x:s,y:c,color:f,timestamp:this.createTimestamp()})}addEdge(a,l,s){this.steps.push({type:"add-edge",id:s,source:a,target:l,timestamp:this.createTimestamp()})}removeEdge(a){this.steps.push({type:"remove-edge",id:a,timestamp:this.createTimestamp()})}highlightNode(a){this.steps.push({type:"highlight-node",id:a,timestamp:this.createTimestamp()})}}class CA{language="javascript";async execute(a,l){const s=new NA,c=new Proxy([...l],{get(v,x,j){return Reflect.get(v,x,j)},set(v,x,j,C){if(typeof x=="string"){const E=Number(x);isNaN(E)||s.set(E,j)}return Reflect.set(v,x,j,C)}}),f={input:c,swap:(v,x)=>{s.swap(v,x,c[v],c[x]);const j=c[v];c[v]=c[x],c[x]=j},compare:(v,x)=>{s.compare(v,x);const j=c[v],C=c[x];return typeof j=="number"&&typeof C=="number"?j-C:j<C?-1:j>C?1:0},addNode:(v,x,j,C,E)=>s.addNode(v,x,j,C,E),addEdge:(v,x,j)=>s.addEdge(v,x,j||`${v}-${x}`),removeEdge:v=>s.removeEdge(v),highlightNode:v=>s.highlightNode(v),markSorted:v=>s.markSorted(v),setVar:(v,x)=>s.setVar(v,x),log:console.log},d=Object.keys(f),m=Object.values(f),g=Object.getPrototypeOf(async function(){}).constructor;return await new g(...d,a)(...m),s.getTrace()}}var DA=Jg();const Pg=["Sorting","Divide & Conquer","String & Geometry","Dynamic Programming","Trees & Graphs","Greedy & Shortest Path","Advanced & Transform","Backtracking & Approx"],RA=({presets:i,selectedAlgo:a,onSelect:l})=>{const[s,c]=O.useState(!1),[f,d]=O.useState(""),[m,g]=O.useState("All"),p=O.useRef(null);O.useEffect(()=>{if(!s)return;const E=L=>{L.key==="Escape"&&c(!1)};return document.addEventListener("keydown",E),()=>document.removeEventListener("keydown",E)},[s]),O.useEffect(()=>{s&&(d(""),g("All"),setTimeout(()=>p.current?.focus(),30))},[s]);const v=O.useMemo(()=>{const E=f.trim().toLowerCase(),L=new Map;return Pg.forEach(H=>L.set(H,[])),Object.entries(i).forEach(([H,q])=>{const Y=q.category??(q.mode==="array"?"Sorting":"Trees & Graphs");m!=="All"&&Y!==m||E&&!H.toLowerCase().includes(E)&&!Y.toLowerCase().includes(E)||(L.has(Y)||L.set(Y,[]),L.get(Y).push([H,q]))}),Array.from(L.entries()).filter(([,H])=>H.length>0)},[i,f,m]),x=Object.keys(i).length,j=(E,L)=>{l(E,L,L.mode),c(!1)},C=A.jsx(ys,{children:s&&A.jsx(Fe.div,{className:"algo-modal-backdrop",initial:{opacity:0},animate:{opacity:1},exit:{opacity:0},transition:{duration:.15},onMouseDown:E=>{E.target===E.currentTarget&&c(!1)},children:A.jsxs(Fe.div,{className:"algo-modal-window",role:"dialog","aria-modal":"true","aria-label":"Algorithm Library",initial:{opacity:0,scale:.96,y:10},animate:{opacity:1,scale:1,y:0},exit:{opacity:0,scale:.96,y:10},transition:{duration:.16},children:[A.jsxs("div",{className:"algo-modal-header",children:[A.jsxs("div",{className:"algo-modal-title-group",children:[A.jsx(Gg,{size:17}),A.jsx("h2",{children:"Algorithm Library"}),A.jsxs("span",{className:"viz-badge",children:[x," algorithms"]})]}),A.jsx("button",{type:"button",className:"algo-modal-close",onClick:()=>c(!1),"aria-label":"Close algorithm library",children:A.jsx(Ly,{size:16})})]}),A.jsxs("div",{className:"algo-modal-controls",children:[A.jsx("input",{ref:p,type:"text",className:"algo-search-input",value:f,onChange:E=>d(E.target.value),placeholder:"Search algorithms (e.g. KMP, Dijkstra, Knapsack, Convex Hull)...","aria-label":"Search algorithms"}),A.jsxs("div",{className:"algo-filter-pills",role:"tablist","aria-label":"Algorithm categories",children:[A.jsx("button",{type:"button",className:`algo-filter-pill ${m==="All"?"is-active":""}`,onClick:()=>g("All"),children:"All"}),Pg.map(E=>A.jsx("button",{type:"button",className:`algo-filter-pill ${m===E?"is-active":""}`,onClick:()=>g(E),children:E},E))]})]}),A.jsx("div",{className:"algo-modal-body",children:v.length===0?A.jsxs("div",{className:"algo-empty-search",children:['No matching algorithms found for "',f,'".']}):A.jsx("div",{className:"algo-categories-grid",children:v.map(([E,L])=>A.jsxs("div",{className:"algo-dropdown-col",children:[A.jsx("div",{className:"algo-dropdown-heading",children:E}),L.map(([H,q])=>A.jsxs("button",{type:"button",className:`dropdown-option ${a===H?"is-selected":""}`,onClick:()=>j(H,q),children:[A.jsxs("span",{className:"dropdown-option-name",children:[a===H&&A.jsx("span",{className:"dropdown-dot"}),A.jsx("span",{children:H})]}),A.jsx("span",{className:"algo-mode-tag",children:q.mode==="array"?"Array":"Graph"})]},H))]},E))})})]})})});return A.jsxs(A.Fragment,{children:[A.jsxs("button",{type:"button",className:`selector-btn ${a?"":"is-placeholder"}`,onClick:()=>c(!0),"aria-expanded":s,"aria-haspopup":"dialog",style:{minWidth:"220px"},children:[A.jsx(Gg,{size:15}),A.jsx("span",{style:{flex:1,textAlign:"left",whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"},children:a||"Select an algorithm"}),A.jsx(_y,{size:14})]}),DA.createPortal(C,document.body)]})},zA={"Quick Select (kth Smallest)":{mode:"array",category:"Divide & Conquer",code:{javascript:`// Quick Select: Find kth smallest element without sorting the whole array
// Only partitions the subarray containing index k (0-indexed)
const k = Math.floor(input.length / 2);
setVar('k (1-based)', k + 1);
setVar('target index', k);

function partition(low, high) {
  setVar('range', '[' + low + ', ' + high + ']');
  setVar('pivot', input[high]);
  let i = low;
  for (let j = low; j < high; j++) {
    compare(j, high);
    if (input[j] <= input[high]) {
      if (i !== j) swap(i, j);
      i++;
    }
  }
  if (i !== high) swap(i, high);
  return i;
}

let low = 0, high = input.length - 1;
while (low <= high) {
  const pivotIdx = partition(low, high);
  if (pivotIdx === k) {
    markSorted(pivotIdx);
    setVar('found', input[pivotIdx]);
    break;
  }
  if (pivotIdx < k) low = pivotIdx + 1;
  else high = pivotIdx - 1;
}`,python:`# Quick Select: Find kth smallest element
def partition(arr, low, high):
    i = low
    for j in range(low, high):
        compare(j, high)
        if arr[j] <= arr[high]:
            if i != j:
                swap(i, j)
            i += 1
    if i != high:
        swap(i, high)
    return i

k = len(input) // 2
low, high = 0, len(input) - 1
while low <= high:
    p = partition(input, low, high)
    if p == k:
        break
    elif p < k:
        low = p + 1
    else:
        high = p - 1`,java:`// Quick Select: Find kth smallest element
int k = input.length / 2;
int low = 0, high = input.length - 1;
while (low <= high) {
  int i = low;
  for (int j = low; j < high; j++) {
    compare(j, high);
    if (input[j] <= input[high]) {
      if (i != j) swap(i, j);
      i++;
    }
  }
  if (i != high) swap(i, high);
  if (i == k) break;
  if (i < k) low = i + 1;
  else high = i - 1;
}`,cpp:`// Quick Select: Find kth smallest element
int k = input.size() / 2;
int low = 0, high = (int)input.size() - 1;
while (low <= high) {
  int i = low;
  for (int j = low; j < high; j++) {
    compare(j, high);
    if (input[j] <= input[high]) {
      if (i != j) swap(i, j);
      i++;
    }
  }
  if (i != high) swap(i, high);
  if (i == k) break;
  if (i < k) low = i + 1;
  else high = i - 1;
}`}},"Trie (Prefix Tree)":{mode:"graph",category:"String & Geometry",inputLabel:"Words",defaultInput:["app","apt","bat","bar","cat"],code:{javascript:`// Trie (Prefix Tree) insertion from comma-separated words
const words = input.map(w => String(w).trim()).filter(Boolean);
addNode('root', '∅', 400, 50, '#3b82f6');
setVar('words', words.join(', '));

// Build trie structure first to compute clean non-overlapping positions
const children = new Map([['root', []]]);
const isEndMap = new Map();
for (const word of words) {
  let curr = 'root';
  for (let d = 0; d < word.length; d++) {
    const ch = word[d];
    const nextId = curr + '_' + ch;
    if (!children.has(nextId)) {
      children.get(curr).push({ id: nextId, ch });
      children.set(nextId, []);
    }
    if (d === word.length - 1) isEndMap.set(nextId, true);
    curr = nextId;
  }
}

let leafRank = 0;
const coords = new Map();
function assignLayout(id, depth) {
  const kids = children.get(id) || [];
  if (kids.length === 0) {
    coords.set(id, { x: 100 + leafRank++ * 75, y: 50 + depth * 80 });
    return coords.get(id).x;
  }
  const xs = kids.map(k => assignLayout(k.id, depth + 1));
  const midX = (xs[0] + xs[xs.length - 1]) / 2;
  coords.set(id, { x: midX, y: 50 + depth * 80 });
  return midX;
}
assignLayout('root', 0);

const created = new Set(['root']);
let inserted = 0;
for (const word of words) {
  setVar('inserting', word);
  let curr = 'root';
  for (let d = 0; d < word.length; d++) {
    const ch = word[d];
    setVar('prefix', word.slice(0, d + 1));
    const nextId = curr + '_' + ch;
    if (!created.has(nextId)) {
      created.add(nextId);
      const pos = coords.get(nextId);
      addNode(nextId, ch, pos.x, pos.y, isEndMap.get(nextId) ? '#22c55e' : '#4f8ff7');
      addEdge(curr, nextId);
    }
    highlightNode(nextId);
    curr = nextId;
  }
  setVar('inserted', ++inserted + ' / ' + words.length);
}`,python:`# Trie (Prefix Tree)
class TrieNode:
    def __init__(self):
        self.children = {}
        self.is_end = False

def insert(root, word):
    curr = root
    for ch in word:
        if ch not in curr.children:
            curr.children[ch] = TrieNode()
        curr = curr.children[ch]
    curr.is_end = True`,java:`// Trie (Prefix Tree)
class TrieNode {
  TrieNode[] children = new TrieNode[26];
  boolean isEnd = false;
}
void insert(TrieNode root, String word) {
  TrieNode curr = root;
  for (char ch : word.toCharArray()) {
    int idx = ch - 'a';
    if (curr.children[idx] == null) curr.children[idx] = new TrieNode();
    curr = curr.children[idx];
  }
  curr.isEnd = true;
}`,cpp:`// Trie (Prefix Tree)
struct TrieNode {
  TrieNode* children[26] = {nullptr};
  bool isEnd = false;
};
void insert(TrieNode* root, const string& word) {
  TrieNode* curr = root;
  for (char ch : word) {
    int idx = ch - 'a';
    if (!curr->children[idx]) curr->children[idx] = new TrieNode();
    curr = curr->children[idx];
  }
  curr->isEnd = true;
}`}},"Convex Hull (Graham Scan)":{mode:"graph",category:"String & Geometry",inputLabel:"Points (x, y)",inputFormat:"points",defaultInput:["(160, 220)","(260, 100)","(420, 90)","(580, 190)","(520, 320)","(300, 340)","(320, 200)","(430, 210)"],code:{javascript:`// Convex Hull via Graham Scan on (x, y) coordinate pairs from input
const pts = [];
for (let i = 0; i < input.length; i++) {
  const m = String(input[i]).match(/(-?\\d+(?:\\.\\d+)?)\\s*,\\s*(-?\\d+(?:\\.\\d+)?)/);
  if (m) {
    const x = Number(m[1]);
    const y = Number(m[2]);
    pts.push({ id: 'P' + (pts.length + 1), x, y });
  }
}
setVar('points', pts.length);

pts.forEach(p => addNode(p.id, p.id + ' (' + p.x + ',' + p.y + ')', p.x, p.y, '#4f8ff7'));

// Sort by x, then y (Monotone Chain)
pts.sort((a, b) => a.x - b.x || a.y - b.y);
const cross = (o, a, b) => (a.x - o.x) * (b.y - o.y) - (a.y - o.y) * (b.x - o.x);

setVar('phase', 'Lower Hull');
const lower = [];
for (const p of pts) {
  while (lower.length >= 2 && cross(lower[lower.length - 2], lower[lower.length - 1], p) <= 0) {
    lower.pop();
  }
  lower.push(p);
  highlightNode(p.id);
}

setVar('phase', 'Upper Hull');
const upper = [];
for (let i = pts.length - 1; i >= 0; i--) {
  const p = pts[i];
  while (upper.length >= 2 && cross(upper[upper.length - 2], upper[upper.length - 1], p) <= 0) {
    upper.pop();
  }
  upper.push(p);
  highlightNode(p.id);
}

const hull = lower.slice(0, -1).concat(upper.slice(0, -1));
setVar('phase', 'Complete');
setVar('hull vertices', hull.map(h => h.id).join(' → '));
for (let i = 0; i < hull.length; i++) {
  const a = hull[i], b = hull[(i + 1) % hull.length];
  addNode(a.id, a.id + ' (' + a.x + ',' + a.y + ')', a.x, a.y, '#22c55e');
  addEdge(a.id, b.id);
}`,python:`# Convex Hull (Monotone Chain)
def cross(o, a, b):
    return (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0])

def convex_hull(points):
    points = sorted(set(points))
    lower, upper = [], []
    for p in points:
        while len(lower) >= 2 and cross(lower[-2], lower[-1], p) <= 0:
            lower.pop()
        lower.append(p)
    for p in reversed(points):
        while len(upper) >= 2 and cross(upper[-2], upper[-1], p) <= 0:
            upper.pop()
        upper.append(p)
    return lower[:-1] + upper[:-1]`,java:`// Convex Hull Cross Product helper
long cross(int[] o, int[] a, int[] b) {
  return (long)(a[0] - o[0]) * (b[1] - o[1]) - (long)(a[1] - o[1]) * (b[0] - o[0]);
}`,cpp:`// Convex Hull Cross Product helper
long long cross(Point o, Point a, Point b) {
  return (long long)(a.x - o.x) * (b.y - o.y) - (long long)(a.y - o.y) * (b.x - o.x);
}`}},"Closest-Pair Problem":{mode:"graph",category:"String & Geometry",inputLabel:"Points (x, y)",inputFormat:"points",defaultInput:["(160, 120)","(290, 260)","(320, 230)","(520, 140)","(610, 310)","(210, 340)"],code:{javascript:`// Closest-Pair of Points in 2D from (x, y) input pairs
const pts = [];
for (let i = 0; i < input.length; i++) {
  const m = String(input[i]).match(/(-?\\d+(?:\\.\\d+)?)\\s*,\\s*(-?\\d+(?:\\.\\d+)?)/);
  if (m) {
    const id = String.fromCharCode(65 + pts.length);
    pts.push({ id, x: Number(m[1]), y: Number(m[2]) });
  }
}
pts.forEach(p => addNode(p.id, p.id + ' (' + p.x + ',' + p.y + ')', p.x, p.y, '#4f8ff7'));

let bestDist = Infinity, bestA = pts[0], bestB = pts[1];
for (let i = 0; i < pts.length; i++) {
  for (let j = i + 1; j < pts.length; j++) {
    const d = Math.hypot(pts[i].x - pts[j].x, pts[i].y - pts[j].y);
    setVar('checking', pts[i].id + '–' + pts[j].id);
    setVar('dist', d.toFixed(1));
    highlightNode(pts[i].id);
    highlightNode(pts[j].id);
    if (d < bestDist) {
      bestDist = d;
      bestA = pts[i];
      bestB = pts[j];
      setVar('best pair', bestA.id + '–' + bestB.id);
      setVar('min dist', bestDist.toFixed(1));
    }
  }
}

if (bestA && bestB) {
  addNode(bestA.id, bestA.id + ' (' + bestA.x + ',' + bestA.y + ')', bestA.x, bestA.y, '#22c55e');
  addNode(bestB.id, bestB.id + ' (' + bestB.x + ',' + bestB.y + ')', bestB.x, bestB.y, '#22c55e');
  addEdge(bestA.id, bestB.id);
}`,python:`# Closest-Pair Problem (Divide & Conquer)
import math
def closest_pair(pts):
    pts.sort()
    def solve(p):
        if len(p) <= 3:
            return min(math.dist(p[i], p[j]) for i in range(len(p)) for j in range(i + 1, len(p)))
        mid = len(p) // 2
        d = min(solve(p[:mid]), solve(p[mid:]))
        strip = [pt for pt in p if abs(pt[0] - p[mid][0]) < d]
        strip.sort(key=lambda x: x[1])
        for i in range(len(strip)):
            for j in range(i + 1, min(i + 7, len(strip))):
                d = min(d, math.dist(strip[i], strip[j]))
        return d
    return solve(pts)`,java:`// Closest Pair distance helper
double dist(int[] a, int[] b) {
  return Math.hypot(a[0] - b[0], a[1] - b[1]);
}`,cpp:`// Closest Pair distance helper
double dist(Point a, Point b) {
  return hypot(a.x - b.x, a.y - b.y);
}`}},"Matrix-Chain Multiplication":{mode:"graph",category:"Dynamic Programming",inputLabel:"Dimensions",defaultInput:[10,30,5,60,15],code:{javascript:`// Matrix-Chain Multiplication Optimal Parenthesization Tree
const dims = input.map(Number).filter(x => !isNaN(x) && x > 0);
const n = dims.length - 1;
setVar('dims', dims.join('×'));
if (n < 1) throw new Error('Provide at least 2 dimensions');
const dp = Array.from({ length: n }, () => Array(n).fill(0));
const split = Array.from({ length: n }, () => Array(n).fill(0));

for (let len = 2; len <= n; len++) {
  for (let i = 0; i <= n - len; i++) {
    const j = i + len - 1;
    dp[i][j] = Infinity;
    for (let k = i; k < j; k++) {
      const cost = dp[i][k] + dp[k + 1][j] + dims[i] * dims[k + 1] * dims[j + 1];
      if (cost < dp[i][j]) {
        dp[i][j] = cost;
        split[i][j] = k;
      }
    }
  }
}
setVar('min multiplications', dp[0][n - 1]);

function buildTree(i, j, x, y, spread) {
  const id = 'M' + i + '_' + j;
  const label = i === j ? 'A' + (i + 1) : dp[i][j];
  addNode(id, label, x, y, i === j ? '#22c55e' : '#4f8ff7');
  highlightNode(id);
  if (i < j) {
    const k = split[i][j];
    const leftId = buildTree(i, k, x - spread, y + 85, spread * 0.55);
    const rightId = buildTree(k + 1, j, x + spread, y + 85, spread * 0.55);
    addEdge(id, leftId);
    addEdge(id, rightId);
  }
  return id;
}

buildTree(0, n - 1, 400, 60, 160);`,python:`# Matrix-Chain Multiplication
def matrix_chain_order(p):
    n = len(p) - 1
    dp = [[0] * n for _ in range(n)]
    for L in range(2, n + 1):
        for i in range(n - L + 1):
            j = i + L - 1
            dp[i][j] = float('inf')
            for k in range(i, j):
                dp[i][j] = min(dp[i][j], dp[i][k] + dp[k + 1][j] + p[i] * p[k + 1] * p[j + 1])
    return dp[0][n - 1]`,java:`// Matrix-Chain Multiplication
int matrixChainOrder(int[] p) {
  int n = p.length - 1;
  int[][] dp = new int[n][n];
  for (int len = 2; len <= n; len++) {
    for (int i = 0; i <= n - len; i++) {
      int j = i + len - 1;
      dp[i][j] = Integer.MAX_VALUE;
      for (int k = i; k < j; k++) {
        dp[i][j] = Math.min(dp[i][j], dp[i][k] + dp[k + 1][j] + p[i] * p[k + 1] * p[j + 1]);
      }
    }
  }
  return dp[0][n - 1];
}`,cpp:`// Matrix-Chain Multiplication
int matrixChainOrder(const vector<int>& p) {
  int n = p.size() - 1;
  vector<vector<int>> dp(n, vector<int>(n, 0));
  for (int len = 2; len <= n; len++) {
    for (int i = 0; i <= n - len; i++) {
      int j = i + len - 1;
      dp[i][j] = INT_MAX;
      for (int k = i; k < j; k++) {
        dp[i][j] = min(dp[i][j], dp[i][k] + dp[k + 1][j] + p[i] * p[k + 1] * p[j + 1]);
      }
    }
  }
  return dp[0][n - 1];
}`}},"Optimal Binary Search Tree":{mode:"graph",category:"Dynamic Programming",inputLabel:"Keys (key: freq)",defaultInput:["(10: 34)","(20: 8)","(30: 50)","(40: 21)","(50: 15)"],code:{javascript:`// Optimal Binary Search Tree (OBST) from (key: freq) pairs
const pairs = [];
for (const item of input) {
  const m = String(item).match(/(-?\\d+(?:\\.\\d+)?)\\s*:\\s*(\\d+(?:\\.\\d+)?)/);
  if (m) pairs.push({ key: Number(m[1]), freq: Number(m[2]) });
}
pairs.sort((a, b) => a.key - b.key);
const keys = pairs.map(p => p.key);
const freq = pairs.map(p => p.freq);
const n = keys.length;
setVar('keys', keys.join(', '));
if (n === 0) throw new Error('Provide (key: freq) pairs');
const cost = Array.from({ length: n }, () => Array(n).fill(0));
const root = Array.from({ length: n }, () => Array(n).fill(0));

for (let i = 0; i < n; i++) {
  cost[i][i] = freq[i];
  root[i][i] = i;
}

for (let L = 2; L <= n; L++) {
  for (let i = 0; i <= n - L; i++) {
    const j = i + L - 1;
    cost[i][j] = Infinity;
    const sum = freq.slice(i, j + 1).reduce((a, b) => a + b, 0);
    for (let r = i; r <= j; r++) {
      const c = (r > i ? cost[i][r - 1] : 0) + (r < j ? cost[r + 1][j] : 0) + sum;
      if (c < cost[i][j]) {
        cost[i][j] = c;
        root[i][j] = r;
      }
    }
  }
}
setVar('optimal cost', cost[0][n - 1]);
setVar('root key', keys[root[0][n - 1]]);

function buildOBST(i, j, x, y, spread) {
  if (i > j) return null;
  const r = root[i][j];
  const id = 'K' + keys[r];
  addNode(id, keys[r], x, y, '#4f8ff7');
  highlightNode(id);
  const leftId = buildOBST(i, r - 1, x - spread, y + 80, spread * 0.55);
  const rightId = buildOBST(r + 1, j, x + spread, y + 80, spread * 0.55);
  if (leftId) addEdge(id, leftId);
  if (rightId) addEdge(id, rightId);
  return id;
}

buildOBST(0, n - 1, 400, 60, 150);`,python:`# Optimal Binary Search Tree (OBST)
def obst(keys, freq):
    n = len(keys)
    cost = [[0] * n for _ in range(n)]
    for i in range(n):
        cost[i][i] = freq[i]
    for L in range(2, n + 1):
        for i in range(n - L + 1):
            j = i + L - 1
            cost[i][j] = float('inf')
            s = sum(freq[i:j + 1])
            for r in range(i, j + 1):
                c = (cost[i][r - 1] if r > i else 0) + (cost[r + 1][j] if r < j else 0) + s
                cost[i][j] = min(cost[i][j], c)
    return cost[0][n - 1]`,java:`// Optimal Binary Search Tree (OBST)
int obst(int[] freq, int n) {
  int[][] cost = new int[n][n];
  for (int i = 0; i < n; i++) cost[i][i] = freq[i];
  for (int L = 2; L <= n; L++) {
    for (int i = 0; i <= n - L; i++) {
      int j = i + L - 1, sum = 0;
      for (int k = i; k <= j; k++) sum += freq[k];
      cost[i][j] = Integer.MAX_VALUE;
      for (int r = i; r <= j; r++) {
        int c = (r > i ? cost[i][r - 1] : 0) + (r < j ? cost[r + 1][j] : 0) + sum;
        cost[i][j] = Math.min(cost[i][j], c);
      }
    }
  }
  return cost[0][n - 1];
}`,cpp:`// Optimal Binary Search Tree (OBST)
int obst(const vector<int>& freq) {
  int n = freq.size();
  vector<vector<int>> cost(n, vector<int>(n, 0));
  for (int i = 0; i < n; i++) cost[i][i] = freq[i];
  for (int L = 2; L <= n; L++) {
    for (int i = 0; i <= n - L; i++) {
      int j = i + L - 1, sum = 0;
      for (int k = i; k <= j; k++) sum += freq[k];
      cost[i][j] = INT_MAX;
      for (int r = i; r <= j; r++) {
        int c = (r > i ? cost[i][r - 1] : 0) + (r < j ? cost[r + 1][j] : 0) + sum;
        cost[i][j] = min(cost[i][j], c);
      }
    }
  }
  return cost[0][n - 1];
}`}}},OA={"Breadth-First Search (BFS)":{mode:"graph",category:"Trees & Graphs",inputLabel:"Edges (u -> v)",defaultInput:["(A -> B)","(A -> C)","(B -> D)","(B -> E)","(C -> F)","(C -> G)","(E -> F)"],code:{javascript:`// Breadth-First Search (BFS) from (u -> v) directed edge list
const adj = {};
const nodeIds = [];
const seen = new Set();
const addId = (id) => { if (!seen.has(id)) { seen.add(id); nodeIds.push(id); adj[id] = []; } };

for (const item of input) {
  const m = String(item).match(/([A-Za-z0-9_]+)\\s*->\\s*([A-Za-z0-9_]+)/);
  if (m) {
    addId(m[1]); addId(m[2]);
    adj[m[1]].push(m[2]);
  }
}
if (nodeIds.length === 0) throw new Error('Provide edges like (A -> B), (A -> C)');

// Auto-layout by BFS level from first node
const start = nodeIds[0];
const levels = new Map([[start, 0]]);
const lq = [start];
while (lq.length > 0) {
  const u = lq.shift();
  for (const v of adj[u]) {
    if (!levels.has(v)) { levels.set(v, levels.get(u) + 1); lq.push(v); }
  }
}
nodeIds.forEach(id => { if (!levels.has(id)) levels.set(id, 0); });
const byLevel = new Map();
nodeIds.forEach(id => {
  const lv = levels.get(id);
  if (!byLevel.has(lv)) byLevel.set(lv, []);
  byLevel.get(lv).push(id);
});
const nodes = [];
byLevel.forEach((ids, lv) => {
  const span = 560;
  ids.forEach((id, idx) => {
    const x = ids.length === 1 ? 400 : 120 + (idx / (ids.length - 1)) * span;
    nodes.push({ id, x: Math.round(x), y: 60 + lv * 95 });
  });
});

nodes.forEach(n => addNode(n.id, n.id, n.x, n.y, '#4f8ff7'));
Object.entries(adj).forEach(([u, vs]) => vs.forEach(v => addEdge(u, v)));

const visited = new Set([start]);
const queue = [start];
const order = [];
while (queue.length > 0) {
  const u = queue.shift();
  order.push(u);
  setVar('visiting', u);
  setVar('order', order.join(' → '));
  const node = nodes.find(n => n.id === u);
  highlightNode(u);
  addNode(u, u, node.x, node.y, '#22c55e');
  for (const v of adj[u]) {
    if (!visited.has(v)) {
      visited.add(v);
      queue.push(v);
    }
  }
  setVar('queue', queue.length ? queue.join(', ') : 'empty');
}`,python:`# Breadth-First Search (BFS)
from collections import deque
def bfs(adj, start):
    visited = {start}
    q = deque([start])
    order = []
    while q:
        u = q.popleft()
        order.append(u)
        for v in adj[u]:
            if v not in visited:
                visited.add(v)
                q.append(v)
    return order`,java:`// Breadth-First Search (BFS)
void bfs(List<List<Integer>> adj, int start) {
  boolean[] vis = new boolean[adj.size()];
  Queue<Integer> q = new LinkedList<>();
  vis[start] = true; q.add(start);
  while (!q.isEmpty()) {
    int u = q.poll();
    for (int v : adj.get(u)) {
      if (!vis[v]) { vis[v] = true; q.add(v); }
    }
  }
}`,cpp:`// Breadth-First Search (BFS)
void bfs(const vector<vector<int>>& adj, int start) {
  vector<bool> vis(adj.size(), false);
  queue<int> q;
  vis[start] = true; q.push(start);
  while (!q.empty()) {
    int u = q.front(); q.pop();
    for (int v : adj[u]) {
      if (!vis[v]) { vis[v] = true; q.push(v); }
    }
  }
}`}},"Depth-First Search (DFS)":{mode:"graph",category:"Trees & Graphs",inputLabel:"Edges (u -> v)",defaultInput:["(A -> B)","(A -> C)","(B -> D)","(B -> E)","(C -> F)","(C -> G)","(E -> F)"],code:{javascript:`// Depth-First Search (DFS) from (u -> v) directed edge list
const adj = {};
const nodeIds = [];
const seen = new Set();
const addId = (id) => { if (!seen.has(id)) { seen.add(id); nodeIds.push(id); adj[id] = []; } };

for (const item of input) {
  const m = String(item).match(/([A-Za-z0-9_]+)\\s*->\\s*([A-Za-z0-9_]+)/);
  if (m) {
    addId(m[1]); addId(m[2]);
    adj[m[1]].push(m[2]);
  }
}
if (nodeIds.length === 0) throw new Error('Provide edges like (A -> B), (A -> C)');

const start = nodeIds[0];
const levels = new Map([[start, 0]]);
const lq = [start];
while (lq.length > 0) {
  const u = lq.shift();
  for (const v of adj[u]) {
    if (!levels.has(v)) { levels.set(v, levels.get(u) + 1); lq.push(v); }
  }
}
nodeIds.forEach(id => { if (!levels.has(id)) levels.set(id, 0); });
const byLevel = new Map();
nodeIds.forEach(id => {
  const lv = levels.get(id);
  if (!byLevel.has(lv)) byLevel.set(lv, []);
  byLevel.get(lv).push(id);
});
const nodes = [];
byLevel.forEach((ids, lv) => {
  const span = 560;
  ids.forEach((id, idx) => {
    const x = ids.length === 1 ? 400 : 120 + (idx / (ids.length - 1)) * span;
    nodes.push({ id, x: Math.round(x), y: 60 + lv * 95 });
  });
});

nodes.forEach(n => addNode(n.id, n.id, n.x, n.y, '#4f8ff7'));
Object.entries(adj).forEach(([u, vs]) => vs.forEach(v => addEdge(u, v)));

const visited = new Set();
const order = [];
function dfs(u) {
  visited.add(u);
  order.push(u);
  setVar('visiting', u);
  setVar('order', order.join(' → '));
  const node = nodes.find(n => n.id === u);
  highlightNode(u);
  addNode(u, u, node.x, node.y, '#22c55e');
  for (const v of adj[u]) {
    if (!visited.has(v)) dfs(v);
  }
}
dfs(start);`,python:`# Depth-First Search (DFS)
def dfs(adj, u, visited=None):
    if visited is None:
        visited = set()
    visited.add(u)
    for v in adj[u]:
        if v not in visited:
            dfs(adj, v, visited)
    return visited`,java:`// Depth-First Search (DFS)
void dfs(List<List<Integer>> adj, int u, boolean[] vis) {
  vis[u] = true;
  for (int v : adj.get(u)) {
    if (!vis[v]) dfs(adj, v, vis);
  }
}`,cpp:`// Depth-First Search (DFS)
void dfs(const vector<vector<int>>& adj, int u, vector<bool>& vis) {
  vis[u] = true;
  for (int v : adj[u]) {
    if (!vis[v]) dfs(adj, v, vis);
  }
}`}},"Topological Sort (Kahn's)":{mode:"graph",category:"Trees & Graphs",inputLabel:"DAG (u -> v)",defaultInput:["(0 -> 2)","(1 -> 2)","(1 -> 3)","(2 -> 4)","(3 -> 4)","(4 -> 5)"],code:{javascript:`// Topological Sort on a DAG from (u -> v) directed edges
const indegree = {};
const adj = {};
const nodeIds = [];
const edges = [];
const addId = (id) => {
  if (!(id in adj)) { nodeIds.push(id); adj[id] = []; indegree[id] = 0; }
};

for (const item of input) {
  const m = String(item).match(/([A-Za-z0-9_]+)\\s*->\\s*([A-Za-z0-9_]+)/);
  if (m) {
    addId(m[1]); addId(m[2]);
    edges.push([m[1], m[2]]);
    adj[m[1]].push(m[2]);
    indegree[m[2]]++;
  }
}
if (nodeIds.length === 0) throw new Error('Provide DAG edges like (0 -> 2), (1 -> 2)');

// Compute horizontal layers for left-to-right DAG layout
const layer = {};
nodeIds.forEach(id => { layer[id] = 0; });
for (let pass = 0; pass < nodeIds.length; pass++) {
  for (const [u, v] of edges) {
    if (layer[u] + 1 > layer[v]) layer[v] = layer[u] + 1;
  }
}
const byLayer = new Map();
nodeIds.forEach(id => {
  const lv = layer[id];
  if (!byLayer.has(lv)) byLayer.set(lv, []);
  byLayer.get(lv).push(id);
});
const nodes = [];
byLayer.forEach((ids, lv) => {
  ids.forEach((id, idx) => {
    const y = ids.length === 1 ? 170 : 90 + (idx / (ids.length - 1)) * 160;
    nodes.push({ id, x: 120 + lv * 160, y: Math.round(y) });
  });
});

nodes.forEach(n => addNode(n.id, n.id, n.x, n.y, '#4f8ff7'));
edges.forEach(([u, v]) => addEdge(u, v));

const queue = Object.keys(indegree).filter(k => indegree[k] === 0);
const order = [];
let step = 1;
while (queue.length > 0) {
  const u = queue.shift();
  order.push(u);
  setVar('dequeued', u);
  setVar('topo order', order.join(' → '));
  const node = nodes.find(n => n.id === u);
  highlightNode(u);
  addNode(u, u + ' (#' + step++ + ')', node.x, node.y, '#22c55e');
  for (const v of adj[u]) {
    if (--indegree[v] === 0) queue.push(v);
  }
}`,python:`# Topological Sort (Kahn's Algorithm)
from collections import deque
def topo_sort(n, adj):
    indeg = [0] * n
    for u in range(n):
        for v in adj[u]:
            indeg[v] += 1
    q = deque([i for i in range(n) if indeg[i] == 0])
    order = []
    while q:
        u = q.popleft()
        order.append(u)
        for v in adj[u]:
            indeg[v] -= 1
            if indeg[v] == 0:
                q.append(v)
    return order`,java:`// Topological Sort (Kahn's Algorithm)
List<Integer> topoSort(int n, List<List<Integer>> adj) {
  int[] indeg = new int[n];
  for (var list : adj) for (int v : list) indeg[v]++;
  Queue<Integer> q = new LinkedList<>();
  for (int i = 0; i < n; i++) if (indeg[i] == 0) q.add(i);
  List<Integer> order = new ArrayList<>();
  while (!q.isEmpty()) {
    int u = q.poll();
    order.add(u);
    for (int v : adj.get(u)) if (--indeg[v] == 0) q.add(v);
  }
  return order;
}`,cpp:`// Topological Sort (Kahn's Algorithm)
vector<int> topoSort(int n, const vector<vector<int>>& adj) {
  vector<int> indeg(n, 0), order;
  for (int u = 0; u < n; u++) for (int v : adj[u]) indeg[v]++;
  queue<int> q;
  for (int i = 0; i < n; i++) if (indeg[i] == 0) q.push(i);
  while (!q.empty()) {
    int u = q.front(); q.pop();
    order.push_back(u);
    for (int v : adj[u]) if (--indeg[v] == 0) q.push(v);
  }
  return order;
}`}},"Prim's Algorithm (MST)":{mode:"graph",category:"Greedy & Shortest Path",inputLabel:"Weighted (u - v: w)",defaultInput:["(0 - 1: 4)","(0 - 3: 2)","(1 - 2: 6)","(1 - 3: 5)","(1 - 4: 3)","(2 - 4: 1)","(3 - 4: 7)"],code:{javascript:`// Prim's Minimum Spanning Tree (MST) from (u - v: w) weighted edges
const edges = [];
const nodeIds = [];
const seen = new Set();
const addId = (id) => { if (!seen.has(id)) { seen.add(id); nodeIds.push(id); } };

for (const item of input) {
  const m = String(item).match(/([A-Za-z0-9_]+)\\s*-\\s*([A-Za-z0-9_]+)\\s*:\\s*(-?\\d+(?:\\.\\d+)?)/);
  if (m) {
    addId(m[1]); addId(m[2]);
    edges.push([m[1], m[2], Number(m[3])]);
  }
}
if (nodeIds.length === 0) throw new Error('Provide weighted edges like (0 - 1: 4)');

const nodes = nodeIds.map((id, i) => {
  const angle = (i / nodeIds.length) * Math.PI * 2 - Math.PI / 2;
  return { id, x: Math.round(400 + 165 * Math.cos(angle)), y: Math.round(210 + 135 * Math.sin(angle)) };
});

nodes.forEach(n => addNode(n.id, n.id, n.x, n.y, '#4f8ff7'));
const startNode = nodes[0];
const inMST = new Set([startNode.id]);
let totalCost = 0;
addNode(startNode.id, startNode.id, startNode.x, startNode.y, '#22c55e');
setVar('MST cost', totalCost);

while (inMST.size < nodes.length) {
  let best = null;
  for (const [u, v, w] of edges) {
    if (inMST.has(u) && !inMST.has(v)) {
      if (!best || w < best[2]) best = [u, v, w];
    } else if (inMST.has(v) && !inMST.has(u)) {
      if (!best || w < best[2]) best = [v, u, w];
    }
  }
  if (!best) break;
  const [u, v, w] = best;
  inMST.add(v);
  totalCost += w;
  setVar('added edge', u + '–' + v + ' (w=' + w + ')');
  setVar('MST cost', totalCost);
  const target = nodes.find(n => n.id === v);
  highlightNode(v);
  addNode(v, v, target.x, target.y, '#22c55e');
  addEdge(u, v);
}`,python:`# Prim's Algorithm (MST)
import heapq
def prim(n, adj):
    vis = [False] * n
    pq = [(0, 0)]
    mst_cost = 0
    while pq:
        w, u = heapq.heappop(pq)
        if vis[u]: continue
        vis[u] = True
        mst_cost += w
        for v, wt in adj[u]:
            if not vis[v]:
                heapq.heappush(pq, (wt, v))
    return mst_cost`,java:`// Prim's Algorithm (MST)
int prim(int n, List<List<int[]>> adj) {
  boolean[] vis = new boolean[n];
  PriorityQueue<int[]> pq = new PriorityQueue<>(Comparator.comparingInt(a -> a[0]));
  pq.add(new int[]{0, 0});
  int cost = 0;
  while (!pq.isEmpty()) {
    int[] cur = pq.poll();
    if (vis[cur[1]]) continue;
    vis[cur[1]] = true; cost += cur[0];
    for (int[] e : adj.get(cur[1])) if (!vis[e[0]]) pq.add(new int[]{e[1], e[0]});
  }
  return cost;
}`,cpp:`// Prim's Algorithm (MST)
int prim(int n, const vector<vector<pair<int,int>>>& adj) {
  vector<bool> vis(n, false);
  priority_queue<pair<int,int>, vector<pair<int,int>>, greater<>> pq;
  pq.push({0, 0});
  int cost = 0;
  while (!pq.empty()) {
    auto [w, u] = pq.top(); pq.pop();
    if (vis[u]) continue;
    vis[u] = true; cost += w;
    for (auto [v, wt] : adj[u]) if (!vis[v]) pq.push({wt, v});
  }
  return cost;
}`}},"Kruskal's Algorithm (MST)":{mode:"graph",category:"Greedy & Shortest Path",inputLabel:"Weighted (u - v: w)",defaultInput:["(0 - 1: 4)","(0 - 3: 2)","(1 - 2: 6)","(1 - 3: 5)","(1 - 4: 3)","(2 - 4: 1)","(3 - 4: 7)"],code:{javascript:`// Kruskal's MST using Union-Find from (u - v: w) weighted edges
const edges = [];
const nodeIds = [];
const seen = new Set();
const addId = (id) => { if (!seen.has(id)) { seen.add(id); nodeIds.push(id); } };

for (const item of input) {
  const m = String(item).match(/([A-Za-z0-9_]+)\\s*-\\s*([A-Za-z0-9_]+)\\s*:\\s*(-?\\d+(?:\\.\\d+)?)/);
  if (m) {
    addId(m[1]); addId(m[2]);
    edges.push([m[1], m[2], Number(m[3])]);
  }
}
if (nodeIds.length === 0) throw new Error('Provide weighted edges like (0 - 1: 4)');
edges.sort((a, b) => a[2] - b[2]);

const nodes = nodeIds.map((id, i) => {
  const angle = (i / nodeIds.length) * Math.PI * 2 - Math.PI / 2;
  return { id, x: Math.round(400 + 165 * Math.cos(angle)), y: Math.round(210 + 135 * Math.sin(angle)) };
});
nodes.forEach(n => addNode(n.id, n.id, n.x, n.y, '#4f8ff7'));

const parent = {};
nodeIds.forEach(id => { parent[id] = id; });
const find = (x) => parent[x] === x ? x : (parent[x] = find(parent[x]));
let totalCost = 0;

for (const [u, v, w] of edges) {
  const ru = find(u), rv = find(v);
  setVar('edge', u + '–' + v + ' (w=' + w + ')');
  highlightNode(u);
  highlightNode(v);
  if (ru !== rv) {
    parent[ru] = rv;
    totalCost += w;
    setVar('status', 'Accepted');
    setVar('MST cost', totalCost);
    addEdge(u, v);
    const nu = nodes.find(n => n.id === u);
    const nv = nodes.find(n => n.id === v);
    addNode(u, u, nu.x, nu.y, '#22c55e');
    addNode(v, v, nv.x, nv.y, '#22c55e');
  } else {
    setVar('status', 'Skipped (cycle)');
  }
}`,python:`# Kruskal's Algorithm (MST)
def kruskal(n, edges):
    parent = list(range(n))
    def find(x):
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x
    edges.sort(key=lambda e: e[2])
    cost = 0
    for u, v, w in edges:
        ru, rv = find(u), find(v)
        if ru != rv:
            parent[ru] = rv
            cost += w
    return cost`,java:`// Kruskal's Algorithm (MST)
int find(int[] p, int x) { return p[x] == x ? x : (p[x] = find(p, p[x])); }
int kruskal(int n, int[][] edges) {
  Arrays.sort(edges, Comparator.comparingInt(e -> e[2]));
  int[] p = new int[n];
  for (int i = 0; i < n; i++) p[i] = i;
  int cost = 0;
  for (int[] e : edges) {
    int ru = find(p, e[0]), rv = find(p, e[1]);
    if (ru != rv) { p[ru] = rv; cost += e[2]; }
  }
  return cost;
}`,cpp:`// Kruskal's Algorithm (MST)
int findSet(vector<int>& p, int x) { return p[x] == x ? x : p[x] = findSet(p, p[x]); }
int kruskal(int n, vector<array<int,3>>& edges) {
  sort(edges.begin(), edges.end(), [](auto& a, auto& b){ return a[2] < b[2]; });
  vector<int> p(n); iota(p.begin(), p.end(), 0);
  int cost = 0;
  for (auto& [u, v, w] : edges) {
    int ru = findSet(p, u), rv = findSet(p, v);
    if (ru != rv) { p[ru] = rv; cost += w; }
  }
  return cost;
}`}},"Dijkstra's Shortest Path":{mode:"graph",category:"Greedy & Shortest Path",inputLabel:"Edges (u -> v: w)",defaultInput:["(0 -> 1: 4)","(0 -> 2: 2)","(1 -> 2: 1)","(1 -> 3: 5)","(2 -> 3: 8)","(2 -> 4: 10)","(3 -> 4: 2)","(3 -> 5: 6)","(4 -> 5: 3)"],code:{javascript:`// Dijkstra's Single-Source Shortest Path from (u -> v: w) directed edges
const adj = {};
const nodeIds = [];
const seen = new Set();
const addId = (id) => { if (!seen.has(id)) { seen.add(id); nodeIds.push(id); adj[id] = []; } };

for (const item of input) {
  const m = String(item).match(/([A-Za-z0-9_]+)\\s*->\\s*([A-Za-z0-9_]+)\\s*:\\s*(\\d+(?:\\.\\d+)?)/);
  if (m) {
    addId(m[1]); addId(m[2]);
    adj[m[1]].push([m[2], Number(m[3])]);
  }
}
if (nodeIds.length === 0) throw new Error('Provide edges like (0 -> 1: 4)');

const nodes = nodeIds.map((id, i) => {
  const angle = (i / nodeIds.length) * Math.PI * 2 - Math.PI / 2;
  return { id, x: Math.round(400 + 185 * Math.cos(angle)), y: Math.round(210 + 140 * Math.sin(angle)) };
});
const dist = {};
nodeIds.forEach(id => { dist[id] = Infinity; });
const src = nodeIds[0];
dist[src] = 0;
const vis = new Set();

nodes.forEach(n => addNode(n.id, n.id + ':∞', n.x, n.y, '#4f8ff7'));
const srcNode = nodes[0];
addNode(src, src + ':0', srcNode.x, srcNode.y, '#eab308');
setVar('source', src);

while (vis.size < nodes.length) {
  let u = null;
  for (const n of nodes) {
    if (!vis.has(n.id) && (u === null || dist[n.id] < dist[u])) u = n.id;
  }
  if (u === null || dist[u] === Infinity) break;
  vis.add(u);
  setVar('current', u + ' (dist=' + dist[u] + ')');
  const nu = nodes.find(n => n.id === u);
  highlightNode(u);
  addNode(u, u + ':' + dist[u], nu.x, nu.y, '#22c55e');

  for (const [v, w] of adj[u]) {
    if (dist[u] + w < dist[v]) {
      dist[v] = dist[u] + w;
      setVar('relaxed', v + ' → ' + dist[v]);
      const nv = nodes.find(n => n.id === v);
      addNode(v, v + ':' + dist[v], nv.x, nv.y, '#eab308');
      addEdge(u, v);
    }
  }
}`,python:`# Dijkstra's Shortest Path
import heapq
def dijkstra(n, adj, src):
    dist = [float('inf')] * n
    dist[src] = 0
    pq = [(0, src)]
    while pq:
        d, u = heapq.heappop(pq)
        if d > dist[u]: continue
        for v, w in adj[u]:
            if d + w < dist[v]:
                dist[v] = d + w
                heapq.heappush(pq, (dist[v], v))
    return dist`,java:`// Dijkstra's Shortest Path
int[] dijkstra(int n, List<List<int[]>> adj, int src) {
  int[] dist = new int[n];
  Arrays.fill(dist, Integer.MAX_VALUE);
  dist[src] = 0;
  PriorityQueue<int[]> pq = new PriorityQueue<>(Comparator.comparingInt(a -> a[0]));
  pq.add(new int[]{0, src});
  while (!pq.isEmpty()) {
    int[] cur = pq.poll();
    if (cur[0] > dist[cur[1]]) continue;
    for (int[] e : adj.get(cur[1])) {
      if (cur[0] + e[1] < dist[e[0]]) {
        dist[e[0]] = cur[0] + e[1];
        pq.add(new int[]{dist[e[0]], e[0]});
      }
    }
  }
  return dist;
}`,cpp:`// Dijkstra's Shortest Path
vector<int> dijkstra(int n, const vector<vector<pair<int,int>>>& adj, int src) {
  vector<int> dist(n, INT_MAX);
  priority_queue<pair<int,int>, vector<pair<int,int>>, greater<>> pq;
  dist[src] = 0; pq.push({0, src});
  while (!pq.empty()) {
    auto [d, u] = pq.top(); pq.pop();
    if (d > dist[u]) continue;
    for (auto [v, w] : adj[u]) {
      if (d + w < dist[v]) {
        dist[v] = d + w;
        pq.push({dist[v], v});
      }
    }
  }
  return dist;
}`}},"Floyd-Warshall (All-Pairs)":{mode:"graph",category:"Greedy & Shortest Path",inputLabel:"Edges (u -> v: w)",defaultInput:["(0 -> 1: 5)","(0 -> 3: 10)","(1 -> 2: 3)","(2 -> 3: 1)"],code:{javascript:`// Floyd-Warshall All-Pairs Shortest Paths from (u -> v: w) edges
const nodeIds = [];
const seen = new Set();
const parsed = [];
const addId = (id) => { if (!seen.has(id)) { seen.add(id); nodeIds.push(id); } };

for (const item of input) {
  const m = String(item).match(/([A-Za-z0-9_]+)\\s*->\\s*([A-Za-z0-9_]+)\\s*:\\s*(-?\\d+(?:\\.\\d+)?)/);
  if (m) {
    addId(m[1]); addId(m[2]);
    parsed.push([m[1], m[2], Number(m[3])]);
  }
}
if (nodeIds.length === 0) throw new Error('Provide edges like (0 -> 1: 5)');

const n = nodeIds.length;
const idxOf = Object.fromEntries(nodeIds.map((id, i) => [id, i]));
const INF = 9999;
const dist = Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => (i === j ? 0 : INF)));
for (const [u, v, w] of parsed) dist[idxOf[u]][idxOf[v]] = w;

const nodes = nodeIds.map((id, i) => {
  const angle = (i / n) * Math.PI * 2 - Math.PI / 2;
  return { id, x: Math.round(400 + 160 * Math.cos(angle)), y: Math.round(210 + 130 * Math.sin(angle)) };
});
nodes.forEach(nd => addNode(nd.id, nd.id, nd.x, nd.y, '#4f8ff7'));
for (const [u, v] of parsed) addEdge(u, v);

for (let k = 0; k < n; k++) {
  setVar('intermediate k', nodeIds[k]);
  highlightNode(nodeIds[k]);
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n; j++) {
      if (dist[i][k] + dist[k][j] < dist[i][j]) {
        dist[i][j] = dist[i][k] + dist[k][j];
        setVar('updated', nodeIds[i] + '→' + nodeIds[j] + ' = ' + dist[i][j]);
        addEdge(nodeIds[i], nodeIds[j]);
      }
    }
  }
}
nodes.forEach((nd, i) => {
  const d = dist[0][i] >= INF ? '∞' : dist[0][i];
  addNode(nd.id, nd.id + ':' + d, nd.x, nd.y, '#22c55e');
});`,python:`# Floyd-Warshall All-Pairs Shortest Paths
def floyd_warshall(dist):
    n = len(dist)
    for k in range(n):
        for i in range(n):
            for j in range(n):
                dist[i][j] = min(dist[i][j], dist[i][k] + dist[k][j])
    return dist`,java:`// Floyd-Warshall All-Pairs Shortest Paths
void floydWarshall(int[][] dist, int n) {
  for (int k = 0; k < n; k++)
    for (int i = 0; i < n; i++)
      for (int j = 0; j < n; j++)
        dist[i][j] = Math.min(dist[i][j], dist[i][k] + dist[k][j]);
}`,cpp:`// Floyd-Warshall All-Pairs Shortest Paths
void floydWarshall(vector<vector<int>>& dist, int n) {
  for (int k = 0; k < n; k++)
    for (int i = 0; i < n; i++)
      for (int j = 0; j < n; j++)
        dist[i][j] = min(dist[i][j], dist[i][k] + dist[k][j]);
}`}},"Monotonic Stack (Next Greater)":{mode:"array",category:"Advanced & Transform",defaultInput:[2,1,5,6,2,3,8,4,7],inputLabel:"Sequence",code:{javascript:`// Monotonic Stack: Replace each bar with its Next Greater Element to the right
const n = input.length;
const orig = [...input];
const stack = []; // stores { idx, val } in strictly decreasing order
const result = new Array(n).fill(-1);

for (let i = n - 1; i >= 0; i--) {
  const cur = Number(orig[i]);
  setVar('scanning', cur + ' (idx ' + i + ')');

  while (stack.length > 0) {
    const top = stack[stack.length - 1];
    compare(i, top.idx);
    if (top.val <= cur) {
      setVar('popped', top.val + ' (<= ' + cur + ')');
      stack.pop();
    } else {
      break;
    }
  }

  const nge = stack.length > 0 ? stack[stack.length - 1].val : -1;
  result[i] = nge;
  setVar('next greater', nge === -1 ? 'none (-1)' : nge);

  // Update bar immediately so you see each element replaced by its NGE
  input[i] = nge === -1 ? 0 : nge;
  markSorted(i);

  stack.push({ idx: i, val: cur });
  setVar('stack', '[' + stack.map(s => s.val).join(', ') + ']');
}
setVar('output (NGE)', '[' + result.join(', ') + ']');`,python:`# Monotonic Stack: Next Greater Element
def next_greater(nums):
    res = [-1] * len(nums)
    stack = []
    for i in range(len(nums) - 1, -1, -1):
        while stack and stack[-1] <= nums[i]:
            stack.pop()
        if stack:
            res[i] = stack[-1]
        stack.append(nums[i])
    return res`,java:`// Monotonic Stack: Next Greater Element
int[] nextGreater(int[] nums) {
  int n = nums.length;
  int[] res = new int[n];
  Deque<Integer> st = new ArrayDeque<>();
  for (int i = n - 1; i >= 0; i--) {
    while (!st.isEmpty() && st.peek() <= nums[i]) st.pop();
    res[i] = st.isEmpty() ? -1 : st.peek();
    st.push(nums[i]);
  }
  return res;
}`,cpp:`// Monotonic Stack: Next Greater Element
vector<int> nextGreater(const vector<int>& nums) {
  int n = nums.size();
  vector<int> res(n, -1);
  stack<int> st;
  for (int i = n - 1; i >= 0; i--) {
    while (!st.empty() && st.top() <= nums[i]) st.pop();
    if (!st.empty()) res[i] = st.top();
    st.push(nums[i]);
  }
  return res;
}`}},"Monotonic Queue (Sliding Max)":{mode:"array",category:"Advanced & Transform",defaultInput:[12,3,18,9,25,14,7,30,11,22],inputLabel:"Sequence",code:{javascript:`// Monotonic Deque: Replace each bar with the max of the k-sized window ending at i
const n = input.length;
const orig = [...input];
const k = Math.min(3, n);
setVar('window k', k);
const dq = []; // stores { idx, val } in strictly decreasing order
const result = [];

for (let i = 0; i < n; i++) {
  const cur = Number(orig[i]);
  if (dq.length > 0 && dq[0].idx <= i - k) dq.shift();

  while (dq.length > 0) {
    compare(dq[dq.length - 1].idx, i);
    if (dq[dq.length - 1].val <= cur) dq.pop();
    else break;
  }

  dq.push({ idx: i, val: cur });
  const winMax = dq[0].val;
  result.push(winMax);
  input[i] = winMax;
  markSorted(i);

  const winStart = Math.max(0, i - k + 1);
  setVar('window', '[' + orig.slice(winStart, i + 1).join(', ') + ']');
  setVar('deque', '[' + dq.map(d => d.val).join(', ') + ']');
  setVar('window max', winMax);
}
setVar('output', '[' + result.join(', ') + ']');`,python:`# Monotonic Queue: Sliding Window Maximum
from collections import deque
def max_sliding_window(nums, k):
    dq, res = deque(), []
    for i, x in enumerate(nums):
        if dq and dq[0] <= i - k:
            dq.popleft()
        while dq and nums[dq[-1]] <= x:
            dq.pop()
        dq.append(i)
        if i >= k - 1:
            res.append(nums[dq[0]])
    return res`,java:`// Monotonic Queue: Sliding Window Maximum
int[] maxSlidingWindow(int[] nums, int k) {
  Deque<Integer> dq = new ArrayDeque<>();
  int[] res = new int[nums.length - k + 1];
  for (int i = 0; i < nums.length; i++) {
    if (!dq.isEmpty() && dq.peekFirst() <= i - k) dq.pollFirst();
    while (!dq.isEmpty() && nums[dq.peekLast()] <= nums[i]) dq.pollLast();
    dq.offerLast(i);
    if (i >= k - 1) res[i - k + 1] = nums[dq.peekFirst()];
  }
  return res;
}`,cpp:`// Monotonic Queue: Sliding Window Maximum
vector<int> maxSlidingWindow(const vector<int>& nums, int k) {
  deque<int> dq;
  vector<int> res;
  for (int i = 0; i < (int)nums.size(); i++) {
    if (!dq.empty() && dq.front() <= i - k) dq.pop_front();
    while (!dq.empty() && nums[dq.back()] <= nums[i]) dq.pop_back();
    dq.push_back(i);
    if (i >= k - 1) res.push_back(nums[dq.front()]);
  }
  return res;
}`}},"Two Pointers (Partition)":{mode:"array",category:"Advanced & Transform",code:{javascript:`// Two Pointers: Partition around median value in-place
const n = input.length;
let sum = 0;
for (let i = 0; i < n; i++) sum += Number(input[i]) || 0;
const pivot = sum / n;
setVar('pivot (mean)', pivot.toFixed(1));

let left = 0, right = n - 1;
while (left < right) {
  setVar('left', left);
  setVar('right', right);
  compare(left, right);
  while (left < right && Number(input[left]) <= pivot) {
    left++;
    setVar('left', left);
    compare(left, right);
  }
  while (left < right && Number(input[right]) > pivot) {
    right--;
    setVar('right', right);
    compare(left, right);
  }
  if (left < right) {
    swap(left, right);
    left++;
    right--;
  }
}`,python:`# Two Pointers Technique
def two_pointers_partition(arr, target):
    left, right = 0, len(arr) - 1
    while left < right:
        while left < right and arr[left] <= target:
            left += 1
        while left < right and arr[right] > target:
            right -= 1
        if left < right:
            arr[left], arr[right] = arr[right], arr[left]
            left += 1
            right -= 1`,java:`// Two Pointers Technique
void twoPointers(int[] arr, int target) {
  int left = 0, right = arr.length - 1;
  while (left < right) {
    while (left < right && arr[left] <= target) left++;
    while (left < right && arr[right] > target) right--;
    if (left < right) {
      int tmp = arr[left]; arr[left++] = arr[right]; arr[right--] = tmp;
    }
  }
}`,cpp:`// Two Pointers Technique
void twoPointers(vector<int>& arr, int target) {
  int left = 0, right = (int)arr.size() - 1;
  while (left < right) {
    while (left < right && arr[left] <= target) left++;
    while (left < right && arr[right] > target) right--;
    if (left < right) swap(arr[left++], arr[right--]);
  }
}`}},"Hamiltonian Circuit":{mode:"graph",category:"Backtracking & Approx",inputLabel:"Edges (u - v)",defaultInput:["(0 - 1)","(0 - 3)","(0 - 4)","(1 - 2)","(1 - 4)","(2 - 3)","(3 - 4)"],code:{javascript:`// Hamiltonian Circuit via Backtracking from (u - v) undirected edges
const adj = {};
const nodeIds = [];
const seen = new Set();
const addId = (id) => { if (!seen.has(id)) { seen.add(id); nodeIds.push(id); adj[id] = []; } };

for (const item of input) {
  const m = String(item).match(/([A-Za-z0-9_]+)\\s*-\\s*([A-Za-z0-9_]+)/);
  if (m) {
    addId(m[1]); addId(m[2]);
    if (!adj[m[1]].includes(m[2])) adj[m[1]].push(m[2]);
    if (!adj[m[2]].includes(m[1])) adj[m[2]].push(m[1]);
  }
}
if (nodeIds.length === 0) throw new Error('Provide edges like (0 - 1), (1 - 2)');

const nodes = nodeIds.map((id, i) => {
  const angle = (i / nodeIds.length) * Math.PI * 2 - Math.PI / 2;
  return { id, x: Math.round(400 + 165 * Math.cos(angle)), y: Math.round(210 + 135 * Math.sin(angle)) };
});
nodes.forEach(n => addNode(n.id, n.id, n.x, n.y, '#4f8ff7'));

const start = nodeIds[0];
const path = [start];
const used = new Set([start]);

function backtrack(u) {
  highlightNode(u);
  setVar('path', path.join(' → '));
  if (path.length === nodes.length) {
    if (adj[u].includes(start)) {
      addEdge(u, start);
      setVar('cycle', [...path, start].join(' → '));
      return true;
    }
    return false;
  }
  for (const v of adj[u]) {
    if (!used.has(v)) {
      used.add(v);
      path.push(v);
      addEdge(u, v);
      if (backtrack(v)) return true;
      removeEdge(u + '-' + v);
      path.pop();
      used.delete(v);
    }
  }
  return false;
}

const found = backtrack(start);
if (found) {
  path.forEach(id => {
    const n = nodes.find(x => x.id === id);
    addNode(id, id, n.x, n.y, '#22c55e');
  });
} else {
  setVar('cycle', 'No Hamiltonian circuit');
}`,python:`# Hamiltonian Circuit (Backtracking)
def hamiltonian_cycle(adj, n):
    path = [0]
    used = {0}
    def backtrack(u):
        if len(path) == n:
            return 0 in adj[u]
        for v in adj[u]:
            if v not in used:
                used.add(v)
                path.append(v)
                if backtrack(v): return True
                path.pop()
                used.remove(v)
        return False
    return path if backtrack(0) else []`,java:`// Hamiltonian Circuit (Backtracking)
boolean hamCycle(int[][] g, int[] path, boolean[] vis, int pos, int n) {
  if (pos == n) return g[path[pos - 1]][path[0]] == 1;
  for (int v = 1; v < n; v++) {
    if (!vis[v] && g[path[pos - 1]][v] == 1) {
      vis[v] = true; path[pos] = v;
      if (hamCycle(g, path, vis, pos + 1, n)) return true;
      vis[v] = false;
    }
  }
  return false;
}`,cpp:`// Hamiltonian Circuit (Backtracking)
bool hamCycle(const vector<vector<int>>& g, vector<int>& path, vector<bool>& vis, int pos) {
  int n = g.size();
  if (pos == n) return g[path.back()][path[0]] == 1;
  for (int v = 1; v < n; v++) {
    if (!vis[v] && g[path[pos - 1]][v]) {
      vis[v] = true; path[pos] = v;
      if (hamCycle(g, path, vis, pos + 1)) return true;
      vis[v] = false;
    }
  }
  return false;
}`}},"Subset-Sum (Backtracking)":{mode:"graph",category:"Backtracking & Approx",inputLabel:"target=T, nums...",defaultInput:["target=11",3,5,6,7],code:{javascript:`// Subset-Sum Backtracking State-Space Tree (target=T, s1, s2, ...)
let target = 11;
const set = [];
for (const item of input) {
  const s = String(item).trim();
  const tm = s.match(/^target\\s*=\\s*(-?\\d+(?:\\.\\d+)?)$/i);
  if (tm) target = Number(tm[1]);
  else if (!isNaN(Number(s)) && s !== '') set.push(Number(s));
}
if (set.length === 0) throw new Error('Provide target=11, 3, 5, 6, 7');

let nodeSeq = 0;
let matches = 0;
setVar('set', '{' + set.join(', ') + '}');
setVar('target', target);

function explore(idx, sum, parentId, x, y, spread) {
  const id = 'S' + (nodeSeq++);
  const color = sum === target ? '#22c55e' : (sum > target ? '#ef4444' : '#4f8ff7');
  addNode(id, sum, x, y, color);
  if (parentId) addEdge(parentId, id);
  setVar('current sum', sum);
  if (sum === target) setVar('matches', ++matches);
  highlightNode(id);

  if (sum >= target || idx >= set.length) return;
  explore(idx + 1, sum + set[idx], id, x - spread, y + 75, spread * 0.52);
  explore(idx + 1, sum, id, x + spread, y + 75, spread * 0.52);
}

explore(0, 0, null, 400, 50, 170);`,python:`# Subset-Sum Problem (Backtracking)
def subset_sum(nums, target):
    res = []
    def dfs(i, curr, total):
        if total == target:
            res.append(curr[:])
            return
        if i >= len(nums) or total > target:
            return
        dfs(i + 1, curr + [nums[i]], total + nums[i])
        dfs(i + 1, curr, total)
    dfs(0, [], 0)
    return res`,java:`// Subset-Sum Problem (Backtracking)
boolean subsetSum(int[] nums, int i, int target) {
  if (target == 0) return true;
  if (i >= nums.length || target < 0) return false;
  return subsetSum(nums, i + 1, target - nums[i]) || subsetSum(nums, i + 1, target);
}`,cpp:`// Subset-Sum Problem (Backtracking)
bool subsetSum(const vector<int>& nums, int i, int target) {
  if (target == 0) return true;
  if (i >= (int)nums.size() || target < 0) return false;
  return subsetSum(nums, i + 1, target - nums[i]) || subsetSum(nums, i + 1, target);
}`}},"Vertex-Cover (2-Approx)":{mode:"graph",category:"Backtracking & Approx",inputLabel:"Edges (u - v)",defaultInput:["(A - B)","(B - C)","(A - D)","(B - E)","(D - E)"],code:{javascript:`// 2-Approximation Algorithm for Minimum Vertex Cover from (u - v) edges
const edges = [];
const nodeIds = [];
const seen = new Set();
const addId = (id) => { if (!seen.has(id)) { seen.add(id); nodeIds.push(id); } };

for (const item of input) {
  const m = String(item).match(/([A-Za-z0-9_]+)\\s*-\\s*([A-Za-z0-9_]+)/);
  if (m) {
    addId(m[1]); addId(m[2]);
    edges.push([m[1], m[2]]);
  }
}
if (nodeIds.length === 0) throw new Error('Provide edges like (A - B), (B - C)');

const nodes = nodeIds.map((id, i) => {
  const angle = (i / nodeIds.length) * Math.PI * 2 - Math.PI / 2;
  return { id, x: Math.round(400 + 165 * Math.cos(angle)), y: Math.round(210 + 135 * Math.sin(angle)) };
});
nodes.forEach(n => addNode(n.id, n.id, n.x, n.y, '#4f8ff7'));
edges.forEach(([u, v]) => addEdge(u, v));

const cover = new Set();
for (const [u, v] of edges) {
  if (!cover.has(u) && !cover.has(v)) {
    cover.add(u);
    cover.add(v);
    setVar('picked edge', u + '–' + v);
    setVar('cover', Array.from(cover).join(', '));
    const nu = nodes.find(n => n.id === u);
    const nv = nodes.find(n => n.id === v);
    highlightNode(u);
    highlightNode(v);
    addNode(u, u, nu.x, nu.y, '#22c55e');
    addNode(v, v, nv.x, nv.y, '#22c55e');
  }
}`,python:`# 2-Approximation for Vertex Cover
def approx_vertex_cover(edges):
    cover = set()
    for u, v in edges:
        if u not in cover and v not in cover:
            cover.add(u)
            cover.add(v)
    return cover`,java:`// 2-Approximation for Vertex Cover
Set<Integer> approxVertexCover(int[][] edges) {
  Set<Integer> cover = new HashSet<>();
  for (int[] e : edges) {
    if (!cover.contains(e[0]) && !cover.contains(e[1])) {
      cover.add(e[0]); cover.add(e[1]);
    }
  }
  return cover;
}`,cpp:`// 2-Approximation for Vertex Cover
unordered_set<int> approxVertexCover(const vector<pair<int,int>>& edges) {
  unordered_set<int> cover;
  for (auto [u, v] : edges) {
    if (!cover.count(u) && !cover.count(v)) {
      cover.insert(u); cover.insert(v);
    }
  }
  return cover;
}`}},"TSP (Branch & Bound)":{mode:"graph",category:"Backtracking & Approx",inputLabel:"Edges (u - v: w)",defaultInput:["(0 - 1: 10)","(0 - 2: 15)","(0 - 3: 20)","(1 - 2: 35)","(1 - 3: 25)","(2 - 3: 30)"],code:{javascript:`// Traveling Salesman Problem (Branch & Bound) from (u - v: w) edges
const nodeIds = [];
const seen = new Set();
const parsed = [];
const addId = (id) => { if (!seen.has(id)) { seen.add(id); nodeIds.push(id); } };

for (const item of input) {
  const m = String(item).match(/([A-Za-z0-9_]+)\\s*-\\s*([A-Za-z0-9_]+)\\s*:\\s*(\\d+(?:\\.\\d+)?)/);
  if (m) {
    addId(m[1]); addId(m[2]);
    parsed.push([m[1], m[2], Number(m[3])]);
  }
}
if (nodeIds.length < 3) throw new Error('Provide at least 3 nodes with edges (u - v: w)');

const n = nodeIds.length;
const idxOf = Object.fromEntries(nodeIds.map((id, i) => [id, i]));
const cost = Array.from({ length: n }, () => Array(n).fill(Infinity));
for (let i = 0; i < n; i++) cost[i][i] = 0;
for (const [u, v, w] of parsed) {
  cost[idxOf[u]][idxOf[v]] = w;
  cost[idxOf[v]][idxOf[u]] = w;
}

const nodes = nodeIds.map((id, i) => {
  const angle = (i / n) * Math.PI * 2 - Math.PI / 2;
  return { id, x: Math.round(400 + 165 * Math.cos(angle)), y: Math.round(210 + 135 * Math.sin(angle)) };
});
nodes.forEach(nd => addNode(nd.id, nd.id, nd.x, nd.y, '#4f8ff7'));

let bestCost = Infinity;
let bestPath = [];
const used = Array(n).fill(false);
used[0] = true;
const currPath = [0];

function bnb(u, currCost) {
  if (currCost >= bestCost) return;
  setVar('exploring', currPath.map(i => nodeIds[i]).join(' → '));
  highlightNode(nodeIds[u]);
  if (currPath.length === n) {
    if (cost[u][0] < Infinity) {
      const total = currCost + cost[u][0];
      if (total < bestCost) {
        bestCost = total;
        bestPath = [...currPath, 0];
        setVar('best cost', bestCost);
        setVar('best tour', bestPath.map(i => nodeIds[i]).join(' → '));
      }
    }
    return;
  }
  for (let v = 0; v < n; v++) {
    if (!used[v] && cost[u][v] < Infinity) {
      used[v] = true;
      currPath.push(v);
      bnb(v, currCost + cost[u][v]);
      currPath.pop();
      used[v] = false;
    }
  }
}

bnb(0, 0);
for (let i = 0; i < bestPath.length - 1; i++) {
  addEdge(nodeIds[bestPath[i]], nodeIds[bestPath[i + 1]]);
}
nodes.forEach(nd => addNode(nd.id, nd.id, nd.x, nd.y, '#22c55e'));`,python:`# Traveling Salesman Problem (Branch & Bound)
def tsp_bnb(cost):
    n = len(cost)
    best = [float('inf')]
    used = [False] * n
    used[0] = True
    def dfs(u, count, curr):
        if curr >= best[0]: return
        if count == n:
            best[0] = min(best[0], curr + cost[u][0])
            return
        for v in range(n):
            if not used[v]:
                used[v] = True
                dfs(v, count + 1, curr + cost[u][v])
                used[v] = False
    dfs(0, 1, 0)
    return best[0]`,java:`// Traveling Salesman Problem (Branch & Bound)
int best = Integer.MAX_VALUE;
void tspBnB(int[][] cost, boolean[] used, int u, int cnt, int curr) {
  if (curr >= best) return;
  if (cnt == cost.length) { best = Math.min(best, curr + cost[u][0]); return; }
  for (int v = 0; v < cost.length; v++) {
    if (!used[v]) {
      used[v] = true;
      tspBnB(cost, used, v, cnt + 1, curr + cost[u][v]);
      used[v] = false;
    }
  }
}`,cpp:`// Traveling Salesman Problem (Branch & Bound)
void tspBnB(const vector<vector<int>>& cost, vector<bool>& used, int u, int cnt, int curr, int& best) {
  if (curr >= best) return;
  if (cnt == (int)cost.size()) { best = min(best, curr + cost[u][0]); return; }
  for (int v = 0; v < (int)cost.size(); v++) {
    if (!used[v]) {
      used[v] = true;
      tspBnB(cost, used, v, cnt + 1, curr + cost[u][v], best);
      used[v] = false;
    }
  }
}`}}},vi={"Bubble Sort":{mode:"array",code:{javascript:`// Repeatedly swap telling adjacent elements
const n = input.length;

for (let i = 0; i < n; i++) {
  for (let j = 0; j < n - i - 1; j++) {
    compare(j, j + 1);
    if (input[j] > input[j + 1]) {
      swap(j, j + 1);
    }
  }
}`,python:`# Repeatedly swap adjacent elements
n = len(input)

for i in range(n):
    for j in range(n - i - 1):
        compare(j, j + 1)
        if input[j] > input[j + 1]:
            swap(j, j + 1)`,java:`// Repeatedly swap adjacent elements
int n = input.length;

for (int i = 0; i < n; i++) {
  for (int j = 0; j < n - i - 1; j++) {
    compare(j, j + 1);
    if (input[j] > input[j + 1]) {
      swap(j, j + 1);
    }
  }
}`,cpp:`// Repeatedly swap adjacent elements
int n = input.size();

for (int i = 0; i < n; i++) {
  for (int j = 0; j < n - i - 1; j++) {
    compare(j, j + 1);
    if (input[j] > input[j + 1]) {
      swap(j, j + 1);
    }
  }
}`}},"Selection Sort":{mode:"array",code:{javascript:`// Select minimum from unsorted part and swap to front
const n = input.length;

for (let i = 0; i < n; i++) {
  let minIdx = i;

  for (let j = i + 1; j < n; j++) {
    compare(minIdx, j);
    if (input[j] < input[minIdx]) minIdx = j;
  }

  if (minIdx !== i) swap(i, minIdx);
}`,python:`# Select minimum from unsorted part and swap to front
n = len(input)

for i in range(n):
    min_idx = i
    for j in range(i + 1, n):
        compare(min_idx, j)
        if input[j] < input[min_idx]:
            min_idx = j
    if min_idx != i:
        swap(i, min_idx)`,java:`// Select minimum from unsorted part and swap to front
int n = input.length;

for (int i = 0; i < n; i++) {
  int minIdx = i;

  for (int j = i + 1; j < n; j++) {
    compare(minIdx, j);
    if (input[j] < input[minIdx]) minIdx = j;
  }

  if (minIdx != i) swap(i, minIdx);
}`,cpp:`// Select minimum from unsorted part and swap to front
int n = input.size();

for (int i = 0; i < n; i++) {
  int minIdx = i;

  for (int j = i + 1; j < n; j++) {
    compare(minIdx, j);
    if (input[j] < input[minIdx]) minIdx = j;
  }

  if (minIdx != i) swap(i, minIdx);
}`}},"Insertion Sort":{mode:"array",code:{javascript:`// Insert each element into its correct position in sorted prefix
const n = input.length;

for (let i = 1; i < n; i++) {
  let j = i;

  while (j > 0) {
    compare(j - 1, j);
    if (input[j - 1] > input[j]) {
      swap(j - 1, j);
      j--;
    } else break;
  }
}`,python:`# Insert each element into its correct position in sorted prefix
n = len(input)

for i in range(1, n):
    j = i
    while j > 0:
        compare(j - 1, j)
        if input[j - 1] > input[j]:
            swap(j - 1, j)
            j -= 1
        else:
            break`,java:`// Insert each element into its correct position in sorted prefix
int n = input.length;

for (int i = 1; i < n; i++) {
  int j = i;
  while (j > 0) {
    compare(j - 1, j);
    if (input[j - 1] > input[j]) {
      swap(j - 1, j);
      j--;
    } else break;
  }
}`,cpp:`// Insert each element into its correct position in sorted prefix
int n = input.size();

for (int i = 1; i < n; i++) {
  int j = i;
  while (j > 0) {
    compare(j - 1, j);
    if (input[j - 1] > input[j]) {
      swap(j - 1, j);
      j--;
    } else break;
  }
}`}},"Shell Sort":{mode:"array",code:{javascript:`// Insertion sort with decreasing gaps
const n = input.length;

for (let gap = Math.floor(n / 2); gap > 0; gap = Math.floor(gap / 2)) {
  for (let i = gap; i < n; i++) {
    let j = i;

    while (j >= gap) {
      compare(j - gap, j);
      if (input[j - gap] > input[j]) {
        swap(j - gap, j);
        j -= gap;
      } else break;
    }
  }
}`,python:`# Insertion sort with decreasing gaps
n = len(input)
gap = n // 2

while gap > 0:
    for i in range(gap, n):
        j = i
        while j >= gap:
            compare(j - gap, j)
            if input[j - gap] > input[j]:
                swap(j - gap, j)
                j -= gap
            else:
                break
    gap //= 2`,java:`// Insertion sort with decreasing gaps
int n = input.length;

for (int gap = n / 2; gap > 0; gap /= 2) {
  for (int i = gap; i < n; i++) {
    int j = i;
    while (j >= gap) {
      compare(j - gap, j);
      if (input[j - gap] > input[j]) {
        swap(j - gap, j);
        j -= gap;
      } else break;
    }
  }
}`,cpp:`// Insertion sort with decreasing gaps
int n = input.size();

for (int gap = n / 2; gap > 0; gap /= 2) {
  for (int i = gap; i < n; i++) {
    int j = i;
    while (j >= gap) {
      compare(j - gap, j);
      if (input[j - gap] > input[j]) {
        swap(j - gap, j);
        j -= gap;
      } else break;
    }
  }
}`}},"Quick Sort":{mode:"array",code:{javascript:`// Divide array using pivot and sort partitions
function quickSort(l, r) {
  if (l >= r) return;

  let i = l, j = r;
  const pivotIndex = Math.floor((l + r) / 2);
  const pivot = input[pivotIndex];

  while (i <= j) {
    while (input[i] < pivot) { compare(i, pivotIndex); i++; }
    while (input[j] > pivot) { compare(j, pivotIndex); j--; }
    if (i <= j) {
      swap(i, j);
      i++; j--;
    }
  }

  quickSort(l, j);
  quickSort(i, r);
}

quickSort(0, input.length - 1);`,python:`# Divide array using pivot and sort partitions
def quick_sort(l, r):
    if l >= r:
        return

    i, j = l, r
    pivot_index = (l + r) // 2
    pivot = input[pivot_index]

    while i <= j:
        while input[i] < pivot:
            compare(i, pivot_index); i += 1
        while input[j] > pivot:
            compare(j, pivot_index); j -= 1
        if i <= j:
            swap(i, j)
            i += 1; j -= 1

    quick_sort(l, j)
    quick_sort(i, r)

quick_sort(0, len(input) - 1)`,java:`// Divide array using pivot and sort partitions
void quickSort(int l, int r) {
  if (l >= r) return;

  int i = l, j = r;
  int pivotIndex = (l + r) / 2;
  int pivot = input[pivotIndex];

  while (i <= j) {
    while (input[i] < pivot) { compare(i, pivotIndex); i++; }
    while (input[j] > pivot) { compare(j, pivotIndex); j--; }
    if (i <= j) {
      swap(i, j);
      i++; j--;
    }
  }

  quickSort(l, j);
  quickSort(i, r);
}

quickSort(0, input.length - 1);`,cpp:`// Divide array using pivot and sort partitions
function<void(int,int)> quickSort = [&](int l, int r) {
  if (l >= r) return;

  int i = l, j = r;
  int pivotIndex = (l + r) / 2;
  int pivot = input[pivotIndex];

  while (i <= j) {
    while (input[i] < pivot) { compare(i, pivotIndex); i++; }
    while (input[j] > pivot) { compare(j, pivotIndex); j--; }
    if (i <= j) {
      swap(i, j);
      i++; j--;
    }
  }

  quickSort(l, j);
  quickSort(i, r);
};

quickSort(0, input.size() - 1);`}},"Merge Sort":{mode:"array",code:{javascript:`// Recursively divide and merge sorted halves
function mergeSort(l, r) {
  if (l >= r) return;

  const m = Math.floor((l + r) / 2);
  mergeSort(l, m);
  mergeSort(m + 1, r);

  let i = l, j = m + 1;
  const temp = [];

  while (i <= m && j <= r) {
    compare(i, j);
    if (input[i] <= input[j]) temp.push(input[i++]);
    else temp.push(input[j++]);
  }

  while (i <= m) temp.push(input[i++]);
  while (j <= r) temp.push(input[j++]);

  for (let k = 0; k < temp.length; k++) input[l + k] = temp[k];
}

mergeSort(0, input.length - 1);`,python:`# Recursively divide and merge sorted halves
def merge_sort(l, r):
    if l >= r:
        return

    m = (l + r) // 2
    merge_sort(l, m)
    merge_sort(m + 1, r)

    i, j = l, m + 1
    temp = []

    while i <= m and j <= r:
        compare(i, j)
        if input[i] <= input[j]:
            temp.append(input[i]); i += 1
        else:
            temp.append(input[j]); j += 1

    while i <= m:
        temp.append(input[i]); i += 1
    while j <= r:
        temp.append(input[j]); j += 1

    for k in range(len(temp)):
        input[l + k] = temp[k]

merge_sort(0, len(input) - 1)`,java:`// Recursively divide and merge sorted halves
void mergeSort(int l, int r) {
  if (l >= r) return;

  int m = (l + r) / 2;
  mergeSort(l, m);
  mergeSort(m + 1, r);

  int i = l, j = m + 1, k = 0;
  int[] temp = new int[r - l + 1];

  while (i <= m && j <= r) {
    compare(i, j);
    if (input[i] <= input[j]) temp[k++] = input[i++];
    else temp[k++] = input[j++];
  }

  while (i <= m) temp[k++] = input[i++];
  while (j <= r) temp[k++] = input[j++];

  for (int t = 0; t < temp.length; t++) input[l + t] = temp[t];
}

mergeSort(0, input.length - 1);`,cpp:`// Recursively divide and merge sorted halves
function<void(int,int)> mergeSort = [&](int l, int r) {
  if (l >= r) return;

  int m = (l + r) / 2;
  mergeSort(l, m);
  mergeSort(m + 1, r);

  int i = l, j = m + 1;
  vector<int> temp;

  while (i <= m && j <= r) {
    compare(i, j);
    if (input[i] <= input[j]) temp.push_back(input[i++]);
    else temp.push_back(input[j++]);
  }

  while (i <= m) temp.push_back(input[i++]);
  while (j <= r) temp.push_back(input[j++]);

  for (int t = 0; t < temp.size(); t++) input[l + t] = temp[t];
};

mergeSort(0, input.size() - 1);`}},"Counting Sort":{mode:"array",defaultInput:[4,2,2,8,3,3,1,5,4,2,7,1],inputLabel:"Integers",code:{javascript:`// Count frequency of each value and rebuild array
let maxVal = input[0];
for (let i = 1; i < input.length; i++) {
  compare(0, i); // Track progress
  if (input[i] > maxVal) maxVal = input[i];
}
setVar('max value', maxVal);

const count = Array(maxVal + 1).fill(0);

for (let i = 0; i < input.length; i++) {
  compare(i, i); // Track counting
  count[input[i]]++;
  setVar('counting', input[i] + ' (freq=' + count[input[i]] + ')');
}

let idx = 0;
for (let v = 0; v < count.length; v++) {
  while (count[v]-- > 0) {
    compare(idx, idx); // Track rebuilding
    setVar('placing', v + ' at index ' + idx);
    input[idx++] = v;
  }
}`,python:`# Count frequency of each value and rebuild array
max_val = max(input)
count = [0] * (max_val + 1)

for x in input:
    count[x] += 1

idx = 0
for v in range(len(count)):
    while count[v] > 0:
        input[idx] = v
        idx += 1
        count[v] -= 1`,java:`// Count frequency of each value and rebuild array
int maxVal = 0;
for (int x : input) maxVal = Math.max(maxVal, x);

int[] count = new int[maxVal + 1];
for (int x : input) count[x]++;

int idx = 0;
for (int v = 0; v < count.length; v++) {
  while (count[v]-- > 0) {
    input[idx++] = v;
  }
}`,cpp:`// Count frequency of each value and rebuild array
int maxVal = *max_element(input.begin(), input.end());
vector<int> count(maxVal + 1, 0);

for (int x : input) count[x]++;

int idx = 0;
for (int v = 0; v < count.size(); v++) {
  while (count[v]-- > 0) {
    input[idx++] = v;
  }
}`}},"Radix Sort":{mode:"array",defaultInput:[170,45,75,90,802,24,2,66],inputLabel:"Numbers",code:{javascript:`// LSD Radix sort using counting sort per digit
let maxVal = input[0];
for (let i = 1; i < input.length; i++) {
  compare(0, i); // Track finding max
  if (input[i] > maxVal) maxVal = input[i];
}

for (let exp = 1; Math.floor(maxVal / exp) > 0; exp *= 10) {
  setVar('digit place', exp + 's');
  const output = Array(input.length).fill(0);
  const count = Array(10).fill(0);
  const buckets = Array.from({ length: 10 }, () => []);

  for (let i = 0; i < input.length; i++) {
    compare(i, i); // Track counting
    const d = Math.floor(input[i] / exp) % 10;
    count[d]++;
    buckets[d].push(input[i]);
    setVar('item → bucket', input[i] + ' → B' + d);
    setVar('B' + d, '[' + buckets[d].join(', ') + ']');
  }
  
  for (let i = 1; i < 10; i++) count[i] += count[i - 1];

  for (let i = input.length - 1; i >= 0; i--) {
    const d = Math.floor(input[i] / exp) % 10;
    output[--count[d]] = input[i];
  }

  for (let i = 0; i < input.length; i++) {
    compare(i, i); // Track copying back
    input[i] = output[i];
  }
}`,python:`# LSD Radix sort using counting sort per digit
max_val = max(input)
exp = 1

while max_val // exp > 0:
    output = [0] * len(input)
    count = [0] * 10

    for x in input:
        count[(x // exp) % 10] += 1
    for i in range(1, 10):
        count[i] += count[i - 1]

    for i in range(len(input) - 1, -1, -1):
        d = (input[i] // exp) % 10
        count[d] -= 1
        output[count[d]] = input[i]

    input[:] = output
    exp *= 10`,java:`// LSD Radix sort using counting sort per digit
int maxVal = 0;
for (int x : input) maxVal = Math.max(maxVal, x);

for (int exp = 1; maxVal / exp > 0; exp *= 10) {
  int[] output = new int[input.length];
  int[] count = new int[10];

  for (int x : input) count[(x / exp) % 10]++;
  for (int i = 1; i < 10; i++) count[i] += count[i - 1];

  for (int i = input.length - 1; i >= 0; i--) {
    int d = (input[i] / exp) % 10;
    output[--count[d]] = input[i];
  }

  System.arraycopy(output, 0, input, 0, input.length);
}`,cpp:`// LSD Radix sort using counting sort per digit
int maxVal = *max_element(input.begin(), input.end());

for (int exp = 1; maxVal / exp > 0; exp *= 10) {
  vector<int> output(input.size());
  int count[10] = {0};

  for (int x : input) count[(x / exp) % 10]++;
  for (int i = 1; i < 10; i++) count[i] += count[i - 1];

  for (int i = input.size() - 1; i >= 0; i--) {
    int d = (input[i] / exp) % 10;
    output[--count[d]] = input[i];
  }

  input = output;
}`}},"Bucket Sort":{mode:"array",defaultInput:[29,25,3,49,9,37,21,43,12,18],inputLabel:"Numbers",code:{javascript:`// Distribute into buckets, sort each, then merge
const n = input.length;

// Find min and max for normalization
let minVal = input[0], maxVal = input[0];
for (let i = 1; i < input.length; i++) {
  compare(0, i);
  if (input[i] < minVal) minVal = input[i];
  if (input[i] > maxVal) maxVal = input[i];
}
setVar('range', '[' + minVal + ', ' + maxVal + ']');

const range = maxVal - minVal || 1;
const buckets = Array.from({ length: n }, () => []);

for (let i = 0; i < input.length; i++) {
  compare(i, i); // Track distribution
  const normalized = (input[i] - minVal) / range;
  const idx = Math.min(Math.floor(n * normalized), n - 1);
  buckets[idx].push(input[i]);
  setVar('placed', input[i] + ' → B' + idx);
  setVar('B' + idx, '[' + buckets[idx].join(', ') + ']');
}

for (let i = 0; i < buckets.length; i++) {
  buckets[i].sort((a, b) => a - b);
  if (buckets[i].length > 0) {
    setVar('B' + i, '[' + buckets[i].join(', ') + ']');
  }
}

let k = 0;
for (let i = 0; i < buckets.length; i++) {
  if (buckets[i].length > 0) setVar('merging', 'B' + i);
  for (let j = 0; j < buckets[i].length; j++) {
    compare(k, k); // Track merging
    input[k++] = buckets[i][j];
  }
}`,python:`# Distribute into buckets, sort each, then merge (for [0,1) floats)
n = len(input)
buckets = [[] for _ in range(n)]

for x in input:
    idx = int(n * x)
    buckets[idx].append(x)

for b in buckets:
    b.sort()

k = 0
for b in buckets:
    for x in b:
        input[k] = x
        k += 1`,java:`// Distribute into buckets, sort each, then merge (for [0,1) floats)
int n = input.length;
ArrayList<Double>[] buckets = new ArrayList[n];

for (int i = 0; i < n; i++) buckets[i] = new ArrayList<>();

for (double x : input) {
  int idx = (int)(n * x);
  buckets[idx].add(x);
}

for (int i = 0; i < n; i++) Collections.sort(buckets[i]);

int k = 0;
for (int i = 0; i < n; i++) {
  for (double x : buckets[i]) input[k++] = x;
}`,cpp:`// Distribute into buckets, sort each, then merge (for [0,1) floats)
int n = input.size();
vector<vector<double>> buckets(n);

for (double x : input) {
  int idx = int(n * x);
  buckets[idx].push_back(x);
}

for (auto &b : buckets) sort(b.begin(), b.end());

int k = 0;
for (auto &b : buckets) {
  for (double x : b) input[k++] = x;
}`}},"Binary Insertion Sort":{mode:"array",code:{javascript:`// Use binary search to find insertion position
function findPos(x, l, r) {
  while (l < r) {
    const m = Math.floor((l + r) / 2);
    compare(m, m);
    if (input[m] <= x) l = m + 1;
    else r = m;
  }
  return l;
}

for (let i = 1; i < input.length; i++) {
  const x = input[i];
  const pos = findPos(x, 0, i);
  let j = i;

  while (j > pos) {
    input[j] = input[j - 1];
    j--;
  }
  input[pos] = x;
}`,python:`# Use binary search to find insertion position
def find_pos(x, l, r):
    while l < r:
        m = (l + r) // 2
        compare(m, m)
        if input[m] <= x:
            l = m + 1
        else:
            r = m
    return l

for i in range(1, len(input)):
    x = input[i]
    pos = find_pos(x, 0, i)
    j = i

    while j > pos:
        input[j] = input[j - 1]
        j -= 1
    input[pos] = x`,java:`// Use binary search to find insertion position
int findPos(int x, int l, int r) {
  while (l < r) {
    int m = (l + r) / 2;
    compare(m, m);
    if (input[m] <= x) l = m + 1;
    else r = m;
  }
  return l;
}

for (int i = 1; i < input.length; i++) {
  int x = input[i];
  int pos = findPos(x, 0, i);
  int j = i;

  while (j > pos) {
    input[j] = input[j - 1];
    j--;
  }
  input[pos] = x;
}`,cpp:`// Use binary search to find insertion position
auto findPos = [&](int x, int l, int r) {
  while (l < r) {
    int m = (l + r) / 2;
    compare(m, m);
    if (input[m] <= x) l = m + 1;
    else r = m;
  }
  return l;
};

for (int i = 1; i < input.size(); i++) {
  int x = input[i];
  int pos = findPos(x, 0, i);
  int j = i;

  while (j > pos) {
    input[j] = input[j - 1];
    j--;
  }
  input[pos] = x;
}`}},"Tim Sort":{mode:"array",code:{javascript:`// Tim Sort implementation (simplified)

const RUN = 32;
const n = input.length;

// Insertion sort for small runs
function insertionSort(left, right) {
  for (let i = left + 1; i <= right; i++) {
    let j = i;
    while (j > left) {
      compare(j - 1, j);
      if (input[j - 1] > input[j]) {
        swap(j - 1, j);
        j--;
      } else break;
    }
  }
}

// Merge two sorted subarrays
function merge(l, m, r) {
  const left = input.slice(l, m + 1);
  const right = input.slice(m + 1, r + 1);

  let i = 0, j = 0, k = l;

  while (i < left.length && j < right.length) {
    compare(l + i, m + 1 + j);
    if (left[i] <= right[j]) input[k++] = left[i++];
    else input[k++] = right[j++];
  }

  while (i < left.length) input[k++] = left[i++];
  while (j < right.length) input[k++] = right[j++];
}

// Sort small runs using insertion sort
for (let i = 0; i < n; i += RUN) {
  insertionSort(i, Math.min(i + RUN - 1, n - 1));
}

// Merge runs
for (let size = RUN; size < n; size *= 2) {
  for (let left = 0; left < n; left += 2 * size) {
    const mid = left + size - 1;
    const right = Math.min(left + 2 * size - 1, n - 1);
    if (mid < right) merge(left, mid, right);
  }
}`,python:`# Tim Sort implementation (simplified)

RUN = 32
n = len(input)

def insertion_sort(left, right):
    for i in range(left + 1, right + 1):
        j = i
        while j > left:
            compare(j - 1, j)
            if input[j - 1] > input[j]:
                swap(j - 1, j)
                j -= 1
            else:
                break

def merge(l, m, r):
    left = input[l:m+1]
    right = input[m+1:r+1]

    i = j = 0
    k = l

    while i < len(left) and j < len(right):
        compare(l + i, m + 1 + j)
        if left[i] <= right[j]:
            input[k] = left[i]; i += 1
        else:
            input[k] = right[j]; j += 1
        k += 1

    while i < len(left):
        input[k] = left[i]; i += 1; k += 1
    while j < len(right):
        input[k] = right[j]; j += 1; k += 1

for i in range(0, n, RUN):
    insertion_sort(i, min(i + RUN - 1, n - 1))

size = RUN
while size < n:
    for left in range(0, n, 2 * size):
        mid = left + size - 1
        right = min(left + 2 * size - 1, n - 1)
        if mid < right:
            merge(left, mid, right)
    size *= 2`,java:`// Tim Sort implementation (simplified)

int RUN = 32;
int n = input.length;

void insertionSort(int left, int right) {
  for (int i = left + 1; i <= right; i++) {
    int j = i;
    while (j > left) {
      compare(j - 1, j);
      if (input[j - 1] > input[j]) {
        swap(j - 1, j);
        j--;
      } else break;
    }
  }
}

void merge(int l, int m, int r) {
  int n1 = m - l + 1;
  int n2 = r - m;

  int[] L = new int[n1];
  int[] R = new int[n2];

  for (int i = 0; i < n1; i++) L[i] = input[l + i];
  for (int j = 0; j < n2; j++) R[j] = input[m + 1 + j];

  int i = 0, j = 0, k = l;

  while (i < n1 && j < n2) {
    compare(l + i, m + 1 + j);
    if (L[i] <= R[j]) input[k++] = L[i++];
    else input[k++] = R[j++];
  }

  while (i < n1) input[k++] = L[i++];
  while (j < n2) input[k++] = R[j++];
}

for (int i = 0; i < n; i += RUN)
  insertionSort(i, Math.min(i + RUN - 1, n - 1));

for (int size = RUN; size < n; size *= 2) {
  for (int left = 0; left < n; left += 2 * size) {
    int mid = left + size - 1;
    int right = Math.min(left + 2 * size - 1, n - 1);
    if (mid < right) merge(left, mid, right);
  }
}`,cpp:`// Tim Sort implementation (simplified)

int RUN = 32;
int n = input.size();

auto insertionSort = [&](int left, int right) {
  for (int i = left + 1; i <= right; i++) {
    int j = i;
    while (j > left) {
      compare(j - 1, j);
      if (input[j - 1] > input[j]) {
        swap(j - 1, j);
        j--;
      } else break;
    }
  }
};

auto merge = [&](int l, int m, int r) {
  vector<int> L(input.begin() + l, input.begin() + m + 1);
  vector<int> R(input.begin() + m + 1, input.begin() + r + 1);

  int i = 0, j = 0, k = l;

  while (i < L.size() && j < R.size()) {
    compare(l + i, m + 1 + j);
    if (L[i] <= R[j]) input[k++] = L[i++];
    else input[k++] = R[j++];
  }

  while (i < L.size()) input[k++] = L[i++];
  while (j < R.size()) input[k++] = R[j++];
};

for (int i = 0; i < n; i += RUN)
  insertionSort(i, min(i + RUN - 1, n - 1));

for (int size = RUN; size < n; size *= 2) {
  for (int left = 0; left < n; left += 2 * size) {
    int mid = left + size - 1;
    int right = min(left + 2 * size - 1, n - 1);
    if (mid < right) merge(left, mid, right);
  }
}`}},"Heap Sort":{mode:"graph",code:{javascript:`// Build max heap and extract elements
// Graph Visualization Setup
function getPos(i) {
  const d = Math.floor(Math.log2(i+1));
  const off = i - (Math.pow(2, d) - 1);
  const x = 800 * (2*off + 1) / Math.pow(2, d+1);
  const y = 50 + d*60;
  return {x, y};
}

function updateNode(i) {
  const pos = getPos(i);
  addNode(i, input[i], pos.x, pos.y);
}

// Initialize Graph
for (let i = 0; i < input.length; i++) {
  updateNode(i);
  if (i > 0) addEdge(Math.floor((i-1)/2), i);
}

function visualSwap(i, j) {
  swap(i, j); // Array swap
  // Update graph values
  updateNode(i);
  updateNode(j);
  highlightNode(i); highlightNode(j);
}

const n = input.length;

function heapify(i, size) {
  while (true) {
    let largest = i;
    const l = 2 * i + 1;
    const r = 2 * i + 2;

    if (l < size) {
      compare(l, largest);
      if (input[l] > input[largest]) largest = l;
    }
    if (r < size) {
      compare(r, largest);
      if (input[r] > input[largest]) largest = r;
    }

    if (largest === i) break;
    visualSwap(i, largest);
    i = largest;
  }
}

for (let i = Math.floor(n / 2) - 1; i >= 0; i--) heapify(i, n);

for (let i = n - 1; i > 0; i--) {
  visualSwap(0, i);
  // Mark as sorted?
  highlightNode(i); 
  heapify(0, i);
}`,python:`# Build max heap and extract elements
n = len(input)

def heapify(i, size):
    while True:
        largest = i
        l = 2*i + 1
        r = 2*i + 2

        if l < size:
            compare(l, largest)
            if input[l] > input[largest]:
                largest = l
        if r < size:
            compare(r, largest)
            if input[r] > input[largest]:
                largest = r

        if largest == i:
            break
        swap(i, largest)
        i = largest

for i in range(n//2 - 1, -1, -1):
    heapify(i, n)

for i in range(n - 1, 0, -1):
    swap(0, i)
    heapify(0, i)`,java:`// Build max heap and extract elements
int n = input.length;

void heapify(int i, int size) {
  while (true) {
    int largest = i;
    int l = 2*i + 1;
    int r = 2*i + 2;

    if (l < size) {
      compare(l, largest);
      if (input[l] > input[largest]) largest = l;
    }
    if (r < size) {
      compare(r, largest);
      if (input[r] > input[largest]) largest = r;
    }

    if (largest == i) break;
    swap(i, largest);
    i = largest;
  }
}

for (int i = n/2 - 1; i >= 0; i--) heapify(i, n);

for (int i = n - 1; i > 0; i--) {
  swap(0, i);
  heapify(0, i);
}`,cpp:`// Build max heap and extract elements
int n = input.size();

function<void(int,int)> heapify = [&](int i, int size) {
  while (true) {
    int largest = i;
    int l = 2*i + 1;
    int r = 2*i + 2;

    if (l < size) {
      compare(l, largest);
      if (input[l] > input[largest]) largest = l;
    }
    if (r < size) {
      compare(r, largest);
      if (input[r] > input[largest]) largest = r;
    }

    if (largest == i) break;
    swap(i, largest);
    i = largest;
  }
};

for (int i = n/2 - 1; i >= 0; i--) heapify(i, n);

for (int i = n - 1; i > 0; i--) {
  swap(0, i);
  heapify(0, i);
}`}},"Tree Sort (BST Inorder)":{mode:"graph",code:{javascript:`// Insert into BST, then inorder traversal
let idCounter = 0;

class Node {
  constructor(v) { 
    this.id = 'n' + idCounter++;
    this.v = v; 
    this.l = null; 
    this.r = null;
    addNode(this.id, v); 
  }
}

function setLeft(p, c) {
  if (p.l === c) return;
  if (p.l) removeEdge(p.id + '-' + p.l.id);
  p.l = c;
  if (c) addEdge(p.id, c.id);
}

function setRight(p, c) {
  if (p.r === c) return;
  if (p.r) removeEdge(p.id + '-' + p.r.id);
  p.r = c;
  if (c) addEdge(p.id, c.id);
}

function insert(t, v) {
  if (!t) return new Node(v);
  highlightNode(t.id);
  compare(v, t.v);
  if (v < t.v) setLeft(t, insert(t.l, v));
  else setRight(t, insert(t.r, v));
  return t;
}

function inorder(t, out) {
  if (!t) return;
  inorder(t.l, out);
  if (t) highlightNode(t.id);
  out.push(t.v);
  inorder(t.r, out);
}

let root = null;
for (let i = 0; i < input.length; i++) {
  root = insert(root, input[i]);
}

const out = [];
inorder(root, out);
for (let i = 0; i < input.length; i++) input[i] = out[i];`,python:`# Insert into BST, then inorder traversal
class Node:
    def __init__(self, v):
        self.v = v
        self.l = None
        self.r = None

def insert(t, v):
    if not t:
        return Node(v)
    compare(v, t.v)
    if v < t.v:
        t.l = insert(t.l, v)
    else:
        t.r = insert(t.r, v)
    return t

def inorder(t, out):
    if not t:
        return
    inorder(t.l, out)
    out.append(t.v)
    inorder(t.r, out)

root = None
for x in input:
    root = insert(root, x)

out = []
inorder(root, out)
input[:] = out`,java:`// Insert into BST, then inorder traversal
class Node {
  int v; Node l, r;
  Node(int v) { this.v = v; }
}

Node insert(Node t, int v) {
  if (t == null) return new Node(v);
  compare(v, t.v);
  if (v < t.v) t.l = insert(t.l, v);
  else t.r = insert(t.r, v);
  return t;
}

void inorder(Node t, List<Integer> out) {
  if (t == null) return;
  inorder(t.l, out);
  out.add(t.v);
  inorder(t.r, out);
}

Node root = null;
for (int x : input) root = insert(root, x);

ArrayList<Integer> out = new ArrayList<>();
inorder(root, out);
for (int i = 0; i < input.length; i++) input[i] = out.get(i);`,cpp:`// Insert into BST, then inorder traversal
struct Node {
  int v; Node *l, *r;
  Node(int v) : v(v), l(nullptr), r(nullptr) {}
};

function<Node*(Node*,int)> insert = [&](Node* t, int v) -> Node* {
  if (!t) return new Node(v);
  compare(v, t->v);
  if (v < t->v) t->l = insert(t->l, v);
  else t->r = insert(t->r, v);
  return t;
};

function<void(Node*, vector<int>&)> inorder = [&](Node* t, vector<int>& out) {
  if (!t) return;
  inorder(t->l, out);
  out.push_back(t->v);
  inorder(t->r, out);
};

Node* root = nullptr;
for (int x : input) root = insert(root, x);

vector<int> out;
inorder(root, out);
for (int i = 0; i < input.size(); i++) input[i] = out[i];`}},"AVL Tree Sort":{mode:"graph",code:{javascript:`// AVL Tree Sort using balanced BST
let idCounter = 0;

class Node {
  constructor(v) {
    this.id = 'n' + idCounter++;
    this.v = v;
    this.h = 1;
    this.l = null;
    this.r = null;
    addNode(this.id, v);
  }
}

function height(n) { return n ? n.h : 0; }

function setLeft(p, c) {
  if (p.l === c) return;
  if (p.l) removeEdge(p.id + '-' + p.l.id);
  p.l = c;
  if (c) addEdge(p.id, c.id);
}

function setRight(p, c) {
  if (p.r === c) return;
  if (p.r) removeEdge(p.id + '-' + p.r.id);
  p.r = c;
  if (c) addEdge(p.id, c.id);
}

function rotateRight(y) {
  const x = y.l;
  const T2 = x.r;
  setLeft(y, T2);
  setRight(x, y);
  y.h = Math.max(height(y.l), height(y.r)) + 1;
  x.h = Math.max(height(x.l), height(x.r)) + 1;
  return x;
}

function rotateLeft(x) {
  const y = x.r;
  const T2 = y.l;
  setRight(x, T2);
  setLeft(y, x);
  x.h = Math.max(height(x.l), height(x.r)) + 1;
  y.h = Math.max(height(y.l), height(y.r)) + 1;
  return y;
}

function balance(n) { return height(n.l) - height(n.r); }

function insert(n, v) {
  if (!n) return new Node(v);

  highlightNode(n.id);
  compare(v, n.v);
  if (v < n.v) setLeft(n, insert(n.l, v));
  else setRight(n, insert(n.r, v));

  n.h = 1 + Math.max(height(n.l), height(n.r));
  const b = balance(n);

  if (b > 1 && v < n.l.v) return rotateRight(n);
  if (b < -1 && v > n.r.v) return rotateLeft(n);
  if (b > 1 && v > n.l.v) { 
      setLeft(n, rotateLeft(n.l)); 
      return rotateRight(n); 
  }
  if (b < -1 && v < n.r.v) { 
      setRight(n, rotateRight(n.r)); 
      return rotateLeft(n); 
  }

  return n;
}

function inorder(n, out) {
  if (!n) return;
  inorder(n.l, out); 
  if(n) highlightNode(n.id);
  out.push(n.v); 
  inorder(n.r, out);
}

let root = null;
for (let i = 0; i < input.length; i++) root = insert(root, input[i]);
const out = [];
inorder(root, out);
for (let i = 0; i < input.length; i++) input[i] = out[i];`,python:`# AVL Tree Sort using balanced BST

class Node:
    def __init__(self, v):
        self.v = v
        self.h = 1
        self.l = None
        self.r = None

def height(n):
    return n.h if n else 0

def rotate_right(y):
    x = y.l
    T2 = x.r
    x.r = y
    y.l = T2
    y.h = max(height(y.l), height(y.r)) + 1
    x.h = max(height(x.l), height(x.r)) + 1
    return x

def rotate_left(x):
    y = x.r
    T2 = y.l
    y.l = x
    x.r = T2
    x.h = max(height(x.l), height(x.r)) + 1
    y.h = max(height(y.l), height(y.r)) + 1
    return y

def balance(n):
    return height(n.l) - height(n.r)

def insert(n, v):
    if not n:
        return Node(v)

    compare(v, n.v)
    if v < n.v:
        n.l = insert(n.l, v)
    else:
        n.r = insert(n.r, v)

    n.h = 1 + max(height(n.l), height(n.r))
    b = balance(n)

    if b > 1 and v < n.l.v:
        return rotate_right(n)
    if b < -1 and v > n.r.v:
        return rotate_left(n)
    if b > 1 and v > n.l.v:
        n.l = rotate_left(n.l)
        return rotate_right(n)
    if b < -1 and v < n.r.v:
        n.r = rotate_right(n.r)
        return rotate_left(n)

    return n

def inorder(n, out):
    if not n: return
    inorder(n.l, out)
    out.append(n.v)
    inorder(n.r, out)

root = None
for x in input:
    root = insert(root, x)

out = []
inorder(root, out)
input[:] = out`,java:`// AVL Tree Sort using balanced BST

class Node {
  int v, h;
  Node l, r;
  Node(int v) { this.v = v; this.h = 1; }
}

int height(Node n) { return n == null ? 0 : n.h; }

Node rotateRight(Node y) {
  Node x = y.l;
  Node T2 = x.r;
  x.r = y; y.l = T2;
  y.h = Math.max(height(y.l), height(y.r)) + 1;
  x.h = Math.max(height(x.l), height(x.r)) + 1;
  return x;
}

Node rotateLeft(Node x) {
  Node y = x.r;
  Node T2 = y.l;
  y.l = x; x.r = T2;
  x.h = Math.max(height(x.l), height(x.r)) + 1;
  y.h = Math.max(height(y.l), height(y.r)) + 1;
  return y;
}

int balance(Node n) { return height(n.l) - height(n.r); }

Node insert(Node n, int v) {
  if (n == null) return new Node(v);

  compare(v, n.v);
  if (v < n.v) n.l = insert(n.l, v);
  else n.r = insert(n.r, v);

  n.h = 1 + Math.max(height(n.l), height(n.r));
  int b = balance(n);

  if (b > 1 && v < n.l.v) return rotateRight(n);
  if (b < -1 && v > n.r.v) return rotateLeft(n);
  if (b > 1 && v > n.l.v) { n.l = rotateLeft(n.l); return rotateRight(n); }
  if (b < -1 && v < n.r.v) { n.r = rotateRight(n.r); return rotateLeft(n); }

  return n;
}

void inorder(Node n, List<Integer> out) {
  if (n == null) return;
  inorder(n.l, out); out.add(n.v); inorder(n.r, out);
}

Node root = null;
for (int x : input) root = insert(root, x);
ArrayList<Integer> out = new ArrayList<>();
inorder(root, out);
for (int i = 0; i < input.length; i++) input[i] = out.get(i);`,cpp:`// AVL Tree Sort using balanced BST

struct Node {
  int v, h;
  Node *l, *r;
  Node(int v): v(v), h(1), l(nullptr), r(nullptr) {}
};

int height(Node* n){ return n ? n->h : 0; }

Node* rotateRight(Node* y){
  Node* x = y->l;
  Node* T2 = x->r;
  x->r = y; y->l = T2;
  y->h = max(height(y->l), height(y->r)) + 1;
  x->h = max(height(x->l), height(x->r)) + 1;
  return x;
}

Node* rotateLeft(Node* x){
  Node* y = x->r;
  Node* T2 = y->l;
  y->l = x; x->r = T2;
  x->h = max(height(x->l), height(x->r)) + 1;
  y->h = max(height(y->l), height(y->r)) + 1;
  return y;
}

int balance(Node* n){ return height(n->l) - height(n->r); }

function<Node*(Node*,int)> insert = [&](Node* n, int v){
  if(!n) return new Node(v);
  compare(v, n->v);
  if(v < n->v) n->l = insert(n->l, v);
  else n->r = insert(n->r, v);

  n->h = 1 + max(height(n->l), height(n->r));
  int b = balance(n);

  if(b > 1 && v < n->l->v) return rotateRight(n);
  if(b < -1 && v > n->r->v) return rotateLeft(n);
  if(b > 1 && v > n->l->v){ n->l = rotateLeft(n->l); return rotateRight(n); }
  if(b < -1 && v < n->r->v){ n->r = rotateRight(n->r); return rotateLeft(n); }

  return n;
};

function<void(Node*,vector<int>&)> inorder = [&](Node* n, vector<int>& out){
  if(!n) return;
  inorder(n->l,out); out.push_back(n->v); inorder(n->r,out);
};

Node* root=nullptr;
for(int x:input) root=insert(root,x);
vector<int> out; inorder(root,out);
for(int i=0;i<input.size();i++) input[i]=out[i];`}},"Red-Black Tree Sort":{mode:"graph",code:{javascript:`// Red-Black Tree Sort (simplified insert + inorder)
let idCounter = 0;

class Node {
  constructor(v, red = true) {
    this.id = 'n' + idCounter++;
    this.v = v; 
    this.red = red;
    this.l = null; 
    this.r = null;
    addNode(this.id, v, undefined, undefined, red ? 'red' : 'black');
  }
}

function updateColor(n) {
  if (n) addNode(n.id, n.v, undefined, undefined, n.red ? 'red' : 'black');
}

function isRed(n){ return n && n.red; }

function setLeft(p, c) {
  if (p.l === c) return;
  if (p.l) removeEdge(p.id + '-' + p.l.id);
  p.l = c;
  if (c) addEdge(p.id, c.id);
}

function setRight(p, c) {
  if (p.r === c) return;
  if (p.r) removeEdge(p.id + '-' + p.r.id);
  p.r = c;
  if (c) addEdge(p.id, c.id);
}

function rotateLeft(h){
  const x = h.r;
  setRight(h, x.l);
  setLeft(x, h);
  x.red = h.red; h.red = true;
  updateColor(x); updateColor(h);
  return x;
}

function rotateRight(h){
  const x = h.l;
  setLeft(h, x.r);
  setRight(x, h);
  x.red = h.red; h.red = true;
  updateColor(x); updateColor(h);
  return x;
}

function flip(h){
  h.red = true;
  h.l.red = false;
  h.r.red = false;
  updateColor(h); updateColor(h.l); updateColor(h.r);
}

function insert(h, v){
  if(!h) return new Node(v);
  highlightNode(h.id);

  compare(v, h.v);
  if(v < h.v) setLeft(h, insert(h.l, v));
  else setRight(h, insert(h.r, v));

  if(isRed(h.r) && !isRed(h.l)) h = rotateLeft(h);
  if(isRed(h.l) && isRed(h.l.l)) h = rotateRight(h);
  if(isRed(h.l) && isRed(h.r)) flip(h);

  return h;
}

function inorder(n, out){
  if(!n) return;
  inorder(n.l,out); 
  if(n) highlightNode(n.id);
  out.push(n.v); 
  inorder(n.r,out);
}

let root=null;
for(let i=0;i<input.length;i++) root=insert(root,input[i]);
root.red=false;
updateColor(root);

const out=[];
inorder(root,out);
for(let i=0;i<input.length;i++) input[i]=out[i];`,python:`# Red-Black Tree Sort (simplified insert + inorder)

class Node:
    def __init__(self, v, red=True):
        self.v=v; self.red=red; self.l=None; self.r=None

def is_red(n): return n and n.red

def rotate_left(h):
    x=h.r; h.r=x.l; x.l=h
    x.red=h.red; h.red=True
    return x

def rotate_right(h):
    x=h.l; h.l=x.r; x.r=h
    x.red=h.red; h.red=True
    return x

def flip(h):
    h.red=True; h.l.red=False; h.r.red=False

def insert(h,v):
    if not h: return Node(v)

    compare(v,h.v)
    if v<h.v: h.l=insert(h.l,v)
    else: h.r=insert(h.r,v)

    if is_red(h.r) and not is_red(h.l): h=rotate_left(h)
    if is_red(h.l) and is_red(h.l.l): h=rotate_right(h)
    if is_red(h.l) and is_red(h.r): flip(h)

    return h

def inorder(n,out):
    if not n: return
    inorder(n.l,out); out.append(n.v); inorder(n.r,out)

root=None
for x in input: root=insert(root,x)
root.red=False

out=[]; inorder(root,out); input[:]=out`,java:`// Red-Black Tree Sort (simplified LLRB)

class Node {
  int v; boolean red;
  Node l,r;
  Node(int v){this.v=v; this.red=true;}
}

boolean isRed(Node n){ return n!=null && n.red; }

Node rotateLeft(Node h){
  Node x=h.r; h.r=x.l; x.l=h;
  x.red=h.red; h.red=true;
  return x;
}

Node rotateRight(Node h){
  Node x=h.l; h.l=x.r; x.r=h;
  x.red=h.red; h.red=true;
  return x;
}

void flip(Node h){
  h.red=true; h.l.red=false; h.r.red=false;
}

Node insert(Node h,int v){
  if(h==null) return new Node(v);

  compare(v,h.v);
  if(v<h.v) h.l=insert(h.l,v);
  else h.r=insert(h.r,v);

  if(isRed(h.r) && !isRed(h.l)) h=rotateLeft(h);
  if(isRed(h.l) && isRed(h.l.l)) h=rotateRight(h);
  if(isRed(h.l) && isRed(h.r)) flip(h);

  return h;
}

void inorder(Node n,List<Integer> out){
  if(n==null) return;
  inorder(n.l,out); out.add(n.v); inorder(n.r,out);
}

Node root=null;
for(int x:input) root=insert(root,x);
root.red=false;

ArrayList<Integer> out=new ArrayList<>();
inorder(root,out);
for(int i=0;i<input.length;i++) input[i]=out.get(i);`,cpp:`// Red-Black Tree Sort (simplified LLRB)

struct Node{
  int v; bool red;
  Node *l,*r;
  Node(int v):v(v),red(true),l(nullptr),r(nullptr){}
};

bool isRed(Node* n){ return n && n->red; }

Node* rotateLeft(Node* h){
  Node* x=h->r; h->r=x->l; x->l=h;
  x->red=h->red; h->red=true;
  return x;
}

Node* rotateRight(Node* h){
  Node* x=h->l; h->l=x->r; x->r=h;
  x->red=h->red; h->red=true;
  return x;
}

void flip(Node* h){
  h->red=true; h->l->red=false; h->r->red=false;
}

function<Node*(Node*,int)> insert=[&](Node* h,int v){
  if(!h) return new Node(v);

  compare(v,h->v);
  if(v<h->v) h->l=insert(h->l,v);
  else h->r=insert(h->r,v);

  if(isRed(h->r) && !isRed(h->l)) h=rotateLeft(h);
  if(isRed(h->l) && isRed(h->l->l)) h=rotateRight(h);
  if(isRed(h->l) && isRed(h->r)) flip(h);

  return h;
};

function<void(Node*,vector<int>&)> inorder=[&](Node* n,vector<int>& out){
  if(!n) return;
  inorder(n->l,out); out.push_back(n->v); inorder(n->r,out);
};

Node* root=nullptr;
for(int x:input) root=insert(root,x);
root->red=false;

vector<int> out; inorder(root,out);
for(int i=0;i<input.size();i++) input[i]=out[i];`}},"Splay Tree Sort":{mode:"graph",code:{javascript:`// Splay Tree Sort using splaying on insert
let idCounter = 0;

class Node {
  constructor(v){ 
    this.id = 'n' + idCounter++;
    this.v=v; 
    this.l=null; 
    this.r=null; 
    addNode(this.id, v);
  }
}

function setLeft(p, c) {
  if (p.l === c) return;
  if (p.l) removeEdge(p.id + '-' + p.l.id);
  p.l = c;
  if (c) addEdge(p.id, c.id);
}

function setRight(p, c) {
  if (p.r === c) return;
  if (p.r) removeEdge(p.id + '-' + p.r.id);
  p.r = c;
  if (c) addEdge(p.id, c.id);
}

function rotateRight(x){
  const y=x.l; 
  setLeft(x, y.r);
  setRight(y, x);
  return y;
}

function rotateLeft(x){
  const y=x.r; 
  setRight(x, y.l);
  setLeft(y, x);
  return y;
}

function splay(root,v){
  if(!root || root.v===v) return root;
  highlightNode(root.id);

  if(v < root.v){
    if(!root.l) return root;
    if(v < root.l.v){
      setLeft(root.l, splay(root.l.l,v));
      root = rotateRight(root);
    } else if(v > root.l.v){
      setRight(root.l, splay(root.l.r,v));
      if(root.l.r) setLeft(root, rotateLeft(root.l));
    }
    return root.l ? rotateRight(root) : root;
  } else {
    if(!root.r) return root;
    if(v > root.r.v){
      setRight(root.r, splay(root.r.r,v));
      root = rotateLeft(root);
    } else if(v < root.r.v){
      setLeft(root.r, splay(root.r.l,v));
      if(root.r.l) setRight(root, rotateRight(root.r));
    }
    return root.r ? rotateLeft(root) : root;
  }
}

function insert(root,v){
  if(!root) return new Node(v);
  root = splay(root,v);
  compare(v,root.v);
  if(v<root.v){
    const n=new Node(v);
    setRight(n, root);
    setLeft(n, root.l);
    setLeft(root, null);
    return n;
  }
  if(v>root.v){
    const n=new Node(v);
    setLeft(n, root);
    setRight(n, root.r);
    setRight(root, null);
    return n;
  }
  return root;
}

function inorder(n,out){
  if(!n) return;
  inorder(n.l,out); 
  if(n) highlightNode(n.id);
  out.push(n.v); 
  inorder(n.r,out);
}

let root=null;
for(let i=0;i<input.length;i++) root=insert(root,input[i]);
const out=[]; inorder(root,out);
for(let i=0;i<input.length;i++) input[i]=out[i];`,python:`# Splay Tree Sort using splaying on insert

class Node:
    def __init__(self,v):
        self.v=v; self.l=None; self.r=None

def rotate_right(x):
    y=x.l; x.l=y.r; y.r=x; return y

def rotate_left(x):
    y=x.r; x.r=y.l; y.l=x; return y

def splay(root,v):
    if not root or root.v==v: return root

    if v<root.v:
        if not root.l: return root
        if v<root.l.v:
            root.l.l=splay(root.l.l,v)
            root=rotate_right(root)
        elif v>root.l.v:
            root.l.r=splay(root.l.r,v)
            if root.l.r: root.l=rotate_left(root.l)
        return rotate_right(root) if root.l else root
    else:
        if not root.r: return root
        if v>root.r.v:
            root.r.r=splay(root.r.r,v)
            root=rotate_left(root)
        elif v<root.r.v:
            root.r.l=splay(root.r.l,v)
            if root.r.l: root.r=rotate_right(root.r)
        return rotate_left(root) if root.r else root

def insert(root,v):
    if not root: return Node(v)
    root=splay(root,v)
    compare(v,root.v)
    if v<root.v:
        n=Node(v); n.r=root; n.l=root.l; root.l=None; return n
    if v>root.v:
        n=Node(v); n.l=root; n.r=root.r; root.r=None; return n
    return root

def inorder(n,out):
    if not n: return
    inorder(n.l,out); out.append(n.v); inorder(n.r,out)

root=None
for x in input: root=insert(root,x)
out=[]; inorder(root,out); input[:]=out`,java:`// Splay Tree Sort using splaying on insert

class Node{
  int v; Node l,r;
  Node(int v){this.v=v;}
}

Node rotateRight(Node x){
  Node y=x.l; x.l=y.r; y.r=x; return y;
}

Node rotateLeft(Node x){
  Node y=x.r; x.r=y.l; y.l=x; return y;
}

Node splay(Node root,int v){
  if(root==null||root.v==v) return root;

  if(v<root.v){
    if(root.l==null) return root;
    if(v<root.l.v){
      root.l.l=splay(root.l.l,v);
      root=rotateRight(root);
    } else if(v>root.l.v){
      root.l.r=splay(root.l.r,v);
      if(root.l.r!=null) root.l=rotateLeft(root.l);
    }
    return root.l!=null?rotateRight(root):root;
  } else {
    if(root.r==null) return root;
    if(v>root.r.v){
      root.r.r=splay(root.r.r,v);
      root=rotateLeft(root);
    } else if(v<root.r.v){
      root.r.l=splay(root.r.l,v);
      if(root.r.l!=null) root.r=rotateRight(root.r);
    }
    return root.r!=null?rotateLeft(root):root;
  }
}

Node insert(Node root,int v){
  if(root==null) return new Node(v);
  root=splay(root,v);
  compare(v,root.v);
  if(v<root.v){
    Node n=new Node(v); n.r=root; n.l=root.l; root.l=null; return n;
  }
  if(v>root.v){
    Node n=new Node(v); n.l=root; n.r=root.r; root.r=null; return n;
  }
  return root;
}

void inorder(Node n,List<Integer> out){
  if(n==null) return;
  inorder(n.l,out); out.add(n.v); inorder(n.r,out);
}

Node root=null;
for(int x:input) root=insert(root,x);
ArrayList<Integer> out=new ArrayList<>();
inorder(root,out);
for(int i=0;i<input.length;i++) input[i]=out.get(i);`,cpp:`// Splay Tree Sort using splaying on insert

struct Node{
  int v; Node *l,*r;
  Node(int v):v(v),l(nullptr),r(nullptr){}
};

Node* rotateRight(Node* x){
  Node* y=x->l; x->l=y->r; y->r=x; return y;
}

Node* rotateLeft(Node* x){
  Node* y=x->r; x->r=y->l; y->l=x; return y;
}

Node* splay(Node* root,int v){
  if(!root||root->v==v) return root;

  if(v<root->v){
    if(!root->l) return root;
    if(v<root->l->v){
      root->l->l=splay(root->l->l,v);
      root=rotateRight(root);
    } else if(v>root->l->v){
      root->l->r=splay(root->l->r,v);
      if(root->l->r) root->l=rotateLeft(root->l);
    }
    return root->l?rotateRight(root):root;
  } else {
    if(!root->r) return root;
    if(v>root->r->v){
      root->r->r=splay(root->r->r,v);
      root=rotateLeft(root);
    } else if(v<root->r->v){
      root->r->l=splay(root->r->l,v);
      if(root->r->l) root->r=rotateRight(root->r);
    }
    return root->r?rotateLeft(root):root;
  }
}

Node* insert(Node* root,int v){
  if(!root) return new Node(v);
  root=splay(root,v);
  compare(v,root->v);
  if(v<root->v){
    Node* n=new Node(v); n->r=root; n->l=root->l; root->l=nullptr; return n;
  }
  if(v>root->v){
    Node* n=new Node(v); n->l=root; n->r=root->r; root->r=nullptr; return n;
  }
  return root;
}

function<void(Node*,vector<int>&)> inorder=[&](Node* n,vector<int>& out){
  if(!n) return;
  inorder(n->l,out); out.push_back(n->v); inorder(n->r,out);
};

Node* root=nullptr;
for(int x:input) root=insert(root,x);
vector<int> out; inorder(root,out);
for(int i=0;i<input.size();i++) input[i]=out[i];`}},"Bottom-Up Heap Sort":{mode:"graph",code:{javascript:`// Iterative heapify for bottom-up heap construction
// Graph Visualization Setup
function getPos(i) {
  const d = Math.floor(Math.log2(i+1));
  const off = i - (Math.pow(2, d) - 1);
  const x = 800 * (2*off + 1) / Math.pow(2, d+1);
  const y = 50 + d*60;
  return {x, y};
}

function updateNode(i) {
  const pos = getPos(i);
  addNode(i, input[i], pos.x, pos.y);
}

// Initialize Graph
for (let i = 0; i < input.length; i++) {
  updateNode(i);
  if (i > 0) addEdge(Math.floor((i-1)/2), i);
}

function visualSwap(i, j) {
  swap(i, j); // Array swap
  // Update graph values
  updateNode(i);
  updateNode(j);
  highlightNode(i); highlightNode(j);
}

const n = input.length;

function heapify(i, size) {
  while (true) {
    let largest = i;
    const l = 2 * i + 1;
    const r = 2 * i + 2;

    if (l < size) {
      compare(l, largest);
      if (input[l] > input[largest]) largest = l;
    }
    if (r < size) {
      compare(r, largest);
      if (input[r] > input[largest]) largest = r;
    }

    if (largest === i) break;
    visualSwap(i, largest);
    i = largest;
  }
}

for (let i = Math.floor(n / 2) - 1; i >= 0; i--) heapify(i, n);

for (let i = n - 1; i > 0; i--) {
  visualSwap(0, i);
  // Mark sort
  highlightNode(i);
  heapify(0, i);
}`,python:`# Iterative heapify for bottom-up heap construction
n = len(input)

def heapify(i, size):
    while True:
        largest = i
        l = 2*i + 1
        r = 2*i + 2

        if l < size:
            compare(l, largest)
            if input[l] > input[largest]:
                largest = l
        if r < size:
            compare(r, largest)
            if input[r] > input[largest]:
                largest = r

        if largest == i:
            break
        swap(i, largest)
        i = largest

for i in range(n//2 - 1, -1, -1):
    heapify(i, n)

for i in range(n - 1, 0, -1):
    swap(0, i)
    heapify(0, i)`,java:`// Iterative heapify for bottom-up heap construction
int n = input.length;

void heapify(int i, int size) {
  while (true) {
    int largest = i;
    int l = 2*i + 1;
    int r = 2*i + 2;

    if (l < size) {
      compare(l, largest);
      if (input[l] > input[largest]) largest = l;
    }
    if (r < size) {
      compare(r, largest);
      if (input[r] > input[largest]) largest = r;
    }

    if (largest == i) break;
    swap(i, largest);
    i = largest;
  }
}

for (int i = n/2 - 1; i >= 0; i--) heapify(i, n);

for (int i = n - 1; i > 0; i--) {
  swap(0, i);
  heapify(0, i);
}`,cpp:`// Iterative heapify for bottom-up heap construction
int n = input.size();

function<void(int,int)> heapify = [&](int i, int size) {
  while (true) {
    int largest = i;
    int l = 2*i + 1;
    int r = 2*i + 2;

    if (l < size) {
      compare(l, largest);
      if (input[l] > input[largest]) largest = l;
    }
    if (r < size) {
      compare(r, largest);
      if (input[r] > input[largest]) largest = r;
    }

    if (largest == i) break;
    swap(i, largest);
    i = largest;
  }
};

for (int i = n/2 - 1; i >= 0; i--) heapify(i, n);

for (int i = n - 1; i > 0; i--) {
  swap(0, i);
  heapify(0, i);
}`}},...zA,...OA},dc=[25,10,45,15,8,30,50,5,20,35,12,40,60,2,18],hc="Bubble Sort";function hr(i,a){return i?typeof i.code=="string"?i.code:i.code[a]||i.code.javascript:""}function VA(){const[i,a]=O.useState(dc),[l,s]=O.useState(dc.join(", ")),[c,f]=O.useState(0),[d,m]=O.useState(!1),[g,p]=O.useState(50),[v,x]=O.useState(hc),[j,C]=O.useState(vi[hc]?.mode||"array"),[E,L]=O.useState("javascript"),[H,q]=O.useState(()=>hr(vi[hc],"javascript")),[Y,U]=O.useState(null),[P,X]=O.useState(null),F=O.useRef(!0),Z=O.useRef(!1),J=Q=>{s(Q.target.value)},rt=()=>{try{const Q=[];let nt="",b=0;for(const I of l)I==="("?b++:I===")"&&b>0&&b--,I===","&&b===0?(nt.trim()&&Q.push(nt.trim()),nt=""):nt+=I;if(nt.trim()&&Q.push(nt.trim()),Q.length===0)return;const K=Q.every(I=>!isNaN(Number(I)))?Q.map(Number):Q;a(K),U(null)}catch(Q){U(`Invalid input: ${Q instanceof Error?Q.message:String(Q)}`)}},at=()=>{const Q=vi[v];if(Q?.inputFormat==="points"){const V=Math.floor(Math.random()*4)+6,K=Array.from({length:V},()=>{const I=Math.floor(Math.random()*460)+120,lt=Math.floor(Math.random()*260)+70;return`(${I}, ${lt})`});a(K),s(K.join(", ")),U(null);return}if(Q?.defaultInput&&Q.defaultInput.some(V=>typeof V=="string")){a(Q.defaultInput),s(Q.defaultInput.join(", ")),U(null);return}const nt=Math.floor(Math.random()*10)+10,b=Array.from({length:nt},()=>Math.floor(Math.random()*95)+5);a(b),s(b.join(", ")),U(null)},St=async(Q,nt,b=!0,V)=>{const K=nt??v,I=V??i;let lt=Q??H;if(E&&E!=="javascript"){const ot=vi[K];if(ot)lt=hr(ot,"javascript");else{U(`Custom ${E.toUpperCase()} execution is not supported in the browser. Select a preset algorithm or switch to JavaScript to run custom code.`);return}}U(null),m(!1),f(0);try{const yt=await new CA().execute(lt,I),Ft=new rT(yt,I);X({trace:yt,manager:Ft}),b&&yt.length>0&&m(!0)}catch(ot){U(`Execution error: ${ot instanceof Error?ot.message:String(ot)}`)}};O.useEffect(()=>{const Q=F.current;F.current=!1;const nt=Z.current;Z.current=!1,St(void 0,void 0,!Q&&!nt)},[i]);const jt=O.useMemo(()=>{if(!P)return null;const Q=P.manager.getStateAt(c);return c===P.manager.stepCount&&(Q.highlightedIndices=[],Q.activeLine=-1),Q},[P,c]),ae=Q=>{if(!Q)return;L(Q),U(null);const nt=vi[v];q(nt?hr(nt,Q):Q==="python"?"# Select an algorithm from the menu above":"// Select an algorithm from the menu above")},Ht=(Q,nt,b)=>{x(Q),U(null);const V=E||"javascript";E||L("javascript");const K=hr(nt,V),I=hr(nt,"javascript");q(K),C(b);const lt=nt.defaultInput??dc;Z.current=!0,a(lt),s(lt.join(", ")),St(I,Q,!1,lt)},ft=Q=>{d&&m(!1),f(Q)},R=P?P.trace.length:0,G=vi[v],W=G?.inputLabel||"Data";return O.useEffect(()=>{let Q;if(d&&c<R){const nt=Math.max(12,Math.round(900*Math.pow(.955,g)));Q=setInterval(()=>{f(b=>b>=R?(m(!1),b):b+1)},nt)}return()=>clearInterval(Q)},[d,c,R,g]),O.useEffect(()=>{d&&c>=R&&m(!1)},[c,R,d]),!P||!jt?A.jsx("div",{className:"app-container",style:{justifyContent:"center",color:"var(--text-secondary)"},children:"Initializing visualizer..."}):A.jsxs("div",{className:"app-container",children:[A.jsxs("header",{className:"app-topbar",children:[A.jsxs("div",{className:"app-brand",children:[A.jsx("div",{className:"brand-mark","aria-hidden":"true",children:"AT"}),A.jsxs("div",{className:"brand-text",children:[A.jsx("h1",{children:"AlgoTrace"}),A.jsx("p",{className:"brand-subtitle",children:"Deterministic Time-Travel Algorithm Visualizer"})]})]}),A.jsxs("div",{className:"app-toolbar",children:[A.jsx(RA,{presets:vi,selectedAlgo:v,onSelect:Ht}),A.jsx("div",{className:"toolbar-divider"}),A.jsxs("div",{className:"data-input-group",children:[A.jsx("label",{htmlFor:"data-array-input",className:"data-label",children:W}),A.jsx("input",{id:"data-array-input",className:"data-input",value:l,onChange:J,onBlur:rt,onKeyDown:Q=>Q.key==="Enter"&&rt(),placeholder:G?.inputFormat==="points"?"(160, 220), (260, 100)...":"10, 5, 8..."}),A.jsx("button",{type:"button",className:"btn-primary-sm",onClick:rt,children:"Set"}),A.jsx("button",{type:"button",className:"btn-icon-sm",onClick:at,title:G?.defaultInput?.some(Q=>typeof Q=="string")&&G?.inputFormat!=="points"?"Reset sample input":"Generate random input","aria-label":"Generate random input",children:A.jsx(hT,{size:15})})]})]})]}),Y&&A.jsxs("div",{className:"status-banner",role:"alert",children:[A.jsxs("div",{className:"status-banner-content",children:[A.jsx(mT,{size:16}),A.jsx("span",{children:Y})]}),A.jsx("button",{type:"button",className:"status-banner-close",onClick:()=>U(null),"aria-label":"Dismiss error",children:A.jsx(Ly,{size:14})})]}),A.jsxs("main",{className:"app-main-split",children:[A.jsxs(Fe.section,{className:"visualization-area",initial:{opacity:0,y:12},animate:{opacity:1,y:0},transition:{duration:.35},children:[A.jsxs("div",{className:"viz-header",children:[A.jsxs("div",{className:"viz-title-group",children:[A.jsx("span",{className:"viz-title",children:v||"Visualization"}),A.jsx("span",{className:"viz-badge",children:j==="array"?"Array":"Tree / Graph"})]}),A.jsxs("div",{className:"viz-legend",children:[A.jsxs("span",{className:"legend-item",children:[A.jsx("span",{className:"legend-dot",style:{background:"#4f8ff7"}}),"Default"]}),A.jsxs("span",{className:"legend-item",children:[A.jsx("span",{className:"legend-dot",style:{background:"#eab308"}}),"Active"]}),A.jsxs("span",{className:"legend-item",children:[A.jsx("span",{className:"legend-dot",style:{background:"#22c55e"}}),"Sorted"]})]})]}),A.jsx("div",{className:"viz-stage",children:j==="array"?A.jsx(lT,{state:jt}):A.jsx(sT,{state:jt})}),Object.keys(jt.variables).length>0&&A.jsx("div",{className:"viz-variables","aria-label":"Algorithm state variables",children:Object.entries(jt.variables).map(([Q,nt])=>A.jsxs("span",{className:"viz-var-pill",children:[A.jsxs("span",{className:"viz-var-key",children:[Q,":"]}),A.jsx("span",{className:"viz-var-val",children:String(nt)})]},Q))}),A.jsx(gT,{isPlaying:d,onPlayPause:()=>m(!d),onReset:()=>{m(!1),f(0)},stepIndex:c,maxSteps:R,onSeek:ft,speed:g,onSpeedChange:p})]}),A.jsx(Fe.section,{className:"editor-area",initial:{opacity:0,y:12},animate:{opacity:1,y:0},transition:{duration:.35,delay:.05},children:A.jsx(wA,{code:H,onCodeChange:q,onRun:()=>St(void 0,void 0,!0),activeLine:jt?.activeLine,isPlaying:d,language:E,onLanguageChange:ae})})]})]})}class _A extends O.Component{constructor(a){super(a),this.state={hasError:!1,error:null}}static getDerivedStateFromError(a){return{hasError:!0,error:a}}componentDidCatch(a,l){console.error("Uncaught error:",a,l)}render(){return this.state.hasError?A.jsxs("div",{style:{padding:"20px",color:"red"},children:[A.jsx("h1",{children:"Something went wrong."}),A.jsx("pre",{children:this.state.error?.toString()}),A.jsx("pre",{children:this.state.error?.stack})]}):this.props.children}}Tx.createRoot(document.getElementById("root")).render(A.jsx(O.StrictMode,{children:A.jsx(_A,{children:A.jsx(VA,{})})}));
