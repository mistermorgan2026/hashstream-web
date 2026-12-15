import{n as e}from"./rolldown-runtime-CbXtAM7H.js";import{d as t,l as n}from"./vendor-common-DMsFklJb.js";import{t as r}from"./deviceTier-C9qlSCUS.js";import{B as i}from"./curated-data-ZJ-CqlAj.js";var a=e(t(),1),o={white:{id:`white`,name:`Pure White`,accent:`#ffffff`,hover:`#e4e4e7`,fg:`#0b0b0f`,accentRgb:`255, 255, 255`,gradient:`linear-gradient(135deg, #ffffff 0%, #d4d4d8 100%)`,glow:`none`,bg:`#09090b`,shaderColors:[`#09090b`,`#18181b`,`#27272a`,`#3f3f46`,`#52525b`,`#71717a`,`#d4d4d8`]},ruby:{id:`ruby`,name:`Cinema Red`,accent:`#e50914`,hover:`#dc2626`,fg:`#ffffff`,accentRgb:`229, 9, 20`,gradient:`linear-gradient(135deg, #ff1723 0%, #e50914 100%)`,glow:`0 4px 18px rgba(229, 9, 20, 0.65)`,bg:`#080305`,shaderColors:[`#080305`,`#1a0508`,`#450a0e`,`#7f1d1d`,`#991b1b`,`#dc2626`,`#f87171`]},emerald:{id:`emerald`,name:`Emerald Green`,accent:`#10b981`,hover:`#059669`,fg:`#ffffff`,accentRgb:`16, 185, 129`,gradient:`linear-gradient(135deg, #34d399 0%, #059669 100%)`,glow:`0 4px 18px rgba(16, 185, 129, 0.65)`,bg:`#021a12`,shaderColors:[`#021a12`,`#042f21`,`#064e3b`,`#047857`,`#059669`,`#34d399`,`#a7f3d0`]},sapphire:{id:`sapphire`,name:`Midnight Ocean`,accent:`#2563eb`,hover:`#1d4ed8`,fg:`#ffffff`,accentRgb:`37, 99, 235`,gradient:`linear-gradient(135deg, #60a5fa 0%, #2563eb 100%)`,glow:`0 4px 18px rgba(37, 99, 235, 0.65)`,bg:`#020617`,shaderColors:[`#020617`,`#071330`,`#0c2356`,`#1d4ed8`,`#2563eb`,`#38bdf8`,`#93c5fd`]},amethyst:{id:`amethyst`,name:`Cyber Purple`,accent:`#9333ea`,hover:`#7e22ce`,fg:`#ffffff`,accentRgb:`147, 51, 234`,gradient:`linear-gradient(135deg, #c084fc 0%, #9333ea 100%)`,glow:`0 4px 18px rgba(147, 51, 234, 0.65)`,bg:`#090314`,shaderColors:[`#090314`,`#19082e`,`#3b0764`,`#6b21a8`,`#9333ea`,`#c084fc`,`#e9d5ff`]},amber:{id:`amber`,name:`Sunset Fire`,accent:`#ea580c`,hover:`#c2410c`,fg:`#ffffff`,accentRgb:`234, 88, 12`,gradient:`linear-gradient(135deg, #fb923c 0%, #ea580c 100%)`,glow:`0 4px 18px rgba(234, 88, 12, 0.65)`,bg:`#120703`,shaderColors:[`#120703`,`#270e05`,`#7c2d12`,`#c2410c`,`#ea580c`,`#fb923c`,`#fed7aa`]}},s=`cinema_theme_palette`,c=`cinema:theme_changed`;function l(){if(typeof window>`u`)return`white`;try{let e=localStorage.getItem(s);if(e&&o[e])return e}catch{}return`white`}function u(){return o[l()]||o.white}function d(e){if(o[e]){try{localStorage.setItem(s,e)}catch{}f(o[e]),typeof window<`u`&&window.dispatchEvent(new CustomEvent(c,{detail:{key:e,theme:o[e]}}))}}function f(e){if(typeof document>`u`)return;let t=document.documentElement;t.style.setProperty(`--cinema-accent`,e.accent),t.style.setProperty(`--cinema-accent-hover`,e.hover),t.style.setProperty(`--cinema-accent-fg`,e.fg||`#ffffff`),t.style.setProperty(`--cinema-accent-rgb`,e.accentRgb||`255, 255, 255`),t.style.setProperty(`--cinema-accent-gradient`,e.gradient),t.style.setProperty(`--cinema-accent-glow`,e.glow),t.style.setProperty(`--cinema-bg-tint`,e.bg),t.style.setProperty(`--accent-red`,e.accent),t.style.setProperty(`--accent-red-hover`,e.hover),t.setAttribute(`data-cinema-theme`,e.id)}typeof document<`u`&&f(u());function p(){let[e,t]=(0,a.useState)(()=>l());return(0,a.useEffect)(()=>{let e=e=>{e.detail?.key&&t(e.detail.key)};return window.addEventListener(c,e),f(u()),()=>window.removeEventListener(c,e)},[]),{themeKey:e,theme:o[e]||o.ruby,setTheme:e=>{d(e),t(e)},availableThemes:Object.values(o)}}var m=`cinema_enable_gradient`,h=`cinema:gradient_changed`;function g(){if(typeof window>`u`)return!1;try{let e=localStorage.getItem(m);if(e!==null)return e===`true`}catch{}return!1}function _(e){try{localStorage.setItem(m,String(e))}catch{}typeof window<`u`&&window.dispatchEvent(new CustomEvent(h,{detail:{enabled:e}}))}function v(){let[e,t]=(0,a.useState)(()=>g());return(0,a.useEffect)(()=>{let e=e=>{e?.detail?.enabled===void 0?t(g()):t(e.detail.enabled)};return window.addEventListener(h,e),window.addEventListener(`storage`,e),()=>{window.removeEventListener(h,e),window.removeEventListener(`storage`,e)}},[]),[e,e=>{t(e),_(e)}]}var y=n(),b=()=>typeof document>`u`?!1:!!(document.getElementById(`video-player-fullscreen-root`)||document.getElementById(`cinema-details-scroll-container`)),x=a.memo(({paletteKey:e,opacity:t=1,interactive:n=!0,backdropUrl:s,currentBackdrop:c,backdropSlides:l,suspended:u=!1})=>{let{theme:d,themeKey:f}=p(),[m]=v(),h=e&&o[e]||d,g=(0,a.useRef)(null),_=(0,a.useRef)(0),[x,S]=(0,a.useState)(()=>typeof window<`u`&&window.cinemaAmbientBackdrop||null);(0,a.useEffect)(()=>{if(m)return;let e=e=>{let t=e.detail||null;S(t)};return window.addEventListener(`cinema:ambient_backdrop`,e),()=>window.removeEventListener(`cinema:ambient_backdrop`,e)},[m]);let C=(0,a.useMemo)(()=>{let e=[],t=t=>{if(typeof t==`string`&&t.trim().length>0){let n=i(t.trim(),`thumb`);n&&!e.includes(n)&&e.push(n)}};c&&t(c),s&&t(s),x&&t(x);let n=l||(typeof window<`u`?window.cinemaBackdropSlides:null);return Array.isArray(n)&&n.forEach(e=>{typeof e==`string`?t(e):e&&typeof e==`object`&&t(e.backdrop||e.backdropUrl||e.heroBackdrop||e.image||e.poster)}),e.length===0&&e.push(`https://image.tmdb.org/t/p/w300/4uaHnYDDpUTj0nCg6YqBKab50YW.jpg`,`https://image.tmdb.org/t/p/w300/2u7zbn8EudG6kLlBzUYqP8RyFU4.jpg`,`https://image.tmdb.org/t/p/w300/uDgy6hyPd82kOHh6I95FLtLnj6p.jpg`,`https://image.tmdb.org/t/p/w300/mDeUmvd0V6q3F7w4jF6u0P6kHl3.jpg`),e},[c,s,l]),[w,T]=(0,a.useState)(0),[E,D]=(0,a.useState)(null);if((0,a.useEffect)(()=>{if(m||C.length<=1||u)return;let e=setInterval(()=>{document.hidden||b()||T(e=>(D(e),(e+1)%C.length))},8500);return()=>clearInterval(e)},[m,C.length,u]),(0,a.useEffect)(()=>{if(!m)return;let e=g.current;if(!e)return;let t=e.getContext(`webgl2`,{alpha:!1,antialias:!1,depth:!1,stencil:!1,powerPreference:`high-performance`});if(!t)return;let i=e=>e<=.04045?e/12.92:((e+.055)/1.055)**2.4,a=([e,t,n])=>{let r=i(e),a=i(t),o=i(n),s=Math.cbrt(.4122214708*r+.5363325363*a+.0514459929*o),c=Math.cbrt(.2119034982*r+.6806995451*a+.1073969566*o),l=Math.cbrt(.0883024619*r+.2817188376*a+.6299787005*o);return[.2104542553*s+.793617785*c-.0040720468*l,1.9779984951*s-2.428592205*c+.4505937099*l,.0259040371*s+.7827717662*c-.808675766*l]},o=(e,n)=>{let r=t.createShader(e);return r?(t.shaderSource(r,n),t.compileShader(r),t.getShaderParameter(r,t.COMPILE_STATUS)?r:(t.deleteShader(r),null)):null},s=e=>{let n=o(t.VERTEX_SHADER,`#version 300 es
    out vec2 vUv;
    void main() {
      vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
      vUv = p;
      gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
    }`),r=o(t.FRAGMENT_SHADER,e),i=t.createProgram();if(!i||!n||!r)return n&&t.deleteShader(n),r&&t.deleteShader(r),i&&t.deleteProgram(i),null;t.attachShader(i,n),t.attachShader(i,r),t.linkProgram(i),t.deleteShader(n),t.deleteShader(r);let a={},s=t.getProgramParameter(i,t.ACTIVE_UNIFORMS);for(let e=0;e<s;e++){let n=t.getActiveUniform(i,e);if(n){let e=n.name.replace(/\[0\]$/,``);a[e]=t.getUniformLocation(i,e)}}return{program:i,uniforms:a}},c=s(`#version 300 es
    precision highp float;
    precision highp int;
    uniform float uAspect;
    uniform float uTime;
    uniform vec3 uRamp[8];
    uniform int uCount;
    uniform int uType;
    uniform vec2 uDir;
    uniform float uExtent;
    uniform float uBands;
    uniform float uSoftness;
    uniform float uFlow;
    uniform float uScale;
    uniform float uSilk;
    uniform vec4 uStir[24];
    uniform float uStirWeight[24];
    uniform vec4 uTwirl[4];
    uniform vec2 uSeed;
    uniform float uContrast;
    uniform float uSaturation;
    uniform float uSettle;
    uniform float uReveal;
    in vec2 vUv;
    out vec4 outColor;

    vec2 hash2(vec2 p) {
      vec3 q = fract(vec3(p.xyx) * vec3(0.1031, 0.103, 0.0973));
      q += dot(q, q.yzx + 33.33);
      return fract((q.xx + q.yz) * q.zy) * 2.0 - 1.0;
    }

    float noise(vec2 p) {
      vec2 i = floor(p);
      vec2 f = fract(p);
      vec2 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
      float a = dot(hash2(i), f);
      float b = dot(hash2(i + vec2(1.0, 0.0)), f - vec2(1.0, 0.0));
      float c = dot(hash2(i + vec2(0.0, 1.0)), f - vec2(0.0, 1.0));
      float d = dot(hash2(i + vec2(1.0, 1.0)), f - vec2(1.0, 1.0));
      return 0.5 + 0.5 * mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
    }

    vec2 drift(vec2 p, float t) {
      vec2 w1 = vec2(
        noise(p * 0.85 + vec2(t * 0.11, t * 0.07)),
        noise(p * 0.85 + vec2(4.1, 1.7) - vec2(t * 0.08, t * 0.12))
      );
      vec2 w2 = vec2(
        noise(p * 1.55 + w1 * 1.8 + vec2(1.3, 7.1) + t * 0.05),
        noise(p * 1.55 + w1 * 1.8 + vec2(6.4, 2.2) - t * 0.06)
      );
      return (w1 - 0.5) * 1.1 + (w2 - 0.5) * 0.55;
    }

    vec2 warp(vec2 p) {
      vec2 q = p / uScale;
      if (uType == 1) {
        float turn = uTime * 0.35;
        q = mat2(cos(turn), sin(turn), -sin(turn), cos(turn)) * q;
      } else {
        q += vec2(-uDir.y, uDir.x) * uTime * 0.45;
      }
      return p + drift(q + uSeed, uTime) * uFlow * uScale * uSettle;
    }

    float coord(vec2 p) {
      vec2 w = warp(p);
      return uType == 1 ? 1.0 - length(w) * 1.1 : dot(w, uDir) / uExtent + 0.5;
    }

    vec3 labToRgb(vec3 lab) {
      float l = lab.x + 0.3963377774 * lab.y + 0.2158037573 * lab.z;
      float m = lab.x - 0.1055613458 * lab.y - 0.0638541728 * lab.z;
      float s = lab.x - 0.0894841775 * lab.y - 1.2914855480 * lab.z;
      l = l * l * l;
      m = m * m * m;
      s = s * s * s;
      return vec3(
        4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
        -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
        -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s
      );
    }

    vec3 encode(vec3 c) {
      c = clamp(c, 0.0, 1.0);
      return mix(c * 12.92, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c));
    }

    void main() {
      vec2 p = (vUv - 0.5) * vec2(uAspect, 1.0);
      for (int i = 0; i < 24; i++) {
        float w = uStirWeight[i];
        if (w <= 0.0) continue;
        vec2 d = p - uStir[i].xy;
        p -= uStir[i].zw * w * exp(-dot(d, d) / 0.045);
      }
      for (int i = 0; i < 4; i++) {
        float angle = uTwirl[i].z;
        if (angle == 0.0) continue;
        vec2 d = p - uTwirl[i].xy;
        float a = angle * exp(-dot(d, d) / (uTwirl[i].w * uTwirl[i].w));
        float c = cos(a);
        float s = sin(a);
        p = uTwirl[i].xy + mat2(c, -s, s, c) * d;
      }
      float raw = coord(p);
      float s = raw;
      if (uBands > 1.0) {
        s *= uBands;
        float cycle = floor(s);
        s = fract(s);
        if (mod(cycle, 2.0) > 0.5) s = 1.0 - s;
      }
      s = clamp(s, 0.0, 1.0);
      float scaled = s * float(uCount - 1);
      int index = int(min(floor(scaled), float(uCount - 2)));
      float f = scaled - float(index);
      float edge = max(uSoftness * 0.5, fwidth(scaled) * 0.75);
      float shaped = smoothstep(0.5 - edge, 0.5 + edge, f);
      vec3 from = uRamp[0];
      vec3 to = uRamp[1];
      for (int i = 0; i < 7; i++) {
        if (i == index) {
          from = uRamp[i];
          to = uRamp[i + 1];
        }
      }
      vec3 lab = mix(from, to, shaped);
      if (uSilk > 0.0) {
        vec2 grad = vec2(dFdx(raw), dFdy(raw)) * 180.0;
        vec2 slope = grad * sin(3.14159265 * clamp(raw, 0.0, 1.0) * uBands) * uSilk * 4.0;
        vec3 normal = normalize(vec3(-slope, 1.0));
        vec3 light = normalize(vec3(-uDir.y, uDir.x, 1.2));
        float diffuse = dot(normal, light) - light.z;
        lab = uRamp[0] + (lab - uRamp[0]) * (1.0 + (diffuse * 0.35 + max(diffuse, 0.0) * diffuse * 0.6) * uSilk);
      }
      lab = mix(uRamp[0], lab, smoothstep(0.0, 1.0, uReveal * 1.5 - length(vUv - 0.5) * 0.6));
      lab.x = (lab.x - 0.55) * uContrast + 0.55;
      lab.yz *= uSaturation;
      outColor = vec4(encode(labToRgb(lab)), 1.0);
    }`),l=s(`#version 300 es
    precision highp float;
    uniform sampler2D uField;
    uniform float uGrain;
    uniform float uGrainSize;
    uniform float uFrame;
    in vec2 vUv;
    out vec4 outColor;

    float hash(vec2 p) {
      vec3 q = fract(vec3(p.xyx) * 0.1031);
      q += dot(q, q.yzx + 33.33);
      return fract((q.x + q.y) * q.z);
    }

    float clump(vec2 p) {
      vec2 i = floor(p);
      vec2 f = fract(p);
      vec2 u = f * f * (3.0 - 2.0 * f);
      return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
    }

    void main() {
      vec3 color = texture(uField, vUv).rgb;
      vec2 pixel = gl_FragCoord.xy + uFrame * vec2(17.0, 59.0);
      float fine = hash(pixel) + hash(pixel + 7.13) - 1.0;
      float coarse = (clump(pixel / max(uGrainSize, 1.0)) - 0.5) * 2.0;
      float grain = mix(fine, coarse, clamp(uGrainSize - 1.0, 0.0, 1.0) * 0.8);
      float luma = dot(color, vec3(0.2126, 0.7152, 0.0722));
      color += grain * uGrain * (0.45 + 2.2 * luma * (1.0 - luma));
      outColor = vec4(clamp(color, 0.0, 1.0), 1.0);
    }`);if(!c||!l)return;let d=c.uniforms,f=l.uniforms,p=t.createVertexArray(),v=t.createTexture();t.bindTexture(t.TEXTURE_2D,v),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE);let y=t.createFramebuffer(),x={width:0,height:0},S=new Float32Array(24),C=e=>{let t=e.replace(`#`,``),n=parseInt(t,16);return[(n>>16&255)/255,(n>>8&255)/255,(n&255)/255]},w=h.shaderColors;S.fill(0),w.map(e=>a(C(e))).forEach((e,t)=>{S.set(e,t*3)});let T=new Float32Array(96),E=new Float32Array(24),D=new Float32Array(16),O=0,k=0,A=0,j=0,M=0,N=0,P=0,F=0,I=0,L=0,R=1,z=1,B=null,V=typeof window<`u`&&window.matchMedia&&window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,H=r(),U=u||document.hidden||b(),W=!1,G=performance.now()+2200,K=()=>{H||V||U||(G=Math.max(G,performance.now()+2800),_.current||=(F=0,I=0,requestAnimationFrame(Y)))},q=()=>{z=Math.min(window.devicePixelRatio||1,1.2);let n=Math.round(window.innerWidth*z),r=Math.round(window.innerHeight*z);(e.width!==n||e.height!==r)&&(e.width=n,e.height=r),R=n/(r||1),B=e.getBoundingClientRect();let i=Math.max(1,Math.min(480,Math.round(n*.42))),a=Math.max(1,Math.round(i/(R||1)));(x.width!==i||x.height!==a)&&(x.width=i,x.height=a,t.bindTexture(t.TEXTURE_2D,v),t.texImage2D(t.TEXTURE_2D,0,t.RGBA8,i,a,0,t.RGBA,t.UNSIGNED_BYTE,null),t.bindFramebuffer(t.FRAMEBUFFER,y),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,v,0))};q(),window.addEventListener(`resize`,q);let J=t=>{if(!n||U)return;let r=performance.now()*.001;if(r-j<.04)return;j=r;let i=B||=e.getBoundingClientRect();if(!i.width||!i.height)return;let a=((t.clientX-i.left)/i.width-.5)*R,o=-((t.clientY-i.top)/i.height-.5),s=a-k,c=o-A;k=a,A=o;let l=Math.hypot(s,c);if(l<.005)return;let u=O%24;T[u*4]=a,T[u*4+1]=o,T[u*4+2]=s*1.5,T[u*4+3]=c*1.5,E[u]=Math.min(l*3.5,1),O++,K()};n&&window.addEventListener(`pointermove`,J,{passive:!0});let Y=n=>{if(U){_.current=0;return}if(W&&I&&n-I<48){_.current=requestAnimationFrame(Y);return}I=n;let r=F?Math.min(Math.max((n-F)/1e3,.001),.07):1/20;F=n,L+=r*.16,P<1&&(P=Math.min(1,P+r/1.6)),N+=r,N>1/24&&(N=0,M=(M+1)%97);for(let e=0;e<24;e++)E[e]>0&&(E[e]*=.94);t.bindVertexArray(p),t.bindFramebuffer(t.FRAMEBUFFER,y),t.viewport(0,0,x.width,x.height),t.useProgram(c.program);let i=55*Math.PI/180,a=Math.sin(i),o=Math.cos(i);t.uniform1f(d.uAspect,R),t.uniform1f(d.uTime,L),t.uniform3fv(d.uRamp,S),t.uniform1i(d.uCount,w.length),t.uniform1i(d.uType,0),t.uniform2f(d.uDir,a,o),t.uniform1f(d.uExtent,R*Math.abs(a)+Math.abs(o)),t.uniform1f(d.uBands,1),t.uniform1f(d.uSoftness,1),t.uniform1f(d.uFlow,.8),t.uniform1f(d.uScale,1),t.uniform1f(d.uSilk,.35),t.uniform4fv(d.uStir,T),t.uniform1fv(d.uStirWeight,E),t.uniform4fv(d.uTwirl,D),t.uniform2f(d.uSeed,0,0),t.uniform1f(d.uContrast,1),t.uniform1f(d.uSaturation,1),t.uniform1f(d.uSettle,P*P*(3-2*P)),t.uniform1f(d.uReveal,P),t.drawArrays(t.TRIANGLES,0,3),t.bindFramebuffer(t.FRAMEBUFFER,null),t.viewport(0,0,e.width,e.height),t.useProgram(l.program),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,v),t.uniform1i(f.uField,0),t.uniform1f(f.uGrain,.08),t.uniform1f(f.uGrainSize,1.2*z),t.uniform1f(f.uFrame,M),t.drawArrays(t.TRIANGLES,0,3),W=!0,!V&&!H&&!U&&(P<1||n<G)?_.current=requestAnimationFrame(Y):_.current=0},X=()=>{let e=u||document.hidden||b();e!==U&&(U=e,U?_.current&&=(cancelAnimationFrame(_.current),0):!V&&!H&&!_.current&&(G=Math.max(G,performance.now()+1800),F=0,I=0,_.current=requestAnimationFrame(Y)))};document.addEventListener(`visibilitychange`,X);let Z=null;return typeof MutationObserver<`u`&&document.body&&(Z=new MutationObserver(X),Z.observe(document.body,{childList:!0})),(!U||!W)&&(_.current=requestAnimationFrame(Y)),()=>{cancelAnimationFrame(_.current),window.removeEventListener(`resize`,q),document.removeEventListener(`visibilitychange`,X),Z&&Z.disconnect(),n&&window.removeEventListener(`pointermove`,J),p&&t.deleteVertexArray(p),t.deleteFramebuffer(y),t.deleteTexture(v),t.deleteProgram(c.program),t.deleteProgram(l.program)}},[h,n,m,u]),!m){let e=w%Math.max(1,C.length),n=E===null?null:E%Math.max(1,C.length);return(0,y.jsxs)(`div`,{style:{position:`fixed`,inset:0,zIndex:0,pointerEvents:`none`,overflow:`hidden`,backgroundColor:`#070a10`,opacity:t,transition:`opacity 0.4s ease`},children:[C.map((t,r)=>{let i=r===e;return!i&&(n===null||r!==n||r===e)?null:(0,y.jsx)(`div`,{style:{position:`absolute`,inset:0,backgroundImage:`url("${t}")`,backgroundSize:`cover`,backgroundPosition:`center 30%`,backgroundRepeat:`no-repeat`,filter:`blur(48px) brightness(0.85) saturate(150%)`,transform:`scale(1.12) translateZ(0)`,opacity:+!!i,transition:`opacity 1.6s cubic-bezier(0.16, 1, 0.3, 1)`,willChange:`opacity`}},t+r)}),(0,y.jsx)(`div`,{style:{position:`absolute`,inset:0,background:`radial-gradient(ellipse at 50% 25%, rgba(4, 8, 14, 0.22) 0%, rgba(4, 8, 14, 0.72) 75%, #04080e 100%)`,pointerEvents:`none`}})]})}return(0,y.jsx)(`div`,{style:{position:`fixed`,inset:0,zIndex:0,pointerEvents:`none`,overflow:`hidden`,backgroundColor:h.bg,opacity:t,transition:`opacity 0.4s ease`},children:(0,y.jsx)(`canvas`,{ref:g,style:{position:`absolute`,inset:0,width:`100%`,height:`100%`,display:`block`}})})});export{v as n,p as r,x as t};