import type * as THREE from 'three';

/**
 * Gives painted ground a natural, uneven texture (tufts, dust, stones) without any image files: the graphics card
 * mixes a little noise into the colour. Spread the result onto a material. `scale` is the size of the coarsest patches, in units of the scene.
 */
export const groundDetail = (scale: number, strength: number) => ({
  onBeforeCompile: (shader: THREE.WebGLProgramParametersWithUniforms) => patch(shader, scale, strength),
  // every scale and strength needs its own program
  customProgramCacheKey: () => `ground-${scale}-${strength}`,
});

function patch(shader: THREE.WebGLProgramParametersWithUniforms, scale: number, strength: number) {
  shader.vertexShader = shader.vertexShader
    .replace('#include <common>', '#include <common>\nvarying vec3 vGround;')
    .replace('#include <begin_vertex>', '#include <begin_vertex>\nvGround = position;');
  shader.fragmentShader = shader.fragmentShader
    .replace(
      '#include <common>',
      `#include <common>
      varying vec3 vGround;
      float gHash(vec2 p) { p = fract(p * vec2(0.1031, 0.1030)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x); }
      float gNoise(vec2 p) {
        vec2 i = floor(p), f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        return mix(mix(gHash(i), gHash(i + vec2(1.0, 0.0)), f.x), mix(gHash(i + vec2(0.0, 1.0)), gHash(i + vec2(1.0)), f.x), f.y);
      }`
    )
    .replace(
      '#include <color_fragment>',
      `#include <color_fragment>
      vec2 gp = vGround.xz / ${scale.toFixed(2)} + vGround.y * 0.35;
      float gn = gNoise(gp * 1.6) * 0.6 + gNoise(gp * 6.1 + 3.0) * 0.4;
      diffuseColor.rgb *= 1.0 + (gn - 0.5) * ${strength.toFixed(2)};`
    );
}
