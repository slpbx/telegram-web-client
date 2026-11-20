const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./diamond-BuCJJUw8.js","./teact-B5TMha6E.js","./core-wqAUrhUS.js","./rolldown-runtime-hePW80VL.js","./useBackgroundMode-DVNavCfN.js","./math-BFWfKrQs.js","./animation-DqFFpKCu.js","./FullNameTitle-DxpckuZt.js","./InputText-FyiH-kCM.js","./colors-CbOBbIAH.js","./buffer-CJ4aTzVB.js","./base64-NShRejUv.js","./preload-helper-CRzLMJPS.js","./usePriorityPlaybackCheck-CozvUZV_.js","./InputText-CmlujDKi.css","./Transition-DzE4saPH.js","./gpuCanvas-D4mRx7Pb.js","./device-DtUaxcTW.js","./Transition-Cj4B4ITA.css","./FullNameTitle-DJnmq8Dr.css","./WalletAppIcon-CARH4BET.js","./PasswordForm-CWR-5OGO.js","./Modal-D1gcCh7w.js","./index-g_sQqFeS.js","./useMultiaccountInfo-CoFrsJG3.js","./captureEscKeyListener-BnBoijL5.js","./registry-yNpkc6pj.js","./cycleRestrict-Bb2qNUJe.js","./messageSummary-DGTv0yMt.js","./Checkbox-JC5youUb.js","./codeLanguages-CQGpvknJ.js","./useModuleLoader-DQJVoEkW.js","./Checkbox-BHMhHuvQ.css","./index-B_NR4PfR.css","./Modal-O-QVlnfS.css","./WalletAppIcon-DOlZ15vj.css","./model-X_FhpqS2.js","./gpu-BdYNpt7H.js"])))=>i.map(i=>d[i]);
import{At as e,Eh as t,Fh as n,G as r,I as i,Im as a,Nh as o,Ph as s,Tn as c,kt as l,m as u,n as d,p as f,r as p}from"./InputText-FyiH-kCM.js";import{C as m,N as h,b as g,f as _,j as v,ur as y,v as b,x}from"./teact-B5TMha6E.js";import{E as S,mt as C}from"./colors-CbOBbIAH.js";import{i as w,t as T}from"./useBackgroundMode-DVNavCfN.js";import{t as E}from"./preload-helper-CRzLMJPS.js";import{St as D,V as O,d as k}from"./Transition-DzE4saPH.js";import{l as A}from"./FullNameTitle-DxpckuZt.js";import{t as j}from"./ListItem-CwWFzJR2.js";import{v as M}from"./Modal-D1gcCh7w.js";import{w as ee}from"./WalletAppIcon-CARH4BET.js";var N=_(({ref:e,id:t,className:i,value:o,label:c,error:l,success:u,disabled:f,readOnly:p,placeholder:g,autoComplete:_,inputMode:S,maxLength:C,maxLengthIndicator:T,hasLengthIndicator:E,tabIndex:D,onChange:O,onInput:k,onKeyPress:A,onKeyDown:j,onBlur:M,onPaste:ee,noReplaceNewlines:N})=>{let P=m();e&&(P=e);let F=r(),I=l||u||c,L=a(`input-group`,o&&`touched`,l?`error`:u&&`success`,f&&`disabled`,p&&`disabled`,I&&`with-label`,i),R=m(),z=w(e=>{R.current=e.value,h(()=>{e.style.height=`0`,v(()=>{let t=e.scrollHeight;return()=>{e.style.height=`${t}px`}})})});x(()=>{let e=P.current;e&&e.value!==R.current&&z(e)},[o]);let B=b(e=>{let t=e.currentTarget;if(!N){let e=t.selectionEnd;t.value=t.value.replace(/\n/g,` `),t.selectionEnd=e}z(t),O?.(e)},[N,O]);return n(`div`,{className:L,dir:F.isRtl?`rtl`:void 0,children:[s(`textarea`,{ref:P,className:`form-control`,id:t,dir:`auto`,value:o||``,tabIndex:D,placeholder:g,maxLength:C,autoComplete:_,spellCheck:!y&&void 0,inputMode:S,disabled:f,readOnly:p,onChange:B,onInput:k,onKeyPress:A,onKeyDown:j,onBlur:M,onPaste:ee,"aria-label":I}),I&&s(`label`,{htmlFor:t,children:I}),(T||E&&C!==void 0)&&s(`div`,{className:`max-length-indicator`,children:s(d,{text:T||Math.max(0,C-(o||``).length).toString()})})]})}),P=S(`#0098EA`),F={blue:P,blueGradient:[S(`#0158AF`),S(`#67D0FF`)],purple:S(`#966FFE`),purpleGradient:[S(`#6B93FF`),S(`#E46ACE`)],gold:S(`#FFBF0A`),goldGradient:[S(`#FDEB32`),S(`#D75902`)]},I={particleCount:5,distanceLimit:1,fadeInTime:.05,minLifetime:3,maxLifetime:3,maxStartTimeDelay:0,selfDestroyTime:3,minSpawnRadius:5,maxSpawnRadius:50},L={width:350,height:230,particleCount:100,color:P,speed:18,baseSize:6,minSpawnRadius:35,maxSpawnRadius:70,distanceLimit:.7,fadeInTime:.25,fadeOutTime:1,minLifetime:4,maxLifetime:6,maxStartTimeDelay:3,edgeFadeZone:50,centerShift:[0,0],accelerationFactor:3,selfDestroyTime:0},R=.67,z=1.33,B=2.2,V=new Map;function H(e,t){let n=V.get(e);return n||(n=te(e),V.set(e,n)),n.addSystem(t)}function te(e){let t=e.getContext(`webgl`,{alpha:!0,antialias:!1,preserveDrawingBuffer:!1});if(!t)throw Error(`WebGL not supported`);let n=U(t,t.VERTEX_SHADER,ne),r=U(t,t.FRAGMENT_SHADER,re);if(!n||!r)throw Error(`Failed to create shaders`);let i=ie(t,n,r);if(!i)throw Error(`Failed to create shader program`);let a=window.devicePixelRatio||1,o=new Map,s={attributes:{startPosition:t.getAttribLocation(i,`a_startPosition`),velocity:t.getAttribLocation(i,`a_velocity`),startTime:t.getAttribLocation(i,`a_startTime`),lifetime:t.getAttribLocation(i,`a_lifetime`),size:t.getAttribLocation(i,`a_size`),baseOpacity:t.getAttribLocation(i,`a_baseOpacity`),color:t.getAttribLocation(i,`a_color`)},uniforms:{resolution:t.getUniformLocation(i,`u_resolution`),time:t.getUniformLocation(i,`u_time`),canvasWidth:t.getUniformLocation(i,`u_canvasWidth`),canvasHeight:t.getUniformLocation(i,`u_canvasHeight`),accelerationFactor:t.getUniformLocation(i,`u_accelerationFactor`),fadeInTime:t.getUniformLocation(i,`u_fadeInTime`),fadeOutTime:t.getUniformLocation(i,`u_fadeOutTime`),edgeFadeZone:t.getUniformLocation(i,`u_edgeFadeZone`),rotationMatrices:t.getUniformLocation(i,`u_rotationMatrices`),spawnCenter:t.getUniformLocation(i,`u_spawnCenter`)}},c,l;function u(e){let n=new ae(e.seed),{config:r}=e,i=new Float32Array(r.particleCount*2),o=new Float32Array(r.particleCount*2),s=new Float32Array(r.particleCount),c=new Float32Array(r.particleCount),l=new Float32Array(r.particleCount),u=new Float32Array(r.particleCount),d=new Float32Array(r.particleCount*3);for(let t=0;t<r.particleCount;t++){let f=n.next()*Math.PI*2,p=n.nextBetween(r.minSpawnRadius,r.maxSpawnRadius),m=Math.cos(f),h=Math.sin(f),g=e.centerX+m*p,_=e.centerY+h*p;i[t*2]=g*a,i[t*2+1]=_*a,c[t]=n.nextBetween(r.minLifetime,r.maxLifetime),s[t]=n.next()*r.maxStartTimeDelay;let v=n.nextBetween(e.avgDistance*r.distanceLimit*.5,e.avgDistance*r.distanceLimit)/c[t]*a;o[t*2]=m*v,o[t*2+1]=h*v;let y=n.next();y<.3?l[t]=r.baseSize*R*a:y<.7?l[t]=r.baseSize*z*a:l[t]=r.baseSize*B*a,u[t]=n.nextBetween(.3,.8);let[b,x,S]=se(r.color,n).coords;d[t*3]=b||0,d[t*3+1]=x||0,d[t*3+2]=S||0}t.bindBuffer(t.ARRAY_BUFFER,e.buffers.startPosition),t.bufferData(t.ARRAY_BUFFER,i,t.STATIC_DRAW),t.bindBuffer(t.ARRAY_BUFFER,e.buffers.velocity),t.bufferData(t.ARRAY_BUFFER,o,t.STATIC_DRAW),t.bindBuffer(t.ARRAY_BUFFER,e.buffers.startTime),t.bufferData(t.ARRAY_BUFFER,s,t.STATIC_DRAW),t.bindBuffer(t.ARRAY_BUFFER,e.buffers.lifetime),t.bufferData(t.ARRAY_BUFFER,c,t.STATIC_DRAW),t.bindBuffer(t.ARRAY_BUFFER,e.buffers.size),t.bufferData(t.ARRAY_BUFFER,l,t.STATIC_DRAW),t.bindBuffer(t.ARRAY_BUFFER,e.buffers.baseOpacity),t.bufferData(t.ARRAY_BUFFER,u,t.STATIC_DRAW),t.bindBuffer(t.ARRAY_BUFFER,e.buffers.color),t.bufferData(t.ARRAY_BUFFER,d,t.STATIC_DRAW)}function d(){let n=0,r=0;o.forEach(e=>{n=Math.max(n,e.config.width),r=Math.max(r,e.config.height)}),o.size===0&&(n=L.width,r=L.height),(e.width!==n*a||e.height!==r*a)&&(e.width=n*a,e.height=r*a,e.style.width=n+`px`,e.style.height=r+`px`),t.viewport(0,0,e.width,e.height)}function f(){t.useProgram(i),t.uniform2f(s.uniforms.resolution,e.width,e.height),t.uniformMatrix2fv(s.uniforms.rotationMatrices,!1,oe()),t.enable(t.BLEND),t.blendFunc(t.ONE,t.ONE_MINUS_SRC_ALPHA),t.clearColor(0,0,0,0)}function p(e){c&&=(t.clear(t.COLOR_BUFFER_BIT),o.forEach(n=>{let r=(e-n.startTime)/1e3;t.uniform1f(s.uniforms.time,r),t.uniform1f(s.uniforms.canvasWidth,n.config.width*a),t.uniform1f(s.uniforms.canvasHeight,n.config.height*a),t.uniform1f(s.uniforms.accelerationFactor,n.config.accelerationFactor),t.uniform1f(s.uniforms.fadeInTime,n.config.fadeInTime),t.uniform1f(s.uniforms.fadeOutTime,n.config.fadeOutTime),t.uniform1f(s.uniforms.edgeFadeZone,n.config.edgeFadeZone*a),t.uniform2f(s.uniforms.spawnCenter,n.centerX*a,n.centerY*a),t.bindBuffer(t.ARRAY_BUFFER,n.buffers.startPosition),t.enableVertexAttribArray(s.attributes.startPosition),t.vertexAttribPointer(s.attributes.startPosition,2,t.FLOAT,!1,0,0),t.bindBuffer(t.ARRAY_BUFFER,n.buffers.velocity),t.enableVertexAttribArray(s.attributes.velocity),t.vertexAttribPointer(s.attributes.velocity,2,t.FLOAT,!1,0,0),t.bindBuffer(t.ARRAY_BUFFER,n.buffers.startTime),t.enableVertexAttribArray(s.attributes.startTime),t.vertexAttribPointer(s.attributes.startTime,1,t.FLOAT,!1,0,0),t.bindBuffer(t.ARRAY_BUFFER,n.buffers.lifetime),t.enableVertexAttribArray(s.attributes.lifetime),t.vertexAttribPointer(s.attributes.lifetime,1,t.FLOAT,!1,0,0),t.bindBuffer(t.ARRAY_BUFFER,n.buffers.size),t.enableVertexAttribArray(s.attributes.size),t.vertexAttribPointer(s.attributes.size,1,t.FLOAT,!1,0,0),t.bindBuffer(t.ARRAY_BUFFER,n.buffers.baseOpacity),t.enableVertexAttribArray(s.attributes.baseOpacity),t.vertexAttribPointer(s.attributes.baseOpacity,1,t.FLOAT,!1,0,0),t.bindBuffer(t.ARRAY_BUFFER,n.buffers.color),t.enableVertexAttribArray(s.attributes.color),t.vertexAttribPointer(s.attributes.color,3,t.FLOAT,!1,0,0),t.drawArrays(t.POINTS,0,n.config.particleCount)}),requestAnimationFrame(p))}function m(e){let n=C(),r={...L,...e},i={id:n,config:r,buffers:{startPosition:t.createBuffer(),velocity:t.createBuffer(),startTime:t.createBuffer(),lifetime:t.createBuffer(),size:t.createBuffer(),baseOpacity:t.createBuffer(),color:t.createBuffer()},startTime:performance.now(),seed:Math.floor(Math.random()*1e6),centerX:r.width/2+r.centerShift[0],centerY:r.height/2+r.centerShift[1],avgDistance:(r.width/2+r.height/2)/2};return o.set(n,i),u(i),d(),r.selfDestroyTime&&(i.selfDestroyTimeout=window.setTimeout(()=>{h(n)},r.selfDestroyTime*1e3)),o.size===1&&(f(),l=T.subscribe(()=>{let e=!T();e&&!c?c=requestAnimationFrame(p):!e&&c&&(cancelAnimationFrame(c),c=void 0)}),c=requestAnimationFrame(p)),()=>h(n)}function h(e){let n=o.get(e);n&&(n.selfDestroyTimeout&&clearTimeout(n.selfDestroyTimeout),Object.values(n.buffers).forEach(e=>{e&&t.deleteBuffer(e)}),o.delete(e),o.size===0&&g())}function g(){c!==void 0&&(cancelAnimationFrame(c),c=void 0),l?.(),o.clear(),t.deleteProgram(i),t.deleteShader(n),t.deleteShader(r),V.delete(e)}return{addSystem:m}}var ne=`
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
`;function U(e,t,n){let r=e.createShader(t);if(r){if(e.shaderSource(r,n),e.compileShader(r),!e.getShaderParameter(r,e.COMPILE_STATUS))e.deleteShader(r);else return r}}function ie(e,t,n){let r=e.createProgram();if(r){if(e.attachShader(r,t),e.attachShader(r,n),e.linkProgram(r),!e.getProgramParameter(r,e.LINK_STATUS))e.deleteProgram(r);else return r}}var ae=class{seed;constructor(e){this.seed=e}next(){return this.seed=(this.seed*9301+49297)%233280,this.seed/233280}nextBetween(e,t){return e+(t-e)*this.next()}},W;function oe(){if(!W){W=new Float32Array(72);for(let e=0;e<18;e++){let t=220*Math.PI/180*e,n=Math.cos(t),r=Math.sin(t);W[e*4]=n,W[e*4+1]=r,W[e*4+2]=-r,W[e*4+3]=n}}return W}function se(e,t){if(`coords`in e)return e;let[n,r]=e,[i,a,o]=n.coords,[s,c,l]=r.coords;return S({space:`srgb`,coords:[t.nextBetween(i||0,s||0),t.nextBetween(a||0,c||0),t.nextBetween(o||0,l||0)]})}var ce={sparkles:`JxY8hVTW`},le={centerShift:[0,-36]},ue=15,G=_(({color:e=`purple`,centerShift:t=le.centerShift,isDisabled:n,className:r,onRequestAnimation:i})=>{let o=m(),c=m(0);return x(()=>{if(!n)return H(o.current,{color:F[`${e}Gradient`],centerShift:t})},[t,e,n]),g(()=>{i&&i(()=>{if(n)return;let r=Date.now();r-c.current<ue||(c.current=r,H(o.current,{color:F[`${e}Gradient`],centerShift:t,...I}))})},[t,e,n,i]),s(`canvas`,{ref:o,className:a(ce.sparkles,r)})}),K={root:`woZWPU7X`,preview:`-moeQylm`,previewHidden:`mGT1XdIL`,canvas:`fDA6MU2y`,ready:`UbJiz6U-`},q=_(({size:t})=>{let r=m(),o=e(c),[l,d]=i(),[p,h]=i(),_=o&&!p;if(g(()=>{if(!_)return;let e=r.current,t,n=!1;return E(async()=>{let{setupDiamond:e}=await import(`./diamond-BuCJJUw8.js`);return{setupDiamond:e}},__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37]),import.meta.url).then(({setupDiamond:r})=>{n||(t=r(e,d,h))},h),()=>{n=!0,t?.()}},[_]),!_)return s(k,{tgsUrl:u.BlueDiamond,previewUrl:f.BlueDiamond,size:t,play:o,nonInteractive:!o});let v=Math.round(t*(window.devicePixelRatio||1));return n(`div`,{className:K.root,style:`width: ${t}px; height: ${t}px`,children:[s(`img`,{src:f.BlueDiamond3d,alt:``,draggable:!1,className:a(K.preview,l&&K.previewHidden)}),s(`canvas`,{ref:r,className:a(K.canvas,l&&K.ready),width:v,height:v,style:`width: ${t}px; height: ${t}px`})]})}),J={root:`QcfrGLdX`,star:`nDPg-zs5`,star_purple:`-f2S1Tk6`,starPurple:`-f2S1Tk6`},Y=50;function de({className:e,color:t,centerShift:n,onMouseMove:i}){let o=r(),c=m(),l=w(e=>{let t=e.currentTarget.getBoundingClientRect(),r=t.left+t.width/2+n[0],a=t.top+t.height/2+n[1],o=e.clientX-r,s=e.clientY-a,l=Math.max(-1,Math.min(1,o/Y)),u=Math.max(-1,Math.min(1,s/Y)),d=l*40,f=-u*40;h(()=>{c.current.style.transform=`scale(1.1) rotateX(${f}deg) rotateY(${d}deg)`}),i()}),u=w(()=>{h(()=>{c.current.style.transform=``})});return s(`div`,{className:a(J.root,e),onMouseMove:l,onMouseLeave:u,children:s(`div`,{ref:c,className:a(J.star,J[`star_${t}`]),role:`img`,"aria-label":o(`TelegramStars`)})})}var fe=_(de),X={root:`cK6KQXnQ`,"ai-egg":`ZP86O9Hy`,aiEgg:`ZP86O9Hy`,title:`xRm-Im3m`,description:`IQdQ9MU9`,particles:`_8ooQ3s8b`,stickerWrapper:`hHs2sTV-`,diamond3d:`tPAJ2-tU`,diamond3D:`tPAJ2-tU`,cocoon:`Rlhm9gZk`},pe=new URL(`cocoon-BF0OzgfP.avif`,import.meta.url).href,Z=8*D,me=130,he={centerShift:[0,-36]};function ge({model:e,sticker:t,color:r,title:i,description:o,isDisabled:c,className:l,modelClassName:u,titleClassName:d}){let f=m(),p=m(),h=w(()=>{p.current?.()}),g=w(e=>{p.current=e});return n(`div`,{className:a(X.root,X[e],l),children:[s(G,{color:r,centerShift:he.centerShift,isDisabled:c,className:X.particles,onRequestAnimation:g}),e===`swaying-star`?s(fe,{className:u,color:r,centerShift:he.centerShift,onMouseMove:h}):e===`ai-egg`?s(`img`,{src:pe,alt:``,role:`presentation`,"aria-hidden":`true`,className:a(X.cocoon,u),draggable:!1,onMouseMove:h}):e===`diamond-3d`?s(`div`,{className:a(X.diamond3d,u),onMouseMove:h,children:s(q,{size:me})}):e===`sticker`&&t&&s(`div`,{ref:f,className:a(X.stickerWrapper,u),style:`width: ${Z}px; height: ${Z}px`,onMouseMove:h,children:s(O,{containerRef:f,sticker:t,size:Z,shouldPreloadPreview:!0,shouldLoop:!0})}),s(`h2`,{className:a(X.title,d),children:i}),s(`div`,{className:X.description,children:o})]})}var _e=_(ge),Q={table:`RMEi5Sgb`,cell:`AEl8NMjg`,title:`IypKoG1m`,value:`ZO-KCUSl`,fullWidth:`_1WIqSuNB`,chatItem:`J6it2-iy`,customPeerItem:`hCQ8wSNV`},ve=_(({tableData:e,className:r,onChatClick:i})=>{let{openChat:c}=t(),l=w(e=>{i?i(e):c({id:e})});if(!e?.length)return;function u(e){return typeof e==`object`&&`chatId`in e?s(M,{peerId:e.chatId,className:Q.chatItem,forceShowSelf:!0,withEmojiStatus:e.withEmojiStatus,clickArg:e.chatId,onClick:l}):typeof e==`object`&&`customPeer`in e?s(M,{customPeer:e.customPeer,className:a(Q.chatItem,Q.customPeerItem)}):e}return s(`div`,{className:a(Q.table,r),children:e.map(([e,t])=>n(o,{children:[!!e&&s(`div`,{className:a(Q.cell,Q.title),children:e}),s(`div`,{className:a(Q.cell,Q.value,!e&&Q.fullWidth),children:u(t)})]}))})}),$={root:`FEEwg5rl`,secondary:`_51eeI1vd`,topIcon:`_0fVPMdEi`,premiumGradient:`oEaPoig5`,content:`_7xJ2IMc7`,listItems:`_4Smlf3-h`,listItemTitle:`lPVHA-w3`,separator:`V6iMhrLh`},ye=_(({className:e,isOpen:t,listItemData:r,headerIconName:i,headerIconPremiumGradient:o,header:c,footer:u,buttonText:d,hasBackdrop:f,absoluteCloseButtonColor:m,withSeparator:h,isNativeDialog:g,contentClassName:_,onClose:v,onButtonClick:y})=>n(A,{isOpen:t,className:a($.root,e),contentClassName:a($.content,_),hasAbsoluteCloseButton:!0,isNativeDialog:g,absoluteCloseButtonColor:m||(f?`translucent-white`:void 0),onClose:v,children:[i&&s(`div`,{className:a($.topIcon,o&&$.premiumGradient),children:s(l,{name:i})}),c,s(`div`,{className:$.listItems,children:r?.map(([e,t,r])=>n(j,{isStatic:!0,multiline:!0,icon:e,className:$.listItem,children:[s(`span`,{className:a(`title`,$.listItemTitle),children:t}),s(`span`,{className:`subtitle`,children:r})]}))}),h&&s(ee,{className:$.separator}),u,!!d&&s(p,{onClick:y||v,children:d})]}));export{G as a,q as i,ve as n,N as o,_e as r,ye as t};
//# sourceMappingURL=TableAboutModal-CzDLTp0m.js.map