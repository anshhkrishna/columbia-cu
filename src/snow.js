import * as THREE from 'three';

export function addSnow(scene, renderer, weather, coarse, random) {
  const seeds = new Float32Array((coarse ? 1500 : 5000) * 3);
  for (let i = 0; i < seeds.length; i++) seeds[i] = random();
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(seeds, 3));

  const height = { value: 1 };
  const material = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: {
      height, seconds: weather.uTime, snowfall: weather.uSnow, night: weather.uNight,
    },
    vertexShader: `
      uniform float seconds, height, snowfall;
      varying float opacity;
      void main() {
        vec3 span = vec3(50., 26., 50.);
        float size = fract(dot(position, vec3(17., 73., 31.)));
        float phase = position.x * 6.283;
        float flutter = seconds * (1.3 + position.z) + phase;
        vec3 p = position * span;
        p.y -= seconds * (.72 + size * .92);
        p.x += seconds * .48 + 1.6 * sin(.43 * seconds + position.z * 2.) + .24 * sin(flutter);
        p.z += .66 * sin(.7 * seconds + phase) + .14 * cos(flutter);

        // Wrap in world space. Fade before crossing any face of the volume.
        vec3 offset = mod(p - cameraPosition + span * .5, span) - span * .5;
        float d = length(offset);
        opacity = snowfall * (.48 + .45 * size) * smoothstep(.45, 2., d)
          * (1. - smoothstep(17., 25., d)) * (1. - smoothstep(10., 13., abs(offset.y)));
        vec3 view = mat3(viewMatrix) * offset;
        gl_Position = projectionMatrix * vec4(view, 1.);
        float diameter = .012 + .035 * size * size;
        gl_PointSize = clamp(height * projectionMatrix[1][1] * diameter / max(.1, -2. * view.z), 1., 14.);
      }
    `,
    fragmentShader: `
      uniform float night;
      varying float opacity;
      void main() {
        float r = length(gl_PointCoord - .5);
        vec3 color = mix(vec3(1.45, 1.5, 1.55), vec3(.34, .43, .58), night);
        gl_FragColor = vec4(color, opacity * (1. - smoothstep(.09, .5, r)));
        #include <colorspace_fragment>
      }
    `,
  });
  const flakes = new THREE.Points(geometry, material);
  flakes.frustumCulled = false;
  flakes.visible = false;
  scene.add(flakes);
  return () => {
    flakes.visible = weather.uSnow.value > .02;
    if (flakes.visible) height.value = renderer.domElement.height;
  };
}
