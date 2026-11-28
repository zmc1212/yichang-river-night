import * as THREE from 'three';

const noise = `
float hash(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * .1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}
float noise2(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f*f*(3.0-2.0*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),u.x),
    mix(hash(i+vec2(0,1)),hash(i+1.0),u.x),u.y);
}
float fbm(vec2 p) {
  mat2 r = mat2(.80,.60,-.60,.80);
  float v = 0.0, w = .53;
  for (int i = 0; i < 4; i++) { v += noise2(p) * w; p = r*p*2.13 + 7.3; w *= .48; }
  return v;
}
`;

export function addSky(scene) {
  const material = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    uniforms: { dusk: { value: .0 } },
    vertexShader: `
      varying vec3 skyPoint;
      void main() {
        vec4 p = modelMatrix * vec4(position, 1.0);
        skyPoint = p.xyz;
        gl_Position = projectionMatrix * viewMatrix * p;
      }
    `,
    fragmentShader: `
      varying vec3 skyPoint;
      uniform float dusk;
      ${noise}
      void main() {
        vec3 d = normalize(skyPoint - cameraPosition);
        float elevation = max(d.y, 0.0);
        float west = pow(max(0.0, dot(normalize(vec2(d.x, d.z) + vec2(.0001)), vec2(-.97,.243))), 3.2);
        vec3 upper = mix(vec3(.008,.023,.068), vec3(.030,.063,.133), dusk);
        vec3 horizon = mix(vec3(.036,.052,.098), vec3(.090,.123,.197), dusk);
        vec3 sunset = mix(vec3(.049,.022,.010), vec3(.31,.111,.044), dusk);
        vec3 color = mix(horizon, upper, 1.0 - exp(-elevation * 4.5));
        color += sunset * west * exp(-elevation * 7.8);
        vec2 uv = d.xz / (max(.018, d.y) + .19);
        vec2 cloud = uv * vec2(2.8,6.8) + vec2(3.7,1.9);
        float vapor = fbm(cloud + 1.65 * vec2(fbm(cloud*.44),fbm(cloud*.41+13.6)));
        float layer = smoothstep(.41,.70,vapor) * smoothstep(-.025,.14,d.y) * (1.0 - smoothstep(.45,1.0,d.y));
        color = mix(color, color * .54 + vec3(.005,.004,.012) + sunset * .24 * west, layer * .67);
        gl_FragColor = vec4(color, 1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `,
  });
  const sky = new THREE.Mesh(new THREE.SphereGeometry(10500, 36, 20), material);
  sky.position.x = 1050;
  sky.renderOrder = -100;
  sky.frustumCulled = false;
  scene.add(sky);
  return material.uniforms.dusk;
}

export function addRiver(scene, renderer) {
  const reflection = new THREE.WebGLRenderTarget(768, 432, {
    type: THREE.HalfFloatType,
    depthBuffer: true,
    minFilter: THREE.LinearFilter,
    magFilter: THREE.LinearFilter,
  });
  const mirrored = new THREE.PerspectiveCamera();
  const textureMatrix = new THREE.Matrix4();
  const driver = {
    clock: { value: 0 },
    dusk: { value: 0 },
    distortion: { value: 1 },
    reflected: { value: reflection.texture },
    reflectedTransform: { value: textureMatrix },
    texel: { value: new THREE.Vector2() },
    boat: { value: new THREE.Vector4(-9999, 0, 1, 0) },
    wake: { value: 1 },
  };
  const material = new THREE.ShaderMaterial({
    uniforms: driver,
    vertexShader: `
      varying vec3 positionOnRiver;
      varying vec4 mirrorUV;
      uniform mat4 reflectedTransform;
      void main() {
        vec4 world = modelMatrix * vec4(position, 1.0);
        positionOnRiver = world.xyz;
        mirrorUV = reflectedTransform * world;
        gl_Position = projectionMatrix * viewMatrix * world;
      }
    `,
    fragmentShader: `
      uniform sampler2D reflected;
      uniform vec2 texel;
      uniform float clock;
      uniform float distortion;
      uniform float dusk;
      uniform vec4 boat;
      uniform float wake;
      varying vec3 positionOnRiver;
      varying vec4 mirrorUV;
      ${noise}
      void main() {
        vec2 p = positionOnRiver.xz, current = p - vec2(clock * .83, clock * .12);
        vec3 eye = cameraPosition - positionOnRiver;
        float distanceToEye = length(eye);
        vec3 view = eye / distanceToEye;
        float fine = 1. - smoothstep(100., 440., distanceToEye);
        float broad = noise2(current * vec2(.033,.16));
        float warp = noise2(current * vec2(.18,.31) + vec2(2.3,4.0));
        float r1 = sin(dot(current,vec2(.19,.78)) + broad * 6. + warp * 5.7);
        float r2 = sin(dot(current,vec2(-.37,1.54)) + clock * .52 + broad * 4.0 + warp * 9.8);
        float detail = (noise2(current * vec2(.58,1.69))-.5) * fine;

        vec2 fromBoat = p - boat.xy;
        float behind = -dot(fromBoat, boat.zw) - 22.;
        float across = dot(fromBoat, vec2(-boat.w, boat.z));
        float crest = abs(abs(across)-3.4 - .235 * max(0., behind));
        float hullWave = exp(-crest*crest / (1.7 + .035*max(0.,behind)));
        hullWave *= smoothstep(0.,8.,behind) * (1.0-smoothstep(40.,155.,behind)) * wake;
        float foam = (sin(behind * .73 - abs(across) * .87 + broad * 5.) * .5 + .5) * hullWave;
        float churn = (1.-smoothstep(1.,5.8 + .09 * clamp(behind,0.,80.),abs(across)));
        churn *= smoothstep(0.,4.,behind)*(1.-smoothstep(8.,82.,behind))*wake*noise2(current*.61);

        vec2 uv = mirrorUV.xy / max(.0001, mirrorUV.w);
        vec2 slope = vec2(.67*r1-.50*r2+detail*.72, .60*r1+.45*r2+detail);
        slope += vec2(across>0.?1.:-1.,-1.) * foam * .35;
        float shimmer = .67 + .5 * broad + .26 * fine;
        uv += slope * vec2(.0100,.0049) * shimmer * distortion * (.68 + .38 * view.y);
        vec2 kernel = texel * (1.2 + 1.35 * broad + min(2.,distanceToEye*.005));
        vec3 light = texture2D(reflected, clamp(uv, .001, .999)).rgb * .41;
        light += texture2D(reflected, clamp(uv + kernel * vec2(1.,.63), .001, .999)).rgb * .15;
        light += texture2D(reflected, clamp(uv - kernel * vec2(1.,.63), .001, .999)).rgb * .15;
        light += texture2D(reflected, clamp(uv + kernel * vec2(-.71,1.), .001, .999)).rgb * .145;
        light += texture2D(reflected, clamp(uv - kernel * vec2(-.71,1.), .001, .999)).rgb * .145;
        float fresnel = .37 + .68 * pow(1.0 - clamp(view.y,0.,1.), 3.6);
        vec3 deep = mix(vec3(.007,.017,.026),vec3(.023,.039,.055),dusk);
        vec3 color = deep + light * fresnel * vec3(.96,.89,1.02) * (.82+.36*broad);
        color += vec3(.018,.032,.041) * max(0.,r1*.25+r2*.30+detail*.56) * (fine*.56+.19)*warp;
        color += vec3(.103,.143,.155) * (foam * .60 + churn * .51);
        float fog = 1.0 - exp(-distanceToEye*.00023);
        color = mix(color, mix(vec3(.027,.038,.063),vec3(.072,.093,.133),dusk), fog*.73);
        gl_FragColor = vec4(color,1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `,
  });
  const surface = new THREE.Mesh(new THREE.PlaneGeometry(20500, 20200), material);
  surface.rotation.x = -Math.PI / 2;
  surface.position.x = 1350;
  scene.add(surface);
  const direction = new THREE.Vector3();
  const plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
  const clip = new THREE.Vector4(), q = new THREE.Vector4();

  function resize(width, height, scale) {
    const w = Math.max(256, Math.round(width * scale));
    const h = Math.max(144, Math.round(height * scale));
    reflection.setSize(w, h);
    driver.texel.value.set(1 / w, 1 / h);
  }

  function reflect(camera) {
    camera.getWorldDirection(direction);
    mirrored.position.copy(camera.position);
    mirrored.position.y *= -1;
    direction.y *= -1;
    mirrored.up.set(0, -1, 0);
    mirrored.lookAt(direction.add(mirrored.position));
    mirrored.updateMatrixWorld();
    mirrored.projectionMatrix.copy(camera.projectionMatrix);
    textureMatrix.set(.5,0,0,.5, 0,.5,0,.5, 0,0,.5,.5, 0,0,0,1);
    textureMatrix.multiply(mirrored.projectionMatrix).multiply(mirrored.matrixWorldInverse);

    const waterPlane = plane.clone().applyMatrix4(mirrored.matrixWorldInverse);
    clip.set(waterPlane.normal.x, waterPlane.normal.y, waterPlane.normal.z, waterPlane.constant);
    const p = mirrored.projectionMatrix.elements;
    q.set((Math.sign(clip.x)+p[8])/p[0], (Math.sign(clip.y)+p[9])/p[5], -1, (1+p[10])/p[14]);
    clip.multiplyScalar(2 / clip.dot(q));
    p[2] = clip.x;
    p[6] = clip.y;
    p[10] = clip.z + 1 - .002;
    p[14] = clip.w;
    surface.visible = false;
    const target = renderer.getRenderTarget();
    renderer.setRenderTarget(reflection);
    renderer.render(scene, mirrored);
    renderer.setRenderTarget(target);
    surface.visible = true;
  }

  return { driver, resize, reflect };
}
