const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./diamond-n8_ho3PJ.js","./teact-YLizUEpn.js","./fasterdom-BjW4mpPM.js","./core-wqAUrhUS.js","./rolldown-runtime-hePW80VL.js","./useBackgroundMode-BN3ZfWMK.js","./animation-CHhowEqk.js","./Modal-m9OQnAHH.js","./InputText-DGg7Ln9o.js","./colors-kc_hZAMr.js","./buffer-Bxh69E6y.js","./base64-_GGUqvD_.js","./preload-helper-uBIymjUX.js","./usePriorityPlaybackCheck-BAuFYllF.js","./InputText-Cj69WUze.css","./Modal-Dg5JqZy5.css","./WalletAppIcon-BH4NEwKu.js","./Transition-OA7D6Z0x.js","./Transition-giLYO1y3.css","./WalletAppIcon-CMXQZ1iA.css","./scene-CxPSnRsQ.js"])))=>i.map(i=>d[i]);
import{A as e,Qn as t,Sm as n,Y as r,f as i,kp as a,mm as o,n as s,p as c,xm as l,z as u,zt as d}from"./InputText-DGg7Ln9o.js";import{r as f,t as p,tn as m}from"./fasterdom-BjW4mpPM.js";import{S as h,_ as g,b as _,h as v,u as y,v as b}from"./teact-YLizUEpn.js";import{lt as x,x as S}from"./colors-kc_hZAMr.js";import{i as C,t as w}from"./useBackgroundMode-BN3ZfWMK.js";import{t as T}from"./preload-helper-uBIymjUX.js";import{D as ee}from"./Transition-OA7D6Z0x.js";import{n as E}from"./DropdownMenu-Cg-bikhI.js";import{r as te}from"./animation-CHhowEqk.js";import{o as ne}from"./resolveTransitionName-CtL4iv14.js";var D=`/Users/arudnikov/Projects/telegram-web-client/src/components/ui/TextArea.tsx`,O=y(({ref:t,id:r,className:i,value:o,label:c,error:l,success:u,disabled:d,readOnly:h,placeholder:g,autoComplete:y,inputMode:x,maxLength:S,maxLengthIndicator:w,hasLengthIndicator:T,tabIndex:ee,onChange:E,onInput:te,onKeyPress:ne,onKeyDown:O,onBlur:k,onPaste:A,noReplaceNewlines:j})=>{let M=_();t&&(M=t);let N=e(),P=l||u||c,F=a(`input-group`,o&&`touched`,l?`error`:u&&`success`,d&&`disabled`,h&&`disabled`,P&&`with-label`,i),I=_(),L=C(e=>{I.current=e.value,f(()=>{e.style.height=`0`,p(()=>{let t=e.scrollHeight;return()=>{e.style.height=`${t}px`}})})});b(()=>{let e=M.current;e&&e.value!==I.current&&L(e)},[o]);let R=v(e=>{let t=e.currentTarget;if(!j){let e=t.selectionEnd;t.value=t.value.replace(/\n/g,` `),t.selectionEnd=e}L(t),E?.(e)},[j,E]);return n(`div`,{className:F,dir:N.isRtl?`rtl`:void 0,children:[n(`textarea`,{ref:M,className:`form-control`,id:r,dir:`auto`,value:o||``,tabIndex:ee,placeholder:g,maxLength:S,autoComplete:y,spellCheck:!m&&void 0,inputMode:x,disabled:d,readOnly:h,onChange:R,onInput:te,onKeyPress:ne,onKeyDown:O,onBlur:k,onPaste:A,"aria-label":P},void 0,!1,{fileName:D,lineNumber:123,columnNumber:7},void 0),P&&n(`label`,{htmlFor:r,children:P},void 0,!1,{fileName:D,lineNumber:146,columnNumber:9},void 0),(w||T&&S!==void 0)&&n(`div`,{className:`max-length-indicator`,children:n(s,{text:w||Math.max(0,S-(o||``).length).toString()},void 0,!1,{fileName:D,lineNumber:150,columnNumber:11},void 0)},void 0,!1,{fileName:D,lineNumber:149,columnNumber:9},void 0)]},void 0,!0,{fileName:D,lineNumber:122,columnNumber:5},void 0)}),k=S(`#0098EA`),A={blue:k,blueGradient:[S(`#0158AF`),S(`#67D0FF`)],purple:S(`#966FFE`),purpleGradient:[S(`#6B93FF`),S(`#E46ACE`)],gold:S(`#FFBF0A`),goldGradient:[S(`#FDEB32`),S(`#D75902`)]},j={particleCount:5,distanceLimit:1,fadeInTime:.05,minLifetime:3,maxLifetime:3,maxStartTimeDelay:0,selfDestroyTime:3,minSpawnRadius:5,maxSpawnRadius:50},M={width:350,height:230,particleCount:100,color:k,speed:18,baseSize:6,minSpawnRadius:35,maxSpawnRadius:70,distanceLimit:.7,fadeInTime:.25,fadeOutTime:1,minLifetime:4,maxLifetime:6,maxStartTimeDelay:3,edgeFadeZone:50,centerShift:[0,0],accelerationFactor:3,selfDestroyTime:0},N=.67,P=1.33,F=2.2,I=new Map;function L(e,t){let n=I.get(e);return n||(n=R(e),I.set(e,n)),n.addSystem(t)}function R(e){let t=e.getContext(`webgl`,{alpha:!0,antialias:!1,preserveDrawingBuffer:!1});if(!t)throw Error(`WebGL not supported`);let n=ae(t,t.VERTEX_SHADER,re),r=ae(t,t.FRAGMENT_SHADER,ie);if(!n||!r)throw Error(`Failed to create shaders`);let i=oe(t,n,r);if(!i)throw Error(`Failed to create shader program`);let a=window.devicePixelRatio||1,o=new Map,s={attributes:{startPosition:t.getAttribLocation(i,`a_startPosition`),velocity:t.getAttribLocation(i,`a_velocity`),startTime:t.getAttribLocation(i,`a_startTime`),lifetime:t.getAttribLocation(i,`a_lifetime`),size:t.getAttribLocation(i,`a_size`),baseOpacity:t.getAttribLocation(i,`a_baseOpacity`),color:t.getAttribLocation(i,`a_color`)},uniforms:{resolution:t.getUniformLocation(i,`u_resolution`),time:t.getUniformLocation(i,`u_time`),canvasWidth:t.getUniformLocation(i,`u_canvasWidth`),canvasHeight:t.getUniformLocation(i,`u_canvasHeight`),accelerationFactor:t.getUniformLocation(i,`u_accelerationFactor`),fadeInTime:t.getUniformLocation(i,`u_fadeInTime`),fadeOutTime:t.getUniformLocation(i,`u_fadeOutTime`),edgeFadeZone:t.getUniformLocation(i,`u_edgeFadeZone`),rotationMatrices:t.getUniformLocation(i,`u_rotationMatrices`),spawnCenter:t.getUniformLocation(i,`u_spawnCenter`)}},c,l;function u(e){let n=new se(e.seed),{config:r}=e,i=new Float32Array(r.particleCount*2),o=new Float32Array(r.particleCount*2),s=new Float32Array(r.particleCount),c=new Float32Array(r.particleCount),l=new Float32Array(r.particleCount),u=new Float32Array(r.particleCount),d=new Float32Array(r.particleCount*3);for(let t=0;t<r.particleCount;t++){let f=n.next()*Math.PI*2,p=n.nextBetween(r.minSpawnRadius,r.maxSpawnRadius),m=Math.cos(f),h=Math.sin(f),g=e.centerX+m*p,_=e.centerY+h*p;i[t*2]=g*a,i[t*2+1]=_*a,c[t]=n.nextBetween(r.minLifetime,r.maxLifetime),s[t]=n.next()*r.maxStartTimeDelay;let v=n.nextBetween(e.avgDistance*r.distanceLimit*.5,e.avgDistance*r.distanceLimit)/c[t]*a;o[t*2]=m*v,o[t*2+1]=h*v;let y=n.next();y<.3?l[t]=r.baseSize*N*a:y<.7?l[t]=r.baseSize*P*a:l[t]=r.baseSize*F*a,u[t]=n.nextBetween(.3,.8);let[b,x,S]=le(r.color,n).coords;d[t*3]=b||0,d[t*3+1]=x||0,d[t*3+2]=S||0}t.bindBuffer(t.ARRAY_BUFFER,e.buffers.startPosition),t.bufferData(t.ARRAY_BUFFER,i,t.STATIC_DRAW),t.bindBuffer(t.ARRAY_BUFFER,e.buffers.velocity),t.bufferData(t.ARRAY_BUFFER,o,t.STATIC_DRAW),t.bindBuffer(t.ARRAY_BUFFER,e.buffers.startTime),t.bufferData(t.ARRAY_BUFFER,s,t.STATIC_DRAW),t.bindBuffer(t.ARRAY_BUFFER,e.buffers.lifetime),t.bufferData(t.ARRAY_BUFFER,c,t.STATIC_DRAW),t.bindBuffer(t.ARRAY_BUFFER,e.buffers.size),t.bufferData(t.ARRAY_BUFFER,l,t.STATIC_DRAW),t.bindBuffer(t.ARRAY_BUFFER,e.buffers.baseOpacity),t.bufferData(t.ARRAY_BUFFER,u,t.STATIC_DRAW),t.bindBuffer(t.ARRAY_BUFFER,e.buffers.color),t.bufferData(t.ARRAY_BUFFER,d,t.STATIC_DRAW)}function d(){let n=0,r=0;o.forEach(e=>{n=Math.max(n,e.config.width),r=Math.max(r,e.config.height)}),o.size===0&&(n=M.width,r=M.height),(e.width!==n*a||e.height!==r*a)&&(e.width=n*a,e.height=r*a,e.style.width=n+`px`,e.style.height=r+`px`),t.viewport(0,0,e.width,e.height)}function f(){t.useProgram(i),t.uniform2f(s.uniforms.resolution,e.width,e.height),t.uniformMatrix2fv(s.uniforms.rotationMatrices,!1,ce()),t.enable(t.BLEND),t.blendFunc(t.ONE,t.ONE_MINUS_SRC_ALPHA),t.clearColor(0,0,0,0)}function p(e){c&&=(t.clear(t.COLOR_BUFFER_BIT),o.forEach(n=>{let r=(e-n.startTime)/1e3;t.uniform1f(s.uniforms.time,r),t.uniform1f(s.uniforms.canvasWidth,n.config.width*a),t.uniform1f(s.uniforms.canvasHeight,n.config.height*a),t.uniform1f(s.uniforms.accelerationFactor,n.config.accelerationFactor),t.uniform1f(s.uniforms.fadeInTime,n.config.fadeInTime),t.uniform1f(s.uniforms.fadeOutTime,n.config.fadeOutTime),t.uniform1f(s.uniforms.edgeFadeZone,n.config.edgeFadeZone*a),t.uniform2f(s.uniforms.spawnCenter,n.centerX*a,n.centerY*a),t.bindBuffer(t.ARRAY_BUFFER,n.buffers.startPosition),t.enableVertexAttribArray(s.attributes.startPosition),t.vertexAttribPointer(s.attributes.startPosition,2,t.FLOAT,!1,0,0),t.bindBuffer(t.ARRAY_BUFFER,n.buffers.velocity),t.enableVertexAttribArray(s.attributes.velocity),t.vertexAttribPointer(s.attributes.velocity,2,t.FLOAT,!1,0,0),t.bindBuffer(t.ARRAY_BUFFER,n.buffers.startTime),t.enableVertexAttribArray(s.attributes.startTime),t.vertexAttribPointer(s.attributes.startTime,1,t.FLOAT,!1,0,0),t.bindBuffer(t.ARRAY_BUFFER,n.buffers.lifetime),t.enableVertexAttribArray(s.attributes.lifetime),t.vertexAttribPointer(s.attributes.lifetime,1,t.FLOAT,!1,0,0),t.bindBuffer(t.ARRAY_BUFFER,n.buffers.size),t.enableVertexAttribArray(s.attributes.size),t.vertexAttribPointer(s.attributes.size,1,t.FLOAT,!1,0,0),t.bindBuffer(t.ARRAY_BUFFER,n.buffers.baseOpacity),t.enableVertexAttribArray(s.attributes.baseOpacity),t.vertexAttribPointer(s.attributes.baseOpacity,1,t.FLOAT,!1,0,0),t.bindBuffer(t.ARRAY_BUFFER,n.buffers.color),t.enableVertexAttribArray(s.attributes.color),t.vertexAttribPointer(s.attributes.color,3,t.FLOAT,!1,0,0),t.drawArrays(t.POINTS,0,n.config.particleCount)}),requestAnimationFrame(p))}function m(e){let n=x(),r={...M,...e},i={id:n,config:r,buffers:{startPosition:t.createBuffer(),velocity:t.createBuffer(),startTime:t.createBuffer(),lifetime:t.createBuffer(),size:t.createBuffer(),baseOpacity:t.createBuffer(),color:t.createBuffer()},startTime:performance.now(),seed:Math.floor(Math.random()*1e6),centerX:r.width/2+r.centerShift[0],centerY:r.height/2+r.centerShift[1],avgDistance:(r.width/2+r.height/2)/2};return o.set(n,i),u(i),d(),r.selfDestroyTime&&(i.selfDestroyTimeout=window.setTimeout(()=>{h(n)},r.selfDestroyTime*1e3)),o.size===1&&(f(),l=w.subscribe(()=>{let e=!w();e&&!c?c=requestAnimationFrame(p):!e&&c&&(cancelAnimationFrame(c),c=void 0)}),c=requestAnimationFrame(p)),()=>h(n)}function h(e){let n=o.get(e);n&&(n.selfDestroyTimeout&&clearTimeout(n.selfDestroyTimeout),Object.values(n.buffers).forEach(e=>{e&&t.deleteBuffer(e)}),o.delete(e),o.size===0&&g())}function g(){c!==void 0&&(cancelAnimationFrame(c),c=void 0),l?.(),o.clear(),t.deleteProgram(i),t.deleteShader(n),t.deleteShader(r),I.delete(e)}return{addSystem:m}}var re=`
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
`;function ae(e,t,n){let r=e.createShader(t);if(r){if(e.shaderSource(r,n),e.compileShader(r),!e.getShaderParameter(r,e.COMPILE_STATUS)){e.deleteShader(r);return}return r}}function oe(e,t,n){let r=e.createProgram();if(r){if(e.attachShader(r,t),e.attachShader(r,n),e.linkProgram(r),!e.getProgramParameter(r,e.LINK_STATUS)){e.deleteProgram(r);return}return r}}var se=class{seed;constructor(e){this.seed=e}next(){return this.seed=(this.seed*9301+49297)%233280,this.seed/233280}nextBetween(e,t){return e+(t-e)*this.next()}},z;function ce(){if(!z){z=new Float32Array(72);for(let e=0;e<18;e++){let t=220*Math.PI/180*e,n=Math.cos(t),r=Math.sin(t);z[e*4]=n,z[e*4+1]=r,z[e*4+2]=-r,z[e*4+3]=n}}return z}function le(e,t){if(`coords`in e)return e;let[n,r]=e,[i,a,o]=n.coords,[s,c,l]=r.coords;return S({space:`srgb`,coords:[t.nextBetween(i||0,s||0),t.nextBetween(a||0,c||0),t.nextBetween(o||0,l||0)]})}var ue={sparkles:`JxY8hVTW`},de=`/Users/arudnikov/Projects/telegram-web-client/src/components/common/InteractiveSparkles.tsx`,fe={centerShift:[0,-36]},pe=8,B=y(({color:e=`purple`,centerShift:t=fe.centerShift,isDisabled:r,className:i,onRequestAnimation:o})=>{let s=_(),c=_(0);return b(()=>{if(!r)return L(s.current,{color:A[`${e}Gradient`],centerShift:t})},[t,e,r]),g(()=>{o&&o(()=>{if(r)return;let n=Date.now();n-c.current<pe||(c.current=n,L(s.current,{color:A[`${e}Gradient`],centerShift:t,...j}))})},[t,e,r,o]),n(`canvas`,{ref:s,className:a(ue.sparkles,i)},void 0,!1,{fileName:de,lineNumber:63,columnNumber:5},void 0)}),V={root:`woZWPU7X`,preview:`-moeQylm`,previewHidden:`mGT1XdIL`,canvas:`fDA6MU2y`,ready:`UbJiz6U-`},H=`/Users/arudnikov/Projects/telegram-web-client/src/components/modals/wallet/WalletDiamond.tsx`,U=y(({size:e})=>{let r=_(),o=d(t),[s,l]=u(),[f,p]=u(),m=o&&!f;if(g(()=>{if(!m)return;let e=r.current,t,n=!1;return T(async()=>{let{setupDiamond:e}=await import(`./diamond-n8_ho3PJ.js`);return{setupDiamond:e}},__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20]),import.meta.url).then(({setupDiamond:r})=>{n||(t=r(e,l,p))},p),()=>{n=!0,t?.()}},[m]),!m)return n(E,{tgsUrl:c.BlueDiamond,previewUrl:i.BlueDiamond,size:e},void 0,!1,{fileName:H,lineNumber:47,columnNumber:7},void 0);let h=Math.round(e*(window.devicePixelRatio||1));return n(`div`,{className:V.root,style:`width: ${e}px; height: ${e}px`,children:[n(`img`,{src:i.BlueDiamond3d,alt:``,draggable:!1,className:a(V.preview,s&&V.previewHidden)},void 0,!1,{fileName:H,lineNumber:60,columnNumber:7},void 0),n(`canvas`,{ref:r,className:a(V.canvas,s&&V.ready),width:h,height:h,style:`width: ${e}px; height: ${e}px`},void 0,!1,{fileName:H,lineNumber:66,columnNumber:7},void 0)]},void 0,!0,{fileName:H,lineNumber:59,columnNumber:5},void 0)}),W={root:`CHDf16MJ`,diamond:`UM7C8oRj`},me=new URL(`diamond-57JalFxA.png`,import.meta.url).href,G=`/Users/arudnikov/Projects/telegram-web-client/src/components/modals/common/SpeedingDiamond.tsx`,he=5,ge=1,_e=300,ve=1500,K,q=!0,ye={isCancelled:!1};function be({className:e,onMouseMove:t}){let[r,i]=h(ge),o=C(()=>{K&&=(clearTimeout(K),void 0),K=window.setTimeout(()=>{let e=Date.now();q=!0,te(()=>{if(!q)return!1;let t=Math.min((Date.now()-e)/ve,1),n=4*(1-Se(t));return i(n),q=t<1&&n>1,q},f,ye)},_e),q=!1,i(he),t()});return n(`div`,{className:a(W.root,e),children:n(`div`,{className:W.diamond,onMouseMove:o,children:n(E,{speed:r,size:130,tgsUrl:c.Diamond,previewUrl:me,nonInteractive:!0,noLoop:!1},void 0,!1,{fileName:G,lineNumber:69,columnNumber:9},this)},void 0,!1,{fileName:G,lineNumber:65,columnNumber:7},this)},void 0,!1,{fileName:G,lineNumber:64,columnNumber:5},this)}var xe=y(be);function Se(e){return 1-(1-e)**2}var J={root:`QcfrGLdX`,star:`nDPg-zs5`,star_purple:`-f2S1Tk6`,starPurple:`-f2S1Tk6`},Ce=`/Users/arudnikov/Projects/telegram-web-client/src/components/modals/common/SwayingStar.tsx`,we=50;function Te({className:e,color:t,centerShift:r,onMouseMove:i}){let o=_(),s=C(e=>{let t=e.currentTarget.getBoundingClientRect(),n=t.left+t.width/2+r[0],a=t.top+t.height/2+r[1],s=e.clientX-n,c=e.clientY-a,l=Math.max(-1,Math.min(1,s/we)),u=Math.max(-1,Math.min(1,c/we)),d=l*40,p=-u*40;f(()=>{o.current.style.transform=`scale(1.1) rotateX(${p}deg) rotateY(${d}deg)`}),i()}),c=C(()=>{f(()=>{o.current.style.transform=``})});return n(`div`,{className:a(J.root,e),onMouseMove:s,onMouseLeave:c,children:n(`div`,{ref:o,className:a(J.star,J[`star_${t}`]),role:`img`,"aria-label":`Telegram Stars`},void 0,!1,{fileName:Ce,lineNumber:57,columnNumber:7},this)},void 0,!1,{fileName:Ce,lineNumber:52,columnNumber:5},this)}var Ee=y(Te),Y={root:`cK6KQXnQ`,"ai-egg":`ZP86O9Hy`,aiEgg:`ZP86O9Hy`,title:`xRm-Im3m`,description:`IQdQ9MU9`,particles:`_8ooQ3s8b`,stickerWrapper:`hHs2sTV-`,diamond3d:`tPAJ2-tU`,diamond3D:`tPAJ2-tU`,cocoon:`Rlhm9gZk`},De=new URL(`cocoon-DzgJltGQ.webp`,import.meta.url).href,X=`/Users/arudnikov/Projects/telegram-web-client/src/components/modals/common/ParticlesHeader.tsx`,Z=8*r,Oe=130,ke={centerShift:[0,-36]};function Ae({model:e,sticker:t,color:r,title:i,description:o,isDisabled:s,className:c,modelClassName:l}){let u=_(),d=_(),f=C(()=>{d.current?.()}),p=C(e=>{d.current=e});return n(`div`,{className:a(Y.root,Y[e],c),children:[n(B,{color:r,centerShift:ke.centerShift,isDisabled:s,className:Y.particles,onRequestAnimation:p},void 0,!1,{fileName:X,lineNumber:62,columnNumber:7},this),e===`swaying-star`?n(Ee,{className:l,color:r,centerShift:ke.centerShift,onMouseMove:f},void 0,!1,{fileName:X,lineNumber:71,columnNumber:9},this):e===`ai-egg`?n(`img`,{src:De,alt:``,role:`presentation`,"aria-hidden":`true`,className:a(Y.cocoon,l),draggable:!1,onMouseMove:f},void 0,!1,{fileName:X,lineNumber:78,columnNumber:9},this):e===`speeding-diamond`?n(xe,{className:l,onMouseMove:f},void 0,!1,{fileName:X,lineNumber:88,columnNumber:9},this):e===`diamond-3d`?n(`div`,{className:a(Y.diamond3d,l),onMouseMove:f,children:n(U,{size:Oe},void 0,!1,{fileName:X,lineNumber:91,columnNumber:11},this)},void 0,!1,{fileName:X,lineNumber:90,columnNumber:9},this):e===`sticker`&&t&&n(`div`,{ref:u,className:a(Y.stickerWrapper,l),style:`width: ${Z}px; height: ${Z}px`,onMouseMove:f,children:n(ee,{containerRef:u,sticker:t,size:Z,shouldPreloadPreview:!0,shouldLoop:!0},void 0,!1,{fileName:X,lineNumber:100,columnNumber:11},this)},void 0,!1,{fileName:X,lineNumber:94,columnNumber:9},this),n(`h2`,{className:Y.title,children:i},void 0,!1,{fileName:X,lineNumber:110,columnNumber:7},this),n(`div`,{className:Y.description,children:o},void 0,!1,{fileName:X,lineNumber:114,columnNumber:7},this)]},void 0,!0,{fileName:X,lineNumber:61,columnNumber:5},this)}var je=y(Ae),Q={table:`RMEi5Sgb`,cell:`AEl8NMjg`,title:`IypKoG1m`,value:`ZO-KCUSl`,fullWidth:`_1WIqSuNB`,chatItem:`J6it2-iy`},$=`/Users/arudnikov/Projects/telegram-web-client/src/components/modals/common/TableInfo.tsx`,Me=y(({tableData:e,className:t,onChatClick:r})=>{let{openChat:i}=o(),s=C(e=>{r?r(e):i({id:e})});if(e?.length)return n(`div`,{className:a(Q.table,t),children:e.map(([e,t])=>n(l,{children:[!!e&&n(`div`,{className:a(Q.cell,Q.title),children:e},void 0,!1,{fileName:$,lineNumber:45,columnNumber:30},void 0),n(`div`,{className:a(Q.cell,Q.value,!e&&Q.fullWidth),children:typeof t==`object`&&`chatId`in t?n(ne,{peerId:t.chatId,className:Q.chatItem,forceShowSelf:!0,withEmojiStatus:t.withEmojiStatus,clickArg:t.chatId,onClick:s},void 0,!1,{fileName:$,lineNumber:48,columnNumber:15},void 0):t},void 0,!1,{fileName:$,lineNumber:46,columnNumber:11},void 0)]},void 0,!0,{fileName:$,lineNumber:44,columnNumber:9},void 0))},void 0,!1,{fileName:$,lineNumber:42,columnNumber:5},void 0)});export{O as a,B as i,je as n,U as r,Me as t};
//# sourceMappingURL=TableInfo-IJppKqYh.js.map