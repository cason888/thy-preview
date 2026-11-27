import{A as e,B as t,C as n,D as r,E as i,F as a,G as o,H as s,I as c,J as l,K as u,L as d,M as f,N as p,O as m,P as h,R as g,S as _,T as v,V as y,W as b,Y as x,Z as S,_ as C,a as w,c as T,d as E,f as D,g as O,h as k,i as A,j as ee,k as te,l as ne,m as j,n as re,o as M,p as ie,q as ae,r as oe,s as N,t as P,u as F,v as I,w as L,x as se,y as ce}from"./three.module-CK8Cxek5.js";var le=class extends t{constructor(){super(),this.name=`RoomEnvironment`,this.position.y=-3.5;let e=new oe;e.deleteAttribute(`uv`);let t=new r({side:1}),i=new r,a=new p(0xffffff,900,28,2);a.position.set(.418,16.199,.3),this.add(a);let o=new n(e,t);o.position.set(-.757,13.219,.717),o.scale.set(31.713,28.305,28.591),this.add(o);let s=new ce(e,i,6),c=new te;c.position.set(-10.906,2.009,1.846),c.rotation.set(0,-.195,0),c.scale.set(2.328,7.905,4.651),c.updateMatrix(),s.setMatrixAt(0,c.matrix),c.position.set(-5.607,-.754,-.758),c.rotation.set(0,.994,0),c.scale.set(1.97,1.534,3.955),c.updateMatrix(),s.setMatrixAt(1,c.matrix),c.position.set(6.167,.857,7.803),c.rotation.set(0,.561,0),c.scale.set(3.927,6.285,3.687),c.updateMatrix(),s.setMatrixAt(2,c.matrix),c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),c.updateMatrix(),s.setMatrixAt(3,c.matrix),c.position.set(2.291,-.756,-2.621),c.rotation.set(0,-.286,0),c.scale.set(1.546,1.552,1.496),c.updateMatrix(),s.setMatrixAt(4,c.matrix),c.position.set(-2.193,-.369,-5.547),c.rotation.set(0,.516,0),c.scale.set(3.875,3.487,2.986),c.updateMatrix(),s.setMatrixAt(5,c.matrix),this.add(s);let l=new n(e,R(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let u=new n(e,R(50));u.position.set(-16.109,18.021,-8.207),u.scale.set(.1,2.425,2.751),this.add(u);let d=new n(e,R(17));d.position.set(14.904,12.198,-1.832),d.scale.set(.15,4.265,6.331),this.add(d);let f=new n(e,R(43));f.position.set(-.462,8.89,14.52),f.scale.set(4.38,5.441,.088),this.add(f);let m=new n(e,R(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);let h=new n(e,R(100));h.position.set(0,20,0),h.scale.set(1,.1,1),this.add(h)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function R(e){return new v({color:0,emissive:0xffffff,emissiveIntensity:e})}var z={name:`CopyShader`,uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`},B=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error(`THREE.Pass: .render() must be implemented in derived pass.`)}dispose(){}},ue=new e(-1,1,1,-1,0,1),de=new class extends w{constructor(){super(),this.setAttribute(`position`,new j([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new j([0,2,0,0,2,0],2))}},fe=class{constructor(e){this._mesh=new n(de,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,ue)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},V=class extends B{constructor(e,t=`tDiffuse`){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof y?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=o.clone(e.uniforms),this.material=new y({name:e.name===void 0?`unspecified`:e.name,defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new fe(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},pe=class extends B{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),i=e.state;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),i.buffers.stencil.setFunc(r.ALWAYS,a,0xffffffff),i.buffers.stencil.setClear(o),i.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(r.EQUAL,1,0xffffffff),i.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),i.buffers.stencil.setLocked(!0)}},H=class extends B{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}},me=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new l);this._width=n.width,this._height=n.height,t=new S(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:O}),t.texture.name=`EffectComposer.rt1`}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name=`EffectComposer.rt2`,this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new V(z),this.copyPass.material.blending=0,this.timer=new b}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let t=0,r=this.passes.length;t<r;t++){let r=this.passes[t];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(t),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let t=this.renderer.getContext(),n=this.renderer.state.buffers.stencil;n.setFunc(t.NOTEQUAL,1,0xffffffff),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),n.setFunc(t.EQUAL,1,0xffffffff)}this.swapBuffers()}pe!==void 0&&(r instanceof pe?n=!0:r instanceof H&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new l);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let e=0;e<this.passes.length;e++)this.passes[e].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}},U=class extends B{constructor(e,t,n=null,r=null,i=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=i,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new N}render(e,t,n){let r=e.autoClear;e.autoClear=!1;let i,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(i=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==1&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(i),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}},W={name:`GTAOShader`,defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new l},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new _},cameraProjectionMatrixInverse:{value:new _},cameraWorldMatrix:{value:new _},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new x(-1,-1,-1)},sceneBoxMax:{value:new x(1,1,1)}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		varying vec2 vUv;
		uniform highp sampler2D tNormal;
		uniform highp sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform float cameraNear;
		uniform float cameraFar;
		uniform mat4 cameraProjectionMatrix;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform mat4 cameraWorldMatrix;
		uniform float radius;
		uniform float distanceExponent;
		uniform float thickness;
		uniform float distanceFallOff;
		uniform float scale;
		#if SCENE_CLIP_BOX == 1
			uniform vec3 sceneBoxMin;
			uniform vec3 sceneBoxMax;
		#endif

		#include <common>
		#include <packing>

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(vec3(ao), 1.)
		#endif

		vec3 getViewPosition( const in vec2 screenPosition, const in float depth ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				vec4 clipSpacePosition = vec4( vec2( screenPosition ) * 2.0 - 1.0, depth, 1.0 );
			#else
				vec4 clipSpacePosition = vec4( vec3( screenPosition, depth ) * 2.0 - 1.0, 1.0 );
			#endif
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {
			return textureLod(tDepth, uv.xy, 0.0).r;
		}

		float fetchDepth(const ivec2 uv) {
			return texelFetch(tDepth, uv.xy, 0).r;
		}

		float getViewZ(const in float depth) {
			#if PERSPECTIVE_CAMERA == 1
				return perspectiveDepthToViewZ(depth, cameraNear, cameraFar);
			#else
				return orthographicDepthToViewZ(depth, cameraNear, cameraFar);
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ? ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz : -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ? ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz : -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
			#if NORMAL_VECTOR_TYPE == 2
				return normalize(textureLod(tNormal, uv, 0.).rgb);
			#elif NORMAL_VECTOR_TYPE == 1
				return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
			#else
				return computeNormalFromDepth(uv);
			#endif
		}

		vec3 getSceneUvAndDepth(vec3 sampleViewPos) {
			vec4 sampleClipPos = cameraProjectionMatrix * vec4(sampleViewPos, 1.);
			vec2 sampleUv = sampleClipPos.xy / sampleClipPos.w * 0.5 + 0.5;
			float sampleSceneDepth = getDepth(sampleUv);
			return vec3(sampleUv, sampleSceneDepth);
		}

		void main() {
			float depth = getDepth(vUv.xy);

			#ifdef USE_REVERSED_DEPTH_BUFFER
				if (depth <= 0.0) {
					discard;
					return;
				}
			#else
				if (depth >= 1.0) {
					discard;
					return;
				}
			#endif
			
			vec3 viewPos = getViewPosition(vUv, depth);
			vec3 viewNormal = getViewNormal(vUv);

			float radiusToUse = radius;
			float distanceFalloffToUse = thickness;
			#if SCREEN_SPACE_RADIUS == 1
				float radiusScale = getViewPosition(vec2(0.5 + float(SCREEN_SPACE_RADIUS_SCALE) / resolution.x, 0.0), depth).x;
				radiusToUse *= radiusScale;
				distanceFalloffToUse *= radiusScale;
			#endif

			#if SCENE_CLIP_BOX == 1
				vec3 worldPos = (cameraWorldMatrix * vec4(viewPos, 1.0)).xyz;
				float boxDistance = length(max(vec3(0.0), max(sceneBoxMin - worldPos, worldPos - sceneBoxMax)));
				if (boxDistance > radiusToUse) {
					discard;
					return;
				}
			#endif

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
			vec3 randomVec = noiseTexel.xyz * 2.0 - 1.0;
			vec3 tangent = normalize(vec3(randomVec.xy, 0.));
			vec3 bitangent = vec3(-tangent.y, tangent.x, 0.);
			mat3 kernelMatrix = mat3(tangent, bitangent, vec3(0., 0., 1.));

			const int DIRECTIONS = SAMPLES < 30 ? 3 : 5;
			const int STEPS = (SAMPLES + DIRECTIONS - 1) / DIRECTIONS;
			float ao = 0.0;
			for (int i = 0; i < DIRECTIONS; ++i) {

				float angle = float(i) / float(DIRECTIONS) * PI;
				vec4 sampleDir = vec4(cos(angle), sin(angle), 0., 0.5 + 0.5 * noiseTexel.w);
				sampleDir.xyz = normalize(kernelMatrix * sampleDir.xyz);

				#if PERSPECTIVE_CAMERA == 1
					vec3 viewDir = normalize(-viewPos.xyz);
				#else
					vec3 viewDir = vec3(0., 0., 1.);
				#endif
				vec3 sliceBitangent = normalize(cross(sampleDir.xyz, viewDir));
				vec3 sliceTangent = cross(sliceBitangent, viewDir);
				vec3 normalInSlice = normalize(viewNormal - sliceBitangent * dot(viewNormal, sliceBitangent));

				vec3 tangentToNormalInSlice = cross(normalInSlice, sliceBitangent);
				vec2 cosHorizons = vec2(dot(viewDir, tangentToNormalInSlice), dot(viewDir, -tangentToNormalInSlice));

				for (int j = 0; j < STEPS; ++j) {
					vec3 sampleViewOffset = sampleDir.xyz * radiusToUse * sampleDir.w * pow(float(j + 1) / float(STEPS), distanceExponent);

					vec3 sampleSceneUvDepth = getSceneUvAndDepth(viewPos + sampleViewOffset);
					vec3 sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					vec3 viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.x += max(0., (sampleCosHorizon - cosHorizons.x) * mix(1., 2. / float(j + 2), distanceFallOff));
					}

					sampleSceneUvDepth = getSceneUvAndDepth(viewPos - sampleViewOffset);
					sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.y += max(0., (sampleCosHorizon - cosHorizons.y) * mix(1., 2. / float(j + 2), distanceFallOff));
					}
				}

				vec2 sinHorizons = sqrt(1. - cosHorizons * cosHorizons);
				float nx = dot(normalInSlice, sliceTangent);
				float ny = dot(normalInSlice, viewDir);
				float nxb = 1. / 2. * (acos(cosHorizons.y) - acos(cosHorizons.x) + sinHorizons.x * cosHorizons.x - sinHorizons.y * cosHorizons.y);
				float nyb = 1. / 2. * (2. - cosHorizons.x * cosHorizons.x - cosHorizons.y * cosHorizons.y);
				float occlusion = nx * nxb + ny * nyb;
				ao += occlusion;
			}

			ao = clamp(ao / float(DIRECTIONS), 0., 1.);
		#if SCENE_CLIP_BOX == 1
			ao = mix(ao, 1., smoothstep(0., radiusToUse, boxDistance));
		#endif
			ao = pow(ao, scale);

			gl_FragColor = FRAGMENT_OUTPUT;
		}`},he={name:`GTAODepthShader`,defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform sampler2D tDepth;
		uniform float cameraNear;
		uniform float cameraFar;
		varying vec2 vUv;

		#include <packing>

		float getLinearDepth( const in vec2 screenPosition ) {
			#if PERSPECTIVE_CAMERA == 1
				float fragCoordZ = texture2D( tDepth, screenPosition ).x;
				float viewZ = perspectiveDepthToViewZ( fragCoordZ, cameraNear, cameraFar );
				return viewZToOrthographicDepth( viewZ, cameraNear, cameraFar );
			#else
				return texture2D( tDepth, screenPosition ).x;
			#endif
		}

		void main() {
			float depth = getLinearDepth( vUv );
			gl_FragColor = vec4( vec3( 1.0 - depth ), 1.0 );

		}`},G={name:`GTAOBlendShader`,uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform float intensity;
		uniform sampler2D tDiffuse;
		varying vec2 vUv;

		void main() {
			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = vec4(mix(vec3(1.), texel.rgb, intensity), texel.a);
		}`};function ge(e=5){let t=Math.floor(e)%2==0?Math.floor(e)+1:Math.floor(e),n=K(t),r=n.length,i=new Uint8Array(r*4);for(let e=0;e<r;++e){let t=n[e],a=2*Math.PI*t/r,o=new x(Math.cos(a),Math.sin(a),0).normalize();i[e*4]=(o.x*.5+.5)*255,i[e*4+1]=(o.y*.5+.5)*255,i[e*4+2]=127,i[e*4+3]=255}let a=new F(i,t,t);return a.wrapS=d,a.wrapT=d,a.needsUpdate=!0,a}function K(e){let t=Math.floor(e)%2==0?Math.floor(e)+1:Math.floor(e),n=t*t,r=Array(n).fill(0),i=Math.floor(t/2),a=t-1;for(let e=1;e<=n;)i===-1&&a===t?(a=t-2,i=0):(a===t&&(a=0),i<0&&(i=t-1)),r[i*t+a]===0?(r[i*t+a]=e++,a++,i--):(a-=2,i++);return r}var q={name:`PoissonDenoiseShader`,defines:{SAMPLES:16,SAMPLE_VECTORS:J(16,2,1),NORMAL_VECTOR_TYPE:1},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new l},cameraProjectionMatrixInverse:{value:new _},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`

		varying vec2 vUv;

		uniform sampler2D tDiffuse;
		uniform sampler2D tNormal;
		uniform sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform float lumaPhi;
		uniform float depthPhi;
		uniform float normalPhi;
		uniform float radius;
		uniform int index;

		#include <common>
		#include <packing>

		#ifndef SAMPLE_LUMINANCE
		#define SAMPLE_LUMINANCE dot(vec3(0.2125, 0.7154, 0.0721), a)
		#endif

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(denoised, 1.)
		#endif

		float getLuminance(const in vec3 a) {
			return SAMPLE_LUMINANCE;
		}

		const vec3 poissonDisk[SAMPLES] = SAMPLE_VECTORS;

		vec3 getViewPosition( const in vec2 screenPosition, const in float depth ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				vec4 clipSpacePosition = vec4( vec2( screenPosition ) * 2.0 - 1.0, depth, 1.0 );
			#else
				vec4 clipSpacePosition = vec4( vec3( screenPosition, depth ) * 2.0 - 1.0, 1.0 );
			#endif
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {
			return textureLod(tDepth, uv.xy, 0.0).r;
		}

		float fetchDepth(const ivec2 uv) {
			return texelFetch(tDepth, uv.xy, 0).r;
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ?  ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz
									: -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ?  ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz
									: -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
		#if NORMAL_VECTOR_TYPE == 2
			return normalize(textureLod(tNormal, uv, 0.).rgb);
		#elif NORMAL_VECTOR_TYPE == 1
			return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
		#else
			return computeNormalFromDepth(uv);
		#endif
		}

		void denoiseSample(in vec3 center, in vec3 viewNormal, in vec3 viewPos, in vec2 sampleUv, inout vec3 denoised, inout float totalWeight) {
			vec4 sampleTexel = textureLod(tDiffuse, sampleUv, 0.0);
			float sampleDepth = getDepth(sampleUv);
			vec3 sampleNormal = getViewNormal(sampleUv);
			vec3 neighborColor = sampleTexel.rgb;
			vec3 viewPosSample = getViewPosition(sampleUv, sampleDepth);

			float normalDiff = dot(viewNormal, sampleNormal);
			float normalSimilarity = pow(max(normalDiff, 0.), normalPhi);
			float lumaDiff = abs(getLuminance(neighborColor) - getLuminance(center));
			float lumaSimilarity = max(1.0 - lumaDiff / lumaPhi, 0.0);
			float depthDiff = abs(dot(viewPos - viewPosSample, viewNormal));
			float depthSimilarity = max(1. - depthDiff / depthPhi, 0.);
			float w = lumaSimilarity * depthSimilarity * normalSimilarity;

			denoised += w * neighborColor;
			totalWeight += w;
		}

		void main() {
			float depth = getDepth(vUv.xy);
			vec3 viewNormal = getViewNormal(vUv);
			if (depth == 1. || dot(viewNormal, viewNormal) == 0.) {
				discard;
				return;
			}
			vec4 texel = textureLod(tDiffuse, vUv, 0.0);
			vec3 center = texel.rgb;
			vec3 viewPos = getViewPosition(vUv, depth);

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
      		vec2 noiseVec = vec2(sin(noiseTexel[index % 4] * 2. * PI), cos(noiseTexel[index % 4] * 2. * PI));
    		mat2 rotationMatrix = mat2(noiseVec.x, -noiseVec.y, noiseVec.x, noiseVec.y);

			float totalWeight = 1.0;
			vec3 denoised = texel.rgb;
			for (int i = 0; i < SAMPLES; i++) {
				vec3 sampleDir = poissonDisk[i];
				vec2 offset = rotationMatrix * (sampleDir.xy * (1. + sampleDir.z * (radius - 1.)) / resolution);
				vec2 sampleUv = vUv + offset;
				denoiseSample(center, viewNormal, viewPos, sampleUv, denoised, totalWeight);
			}

			if (totalWeight > 0.) {
				denoised /= totalWeight;
			}
			gl_FragColor = FRAGMENT_OUTPUT;
		}`};function J(e,t,n){let r=Y(e,t,n),i=`vec3[SAMPLES](`;for(let t=0;t<e;t++){let n=r[t];i+=`vec3(${n.x}, ${n.y}, ${n.z})${t<e-1?`,`:`)`}`}return i}function Y(e,t,n){let r=[];for(let i=0;i<e;i++){let a=2*Math.PI*t*i/e,o=(i/(e-1))**n;r.push(new x(Math.cos(a),Math.sin(a),o))}return r}var _e=class{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let t=0;t<256;t++)this.p[t]=Math.floor(e.random()*256);this.perm=[];for(let e=0;e<512;e++)this.perm[e]=this.p[e&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(e,t){let n,r,i,a=.5*(Math.sqrt(3)-1),o=(e+t)*a,s=Math.floor(e+o),c=Math.floor(t+o),l=(3-Math.sqrt(3))/6,u=(s+c)*l,d=s-u,f=c-u,p=e-d,m=t-f,h,g;p>m?(h=1,g=0):(h=0,g=1);let _=p-h+l,v=m-g+l,y=p-1+2*l,b=m-1+2*l,x=s&255,S=c&255,C=this.perm[x+this.perm[S]]%12,w=this.perm[x+h+this.perm[S+g]]%12,T=this.perm[x+1+this.perm[S+1]]%12,E=.5-p*p-m*m;E<0?n=0:(E*=E,n=E*E*this._dot(this.grad3[C],p,m));let D=.5-_*_-v*v;D<0?r=0:(D*=D,r=D*D*this._dot(this.grad3[w],_,v));let O=.5-y*y-b*b;return O<0?i=0:(O*=O,i=O*O*this._dot(this.grad3[T],y,b)),70*(n+r+i)}noise3d(e,t,n){let r,i,a,o,s=(e+t+n)*(1/3),c=Math.floor(e+s),l=Math.floor(t+s),u=Math.floor(n+s),d=1/6,f=(c+l+u)*d,p=c-f,m=l-f,h=u-f,g=e-p,_=t-m,v=n-h,y,b,x,S,C,w;g>=_?_>=v?(y=1,b=0,x=0,S=1,C=1,w=0):g>=v?(y=1,b=0,x=0,S=1,C=0,w=1):(y=0,b=0,x=1,S=1,C=0,w=1):_<v?(y=0,b=0,x=1,S=0,C=1,w=1):g<v?(y=0,b=1,x=0,S=0,C=1,w=1):(y=0,b=1,x=0,S=1,C=1,w=0);let T=g-y+d,E=_-b+d,D=v-x+d,O=g-S+2*d,k=_-C+2*d,A=v-w+2*d,ee=g-1+3*d,te=_-1+3*d,ne=v-1+3*d,j=c&255,re=l&255,M=u&255,ie=this.perm[j+this.perm[re+this.perm[M]]]%12,ae=this.perm[j+y+this.perm[re+b+this.perm[M+x]]]%12,oe=this.perm[j+S+this.perm[re+C+this.perm[M+w]]]%12,N=this.perm[j+1+this.perm[re+1+this.perm[M+1]]]%12,P=.6-g*g-_*_-v*v;P<0?r=0:(P*=P,r=P*P*this._dot3(this.grad3[ie],g,_,v));let F=.6-T*T-E*E-D*D;F<0?i=0:(F*=F,i=F*F*this._dot3(this.grad3[ae],T,E,D));let I=.6-O*O-k*k-A*A;I<0?a=0:(I*=I,a=I*I*this._dot3(this.grad3[oe],O,k,A));let L=.6-ee*ee-te*te-ne*ne;return L<0?o=0:(L*=L,o=L*L*this._dot3(this.grad3[N],ee,te,ne)),32*(r+i+a+o)}noise4d(e,t,n,r){let i=this.grad4,a=this.simplex,o=this.perm,s=(Math.sqrt(5)-1)/4,c=(5-Math.sqrt(5))/20,l,u,d,f,p,m=(e+t+n+r)*s,h=Math.floor(e+m),g=Math.floor(t+m),_=Math.floor(n+m),v=Math.floor(r+m),y=(h+g+_+v)*c,b=h-y,x=g-y,S=_-y,C=v-y,w=e-b,T=t-x,E=n-S,D=r-C,O=w>T?32:0,k=w>E?16:0,A=T>E?8:0,ee=w>D?4:0,te=T>D?2:0,ne=+(E>D),j=O+k+A+ee+te+ne,re=+(a[j][0]>=3),M=+(a[j][1]>=3),ie=+(a[j][2]>=3),ae=+(a[j][3]>=3),oe=+(a[j][0]>=2),N=+(a[j][1]>=2),P=+(a[j][2]>=2),F=+(a[j][3]>=2),I=+(a[j][0]>=1),L=+(a[j][1]>=1),se=+(a[j][2]>=1),ce=+(a[j][3]>=1),le=w-re+c,R=T-M+c,z=E-ie+c,B=D-ae+c,ue=w-oe+2*c,de=T-N+2*c,fe=E-P+2*c,V=D-F+2*c,pe=w-I+3*c,H=T-L+3*c,me=E-se+3*c,U=D-ce+3*c,W=w-1+4*c,he=T-1+4*c,G=E-1+4*c,ge=D-1+4*c,K=h&255,q=g&255,J=_&255,Y=v&255,_e=o[K+o[q+o[J+o[Y]]]]%32,ve=o[K+re+o[q+M+o[J+ie+o[Y+ae]]]]%32,ye=o[K+oe+o[q+N+o[J+P+o[Y+F]]]]%32,be=o[K+I+o[q+L+o[J+se+o[Y+ce]]]]%32,xe=o[K+1+o[q+1+o[J+1+o[Y+1]]]]%32,Se=.6-w*w-T*T-E*E-D*D;Se<0?l=0:(Se*=Se,l=Se*Se*this._dot4(i[_e],w,T,E,D));let X=.6-le*le-R*R-z*z-B*B;X<0?u=0:(X*=X,u=X*X*this._dot4(i[ve],le,R,z,B));let Ce=.6-ue*ue-de*de-fe*fe-V*V;Ce<0?d=0:(Ce*=Ce,d=Ce*Ce*this._dot4(i[ye],ue,de,fe,V));let we=.6-pe*pe-H*H-me*me-U*U;we<0?f=0:(we*=we,f=we*we*this._dot4(i[be],pe,H,me,U));let Te=.6-W*W-he*he-G*G-ge*ge;return Te<0?p=0:(Te*=Te,p=Te*Te*this._dot4(i[xe],W,he,G,ge)),27*(l+u+d+f+p)}_dot(e,t,n){return e[0]*t+e[1]*n}_dot3(e,t,n,r){return e[0]*t+e[1]*n+e[2]*r}_dot4(e,t,n,r,i){return e[0]*t+e[1]*n+e[2]*r+e[3]*i}},ve=class e extends B{constructor(e,t,n=512,r=512,a,s,c){super(),this.width=n,this.height=r,this.clear=!0,this.camera=t,this.scene=e,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=ge(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new S(this.width,this.height,{type:O,depthBuffer:!1}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new y({defines:Object.assign({},W.defines),uniforms:o.clone(W.uniforms),vertexShader:W.vertexShader,fragmentShader:W.fragmentShader,blending:0,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=+!!this.camera.isPerspectiveCamera,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new i,this.normalMaterial.blending=0,this.pdMaterial=new y({defines:Object.assign({},q.defines),uniforms:o.clone(q.uniforms),vertexShader:q.vertexShader,fragmentShader:q.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new y({defines:Object.assign({},he.defines),uniforms:o.clone(he.uniforms),vertexShader:he.vertexShader,fragmentShader:he.fragmentShader,blending:0}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new y({uniforms:o.clone(z.uniforms),vertexShader:z.vertexShader,fragmentShader:z.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:208,blendDst:200,blendEquation:100,blendSrcAlpha:206,blendDstAlpha:200,blendEquationAlpha:100}),this.blendMaterial=new y({uniforms:o.clone(G.uniforms),vertexShader:G.vertexShader,fragmentShader:G.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:5,blendSrc:208,blendDst:200,blendEquation:100,blendSrcAlpha:206,blendDstAlpha:200,blendEquationAlpha:100}),this._fsQuad=new fe(null),this._originalClearColor=new N,this.setGBuffer(a?a.depthTexture:void 0,a?a.normalTexture:void 0),s!==void 0&&this.updateGtaoMaterial(s),c!==void 0&&this.updatePdMaterial(c)}setSize(e,t){this.width=e,this.height=t,this.gtaoRenderTarget.setSize(e,t),this.normalRenderTarget&&this.normalRenderTarget.setSize(e,t),this.pdRenderTarget.setSize(e,t),this.gtaoMaterial.uniforms.resolution.value.set(e,t),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(e,t),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget&&this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(e,t){if(e!==void 0)this.depthTexture=e,this.normalTexture=t,this._renderGBuffer=!1;else{if(this.normalRenderTarget===void 0){let e=new D;e.format=E,e.type=ae,this.normalRenderTarget=new S(this.width,this.height,{minFilter:m,magFilter:m,type:O,depthTexture:e})}this.depthTexture=this.normalRenderTarget.depthTexture,this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0}let n=+!!this.normalTexture;this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=n,this.gtaoMaterial.needsUpdate=!0,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=n,this.pdMaterial.needsUpdate=!0,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.depthTexture}setSceneClipBox(e){e?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(e.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(e.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(e){e.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=e.radius),e.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=e.distanceExponent),e.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=e.thickness),e.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=e.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),e.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=e.scale),e.samples!==void 0&&e.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=e.samples,this.gtaoMaterial.needsUpdate=!0),e.screenSpaceRadius!==void 0&&+!!e.screenSpaceRadius!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=+!!e.screenSpaceRadius,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(e){let t=!1;e.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=e.lumaPhi),e.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=e.depthPhi),e.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=e.normalPhi),e.radius!==void 0&&e.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=e.radius),e.radiusExponent!==void 0&&e.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=e.radiusExponent,t=!0),e.rings!==void 0&&e.rings!==this.pdRings&&(this.pdRings=e.rings,t=!0),e.samples!==void 0&&e.samples!==this.pdSamples&&(this.pdSamples=e.samples,t=!0),t&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=J(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(t,n,r){switch(this._renderGBuffer&&(this._overrideVisibility(),this._renderOverride(t,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(t,this.gtaoMaterial,this.gtaoRenderTarget,0xffffff,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(t,this.pdMaterial,this.pdRenderTarget,0xffffff,1),this.output){case e.OUTPUT.Off:break;case e.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=r.texture,this.copyMaterial.blending=0,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:n);break;case e.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=0,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:n);break;case e.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=0,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:n);break;case e.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(t,this.depthRenderMaterial,this.renderToScreen?null:n);break;case e.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalTexture||null,this.copyMaterial.blending=0,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:n);break;case e.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=r.texture,this.copyMaterial.blending=0,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:n),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(t,this.blendMaterial,this.renderToScreen?null:n);break;default:console.warn(`THREE.GTAOPass: Unknown output type.`)}}_renderPass(e,t,n,r,i){e.getClearColor(this._originalClearColor);let a=e.getClearAlpha(),o=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,r!=null&&(e.setClearColor(r),e.setClearAlpha(i||0),e.clear()),this._fsQuad.material=t,this._fsQuad.render(e),e.autoClear=o,e.setClearColor(this._originalClearColor),e.setClearAlpha(a)}_renderOverride(e,t,n,r,i){e.getClearColor(this._originalClearColor);let a=e.getClearAlpha(),o=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,r=t.clearColor||r,i=t.clearAlpha||i,r!=null&&(e.setClearColor(r),e.setClearAlpha(i||0),e.clear()),this.scene.overrideMaterial=t,e.render(this.scene,this.camera),this.scene.overrideMaterial=null,e.autoClear=o,e.setClearColor(this._originalClearColor),e.setClearAlpha(a)}_overrideVisibility(){let e=this.scene,t=this._visibilityCache;e.traverse(function(e){(e.isPoints||e.isLine||e.isLine2)&&e.visible&&(e.visible=!1,t.push(e))})}_restoreVisibility(){let e=this._visibilityCache;for(let t=0;t<e.length;t++)e[t].visible=!0;e.length=0}_generateNoise(e=64){let t=new _e,n=e*e*4,r=new Uint8Array(n);for(let n=0;n<e;n++)for(let i=0;i<e;i++){let a=n,o=i;r[(n*e+i)*4]=(t.noise(a,o)*.5+.5)*255,r[(n*e+i)*4+1]=(t.noise(a+e,o)*.5+.5)*255,r[(n*e+i)*4+2]=(t.noise(a,o+e)*.5+.5)*255,r[(n*e+i)*4+3]=(t.noise(a+e,o+e)*.5+.5)*255}let i=new F(r,e,e,a,u);return i.wrapS=d,i.wrapT=d,i.needsUpdate=!0,i}};ve.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};var ye={name:`LuminosityHighPassShader`,uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new N(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`},be=class e extends B{constructor(e,t=1,n,r){super(),this.strength=t,this.radius=n,this.threshold=r,this.resolution=e===void 0?new l(256,256):new l(e.x,e.y),this.clearColor=new N(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new S(i,a,{type:O,depthBuffer:!1}),this.renderTargetBright.texture.name=`UnrealBloomPass.bright`,this.renderTargetBright.texture.generateMipmaps=!1;for(let e=0;e<this.nMips;e++){let t=new S(i,a,{type:O,depthBuffer:!1});t.texture.name=`UnrealBloomPass.h`+e,t.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(t);let n=new S(i,a,{type:O,depthBuffer:!1});n.texture.name=`UnrealBloomPass.v`+e,n.texture.generateMipmaps=!1,this.renderTargetsVertical.push(n),i=Math.round(i/2),a=Math.round(a/2)}let s=ye;this.highPassUniforms=o.clone(s.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new y({uniforms:this.highPassUniforms,vertexShader:s.vertexShader,fragmentShader:s.fragmentShader}),this.separableBlurMaterials=[];let c=[6,10,14,18,22];i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let e=0;e<this.nMips;e++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[e])),this.separableBlurMaterials[e].uniforms.invSize.value=new l(1/i,1/a),i=Math.round(i/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let u=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=u,this.bloomTintColors=[new x(1,1,1),new x(1,1,1),new x(1,1,1),new x(1,1,1),new x(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=o.clone(z.uniforms),this.blendMaterial=new y({uniforms:this.copyUniforms,vertexShader:z.vertexShader,fragmentShader:z.fragmentShader,premultipliedAlpha:!0,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new N,this._oldClearAlpha=1,this._basic=new L,this._fsQuad=new fe(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let e=0;e<this.nMips;e++)this.renderTargetsHorizontal[e].setSize(n,r),this.renderTargetsVertical[e].setSize(n,r),this.separableBlurMaterials[e].uniforms.invSize.value=new l(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(t,n,r,i,a){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=r.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let s=this.renderTargetBright;for(let n=0;n<this.nMips;n++)this._fsQuad.material=this.separableBlurMaterials[n],this.separableBlurMaterials[n].uniforms.colorTexture.value=s.texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[n]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[n].uniforms.colorTexture.value=this.renderTargetsHorizontal[n].texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[n]),t.clear(),this._fsQuad.render(t),s=this.renderTargetsVertical[n];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(r),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(n*n))/n);let r=[],i=[];for(let n=1;n<e;n+=2){let a=t[n],o=n+1<e?t[n+1]:0,s=a+o;r.push((n*a+(n+1)*o)/s),i.push(s)}return new y({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new l(.5,.5)},direction:{value:new l(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:i}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new y({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};be.BlurDirectionX=new l(1,0),be.BlurDirectionY=new l(0,1);var xe={name:`OutputShader`,uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`},Se=class extends B{constructor(){super(),this.isOutputPass=!0,this.uniforms=o.clone(xe.uniforms),this.material=new c({name:xe.name,uniforms:this.uniforms,vertexShader:xe.vertexShader,fragmentShader:xe.fragmentShader}),this._fsQuad=new fe(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},T.getTransfer(this._outputColorSpace)===`srgb`&&(this.material.defines.SRGB_TRANSFER=``),this._toneMapping===1?this.material.defines.LINEAR_TONE_MAPPING=``:this._toneMapping===2?this.material.defines.REINHARD_TONE_MAPPING=``:this._toneMapping===3?this.material.defines.CINEON_TONE_MAPPING=``:this._toneMapping===4?this.material.defines.ACES_FILMIC_TONE_MAPPING=``:this._toneMapping===6?this.material.defines.AGX_TONE_MAPPING=``:this._toneMapping===7?this.material.defines.NEUTRAL_TONE_MAPPING=``:this._toneMapping===5&&(this.material.defines.CUSTOM_TONE_MAPPING=``),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},X={name:`FilmShader`,uniforms:{tDiffuse:{value:null},time:{value:0},intensity:{value:.5},grayscale:{value:!1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		#include <common>

		uniform float intensity;
		uniform bool grayscale;
		uniform float time;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 base = texture2D( tDiffuse, vUv );

			float noise = rand( fract( vUv + time ) );

			vec3 color = base.rgb + base.rgb * clamp( 0.1 + noise, 0.0, 1.0 );

			color = mix( base.rgb, color, intensity );

			if ( grayscale ) {

				color = vec3( luminance( color ) ); // assuming linear-srgb

			}

			gl_FragColor = vec4( color, base.a );

		}`},Ce=class extends B{constructor(e=.5,t=!1){super();let n=X;this.uniforms=o.clone(n.uniforms),this.material=new y({name:n.name,uniforms:this.uniforms,vertexShader:n.vertexShader,fragmentShader:n.fragmentShader}),this.uniforms.intensity.value=e,this.uniforms.grayscale.value=t,this._fsQuad=new fe(this.material)}render(e,t,n,r){this.uniforms.tDiffuse.value=n.texture,this.uniforms.time.value+=r,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},we={name:`HorizontalTiltShiftShader`,uniforms:{tDiffuse:{value:null},h:{value:1/512},r:{value:.35}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform float h;
		uniform float r;

		varying vec2 vUv;

		void main() {

			vec4 sum = vec4( 0.0 );

			float hh = h * abs( r - vUv.y );

			sum += texture2D( tDiffuse, vec2( vUv.x - 4.0 * hh, vUv.y ) ) * 0.051;
			sum += texture2D( tDiffuse, vec2( vUv.x - 3.0 * hh, vUv.y ) ) * 0.0918;
			sum += texture2D( tDiffuse, vec2( vUv.x - 2.0 * hh, vUv.y ) ) * 0.12245;
			sum += texture2D( tDiffuse, vec2( vUv.x - 1.0 * hh, vUv.y ) ) * 0.1531;
			sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y ) ) * 0.1633;
			sum += texture2D( tDiffuse, vec2( vUv.x + 1.0 * hh, vUv.y ) ) * 0.1531;
			sum += texture2D( tDiffuse, vec2( vUv.x + 2.0 * hh, vUv.y ) ) * 0.12245;
			sum += texture2D( tDiffuse, vec2( vUv.x + 3.0 * hh, vUv.y ) ) * 0.0918;
			sum += texture2D( tDiffuse, vec2( vUv.x + 4.0 * hh, vUv.y ) ) * 0.051;

			gl_FragColor = sum;

		}`},Te={name:`VerticalTiltShiftShader`,uniforms:{tDiffuse:{value:null},v:{value:1/512},r:{value:.35}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform float v;
		uniform float r;

		varying vec2 vUv;

		void main() {

			vec4 sum = vec4( 0.0 );

			float vv = v * abs( r - vUv.y );

			sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y - 4.0 * vv ) ) * 0.051;
			sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y - 3.0 * vv ) ) * 0.0918;
			sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y - 2.0 * vv ) ) * 0.12245;
			sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y - 1.0 * vv ) ) * 0.1531;
			sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y ) ) * 0.1633;
			sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y + 1.0 * vv ) ) * 0.1531;
			sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y + 2.0 * vv ) ) * 0.12245;
			sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y + 3.0 * vv ) ) * 0.0918;
			sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y + 4.0 * vv ) ) * 0.051;

			gl_FragColor = sum;

		}`},Ee=new x;function Z(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;Ee.copy(t),Ee[r]=0,Ee.normalize();let l=.5*o/(o+s),u=1-Ee.angleTo(e)/c;return Math.sign(Ee[n])===1?u*l:s/(o+s)+l+l*(1-u)}var De=class e extends oe{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new x,c=new x,l=new x(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,m=new x,h=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*h,c.y-=Math.sign(c.y)*h,c.z-=Math.sign(c.z)*h,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,d[r+0]=c.x,d[r+1]=c.y,d[r+2]=c.z,Math.floor(r/p)){case 0:m.set(1,0,0),f[a+0]=Z(m,c,`z`,`y`,i,n),f[a+1]=1-Z(m,c,`y`,`z`,i,t);break;case 1:m.set(-1,0,0),f[a+0]=1-Z(m,c,`z`,`y`,i,n),f[a+1]=1-Z(m,c,`y`,`z`,i,t);break;case 2:m.set(0,1,0),f[a+0]=1-Z(m,c,`x`,`z`,i,e),f[a+1]=Z(m,c,`z`,`x`,i,n);break;case 3:m.set(0,-1,0),f[a+0]=1-Z(m,c,`x`,`z`,i,e),f[a+1]=1-Z(m,c,`z`,`x`,i,n);break;case 4:m.set(0,0,1),f[a+0]=1-Z(m,c,`x`,`y`,i,e),f[a+1]=1-Z(m,c,`y`,`x`,i,t);break;case 5:m.set(0,0,-1),f[a+0]=Z(m,c,`x`,`y`,i,e),f[a+1]=1-Z(m,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}};function Oe(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new w;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=ke(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=ke(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function ke(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;if(i===-1&&(i=s.gpuType),i!==s.gpuType)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new A(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}var Ae=`/thy-preview/assets/playball-74TYrQKU.woff2`,Q={sage:`#86a456`,sageDark:`#5c7a36`,green:`#164626`,yellow:`#f0c31f`,red:`#cc3a2b`,white:`#f3efe5`,frame:`#fbf9f3`,ink:`#25292b`,roof:`#e2ddd1`,plinth:`#f1ece2`,plinthSide:`#ddd5c5`,kerb:`#cfc8b8`,asphalt:`#3d4244`,lawn:`#9cb565`},je=3.8,Me=3.2,Ne=e=>4.25+(e-1)*Me,$={centreX:3.25,halfW:22.5,halfD:12,centreZ:1.5,slabBottom:-2.4};function Pe({lowPower:e,maxAniso:t}){let i=new k,a=new k,o=[],c=[],l=[],u=[],p=new Set,m=e=>(p.add(e),e),v=e=>(e.castShadow=e.receiveShadow=!0,e),y={},b=(e,t={})=>y[e]||(y[e]=m(new r({color:e,roughness:.82,...t}))),S={},C=(t,n,r,i=.12)=>{let a=`${t}|${n}|${r}|${i}`;return S[a]||(S[a]=m(new De(t,n,r,e?1:3,Math.min(i,t/3,n/3,r/3))))},w=m(new f(1,1)),T=m(new ne(1,1,1,12)),E=m(new I(1,e?2:3)),D=m(new M(Fe()));D.colorSpace=g;let O=m(new r({map:D,roughness:.07,metalness:.35,emissive:`#ffc47a`,emissiveIntensity:0}));function A(e,[t,r,a],[s,c,l],u,d=.07){let f=v(new n(C(t,r,a,d),b(e)));return f.position.set(s,c+r/2,l-a/2),f.userData={size:[t,r,a],level:u,parts:{}},i.add(f),o.push(f),f}let ee=new _,j=new h,re=new x,ie=new x(1,1,1),ae=new x(0,1,0);function N(e,t,n,r){let[i,,a]=e.userData.size;if(t===`front`)re.set(n,r,a/2),j.identity();else{let e=t===`right`?1:-1;re.set(e*i/2,r,-e*n),j.setFromAxisAngle(ae,e*Math.PI/2)}ee.compose(re,j,ie)}function P(e,t,n,r,i,a,o,s){let c=new oe(n,r,i);c.translate(a,o,s).applyMatrix4(ee),(e.userData.parts[t]||=[]).push(c)}function F(t,[r,i],[a,o],{face:s=`front`,cols:l=2,rows:u=1,sill:d=!0,frame:f=Q.frame}={}){N(t,s,a,o);let p=.1,h=.16;if(P(t,f,r+2*p,p,h,0,i/2+p/2,h/2),P(t,f,r+2*p,p,h,0,-i/2-p/2,h/2),P(t,f,p,i,h,-r/2-p/2,0,h/2),P(t,f,p,i,h,r/2+p/2,0,h/2),d&&P(t,f,r+.45,.08,.3,0,-i/2-p-.04,.15),!e){for(let e=1;e<l;e++)P(t,f,.045,i,.05,-r/2+r*e/l,0,.035);for(let e=1;e<u;e++)P(t,f,r,.045,.05,0,-i/2+i*e/u,.035)}let g=new n(w,m(O.clone()));ee.decompose(g.position,g.quaternion,re),g.translateZ(.012),g.scale.set(r,i,1),g.receiveShadow=!0,t.add(g),c.push({mesh:g,mat:g.material,order:.04+Math.random()*.88})}function se(e){for(let[t,r]of Object.entries(e.userData.parts)){let i=m(Oe(r));r.forEach(e=>e.dispose()),e.add(v(new n(i,b(t))))}delete e.userData.parts}let le=e=>e.userData.size[1]/2;function R(e,t,r){let i=v(new n(C(1.1,.7,.8,.08),b(`#cfd4d6`,{roughness:.5})));i.position.set(t,le(e)+.35,r);let a=new n(T,b(Q.ink));a.scale.set(.28,.04,.28),a.position.set(.2,.36,0),i.add(a),e.add(i)}function z(e,t,r,i){let a=new k,o=v(new n(T,b(Q.ink,{roughness:.4,metalness:.6})));o.scale.set(.04,i,.04),o.position.y=i/2,a.add(o);for(let e=0;e<3;e++){let t=new n(T,o.material);t.scale.set(.02,1.4-e*.35,.02),t.rotation.z=Math.PI/2,t.position.y=i-.15-e*.35,a.add(t)}a.position.set(t,le(e),r),e.add(a)}function B(e,t,r){let i=v(new n(m(new s(.55,20,8,0,Math.PI*2,0,1.1)),b(`#f7f5ef`,{side:2,roughness:.4})));i.rotation.set(-2.1,.5,0),i.position.set(t,le(e)+.7,r);let a=new n(T,b(Q.ink));a.scale.set(.05,.7,.05),a.position.set(t,le(e)+.35,r),e.add(i,a)}function ue(e,t,r){let i=v(new n(T,b(`#e9e6df`,{roughness:.45})));i.scale.set(.6,1.1,.6),i.position.set(t,le(e)+.55,r),e.add(i)}let de=A(Q.white,[33.5,je,9],[3.25,0,1.2],0);for(let e of[-11.2,-8,-4.8,4.2,7.6,11,14.4,17.8])F(de,[2.8,2.3],[e-3.25,-.2],{cols:3,sill:!1});F(de,[4.4,2.9],[-4.45,-.42],{cols:4,sill:!1,frame:Q.ink}),N(de,`front`,0,0);for(let e of[-11,0,10,15.5])P(de,Q.white,.34,je,.34,e,0,3.4);se(de);let fe=A(Q.white,[34.1,.45,3.8],[3.25,je,5],1,.12);for(let e=0;e<9;e++){let t=new n(T,m(new r({color:`#fff4dd`,emissive:`#ffd59a`,emissiveIntensity:0})));t.scale.set(.16,.03,.16),t.position.set(-15+e*3.75,-.24,.4),fe.add(t),l.push(t.material)}A(Q.sage,[34.1,1.25,.36],[3.25,3.55,5.2],1,.1);let V=new k;V.userData={level:1};let pe=b(Q.ink,{roughness:.35,metalness:.6});for(let e of[1.08,.12]){let t=v(new n(T,pe));t.scale.set(.045,33.9,.045),t.position.x=3.25,t.rotation.z=Math.PI/2,t.position.y=e,V.add(t)}let H=e?90:210,me=v(new ce(T,pe,H)),U=new te;for(let e=0;e<H;e++)U.position.set(-13.7+33.9*e/(H-1),.55,0),U.scale.set(.018,1.1,.018),U.updateMatrix(),me.setMatrixAt(e,U.matrix);V.add(me);let W=m(new M(Ie()));W.colorSpace=g,W.wrapS=d,W.repeat.set(22,1),W.anisotropy=t;let he=v(new n(m(new oe(17.4,.78,.03)),m(new r({map:W,roughness:.55}))));he.position.set(11.2,.58,-.04),V.add(he),V.position.set(0,4.75,5.15),i.add(V),o.push(V);for(let e=1;e<=3;e++){let t=A(Q.red,[8.5,Me,8],[-9.25,Ne(e),0],e+1);N(t,`front`,-.2,0),P(t,Q.white,1.9,Me,.06,0,0,.03);for(let e of[-2.6,2.3])F(t,[2,1.45],[e,.1],{cols:4,rows:2});for(let e of[-2,2])F(t,[1.5,1.3],[e,.1],{face:`left`,cols:3,rows:2});se(t)}let G=A(Q.roof,[8.8,.4,8.3],[-9.25,Ne(4),.15],5);R(G,-2.6,-2),R(G,-1.1,-2.2),ue(G,3,-2.5),z(G,1.5,1.5,2.4);for(let e=1;e<=3;e++){let t=A(Q.yellow,[3.8,Me,7.5],[-3.1,Ne(e),-.2],e+1);e<3&&(N(t,`front`,-.9,-.2),P(t,Q.sage,1.7,2.6,.06,0,0,.03)),F(t,[1.2,1.3],[.85,.1],{cols:2,rows:2}),se(t)}let ge=A(Q.yellow,[3.8,Me,5],[-3.1,Ne(4),-1.4],5);F(ge,[1.6,1.2],[0,.1],{cols:3,rows:2}),se(ge),z(A(Q.roof,[4.1,.4,5.3],[-3.1,Ne(5),-1.25],6),-.8,-.8,2);for(let e=1;e<=4;e++){let t=A(Q.sage,[3.6,Me,4],[.6,Ne(e),1],e+1);F(t,[2.1,.55],[0,.45],{cols:1,sill:!1,frame:Q.sageDark}),F(t,[2.2,.55],[.4,.45],{face:`right`,cols:1,sill:!1,frame:Q.sageDark}),se(t)}let K=A(Q.roof,[3.9,.45,4.3],[.6,Ne(5),1.15],6);B(K,-.7,-.6),z(K,.9,.8,1.8);for(let[e,t]of[[1,Q.yellow],[2,Q.white]]){let n=A(t,[17.6,Me,8],[11.2,Ne(e),-.3],e+1);for(let e of[-7.2,-4.3,-1.4,1.5,4.4,7.3])F(n,[1.5,1.2],[e+.5,.25],{cols:3,rows:2});if(e===1)for(let e of[-7.2,-4.3,-1.4,1.5,4.4,7.3])N(n,`front`,e-.85,-.3),P(n,Q.sageDark,.85,2.2,.08,0,0,.04);se(n)}let q=A(Q.green,[18,.45,8.8],[11.2,Ne(3),.1],4,.1);for(let e of[-5,-3.4,-1.8,3,4.6])R(q,e,-2.6);ue(q,7,-2.2);let J=new k;J.userData={level:1};let Y=document.createElement(`canvas`);Y.width=2560,Y.height=896;let _e=m(new M(Y));_e.colorSpace=g,_e.anisotropy=t;let ve=m(new f(14,4.9)),ye=m(new r({map:_e,alphaTest:.5,roughness:.35,emissive:`#fff4d8`,emissiveMap:_e,emissiveIntensity:0,side:2})),be=m(new r({map:_e,alphaTest:.5,color:Q.green,roughness:.5,side:2})),xe=e?4:9;for(let e=0;e<=xe;e++){let t=new n(ve,e===xe?ye:be);t.position.z=e*.026,t.castShadow=e===0,J.add(t)}J.position.set(1.6,5.25,5.45),i.add(J),o.push(J);let Se=Re(Y).then(()=>_e.needsUpdate=!0),{centreX:X,halfW:Ce,halfD:we,centreZ:Te,slabBottom:Ee}=$,Z=new n(C(Ce*2,-Ee-.2,we*2,.9),b(Q.plinthSide,{roughness:.9}));Z.position.set(X,(Ee-.2)/2,Te),Z.receiveShadow=!0;let ke=new n(C(Ce*2-.5,.4,we*2-.5,.18),b(Q.plinth,{roughness:.95}));ke.position.set(X,-.2,Te),ke.receiveShadow=!0,a.add(Z,ke);let Ae=(e,t,r,i,o,s=.08)=>{let c=new n(C(t,s,r,.04),b(e,{roughness:.95}));return c.position.set(i,s/2,o),c.receiveShadow=!0,a.add(c),c};Ae(Q.lawn,4.6,17.5,-16.6,-1.3),Ae(Q.lawn,3.6,17.5,23.6,-1.3),Ae(Q.kerb,44,1.3,X,7.6,.16),Ae(Q.asphalt,44,4,X,10.4,.06);let Pe=new ce(w,b(Q.white),15),ze=0,Be=(e,t,n,r)=>{U.position.set(e,.065,t),U.rotation.set(-Math.PI/2,0,0),U.scale.set(n,r,1),U.updateMatrix(),Pe.setMatrixAt(ze++,U.matrix)};for(let e of[-15,-10,3,8,13,18,23])Be(e,10.4,2.2,.16);for(let e=0;e<8;e++)Be(-1.2,8.75+e*.47,3,.26);Pe.receiveShadow=!0,a.add(Pe);let Ve=[`#6c9343`,`#5a7f36`,`#82a955`].map(e=>b(e,{roughness:.9})),He=e?[[-16.4,3.5,1.1]]:[[-16.4,3.5,1.15],[-16.8,-6.5,.9],[23.6,1,1.05]];for(let[e,t,r]of He){let i=new k,o=v(new n(m(new ne(.12,.2,2.6,8)),b(`#7a5a3c`)));o.position.y=1.3,i.add(o);for(let[e,t,r,a,o]of[[0,3.4,0,1.4,0],[.8,2.9,.3,1,1],[-.7,3,-.2,1.05,2],[.1,4.2,-.1,.95,2]]){let s=v(new n(E,Ve[o]));s.position.set(e,t,r),s.scale.setScalar(a),i.add(s)}i.position.set(e,0,t),i.scale.setScalar(r),i.userData.s=r,a.add(i),u.push(i)}for(let e of[-10,13]){let t=new k,i=v(new n(T,pe));i.scale.set(.07,4.6,.07),i.position.y=2.3;let o=v(new n(T,pe));o.scale.set(.05,1.2,.05),o.rotation.x=Math.PI/2,o.position.set(0,4.55,.55);let s=v(new n(C(.5,.16,.8,.06),m(new r({color:`#f5f1e6`,emissive:`#ffd9a0`,emissiveIntensity:0}))));s.position.set(0,4.5,1.1),l.push(s.material),t.add(i,o,s),t.position.set(e,0,7.6),t.userData.s=1,a.add(t),u.push(t)}let Ue=new n(w,m(new L({map:m(new M(Le())),transparent:!0,depthWrite:!1,color:`#000000`})));return Ue.rotation.x=-Math.PI/2,Ue.scale.set(Ce*2.9,we*3.2,1),Ue.position.set(X,Ee-3,Te),Ue.renderOrder=-1,a.add(Ue),c.sort((e,t)=>e.order-t.order),{root:i,scenery:a,pieces:o,windows:c,lamps:l,decor:u,blob:Ue.material,sign:ye,signGroup:J,fontReady:Se,owned:p}}function Fe(){let e=document.createElement(`canvas`);e.width=e.height=64;let t=e.getContext(`2d`),n=t.createLinearGradient(0,0,0,64);return n.addColorStop(0,`#7f9aa6`),n.addColorStop(1,`#1d2a30`),t.fillStyle=n,t.fillRect(0,0,64,64),t.fillStyle=`rgba(255,255,255,0.16)`,t.beginPath(),t.moveTo(10,0),t.lineTo(30,0),t.lineTo(6,64),t.lineTo(-14,64),t.fill(),e}function Ie(){let e=document.createElement(`canvas`);e.width=128,e.height=64;let t=e.getContext(`2d`);t.fillStyle=Q.red,t.fillRect(0,0,128,64),t.strokeStyle=`rgba(255,236,222,0.85)`,t.lineWidth=3;for(let e of[8,22,36])t.beginPath(),t.moveTo(0,e),t.quadraticCurveTo(64,e+24,128,e),t.stroke();return t.fillStyle=`#8f2219`,t.fillRect(0,0,3,64),e}function Le(){let e=document.createElement(`canvas`);e.width=e.height=128;let t=e.getContext(`2d`),n=t.createRadialGradient(64,64,0,64,64,64);return n.addColorStop(0,`rgba(255,255,255,0.55)`),n.addColorStop(.55,`rgba(255,255,255,0.22)`),n.addColorStop(1,`rgba(255,255,255,0)`),t.fillStyle=n,t.fillRect(0,0,128,128),e}async function Re(e){let t=new FontFace(`ThySignScript`,`url(${Ae})`);await t.load(),document.fonts.add(t);let n=e.getContext(`2d`),r=`600px ThySignScript`,i=e=>`600 ${e}px Georgia, "Times New Roman", serif`,a=[[`E`,`XECUTIVE`],[`H`,`OTEL`]];n.font=r;let o=n.measureText(`Thy`).width,s=a.map(([e,t])=>{n.font=i(150);let r=n.measureText(e).width;return n.font=i(112),{a:e,b:t,wa:r,w:r+n.measureText(t).width}}),c=s.reduce((e,t)=>e+t.w,0)+50,l=Math.min(1,(e.width-140)/(o+40+c));n.scale(l,l),n.lineJoin=`round`,n.font=r;for(let[e,t]of[[Q.white,74],[Q.green,52],[Q.white,26]])n.strokeStyle=e,n.lineWidth=t,n.strokeText(`Thy`,70,610);n.fillStyle=Q.white,n.fillText(`Thy`,70,610);let u=70+o+40;for(let e of s){for(let[t,r,a]of[[e.a,150,0],[e.b,112,e.wa]])n.font=i(r),n.strokeStyle=Q.green,n.lineWidth=18,n.strokeText(t,u+a,640),n.fillStyle=Q.white,n.fillText(t,u+a,640);u+=e.w+50}n.fillStyle=Q.white;for(let e of[674,702])n.fillRect(70+o+40,e,c-50,12)}var ze=e=>Math.min(1,Math.max(0,e)),Be=(e,t,n)=>{let r=ze((n-e)/(t-e));return r*r*(3-2*r)},Ve=e=>1-(1-e)**4,He=e=>1+2.2*(e-1)**3+1.2*(e-1)**2,Ue=2.1,We=[{p:0,top:`#6fa8e6`,bot:`#f6efe2`,key:`#fff1dc`,keyI:2.3,fill:.35,hemi:.55,env:.35,sunEl:.72,sunAz:-.85,exp:.95,az:-.95,el:.1,bloom:.04,halo:.35},{p:.14,top:`#6fa8e6`,bot:`#f6efe2`,key:`#fff1dc`,keyI:2.3,fill:.35,hemi:.55,env:.35,sunEl:.65,sunAz:-.6,exp:.95,az:-.5,el:.17,bloom:.04,halo:.35},{p:.32,top:`#d9785c`,bot:`#ffd6aa`,key:`#ff9d52`,keyI:2.8,fill:.25,hemi:.35,env:.22,sunEl:.26,sunAz:1.1,exp:1,az:.25,el:.3,bloom:.08,halo:.5},{p:.5,top:`#070d26`,bot:`#232c66`,key:`#9fb2ff`,keyI:.4,fill:.12,hemi:.16,env:.07,sunEl:.75,sunAz:-.6,exp:1.1,az:.75,el:.46,bloom:.45,halo:.4},{p:.7,top:`#0f1640`,bot:`#3c4286`,key:`#c2ccff`,keyI:.8,fill:.2,hemi:.32,env:.15,sunEl:.9,sunAz:-.4,exp:1.05,az:.3,el:.95,bloom:.35,halo:.45},{p:.9,top:`#070d26`,bot:`#232c66`,key:`#9fb2ff`,keyI:.5,fill:.14,hemi:.2,env:.09,sunEl:.75,sunAz:-.5,exp:1.1,az:-.1,el:.2,bloom:.4,halo:.4},{p:1,top:`#070d26`,bot:`#232c66`,key:`#9fb2ff`,keyI:.5,fill:.14,hemi:.2,env:.09,sunEl:.75,sunAz:-.5,exp:1.1,az:.06,el:.15,bloom:.4,halo:.4}],Ge=new Set([`az`,`el`]),Ke=(e,t,n,r,i)=>.5*(2*t+(n-e)*i+(2*e-5*t+4*n-r)*i*i+(3*t-e-3*n+r)*i*i*i),qe=e=>{let t=[],{halfW:n,halfD:r,slabBottom:i}=$,a=[[-n,n,i,.6,-r,r],[-16.8,16.8,0,19.6+e*12.6,-6,4.3+e*2.4]];for(let[e,n,r,i,o,s]of a)for(let a of[e,n])for(let e of[r,i])for(let n of[o,s])t.push(new x(a,e,n));return t},Je=new x,Ye=new x,Xe=new x;function Ze(e,t,n,r,i,a=.9,o=.9,s=.04){Xe.set(Math.sin(t)*Math.cos(n),Math.sin(n),Math.cos(t)*Math.cos(n)),Je.set(Math.cos(t),0,-Math.sin(t)),Ye.crossVectors(Xe,Je);let c=r*i*a,l=r*o,u=0,d=0,f=()=>e.reduce((e,t)=>Math.max(e,t.dot(Xe)+Math.max(Math.abs(t.dot(Je)-u)/c,Math.abs(t.dot(Ye)-d)/l)),0);for(let t=0;t<4;t++){let t=f(),n=1/0,i=-1/0,a=1/0,o=-1/0;for(let r of e){let e=t-r.dot(Xe),s=(r.dot(Je)-u)/e,c=(r.dot(Ye)-d)/e;n=Math.min(n,s),i=Math.max(i,s),a=Math.min(a,c),o=Math.max(o,c)}u+=(n+i)/2*t,d+=((a+o)/2-s*r)*t}return{d:f(),cx:u,cy:d}}for(let e of We)for(let t of[`top`,`bot`,`key`])e[t]=new N(e[t]);function Qe(e){let t=0;for(;t<We.length-2&&e>We[t+1].p;)t++;let n=We[t],r=We[t+1],i=Be(n.p,r.p,e),a=ze((e-n.p)/(r.p-n.p)),o=We[t-1]||n,s=We[t+2]||r,c={};for(let e in n)c[e]=n[e].isColor?n[e].clone().lerp(r[e],i):Ge.has(e)?Ke(o[e],n[e],r[e],s[e],a):n[e]+(r[e]-n[e])*i;return c}var $e=`varying vec3 vView; void main(){ vec4 v = modelViewMatrix * vec4(position, 1.0); vView = v.xyz; gl_Position = projectionMatrix * v; }`,et=`uniform vec3 top; uniform vec3 bot; uniform float halo; varying vec3 vView;
void main(){
  vec3 d = normalize(vView);
  vec3 c = mix(bot, top, smoothstep(-0.12, 0.32, d.y));
  c = mix(c, mix(bot, vec3(1.0), 0.4), halo * smoothstep(0.35, 0.0, length(d.xy * vec2(0.6, 1.0))));
  gl_FragColor = vec4(c, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;function tt(e,{reducedMotion:r=!1,lowPower:i=!1,frame:a=()=>[0,0,1,1]}={}){let o=new re({canvas:e,antialias:!0,powerPreference:`high-performance`});o.setPixelRatio(Math.min(window.devicePixelRatio||1,i?1.5:2)),o.toneMapping=4,o.shadowMap.enabled=!0,o.shadowMap.type=1;let c=new t,u=new P(o),d=u.fromScene(new le,.04);u.dispose(),c.environment=d.texture;let f=new ee(30,1,1,1200),m=new n(new s(600,32,16),new y({vertexShader:$e,fragmentShader:et,side:1,depthWrite:!1,uniforms:{top:{value:new N},bot:{value:new N},halo:{value:0}}}));c.add(m);let h=new C(`#e4efff`,`#d9cdb5`,1),g=new ie(`#ffffff`,3);g.castShadow=!0,g.shadow.mapSize.setScalar(i?1024:2048),Object.assign(g.shadow.camera,{left:-27,right:27,top:27,bottom:-27,near:20,far:180}),g.shadow.bias=-3e-4,g.shadow.normalBias=.03,g.shadow.radius=i?2:4,g.shadow.blurSamples=12;let _=new ie(`#cbd9ff`,.6),v=new p(`#ffb35c`,0,20,1.6);v.position.set(-1.2,2.6,6.8);let w=Pe({lowPower:i,maxAniso:o.capabilities.getMaxAnisotropy()}),T=new k,E=new k;E.position.set($.centreX,0,$.centreZ),T.position.set(-$.centreX,0,-$.centreZ),T.add(w.root,w.scenery,v),E.add(T),c.add(h,g,g.target,_,E);let D=null,A=null;if(!i){D=new me(o,new S(1,1,{type:O,samples:4})),A={ao:new ve(c,f,1,1),bloom:new be(new l(1,1),.2,.35,1),th:new V(we),tv:new V(Te),film:new Ce(.07,!1)},A.ao.updateGtaoMaterial({radius:1.1,distanceExponent:1.5,thickness:1.5,scale:1.2,samples:16}),A.ao.updatePdMaterial({radius:6,rings:2,samples:16}),A.ao.blendIntensity=.85;for(let e of[A.th,A.tv])e.uniforms.r.value=.52;D.addPass(new U(c,f)),D.addPass(A.ao),D.addPass(A.bloom),D.addPass(new Se),D.addPass(A.th),D.addPass(A.tv),D.addPass(A.film)}let te=w.pieces.map(e=>{let t=e.userData.level;return{o:e,L:t,home:e.position.clone(),delay:.45+t*.17+(e.position.x+15)/30*.2,drop:9+t*1.2}}),ne=0,j=0,M=0,ae=0,oe=0,F=0,I=r?-1/0:null,L=!0,ce=!1,R=!1,z=new b,B=new x,ue=new x,de=new N(`#ffffff`),fe=0,pe=0,H=1,W=1,he=()=>{I===null&&(I=z.getElapsed()),ye()};w.fontReady.then(he,e=>{console.error(`scene: sign font failed`,e),he()});function G(){H=e.clientWidth||1,W=e.clientHeight||1,o.setSize(H,W,!1),D&&(D.setPixelRatio(o.getPixelRatio()),D.setSize(H,W),fe=1.5/H,pe=1.5/W)}function ge(){let[e,t,n,r]=a(),i=Math.max(1,(n-e)*H),o=Math.max(1,(r-t)*W);f.aspect=i/o,f.setViewOffset(i,o,-e*H,-t*W,H,W),A&&(A.th.uniforms.r.value=A.tv.uniforms.r.value=1-(t+r)/2)}let K=0;function q(e){if(K=e>(D?.05:.08)?K+e:Math.max(0,K-e),!(K<1.2||!D&&o.getPixelRatio()===1)){if(K=0,D){for(let e of D.passes)e.dispose();D.dispose(),D=A=null,o.setPixelRatio(innerWidth<900?Math.max(1.25,Math.min(devicePixelRatio||1,1.5)):1)}else o.setPixelRatio(1);G()}}function J(e){z.update(e);let t=z.getDelta(),n=Math.min(t,.1),i=z.getElapsed(),a=r?1:1-Math.exp(-n*5);j+=(ne-j)*a,M+=(oe-M)*a,ae+=(F-ae)*a;let s=Qe(j),l=Be(.32,.56,j),u=r?0:Be(.58,.72,j)*(1-Be(.82,.95,j)),d=+!r;s.sunAz+=d*Math.sin(i*.08)*.3,B.set(Math.sin(s.sunAz)*Math.cos(s.sunEl),Math.sin(s.sunEl),Math.cos(s.sunAz)*Math.cos(s.sunEl)),g.position.set($.centreX,4,$.centreZ).addScaledVector(B,90),g.target.position.set($.centreX,4,$.centreZ),g.color.copy(s.key),g.intensity=s.keyI,_.position.set(-B.x*50,30,60),_.intensity=s.fill,h.intensity=s.hemi,h.color.copy(s.top).lerp(de,.6),c.environmentIntensity=s.env,o.toneMappingExposure=s.exp;let p=m.material.uniforms;p.top.value.copy(s.top),p.bot.value.copy(s.bot),p.halo.value=s.halo,w.blob.opacity=1-l*.5,v.intensity=l*14,w.sign.emissiveIntensity=l*1.3;for(let e of w.lamps)e.emissiveIntensity=l*2.5;w.windows.forEach((e,t)=>{let n=Be(e.order,e.order+.08,l*1.05),r=n<1?Math.sin(i*31+t*7.7)>-.2?1:.15:Math.sin(i*.37+t*12.9)>.97?.25:1;e.mat.emissiveIntensity=n*1.5*(d?r:1)});let y=I===null?0:i-I;E.position.y=-5*(1-Ve(ze(y/1.1)));for(let e of te){let t=ze((y-e.delay)/.85),n=1-Ve(t);e.o.position.copy(e.home),e.o.position.y+=e.drop*n+u*(e.L*Ue+Math.sin(i*.9-e.L*.6)*.1),e.o===w.signGroup&&(e.o.position.z+=u*2.4),e.o.scale.setScalar(t===0?1e-4:.7+.3*He(t))}for(let e of w.decor){let t=ze((y-1.9)/.6);e.scale.setScalar(e.userData.s*(t===0?1e-4:He(t)))}ge();let b=1-Be(.8,1.35,f.aspect),x=r?0:1-Ve(ze(y/3.2)),S=s.az-x*.6+d*(Math.sin(i*.21)*.1+u*Math.sin(i*.2)*.3)+M*.1,C=s.el+b*.14+x*.3+d*Math.sin(i*.15+1)*.025+ae*.05,T=Math.tan(se.degToRad(f.fov/2)),O=Ze(qe(u),S,C,T,f.aspect,.97-b*.07,.92,b*.04),k=O.d;ue.set($.centreX,0,$.centreZ).addScaledVector(Je,O.cx).addScaledVector(Ye,O.cy),f.position.set(ue.x+Math.sin(S)*Math.cos(C)*k,ue.y+Math.sin(C)*k,ue.z+Math.cos(S)*Math.cos(C)*k),f.lookAt(ue),m.position.copy(f.position),D?(A.bloom.strength=s.bloom,A.th.uniforms.h.value=fe,A.tv.uniforms.v.value=pe,D.render(n)):o.render(c,f),r||q(t),r&&Math.abs(ne-j)<1e-4&&_e()}function Y(){ce||R||!L||(ce=!0,o.setAnimationLoop(J))}function _e(){ce=!1,o.setAnimationLoop(null)}let ye=()=>{L&&!document.hidden&&Y()},xe=new ResizeObserver(()=>{G(),ye()});xe.observe(e);let X=new IntersectionObserver(([e])=>{L=e.isIntersecting,L?ye():_e()});X.observe(e);let Ee=()=>document.hidden?_e():ye();return document.addEventListener(`visibilitychange`,Ee),G(),Y(),{setProgress(e){ne=ze(+e||0),ye()},setPointer(e,t){r||(oe=Math.max(-1,Math.min(1,+e||0)),F=Math.max(-1,Math.min(1,+t||0)),ye())},dispose(){if(R=!0,_e(),xe.disconnect(),X.disconnect(),document.removeEventListener(`visibilitychange`,Ee),D){for(let e of D.passes)e.dispose();D.dispose()}for(let e of w.owned)e.dispose();c.traverse(e=>{e.geometry&&!w.owned.has(e.geometry)&&e.geometry.dispose(),e.material&&!w.owned.has(e.material)&&e.material.dispose()}),d.dispose(),o.dispose()}}}export{tt as initScene};