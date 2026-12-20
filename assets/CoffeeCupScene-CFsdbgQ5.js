import{r as e}from"./rolldown-runtime-BLXQ4ufn.js";import{_ as t,a as n,b as r,c as i,d as a,f as o,g as s,h as c,i as l,l as u,m as d,n as f,o as p,p as m,r as h,s as g,t as _,u as v,v as y,y as b}from"./three-RIHNtz_Q.js";import{t as x}from"./index-BrsQiL_G.js";var S=e(r(),1),C=b(),w=`#f3e8d8`,T=`#c85c36`;function E(e){let t=e;return()=>{t+=0x6d2b79f5;let e=t;return e=Math.imul(e^e>>>15,e|1),(((e^=e+Math.imul(e^e>>>7,e|61))^e>>>14)>>>0)/4294967296}}function D(e,t){let n=document.createElement(`canvas`);n.width=128,n.height=128;let r=n.getContext(`2d`),i=r.createRadialGradient(64,64,2,64,64,64);i.addColorStop(0,e),i.addColorStop(.45,t),i.addColorStop(1,`rgba(255,255,255,0)`),r.fillStyle=i,r.fillRect(0,0,128,128);let o=new p(n);return o.colorSpace=a,o}function O(){let e=document.createElement(`canvas`);e.width=1024,e.height=512;let t=e.getContext(`2d`),n=t.createLinearGradient(0,0,0,512);n.addColorStop(0,`#fff8ec`),n.addColorStop(.38,`#efd9bf`),n.addColorStop(.52,`#a27a5f`),n.addColorStop(1,`#25130c`),t.fillStyle=n,t.fillRect(0,0,1024,512),t.fillStyle=`rgba(255,255,247,0.95)`,t.fillRect(95,70,230,230),t.fillStyle=`rgba(255,240,214,0.72)`,t.fillRect(600,55,310,170),t.fillStyle=`rgba(255,182,116,0.55)`,t.fillRect(405,120,90,220),t.fillStyle=`rgba(118,131,82,0.35)`,t.fillRect(820,280,160,180);let r=new p(e);return r.mapping=303,r.colorSpace=a,r}function k(){let e=S.useMemo(()=>new o({uniforms:{uTime:{value:0}},vertexShader:`
          varying vec2 vUv;
          void main() {
            vUv = uv;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `,fragmentShader:`
          uniform float uTime;
          varying vec2 vUv;

          float hash(vec2 p) {
            return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
          }

          float noise(vec2 p) {
            vec2 i = floor(p);
            vec2 f = fract(p);
            vec2 u = f * f * (3.0 - 2.0 * f);
            return mix(
              mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
              mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
              u.y
            );
          }

          float fbm(vec2 p) {
            float value = 0.0;
            float amp = 0.5;
            for (int i = 0; i < 4; i++) {
              value += amp * noise(p);
              p = p * 2.03 + vec2(13.0, 7.0);
              amp *= 0.5;
            }
            return value;
          }

          void main() {
            vec2 p = vUv * 2.0 - 1.0;
            float r = length(p);
            float angle = uTime * 0.07;
            mat2 spin = mat2(cos(angle), -sin(angle), sin(angle), cos(angle));
            vec2 q = spin * p;

            float n = fbm(q * 3.4 + fbm(q * 2.0 - uTime * 0.04) * 1.4);
            vec3 espresso = vec3(0.12, 0.05, 0.02);
            vec3 crema = vec3(0.46, 0.23, 0.09);
            vec3 gold = vec3(0.78, 0.5, 0.25);
            vec3 col = mix(espresso, crema, smoothstep(0.24, 0.8, n));
            col = mix(col, gold, smoothstep(0.58, 0.95, n) * smoothstep(1.0, 0.32, r) * 0.72);

            float swirl = sin(r * 20.0 - uTime * 0.32 + fbm(q * 4.0) * 3.2);
            col += vec3(0.13, 0.065, 0.02) * smoothstep(0.4, 1.0, swirl) * smoothstep(0.98, 0.2, r);

            // A little crescent moon and two dots, poured in foam.
            float outer = smoothstep(0.47, 0.31, length(q - vec2(-0.16, 0.08)));
            float inner = smoothstep(0.42, 0.27, length(q - vec2(0.02, 0.0)));
            float milk = clamp(outer - inner, 0.0, 1.0);
            milk = max(milk, smoothstep(0.12, 0.03, length(q - vec2(0.23, -0.16))) * 0.92);
            milk = max(milk, smoothstep(0.075, 0.015, length(q - vec2(0.3, 0.04))) * 0.88);
            col = mix(col, vec3(0.97, 0.91, 0.82), milk);

            col *= mix(0.72, 1.0, smoothstep(1.0, 0.72, r));
            gl_FragColor = vec4(col, 1.0);
            #include <tonemapping_fragment>
            #include <colorspace_fragment>
          }
        `}),[]);return S.useEffect(()=>()=>e.dispose(),[e]),f(({clock:t})=>{e.uniforms.uTime.value=t.elapsedTime}),C.jsx(`mesh`,{position:[0,.705,0],rotation:[-Math.PI/2,0,0],material:e,children:C.jsx(`circleGeometry`,{args:[1,96]})})}function A({reduced:e}){let t=S.useRef(null),n=S.useMemo(()=>{let e=E(17),t=D(`rgba(255,247,236,0.95)`,`rgba(255,240,222,0.4)`);return{items:Array.from({length:11},(n,r)=>({x:(e()-.5)*1.05,z:(e()-.5)*.6,offset:r/11+e()*.08,sway:.12+e()*.16,size:.62+e()*.55,speed:.085+e()*.035,material:new d({map:t,transparent:!0,opacity:0,depthWrite:!1,color:`#fff8ef`})})),texture:t}},[]);return S.useEffect(()=>()=>{n.items.forEach(e=>e.material.dispose()),n.texture.dispose()},[n]),f(({clock:e})=>{let r=t.current?.children;if(!r)return;let i=e.elapsedTime;n.items.forEach((e,t)=>{let n=r[t],a=(e.offset+i*e.speed)%1,o=a*1.7;n.position.set(e.x+Math.sin(i*.65+t*1.7)*e.sway*(.35+a),.96+o,e.z+Math.cos(i*.5+t)*.12*a);let s=e.size*(.5+a*.95);n.scale.set(s,s*1.35,1),e.material.opacity=Math.sin(a*Math.PI)**1.45*.2})}),e?null:C.jsx(`group`,{ref:t,children:n.items.map((e,t)=>C.jsx(`sprite`,{material:e.material,position:[e.x,1,e.z]},t))})}function j({reduced:e}){let n=S.useMemo(()=>{let e=[[0,-.99],[.5,-.99],[.6,-.94],[.74,-.62],[.92,-.12],[1.08,.44],[1.15,.82],[1.13,.89],[1.06,.87],[1,.5],[.86,-.08],[.64,-.62],[.46,-.86],[0,-.88]].map(([e,n])=>new t(e,n)),n=[[0,-1.13],[.62,-1.13],[.92,-1.1],[1.42,-1.01],[1.9,-.9],[2.03,-.84],[2.01,-.79],[1.88,-.82],[1.4,-.92],[.9,-1],[.6,-1.03],[0,-1.03]].map(([e,n])=>new t(e,n)),r=new g([new y(.99,.4,0),new y(1.42,.5,0),new y(1.74,.28,0),new y(1.72,-.08,0),new y(1.46,-.4,0),new y(.86,-.5,0)]);return{cup:new u(e,112),saucer:new u(n,112),handle:new s(r,72,.1,18,!1)}},[]);return S.useEffect(()=>()=>{n.cup.dispose(),n.saucer.dispose(),n.handle.dispose()},[n]),C.jsxs(`group`,{position:[0,-.02,0],children:[C.jsx(`mesh`,{geometry:n.cup,castShadow:!0,children:C.jsx(`meshPhysicalMaterial`,{color:w,roughness:.28,metalness:0,clearcoat:.72,clearcoatRoughness:.22,side:2})}),C.jsxs(`mesh`,{position:[0,.88,0],rotation:[Math.PI/2,0,0],children:[C.jsx(`torusGeometry`,{args:[1.12,.062,22,112]}),C.jsx(`meshPhysicalMaterial`,{color:w,roughness:.22,clearcoat:.8,clearcoatRoughness:.18})]}),C.jsxs(`mesh`,{position:[0,.3,0],rotation:[Math.PI/2,0,0],children:[C.jsx(`torusGeometry`,{args:[1.045,.024,14,112]}),C.jsx(`meshStandardMaterial`,{color:T,roughness:.42})]}),C.jsxs(`mesh`,{position:[0,-.5,0],rotation:[Math.PI/2,0,0],children:[C.jsx(`torusGeometry`,{args:[.8,.02,14,112]}),C.jsx(`meshStandardMaterial`,{color:T,roughness:.42})]}),C.jsx(`mesh`,{geometry:n.handle,children:C.jsx(`meshPhysicalMaterial`,{color:w,roughness:.3,clearcoat:.65,clearcoatRoughness:.25})}),C.jsx(k,{}),C.jsx(A,{reduced:e}),C.jsx(`mesh`,{geometry:n.saucer,children:C.jsx(`meshPhysicalMaterial`,{color:w,roughness:.3,clearcoat:.62,clearcoatRoughness:.24,side:2})}),C.jsxs(`mesh`,{position:[0,-.835,0],rotation:[Math.PI/2,0,0],children:[C.jsx(`torusGeometry`,{args:[2.025,.034,16,128]}),C.jsx(`meshStandardMaterial`,{color:T,roughness:.45})]})]})}function M(){let e=S.useRef(null),t=S.useRef(null),n=S.useMemo(()=>new v,[]),r=S.useMemo(()=>new i,[]),a=S.useMemo(()=>{let e=E(42);return Array.from({length:26},()=>({radius:2.25+e()*1.75,angle:e()*Math.PI*2,height:.15+e()*2.7,scale:.55+e()*.55,speed:.06+e()*.1,spin:new y(e()*2-1,e()*2-1,e()*2-1).multiplyScalar(1.4),tilt:e()*Math.PI}))},[]),{bodyGeometry:o,creaseGeometry:s}=S.useMemo(()=>{let e=new m(.18,24,16);e.scale(.78,1.04,.56);let t=new c(.13,.014,6,22,Math.PI*1.05);return t.rotateZ(Math.PI/2-Math.PI*1.05/2),t.translate(0,0,.1),{bodyGeometry:e,creaseGeometry:t}},[]);return S.useEffect(()=>()=>{o.dispose(),s.dispose()},[o,s]),f(({clock:i})=>{let o=e.current,s=t.current,c=o?.parent;o&&s&&c&&(c.rotation.y=i.elapsedTime*.045,a.forEach((e,t)=>{let a=i.elapsedTime,c=e.angle+a*e.speed;n.position.set(Math.cos(c)*e.radius,e.height+Math.sin(a*.75+t*1.31)*.18,Math.sin(c)*e.radius*.75-.2),n.rotation.set(a*e.spin.x*.28+e.tilt,a*e.spin.y*.3,a*e.spin.z*.24),n.scale.setScalar(e.scale),n.updateMatrix(),o.setMatrixAt(t,n.matrix),s.setMatrixAt(t,n.matrix),r.setHSL(.055,.48,.17+t%4*.02),o.setColorAt(t,r)}),o.instanceMatrix.needsUpdate=!0,s.instanceMatrix.needsUpdate=!0,o.instanceColor&&(o.instanceColor.needsUpdate=!0))}),C.jsxs(`group`,{children:[C.jsx(`instancedMesh`,{ref:e,args:[o,void 0,a.length],children:C.jsx(`meshStandardMaterial`,{roughness:.48,metalness:.04,toneMapped:!0})}),C.jsx(`instancedMesh`,{ref:t,args:[s,void 0,a.length],children:C.jsx(`meshStandardMaterial`,{color:`#1d0b06`,roughness:.68})})]})}function N(){let e=S.useMemo(()=>new o({uniforms:{uTop:{value:new i(`#e58a58`)},uBottom:{value:new i(`#bf4d30`)}},vertexShader:`
          varying vec2 vUv;
          void main() {
            vUv = uv;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `,fragmentShader:`
          uniform vec3 uTop;
          uniform vec3 uBottom;
          varying vec2 vUv;
          void main() {
            float r = length(vUv - 0.5) * 2.0;
            vec3 col = mix(uBottom, uTop, smoothstep(0.15, 0.95, vUv.y));
            col += vec3(0.06, 0.03, 0.01) * (1.0 - smoothstep(0.0, 0.9, r));
            gl_FragColor = vec4(col, 1.0);
            #include <tonemapping_fragment>
            #include <colorspace_fragment>
          }
        `}),[]);return S.useEffect(()=>()=>e.dispose(),[e]),C.jsxs(`group`,{position:[.22,.3,-3.25],children:[C.jsx(`mesh`,{material:e,children:C.jsx(`circleGeometry`,{args:[2.78,96]})}),C.jsxs(`mesh`,{position:[0,0,.02],children:[C.jsx(`ringGeometry`,{args:[2.93,2.95,128]}),C.jsx(`meshBasicMaterial`,{color:`#7b8a5c`,transparent:!0,opacity:.8})]}),C.jsxs(`mesh`,{position:[.1,.08,.03],rotation:[0,0,.35],children:[C.jsx(`ringGeometry`,{args:[3.22,3.232,128,1,.35,1.2]}),C.jsx(`meshBasicMaterial`,{color:T,transparent:!0,opacity:.6})]})]})}function P({reduced:e}){let t=S.useRef(null),r=S.useMemo(()=>{let e=E(7),t=new Float32Array(138);for(let n=0;n<46;n++)t[n*3]=(e()-.5)*9,t[n*3+1]=(e()-.5)*5.5,t[n*3+2]=-.8-e()*2.4;let r=new n;return r.setAttribute(`position`,new l(t,3)),r},[]);return S.useEffect(()=>()=>r.dispose(),[r]),f((n,r)=>{!e&&t.current&&(t.current.rotation.z+=r*.018)}),C.jsx(`points`,{ref:t,geometry:r,children:C.jsx(`pointsMaterial`,{color:`#fff2df`,size:.055,sizeAttenuation:!0,transparent:!0,opacity:.6,depthWrite:!1})})}function F({interaction:e,progress:t,reduced:n}){let{camera:r,size:i,scene:a}=h(),o=S.useRef(null),s=S.useRef({px:0,py:0,p:0});return S.useEffect(()=>{let e=O();return a.environment=e,a.environmentIntensity=.85,()=>{a.environment=null,e.dispose()}},[a]),S.useEffect(()=>(i.width/i.height>1.05?r.setViewOffset(i.width,i.height,-i.width*.2,-i.height*.01,i.width,i.height):r.setViewOffset(i.width,i.height,0,0,i.width,i.height),r.updateProjectionMatrix(),()=>{r.clearViewOffset()}),[r,i]),f((i,a)=>{let c=i.clock.elapsedTime,l=Math.min(a,.05),u=n?0:t.current??0;s.current.p+=(u-s.current.p)*(1-.002**l);let d=e.current,f=d?d.px:0,p=d?d.py:0;s.current.px+=(f-s.current.px)*(1-.003**l),s.current.py+=(p-s.current.py)*(1-.003**l);let m=s.current.p;d&&(d.dragging||(d.spin+=d.velocity,d.velocity*=.93**(l*60)),n||(d.spin+=l*.075),d.pulse*=.9**(l*60));let h=d?d.pulse:0,g=d?d.spin:c*.075,_=o.current;if(_){let e=.02+Math.sin(c*.85)*.035+m*.2;_.position.set(0,e,0),_.rotation.y=g+s.current.px*.34+Math.sin(c*.22)*.06+m*2.35,_.rotation.x=-s.current.py*.12+Math.sin(c*.42)*.02-m*.14,_.rotation.z=s.current.px*.035+Math.sin(c*.5)*.012;let t=1+h*.055;_.scale.setScalar(t)}let v=r,y=m*m*(3-2*m);v.position.x=-.2*y,v.position.y=.52+y*.32,v.position.z=8.35-y*1.8,v.lookAt(0,.18+y*.08,0)}),C.jsxs(C.Fragment,{children:[C.jsx(`ambientLight`,{intensity:.5,color:`#ffead4`}),C.jsx(`directionalLight`,{position:[4.5,6.5,5.5],intensity:2.2,color:`#fff2e2`}),C.jsx(`directionalLight`,{position:[-5,2.5,-3],intensity:1.3,color:`#ffb37b`}),C.jsx(`directionalLight`,{position:[0,3.5,-4],intensity:.9,color:`#ffd8b0`}),C.jsx(`pointLight`,{position:[-2.6,1.8,2.8],intensity:9,distance:9,decay:2,color:`#ffbf8a`}),C.jsx(N,{}),C.jsxs(`group`,{ref:o,children:[C.jsx(j,{reduced:n}),!n&&C.jsx(M,{})]}),C.jsx(P,{reduced:n})]})}function I({interaction:e,progress:t,reduced:n}){let[r,i]=S.useState(!1);return r?C.jsx(x,{}):C.jsx(_,{className:`cup-canvas`,dpr:[1,1.85],camera:{position:[0,.52,8.35],fov:32,near:.1,far:80},gl:{antialias:!0,alpha:!0,powerPreference:`high-performance`,preserveDrawingBuffer:!1},frameloop:n?`demand`:`always`,fallback:C.jsx(x,{}),onCreated:({gl:e})=>{e.toneMapping=4,e.toneMappingExposure=1.06,e.domElement.addEventListener(`webglcontextlost`,e=>{e.preventDefault(),i(!0)},!1)},children:C.jsx(F,{interaction:e,progress:t,reduced:n})})}export{I as default};