const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./diamond-DOarTS6t.js","./index-BjKIAiUQ.js","./rolldown-runtime-BLXQ4ufn.js","./index-vTsqW6WX.css","./FullNameTitle-BO51VEwX.js","./FullNameTitle-DmS8-xz2.css","./gpu-BcD5HcJ5.js","./model-C5innO7R.js","./WalletAppIcon-CBGhiaMZ.js","./useTimeout-ajC00KYQ.js","./Modal-23Zg3W3X.js","./Modal-zo75AfsV.css","./WalletAppIcon-DFfXB7SE.css"])))=>i.map(i=>d[i]);
import{BO as e,Du as t,GC as n,Ha as r,Ig as i,JO as a,Ni as o,Ou as s,Ud as c,YO as l,ZO as u,_k as d,ak as f,c as p,cj as m,f as h,lD as g,lk as _,m as v,ma as y,na as b,nk as x,oD as S,ok as C,qO as w,s as T,sk as E,vw as D,yk as O}from"./index-BjKIAiUQ.js";import{l as k}from"./FullNameTitle-BO51VEwX.js";import{t as ee}from"./ListItem-BXlBz_0a.js";import{b as te,v as A}from"./Modal-23Zg3W3X.js";import{T as j}from"./WalletAppIcon-CBGhiaMZ.js";var M=x(({ref:e,id:t,className:i,value:o,label:s,error:c,success:u,disabled:p,readOnly:v,placeholder:y,autoComplete:b,inputMode:x,maxLength:S,maxLengthIndicator:C,hasLengthIndicator:w,tabIndex:T,onChange:D,onInput:k,onKeyPress:ee,onKeyDown:te,onBlur:A,onPaste:j,noReplaceNewlines:M})=>{let N=_();e&&(N=e);let P=r(),F=c||u||s,I=g(`input-group`,o&&`touched`,c?`error`:u&&`success`,p&&`disabled`,v&&`disabled`,F&&`with-label`,i),L=_(),R=n(e=>{L.current=e.value,O(()=>{e.style.height=`0`,d(()=>{let t=e.scrollHeight;return()=>{e.style.height=`${t}px`}})})});E(()=>{let e=N.current;e&&e.value!==L.current&&R(e)},[o]);let z=f(e=>{let t=e.currentTarget;if(!M){let e=t.selectionEnd;t.value=t.value.replace(/\n/g,` `),t.selectionEnd=e}R(t),D?.(e)},[M,D]);return l(`div`,{className:I,dir:P.isRtl?`rtl`:void 0,children:[a(`textarea`,{ref:N,className:`form-control`,id:t,dir:`auto`,value:o||``,tabIndex:T,placeholder:y,maxLength:S,autoComplete:b,spellCheck:!m&&void 0,inputMode:x,disabled:p,readOnly:v,onChange:z,onInput:k,onKeyPress:ee,onKeyDown:te,onBlur:A,onPaste:j,"aria-label":F}),F&&a(`label`,{htmlFor:t,children:F}),(C||w&&S!==void 0)&&a(`div`,{className:`max-length-indicator`,children:a(h,{text:C||Math.max(0,S-(o||``).length).toString()})})]})}),N=S(`#0098EA`),P={blue:N,blueGradient:[S(`#0158AF`),S(`#67D0FF`)],purple:S(`#966FFE`),purpleGradient:[S(`#6B93FF`),S(`#E46ACE`)],gold:S(`#FFBF0A`),goldGradient:[S(`#FDEB32`),S(`#D75902`)]},F={particleCount:5,distanceLimit:1,fadeInTime:.05,minLifetime:3,maxLifetime:3,maxStartTimeDelay:0,selfDestroyTime:3,minSpawnRadius:5,maxSpawnRadius:50},I={width:350,height:230,particleCount:100,color:N,speed:18,baseSize:6,minSpawnRadius:35,maxSpawnRadius:70,distanceLimit:.7,fadeInTime:.25,fadeOutTime:1,minLifetime:4,maxLifetime:6,maxStartTimeDelay:3,edgeFadeZone:50,centerShift:[0,0],accelerationFactor:3,selfDestroyTime:0},L=.67,R=1.33,z=2.2,B=new Map;function V(e,t){let n=B.get(e);return n||(n=ne(e),B.set(e,n)),n.addSystem(t)}function ne(e){let t=e.getContext(`webgl`,{alpha:!0,antialias:!1,preserveDrawingBuffer:!1});if(!t)throw Error(`WebGL not supported`);let n=H(t,t.VERTEX_SHADER,re),r=H(t,t.FRAGMENT_SHADER,ie);if(!n||!r)throw Error(`Failed to create shaders`);let i=ae(t,n,r);if(!i)throw Error(`Failed to create shader program`);let a=window.devicePixelRatio||1,o=new Map,s={attributes:{startPosition:t.getAttribLocation(i,`a_startPosition`),velocity:t.getAttribLocation(i,`a_velocity`),startTime:t.getAttribLocation(i,`a_startTime`),lifetime:t.getAttribLocation(i,`a_lifetime`),size:t.getAttribLocation(i,`a_size`),baseOpacity:t.getAttribLocation(i,`a_baseOpacity`),color:t.getAttribLocation(i,`a_color`)},uniforms:{resolution:t.getUniformLocation(i,`u_resolution`),time:t.getUniformLocation(i,`u_time`),canvasWidth:t.getUniformLocation(i,`u_canvasWidth`),canvasHeight:t.getUniformLocation(i,`u_canvasHeight`),accelerationFactor:t.getUniformLocation(i,`u_accelerationFactor`),fadeInTime:t.getUniformLocation(i,`u_fadeInTime`),fadeOutTime:t.getUniformLocation(i,`u_fadeOutTime`),edgeFadeZone:t.getUniformLocation(i,`u_edgeFadeZone`),rotationMatrices:t.getUniformLocation(i,`u_rotationMatrices`),spawnCenter:t.getUniformLocation(i,`u_spawnCenter`)}},c,l;function d(e){let n=new oe(e.seed),{config:r}=e,i=new Float32Array(r.particleCount*2),o=new Float32Array(r.particleCount*2),s=new Float32Array(r.particleCount),c=new Float32Array(r.particleCount),l=new Float32Array(r.particleCount),u=new Float32Array(r.particleCount),d=new Float32Array(r.particleCount*3);for(let t=0;t<r.particleCount;t++){let f=n.next()*Math.PI*2,p=n.nextBetween(r.minSpawnRadius,r.maxSpawnRadius),m=Math.cos(f),h=Math.sin(f),g=e.centerX+m*p,_=e.centerY+h*p;i[t*2]=g*a,i[t*2+1]=_*a,c[t]=n.nextBetween(r.minLifetime,r.maxLifetime),s[t]=n.next()*r.maxStartTimeDelay;let v=n.nextBetween(e.avgDistance*r.distanceLimit*.5,e.avgDistance*r.distanceLimit)/c[t]*a;o[t*2]=m*v,o[t*2+1]=h*v;let y=n.next();y<.3?l[t]=r.baseSize*L*a:y<.7?l[t]=r.baseSize*R*a:l[t]=r.baseSize*z*a,u[t]=n.nextBetween(.3,.8);let[b,x,S]=ce(r.color,n).coords;d[t*3]=b||0,d[t*3+1]=x||0,d[t*3+2]=S||0}t.bindBuffer(t.ARRAY_BUFFER,e.buffers.startPosition),t.bufferData(t.ARRAY_BUFFER,i,t.STATIC_DRAW),t.bindBuffer(t.ARRAY_BUFFER,e.buffers.velocity),t.bufferData(t.ARRAY_BUFFER,o,t.STATIC_DRAW),t.bindBuffer(t.ARRAY_BUFFER,e.buffers.startTime),t.bufferData(t.ARRAY_BUFFER,s,t.STATIC_DRAW),t.bindBuffer(t.ARRAY_BUFFER,e.buffers.lifetime),t.bufferData(t.ARRAY_BUFFER,c,t.STATIC_DRAW),t.bindBuffer(t.ARRAY_BUFFER,e.buffers.size),t.bufferData(t.ARRAY_BUFFER,l,t.STATIC_DRAW),t.bindBuffer(t.ARRAY_BUFFER,e.buffers.baseOpacity),t.bufferData(t.ARRAY_BUFFER,u,t.STATIC_DRAW),t.bindBuffer(t.ARRAY_BUFFER,e.buffers.color),t.bufferData(t.ARRAY_BUFFER,d,t.STATIC_DRAW)}function f(){let n=0,r=0;o.forEach(e=>{n=Math.max(n,e.config.width),r=Math.max(r,e.config.height)}),o.size===0&&(n=I.width,r=I.height),(e.width!==n*a||e.height!==r*a)&&(e.width=n*a,e.height=r*a,e.style.width=n+`px`,e.style.height=r+`px`),t.viewport(0,0,e.width,e.height)}function p(){t.useProgram(i),t.uniform2f(s.uniforms.resolution,e.width,e.height),t.uniformMatrix2fv(s.uniforms.rotationMatrices,!1,se()),t.enable(t.BLEND),t.blendFunc(t.ONE,t.ONE_MINUS_SRC_ALPHA),t.clearColor(0,0,0,0)}function m(e){c&&=(t.clear(t.COLOR_BUFFER_BIT),o.forEach(n=>{let r=(e-n.startTime)/1e3;t.uniform1f(s.uniforms.time,r),t.uniform1f(s.uniforms.canvasWidth,n.config.width*a),t.uniform1f(s.uniforms.canvasHeight,n.config.height*a),t.uniform1f(s.uniforms.accelerationFactor,n.config.accelerationFactor),t.uniform1f(s.uniforms.fadeInTime,n.config.fadeInTime),t.uniform1f(s.uniforms.fadeOutTime,n.config.fadeOutTime),t.uniform1f(s.uniforms.edgeFadeZone,n.config.edgeFadeZone*a),t.uniform2f(s.uniforms.spawnCenter,n.centerX*a,n.centerY*a),t.bindBuffer(t.ARRAY_BUFFER,n.buffers.startPosition),t.enableVertexAttribArray(s.attributes.startPosition),t.vertexAttribPointer(s.attributes.startPosition,2,t.FLOAT,!1,0,0),t.bindBuffer(t.ARRAY_BUFFER,n.buffers.velocity),t.enableVertexAttribArray(s.attributes.velocity),t.vertexAttribPointer(s.attributes.velocity,2,t.FLOAT,!1,0,0),t.bindBuffer(t.ARRAY_BUFFER,n.buffers.startTime),t.enableVertexAttribArray(s.attributes.startTime),t.vertexAttribPointer(s.attributes.startTime,1,t.FLOAT,!1,0,0),t.bindBuffer(t.ARRAY_BUFFER,n.buffers.lifetime),t.enableVertexAttribArray(s.attributes.lifetime),t.vertexAttribPointer(s.attributes.lifetime,1,t.FLOAT,!1,0,0),t.bindBuffer(t.ARRAY_BUFFER,n.buffers.size),t.enableVertexAttribArray(s.attributes.size),t.vertexAttribPointer(s.attributes.size,1,t.FLOAT,!1,0,0),t.bindBuffer(t.ARRAY_BUFFER,n.buffers.baseOpacity),t.enableVertexAttribArray(s.attributes.baseOpacity),t.vertexAttribPointer(s.attributes.baseOpacity,1,t.FLOAT,!1,0,0),t.bindBuffer(t.ARRAY_BUFFER,n.buffers.color),t.enableVertexAttribArray(s.attributes.color),t.vertexAttribPointer(s.attributes.color,3,t.FLOAT,!1,0,0),t.drawArrays(t.POINTS,0,n.config.particleCount)}),requestAnimationFrame(m))}function h(e){let n=u(),r={...I,...e},i={id:n,config:r,buffers:{startPosition:t.createBuffer(),velocity:t.createBuffer(),startTime:t.createBuffer(),lifetime:t.createBuffer(),size:t.createBuffer(),baseOpacity:t.createBuffer(),color:t.createBuffer()},startTime:performance.now(),seed:Math.floor(Math.random()*1e6),centerX:r.width/2+r.centerShift[0],centerY:r.height/2+r.centerShift[1],avgDistance:(r.width/2+r.height/2)/2};return o.set(n,i),d(i),f(),r.selfDestroyTime&&(i.selfDestroyTimeout=window.setTimeout(()=>{g(n)},r.selfDestroyTime*1e3)),o.size===1&&(p(),l=y.subscribe(()=>{let e=!y();e&&!c?c=requestAnimationFrame(m):!e&&c&&(cancelAnimationFrame(c),c=void 0)}),c=requestAnimationFrame(m)),()=>g(n)}function g(e){let n=o.get(e);n&&(n.selfDestroyTimeout&&clearTimeout(n.selfDestroyTimeout),Object.values(n.buffers).forEach(e=>{e&&t.deleteBuffer(e)}),o.delete(e),o.size===0&&_())}function _(){c!==void 0&&(cancelAnimationFrame(c),c=void 0),l?.(),o.clear(),t.deleteProgram(i),t.deleteShader(n),t.deleteShader(r),B.delete(e)}return{addSystem:h}}var re=`
    attribute vec2 a_startPosition;
    attribute vec2 a_velocity;
    attribute float a_startTime;
    attribute float a_lifetime;
    attribute float a_size;
    attribute float a_baseOpacity;
    attribute vec3 a_color;

    uniform vec2 u_resolution;
    uniform float u_time;
    uniform float u_canvasWidth;
    uniform float u_canvasHeight;
    uniform float u_accelerationFactor;
    uniform float u_fadeInTime;
    uniform float u_fadeOutTime;
    uniform float u_edgeFadeZone;
    uniform mat2 u_rotationMatrices[18];
    uniform vec2 u_spawnCenter;

    varying float v_opacity;
    varying vec3 v_color;

    void main() {
        float totalAge = u_time - a_startTime;
        float age = mod(totalAge, a_lifetime);

        // For the initial animation, fade in all particles
        float globalFadeIn = min(u_time / u_fadeInTime, 1.0);

        float lifeRatio = age / a_lifetime;

        // Calculate rotation based on completed lifecycles
        float lifecycleCount = floor(totalAge / a_lifetime);
        int rotationIndex = int(mod(lifecycleCount, 18.0));

        // Get rotation matrix
        mat2 rotationMatrix = u_rotationMatrices[rotationIndex];

        // Rotate start position around spawn center
        vec2 startOffset = a_startPosition - u_spawnCenter;
        vec2 rotatedStartOffset = rotationMatrix * startOffset;
        vec2 rotatedStartPosition = u_spawnCenter + rotatedStartOffset;

        // Apply rotation matrix to velocity
        vec2 rotatedVelocity = rotationMatrix * a_velocity;

        // Apply shoot-out effect: fast initial speed that slows down
        float speedMultiplier = 1.0 + u_accelerationFactor * exp(-3.0 * lifeRatio);

        vec2 position = rotatedStartPosition + rotatedVelocity * age * speedMultiplier;

        float opacity = 1.0;
        if (lifeRatio < u_fadeInTime / a_lifetime) {
            opacity = (lifeRatio * a_lifetime) / u_fadeInTime;
        } else if (lifeRatio > 1.0 - u_fadeOutTime / a_lifetime) {
            opacity = (1.0 - lifeRatio) * a_lifetime / u_fadeOutTime;
        }
        opacity *= a_baseOpacity * globalFadeIn;

        float distToLeft = position.x;
        float distToRight = u_canvasWidth - position.x;
        float distToTop = position.y;
        float distToBottom = u_canvasHeight - position.y;
        float distToEdge = min(min(distToLeft, distToRight), min(distToTop, distToBottom));

        if (distToEdge < u_edgeFadeZone) {
            opacity *= distToEdge / u_edgeFadeZone;
        }

        vec2 clipSpace = ((position / u_resolution) * 2.0 - 1.0) * vec2(1, -1);
        gl_Position = vec4(clipSpace, 0, 1);
        gl_PointSize = a_size;
        v_opacity = opacity;
        v_color = a_color;
    }
`,ie=`
    precision mediump float;

    varying float v_opacity;
    varying vec3 v_color;

    void main() {
        vec2 coord = gl_PointCoord - vec2(0.5);

        // Create a four-pointed star
        float absX = abs(coord.x);
        float absY = abs(coord.y);

        // Star parameters
        float innerSize = 0.12;    // Size of center square
        float armLength = 0.45;    // Length of star arms
        float armWidth = 0.08;     // Half-width of star arms at base

        float dist = 1.0; // Default to outside

        // Center square
        if (absX <= innerSize && absY <= innerSize) {
            dist = max(absX, absY) - innerSize;
        }
        // Horizontal arms (left and right points)
        else if (absY <= armWidth && absX <= armLength) {
            // Taper the arms - they get narrower toward the tips
            float normalizedX = (absX - innerSize) / (armLength - innerSize);
            float taperFactor = 1.0 - normalizedX * 0.8; // Taper to 20% of original width
            float currentArmWidth = armWidth * taperFactor;
            dist = absY - currentArmWidth;
        }
        // Vertical arms (top and bottom points)
        else if (absX <= armWidth && absY <= armLength) {
            // Taper the arms - they get narrower toward the tips
            float normalizedY = (absY - innerSize) / (armLength - innerSize);
            float taperFactor = 1.0 - normalizedY * 0.8; // Taper to 20% of original width
            float currentArmWidth = armWidth * taperFactor;
            dist = absX - currentArmWidth;
        }

        // Use smoothstep for anti-aliasing to reduce subpixel artifacts
        float alpha = 1.0 - smoothstep(-0.01, 0.01, dist);

        if (alpha <= 0.0) {
            discard;
        }

        gl_FragColor = vec4(v_color * v_opacity * alpha, v_opacity * alpha);
    }
`;function H(e,t,n){let r=e.createShader(t);if(r){if(e.shaderSource(r,n),e.compileShader(r),!e.getShaderParameter(r,e.COMPILE_STATUS))e.deleteShader(r);else return r}}function ae(e,t,n){let r=e.createProgram();if(r){if(e.attachShader(r,t),e.attachShader(r,n),e.linkProgram(r),!e.getProgramParameter(r,e.LINK_STATUS))e.deleteProgram(r);else return r}}var oe=class{seed;constructor(e){this.seed=e}next(){return this.seed=(this.seed*9301+49297)%233280,this.seed/233280}nextBetween(e,t){return e+(t-e)*this.next()}},U;function se(){if(!U){U=new Float32Array(72);for(let e=0;e<18;e++){let t=220*Math.PI/180*e,n=Math.cos(t),r=Math.sin(t);U[e*4]=n,U[e*4+1]=r,U[e*4+2]=-r,U[e*4+3]=n}}return U}function ce(e,t){if(`coords`in e)return e;let[n,r]=e,[i,a,o]=n.coords,[s,c,l]=r.coords;return S({space:`srgb`,coords:[t.nextBetween(i||0,s||0),t.nextBetween(a||0,c||0),t.nextBetween(o||0,l||0)]})}var le={sparkles:`JxY8hVTW`},ue={centerShift:[0,-36]},de=15,W=x(({color:e=`purple`,centerShift:t=ue.centerShift,isDisabled:n,className:r,onRequestAnimation:i})=>{let o=_(),s=_(0);return E(()=>{if(!n)return V(o.current,{color:P[`${e}Gradient`],centerShift:t})},[t,e,n]),C(()=>{i&&i(()=>{if(n)return;let r=Date.now();r-s.current<de||(s.current=r,V(o.current,{color:P[`${e}Gradient`],centerShift:t,...F}))})},[t,e,n,i]),a(`canvas`,{ref:o,className:g(le.sparkles,r)})}),G={root:`woZWPU7X`,preview:`-moeQylm`,previewHidden:`mGT1XdIL`,canvas:`fDA6MU2y`,ready:`UbJiz6U-`},K=x(({size:e})=>{let t=_(),n=s(c),[r,i]=b(),[o,u]=b(),d=n&&!o;if(C(()=>{if(!d)return;let e=t.current,n,r=!1;return D(async()=>{let{setupDiamond:e}=await import(`./diamond-DOarTS6t.js`);return{setupDiamond:e}},__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12]),import.meta.url).then(({setupDiamond:t})=>{r||(n=t(e,i,u))},u),()=>{r=!0,n?.()}},[d]),!d)return a(te,{tgsUrl:p.BlueDiamond,previewUrl:T.BlueDiamond,size:e,play:n,nonInteractive:!n});let f=Math.round(e*(window.devicePixelRatio||1));return l(`div`,{className:G.root,style:`width: ${e}px; height: ${e}px`,children:[a(`img`,{src:T.BlueDiamond3d,alt:``,draggable:!1,className:g(G.preview,r&&G.previewHidden)}),a(`canvas`,{ref:t,className:g(G.canvas,r&&G.ready),width:f,height:f,style:`width: ${e}px; height: ${e}px`})]})}),q={root:`QcfrGLdX`,star:`nDPg-zs5`,star_purple:`-f2S1Tk6`,starPurple:`-f2S1Tk6`},J=50;function fe({className:e,color:t,centerShift:i,onMouseMove:o}){let s=r(),c=_(),l=n(e=>{let t=e.currentTarget.getBoundingClientRect(),n=t.left+t.width/2+i[0],r=t.top+t.height/2+i[1],a=e.clientX-n,s=e.clientY-r,l=Math.max(-1,Math.min(1,a/J)),u=Math.max(-1,Math.min(1,s/J)),d=l*40,f=-u*40;O(()=>{c.current.style.transform=`scale(1.1) rotateX(${f}deg) rotateY(${d}deg)`}),o()}),u=n(()=>{O(()=>{c.current.style.transform=``})});return a(`div`,{className:g(q.root,e),onMouseMove:l,onMouseLeave:u,children:a(`div`,{ref:c,className:g(q.star,q[`star_${t}`]),role:`img`,"aria-label":s(`TelegramStars`)})})}var pe=x(fe),Y={root:`cK6KQXnQ`,"ai-egg":`ZP86O9Hy`,aiEgg:`ZP86O9Hy`,title:`xRm-Im3m`,description:`IQdQ9MU9`,particles:`_8ooQ3s8b`,stickerWrapper:`hHs2sTV-`,diamond3d:`tPAJ2-tU`,diamond3D:`tPAJ2-tU`,cocoon:`Rlhm9gZk`},me=new URL(`cocoon-BF0OzgfP.avif`,import.meta.url).href,X=8*i,he=130,Z={centerShift:[0,-36]};function ge({model:e,sticker:t,color:r,title:i,description:s,isDisabled:c,className:u,modelClassName:d,titleClassName:f}){let p=_(),m=_(),h=n(()=>{m.current?.()}),v=n(e=>{m.current=e});return l(`div`,{className:g(Y.root,Y[e],u),children:[a(W,{color:r,centerShift:Z.centerShift,isDisabled:c,className:Y.particles,onRequestAnimation:v}),e===`swaying-star`?a(pe,{className:d,color:r,centerShift:Z.centerShift,onMouseMove:h}):e===`ai-egg`?a(`img`,{src:me,alt:``,role:`presentation`,"aria-hidden":`true`,className:g(Y.cocoon,d),draggable:!1,onMouseMove:h}):e===`diamond-3d`?a(`div`,{className:g(Y.diamond3d,d),onMouseMove:h,children:a(K,{size:he})}):e===`sticker`&&t&&a(`div`,{ref:p,className:g(Y.stickerWrapper,d),style:`width: ${X}px; height: ${X}px`,onMouseMove:h,children:a(o,{containerRef:p,sticker:t,size:X,shouldPreloadPreview:!0,shouldLoop:!0})}),a(`h2`,{className:g(Y.title,f),children:i}),a(`div`,{className:Y.description,children:s})]})}var _e=x(ge),Q={table:`RMEi5Sgb`,cell:`AEl8NMjg`,title:`IypKoG1m`,value:`ZO-KCUSl`,fullWidth:`_1WIqSuNB`,chatItem:`J6it2-iy`,customPeerItem:`hCQ8wSNV`},ve=x(({tableData:t,className:r,onChatClick:i})=>{let{openChat:o}=e(),s=n(e=>{i?i(e):o({id:e})});if(!t?.length)return;function c(e){return typeof e==`object`&&`chatId`in e?a(A,{peerId:e.chatId,className:Q.chatItem,forceShowSelf:!0,withEmojiStatus:e.withEmojiStatus,clickArg:e.chatId,onClick:s}):typeof e==`object`&&`customPeer`in e?a(A,{customPeer:e.customPeer,className:g(Q.chatItem,Q.customPeerItem)}):e}return a(`div`,{className:g(Q.table,r),children:t.map(([e,t])=>l(w,{children:[!!e&&a(`div`,{className:g(Q.cell,Q.title),children:e}),a(`div`,{className:g(Q.cell,Q.value,!e&&Q.fullWidth),children:c(t)})]}))})}),$={root:`FEEwg5rl`,secondary:`_51eeI1vd`,topIcon:`_0fVPMdEi`,premiumGradient:`oEaPoig5`,content:`_7xJ2IMc7`,listItems:`_4Smlf3-h`,listItemTitle:`lPVHA-w3`,separator:`V6iMhrLh`},ye=x(({className:e,isOpen:n,listItemData:r,headerIconName:i,headerIconPremiumGradient:o,header:s,footer:c,buttonText:u,hasBackdrop:d,absoluteCloseButtonColor:f,withSeparator:p,isNativeDialog:m,contentClassName:h,onClose:_,onButtonClick:y})=>l(k,{isOpen:n,className:g($.root,e),contentClassName:g($.content,h),hasAbsoluteCloseButton:!0,isNativeDialog:m,absoluteCloseButtonColor:f||(d?`translucent-white`:void 0),onClose:_,children:[i&&a(`div`,{className:g($.topIcon,o&&$.premiumGradient),children:a(t,{name:i})}),s,a(`div`,{className:$.listItems,children:r?.map(([e,t,n])=>l(ee,{isStatic:!0,multiline:!0,icon:e,className:$.listItem,children:[a(`span`,{className:g(`title`,$.listItemTitle),children:t}),a(`span`,{className:`subtitle`,children:n})]}))}),p&&a(j,{className:$.separator}),c,!!u&&a(v,{onClick:y||_,children:u})]}));export{W as a,K as i,ve as n,M as o,_e as r,ye as t};
//# sourceMappingURL=TableAboutModal-nQY4BXgU.js.map