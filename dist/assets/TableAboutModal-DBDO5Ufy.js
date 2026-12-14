const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./diamond-4ho2ymxA.js","./index-Ccy6o-kq.js","./rolldown-runtime-BLXQ4ufn.js","./index-D72f85V2.css","./FullNameTitle-DLvgYBZT.js","./FullNameTitle-DmS8-xz2.css","./gpu-Df8hcWrr.js","./model-CcK-E3vF.js","./WalletAppIcon-B6ifa12s.js","./useTimeout-C-fFlgMb.js","./Modal-B1KUGjcS.js","./Modal-Com1ybXA.css","./WalletAppIcon-DFfXB7SE.css"])))=>i.map(i=>d[i]);
import{Bi as e,FA as t,Gl as n,IE as r,IO as i,Jp as a,KO as o,MO as s,NE as c,NO as l,Nf as u,PO as d,Pf as f,SC as p,SO as m,Ta as h,WO as g,Zi as _,_i as v,bO as y,c as b,f as x,kO as S,m as C,pO as w,s as T,wO as E,xO as D,yC as O}from"./index-Ccy6o-kq.js";import{l as k}from"./FullNameTitle-DLvgYBZT.js";import{t as A}from"./ListItem-Ry2Ctwu0.js";import{b as ee,v as j}from"./Modal-B1KUGjcS.js";import{w as M}from"./WalletAppIcon-B6ifa12s.js";var N=S(({ref:e,id:n,className:a,value:c,label:l,error:u,success:f,disabled:_,readOnly:v,placeholder:y,autoComplete:b,inputMode:S,maxLength:C,maxLengthIndicator:w,hasLengthIndicator:T,tabIndex:E,onChange:O,onInput:k,onKeyPress:A,onKeyDown:ee,onBlur:j,onPaste:M,noReplaceNewlines:N})=>{let P=i();e&&(P=e);let F=h(),I=u||f||l,L=r(`input-group`,c&&`touched`,u?`error`:f&&`success`,_&&`disabled`,v&&`disabled`,I&&`with-label`,a),R=i(),z=p(e=>{R.current=e.value,o(()=>{e.style.height=`0`,g(()=>{let t=e.scrollHeight;return()=>{e.style.height=`${t}px`}})})});d(()=>{let e=P.current;e&&e.value!==R.current&&z(e)},[c]);let B=s(e=>{let t=e.currentTarget;if(!N){let e=t.selectionEnd;t.value=t.value.replace(/\n/g,` `),t.selectionEnd=e}z(t),O?.(e)},[N,O]);return m(`div`,{className:L,dir:F.isRtl?`rtl`:void 0,children:[D(`textarea`,{ref:P,className:`form-control`,id:n,dir:`auto`,value:c||``,tabIndex:E,placeholder:y,maxLength:C,autoComplete:b,spellCheck:!t&&void 0,inputMode:S,disabled:_,readOnly:v,onChange:B,onInput:k,onKeyPress:A,onKeyDown:ee,onBlur:j,onPaste:M,"aria-label":I}),I&&D(`label`,{htmlFor:n,children:I}),(w||T&&C!==void 0)&&D(`div`,{className:`max-length-indicator`,children:D(x,{text:w||Math.max(0,C-(c||``).length).toString()})})]})}),P=c(`#0098EA`),F={blue:P,blueGradient:[c(`#0158AF`),c(`#67D0FF`)],purple:c(`#966FFE`),purpleGradient:[c(`#6B93FF`),c(`#E46ACE`)],gold:c(`#FFBF0A`),goldGradient:[c(`#FDEB32`),c(`#D75902`)]},I={particleCount:5,distanceLimit:1,fadeInTime:.05,minLifetime:3,maxLifetime:3,maxStartTimeDelay:0,selfDestroyTime:3,minSpawnRadius:5,maxSpawnRadius:50},L={width:350,height:230,particleCount:100,color:P,speed:18,baseSize:6,minSpawnRadius:35,maxSpawnRadius:70,distanceLimit:.7,fadeInTime:.25,fadeOutTime:1,minLifetime:4,maxLifetime:6,maxStartTimeDelay:3,edgeFadeZone:50,centerShift:[0,0],accelerationFactor:3,selfDestroyTime:0},R=.67,z=1.33,B=2.2,V=new Map;function H(e,t){let n=V.get(e);return n||(n=te(e),V.set(e,n)),n.addSystem(t)}function te(e){let t=e.getContext(`webgl`,{alpha:!0,antialias:!1,preserveDrawingBuffer:!1});if(!t)throw Error(`WebGL not supported`);let n=U(t,t.VERTEX_SHADER,ne),r=U(t,t.FRAGMENT_SHADER,re);if(!n||!r)throw Error(`Failed to create shaders`);let i=ie(t,n,r);if(!i)throw Error(`Failed to create shader program`);let a=window.devicePixelRatio||1,o=new Map,s={attributes:{startPosition:t.getAttribLocation(i,`a_startPosition`),velocity:t.getAttribLocation(i,`a_velocity`),startTime:t.getAttribLocation(i,`a_startTime`),lifetime:t.getAttribLocation(i,`a_lifetime`),size:t.getAttribLocation(i,`a_size`),baseOpacity:t.getAttribLocation(i,`a_baseOpacity`),color:t.getAttribLocation(i,`a_color`)},uniforms:{resolution:t.getUniformLocation(i,`u_resolution`),time:t.getUniformLocation(i,`u_time`),canvasWidth:t.getUniformLocation(i,`u_canvasWidth`),canvasHeight:t.getUniformLocation(i,`u_canvasHeight`),accelerationFactor:t.getUniformLocation(i,`u_accelerationFactor`),fadeInTime:t.getUniformLocation(i,`u_fadeInTime`),fadeOutTime:t.getUniformLocation(i,`u_fadeOutTime`),edgeFadeZone:t.getUniformLocation(i,`u_edgeFadeZone`),rotationMatrices:t.getUniformLocation(i,`u_rotationMatrices`),spawnCenter:t.getUniformLocation(i,`u_spawnCenter`)}},c,l;function u(e){let n=new ae(e.seed),{config:r}=e,i=new Float32Array(r.particleCount*2),o=new Float32Array(r.particleCount*2),s=new Float32Array(r.particleCount),c=new Float32Array(r.particleCount),l=new Float32Array(r.particleCount),u=new Float32Array(r.particleCount),d=new Float32Array(r.particleCount*3);for(let t=0;t<r.particleCount;t++){let f=n.next()*Math.PI*2,p=n.nextBetween(r.minSpawnRadius,r.maxSpawnRadius),m=Math.cos(f),h=Math.sin(f),g=e.centerX+m*p,_=e.centerY+h*p;i[t*2]=g*a,i[t*2+1]=_*a,c[t]=n.nextBetween(r.minLifetime,r.maxLifetime),s[t]=n.next()*r.maxStartTimeDelay;let v=n.nextBetween(e.avgDistance*r.distanceLimit*.5,e.avgDistance*r.distanceLimit)/c[t]*a;o[t*2]=m*v,o[t*2+1]=h*v;let y=n.next();y<.3?l[t]=r.baseSize*R*a:y<.7?l[t]=r.baseSize*z*a:l[t]=r.baseSize*B*a,u[t]=n.nextBetween(.3,.8);let[b,x,S]=se(r.color,n).coords;d[t*3]=b||0,d[t*3+1]=x||0,d[t*3+2]=S||0}t.bindBuffer(t.ARRAY_BUFFER,e.buffers.startPosition),t.bufferData(t.ARRAY_BUFFER,i,t.STATIC_DRAW),t.bindBuffer(t.ARRAY_BUFFER,e.buffers.velocity),t.bufferData(t.ARRAY_BUFFER,o,t.STATIC_DRAW),t.bindBuffer(t.ARRAY_BUFFER,e.buffers.startTime),t.bufferData(t.ARRAY_BUFFER,s,t.STATIC_DRAW),t.bindBuffer(t.ARRAY_BUFFER,e.buffers.lifetime),t.bufferData(t.ARRAY_BUFFER,c,t.STATIC_DRAW),t.bindBuffer(t.ARRAY_BUFFER,e.buffers.size),t.bufferData(t.ARRAY_BUFFER,l,t.STATIC_DRAW),t.bindBuffer(t.ARRAY_BUFFER,e.buffers.baseOpacity),t.bufferData(t.ARRAY_BUFFER,u,t.STATIC_DRAW),t.bindBuffer(t.ARRAY_BUFFER,e.buffers.color),t.bufferData(t.ARRAY_BUFFER,d,t.STATIC_DRAW)}function d(){let n=0,r=0;o.forEach(e=>{n=Math.max(n,e.config.width),r=Math.max(r,e.config.height)}),o.size===0&&(n=L.width,r=L.height),(e.width!==n*a||e.height!==r*a)&&(e.width=n*a,e.height=r*a,e.style.width=n+`px`,e.style.height=r+`px`),t.viewport(0,0,e.width,e.height)}function f(){t.useProgram(i),t.uniform2f(s.uniforms.resolution,e.width,e.height),t.uniformMatrix2fv(s.uniforms.rotationMatrices,!1,oe()),t.enable(t.BLEND),t.blendFunc(t.ONE,t.ONE_MINUS_SRC_ALPHA),t.clearColor(0,0,0,0)}function p(e){c&&=(t.clear(t.COLOR_BUFFER_BIT),o.forEach(n=>{let r=(e-n.startTime)/1e3;t.uniform1f(s.uniforms.time,r),t.uniform1f(s.uniforms.canvasWidth,n.config.width*a),t.uniform1f(s.uniforms.canvasHeight,n.config.height*a),t.uniform1f(s.uniforms.accelerationFactor,n.config.accelerationFactor),t.uniform1f(s.uniforms.fadeInTime,n.config.fadeInTime),t.uniform1f(s.uniforms.fadeOutTime,n.config.fadeOutTime),t.uniform1f(s.uniforms.edgeFadeZone,n.config.edgeFadeZone*a),t.uniform2f(s.uniforms.spawnCenter,n.centerX*a,n.centerY*a),t.bindBuffer(t.ARRAY_BUFFER,n.buffers.startPosition),t.enableVertexAttribArray(s.attributes.startPosition),t.vertexAttribPointer(s.attributes.startPosition,2,t.FLOAT,!1,0,0),t.bindBuffer(t.ARRAY_BUFFER,n.buffers.velocity),t.enableVertexAttribArray(s.attributes.velocity),t.vertexAttribPointer(s.attributes.velocity,2,t.FLOAT,!1,0,0),t.bindBuffer(t.ARRAY_BUFFER,n.buffers.startTime),t.enableVertexAttribArray(s.attributes.startTime),t.vertexAttribPointer(s.attributes.startTime,1,t.FLOAT,!1,0,0),t.bindBuffer(t.ARRAY_BUFFER,n.buffers.lifetime),t.enableVertexAttribArray(s.attributes.lifetime),t.vertexAttribPointer(s.attributes.lifetime,1,t.FLOAT,!1,0,0),t.bindBuffer(t.ARRAY_BUFFER,n.buffers.size),t.enableVertexAttribArray(s.attributes.size),t.vertexAttribPointer(s.attributes.size,1,t.FLOAT,!1,0,0),t.bindBuffer(t.ARRAY_BUFFER,n.buffers.baseOpacity),t.enableVertexAttribArray(s.attributes.baseOpacity),t.vertexAttribPointer(s.attributes.baseOpacity,1,t.FLOAT,!1,0,0),t.bindBuffer(t.ARRAY_BUFFER,n.buffers.color),t.enableVertexAttribArray(s.attributes.color),t.vertexAttribPointer(s.attributes.color,3,t.FLOAT,!1,0,0),t.drawArrays(t.POINTS,0,n.config.particleCount)}),requestAnimationFrame(p))}function m(e){let n=E(),r={...L,...e},i={id:n,config:r,buffers:{startPosition:t.createBuffer(),velocity:t.createBuffer(),startTime:t.createBuffer(),lifetime:t.createBuffer(),size:t.createBuffer(),baseOpacity:t.createBuffer(),color:t.createBuffer()},startTime:performance.now(),seed:Math.floor(Math.random()*1e6),centerX:r.width/2+r.centerShift[0],centerY:r.height/2+r.centerShift[1],avgDistance:(r.width/2+r.height/2)/2};return o.set(n,i),u(i),d(),r.selfDestroyTime&&(i.selfDestroyTimeout=window.setTimeout(()=>{h(n)},r.selfDestroyTime*1e3)),o.size===1&&(f(),l=_.subscribe(()=>{let e=!_();e&&!c?c=requestAnimationFrame(p):!e&&c&&(cancelAnimationFrame(c),c=void 0)}),c=requestAnimationFrame(p)),()=>h(n)}function h(e){let n=o.get(e);n&&(n.selfDestroyTimeout&&clearTimeout(n.selfDestroyTimeout),Object.values(n.buffers).forEach(e=>{e&&t.deleteBuffer(e)}),o.delete(e),o.size===0&&g())}function g(){c!==void 0&&(cancelAnimationFrame(c),c=void 0),l?.(),o.clear(),t.deleteProgram(i),t.deleteShader(n),t.deleteShader(r),V.delete(e)}return{addSystem:m}}var ne=`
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
`,re=`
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
`;function U(e,t,n){let r=e.createShader(t);if(r){if(e.shaderSource(r,n),e.compileShader(r),!e.getShaderParameter(r,e.COMPILE_STATUS))e.deleteShader(r);else return r}}function ie(e,t,n){let r=e.createProgram();if(r){if(e.attachShader(r,t),e.attachShader(r,n),e.linkProgram(r),!e.getProgramParameter(r,e.LINK_STATUS))e.deleteProgram(r);else return r}}var ae=class{seed;constructor(e){this.seed=e}next(){return this.seed=(this.seed*9301+49297)%233280,this.seed/233280}nextBetween(e,t){return e+(t-e)*this.next()}},W;function oe(){if(!W){W=new Float32Array(72);for(let e=0;e<18;e++){let t=220*Math.PI/180*e,n=Math.cos(t),r=Math.sin(t);W[e*4]=n,W[e*4+1]=r,W[e*4+2]=-r,W[e*4+3]=n}}return W}function se(e,t){if(`coords`in e)return e;let[n,r]=e,[i,a,o]=n.coords,[s,l,u]=r.coords;return c({space:`srgb`,coords:[t.nextBetween(i||0,s||0),t.nextBetween(a||0,l||0),t.nextBetween(o||0,u||0)]})}var ce={sparkles:`JxY8hVTW`},le={centerShift:[0,-36]},ue=15,G=S(({color:e=`purple`,centerShift:t=le.centerShift,isDisabled:n,className:a,onRequestAnimation:o})=>{let s=i(),c=i(0);return d(()=>{if(!n)return H(s.current,{color:F[`${e}Gradient`],centerShift:t})},[t,e,n]),l(()=>{o&&o(()=>{if(n)return;let r=Date.now();r-c.current<ue||(c.current=r,H(s.current,{color:F[`${e}Gradient`],centerShift:t,...I}))})},[t,e,n,o]),D(`canvas`,{ref:s,className:r(ce.sparkles,a)})}),K={root:`woZWPU7X`,preview:`-moeQylm`,previewHidden:`mGT1XdIL`,canvas:`fDA6MU2y`,ready:`UbJiz6U-`},q=S(({size:t})=>{let n=i(),o=f(a),[s,c]=e(),[u,d]=e(),p=o&&!u;if(l(()=>{if(!p)return;let e=n.current,t,r=!1;return O(async()=>{let{setupDiamond:e}=await import(`./diamond-4ho2ymxA.js`);return{setupDiamond:e}},__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12]),import.meta.url).then(({setupDiamond:n})=>{r||(t=n(e,c,d))},d),()=>{r=!0,t?.()}},[p]),!p)return D(ee,{tgsUrl:b.BlueDiamond,previewUrl:T.BlueDiamond,size:t,play:o,nonInteractive:!o});let h=Math.round(t*(window.devicePixelRatio||1));return m(`div`,{className:K.root,style:`width: ${t}px; height: ${t}px`,children:[D(`img`,{src:T.BlueDiamond3d,alt:``,draggable:!1,className:r(K.preview,s&&K.previewHidden)}),D(`canvas`,{ref:n,className:r(K.canvas,s&&K.ready),width:h,height:h,style:`width: ${t}px; height: ${t}px`})]})}),J={root:`QcfrGLdX`,star:`nDPg-zs5`,star_purple:`-f2S1Tk6`,starPurple:`-f2S1Tk6`},Y=50;function de({className:e,color:t,centerShift:n,onMouseMove:a}){let s=h(),c=i(),l=p(e=>{let t=e.currentTarget.getBoundingClientRect(),r=t.left+t.width/2+n[0],i=t.top+t.height/2+n[1],s=e.clientX-r,l=e.clientY-i,u=Math.max(-1,Math.min(1,s/Y)),d=Math.max(-1,Math.min(1,l/Y)),f=u*40,p=-d*40;o(()=>{c.current.style.transform=`scale(1.1) rotateX(${p}deg) rotateY(${f}deg)`}),a()}),u=p(()=>{o(()=>{c.current.style.transform=``})});return D(`div`,{className:r(J.root,e),onMouseMove:l,onMouseLeave:u,children:D(`div`,{ref:c,className:r(J.star,J[`star_${t}`]),role:`img`,"aria-label":s(`TelegramStars`)})})}var fe=S(de),X={root:`cK6KQXnQ`,"ai-egg":`ZP86O9Hy`,aiEgg:`ZP86O9Hy`,title:`xRm-Im3m`,description:`IQdQ9MU9`,particles:`_8ooQ3s8b`,stickerWrapper:`hHs2sTV-`,diamond3d:`tPAJ2-tU`,diamond3D:`tPAJ2-tU`,cocoon:`Rlhm9gZk`},pe=new URL(`cocoon-BF0OzgfP.avif`,import.meta.url).href,Z=8*n,me=130,he={centerShift:[0,-36]};function ge({model:e,sticker:t,color:n,title:a,description:o,isDisabled:s,className:c,modelClassName:l,titleClassName:u}){let d=i(),f=i(),h=p(()=>{f.current?.()}),g=p(e=>{f.current=e});return m(`div`,{className:r(X.root,X[e],c),children:[D(G,{color:n,centerShift:he.centerShift,isDisabled:s,className:X.particles,onRequestAnimation:g}),e===`swaying-star`?D(fe,{className:l,color:n,centerShift:he.centerShift,onMouseMove:h}):e===`ai-egg`?D(`img`,{src:pe,alt:``,role:`presentation`,"aria-hidden":`true`,className:r(X.cocoon,l),draggable:!1,onMouseMove:h}):e===`diamond-3d`?D(`div`,{className:r(X.diamond3d,l),onMouseMove:h,children:D(q,{size:me})}):e===`sticker`&&t&&D(`div`,{ref:d,className:r(X.stickerWrapper,l),style:`width: ${Z}px; height: ${Z}px`,onMouseMove:h,children:D(v,{containerRef:d,sticker:t,size:Z,shouldPreloadPreview:!0,shouldLoop:!0})}),D(`h2`,{className:r(X.title,u),children:a}),D(`div`,{className:X.description,children:o})]})}var _e=S(ge),Q={table:`RMEi5Sgb`,cell:`AEl8NMjg`,title:`IypKoG1m`,value:`ZO-KCUSl`,fullWidth:`_1WIqSuNB`,chatItem:`J6it2-iy`,customPeerItem:`hCQ8wSNV`},ve=S(({tableData:e,className:t,onChatClick:n})=>{let{openChat:i}=w(),a=p(e=>{n?n(e):i({id:e})});if(!e?.length)return;function o(e){return typeof e==`object`&&`chatId`in e?D(j,{peerId:e.chatId,className:Q.chatItem,forceShowSelf:!0,withEmojiStatus:e.withEmojiStatus,clickArg:e.chatId,onClick:a}):typeof e==`object`&&`customPeer`in e?D(j,{customPeer:e.customPeer,className:r(Q.chatItem,Q.customPeerItem)}):e}return D(`div`,{className:r(Q.table,t),children:e.map(([e,t])=>m(y,{children:[!!e&&D(`div`,{className:r(Q.cell,Q.title),children:e}),D(`div`,{className:r(Q.cell,Q.value,!e&&Q.fullWidth),children:o(t)})]}))})}),$={root:`FEEwg5rl`,secondary:`_51eeI1vd`,topIcon:`_0fVPMdEi`,premiumGradient:`oEaPoig5`,content:`_7xJ2IMc7`,listItems:`_4Smlf3-h`,listItemTitle:`lPVHA-w3`,separator:`V6iMhrLh`},ye=S(({className:e,isOpen:t,listItemData:n,headerIconName:i,headerIconPremiumGradient:a,header:o,footer:s,buttonText:c,hasBackdrop:l,absoluteCloseButtonColor:d,withSeparator:f,isNativeDialog:p,contentClassName:h,onClose:g,onButtonClick:_})=>m(k,{isOpen:t,className:r($.root,e),contentClassName:r($.content,h),hasAbsoluteCloseButton:!0,isNativeDialog:p,absoluteCloseButtonColor:d||(l?`translucent-white`:void 0),onClose:g,children:[i&&D(`div`,{className:r($.topIcon,a&&$.premiumGradient),children:D(u,{name:i})}),o,D(`div`,{className:$.listItems,children:n?.map(([e,t,n])=>m(A,{isStatic:!0,multiline:!0,icon:e,className:$.listItem,children:[D(`span`,{className:r(`title`,$.listItemTitle),children:t}),D(`span`,{className:`subtitle`,children:n})]}))}),f&&D(M,{className:$.separator}),s,!!c&&D(C,{onClick:_||g,children:c})]}));export{G as a,q as i,ve as n,N as o,_e as r,ye as t};
//# sourceMappingURL=TableAboutModal-DBDO5Ufy.js.map