/**
 * Interactive 3D city for the homepage hero.
 * Vehicles drive along the streets and send data packets to a central antenna,
 * a nod to the City of Lausanne fleet-data work. Drag to rotate; click a vehicle to send a burst.
 * Loaded only after the page is displayed (see HeroCity.astro).
 */
import {
  AmbientLight,
  BoxGeometry,
  BufferAttribute,
  BufferGeometry,
  CylinderGeometry,
  DirectionalLight,
  EdgesGeometry,
  Group,
  HemisphereLight,
  Line,
  LineBasicMaterial,
  LineSegments,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  OrthographicCamera,
  PCFShadowMap,
  PlaneGeometry,
  Raycaster,
  RingGeometry,
  Scene,
  SphereGeometry,
  Timer,
  Vector2,
  Vector3,
  WebGLRenderer,
  DoubleSide,
} from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

const C = {
  navy: 0x102c4d,
  blueDark: 0x184a83,
  blue: 0x2764ae,
  muted: 0x9ebfe0,
  light: 0xdceaf8,
  off: 0xf5f8fc,
  white: 0xffffff,
};

const N = 7; // blocks per side
const PITCH = 2.6; // block + road
const BLOCK = 2.0;
const road = (k: number) => (k - N / 2) * PITCH; // road centre lines, k = 0..N
const blockCentre = (i: number) => (road(i) + road(i + 1)) / 2;

/** Small deterministic random generator, so the city looks the same on every visit. */
function rng(seed: number) {
  return () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };
}

export interface CityOptions {
  reducedMotion: boolean;
  coarsePointer: boolean;
  hint: string;
}

export function mountCity(container: HTMLElement, opts: CityOptions) {
  const rand = rng(7);
  const renderer = new WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFShadowMap;
  renderer.domElement.className = 'city-canvas';
  container.append(renderer.domElement);

  const scene = new Scene();

  /* ---------- camera: orthographic, architectural look ---------- */
  const camera = new OrthographicCamera(-10, 10, 10, -10, 0.1, 200);
  camera.position.set(27, 19, 27);
  camera.lookAt(0, 0, 0);

  /* ---------- light ---------- */
  scene.add(new HemisphereLight(C.white, C.light, 1.5));
  scene.add(new AmbientLight(C.white, 0.35));
  const sun = new DirectionalLight(C.white, 1.9);
  sun.position.set(-10, 22, 8);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  Object.assign(sun.shadow.camera, { left: -14, right: 14, top: 14, bottom: -14, near: 1, far: 60 });
  sun.shadow.bias = -0.0015;
  scene.add(sun);

  /* ---------- ground ---------- */
  const size = N * PITCH + 0.6;
  const edgeMat = new LineBasicMaterial({ color: C.navy, transparent: true, opacity: 0.55 });
  const outline = (mesh: Mesh) => {
    const lines = new LineSegments(new EdgesGeometry(mesh.geometry), edgeMat);
    mesh.add(lines);
  };

  const base = new Mesh(new BoxGeometry(size, 0.5, size), new MeshStandardMaterial({ color: C.off, roughness: 1 }));
  base.position.y = -0.25;
  base.receiveShadow = true;
  outline(base);
  scene.add(base);

  // dashed centre lines on the roads
  const dashMat = new MeshBasicMaterial({ color: C.muted });
  const dashGeo = new PlaneGeometry(0.06, 0.35);
  for (let k = 0; k <= N; k++) {
    for (let s = -size / 2 + 0.5; s < size / 2 - 0.3; s += 0.8) {
      const a = new Mesh(dashGeo, dashMat);
      a.rotation.x = -Math.PI / 2;
      a.position.set(road(k), 0.005, s);
      const b = a.clone();
      b.rotation.z = Math.PI / 2;
      b.position.set(s, 0.005, road(k));
      scene.add(a, b);
    }
  }

  /* ---------- blocks and buildings ---------- */
  const padMat = new MeshStandardMaterial({ color: C.light, roughness: 1 });
  const padGeo = new BoxGeometry(BLOCK, 0.12, BLOCK);
  const mats = {
    white: new MeshStandardMaterial({ color: C.white, roughness: 0.9 }),
    light: new MeshStandardMaterial({ color: 0xeaf2fb, roughness: 0.9 }),
    muted: new MeshStandardMaterial({ color: C.muted, roughness: 0.85 }),
    navy: new MeshStandardMaterial({ color: C.blueDark, roughness: 0.7 }),
  };
  const centre = Math.floor(N / 2);

  for (let i = 0; i < N; i++) {
    for (let j = 0; j < N; j++) {
      const cx = blockCentre(i);
      const cz = blockCentre(j);
      const pad = new Mesh(padGeo, padMat);
      pad.position.set(cx, 0.06, cz);
      pad.receiveShadow = true;
      scene.add(pad);
      if (i === centre && j === centre) continue; // antenna block

      // a park now and then
      if (rand() < 0.12) {
        for (let t = 0; t < 3; t++) {
          const tree = new Mesh(new SphereGeometry(0.22 + rand() * 0.12, 10, 8), mats.muted);
          tree.position.set(cx + (rand() - 0.5) * 1.2, 0.4, cz + (rand() - 0.5) * 1.2);
          tree.castShadow = true;
          scene.add(tree);
        }
        continue;
      }

      // split the block into 1, 2 or 4 lots
      const split = rand() < 0.35 ? 1 : rand() < 0.6 ? 2 : 4;
      const lots: [number, number, number, number][] =
        split === 1
          ? [[cx, cz, 1.5, 1.5]]
          : split === 2
            ? [
                [cx - 0.45, cz, 0.75, 1.6],
                [cx + 0.45, cz, 0.75, 1.6],
              ]
            : [
                [cx - 0.45, cz - 0.45, 0.75, 0.75],
                [cx + 0.45, cz - 0.45, 0.75, 0.75],
                [cx - 0.45, cz + 0.45, 0.75, 0.75],
                [cx + 0.45, cz + 0.45, 0.75, 0.75],
              ];
      // buildings are taller near the centre
      const d = Math.hypot(i - centre, j - centre);
      for (const [x, z, w, dp] of lots) {
        const h = 0.35 + rand() * (d < 2 ? 3.2 : d < 3.5 ? 2 : 1.1);
        const r = rand();
        const mat = r < 0.1 ? mats.navy : r < 0.25 ? mats.muted : r < 0.55 ? mats.light : mats.white;
        const b = new Mesh(new BoxGeometry(w, h, dp), mat);
        b.position.set(x, 0.12 + h / 2, z);
        b.castShadow = true;
        b.receiveShadow = true;
        outline(b);
        scene.add(b);
      }
    }
  }

  /* ---------- antenna (the data server) ---------- */
  const antenna = new Group();
  const hall = new Mesh(new BoxGeometry(1.4, 0.9, 1.4), new MeshStandardMaterial({ color: C.navy, roughness: 0.6 }));
  hall.position.y = 0.57;
  hall.castShadow = true;
  outline(hall);
  const mast = new Mesh(new CylinderGeometry(0.08, 0.16, 6.2, 8), new MeshStandardMaterial({ color: C.navy }));
  mast.position.y = 4.1;
  mast.castShadow = true;
  const tip = new Mesh(new SphereGeometry(0.3, 16, 12), new MeshStandardMaterial({ color: C.blue, emissive: C.blue, emissiveIntensity: 0.5 }));
  tip.position.y = 7.25;
  antenna.add(hall, mast, tip);
  scene.add(antenna);
  const antennaTop = new Vector3(0, 7.25, 0);

  // pulse rings around the antenna tip
  const rings = Array.from({ length: 5 }, () => {
    const ring = new Mesh(
      new RingGeometry(0.3, 0.36, 48),
      new MeshBasicMaterial({ color: C.blue, transparent: true, opacity: 0, side: DoubleSide, depthWrite: false }),
    );
    ring.rotation.x = -Math.PI / 2;
    ring.position.copy(antennaTop);
    ring.visible = false;
    scene.add(ring);
    return { ring, t: 1 };
  });
  const pulse = () => {
    const free = rings.find((r) => r.t >= 1) ?? rings[0];
    free.t = 0;
    free.ring.visible = true;
  };

  /* ---------- vehicles on loops ---------- */
  type Loop = [number, number, number, number]; // road indices x0, x1, z0, z1
  const loops: Loop[] = [
    [0, 3, 0, 2],
    [4, 7, 1, 4],
    [1, 5, 5, 7],
    [2, 6, 2, 6],
    [0, 2, 3, 7],
    [5, 7, 5, 7],
    [3, 7, 0, 1],
    [1, 4, 2, 5],
  ];
  const vehicleGeo = new BoxGeometry(0.62, 0.34, 0.34);
  const cabGeo = new BoxGeometry(0.2, 0.3, 0.32);
  const vehicleMat = new MeshStandardMaterial({ color: C.blue, roughness: 0.5 });
  const hoverMat = new MeshStandardMaterial({ color: C.navy, roughness: 0.5, emissive: C.blue, emissiveIntensity: 0.25 });
  const cabMat = new MeshStandardMaterial({ color: C.white, roughness: 0.6 });

  const vehicles = loops.map((loop, i) => {
    const [x0, x1, z0, z1] = loop.map(road);
    const pts = [new Vector3(x0, 0, z0), new Vector3(x1, 0, z0), new Vector3(x1, 0, z1), new Vector3(x0, 0, z1)];
    const lengths = pts.map((p, n) => p.distanceTo(pts[(n + 1) % 4]));
    const total = lengths.reduce((a, b) => a + b, 0);
    const group = new Group();
    const body = new Mesh(vehicleGeo, vehicleMat);
    body.position.y = 0.3;
    body.castShadow = true;
    const cab = new Mesh(cabGeo, cabMat);
    cab.position.set(0.36, 0.29, 0);
    // invisible, larger hit box for easier clicking
    const hit = new Mesh(new BoxGeometry(1.1, 0.9, 0.9), new MeshBasicMaterial({ visible: false }));
    hit.position.y = 0.35;
    group.add(body, cab, hit);
    scene.add(group);
    const v = {
      group,
      body,
      hit,
      pts,
      lengths,
      total,
      s: (i * 0.37 % 1) * total,
      speed: 1.1 + (i % 3) * 0.25,
      next: 1 + rand() * 4,
      burst: 0,
      burstTimer: 0,
    };
    hit.userData.vehicle = v;
    return v;
  });
  type Vehicle = (typeof vehicles)[number];

  const scratchDir = new Vector3();
  const scratchSide = new Vector3();
  function place(v: Vehicle) {
    let s = ((v.s % v.total) + v.total) % v.total;
    for (let n = 0; n < 4; n++) {
      if (s <= v.lengths[n]) {
        const a = v.pts[n];
        const b = v.pts[(n + 1) % 4];
        const t = s / v.lengths[n];
        v.group.position.set(a.x + (b.x - a.x) * t, 0, a.z + (b.z - a.z) * t);
        // drive on the right-hand side of the road
        const dir = scratchDir.subVectors(b, a).normalize();
        v.group.position.addScaledVector(scratchSide.set(-dir.z, 0, dir.x), -0.2);
        v.group.rotation.y = Math.atan2(-dir.z, dir.x);
        return;
      }
      s -= v.lengths[n];
    }
  }

  /* ---------- data packets with their trails ---------- */
  const SEG = 28;
  const packetGeo = new BoxGeometry(0.22, 0.22, 0.22);
  const packets = Array.from({ length: 36 }, () => {
    const mesh = new Mesh(packetGeo, new MeshStandardMaterial({ color: C.blue, emissive: C.blue, emissiveIntensity: 0.6 }));
    mesh.visible = false;
    const geo = new BufferGeometry();
    geo.setAttribute('position', new BufferAttribute(new Float32Array((SEG + 1) * 3), 3));
    const trail = new Line(geo, new LineBasicMaterial({ color: C.blue, transparent: true, opacity: 0 }));
    trail.visible = false;
    scene.add(mesh, trail);
    return { mesh, trail, t: 1, dur: 1.6, from: new Vector3(), ctrl: new Vector3() };
  });

  const bezier = (p: (typeof packets)[number], t: number, out: Vector3) => {
    const u = 1 - t;
    out.set(
      u * u * p.from.x + 2 * u * t * p.ctrl.x + t * t * antennaTop.x,
      u * u * p.from.y + 2 * u * t * p.ctrl.y + t * t * antennaTop.y,
      u * u * p.from.z + 2 * u * t * p.ctrl.z + t * t * antennaTop.z,
    );
    return out;
  };

  function emit(v: Vehicle) {
    const p = packets.find((q) => q.t >= 1);
    if (!p) return;
    p.t = 0;
    p.dur = 1.3 + rand() * 0.6;
    p.from.copy(v.group.position).setY(0.6);
    p.ctrl.copy(p.from).lerp(antennaTop, 0.5).setY(antennaTop.y + 2.5);
    const pos = p.trail.geometry.getAttribute('position') as BufferAttribute;
    const tmp = new Vector3();
    for (let n = 0; n <= SEG; n++) {
      bezier(p, n / SEG, tmp);
      pos.setXYZ(n, tmp.x, tmp.y, tmp.z);
    }
    pos.needsUpdate = true;
    p.trail.geometry.setDrawRange(0, 0);
    p.mesh.visible = p.trail.visible = true;
  }

  /* ---------- controls and interaction ---------- */
  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableZoom = false;
  controls.enablePan = false;
  controls.enableDamping = true;
  controls.dampingFactor = 0.08;
  controls.minPolarAngle = 0.55;
  controls.maxPolarAngle = 1.25;
  controls.rotateSpeed = 0.6;
  controls.autoRotate = !opts.reducedMotion;
  controls.autoRotateSpeed = 0.55;
  // On touch screens, keep vertical scrolling: rotation is automatic, taps still work.
  controls.enableRotate = !opts.coarsePointer;
  let idleTimer = 0;
  controls.addEventListener('start', () => {
    controls.autoRotate = false;
    window.clearTimeout(idleTimer);
  });
  controls.addEventListener('end', () => {
    idleTimer = window.setTimeout(() => (controls.autoRotate = !opts.reducedMotion), 3500);
  });

  const raycaster = new Raycaster();
  const pointer = new Vector2();
  const hits = vehicles.map((v) => v.hit);
  let hovered: Vehicle | null = null;
  const label = document.createElement('span');
  label.className = 'city-tip';
  label.textContent = opts.hint;
  label.hidden = true;
  container.append(label);

  function pick(event: PointerEvent): Vehicle | null {
    const rect = renderer.domElement.getBoundingClientRect();
    pointer.set(((event.clientX - rect.left) / rect.width) * 2 - 1, -((event.clientY - rect.top) / rect.height) * 2 + 1);
    raycaster.setFromCamera(pointer, camera);
    const hit = raycaster.intersectObjects(hits, false)[0];
    return hit ? (hit.object.userData.vehicle as Vehicle) : null;
  }
  function setHover(v: Vehicle | null, event?: PointerEvent) {
    if (hovered && hovered !== v) hovered.body.material = vehicleMat;
    hovered = v;
    renderer.domElement.style.cursor = v ? 'pointer' : 'grab';
    if (v) v.body.material = hoverMat;
    label.hidden = !v;
    if (v && event) {
      const rect = container.getBoundingClientRect();
      label.style.transform = `translate(${event.clientX - rect.left + 14}px, ${event.clientY - rect.top - 30}px)`;
    }
    requestRender();
  }
  let downAt = { x: 0, y: 0 };
  renderer.domElement.addEventListener('pointermove', (e) => {
    if (e.pointerType === 'mouse') setHover(pick(e), e);
  });
  renderer.domElement.addEventListener('pointerleave', () => setHover(null));
  renderer.domElement.addEventListener('pointerdown', (e) => (downAt = { x: e.clientX, y: e.clientY }));
  renderer.domElement.addEventListener('pointerup', (e) => {
    if (Math.hypot(e.clientX - downAt.x, e.clientY - downAt.y) > 6) return; // it was a drag
    const v = pick(e);
    if (!v) return;
    v.burst = 5;
    v.burstTimer = 0;
    requestRender();
  });

  /* ---------- sizing ---------- */
  function resize() {
    const w = container.clientWidth;
    const h = container.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    const aspect = w / h;
    const span = 13.2; // half the visible width of the city, in world units
    const halfH = Math.max(span / aspect, span * 0.7);
    camera.left = -halfH * aspect;
    camera.right = halfH * aspect;
    camera.top = halfH + 1.6;
    camera.bottom = -halfH + 1.6;
    camera.updateProjectionMatrix();
    requestRender();
  }
  const ro = new ResizeObserver(resize);
  ro.observe(container);

  /* ---------- loop ---------- */
  const timer = new Timer();
  let running = false;
  let frame = 0;
  let renderQueued = false;
  const tmp = new Vector3();

  function step(dt: number) {
    const moving = !opts.reducedMotion;
    for (const v of vehicles) {
      if (moving) v.s += v.speed * dt;
      place(v);
      if (moving) {
        v.next -= dt;
        if (v.next <= 0) {
          emit(v);
          v.next = 2.5 + rand() * 3.5;
        }
      }
      if (v.burst > 0) {
        v.burstTimer -= dt;
        if (v.burstTimer <= 0) {
          emit(v);
          v.burst--;
          v.burstTimer = 0.14;
        }
      }
    }
    let active = false;
    for (const p of packets) {
      if (p.t >= 1) continue;
      active = true;
      p.t = Math.min(1, p.t + dt / p.dur);
      const e = p.t < 0.5 ? 2 * p.t * p.t : 1 - Math.pow(-2 * p.t + 2, 2) / 2;
      bezier(p, e, tmp);
      p.mesh.position.copy(tmp);
      p.mesh.rotation.set(e * 6, e * 4, 0);
      p.trail.geometry.setDrawRange(0, Math.max(2, Math.round(e * (SEG + 1))));
      (p.trail.material as LineBasicMaterial).opacity = 0.55 * (1 - Math.max(0, (p.t - 0.75) / 0.25));
      if (p.t >= 1) {
        p.mesh.visible = p.trail.visible = false;
        pulse();
      }
    }
    for (const r of rings) {
      if (r.t >= 1) continue;
      active = true;
      r.t = Math.min(1, r.t + dt / 1.1);
      r.ring.scale.setScalar(1 + r.t * 5);
      (r.ring.material as MeshBasicMaterial).opacity = 0.6 * (1 - r.t);
      if (r.t >= 1) r.ring.visible = false;
    }
    return active;
  }

  let inLoop = false;
  function loop(time: number) {
    frame = 0;
    inLoop = true;
    timer.update(time);
    const dt = Math.min(timer.getDelta(), 0.05);
    const busy = step(dt);
    const damping = controls.update(dt);
    renderer.render(scene, camera);
    renderQueued = false;
    inLoop = false;
    const keepGoing = !opts.reducedMotion || busy || damping || vehicles.some((v) => v.burst > 0);
    if (running && keepGoing) frame = requestAnimationFrame(loop);
  }
  function requestRender() {
    // One frame at a time: ignore requests made while a frame is being drawn or is already scheduled.
    if (!running || inLoop || frame || renderQueued) return;
    renderQueued = true;
    frame = requestAnimationFrame(loop);
  }
  controls.addEventListener('change', requestRender);

  function start() {
    if (running) return;
    running = true;
    timer.reset();
    frame = requestAnimationFrame(loop);
  }
  function stop() {
    running = false;
    cancelAnimationFrame(frame);
    frame = 0;
  }

  // Only animate while visible on screen and while the tab is open.
  const io = new IntersectionObserver(([entry]) => (entry.isIntersecting && !document.hidden ? start() : stop()));
  io.observe(container);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stop();
    else if (container.getBoundingClientRect().bottom > 0) start();
  });

  resize();
  vehicles.forEach(place);
  renderer.render(scene, camera);
  return { renderer };
}
