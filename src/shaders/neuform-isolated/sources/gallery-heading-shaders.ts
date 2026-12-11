export const galleryHeadingVertex = /* glsl */ `
  varying vec2 vUv;

  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`

export const galleryHeadingFragment = /* glsl */ `
  precision highp float;

  uniform vec3 uColor;
  uniform float uTime;
  uniform float uSeed;
  uniform float uFacing;

  varying vec2 vUv;

  float hash(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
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
    float amplitude = 0.5;

    for (int i = 0; i < 5; i++) {
      value += amplitude * noise(p);
      p *= 2.02;
      amplitude *= 0.5;
    }

    return value;
  }

  float sdRoundBox(vec2 p, vec2 b, float r) {
    vec2 d = abs(p) - b + vec2(r);
    return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0) - r;
  }

  void main() {
    vec2 p = vUv - 0.5;
    float d = sdRoundBox(p, vec2(0.5), 0.11);
    float alpha = 1.0 - smoothstep(-0.004, 0.006, d);

    if (alpha <= 0.001) discard;

    float field = fbm(vUv * 5.0 + vec2(uSeed * 13.1, uTime * 0.08 + uSeed));
    float grain = noise(vUv * 28.0 + uSeed * 7.0);
    float shade = 0.58 + field * 0.55 + grain * 0.09;
    shade *= mix(0.38, 1.0, uFacing);

    gl_FragColor = vec4(uColor * shade, alpha);
  }
`
