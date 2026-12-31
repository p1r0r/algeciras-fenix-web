import{A as $,B as Be,C as Oe,D as Y,E as Ge,F as oe,G as Xe,H as ne,I as se,J as le,K as ce,L as de,M as Ve,a as te,b as Ce,c as De,d as Pe,e as ae,f as je,g as ze,h as Le,i as re,j as ge,k as ve,l as we,m as F,n as xe,o as I,p as q,q as X,r as Ae,s as ie,t as Fe,u as He,v as We,w as _e,x as G,y as Ue,z as Z}from"./chunk.js";var J=class t extends G{constructor(y,e={}){super(y),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this._reflectionCameras=new WeakMap;let x=this,n=e.color!==void 0?new X(e.color):new X(8355711),s=e.textureWidth||512,u=e.textureHeight||512,g=e.clipBias||0,c=e.shader||t.ReflectorShader,r=e.multisample!==void 0?e.multisample:4,d=new _e,a=new F,l=new F,o=new F,m=new q,p=new F(0,0,-1),h=new xe,P=new F,A=new F,D=new xe,i=new q,b=new I(s,u,{samples:r,type:re}),T=new Y({name:c.name!==void 0?c.name:"unspecified",uniforms:Oe.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});T.uniforms.tDiffuse.value=b.texture,T.uniforms.color.value=n,T.uniforms.textureMatrix.value=i,this.material=T,this.onBeforeRender=function(v,M,C){let w=this.getReflectionCamera(C);if(l.setFromMatrixPosition(x.matrixWorld),o.setFromMatrixPosition(C.matrixWorld),m.extractRotation(x.matrixWorld),a.set(0,0,1),a.applyMatrix4(m),P.subVectors(l,o),P.dot(a)>0===!0&&this.forceUpdate===!1)return;P.reflect(a).negate(),P.add(l),m.extractRotation(C.matrixWorld),p.set(0,0,-1),p.applyMatrix4(m),p.add(o),A.subVectors(l,p),A.reflect(a).negate(),A.add(l),w.position.copy(P),w.up.set(0,1,0),w.up.applyMatrix4(m),w.up.reflect(a),w.lookAt(A),w.far=C.far,w.updateMatrixWorld(),w.projectionMatrix.copy(C.projectionMatrix),w.projectionMatrix.elements[8]*=-1,w.projectionMatrix.elements[12]*=-1,i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(w.projectionMatrix),i.multiply(w.matrixWorldInverse),i.multiply(x.matrixWorld),d.setFromNormalAndCoplanarPoint(a,l),d.applyMatrix4(w.matrixWorldInverse),h.set(d.normal.x,d.normal.y,d.normal.z,d.constant);let R=w.projectionMatrix;w.isOrthographicCamera?(D.x=(Math.sign(h.x)+R.elements[8])/R.elements[0],D.y=(Math.sign(h.y)+R.elements[9])/R.elements[5],D.z=-C.far,D.w=1):(D.x=(Math.sign(h.x)+R.elements[8])/R.elements[0],D.y=(Math.sign(h.y)+R.elements[9])/R.elements[5],D.z=-1,D.w=(1+R.elements[10])/R.elements[14]),h.multiplyScalar(2/h.dot(D)),R.elements[2]=h.x,R.elements[6]=h.y,w.isOrthographicCamera?(R.elements[10]=h.z-g,R.elements[14]=h.w-1):(R.elements[10]=h.z+1-g,R.elements[14]=h.w),x.visible=!1;let H=v.getRenderTarget(),E=v.xr.enabled,_=v.shadowMap.autoUpdate;v.xr.enabled=!1,v.shadowMap.autoUpdate=!1,v.setRenderTarget(b),v.state.buffers.depth.setMask(!0),v.autoClear===!1&&v.clear(),v.render(M,w),v.xr.enabled=E,v.shadowMap.autoUpdate=_,v.setRenderTarget(H);let U=C.viewport;U!==void 0&&v.state.viewport(U),x.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return b},this.dispose=()=>{super.dispose(),b.dispose(),x.material.dispose()},this.getReflectionCamera=function(v){let M=this._reflectionCameras.get(v);return M===void 0&&(M=v.clone(),this._reflectionCameras.set(v,M)),M}}};J.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};function qe(t){let y=document.createElement("canvas"),e=y.getContext("2d");y.width=y.height=512;let x=1736,n=()=>(x=x*16807%2147483647)/2147483647,s=r=>`rgb(${r},${r},${r})`;if(e.fillStyle=s(220),e.fillRect(0,0,512,512),t==="piedra")for(let r=0;r<16;r++)for(let d=-n()*60;d<512;){let a=30+n()*54;e.fillStyle=s(145),e.fillRect(d,r*32,a,32),e.fillStyle=s(190+n()*65),e.fillRect(d+1,r*32+2,a-2,29),e.fillStyle="#ffffff55",e.fillRect(d+2,r*32+2,a-5,2),d+=a}else if(t==="teja"){for(let r=0;r<512;r++)e.fillStyle=s(205+38*Math.sin(r*Math.PI/8)),e.fillRect(r,0,1,512);for(let r=0;r<512;r+=32)e.fillStyle="#321e1866",e.fillRect(0,r,512,2)}else if(t==="nogal")for(let r=0;r<512;r++)e.fillStyle=s(110+n()*140),e.fillRect(0,r,512,1);let u=e.getImageData(0,0,512,512),g=[4,8,16,32,128].map(r=>({n:r,a:Array.from({length:r*r},n)}));for(let r=0;r<512*512;r++){let d=(n()-.5)*43;for(let{n:a,a:l}of g){let o=r%512*a/512,m=(r>>9)*a/512,p=o|0,h=m|0,P=A=>ve.lerp(l[A%a*a+p],l[A%a*a+(p+1)%a],o-p);d+=(ve.lerp(P(h),P(h+1),m-h)-.5)*(t==="tierra"?54:16)}for(let a=0;a<3;a++)u.data[r*4+a]+=d}e.putImageData(u,0,0);let c=new Z(y);return c.wrapS=c.wrapT=ae,c.anisotropy=4,c}function Ze(t,y,e,x){let n=y.geometry,s=n.attributes.position,u=n.attributes.normal,g=["piedra","caliza"].includes(t.name)?"piedra":["teja","barro","ladrillo"].includes(t.name)?"teja":t.name==="nogal"?"nogal":"tierra";if(t.name==="luz")return;let c=["playa","pasto","monte","grava","tierra","cultivo","surco"].includes(t.name),r=c?36:g==="teja"?4:g==="piedra"?7:9,d=new Float32Array(s.count*2);for(let a=0;a<s.count;a++){let l=Math.abs(u.getX(a))>Math.abs(u.getZ(a)),o=c||Math.abs(u.getY(a))>.62;d[2*a]=(!o&&l?s.getZ(a):s.getX(a))/r,d[2*a+1]=(o?s.getZ(a):s.getY(a))/r}n.setAttribute("uv",new He(d,2)),t.map=e[c?"tierra":g],x&&["piedra","teja","nogal"].includes(g)&&(t.bumpMap=t.map,t.bumpScale=.075,t.onBeforeCompile=a=>{a.fragmentShader=a.fragmentShader.replace("#include <opaque_fragment>",`
        if(any(isnan(outgoingLight)) || any(isinf(outgoingLight))) outgoingLight=diffuseColor.rgb;
        #include <opaque_fragment>`)}),t.side=De}function $e(t,y,e){let x={uniforms:{tDiffuse:{value:null},textureMatrix:{value:null},color:{value:null},time:{value:0},evening:{value:0},noise:{value:null},shore:{value:null},mirror:{value:t?1:0}},vertexShader:`
      uniform mat4 textureMatrix;
      varying vec4 projected;
      varying vec3 world;
      void main(){
        projected=textureMatrix*vec4(position,1.);
        world=(modelMatrix*vec4(position,1.)).xyz;
        gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
      }`,fragmentShader:`
      uniform sampler2D tDiffuse,noise,shore;
      uniform float time,evening,mirror;
      varying vec4 projected;
      varying vec3 world;
      float waves(vec2 p) {
        float s=time*.045;
        return texture2D(noise,p*vec2(.026,.066)+vec2(s,-s)).r+
          texture2D(noise,p*vec2(.066,.14)-vec2(s,s*.7)).r*.54+
          .055*sin(p.x*1.1+p.y*2.+time*1.25);
      }
      void main(){
        vec2 p=world.xz;
        vec3 view=normalize(cameraPosition-world);
        float dist=length(cameraPosition-world);
        float w=waves(p);
        vec2 slope=vec2(waves(p+vec2(.18,0.)),waves(p+vec2(0.,.18)))-w;
        vec3 normal=normalize(vec3(slope.x*.76,1.,slope.y*1.31));
        float fresnel=.035+.965*pow(1.-clamp(dot(view,normal),0.,1.),4.);
        vec2 uv=projected.xy/projected.w;
        vec3 sky=mix(vec3(.58,.79,.9),vec3(.69,.33,.15),evening);
        vec3 reflection=sky;
        if(mirror>.5) reflection=texture2D(tDiffuse,clamp(uv+slope*vec2(.037,.135),.001,.999)).rgb;
        vec2 coast=texture2D(shore,vec2(clamp((p.x+900.5)/1800.,0.,1.),.5)).rg;
        float d=p.y-(dot(coast,vec2(255.,255./256.))*5.-300.);
        d=min(d,(length((p-vec2(-24.,87.))*vec2(.75,1.))-19.));
        float depth=smoothstep(-3.,29.,d+6.*(w-1.25));
        vec3 body=mix(vec3(.072,.55,.44),vec3(.009,.165,.218),depth);
        body*=mix(1.,.165,evening)*(.68+.25*w);
        vec3 col=mix(body,reflection,min(.88,.16+.71*fresnel));
        vec3 sun=normalize(mix(vec3(.84,.72,.44),vec3(.57,.225,-.82),evening));
        float nh=clamp(dot(normal,normalize(view+sun)),0.,1.);
        vec3 radiance=mix(vec3(1.,.85,.56),vec3(1.,.43,.095),evening);
        col+=radiance*(pow(nh,420.)*4.8+pow(nh,28.)*.33);
        col+=vec3(.72,.93,.87)*smoothstep(1.33,1.65,w)*(1.-smoothstep(.2,4.7,abs(d-1.4+w)))*(.85-evening*.6);
        col=mix(col,sky,1.-exp(-dist*dist*.00000014));
        gl_FragColor=vec4(col,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`},n=new $(6500,6500),s=t?new J(n,{textureWidth:768,textureHeight:512,multisample:0,shader:x}):new G(n,new Y(x));s.rotation.x=-Math.PI/2;let u=s.material.uniforms;u.noise.value=y,u.textureMatrix.value??=new q;let g=new Uint8Array(1800*4),c=0;for(let d=0;d<1800;d++){let a=d-900;a>e.coast[c+1][0]&&c++;let[l,o]=e.coast[c],[m,p]=e.coast[c+1],h=Math.round(256*(300+o+(a-l)*(p-o)/(m-l)+.42*Math.sin(a*.49)+.23*Math.sin(a*1.1))/5);g[d*4]=h>>8,g[d*4+1]=h&255}let r=new Ue(g,1800,1);return r.magFilter=r.minFilter=je,r.needsUpdate=!0,u.shore.value=r,s}function Je(t,y){let e=new I(1,1,{type:y?re:Le,samples:y?2:0}),x=new I(1,1);e.texture.generateMipmaps=!0,e.texture.minFilter=ze;let n=new ne(-1,1,1,-1,0,2),s=new Y({uniforms:{image:{value:e.texture},evening:{value:0},sun:{value:new we},moving:{value:!1}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
      varying vec2 v;
      uniform sampler2D image;
      uniform vec2 sun;
      uniform bool moving;
      uniform float evening;
      void main(){
        vec3 c=texture2D(image,v).rgb;
        float grain=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
        if(!moving) {
        vec3 bloom=max(textureLod(image,v,2.4).rgb-.87,vec3(0.))*.28+
                   max(textureLod(image,v,3.8).rgb-.54,vec3(0.))*.23+
                   max(textureLod(image,v,5.).rgb-.39,vec3(0.))*.16;
        c+=bloom;
        vec2 delta=v-sun;
        float haze=exp(-length(delta)*2.5);
        float rays=0.;
        for(int i=0;i<10;i++){
          vec2 coord=v-delta*(float(i)+grain)*.066;
          rays+=smoothstep(.43,1.1,texture2D(image,coord).r);
        }
        c+=vec3(1.,.66,.29)*haze*(.04+rays*.025)*(1.+evening);
        }
        c=mix(vec3(dot(c,vec3(.2126,.7152,.0722))),c,1.14);
        c=max(vec3(0.),(c-.18)*1.09+.18);
        c*=1.-.26*dot(v-.5,v-.5);
        gl_FragColor=vec4(c,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        gl_FragColor.rgb+=(grain-.5)/255.;
      }`}),u=new G(new $(2,2),s);return(g,c,r,d,a)=>{let l=t.getDrawingBufferSize(new we),o=a?x:e;o.setSize(l.x,l.y),s.uniforms.image.value=o.texture,s.uniforms.moving.value=a,s.uniforms.evening.value=+r;let m=c.position.clone().addScaledVector(d,1e3).project(c);s.uniforms.sun.value.set(m.x*.5+.5,m.y*.5+.5),t.setRenderTarget(o),t.render(g,c),t.setRenderTarget(null),t.render(u,n)}}function Ne(t,y,e,x){let n=new ce({canvas:t});n.info.autoReset=!1;let s=n.extensions.has("EXT_color_buffer_float")&&n.capabilities.maxTextureSize>=4096&&(navigator.deviceMemory??8)>=4,u=Math.min(devicePixelRatio,s?1.5:1);n.setPixelRatio(u),n.toneMapping=Pe,n.shadowMap.enabled=s,n.shadowMap.type=te,n.shadowMap.autoUpdate=!1;let g=new ie,c=new Xe(42,1,.28,3800),r=new Ve(c,t);r.maxPolarAngle=Math.PI*.477,r.minDistance=9,r.maxDistance=1300,r.screenSpacePanning=!1;let d=Object.fromEntries(["tierra","teja","piedra","nogal"].map(f=>[f,qe(f)])),a=$e(s,d.tierra,x),l=new se,o=new oe,m=Je(n,s);g.add(a,l,l.target,o),l.castShadow=s,l.shadow.mapSize.set(2048,2048),l.shadow.normalBias=.09,l.shadow.bias=-2e-4;let p=new G(new Be(2900,40,18),new Y({side:Ce,depthWrite:!1,uniforms:{dir:{value:new F},dusk:{value:0}},vertexShader:"varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 v; uniform vec3 dir;uniform float dusk;
    void main(){
      vec3 ray=normalize(v);
      vec3 base=mix(mix(vec3(.8,.87,.94),vec3(.15,.43,.77),smoothstep(.0,.54,ray.y)),
                    mix(vec3(1.1,.42,.125),vec3(.042,.065,.185),smoothstep(0.,.34,ray.y)),dusk);
      float f=max(dot(ray,dir),0.);
      gl_FragColor=vec4(base+vec3(1.,.59,.23)*(pow(f,24.)*.57+pow(f,720.)*1.8+smoothstep(.99968,.9998,f)*7.),1.);
    }`}));g.add(p);let h=[],P=new de,A=new le,D,i,b=!1,T=0,v=!0,M=0,C,w,L=matchMedia("(prefers-reduced-motion: reduce)"),R=a.onBeforeRender,H=!0,E=!1,_,U=!1;s&&(a.onBeforeRender=function(...f){H&&R.apply(this,f),H=!1});function k(f){if(T=0,!(!b||document.hidden)){if(v||!E&&!L.matches&&f-M>40){n.info.reset();let S=r.getDistance();if(v){for(let j of h)j.visible=(!j.userData.detail||!E&&S<350)&&(!j.userData.study||j.userData.site===D);!E&&(!C||C.distanceTo(r.target)>w*.35||S>w*1.9||w>35&&S<w*.42)&&(w=Math.max(35,S*.79),C=r.target.clone(),l.target.position.copy(C),l.position.copy(C).addScaledVector(p.material.uniforms.dir.value,1250),Object.assign(l.shadow.camera,{left:-w,right:w,top:w,bottom:-w,near:.5,far:2650}),l.shadow.camera.updateProjectionMatrix(),n.shadowMap.needsUpdate=s),H=s&&!E,a.material.uniforms.mirror.value=+H}p.position.copy(c.position),a.material.uniforms.time.value=L.matches?0:f/1e3,m(g,c,i,p.material.uniforms.dir.value,E),M=f,v=!1,t.dataset.view=D,t.dataset.render=E?"preview":"full",t.dataset.calls=n.info.render.calls,t.dataset.triangles=n.info.render.triangles}L.matches||(T=requestAnimationFrame(k))}}function V(){v=!0,b&&!T&&(T=requestAnimationFrame(k))}function ye(){!t.clientWidth||!t.clientHeight||(n.setSize(t.clientWidth,t.clientHeight,!1),c.aspect=t.clientWidth/t.clientHeight,c.updateProjectionMatrix(),V())}new ResizeObserver(ye).observe(t),r.addEventListener("change",V);function N(f){clearTimeout(_),E!==f&&(E=f,n.setPixelRatio(E?Math.min(.66,600/t.clientWidth,u):u),V())}function be(){clearTimeout(_),U||(_=setTimeout(()=>N(!1),260))}r.addEventListener("start",()=>N(!0)),r.addEventListener("end",be),L.addEventListener("change",V),document.addEventListener("visibilitychange",V);function Me(f){i=f,o.color.set(i?9287423:16775403),o.groundColor.set(i?11697019:15320734),o.intensity=i?1.06:1.28,l.color.set(i?16750919:16772035),l.intensity=2.16,n.toneMappingExposure=i?1.09:1.02,g.background=new X(i?16757366:12640239),g.fog=new Ae(i?15178100:11192021,D==="bahia"?32e-5:D==="ciudad"?.00125:i?.00245:.00188),p.material.uniforms.dir.value.set(...i?[.57,.225,-.82]:[.84,.72,.44]).normalize(),p.material.uniforms.dusk.value=a.material.uniforms.evening.value=+i;for(let S of h)S.traverse(j=>{if(!j.isMesh)return;let z=j.material;z.name==="luz"&&z.emissive.set(16748837).multiplyScalar(i?10:1),z.name==="ventana"&&["caserio","alta","puerto","isla-verde","san-garcia"].includes(S.userData.site)&&z.emissive.set(16753478).multiplyScalar(i?2.55:0)});C=null,V()}function fe(f,S){N(U),D=f.id;let j=f.view;if(!j){let W=h.find(ke=>ke.userData.site===D);if(!W)return;let Re=new Fe().setFromObject(W),pe=Re.getCenter(new F),he=Re.getSize(new F).length(),Ee=D==="guadalmesi";j=[pe.x,pe.y+1.6,pe.z,he*(Ee?1.04:-.78),he*.55,he*(Ee?-1.12:1.34)]}let[z,B,Q,me,O,ee]=j;r.target.set(z,B,Q),c.position.set(me,O,ee).multiplyScalar(Math.max(1,1.18/c.aspect)).add(r.target),r.update(),Me(S)}let K;t.addEventListener("pointerdown",f=>K=[f.clientX,f.clientY]),t.addEventListener("click",f=>{if(!K||Math.hypot(f.clientX-K[0],f.clientY-K[1])>5)return;let S=t.getBoundingClientRect();A.setFromCamera({x:(f.clientX-S.left)/S.width*2-1,y:1-(f.clientY-S.top)/S.height*2},c);let j=A.intersectObjects(h.filter(B=>B.visible))[0];if(!j)return;let z=j.object;for(;!z.userData.site&&z.parent;)z=z.parent;z.userData.site&&e(z.userData.site)});function Te(f){let S=c.position.clone().sub(r.target);if(f==="+"||f==="-")S.multiplyScalar(f==="+"?.77:1.29);else if(f==="ArrowLeft"||f==="ArrowRight")S.applyAxisAngle(new F(0,1,0),f==="ArrowLeft"?-.21:.21);else if(f==="ArrowUp"||f==="ArrowDown")S.y+=S.length()*(f==="ArrowUp"?.12:-.12);else return!1;return N(!0),be(),c.position.copy(r.target).add(S),r.update(),!0}t.addEventListener("keydown",f=>{Te(f.key)&&f.preventDefault()});let Se=["litoral","villa","baterias","almenaras"],ue=new Set;return{move:Te,focus:fe,pause(){b=!1,clearTimeout(_),cancelAnimationFrame(T),T=0},async show(f,S,j,z){delete t.dataset.view,U=ue.size<Se.length,b=!0,ye(),fe(f.view?f:y[0],S);for(let B of Se){if(ue.has(B))continue;z(B);let Q=await fetch("./"+B+".glb",{signal:j});if(!Q.ok)throw Error(B);let me=await P.parseAsync(await Q.arrayBuffer(),"");if(j.aborted)return;for(let O of[...me.scene.children]){let ee=y.find(W=>W.id===O.userData.site);if(!ee)throw Error("Sin ficha: "+O.name);O.userData.study=!!ee.study,O.traverse(W=>{W.isMesh&&(W.castShadow=O.name!=="bahia",W.receiveShadow=!0,Ze(W.material,W,d,s))}),h.push(O),g.add(O)}ue.add(B),Me(S)}U=!1,fe(f,S),t.dataset.layers=s?"reflejo planar \xB7 HDR":"reflejo de cielo \xB7 LDR"}}}function Ke(t){let y=document.createElement("canvas");y.width=y.height=2048;let e=y.getContext("2d"),x=e.createLinearGradient(360,120,1680,1740);x.addColorStop(0,"#498f90"),x.addColorStop(.58,"#146673"),x.addColorStop(1,"#0c3f52"),e.fillStyle=x,e.fillRect(0,0,2048,2048),e.save(),e.translate(324,554),e.beginPath();for(let[o,m]of t)e.lineTo(o,m);e.closePath(),e.lineJoin="round";for(let o=30;o>0;o--)e.strokeStyle=o>7?"#79dac10b":"#c6ffe325",e.lineWidth=o*10,e.stroke();e.restore();let n=1734,s=()=>(n=n*16807%2147483647)/2147483647;for(let o=0;o<95e3;o++){let m=s()*2048,p=s()*2048,h=3+s()**2*26;e.fillStyle=o%2?"#f5ffff1a":"#00253716",e.fillRect(m,p,h,s()*1.9)}let u=e.getImageData(0,0,2048,2048),g=new Uint32Array(u.data.buffer),c=g.slice();for(let o=1;o<2047;o++){let m=5*Math.sin(o*.095);for(let p=15;p<2033;p++){let h=Math.round(2*Math.sin(p*.04+o*.02)+1.2*Math.sin(p*.115+o*.083)+s()),P=Math.round(m+6*Math.sin(p*.06+o*.15)+s()*3);o>5&&o<2042&&(c[o*2048+p]=g[(o+h)*2048+p+P])}}g.set(c),e.putImageData(u,0,0);let r=new Z(y);r.colorSpace=ge;let d=new $(409.6,409.6,8,8),a=d.attributes.position;for(let o=0;o<a.count;o++){let m=a.getX(o),p=a.getY(o);a.setXYZ(o,Math.abs(m)>200?m*5:m,Math.abs(p)>200?p*5:p,0)}let l=new G(d,new Ge({map:r,roughness:.83}));return l.rotation.x=-Math.PI/2,l.receiveShadow=!0,l}function Ye(t){let y=document.createElement("canvas");y.width=y.height=512;let e=y.getContext("2d");e.fillStyle="#f9f6ec",e.fillRect(0,0,512,512);let x=27,n=()=>(x=x*16807%2147483647)/2147483647;if(t)for(let u=0;u<512;u+=32)for(let g=-(u%64);g<512;g+=64)e.fillStyle=`rgba(93,66,34,${n()*.16})`,e.fillRect(g,u,64,32),e.strokeStyle="#62452450",e.strokeRect(g,u,64,32);else for(let u=0;u<3800;u++)e.fillStyle=u%2?"#61744a16":"#fff1be22",e.beginPath(),e.arc(n()*512,n()*512,n()**3*40,0,2*Math.PI),e.fill();for(let u=0;u<7e4;u++)e.fillStyle=u%2?"#fffdeb70":"#5641214d",e.fillRect(n()*512,n()*512,n()*3,n()*3);let s=new Z(y);return s.colorSpace=ge,s.wrapS=s.wrapT=ae,s}function nt(t,y){let e=new ce({canvas:t,antialias:!0});e.shadowMap.enabled=!0,e.shadowMap.autoUpdate=!1,e.shadowMap.type=te;let x=new ie,n=new ne(-120,120,100,-100,1,950),s=new se(16773081,3.55);s.position.set(-145,128,-80),s.castShadow=!0,s.shadow.mapSize.width=s.shadow.mapSize.height=t.parentElement.clientWidth<700?1024:2048,Object.assign(s.shadow.camera,{left:-148,right:148,bottom:-148,top:148,near:1,far:450}),s.shadow.camera.updateProjectionMatrix(),s.shadow.normalBias=.13,s.shadow.bias=-12e-5,x.background=new X(1462112),x.add(s,new oe(15005439,14927788,1.62));let u=Ye(!0),g=Ye(!1),c=new Map,r=new le,d,a,l,o,m,p;function h(){let i=t.clientWidth,b=t.clientHeight;if(!o||!i||!b||t.hidden)return;let T=Math.min(1.75,devicePixelRatio,2200/Math.max(i,b));(t.width!==Math.floor(i*T)||t.height!==Math.floor(b*T))&&(e.setPixelRatio(T),e.setSize(i,b,!1));let v=Math.max(117/i,88/b)/l;n.right=i*v,n.left=-n.right,n.top=b*v,n.bottom=-n.top,n.updateProjectionMatrix();let M=p&&l>1?Math.min(1,(l-1)*.92):0,C=-6+(M?(p.at[0]-670)/5*M:0),w=M?(p.at[1]-470)/5*M:0,L=340*Math.cos(a);n.position.set(C+L*Math.sin(d),5+340*Math.sin(a),w+L*Math.cos(d)),n.lookAt(C,5,w),e.render(x,n),t.dataset.triangles=e.info.render.triangles,t.dataset.fort=o.id}function P(i){i==="reset"&&(d=-.24,a=.81,l=1),i==="left"&&(d-=.3),i==="right"&&(d+=.3),i==="up"&&(a=Math.min(1.54,a+.15)),i==="down"&&(a=Math.max(.31,a-.15)),i==="in"&&(l=Math.min(3,l*1.25)),i==="out"&&(l=Math.max(.85,l/1.25)),h()}t.onkeydown=i=>{let b={ArrowLeft:"left",ArrowRight:"right",ArrowUp:"up",ArrowDown:"down","+":"in","=":"in","-":"out",Home:"reset"}[i.key];b&&(i.preventDefault(),P(b))},t.onpointerdown=i=>{t.setPointerCapture(i.pointerId),m={x:i.clientX,y:i.clientY,angle:d,elevation:a}},t.onpointermove=i=>{m&&(d=m.angle-(i.clientX-m.x)*.008,a=Math.min(1.54,Math.max(.31,m.elevation+(i.clientY-m.y)*.007)),h())},t.onpointercancel=()=>{m=null},t.onpointerup=i=>{let b=m&&Math.hypot(i.clientX-m.x,i.clientY-m.y)<5;if(m=null,!b||!o)return;let T=t.getBoundingClientRect();r.setFromCamera({x:2*(i.clientX-T.left)/T.width-1,y:1-2*(i.clientY-T.top)/T.height},n);let[v]=r.intersectObjects(o.root.children,!0);v?.object.part&&y(v.object.part)},t.onwheel=i=>{i.preventDefault(),P(i.deltaY<0?"in":"out")},new ResizeObserver(h).observe(t);function A(i){p=i,o.root.traverse(b=>{b.isMesh&&b.material.emissive.setHex(i&&b.part===i.id?10107145:0)}),h()}async function D(i,b){if(!c.has(i.id)){let T=await fetch(`./${i.id}.glb`,{signal:b});if(!T.ok)throw Error(`GLB ${T.status}`);let{scene:v}=await new de().parseAsync(await T.arrayBuffer(),"");b.throwIfAborted(),v.traverse(M=>{if(!M.isMesh)return;let C=M.parent===v?M.name:M.parent.name;M.part={sur:"muralla",este:"muralla",norte:"muralla",flanco:"recinto"}[C]||i.parts.find(E=>E.id===C)?.id,M.castShadow=M.receiveShadow=!0,M.material=M.material.clone();let w=["sillar","cal","sombra"].includes(M.material.name),{position:L,normal:R}=M.geometry.attributes,H=[];for(let E=0;E<L.count;E++){let _=L.getX(E),U=L.getY(E),k=L.getZ(E);w&&Math.abs(R.getY(E))<.5?H.push((_*R.getZ(E)-k*R.getX(E))/12,U/10):H.push(_/38,k/38)}M.geometry.setAttribute("uv",new We(H,2)),M.material.map=w?u:g}),c.set(i.id,{id:i.id,root:v,sea:Ke(i.shore)})}o?.id!==i.id&&(o&&x.remove(o.root,o.sea),o=c.get(i.id),x.add(o.root,o.sea),e.shadowMap.needsUpdate=!0,P("reset")),t.hidden=!1}return{show:D,control:P,highlight:A}}export{Ne as paisaje,nt as visor};
