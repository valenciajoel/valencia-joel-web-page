/**
 * Tela de lino en 3D detrás del hero (Three.js).
 * Una trama de hilos índigo muy tenue que ondula despacio y responde al mouse.
 * Solo en compu con mouse, sin movimiento reducido, y se pausa cuando el hero no se ve.
 */
import { Mesh, PerspectiveCamera, PlaneGeometry, Scene, ShaderMaterial, Vector2, WebGLRenderer } from 'three';

const vertex = /* glsl */ `
  uniform float uTime;
  uniform vec2 uMouse;
  uniform float uPress;
  varying vec2 vUv;
  varying vec3 vPos;
  void main() {
    vUv = uv;
    vec3 p = position;
    float t = uTime;
    // Ondas lentas, como una tela apoyada que respira.
    p.z += 0.09 * sin(uv.x * 5.0 + t * 0.35) * cos(uv.y * 3.5 + t * 0.25);
    p.z += 0.04 * sin(uv.x * 11.0 - uv.y * 7.0 + t * 0.5);
    // El mouse empuja la tela con una onda suave.
    float d = distance(uv, uMouse);
    p.z += uPress * 0.12 * exp(-d * 7.0) * sin(d * 26.0 - t * 2.2);
    vPos = p;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  }
`;

const fragment = /* glsl */ `
  precision highp float;
  uniform vec3 uInk;
  uniform vec2 uWeave;
  varying vec2 vUv;
  varying vec3 vPos;
  void main() {
    // Normal a partir de la superficie deformada: da luz y sombra a los pliegues.
    vec3 n = normalize(cross(dFdx(vPos), dFdy(vPos)));
    float light = clamp(dot(n, normalize(vec3(-0.4, 0.6, 1.0))), 0.0, 1.0);
    // Trama tafetán: hilos de urdimbre y trama que se cruzan.
    vec2 g = vUv * uWeave;
    float warp = smoothstep(0.30, 0.0, abs(fract(g.x) - 0.5) - 0.18);
    float weft = smoothstep(0.30, 0.0, abs(fract(g.y) - 0.5) - 0.18);
    float over = step(0.5, fract((floor(g.x) + floor(g.y)) * 0.5));
    float thread = mix(warp * 0.6 + weft, warp + weft * 0.6, over);
    float alpha = 0.035 + thread * 0.035 + (1.0 - light) * 0.18;
    gl_FragColor = vec4(uInk, alpha);
  }
`;

export function initCloth(host: HTMLElement) {
  const renderer = new WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
  renderer.setClearColor(0x000000, 0);
  const canvas = renderer.domElement;
  canvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;opacity:0;transition:opacity 1.2s cubic-bezier(.16,1,.3,1)';
  host.appendChild(canvas);

  const scene = new Scene();
  const camera = new PerspectiveCamera(30, 1, 0.1, 10);
  camera.position.set(0, -0.35, 3.2);
  camera.lookAt(0, 0, 0);

  const uniforms = {
    uTime: { value: 0 },
    uMouse: { value: new Vector2(0.75, 0.5) },
    uPress: { value: 0 },
    uInk: { value: [30 / 255, 42 / 255, 69 / 255] },
    uWeave: { value: new Vector2(300, 190) },
  };
  const material = new ShaderMaterial({ vertexShader: vertex, fragmentShader: fragment, uniforms, transparent: true, depthWrite: false });
  const mesh = new Mesh(new PlaneGeometry(6, 3.8, 180, 110), material);
  mesh.rotation.x = -0.22;
  scene.add(mesh);

  const resize = () => {
    const { width, height } = host.getBoundingClientRect();
    if (!width || !height) return;
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    // Que la tela siempre cubra el ancho.
    const scale = Math.max(1, camera.aspect / (6 / 3.8));
    mesh.scale.set(scale, scale, 1);
    camera.updateProjectionMatrix();
  };
  resize();
  new ResizeObserver(resize).observe(host);

  // El mouse se sigue con un poco de inercia.
  const target = new Vector2(0.75, 0.5);
  let press = 0;
  host.parentElement?.addEventListener('pointermove', (e) => {
    const r = host.getBoundingClientRect();
    target.set((e.clientX - r.left) / r.width, 1 - (e.clientY - r.top) / r.height);
    press = 1;
  });
  host.parentElement?.addEventListener('pointerleave', () => (press = 0));

  let visible = true;
  let raf = 0;
  let last = performance.now();
  const frame = (now: number) => {
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    uniforms.uTime.value += dt;
    uniforms.uMouse.value.lerp(target, 1 - Math.pow(0.02, dt));
    uniforms.uPress.value += (press - uniforms.uPress.value) * (1 - Math.pow(0.1, dt));
    renderer.render(scene, camera);
    raf = visible && !document.hidden ? requestAnimationFrame(frame) : 0;
  };
  const play = () => {
    if (raf || !visible || document.hidden) return;
    last = performance.now();
    raf = requestAnimationFrame(frame);
  };
  new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    play();
  }).observe(host);
  document.addEventListener('visibilitychange', play);

  renderer.render(scene, camera);
  requestAnimationFrame(() => (canvas.style.opacity = '1'));
  play();
}
