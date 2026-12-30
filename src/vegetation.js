import * as THREE from 'three';

// The same broad gust crosses lawns and trees. Smaller movements depend on height.
const wind = `
  vec3 root = instanceMatrix[3].xyz;
  float gust = sin(dot(root.xz, vec2(.43, .21)) - 1.55 * uTime)
             + .45 * sin(dot(root.xz, vec2(.83, -.56)) - 2.3 * uTime);
`;

export function canopyMotion(hedge) {
  return wind + (hedge ? `
    transformed.x += .004 * gust * smoothstep(-.08, .08, position.y);
  ` : `
    vec3 branch = mat3(instanceMatrix) * position;
    float sway = .007 * gust + .003 * sin(3.2 * uTime + dot(branch, vec3(.9,1.7,.5)));
    vec3 drift = vec3(1., .15, .42) * sway * smoothstep(.2, 1., position.y);
    transformed += drift * mat3(instanceMatrix) / length(instanceMatrix[1].xyz);
  `);
}

// Different lengths, widths and bends, with each blade facing across its bend.
export function tuftGeometry() {
  const points = [], indices = [], normals = [];
  for (const [angle, height, bend, width] of [
    [0, .055, .031, .007], [2.4, .071, .022, .006],
    [4.8, .044, .043, .008], [1.15, .038, .035, .006],
  ]) {
    const x = Math.cos(angle), z = Math.sin(angle);
    const base = points.length / 3;
    for (const [t, side] of [[0,-1],[0,1],[.56,-.62],[.56,.62],[1,0]]) {
      const radius = .014 + bend * t * t;
      points.push(x * radius - z * width * side, height * t, z * radius + x * width * side);
      normals.push(x * .32, 1, z * .32);
    }
    for (const i of [0,1,2,1,3,2,2,3,4]) indices.push(base + i);
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(points, 3));
  geometry.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
  geometry.setIndex(indices);
  return geometry;
}

export const lawnColor = `
  vec3 turf(float broad, float detail) {
    return mix(vec3(.042,.085,.024), vec3(.111,.126,.038), broad*.6 + detail*.4);
  }
`;

export function grassMaterial(pmat, center = new THREE.Vector2()) {
  return pmat('grass', {
    params: { side: THREE.DoubleSide },
    uniforms: { grassCenter: {value: center} },
    vDecl: 'varying float vH; uniform float uSnow; uniform vec2 grassCenter; attribute float rangeLimit;',
    deform: wind + `
      vH = position.y / .071;
      vec2 drift = vec2(.009,.004) * gust * vH * vH;
      transformed.xz += drift * mat2(instanceMatrix[0].xz, instanceMatrix[2].xz);
      float edge = max(1., rangeLimit - .9);
      transformed *= 1. - smoothstep(edge * .6, edge, distance(root.xz, grassCenter));
      transformed.y *= 1. - .9 * smoothstep(.1, .95, uSnow);
    `,
    decl: 'varying float vH;',
    body: `
      vec2 p = vWP.xz;
      float straw = vn(p * 9.);
      gAlb = turf(vn(p * .07), vn(p * .45)) * (.54 + 1.02 * vH);
      gAlb *= mix(vec3(.72,.84,.75), vec3(1.38,1.14,.86), straw);
      gN = normalize(vec3(vWNm.x, 1., vWNm.z));
      gR = .88;
    `,
  });
}

// Both layers use fixed world coordinates. Recycle only the outer, faded rows.
export function plantGrass({scene, coarse, random, sampleMask, groundAt, pmat}) {
  const count = coarse ? 6000 : 42000;
  const geometry = tuftGeometry();
  const center = new THREE.Vector2();
  const ranges = new THREE.InstancedBufferAttribute(new Float32Array(count), 1);
  geometry.setAttribute('rangeLimit', ranges);
  const mesh = new THREE.InstancedMesh(geometry, grassMaterial(pmat, center), count);
  mesh.frustumCulled = false;
  mesh.receiveShadow = true;
  mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  scene.add(mesh);

  const seeds = Array.from({length: count}, (_, i) => {
    const radius = i < count * .54 ? (coarse ? 3 : 5) : (coarse ? 9 : 17);
    return { radius, x: random()*2*radius, z: random()*2*radius,
      angle: random()*Math.PI*2, height: .7 + random()*.75 };
  });
  const matrix = new THREE.Matrix4();
  const scale = new THREE.Vector3();
  const last = new THREE.Vector2(Infinity, Infinity);
  return position => {
    center.set(position.x, position.z);
    if (last.distanceTo(center) < .85) return;
    last.copy(center);
    let n = 0;
    for (const seed of seeds) {
      const span = seed.radius * 2;
      const x = seed.x + span * Math.round((position.x - seed.x) / span);
      const z = seed.z + span * Math.round((position.z - seed.z) / span);
      if ((x-position.x)**2 + (z-position.z)**2 >= seed.radius**2 || !sampleMask(x,z)) continue;
      matrix.makeRotationY(seed.angle).scale(scale.set(1, seed.height, 1));
      matrix.setPosition(x, groundAt(x,z).h - .004, z);
      ranges.setX(n, seed.radius);
      mesh.setMatrixAt(n++, matrix);
    }
    mesh.count = n;
    mesh.instanceMatrix.needsUpdate = ranges.needsUpdate = true;
  };
}

export function leafDepth(time) {
  const depth = new THREE.MeshDepthMaterial({depthPacking: THREE.RGBADepthPacking});
  depth.onBeforeCompile = shader => {
    shader.uniforms.uTime = time;
    shader.vertexShader = 'uniform float uTime;\n' + shader.vertexShader.replace(
      '#include <begin_vertex>', '#include <begin_vertex>\n' + canopyMotion(false));
  };
  return depth;
}
