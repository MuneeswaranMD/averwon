import React, { useEffect, useRef } from 'react';

/*
 * A small 3D scene drawn on a 2D canvas (no 3D library, no model file):
 * a faceted crystal core, three orbit rings, and cubes and sparks circling it.
 * Motion blur comes from drawing each moving object at several recent moments.
 */

const PHI = (1 + Math.sqrt(5)) / 2;
const ICO_POINTS = [
  [-1, PHI, 0], [1, PHI, 0], [-1, -PHI, 0], [1, -PHI, 0],
  [0, -1, PHI], [0, 1, PHI], [0, -1, -PHI], [0, 1, -PHI],
  [PHI, 0, -1], [PHI, 0, 1], [-PHI, 0, -1], [-PHI, 0, 1],
].map((p) => p.map((v) => v / Math.hypot(1, PHI)));
const ICO_FACES = [
  [0, 11, 5], [0, 5, 1], [0, 1, 7], [0, 7, 10], [0, 10, 11],
  [1, 5, 9], [5, 11, 4], [11, 10, 2], [10, 7, 6], [7, 1, 8],
  [3, 9, 4], [3, 4, 2], [3, 2, 6], [3, 6, 8], [3, 8, 9],
  [4, 9, 5], [2, 4, 11], [6, 2, 10], [8, 6, 7], [9, 8, 1],
];
const CUBE_POINTS = [-1, 1].flatMap((x) => [-1, 1].flatMap((y) => [-1, 1].map((z) => [x, y, z])));
const CUBE_FACES = [[0, 1, 3, 2], [4, 6, 7, 5], [0, 4, 5, 1], [2, 3, 7, 6], [0, 2, 6, 4], [1, 5, 7, 3]];

const rotX = ([x, y, z], a) => [x, y * Math.cos(a) - z * Math.sin(a), y * Math.sin(a) + z * Math.cos(a)];
const rotY = ([x, y, z], a) => [x * Math.cos(a) + z * Math.sin(a), y, -x * Math.sin(a) + z * Math.cos(a)];
const rotZ = ([x, y, z], a) => [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a), z];

const RINGS = [
  { radius: 1.75, tiltX: 1.15, tiltZ: 0.25, speed: 0.9 },
  { radius: 2.1, tiltX: 1.35, tiltZ: -0.55, speed: -0.65 },
  { radius: 2.45, tiltX: 0.85, tiltZ: 0.9, speed: 0.45 },
];

const onRing = (ring, angle) =>
  rotZ(rotX([Math.cos(angle) * ring.radius, 0, Math.sin(angle) * ring.radius], ring.tiltX - Math.PI / 2 + 0.35), ring.tiltZ);

export default function Hero3D({ className = '' }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const pointer = { x: 0, y: 0, sx: 0, sy: 0 };
    let size = { w: 0, h: 0 };
    let frame = 0;
    let visible = true;

    // Camera: tilt follows the pointer, then simple perspective.
    const project = (point) => {
      const [x, y, z] = rotX(rotY(point, pointer.sx * 0.5), pointer.sy * 0.35);
      const depth = 6 / (6 - z);
      const scale = Math.min(size.w, size.h) / 5.6;
      return [size.w / 2 + x * scale * depth, size.h / 2 - y * scale * depth, z, depth];
    };

    const shade = (corners, alpha, edge) => {
      // Lambert lighting from the face normal.
      const [a, b, c] = corners;
      const u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]];
      const v = [c[0] - a[0], c[1] - a[1], c[2] - a[2]];
      const n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
      const length = Math.hypot(...n) || 1;
      const light = Math.abs((n[0] * -0.45 + n[1] * 0.65 + n[2] * 0.6) / length);
      const points = corners.map(project);
      ctx.beginPath();
      points.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
      ctx.closePath();
      ctx.fillStyle = `rgba(${Math.round(light * 70)}, ${Math.round(45 + light * 165)}, ${Math.round(95 + light * 160)}, ${alpha})`;
      ctx.fill();
      ctx.strokeStyle = `rgba(150, 230, 255, ${edge})`;
      ctx.lineWidth = 1;
      ctx.stroke();
    };

    const drawMesh = (points, faces, alpha, edge) => {
      faces
        .map((face) => face.map((i) => points[i]))
        .sort((p, q) => p.reduce((s, v) => s + v[2], 0) - q.reduce((s, v) => s + v[2], 0))
        .forEach((corners) => shade(corners, alpha, edge));
    };

    const draw = (t) => {
      ctx.clearRect(0, 0, size.w, size.h);
      pointer.sx += (pointer.x - pointer.sx) * 0.05;
      pointer.sy += (pointer.y - pointer.sy) * 0.05;

      const glow = ctx.createRadialGradient(size.w / 2, size.h / 2, 0, size.w / 2, size.h / 2, Math.min(size.w, size.h) / 2);
      glow.addColorStop(0, 'rgba(0, 194, 255, 0.35)');
      glow.addColorStop(1, 'rgba(0, 194, 255, 0)');
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, size.w, size.h);

      // Rings and the sparks travelling on them, split so the core sits between.
      const behind = [];
      const inFront = [];
      RINGS.forEach((ring, r) => {
        for (let i = 0; i < 96; i += 1) {
          const from = project(onRing(ring, (i / 96) * Math.PI * 2));
          const to = project(onRing(ring, ((i + 1) / 96) * Math.PI * 2));
          (from[2] < 0 ? behind : inFront).push(() => {
            ctx.strokeStyle = `rgba(120, 190, 255, ${from[2] < 0 ? 0.14 : 0.36})`;
            ctx.lineWidth = 1.2;
            ctx.beginPath();
            ctx.moveTo(from[0], from[1]);
            ctx.lineTo(to[0], to[1]);
            ctx.stroke();
          });
        }

        // Two sparks per ring, each with a long blurred streak.
        [0, Math.PI].forEach((offset) => {
          const head = t * ring.speed * 1.6 + offset + r;
          for (let k = 22; k >= 0; k -= 1) {
            const [x, y, z, depth] = project(onRing(ring, head - Math.sign(ring.speed) * k * 0.035));
            const fade = 1 - k / 23;
            (z < 0 ? behind : inFront).push(() => {
              ctx.fillStyle = `rgba(0, 194, 255, ${fade * fade * 0.9})`;
              ctx.beginPath();
              ctx.arc(x, y, (1 + fade * 3.6) * depth, 0, Math.PI * 2);
              ctx.fill();
            });
          }
        });

        // One cube per ring, with ghost copies trailing it.
        const cubeAt = t * ring.speed * 0.8 + r * 2.1;
        const centre = onRing(ring, cubeAt);
        (centre[2] < 0 ? behind : inFront).push(() => {
          for (let k = 6; k >= 0; k -= 1) {
            const place = onRing(ring, cubeAt - Math.sign(ring.speed) * k * 0.075);
            const spin = t * 1.5 - k * 0.07 + r;
            const points = CUBE_POINTS.map((p) => rotX(rotY(p.map((v) => v * 0.17), spin), spin * 0.7)
              .map((v, i) => v + place[i]));
            drawMesh(points, CUBE_FACES, k ? 0.16 * (1 - k / 7) : 0.95, k ? 0 : 0.8);
          }
        });
      });

      behind.forEach((paint) => paint());

      // Core: a few faint earlier poses soften its edges as it turns.
      for (let k = 3; k >= 0; k -= 1) {
        const s = t - k * 0.09;
        const pulse = 1.12 + Math.sin(s * 1.4) * 0.03;
        const points = ICO_POINTS.map((p) => rotZ(rotX(rotY(p.map((v) => v * pulse), s * 0.55), s * 0.32), 0.2));
        drawMesh(points, ICO_FACES, k ? 0.07 : 0.88, k ? 0.08 : 0.55);
      }

      inFront.forEach((paint) => paint());
    };

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      size = { w: canvas.clientWidth, h: canvas.clientHeight };
      canvas.width = size.w * ratio;
      canvas.height = size.h * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      draw(1.2);
    };

    const loop = (now) => {
      if (visible) draw(now / 1000);
      frame = requestAnimationFrame(loop);
    };

    const move = (event) => {
      pointer.x = (event.clientX / window.innerWidth) * 2 - 1;
      pointer.y = (event.clientY / window.innerHeight) * 2 - 1;
    };

    const sizeWatcher = new ResizeObserver(resize);
    sizeWatcher.observe(canvas);
    const viewWatcher = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; });
    viewWatcher.observe(canvas);

    if (!still) {
      window.addEventListener('pointermove', move, { passive: true });
      frame = requestAnimationFrame(loop);
    }

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('pointermove', move);
      sizeWatcher.disconnect();
      viewWatcher.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className={className}
      role="img"
      aria-label="Animated 3D model of a blue crystal core with orbiting cubes"
    />
  );
}
