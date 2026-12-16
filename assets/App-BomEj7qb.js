import{c as ou,N as Ln,S as Nn,C as ze,F as pl,M as hn,V as te,R as lu,a as Dt,w as ur,W as oi,b as ut,L as $n,H as nr,U as li,D as ln,B as tn,d as Mi,t as cu,e as uu,f as Xt,p as fu,g as du,E as hu,h as dt,P as ei,A as pu,i as Vr,j as En,k as gr,l as js,m as Ki,n as Yi,o as ml,q as mu,r as mi,s as vr,u as _u,v as gu,x as Ui,O as vu,y as Su,z as xu,G as Eu,I as Tu,J as Mu,K as Au,Q as Ru,T as yu,X as bu,Y as wu,Z as Cu,_ as Pu,$ as Lu,a0 as Du,a1 as _l,a2 as gl,a3 as On,a4 as fr,a5 as Tn,a6 as Fi,a7 as vl,a8 as ti,a9 as Iu,aa as Uu,ab as Nu,ac as Ou,ad as Sl,ae as Fu,af as Bu,ag as Hu,ah as Gu,ai as Xe,aj as ku,ak as Vu,al as zu,am as Mn,an as ui,ao as ni,ap as Rt,aq as xl,ar as Dn,as as gn,at as Sr,au as El,av as Tl,aw as xr,ax as Ml,ay as Wu,az as Xu,aA as Ku,aB as Al,aC as Zn,aD as Yu,aE as qu,aF as ju,aG as $u,aH as Zu,aI as Rl,aJ as Qu,aK as yl,aL as bl,aM as zr,aN as Wr,aO as Xr,aP as Kr,aQ as et,aR as wa,aS as Ca,aT as Pa,aU as La,aV as Da,aW as Ia,aX as Ua,aY as Na,aZ as Oa,a_ as Fa,a$ as Ba,b0 as Ha,b1 as Ga,b2 as ka,b3 as Va,b4 as za,b5 as Wa,b6 as Xa,b7 as Ka,b8 as Ya,b9 as qa,ba as Yr,bb as ja,bc as $a,bd as Ju,be as Za,bf as Qa,bg as Ja,bh as vs,bi as Ss,bj as xs,bk as Es,bl as Ts,bm as Ms,bn as As,bo as ef,bp as eo,bq as tf,br as dr,bs as nf,bt as to,bu as no,bv as io,bw as Rs,bx as ys,by as rf,bz as wl,bA as Cl,bB as Lt,bC as Lr,bD as sf,bE as af,bF as Pl,bG as $s,bH as ro,bI as Zs,bJ as so,bK as Ll,bL as qi,bM as Ai,bN as Dr,bO as sn,bP as of,bQ as lf,bR as cf,bS as ao,bT as uf,bU as ff,bV as df,bW as hf,bX as pf,bY as Dl,bZ as mf,b_ as _f,b$ as gf,c0 as vf,c1 as Sf,c2 as xf,c3 as Ef,c4 as Tf,c5 as Mf,c6 as Af,c7 as Rf,c8 as st,c9 as yf,ca as bs,cb as Il,cc as bf,cd as ki,ce as Ul,cf as mn,cg as wf,ch as Nl,ci as ws,cj as Cf,ck as un,cl as Pf,cm as Ol,cn as Qs,co as Lf,cp as Df,cq as If,cr as qr,cs as Ir,ct as Er,cu as Uf,cv as Nf,cw as Of,cx as Ur,cy as Ff,cz as Bf,cA as jr,cB as Qn,cC as Hf,cD as Gf,cE as kf,cF as Vf,cG as Fl,cH as zf,cI as oo,cJ as lo,cK as co,cL as Wf,cM as Xf,cN as Kf,cO as He,cP as Bl,cQ as Yf,cR as Js,cS as Tr,cT as uo,cU as qf,cV as jf,cW as $f,cX as Zf,cY as Qf,cZ as J,c_ as tt,c$ as Mr,d0 as Hl,d1 as Jf,d2 as ed}from"./index-DCsCwx1P.js";/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Gl(){let i=null,e=!1,t=null,n=null;function r(s,a){t(s,a),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function td(i){const e=new WeakMap;function t(o,l){const c=o.array,u=o.usage,f=c.byteLength,p=i.createBuffer();i.bindBuffer(l,p),i.bufferData(l,c,u),o.onUploadCallback();let m;if(c instanceof Float32Array)m=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=i.SHORT;else if(c instanceof Uint32Array)m=i.UNSIGNED_INT;else if(c instanceof Int32Array)m=i.INT;else if(c instanceof Int8Array)m=i.BYTE;else if(c instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,l,c){const u=l.array,f=l.updateRanges;if(i.bindBuffer(c,o),f.length===0)i.bufferSubData(c,0,u);else{f.sort((m,S)=>m.start-S.start);let p=0;for(let m=1;m<f.length;m++){const S=f[p],_=f[m];_.start<=S.start+S.count+1?S.count=Math.max(S.count,_.start+_.count-S.start):(++p,f[p]=_)}f.length=p+1;for(let m=0,S=f.length;m<S;m++){const _=f[m];i.bufferSubData(c,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:r,remove:s,update:a}}var nd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,id=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,rd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,sd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ad=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,od=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ld=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,cd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ud=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,fd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,dd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,hd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,pd=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,md=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,_d=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,gd=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,vd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Sd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,xd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ed=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Td=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Md=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ad=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Rd=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,yd=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,bd=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,wd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Cd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Pd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ld=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Dd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Id=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ud=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Nd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Od=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Fd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Bd=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Hd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Gd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,kd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Vd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,zd=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Wd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Xd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Kd=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Yd=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,qd=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,jd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,$d=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Zd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Qd=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Jd=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,eh=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,th=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,nh=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,ih=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,rh=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,sh=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ah=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,oh=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,lh=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ch=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,uh=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,fh=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,dh=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,hh=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ph=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,mh=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,_h=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gh=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,vh=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sh=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,xh=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Eh=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Th=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Mh=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ah=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Rh=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,yh=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,bh=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,wh=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ch=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ph=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Lh=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Dh=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ih=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Uh=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Nh=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Oh=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Fh=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Bh=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Hh=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Gh=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,kh=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Vh=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,zh=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Wh=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Xh=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Kh=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Yh=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,qh=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,jh=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,$h=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Zh=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Qh=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Jh=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,ep=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const tp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,np=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ip=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rp=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ap=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,op=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,lp=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,cp=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,up=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,fp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,dp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hp=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,pp=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,mp=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,_p=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,gp=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,vp=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Sp=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,xp=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ep=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Tp=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Mp=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ap=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Rp=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,yp=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,bp=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,wp=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Cp=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Pp=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Lp=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Dp=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ip=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Up=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ie={alphahash_fragment:nd,alphahash_pars_fragment:id,alphamap_fragment:rd,alphamap_pars_fragment:sd,alphatest_fragment:ad,alphatest_pars_fragment:od,aomap_fragment:ld,aomap_pars_fragment:cd,batching_pars_vertex:ud,batching_vertex:fd,begin_vertex:dd,beginnormal_vertex:hd,bsdfs:pd,iridescence_fragment:md,bumpmap_pars_fragment:_d,clipping_planes_fragment:gd,clipping_planes_pars_fragment:vd,clipping_planes_pars_vertex:Sd,clipping_planes_vertex:xd,color_fragment:Ed,color_pars_fragment:Td,color_pars_vertex:Md,color_vertex:Ad,common:Rd,cube_uv_reflection_fragment:yd,defaultnormal_vertex:bd,displacementmap_pars_vertex:wd,displacementmap_vertex:Cd,emissivemap_fragment:Pd,emissivemap_pars_fragment:Ld,colorspace_fragment:Dd,colorspace_pars_fragment:Id,envmap_fragment:Ud,envmap_common_pars_fragment:Nd,envmap_pars_fragment:Od,envmap_pars_vertex:Fd,envmap_physical_pars_fragment:qd,envmap_vertex:Bd,fog_vertex:Hd,fog_pars_vertex:Gd,fog_fragment:kd,fog_pars_fragment:Vd,gradientmap_pars_fragment:zd,lightmap_pars_fragment:Wd,lights_lambert_fragment:Xd,lights_lambert_pars_fragment:Kd,lights_pars_begin:Yd,lights_toon_fragment:jd,lights_toon_pars_fragment:$d,lights_phong_fragment:Zd,lights_phong_pars_fragment:Qd,lights_physical_fragment:Jd,lights_physical_pars_fragment:eh,lights_fragment_begin:th,lights_fragment_maps:nh,lights_fragment_end:ih,logdepthbuf_fragment:rh,logdepthbuf_pars_fragment:sh,logdepthbuf_pars_vertex:ah,logdepthbuf_vertex:oh,map_fragment:lh,map_pars_fragment:ch,map_particle_fragment:uh,map_particle_pars_fragment:fh,metalnessmap_fragment:dh,metalnessmap_pars_fragment:hh,morphinstance_vertex:ph,morphcolor_vertex:mh,morphnormal_vertex:_h,morphtarget_pars_vertex:gh,morphtarget_vertex:vh,normal_fragment_begin:Sh,normal_fragment_maps:xh,normal_pars_fragment:Eh,normal_pars_vertex:Th,normal_vertex:Mh,normalmap_pars_fragment:Ah,clearcoat_normal_fragment_begin:Rh,clearcoat_normal_fragment_maps:yh,clearcoat_pars_fragment:bh,iridescence_pars_fragment:wh,opaque_fragment:Ch,packing:Ph,premultiplied_alpha_fragment:Lh,project_vertex:Dh,dithering_fragment:Ih,dithering_pars_fragment:Uh,roughnessmap_fragment:Nh,roughnessmap_pars_fragment:Oh,shadowmap_pars_fragment:Fh,shadowmap_pars_vertex:Bh,shadowmap_vertex:Hh,shadowmask_pars_fragment:Gh,skinbase_vertex:kh,skinning_pars_vertex:Vh,skinning_vertex:zh,skinnormal_vertex:Wh,specularmap_fragment:Xh,specularmap_pars_fragment:Kh,tonemapping_fragment:Yh,tonemapping_pars_fragment:qh,transmission_fragment:jh,transmission_pars_fragment:$h,uv_pars_fragment:Zh,uv_pars_vertex:Qh,uv_vertex:Jh,worldpos_vertex:ep,background_vert:tp,background_frag:np,backgroundCube_vert:ip,backgroundCube_frag:rp,cube_vert:sp,cube_frag:ap,depth_vert:op,depth_frag:lp,distanceRGBA_vert:cp,distanceRGBA_frag:up,equirect_vert:fp,equirect_frag:dp,linedashed_vert:hp,linedashed_frag:pp,meshbasic_vert:mp,meshbasic_frag:_p,meshlambert_vert:gp,meshlambert_frag:vp,meshmatcap_vert:Sp,meshmatcap_frag:xp,meshnormal_vert:Ep,meshnormal_frag:Tp,meshphong_vert:Mp,meshphong_frag:Ap,meshphysical_vert:Rp,meshphysical_frag:yp,meshtoon_vert:bp,meshtoon_frag:wp,points_vert:Cp,points_frag:Pp,shadow_vert:Lp,shadow_frag:Dp,sprite_vert:Ip,sprite_frag:Up},se={common:{diffuse:{value:new ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xe}},envmap:{envMap:{value:null},envMapRotation:{value:new Xe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xe},normalScale:{value:new dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ze(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0},uvTransform:{value:new Xe}},sprite:{diffuse:{value:new ze(16777215)},opacity:{value:1},center:{value:new dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}}},on={basic:{uniforms:Lt([se.common,se.specularmap,se.envmap,se.aomap,se.lightmap,se.fog]),vertexShader:Ie.meshbasic_vert,fragmentShader:Ie.meshbasic_frag},lambert:{uniforms:Lt([se.common,se.specularmap,se.envmap,se.aomap,se.lightmap,se.emissivemap,se.bumpmap,se.normalmap,se.displacementmap,se.fog,se.lights,{emissive:{value:new ze(0)}}]),vertexShader:Ie.meshlambert_vert,fragmentShader:Ie.meshlambert_frag},phong:{uniforms:Lt([se.common,se.specularmap,se.envmap,se.aomap,se.lightmap,se.emissivemap,se.bumpmap,se.normalmap,se.displacementmap,se.fog,se.lights,{emissive:{value:new ze(0)},specular:{value:new ze(1118481)},shininess:{value:30}}]),vertexShader:Ie.meshphong_vert,fragmentShader:Ie.meshphong_frag},standard:{uniforms:Lt([se.common,se.envmap,se.aomap,se.lightmap,se.emissivemap,se.bumpmap,se.normalmap,se.displacementmap,se.roughnessmap,se.metalnessmap,se.fog,se.lights,{emissive:{value:new ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ie.meshphysical_vert,fragmentShader:Ie.meshphysical_frag},toon:{uniforms:Lt([se.common,se.aomap,se.lightmap,se.emissivemap,se.bumpmap,se.normalmap,se.displacementmap,se.gradientmap,se.fog,se.lights,{emissive:{value:new ze(0)}}]),vertexShader:Ie.meshtoon_vert,fragmentShader:Ie.meshtoon_frag},matcap:{uniforms:Lt([se.common,se.bumpmap,se.normalmap,se.displacementmap,se.fog,{matcap:{value:null}}]),vertexShader:Ie.meshmatcap_vert,fragmentShader:Ie.meshmatcap_frag},points:{uniforms:Lt([se.points,se.fog]),vertexShader:Ie.points_vert,fragmentShader:Ie.points_frag},dashed:{uniforms:Lt([se.common,se.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ie.linedashed_vert,fragmentShader:Ie.linedashed_frag},depth:{uniforms:Lt([se.common,se.displacementmap]),vertexShader:Ie.depth_vert,fragmentShader:Ie.depth_frag},normal:{uniforms:Lt([se.common,se.bumpmap,se.normalmap,se.displacementmap,{opacity:{value:1}}]),vertexShader:Ie.meshnormal_vert,fragmentShader:Ie.meshnormal_frag},sprite:{uniforms:Lt([se.sprite,se.fog]),vertexShader:Ie.sprite_vert,fragmentShader:Ie.sprite_frag},background:{uniforms:{uvTransform:{value:new Xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ie.background_vert,fragmentShader:Ie.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xe}},vertexShader:Ie.backgroundCube_vert,fragmentShader:Ie.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ie.cube_vert,fragmentShader:Ie.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ie.equirect_vert,fragmentShader:Ie.equirect_frag},distanceRGBA:{uniforms:Lt([se.common,se.displacementmap,{referencePosition:{value:new te},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ie.distanceRGBA_vert,fragmentShader:Ie.distanceRGBA_frag},shadow:{uniforms:Lt([se.lights,se.fog,{color:{value:new ze(0)},opacity:{value:1}}]),vertexShader:Ie.shadow_vert,fragmentShader:Ie.shadow_frag}};on.physical={uniforms:Lt([on.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xe},clearcoatNormalScale:{value:new dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xe},sheen:{value:0},sheenColor:{value:new ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xe},transmissionSamplerSize:{value:new dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xe},attenuationDistance:{value:0},attenuationColor:{value:new ze(0)},specularColor:{value:new ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xe},anisotropyVector:{value:new dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xe}}]),vertexShader:Ie.meshphysical_vert,fragmentShader:Ie.meshphysical_frag};const ar={r:0,b:0,g:0},Vn=new Zs,Np=new hn;function Op(i,e,t,n,r,s,a){const o=new ze(0);let l=s===!0?0:1,c,u,f=null,p=0,m=null;function S(A){let E=A.isScene===!0?A.background:null;return E&&E.isTexture&&(E=(A.backgroundBlurriness>0?t:e).get(E)),E}function _(A){let E=!1;const w=S(A);w===null?d(o,l):w&&w.isColor&&(d(w,1),E=!0);const y=i.xr.getEnvironmentBlendMode();y==="additive"?n.buffers.color.setClear(0,0,0,1,a):y==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||E)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function h(A,E){const w=S(E);w&&(w.isCubeTexture||w.mapping===Lr)?(u===void 0&&(u=new Rt(new $s(1,1,1),new Mn({name:"BackgroundCubeMaterial",uniforms:ro(on.backgroundCube.uniforms),vertexShader:on.backgroundCube.vertexShader,fragmentShader:on.backgroundCube.fragmentShader,side:tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(y,b,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),Vn.copy(E.backgroundRotation),Vn.x*=-1,Vn.y*=-1,Vn.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Vn.y*=-1,Vn.z*=-1),u.material.uniforms.envMap.value=w,u.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Np.makeRotationFromEuler(Vn)),u.material.toneMapped=ut.getTransfer(w.colorSpace)!==et,(f!==w||p!==w.version||m!==i.toneMapping)&&(u.material.needsUpdate=!0,f=w,p=w.version,m=i.toneMapping),u.layers.enableAll(),A.unshift(u,u.geometry,u.material,0,0,null)):w&&w.isTexture&&(c===void 0&&(c=new Rt(new Ml(2,2),new Mn({name:"BackgroundMaterial",uniforms:ro(on.background.uniforms),vertexShader:on.background.vertexShader,fragmentShader:on.background.fragmentShader,side:Mi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=w,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.toneMapped=ut.getTransfer(w.colorSpace)!==et,w.matrixAutoUpdate===!0&&w.updateMatrix(),c.material.uniforms.uvTransform.value.copy(w.matrix),(f!==w||p!==w.version||m!==i.toneMapping)&&(c.material.needsUpdate=!0,f=w,p=w.version,m=i.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null))}function d(A,E){A.getRGB(ar,Pl(i)),n.buffers.color.setClear(ar.r,ar.g,ar.b,E,a)}function M(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(A,E=1){o.set(A),l=E,d(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(A){l=A,d(o,l)},render:_,addToRenderList:h,dispose:M}}function Fp(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=p(null);let s=r,a=!1;function o(T,L,G,F,W){let j=!1;const H=f(F,G,L);s!==H&&(s=H,c(s.object)),j=m(T,F,G,W),j&&S(T,F,G,W),W!==null&&e.update(W,i.ELEMENT_ARRAY_BUFFER),(j||a)&&(a=!1,E(T,L,G,F),W!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function l(){return i.createVertexArray()}function c(T){return i.bindVertexArray(T)}function u(T){return i.deleteVertexArray(T)}function f(T,L,G){const F=G.wireframe===!0;let W=n[T.id];W===void 0&&(W={},n[T.id]=W);let j=W[L.id];j===void 0&&(j={},W[L.id]=j);let H=j[F];return H===void 0&&(H=p(l()),j[F]=H),H}function p(T){const L=[],G=[],F=[];for(let W=0;W<t;W++)L[W]=0,G[W]=0,F[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:G,attributeDivisors:F,object:T,attributes:{},index:null}}function m(T,L,G,F){const W=s.attributes,j=L.attributes;let H=0;const Q=G.getAttributes();for(const k in Q)if(Q[k].location>=0){const V=W[k];let ae=j[k];if(ae===void 0&&(k==="instanceMatrix"&&T.instanceMatrix&&(ae=T.instanceMatrix),k==="instanceColor"&&T.instanceColor&&(ae=T.instanceColor)),V===void 0||V.attribute!==ae||ae&&V.data!==ae.data)return!0;H++}return s.attributesNum!==H||s.index!==F}function S(T,L,G,F){const W={},j=L.attributes;let H=0;const Q=G.getAttributes();for(const k in Q)if(Q[k].location>=0){let V=j[k];V===void 0&&(k==="instanceMatrix"&&T.instanceMatrix&&(V=T.instanceMatrix),k==="instanceColor"&&T.instanceColor&&(V=T.instanceColor));const ae={};ae.attribute=V,V&&V.data&&(ae.data=V.data),W[k]=ae,H++}s.attributes=W,s.attributesNum=H,s.index=F}function _(){const T=s.newAttributes;for(let L=0,G=T.length;L<G;L++)T[L]=0}function h(T){d(T,0)}function d(T,L){const G=s.newAttributes,F=s.enabledAttributes,W=s.attributeDivisors;G[T]=1,F[T]===0&&(i.enableVertexAttribArray(T),F[T]=1),W[T]!==L&&(i.vertexAttribDivisor(T,L),W[T]=L)}function M(){const T=s.newAttributes,L=s.enabledAttributes;for(let G=0,F=L.length;G<F;G++)L[G]!==T[G]&&(i.disableVertexAttribArray(G),L[G]=0)}function A(T,L,G,F,W,j,H){H===!0?i.vertexAttribIPointer(T,L,G,W,j):i.vertexAttribPointer(T,L,G,F,W,j)}function E(T,L,G,F){_();const W=F.attributes,j=G.getAttributes(),H=L.defaultAttributeValues;for(const Q in j){const k=j[Q];if(k.location>=0){let re=W[Q];if(re===void 0&&(Q==="instanceMatrix"&&T.instanceMatrix&&(re=T.instanceMatrix),Q==="instanceColor"&&T.instanceColor&&(re=T.instanceColor)),re!==void 0){const V=re.normalized,ae=re.itemSize,Ae=e.get(re);if(Ae===void 0)continue;const Qe=Ae.buffer,X=Ae.type,ie=Ae.bytesPerElement,ve=X===i.INT||X===i.UNSIGNED_INT||re.gpuType===Al;if(re.isInterleavedBufferAttribute){const le=re.data,Re=le.stride,Ke=re.offset;if(le.isInstancedInterleavedBuffer){for(let be=0;be<k.locationSize;be++)d(k.location+be,le.meshPerAttribute);T.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let be=0;be<k.locationSize;be++)h(k.location+be);i.bindBuffer(i.ARRAY_BUFFER,Qe);for(let be=0;be<k.locationSize;be++)A(k.location+be,ae/k.locationSize,X,V,Re*ie,(Ke+ae/k.locationSize*be)*ie,ve)}else{if(re.isInstancedBufferAttribute){for(let le=0;le<k.locationSize;le++)d(k.location+le,re.meshPerAttribute);T.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let le=0;le<k.locationSize;le++)h(k.location+le);i.bindBuffer(i.ARRAY_BUFFER,Qe);for(let le=0;le<k.locationSize;le++)A(k.location+le,ae/k.locationSize,X,V,ae*ie,ae/k.locationSize*le*ie,ve)}}else if(H!==void 0){const V=H[Q];if(V!==void 0)switch(V.length){case 2:i.vertexAttrib2fv(k.location,V);break;case 3:i.vertexAttrib3fv(k.location,V);break;case 4:i.vertexAttrib4fv(k.location,V);break;default:i.vertexAttrib1fv(k.location,V)}}}}M()}function w(){P();for(const T in n){const L=n[T];for(const G in L){const F=L[G];for(const W in F)u(F[W].object),delete F[W];delete L[G]}delete n[T]}}function y(T){if(n[T.id]===void 0)return;const L=n[T.id];for(const G in L){const F=L[G];for(const W in F)u(F[W].object),delete F[W];delete L[G]}delete n[T.id]}function b(T){for(const L in n){const G=n[L];if(G[T.id]===void 0)continue;const F=G[T.id];for(const W in F)u(F[W].object),delete F[W];delete G[T.id]}}function P(){v(),a=!0,s!==r&&(s=r,c(s.object))}function v(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:P,resetDefaultState:v,dispose:w,releaseStatesOfGeometry:y,releaseStatesOfProgram:b,initAttributes:_,enableAttribute:h,disableUnusedAttributes:M}}function Bp(i,e,t){let n;function r(c){n=c}function s(c,u){i.drawArrays(n,c,u),t.update(u,n,1)}function a(c,u,f){f!==0&&(i.drawArraysInstanced(n,c,u,f),t.update(u,n,f))}function o(c,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,f);let m=0;for(let S=0;S<f;S++)m+=u[S];t.update(m,n,1)}function l(c,u,f,p){if(f===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let S=0;S<c.length;S++)a(c[S],u[S],p[S]);else{m.multiDrawArraysInstancedWEBGL(n,c,0,u,0,p,0,f);let S=0;for(let _=0;_<f;_++)S+=u[_]*p[_];t.update(S,n,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Hp(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const b=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(b){return!(b!==En&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(b){const P=b===nr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(b!==li&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&b!==Zn&&!P)}function l(b){if(b==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const f=t.logarithmicDepthBuffer===!0,p=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),S=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),h=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),A=i.getParameter(i.MAX_VARYING_VECTORS),E=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=S>0,y=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reverseDepthBuffer:p,maxTextures:m,maxVertexTextures:S,maxTextureSize:_,maxCubemapSize:h,maxAttributes:d,maxVertexUniforms:M,maxVaryings:A,maxFragmentUniforms:E,vertexTextures:w,maxSamples:y}}function Gp(i){const e=this;let t=null,n=0,r=!1,s=!1;const a=new Gu,o=new Xe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,p){const m=f.length!==0||p||n!==0||r;return r=p,n=f.length,m},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,p){t=u(f,p,0)},this.setState=function(f,p,m){const S=f.clippingPlanes,_=f.clipIntersection,h=f.clipShadows,d=i.get(f);if(!r||S===null||S.length===0||s&&!h)s?u(null):c();else{const M=s?0:n,A=M*4;let E=d.clippingState||null;l.value=E,E=u(S,p,A,m);for(let w=0;w!==A;++w)E[w]=t[w];d.clippingState=E,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(f,p,m,S){const _=f!==null?f.length:0;let h=null;if(_!==0){if(h=l.value,S!==!0||h===null){const d=m+_*4,M=p.matrixWorldInverse;o.getNormalMatrix(M),(h===null||h.length<d)&&(h=new Float32Array(d));for(let A=0,E=m;A!==_;++A,E+=4)a.copy(f[A]).applyMatrix4(M,o),a.normal.toArray(h,E),h[E+3]=a.constant}l.value=h,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,h}}function kp(i){let e=new WeakMap;function t(a,o){return o===Rs?a.mapping=qi:o===ys&&(a.mapping=Ai),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===Rs||o===ys)if(e.has(a)){const l=e.get(a).texture;return t(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new rf(l.height);return c.fromEquirectangularTexture(i,a),e.set(a,c),a.addEventListener("dispose",r),t(c.texture,a.mapping)}else return null}}return a}function r(a){const o=a.target;o.removeEventListener("dispose",r);const l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}const _i=4,fo=[.125,.215,.35,.446,.526,.582],jn=20,$r=new Dr,ho=new ze;let Zr=null,Qr=0,Jr=0,es=!1;const Yn=(1+Math.sqrt(5))/2,hi=1/Yn,po=[new te(-Yn,hi,0),new te(Yn,hi,0),new te(-hi,0,Yn),new te(hi,0,Yn),new te(0,Yn,-hi),new te(0,Yn,hi),new te(-1,1,-1),new te(1,1,-1),new te(-1,1,1),new te(1,1,1)],Vp=new te;class mo{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100,s={}){const{size:a=256,position:o=Vp}=s;Zr=this._renderer.getRenderTarget(),Qr=this._renderer.getActiveCubeFace(),Jr=this._renderer.getActiveMipmapLevel(),es=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,r,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=vo(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=go(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Zr,Qr,Jr),this._renderer.xr.enabled=es,e.scissorTest=!1,or(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===qi||e.mapping===Ai?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Zr=this._renderer.getRenderTarget(),Qr=this._renderer.getActiveCubeFace(),Jr=this._renderer.getActiveMipmapLevel(),es=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Tn,minFilter:Tn,generateMipmaps:!1,type:nr,format:En,colorSpace:Xt,depthBuffer:!1},r=_o(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=_o(e,t,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=zp(s)),this._blurMaterial=Wp(s,e,t)}return r}_compileMaterial(e){const t=new Rt(this._lodPlanes[0],e);this._renderer.compile(t,$r)}_sceneToCubeUV(e,t,n,r,s){const l=new ei(90,1,t,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],f=this._renderer,p=f.autoClear,m=f.toneMapping;f.getClearColor(ho),f.toneMapping=Ln,f.autoClear=!1;const S=new sn({name:"PMREM.Background",side:tn,depthWrite:!1,depthTest:!1}),_=new Rt(new $s,S);let h=!1;const d=e.background;d?d.isColor&&(S.color.copy(d),e.background=null,h=!0):(S.color.copy(ho),h=!0);for(let M=0;M<6;M++){const A=M%3;A===0?(l.up.set(0,c[M],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+u[M],s.y,s.z)):A===1?(l.up.set(0,0,c[M]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+u[M],s.z)):(l.up.set(0,c[M],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+u[M]));const E=this._cubeSize;or(r,A*E,M>2?E:0,E,E),f.setRenderTarget(r),h&&f.render(_,l),f.render(e,l)}_.geometry.dispose(),_.material.dispose(),f.toneMapping=m,f.autoClear=p,e.background=d}_textureToCubeUV(e,t){const n=this._renderer,r=e.mapping===qi||e.mapping===Ai;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=vo()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=go());const s=r?this._cubemapMaterial:this._equirectMaterial,a=new Rt(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;const l=this._cubeSize;or(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,$r)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=po[(r-s-1)%po.length];this._blur(e,s-1,s,a,o)}t.autoClear=n}_blur(e,t,n,r,s){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,"latitudinal",s),this._halfBlur(a,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,f=new Rt(this._lodPlanes[r],c),p=c.uniforms,m=this._sizeLods[n]-1,S=isFinite(s)?Math.PI/(2*m):2*Math.PI/(2*jn-1),_=s/S,h=isFinite(s)?1+Math.floor(u*_):jn;h>jn&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${h} samples when the maximum is set to ${jn}`);const d=[];let M=0;for(let b=0;b<jn;++b){const P=b/_,v=Math.exp(-P*P/2);d.push(v),b===0?M+=v:b<h&&(M+=2*v)}for(let b=0;b<d.length;b++)d[b]=d[b]/M;p.envMap.value=e.texture,p.samples.value=h,p.weights.value=d,p.latitudinal.value=a==="latitudinal",o&&(p.poleAxis.value=o);const{_lodMax:A}=this;p.dTheta.value=S,p.mipInt.value=A-n;const E=this._sizeLods[r],w=3*E*(r>A-_i?r-A+_i:0),y=4*(this._cubeSize-E);or(t,w,y,3*E,2*E),l.setRenderTarget(t),l.render(f,$r)}}function zp(i){const e=[],t=[],n=[];let r=i;const s=i-_i+1+fo.length;for(let a=0;a<s;a++){const o=Math.pow(2,r);t.push(o);let l=1/o;a>i-_i?l=fo[a-i+_i-1]:a===0&&(l=0),n.push(l);const c=1/(o-2),u=-c,f=1+c,p=[u,u,f,u,f,f,u,u,f,f,u,f],m=6,S=6,_=3,h=2,d=1,M=new Float32Array(_*S*m),A=new Float32Array(h*S*m),E=new Float32Array(d*S*m);for(let y=0;y<m;y++){const b=y%3*2/3-1,P=y>2?0:-1,v=[b,P,0,b+2/3,P,0,b+2/3,P+1,0,b,P,0,b+2/3,P+1,0,b,P+1,0];M.set(v,_*S*y),A.set(p,h*S*y);const T=[y,y,y,y,y,y];E.set(T,d*S*y)}const w=new ui;w.setAttribute("position",new ni(M,_)),w.setAttribute("uv",new ni(A,h)),w.setAttribute("faceIndex",new ni(E,d)),e.push(w),r>_i&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function _o(i,e,t){const n=new oi(i,e,t);return n.texture.mapping=Lr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function or(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function Wp(i,e,t){const n=new Float32Array(jn),r=new te(0,1,0);return new Mn({name:"SphericalGaussianBlur",defines:{n:jn,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:ea(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Dn,depthTest:!1,depthWrite:!1})}function go(){return new Mn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ea(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Dn,depthTest:!1,depthWrite:!1})}function vo(){return new Mn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ea(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Dn,depthTest:!1,depthWrite:!1})}function ea(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Xp(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===Rs||l===ys,u=l===qi||l===Ai;if(c||u){let f=e.get(o);const p=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==p)return t===null&&(t=new mo(i)),f=c?t.fromEquirectangular(o,f):t.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,e.set(o,f),f.texture;if(f!==void 0)return f.texture;{const m=o.image;return c&&m&&m.height>0||u&&m&&r(m)?(t===null&&(t=new mo(i)),f=c?t.fromEquirectangular(o):t.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,e.set(o,f),o.addEventListener("dispose",s),f.texture):null}}}return o}function r(o){let l=0;const c=6;for(let u=0;u<c;u++)o[u]!==void 0&&l++;return l===c}function s(o){const l=o.target;l.removeEventListener("dispose",s);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function Kp(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const r=t(n);return r===null&&ur("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function Yp(i,e,t,n){const r={},s=new WeakMap;function a(f){const p=f.target;p.index!==null&&e.remove(p.index);for(const S in p.attributes)e.remove(p.attributes[S]);p.removeEventListener("dispose",a),delete r[p.id];const m=s.get(p);m&&(e.remove(m),s.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function o(f,p){return r[p.id]===!0||(p.addEventListener("dispose",a),r[p.id]=!0,t.memory.geometries++),p}function l(f){const p=f.attributes;for(const m in p)e.update(p[m],i.ARRAY_BUFFER)}function c(f){const p=[],m=f.index,S=f.attributes.position;let _=0;if(m!==null){const M=m.array;_=m.version;for(let A=0,E=M.length;A<E;A+=3){const w=M[A+0],y=M[A+1],b=M[A+2];p.push(w,y,y,b,b,w)}}else if(S!==void 0){const M=S.array;_=S.version;for(let A=0,E=M.length/3-1;A<E;A+=3){const w=A+0,y=A+1,b=A+2;p.push(w,y,y,b,b,w)}}else return;const h=new(cf(p)?of:lf)(p,1);h.version=_;const d=s.get(f);d&&e.remove(d),s.set(f,h)}function u(f){const p=s.get(f);if(p){const m=f.index;m!==null&&p.version<m.version&&c(f)}else c(f);return s.get(f)}return{get:o,update:l,getWireframeAttribute:u}}function qp(i,e,t){let n;function r(p){n=p}let s,a;function o(p){s=p.type,a=p.bytesPerElement}function l(p,m){i.drawElements(n,m,s,p*a),t.update(m,n,1)}function c(p,m,S){S!==0&&(i.drawElementsInstanced(n,m,s,p*a,S),t.update(m,n,S))}function u(p,m,S){if(S===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,s,p,0,S);let h=0;for(let d=0;d<S;d++)h+=m[d];t.update(h,n,1)}function f(p,m,S,_){if(S===0)return;const h=e.get("WEBGL_multi_draw");if(h===null)for(let d=0;d<p.length;d++)c(p[d]/a,m[d],_[d]);else{h.multiDrawElementsInstancedWEBGL(n,m,0,s,p,0,_,0,S);let d=0;for(let M=0;M<S;M++)d+=m[M]*_[M];t.update(d,n,1)}}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function jp(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(s/3);break;case i.LINES:t.lines+=o*(s/2);break;case i.LINE_STRIP:t.lines+=o*(s-1);break;case i.LINE_LOOP:t.lines+=o*s;break;case i.POINTS:t.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function $p(i,e,t){const n=new WeakMap,r=new Dt;function s(a,o,l){const c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=u!==void 0?u.length:0;let p=n.get(o);if(p===void 0||p.count!==f){let v=function(){b.dispose(),n.delete(o),o.removeEventListener("dispose",v)};p!==void 0&&p.texture.dispose();const m=o.morphAttributes.position!==void 0,S=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,h=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],M=o.morphAttributes.color||[];let A=0;m===!0&&(A=1),S===!0&&(A=2),_===!0&&(A=3);let E=o.attributes.position.count*A,w=1;E>e.maxTextureSize&&(w=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);const y=new Float32Array(E*w*4*f),b=new wl(y,E,w,f);b.type=Zn,b.needsUpdate=!0;const P=A*4;for(let T=0;T<f;T++){const L=h[T],G=d[T],F=M[T],W=E*w*4*T;for(let j=0;j<L.count;j++){const H=j*P;m===!0&&(r.fromBufferAttribute(L,j),y[W+H+0]=r.x,y[W+H+1]=r.y,y[W+H+2]=r.z,y[W+H+3]=0),S===!0&&(r.fromBufferAttribute(G,j),y[W+H+4]=r.x,y[W+H+5]=r.y,y[W+H+6]=r.z,y[W+H+7]=0),_===!0&&(r.fromBufferAttribute(F,j),y[W+H+8]=r.x,y[W+H+9]=r.y,y[W+H+10]=r.z,y[W+H+11]=F.itemSize===4?r.w:1)}}p={count:f,texture:b,size:new dt(E,w)},n.set(o,p),o.addEventListener("dispose",v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let m=0;for(let _=0;_<c.length;_++)m+=c[_];const S=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",S),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",p.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:s}}function Zp(i,e,t,n){let r=new WeakMap;function s(l){const c=n.render.frame,u=l.geometry,f=e.get(l,u);if(r.get(f)!==c&&(e.update(f),r.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),r.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){const p=l.skeleton;r.get(p)!==c&&(p.update(),r.set(p,c))}return f}function a(){r=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:a}}const kl=new xr,So=new ml(1,1),Vl=new wl,zl=new Sf,Wl=new vf,xo=[],Eo=[],To=new Float32Array(16),Mo=new Float32Array(9),Ao=new Float32Array(4);function Di(i,e,t){const n=i[0];if(n<=0||n>0)return i;const r=e*t;let s=xo[r];if(s===void 0&&(s=new Float32Array(r),xo[r]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(s,o)}return s}function vt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function St(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Nr(i,e){let t=Eo[e];t===void 0&&(t=new Int32Array(e),Eo[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Qp(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Jp(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vt(t,e))return;i.uniform2fv(this.addr,e),St(t,e)}}function em(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(vt(t,e))return;i.uniform3fv(this.addr,e),St(t,e)}}function tm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vt(t,e))return;i.uniform4fv(this.addr,e),St(t,e)}}function nm(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(vt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),St(t,e)}else{if(vt(t,n))return;Ao.set(n),i.uniformMatrix2fv(this.addr,!1,Ao),St(t,n)}}function im(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(vt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),St(t,e)}else{if(vt(t,n))return;Mo.set(n),i.uniformMatrix3fv(this.addr,!1,Mo),St(t,n)}}function rm(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(vt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),St(t,e)}else{if(vt(t,n))return;To.set(n),i.uniformMatrix4fv(this.addr,!1,To),St(t,n)}}function sm(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function am(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vt(t,e))return;i.uniform2iv(this.addr,e),St(t,e)}}function om(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(vt(t,e))return;i.uniform3iv(this.addr,e),St(t,e)}}function lm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vt(t,e))return;i.uniform4iv(this.addr,e),St(t,e)}}function cm(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function um(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vt(t,e))return;i.uniform2uiv(this.addr,e),St(t,e)}}function fm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(vt(t,e))return;i.uniform3uiv(this.addr,e),St(t,e)}}function dm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vt(t,e))return;i.uniform4uiv(this.addr,e),St(t,e)}}function hm(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(So.compareFunction=Sl,s=So):s=kl,t.setTexture2D(e||s,r)}function pm(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||zl,r)}function mm(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||Wl,r)}function _m(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||Vl,r)}function gm(i){switch(i){case 5126:return Qp;case 35664:return Jp;case 35665:return em;case 35666:return tm;case 35674:return nm;case 35675:return im;case 35676:return rm;case 5124:case 35670:return sm;case 35667:case 35671:return am;case 35668:case 35672:return om;case 35669:case 35673:return lm;case 5125:return cm;case 36294:return um;case 36295:return fm;case 36296:return dm;case 35678:case 36198:case 36298:case 36306:case 35682:return hm;case 35679:case 36299:case 36307:return pm;case 35680:case 36300:case 36308:case 36293:return mm;case 36289:case 36303:case 36311:case 36292:return _m}}function vm(i,e){i.uniform1fv(this.addr,e)}function Sm(i,e){const t=Di(e,this.size,2);i.uniform2fv(this.addr,t)}function xm(i,e){const t=Di(e,this.size,3);i.uniform3fv(this.addr,t)}function Em(i,e){const t=Di(e,this.size,4);i.uniform4fv(this.addr,t)}function Tm(i,e){const t=Di(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Mm(i,e){const t=Di(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Am(i,e){const t=Di(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Rm(i,e){i.uniform1iv(this.addr,e)}function ym(i,e){i.uniform2iv(this.addr,e)}function bm(i,e){i.uniform3iv(this.addr,e)}function wm(i,e){i.uniform4iv(this.addr,e)}function Cm(i,e){i.uniform1uiv(this.addr,e)}function Pm(i,e){i.uniform2uiv(this.addr,e)}function Lm(i,e){i.uniform3uiv(this.addr,e)}function Dm(i,e){i.uniform4uiv(this.addr,e)}function Im(i,e,t){const n=this.cache,r=e.length,s=Nr(t,r);vt(n,s)||(i.uniform1iv(this.addr,s),St(n,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||kl,s[a])}function Um(i,e,t){const n=this.cache,r=e.length,s=Nr(t,r);vt(n,s)||(i.uniform1iv(this.addr,s),St(n,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||zl,s[a])}function Nm(i,e,t){const n=this.cache,r=e.length,s=Nr(t,r);vt(n,s)||(i.uniform1iv(this.addr,s),St(n,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||Wl,s[a])}function Om(i,e,t){const n=this.cache,r=e.length,s=Nr(t,r);vt(n,s)||(i.uniform1iv(this.addr,s),St(n,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||Vl,s[a])}function Fm(i){switch(i){case 5126:return vm;case 35664:return Sm;case 35665:return xm;case 35666:return Em;case 35674:return Tm;case 35675:return Mm;case 35676:return Am;case 5124:case 35670:return Rm;case 35667:case 35671:return ym;case 35668:case 35672:return bm;case 35669:case 35673:return wm;case 5125:return Cm;case 36294:return Pm;case 36295:return Lm;case 36296:return Dm;case 35678:case 36198:case 36298:case 36306:case 35682:return Im;case 35679:case 36299:case 36307:return Um;case 35680:case 36300:case 36308:case 36293:return Nm;case 36289:case 36303:case 36311:case 36292:return Om}}class Bm{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=gm(t.type)}}class Hm{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Fm(t.type)}}class Gm{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const o=r[s];o.setValue(e,t[o.id],n)}}}const ts=/(\w+)(\])?(\[|\.)?/g;function Ro(i,e){i.seq.push(e),i.map[e.id]=e}function km(i,e,t){const n=i.name,r=n.length;for(ts.lastIndex=0;;){const s=ts.exec(n),a=ts.lastIndex;let o=s[1];const l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){Ro(t,c===void 0?new Bm(o,i,e):new Hm(o,i,e));break}else{let f=t.map[o];f===void 0&&(f=new Gm(o),Ro(t,f)),t=f}}}class hr{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){const s=e.getActiveUniform(t,r),a=e.getUniformLocation(t,s.name);km(s,a,this)}}setValue(e,t,n,r){const s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){const r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,a=t.length;s!==a;++s){const o=t[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){const n=[];for(let r=0,s=e.length;r!==s;++r){const a=e[r];a.id in t&&n.push(a)}return n}}function yo(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const Vm=37297;let zm=0;function Wm(i,e){const t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const bo=new Xe;function Xm(i){ut._getMatrix(bo,ut.workingColorSpace,i);const e=`mat3( ${bo.elements.map(t=>t.toFixed(4))} )`;switch(ut.getTransfer(i)){case Ll:return[e,"LinearTransferOETF"];case et:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function wo(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=i.getShaderInfoLog(e).trim();if(n&&r==="")return"";const s=/ERROR: 0:(\d+)/.exec(r);if(s){const a=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+Wm(i.getShaderSource(e),a)}else return r}function Km(i,e){const t=Xm(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Ym(i,e){let t;switch(e){case gf:t="Linear";break;case _f:t="Reinhard";break;case mf:t="Cineon";break;case Dl:t="ACESFilmic";break;case pf:t="AgX";break;case hf:t="Neutral";break;case df:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const lr=new te;function qm(){ut.getLuminanceCoefficients(lr);const i=lr.x.toFixed(4),e=lr.y.toFixed(4),t=lr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function jm(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Bi).join(`
`)}function $m(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Zm(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){const s=i.getActiveAttrib(e,r),a=s.name;let o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Bi(i){return i!==""}function Co(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Po(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Qm=/^[ \t]*#include +<([\w\d./]+)>/gm;function Cs(i){return i.replace(Qm,e_)}const Jm=new Map;function e_(i,e){let t=Ie[e];if(t===void 0){const n=Jm.get(e);if(n!==void 0)t=Ie[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Cs(t)}const t_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Lo(i){return i.replace(t_,n_)}function n_(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Do(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function i_(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===xl?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===ff?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===gn&&(e="SHADOWMAP_TYPE_VSM"),e}function r_(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case qi:case Ai:e="ENVMAP_TYPE_CUBE";break;case Lr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function s_(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Ai:e="ENVMAP_MODE_REFRACTION";break}return e}function a_(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Mf:e="ENVMAP_BLENDING_MULTIPLY";break;case Tf:e="ENVMAP_BLENDING_MIX";break;case Ef:e="ENVMAP_BLENDING_ADD";break}return e}function o_(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function l_(i,e,t,n){const r=i.getContext(),s=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=i_(t),c=r_(t),u=s_(t),f=a_(t),p=o_(t),m=jm(t),S=$m(s),_=r.createProgram();let h,d,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(h=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,S].filter(Bi).join(`
`),h.length>0&&(h+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,S].filter(Bi).join(`
`),d.length>0&&(d+=`
`)):(h=[Do(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,S,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Bi).join(`
`),d=[Do(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,S,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ln?"#define TONE_MAPPING":"",t.toneMapping!==Ln?Ie.tonemapping_pars_fragment:"",t.toneMapping!==Ln?Ym("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ie.colorspace_pars_fragment,Km("linearToOutputTexel",t.outputColorSpace),qm(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Bi).join(`
`)),a=Cs(a),a=Co(a,t),a=Po(a,t),o=Cs(o),o=Co(o,t),o=Po(o,t),a=Lo(a),o=Lo(o),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,h=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+h,d=["#define varying in",t.glslVersion===ao?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ao?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);const A=M+h+a,E=M+d+o,w=yo(r,r.VERTEX_SHADER,A),y=yo(r,r.FRAGMENT_SHADER,E);r.attachShader(_,w),r.attachShader(_,y),t.index0AttributeName!==void 0?r.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(_,0,"position"),r.linkProgram(_);function b(L){if(i.debug.checkShaderErrors){const G=r.getProgramInfoLog(_).trim(),F=r.getShaderInfoLog(w).trim(),W=r.getShaderInfoLog(y).trim();let j=!0,H=!0;if(r.getProgramParameter(_,r.LINK_STATUS)===!1)if(j=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,_,w,y);else{const Q=wo(r,w,"vertex"),k=wo(r,y,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(_,r.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+G+`
`+Q+`
`+k)}else G!==""?console.warn("THREE.WebGLProgram: Program Info Log:",G):(F===""||W==="")&&(H=!1);H&&(L.diagnostics={runnable:j,programLog:G,vertexShader:{log:F,prefix:h},fragmentShader:{log:W,prefix:d}})}r.deleteShader(w),r.deleteShader(y),P=new hr(r,_),v=Zm(r,_)}let P;this.getUniforms=function(){return P===void 0&&b(this),P};let v;this.getAttributes=function(){return v===void 0&&b(this),v};let T=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=r.getProgramParameter(_,Vm)),T},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=zm++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=w,this.fragmentShader=y,this}let c_=0;class u_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new f_(e),t.set(e,n)),n}}class f_{constructor(e){this.id=c_++,this.code=e,this.usedTimes=0}}function d_(i,e,t,n,r,s,a){const o=new uf,l=new u_,c=new Set,u=[],f=r.logarithmicDepthBuffer,p=r.vertexTextures;let m=r.precision;const S={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(v){return c.add(v),v===0?"uv":`uv${v}`}function h(v,T,L,G,F){const W=G.fog,j=F.geometry,H=v.isMeshStandardMaterial?G.environment:null,Q=(v.isMeshStandardMaterial?t:e).get(v.envMap||H),k=Q&&Q.mapping===Lr?Q.image.height:null,re=S[v.type];v.precision!==null&&(m=r.getMaxPrecision(v.precision),m!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",m,"instead."));const V=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,ae=V!==void 0?V.length:0;let Ae=0;j.morphAttributes.position!==void 0&&(Ae=1),j.morphAttributes.normal!==void 0&&(Ae=2),j.morphAttributes.color!==void 0&&(Ae=3);let Qe,X,ie,ve;if(re){const je=on[re];Qe=je.vertexShader,X=je.fragmentShader}else Qe=v.vertexShader,X=v.fragmentShader,l.update(v),ie=l.getVertexShaderID(v),ve=l.getFragmentShaderID(v);const le=i.getRenderTarget(),Re=i.state.buffers.depth.getReversed(),Ke=F.isInstancedMesh===!0,be=F.isBatchedMesh===!0,ht=!!v.map,rt=!!v.matcap,Oe=!!Q,C=!!v.aoMap,qt=!!v.lightMap,Ge=!!v.bumpMap,Fe=!!v.normalMap,Ee=!!v.displacementMap,Je=!!v.emissiveMap,xe=!!v.metalnessMap,R=!!v.roughnessMap,g=v.anisotropy>0,N=v.clearcoat>0,Y=v.dispersion>0,Z=v.iridescence>0,K=v.sheen>0,Se=v.transmission>0,ce=g&&!!v.anisotropyMap,pe=N&&!!v.clearcoatMap,ke=N&&!!v.clearcoatNormalMap,ne=N&&!!v.clearcoatRoughnessMap,me=Z&&!!v.iridescenceMap,ye=Z&&!!v.iridescenceThicknessMap,Ce=K&&!!v.sheenColorMap,_e=K&&!!v.sheenRoughnessMap,Be=!!v.specularMap,De=!!v.specularColorMap,Ze=!!v.specularIntensityMap,D=Se&&!!v.transmissionMap,ue=Se&&!!v.thicknessMap,z=!!v.gradientMap,q=!!v.alphaMap,de=v.alphaTest>0,fe=!!v.alphaHash,Le=!!v.extensions;let lt=Ln;v.toneMapped&&(le===null||le.isXRRenderTarget===!0)&&(lt=i.toneMapping);const Mt={shaderID:re,shaderType:v.type,shaderName:v.name,vertexShader:Qe,fragmentShader:X,defines:v.defines,customVertexShaderID:ie,customFragmentShaderID:ve,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:m,batching:be,batchingColor:be&&F._colorsTexture!==null,instancing:Ke,instancingColor:Ke&&F.instanceColor!==null,instancingMorph:Ke&&F.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:le===null?i.outputColorSpace:le.isXRRenderTarget===!0?le.texture.colorSpace:Xt,alphaToCoverage:!!v.alphaToCoverage,map:ht,matcap:rt,envMap:Oe,envMapMode:Oe&&Q.mapping,envMapCubeUVHeight:k,aoMap:C,lightMap:qt,bumpMap:Ge,normalMap:Fe,displacementMap:p&&Ee,emissiveMap:Je,normalMapObjectSpace:Fe&&v.normalMapType===af,normalMapTangentSpace:Fe&&v.normalMapType===sf,metalnessMap:xe,roughnessMap:R,anisotropy:g,anisotropyMap:ce,clearcoat:N,clearcoatMap:pe,clearcoatNormalMap:ke,clearcoatRoughnessMap:ne,dispersion:Y,iridescence:Z,iridescenceMap:me,iridescenceThicknessMap:ye,sheen:K,sheenColorMap:Ce,sheenRoughnessMap:_e,specularMap:Be,specularColorMap:De,specularIntensityMap:Ze,transmission:Se,transmissionMap:D,thicknessMap:ue,gradientMap:z,opaque:v.transparent===!1&&v.blending===dr&&v.alphaToCoverage===!1,alphaMap:q,alphaTest:de,alphaHash:fe,combine:v.combine,mapUv:ht&&_(v.map.channel),aoMapUv:C&&_(v.aoMap.channel),lightMapUv:qt&&_(v.lightMap.channel),bumpMapUv:Ge&&_(v.bumpMap.channel),normalMapUv:Fe&&_(v.normalMap.channel),displacementMapUv:Ee&&_(v.displacementMap.channel),emissiveMapUv:Je&&_(v.emissiveMap.channel),metalnessMapUv:xe&&_(v.metalnessMap.channel),roughnessMapUv:R&&_(v.roughnessMap.channel),anisotropyMapUv:ce&&_(v.anisotropyMap.channel),clearcoatMapUv:pe&&_(v.clearcoatMap.channel),clearcoatNormalMapUv:ke&&_(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ne&&_(v.clearcoatRoughnessMap.channel),iridescenceMapUv:me&&_(v.iridescenceMap.channel),iridescenceThicknessMapUv:ye&&_(v.iridescenceThicknessMap.channel),sheenColorMapUv:Ce&&_(v.sheenColorMap.channel),sheenRoughnessMapUv:_e&&_(v.sheenRoughnessMap.channel),specularMapUv:Be&&_(v.specularMap.channel),specularColorMapUv:De&&_(v.specularColorMap.channel),specularIntensityMapUv:Ze&&_(v.specularIntensityMap.channel),transmissionMapUv:D&&_(v.transmissionMap.channel),thicknessMapUv:ue&&_(v.thicknessMap.channel),alphaMapUv:q&&_(v.alphaMap.channel),vertexTangents:!!j.attributes.tangent&&(Fe||g),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!j.attributes.uv&&(ht||q),fog:!!W,useFog:v.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:v.flatShading===!0,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:Re,skinning:F.isSkinnedMesh===!0,morphTargets:j.morphAttributes.position!==void 0,morphNormals:j.morphAttributes.normal!==void 0,morphColors:j.morphAttributes.color!==void 0,morphTargetsCount:ae,morphTextureStride:Ae,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:lt,decodeVideoTexture:ht&&v.map.isVideoTexture===!0&&ut.getTransfer(v.map.colorSpace)===et,decodeVideoTextureEmissive:Je&&v.emissiveMap.isVideoTexture===!0&&ut.getTransfer(v.emissiveMap.colorSpace)===et,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===ln,flipSided:v.side===tn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Le&&v.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Le&&v.extensions.multiDraw===!0||be)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Mt.vertexUv1s=c.has(1),Mt.vertexUv2s=c.has(2),Mt.vertexUv3s=c.has(3),c.clear(),Mt}function d(v){const T=[];if(v.shaderID?T.push(v.shaderID):(T.push(v.customVertexShaderID),T.push(v.customFragmentShaderID)),v.defines!==void 0)for(const L in v.defines)T.push(L),T.push(v.defines[L]);return v.isRawShaderMaterial===!1&&(M(T,v),A(T,v),T.push(i.outputColorSpace)),T.push(v.customProgramCacheKey),T.join()}function M(v,T){v.push(T.precision),v.push(T.outputColorSpace),v.push(T.envMapMode),v.push(T.envMapCubeUVHeight),v.push(T.mapUv),v.push(T.alphaMapUv),v.push(T.lightMapUv),v.push(T.aoMapUv),v.push(T.bumpMapUv),v.push(T.normalMapUv),v.push(T.displacementMapUv),v.push(T.emissiveMapUv),v.push(T.metalnessMapUv),v.push(T.roughnessMapUv),v.push(T.anisotropyMapUv),v.push(T.clearcoatMapUv),v.push(T.clearcoatNormalMapUv),v.push(T.clearcoatRoughnessMapUv),v.push(T.iridescenceMapUv),v.push(T.iridescenceThicknessMapUv),v.push(T.sheenColorMapUv),v.push(T.sheenRoughnessMapUv),v.push(T.specularMapUv),v.push(T.specularColorMapUv),v.push(T.specularIntensityMapUv),v.push(T.transmissionMapUv),v.push(T.thicknessMapUv),v.push(T.combine),v.push(T.fogExp2),v.push(T.sizeAttenuation),v.push(T.morphTargetsCount),v.push(T.morphAttributeCount),v.push(T.numDirLights),v.push(T.numPointLights),v.push(T.numSpotLights),v.push(T.numSpotLightMaps),v.push(T.numHemiLights),v.push(T.numRectAreaLights),v.push(T.numDirLightShadows),v.push(T.numPointLightShadows),v.push(T.numSpotLightShadows),v.push(T.numSpotLightShadowsWithMaps),v.push(T.numLightProbes),v.push(T.shadowMapType),v.push(T.toneMapping),v.push(T.numClippingPlanes),v.push(T.numClipIntersection),v.push(T.depthPacking)}function A(v,T){o.disableAll(),T.supportsVertexTextures&&o.enable(0),T.instancing&&o.enable(1),T.instancingColor&&o.enable(2),T.instancingMorph&&o.enable(3),T.matcap&&o.enable(4),T.envMap&&o.enable(5),T.normalMapObjectSpace&&o.enable(6),T.normalMapTangentSpace&&o.enable(7),T.clearcoat&&o.enable(8),T.iridescence&&o.enable(9),T.alphaTest&&o.enable(10),T.vertexColors&&o.enable(11),T.vertexAlphas&&o.enable(12),T.vertexUv1s&&o.enable(13),T.vertexUv2s&&o.enable(14),T.vertexUv3s&&o.enable(15),T.vertexTangents&&o.enable(16),T.anisotropy&&o.enable(17),T.alphaHash&&o.enable(18),T.batching&&o.enable(19),T.dispersion&&o.enable(20),T.batchingColor&&o.enable(21),v.push(o.mask),o.disableAll(),T.fog&&o.enable(0),T.useFog&&o.enable(1),T.flatShading&&o.enable(2),T.logarithmicDepthBuffer&&o.enable(3),T.reverseDepthBuffer&&o.enable(4),T.skinning&&o.enable(5),T.morphTargets&&o.enable(6),T.morphNormals&&o.enable(7),T.morphColors&&o.enable(8),T.premultipliedAlpha&&o.enable(9),T.shadowMapEnabled&&o.enable(10),T.doubleSided&&o.enable(11),T.flipSided&&o.enable(12),T.useDepthPacking&&o.enable(13),T.dithering&&o.enable(14),T.transmission&&o.enable(15),T.sheen&&o.enable(16),T.opaque&&o.enable(17),T.pointsUvs&&o.enable(18),T.decodeVideoTexture&&o.enable(19),T.decodeVideoTextureEmissive&&o.enable(20),T.alphaToCoverage&&o.enable(21),v.push(o.mask)}function E(v){const T=S[v.type];let L;if(T){const G=on[T];L=Cl.clone(G.uniforms)}else L=v.uniforms;return L}function w(v,T){let L;for(let G=0,F=u.length;G<F;G++){const W=u[G];if(W.cacheKey===T){L=W,++L.usedTimes;break}}return L===void 0&&(L=new l_(i,T,v,s),u.push(L)),L}function y(v){if(--v.usedTimes===0){const T=u.indexOf(v);u[T]=u[u.length-1],u.pop(),v.destroy()}}function b(v){l.remove(v)}function P(){l.dispose()}return{getParameters:h,getProgramCacheKey:d,getUniforms:E,acquireProgram:w,releaseProgram:y,releaseShaderCache:b,programs:u,dispose:P}}function h_(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function r(a,o,l){i.get(a)[o]=l}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function p_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Io(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Uo(){const i=[];let e=0;const t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function a(f,p,m,S,_,h){let d=i[e];return d===void 0?(d={id:f.id,object:f,geometry:p,material:m,groupOrder:S,renderOrder:f.renderOrder,z:_,group:h},i[e]=d):(d.id=f.id,d.object=f,d.geometry=p,d.material=m,d.groupOrder=S,d.renderOrder=f.renderOrder,d.z=_,d.group=h),e++,d}function o(f,p,m,S,_,h){const d=a(f,p,m,S,_,h);m.transmission>0?n.push(d):m.transparent===!0?r.push(d):t.push(d)}function l(f,p,m,S,_,h){const d=a(f,p,m,S,_,h);m.transmission>0?n.unshift(d):m.transparent===!0?r.unshift(d):t.unshift(d)}function c(f,p){t.length>1&&t.sort(f||p_),n.length>1&&n.sort(p||Io),r.length>1&&r.sort(p||Io)}function u(){for(let f=e,p=i.length;f<p;f++){const m=i[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:o,unshift:l,finish:u,sort:c}}function m_(){let i=new WeakMap;function e(n,r){const s=i.get(n);let a;return s===void 0?(a=new Uo,i.set(n,[a])):r>=s.length?(a=new Uo,s.push(a)):a=s[r],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function __(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new te,color:new ze};break;case"SpotLight":t={position:new te,direction:new te,color:new ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new te,color:new ze,distance:0,decay:0};break;case"HemisphereLight":t={direction:new te,skyColor:new ze,groundColor:new ze};break;case"RectAreaLight":t={color:new ze,position:new te,halfWidth:new te,halfHeight:new te};break}return i[e.id]=t,t}}}function g_(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let v_=0;function S_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function x_(i){const e=new __,t=g_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new te);const r=new te,s=new hn,a=new hn;function o(c){let u=0,f=0,p=0;for(let v=0;v<9;v++)n.probe[v].set(0,0,0);let m=0,S=0,_=0,h=0,d=0,M=0,A=0,E=0,w=0,y=0,b=0;c.sort(S_);for(let v=0,T=c.length;v<T;v++){const L=c[v],G=L.color,F=L.intensity,W=L.distance,j=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)u+=G.r*F,f+=G.g*F,p+=G.b*F;else if(L.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(L.sh.coefficients[H],F);b++}else if(L.isDirectionalLight){const H=e.get(L);if(H.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const Q=L.shadow,k=t.get(L);k.shadowIntensity=Q.intensity,k.shadowBias=Q.bias,k.shadowNormalBias=Q.normalBias,k.shadowRadius=Q.radius,k.shadowMapSize=Q.mapSize,n.directionalShadow[m]=k,n.directionalShadowMap[m]=j,n.directionalShadowMatrix[m]=L.shadow.matrix,M++}n.directional[m]=H,m++}else if(L.isSpotLight){const H=e.get(L);H.position.setFromMatrixPosition(L.matrixWorld),H.color.copy(G).multiplyScalar(F),H.distance=W,H.coneCos=Math.cos(L.angle),H.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),H.decay=L.decay,n.spot[_]=H;const Q=L.shadow;if(L.map&&(n.spotLightMap[w]=L.map,w++,Q.updateMatrices(L),L.castShadow&&y++),n.spotLightMatrix[_]=Q.matrix,L.castShadow){const k=t.get(L);k.shadowIntensity=Q.intensity,k.shadowBias=Q.bias,k.shadowNormalBias=Q.normalBias,k.shadowRadius=Q.radius,k.shadowMapSize=Q.mapSize,n.spotShadow[_]=k,n.spotShadowMap[_]=j,E++}_++}else if(L.isRectAreaLight){const H=e.get(L);H.color.copy(G).multiplyScalar(F),H.halfWidth.set(L.width*.5,0,0),H.halfHeight.set(0,L.height*.5,0),n.rectArea[h]=H,h++}else if(L.isPointLight){const H=e.get(L);if(H.color.copy(L.color).multiplyScalar(L.intensity),H.distance=L.distance,H.decay=L.decay,L.castShadow){const Q=L.shadow,k=t.get(L);k.shadowIntensity=Q.intensity,k.shadowBias=Q.bias,k.shadowNormalBias=Q.normalBias,k.shadowRadius=Q.radius,k.shadowMapSize=Q.mapSize,k.shadowCameraNear=Q.camera.near,k.shadowCameraFar=Q.camera.far,n.pointShadow[S]=k,n.pointShadowMap[S]=j,n.pointShadowMatrix[S]=L.shadow.matrix,A++}n.point[S]=H,S++}else if(L.isHemisphereLight){const H=e.get(L);H.skyColor.copy(L.color).multiplyScalar(F),H.groundColor.copy(L.groundColor).multiplyScalar(F),n.hemi[d]=H,d++}}h>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=se.LTC_FLOAT_1,n.rectAreaLTC2=se.LTC_FLOAT_2):(n.rectAreaLTC1=se.LTC_HALF_1,n.rectAreaLTC2=se.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=p;const P=n.hash;(P.directionalLength!==m||P.pointLength!==S||P.spotLength!==_||P.rectAreaLength!==h||P.hemiLength!==d||P.numDirectionalShadows!==M||P.numPointShadows!==A||P.numSpotShadows!==E||P.numSpotMaps!==w||P.numLightProbes!==b)&&(n.directional.length=m,n.spot.length=_,n.rectArea.length=h,n.point.length=S,n.hemi.length=d,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=A,n.pointShadowMap.length=A,n.spotShadow.length=E,n.spotShadowMap.length=E,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=A,n.spotLightMatrix.length=E+w-y,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=y,n.numLightProbes=b,P.directionalLength=m,P.pointLength=S,P.spotLength=_,P.rectAreaLength=h,P.hemiLength=d,P.numDirectionalShadows=M,P.numPointShadows=A,P.numSpotShadows=E,P.numSpotMaps=w,P.numLightProbes=b,n.version=v_++)}function l(c,u){let f=0,p=0,m=0,S=0,_=0;const h=u.matrixWorldInverse;for(let d=0,M=c.length;d<M;d++){const A=c[d];if(A.isDirectionalLight){const E=n.directional[f];E.direction.setFromMatrixPosition(A.matrixWorld),r.setFromMatrixPosition(A.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(h),f++}else if(A.isSpotLight){const E=n.spot[m];E.position.setFromMatrixPosition(A.matrixWorld),E.position.applyMatrix4(h),E.direction.setFromMatrixPosition(A.matrixWorld),r.setFromMatrixPosition(A.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(h),m++}else if(A.isRectAreaLight){const E=n.rectArea[S];E.position.setFromMatrixPosition(A.matrixWorld),E.position.applyMatrix4(h),a.identity(),s.copy(A.matrixWorld),s.premultiply(h),a.extractRotation(s),E.halfWidth.set(A.width*.5,0,0),E.halfHeight.set(0,A.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),S++}else if(A.isPointLight){const E=n.point[p];E.position.setFromMatrixPosition(A.matrixWorld),E.position.applyMatrix4(h),p++}else if(A.isHemisphereLight){const E=n.hemi[_];E.direction.setFromMatrixPosition(A.matrixWorld),E.direction.transformDirection(h),_++}}}return{setup:o,setupView:l,state:n}}function No(i){const e=new x_(i),t=[],n=[];function r(u){c.camera=u,t.length=0,n.length=0}function s(u){t.push(u)}function a(u){n.push(u)}function o(){e.setup(t)}function l(u){e.setupView(t,u)}const c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:a}}function E_(i){let e=new WeakMap;function t(r,s=0){const a=e.get(r);let o;return a===void 0?(o=new No(i),e.set(r,[o])):s>=a.length?(o=new No(i),a.push(o)):o=a[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const T_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,M_=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function A_(i,e,t){let n=new pl;const r=new dt,s=new dt,a=new Dt,o=new ku({depthPacking:Vu}),l=new zu,c={},u=t.maxTextureSize,f={[Mi]:tn,[tn]:Mi,[ln]:ln},p=new Mn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new dt},radius:{value:4}},vertexShader:T_,fragmentShader:M_}),m=p.clone();m.defines.HORIZONTAL_PASS=1;const S=new ui;S.setAttribute("position",new ni(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Rt(S,p),h=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=xl;let d=this.type;this.render=function(y,b,P){if(h.enabled===!1||h.autoUpdate===!1&&h.needsUpdate===!1||y.length===0)return;const v=i.getRenderTarget(),T=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),G=i.state;G.setBlending(Dn),G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);const F=d!==gn&&this.type===gn,W=d===gn&&this.type!==gn;for(let j=0,H=y.length;j<H;j++){const Q=y[j],k=Q.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;r.copy(k.mapSize);const re=k.getFrameExtents();if(r.multiply(re),s.copy(k.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/re.x),r.x=s.x*re.x,k.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/re.y),r.y=s.y*re.y,k.mapSize.y=s.y)),k.map===null||F===!0||W===!0){const ae=this.type!==gn?{minFilter:ti,magFilter:ti}:{};k.map!==null&&k.map.dispose(),k.map=new oi(r.x,r.y,ae),k.map.texture.name=Q.name+".shadowMap",k.camera.updateProjectionMatrix()}i.setRenderTarget(k.map),i.clear();const V=k.getViewportCount();for(let ae=0;ae<V;ae++){const Ae=k.getViewport(ae);a.set(s.x*Ae.x,s.y*Ae.y,s.x*Ae.z,s.y*Ae.w),G.viewport(a),k.updateMatrices(Q,ae),n=k.getFrustum(),E(b,P,k.camera,Q,this.type)}k.isPointLightShadow!==!0&&this.type===gn&&M(k,P),k.needsUpdate=!1}d=this.type,h.needsUpdate=!1,i.setRenderTarget(v,T,L)};function M(y,b){const P=e.update(_);p.defines.VSM_SAMPLES!==y.blurSamples&&(p.defines.VSM_SAMPLES=y.blurSamples,m.defines.VSM_SAMPLES=y.blurSamples,p.needsUpdate=!0,m.needsUpdate=!0),y.mapPass===null&&(y.mapPass=new oi(r.x,r.y)),p.uniforms.shadow_pass.value=y.map.texture,p.uniforms.resolution.value=y.mapSize,p.uniforms.radius.value=y.radius,i.setRenderTarget(y.mapPass),i.clear(),i.renderBufferDirect(b,null,P,p,_,null),m.uniforms.shadow_pass.value=y.mapPass.texture,m.uniforms.resolution.value=y.mapSize,m.uniforms.radius.value=y.radius,i.setRenderTarget(y.map),i.clear(),i.renderBufferDirect(b,null,P,m,_,null)}function A(y,b,P,v){let T=null;const L=P.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(L!==void 0)T=L;else if(T=P.isPointLight===!0?l:o,i.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0){const G=T.uuid,F=b.uuid;let W=c[G];W===void 0&&(W={},c[G]=W);let j=W[F];j===void 0&&(j=T.clone(),W[F]=j,b.addEventListener("dispose",w)),T=j}if(T.visible=b.visible,T.wireframe=b.wireframe,v===gn?T.side=b.shadowSide!==null?b.shadowSide:b.side:T.side=b.shadowSide!==null?b.shadowSide:f[b.side],T.alphaMap=b.alphaMap,T.alphaTest=b.alphaTest,T.map=b.map,T.clipShadows=b.clipShadows,T.clippingPlanes=b.clippingPlanes,T.clipIntersection=b.clipIntersection,T.displacementMap=b.displacementMap,T.displacementScale=b.displacementScale,T.displacementBias=b.displacementBias,T.wireframeLinewidth=b.wireframeLinewidth,T.linewidth=b.linewidth,P.isPointLight===!0&&T.isMeshDistanceMaterial===!0){const G=i.properties.get(T);G.light=P}return T}function E(y,b,P,v,T){if(y.visible===!1)return;if(y.layers.test(b.layers)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&T===gn)&&(!y.frustumCulled||n.intersectsObject(y))){y.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,y.matrixWorld);const F=e.update(y),W=y.material;if(Array.isArray(W)){const j=F.groups;for(let H=0,Q=j.length;H<Q;H++){const k=j[H],re=W[k.materialIndex];if(re&&re.visible){const V=A(y,re,v,T);y.onBeforeShadow(i,y,b,P,F,V,k),i.renderBufferDirect(P,null,F,V,y,k),y.onAfterShadow(i,y,b,P,F,V,k)}}}else if(W.visible){const j=A(y,W,v,T);y.onBeforeShadow(i,y,b,P,F,j,null),i.renderBufferDirect(P,null,F,j,y,null),y.onAfterShadow(i,y,b,P,F,j,null)}}const G=y.children;for(let F=0,W=G.length;F<W;F++)E(G[F],b,P,v,T)}function w(y){y.target.removeEventListener("dispose",w);for(const P in c){const v=c[P],T=y.target.uuid;T in v&&(v[T].dispose(),delete v[T])}}}const R_={[As]:Ms,[Ts]:Ss,[Es]:vs,[vr]:xs,[Ms]:As,[Ss]:Ts,[vs]:Es,[xs]:vr};function y_(i,e){function t(){let D=!1;const ue=new Dt;let z=null;const q=new Dt(0,0,0,0);return{setMask:function(de){z!==de&&!D&&(i.colorMask(de,de,de,de),z=de)},setLocked:function(de){D=de},setClear:function(de,fe,Le,lt,Mt){Mt===!0&&(de*=lt,fe*=lt,Le*=lt),ue.set(de,fe,Le,lt),q.equals(ue)===!1&&(i.clearColor(de,fe,Le,lt),q.copy(ue))},reset:function(){D=!1,z=null,q.set(-1,0,0,0)}}}function n(){let D=!1,ue=!1,z=null,q=null,de=null;return{setReversed:function(fe){if(ue!==fe){const Le=e.get("EXT_clip_control");fe?Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.ZERO_TO_ONE_EXT):Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.NEGATIVE_ONE_TO_ONE_EXT),ue=fe;const lt=de;de=null,this.setClear(lt)}},getReversed:function(){return ue},setTest:function(fe){fe?le(i.DEPTH_TEST):Re(i.DEPTH_TEST)},setMask:function(fe){z!==fe&&!D&&(i.depthMask(fe),z=fe)},setFunc:function(fe){if(ue&&(fe=R_[fe]),q!==fe){switch(fe){case As:i.depthFunc(i.NEVER);break;case Ms:i.depthFunc(i.ALWAYS);break;case Ts:i.depthFunc(i.LESS);break;case vr:i.depthFunc(i.LEQUAL);break;case Es:i.depthFunc(i.EQUAL);break;case xs:i.depthFunc(i.GEQUAL);break;case Ss:i.depthFunc(i.GREATER);break;case vs:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}q=fe}},setLocked:function(fe){D=fe},setClear:function(fe){de!==fe&&(ue&&(fe=1-fe),i.clearDepth(fe),de=fe)},reset:function(){D=!1,z=null,q=null,de=null,ue=!1}}}function r(){let D=!1,ue=null,z=null,q=null,de=null,fe=null,Le=null,lt=null,Mt=null;return{setTest:function(je){D||(je?le(i.STENCIL_TEST):Re(i.STENCIL_TEST))},setMask:function(je){ue!==je&&!D&&(i.stencilMask(je),ue=je)},setFunc:function(je,nn,_n){(z!==je||q!==nn||de!==_n)&&(i.stencilFunc(je,nn,_n),z=je,q=nn,de=_n)},setOp:function(je,nn,_n){(fe!==je||Le!==nn||lt!==_n)&&(i.stencilOp(je,nn,_n),fe=je,Le=nn,lt=_n)},setLocked:function(je){D=je},setClear:function(je){Mt!==je&&(i.clearStencil(je),Mt=je)},reset:function(){D=!1,ue=null,z=null,q=null,de=null,fe=null,Le=null,lt=null,Mt=null}}}const s=new t,a=new n,o=new r,l=new WeakMap,c=new WeakMap;let u={},f={},p=new WeakMap,m=[],S=null,_=!1,h=null,d=null,M=null,A=null,E=null,w=null,y=null,b=new ze(0,0,0),P=0,v=!1,T=null,L=null,G=null,F=null,W=null;const j=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let H=!1,Q=0;const k=i.getParameter(i.VERSION);k.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(k)[1]),H=Q>=1):k.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),H=Q>=2);let re=null,V={};const ae=i.getParameter(i.SCISSOR_BOX),Ae=i.getParameter(i.VIEWPORT),Qe=new Dt().fromArray(ae),X=new Dt().fromArray(Ae);function ie(D,ue,z,q){const de=new Uint8Array(4),fe=i.createTexture();i.bindTexture(D,fe),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Le=0;Le<z;Le++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(ue,0,i.RGBA,1,1,q,0,i.RGBA,i.UNSIGNED_BYTE,de):i.texImage2D(ue+Le,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,de);return fe}const ve={};ve[i.TEXTURE_2D]=ie(i.TEXTURE_2D,i.TEXTURE_2D,1),ve[i.TEXTURE_CUBE_MAP]=ie(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ve[i.TEXTURE_2D_ARRAY]=ie(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ve[i.TEXTURE_3D]=ie(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),le(i.DEPTH_TEST),a.setFunc(vr),Ge(!1),Fe(eo),le(i.CULL_FACE),C(Dn);function le(D){u[D]!==!0&&(i.enable(D),u[D]=!0)}function Re(D){u[D]!==!1&&(i.disable(D),u[D]=!1)}function Ke(D,ue){return f[D]!==ue?(i.bindFramebuffer(D,ue),f[D]=ue,D===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=ue),D===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=ue),!0):!1}function be(D,ue){let z=m,q=!1;if(D){z=p.get(ue),z===void 0&&(z=[],p.set(ue,z));const de=D.textures;if(z.length!==de.length||z[0]!==i.COLOR_ATTACHMENT0){for(let fe=0,Le=de.length;fe<Le;fe++)z[fe]=i.COLOR_ATTACHMENT0+fe;z.length=de.length,q=!0}}else z[0]!==i.BACK&&(z[0]=i.BACK,q=!0);q&&i.drawBuffers(z)}function ht(D){return S!==D?(i.useProgram(D),S=D,!0):!1}const rt={[Ui]:i.FUNC_ADD,[gu]:i.FUNC_SUBTRACT,[_u]:i.FUNC_REVERSE_SUBTRACT};rt[Af]=i.MIN,rt[Rf]=i.MAX;const Oe={[Du]:i.ZERO,[Lu]:i.ONE,[Pu]:i.SRC_COLOR,[Cu]:i.SRC_ALPHA,[wu]:i.SRC_ALPHA_SATURATE,[bu]:i.DST_COLOR,[yu]:i.DST_ALPHA,[Ru]:i.ONE_MINUS_SRC_COLOR,[Au]:i.ONE_MINUS_SRC_ALPHA,[Mu]:i.ONE_MINUS_DST_COLOR,[Tu]:i.ONE_MINUS_DST_ALPHA,[Eu]:i.CONSTANT_COLOR,[xu]:i.ONE_MINUS_CONSTANT_COLOR,[Su]:i.CONSTANT_ALPHA,[vu]:i.ONE_MINUS_CONSTANT_ALPHA};function C(D,ue,z,q,de,fe,Le,lt,Mt,je){if(D===Dn){_===!0&&(Re(i.BLEND),_=!1);return}if(_===!1&&(le(i.BLEND),_=!0),D!==nf){if(D!==h||je!==v){if((d!==Ui||E!==Ui)&&(i.blendEquation(i.FUNC_ADD),d=Ui,E=Ui),je)switch(D){case dr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case io:i.blendFunc(i.ONE,i.ONE);break;case no:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case to:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case dr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case io:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case no:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case to:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}M=null,A=null,w=null,y=null,b.set(0,0,0),P=0,h=D,v=je}return}de=de||ue,fe=fe||z,Le=Le||q,(ue!==d||de!==E)&&(i.blendEquationSeparate(rt[ue],rt[de]),d=ue,E=de),(z!==M||q!==A||fe!==w||Le!==y)&&(i.blendFuncSeparate(Oe[z],Oe[q],Oe[fe],Oe[Le]),M=z,A=q,w=fe,y=Le),(lt.equals(b)===!1||Mt!==P)&&(i.blendColor(lt.r,lt.g,lt.b,Mt),b.copy(lt),P=Mt),h=D,v=!1}function qt(D,ue){D.side===ln?Re(i.CULL_FACE):le(i.CULL_FACE);let z=D.side===tn;ue&&(z=!z),Ge(z),D.blending===dr&&D.transparent===!1?C(Dn):C(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),s.setMask(D.colorWrite);const q=D.stencilWrite;o.setTest(q),q&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),Je(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?le(i.SAMPLE_ALPHA_TO_COVERAGE):Re(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ge(D){T!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),T=D)}function Fe(D){D!==ef?(le(i.CULL_FACE),D!==L&&(D===eo?i.cullFace(i.BACK):D===tf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Re(i.CULL_FACE),L=D}function Ee(D){D!==G&&(H&&i.lineWidth(D),G=D)}function Je(D,ue,z){D?(le(i.POLYGON_OFFSET_FILL),(F!==ue||W!==z)&&(i.polygonOffset(ue,z),F=ue,W=z)):Re(i.POLYGON_OFFSET_FILL)}function xe(D){D?le(i.SCISSOR_TEST):Re(i.SCISSOR_TEST)}function R(D){D===void 0&&(D=i.TEXTURE0+j-1),re!==D&&(i.activeTexture(D),re=D)}function g(D,ue,z){z===void 0&&(re===null?z=i.TEXTURE0+j-1:z=re);let q=V[z];q===void 0&&(q={type:void 0,texture:void 0},V[z]=q),(q.type!==D||q.texture!==ue)&&(re!==z&&(i.activeTexture(z),re=z),i.bindTexture(D,ue||ve[D]),q.type=D,q.texture=ue)}function N(){const D=V[re];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function Y(){try{i.compressedTexImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Z(){try{i.compressedTexImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function K(){try{i.texSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Se(){try{i.texSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ce(){try{i.compressedTexSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function pe(){try{i.compressedTexSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ke(){try{i.texStorage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ne(){try{i.texStorage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function me(){try{i.texImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ye(){try{i.texImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ce(D){Qe.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),Qe.copy(D))}function _e(D){X.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),X.copy(D))}function Be(D,ue){let z=c.get(ue);z===void 0&&(z=new WeakMap,c.set(ue,z));let q=z.get(D);q===void 0&&(q=i.getUniformBlockIndex(ue,D.name),z.set(D,q))}function De(D,ue){const q=c.get(ue).get(D);l.get(ue)!==q&&(i.uniformBlockBinding(ue,q,D.__bindingPointIndex),l.set(ue,q))}function Ze(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},re=null,V={},f={},p=new WeakMap,m=[],S=null,_=!1,h=null,d=null,M=null,A=null,E=null,w=null,y=null,b=new ze(0,0,0),P=0,v=!1,T=null,L=null,G=null,F=null,W=null,Qe.set(0,0,i.canvas.width,i.canvas.height),X.set(0,0,i.canvas.width,i.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:le,disable:Re,bindFramebuffer:Ke,drawBuffers:be,useProgram:ht,setBlending:C,setMaterial:qt,setFlipSided:Ge,setCullFace:Fe,setLineWidth:Ee,setPolygonOffset:Je,setScissorTest:xe,activeTexture:R,bindTexture:g,unbindTexture:N,compressedTexImage2D:Y,compressedTexImage3D:Z,texImage2D:me,texImage3D:ye,updateUBOMapping:Be,uniformBlockBinding:De,texStorage2D:ke,texStorage3D:ne,texSubImage2D:K,texSubImage3D:Se,compressedTexSubImage2D:ce,compressedTexSubImage3D:pe,scissor:Ce,viewport:_e,reset:Ze}}function b_(i,e,t,n,r,s,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new dt,u=new WeakMap;let f;const p=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function S(R,g){return m?new OffscreenCanvas(R,g):xf("canvas")}function _(R,g,N){let Y=1;const Z=xe(R);if((Z.width>N||Z.height>N)&&(Y=N/Math.max(Z.width,Z.height)),Y<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const K=Math.floor(Y*Z.width),Se=Math.floor(Y*Z.height);f===void 0&&(f=S(K,Se));const ce=g?S(K,Se):f;return ce.width=K,ce.height=Se,ce.getContext("2d").drawImage(R,0,0,K,Se),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+K+"x"+Se+")."),ce}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),R;return R}function h(R){return R.generateMipmaps}function d(R){i.generateMipmap(R)}function M(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function A(R,g,N,Y,Z=!1){if(R!==null){if(i[R]!==void 0)return i[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let K=g;if(g===i.RED&&(N===i.FLOAT&&(K=i.R32F),N===i.HALF_FLOAT&&(K=i.R16F),N===i.UNSIGNED_BYTE&&(K=i.R8)),g===i.RED_INTEGER&&(N===i.UNSIGNED_BYTE&&(K=i.R8UI),N===i.UNSIGNED_SHORT&&(K=i.R16UI),N===i.UNSIGNED_INT&&(K=i.R32UI),N===i.BYTE&&(K=i.R8I),N===i.SHORT&&(K=i.R16I),N===i.INT&&(K=i.R32I)),g===i.RG&&(N===i.FLOAT&&(K=i.RG32F),N===i.HALF_FLOAT&&(K=i.RG16F),N===i.UNSIGNED_BYTE&&(K=i.RG8)),g===i.RG_INTEGER&&(N===i.UNSIGNED_BYTE&&(K=i.RG8UI),N===i.UNSIGNED_SHORT&&(K=i.RG16UI),N===i.UNSIGNED_INT&&(K=i.RG32UI),N===i.BYTE&&(K=i.RG8I),N===i.SHORT&&(K=i.RG16I),N===i.INT&&(K=i.RG32I)),g===i.RGB_INTEGER&&(N===i.UNSIGNED_BYTE&&(K=i.RGB8UI),N===i.UNSIGNED_SHORT&&(K=i.RGB16UI),N===i.UNSIGNED_INT&&(K=i.RGB32UI),N===i.BYTE&&(K=i.RGB8I),N===i.SHORT&&(K=i.RGB16I),N===i.INT&&(K=i.RGB32I)),g===i.RGBA_INTEGER&&(N===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),N===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),N===i.UNSIGNED_INT&&(K=i.RGBA32UI),N===i.BYTE&&(K=i.RGBA8I),N===i.SHORT&&(K=i.RGBA16I),N===i.INT&&(K=i.RGBA32I)),g===i.RGB&&N===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),g===i.RGBA){const Se=Z?Ll:ut.getTransfer(Y);N===i.FLOAT&&(K=i.RGBA32F),N===i.HALF_FLOAT&&(K=i.RGBA16F),N===i.UNSIGNED_BYTE&&(K=Se===et?i.SRGB8_ALPHA8:i.RGBA8),N===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),N===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function E(R,g){let N;return R?g===null||g===Yi||g===Ki?N=i.DEPTH24_STENCIL8:g===Zn?N=i.DEPTH32F_STENCIL8:g===Sr&&(N=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):g===null||g===Yi||g===Ki?N=i.DEPTH_COMPONENT24:g===Zn?N=i.DEPTH_COMPONENT32F:g===Sr&&(N=i.DEPTH_COMPONENT16),N}function w(R,g){return h(R)===!0||R.isFramebufferTexture&&R.minFilter!==ti&&R.minFilter!==Tn?Math.log2(Math.max(g.width,g.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?g.mipmaps.length:1}function y(R){const g=R.target;g.removeEventListener("dispose",y),P(g),g.isVideoTexture&&u.delete(g)}function b(R){const g=R.target;g.removeEventListener("dispose",b),T(g)}function P(R){const g=n.get(R);if(g.__webglInit===void 0)return;const N=R.source,Y=p.get(N);if(Y){const Z=Y[g.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&v(R),Object.keys(Y).length===0&&p.delete(N)}n.remove(R)}function v(R){const g=n.get(R);i.deleteTexture(g.__webglTexture);const N=R.source,Y=p.get(N);delete Y[g.__cacheKey],a.memory.textures--}function T(R){const g=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(g.__webglFramebuffer[Y]))for(let Z=0;Z<g.__webglFramebuffer[Y].length;Z++)i.deleteFramebuffer(g.__webglFramebuffer[Y][Z]);else i.deleteFramebuffer(g.__webglFramebuffer[Y]);g.__webglDepthbuffer&&i.deleteRenderbuffer(g.__webglDepthbuffer[Y])}else{if(Array.isArray(g.__webglFramebuffer))for(let Y=0;Y<g.__webglFramebuffer.length;Y++)i.deleteFramebuffer(g.__webglFramebuffer[Y]);else i.deleteFramebuffer(g.__webglFramebuffer);if(g.__webglDepthbuffer&&i.deleteRenderbuffer(g.__webglDepthbuffer),g.__webglMultisampledFramebuffer&&i.deleteFramebuffer(g.__webglMultisampledFramebuffer),g.__webglColorRenderbuffer)for(let Y=0;Y<g.__webglColorRenderbuffer.length;Y++)g.__webglColorRenderbuffer[Y]&&i.deleteRenderbuffer(g.__webglColorRenderbuffer[Y]);g.__webglDepthRenderbuffer&&i.deleteRenderbuffer(g.__webglDepthRenderbuffer)}const N=R.textures;for(let Y=0,Z=N.length;Y<Z;Y++){const K=n.get(N[Y]);K.__webglTexture&&(i.deleteTexture(K.__webglTexture),a.memory.textures--),n.remove(N[Y])}n.remove(R)}let L=0;function G(){L=0}function F(){const R=L;return R>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+r.maxTextures),L+=1,R}function W(R){const g=[];return g.push(R.wrapS),g.push(R.wrapT),g.push(R.wrapR||0),g.push(R.magFilter),g.push(R.minFilter),g.push(R.anisotropy),g.push(R.internalFormat),g.push(R.format),g.push(R.type),g.push(R.generateMipmaps),g.push(R.premultiplyAlpha),g.push(R.flipY),g.push(R.unpackAlignment),g.push(R.colorSpace),g.join()}function j(R,g){const N=n.get(R);if(R.isVideoTexture&&Ee(R),R.isRenderTargetTexture===!1&&R.version>0&&N.__version!==R.version){const Y=R.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(N,R,g);return}}t.bindTexture(i.TEXTURE_2D,N.__webglTexture,i.TEXTURE0+g)}function H(R,g){const N=n.get(R);if(R.version>0&&N.__version!==R.version){X(N,R,g);return}t.bindTexture(i.TEXTURE_2D_ARRAY,N.__webglTexture,i.TEXTURE0+g)}function Q(R,g){const N=n.get(R);if(R.version>0&&N.__version!==R.version){X(N,R,g);return}t.bindTexture(i.TEXTURE_3D,N.__webglTexture,i.TEXTURE0+g)}function k(R,g){const N=n.get(R);if(R.version>0&&N.__version!==R.version){ie(N,R,g);return}t.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+g)}const re={[On]:i.REPEAT,[gl]:i.CLAMP_TO_EDGE,[_l]:i.MIRRORED_REPEAT},V={[ti]:i.NEAREST,[vl]:i.NEAREST_MIPMAP_NEAREST,[Fi]:i.NEAREST_MIPMAP_LINEAR,[Tn]:i.LINEAR,[fr]:i.LINEAR_MIPMAP_NEAREST,[$n]:i.LINEAR_MIPMAP_LINEAR},ae={[Hu]:i.NEVER,[Bu]:i.ALWAYS,[Fu]:i.LESS,[Sl]:i.LEQUAL,[Ou]:i.EQUAL,[Nu]:i.GEQUAL,[Uu]:i.GREATER,[Iu]:i.NOTEQUAL};function Ae(R,g){if(g.type===Zn&&e.has("OES_texture_float_linear")===!1&&(g.magFilter===Tn||g.magFilter===fr||g.magFilter===Fi||g.magFilter===$n||g.minFilter===Tn||g.minFilter===fr||g.minFilter===Fi||g.minFilter===$n)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,re[g.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,re[g.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,re[g.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,V[g.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,V[g.minFilter]),g.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,ae[g.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(g.magFilter===ti||g.minFilter!==Fi&&g.minFilter!==$n||g.type===Zn&&e.has("OES_texture_float_linear")===!1)return;if(g.anisotropy>1||n.get(g).__currentAnisotropy){const N=e.get("EXT_texture_filter_anisotropic");i.texParameterf(R,N.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(g.anisotropy,r.getMaxAnisotropy())),n.get(g).__currentAnisotropy=g.anisotropy}}}function Qe(R,g){let N=!1;R.__webglInit===void 0&&(R.__webglInit=!0,g.addEventListener("dispose",y));const Y=g.source;let Z=p.get(Y);Z===void 0&&(Z={},p.set(Y,Z));const K=W(g);if(K!==R.__cacheKey){Z[K]===void 0&&(Z[K]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,N=!0),Z[K].usedTimes++;const Se=Z[R.__cacheKey];Se!==void 0&&(Z[R.__cacheKey].usedTimes--,Se.usedTimes===0&&v(g)),R.__cacheKey=K,R.__webglTexture=Z[K].texture}return N}function X(R,g,N){let Y=i.TEXTURE_2D;(g.isDataArrayTexture||g.isCompressedArrayTexture)&&(Y=i.TEXTURE_2D_ARRAY),g.isData3DTexture&&(Y=i.TEXTURE_3D);const Z=Qe(R,g),K=g.source;t.bindTexture(Y,R.__webglTexture,i.TEXTURE0+N);const Se=n.get(K);if(K.version!==Se.__version||Z===!0){t.activeTexture(i.TEXTURE0+N);const ce=ut.getPrimaries(ut.workingColorSpace),pe=g.colorSpace===mi?null:ut.getPrimaries(g.colorSpace),ke=g.colorSpace===mi||ce===pe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,g.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,g.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ke);let ne=_(g.image,!1,r.maxTextureSize);ne=Je(g,ne);const me=s.convert(g.format,g.colorSpace),ye=s.convert(g.type);let Ce=A(g.internalFormat,me,ye,g.colorSpace,g.isVideoTexture);Ae(Y,g);let _e;const Be=g.mipmaps,De=g.isVideoTexture!==!0,Ze=Se.__version===void 0||Z===!0,D=K.dataReady,ue=w(g,ne);if(g.isDepthTexture)Ce=E(g.format===gr,g.type),Ze&&(De?t.texStorage2D(i.TEXTURE_2D,1,Ce,ne.width,ne.height):t.texImage2D(i.TEXTURE_2D,0,Ce,ne.width,ne.height,0,me,ye,null));else if(g.isDataTexture)if(Be.length>0){De&&Ze&&t.texStorage2D(i.TEXTURE_2D,ue,Ce,Be[0].width,Be[0].height);for(let z=0,q=Be.length;z<q;z++)_e=Be[z],De?D&&t.texSubImage2D(i.TEXTURE_2D,z,0,0,_e.width,_e.height,me,ye,_e.data):t.texImage2D(i.TEXTURE_2D,z,Ce,_e.width,_e.height,0,me,ye,_e.data);g.generateMipmaps=!1}else De?(Ze&&t.texStorage2D(i.TEXTURE_2D,ue,Ce,ne.width,ne.height),D&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ne.width,ne.height,me,ye,ne.data)):t.texImage2D(i.TEXTURE_2D,0,Ce,ne.width,ne.height,0,me,ye,ne.data);else if(g.isCompressedTexture)if(g.isCompressedArrayTexture){De&&Ze&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ue,Ce,Be[0].width,Be[0].height,ne.depth);for(let z=0,q=Be.length;z<q;z++)if(_e=Be[z],g.format!==En)if(me!==null)if(De){if(D)if(g.layerUpdates.size>0){const de=so(_e.width,_e.height,g.format,g.type);for(const fe of g.layerUpdates){const Le=_e.data.subarray(fe*de/_e.data.BYTES_PER_ELEMENT,(fe+1)*de/_e.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,z,0,0,fe,_e.width,_e.height,1,me,Le)}g.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,z,0,0,0,_e.width,_e.height,ne.depth,me,_e.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,z,Ce,_e.width,_e.height,ne.depth,0,_e.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else De?D&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,z,0,0,0,_e.width,_e.height,ne.depth,me,ye,_e.data):t.texImage3D(i.TEXTURE_2D_ARRAY,z,Ce,_e.width,_e.height,ne.depth,0,me,ye,_e.data)}else{De&&Ze&&t.texStorage2D(i.TEXTURE_2D,ue,Ce,Be[0].width,Be[0].height);for(let z=0,q=Be.length;z<q;z++)_e=Be[z],g.format!==En?me!==null?De?D&&t.compressedTexSubImage2D(i.TEXTURE_2D,z,0,0,_e.width,_e.height,me,_e.data):t.compressedTexImage2D(i.TEXTURE_2D,z,Ce,_e.width,_e.height,0,_e.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):De?D&&t.texSubImage2D(i.TEXTURE_2D,z,0,0,_e.width,_e.height,me,ye,_e.data):t.texImage2D(i.TEXTURE_2D,z,Ce,_e.width,_e.height,0,me,ye,_e.data)}else if(g.isDataArrayTexture)if(De){if(Ze&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ue,Ce,ne.width,ne.height,ne.depth),D)if(g.layerUpdates.size>0){const z=so(ne.width,ne.height,g.format,g.type);for(const q of g.layerUpdates){const de=ne.data.subarray(q*z/ne.data.BYTES_PER_ELEMENT,(q+1)*z/ne.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,q,ne.width,ne.height,1,me,ye,de)}g.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ne.width,ne.height,ne.depth,me,ye,ne.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ce,ne.width,ne.height,ne.depth,0,me,ye,ne.data);else if(g.isData3DTexture)De?(Ze&&t.texStorage3D(i.TEXTURE_3D,ue,Ce,ne.width,ne.height,ne.depth),D&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ne.width,ne.height,ne.depth,me,ye,ne.data)):t.texImage3D(i.TEXTURE_3D,0,Ce,ne.width,ne.height,ne.depth,0,me,ye,ne.data);else if(g.isFramebufferTexture){if(Ze)if(De)t.texStorage2D(i.TEXTURE_2D,ue,Ce,ne.width,ne.height);else{let z=ne.width,q=ne.height;for(let de=0;de<ue;de++)t.texImage2D(i.TEXTURE_2D,de,Ce,z,q,0,me,ye,null),z>>=1,q>>=1}}else if(Be.length>0){if(De&&Ze){const z=xe(Be[0]);t.texStorage2D(i.TEXTURE_2D,ue,Ce,z.width,z.height)}for(let z=0,q=Be.length;z<q;z++)_e=Be[z],De?D&&t.texSubImage2D(i.TEXTURE_2D,z,0,0,me,ye,_e):t.texImage2D(i.TEXTURE_2D,z,Ce,me,ye,_e);g.generateMipmaps=!1}else if(De){if(Ze){const z=xe(ne);t.texStorage2D(i.TEXTURE_2D,ue,Ce,z.width,z.height)}D&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,me,ye,ne)}else t.texImage2D(i.TEXTURE_2D,0,Ce,me,ye,ne);h(g)&&d(Y),Se.__version=K.version,g.onUpdate&&g.onUpdate(g)}R.__version=g.version}function ie(R,g,N){if(g.image.length!==6)return;const Y=Qe(R,g),Z=g.source;t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+N);const K=n.get(Z);if(Z.version!==K.__version||Y===!0){t.activeTexture(i.TEXTURE0+N);const Se=ut.getPrimaries(ut.workingColorSpace),ce=g.colorSpace===mi?null:ut.getPrimaries(g.colorSpace),pe=g.colorSpace===mi||Se===ce?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,g.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,g.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,pe);const ke=g.isCompressedTexture||g.image[0].isCompressedTexture,ne=g.image[0]&&g.image[0].isDataTexture,me=[];for(let q=0;q<6;q++)!ke&&!ne?me[q]=_(g.image[q],!0,r.maxCubemapSize):me[q]=ne?g.image[q].image:g.image[q],me[q]=Je(g,me[q]);const ye=me[0],Ce=s.convert(g.format,g.colorSpace),_e=s.convert(g.type),Be=A(g.internalFormat,Ce,_e,g.colorSpace),De=g.isVideoTexture!==!0,Ze=K.__version===void 0||Y===!0,D=Z.dataReady;let ue=w(g,ye);Ae(i.TEXTURE_CUBE_MAP,g);let z;if(ke){De&&Ze&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ue,Be,ye.width,ye.height);for(let q=0;q<6;q++){z=me[q].mipmaps;for(let de=0;de<z.length;de++){const fe=z[de];g.format!==En?Ce!==null?De?D&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,de,0,0,fe.width,fe.height,Ce,fe.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,de,Be,fe.width,fe.height,0,fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):De?D&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,de,0,0,fe.width,fe.height,Ce,_e,fe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,de,Be,fe.width,fe.height,0,Ce,_e,fe.data)}}}else{if(z=g.mipmaps,De&&Ze){z.length>0&&ue++;const q=xe(me[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ue,Be,q.width,q.height)}for(let q=0;q<6;q++)if(ne){De?D&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,0,0,0,me[q].width,me[q].height,Ce,_e,me[q].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,0,Be,me[q].width,me[q].height,0,Ce,_e,me[q].data);for(let de=0;de<z.length;de++){const Le=z[de].image[q].image;De?D&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,de+1,0,0,Le.width,Le.height,Ce,_e,Le.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,de+1,Be,Le.width,Le.height,0,Ce,_e,Le.data)}}else{De?D&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,0,0,0,Ce,_e,me[q]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,0,Be,Ce,_e,me[q]);for(let de=0;de<z.length;de++){const fe=z[de];De?D&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,de+1,0,0,Ce,_e,fe.image[q]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,de+1,Be,Ce,_e,fe.image[q])}}}h(g)&&d(i.TEXTURE_CUBE_MAP),K.__version=Z.version,g.onUpdate&&g.onUpdate(g)}R.__version=g.version}function ve(R,g,N,Y,Z,K){const Se=s.convert(N.format,N.colorSpace),ce=s.convert(N.type),pe=A(N.internalFormat,Se,ce,N.colorSpace),ke=n.get(g),ne=n.get(N);if(ne.__renderTarget=g,!ke.__hasExternalTextures){const me=Math.max(1,g.width>>K),ye=Math.max(1,g.height>>K);Z===i.TEXTURE_3D||Z===i.TEXTURE_2D_ARRAY?t.texImage3D(Z,K,pe,me,ye,g.depth,0,Se,ce,null):t.texImage2D(Z,K,pe,me,ye,0,Se,ce,null)}t.bindFramebuffer(i.FRAMEBUFFER,R),Fe(g)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Y,Z,ne.__webglTexture,0,Ge(g)):(Z===i.TEXTURE_2D||Z>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Y,Z,ne.__webglTexture,K),t.bindFramebuffer(i.FRAMEBUFFER,null)}function le(R,g,N){if(i.bindRenderbuffer(i.RENDERBUFFER,R),g.depthBuffer){const Y=g.depthTexture,Z=Y&&Y.isDepthTexture?Y.type:null,K=E(g.stencilBuffer,Z),Se=g.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ce=Ge(g);Fe(g)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ce,K,g.width,g.height):N?i.renderbufferStorageMultisample(i.RENDERBUFFER,ce,K,g.width,g.height):i.renderbufferStorage(i.RENDERBUFFER,K,g.width,g.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Se,i.RENDERBUFFER,R)}else{const Y=g.textures;for(let Z=0;Z<Y.length;Z++){const K=Y[Z],Se=s.convert(K.format,K.colorSpace),ce=s.convert(K.type),pe=A(K.internalFormat,Se,ce,K.colorSpace),ke=Ge(g);N&&Fe(g)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ke,pe,g.width,g.height):Fe(g)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ke,pe,g.width,g.height):i.renderbufferStorage(i.RENDERBUFFER,pe,g.width,g.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Re(R,g){if(g&&g.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,R),!(g.depthTexture&&g.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Y=n.get(g.depthTexture);Y.__renderTarget=g,(!Y.__webglTexture||g.depthTexture.image.width!==g.width||g.depthTexture.image.height!==g.height)&&(g.depthTexture.image.width=g.width,g.depthTexture.image.height=g.height,g.depthTexture.needsUpdate=!0),j(g.depthTexture,0);const Z=Y.__webglTexture,K=Ge(g);if(g.depthTexture.format===js)Fe(g)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Z,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Z,0);else if(g.depthTexture.format===gr)Fe(g)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Z,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Z,0);else throw new Error("Unknown depthTexture format")}function Ke(R){const g=n.get(R),N=R.isWebGLCubeRenderTarget===!0;if(g.__boundDepthTexture!==R.depthTexture){const Y=R.depthTexture;if(g.__depthDisposeCallback&&g.__depthDisposeCallback(),Y){const Z=()=>{delete g.__boundDepthTexture,delete g.__depthDisposeCallback,Y.removeEventListener("dispose",Z)};Y.addEventListener("dispose",Z),g.__depthDisposeCallback=Z}g.__boundDepthTexture=Y}if(R.depthTexture&&!g.__autoAllocateDepthBuffer){if(N)throw new Error("target.depthTexture not supported in Cube render targets");Re(g.__webglFramebuffer,R)}else if(N){g.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(t.bindFramebuffer(i.FRAMEBUFFER,g.__webglFramebuffer[Y]),g.__webglDepthbuffer[Y]===void 0)g.__webglDepthbuffer[Y]=i.createRenderbuffer(),le(g.__webglDepthbuffer[Y],R,!1);else{const Z=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=g.__webglDepthbuffer[Y];i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,Z,i.RENDERBUFFER,K)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,g.__webglFramebuffer),g.__webglDepthbuffer===void 0)g.__webglDepthbuffer=i.createRenderbuffer(),le(g.__webglDepthbuffer,R,!1);else{const Y=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=g.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Z),i.framebufferRenderbuffer(i.FRAMEBUFFER,Y,i.RENDERBUFFER,Z)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function be(R,g,N){const Y=n.get(R);g!==void 0&&ve(Y.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),N!==void 0&&Ke(R)}function ht(R){const g=R.texture,N=n.get(R),Y=n.get(g);R.addEventListener("dispose",b);const Z=R.textures,K=R.isWebGLCubeRenderTarget===!0,Se=Z.length>1;if(Se||(Y.__webglTexture===void 0&&(Y.__webglTexture=i.createTexture()),Y.__version=g.version,a.memory.textures++),K){N.__webglFramebuffer=[];for(let ce=0;ce<6;ce++)if(g.mipmaps&&g.mipmaps.length>0){N.__webglFramebuffer[ce]=[];for(let pe=0;pe<g.mipmaps.length;pe++)N.__webglFramebuffer[ce][pe]=i.createFramebuffer()}else N.__webglFramebuffer[ce]=i.createFramebuffer()}else{if(g.mipmaps&&g.mipmaps.length>0){N.__webglFramebuffer=[];for(let ce=0;ce<g.mipmaps.length;ce++)N.__webglFramebuffer[ce]=i.createFramebuffer()}else N.__webglFramebuffer=i.createFramebuffer();if(Se)for(let ce=0,pe=Z.length;ce<pe;ce++){const ke=n.get(Z[ce]);ke.__webglTexture===void 0&&(ke.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&Fe(R)===!1){N.__webglMultisampledFramebuffer=i.createFramebuffer(),N.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,N.__webglMultisampledFramebuffer);for(let ce=0;ce<Z.length;ce++){const pe=Z[ce];N.__webglColorRenderbuffer[ce]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,N.__webglColorRenderbuffer[ce]);const ke=s.convert(pe.format,pe.colorSpace),ne=s.convert(pe.type),me=A(pe.internalFormat,ke,ne,pe.colorSpace,R.isXRRenderTarget===!0),ye=Ge(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,ye,me,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.RENDERBUFFER,N.__webglColorRenderbuffer[ce])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(N.__webglDepthRenderbuffer=i.createRenderbuffer(),le(N.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(K){t.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture),Ae(i.TEXTURE_CUBE_MAP,g);for(let ce=0;ce<6;ce++)if(g.mipmaps&&g.mipmaps.length>0)for(let pe=0;pe<g.mipmaps.length;pe++)ve(N.__webglFramebuffer[ce][pe],R,g,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,pe);else ve(N.__webglFramebuffer[ce],R,g,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0);h(g)&&d(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Se){for(let ce=0,pe=Z.length;ce<pe;ce++){const ke=Z[ce],ne=n.get(ke);t.bindTexture(i.TEXTURE_2D,ne.__webglTexture),Ae(i.TEXTURE_2D,ke),ve(N.__webglFramebuffer,R,ke,i.COLOR_ATTACHMENT0+ce,i.TEXTURE_2D,0),h(ke)&&d(i.TEXTURE_2D)}t.unbindTexture()}else{let ce=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ce=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ce,Y.__webglTexture),Ae(ce,g),g.mipmaps&&g.mipmaps.length>0)for(let pe=0;pe<g.mipmaps.length;pe++)ve(N.__webglFramebuffer[pe],R,g,i.COLOR_ATTACHMENT0,ce,pe);else ve(N.__webglFramebuffer,R,g,i.COLOR_ATTACHMENT0,ce,0);h(g)&&d(ce),t.unbindTexture()}R.depthBuffer&&Ke(R)}function rt(R){const g=R.textures;for(let N=0,Y=g.length;N<Y;N++){const Z=g[N];if(h(Z)){const K=M(R),Se=n.get(Z).__webglTexture;t.bindTexture(K,Se),d(K),t.unbindTexture()}}}const Oe=[],C=[];function qt(R){if(R.samples>0){if(Fe(R)===!1){const g=R.textures,N=R.width,Y=R.height;let Z=i.COLOR_BUFFER_BIT;const K=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Se=n.get(R),ce=g.length>1;if(ce)for(let pe=0;pe<g.length;pe++)t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Se.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Se.__webglFramebuffer);for(let pe=0;pe<g.length;pe++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(Z|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(Z|=i.STENCIL_BUFFER_BIT)),ce){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Se.__webglColorRenderbuffer[pe]);const ke=n.get(g[pe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ke,0)}i.blitFramebuffer(0,0,N,Y,0,0,N,Y,Z,i.NEAREST),l===!0&&(Oe.length=0,C.length=0,Oe.push(i.COLOR_ATTACHMENT0+pe),R.depthBuffer&&R.resolveDepthBuffer===!1&&(Oe.push(K),C.push(K),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,C)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Oe))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ce)for(let pe=0;pe<g.length;pe++){t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.RENDERBUFFER,Se.__webglColorRenderbuffer[pe]);const ke=n.get(g[pe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.TEXTURE_2D,ke,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Se.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){const g=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[g])}}}function Ge(R){return Math.min(r.maxSamples,R.samples)}function Fe(R){const g=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&g.__useRenderToTexture!==!1}function Ee(R){const g=a.render.frame;u.get(R)!==g&&(u.set(R,g),R.update())}function Je(R,g){const N=R.colorSpace,Y=R.format,Z=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||N!==Xt&&N!==mi&&(ut.getTransfer(N)===et?(Y!==En||Z!==li)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",N)),g}function xe(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=F,this.resetTextureUnits=G,this.setTexture2D=j,this.setTexture2DArray=H,this.setTexture3D=Q,this.setTextureCube=k,this.rebindTextures=be,this.setupRenderTarget=ht,this.updateRenderTargetMipmap=rt,this.updateMultisampleRenderTarget=qt,this.setupDepthRenderbuffer=Ke,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=Fe}function w_(i,e){function t(n,r=mi){let s;const a=ut.getTransfer(r);if(n===li)return i.UNSIGNED_BYTE;if(n===El)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Tl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Wu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Xu)return i.BYTE;if(n===Ku)return i.SHORT;if(n===Sr)return i.UNSIGNED_SHORT;if(n===Al)return i.INT;if(n===Yi)return i.UNSIGNED_INT;if(n===Zn)return i.FLOAT;if(n===nr)return i.HALF_FLOAT;if(n===Yu)return i.ALPHA;if(n===qu)return i.RGB;if(n===En)return i.RGBA;if(n===ju)return i.LUMINANCE;if(n===$u)return i.LUMINANCE_ALPHA;if(n===js)return i.DEPTH_COMPONENT;if(n===gr)return i.DEPTH_STENCIL;if(n===Zu)return i.RED;if(n===Rl)return i.RED_INTEGER;if(n===Qu)return i.RG;if(n===yl)return i.RG_INTEGER;if(n===bl)return i.RGBA_INTEGER;if(n===zr||n===Wr||n===Xr||n===Kr)if(a===et)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===zr)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Wr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Xr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Kr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===zr)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Wr)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Xr)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Kr)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===wa||n===Ca||n===Pa||n===La)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===wa)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ca)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Pa)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===La)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Da||n===Ia||n===Ua)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Da||n===Ia)return a===et?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Ua)return a===et?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Na||n===Oa||n===Fa||n===Ba||n===Ha||n===Ga||n===ka||n===Va||n===za||n===Wa||n===Xa||n===Ka||n===Ya||n===qa)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Na)return a===et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Oa)return a===et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Fa)return a===et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ba)return a===et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ha)return a===et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ga)return a===et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ka)return a===et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Va)return a===et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===za)return a===et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Wa)return a===et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Xa)return a===et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ka)return a===et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ya)return a===et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===qa)return a===et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Yr||n===ja||n===$a)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Yr)return a===et?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ja)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===$a)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ju||n===Za||n===Qa||n===Ja)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Yr)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Za)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Qa)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ja)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ki?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const C_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,P_=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class L_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const r=new xr,s=e.properties.get(r);s.__webglTexture=t.texture,(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Mn({vertexShader:C_,fragmentShader:P_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Rt(new Ml(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class D_ extends hu{constructor(e,t){super();const n=this;let r=null,s=1,a=null,o="local-floor",l=1,c=null,u=null,f=null,p=null,m=null,S=null;const _=new L_,h=t.getContextAttributes();let d=null,M=null;const A=[],E=[],w=new dt;let y=null;const b=new ei;b.viewport=new Dt;const P=new ei;P.viewport=new Dt;const v=[b,P],T=new pu;let L=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let ie=A[X];return ie===void 0&&(ie=new Vr,A[X]=ie),ie.getTargetRaySpace()},this.getControllerGrip=function(X){let ie=A[X];return ie===void 0&&(ie=new Vr,A[X]=ie),ie.getGripSpace()},this.getHand=function(X){let ie=A[X];return ie===void 0&&(ie=new Vr,A[X]=ie),ie.getHandSpace()};function F(X){const ie=E.indexOf(X.inputSource);if(ie===-1)return;const ve=A[ie];ve!==void 0&&(ve.update(X.inputSource,X.frame,c||a),ve.dispatchEvent({type:X.type,data:X.inputSource}))}function W(){r.removeEventListener("select",F),r.removeEventListener("selectstart",F),r.removeEventListener("selectend",F),r.removeEventListener("squeeze",F),r.removeEventListener("squeezestart",F),r.removeEventListener("squeezeend",F),r.removeEventListener("end",W),r.removeEventListener("inputsourceschange",j);for(let X=0;X<A.length;X++){const ie=E[X];ie!==null&&(E[X]=null,A[X].disconnect(ie))}L=null,G=null,_.reset(),e.setRenderTarget(d),m=null,p=null,f=null,r=null,M=null,Qe.stop(),n.isPresenting=!1,e.setPixelRatio(y),e.setSize(w.width,w.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){s=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return p!==null?p:m},this.getBinding=function(){return f},this.getFrame=function(){return S},this.getSession=function(){return r},this.setSession=async function(X){if(r=X,r!==null){if(d=e.getRenderTarget(),r.addEventListener("select",F),r.addEventListener("selectstart",F),r.addEventListener("selectend",F),r.addEventListener("squeeze",F),r.addEventListener("squeezestart",F),r.addEventListener("squeezeend",F),r.addEventListener("end",W),r.addEventListener("inputsourceschange",j),h.xrCompatible!==!0&&await t.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(w),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let ve=null,le=null,Re=null;h.depth&&(Re=h.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ve=h.stencil?gr:js,le=h.stencil?Ki:Yi);const Ke={colorFormat:t.RGBA8,depthFormat:Re,scaleFactor:s};f=new XRWebGLBinding(r,t),p=f.createProjectionLayer(Ke),r.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),M=new oi(p.textureWidth,p.textureHeight,{format:En,type:li,depthTexture:new ml(p.textureWidth,p.textureHeight,le,void 0,void 0,void 0,void 0,void 0,void 0,ve),stencilBuffer:h.stencil,colorSpace:e.outputColorSpace,samples:h.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{const ve={antialias:h.antialias,alpha:!0,depth:h.depth,stencil:h.stencil,framebufferScaleFactor:s};m=new XRWebGLLayer(r,t,ve),r.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),M=new oi(m.framebufferWidth,m.framebufferHeight,{format:En,type:li,colorSpace:e.outputColorSpace,stencilBuffer:h.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),Qe.setContext(r),Qe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function j(X){for(let ie=0;ie<X.removed.length;ie++){const ve=X.removed[ie],le=E.indexOf(ve);le>=0&&(E[le]=null,A[le].disconnect(ve))}for(let ie=0;ie<X.added.length;ie++){const ve=X.added[ie];let le=E.indexOf(ve);if(le===-1){for(let Ke=0;Ke<A.length;Ke++)if(Ke>=E.length){E.push(ve),le=Ke;break}else if(E[Ke]===null){E[Ke]=ve,le=Ke;break}if(le===-1)break}const Re=A[le];Re&&Re.connect(ve)}}const H=new te,Q=new te;function k(X,ie,ve){H.setFromMatrixPosition(ie.matrixWorld),Q.setFromMatrixPosition(ve.matrixWorld);const le=H.distanceTo(Q),Re=ie.projectionMatrix.elements,Ke=ve.projectionMatrix.elements,be=Re[14]/(Re[10]-1),ht=Re[14]/(Re[10]+1),rt=(Re[9]+1)/Re[5],Oe=(Re[9]-1)/Re[5],C=(Re[8]-1)/Re[0],qt=(Ke[8]+1)/Ke[0],Ge=be*C,Fe=be*qt,Ee=le/(-C+qt),Je=Ee*-C;if(ie.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(Je),X.translateZ(Ee),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),Re[10]===-1)X.projectionMatrix.copy(ie.projectionMatrix),X.projectionMatrixInverse.copy(ie.projectionMatrixInverse);else{const xe=be+Ee,R=ht+Ee,g=Ge-Je,N=Fe+(le-Je),Y=rt*ht/R*xe,Z=Oe*ht/R*xe;X.projectionMatrix.makePerspective(g,N,Y,Z,xe,R),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function re(X,ie){ie===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(ie.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(r===null)return;let ie=X.near,ve=X.far;_.texture!==null&&(_.depthNear>0&&(ie=_.depthNear),_.depthFar>0&&(ve=_.depthFar)),T.near=P.near=b.near=ie,T.far=P.far=b.far=ve,(L!==T.near||G!==T.far)&&(r.updateRenderState({depthNear:T.near,depthFar:T.far}),L=T.near,G=T.far),b.layers.mask=X.layers.mask|2,P.layers.mask=X.layers.mask|4,T.layers.mask=b.layers.mask|P.layers.mask;const le=X.parent,Re=T.cameras;re(T,le);for(let Ke=0;Ke<Re.length;Ke++)re(Re[Ke],le);Re.length===2?k(T,b,P):T.projectionMatrix.copy(b.projectionMatrix),V(X,T,le)};function V(X,ie,ve){ve===null?X.matrix.copy(ie.matrixWorld):(X.matrix.copy(ve.matrixWorld),X.matrix.invert(),X.matrix.multiply(ie.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(ie.projectionMatrix),X.projectionMatrixInverse.copy(ie.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=mu*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return T},this.getFoveation=function(){if(!(p===null&&m===null))return l},this.setFoveation=function(X){l=X,p!==null&&(p.fixedFoveation=X),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=X)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(T)};let ae=null;function Ae(X,ie){if(u=ie.getViewerPose(c||a),S=ie,u!==null){const ve=u.views;m!==null&&(e.setRenderTargetFramebuffer(M,m.framebuffer),e.setRenderTarget(M));let le=!1;ve.length!==T.cameras.length&&(T.cameras.length=0,le=!0);for(let be=0;be<ve.length;be++){const ht=ve[be];let rt=null;if(m!==null)rt=m.getViewport(ht);else{const C=f.getViewSubImage(p,ht);rt=C.viewport,be===0&&(e.setRenderTargetTextures(M,C.colorTexture,C.depthStencilTexture),e.setRenderTarget(M))}let Oe=v[be];Oe===void 0&&(Oe=new ei,Oe.layers.enable(be),Oe.viewport=new Dt,v[be]=Oe),Oe.matrix.fromArray(ht.transform.matrix),Oe.matrix.decompose(Oe.position,Oe.quaternion,Oe.scale),Oe.projectionMatrix.fromArray(ht.projectionMatrix),Oe.projectionMatrixInverse.copy(Oe.projectionMatrix).invert(),Oe.viewport.set(rt.x,rt.y,rt.width,rt.height),be===0&&(T.matrix.copy(Oe.matrix),T.matrix.decompose(T.position,T.quaternion,T.scale)),le===!0&&T.cameras.push(Oe)}const Re=r.enabledFeatures;if(Re&&Re.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&f){const be=f.getDepthInformation(ve[0]);be&&be.isValid&&be.texture&&_.init(e,be,r.renderState)}}for(let ve=0;ve<A.length;ve++){const le=E[ve],Re=A[ve];le!==null&&Re!==void 0&&Re.update(le,ie,c||a)}ae&&ae(X,ie),ie.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ie}),S=null}const Qe=new Gl;Qe.setAnimationLoop(Ae),this.setAnimationLoop=function(X){ae=X},this.dispose=function(){}}}const zn=new Zs,I_=new hn;function U_(i,e){function t(h,d){h.matrixAutoUpdate===!0&&h.updateMatrix(),d.value.copy(h.matrix)}function n(h,d){d.color.getRGB(h.fogColor.value,Pl(i)),d.isFog?(h.fogNear.value=d.near,h.fogFar.value=d.far):d.isFogExp2&&(h.fogDensity.value=d.density)}function r(h,d,M,A,E){d.isMeshBasicMaterial||d.isMeshLambertMaterial?s(h,d):d.isMeshToonMaterial?(s(h,d),f(h,d)):d.isMeshPhongMaterial?(s(h,d),u(h,d)):d.isMeshStandardMaterial?(s(h,d),p(h,d),d.isMeshPhysicalMaterial&&m(h,d,E)):d.isMeshMatcapMaterial?(s(h,d),S(h,d)):d.isMeshDepthMaterial?s(h,d):d.isMeshDistanceMaterial?(s(h,d),_(h,d)):d.isMeshNormalMaterial?s(h,d):d.isLineBasicMaterial?(a(h,d),d.isLineDashedMaterial&&o(h,d)):d.isPointsMaterial?l(h,d,M,A):d.isSpriteMaterial?c(h,d):d.isShadowMaterial?(h.color.value.copy(d.color),h.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function s(h,d){h.opacity.value=d.opacity,d.color&&h.diffuse.value.copy(d.color),d.emissive&&h.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(h.map.value=d.map,t(d.map,h.mapTransform)),d.alphaMap&&(h.alphaMap.value=d.alphaMap,t(d.alphaMap,h.alphaMapTransform)),d.bumpMap&&(h.bumpMap.value=d.bumpMap,t(d.bumpMap,h.bumpMapTransform),h.bumpScale.value=d.bumpScale,d.side===tn&&(h.bumpScale.value*=-1)),d.normalMap&&(h.normalMap.value=d.normalMap,t(d.normalMap,h.normalMapTransform),h.normalScale.value.copy(d.normalScale),d.side===tn&&h.normalScale.value.negate()),d.displacementMap&&(h.displacementMap.value=d.displacementMap,t(d.displacementMap,h.displacementMapTransform),h.displacementScale.value=d.displacementScale,h.displacementBias.value=d.displacementBias),d.emissiveMap&&(h.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,h.emissiveMapTransform)),d.specularMap&&(h.specularMap.value=d.specularMap,t(d.specularMap,h.specularMapTransform)),d.alphaTest>0&&(h.alphaTest.value=d.alphaTest);const M=e.get(d),A=M.envMap,E=M.envMapRotation;A&&(h.envMap.value=A,zn.copy(E),zn.x*=-1,zn.y*=-1,zn.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(zn.y*=-1,zn.z*=-1),h.envMapRotation.value.setFromMatrix4(I_.makeRotationFromEuler(zn)),h.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,h.reflectivity.value=d.reflectivity,h.ior.value=d.ior,h.refractionRatio.value=d.refractionRatio),d.lightMap&&(h.lightMap.value=d.lightMap,h.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,h.lightMapTransform)),d.aoMap&&(h.aoMap.value=d.aoMap,h.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,h.aoMapTransform))}function a(h,d){h.diffuse.value.copy(d.color),h.opacity.value=d.opacity,d.map&&(h.map.value=d.map,t(d.map,h.mapTransform))}function o(h,d){h.dashSize.value=d.dashSize,h.totalSize.value=d.dashSize+d.gapSize,h.scale.value=d.scale}function l(h,d,M,A){h.diffuse.value.copy(d.color),h.opacity.value=d.opacity,h.size.value=d.size*M,h.scale.value=A*.5,d.map&&(h.map.value=d.map,t(d.map,h.uvTransform)),d.alphaMap&&(h.alphaMap.value=d.alphaMap,t(d.alphaMap,h.alphaMapTransform)),d.alphaTest>0&&(h.alphaTest.value=d.alphaTest)}function c(h,d){h.diffuse.value.copy(d.color),h.opacity.value=d.opacity,h.rotation.value=d.rotation,d.map&&(h.map.value=d.map,t(d.map,h.mapTransform)),d.alphaMap&&(h.alphaMap.value=d.alphaMap,t(d.alphaMap,h.alphaMapTransform)),d.alphaTest>0&&(h.alphaTest.value=d.alphaTest)}function u(h,d){h.specular.value.copy(d.specular),h.shininess.value=Math.max(d.shininess,1e-4)}function f(h,d){d.gradientMap&&(h.gradientMap.value=d.gradientMap)}function p(h,d){h.metalness.value=d.metalness,d.metalnessMap&&(h.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,h.metalnessMapTransform)),h.roughness.value=d.roughness,d.roughnessMap&&(h.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,h.roughnessMapTransform)),d.envMap&&(h.envMapIntensity.value=d.envMapIntensity)}function m(h,d,M){h.ior.value=d.ior,d.sheen>0&&(h.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),h.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(h.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,h.sheenColorMapTransform)),d.sheenRoughnessMap&&(h.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,h.sheenRoughnessMapTransform))),d.clearcoat>0&&(h.clearcoat.value=d.clearcoat,h.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(h.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,h.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(h.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,h.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(h.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,h.clearcoatNormalMapTransform),h.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===tn&&h.clearcoatNormalScale.value.negate())),d.dispersion>0&&(h.dispersion.value=d.dispersion),d.iridescence>0&&(h.iridescence.value=d.iridescence,h.iridescenceIOR.value=d.iridescenceIOR,h.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],h.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(h.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,h.iridescenceMapTransform)),d.iridescenceThicknessMap&&(h.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,h.iridescenceThicknessMapTransform))),d.transmission>0&&(h.transmission.value=d.transmission,h.transmissionSamplerMap.value=M.texture,h.transmissionSamplerSize.value.set(M.width,M.height),d.transmissionMap&&(h.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,h.transmissionMapTransform)),h.thickness.value=d.thickness,d.thicknessMap&&(h.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,h.thicknessMapTransform)),h.attenuationDistance.value=d.attenuationDistance,h.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(h.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(h.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,h.anisotropyMapTransform))),h.specularIntensity.value=d.specularIntensity,h.specularColor.value.copy(d.specularColor),d.specularColorMap&&(h.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,h.specularColorMapTransform)),d.specularIntensityMap&&(h.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,h.specularIntensityMapTransform))}function S(h,d){d.matcap&&(h.matcap.value=d.matcap)}function _(h,d){const M=e.get(d).light;h.referencePosition.value.setFromMatrixPosition(M.matrixWorld),h.nearDistance.value=M.shadow.camera.near,h.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function N_(i,e,t,n){let r={},s={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,A){const E=A.program;n.uniformBlockBinding(M,E)}function c(M,A){let E=r[M.id];E===void 0&&(S(M),E=u(M),r[M.id]=E,M.addEventListener("dispose",h));const w=A.program;n.updateUBOMapping(M,w);const y=e.render.frame;s[M.id]!==y&&(p(M),s[M.id]=y)}function u(M){const A=f();M.__bindingPointIndex=A;const E=i.createBuffer(),w=M.__size,y=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,w,y),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,A,E),E}function f(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(M){const A=r[M.id],E=M.uniforms,w=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,A);for(let y=0,b=E.length;y<b;y++){const P=Array.isArray(E[y])?E[y]:[E[y]];for(let v=0,T=P.length;v<T;v++){const L=P[v];if(m(L,y,v,w)===!0){const G=L.__offset,F=Array.isArray(L.value)?L.value:[L.value];let W=0;for(let j=0;j<F.length;j++){const H=F[j],Q=_(H);typeof H=="number"||typeof H=="boolean"?(L.__data[0]=H,i.bufferSubData(i.UNIFORM_BUFFER,G+W,L.__data)):H.isMatrix3?(L.__data[0]=H.elements[0],L.__data[1]=H.elements[1],L.__data[2]=H.elements[2],L.__data[3]=0,L.__data[4]=H.elements[3],L.__data[5]=H.elements[4],L.__data[6]=H.elements[5],L.__data[7]=0,L.__data[8]=H.elements[6],L.__data[9]=H.elements[7],L.__data[10]=H.elements[8],L.__data[11]=0):(H.toArray(L.__data,W),W+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,G,L.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(M,A,E,w){const y=M.value,b=A+"_"+E;if(w[b]===void 0)return typeof y=="number"||typeof y=="boolean"?w[b]=y:w[b]=y.clone(),!0;{const P=w[b];if(typeof y=="number"||typeof y=="boolean"){if(P!==y)return w[b]=y,!0}else if(P.equals(y)===!1)return P.copy(y),!0}return!1}function S(M){const A=M.uniforms;let E=0;const w=16;for(let b=0,P=A.length;b<P;b++){const v=Array.isArray(A[b])?A[b]:[A[b]];for(let T=0,L=v.length;T<L;T++){const G=v[T],F=Array.isArray(G.value)?G.value:[G.value];for(let W=0,j=F.length;W<j;W++){const H=F[W],Q=_(H),k=E%w,re=k%Q.boundary,V=k+re;E+=re,V!==0&&w-V<Q.storage&&(E+=w-V),G.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),G.__offset=E,E+=Q.storage}}}const y=E%w;return y>0&&(E+=w-y),M.__size=E,M.__cache={},this}function _(M){const A={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(A.boundary=4,A.storage=4):M.isVector2?(A.boundary=8,A.storage=8):M.isVector3||M.isColor?(A.boundary=16,A.storage=12):M.isVector4?(A.boundary=16,A.storage=16):M.isMatrix3?(A.boundary=48,A.storage=48):M.isMatrix4?(A.boundary=64,A.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),A}function h(M){const A=M.target;A.removeEventListener("dispose",h);const E=a.indexOf(A.__bindingPointIndex);a.splice(E,1),i.deleteBuffer(r[A.id]),delete r[A.id],delete s[A.id]}function d(){for(const M in r)i.deleteBuffer(r[M]);a=[],r={},s={}}return{bind:l,update:c,dispose:d}}class O_{constructor(e={}){const{canvas:t=ou(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:p=!1}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;const S=new Uint32Array(4),_=new Int32Array(4);let h=null,d=null;const M=[],A=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ln,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const E=this;let w=!1;this._outputColorSpace=Nn;let y=0,b=0,P=null,v=-1,T=null;const L=new Dt,G=new Dt;let F=null;const W=new ze(0);let j=0,H=t.width,Q=t.height,k=1,re=null,V=null;const ae=new Dt(0,0,H,Q),Ae=new Dt(0,0,H,Q);let Qe=!1;const X=new pl;let ie=!1,ve=!1;const le=new hn,Re=new hn,Ke=new te,be=new Dt,ht={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let rt=!1;function Oe(){return P===null?k:1}let C=n;function qt(x,I){return t.getContext(x,I)}try{const x={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${lu}`),t.addEventListener("webglcontextlost",q,!1),t.addEventListener("webglcontextrestored",de,!1),t.addEventListener("webglcontextcreationerror",fe,!1),C===null){const I="webgl2";if(C=qt(I,x),C===null)throw qt(I)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(x){throw console.error("THREE.WebGLRenderer: "+x.message),x}let Ge,Fe,Ee,Je,xe,R,g,N,Y,Z,K,Se,ce,pe,ke,ne,me,ye,Ce,_e,Be,De,Ze,D;function ue(){Ge=new Kp(C),Ge.init(),De=new w_(C,Ge),Fe=new Hp(C,Ge,e,De),Ee=new y_(C,Ge),Fe.reverseDepthBuffer&&p&&Ee.buffers.depth.setReversed(!0),Je=new jp(C),xe=new h_,R=new b_(C,Ge,Ee,xe,Fe,De,Je),g=new kp(E),N=new Xp(E),Y=new td(C),Ze=new Fp(C,Y),Z=new Yp(C,Y,Je,Ze),K=new Zp(C,Z,Y,Je),Ce=new $p(C,Fe,R),ne=new Gp(xe),Se=new d_(E,g,N,Ge,Fe,Ze,ne),ce=new U_(E,xe),pe=new m_,ke=new E_(Ge),ye=new Op(E,g,N,Ee,K,m,l),me=new A_(E,K,Fe),D=new N_(C,Je,Fe,Ee),_e=new Bp(C,Ge,Je),Be=new qp(C,Ge,Je),Je.programs=Se.programs,E.capabilities=Fe,E.extensions=Ge,E.properties=xe,E.renderLists=pe,E.shadowMap=me,E.state=Ee,E.info=Je}ue();const z=new D_(E,C);this.xr=z,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){const x=Ge.get("WEBGL_lose_context");x&&x.loseContext()},this.forceContextRestore=function(){const x=Ge.get("WEBGL_lose_context");x&&x.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(x){x!==void 0&&(k=x,this.setSize(H,Q,!1))},this.getSize=function(x){return x.set(H,Q)},this.setSize=function(x,I,O=!0){if(z.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=x,Q=I,t.width=Math.floor(x*k),t.height=Math.floor(I*k),O===!0&&(t.style.width=x+"px",t.style.height=I+"px"),this.setViewport(0,0,x,I)},this.getDrawingBufferSize=function(x){return x.set(H*k,Q*k).floor()},this.setDrawingBufferSize=function(x,I,O){H=x,Q=I,k=O,t.width=Math.floor(x*O),t.height=Math.floor(I*O),this.setViewport(0,0,x,I)},this.getCurrentViewport=function(x){return x.copy(L)},this.getViewport=function(x){return x.copy(ae)},this.setViewport=function(x,I,O,B){x.isVector4?ae.set(x.x,x.y,x.z,x.w):ae.set(x,I,O,B),Ee.viewport(L.copy(ae).multiplyScalar(k).round())},this.getScissor=function(x){return x.copy(Ae)},this.setScissor=function(x,I,O,B){x.isVector4?Ae.set(x.x,x.y,x.z,x.w):Ae.set(x,I,O,B),Ee.scissor(G.copy(Ae).multiplyScalar(k).round())},this.getScissorTest=function(){return Qe},this.setScissorTest=function(x){Ee.setScissorTest(Qe=x)},this.setOpaqueSort=function(x){re=x},this.setTransparentSort=function(x){V=x},this.getClearColor=function(x){return x.copy(ye.getClearColor())},this.setClearColor=function(){ye.setClearColor(...arguments)},this.getClearAlpha=function(){return ye.getClearAlpha()},this.setClearAlpha=function(){ye.setClearAlpha(...arguments)},this.clear=function(x=!0,I=!0,O=!0){let B=0;if(x){let U=!1;if(P!==null){const ee=P.texture.format;U=ee===bl||ee===yl||ee===Rl}if(U){const ee=P.texture.type,oe=ee===li||ee===Yi||ee===Sr||ee===Ki||ee===El||ee===Tl,he=ye.getClearColor(),ge=ye.getClearAlpha(),Pe=he.r,we=he.g,Te=he.b;oe?(S[0]=Pe,S[1]=we,S[2]=Te,S[3]=ge,C.clearBufferuiv(C.COLOR,0,S)):(_[0]=Pe,_[1]=we,_[2]=Te,_[3]=ge,C.clearBufferiv(C.COLOR,0,_))}else B|=C.COLOR_BUFFER_BIT}I&&(B|=C.DEPTH_BUFFER_BIT),O&&(B|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",q,!1),t.removeEventListener("webglcontextrestored",de,!1),t.removeEventListener("webglcontextcreationerror",fe,!1),ye.dispose(),pe.dispose(),ke.dispose(),xe.dispose(),g.dispose(),N.dispose(),K.dispose(),Ze.dispose(),D.dispose(),Se.dispose(),z.dispose(),z.removeEventListener("sessionstart",Ea),z.removeEventListener("sessionend",Ta),Gn.stop()};function q(x){x.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function de(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;const x=Je.autoReset,I=me.enabled,O=me.autoUpdate,B=me.needsUpdate,U=me.type;ue(),Je.autoReset=x,me.enabled=I,me.autoUpdate=O,me.needsUpdate=B,me.type=U}function fe(x){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",x.statusMessage)}function Le(x){const I=x.target;I.removeEventListener("dispose",Le),lt(I)}function lt(x){Mt(x),xe.remove(x)}function Mt(x){const I=xe.get(x).programs;I!==void 0&&(I.forEach(function(O){Se.releaseProgram(O)}),x.isShaderMaterial&&Se.releaseShaderCache(x))}this.renderBufferDirect=function(x,I,O,B,U,ee){I===null&&(I=ht);const oe=U.isMesh&&U.matrixWorld.determinant()<0,he=tu(x,I,O,B,U);Ee.setMaterial(B,oe);let ge=O.index,Pe=1;if(B.wireframe===!0){if(ge=Z.getWireframeAttribute(O),ge===void 0)return;Pe=2}const we=O.drawRange,Te=O.attributes.position;let Ve=we.start*Pe,Ye=(we.start+we.count)*Pe;ee!==null&&(Ve=Math.max(Ve,ee.start*Pe),Ye=Math.min(Ye,(ee.start+ee.count)*Pe)),ge!==null?(Ve=Math.max(Ve,0),Ye=Math.min(Ye,ge.count)):Te!=null&&(Ve=Math.max(Ve,0),Ye=Math.min(Ye,Te.count));const mt=Ye-Ve;if(mt<0||mt===1/0)return;Ze.setup(U,B,he,O,ge);let ct,We=_e;if(ge!==null&&(ct=Y.get(ge),We=Be,We.setIndex(ct)),U.isMesh)B.wireframe===!0?(Ee.setLineWidth(B.wireframeLinewidth*Oe()),We.setMode(C.LINES)):We.setMode(C.TRIANGLES);else if(U.isLine){let Me=B.linewidth;Me===void 0&&(Me=1),Ee.setLineWidth(Me*Oe()),U.isLineSegments?We.setMode(C.LINES):U.isLineLoop?We.setMode(C.LINE_LOOP):We.setMode(C.LINE_STRIP)}else U.isPoints?We.setMode(C.POINTS):U.isSprite&&We.setMode(C.TRIANGLES);if(U.isBatchedMesh)if(U._multiDrawInstances!==null)ur("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),We.renderMultiDrawInstances(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount,U._multiDrawInstances);else if(Ge.get("WEBGL_multi_draw"))We.renderMultiDraw(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount);else{const Me=U._multiDrawStarts,Et=U._multiDrawCounts,qe=U._multiDrawCount,rn=ge?Y.get(ge).bytesPerElement:1,di=xe.get(B).currentProgram.getUniforms();for(let Bt=0;Bt<qe;Bt++)di.setValue(C,"_gl_DrawID",Bt),We.render(Me[Bt]/rn,Et[Bt])}else if(U.isInstancedMesh)We.renderInstances(Ve,mt,U.count);else if(O.isInstancedBufferGeometry){const Me=O._maxInstanceCount!==void 0?O._maxInstanceCount:1/0,Et=Math.min(O.instanceCount,Me);We.renderInstances(Ve,mt,Et)}else We.render(Ve,mt)};function je(x,I,O){x.transparent===!0&&x.side===ln&&x.forceSinglePass===!1?(x.side=tn,x.needsUpdate=!0,sr(x,I,O),x.side=Mi,x.needsUpdate=!0,sr(x,I,O),x.side=ln):sr(x,I,O)}this.compile=function(x,I,O=null){O===null&&(O=x),d=ke.get(O),d.init(I),A.push(d),O.traverseVisible(function(U){U.isLight&&U.layers.test(I.layers)&&(d.pushLight(U),U.castShadow&&d.pushShadow(U))}),x!==O&&x.traverseVisible(function(U){U.isLight&&U.layers.test(I.layers)&&(d.pushLight(U),U.castShadow&&d.pushShadow(U))}),d.setupLights();const B=new Set;return x.traverse(function(U){if(!(U.isMesh||U.isPoints||U.isLine||U.isSprite))return;const ee=U.material;if(ee)if(Array.isArray(ee))for(let oe=0;oe<ee.length;oe++){const he=ee[oe];je(he,O,U),B.add(he)}else je(ee,O,U),B.add(ee)}),d=A.pop(),B},this.compileAsync=function(x,I,O=null){const B=this.compile(x,I,O);return new Promise(U=>{function ee(){if(B.forEach(function(oe){xe.get(oe).currentProgram.isReady()&&B.delete(oe)}),B.size===0){U(x);return}setTimeout(ee,10)}Ge.get("KHR_parallel_shader_compile")!==null?ee():setTimeout(ee,10)})};let nn=null;function _n(x){nn&&nn(x)}function Ea(){Gn.stop()}function Ta(){Gn.start()}const Gn=new Gl;Gn.setAnimationLoop(_n),typeof self<"u"&&Gn.setContext(self),this.setAnimationLoop=function(x){nn=x,z.setAnimationLoop(x),x===null?Gn.stop():Gn.start()},z.addEventListener("sessionstart",Ea),z.addEventListener("sessionend",Ta),this.render=function(x,I){if(I!==void 0&&I.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(x.matrixWorldAutoUpdate===!0&&x.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),z.enabled===!0&&z.isPresenting===!0&&(z.cameraAutoUpdate===!0&&z.updateCamera(I),I=z.getCamera()),x.isScene===!0&&x.onBeforeRender(E,x,I,P),d=ke.get(x,A.length),d.init(I),A.push(d),Re.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),X.setFromProjectionMatrix(Re),ve=this.localClippingEnabled,ie=ne.init(this.clippingPlanes,ve),h=pe.get(x,M.length),h.init(),M.push(h),z.enabled===!0&&z.isPresenting===!0){const ee=E.xr.getDepthSensingMesh();ee!==null&&Gr(ee,I,-1/0,E.sortObjects)}Gr(x,I,0,E.sortObjects),h.finish(),E.sortObjects===!0&&h.sort(re,V),rt=z.enabled===!1||z.isPresenting===!1||z.hasDepthSensing()===!1,rt&&ye.addToRenderList(h,x),this.info.render.frame++,ie===!0&&ne.beginShadows();const O=d.state.shadowsArray;me.render(O,x,I),ie===!0&&ne.endShadows(),this.info.autoReset===!0&&this.info.reset();const B=h.opaque,U=h.transmissive;if(d.setupLights(),I.isArrayCamera){const ee=I.cameras;if(U.length>0)for(let oe=0,he=ee.length;oe<he;oe++){const ge=ee[oe];Aa(B,U,x,ge)}rt&&ye.render(x);for(let oe=0,he=ee.length;oe<he;oe++){const ge=ee[oe];Ma(h,x,ge,ge.viewport)}}else U.length>0&&Aa(B,U,x,I),rt&&ye.render(x),Ma(h,x,I);P!==null&&b===0&&(R.updateMultisampleRenderTarget(P),R.updateRenderTargetMipmap(P)),x.isScene===!0&&x.onAfterRender(E,x,I),Ze.resetDefaultState(),v=-1,T=null,A.pop(),A.length>0?(d=A[A.length-1],ie===!0&&ne.setGlobalState(E.clippingPlanes,d.state.camera)):d=null,M.pop(),M.length>0?h=M[M.length-1]:h=null};function Gr(x,I,O,B){if(x.visible===!1)return;if(x.layers.test(I.layers)){if(x.isGroup)O=x.renderOrder;else if(x.isLOD)x.autoUpdate===!0&&x.update(I);else if(x.isLight)d.pushLight(x),x.castShadow&&d.pushShadow(x);else if(x.isSprite){if(!x.frustumCulled||X.intersectsSprite(x)){B&&be.setFromMatrixPosition(x.matrixWorld).applyMatrix4(Re);const oe=K.update(x),he=x.material;he.visible&&h.push(x,oe,he,O,be.z,null)}}else if((x.isMesh||x.isLine||x.isPoints)&&(!x.frustumCulled||X.intersectsObject(x))){const oe=K.update(x),he=x.material;if(B&&(x.boundingSphere!==void 0?(x.boundingSphere===null&&x.computeBoundingSphere(),be.copy(x.boundingSphere.center)):(oe.boundingSphere===null&&oe.computeBoundingSphere(),be.copy(oe.boundingSphere.center)),be.applyMatrix4(x.matrixWorld).applyMatrix4(Re)),Array.isArray(he)){const ge=oe.groups;for(let Pe=0,we=ge.length;Pe<we;Pe++){const Te=ge[Pe],Ve=he[Te.materialIndex];Ve&&Ve.visible&&h.push(x,oe,Ve,O,be.z,Te)}}else he.visible&&h.push(x,oe,he,O,be.z,null)}}const ee=x.children;for(let oe=0,he=ee.length;oe<he;oe++)Gr(ee[oe],I,O,B)}function Ma(x,I,O,B){const U=x.opaque,ee=x.transmissive,oe=x.transparent;d.setupLightsView(O),ie===!0&&ne.setGlobalState(E.clippingPlanes,O),B&&Ee.viewport(L.copy(B)),U.length>0&&rr(U,I,O),ee.length>0&&rr(ee,I,O),oe.length>0&&rr(oe,I,O),Ee.buffers.depth.setTest(!0),Ee.buffers.depth.setMask(!0),Ee.buffers.color.setMask(!0),Ee.setPolygonOffset(!1)}function Aa(x,I,O,B){if((O.isScene===!0?O.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[B.id]===void 0&&(d.state.transmissionRenderTarget[B.id]=new oi(1,1,{generateMipmaps:!0,type:Ge.has("EXT_color_buffer_half_float")||Ge.has("EXT_color_buffer_float")?nr:li,minFilter:$n,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ut.workingColorSpace}));const ee=d.state.transmissionRenderTarget[B.id],oe=B.viewport||L;ee.setSize(oe.z*E.transmissionResolutionScale,oe.w*E.transmissionResolutionScale);const he=E.getRenderTarget();E.setRenderTarget(ee),E.getClearColor(W),j=E.getClearAlpha(),j<1&&E.setClearColor(16777215,.5),E.clear(),rt&&ye.render(O);const ge=E.toneMapping;E.toneMapping=Ln;const Pe=B.viewport;if(B.viewport!==void 0&&(B.viewport=void 0),d.setupLightsView(B),ie===!0&&ne.setGlobalState(E.clippingPlanes,B),rr(x,O,B),R.updateMultisampleRenderTarget(ee),R.updateRenderTargetMipmap(ee),Ge.has("WEBGL_multisampled_render_to_texture")===!1){let we=!1;for(let Te=0,Ve=I.length;Te<Ve;Te++){const Ye=I[Te],mt=Ye.object,ct=Ye.geometry,We=Ye.material,Me=Ye.group;if(We.side===ln&&mt.layers.test(B.layers)){const Et=We.side;We.side=tn,We.needsUpdate=!0,Ra(mt,O,B,ct,We,Me),We.side=Et,We.needsUpdate=!0,we=!0}}we===!0&&(R.updateMultisampleRenderTarget(ee),R.updateRenderTargetMipmap(ee))}E.setRenderTarget(he),E.setClearColor(W,j),Pe!==void 0&&(B.viewport=Pe),E.toneMapping=ge}function rr(x,I,O){const B=I.isScene===!0?I.overrideMaterial:null;for(let U=0,ee=x.length;U<ee;U++){const oe=x[U],he=oe.object,ge=oe.geometry,Pe=oe.group;let we=oe.material;we.allowOverride===!0&&B!==null&&(we=B),he.layers.test(O.layers)&&Ra(he,I,O,ge,we,Pe)}}function Ra(x,I,O,B,U,ee){x.onBeforeRender(E,I,O,B,U,ee),x.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse,x.matrixWorld),x.normalMatrix.getNormalMatrix(x.modelViewMatrix),U.onBeforeRender(E,I,O,B,x,ee),U.transparent===!0&&U.side===ln&&U.forceSinglePass===!1?(U.side=tn,U.needsUpdate=!0,E.renderBufferDirect(O,I,B,U,x,ee),U.side=Mi,U.needsUpdate=!0,E.renderBufferDirect(O,I,B,U,x,ee),U.side=ln):E.renderBufferDirect(O,I,B,U,x,ee),x.onAfterRender(E,I,O,B,U,ee)}function sr(x,I,O){I.isScene!==!0&&(I=ht);const B=xe.get(x),U=d.state.lights,ee=d.state.shadowsArray,oe=U.state.version,he=Se.getParameters(x,U.state,ee,I,O),ge=Se.getProgramCacheKey(he);let Pe=B.programs;B.environment=x.isMeshStandardMaterial?I.environment:null,B.fog=I.fog,B.envMap=(x.isMeshStandardMaterial?N:g).get(x.envMap||B.environment),B.envMapRotation=B.environment!==null&&x.envMap===null?I.environmentRotation:x.envMapRotation,Pe===void 0&&(x.addEventListener("dispose",Le),Pe=new Map,B.programs=Pe);let we=Pe.get(ge);if(we!==void 0){if(B.currentProgram===we&&B.lightsStateVersion===oe)return ba(x,he),we}else he.uniforms=Se.getUniforms(x),x.onBeforeCompile(he,E),we=Se.acquireProgram(he,ge),Pe.set(ge,we),B.uniforms=he.uniforms;const Te=B.uniforms;return(!x.isShaderMaterial&&!x.isRawShaderMaterial||x.clipping===!0)&&(Te.clippingPlanes=ne.uniform),ba(x,he),B.needsLights=iu(x),B.lightsStateVersion=oe,B.needsLights&&(Te.ambientLightColor.value=U.state.ambient,Te.lightProbe.value=U.state.probe,Te.directionalLights.value=U.state.directional,Te.directionalLightShadows.value=U.state.directionalShadow,Te.spotLights.value=U.state.spot,Te.spotLightShadows.value=U.state.spotShadow,Te.rectAreaLights.value=U.state.rectArea,Te.ltc_1.value=U.state.rectAreaLTC1,Te.ltc_2.value=U.state.rectAreaLTC2,Te.pointLights.value=U.state.point,Te.pointLightShadows.value=U.state.pointShadow,Te.hemisphereLights.value=U.state.hemi,Te.directionalShadowMap.value=U.state.directionalShadowMap,Te.directionalShadowMatrix.value=U.state.directionalShadowMatrix,Te.spotShadowMap.value=U.state.spotShadowMap,Te.spotLightMatrix.value=U.state.spotLightMatrix,Te.spotLightMap.value=U.state.spotLightMap,Te.pointShadowMap.value=U.state.pointShadowMap,Te.pointShadowMatrix.value=U.state.pointShadowMatrix),B.currentProgram=we,B.uniformsList=null,we}function ya(x){if(x.uniformsList===null){const I=x.currentProgram.getUniforms();x.uniformsList=hr.seqWithValue(I.seq,x.uniforms)}return x.uniformsList}function ba(x,I){const O=xe.get(x);O.outputColorSpace=I.outputColorSpace,O.batching=I.batching,O.batchingColor=I.batchingColor,O.instancing=I.instancing,O.instancingColor=I.instancingColor,O.instancingMorph=I.instancingMorph,O.skinning=I.skinning,O.morphTargets=I.morphTargets,O.morphNormals=I.morphNormals,O.morphColors=I.morphColors,O.morphTargetsCount=I.morphTargetsCount,O.numClippingPlanes=I.numClippingPlanes,O.numIntersection=I.numClipIntersection,O.vertexAlphas=I.vertexAlphas,O.vertexTangents=I.vertexTangents,O.toneMapping=I.toneMapping}function tu(x,I,O,B,U){I.isScene!==!0&&(I=ht),R.resetTextureUnits();const ee=I.fog,oe=B.isMeshStandardMaterial?I.environment:null,he=P===null?E.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Xt,ge=(B.isMeshStandardMaterial?N:g).get(B.envMap||oe),Pe=B.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,we=!!O.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),Te=!!O.morphAttributes.position,Ve=!!O.morphAttributes.normal,Ye=!!O.morphAttributes.color;let mt=Ln;B.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(mt=E.toneMapping);const ct=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,We=ct!==void 0?ct.length:0,Me=xe.get(B),Et=d.state.lights;if(ie===!0&&(ve===!0||x!==T)){const wt=x===T&&B.id===v;ne.setState(B,x,wt)}let qe=!1;B.version===Me.__version?(Me.needsLights&&Me.lightsStateVersion!==Et.state.version||Me.outputColorSpace!==he||U.isBatchedMesh&&Me.batching===!1||!U.isBatchedMesh&&Me.batching===!0||U.isBatchedMesh&&Me.batchingColor===!0&&U.colorTexture===null||U.isBatchedMesh&&Me.batchingColor===!1&&U.colorTexture!==null||U.isInstancedMesh&&Me.instancing===!1||!U.isInstancedMesh&&Me.instancing===!0||U.isSkinnedMesh&&Me.skinning===!1||!U.isSkinnedMesh&&Me.skinning===!0||U.isInstancedMesh&&Me.instancingColor===!0&&U.instanceColor===null||U.isInstancedMesh&&Me.instancingColor===!1&&U.instanceColor!==null||U.isInstancedMesh&&Me.instancingMorph===!0&&U.morphTexture===null||U.isInstancedMesh&&Me.instancingMorph===!1&&U.morphTexture!==null||Me.envMap!==ge||B.fog===!0&&Me.fog!==ee||Me.numClippingPlanes!==void 0&&(Me.numClippingPlanes!==ne.numPlanes||Me.numIntersection!==ne.numIntersection)||Me.vertexAlphas!==Pe||Me.vertexTangents!==we||Me.morphTargets!==Te||Me.morphNormals!==Ve||Me.morphColors!==Ye||Me.toneMapping!==mt||Me.morphTargetsCount!==We)&&(qe=!0):(qe=!0,Me.__version=B.version);let rn=Me.currentProgram;qe===!0&&(rn=sr(B,I,U));let di=!1,Bt=!1,Ii=!1;const nt=rn.getUniforms(),jt=Me.uniforms;if(Ee.useProgram(rn.program)&&(di=!0,Bt=!0,Ii=!0),B.id!==v&&(v=B.id,Bt=!0),di||T!==x){Ee.buffers.depth.getReversed()?(le.copy(x.projectionMatrix),cu(le),uu(le),nt.setValue(C,"projectionMatrix",le)):nt.setValue(C,"projectionMatrix",x.projectionMatrix),nt.setValue(C,"viewMatrix",x.matrixWorldInverse);const Pt=nt.map.cameraPosition;Pt!==void 0&&Pt.setValue(C,Ke.setFromMatrixPosition(x.matrixWorld)),Fe.logarithmicDepthBuffer&&nt.setValue(C,"logDepthBufFC",2/(Math.log(x.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&nt.setValue(C,"isOrthographic",x.isOrthographicCamera===!0),T!==x&&(T=x,Bt=!0,Ii=!0)}if(U.isSkinnedMesh){nt.setOptional(C,U,"bindMatrix"),nt.setOptional(C,U,"bindMatrixInverse");const wt=U.skeleton;wt&&(wt.boneTexture===null&&wt.computeBoneTexture(),nt.setValue(C,"boneTexture",wt.boneTexture,R))}U.isBatchedMesh&&(nt.setOptional(C,U,"batchingTexture"),nt.setValue(C,"batchingTexture",U._matricesTexture,R),nt.setOptional(C,U,"batchingIdTexture"),nt.setValue(C,"batchingIdTexture",U._indirectTexture,R),nt.setOptional(C,U,"batchingColorTexture"),U._colorsTexture!==null&&nt.setValue(C,"batchingColorTexture",U._colorsTexture,R));const $t=O.morphAttributes;if(($t.position!==void 0||$t.normal!==void 0||$t.color!==void 0)&&Ce.update(U,O,rn),(Bt||Me.receiveShadow!==U.receiveShadow)&&(Me.receiveShadow=U.receiveShadow,nt.setValue(C,"receiveShadow",U.receiveShadow)),B.isMeshGouraudMaterial&&B.envMap!==null&&(jt.envMap.value=ge,jt.flipEnvMap.value=ge.isCubeTexture&&ge.isRenderTargetTexture===!1?-1:1),B.isMeshStandardMaterial&&B.envMap===null&&I.environment!==null&&(jt.envMapIntensity.value=I.environmentIntensity),Bt&&(nt.setValue(C,"toneMappingExposure",E.toneMappingExposure),Me.needsLights&&nu(jt,Ii),ee&&B.fog===!0&&ce.refreshFogUniforms(jt,ee),ce.refreshMaterialUniforms(jt,B,k,Q,d.state.transmissionRenderTarget[x.id]),hr.upload(C,ya(Me),jt,R)),B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(hr.upload(C,ya(Me),jt,R),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&nt.setValue(C,"center",U.center),nt.setValue(C,"modelViewMatrix",U.modelViewMatrix),nt.setValue(C,"normalMatrix",U.normalMatrix),nt.setValue(C,"modelMatrix",U.matrixWorld),B.isShaderMaterial||B.isRawShaderMaterial){const wt=B.uniformsGroups;for(let Pt=0,kr=wt.length;Pt<kr;Pt++){const kn=wt[Pt];D.update(kn,rn),D.bind(kn,rn)}}return rn}function nu(x,I){x.ambientLightColor.needsUpdate=I,x.lightProbe.needsUpdate=I,x.directionalLights.needsUpdate=I,x.directionalLightShadows.needsUpdate=I,x.pointLights.needsUpdate=I,x.pointLightShadows.needsUpdate=I,x.spotLights.needsUpdate=I,x.spotLightShadows.needsUpdate=I,x.rectAreaLights.needsUpdate=I,x.hemisphereLights.needsUpdate=I}function iu(x){return x.isMeshLambertMaterial||x.isMeshToonMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isShadowMaterial||x.isShaderMaterial&&x.lights===!0}this.getActiveCubeFace=function(){return y},this.getActiveMipmapLevel=function(){return b},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(x,I,O){const B=xe.get(x);B.__autoAllocateDepthBuffer=x.resolveDepthBuffer===!1,B.__autoAllocateDepthBuffer===!1&&(B.__useRenderToTexture=!1),xe.get(x.texture).__webglTexture=I,xe.get(x.depthTexture).__webglTexture=B.__autoAllocateDepthBuffer?void 0:O,B.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(x,I){const O=xe.get(x);O.__webglFramebuffer=I,O.__useDefaultFramebuffer=I===void 0};const ru=C.createFramebuffer();this.setRenderTarget=function(x,I=0,O=0){P=x,y=I,b=O;let B=!0,U=null,ee=!1,oe=!1;if(x){const ge=xe.get(x);if(ge.__useDefaultFramebuffer!==void 0)Ee.bindFramebuffer(C.FRAMEBUFFER,null),B=!1;else if(ge.__webglFramebuffer===void 0)R.setupRenderTarget(x);else if(ge.__hasExternalTextures)R.rebindTextures(x,xe.get(x.texture).__webglTexture,xe.get(x.depthTexture).__webglTexture);else if(x.depthBuffer){const Te=x.depthTexture;if(ge.__boundDepthTexture!==Te){if(Te!==null&&xe.has(Te)&&(x.width!==Te.image.width||x.height!==Te.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(x)}}const Pe=x.texture;(Pe.isData3DTexture||Pe.isDataArrayTexture||Pe.isCompressedArrayTexture)&&(oe=!0);const we=xe.get(x).__webglFramebuffer;x.isWebGLCubeRenderTarget?(Array.isArray(we[I])?U=we[I][O]:U=we[I],ee=!0):x.samples>0&&R.useMultisampledRTT(x)===!1?U=xe.get(x).__webglMultisampledFramebuffer:Array.isArray(we)?U=we[O]:U=we,L.copy(x.viewport),G.copy(x.scissor),F=x.scissorTest}else L.copy(ae).multiplyScalar(k).floor(),G.copy(Ae).multiplyScalar(k).floor(),F=Qe;if(O!==0&&(U=ru),Ee.bindFramebuffer(C.FRAMEBUFFER,U)&&B&&Ee.drawBuffers(x,U),Ee.viewport(L),Ee.scissor(G),Ee.setScissorTest(F),ee){const ge=xe.get(x.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+I,ge.__webglTexture,O)}else if(oe){const ge=xe.get(x.texture),Pe=I;C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,ge.__webglTexture,O,Pe)}else if(x!==null&&O!==0){const ge=xe.get(x.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,ge.__webglTexture,O)}v=-1},this.readRenderTargetPixels=function(x,I,O,B,U,ee,oe){if(!(x&&x.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let he=xe.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&oe!==void 0&&(he=he[oe]),he){Ee.bindFramebuffer(C.FRAMEBUFFER,he);try{const ge=x.texture,Pe=ge.format,we=ge.type;if(!Fe.textureFormatReadable(Pe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Fe.textureTypeReadable(we)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=x.width-B&&O>=0&&O<=x.height-U&&C.readPixels(I,O,B,U,De.convert(Pe),De.convert(we),ee)}finally{const ge=P!==null?xe.get(P).__webglFramebuffer:null;Ee.bindFramebuffer(C.FRAMEBUFFER,ge)}}},this.readRenderTargetPixelsAsync=async function(x,I,O,B,U,ee,oe){if(!(x&&x.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let he=xe.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&oe!==void 0&&(he=he[oe]),he)if(I>=0&&I<=x.width-B&&O>=0&&O<=x.height-U){Ee.bindFramebuffer(C.FRAMEBUFFER,he);const ge=x.texture,Pe=ge.format,we=ge.type;if(!Fe.textureFormatReadable(Pe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Fe.textureTypeReadable(we))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Te=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,Te),C.bufferData(C.PIXEL_PACK_BUFFER,ee.byteLength,C.STREAM_READ),C.readPixels(I,O,B,U,De.convert(Pe),De.convert(we),0);const Ve=P!==null?xe.get(P).__webglFramebuffer:null;Ee.bindFramebuffer(C.FRAMEBUFFER,Ve);const Ye=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await fu(C,Ye,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,Te),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,ee),C.deleteBuffer(Te),C.deleteSync(Ye),ee}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(x,I=null,O=0){const B=Math.pow(2,-O),U=Math.floor(x.image.width*B),ee=Math.floor(x.image.height*B),oe=I!==null?I.x:0,he=I!==null?I.y:0;R.setTexture2D(x,0),C.copyTexSubImage2D(C.TEXTURE_2D,O,0,0,oe,he,U,ee),Ee.unbindTexture()};const su=C.createFramebuffer(),au=C.createFramebuffer();this.copyTextureToTexture=function(x,I,O=null,B=null,U=0,ee=null){ee===null&&(U!==0?(ur("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ee=U,U=0):ee=0);let oe,he,ge,Pe,we,Te,Ve,Ye,mt;const ct=x.isCompressedTexture?x.mipmaps[ee]:x.image;if(O!==null)oe=O.max.x-O.min.x,he=O.max.y-O.min.y,ge=O.isBox3?O.max.z-O.min.z:1,Pe=O.min.x,we=O.min.y,Te=O.isBox3?O.min.z:0;else{const $t=Math.pow(2,-U);oe=Math.floor(ct.width*$t),he=Math.floor(ct.height*$t),x.isDataArrayTexture?ge=ct.depth:x.isData3DTexture?ge=Math.floor(ct.depth*$t):ge=1,Pe=0,we=0,Te=0}B!==null?(Ve=B.x,Ye=B.y,mt=B.z):(Ve=0,Ye=0,mt=0);const We=De.convert(I.format),Me=De.convert(I.type);let Et;I.isData3DTexture?(R.setTexture3D(I,0),Et=C.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(R.setTexture2DArray(I,0),Et=C.TEXTURE_2D_ARRAY):(R.setTexture2D(I,0),Et=C.TEXTURE_2D),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,I.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,I.unpackAlignment);const qe=C.getParameter(C.UNPACK_ROW_LENGTH),rn=C.getParameter(C.UNPACK_IMAGE_HEIGHT),di=C.getParameter(C.UNPACK_SKIP_PIXELS),Bt=C.getParameter(C.UNPACK_SKIP_ROWS),Ii=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,ct.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,ct.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Pe),C.pixelStorei(C.UNPACK_SKIP_ROWS,we),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Te);const nt=x.isDataArrayTexture||x.isData3DTexture,jt=I.isDataArrayTexture||I.isData3DTexture;if(x.isDepthTexture){const $t=xe.get(x),wt=xe.get(I),Pt=xe.get($t.__renderTarget),kr=xe.get(wt.__renderTarget);Ee.bindFramebuffer(C.READ_FRAMEBUFFER,Pt.__webglFramebuffer),Ee.bindFramebuffer(C.DRAW_FRAMEBUFFER,kr.__webglFramebuffer);for(let kn=0;kn<ge;kn++)nt&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,xe.get(x).__webglTexture,U,Te+kn),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,xe.get(I).__webglTexture,ee,mt+kn)),C.blitFramebuffer(Pe,we,oe,he,Ve,Ye,oe,he,C.DEPTH_BUFFER_BIT,C.NEAREST);Ee.bindFramebuffer(C.READ_FRAMEBUFFER,null),Ee.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(U!==0||x.isRenderTargetTexture||xe.has(x)){const $t=xe.get(x),wt=xe.get(I);Ee.bindFramebuffer(C.READ_FRAMEBUFFER,su),Ee.bindFramebuffer(C.DRAW_FRAMEBUFFER,au);for(let Pt=0;Pt<ge;Pt++)nt?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,$t.__webglTexture,U,Te+Pt):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,$t.__webglTexture,U),jt?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,wt.__webglTexture,ee,mt+Pt):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,wt.__webglTexture,ee),U!==0?C.blitFramebuffer(Pe,we,oe,he,Ve,Ye,oe,he,C.COLOR_BUFFER_BIT,C.NEAREST):jt?C.copyTexSubImage3D(Et,ee,Ve,Ye,mt+Pt,Pe,we,oe,he):C.copyTexSubImage2D(Et,ee,Ve,Ye,Pe,we,oe,he);Ee.bindFramebuffer(C.READ_FRAMEBUFFER,null),Ee.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else jt?x.isDataTexture||x.isData3DTexture?C.texSubImage3D(Et,ee,Ve,Ye,mt,oe,he,ge,We,Me,ct.data):I.isCompressedArrayTexture?C.compressedTexSubImage3D(Et,ee,Ve,Ye,mt,oe,he,ge,We,ct.data):C.texSubImage3D(Et,ee,Ve,Ye,mt,oe,he,ge,We,Me,ct):x.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,ee,Ve,Ye,oe,he,We,Me,ct.data):x.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,ee,Ve,Ye,ct.width,ct.height,We,ct.data):C.texSubImage2D(C.TEXTURE_2D,ee,Ve,Ye,oe,he,We,Me,ct);C.pixelStorei(C.UNPACK_ROW_LENGTH,qe),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,rn),C.pixelStorei(C.UNPACK_SKIP_PIXELS,di),C.pixelStorei(C.UNPACK_SKIP_ROWS,Bt),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Ii),ee===0&&I.generateMipmaps&&C.generateMipmap(Et),Ee.unbindTexture()},this.copyTextureToTexture3D=function(x,I,O=null,B=null,U=0){return ur('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(x,I,O,B,U)},this.initRenderTarget=function(x){xe.get(x).__webglFramebuffer===void 0&&R.setupRenderTarget(x)},this.initTexture=function(x){x.isCubeTexture?R.setTextureCube(x,0):x.isData3DTexture?R.setTexture3D(x,0):x.isDataArrayTexture||x.isCompressedArrayTexture?R.setTexture2DArray(x,0):R.setTexture2D(x,0),Ee.unbindTexture()},this.resetState=function(){y=0,b=0,P=null,Ee.reset(),Ze.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return du}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=ut._getDrawingBufferColorSpace(e),t.unpackColorSpace=ut._getUnpackColorSpace()}}function vn(i){if(i===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return i}function Xl(i,e){i.prototype=Object.create(e.prototype),i.prototype.constructor=i,i.__proto__=e}/*!
 * GSAP 3.13.0
 * https://gsap.com
 *
 * @license Copyright 2008-2025, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var Wt={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},Ri={duration:.5,overwrite:!1,delay:0},ta,Tt,it,dn=1e8,yt=1/dn,Ps=Math.PI*2,F_=Ps/4,B_=0,Kl=Math.sqrt,H_=Math.cos,G_=Math.sin,xt=function(e){return typeof e=="string"},ft=function(e){return typeof e=="function"},An=function(e){return typeof e=="number"},na=function(e){return typeof e>"u"},pn=function(e){return typeof e=="object"},It=function(e){return e!==!1},ia=function(){return typeof window<"u"},cr=function(e){return ft(e)||xt(e)},Yl=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},bt=Array.isArray,Ls=/(?:-?\.?\d|\.)+/gi,ql=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,gi=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,ns=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,jl=/[+-]=-?[.\d]+/,$l=/[^,'"\[\]\s]+/gi,k_=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,at,an,Ds,ra,Kt={},Ar={},Zl,Ql=function(e){return(Ar=yi(e,Kt))&&Ft},sa=function(e,t){return console.warn("Invalid property",e,"set to",t,"Missing plugin? gsap.registerPlugin()")},ji=function(e,t){return!t&&console.warn(e)},Jl=function(e,t){return e&&(Kt[e]=t)&&Ar&&(Ar[e]=t)||Kt},$i=function(){return 0},V_={suppressEvents:!0,isStart:!0,kill:!1},pr={suppressEvents:!0,kill:!1},z_={suppressEvents:!0},aa={},In=[],Is={},ec,Gt={},is={},Oo=30,mr=[],oa="",la=function(e){var t=e[0],n,r;if(pn(t)||ft(t)||(e=[e]),!(n=(t._gsap||{}).harness)){for(r=mr.length;r--&&!mr[r].targetTest(t););n=mr[r]}for(r=e.length;r--;)e[r]&&(e[r]._gsap||(e[r]._gsap=new Ac(e[r],n)))||e.splice(r,1);return e},ii=function(e){return e._gsap||la(Jt(e))[0]._gsap},tc=function(e,t,n){return(n=e[t])&&ft(n)?e[t]():na(n)&&e.getAttribute&&e.getAttribute(t)||n},Ut=function(e,t){return(e=e.split(",")).forEach(t)||e},pt=function(e){return Math.round(e*1e5)/1e5||0},gt=function(e){return Math.round(e*1e7)/1e7||0},Si=function(e,t){var n=t.charAt(0),r=parseFloat(t.substr(2));return e=parseFloat(e),n==="+"?e+r:n==="-"?e-r:n==="*"?e*r:e/r},W_=function(e,t){for(var n=t.length,r=0;e.indexOf(t[r])<0&&++r<n;);return r<n},Rr=function(){var e=In.length,t=In.slice(0),n,r;for(Is={},In.length=0,n=0;n<e;n++)r=t[n],r&&r._lazy&&(r.render(r._lazy[0],r._lazy[1],!0)._lazy=0)},ca=function(e){return!!(e._initted||e._startAt||e.add)},nc=function(e,t,n,r){In.length&&!Tt&&Rr(),e.render(t,n,!!(Tt&&t<0&&ca(e))),In.length&&!Tt&&Rr()},ic=function(e){var t=parseFloat(e);return(t||t===0)&&(e+"").match($l).length<2?t:xt(e)?e.trim():e},rc=function(e){return e},Yt=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},X_=function(e){return function(t,n){for(var r in n)r in t||r==="duration"&&e||r==="ease"||(t[r]=n[r])}},yi=function(e,t){for(var n in t)e[n]=t[n];return e},Fo=function i(e,t){for(var n in t)n!=="__proto__"&&n!=="constructor"&&n!=="prototype"&&(e[n]=pn(t[n])?i(e[n]||(e[n]={}),t[n]):t[n]);return e},yr=function(e,t){var n={},r;for(r in e)r in t||(n[r]=e[r]);return n},Vi=function(e){var t=e.parent||at,n=e.keyframes?X_(bt(e.keyframes)):Yt;if(It(e.inherit))for(;t;)n(e,t.vars.defaults),t=t.parent||t._dp;return e},K_=function(e,t){for(var n=e.length,r=n===t.length;r&&n--&&e[n]===t[n];);return n<0},sc=function(e,t,n,r,s){var a=e[r],o;if(s)for(o=t[s];a&&a[s]>o;)a=a._prev;return a?(t._next=a._next,a._next=t):(t._next=e[n],e[n]=t),t._next?t._next._prev=t:e[r]=t,t._prev=a,t.parent=t._dp=e,t},Or=function(e,t,n,r){n===void 0&&(n="_first"),r===void 0&&(r="_last");var s=t._prev,a=t._next;s?s._next=a:e[n]===t&&(e[n]=a),a?a._prev=s:e[r]===t&&(e[r]=s),t._next=t._prev=t.parent=null},Fn=function(e,t){e.parent&&(!t||e.parent.autoRemoveChildren)&&e.parent.remove&&e.parent.remove(e),e._act=0},ri=function(e,t){if(e&&(!t||t._end>e._dur||t._start<0))for(var n=e;n;)n._dirty=1,n=n.parent;return e},Y_=function(e){for(var t=e.parent;t&&t.parent;)t._dirty=1,t.totalDuration(),t=t.parent;return e},Us=function(e,t,n,r){return e._startAt&&(Tt?e._startAt.revert(pr):e.vars.immediateRender&&!e.vars.autoRevert||e._startAt.render(t,!0,r))},q_=function i(e){return!e||e._ts&&i(e.parent)},Bo=function(e){return e._repeat?bi(e._tTime,e=e.duration()+e._rDelay)*e:0},bi=function(e,t){var n=Math.floor(e=gt(e/t));return e&&n===e?n-1:n},br=function(e,t){return(e-t._start)*t._ts+(t._ts>=0?0:t._dirty?t.totalDuration():t._tDur)},Fr=function(e){return e._end=gt(e._start+(e._tDur/Math.abs(e._ts||e._rts||yt)||0))},Br=function(e,t){var n=e._dp;return n&&n.smoothChildTiming&&e._ts&&(e._start=gt(n._time-(e._ts>0?t/e._ts:((e._dirty?e.totalDuration():e._tDur)-t)/-e._ts)),Fr(e),n._dirty||ri(n,e)),e},ac=function(e,t){var n;if((t._time||!t._dur&&t._initted||t._start<e._time&&(t._dur||!t.add))&&(n=br(e.rawTime(),t),(!t._dur||ir(0,t.totalDuration(),n)-t._tTime>yt)&&t.render(n,!0)),ri(e,t)._dp&&e._initted&&e._time>=e._dur&&e._ts){if(e._dur<e.duration())for(n=e;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;e._zTime=-1e-8}},cn=function(e,t,n,r){return t.parent&&Fn(t),t._start=gt((An(n)?n:n||e!==at?Zt(e,n,t):e._time)+t._delay),t._end=gt(t._start+(t.totalDuration()/Math.abs(t.timeScale())||0)),sc(e,t,"_first","_last",e._sort?"_start":0),Ns(t)||(e._recent=t),r||ac(e,t),e._ts<0&&Br(e,e._tTime),e},oc=function(e,t){return(Kt.ScrollTrigger||sa("scrollTrigger",t))&&Kt.ScrollTrigger.create(t,e)},lc=function(e,t,n,r,s){if(fa(e,t,s),!e._initted)return 1;if(!n&&e._pt&&!Tt&&(e._dur&&e.vars.lazy!==!1||!e._dur&&e.vars.lazy)&&ec!==kt.frame)return In.push(e),e._lazy=[s,r],1},j_=function i(e){var t=e.parent;return t&&t._ts&&t._initted&&!t._lock&&(t.rawTime()<0||i(t))},Ns=function(e){var t=e.data;return t==="isFromStart"||t==="isStart"},$_=function(e,t,n,r){var s=e.ratio,a=t<0||!t&&(!e._start&&j_(e)&&!(!e._initted&&Ns(e))||(e._ts<0||e._dp._ts<0)&&!Ns(e))?0:1,o=e._rDelay,l=0,c,u,f;if(o&&e._repeat&&(l=ir(0,e._tDur,t),u=bi(l,o),e._yoyo&&u&1&&(a=1-a),u!==bi(e._tTime,o)&&(s=1-a,e.vars.repeatRefresh&&e._initted&&e.invalidate())),a!==s||Tt||r||e._zTime===yt||!t&&e._zTime){if(!e._initted&&lc(e,t,r,n,l))return;for(f=e._zTime,e._zTime=t||(n?yt:0),n||(n=t&&!f),e.ratio=a,e._from&&(a=1-a),e._time=0,e._tTime=l,c=e._pt;c;)c.r(a,c.d),c=c._next;t<0&&Us(e,t,n,!0),e._onUpdate&&!n&&Vt(e,"onUpdate"),l&&e._repeat&&!n&&e.parent&&Vt(e,"onRepeat"),(t>=e._tDur||t<0)&&e.ratio===a&&(a&&Fn(e,1),!n&&!Tt&&(Vt(e,a?"onComplete":"onReverseComplete",!0),e._prom&&e._prom()))}else e._zTime||(e._zTime=t)},Z_=function(e,t,n){var r;if(n>t)for(r=e._first;r&&r._start<=n;){if(r.data==="isPause"&&r._start>t)return r;r=r._next}else for(r=e._last;r&&r._start>=n;){if(r.data==="isPause"&&r._start<t)return r;r=r._prev}},wi=function(e,t,n,r){var s=e._repeat,a=gt(t)||0,o=e._tTime/e._tDur;return o&&!r&&(e._time*=a/e._dur),e._dur=a,e._tDur=s?s<0?1e10:gt(a*(s+1)+e._rDelay*s):a,o>0&&!r&&Br(e,e._tTime=e._tDur*o),e.parent&&Fr(e),n||ri(e.parent,e),e},Ho=function(e){return e instanceof Ct?ri(e):wi(e,e._dur)},Q_={_start:0,endTime:$i,totalDuration:$i},Zt=function i(e,t,n){var r=e.labels,s=e._recent||Q_,a=e.duration()>=dn?s.endTime(!1):e._dur,o,l,c;return xt(t)&&(isNaN(t)||t in r)?(l=t.charAt(0),c=t.substr(-1)==="%",o=t.indexOf("="),l==="<"||l===">"?(o>=0&&(t=t.replace(/=/,"")),(l==="<"?s._start:s.endTime(s._repeat>=0))+(parseFloat(t.substr(1))||0)*(c?(o<0?s:n).totalDuration()/100:1)):o<0?(t in r||(r[t]=a),r[t]):(l=parseFloat(t.charAt(o-1)+t.substr(o+1)),c&&n&&(l=l/100*(bt(n)?n[0]:n).totalDuration()),o>1?i(e,t.substr(0,o-1),n)+l:a+l)):t==null?a:+t},zi=function(e,t,n){var r=An(t[1]),s=(r?2:1)+(e<2?0:1),a=t[s],o,l;if(r&&(a.duration=t[1]),a.parent=n,e){for(o=a,l=n;l&&!("immediateRender"in o);)o=l.vars.defaults||{},l=It(l.vars.inherit)&&l.parent;a.immediateRender=It(o.immediateRender),e<2?a.runBackwards=1:a.startAt=t[s-1]}return new _t(t[0],a,t[s+1])},Hn=function(e,t){return e||e===0?t(e):t},ir=function(e,t,n){return n<e?e:n>t?t:n},At=function(e,t){return!xt(e)||!(t=k_.exec(e))?"":t[1]},J_=function(e,t,n){return Hn(n,function(r){return ir(e,t,r)})},Os=[].slice,cc=function(e,t){return e&&pn(e)&&"length"in e&&(!t&&!e.length||e.length-1 in e&&pn(e[0]))&&!e.nodeType&&e!==an},eg=function(e,t,n){return n===void 0&&(n=[]),e.forEach(function(r){var s;return xt(r)&&!t||cc(r,1)?(s=n).push.apply(s,Jt(r)):n.push(r)})||n},Jt=function(e,t,n){return it&&!t&&it.selector?it.selector(e):xt(e)&&!n&&(Ds||!Ci())?Os.call((t||ra).querySelectorAll(e),0):bt(e)?eg(e,n):cc(e)?Os.call(e,0):e?[e]:[]},Fs=function(e){return e=Jt(e)[0]||ji("Invalid scope")||{},function(t){var n=e.current||e.nativeElement||e;return Jt(t,n.querySelectorAll?n:n===e?ji("Invalid scope")||ra.createElement("div"):e)}},uc=function(e){return e.sort(function(){return .5-Math.random()})},fc=function(e){if(ft(e))return e;var t=pn(e)?e:{each:e},n=si(t.ease),r=t.from||0,s=parseFloat(t.base)||0,a={},o=r>0&&r<1,l=isNaN(r)||o,c=t.axis,u=r,f=r;return xt(r)?u=f={center:.5,edges:.5,end:1}[r]||0:!o&&l&&(u=r[0],f=r[1]),function(p,m,S){var _=(S||t).length,h=a[_],d,M,A,E,w,y,b,P,v;if(!h){if(v=t.grid==="auto"?0:(t.grid||[1,dn])[1],!v){for(b=-1e8;b<(b=S[v++].getBoundingClientRect().left)&&v<_;);v<_&&v--}for(h=a[_]=[],d=l?Math.min(v,_)*u-.5:r%v,M=v===dn?0:l?_*f/v-.5:r/v|0,b=0,P=dn,y=0;y<_;y++)A=y%v-d,E=M-(y/v|0),h[y]=w=c?Math.abs(c==="y"?E:A):Kl(A*A+E*E),w>b&&(b=w),w<P&&(P=w);r==="random"&&uc(h),h.max=b-P,h.min=P,h.v=_=(parseFloat(t.amount)||parseFloat(t.each)*(v>_?_-1:c?c==="y"?_/v:v:Math.max(v,_/v))||0)*(r==="edges"?-1:1),h.b=_<0?s-_:s,h.u=At(t.amount||t.each)||0,n=n&&_<0?Ec(n):n}return _=(h[p]-h.min)/h.max||0,gt(h.b+(n?n(_):_)*h.v)+h.u}},Bs=function(e){var t=Math.pow(10,((e+"").split(".")[1]||"").length);return function(n){var r=gt(Math.round(parseFloat(n)/e)*e*t);return(r-r%1)/t+(An(n)?0:At(n))}},dc=function(e,t){var n=bt(e),r,s;return!n&&pn(e)&&(r=n=e.radius||dn,e.values?(e=Jt(e.values),(s=!An(e[0]))&&(r*=r)):e=Bs(e.increment)),Hn(t,n?ft(e)?function(a){return s=e(a),Math.abs(s-a)<=r?s:a}:function(a){for(var o=parseFloat(s?a.x:a),l=parseFloat(s?a.y:0),c=dn,u=0,f=e.length,p,m;f--;)s?(p=e[f].x-o,m=e[f].y-l,p=p*p+m*m):p=Math.abs(e[f]-o),p<c&&(c=p,u=f);return u=!r||c<=r?e[u]:a,s||u===a||An(a)?u:u+At(a)}:Bs(e))},hc=function(e,t,n,r){return Hn(bt(e)?!t:n===!0?!!(n=0):!r,function(){return bt(e)?e[~~(Math.random()*e.length)]:(n=n||1e-5)&&(r=n<1?Math.pow(10,(n+"").length-2):1)&&Math.floor(Math.round((e-n/2+Math.random()*(t-e+n*.99))/n)*n*r)/r})},tg=function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];return function(r){return t.reduce(function(s,a){return a(s)},r)}},ng=function(e,t){return function(n){return e(parseFloat(n))+(t||At(n))}},ig=function(e,t,n){return mc(e,t,0,1,n)},pc=function(e,t,n){return Hn(n,function(r){return e[~~t(r)]})},rg=function i(e,t,n){var r=t-e;return bt(e)?pc(e,i(0,e.length),t):Hn(n,function(s){return(r+(s-e)%r)%r+e})},sg=function i(e,t,n){var r=t-e,s=r*2;return bt(e)?pc(e,i(0,e.length-1),t):Hn(n,function(a){return a=(s+(a-e)%s)%s||0,e+(a>r?s-a:a)})},Zi=function(e){for(var t=0,n="",r,s,a,o;~(r=e.indexOf("random(",t));)a=e.indexOf(")",r),o=e.charAt(r+7)==="[",s=e.substr(r+7,a-r-7).match(o?$l:Ls),n+=e.substr(t,r-t)+hc(o?s:+s[0],o?0:+s[1],+s[2]||1e-5),t=a+1;return n+e.substr(t,e.length-t)},mc=function(e,t,n,r,s){var a=t-e,o=r-n;return Hn(s,function(l){return n+((l-e)/a*o||0)})},ag=function i(e,t,n,r){var s=isNaN(e+t)?0:function(m){return(1-m)*e+m*t};if(!s){var a=xt(e),o={},l,c,u,f,p;if(n===!0&&(r=1)&&(n=null),a)e={p:e},t={p:t};else if(bt(e)&&!bt(t)){for(u=[],f=e.length,p=f-2,c=1;c<f;c++)u.push(i(e[c-1],e[c]));f--,s=function(S){S*=f;var _=Math.min(p,~~S);return u[_](S-_)},n=t}else r||(e=yi(bt(e)?[]:{},e));if(!u){for(l in t)ua.call(o,e,l,"get",t[l]);s=function(S){return pa(S,o)||(a?e.p:e)}}}return Hn(n,s)},Go=function(e,t,n){var r=e.labels,s=dn,a,o,l;for(a in r)o=r[a]-t,o<0==!!n&&o&&s>(o=Math.abs(o))&&(l=a,s=o);return l},Vt=function(e,t,n){var r=e.vars,s=r[t],a=it,o=e._ctx,l,c,u;if(s)return l=r[t+"Params"],c=r.callbackScope||e,n&&In.length&&Rr(),o&&(it=o),u=l?s.apply(c,l):s.call(c),it=a,u},Hi=function(e){return Fn(e),e.scrollTrigger&&e.scrollTrigger.kill(!!Tt),e.progress()<1&&Vt(e,"onInterrupt"),e},vi,_c=[],gc=function(e){if(e)if(e=!e.name&&e.default||e,ia()||e.headless){var t=e.name,n=ft(e),r=t&&!n&&e.init?function(){this._props=[]}:e,s={init:$i,render:pa,add:ua,kill:Tg,modifier:Eg,rawVars:0},a={targetTest:0,get:0,getSetter:ha,aliases:{},register:0};if(Ci(),e!==r){if(Gt[t])return;Yt(r,Yt(yr(e,s),a)),yi(r.prototype,yi(s,yr(e,a))),Gt[r.prop=t]=r,e.targetTest&&(mr.push(r),aa[t]=1),t=(t==="css"?"CSS":t.charAt(0).toUpperCase()+t.substr(1))+"Plugin"}Jl(t,r),e.register&&e.register(Ft,r,Nt)}else _c.push(e)},$e=255,Gi={aqua:[0,$e,$e],lime:[0,$e,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,$e],navy:[0,0,128],white:[$e,$e,$e],olive:[128,128,0],yellow:[$e,$e,0],orange:[$e,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[$e,0,0],pink:[$e,192,203],cyan:[0,$e,$e],transparent:[$e,$e,$e,0]},rs=function(e,t,n){return e+=e<0?1:e>1?-1:0,(e*6<1?t+(n-t)*e*6:e<.5?n:e*3<2?t+(n-t)*(2/3-e)*6:t)*$e+.5|0},vc=function(e,t,n){var r=e?An(e)?[e>>16,e>>8&$e,e&$e]:0:Gi.black,s,a,o,l,c,u,f,p,m,S;if(!r){if(e.substr(-1)===","&&(e=e.substr(0,e.length-1)),Gi[e])r=Gi[e];else if(e.charAt(0)==="#"){if(e.length<6&&(s=e.charAt(1),a=e.charAt(2),o=e.charAt(3),e="#"+s+s+a+a+o+o+(e.length===5?e.charAt(4)+e.charAt(4):"")),e.length===9)return r=parseInt(e.substr(1,6),16),[r>>16,r>>8&$e,r&$e,parseInt(e.substr(7),16)/255];e=parseInt(e.substr(1),16),r=[e>>16,e>>8&$e,e&$e]}else if(e.substr(0,3)==="hsl"){if(r=S=e.match(Ls),!t)l=+r[0]%360/360,c=+r[1]/100,u=+r[2]/100,a=u<=.5?u*(c+1):u+c-u*c,s=u*2-a,r.length>3&&(r[3]*=1),r[0]=rs(l+1/3,s,a),r[1]=rs(l,s,a),r[2]=rs(l-1/3,s,a);else if(~e.indexOf("="))return r=e.match(ql),n&&r.length<4&&(r[3]=1),r}else r=e.match(Ls)||Gi.transparent;r=r.map(Number)}return t&&!S&&(s=r[0]/$e,a=r[1]/$e,o=r[2]/$e,f=Math.max(s,a,o),p=Math.min(s,a,o),u=(f+p)/2,f===p?l=c=0:(m=f-p,c=u>.5?m/(2-f-p):m/(f+p),l=f===s?(a-o)/m+(a<o?6:0):f===a?(o-s)/m+2:(s-a)/m+4,l*=60),r[0]=~~(l+.5),r[1]=~~(c*100+.5),r[2]=~~(u*100+.5)),n&&r.length<4&&(r[3]=1),r},Sc=function(e){var t=[],n=[],r=-1;return e.split(Un).forEach(function(s){var a=s.match(gi)||[];t.push.apply(t,a),n.push(r+=a.length+1)}),t.c=n,t},ko=function(e,t,n){var r="",s=(e+r).match(Un),a=t?"hsla(":"rgba(",o=0,l,c,u,f;if(!s)return e;if(s=s.map(function(p){return(p=vc(p,t,1))&&a+(t?p[0]+","+p[1]+"%,"+p[2]+"%,"+p[3]:p.join(","))+")"}),n&&(u=Sc(e),l=n.c,l.join(r)!==u.c.join(r)))for(c=e.replace(Un,"1").split(gi),f=c.length-1;o<f;o++)r+=c[o]+(~l.indexOf(o)?s.shift()||a+"0,0,0,0)":(u.length?u:s.length?s:n).shift());if(!c)for(c=e.split(Un),f=c.length-1;o<f;o++)r+=c[o]+s[o];return r+c[f]},Un=function(){var i="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",e;for(e in Gi)i+="|"+e+"\\b";return new RegExp(i+")","gi")}(),og=/hsl[a]?\(/,xc=function(e){var t=e.join(" "),n;if(Un.lastIndex=0,Un.test(t))return n=og.test(t),e[1]=ko(e[1],n),e[0]=ko(e[0],n,Sc(e[1])),!0},Qi,kt=function(){var i=Date.now,e=500,t=33,n=i(),r=n,s=1e3/240,a=s,o=[],l,c,u,f,p,m,S=function _(h){var d=i()-r,M=h===!0,A,E,w,y;if((d>e||d<0)&&(n+=d-t),r+=d,w=r-n,A=w-a,(A>0||M)&&(y=++f.frame,p=w-f.time*1e3,f.time=w=w/1e3,a+=A+(A>=s?4:s-A),E=1),M||(l=c(_)),E)for(m=0;m<o.length;m++)o[m](w,p,y,h)};return f={time:0,frame:0,tick:function(){S(!0)},deltaRatio:function(h){return p/(1e3/(h||60))},wake:function(){Zl&&(!Ds&&ia()&&(an=Ds=window,ra=an.document||{},Kt.gsap=Ft,(an.gsapVersions||(an.gsapVersions=[])).push(Ft.version),Ql(Ar||an.GreenSockGlobals||!an.gsap&&an||{}),_c.forEach(gc)),u=typeof requestAnimationFrame<"u"&&requestAnimationFrame,l&&f.sleep(),c=u||function(h){return setTimeout(h,a-f.time*1e3+1|0)},Qi=1,S(2))},sleep:function(){(u?cancelAnimationFrame:clearTimeout)(l),Qi=0,c=$i},lagSmoothing:function(h,d){e=h||1/0,t=Math.min(d||33,e)},fps:function(h){s=1e3/(h||240),a=f.time*1e3+s},add:function(h,d,M){var A=d?function(E,w,y,b){h(E,w,y,b),f.remove(A)}:h;return f.remove(h),o[M?"unshift":"push"](A),Ci(),A},remove:function(h,d){~(d=o.indexOf(h))&&o.splice(d,1)&&m>=d&&m--},_listeners:o},f}(),Ci=function(){return!Qi&&kt.wake()},Ne={},lg=/^[\d.\-M][\d.\-,\s]/,cg=/["']/g,ug=function(e){for(var t={},n=e.substr(1,e.length-3).split(":"),r=n[0],s=1,a=n.length,o,l,c;s<a;s++)l=n[s],o=s!==a-1?l.lastIndexOf(","):l.length,c=l.substr(0,o),t[r]=isNaN(c)?c.replace(cg,"").trim():+c,r=l.substr(o+1).trim();return t},fg=function(e){var t=e.indexOf("(")+1,n=e.indexOf(")"),r=e.indexOf("(",t);return e.substring(t,~r&&r<n?e.indexOf(")",n+1):n)},dg=function(e){var t=(e+"").split("("),n=Ne[t[0]];return n&&t.length>1&&n.config?n.config.apply(null,~e.indexOf("{")?[ug(t[1])]:fg(e).split(",").map(ic)):Ne._CE&&lg.test(e)?Ne._CE("",e):n},Ec=function(e){return function(t){return 1-e(1-t)}},Tc=function i(e,t){for(var n=e._first,r;n;)n instanceof Ct?i(n,t):n.vars.yoyoEase&&(!n._yoyo||!n._repeat)&&n._yoyo!==t&&(n.timeline?i(n.timeline,t):(r=n._ease,n._ease=n._yEase,n._yEase=r,n._yoyo=t)),n=n._next},si=function(e,t){return e&&(ft(e)?e:Ne[e]||dg(e))||t},fi=function(e,t,n,r){n===void 0&&(n=function(l){return 1-t(1-l)}),r===void 0&&(r=function(l){return l<.5?t(l*2)/2:1-t((1-l)*2)/2});var s={easeIn:t,easeOut:n,easeInOut:r},a;return Ut(e,function(o){Ne[o]=Kt[o]=s,Ne[a=o.toLowerCase()]=n;for(var l in s)Ne[a+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=Ne[o+"."+l]=s[l]}),s},Mc=function(e){return function(t){return t<.5?(1-e(1-t*2))/2:.5+e((t-.5)*2)/2}},ss=function i(e,t,n){var r=t>=1?t:1,s=(n||(e?.3:.45))/(t<1?t:1),a=s/Ps*(Math.asin(1/r)||0),o=function(u){return u===1?1:r*Math.pow(2,-10*u)*G_((u-a)*s)+1},l=e==="out"?o:e==="in"?function(c){return 1-o(1-c)}:Mc(o);return s=Ps/s,l.config=function(c,u){return i(e,c,u)},l},as=function i(e,t){t===void 0&&(t=1.70158);var n=function(a){return a?--a*a*((t+1)*a+t)+1:0},r=e==="out"?n:e==="in"?function(s){return 1-n(1-s)}:Mc(n);return r.config=function(s){return i(e,s)},r};Ut("Linear,Quad,Cubic,Quart,Quint,Strong",function(i,e){var t=e<5?e+1:e;fi(i+",Power"+(t-1),e?function(n){return Math.pow(n,t)}:function(n){return n},function(n){return 1-Math.pow(1-n,t)},function(n){return n<.5?Math.pow(n*2,t)/2:1-Math.pow((1-n)*2,t)/2})});Ne.Linear.easeNone=Ne.none=Ne.Linear.easeIn;fi("Elastic",ss("in"),ss("out"),ss());(function(i,e){var t=1/e,n=2*t,r=2.5*t,s=function(o){return o<t?i*o*o:o<n?i*Math.pow(o-1.5/e,2)+.75:o<r?i*(o-=2.25/e)*o+.9375:i*Math.pow(o-2.625/e,2)+.984375};fi("Bounce",function(a){return 1-s(1-a)},s)})(7.5625,2.75);fi("Expo",function(i){return Math.pow(2,10*(i-1))*i+i*i*i*i*i*i*(1-i)});fi("Circ",function(i){return-(Kl(1-i*i)-1)});fi("Sine",function(i){return i===1?1:-H_(i*F_)+1});fi("Back",as("in"),as("out"),as());Ne.SteppedEase=Ne.steps=Kt.SteppedEase={config:function(e,t){e===void 0&&(e=1);var n=1/e,r=e+(t?0:1),s=t?1:0,a=1-yt;return function(o){return((r*ir(0,a,o)|0)+s)*n}}};Ri.ease=Ne["quad.out"];Ut("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(i){return oa+=i+","+i+"Params,"});var Ac=function(e,t){this.id=B_++,e._gsap=this,this.target=e,this.harness=t,this.get=t?t.get:tc,this.set=t?t.getSetter:ha},Ji=function(){function i(t){this.vars=t,this._delay=+t.delay||0,(this._repeat=t.repeat===1/0?-2:t.repeat||0)&&(this._rDelay=t.repeatDelay||0,this._yoyo=!!t.yoyo||!!t.yoyoEase),this._ts=1,wi(this,+t.duration,1,1),this.data=t.data,it&&(this._ctx=it,it.data.push(this)),Qi||kt.wake()}var e=i.prototype;return e.delay=function(n){return n||n===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+n-this._delay),this._delay=n,this):this._delay},e.duration=function(n){return arguments.length?this.totalDuration(this._repeat>0?n+(n+this._rDelay)*this._repeat:n):this.totalDuration()&&this._dur},e.totalDuration=function(n){return arguments.length?(this._dirty=0,wi(this,this._repeat<0?n:(n-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},e.totalTime=function(n,r){if(Ci(),!arguments.length)return this._tTime;var s=this._dp;if(s&&s.smoothChildTiming&&this._ts){for(Br(this,n),!s._dp||s.parent||ac(s,this);s&&s.parent;)s.parent._time!==s._start+(s._ts>=0?s._tTime/s._ts:(s.totalDuration()-s._tTime)/-s._ts)&&s.totalTime(s._tTime,!0),s=s.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&n<this._tDur||this._ts<0&&n>0||!this._tDur&&!n)&&cn(this._dp,this,this._start-this._delay)}return(this._tTime!==n||!this._dur&&!r||this._initted&&Math.abs(this._zTime)===yt||!n&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=n),nc(this,n,r)),this},e.time=function(n,r){return arguments.length?this.totalTime(Math.min(this.totalDuration(),n+Bo(this))%(this._dur+this._rDelay)||(n?this._dur:0),r):this._time},e.totalProgress=function(n,r){return arguments.length?this.totalTime(this.totalDuration()*n,r):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},e.progress=function(n,r){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-n:n)+Bo(this),r):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},e.iteration=function(n,r){var s=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(n-1)*s,r):this._repeat?bi(this._tTime,s)+1:1},e.timeScale=function(n,r){if(!arguments.length)return this._rts===-1e-8?0:this._rts;if(this._rts===n)return this;var s=this.parent&&this._ts?br(this.parent._time,this):this._tTime;return this._rts=+n||0,this._ts=this._ps||n===-1e-8?0:this._rts,this.totalTime(ir(-Math.abs(this._delay),this.totalDuration(),s),r!==!1),Fr(this),Y_(this)},e.paused=function(n){return arguments.length?(this._ps!==n&&(this._ps=n,n?(this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0):(Ci(),this._ts=this._rts,this.totalTime(this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,this.progress()===1&&Math.abs(this._zTime)!==yt&&(this._tTime-=yt)))),this):this._ps},e.startTime=function(n){if(arguments.length){this._start=n;var r=this.parent||this._dp;return r&&(r._sort||!this.parent)&&cn(r,this,n-this._delay),this}return this._start},e.endTime=function(n){return this._start+(It(n)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},e.rawTime=function(n){var r=this.parent||this._dp;return r?n&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?br(r.rawTime(n),this):this._tTime:this._tTime},e.revert=function(n){n===void 0&&(n=z_);var r=Tt;return Tt=n,ca(this)&&(this.timeline&&this.timeline.revert(n),this.totalTime(-.01,n.suppressEvents)),this.data!=="nested"&&n.kill!==!1&&this.kill(),Tt=r,this},e.globalTime=function(n){for(var r=this,s=arguments.length?n:r.rawTime();r;)s=r._start+s/(Math.abs(r._ts)||1),r=r._dp;return!this.parent&&this._sat?this._sat.globalTime(n):s},e.repeat=function(n){return arguments.length?(this._repeat=n===1/0?-2:n,Ho(this)):this._repeat===-2?1/0:this._repeat},e.repeatDelay=function(n){if(arguments.length){var r=this._time;return this._rDelay=n,Ho(this),r?this.time(r):this}return this._rDelay},e.yoyo=function(n){return arguments.length?(this._yoyo=n,this):this._yoyo},e.seek=function(n,r){return this.totalTime(Zt(this,n),It(r))},e.restart=function(n,r){return this.play().totalTime(n?-this._delay:0,It(r)),this._dur||(this._zTime=-1e-8),this},e.play=function(n,r){return n!=null&&this.seek(n,r),this.reversed(!1).paused(!1)},e.reverse=function(n,r){return n!=null&&this.seek(n||this.totalDuration(),r),this.reversed(!0).paused(!1)},e.pause=function(n,r){return n!=null&&this.seek(n,r),this.paused(!0)},e.resume=function(){return this.paused(!1)},e.reversed=function(n){return arguments.length?(!!n!==this.reversed()&&this.timeScale(-this._rts||(n?-1e-8:0)),this):this._rts<0},e.invalidate=function(){return this._initted=this._act=0,this._zTime=-1e-8,this},e.isActive=function(){var n=this.parent||this._dp,r=this._start,s;return!!(!n||this._ts&&this._initted&&n.isActive()&&(s=n.rawTime(!0))>=r&&s<this.endTime(!0)-yt)},e.eventCallback=function(n,r,s){var a=this.vars;return arguments.length>1?(r?(a[n]=r,s&&(a[n+"Params"]=s),n==="onUpdate"&&(this._onUpdate=r)):delete a[n],this):a[n]},e.then=function(n){var r=this;return new Promise(function(s){var a=ft(n)?n:rc,o=function(){var c=r.then;r.then=null,ft(a)&&(a=a(r))&&(a.then||a===r)&&(r.then=c),s(a),r.then=c};r._initted&&r.totalProgress()===1&&r._ts>=0||!r._tTime&&r._ts<0?o():r._prom=o})},e.kill=function(){Hi(this)},i}();Yt(Ji.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-1e-8,_prom:0,_ps:!1,_rts:1});var Ct=function(i){Xl(e,i);function e(n,r){var s;return n===void 0&&(n={}),s=i.call(this,n)||this,s.labels={},s.smoothChildTiming=!!n.smoothChildTiming,s.autoRemoveChildren=!!n.autoRemoveChildren,s._sort=It(n.sortChildren),at&&cn(n.parent||at,vn(s),r),n.reversed&&s.reverse(),n.paused&&s.paused(!0),n.scrollTrigger&&oc(vn(s),n.scrollTrigger),s}var t=e.prototype;return t.to=function(r,s,a){return zi(0,arguments,this),this},t.from=function(r,s,a){return zi(1,arguments,this),this},t.fromTo=function(r,s,a,o){return zi(2,arguments,this),this},t.set=function(r,s,a){return s.duration=0,s.parent=this,Vi(s).repeatDelay||(s.repeat=0),s.immediateRender=!!s.immediateRender,new _t(r,s,Zt(this,a),1),this},t.call=function(r,s,a){return cn(this,_t.delayedCall(0,r,s),a)},t.staggerTo=function(r,s,a,o,l,c,u){return a.duration=s,a.stagger=a.stagger||o,a.onComplete=c,a.onCompleteParams=u,a.parent=this,new _t(r,a,Zt(this,l)),this},t.staggerFrom=function(r,s,a,o,l,c,u){return a.runBackwards=1,Vi(a).immediateRender=It(a.immediateRender),this.staggerTo(r,s,a,o,l,c,u)},t.staggerFromTo=function(r,s,a,o,l,c,u,f){return o.startAt=a,Vi(o).immediateRender=It(o.immediateRender),this.staggerTo(r,s,o,l,c,u,f)},t.render=function(r,s,a){var o=this._time,l=this._dirty?this.totalDuration():this._tDur,c=this._dur,u=r<=0?0:gt(r),f=this._zTime<0!=r<0&&(this._initted||!c),p,m,S,_,h,d,M,A,E,w,y,b;if(this!==at&&u>l&&r>=0&&(u=l),u!==this._tTime||a||f){if(o!==this._time&&c&&(u+=this._time-o,r+=this._time-o),p=u,E=this._start,A=this._ts,d=!A,f&&(c||(o=this._zTime),(r||!s)&&(this._zTime=r)),this._repeat){if(y=this._yoyo,h=c+this._rDelay,this._repeat<-1&&r<0)return this.totalTime(h*100+r,s,a);if(p=gt(u%h),u===l?(_=this._repeat,p=c):(w=gt(u/h),_=~~w,_&&_===w&&(p=c,_--),p>c&&(p=c)),w=bi(this._tTime,h),!o&&this._tTime&&w!==_&&this._tTime-w*h-this._dur<=0&&(w=_),y&&_&1&&(p=c-p,b=1),_!==w&&!this._lock){var P=y&&w&1,v=P===(y&&_&1);if(_<w&&(P=!P),o=P?0:u%c?c:u,this._lock=1,this.render(o||(b?0:gt(_*h)),s,!c)._lock=0,this._tTime=u,!s&&this.parent&&Vt(this,"onRepeat"),this.vars.repeatRefresh&&!b&&(this.invalidate()._lock=1),o&&o!==this._time||d!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(c=this._dur,l=this._tDur,v&&(this._lock=2,o=P?c:-1e-4,this.render(o,!0),this.vars.repeatRefresh&&!b&&this.invalidate()),this._lock=0,!this._ts&&!d)return this;Tc(this,b)}}if(this._hasPause&&!this._forcing&&this._lock<2&&(M=Z_(this,gt(o),gt(p)),M&&(u-=p-(p=M._start))),this._tTime=u,this._time=p,this._act=!A,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=r,o=0),!o&&u&&!s&&!w&&(Vt(this,"onStart"),this._tTime!==u))return this;if(p>=o&&r>=0)for(m=this._first;m;){if(S=m._next,(m._act||p>=m._start)&&m._ts&&M!==m){if(m.parent!==this)return this.render(r,s,a);if(m.render(m._ts>0?(p-m._start)*m._ts:(m._dirty?m.totalDuration():m._tDur)+(p-m._start)*m._ts,s,a),p!==this._time||!this._ts&&!d){M=0,S&&(u+=this._zTime=-1e-8);break}}m=S}else{m=this._last;for(var T=r<0?r:p;m;){if(S=m._prev,(m._act||T<=m._end)&&m._ts&&M!==m){if(m.parent!==this)return this.render(r,s,a);if(m.render(m._ts>0?(T-m._start)*m._ts:(m._dirty?m.totalDuration():m._tDur)+(T-m._start)*m._ts,s,a||Tt&&ca(m)),p!==this._time||!this._ts&&!d){M=0,S&&(u+=this._zTime=T?-1e-8:yt);break}}m=S}}if(M&&!s&&(this.pause(),M.render(p>=o?0:-1e-8)._zTime=p>=o?1:-1,this._ts))return this._start=E,Fr(this),this.render(r,s,a);this._onUpdate&&!s&&Vt(this,"onUpdate",!0),(u===l&&this._tTime>=this.totalDuration()||!u&&o)&&(E===this._start||Math.abs(A)!==Math.abs(this._ts))&&(this._lock||((r||!c)&&(u===l&&this._ts>0||!u&&this._ts<0)&&Fn(this,1),!s&&!(r<0&&!o)&&(u||o||!l)&&(Vt(this,u===l&&r>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(u<l&&this.timeScale()>0)&&this._prom())))}return this},t.add=function(r,s){var a=this;if(An(s)||(s=Zt(this,s,r)),!(r instanceof Ji)){if(bt(r))return r.forEach(function(o){return a.add(o,s)}),this;if(xt(r))return this.addLabel(r,s);if(ft(r))r=_t.delayedCall(0,r);else return this}return this!==r?cn(this,r,s):this},t.getChildren=function(r,s,a,o){r===void 0&&(r=!0),s===void 0&&(s=!0),a===void 0&&(a=!0),o===void 0&&(o=-1e8);for(var l=[],c=this._first;c;)c._start>=o&&(c instanceof _t?s&&l.push(c):(a&&l.push(c),r&&l.push.apply(l,c.getChildren(!0,s,a)))),c=c._next;return l},t.getById=function(r){for(var s=this.getChildren(1,1,1),a=s.length;a--;)if(s[a].vars.id===r)return s[a]},t.remove=function(r){return xt(r)?this.removeLabel(r):ft(r)?this.killTweensOf(r):(r.parent===this&&Or(this,r),r===this._recent&&(this._recent=this._last),ri(this))},t.totalTime=function(r,s){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=gt(kt.time-(this._ts>0?r/this._ts:(this.totalDuration()-r)/-this._ts))),i.prototype.totalTime.call(this,r,s),this._forcing=0,this):this._tTime},t.addLabel=function(r,s){return this.labels[r]=Zt(this,s),this},t.removeLabel=function(r){return delete this.labels[r],this},t.addPause=function(r,s,a){var o=_t.delayedCall(0,s||$i,a);return o.data="isPause",this._hasPause=1,cn(this,o,Zt(this,r))},t.removePause=function(r){var s=this._first;for(r=Zt(this,r);s;)s._start===r&&s.data==="isPause"&&Fn(s),s=s._next},t.killTweensOf=function(r,s,a){for(var o=this.getTweensOf(r,a),l=o.length;l--;)wn!==o[l]&&o[l].kill(r,s);return this},t.getTweensOf=function(r,s){for(var a=[],o=Jt(r),l=this._first,c=An(s),u;l;)l instanceof _t?W_(l._targets,o)&&(c?(!wn||l._initted&&l._ts)&&l.globalTime(0)<=s&&l.globalTime(l.totalDuration())>s:!s||l.isActive())&&a.push(l):(u=l.getTweensOf(o,s)).length&&a.push.apply(a,u),l=l._next;return a},t.tweenTo=function(r,s){s=s||{};var a=this,o=Zt(a,r),l=s,c=l.startAt,u=l.onStart,f=l.onStartParams,p=l.immediateRender,m,S=_t.to(a,Yt({ease:s.ease||"none",lazy:!1,immediateRender:!1,time:o,overwrite:"auto",duration:s.duration||Math.abs((o-(c&&"time"in c?c.time:a._time))/a.timeScale())||yt,onStart:function(){if(a.pause(),!m){var h=s.duration||Math.abs((o-(c&&"time"in c?c.time:a._time))/a.timeScale());S._dur!==h&&wi(S,h,0,1).render(S._time,!0,!0),m=1}u&&u.apply(S,f||[])}},s));return p?S.render(0):S},t.tweenFromTo=function(r,s,a){return this.tweenTo(s,Yt({startAt:{time:Zt(this,r)}},a))},t.recent=function(){return this._recent},t.nextLabel=function(r){return r===void 0&&(r=this._time),Go(this,Zt(this,r))},t.previousLabel=function(r){return r===void 0&&(r=this._time),Go(this,Zt(this,r),1)},t.currentLabel=function(r){return arguments.length?this.seek(r,!0):this.previousLabel(this._time+yt)},t.shiftChildren=function(r,s,a){a===void 0&&(a=0);for(var o=this._first,l=this.labels,c;o;)o._start>=a&&(o._start+=r,o._end+=r),o=o._next;if(s)for(c in l)l[c]>=a&&(l[c]+=r);return ri(this)},t.invalidate=function(r){var s=this._first;for(this._lock=0;s;)s.invalidate(r),s=s._next;return i.prototype.invalidate.call(this,r)},t.clear=function(r){r===void 0&&(r=!0);for(var s=this._first,a;s;)a=s._next,this.remove(s),s=a;return this._dp&&(this._time=this._tTime=this._pTime=0),r&&(this.labels={}),ri(this)},t.totalDuration=function(r){var s=0,a=this,o=a._last,l=dn,c,u,f;if(arguments.length)return a.timeScale((a._repeat<0?a.duration():a.totalDuration())/(a.reversed()?-r:r));if(a._dirty){for(f=a.parent;o;)c=o._prev,o._dirty&&o.totalDuration(),u=o._start,u>l&&a._sort&&o._ts&&!a._lock?(a._lock=1,cn(a,o,u-o._delay,1)._lock=0):l=u,u<0&&o._ts&&(s-=u,(!f&&!a._dp||f&&f.smoothChildTiming)&&(a._start+=u/a._ts,a._time-=u,a._tTime-=u),a.shiftChildren(-u,!1,-1/0),l=0),o._end>s&&o._ts&&(s=o._end),o=c;wi(a,a===at&&a._time>s?a._time:s,1,1),a._dirty=0}return a._tDur},e.updateRoot=function(r){if(at._ts&&(nc(at,br(r,at)),ec=kt.frame),kt.frame>=Oo){Oo+=Wt.autoSleep||120;var s=at._first;if((!s||!s._ts)&&Wt.autoSleep&&kt._listeners.length<2){for(;s&&!s._ts;)s=s._next;s||kt.sleep()}}},e}(Ji);Yt(Ct.prototype,{_lock:0,_hasPause:0,_forcing:0});var hg=function(e,t,n,r,s,a,o){var l=new Nt(this._pt,e,t,0,1,Pc,null,s),c=0,u=0,f,p,m,S,_,h,d,M;for(l.b=n,l.e=r,n+="",r+="",(d=~r.indexOf("random("))&&(r=Zi(r)),a&&(M=[n,r],a(M,e,t),n=M[0],r=M[1]),p=n.match(ns)||[];f=ns.exec(r);)S=f[0],_=r.substring(c,f.index),m?m=(m+1)%5:_.substr(-5)==="rgba("&&(m=1),S!==p[u++]&&(h=parseFloat(p[u-1])||0,l._pt={_next:l._pt,p:_||u===1?_:",",s:h,c:S.charAt(1)==="="?Si(h,S)-h:parseFloat(S)-h,m:m&&m<4?Math.round:0},c=ns.lastIndex);return l.c=c<r.length?r.substring(c,r.length):"",l.fp=o,(jl.test(r)||d)&&(l.e=0),this._pt=l,l},ua=function(e,t,n,r,s,a,o,l,c,u){ft(r)&&(r=r(s||0,e,a));var f=e[t],p=n!=="get"?n:ft(f)?c?e[t.indexOf("set")||!ft(e["get"+t.substr(3)])?t:"get"+t.substr(3)](c):e[t]():f,m=ft(f)?c?vg:wc:da,S;if(xt(r)&&(~r.indexOf("random(")&&(r=Zi(r)),r.charAt(1)==="="&&(S=Si(p,r)+(At(p)||0),(S||S===0)&&(r=S))),!u||p!==r||Hs)return!isNaN(p*r)&&r!==""?(S=new Nt(this._pt,e,t,+p||0,r-(p||0),typeof f=="boolean"?xg:Cc,0,m),c&&(S.fp=c),o&&S.modifier(o,this,e),this._pt=S):(!f&&!(t in e)&&sa(t,r),hg.call(this,e,t,p,r,m,l||Wt.stringFilter,c))},pg=function(e,t,n,r,s){if(ft(e)&&(e=Wi(e,s,t,n,r)),!pn(e)||e.style&&e.nodeType||bt(e)||Yl(e))return xt(e)?Wi(e,s,t,n,r):e;var a={},o;for(o in e)a[o]=Wi(e[o],s,t,n,r);return a},Rc=function(e,t,n,r,s,a){var o,l,c,u;if(Gt[e]&&(o=new Gt[e]).init(s,o.rawVars?t[e]:pg(t[e],r,s,a,n),n,r,a)!==!1&&(n._pt=l=new Nt(n._pt,s,e,0,1,o.render,o,0,o.priority),n!==vi))for(c=n._ptLookup[n._targets.indexOf(s)],u=o._props.length;u--;)c[o._props[u]]=l;return o},wn,Hs,fa=function i(e,t,n){var r=e.vars,s=r.ease,a=r.startAt,o=r.immediateRender,l=r.lazy,c=r.onUpdate,u=r.runBackwards,f=r.yoyoEase,p=r.keyframes,m=r.autoRevert,S=e._dur,_=e._startAt,h=e._targets,d=e.parent,M=d&&d.data==="nested"?d.vars.targets:h,A=e._overwrite==="auto"&&!ta,E=e.timeline,w,y,b,P,v,T,L,G,F,W,j,H,Q;if(E&&(!p||!s)&&(s="none"),e._ease=si(s,Ri.ease),e._yEase=f?Ec(si(f===!0?s:f,Ri.ease)):0,f&&e._yoyo&&!e._repeat&&(f=e._yEase,e._yEase=e._ease,e._ease=f),e._from=!E&&!!r.runBackwards,!E||p&&!r.stagger){if(G=h[0]?ii(h[0]).harness:0,H=G&&r[G.prop],w=yr(r,aa),_&&(_._zTime<0&&_.progress(1),t<0&&u&&o&&!m?_.render(-1,!0):_.revert(u&&S?pr:V_),_._lazy=0),a){if(Fn(e._startAt=_t.set(h,Yt({data:"isStart",overwrite:!1,parent:d,immediateRender:!0,lazy:!_&&It(l),startAt:null,delay:0,onUpdate:c&&function(){return Vt(e,"onUpdate")},stagger:0},a))),e._startAt._dp=0,e._startAt._sat=e,t<0&&(Tt||!o&&!m)&&e._startAt.revert(pr),o&&S&&t<=0&&n<=0){t&&(e._zTime=t);return}}else if(u&&S&&!_){if(t&&(o=!1),b=Yt({overwrite:!1,data:"isFromStart",lazy:o&&!_&&It(l),immediateRender:o,stagger:0,parent:d},w),H&&(b[G.prop]=H),Fn(e._startAt=_t.set(h,b)),e._startAt._dp=0,e._startAt._sat=e,t<0&&(Tt?e._startAt.revert(pr):e._startAt.render(-1,!0)),e._zTime=t,!o)i(e._startAt,yt,yt);else if(!t)return}for(e._pt=e._ptCache=0,l=S&&It(l)||l&&!S,y=0;y<h.length;y++){if(v=h[y],L=v._gsap||la(h)[y]._gsap,e._ptLookup[y]=W={},Is[L.id]&&In.length&&Rr(),j=M===h?y:M.indexOf(v),G&&(F=new G).init(v,H||w,e,j,M)!==!1&&(e._pt=P=new Nt(e._pt,v,F.name,0,1,F.render,F,0,F.priority),F._props.forEach(function(k){W[k]=P}),F.priority&&(T=1)),!G||H)for(b in w)Gt[b]&&(F=Rc(b,w,e,j,v,M))?F.priority&&(T=1):W[b]=P=ua.call(e,v,b,"get",w[b],j,M,0,r.stringFilter);e._op&&e._op[y]&&e.kill(v,e._op[y]),A&&e._pt&&(wn=e,at.killTweensOf(v,W,e.globalTime(t)),Q=!e.parent,wn=0),e._pt&&l&&(Is[L.id]=1)}T&&Lc(e),e._onInit&&e._onInit(e)}e._onUpdate=c,e._initted=(!e._op||e._pt)&&!Q,p&&t<=0&&E.render(dn,!0,!0)},mg=function(e,t,n,r,s,a,o,l){var c=(e._pt&&e._ptCache||(e._ptCache={}))[t],u,f,p,m;if(!c)for(c=e._ptCache[t]=[],p=e._ptLookup,m=e._targets.length;m--;){if(u=p[m][t],u&&u.d&&u.d._pt)for(u=u.d._pt;u&&u.p!==t&&u.fp!==t;)u=u._next;if(!u)return Hs=1,e.vars[t]="+=0",fa(e,o),Hs=0,l?ji(t+" not eligible for reset"):1;c.push(u)}for(m=c.length;m--;)f=c[m],u=f._pt||f,u.s=(r||r===0)&&!s?r:u.s+(r||0)+a*u.c,u.c=n-u.s,f.e&&(f.e=pt(n)+At(f.e)),f.b&&(f.b=u.s+At(f.b))},_g=function(e,t){var n=e[0]?ii(e[0]).harness:0,r=n&&n.aliases,s,a,o,l;if(!r)return t;s=yi({},t);for(a in r)if(a in s)for(l=r[a].split(","),o=l.length;o--;)s[l[o]]=s[a];return s},gg=function(e,t,n,r){var s=t.ease||r||"power1.inOut",a,o;if(bt(t))o=n[e]||(n[e]=[]),t.forEach(function(l,c){return o.push({t:c/(t.length-1)*100,v:l,e:s})});else for(a in t)o=n[a]||(n[a]=[]),a==="ease"||o.push({t:parseFloat(e),v:t[a],e:s})},Wi=function(e,t,n,r,s){return ft(e)?e.call(t,n,r,s):xt(e)&&~e.indexOf("random(")?Zi(e):e},yc=oa+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,autoRevert",bc={};Ut(yc+",id,stagger,delay,duration,paused,scrollTrigger",function(i){return bc[i]=1});var _t=function(i){Xl(e,i);function e(n,r,s,a){var o;typeof r=="number"&&(s.duration=r,r=s,s=null),o=i.call(this,a?r:Vi(r))||this;var l=o.vars,c=l.duration,u=l.delay,f=l.immediateRender,p=l.stagger,m=l.overwrite,S=l.keyframes,_=l.defaults,h=l.scrollTrigger,d=l.yoyoEase,M=r.parent||at,A=(bt(n)||Yl(n)?An(n[0]):"length"in r)?[n]:Jt(n),E,w,y,b,P,v,T,L;if(o._targets=A.length?la(A):ji("GSAP target "+n+" not found. https://gsap.com",!Wt.nullTargetWarn)||[],o._ptLookup=[],o._overwrite=m,S||p||cr(c)||cr(u)){if(r=o.vars,E=o.timeline=new Ct({data:"nested",defaults:_||{},targets:M&&M.data==="nested"?M.vars.targets:A}),E.kill(),E.parent=E._dp=vn(o),E._start=0,p||cr(c)||cr(u)){if(b=A.length,T=p&&fc(p),pn(p))for(P in p)~yc.indexOf(P)&&(L||(L={}),L[P]=p[P]);for(w=0;w<b;w++)y=yr(r,bc),y.stagger=0,d&&(y.yoyoEase=d),L&&yi(y,L),v=A[w],y.duration=+Wi(c,vn(o),w,v,A),y.delay=(+Wi(u,vn(o),w,v,A)||0)-o._delay,!p&&b===1&&y.delay&&(o._delay=u=y.delay,o._start+=u,y.delay=0),E.to(v,y,T?T(w,v,A):0),E._ease=Ne.none;E.duration()?c=u=0:o.timeline=0}else if(S){Vi(Yt(E.vars.defaults,{ease:"none"})),E._ease=si(S.ease||r.ease||"none");var G=0,F,W,j;if(bt(S))S.forEach(function(H){return E.to(A,H,">")}),E.duration();else{y={};for(P in S)P==="ease"||P==="easeEach"||gg(P,S[P],y,S.easeEach);for(P in y)for(F=y[P].sort(function(H,Q){return H.t-Q.t}),G=0,w=0;w<F.length;w++)W=F[w],j={ease:W.e,duration:(W.t-(w?F[w-1].t:0))/100*c},j[P]=W.v,E.to(A,j,G),G+=j.duration;E.duration()<c&&E.to({},{duration:c-E.duration()})}}c||o.duration(c=E.duration())}else o.timeline=0;return m===!0&&!ta&&(wn=vn(o),at.killTweensOf(A),wn=0),cn(M,vn(o),s),r.reversed&&o.reverse(),r.paused&&o.paused(!0),(f||!c&&!S&&o._start===gt(M._time)&&It(f)&&q_(vn(o))&&M.data!=="nested")&&(o._tTime=-1e-8,o.render(Math.max(0,-u)||0)),h&&oc(vn(o),h),o}var t=e.prototype;return t.render=function(r,s,a){var o=this._time,l=this._tDur,c=this._dur,u=r<0,f=r>l-yt&&!u?l:r<yt?0:r,p,m,S,_,h,d,M,A,E;if(!c)$_(this,r,s,a);else if(f!==this._tTime||!r||a||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==u||this._lazy){if(p=f,A=this.timeline,this._repeat){if(_=c+this._rDelay,this._repeat<-1&&u)return this.totalTime(_*100+r,s,a);if(p=gt(f%_),f===l?(S=this._repeat,p=c):(h=gt(f/_),S=~~h,S&&S===h?(p=c,S--):p>c&&(p=c)),d=this._yoyo&&S&1,d&&(E=this._yEase,p=c-p),h=bi(this._tTime,_),p===o&&!a&&this._initted&&S===h)return this._tTime=f,this;S!==h&&(A&&this._yEase&&Tc(A,d),this.vars.repeatRefresh&&!d&&!this._lock&&p!==_&&this._initted&&(this._lock=a=1,this.render(gt(_*S),!0).invalidate()._lock=0))}if(!this._initted){if(lc(this,u?r:p,a,s,f))return this._tTime=0,this;if(o!==this._time&&!(a&&this.vars.repeatRefresh&&S!==h))return this;if(c!==this._dur)return this.render(r,s,a)}if(this._tTime=f,this._time=p,!this._act&&this._ts&&(this._act=1,this._lazy=0),this.ratio=M=(E||this._ease)(p/c),this._from&&(this.ratio=M=1-M),!o&&f&&!s&&!h&&(Vt(this,"onStart"),this._tTime!==f))return this;for(m=this._pt;m;)m.r(M,m.d),m=m._next;A&&A.render(r<0?r:A._dur*A._ease(p/this._dur),s,a)||this._startAt&&(this._zTime=r),this._onUpdate&&!s&&(u&&Us(this,r,s,a),Vt(this,"onUpdate")),this._repeat&&S!==h&&this.vars.onRepeat&&!s&&this.parent&&Vt(this,"onRepeat"),(f===this._tDur||!f)&&this._tTime===f&&(u&&!this._onUpdate&&Us(this,r,!0,!0),(r||!c)&&(f===this._tDur&&this._ts>0||!f&&this._ts<0)&&Fn(this,1),!s&&!(u&&!o)&&(f||o||d)&&(Vt(this,f===l?"onComplete":"onReverseComplete",!0),this._prom&&!(f<l&&this.timeScale()>0)&&this._prom()))}return this},t.targets=function(){return this._targets},t.invalidate=function(r){return(!r||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(r),i.prototype.invalidate.call(this,r)},t.resetTo=function(r,s,a,o,l){Qi||kt.wake(),this._ts||this.play();var c=Math.min(this._dur,(this._dp._time-this._start)*this._ts),u;return this._initted||fa(this,c),u=this._ease(c/this._dur),mg(this,r,s,a,o,u,c,l)?this.resetTo(r,s,a,o,1):(Br(this,0),this.parent||sc(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},t.kill=function(r,s){if(s===void 0&&(s="all"),!r&&(!s||s==="all"))return this._lazy=this._pt=0,this.parent?Hi(this):this.scrollTrigger&&this.scrollTrigger.kill(!!Tt),this;if(this.timeline){var a=this.timeline.totalDuration();return this.timeline.killTweensOf(r,s,wn&&wn.vars.overwrite!==!0)._first||Hi(this),this.parent&&a!==this.timeline.totalDuration()&&wi(this,this._dur*this.timeline._tDur/a,0,1),this}var o=this._targets,l=r?Jt(r):o,c=this._ptLookup,u=this._pt,f,p,m,S,_,h,d;if((!s||s==="all")&&K_(o,l))return s==="all"&&(this._pt=0),Hi(this);for(f=this._op=this._op||[],s!=="all"&&(xt(s)&&(_={},Ut(s,function(M){return _[M]=1}),s=_),s=_g(o,s)),d=o.length;d--;)if(~l.indexOf(o[d])){p=c[d],s==="all"?(f[d]=s,S=p,m={}):(m=f[d]=f[d]||{},S=s);for(_ in S)h=p&&p[_],h&&((!("kill"in h.d)||h.d.kill(_)===!0)&&Or(this,h,"_pt"),delete p[_]),m!=="all"&&(m[_]=1)}return this._initted&&!this._pt&&u&&Hi(this),this},e.to=function(r,s){return new e(r,s,arguments[2])},e.from=function(r,s){return zi(1,arguments)},e.delayedCall=function(r,s,a,o){return new e(s,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:r,onComplete:s,onReverseComplete:s,onCompleteParams:a,onReverseCompleteParams:a,callbackScope:o})},e.fromTo=function(r,s,a){return zi(2,arguments)},e.set=function(r,s){return s.duration=0,s.repeatDelay||(s.repeat=0),new e(r,s)},e.killTweensOf=function(r,s,a){return at.killTweensOf(r,s,a)},e}(Ji);Yt(_t.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});Ut("staggerTo,staggerFrom,staggerFromTo",function(i){_t[i]=function(){var e=new Ct,t=Os.call(arguments,0);return t.splice(i==="staggerFromTo"?5:4,0,0),e[i].apply(e,t)}});var da=function(e,t,n){return e[t]=n},wc=function(e,t,n){return e[t](n)},vg=function(e,t,n,r){return e[t](r.fp,n)},Sg=function(e,t,n){return e.setAttribute(t,n)},ha=function(e,t){return ft(e[t])?wc:na(e[t])&&e.setAttribute?Sg:da},Cc=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e6)/1e6,t)},xg=function(e,t){return t.set(t.t,t.p,!!(t.s+t.c*e),t)},Pc=function(e,t){var n=t._pt,r="";if(!e&&t.b)r=t.b;else if(e===1&&t.e)r=t.e;else{for(;n;)r=n.p+(n.m?n.m(n.s+n.c*e):Math.round((n.s+n.c*e)*1e4)/1e4)+r,n=n._next;r+=t.c}t.set(t.t,t.p,r,t)},pa=function(e,t){for(var n=t._pt;n;)n.r(e,n.d),n=n._next},Eg=function(e,t,n,r){for(var s=this._pt,a;s;)a=s._next,s.p===r&&s.modifier(e,t,n),s=a},Tg=function(e){for(var t=this._pt,n,r;t;)r=t._next,t.p===e&&!t.op||t.op===e?Or(this,t,"_pt"):t.dep||(n=1),t=r;return!n},Mg=function(e,t,n,r){r.mSet(e,t,r.m.call(r.tween,n,r.mt),r)},Lc=function(e){for(var t=e._pt,n,r,s,a;t;){for(n=t._next,r=s;r&&r.pr>t.pr;)r=r._next;(t._prev=r?r._prev:a)?t._prev._next=t:s=t,(t._next=r)?r._prev=t:a=t,t=n}e._pt=s},Nt=function(){function i(t,n,r,s,a,o,l,c,u){this.t=n,this.s=s,this.c=a,this.p=r,this.r=o||Cc,this.d=l||this,this.set=c||da,this.pr=u||0,this._next=t,t&&(t._prev=this)}var e=i.prototype;return e.modifier=function(n,r,s){this.mSet=this.mSet||this.set,this.set=Mg,this.m=n,this.mt=s,this.tween=r},i}();Ut(oa+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger",function(i){return aa[i]=1});Kt.TweenMax=Kt.TweenLite=_t;Kt.TimelineLite=Kt.TimelineMax=Ct;at=new Ct({sortChildren:!1,defaults:Ri,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});Wt.stringFilter=xc;var ai=[],_r={},Ag=[],Vo=0,Rg=0,os=function(e){return(_r[e]||Ag).map(function(t){return t()})},Gs=function(){var e=Date.now(),t=[];e-Vo>2&&(os("matchMediaInit"),ai.forEach(function(n){var r=n.queries,s=n.conditions,a,o,l,c;for(o in r)a=an.matchMedia(r[o]).matches,a&&(l=1),a!==s[o]&&(s[o]=a,c=1);c&&(n.revert(),l&&t.push(n))}),os("matchMediaRevert"),t.forEach(function(n){return n.onMatch(n,function(r){return n.add(null,r)})}),Vo=e,os("matchMedia"))},Dc=function(){function i(t,n){this.selector=n&&Fs(n),this.data=[],this._r=[],this.isReverted=!1,this.id=Rg++,t&&this.add(t)}var e=i.prototype;return e.add=function(n,r,s){ft(n)&&(s=r,r=n,n=ft);var a=this,o=function(){var c=it,u=a.selector,f;return c&&c!==a&&c.data.push(a),s&&(a.selector=Fs(s)),it=a,f=r.apply(a,arguments),ft(f)&&a._r.push(f),it=c,a.selector=u,a.isReverted=!1,f};return a.last=o,n===ft?o(a,function(l){return a.add(null,l)}):n?a[n]=o:o},e.ignore=function(n){var r=it;it=null,n(this),it=r},e.getTweens=function(){var n=[];return this.data.forEach(function(r){return r instanceof i?n.push.apply(n,r.getTweens()):r instanceof _t&&!(r.parent&&r.parent.data==="nested")&&n.push(r)}),n},e.clear=function(){this._r.length=this.data.length=0},e.kill=function(n,r){var s=this;if(n?function(){for(var o=s.getTweens(),l=s.data.length,c;l--;)c=s.data[l],c.data==="isFlip"&&(c.revert(),c.getChildren(!0,!0,!1).forEach(function(u){return o.splice(o.indexOf(u),1)}));for(o.map(function(u){return{g:u._dur||u._delay||u._sat&&!u._sat.vars.immediateRender?u.globalTime(0):-1/0,t:u}}).sort(function(u,f){return f.g-u.g||-1/0}).forEach(function(u){return u.t.revert(n)}),l=s.data.length;l--;)c=s.data[l],c instanceof Ct?c.data!=="nested"&&(c.scrollTrigger&&c.scrollTrigger.revert(),c.kill()):!(c instanceof _t)&&c.revert&&c.revert(n);s._r.forEach(function(u){return u(n,s)}),s.isReverted=!0}():this.data.forEach(function(o){return o.kill&&o.kill()}),this.clear(),r)for(var a=ai.length;a--;)ai[a].id===this.id&&ai.splice(a,1)},e.revert=function(n){this.kill(n||{})},i}(),yg=function(){function i(t){this.contexts=[],this.scope=t,it&&it.data.push(this)}var e=i.prototype;return e.add=function(n,r,s){pn(n)||(n={matches:n});var a=new Dc(0,s||this.scope),o=a.conditions={},l,c,u;it&&!a.selector&&(a.selector=it.selector),this.contexts.push(a),r=a.add("onMatch",r),a.queries=n;for(c in n)c==="all"?u=1:(l=an.matchMedia(n[c]),l&&(ai.indexOf(a)<0&&ai.push(a),(o[c]=l.matches)&&(u=1),l.addListener?l.addListener(Gs):l.addEventListener("change",Gs)));return u&&r(a,function(f){return a.add(null,f)}),this},e.revert=function(n){this.kill(n||{})},e.kill=function(n){this.contexts.forEach(function(r){return r.kill(n,!0)})},i}(),wr={registerPlugin:function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];t.forEach(function(r){return gc(r)})},timeline:function(e){return new Ct(e)},getTweensOf:function(e,t){return at.getTweensOf(e,t)},getProperty:function(e,t,n,r){xt(e)&&(e=Jt(e)[0]);var s=ii(e||{}).get,a=n?rc:ic;return n==="native"&&(n=""),e&&(t?a((Gt[t]&&Gt[t].get||s)(e,t,n,r)):function(o,l,c){return a((Gt[o]&&Gt[o].get||s)(e,o,l,c))})},quickSetter:function(e,t,n){if(e=Jt(e),e.length>1){var r=e.map(function(u){return Ft.quickSetter(u,t,n)}),s=r.length;return function(u){for(var f=s;f--;)r[f](u)}}e=e[0]||{};var a=Gt[t],o=ii(e),l=o.harness&&(o.harness.aliases||{})[t]||t,c=a?function(u){var f=new a;vi._pt=0,f.init(e,n?u+n:u,vi,0,[e]),f.render(1,f),vi._pt&&pa(1,vi)}:o.set(e,l);return a?c:function(u){return c(e,l,n?u+n:u,o,1)}},quickTo:function(e,t,n){var r,s=Ft.to(e,Yt((r={},r[t]="+=0.1",r.paused=!0,r.stagger=0,r),n||{})),a=function(l,c,u){return s.resetTo(t,l,c,u)};return a.tween=s,a},isTweening:function(e){return at.getTweensOf(e,!0).length>0},defaults:function(e){return e&&e.ease&&(e.ease=si(e.ease,Ri.ease)),Fo(Ri,e||{})},config:function(e){return Fo(Wt,e||{})},registerEffect:function(e){var t=e.name,n=e.effect,r=e.plugins,s=e.defaults,a=e.extendTimeline;(r||"").split(",").forEach(function(o){return o&&!Gt[o]&&!Kt[o]&&ji(t+" effect requires "+o+" plugin.")}),is[t]=function(o,l,c){return n(Jt(o),Yt(l||{},s),c)},a&&(Ct.prototype[t]=function(o,l,c){return this.add(is[t](o,pn(l)?l:(c=l)&&{},this),c)})},registerEase:function(e,t){Ne[e]=si(t)},parseEase:function(e,t){return arguments.length?si(e,t):Ne},getById:function(e){return at.getById(e)},exportRoot:function(e,t){e===void 0&&(e={});var n=new Ct(e),r,s;for(n.smoothChildTiming=It(e.smoothChildTiming),at.remove(n),n._dp=0,n._time=n._tTime=at._time,r=at._first;r;)s=r._next,(t||!(!r._dur&&r instanceof _t&&r.vars.onComplete===r._targets[0]))&&cn(n,r,r._start-r._delay),r=s;return cn(at,n,0),n},context:function(e,t){return e?new Dc(e,t):it},matchMedia:function(e){return new yg(e)},matchMediaRefresh:function(){return ai.forEach(function(e){var t=e.conditions,n,r;for(r in t)t[r]&&(t[r]=!1,n=1);n&&e.revert()})||Gs()},addEventListener:function(e,t){var n=_r[e]||(_r[e]=[]);~n.indexOf(t)||n.push(t)},removeEventListener:function(e,t){var n=_r[e],r=n&&n.indexOf(t);r>=0&&n.splice(r,1)},utils:{wrap:rg,wrapYoyo:sg,distribute:fc,random:hc,snap:dc,normalize:ig,getUnit:At,clamp:J_,splitColor:vc,toArray:Jt,selector:Fs,mapRange:mc,pipe:tg,unitize:ng,interpolate:ag,shuffle:uc},install:Ql,effects:is,ticker:kt,updateRoot:Ct.updateRoot,plugins:Gt,globalTimeline:at,core:{PropTween:Nt,globals:Jl,Tween:_t,Timeline:Ct,Animation:Ji,getCache:ii,_removeLinkedListItem:Or,reverting:function(){return Tt},context:function(e){return e&&it&&(it.data.push(e),e._ctx=it),it},suppressOverwrites:function(e){return ta=e}}};Ut("to,from,fromTo,delayedCall,set,killTweensOf",function(i){return wr[i]=_t[i]});kt.add(Ct.updateRoot);vi=wr.to({},{duration:0});var bg=function(e,t){for(var n=e._pt;n&&n.p!==t&&n.op!==t&&n.fp!==t;)n=n._next;return n},wg=function(e,t){var n=e._targets,r,s,a;for(r in t)for(s=n.length;s--;)a=e._ptLookup[s][r],a&&(a=a.d)&&(a._pt&&(a=bg(a,r)),a&&a.modifier&&a.modifier(t[r],e,n[s],r))},ls=function(e,t){return{name:e,headless:1,rawVars:1,init:function(r,s,a){a._onInit=function(o){var l,c;if(xt(s)&&(l={},Ut(s,function(u){return l[u]=1}),s=l),t){l={};for(c in s)l[c]=t(s[c]);s=l}wg(o,s)}}}},Ft=wr.registerPlugin({name:"attr",init:function(e,t,n,r,s){var a,o,l;this.tween=n;for(a in t)l=e.getAttribute(a)||"",o=this.add(e,"setAttribute",(l||0)+"",t[a],r,s,0,0,a),o.op=a,o.b=l,this._props.push(a)},render:function(e,t){for(var n=t._pt;n;)Tt?n.set(n.t,n.p,n.b,n):n.r(e,n.d),n=n._next}},{name:"endArray",headless:1,init:function(e,t){for(var n=t.length;n--;)this.add(e,n,e[n]||0,t[n],0,0,0,0,0,1)}},ls("roundProps",Bs),ls("modifiers"),ls("snap",dc))||wr;_t.version=Ct.version=Ft.version="3.13.0";Zl=1;ia()&&Ci();Ne.Power0;Ne.Power1;Ne.Power2;Ne.Power3;Ne.Power4;Ne.Linear;Ne.Quad;Ne.Cubic;Ne.Quart;Ne.Quint;Ne.Strong;Ne.Elastic;Ne.Back;Ne.SteppedEase;Ne.Bounce;Ne.Sine;Ne.Expo;Ne.Circ;/*!
 * CSSPlugin 3.13.0
 * https://gsap.com
 *
 * Copyright 2008-2025, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var zo,Cn,xi,ma,Jn,Wo,_a,Cg=function(){return typeof window<"u"},Rn={},qn=180/Math.PI,Ei=Math.PI/180,pi=Math.atan2,Xo=1e8,ga=/([A-Z])/g,Pg=/(left|right|width|margin|padding|x)/i,Lg=/[\s,\(]\S/,fn={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},ks=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},Dg=function(e,t){return t.set(t.t,t.p,e===1?t.e:Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},Ig=function(e,t){return t.set(t.t,t.p,e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},Ug=function(e,t){var n=t.s+t.c*e;t.set(t.t,t.p,~~(n+(n<0?-.5:.5))+t.u,t)},Ic=function(e,t){return t.set(t.t,t.p,e?t.e:t.b,t)},Uc=function(e,t){return t.set(t.t,t.p,e!==1?t.b:t.e,t)},Ng=function(e,t,n){return e.style[t]=n},Og=function(e,t,n){return e.style.setProperty(t,n)},Fg=function(e,t,n){return e._gsap[t]=n},Bg=function(e,t,n){return e._gsap.scaleX=e._gsap.scaleY=n},Hg=function(e,t,n,r,s){var a=e._gsap;a.scaleX=a.scaleY=n,a.renderTransform(s,a)},Gg=function(e,t,n,r,s){var a=e._gsap;a[t]=n,a.renderTransform(s,a)},ot="transform",Ot=ot+"Origin",kg=function i(e,t){var n=this,r=this.target,s=r.style,a=r._gsap;if(e in Rn&&s){if(this.tfm=this.tfm||{},e!=="transform")e=fn[e]||e,~e.indexOf(",")?e.split(",").forEach(function(o){return n.tfm[o]=xn(r,o)}):this.tfm[e]=a.x?a[e]:xn(r,e),e===Ot&&(this.tfm.zOrigin=a.zOrigin);else return fn.transform.split(",").forEach(function(o){return i.call(n,o,t)});if(this.props.indexOf(ot)>=0)return;a.svg&&(this.svgo=r.getAttribute("data-svg-origin"),this.props.push(Ot,t,"")),e=ot}(s||t)&&this.props.push(e,t,s[e])},Nc=function(e){e.translate&&(e.removeProperty("translate"),e.removeProperty("scale"),e.removeProperty("rotate"))},Vg=function(){var e=this.props,t=this.target,n=t.style,r=t._gsap,s,a;for(s=0;s<e.length;s+=3)e[s+1]?e[s+1]===2?t[e[s]](e[s+2]):t[e[s]]=e[s+2]:e[s+2]?n[e[s]]=e[s+2]:n.removeProperty(e[s].substr(0,2)==="--"?e[s]:e[s].replace(ga,"-$1").toLowerCase());if(this.tfm){for(a in this.tfm)r[a]=this.tfm[a];r.svg&&(r.renderTransform(),t.setAttribute("data-svg-origin",this.svgo||"")),s=_a(),(!s||!s.isStart)&&!n[ot]&&(Nc(n),r.zOrigin&&n[Ot]&&(n[Ot]+=" "+r.zOrigin+"px",r.zOrigin=0,r.renderTransform()),r.uncache=1)}},Oc=function(e,t){var n={target:e,props:[],revert:Vg,save:kg};return e._gsap||Ft.core.getCache(e),t&&e.style&&e.nodeType&&t.split(",").forEach(function(r){return n.save(r)}),n},Fc,Vs=function(e,t){var n=Cn.createElementNS?Cn.createElementNS((t||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),e):Cn.createElement(e);return n&&n.style?n:Cn.createElement(e)},en=function i(e,t,n){var r=getComputedStyle(e);return r[t]||r.getPropertyValue(t.replace(ga,"-$1").toLowerCase())||r.getPropertyValue(t)||!n&&i(e,Pi(t)||t,1)||""},Ko="O,Moz,ms,Ms,Webkit".split(","),Pi=function(e,t,n){var r=t||Jn,s=r.style,a=5;if(e in s&&!n)return e;for(e=e.charAt(0).toUpperCase()+e.substr(1);a--&&!(Ko[a]+e in s););return a<0?null:(a===3?"ms":a>=0?Ko[a]:"")+e},zs=function(){Cg()&&window.document&&(zo=window,Cn=zo.document,xi=Cn.documentElement,Jn=Vs("div")||{style:{}},Vs("div"),ot=Pi(ot),Ot=ot+"Origin",Jn.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",Fc=!!Pi("perspective"),_a=Ft.core.reverting,ma=1)},Yo=function(e){var t=e.ownerSVGElement,n=Vs("svg",t&&t.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),r=e.cloneNode(!0),s;r.style.display="block",n.appendChild(r),xi.appendChild(n);try{s=r.getBBox()}catch{}return n.removeChild(r),xi.removeChild(n),s},qo=function(e,t){for(var n=t.length;n--;)if(e.hasAttribute(t[n]))return e.getAttribute(t[n])},Bc=function(e){var t,n;try{t=e.getBBox()}catch{t=Yo(e),n=1}return t&&(t.width||t.height)||n||(t=Yo(e)),t&&!t.width&&!t.x&&!t.y?{x:+qo(e,["x","cx","x1"])||0,y:+qo(e,["y","cy","y1"])||0,width:0,height:0}:t},Hc=function(e){return!!(e.getCTM&&(!e.parentNode||e.ownerSVGElement)&&Bc(e))},ci=function(e,t){if(t){var n=e.style,r;t in Rn&&t!==Ot&&(t=ot),n.removeProperty?(r=t.substr(0,2),(r==="ms"||t.substr(0,6)==="webkit")&&(t="-"+t),n.removeProperty(r==="--"?t:t.replace(ga,"-$1").toLowerCase())):n.removeAttribute(t)}},Pn=function(e,t,n,r,s,a){var o=new Nt(e._pt,t,n,0,1,a?Uc:Ic);return e._pt=o,o.b=r,o.e=s,e._props.push(n),o},jo={deg:1,rad:1,turn:1},zg={grid:1,flex:1},Bn=function i(e,t,n,r){var s=parseFloat(n)||0,a=(n+"").trim().substr((s+"").length)||"px",o=Jn.style,l=Pg.test(t),c=e.tagName.toLowerCase()==="svg",u=(c?"client":"offset")+(l?"Width":"Height"),f=100,p=r==="px",m=r==="%",S,_,h,d;if(r===a||!s||jo[r]||jo[a])return s;if(a!=="px"&&!p&&(s=i(e,t,n,"px")),d=e.getCTM&&Hc(e),(m||a==="%")&&(Rn[t]||~t.indexOf("adius")))return S=d?e.getBBox()[l?"width":"height"]:e[u],pt(m?s/S*f:s/100*S);if(o[l?"width":"height"]=f+(p?a:r),_=r!=="rem"&&~t.indexOf("adius")||r==="em"&&e.appendChild&&!c?e:e.parentNode,d&&(_=(e.ownerSVGElement||{}).parentNode),(!_||_===Cn||!_.appendChild)&&(_=Cn.body),h=_._gsap,h&&m&&h.width&&l&&h.time===kt.time&&!h.uncache)return pt(s/h.width*f);if(m&&(t==="height"||t==="width")){var M=e.style[t];e.style[t]=f+r,S=e[u],M?e.style[t]=M:ci(e,t)}else(m||a==="%")&&!zg[en(_,"display")]&&(o.position=en(e,"position")),_===e&&(o.position="static"),_.appendChild(Jn),S=Jn[u],_.removeChild(Jn),o.position="absolute";return l&&m&&(h=ii(_),h.time=kt.time,h.width=_[u]),pt(p?S*s/f:S&&s?f/S*s:0)},xn=function(e,t,n,r){var s;return ma||zs(),t in fn&&t!=="transform"&&(t=fn[t],~t.indexOf(",")&&(t=t.split(",")[0])),Rn[t]&&t!=="transform"?(s=tr(e,r),s=t!=="transformOrigin"?s[t]:s.svg?s.origin:Pr(en(e,Ot))+" "+s.zOrigin+"px"):(s=e.style[t],(!s||s==="auto"||r||~(s+"").indexOf("calc("))&&(s=Cr[t]&&Cr[t](e,t,n)||en(e,t)||tc(e,t)||(t==="opacity"?1:0))),n&&!~(s+"").trim().indexOf(" ")?Bn(e,t,s,n)+n:s},Wg=function(e,t,n,r){if(!n||n==="none"){var s=Pi(t,e,1),a=s&&en(e,s,1);a&&a!==n?(t=s,n=a):t==="borderColor"&&(n=en(e,"borderTopColor"))}var o=new Nt(this._pt,e.style,t,0,1,Pc),l=0,c=0,u,f,p,m,S,_,h,d,M,A,E,w;if(o.b=n,o.e=r,n+="",r+="",r.substring(0,6)==="var(--"&&(r=en(e,r.substring(4,r.indexOf(")")))),r==="auto"&&(_=e.style[t],e.style[t]=r,r=en(e,t)||r,_?e.style[t]=_:ci(e,t)),u=[n,r],xc(u),n=u[0],r=u[1],p=n.match(gi)||[],w=r.match(gi)||[],w.length){for(;f=gi.exec(r);)h=f[0],M=r.substring(l,f.index),S?S=(S+1)%5:(M.substr(-5)==="rgba("||M.substr(-5)==="hsla(")&&(S=1),h!==(_=p[c++]||"")&&(m=parseFloat(_)||0,E=_.substr((m+"").length),h.charAt(1)==="="&&(h=Si(m,h)+E),d=parseFloat(h),A=h.substr((d+"").length),l=gi.lastIndex-A.length,A||(A=A||Wt.units[t]||E,l===r.length&&(r+=A,o.e+=A)),E!==A&&(m=Bn(e,t,_,A)||0),o._pt={_next:o._pt,p:M||c===1?M:",",s:m,c:d-m,m:S&&S<4||t==="zIndex"?Math.round:0});o.c=l<r.length?r.substring(l,r.length):""}else o.r=t==="display"&&r==="none"?Uc:Ic;return jl.test(r)&&(o.e=0),this._pt=o,o},$o={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},Xg=function(e){var t=e.split(" "),n=t[0],r=t[1]||"50%";return(n==="top"||n==="bottom"||r==="left"||r==="right")&&(e=n,n=r,r=e),t[0]=$o[n]||n,t[1]=$o[r]||r,t.join(" ")},Kg=function(e,t){if(t.tween&&t.tween._time===t.tween._dur){var n=t.t,r=n.style,s=t.u,a=n._gsap,o,l,c;if(s==="all"||s===!0)r.cssText="",l=1;else for(s=s.split(","),c=s.length;--c>-1;)o=s[c],Rn[o]&&(l=1,o=o==="transformOrigin"?Ot:ot),ci(n,o);l&&(ci(n,ot),a&&(a.svg&&n.removeAttribute("transform"),r.scale=r.rotate=r.translate="none",tr(n,1),a.uncache=1,Nc(r)))}},Cr={clearProps:function(e,t,n,r,s){if(s.data!=="isFromStart"){var a=e._pt=new Nt(e._pt,t,n,0,0,Kg);return a.u=r,a.pr=-10,a.tween=s,e._props.push(n),1}}},er=[1,0,0,1,0,0],Gc={},kc=function(e){return e==="matrix(1, 0, 0, 1, 0, 0)"||e==="none"||!e},Zo=function(e){var t=en(e,ot);return kc(t)?er:t.substr(7).match(ql).map(pt)},va=function(e,t){var n=e._gsap||ii(e),r=e.style,s=Zo(e),a,o,l,c;return n.svg&&e.getAttribute("transform")?(l=e.transform.baseVal.consolidate().matrix,s=[l.a,l.b,l.c,l.d,l.e,l.f],s.join(",")==="1,0,0,1,0,0"?er:s):(s===er&&!e.offsetParent&&e!==xi&&!n.svg&&(l=r.display,r.display="block",a=e.parentNode,(!a||!e.offsetParent&&!e.getBoundingClientRect().width)&&(c=1,o=e.nextElementSibling,xi.appendChild(e)),s=Zo(e),l?r.display=l:ci(e,"display"),c&&(o?a.insertBefore(e,o):a?a.appendChild(e):xi.removeChild(e))),t&&s.length>6?[s[0],s[1],s[4],s[5],s[12],s[13]]:s)},Ws=function(e,t,n,r,s,a){var o=e._gsap,l=s||va(e,!0),c=o.xOrigin||0,u=o.yOrigin||0,f=o.xOffset||0,p=o.yOffset||0,m=l[0],S=l[1],_=l[2],h=l[3],d=l[4],M=l[5],A=t.split(" "),E=parseFloat(A[0])||0,w=parseFloat(A[1])||0,y,b,P,v;n?l!==er&&(b=m*h-S*_)&&(P=E*(h/b)+w*(-_/b)+(_*M-h*d)/b,v=E*(-S/b)+w*(m/b)-(m*M-S*d)/b,E=P,w=v):(y=Bc(e),E=y.x+(~A[0].indexOf("%")?E/100*y.width:E),w=y.y+(~(A[1]||A[0]).indexOf("%")?w/100*y.height:w)),r||r!==!1&&o.smooth?(d=E-c,M=w-u,o.xOffset=f+(d*m+M*_)-d,o.yOffset=p+(d*S+M*h)-M):o.xOffset=o.yOffset=0,o.xOrigin=E,o.yOrigin=w,o.smooth=!!r,o.origin=t,o.originIsAbsolute=!!n,e.style[Ot]="0px 0px",a&&(Pn(a,o,"xOrigin",c,E),Pn(a,o,"yOrigin",u,w),Pn(a,o,"xOffset",f,o.xOffset),Pn(a,o,"yOffset",p,o.yOffset)),e.setAttribute("data-svg-origin",E+" "+w)},tr=function(e,t){var n=e._gsap||new Ac(e);if("x"in n&&!t&&!n.uncache)return n;var r=e.style,s=n.scaleX<0,a="px",o="deg",l=getComputedStyle(e),c=en(e,Ot)||"0",u,f,p,m,S,_,h,d,M,A,E,w,y,b,P,v,T,L,G,F,W,j,H,Q,k,re,V,ae,Ae,Qe,X,ie;return u=f=p=_=h=d=M=A=E=0,m=S=1,n.svg=!!(e.getCTM&&Hc(e)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(r[ot]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[ot]!=="none"?l[ot]:"")),r.scale=r.rotate=r.translate="none"),b=va(e,n.svg),n.svg&&(n.uncache?(k=e.getBBox(),c=n.xOrigin-k.x+"px "+(n.yOrigin-k.y)+"px",Q=""):Q=!t&&e.getAttribute("data-svg-origin"),Ws(e,Q||c,!!Q||n.originIsAbsolute,n.smooth!==!1,b)),w=n.xOrigin||0,y=n.yOrigin||0,b!==er&&(L=b[0],G=b[1],F=b[2],W=b[3],u=j=b[4],f=H=b[5],b.length===6?(m=Math.sqrt(L*L+G*G),S=Math.sqrt(W*W+F*F),_=L||G?pi(G,L)*qn:0,M=F||W?pi(F,W)*qn+_:0,M&&(S*=Math.abs(Math.cos(M*Ei))),n.svg&&(u-=w-(w*L+y*F),f-=y-(w*G+y*W))):(ie=b[6],Qe=b[7],V=b[8],ae=b[9],Ae=b[10],X=b[11],u=b[12],f=b[13],p=b[14],P=pi(ie,Ae),h=P*qn,P&&(v=Math.cos(-P),T=Math.sin(-P),Q=j*v+V*T,k=H*v+ae*T,re=ie*v+Ae*T,V=j*-T+V*v,ae=H*-T+ae*v,Ae=ie*-T+Ae*v,X=Qe*-T+X*v,j=Q,H=k,ie=re),P=pi(-F,Ae),d=P*qn,P&&(v=Math.cos(-P),T=Math.sin(-P),Q=L*v-V*T,k=G*v-ae*T,re=F*v-Ae*T,X=W*T+X*v,L=Q,G=k,F=re),P=pi(G,L),_=P*qn,P&&(v=Math.cos(P),T=Math.sin(P),Q=L*v+G*T,k=j*v+H*T,G=G*v-L*T,H=H*v-j*T,L=Q,j=k),h&&Math.abs(h)+Math.abs(_)>359.9&&(h=_=0,d=180-d),m=pt(Math.sqrt(L*L+G*G+F*F)),S=pt(Math.sqrt(H*H+ie*ie)),P=pi(j,H),M=Math.abs(P)>2e-4?P*qn:0,E=X?1/(X<0?-X:X):0),n.svg&&(Q=e.getAttribute("transform"),n.forceCSS=e.setAttribute("transform","")||!kc(en(e,ot)),Q&&e.setAttribute("transform",Q))),Math.abs(M)>90&&Math.abs(M)<270&&(s?(m*=-1,M+=_<=0?180:-180,_+=_<=0?180:-180):(S*=-1,M+=M<=0?180:-180)),t=t||n.uncache,n.x=u-((n.xPercent=u&&(!t&&n.xPercent||(Math.round(e.offsetWidth/2)===Math.round(-u)?-50:0)))?e.offsetWidth*n.xPercent/100:0)+a,n.y=f-((n.yPercent=f&&(!t&&n.yPercent||(Math.round(e.offsetHeight/2)===Math.round(-f)?-50:0)))?e.offsetHeight*n.yPercent/100:0)+a,n.z=p+a,n.scaleX=pt(m),n.scaleY=pt(S),n.rotation=pt(_)+o,n.rotationX=pt(h)+o,n.rotationY=pt(d)+o,n.skewX=M+o,n.skewY=A+o,n.transformPerspective=E+a,(n.zOrigin=parseFloat(c.split(" ")[2])||!t&&n.zOrigin||0)&&(r[Ot]=Pr(c)),n.xOffset=n.yOffset=0,n.force3D=Wt.force3D,n.renderTransform=n.svg?qg:Fc?Vc:Yg,n.uncache=0,n},Pr=function(e){return(e=e.split(" "))[0]+" "+e[1]},cs=function(e,t,n){var r=At(t);return pt(parseFloat(t)+parseFloat(Bn(e,"x",n+"px",r)))+r},Yg=function(e,t){t.z="0px",t.rotationY=t.rotationX="0deg",t.force3D=0,Vc(e,t)},Wn="0deg",Ni="0px",Xn=") ",Vc=function(e,t){var n=t||this,r=n.xPercent,s=n.yPercent,a=n.x,o=n.y,l=n.z,c=n.rotation,u=n.rotationY,f=n.rotationX,p=n.skewX,m=n.skewY,S=n.scaleX,_=n.scaleY,h=n.transformPerspective,d=n.force3D,M=n.target,A=n.zOrigin,E="",w=d==="auto"&&e&&e!==1||d===!0;if(A&&(f!==Wn||u!==Wn)){var y=parseFloat(u)*Ei,b=Math.sin(y),P=Math.cos(y),v;y=parseFloat(f)*Ei,v=Math.cos(y),a=cs(M,a,b*v*-A),o=cs(M,o,-Math.sin(y)*-A),l=cs(M,l,P*v*-A+A)}h!==Ni&&(E+="perspective("+h+Xn),(r||s)&&(E+="translate("+r+"%, "+s+"%) "),(w||a!==Ni||o!==Ni||l!==Ni)&&(E+=l!==Ni||w?"translate3d("+a+", "+o+", "+l+") ":"translate("+a+", "+o+Xn),c!==Wn&&(E+="rotate("+c+Xn),u!==Wn&&(E+="rotateY("+u+Xn),f!==Wn&&(E+="rotateX("+f+Xn),(p!==Wn||m!==Wn)&&(E+="skew("+p+", "+m+Xn),(S!==1||_!==1)&&(E+="scale("+S+", "+_+Xn),M.style[ot]=E||"translate(0, 0)"},qg=function(e,t){var n=t||this,r=n.xPercent,s=n.yPercent,a=n.x,o=n.y,l=n.rotation,c=n.skewX,u=n.skewY,f=n.scaleX,p=n.scaleY,m=n.target,S=n.xOrigin,_=n.yOrigin,h=n.xOffset,d=n.yOffset,M=n.forceCSS,A=parseFloat(a),E=parseFloat(o),w,y,b,P,v;l=parseFloat(l),c=parseFloat(c),u=parseFloat(u),u&&(u=parseFloat(u),c+=u,l+=u),l||c?(l*=Ei,c*=Ei,w=Math.cos(l)*f,y=Math.sin(l)*f,b=Math.sin(l-c)*-p,P=Math.cos(l-c)*p,c&&(u*=Ei,v=Math.tan(c-u),v=Math.sqrt(1+v*v),b*=v,P*=v,u&&(v=Math.tan(u),v=Math.sqrt(1+v*v),w*=v,y*=v)),w=pt(w),y=pt(y),b=pt(b),P=pt(P)):(w=f,P=p,y=b=0),(A&&!~(a+"").indexOf("px")||E&&!~(o+"").indexOf("px"))&&(A=Bn(m,"x",a,"px"),E=Bn(m,"y",o,"px")),(S||_||h||d)&&(A=pt(A+S-(S*w+_*b)+h),E=pt(E+_-(S*y+_*P)+d)),(r||s)&&(v=m.getBBox(),A=pt(A+r/100*v.width),E=pt(E+s/100*v.height)),v="matrix("+w+","+y+","+b+","+P+","+A+","+E+")",m.setAttribute("transform",v),M&&(m.style[ot]=v)},jg=function(e,t,n,r,s){var a=360,o=xt(s),l=parseFloat(s)*(o&&~s.indexOf("rad")?qn:1),c=l-r,u=r+c+"deg",f,p;return o&&(f=s.split("_")[1],f==="short"&&(c%=a,c!==c%(a/2)&&(c+=c<0?a:-360)),f==="cw"&&c<0?c=(c+a*Xo)%a-~~(c/a)*a:f==="ccw"&&c>0&&(c=(c-a*Xo)%a-~~(c/a)*a)),e._pt=p=new Nt(e._pt,t,n,r,c,Dg),p.e=u,p.u="deg",e._props.push(n),p},Qo=function(e,t){for(var n in t)e[n]=t[n];return e},$g=function(e,t,n){var r=Qo({},n._gsap),s="perspective,force3D,transformOrigin,svgOrigin",a=n.style,o,l,c,u,f,p,m,S;r.svg?(c=n.getAttribute("transform"),n.setAttribute("transform",""),a[ot]=t,o=tr(n,1),ci(n,ot),n.setAttribute("transform",c)):(c=getComputedStyle(n)[ot],a[ot]=t,o=tr(n,1),a[ot]=c);for(l in Rn)c=r[l],u=o[l],c!==u&&s.indexOf(l)<0&&(m=At(c),S=At(u),f=m!==S?Bn(n,l,c,S):parseFloat(c),p=parseFloat(u),e._pt=new Nt(e._pt,o,l,f,p-f,ks),e._pt.u=S||0,e._props.push(l));Qo(o,r)};Ut("padding,margin,Width,Radius",function(i,e){var t="Top",n="Right",r="Bottom",s="Left",a=(e<3?[t,n,r,s]:[t+s,t+n,r+n,r+s]).map(function(o){return e<2?i+o:"border"+o+i});Cr[e>1?"border"+i:i]=function(o,l,c,u,f){var p,m;if(arguments.length<4)return p=a.map(function(S){return xn(o,S,c)}),m=p.join(" "),m.split(p[0]).length===5?p[0]:m;p=(u+"").split(" "),m={},a.forEach(function(S,_){return m[S]=p[_]=p[_]||p[(_-1)/2|0]}),o.init(l,m,f)}});var zc={name:"css",register:zs,targetTest:function(e){return e.style&&e.nodeType},init:function(e,t,n,r,s){var a=this._props,o=e.style,l=n.vars.startAt,c,u,f,p,m,S,_,h,d,M,A,E,w,y,b,P;ma||zs(),this.styles=this.styles||Oc(e),P=this.styles.props,this.tween=n;for(_ in t)if(_!=="autoRound"&&(u=t[_],!(Gt[_]&&Rc(_,t,n,r,e,s)))){if(m=typeof u,S=Cr[_],m==="function"&&(u=u.call(n,r,e,s),m=typeof u),m==="string"&&~u.indexOf("random(")&&(u=Zi(u)),S)S(this,e,_,u,n)&&(b=1);else if(_.substr(0,2)==="--")c=(getComputedStyle(e).getPropertyValue(_)+"").trim(),u+="",Un.lastIndex=0,Un.test(c)||(h=At(c),d=At(u)),d?h!==d&&(c=Bn(e,_,c,d)+d):h&&(u+=h),this.add(o,"setProperty",c,u,r,s,0,0,_),a.push(_),P.push(_,0,o[_]);else if(m!=="undefined"){if(l&&_ in l?(c=typeof l[_]=="function"?l[_].call(n,r,e,s):l[_],xt(c)&&~c.indexOf("random(")&&(c=Zi(c)),At(c+"")||c==="auto"||(c+=Wt.units[_]||At(xn(e,_))||""),(c+"").charAt(1)==="="&&(c=xn(e,_))):c=xn(e,_),p=parseFloat(c),M=m==="string"&&u.charAt(1)==="="&&u.substr(0,2),M&&(u=u.substr(2)),f=parseFloat(u),_ in fn&&(_==="autoAlpha"&&(p===1&&xn(e,"visibility")==="hidden"&&f&&(p=0),P.push("visibility",0,o.visibility),Pn(this,o,"visibility",p?"inherit":"hidden",f?"inherit":"hidden",!f)),_!=="scale"&&_!=="transform"&&(_=fn[_],~_.indexOf(",")&&(_=_.split(",")[0]))),A=_ in Rn,A){if(this.styles.save(_),m==="string"&&u.substring(0,6)==="var(--"&&(u=en(e,u.substring(4,u.indexOf(")"))),f=parseFloat(u)),E||(w=e._gsap,w.renderTransform&&!t.parseTransform||tr(e,t.parseTransform),y=t.smoothOrigin!==!1&&w.smooth,E=this._pt=new Nt(this._pt,o,ot,0,1,w.renderTransform,w,0,-1),E.dep=1),_==="scale")this._pt=new Nt(this._pt,w,"scaleY",w.scaleY,(M?Si(w.scaleY,M+f):f)-w.scaleY||0,ks),this._pt.u=0,a.push("scaleY",_),_+="X";else if(_==="transformOrigin"){P.push(Ot,0,o[Ot]),u=Xg(u),w.svg?Ws(e,u,0,y,0,this):(d=parseFloat(u.split(" ")[2])||0,d!==w.zOrigin&&Pn(this,w,"zOrigin",w.zOrigin,d),Pn(this,o,_,Pr(c),Pr(u)));continue}else if(_==="svgOrigin"){Ws(e,u,1,y,0,this);continue}else if(_ in Gc){jg(this,w,_,p,M?Si(p,M+u):u);continue}else if(_==="smoothOrigin"){Pn(this,w,"smooth",w.smooth,u);continue}else if(_==="force3D"){w[_]=u;continue}else if(_==="transform"){$g(this,u,e);continue}}else _ in o||(_=Pi(_)||_);if(A||(f||f===0)&&(p||p===0)&&!Lg.test(u)&&_ in o)h=(c+"").substr((p+"").length),f||(f=0),d=At(u)||(_ in Wt.units?Wt.units[_]:h),h!==d&&(p=Bn(e,_,c,d)),this._pt=new Nt(this._pt,A?w:o,_,p,(M?Si(p,M+f):f)-p,!A&&(d==="px"||_==="zIndex")&&t.autoRound!==!1?Ug:ks),this._pt.u=d||0,h!==d&&d!=="%"&&(this._pt.b=c,this._pt.r=Ig);else if(_ in o)Wg.call(this,e,_,c,M?M+u:u);else if(_ in e)this.add(e,_,c||e[_],M?M+u:u,r,s);else if(_!=="parseTransform"){sa(_,u);continue}A||(_ in o?P.push(_,0,o[_]):typeof e[_]=="function"?P.push(_,2,e[_]()):P.push(_,1,c||e[_])),a.push(_)}}b&&Lc(this)},render:function(e,t){if(t.tween._time||!_a())for(var n=t._pt;n;)n.r(e,n.d),n=n._next;else t.styles.revert()},get:xn,aliases:fn,getSetter:function(e,t,n){var r=fn[t];return r&&r.indexOf(",")<0&&(t=r),t in Rn&&t!==Ot&&(e._gsap.x||xn(e,"x"))?n&&Wo===n?t==="scale"?Bg:Fg:(Wo=n||{})&&(t==="scale"?Hg:Gg):e.style&&!na(e.style[t])?Ng:~t.indexOf("-")?Og:ha(e,t)},core:{_removeProperty:ci,_getMatrix:va}};Ft.utils.checkPrefix=Pi;Ft.core.getStyleSaver=Oc;(function(i,e,t,n){var r=Ut(i+","+e+","+t,function(s){Rn[s]=1});Ut(e,function(s){Wt.units[s]="deg",Gc[s]=1}),fn[r[13]]=i+","+e,Ut(n,function(s){var a=s.split(":");fn[a[1]]=r[a[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");Ut("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(i){Wt.units[i]="px"});Ft.registerPlugin(zc);var zt=Ft.registerPlugin(zc)||Ft;zt.core.Tween;const $=(()=>{let i=!1,e=!1,t=!1,n=3,r=!1,s=0,a=!1,o=null,l=!1;const c=5;let u={player:null,opponent:null},f={moveSpeed:7,nearHalfwayDistance:10,timeSlowdownFactor:.3,horseWalkSpeed:.5,startPosX:{left:20,right:-20}},p=null,m=!1;const S={countdown:[],boutStart:[],boutEnd:[],gameEnd:[],winnerRevealed:[],stateChange:[],pointsChanged:[],transitionMidpoint:[],boutDataChanged:[],boutCompleted:[],positionsReset:[],gameReset:[]},_={red:0,blue:0},h={},d={playerReachedEnd:!1,opponentReachedEnd:!1,playerWalkedDistance:0,opponentWalkedDistance:0,requiredWalkDistance:1},M=(V,ae,Ae)=>{h[V]||(h[V]={red:{part_hit:null,pts_earned:0,mph_on_contact:0},blue:{part_hit:null,pts_earned:0,mph_on_contact:0}}),h[V][ae]={...h[V][ae],...Ae},re("boutDataChanged",{team:ae,bout:V,metadata:h[V],allMetadata:{...h}}),Ae.pts_earned>0&&(_[ae]+=Ae.pts_earned,re("pointsChanged",{team:ae,points:_[ae],addedPoints:Ae.pts_earned,bout:V,hitData:Ae}),console.log(y(s))),h[V].red.pts_earned!==0&&h[V].blue.pts_earned!==0&&re("boutEnd",{bout:V,metadata:h[V],points:{..._}})},A=()=>s,E=()=>o?((Date.now()-o)/1e3).toFixed(2):"0.00",w=V=>V==="red"||V==="blue"?_[V]:{..._},y=V=>V?h[V]||null:{...h},b=()=>c,P=()=>s>=c,v=()=>{if(st.stopSound("cheer"),P()&&!l){console.log("GAME END CALLED GSM"),r=!1,l=!0;let V=_.red>_.blue?"red":_.blue>_.red?"blue":"tie";st.playSound("drumroll",.5),re("gameEnd",{finalPoints:{..._},totalBouts:c,winner:V}),setTimeout(()=>{console.log("WINNER REVEALED GSM"),re("winnerRevealed",{finalPoints:{..._},winner:V})},6e3);return}s++,t=!0,n=3,r=!1,m=!0,H(),re("boutStart",{bout:s}),p=setInterval(()=>{let V;n===3?V="marks":n===2?V="ready":n===1&&(V="joust"),re("countdown",{timer:n,bout:s}),V&&(st.playSound(V,{loop:!1,volume:.5}),n-=1),n<=0&&(clearInterval(p),r=!0,o||(o=Date.now()),re("countdown",{timer:0,bout:s}),re("stateChange",{can_move:r,bout:s}))},1e3)},T=(V=!0)=>{V?d.playerReachedEnd=!0:d.opponentReachedEnd=!0,G()},L=(V=!0,ae)=>{V?d.playerWalkedDistance=ae:d.opponentWalkedDistance=ae,G()},G=()=>{if(!m)return;const V=d.playerReachedEnd&&d.playerWalkedDistance>=d.requiredWalkDistance,ae=d.opponentReachedEnd&&d.opponentWalkedDistance>=d.requiredWalkDistance;V&&ae&&F()},F=()=>{console.log("Both players completed the bout, starting new bout"),m=!1,W(),re("boutCompleted",{bout:s,metadata:y(s),nextBout:s+1}),re("positionsReset",{swap:!0,nextBout:s+1}),setTimeout(()=>{v()},500)},W=()=>{let V=document.getElementById("screen-transition-overlay");V||(V=document.createElement("div"),V.id="screen-transition-overlay",V.style.position="fixed",V.style.top="0",V.style.left="0",V.style.width="100%",V.style.height="100%",V.style.backgroundColor="#f2d5a7",V.style.zIndex="1000",V.style.transformOrigin="left",V.style.transform="scaleX(0)",document.body.appendChild(V)),zt.set(V,{scaleX:0,opacity:1,display:"block"});const ae=zt.timeline({onComplete:()=>{zt.set(V,{display:"none"})}});return st.playSound("woosh",.2),ae.to(V,{scaleX:1,duration:.4,ease:"power2.in"}).call(()=>{re("transitionMidpoint",{bout:s,nextBout:s+1})}).to(V,{scaleX:0,transformOrigin:"right",duration:.8,ease:"power2.out",delay:.1}),ae},j=(V,ae)=>{V?u.player=ae:u.opponent=ae},H=()=>{d.playerReachedEnd=!1,d.opponentReachedEnd=!1,d.playerWalkedDistance=0,d.opponentWalkedDistance=0},Q=()=>{p&&(clearInterval(p),p=null),t=!1,s=0,o=null,r=!1,n=3,m=!1,l=!1,a=!1,_.red=0,_.blue=0,Object.keys(h).forEach(V=>delete h[V]),H(),re("pointsChanged",{team:"red",points:0,addedPoints:0}),re("pointsChanged",{team:"blue",points:0,addedPoints:0}),re("gameReset",{resetComplete:!0})},k=(V,ae)=>S[V]?(S[V].push(ae),()=>{S[V]=S[V].filter(Ae=>Ae!==ae)}):()=>{},re=(V,ae)=>{S[V]&&S[V].forEach(Ae=>Ae(ae))};return k("transitionMidpoint",({bout:V})=>{const ae=y(V);(!ae||ae.red.pts_earned===0)&&M(V,"red",{part_hit:"miss",pts_earned:-1,mph_on_contact:-1}),(!ae||ae.blue.pts_earned===0)&&M(V,"blue",{part_hit:"miss",pts_earned:-1,mph_on_contact:-1})}),{get debug(){return i},set debug(V){i=V,re("stateChange",{debug:i})},get use_shaders(){return e},set use_shaders(V){e=V,re("stateChange",{use_shaders:e})},get movementOptions(){return f},get paused(){return a},togglePause(){return a=!a,re("stateChange",{paused:a}),a},setPause(V){return a!==V&&(a=V,re("stateChange",{paused:a})),a},get game_started(){return t},get bout_countdown_timer(){return n},get can_move(){return r},get boutInProgress(){return m},get playerEntity(){return u.player},get opponentEntity(){return u.opponent},get knights(){return u},setKnight:j,getBout:A,getElapsedTime:E,getPoints:w,getBoutMetadata:y,setBoutMetadata:M,getTotalBouts:b,isGameComplete:P,playScreenTransition:W,startBout:v,resetGame:Q,on:k,markPlayerReachedEnd:T,updateWalkDistance:L,checkBoutCompletion:G,completeBout:F,resetBoutCompletionData:H}})();function Jo(i,e){if(e===yf)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===bs||e===Il){let t=i.getIndex();if(t===null){const a=[],o=i.getAttribute("position");if(o!==void 0){for(let l=0;l<o.count;l++)a.push(l);i.setIndex(a),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}const n=t.count-2,r=[];if(e===bs)for(let a=1;a<=n;a++)r.push(t.getX(0)),r.push(t.getX(a)),r.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(r.push(t.getX(a)),r.push(t.getX(a+1)),r.push(t.getX(a+2))):(r.push(t.getX(a+2)),r.push(t.getX(a+1)),r.push(t.getX(a)));r.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const s=i.clone();return s.setIndex(r),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}class Wc extends bf{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new tv(t)}),this.register(function(t){return new nv(t)}),this.register(function(t){return new fv(t)}),this.register(function(t){return new dv(t)}),this.register(function(t){return new hv(t)}),this.register(function(t){return new rv(t)}),this.register(function(t){return new sv(t)}),this.register(function(t){return new av(t)}),this.register(function(t){return new ov(t)}),this.register(function(t){return new ev(t)}),this.register(function(t){return new lv(t)}),this.register(function(t){return new iv(t)}),this.register(function(t){return new uv(t)}),this.register(function(t){return new cv(t)}),this.register(function(t){return new Qg(t)}),this.register(function(t){return new pv(t)}),this.register(function(t){return new mv(t)})}load(e,t,n,r){const s=this;let a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){const c=ki.extractUrlBase(e);a=ki.resolveURL(c,this.path)}else a=ki.extractUrlBase(e);this.manager.itemStart(e);const o=function(c){r?r(c):console.error(c),s.manager.itemError(e),s.manager.itemEnd(e)},l=new Ul(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{s.parse(c,a,function(u){t(u),s.manager.itemEnd(e)},o)}catch(u){o(u)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let s;const a={},o={},l=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Xc){try{a[Ue.KHR_BINARY_GLTF]=new _v(e)}catch(f){r&&r(f);return}s=JSON.parse(a[Ue.KHR_BINARY_GLTF].content)}else s=JSON.parse(l.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){r&&r(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new Cv(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){const f=this.pluginCallbacks[u](c);f.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[f.name]=f,a[f.name]=!0}if(s.extensionsUsed)for(let u=0;u<s.extensionsUsed.length;++u){const f=s.extensionsUsed[u],p=s.extensionsRequired||[];switch(f){case Ue.KHR_MATERIALS_UNLIT:a[f]=new Jg;break;case Ue.KHR_DRACO_MESH_COMPRESSION:a[f]=new gv(s,this.dracoLoader);break;case Ue.KHR_TEXTURE_TRANSFORM:a[f]=new vv;break;case Ue.KHR_MESH_QUANTIZATION:a[f]=new Sv;break;default:p.indexOf(f)>=0&&o[f]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+f+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,r)}parseAsync(e,t){const n=this;return new Promise(function(r,s){n.parse(e,t,r,s)})}}function Zg(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}const Ue={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class Qg{constructor(e){this.parser=e,this.name=Ue.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){const s=t[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let r=t.cache.get(n);if(r)return r;const s=t.json,l=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e];let c;const u=new ze(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],Xt);const f=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new ws(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Nl(u),c.distance=f;break;case"spot":c=new wf(u),c.distance=f,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Sn(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),r=Promise.resolve(c),t.cache.add(n,r),r}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,s=n.json.nodes[e],o=(s.extensions&&s.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}}class Jg{constructor(){this.name=Ue.KHR_MATERIALS_UNLIT}getMaterialType(){return sn}extendParams(e,t,n){const r=[];e.color=new ze(1,1,1),e.opacity=1;const s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){const a=s.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],Xt),e.opacity=a[3]}s.baseColorTexture!==void 0&&r.push(n.assignTexture(e,"map",s.baseColorTexture,Nn))}return Promise.all(r)}}class ev{constructor(e){this.parser=e,this.name=Ue.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const s=r.extensions[this.name].emissiveStrength;return s!==void 0&&(t.emissiveIntensity=s),Promise.resolve()}}class tv{constructor(e){this.parser=e,this.name=Ue.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(e,t){const n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const s=[],a=r.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(s.push(n.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){const o=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new dt(o,o)}return Promise.all(s)}}class nv{constructor(e){this.parser=e,this.name=Ue.KHR_MATERIALS_DISPERSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(e,t){const r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const s=r.extensions[this.name];return t.dispersion=s.dispersion!==void 0?s.dispersion:0,Promise.resolve()}}class iv{constructor(e){this.parser=e,this.name=Ue.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(e,t){const n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const s=[],a=r.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(s)}}class rv{constructor(e){this.parser=e,this.name=Ue.KHR_MATERIALS_SHEEN}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(e,t){const n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const s=[];t.sheenColor=new ze(0,0,0),t.sheenRoughness=0,t.sheen=1;const a=r.extensions[this.name];if(a.sheenColorFactor!==void 0){const o=a.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],Xt)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&s.push(n.assignTexture(t,"sheenColorMap",a.sheenColorTexture,Nn)),a.sheenRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(s)}}class sv{constructor(e){this.parser=e,this.name=Ue.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(e,t){const n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const s=[],a=r.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&s.push(n.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(s)}}class av{constructor(e){this.parser=e,this.name=Ue.KHR_MATERIALS_VOLUME}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(e,t){const n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const s=[],a=r.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&s.push(n.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;const o=a.attenuationColor||[1,1,1];return t.attenuationColor=new ze().setRGB(o[0],o[1],o[2],Xt),Promise.all(s)}}class ov{constructor(e){this.parser=e,this.name=Ue.KHR_MATERIALS_IOR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(e,t){const r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const s=r.extensions[this.name];return t.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}}class lv{constructor(e){this.parser=e,this.name=Ue.KHR_MATERIALS_SPECULAR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(e,t){const n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const s=[],a=r.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&s.push(n.assignTexture(t,"specularIntensityMap",a.specularTexture));const o=a.specularColorFactor||[1,1,1];return t.specularColor=new ze().setRGB(o[0],o[1],o[2],Xt),a.specularColorTexture!==void 0&&s.push(n.assignTexture(t,"specularColorMap",a.specularColorTexture,Nn)),Promise.all(s)}}class cv{constructor(e){this.parser=e,this.name=Ue.EXT_MATERIALS_BUMP}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(e,t){const n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const s=[],a=r.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&s.push(n.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(s)}}class uv{constructor(e){this.parser=e,this.name=Ue.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(e,t){const n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const s=[],a=r.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&s.push(n.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(s)}}class fv{constructor(e){this.parser=e,this.name=Ue.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;const s=r.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,a)}}class dv{constructor(e){this.parser=e,this.name=Ue.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,r=n.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;const a=s.extensions[t],o=r.images[a.source];let l=n.textureLoader;if(o.uri){const c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,a.source,l);if(r.extensionsRequired&&r.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class hv{constructor(e){this.parser=e,this.name=Ue.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,r=n.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;const a=s.extensions[t],o=r.images[a.source];let l=n.textureLoader;if(o.uri){const c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,a.source,l);if(r.extensionsRequired&&r.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class pv{constructor(e){this.name=Ue.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const r=n.extensions[this.name],s=this.parser.getDependency("buffer",r.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(o){const l=r.byteOffset||0,c=r.byteLength||0,u=r.count,f=r.byteStride,p=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(u,f,p,r.mode,r.filter).then(function(m){return m.buffer}):a.ready.then(function(){const m=new ArrayBuffer(u*f);return a.decodeGltfBuffer(new Uint8Array(m),u,f,p,r.mode,r.filter),m})})}else return null}}class mv{constructor(e){this.name=Ue.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const r=t.meshes[n.mesh];for(const c of r.primitives)if(c.mode!==Qt.TRIANGLES&&c.mode!==Qt.TRIANGLE_STRIP&&c.mode!==Qt.TRIANGLE_FAN&&c.mode!==void 0)return null;const a=n.extensions[this.name].attributes,o=[],l={};for(const c in a)o.push(this.parser.getDependency("accessor",a[c]).then(u=>(l[c]=u,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{const u=c.pop(),f=u.isGroup?u.children:[u],p=c[0].count,m=[];for(const S of f){const _=new hn,h=new te,d=new un,M=new te(1,1,1),A=new Cf(S.geometry,S.material,p);for(let E=0;E<p;E++)l.TRANSLATION&&h.fromBufferAttribute(l.TRANSLATION,E),l.ROTATION&&d.fromBufferAttribute(l.ROTATION,E),l.SCALE&&M.fromBufferAttribute(l.SCALE,E),A.setMatrixAt(E,_.compose(h,d,M));for(const E in l)if(E==="_COLOR_0"){const w=l[E];A.instanceColor=new Pf(w.array,w.itemSize,w.normalized)}else E!=="TRANSLATION"&&E!=="ROTATION"&&E!=="SCALE"&&S.geometry.setAttribute(E,l[E]);Ol.prototype.copy.call(A,S),this.parser.assignFinalMaterial(A),m.push(A)}return u.isGroup?(u.clear(),u.add(...m),u):m[0]}))}}const Xc="glTF",Oi=12,el={JSON:1313821514,BIN:5130562};class _v{constructor(e){this.name=Ue.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,Oi),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Xc)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const r=this.header.length-Oi,s=new DataView(e,Oi);let a=0;for(;a<r;){const o=s.getUint32(a,!0);a+=4;const l=s.getUint32(a,!0);if(a+=4,l===el.JSON){const c=new Uint8Array(e,Oi+a,o);this.content=n.decode(c)}else if(l===el.BIN){const c=Oi+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class gv{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Ue.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,r=this.dracoLoader,s=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(const u in a){const f=Xs[u]||u.toLowerCase();o[f]=a[u]}for(const u in e.attributes){const f=Xs[u]||u.toLowerCase();if(a[u]!==void 0){const p=n.accessors[e.attributes[u]],m=Ti[p.componentType];c[f]=m.name,l[f]=p.normalized===!0}}return t.getDependency("bufferView",s).then(function(u){return new Promise(function(f,p){r.decodeDracoFile(u,function(m){for(const S in m.attributes){const _=m.attributes[S],h=l[S];h!==void 0&&(_.normalized=h)}f(m)},o,c,Xt,p)})})}}class vv{constructor(){this.name=Ue.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class Sv{constructor(){this.name=Ue.KHR_MESH_QUANTIZATION}}class Kc extends Wf{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r*3+r;for(let a=0;a!==r;a++)t[a]=n[s+a];return t}interpolate_(e,t,n,r){const s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,u=r-t,f=(n-t)/u,p=f*f,m=p*f,S=e*c,_=S-c,h=-2*m+3*p,d=m-p,M=1-h,A=d-p+f;for(let E=0;E!==o;E++){const w=a[_+E+o],y=a[_+E+l]*u,b=a[S+E+o],P=a[S+E]*u;s[E]=M*w+A*y+h*b+d*P}return s}}const xv=new un;class Ev extends Kc{interpolate_(e,t,n,r){const s=super.interpolate_(e,t,n,r);return xv.fromArray(s).normalize().toArray(s),s}}const Qt={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},Ti={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},tl={9728:ti,9729:Tn,9984:vl,9985:fr,9986:Fi,9987:$n},nl={33071:gl,33648:_l,10497:On},us={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Xs={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},yn={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Tv={CUBICSPLINE:void 0,LINEAR:Fl,STEP:Vf},fs={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Mv(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Er({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Mi})),i.DefaultMaterial}function Kn(i,e,t){for(const n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Sn(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Av(i,e,t){let n=!1,r=!1,s=!1;for(let c=0,u=e.length;c<u;c++){const f=e[c];if(f.POSITION!==void 0&&(n=!0),f.NORMAL!==void 0&&(r=!0),f.COLOR_0!==void 0&&(s=!0),n&&r&&s)break}if(!n&&!r&&!s)return Promise.resolve(i);const a=[],o=[],l=[];for(let c=0,u=e.length;c<u;c++){const f=e[c];if(n){const p=f.POSITION!==void 0?t.getDependency("accessor",f.POSITION):i.attributes.position;a.push(p)}if(r){const p=f.NORMAL!==void 0?t.getDependency("accessor",f.NORMAL):i.attributes.normal;o.push(p)}if(s){const p=f.COLOR_0!==void 0?t.getDependency("accessor",f.COLOR_0):i.attributes.color;l.push(p)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){const u=c[0],f=c[1],p=c[2];return n&&(i.morphAttributes.position=u),r&&(i.morphAttributes.normal=f),s&&(i.morphAttributes.color=p),i.morphTargetsRelative=!0,i})}function Rv(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,r=t.length;n<r;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function yv(i){let e;const t=i.extensions&&i.extensions[Ue.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+ds(t.attributes):e=i.indices+":"+ds(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,r=i.targets.length;n<r;n++)e+=":"+ds(i.targets[n]);return e}function ds(i){let e="";const t=Object.keys(i).sort();for(let n=0,r=t.length;n<r;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Ks(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function bv(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const wv=new hn;class Cv{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Zg,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,r=-1,s=!1,a=-1;if(typeof navigator<"u"){const o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;const l=o.match(/Version\/(\d+)/);r=n&&l?parseInt(l[1],10):-1,s=o.indexOf("Firefox")>-1,a=s?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&r<17||s&&a<98?this.textureLoader=new Qs(this.options.manager):this.textureLoader=new Lf(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Ul(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,r=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){const o={scene:a[0][r.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:r.asset,parser:n,userData:{}};return Kn(s,o,r),Sn(o,r),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(const l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let r=0,s=t.length;r<s;r++){const a=t[r].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let r=0,s=e.length;r<s;r++){const a=e[r];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const r=n.clone(),s=(a,o)=>{const l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(const[c,u]of a.children.entries())s(u,o.children[c])};return s(n,r),r.name+="_instance_"+e.uses[t]++,r}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const r=e(t[n]);if(r)return r}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let r=0;r<t.length;r++){const s=e(t[r]);s&&n.push(s)}return n}getDependency(e,t){const n=e+":"+t;let r=this.cache.get(n);if(!r){switch(e){case"scene":r=this.loadScene(t);break;case"node":r=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":r=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":r=this.loadAccessor(t);break;case"bufferView":r=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":r=this.loadBuffer(t);break;case"material":r=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":r=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":r=this.loadSkin(t);break;case"animation":r=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!r)throw new Error("Unknown type: "+e);break}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,r=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(r.map(function(s,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Ue.KHR_BINARY_GLTF].body);const r=this.options;return new Promise(function(s,a){n.load(ki.resolveURL(t.uri,r.path),s,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const r=t.byteLength||0,s=t.byteOffset||0;return n.slice(s,s+r)})}loadAccessor(e){const t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){const a=us[r.type],o=Ti[r.componentType],l=r.normalized===!0,c=new o(r.count*a);return Promise.resolve(new ni(c,a,l))}const s=[];return r.bufferView!==void 0?s.push(this.getDependency("bufferView",r.bufferView)):s.push(null),r.sparse!==void 0&&(s.push(this.getDependency("bufferView",r.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",r.sparse.values.bufferView))),Promise.all(s).then(function(a){const o=a[0],l=us[r.type],c=Ti[r.componentType],u=c.BYTES_PER_ELEMENT,f=u*l,p=r.byteOffset||0,m=r.bufferView!==void 0?n.bufferViews[r.bufferView].byteStride:void 0,S=r.normalized===!0;let _,h;if(m&&m!==f){const d=Math.floor(p/m),M="InterleavedBuffer:"+r.bufferView+":"+r.componentType+":"+d+":"+r.count;let A=t.cache.get(M);A||(_=new c(o,d*m,r.count*m/u),A=new Df(_,m/u),t.cache.add(M,A)),h=new zf(A,l,p%m/u,S)}else o===null?_=new c(r.count*l):_=new c(o,p,r.count*l),h=new ni(_,l,S);if(r.sparse!==void 0){const d=us.SCALAR,M=Ti[r.sparse.indices.componentType],A=r.sparse.indices.byteOffset||0,E=r.sparse.values.byteOffset||0,w=new M(a[1],A,r.sparse.count*d),y=new c(a[2],E,r.sparse.count*l);o!==null&&(h=new ni(h.array.slice(),h.itemSize,h.normalized)),h.normalized=!1;for(let b=0,P=w.length;b<P;b++){const v=w[b];if(h.setX(v,y[b*l]),l>=2&&h.setY(v,y[b*l+1]),l>=3&&h.setZ(v,y[b*l+2]),l>=4&&h.setW(v,y[b*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}h.normalized=S}return h})}loadTexture(e){const t=this.json,n=this.options,s=t.textures[e].source,a=t.images[s];let o=this.textureLoader;if(a.uri){const l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,s,o)}loadTextureImage(e,t,n){const r=this,s=this.json,a=s.textures[e],o=s.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];const c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=a.name||o.name||"",u.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(u.name=o.uri);const p=(s.samplers||{})[a.sampler]||{};return u.magFilter=tl[p.magFilter]||Tn,u.minFilter=tl[p.minFilter]||$n,u.wrapS=nl[p.wrapS]||On,u.wrapT=nl[p.wrapT]||On,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==ti&&u.minFilter!==Tn,r.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){const n=this,r=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());const a=r.images[e],o=self.URL||self.webkitURL;let l=a.uri||"",c=!1;if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(f){c=!0;const p=new Blob([f],{type:a.mimeType});return l=o.createObjectURL(p),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const u=Promise.resolve(l).then(function(f){return new Promise(function(p,m){let S=p;t.isImageBitmapLoader===!0&&(S=function(_){const h=new xr(_);h.needsUpdate=!0,p(h)}),t.load(ki.resolveURL(f,s.path),S,void 0,m)})}).then(function(f){return c===!0&&o.revokeObjectURL(l),Sn(f,a),f.userData.mimeType=a.mimeType||bv(a.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),f});return this.sourceCache[e]=u,u}assignTexture(e,t,n,r){const s=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),s.extensions[Ue.KHR_TEXTURE_TRANSFORM]){const o=n.extensions!==void 0?n.extensions[Ue.KHR_TEXTURE_TRANSFORM]:void 0;if(o){const l=s.associations.get(a);a=s.extensions[Ue.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),s.associations.set(a,l)}}return r!==void 0&&(a.colorSpace=r),e[t]=a,a})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const r=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){const o="PointsMaterial:"+n.uuid;let l=this.cache.get(o);l||(l=new If,qr.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){const o="LineBasicMaterial:"+n.uuid;let l=this.cache.get(o);l||(l=new Ir,qr.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(r||s||a){let o="ClonedMaterial:"+n.uuid+":";r&&(o+="derivative-tangents:"),s&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),s&&(l.vertexColors=!0),a&&(l.flatShading=!0),r&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Er}loadMaterial(e){const t=this,n=this.json,r=this.extensions,s=n.materials[e];let a;const o={},l=s.extensions||{},c=[];if(l[Ue.KHR_MATERIALS_UNLIT]){const f=r[Ue.KHR_MATERIALS_UNLIT];a=f.getMaterialType(),c.push(f.extendParams(o,s,t))}else{const f=s.pbrMetallicRoughness||{};if(o.color=new ze(1,1,1),o.opacity=1,Array.isArray(f.baseColorFactor)){const p=f.baseColorFactor;o.color.setRGB(p[0],p[1],p[2],Xt),o.opacity=p[3]}f.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",f.baseColorTexture,Nn)),o.metalness=f.metallicFactor!==void 0?f.metallicFactor:1,o.roughness=f.roughnessFactor!==void 0?f.roughnessFactor:1,f.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",f.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",f.metallicRoughnessTexture))),a=this._invokeOne(function(p){return p.getMaterialType&&p.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(p){return p.extendMaterialParams&&p.extendMaterialParams(e,o)})))}s.doubleSided===!0&&(o.side=ln);const u=s.alphaMode||fs.OPAQUE;if(u===fs.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,u===fs.MASK&&(o.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&a!==sn&&(c.push(t.assignTexture(o,"normalMap",s.normalTexture)),o.normalScale=new dt(1,1),s.normalTexture.scale!==void 0)){const f=s.normalTexture.scale;o.normalScale.set(f,f)}if(s.occlusionTexture!==void 0&&a!==sn&&(c.push(t.assignTexture(o,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&a!==sn){const f=s.emissiveFactor;o.emissive=new ze().setRGB(f[0],f[1],f[2],Xt)}return s.emissiveTexture!==void 0&&a!==sn&&c.push(t.assignTexture(o,"emissiveMap",s.emissiveTexture,Nn)),Promise.all(c).then(function(){const f=new a(o);return s.name&&(f.name=s.name),Sn(f,s),t.associations.set(f,{materials:e}),s.extensions&&Kn(r,f,s),f})}createUniqueName(e){const t=Uf.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,r=this.primitiveCache;function s(o){return n[Ue.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return il(l,o,t)})}const a=[];for(let o=0,l=e.length;o<l;o++){const c=e[o],u=yv(c),f=r[u];if(f)a.push(f.promise);else{let p;c.extensions&&c.extensions[Ue.KHR_DRACO_MESH_COMPRESSION]?p=s(c):p=il(new ui,c,t),r[u]={primitive:c,promise:p},a.push(p)}}return Promise.all(a)}loadMesh(e){const t=this,n=this.json,r=this.extensions,s=n.meshes[e],a=s.primitives,o=[];for(let l=0,c=a.length;l<c;l++){const u=a[l].material===void 0?Mv(this.cache):this.getDependency("material",a[l].material);o.push(u)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(l){const c=l.slice(0,l.length-1),u=l[l.length-1],f=[];for(let m=0,S=u.length;m<S;m++){const _=u[m],h=a[m];let d;const M=c[m];if(h.mode===Qt.TRIANGLES||h.mode===Qt.TRIANGLE_STRIP||h.mode===Qt.TRIANGLE_FAN||h.mode===void 0)d=s.isSkinnedMesh===!0?new Nf(_,M):new Rt(_,M),d.isSkinnedMesh===!0&&d.normalizeSkinWeights(),h.mode===Qt.TRIANGLE_STRIP?d.geometry=Jo(d.geometry,Il):h.mode===Qt.TRIANGLE_FAN&&(d.geometry=Jo(d.geometry,bs));else if(h.mode===Qt.LINES)d=new Of(_,M);else if(h.mode===Qt.LINE_STRIP)d=new Ur(_,M);else if(h.mode===Qt.LINE_LOOP)d=new Ff(_,M);else if(h.mode===Qt.POINTS)d=new Bf(_,M);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+h.mode);Object.keys(d.geometry.morphAttributes).length>0&&Rv(d,s),d.name=t.createUniqueName(s.name||"mesh_"+e),Sn(d,s),h.extensions&&Kn(r,d,h),t.assignFinalMaterial(d),f.push(d)}for(let m=0,S=f.length;m<S;m++)t.associations.set(f[m],{meshes:e,primitives:m});if(f.length===1)return s.extensions&&Kn(r,f[0],s),f[0];const p=new jr;s.extensions&&Kn(r,p,s),t.associations.set(p,{meshes:e});for(let m=0,S=f.length;m<S;m++)p.add(f[m]);return p})}loadCamera(e){let t;const n=this.json.cameras[e],r=n[n.type];if(!r){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new ei(Qn.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type==="orthographic"&&(t=new Dr(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Sn(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let r=0,s=t.joints.length;r<s;r++)n.push(this._loadNodeShallow(t.joints[r]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(r){const s=r.pop(),a=r,o=[],l=[];for(let c=0,u=a.length;c<u;c++){const f=a[c];if(f){o.push(f);const p=new hn;s!==null&&p.fromArray(s.array,c*16),l.push(p)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Hf(o,l)})}loadAnimation(e){const t=this.json,n=this,r=t.animations[e],s=r.name?r.name:"animation_"+e,a=[],o=[],l=[],c=[],u=[];for(let f=0,p=r.channels.length;f<p;f++){const m=r.channels[f],S=r.samplers[m.sampler],_=m.target,h=_.node,d=r.parameters!==void 0?r.parameters[S.input]:S.input,M=r.parameters!==void 0?r.parameters[S.output]:S.output;_.node!==void 0&&(a.push(this.getDependency("node",h)),o.push(this.getDependency("accessor",d)),l.push(this.getDependency("accessor",M)),c.push(S),u.push(_))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(f){const p=f[0],m=f[1],S=f[2],_=f[3],h=f[4],d=[];for(let M=0,A=p.length;M<A;M++){const E=p[M],w=m[M],y=S[M],b=_[M],P=h[M];if(E===void 0)continue;E.updateMatrix&&E.updateMatrix();const v=n._createAnimationTracks(E,w,y,b,P);if(v)for(let T=0;T<v.length;T++)d.push(v[T])}return new Gf(s,void 0,d)})}createNodeMesh(e){const t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency("mesh",r.mesh).then(function(s){const a=n._getNodeRef(n.meshCache,r.mesh,s);return r.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=r.weights.length;l<c;l++)o.morphTargetInfluences[l]=r.weights[l]}),a})}loadNode(e){const t=this.json,n=this,r=t.nodes[e],s=n._loadNodeShallow(e),a=[],o=r.children||[];for(let c=0,u=o.length;c<u;c++)a.push(n.getDependency("node",o[c]));const l=r.skin===void 0?Promise.resolve(null):n.getDependency("skin",r.skin);return Promise.all([s,Promise.all(a),l]).then(function(c){const u=c[0],f=c[1],p=c[2];p!==null&&u.traverse(function(m){m.isSkinnedMesh&&m.bind(p,wv)});for(let m=0,S=f.length;m<S;m++)u.add(f[m]);return u})}_loadNodeShallow(e){const t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const s=t.nodes[e],a=s.name?r.createUniqueName(s.name):"",o=[],l=r._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),s.camera!==void 0&&o.push(r.getDependency("camera",s.camera).then(function(c){return r._getNodeRef(r.cameraCache,s.camera,c)})),r._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let u;if(s.isBone===!0?u=new kf:c.length>1?u=new jr:c.length===1?u=c[0]:u=new Ol,u!==c[0])for(let f=0,p=c.length;f<p;f++)u.add(c[f]);if(s.name&&(u.userData.name=s.name,u.name=a),Sn(u,s),s.extensions&&Kn(n,u,s),s.matrix!==void 0){const f=new hn;f.fromArray(s.matrix),u.applyMatrix4(f)}else s.translation!==void 0&&u.position.fromArray(s.translation),s.rotation!==void 0&&u.quaternion.fromArray(s.rotation),s.scale!==void 0&&u.scale.fromArray(s.scale);return r.associations.has(u)||r.associations.set(u,{}),r.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],r=this,s=new jr;n.name&&(s.name=r.createUniqueName(n.name)),Sn(s,n),n.extensions&&Kn(t,s,n);const a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(r.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let u=0,f=l.length;u<f;u++)s.add(l[u]);const c=u=>{const f=new Map;for(const[p,m]of r.associations)(p instanceof qr||p instanceof xr)&&f.set(p,m);return u.traverse(p=>{const m=r.associations.get(p);m!=null&&f.set(p,m)}),f};return r.associations=c(s),s})}_createAnimationTracks(e,t,n,r,s){const a=[],o=e.name?e.name:e.uuid,l=[];yn[s.path]===yn.weights?e.traverse(function(p){p.morphTargetInfluences&&l.push(p.name?p.name:p.uuid)}):l.push(o);let c;switch(yn[s.path]){case yn.weights:c=lo;break;case yn.rotation:c=co;break;case yn.translation:case yn.scale:c=oo;break;default:switch(n.itemSize){case 1:c=lo;break;case 2:case 3:default:c=oo;break}break}const u=r.interpolation!==void 0?Tv[r.interpolation]:Fl,f=this._getArrayFromAccessor(n);for(let p=0,m=l.length;p<m;p++){const S=new c(l[p]+"."+yn[s.path],t.array,f,u);r.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(S),a.push(S)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=Ks(t.constructor),r=new Float32Array(t.length);for(let s=0,a=t.length;s<a;s++)r[s]=t[s]*n;t=r}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const r=this instanceof co?Ev:Kc;return new r(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function Pv(i,e,t){const n=e.attributes,r=new Xf;if(n.POSITION!==void 0){const o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(r.set(new te(l[0],l[1],l[2]),new te(c[0],c[1],c[2])),o.normalized){const u=Ks(Ti[o.componentType]);r.min.multiplyScalar(u),r.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const s=e.targets;if(s!==void 0){const o=new te,l=new te;for(let c=0,u=s.length;c<u;c++){const f=s[c];if(f.POSITION!==void 0){const p=t.json.accessors[f.POSITION],m=p.min,S=p.max;if(m!==void 0&&S!==void 0){if(l.setX(Math.max(Math.abs(m[0]),Math.abs(S[0]))),l.setY(Math.max(Math.abs(m[1]),Math.abs(S[1]))),l.setZ(Math.max(Math.abs(m[2]),Math.abs(S[2]))),p.normalized){const _=Ks(Ti[p.componentType]);l.multiplyScalar(_)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}r.expandByVector(o)}i.boundingBox=r;const a=new Kf;r.getCenter(a.center),a.radius=r.min.distanceTo(r.max)/2,i.boundingSphere=a}function il(i,e,t){const n=e.attributes,r=[];function s(a,o){return t.getDependency("accessor",a).then(function(l){i.setAttribute(o,l)})}for(const a in n){const o=Xs[a]||a.toLowerCase();o in i.attributes||r.push(s(n[a],o))}if(e.indices!==void 0&&!i.index){const a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});r.push(a)}return ut.workingColorSpace!==Xt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ut.workingColorSpace}" not supported.`),Sn(i,e),Pv(i,e,t),Promise.all(r).then(function(){return e.targets!==void 0?Av(i,e.targets,t):i})}class Yc{constructor(e,t,n){this.name=e,this.path=He(t),this.scene=n,this.model=null,this.animations=[],this.mixer=null,this.loadedTexture=null,this.loader=new Wc,this.textureLoader=new Qs,this.clock=new Bl,this.isLoaded=!1,this.callbacks=[],this.deltaAccumulator=0}load(e=null){if(this.isLoaded){e&&e(this.model,this.animations);return}e&&this.callbacks.push(e),this.loader.load(this.path,t=>{this.model=t.scene,this.model.name=this.name,this.animations=t.animations,this.scene.add(this.model),this.mixer=new Yf(this.model),console.log(`Model ${this.name} loaded with ${this.animations.length} animations`),this.isLoaded=!0,this.callbacks.forEach(n=>n(this.model,this.animations)),this.callbacks=[]},t=>{console.log("Model "+this.name+": "+t.loaded/t.total*100+"% loaded")},t=>{console.error(`Failed to load model '${this.name}' @ ${this.path}: `,t)})}setMaterial(e,t){const n=this.textureLoader.load(e);return n.name=t,n.colorSpace=Nn,n.wrapS=On,n.wrapT=On,n.flipY=!1,n.userData={mimeType:"image/png"},this.loadedTexture=n,this.model&&this.model.traverse(r=>{r instanceof Rt&&(r.material.map=n,console.log("Material changed to: "+n.name))}),n}update(e){this.mixer&&this.mixer.update(e)}playAnimation(e){if(!this.mixer||this.animations.length===0)return;const t=this.animations.find(n=>n.name===e);if(!t){console.warn(`Animation "${e}" not found`);return}this.mixer.stopAllAction(),this.mixer.clipAction(t).reset().fadeIn(.3).play()}dispose(){this.model&&(this.scene.remove(this.model),this.model.traverse(e=>{e.geometry&&e.geometry.dispose(),e.material&&(Array.isArray(e.material)?e.material.forEach(t=>t.dispose()):e.material.dispose())})),this.mixer&&this.mixer.stopAllAction()}}class Lv{constructor(e,t,n,r){this.scene=e,this.position={...t},this.flipped=n,this.isPlayer=r,this.modelPath="/models/horse/Horse.glb",this.materialPath=He("/models/horse/Materials"),this.materials={White:this.materialPath+"/MaterialWhite.png",Gray:this.materialPath+"/MaterialGray.png",Brown:this.materialPath+"/MaterialBrown.png",LightBrown:this.materialPath+"/MaterialLightBrown.png",BrownWhite:this.materialPath+"/MaterialBrownWhite.png",Sepia:this.materialPath+"/MaterialSepia.png",Inverted:this.materialPath+"/MaterialInverted.png",Funky:this.materialPath+"/MaterialFunky.png",Solarized:this.materialPath+"/MaterialSolarized.png",Scrambled:this.materialPath+"/MaterialScrambled.png",Polarized:this.materialPath+"/MaterialPolarized.png"},this.currentAnimation="",this.animator=new Yc("Horse",this.modelPath,e),this.animator.load(s=>{this.model=s,this.model.position.set(this.position.x,this.position.y,this.position.z),this.model.rotation.set(0,n?Math.PI/2:-Math.PI/2,0),this.randomizeMaterial(),this.playAnimation("Run")})}randomizeMaterial(){const e=Object.keys(this.materials),t=Object.values(this.materials),n=Math.floor(Math.random()*t.length),r=t[n],s=e[n];this.animator.setMaterial(r,s)}flip(){this.flipped=!this.flipped,this.model.rotation.set(0,this.flipped?Math.PI/2:-Math.PI/2,0)}faceKing(){this.model.rotation.set(0,0,0)}updatePosition(){this.model&&this.model.position.set(this.position.x,this.position.y,this.position.z)}update(e,t){t&&(this.position={...t},this.updatePosition()),this.animator.update(e)}playAnimation(e){this.currentAnimation=e,this.animator.playAnimation(e)}dispose(){this.animator.dispose()}}class qc{constructor(e,t){this.name=e,this.path=He(t),console.log(this.path),this.model=null,this.loadedTexture=null,this.loader=new Wc,this.textureLoader=new Qs,this.callbacks=[],this.isLoaded=!1}load(e=null){if(this.isLoaded){e&&e(this.model);return}e&&this.callbacks.push(e),this.loader.load(this.path,t=>{this.model=t.scene,this.model.name=this.name,this.isLoaded=!0,console.log("Model loaded:",this.model),this.callbacks.forEach(n=>n(this.model)),this.callbacks=[]},t=>{console.log("Loading model "+this.name+": "+t.loaded/t.total*100+"% loaded")},t=>{console.error(`Failed to load model '${this.name}' @ ${this.path}: `,t)})}setMaterial(e,t){const n=this.textureLoader.load(He(e));return n.name=t,n.colorSpace=Nn,n.wrapS=On,n.wrapT=On,n.flipY=!1,n.userData={mimeType:"image/png"},this.loadedTexture=n,this.model&&this.model.traverse(r=>{r instanceof Rt&&(r.material.map=n,console.log("Material applied to:",r.name))}),n}}class jc{constructor(e,t,n,r=null){this.scene=e,this.handRef=t,this.armRef=n,this.ownerEntity=r,this.hasHitThisRound=!1,this.modelPath="/models/lance/Lance.glb",this.model=null,this.rayLine=null,this.tipSphere=null,this.raycaster=new Js,this.highlightedHitboxes=new Set,this.originalMaterials=new Map,this.highlightMaterial=new sn({color:16776960,transparent:!0,opacity:.8,emissive:16776960,emissiveIntensity:.5}),this.isUpdating=!1,this.lastPositionRef=new te,this.previousPosition=new te,this.currentSpeed=0,this.team=r?r.team:"red",this.modelLoader=new qc("Lance",this.modelPath),this.modelLoader.load(s=>{this.model=s,this.handRef.add(this.model),this.model.position.set(0,.25,0),this.setMaterialToTeam(this.team),this.createDebugElements(),this.onModelLoaded()})}onModelLoaded(){}createDebugSphere(e,t=.1,n=16711680,r="[DEBUG] Custom Sphere"){const s=new Tr(t,16,16),a=new sn({color:n}),o=new Rt(s,a);return o.position.copy(e),o.name=r,o.visible=$.debug,o}createDebugElements(){const e=new Ir({color:16711680,linewidth:2}),t=[new te,new te],n=new ui().setFromPoints(t);this.rayLine=new Ur(n,e),this.rayLine.name="[DEBUG] Lance Hit Ray",this.rayLine.visible=$.debug,this.scene.add(this.rayLine),this.tipSphere=this.createDebugSphere(new te,.1,65280,"[DEBUG] Tip Sphere"),this.scene.add(this.tipSphere),this.handRef&&(this.handRef.getWorldPosition(this.lastPositionRef).add(new te(0,1,.25)),this.previousPosition.copy(this.lastPositionRef))}reset(){this.hasHitThisRound=!1,console.log(`Lance reset for new round (${this.team} team)`)}setMaterialToTeam(e){var n;if(e!=="red"&&e!=="blue")return;let t;switch(e){case"red":t=new Er({color:12534333});break;case"blue":t=new Er({color:230287});break}(n=this.model)==null||n.traverse(r=>{r.isMesh&&r.name.includes("Base")&&(r.material=t)})}calculateSpeed(e){if(!this.previousPosition||!this.lastPositionRef)return;const n=this.lastPositionRef.distanceTo(this.previousPosition)/e;this.currentSpeed=n*2.237,this.previousPosition.copy(this.lastPositionRef)}isHitboxSphere(e){var t;return e.isMesh&&e.geometry instanceof Tr&&(e.name.includes("[Hitbox]")||e.name.includes("hitbox")||e.name.includes("Hitbox")||((t=e.userData)==null?void 0:t.isHitbox))}isPartOfOwnerEntity(e){var n;if(!this.ownerEntity)return!1;if(((n=e.userData)==null?void 0:n.type)===this.team)return!0;let t=e.parent;for(;t;){if(t===this.ownerEntity.model||t.userData&&t.userData.type===this.team)return!0;t=t.parent}return!1}findHitboxSpheres(e){const t=[];return e.traverse(n=>{this.isHitboxSphere(n)&&t.push(n)}),t}highlightHitboxSpheres(e){const t=new Set(e);this.highlightedHitboxes.forEach(n=>{t.has(n)||this.unhighlightSphere(n)}),e.forEach(n=>{this.highlightedHitboxes.has(n)||this.highlightSphere(n)})}highlightSphere(e){this.highlightedHitboxes.add(e),e.material&&(e.visible=!0,Array.isArray(e.material)?(this.originalMaterials.set(e,[...e.material]),e.material=new Array(e.material.length).fill(this.highlightMaterial)):(this.originalMaterials.set(e,e.material),e.material=this.highlightMaterial))}unhighlightSphere(e){this.highlightedHitboxes.delete(e),this.originalMaterials.has(e)&&(e.material=this.originalMaterials.get(e),$.debug||(e.visible=!1),this.originalMaterials.delete(e))}clearAllHighlights(){this.highlightedHitboxes.forEach(e=>{this.unhighlightSphere(e)})}update(e){this.handRef&&this.handRef.getWorldPosition(this.lastPositionRef),this.calculateSpeed(e),this.rayLine&&(this.rayLine.visible=$.debug),this.tipSphere&&(this.tipSphere.visible=$.debug),!(!this.model||!this.handRef)&&(this.checkCollisions(),this.updateAiming(e))}updateAiming(e){}getTargetObjects(){const e=this.team==="red"?"blue":"red",t=[];return this.scene.traverse(n=>{var r;(((r=n.userData)==null?void 0:r.type)===e||n.name.toLowerCase().includes("hitbox"))&&!this.isPartOfOwnerEntity(n)&&t.push(n)}),t}getIgnoredObjects(){const e=new Set;return this.ownerEntity&&this.ownerEntity.model&&this.ownerEntity.model.traverse(t=>{e.add(t.uuid)}),this.model&&this.model.traverse(t=>{e.add(t.uuid)}),this.handRef&&this.handRef.traverse(t=>{e.add(t.uuid)}),this.rayLine&&e.add(this.rayLine.uuid),this.tipSphere&&e.add(this.tipSphere.uuid),e}checkCollisions(){if(!$.can_move||this.hasHitThisRound||!this.raycaster)return;const e=new te(0,.25,0),t=this.lastPositionRef.clone().add(e.clone().applyQuaternion(this.handRef.getWorldQuaternion(new un))),n=this.raycaster.ray.direction.clone(),r=this.getTargetObjects(),s=this.getIgnoredObjects(),a=2.5;this.raycaster.far=a;const o=this.raycaster.intersectObjects(r,!0).filter(l=>!s.has(l.object.uuid));if(this.rayLine&&$.debug){const l=t.clone().add(n.clone().multiplyScalar(a)),c=this.rayLine.geometry.attributes.position.array;c[0]=t.x,c[1]=t.y,c[2]=t.z,c[3]=l.x,c[4]=l.y,c[5]=l.z,this.rayLine.geometry.attributes.position.needsUpdate=!0,this.tipSphere&&this.tipSphere.position.copy(l)}if(o.length>0){const l=o[0].object;if(!l.userData.isHitbox)return;console.log("✅ Hit",this.ownerEntity instanceof Zc?"opponent":"player",":",l),st.playCheer(.5),this.hasHitThisRound=!0;let u="other";l.userData.part&&(u=l.userData.part);let f=0;switch(u){case"head":case"neck":f=3,console.log("💥 HEADSHOT! (+3 points)"),st.playHeadshot(.3);break;case"spine":case"shoulder":case"bone":f=2,console.log("🎯 Body hit! (+2 points)");break;default:f=1,console.log("🎯 Hit! (+1 point)"),st.playOuch(.3),st.playNeigh(.4);break}console.log(`🎯 Hit on ${u}! (${this.currentSpeed.toFixed(1)} MPH)`);const p={part_hit:u,pts_earned:f,mph_on_contact:parseFloat(this.currentSpeed.toFixed(1))};if(this.ownerEntity&&this.ownerEntity.registerHit)this.ownerEntity.registerHit(p);else{const m=$.getBout();m>0&&($.setBoutMetadata(m,this.team,p),console.log(`Bout ${m} metadata logged for ${this.team} team`))}}}reset(){this.hasHitThisRound=!1,this.currentSpeed=0,this.clearAllHighlights(),this.handRef&&(this.handRef.getWorldPosition(this.lastPositionRef),this.previousPosition.copy(this.lastPositionRef)),this.tipSphere&&this.rayLine&&(this.tipSphere.visible=$.debug,this.rayLine.visible=$.debug),console.log(`Lance reset for new round (${this.team} team)`)}dispose(){this.clearAllHighlights(),this.highlightMaterial&&(this.highlightMaterial.dispose(),this.highlightMaterial=null),this.model&&(this.handRef&&this.handRef.children.includes(this.model)?this.handRef.remove(this.model):this.scene.remove(this.model)),this.rayLine&&(this.scene.remove(this.rayLine),this.rayLine.geometry.dispose(),this.rayLine.material.dispose(),this.rayLine=null),this.tipSphere&&(this.scene.remove(this.tipSphere),this.tipSphere.geometry.dispose(),this.tipSphere.material.dispose(),this.tipSphere=null),this.originalMaterials.clear()}}class Dv{constructor(e){this.handRef=e,this.keysPressed={w:!1,a:!1,s:!1,d:!1},this.maxXMovement=.7,this.maxZMovement=.5,this.maxRotation=1.5,this.moveSpeed=2e-4,this.rotationSpeed=.005,this.returnSpeed=.03,this.initialPosition=null,this.animationFrameId=null,this.setupKeyListeners(),this.animate()}setupKeyListeners(){const e=n=>{const r=n.key.toLowerCase();r in this.keysPressed&&(this.keysPressed[r]=!0)},t=n=>{const r=n.key.toLowerCase();r in this.keysPressed&&(this.keysPressed[r]=!1)};window.addEventListener("keydown",e),window.addEventListener("keyup",t),this.removeKeyListeners=()=>{window.removeEventListener("keydown",e),window.removeEventListener("keyup",t)}}animate(){if(this.animationFrameId=requestAnimationFrame(this.animate.bind(this)),!this.handRef||(!this.initialPosition&&this.handRef.position&&(this.initialPosition=new te().copy(this.handRef.position)),!this.initialPosition))return;const e=new te,t=.0025;this.keysPressed.w&&(e.x-=this.moveSpeed),this.keysPressed.s&&(e.x+=this.moveSpeed),this.keysPressed.a&&(e.z-=this.moveSpeed),this.keysPressed.d&&(e.z+=this.moveSpeed),e.normalize().multiplyScalar(t);const n=this.handRef.position.clone().add(e);this.handRef.position.x=Qn.clamp(n.x,this.initialPosition.x-this.maxXMovement,this.initialPosition.x+this.maxXMovement),this.handRef.position.z=Qn.clamp(n.z,this.initialPosition.z-this.maxZMovement,this.initialPosition.z+this.maxZMovement),this.keysPressed.d?this.handRef.rotation.z=Qn.clamp(this.handRef.rotation.z-this.rotationSpeed,-this.maxRotation,this.maxRotation):this.handRef.rotation.z=Qn.lerp(this.handRef.rotation.z,-1,this.returnSpeed)}update(e){}reset(){Object.keys(this.keysPressed).forEach(e=>{this.keysPressed[e]=!1}),this.initialPosition&&this.handRef&&(this.handRef.position.copy(this.initialPosition),this.handRef.rotation.z=-1),!this.initialPosition&&this.handRef&&this.handRef.position&&(this.initialPosition=new te().copy(this.handRef.position))}dispose(){this.animationFrameId&&(cancelAnimationFrame(this.animationFrameId),this.animationFrameId=null),this.removeKeyListeners&&this.removeKeyListeners()}}class Iv extends jc{constructor(e,t,n,r,s){super(e,t,n,r),this.targetEntity=s,this.aimVariance=.15,this.aimUpdateInterval=.5,this.timeSinceLastAimUpdate=0,this.currentAimPoint=new te,this.targetAimPoint=new te,this.aimSmoothingFactor=.05,this.hitboxWeights={head:.6,neck:.1,shoulderl:.05,shoulderr:.05,spine:.05,legl:.05,legr:.05,arml:.025,armr:.025},this.passedTarget=!1,this.previewRayLine=null,this.previewRaycaster=new Js,this.previewRayLength=10,this.previewTipSphere=null,this.onModelLoaded=()=>{this.createPreviewRay()}}createPreviewRay(){const e=new Ir({color:65280,transparent:!0,opacity:.7,linewidth:3}),t=[new te,new te],n=new ui().setFromPoints(t);this.previewRayLine=new Ur(n,e),this.previewRayLine.name="[DEBUG] AI Lance Preview Ray",this.previewRayLine.visible=$.debug,this.scene.add(this.previewRayLine),this.previewTipSphere=this.createDebugSphere(new te,.15,255,"[DEBUG] AI Preview Tip Sphere"),this.scene.add(this.previewTipSphere)}selectWeightedHitbox(){const e=Math.random();let t=0;for(const[n,r]of Object.entries(this.hitboxWeights))if(t+=r,e<t)return n;return"head"}updateAiming(e){if(this.timeSinceLastAimUpdate+=e,this.timeSinceLastAimUpdate>=this.aimUpdateInterval&&(this.updateAimPoint(),this.timeSinceLastAimUpdate=0),!this.targetAimPoint||!this.model)return;this.currentAimPoint.lerp(this.targetAimPoint,this.aimSmoothingFactor);const t=new te(0,.25,0),n=this.lastPositionRef.clone().add(t.clone().applyQuaternion(this.handRef.getWorldQuaternion(new un)));let r=new te().subVectors(this.currentAimPoint,n).normalize();if(this.passedTarget){const S=this.ownerEntity.flipped?new te(1,0,0):new te(-1,0,0);if(r.dot(S)<-.2){const h=r.y;r.copy(S),r.y=h*.5,r.normalize()}}this.raycaster.set(n,r),this.previewRaycaster&&this.previewRaycaster.set(n,r);const s=new un;this.handRef.getWorldQuaternion(s);const a=r.clone(),o=s.clone().invert();a.applyQuaternion(o);const l=new te(0,0,1),c=new un().setFromUnitVectors(l,a),u=this.model.quaternion.clone();u.slerp(c,.2),this.model.quaternion.copy(u);const p=n.clone().add(r.clone().multiplyScalar(2.5)),m=n.clone().add(r.clone().multiplyScalar(this.previewRayLength));if(this.previewRaycaster&&(this.previewRaycaster.far=this.previewRayLength),$.debug){if(this.rayLine){const S=this.rayLine.geometry.attributes.position.array;S[0]=n.x,S[1]=n.y,S[2]=n.z,S[3]=p.x,S[4]=p.y,S[5]=p.z,this.rayLine.geometry.attributes.position.needsUpdate=!0}if(this.previewRayLine){const S=this.previewRayLine.geometry.attributes.position.array;S[0]=n.x,S[1]=n.y,S[2]=n.z,S[3]=m.x,S[4]=m.y,S[5]=m.z,this.previewRayLine.geometry.attributes.position.needsUpdate=!0}this.tipSphere&&this.tipSphere.position.copy(p),this.previewTipSphere&&this.previewTipSphere.position.copy(m)}this.updateHitboxHighlighting()}updateHitboxHighlighting(){if(!this.previewRaycaster)return;const e=this.team==="red"?"blue":"red",t=[];this.scene.traverse(a=>{var o;(((o=a.userData)==null?void 0:o.type)===e||a.name.toLowerCase().includes("hitbox"))&&t.push(a)});const n=new Set;this.model&&this.model.traverse(a=>{n.add(a.uuid)}),this.handRef&&this.handRef.traverse(a=>{n.add(a.uuid)}),this.rayLine&&n.add(this.rayLine.uuid),this.previewRayLine&&n.add(this.previewRayLine.uuid),this.tipSphere&&n.add(this.tipSphere.uuid),this.previewTipSphere&&n.add(this.previewTipSphere.uuid);const r=this.previewRaycaster.intersectObjects(t,!0).filter(a=>!n.has(a.object.uuid)),s=[];r.forEach(a=>{this.isHitboxSphere(a.object)&&s.push(a.object)}),this.highlightHitboxSpheres(s)}updateAimPoint(){if(!this.targetEntity||!this.ownerEntity)return;const e=new te(0,0,0);this.ownerEntity.flipped?e.set(1,0,0):e.set(-1,0,0);const t=new te,n=new te;this.ownerEntity.model&&this.ownerEntity.model.getWorldPosition(t),this.targetEntity.model&&this.targetEntity.model.getWorldPosition(n),new te().subVectors(n,t),this.ownerEntity.flipped?this.passedTarget=t.x>n.x:this.passedTarget=t.x<n.x;const r=new te;if(this.targetEntity.getHitbox){const s=this.selectWeightedHitbox(),a=this.targetEntity.getHitbox(s);a?a.getWorldPosition(r):(r.copy(n),r.y+=.5)}else r.copy(n),r.y+=.5;if(this.aimVariance>0){const s=this.aimVariance;r.x+=(Math.random()*2-1)*s,r.y+=(Math.random()*2-1)*s,r.z+=(Math.random()*2-1)*s}this.targetAimPoint.copy(r)}checkCollisions(){var l,c,u;if(!$.can_move||this.hasHitThisRound||!this.raycaster)return;const e=new te(0,.25,0);this.lastPositionRef.clone().add(e.clone().applyQuaternion(this.handRef.getWorldQuaternion(new un))),this.raycaster.ray.direction.clone();const t=[];for(const f in this.hitboxWeights){const p=(l=this.targetEntity)==null?void 0:l.getHitbox(f);p&&t.push(p)}if(t.length===0)return;this.raycaster.far=2.5;const n=this.raycaster.intersectObjects(t,!0);if(n.length===0)return;const r=n[0].object;if(!((c=r.userData)!=null&&c.isHitbox))return;console.log(`🎯 AI hit: ${r.name}`),this.hasHitThisRound=!0;const s=r.userData.part||"other";console.log(s);let a=0;s==="head"||s==="neck"?a=3:s.includes("spine")||s.includes("shoulder")||s.includes("bone")?a=2:a=1;const o={part_hit:s,pts_earned:a,mph_on_contact:parseFloat(this.currentSpeed.toFixed(1))};if((u=this.ownerEntity)!=null&&u.registerHit)this.ownerEntity.registerHit(o);else{const f=$.getBout();f>0&&$.setBoutMetadata(f,this.team,o)}}reset(){var e;if(super.reset(),this.timeSinceLastAimUpdate=0,this.currentAimPoint=new te,this.targetAimPoint=new te,this.passedTarget=!1,this.previewRayLine){this.previewRayLine.visible=$.debug;const t=this.previewRayLine.geometry.attributes.position.array;if(this.handRef){const n=new te;this.handRef.getWorldPosition(n),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.x,t[4]=n.y,t[5]=n.z,this.previewRayLine.geometry.attributes.position.needsUpdate=!0}}if(this.previewTipSphere&&(this.previewTipSphere.visible=$.debug,this.handRef)){const t=new te;this.handRef.getWorldPosition(t),this.previewTipSphere.position.copy(t)}this.model&&this.model.quaternion.identity(),this.armRef&&this.armRef.rotation.set(0,0,0),(e=this.highlightedHitboxes)==null||e.forEach(t=>{this.unhighlightSphere(t)}),console.log("AI lance reset complete")}dispose(){this.previewRayLine&&(this.scene.remove(this.previewRayLine),this.previewRayLine.geometry.dispose(),this.previewRayLine.material.dispose(),this.previewRayLine=null),this.previewTipSphere&&(this.scene.remove(this.previewTipSphere),this.previewTipSphere.geometry.dispose(),this.previewTipSphere.material.dispose(),this.previewTipSphere=null),super.dispose()}}class Uv extends jc{constructor(e,t,n,r,s=null){super(e,n,r,s),this.cameraRef=t,this.mousePosRef=null,this.mouse=new dt,this.previewRayLine=null,this.previewRaycaster=new Js,this.previewRayLength=10,this.previewTipSphere=null,this.setupMouseListeners()}onModelLoaded(){this.createPlayerDebugElements()}createPlayerDebugElements(){const e=new Ir({color:65280,transparent:!0,opacity:.7,linewidth:3}),t=[new te,new te],n=new ui().setFromPoints(t);this.previewRayLine=new Ur(n,e),this.previewRayLine.name="[DEBUG] Lance Preview Ray",this.previewRayLine.visible=$.debug,this.scene.add(this.previewRayLine),this.previewTipSphere=this.createDebugSphere(new te,.15,255,"[DEBUG] Preview Tip Sphere"),this.scene.add(this.previewTipSphere)}setupMouseListeners(){const e=t=>{const n=window.innerWidth,r=window.innerHeight;this.mouse.x=t.clientX/n*2-1,this.mouse.y=-(t.clientY/r)*2+1,this.mousePosRef=new dt(this.mouse.x,this.mouse.y)};window.addEventListener("mousemove",e),this.removeMouseListener=()=>{window.removeEventListener("mousemove",e)}}updateAiming(e){if(!this.mousePosRef||!this.cameraRef)return;const t=new te(0,.25,0),n=this.lastPositionRef.clone().add(t.clone().applyQuaternion(this.handRef.getWorldQuaternion(new un))),r=this.mousePosRef.clone();this.raycaster.setFromCamera(r,this.cameraRef),this.previewRaycaster.setFromCamera(r,this.cameraRef);const s=this.raycaster.ray.direction.clone().normalize();this.raycaster.set(n,s),this.previewRaycaster.set(n,s);const a=new un;this.handRef.getWorldQuaternion(a);const o=s.clone(),l=a.clone().invert();o.applyQuaternion(l);const c=new te(0,0,1),u=new un().setFromUnitVectors(c,o);if(this.model&&this.model.quaternion.copy(u),this.previewRayLine&&$.debug){const f=n.clone().add(s.clone().multiplyScalar(this.previewRayLength)),p=this.previewRayLine.geometry.attributes.position.array;p[0]=n.x,p[1]=n.y,p[2]=n.z,p[3]=f.x,p[4]=f.y,p[5]=f.z,this.previewRayLine.geometry.attributes.position.needsUpdate=!0,this.previewTipSphere&&this.previewTipSphere.position.copy(f)}this.updateHitboxHighlighting()}updateHitboxHighlighting(){if(!this.previewRaycaster)return;const e=this.team==="red"?"blue":"red",t=[];this.scene.traverse(a=>{var o;(((o=a.userData)==null?void 0:o.type)===e||a.name.toLowerCase().includes("hitbox"))&&t.push(a)});const n=new Set;this.model&&this.model.traverse(a=>{n.add(a.uuid)}),this.handRef&&this.handRef.traverse(a=>{n.add(a.uuid)}),this.rayLine&&n.add(this.rayLine.uuid),this.previewRayLine&&n.add(this.previewRayLine.uuid),this.tipSphere&&n.add(this.tipSphere.uuid),this.previewTipSphere&&n.add(this.previewTipSphere.uuid);const r=this.previewRaycaster.intersectObjects(t,!0).filter(a=>!n.has(a.object.uuid)),s=[];r.forEach(a=>{this.isHitboxSphere(a.object)&&s.push(a.object)}),this.highlightHitboxSpheres(s)}reset(){var e;if(super.reset(),this.mouse=new dt,this.previewRayLine){this.previewRayLine.visible=$.debug;const t=this.previewRayLine.geometry.attributes.position.array;if(this.handRef){const n=new te;this.handRef.getWorldPosition(n),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.x,t[4]=n.y,t[5]=n.z,this.previewRayLine.geometry.attributes.position.needsUpdate=!0}}if(this.previewTipSphere&&(this.previewTipSphere.visible=$.debug,this.handRef)){const t=new te;this.handRef.getWorldPosition(t),this.previewTipSphere.position.copy(t)}(e=this.highlightedHitboxes)==null||e.forEach(t=>{this.unhighlightSphere(t)}),console.log("Player lance reset complete")}dispose(){this.removeMouseListener&&this.removeMouseListener(),this.previewRayLine&&(this.scene.remove(this.previewRayLine),this.previewRayLine.geometry.dispose(),this.previewRayLine.material.dispose(),this.previewRayLine=null),this.previewTipSphere&&(this.scene.remove(this.previewTipSphere),this.previewTipSphere.geometry.dispose(),this.previewTipSphere.material.dispose(),this.previewTipSphere=null),super.dispose()}}class $c{constructor(e,t,n,r,s,a=!1,o=null,l=null){this.scene=e,this.position={...t},this.team=n,this.flipped=r,this.modelPath=s,this.isPlayer=a,this.cameraRef=o,this.povCameraAnchorRef=l,this.model=null,this.rightHandRef=null,this.leftHandRef=null,this.rightArmRef=null,this.anchorRef=null,this.rightHandPosRef=new te,this.rightHandTargetRef=new te,this.hasHitThisRound=!1,this.horse=new Lv(e,{x:t.x,y:t.y-2.5,z:t.z},this.flipped,this.isPlayer),this.animator=new Yc(`${this.isPlayer?"Player":"Opponent"} Knight`,this.modelPath,e),this.animator.load(c=>{this.model=c,this.model.userData.type=this.team,this.model.rotation.set(0,this.flipped?Math.PI/2:-Math.PI/2,0),this.updatePosition(),this.addHitboxes(),this.findBones()}),this.setupGameStateListeners(),console.log(this.position)}setupGameStateListeners(){$.on("boutStart",e=>{this.resetHitState()})}resetHitState(){this.hasHitThisRound=!1,console.log(`${this.team} ${this.isPlayer?"player":"opponent"}: Reset hit state for bout ${$.getBout()}`),this.lance&&this.lance.reset&&this.lance.reset()}registerHit(e){this.hasHitThisRound||(this.hasHitThisRound=!0,console.log(`${this.team} ${this.isPlayer?"player":"opponent"}: Registered hit this round`),$.setBoutMetadata($.getBout(),this.team,e))}addHitboxes(){this.model.traverse(e=>{if(e.isBone){const t=e.name.toLowerCase(),n=new Rt(new Tr(t.includes("head")?.4:.3,t.includes("head")?6:4,t.includes("head")?8:4),new sn({visible:$.debug,color:t.includes("head")?16711680:65280,transparent:!0,opacity:.5}));n.position.add(new te(0,.25,0)),n.name=`[HITBOX] ${t}`,n.userData.type=this.team,n.userData.part=t,n.userData.isHitbox=!0,e.add(n)}})}getHitboxes(){if(!this.model)return[];const e=[];return this.model.traverse(t=>{var n;(((n=t.userData)==null?void 0:n.isHitbox)===!0||t.name.toLowerCase().includes("hitbox"))&&e.push(t)}),e}getHitbox(e){if(!this.model)return null;let t=null;return this.model.traverse(n=>{var r;t||(((r=n.userData)==null?void 0:r.isHitbox)===!0||n.name.toLowerCase().includes("hitbox"))&&n.name.toLowerCase().includes(e.toLowerCase())&&(t=n)}),t}findBones(){if(this.model.traverse(e=>{if(e.isBone){const t=e.name.toLowerCase();if(t.includes("handr")){this.rightHandRef=e,console.log("Found Hand.R bone:",this.rightHandRef.name);const n=new te;this.rightHandRef.getWorldPosition(n),this.rightHandPosRef.copy(n),this.rightHandTargetRef.copy(n)}else t.includes("armr")?(this.rightArmRef=e,console.log("Found Arm.R bone:",this.rightArmRef.name)):t.includes("arml")?(this.leftHandRef=e,console.log("Found Arm.L bone:",this.leftHandRef.name)):t.includes("head")&&this.isPlayer&&(this.anchorRef=e,console.log("Found head bone:",this.anchorRef.name),this.povCameraAnchorRef&&(this.povCameraAnchorRef.current=this.anchorRef))}}),this.rightHandRef&&this.rightArmRef)if(this.isPlayer)this.lance=new Uv(this.scene,this.cameraRef,this.rightHandRef,this.rightArmRef,this);else{const e=$.playerEntity;this.lance=new Iv(this.scene,this.rightHandRef,this.rightArmRef,this,e)}this.leftHandRef&&(this.shield=new Dv(this.leftHandRef))}flip(){this.flipped=!this.flipped,this.model.rotation.set(0,this.flipped?Math.PI/2:-Math.PI/2,0),this.horse.flip()}faceKing(){this.model.rotation.set(0,0,0),this.horse.faceKing()}updatePosition(){this.model&&this.model.position.set(this.position.x,this.position.y-1.5,this.position.z)}update(e,t){if(t&&(this.position={...t},this.updatePosition()),this.animator.update(e),this.horse.update(e,{x:this.position.x,y:this.position.y-2.5,z:this.position.z}),this.rightHandRef){const n=new te;this.rightHandRef.getWorldPosition(n),this.rightHandTargetRef.copy(n).add(new te(.25,.05,.05)),this.rightHandPosRef.lerp(this.rightHandTargetRef,1),this.lance&&this.lance.update(e,this.rightHandPosRef.clone())}this.shield&&this.shield.update(e)}playAnimation(e){this.animator.playAnimation(e)}resetPosition(e){this.position={...e},this.hasHitThisRound=!1,this.updatePosition(),this.lance&&(this.lance.team!==this.team&&(this.lance.team=this.team,typeof this.lance.setMaterialToTeam=="function"&&this.lance.setMaterialToTeam(this.team)),typeof this.lance.reset=="function"&&this.lance.reset()),this.shield&&typeof this.shield.reset=="function"&&this.shield.reset(),this.horse&&(this.horse.playAnimation("Idle"),this.horse.update(0,{x:this.position.x,y:this.position.y-2.5,z:this.position.z}))}setTeam(e){e!=="red"&&e!=="blue"||(this.team=e,this.lance&&(this.lance.team=e,this.lance.setMaterialToTeam&&this.lance.setMaterialToTeam(e)),this.model&&(this.model.userData.type=e))}resetPosition(e){this.position={...e},this.hasHitThisRound=!1,this.updatePosition(),this.lance&&typeof this.lance.reset=="function"&&this.lance.reset(),this.shield&&typeof this.shield.reset=="function"&&this.shield.reset(),this.horse&&(this.horse.playAnimation("Idle"),this.horse.update(0,{x:this.position.x,y:this.position.y-2.5,z:this.position.z}))}dispose(){this.horse&&this.horse.dispose(),this.lance&&this.lance.dispose(),this.shield&&this.shield.dispose(),this.animator.dispose()}}class Zc extends $c{constructor(e,t,n,r,s,a){super(e,t,n,r,"/models/knights/Knight.glb",!0,s,a)}update(e,t){var n;if(super.update(e,t),$.debug&&Math.random()<.01){const r=new te;(n=this.model)==null||n.getWorldPosition(r)}}}class Nv extends $c{constructor(e,t,n,r){super(e,t,n,r,"/models/knights/Knight2.glb",!1)}}class Ov{constructor(e,t){this.scene=e,this.position=t||{x:0,y:0,z:0},this.modelPath="/models/environment/JoustArena.glb",this.model=null,this.arenaLoaded=!1,this.groundLoaded=!1,this.modelLoader=new qc("Joust Arena",this.modelPath),this.modelLoader.load(n=>{this.model=n,this.setupArena()})}setupArena(){this.arenaLoaded||!this.model||(this.model.position.set(0,0,19),this.model.rotation.y=Math.PI/2,this.scene.add(this.model),this.arenaLoaded=!0,console.log("Arena model set up at position:",this.model.position))}update(e){}dispose(){this.model&&(this.scene.remove(this.model),this.model.traverse(e=>{e.geometry&&e.geometry.dispose(),e.material&&(Array.isArray(e.material)?e.material.forEach(t=>t.dispose()):e.material.dispose())})),this.groundMesh&&(this.scene.remove(this.groundMesh),this.groundMesh.geometry.dispose(),this.groundMesh.material.dispose())}}const hs=(i,e,t)=>{if(!i||!t)return;t.add(i);const n=new te(0,.65,0),r=new Zs(0,Math.PI,0);e?zt.to(i.position,{x:n.x,y:n.y,z:n.z,duration:1,ease:"power2.inOut"}):(i.position.copy(n),e=!0),i.rotation.copy(r),Hv(t)};let Qc=0,Jc=0,ps=0,ms=0;const Fv=1,Bv=.5;function Hv(i){window.removeEventListener("mousemove",Ys),window.addEventListener("mousemove",Ys),window.cameraPanningActive||(window.cameraPanningActive=!0,eu(i))}function Ys(i){Qc=i.clientX/window.innerWidth*2-1,Jc=-(i.clientY/window.innerHeight*2-1)}function eu(i){requestAnimationFrame(()=>eu(i)),ps=Qn.lerp(ps,-Qc*Fv,.05),ms=Qn.lerp(ms,-Jc*Bv,.05),i.rotation.y=ps,i.rotation.x=ms}const rl=()=>{window.removeEventListener("mousemove",Ys),window.cameraPanningActive=!1},sl=(i,e={})=>{if(!i)return;const{distance:t=20,height:n=2,zoom:r=150,animate:s=!1,duration:a=1.5,ease:o="power2.inOut",flip:l=!0}=e,c={x:0,y:n,z:l?-t:t},u={x:0,y:l?Math.PI:0,z:0};if(i.userData.zoomFactor=r,s&&i.position){if(zt.to(i.position,{x:c.x,y:c.y,z:c.z,duration:a,ease:o}),zt.to(i.rotation,{x:u.x,y:u.y,z:u.z,duration:a,ease:o}),i.isOrthographicCamera){const f=window.innerWidth,m=window.innerHeight*.3-2;zt.to(i,{left:-f/r,right:f/r,top:m/r,bottom:-m/r,duration:a,ease:o,onUpdate:()=>i.updateProjectionMatrix()})}}else if(i.position.set(c.x,c.y,c.z),i.rotation.set(u.x,u.y,u.z),i.isOrthographicCamera){const f=window.innerWidth,m=window.innerHeight*.3-2;i.left=-f/r,i.right=f/r,i.top=m/r,i.bottom=-m/r,i.updateProjectionMatrix()}};class Gv{constructor(e){this.scene=e,this.horsesPassed=!1,this.playerPovCamera=new ei(100,window.innerWidth/window.innerHeight,.4,1e3);const t=150;this.sideViewCamera=new Dr(-window.innerWidth/t,window.innerWidth/t,window.innerHeight/t,-window.innerHeight/t,20,1e3),this.debugCamera=new ei(75,window.innerWidth/window.innerHeight,.1,1e3),this.debugCamera.position.set(0,5,-20),this.debugCamera.lookAt(0,5,0),this.isDebugCameraActive=!1,this.keys={ArrowUp:!1,ArrowDown:!1,ArrowLeft:!1,ArrowRight:!1,KeyW:!1,KeyS:!1,KeyA:!1,KeyD:!1,KeyQ:!1,KeyE:!1},this.debugCameraSpeed=4,this.debugCameraRotationSpeed=.002,this.setupDebugCameraControls(),this.camerasInitRef=!1,this.povCameraAnchorRef={current:null},sl(this.sideViewCamera,{distance:25,height:4,zoom:60}),this.debugCube=null,console.log("Side view camera position:",this.sideViewCamera.position),console.log("POV camera position:",this.playerPovCamera.position),console.log("Debug camera position:",this.debugCamera.position),$.on("pointsChanged",()=>{zt.to(this.sideViewCamera,{zoom:1,duration:.5,ease:"power2.out",onUpdate:()=>this.sideViewCamera.updateProjectionMatrix()})})}setupDebugCameraControls(){const e=n=>{this.keys.hasOwnProperty(n.code)&&(this.keys[n.code]=!0),n.code==="Tab"&&$.debug&&(n.preventDefault(),this.isDebugCameraActive=!this.isDebugCameraActive,console.log("Debug camera active:",this.isDebugCameraActive))},t=n=>{this.keys.hasOwnProperty(n.code)&&(this.keys[n.code]=!1)};window.addEventListener("keydown",e),window.addEventListener("keyup",t),this.cleanupDebugControls=()=>{window.removeEventListener("keydown",e),window.removeEventListener("keyup",t)}}updateDebugCamera(e){if(!this.debugCamera)return;const t=this.debugCameraSpeed*e,n=this.debugCameraRotationSpeed*10,r=new te(0,0,-1).applyQuaternion(this.debugCamera.quaternion),s=new te(1,0,0).applyQuaternion(this.debugCamera.quaternion),a=new te(0,1,0);this.keys.KeyW&&this.debugCamera.position.addScaledVector(r,t),this.keys.KeyS&&this.debugCamera.position.addScaledVector(r,-t),this.keys.KeyA&&this.debugCamera.position.addScaledVector(s,-t),this.keys.KeyD&&this.debugCamera.position.addScaledVector(s,t),this.keys.KeyQ&&this.debugCamera.position.addScaledVector(a,-t),this.keys.KeyE&&this.debugCamera.position.addScaledVector(a,t),this.keys.ArrowUp&&this.debugCamera.rotateX(n),this.keys.ArrowDown&&this.debugCamera.rotateX(-n),this.keys.ArrowLeft&&this.debugCamera.rotateY(n),this.keys.ArrowRight&&this.debugCamera.rotateY(-n)}updateSideViewCamera(e,t){if(!this.camerasInitRef||!t)return;const n=t.position.x,r=Math.abs(n),s=r<=$.movementOptions.nearHalfwayDistance&&!this.horsesPassed,a=s?4:1,o=s?2.5:4,l=s?8:.5,c=s?5:.5;r<=.05&&(this.horsesPassed=!0),this.sideViewCamera.zoom!==a&&zt.to(this.sideViewCamera,{zoom:a,duration:l,ease:"power2.out",onUpdate:()=>this.sideViewCamera.updateProjectionMatrix()}),this.sideViewCamera.position.y!==o&&zt.to(this.sideViewCamera.position,{y:o,duration:c,ease:"power2.out"})}transitionToGameEndView(){if(!this.camerasInitRef)return;const e=new te;this.scene.traverse(r=>{r.name.toLowerCase().includes("king_0")&&(r.getWorldPosition(e),e.add(new te(-.5,1.75,0)),console.log(e))}),this.sideViewCamera.lookAt(e),this.playerPovCamera.lookAt(e);const t=4;this.sideViewCamera.zoom!==t&&zt.to(this.sideViewCamera,{zoom:t,duration:8,ease:"power2.out",onUpdate:()=>this.sideViewCamera.updateProjectionMatrix()})}update(e,t){if(this.isDebugCameraActive&&this.updateDebugCamera(e),this.sideViewCamera&&this.updateSideViewCamera(e,t),this.povCameraAnchorRef.current){if(this.playerPovCamera&&!this.camerasInitRef&&(hs(this.playerPovCamera,this.camerasInitRef,this.povCameraAnchorRef.current),this.camerasInitRef=!0),$.debug&&!this.debugCube){const n=new $s(.2,.2,.2),r=new sn({color:16711680,wireframe:!0});this.debugCube=new Rt(n,r),this.povCameraAnchorRef.current.add(this.debugCube)}$.debug&&this.debugCube&&this.debugCube.position.copy(this.playerPovCamera.position)}$.on("positionsReset",n=>{n.swap&&(this.horsesPassed=!1)})}resetCamera(){this.horsesPassed=!1,this.camerasInitRef=!1,sl(this.sideViewCamera,{distance:25,height:4,zoom:60}),this.sideViewCamera.zoom=1,this.sideViewCamera.updateProjectionMatrix(),rl(),this.playerPovCamera.position.set(0,0,0),this.playerPovCamera.rotation.set(0,0,0),this.playerPovCamera.fov=100,this.playerPovCamera.updateProjectionMatrix(),this.povCameraAnchorRef&&this.povCameraAnchorRef.current&&hs(this.playerPovCamera,!1,this.povCameraAnchorRef.current),this.debugCamera&&(this.debugCamera.position.set(0,5,-20),this.debugCamera.lookAt(0,5,0),this.isDebugCameraActive=!1),console.log("Camera reset complete - POV camera reinitialized")}setPovCameraAnchor(e){this.povCameraAnchorRef.current=e,this.povCameraAnchorRef.current&&this.playerPovCamera&&(hs(this.playerPovCamera,this.camerasInitRef,this.povCameraAnchorRef.current),this.camerasInitRef=!0)}getActiveCamera(){return this.isDebugCameraActive?this.debugCamera:this.playerPovCamera}dispose(){this.cleanupDebugControls&&this.cleanupDebugControls(),rl(),this.debugCube&&(this.debugCube.parent.remove(this.debugCube),this.debugCube.geometry.dispose(),this.debugCube.material.dispose(),this.debugCube=null)}}class kv{constructor(){this.countdown=$.countdown}setupGameStateListeners(){}update(e){this.setupGameStateListeners()}}const Vv={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Hr{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const zv=new Dr(-1,1,1,-1,0,1);class Wv extends ui{constructor(){super(),this.setAttribute("position",new uo([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new uo([0,2,0,0,2,0],2))}}const Xv=new Wv;class Kv{constructor(e){this._mesh=new Rt(Xv,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,zv)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class qs extends Hr{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Mn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Cl.clone(e.uniforms),this.material=new Mn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Kv(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class al extends Hr{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){const r=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),s.buffers.stencil.setFunc(r.ALWAYS,a,4294967295),s.buffers.stencil.setClear(o),s.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(r.EQUAL,1,4294967295),s.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),s.buffers.stencil.setLocked(!0)}}class Yv extends Hr{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class ol{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const n=e.getSize(new dt);this._width=n.width,this._height=n.height,t=new oi(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:nr}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new qs(Vv),this.copyPass.material.blending=Dn,this.clock=new Bl}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const t=this.renderer.getRenderTarget();let n=!1;for(let r=0,s=this.passes.length;r<s;r++){const a=this.passes[r];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){const o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}al!==void 0&&(a instanceof al?n=!0:a instanceof Yv&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new dt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class ll extends Hr{constructor(e,t,n=null,r=null,s=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new ze}render(e,t,n){const r=e.autoClear;e.autoClear=!1;let s,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}}const cl={uniforms:{tDiffuse:{value:null},resolution:{value:new dt(1,1)},pixelSize:{value:4}},vertexShader:`
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,fragmentShader:`
    uniform sampler2D tDiffuse;
    uniform vec2 resolution;
    uniform float pixelSize;
    varying vec2 vUv;

    void main() {
      vec2 fragCoord = vUv * resolution;
      vec2 pixelatedCoord = (floor(fragCoord / pixelSize) + 0.5) * pixelSize;
      vec2 uv = pixelatedCoord / resolution;

      vec4 color = texture2D(tDiffuse, uv);
      color.rgb = pow(color.rgb, vec3(1.0 / 2.2)); // Linear to sRGB correction
      gl_FragColor = color;
    }
  `},qv=(i,e,t)=>{i.background=new ze("#87ceeb");const n=new qf(16777215,1);i.add(n);const r=new ws(16777215,1.2);r.position.set(50,50,50),r.castShadow=!0,i.add(r);const s=new ws(16777215,.8);s.position.set(-50,30,-50),i.add(s);const a=new Nl(16777215,1,100);a.position.set(0,10,0),i.add(a);const o=new jf(16777130,4473907,.5);o.position.set(0,20,0),i.add(o);const l=new O_({antialias:!1});l.setPixelRatio(1),l.setSize(window.innerWidth,window.innerHeight),l.setScissorTest(!0),l.toneMapping=Dl,l.toneMappingExposure=1.2;const c=l.domElement,u=new ol(l),f=new ol(l),p=new ll(i,e),m=new ll(i,t),S=new qs(cl),_=new qs(cl);if(u.addPass(p),u.addPass(S),f.addPass(m),f.addPass(_),$.debug){const M=new $f(100,100,6710886,12303291);i.add(M);const A=new Zf(15);i.add(A)}const h=()=>{const M=window.innerWidth,A=window.innerHeight,E=4,w=A*.7-E/2,y=A*.3-E/2;if(l.setSize(M,A),e&&e.isPerspectiveCamera&&(e.aspect=M/w,e.updateProjectionMatrix()),t&&t.isOrthographicCamera){const b=t.userData.zoomFactor||150;t.left=-M/b,t.right=M/b,t.top=y/b,t.bottom=-y/b,t.updateProjectionMatrix()}u.setSize(M,w),S.uniforms.resolution.value.set(M,w),S.uniforms.pixelSize.value=$.use_shaders?3:1,f.setSize(M,y),_.uniforms.resolution.value.set(M,y),_.uniforms.pixelSize.value=$.use_shaders?3:1};return window.addEventListener("resize",h),h(),{canvas:c,render:()=>{const M=window.innerWidth,A=window.innerHeight,E=4,w=A*.7-E/2,y=A*.3-E/2,b=e,v=b&&b.isDebugCameraActive&&b.debugCamera?b.debugCamera:b.playerPovCamera;p.camera=v,l.setViewport(0,y+E,M,w),l.setScissor(0,y+E,M,w),u.render(),l.setViewport(0,0,M,y),l.setScissor(0,0,M,y),f.render()},dispose:()=>{window.removeEventListener("resize",h),l.dispose()}}};class jv{constructor(){this.scene=new Qf,this.playerStartX=$.movementOptions.startPosX.right,this.opponentStartX=$.movementOptions.startPosX.left,this.moveSpeed=$.movementOptions.moveSpeed,this.timeScale=1,this.targetTimeScale=1,this.booPlayed=!1,this.playerPos={x:this.playerStartX,y:2,z:0},this.opponentPos={x:this.opponentStartX,y:2,z:2},this.horsesPassed=!1,this.cameraManager=new Gv(this.scene),this.uiManager=new kv,st.attachToCamera(this.cameraManager.playerPovCamera),this.arena=new Ov(this.scene,{x:0,y:0,z:0});const e=Math.random()<.5?"red":"blue",t=e==="red"?"blue":"red";this.player=new Zc(this.scene,this.playerPos,e,!0,this.cameraManager.playerPovCamera,this.cameraManager.povCameraAnchorRef),$.setKnight(!0,this.player),this.opponent=new Nv(this.scene,this.opponentPos,t,!1),$.setKnight(!1,this.opponent),this.hasAnimatedRef=!1,this.animationFrameId=null,this.lastTime=null,this.lastUpdateTime=0,this.updateInterval=1e3/30,this.subscribers=[],this.playerWalking=!1,this.opponentWalking=!1,this.playerWalkStartX=null,this.opponentWalkStartX=null,this.graphics=qv(this.scene,this.cameraManager,this.cameraManager.sideViewCamera),console.log("Side camera frustum:",{left:this.cameraManager.sideViewCamera.left,right:this.cameraManager.sideViewCamera.right,top:this.cameraManager.sideViewCamera.top,bottom:this.cameraManager.sideViewCamera.bottom,near:this.cameraManager.sideViewCamera.near,far:this.cameraManager.sideViewCamera.far}),console.log("POV camera frustum:",{fov:this.cameraManager.playerPovCamera.fov,near:this.cameraManager.playerPovCamera.near,far:this.cameraManager.playerPovCamera.far}),this.createDebugHelpers=()=>{const n=(r,s,a)=>{const o=new Rt(new Tr(.5,8,8),new sn({color:s,wireframe:!0}));return o.position.copy(r),o.name=a,this.scene.add(o),o};this.playerMarker=n(new te(this.playerPos.x,this.playerPos.y,this.playerPos.z),16711680,"Player Position Marker"),this.opponentMarker=n(new te(this.opponentPos.x,this.opponentPos.y,this.opponentPos.z),255,"Opponent Position Marker"),this.originMarker=n(new te(0,0,0),16776960,"Origin Marker"),this.createDebugText=(r,s,a=16777215)=>{console.log(`Debug Text: ${r} at position ${s.x}, ${s.y}, ${s.z}`)},this.logSceneObjects=()=>{console.log("=== SCENE OBJECT POSITIONS ==="),this.scene.traverse(r=>{if(r.name&&r.name!==""&&(console.log(`${r.name}: ${r.position.x}, ${r.position.y}, ${r.position.z}`),r.parent&&r.parent!==this.scene)){const s=new te;r.getWorldPosition(s),console.log(`  World position: ${s.x}, ${s.y}, ${s.z}`)}})},window.addEventListener("keydown",r=>{r.code==="KeyL"&&(this.logSceneObjects(),console.log("KEY L PRESSED"))})},$.debug&&(this.createDebugUI(),this.createDebugHelpers()),this.canvas=this.graphics.canvas,this.leftStartX=$.movementOptions.startPosX.left,this.rightStartX=$.movementOptions.startPosX.right,this.setupGameStateListeners(),this.setupGameResetListener(),$.startBout(),this.start()}setupGameStateListeners(){$.on("transitionMidpoint",e=>{this.swapZPositionsAndFlip(),this.booPlayed=!1}),$.on("boutCompleted",e=>{console.log("Bout completed, preparing for next bout:",e.bout)}),$.on("gameEnd",e=>{st.stopMusic(),this.playerWalking=!1,this.opponentWalking=!1,this.cameraManager&&(this.cameraManager.transitionToGameEndView(),this.playerPos={x:-1,y:2,z:4},this.opponentPos={x:1,y:2,z:4},this.player.faceKing(),this.opponent.faceKing())}),$.on("winnerRevealed",e=>{e.winner===this.player.team?(st.playSound("victory",{volume:.7}),st.playSound("trumpet",{volume:.1}),st.playSound("cheer",{loop:!0,volume:.5})):e.winner==="tie"?(st.playSound("tie",{volume:.7}),st.playSound("boo",{volume:.3})):(st.playSound("defeat",{volume:.8}),st.playSound("cheer",{loop:!0,volume:.2}))})}createDebugUI(){const e=document.createElement("div");e.id="debug-info",e.style.position="absolute",e.style.top="10px",e.style.left="10px",e.style.backgroundColor="rgba(0, 0, 0, 0.7)",e.style.color="white",e.style.padding="10px",e.style.fontFamily="monospace",e.style.fontSize="12px",e.style.zIndex="1000",e.style.pointerEvents="none",e.innerHTML="DEBUG MODE: Arrow keys = rotate, WASD = move, Q/E = down/up, Tab = toggle camera",document.body.appendChild(e);const t=document.createElement("div");t.id="position-display",t.style.position="absolute",t.style.bottom="10px",t.style.left="10px",t.style.backgroundColor="rgba(0, 0, 0, 0.7)",t.style.color="white",t.style.padding="10px",t.style.fontFamily="monospace",t.style.fontSize="12px",t.style.zIndex="1000",t.style.pointerEvents="none",document.body.appendChild(t),setInterval(()=>{if(this.cameraManager.isDebugCameraActive&&this.cameraManager.debugCamera){const n=new te;this.cameraManager.debugCamera.getWorldPosition(n);const r=this.cameraManager.debugCamera.rotation;t.innerHTML=`World Pos: ${n.x.toFixed(2)}, ${n.y.toFixed(2)}, ${n.z.toFixed(2)}<br>Local Pos: ${this.cameraManager.debugCamera.position.x.toFixed(2)}, ${this.cameraManager.debugCamera.position.y.toFixed(2)}, ${this.cameraManager.debugCamera.position.z.toFixed(2)}<br>Rot: ${(r.x*180/Math.PI).toFixed(2)}°, ${(r.y*180/Math.PI).toFixed(2)}°, ${(r.z*180/Math.PI).toFixed(2)}°`}else t.innerHTML="Debug camera inactive"},100)}start(){this.animate(0)}stop(){this.animationFrameId&&(cancelAnimationFrame(this.animationFrameId),this.animationFrameId=null)}cleanup(){this.stop(),this.graphics&&this.graphics.dispose&&this.graphics.dispose(),this.player&&this.player.dispose(),this.opponent&&this.opponent.dispose(),this.arena&&this.arena.dispose(),this.cameraManager&&this.cameraManager.dispose(),this.subscribers=[]}checkRoundPositions(e){if(!$.can_move){this.player.horse.currentAnimation!=="Idle"&&this.player.horse.playAnimation("Idle"),this.opponent.horse.currentAnimation!=="Idle"&&this.opponent.horse.playAnimation("Idle");return}const t=this.playerStartX>this.opponentStartX,n=t?-1:1,r=this.opponentStartX>this.playerStartX,s=r?-1:1,a=this.opponentStartX,o=this.playerStartX,l=t?this.playerPos.x<=a+.5:this.playerPos.x>=a-.5,c=r?this.opponentPos.x<=o+.5:this.opponentPos.x>=o-.5;if(l&&!this.playerWalking&&(this.playerWalking=!0,this.playerWalkStartX=this.playerPos.x,$.markPlayerReachedEnd(!0)),c&&!this.opponentWalking&&(this.opponentWalking=!0,this.opponentWalkStartX=this.opponentPos.x,$.markPlayerReachedEnd(!1)),!this.playerWalking)this.playerPos.x+=this.moveSpeed*e*n;else{const u=$.movementOptions.horseWalkSpeed;this.playerPos.x+=u*e*n/this.timeScale;const f=Math.abs(this.playerPos.x-this.playerWalkStartX);$.updateWalkDistance(!0,f)}if(!this.opponentWalking)this.opponentPos.x+=this.moveSpeed*e*s;else{const u=$.movementOptions.horseWalkSpeed;this.opponentPos.x+=u*e*s/this.timeScale;const f=Math.abs(this.opponentPos.x-this.opponentWalkStartX);$.updateWalkDistance(!1,f)}this.playerWalking?this.player.horse.currentAnimation!=="Walk"&&this.player.horse.playAnimation("Walk"):this.player.horse.currentAnimation!=="Run"&&this.player.horse.playAnimation("Run"),this.opponentWalking?this.opponent.horse.currentAnimation!=="Walk"&&this.opponent.horse.playAnimation("Walk"):this.opponent.horse.currentAnimation!=="Run"&&this.opponent.horse.playAnimation("Run")}resetBoutState(){this.playerWalking=!1,this.opponentWalking=!1,this.playerWalkStartX=null,this.opponentWalkStartX=null,this.timeScale=1,this.targetTimeScale=1,this.horsesPassed=!1,this.player.horse.playAnimation("Idle"),this.opponent.horse.playAnimation("Idle")}resetGame(){this.stop(),this.timeScale=1,this.targetTimeScale=1,this.booPlayed=!1,this.horsesPassed=!1,this.playerWalking=!1,this.opponentWalking=!1,this.playerWalkStartX=null,this.opponentWalkStartX=null,this.playerStartX=$.movementOptions.startPosX.right,this.opponentStartX=$.movementOptions.startPosX.left,this.playerPos={x:this.playerStartX,y:2,z:0},this.opponentPos={x:this.opponentStartX,y:2,z:2};const e=Math.random()<.5?"red":"blue",t=e==="red"?"blue":"red";this.player&&(this.player.setTeam(e),this.player.resetPosition(this.playerPos),this.player.horse.playAnimation("Idle"),this.player.flipped!==this.playerStartX<0&&this.player.flip()),this.opponent&&(this.opponent.setTeam(t),this.opponent.resetPosition(this.opponentPos),this.opponent.horse.playAnimation("Idle"),this.opponent.flipped!==this.opponentStartX<0&&this.opponent.flip()),$.setKnight(!0,this.player),$.setKnight(!1,this.opponent),this.cameraManager&&this.cameraManager.resetCamera(),this.notifySubscribers(),this.start()}setupGameResetListener(){$.on("gameReset",()=>{console.log("Resetting game completely"),st.playMusic("bg",{volume:.2}),this.resetGame()})}swapZPositionsAndFlip(){var s,a;this.resetBoutState();const e=this.playerPos.z,t=this.opponentPos.z,n=this.playerStartX,r=this.opponentStartX;this.playerStartX=r,this.opponentStartX=n,this.playerPos.x=this.playerStartX,this.opponentPos.x=this.opponentStartX,this.playerPos.z=t,this.opponentPos.z=e,this.player&&this.player.flip(),this.opponent&&this.opponent.flip(),console.log("Swapped positions and flipped sprites:",{playerStartX:this.playerStartX,opponentStartX:this.opponentStartX,playerPos:{x:this.playerPos.x,z:this.playerPos.z},opponentPos:{x:this.opponentPos.x,z:this.opponentPos.z},playerFlipped:(s=this.player)==null?void 0:s.flipped,opponentFlipped:(a=this.opponent)==null?void 0:a.flipped})}animate(e){this.lastTime||(this.lastTime=e);const t=(e-this.lastTime)/1e3;if(this.lastTime=e,$.paused){this.uiManager.update(0),this.graphics&&this.graphics.render&&this.graphics.render(),this.animationFrameId=requestAnimationFrame(this.animate.bind(this));return}this.timeScale=zt.utils.interpolate(this.timeScale,this.targetTimeScale,Math.min(1,t*5));const n=t*this.timeScale;let r=$.getBoutMetadata($.getBout());this.horsesPassed&&!this.booPlayed&&(r===null||r.red.pts_earned===0&&r.blue.pts_earned===0)&&(st.playBoo(.3),this.booPlayed=!0),this.checkRoundPositions(n),$.debug&&(this.playerMarker&&this.playerMarker.position.set(this.playerPos.x,this.playerPos.y,this.playerPos.z),this.opponentMarker&&this.opponentMarker.position.set(this.opponentPos.x,this.opponentPos.y,this.opponentPos.z));let s=new te(this.playerPos.x,this.playerPos.y,this.playerPos.z),a=new te(this.opponentPos.x,this.opponentPos.y,this.opponentPos.z),o=s.distanceTo(a);o<=2.02&&(this.horsesPassed=!0),o<$.movementOptions.nearHalfwayDistance&&r===null&&!this.horsesPassed?(this.targetTimeScale=$.movementOptions.timeSlowdownFactor,this.player.horse&&this.player.horse.mixer&&(this.player.horse.mixer.timeScale=1/this.timeScale),this.opponent.horse&&this.opponent.horse.mixer&&(this.opponent.horse.mixer.timeScale=1/this.timeScale)):(this.targetTimeScale=1,this.player.horse&&this.player.horse.mixer&&(this.player.horse.mixer.timeScale=1),this.opponent.horse&&this.opponent.horse.mixer&&(this.opponent.horse.mixer.timeScale=1)),this.player.update(t,{...this.playerPos}),this.opponent.update(t,{...this.opponentPos}),this.cameraManager.update(n,this.player.model),this.uiManager.update(n),this.graphics&&this.graphics.render&&this.graphics.render();const l=e;l-this.lastUpdateTime>this.updateInterval&&(this.lastUpdateTime=l,this.notifySubscribers()),this.animationFrameId=requestAnimationFrame(this.animate.bind(this))}subscribe(e){return this.subscribers.push(e),()=>{this.subscribers=this.subscribers.filter(t=>t!==e)}}notifySubscribers(){const e={playerPos:{...this.playerPos},opponentPos:{...this.opponentPos},playerMPH:this.moveSpeed,opponentMPH:this.moveSpeed,countdown:$.bout_countdown_timer,canMove:$.can_move,timeScale:this.timeScale};this.subscribers.forEach(t=>t(e))}}const ul=new jv;function Li({text:i,className:e}){return J.jsx(J.Fragment,{children:J.jsx("p",{className:`${e||" text-[42px]"} relative z-10 font-medieval font-extrabold`,style:{textShadow:"1px 0 currentColor, -1px 0 currentColor"},children:i})})}function $v(){return J.jsx(J.Fragment,{children:J.jsxs("div",{className:"w-[120px] h-[120px] relative  z-50",children:[J.jsx("img",{src:He("/ui/BlueLance.svg"),className:"absolute top-0"}),J.jsx("img",{src:He("/ui/RedLance.svg"),className:"absolute top-0"})]})})}function Zv({team:i,pts:e}){const n=(()=>{switch(e){case-1:return He("/ui/pennants/MissPennant.svg");case 0:return null;case 1:return i==="blue"?He("/ui/pennants/Blue1ptPennant.svg"):He("/ui/pennants/Red1ptPennant.svg");case 2:return i==="blue"?He("/ui/pennants/Blue2ptPennant.svg"):He("/ui/pennants/Red2ptPennant.svg");case 3:return He("/ui/pennants/3ptPennant.svg");default:return null}})();return J.jsx(J.Fragment,{children:J.jsxs("div",{className:"flex justify-center items-center w-[60px] relative",children:[J.jsx("div",{className:"bg-darkbrown w-4 h-4 rounded-full z-10"}),n&&J.jsx("img",{src:n,alt:`${i} ${e} point pennant`,className:"absolute top-1 z-20 transform ",style:{width:"100px",height:"auto"}})]})})}function Qv(){const[i,e]=tt.useState({}),[t,n]=tt.useState(0),[r,s]=tt.useState(0);tt.useEffect(()=>{const l=$.on("boutDataChanged",S=>{e(_=>({..._,...S.allMetadata})),n($.getPoints("red")),s($.getPoints("blue"))}),c=$.on("boutEnd",S=>{e(_=>({..._,[S.bout]:S.metadata})),n($.getPoints("red")),s($.getPoints("blue"))}),u=$.on("pointsChanged",S=>{n($.getPoints("red")),s($.getPoints("blue"))}),f=$.on("boutStart",S=>{console.log(`Bout ${S.bout} started`)}),p=$.on("gameReset",()=>{console.log("Game reset detected in UI - clearing scores and metadata"),e({}),n(0),s(0)}),m=$.getBoutMetadata();return e(m),n($.getPoints("red")),s($.getPoints("blue")),()=>{l(),c(),u(),f(),p()}},[]);const a=(l,c=5)=>{const u=[],f=l==="red"?Array.from({length:c},(p,m)=>c-m):Array.from({length:c},(p,m)=>m+1);for(const p of f){const m=i[p];let S=0;m&&m[l]&&typeof m[l].pts_earned=="number"&&(S=m[l].pts_earned),u.push(J.jsx(Zv,{team:l,pts:S},`${l}-bout-${p}`))}return u},o=$.getTotalBouts();return tt.useEffect(()=>{const l=$.getPoints("red"),c=$.getPoints("blue");l!==t&&n(l),c!==r&&s(c)},[t,r]),J.jsx("div",{className:"absolute w-full h-full top-[65%]",children:J.jsxs("div",{className:"w-full h-[200px]",children:[J.jsxs("div",{className:"w-fit flex flex-col justify-center items-start -top-16 -left-10 absolute z-50",children:[J.jsx("img",{src:He("/ui/BlueTeamBanner.png"),className:"scale-80",alt:"Blue Team Banner"}),J.jsx("div",{className:"flex space-x-4 w-fit relative -right-18 z-50",children:a("blue",o)})]}),J.jsxs("div",{className:"w-fit flex flex-col justify-center items-end -top-16 -right-10 absolute z-50",children:[J.jsx("img",{src:He("/ui/RedTeamBanner.png"),className:"scale-80"}),J.jsx("div",{className:"flex space-x-4 w-fit relative -left-18 z-50",children:a("red",o)})]}),J.jsxs("div",{className:"absolute w-full flex  items-center justify-center h-fit",children:[J.jsx("img",{src:He("/ui/HorizontalWoodenBeam.png"),className:"relative scale-x-105 w-full z-0 h-[100px]",alt:"Beam"}),J.jsxs("div",{className:"absolute w-full flex justify-center items-center h-full pt-2",children:[J.jsx(Li,{text:r,className:"text-darkbrown text-[42px]"}),J.jsx($v,{}),J.jsx(Li,{text:t,className:"text-darkbrown text-[42px]"})]})]})]})})}function fl({name:i,path:e}){return J.jsx("img",{src:e,className:" w-[85px] h-fit",alt:`${i} Shield`})}function Jv(){const[i,e]=tt.useState([{name:"Lion",path:He("/ui/shields/LionShield.png")},{name:"Goat",path:He("/ui/shields/GoatShield.png")},{name:"Owl",path:He("/ui/shields/OwlShield.png")},{name:"Bear",path:He("/ui/shields/BearShield.png")},{name:"Horse",path:He("/ui/shields/HorseShield.png")},{name:"Bull",path:He("/ui/shields/BullShield.png")},{name:"Griffon",path:He("/ui/shields/GriffonShield.png")},{name:"Stag",path:He("/ui/shields/StagShield.png")},{name:"Crow",path:He("/ui/shields/CrowShield.png")}]),[t,n]=tt.useState("0.00"),[r,s]=tt.useState(0),a=tt.useRef();tt.useEffect(()=>{const c=()=>{n($.getElapsedTime()),s($.getBout()),a.current=requestAnimationFrame(c)};return a.current=requestAnimationFrame(c),()=>{a.current&&cancelAnimationFrame(a.current)}},[]);const o=i.slice(0,4),l=i.slice(5);return J.jsxs("div",{className:"banner relative",children:[J.jsx("img",{src:He("/ui/HorizontalWoodenBeam.png"),className:"absolute scale-x-105 w-full -translate-y-8 z-0 h-[100px]",alt:"Beam"}),J.jsxs("div",{className:"h-[60px] w-full flex justify-between absolute z-200 top-0 px-2 pt-1",children:[J.jsxs("div",{className:"flex flex-col",children:[J.jsx("p",{className:"text-white text-[12px] font-medieval font-extrabold w-[90px]",children:"ELAPSED"}),J.jsx("p",{className:"text-white text-[12px] font-medieval font-extrabold w-[90px]",children:t})]}),J.jsxs("div",{className:"flex flex-col text-end",children:[J.jsx("p",{className:"text-white text-[12px] font-medieval font-extrabold w-[90px]",children:"BOUT"}),J.jsx("p",{className:"text-white text-[12px] font-medieval font-extrabold tracking-widest",children:r+"/"+$.getTotalBouts()})]})]}),J.jsxs("div",{className:"w-full relative mt-2",children:[J.jsx("img",{src:He("/ui/ScrollBanner.png"),className:"w-full h-[140px] absolute",alt:"Scroll Header Banner"}),J.jsxs("div",{className:"w-full flex justify-center  text-center relative",children:[J.jsx("div",{className:"w-fit flex space-x-6 2xl:space-x-10 relative mt-2",children:o.map((c,u)=>J.jsx("div",{className:"transform transition-transform",style:{transform:`translateY(${(o.length-1-u)*6}px)`,height:"100%"},children:J.jsx(fl,{name:c.name,path:c.path})},c.name))}),J.jsx(Li,{text:"JOUST.",className:"mx-8 mt-2 text-black text-[42px]"}),J.jsx("div",{className:"w-fit flex space-x-6 2xl:space-x-10 relative mt-2",children:l.map((c,u)=>J.jsx("div",{className:"transform transition-transform",style:{transform:`translateY(${u*6}px)`,height:"100%"},children:J.jsx(fl,{name:c.name,path:c.path})},c.name))})]})]})]})}var _s,dl;function e0(){if(dl)return _s;dl=1;var i={linear:function(e,t,n,r){var s=n-t;return s*e/r+t},easeInQuad:function(e,t,n,r){var s=n-t;return s*(e/=r)*e+t},easeOutQuad:function(e,t,n,r){var s=n-t;return-s*(e/=r)*(e-2)+t},easeInOutQuad:function(e,t,n,r){var s=n-t;return(e/=r/2)<1?s/2*e*e+t:-s/2*(--e*(e-2)-1)+t},easeInCubic:function(e,t,n,r){var s=n-t;return s*(e/=r)*e*e+t},easeOutCubic:function(e,t,n,r){var s=n-t;return s*((e=e/r-1)*e*e+1)+t},easeInOutCubic:function(e,t,n,r){var s=n-t;return(e/=r/2)<1?s/2*e*e*e+t:s/2*((e-=2)*e*e+2)+t},easeInQuart:function(e,t,n,r){var s=n-t;return s*(e/=r)*e*e*e+t},easeOutQuart:function(e,t,n,r){var s=n-t;return-s*((e=e/r-1)*e*e*e-1)+t},easeInOutQuart:function(e,t,n,r){var s=n-t;return(e/=r/2)<1?s/2*e*e*e*e+t:-s/2*((e-=2)*e*e*e-2)+t},easeInQuint:function(e,t,n,r){var s=n-t;return s*(e/=r)*e*e*e*e+t},easeOutQuint:function(e,t,n,r){var s=n-t;return s*((e=e/r-1)*e*e*e*e+1)+t},easeInOutQuint:function(e,t,n,r){var s=n-t;return(e/=r/2)<1?s/2*e*e*e*e*e+t:s/2*((e-=2)*e*e*e*e+2)+t},easeInSine:function(e,t,n,r){var s=n-t;return-s*Math.cos(e/r*(Math.PI/2))+s+t},easeOutSine:function(e,t,n,r){var s=n-t;return s*Math.sin(e/r*(Math.PI/2))+t},easeInOutSine:function(e,t,n,r){var s=n-t;return-s/2*(Math.cos(Math.PI*e/r)-1)+t},easeInExpo:function(e,t,n,r){var s=n-t;return e==0?t:s*Math.pow(2,10*(e/r-1))+t},easeOutExpo:function(e,t,n,r){var s=n-t;return e==r?t+s:s*(-Math.pow(2,-10*e/r)+1)+t},easeInOutExpo:function(e,t,n,r){var s=n-t;return e===0?t:e===r?t+s:(e/=r/2)<1?s/2*Math.pow(2,10*(e-1))+t:s/2*(-Math.pow(2,-10*--e)+2)+t},easeInCirc:function(e,t,n,r){var s=n-t;return-s*(Math.sqrt(1-(e/=r)*e)-1)+t},easeOutCirc:function(e,t,n,r){var s=n-t;return s*Math.sqrt(1-(e=e/r-1)*e)+t},easeInOutCirc:function(e,t,n,r){var s=n-t;return(e/=r/2)<1?-s/2*(Math.sqrt(1-e*e)-1)+t:s/2*(Math.sqrt(1-(e-=2)*e)+1)+t},easeInElastic:function(e,t,n,r){var s=n-t,a,o,l;return l=1.70158,o=0,a=s,e===0?t:(e/=r)===1?t+s:(o||(o=r*.3),a<Math.abs(s)?(a=s,l=o/4):l=o/(2*Math.PI)*Math.asin(s/a),-(a*Math.pow(2,10*(e-=1))*Math.sin((e*r-l)*(2*Math.PI)/o))+t)},easeOutElastic:function(e,t,n,r){var s=n-t,a,o,l;return l=1.70158,o=0,a=s,e===0?t:(e/=r)===1?t+s:(o||(o=r*.3),a<Math.abs(s)?(a=s,l=o/4):l=o/(2*Math.PI)*Math.asin(s/a),a*Math.pow(2,-10*e)*Math.sin((e*r-l)*(2*Math.PI)/o)+s+t)},easeInOutElastic:function(e,t,n,r){var s=n-t,a,o,l;return l=1.70158,o=0,a=s,e===0?t:(e/=r/2)===2?t+s:(o||(o=r*(.3*1.5)),a<Math.abs(s)?(a=s,l=o/4):l=o/(2*Math.PI)*Math.asin(s/a),e<1?-.5*(a*Math.pow(2,10*(e-=1))*Math.sin((e*r-l)*(2*Math.PI)/o))+t:a*Math.pow(2,-10*(e-=1))*Math.sin((e*r-l)*(2*Math.PI)/o)*.5+s+t)},easeInBack:function(e,t,n,r,s){var a=n-t;return s===void 0&&(s=1.70158),a*(e/=r)*e*((s+1)*e-s)+t},easeOutBack:function(e,t,n,r,s){var a=n-t;return s===void 0&&(s=1.70158),a*((e=e/r-1)*e*((s+1)*e+s)+1)+t},easeInOutBack:function(e,t,n,r,s){var a=n-t;return s===void 0&&(s=1.70158),(e/=r/2)<1?a/2*(e*e*(((s*=1.525)+1)*e-s))+t:a/2*((e-=2)*e*(((s*=1.525)+1)*e+s)+2)+t},easeInBounce:function(e,t,n,r){var s=n-t,a;return a=i.easeOutBounce(r-e,0,s,r),s-a+t},easeOutBounce:function(e,t,n,r){var s=n-t;return(e/=r)<1/2.75?s*(7.5625*e*e)+t:e<2/2.75?s*(7.5625*(e-=1.5/2.75)*e+.75)+t:e<2.5/2.75?s*(7.5625*(e-=2.25/2.75)*e+.9375)+t:s*(7.5625*(e-=2.625/2.75)*e+.984375)+t},easeInOutBounce:function(e,t,n,r){var s=n-t,a;return e<r/2?(a=i.easeInBounce(e*2,0,s,r),a*.5+t):(a=i.easeOutBounce(e*2-r,0,s,r),a*.5+s*.5+t)}};return _s=i,_s}var t0=e0();function n0(i){return i*Math.PI/180}function Ht(i,e){return i+Math.random()*(e-i)}function i0(i,e){return Math.floor(i+Math.random()*(e-i+1))}var Xi;(function(i){i[i.Circle=0]="Circle",i[i.Square=1]="Square",i[i.Strip=2]="Strip"})(Xi||(Xi={}));var bn;(function(i){i[i.Positive=1]="Positive",i[i.Negative=-1]="Negative"})(bn||(bn={}));const r0=1e3/60;class s0{constructor(e,t,n,r){this.getOptions=t;const{colors:s,initialVelocityX:a,initialVelocityY:o}=this.getOptions();this.context=e,this.x=n,this.y=r,this.w=Ht(5,20),this.h=Ht(5,20),this.radius=Ht(5,10),this.vx=typeof a=="number"?Ht(-a,a):Ht(a.min,a.max),this.vy=typeof o=="number"?Ht(-o,0):Ht(o.min,o.max),this.shape=i0(0,2),this.angle=n0(Ht(0,360)),this.angularSpin=Ht(-.2,.2),this.color=s[Math.floor(Math.random()*s.length)],this.rotateY=Ht(0,1),this.rotationDirection=Ht(0,1)?bn.Positive:bn.Negative}update(e){const{gravity:t,wind:n,friction:r,opacity:s,drawShape:a}=this.getOptions(),o=e/r0;this.x+=this.vx*o,this.y+=this.vy*o,this.vy+=t*o,this.vx+=n*o,this.vx*=r**o,this.vy*=r**o,this.rotateY>=1&&this.rotationDirection===bn.Positive?this.rotationDirection=bn.Negative:this.rotateY<=-1&&this.rotationDirection===bn.Negative&&(this.rotationDirection=bn.Positive);const l=.1*this.rotationDirection*o;if(this.rotateY+=l,this.angle+=this.angularSpin,this.context.save(),this.context.translate(this.x,this.y),this.context.rotate(this.angle),this.context.scale(1,this.rotateY),this.context.rotate(this.angle),this.context.beginPath(),this.context.fillStyle=this.color,this.context.strokeStyle=this.color,this.context.globalAlpha=s,this.context.lineCap="round",this.context.lineWidth=2,a&&typeof a=="function")a.call(this,this.context);else switch(this.shape){case Xi.Circle:{this.context.beginPath(),this.context.arc(0,0,this.radius,0,2*Math.PI),this.context.fill();break}case Xi.Square:{this.context.fillRect(-this.w/2,-this.h/2,this.w,this.h);break}case Xi.Strip:{this.context.fillRect(-this.w/6,-this.h/2,this.w/3,this.h);break}}this.context.closePath(),this.context.restore()}}class a0{constructor(e,t){this.x=0,this.y=0,this.w=0,this.h=0,this.lastNumberOfPieces=0,this.tweenProgress=0,this.tweenFrom=0,this.particles=[],this.particlesGenerated=0,this.removeParticleAt=r=>{this.particles.splice(r,1)},this.getParticle=()=>{const r=Ht(this.x,this.w+this.x),s=Ht(this.y,this.h+this.y);return new s0(this.context,this.getOptions,r,s)},this.animate=r=>{const{canvas:s,context:a,particlesGenerated:o,lastNumberOfPieces:l}=this,{run:c,recycle:u,numberOfPieces:f,debug:p,tweenFunction:m,tweenDuration:S}=this.getOptions();if(!c)return!1;const _=this.particles.length,h=u?_:o;if(h<f){l!==f&&(this.tweenProgress=0,this.tweenFrom=h,this.lastNumberOfPieces=f),this.tweenProgress=Math.min(S,Math.max(0,this.tweenProgress+r));const d=m(this.tweenProgress,this.tweenFrom,f,S),M=Math.round(d-h);for(let A=0;A<M;A++)this.particles.push(this.getParticle());this.particlesGenerated+=M}p&&(a.font="12px sans-serif",a.fillStyle="#333",a.textAlign="right",a.fillText(`Particles: ${_}`,s.width-10,s.height-20));for(let d=this.particles.length-1;d>=0;d--){const M=this.particles[d];M.update(r),(M.y>s.height||M.y<-100||M.x>s.width+100||M.x<-100)&&(u&&h<=f?this.particles[d]=this.getParticle():this.removeParticleAt(d))}return _>0||h<f},this.canvas=e;const n=this.canvas.getContext("2d");if(!n)throw new Error("Could not get canvas context");this.context=n,this.getOptions=t}}const Sa={width:typeof window<"u"?window.innerWidth:300,height:typeof window<"u"?window.innerHeight:200,numberOfPieces:200,friction:.99,wind:0,gravity:.1,initialVelocityX:4,initialVelocityY:10,colors:["#f44336","#e91e63","#9c27b0","#673ab7","#3f51b5","#2196f3","#03a9f4","#00bcd4","#009688","#4CAF50","#8BC34A","#CDDC39","#FFEB3B","#FFC107","#FF9800","#FF5722","#795548"],opacity:1,debug:!1,tweenFunction:t0.easeInOutQuad,tweenDuration:5e3,recycle:!0,run:!0};class o0{constructor(e,t){this.lastFrameTime=0,this.setOptionsWithDefaults=r=>{const s={confettiSource:{x:0,y:0,w:this.canvas.width,h:0}};this._options={...s,...Sa,...r},Object.assign(this,r.confettiSource)},this.update=(r=0)=>{const{options:{run:s,onConfettiComplete:a,frameRate:o},canvas:l,context:c}=this,u=Math.min(r-this.lastFrameTime,50);if(o&&u<1e3/o){this.rafId=requestAnimationFrame(this.update);return}this.lastFrameTime=r-(o?u%o:0),s&&(c.fillStyle="white",c.clearRect(0,0,l.width,l.height)),this.generator.animate(u)?this.rafId=requestAnimationFrame(this.update):(a&&typeof a=="function"&&this.generator.particlesGenerated>0&&a.call(this,this),this._options.run=!1)},this.reset=()=>{this.generator&&this.generator.particlesGenerated>0&&(this.generator.particlesGenerated=0,this.generator.particles=[],this.generator.lastNumberOfPieces=0)},this.stop=()=>{this.options={run:!1},this.rafId&&(cancelAnimationFrame(this.rafId),this.rafId=void 0)},this.canvas=e;const n=this.canvas.getContext("2d");if(!n)throw new Error("Could not get canvas context");this.context=n,this.generator=new a0(this.canvas,()=>this.options),this.options=t,this.update()}get options(){return this._options}set options(e){var r,s;const t=(r=this._options)==null?void 0:r.run,n=(s=this._options)==null?void 0:s.recycle;this.setOptionsWithDefaults(e),this.generator&&(Object.assign(this.generator,this.options.confettiSource),typeof e.recycle=="boolean"&&e.recycle&&n===!1&&(this.generator.lastNumberOfPieces=this.generator.particles.length)),typeof e.run=="boolean"&&e.run&&t===!1&&this.update()}}const l0=Mr.createRef();class xa extends Mr.Component{constructor(e){super(e),this.canvas=Mr.createRef(),this.canvas=e.canvasRef||l0}componentDidMount(){if(this.canvas.current){const e=gs(this.props)[0];this.confetti=new o0(this.canvas.current,e)}}componentDidUpdate(){const e=gs(this.props)[0];this.confetti&&(this.confetti.options=e)}componentWillUnmount(){this.confetti&&this.confetti.stop(),this.confetti=void 0}render(){const[e,t]=gs(this.props),n={zIndex:2,position:"absolute",pointerEvents:"none",top:0,left:0,bottom:0,right:0,...t.style};return J.jsx("canvas",{width:e.width,height:e.height,ref:this.canvas,...t,style:n})}}xa.defaultProps={...Sa};xa.displayName="ReactConfetti";function gs(i){const e={},t={},n={},r=[...Object.keys(Sa),"confettiSource","drawShape","onConfettiComplete","frameRate"],s=["canvasRef"];for(const a in i){const o=i[a];r.includes(a)?e[a]=o:s.includes(a)?s[a]=o:n[a]=o}return[e,n,t]}const c0=Mr.forwardRef((i,e)=>J.jsx(xa,{canvasRef:e,...i}));function hl({modalID:i,winner:e}){const{closeModal:t}=Hl(),[n,r]=tt.useState(!1),[s,a]=tt.useState(1);tt.useEffect(()=>{r(st.isMuted()),a(st.getVolumeScale())},[]);const o=()=>{const p=!n;r(p),st.setMuted(p)},l=p=>{const m=parseFloat(p.target.value);a(m),st.setVolumeScale(m)},c=()=>{$.setPause(!1),f()},u=()=>{$.resetGame(),f(),setTimeout(()=>{$.startBout()},100)},f=()=>{i&&typeof i=="function"&&t(i())};return J.jsxs("div",{className:"w-[500px] h-[250px] flex flex-col bg-cream p-4 shadow-md text-black",children:[J.jsxs("div",{className:"relative w-full flex justify-center mb-2",children:[J.jsx(Li,{text:"GAME MENU",className:"text-2xl"}),J.jsxs("div",{className:"absolute top-1 right-2 flex flex-col items-center",children:[J.jsx("div",{className:"cursor-pointer mb-1",onClick:o,children:n?J.jsx(Jf,{size:20}):J.jsx(ed,{size:20})}),J.jsx("input",{type:"range",min:"0",max:"1",step:"0.01",value:s,onChange:l,className:"w-16 h-4",disabled:n})]})]}),J.jsx("div",{className:"h-full w-full flex flex-col justify-center items-end",children:e?J.jsxs("button",{onClick:u,className:"px-4 py-2 cursor-pointer hover:bg-black/10 h-fit w-full",children:[J.jsx("p",{className:"text-xs font-medieval font-extrabold",children:"start"}),J.jsx(Li,{text:"New Game",className:"text-3xl"})]}):J.jsx("button",{onClick:c,className:"px-4 py-2 cursor-pointer hover:bg-black/10 h-fit w-full",children:J.jsx("p",{className:"text-xl font-medieval font-extrabold",children:"Resume Game"})})})]})}function u0({countdown:i}){return J.jsx(J.Fragment,{children:i>0&&J.jsx("div",{className:"w-[300px] h-[50px] flex items-center justify-center flex-col bg-darkblue p-4 shadow-md text-cream",children:J.jsx(Li,{text:i==3?"MARKS":i==2?"READY":i==1?"JOUST":"",className:"text-3xl relative top-1"})})})}function f0(){const[i,e]=tt.useState(3),[t,n]=tt.useState(null),{openModal:r,closeModal:s}=Hl(),a=tt.useRef(null),o=tt.useRef(!1);tt.useEffect(()=>{$.on("countdown",c=>{e(c.timer),console.log(c.timer)}),$.on("boutStart",c=>{n(!1)}),$.on("winnerRevealed",c=>{n(c.winner),setTimeout(()=>{o.current=!0;let u=null;const f=J.jsx(hl,{modalID:()=>u,winner:c.winner});u=r(f),a.current=u},6e3)})},[]),tt.useEffect(()=>{const c=u=>{if(u.key==="Escape"){if(o.current)return;if(a.current)s(a.current),a.current=null,$.setPause(!1);else{const f=r(J.jsx(hl,{modalID:()=>f}));a.current=f,$.setPause(!0)}}};return window.addEventListener("keydown",c),()=>window.removeEventListener("keydown",c)},[]);const l=t==="red"?["#EB5D57","#BF423D"]:t==="blue"?["#03838F","#284861"]:["#EB5D57","#BF423D","#03838F","#284861"];return J.jsxs(J.Fragment,{children:[t&&J.jsx(c0,{numberOfPieces:400,recycle:!0,width:window.innerWidth,height:window.innerHeight,confettiSource:{x:0,y:80,w:window.innerWidth,h:0},colors:l}),J.jsxs("div",{className:"ui-layer",style:{zIndex:100},children:[J.jsx(Jv,{}),J.jsx("div",{className:"absolute top-0 w-full h-[calc(70%+4px)] z-80",children:J.jsxs("div",{className:"relative flex justify-between w-full h-full",children:[J.jsxs("div",{className:"flex flex-col justify-end h-full pl-9 space-y-6 pb-32",children:[J.jsx("img",{src:He("/ui/shields/side/BearSideShield.png"),alt:"Bear Side Shield 1",className:"z-80 h-[120px]"}),J.jsx("img",{src:He("/ui/shields/side/BearSideShield.png"),alt:"Bear Side Shield 2",className:"z-80 h-[120px]"}),J.jsx("img",{src:He("/ui/shields/side/BearSideShield.png"),alt:"Bear Side Shield 3",className:"z-80 h-[120px]"})]}),J.jsxs("div",{className:"flex flex-col justify-end h-full pr-9 space-y-6 pb-32",children:[J.jsx("img",{src:He("/ui/shields/side/LionSideShield.png"),alt:"Lion Side Shield 1",className:"z-80 h-[120px]"}),J.jsx("img",{src:He("/ui/shields/side/LionSideShield.png"),alt:"Lion Side Shield 2",className:"z-80 h-[120px]"}),J.jsx("img",{src:He("/ui/shields/side/LionSideShield.png"),alt:"Lion Side Shield 3",className:"z-80 h-[120px]"})]})]})}),J.jsx("img",{src:He("/ui/VerticalWoodenBeam.png"),className:"w-[100px] absolute h-screen scale-y-120 top-0 -translate-x-6",alt:"Wooden Beam Left"}),J.jsx("img",{src:He("/ui/VerticalWoodenBeam.png"),className:"w-[100px] h-screen scale-y-120 absolute right-0 top-0 translate-x-6 rotate-180",alt:"Wooden Beam Right"}),J.jsx(Qv,{}),J.jsx("div",{className:"center-screen",children:J.jsx("div",{className:"flex w-full justify-center items-center",children:J.jsx(u0,{countdown:i})})})]})]})}function h0(){const[i,e]=tt.useState(0),[t,n]=tt.useState(0),[r,s]=tt.useState(3),a=tt.useRef(null);return tt.useEffect(()=>{const o=ul.canvas;if(a.current&&o&&!a.current.contains(o)){a.current.appendChild(o),a.current.tabIndex=0,o.tabIndex=0,o.style.position="fixed",o.style.top="0",o.style.left="0",o.style.width="100vw",o.style.height="100vh",o.style.zIndex="0",o.style.cursor="none",a.current.focus(),a.current.addEventListener("click",()=>{a.current.focus()}),o.addEventListener("click",()=>{a.current.focus()});const l=c=>{console.log("GLOBAL KEYDOWN:",c.code,"Active element:",document.activeElement)};return window.addEventListener("keydown",l),()=>{window.removeEventListener("keydown",l),a.current&&a.current.contains(o)&&a.current.removeChild(o)}}},[]),tt.useEffect(()=>{const o=ul.subscribe(c=>{e(c.playerMPH),n(c.opponentMPH),s(c.countdown)}),l=$.on("countdown",c=>{s(c.timer)});return()=>{o(),l()}},[]),J.jsxs(J.Fragment,{children:[J.jsx("div",{className:"game-container",children:J.jsx("div",{ref:a,className:"canvas-container",style:{position:"fixed",top:0,left:0,width:"100vw",height:"100vh",zIndex:0,outline:"none"}})}),J.jsx(f0,{})]})}export{h0 as default};
