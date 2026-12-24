import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  CheckCircle2,
  CornerDownLeft,
  Rocket,
  Terminal,
  Trash2,
  Volume2,
  VolumeX,
  Zap,
} from 'lucide-react';

const ENTER_KEY_PATH =
  'M 28 12 H 172 A 16 16 0 0 1 188 28 V 140 A 16 16 0 0 1 172 156 H 74 A 16 16 0 0 1 58 140 V 106 A 12 12 0 0 0 46 94 H 28 A 16 16 0 0 1 12 78 V 28 A 16 16 0 0 1 28 12 Z';

const ENTER_PLATE_PATH =
  'M 22 4 H 178 A 20 20 0 0 1 198 24 V 150 A 20 20 0 0 1 178 170 H 68 A 20 20 0 0 1 48 150 V 114 A 10 10 0 0 0 38 104 H 22 A 20 20 0 0 1 2 84 V 24 A 20 20 0 0 1 22 4 Z';

const PIPELINE_STEPS = [
  { pct: 0, cmd: 'aguardando comando de deploy...', tag: 'READY' },
  { pct: 20, cmd: 'git commit -m "feat: nova versão"', tag: 'COMMIT' },
  { pct: 40, cmd: 'vite build: bundle otimizado (4.2s)', tag: 'BUILD' },
  { pct: 60, cmd: 'testes & checks: 100% aprovados', tag: 'TESTS' },
  { pct: 80, cmd: 'docker push & aquecendo containers...', tag: 'PUSH' },
  { pct: 100, cmd: 'DEPLOY EM PRODUÇÃO: 200 OK LIVE ✓', tag: 'LIVE' },
];

const MAX_MINI_KEYS = 58;
const PENTATONIC = [329.63, 392.0, 440.0, 523.25, 587.33, 659.25, 783.99];

function getAudioContext(ref) {
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return null;
  if (!ref.current) {
    ref.current = new AudioCtx();
  }
  if (ref.current.state === 'suspended') {
    ref.current.resume();
  }
  return ref.current;
}

function playMechanicalDown(audioCtxRef, stepIndex) {
  try {
    const ctx = getAudioContext(audioCtxRef);
    if (!ctx) return;
    const now = ctx.currentTime;

    const body = ctx.createOscillator();
    const bodyGain = ctx.createGain();
    body.type = 'triangle';
    body.frequency.setValueAtTime(195, now);
    body.frequency.exponentialRampToValueAtTime(54, now + 0.055);
    bodyGain.gain.setValueAtTime(0.2, now);
    bodyGain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
    body.connect(bodyGain);
    bodyGain.connect(ctx.destination);
    body.start(now);
    body.stop(now + 0.065);

    const click = ctx.createOscillator();
    const clickGain = ctx.createGain();
    click.type = 'square';
    click.frequency.setValueAtTime(1400, now);
    click.frequency.exponentialRampToValueAtTime(420, now + 0.018);
    clickGain.gain.setValueAtTime(0.04, now);
    clickGain.gain.exponentialRampToValueAtTime(0.001, now + 0.02);
    click.connect(clickGain);
    clickGain.connect(ctx.destination);
    click.start(now);
    click.stop(now + 0.022);

    const note = ctx.createOscillator();
    const noteGain = ctx.createGain();
    note.type = 'sine';
    const freq = PENTATONIC[stepIndex % PENTATONIC.length];
    note.frequency.setValueAtTime(freq, now + 0.01);
    noteGain.gain.setValueAtTime(0.001, now + 0.01);
    noteGain.gain.linearRampToValueAtTime(0.085, now + 0.025);
    noteGain.gain.exponentialRampToValueAtTime(0.0008, now + 0.2);
    note.connect(noteGain);
    noteGain.connect(ctx.destination);
    note.start(now + 0.01);
    note.stop(now + 0.22);
  } catch {
    // Optional audio
  }
}

function playMechanicalUp(audioCtxRef) {
  try {
    const ctx = getAudioContext(audioCtxRef);
    if (!ctx) return;
    const now = ctx.currentTime;

    const clack = ctx.createOscillator();
    const gain = ctx.createGain();
    clack.type = 'triangle';
    clack.frequency.setValueAtTime(520, now);
    clack.frequency.exponentialRampToValueAtTime(190, now + 0.028);
    gain.gain.setValueAtTime(0.06, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.032);
    clack.connect(gain);
    gain.connect(ctx.destination);
    clack.start(now);
    clack.stop(now + 0.035);
  } catch {
    // Optional audio
  }
}

function playDeployBoom(audioCtxRef) {
  try {
    const ctx = getAudioContext(audioCtxRef);
    if (!ctx) return;
    const now = ctx.currentTime;

    const sub = ctx.createOscillator();
    const subGain = ctx.createGain();
    sub.type = 'triangle';
    sub.frequency.setValueAtTime(165, now);
    sub.frequency.exponentialRampToValueAtTime(34, now + 0.3);
    subGain.gain.setValueAtTime(0.28, now);
    subGain.gain.exponentialRampToValueAtTime(0.001, now + 0.32);
    sub.connect(subGain);
    subGain.connect(ctx.destination);
    sub.start(now);
    sub.stop(now + 0.34);

    [523.25, 659.25, 783.99, 987.77, 1174.66].forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      const t = now + idx * 0.042;
      osc.frequency.setValueAtTime(freq, t);
      gain.gain.setValueAtTime(0.001, t);
      gain.gain.linearRampToValueAtTime(0.09, t + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0008, t + 0.42);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.45);
    });
  } catch {
    // Optional audio
  }
}

// Draws a crisp miniature 3D L-shaped ISO Enter keycap centered at (0, 0)
function drawMiniEnterKey(ctx, body, isLight) {
  const s = body.size;
  const half = s / 2;

  const traceL = (ox, oy) => {
    const x0 = -half + ox;
    const y0 = -half + oy;
    const w = s;
    const h = s * 0.92;
    const wingH = h * 0.54;
    const legX = x0 + w * 0.32;
    const r = Math.max(2, s * 0.14);

    ctx.beginPath();
    ctx.moveTo(x0 + r, y0);
    ctx.lineTo(x0 + w - r, y0);
    ctx.quadraticCurveTo(x0 + w, y0, x0 + w, y0 + r);
    ctx.lineTo(x0 + w, y0 + h - r);
    ctx.quadraticCurveTo(x0 + w, y0 + h, x0 + w - r, y0 + h);
    ctx.lineTo(legX + r, y0 + h);
    ctx.quadraticCurveTo(legX, y0 + h, legX, y0 + h - r);
    ctx.lineTo(legX, y0 + wingH + r * 0.5);
    ctx.quadraticCurveTo(legX, y0 + wingH, legX - r * 0.6, y0 + wingH);
    ctx.lineTo(x0 + r, y0 + wingH);
    ctx.quadraticCurveTo(x0, y0 + wingH, x0, y0 + wingH - r);
    ctx.lineTo(x0, y0 + r);
    ctx.quadraticCurveTo(x0, y0, x0 + r, y0);
    ctx.closePath();
  };

  ctx.save();
  ctx.translate(body.x, body.y);
  ctx.rotate(body.angle);

  // Subtle drop shadow
  traceL(1.5, 4);
  ctx.fillStyle = isLight ? 'rgba(15, 23, 42, 0.16)' : 'rgba(0, 0, 0, 0.42)';
  ctx.fill();

  // 3D Extruded skirt
  traceL(0, 2.8);
  ctx.fillStyle = isLight ? body.skirtLight : body.skirtDark;
  ctx.fill();

  // Sculpted top face
  traceL(0, 0);
  ctx.fillStyle = isLight ? body.topLight : body.topDark;
  ctx.fill();
  ctx.lineWidth = 1.25;
  ctx.strokeStyle = isLight ? body.strokeLight : body.strokeDark;
  ctx.stroke();

  // Mini return symbol "↵" on top right
  ctx.fillStyle = isLight ? body.strokeLight : '#5eead4';
  ctx.font = `700 ${Math.round(s * 0.44)}px "JetBrains Mono", monospace`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('↵', s * 0.14, -s * 0.04);

  ctx.restore();
}

const MINI_KEY_PALETTES = [
  {
    topDark: '#162838',
    skirtDark: '#0b3838',
    strokeDark: '#2dd4bf',
    topLight: '#ffffff',
    skirtLight: '#0f766e',
    strokeLight: '#0d9488',
  },
  {
    topDark: '#132a3d',
    skirtDark: '#0c3b52',
    strokeDark: '#38bdf8',
    topLight: '#f8fafc',
    skirtLight: '#0369a1',
    strokeLight: '#0284c7',
  },
  {
    topDark: '#172e2d',
    skirtDark: '#0c4036',
    strokeDark: '#34d399',
    topLight: '#f0fdfa',
    skirtLight: '#047857',
    strokeLight: '#059669',
  },
];

export default function DeployButton3D({ theme = 'dark' }) {
  const isLight = theme === 'light';
  const stageRef = useRef(null);
  const keyAssemblyRef = useRef(null);
  const canvasRef = useRef(null);
  const audioCtxRef = useRef(null);

  const tiltRef = useRef({ x: 14, y: -12, targetX: 14, targetY: -12 });
  const pointerStageRef = useRef({ x: -999, y: -999, vx: 0, vy: 0, active: false });
  const miniKeysRef = useRef([]);
  const ringsRef = useRef([]);
  const floatTextsRef = useRef([]);
  const arcsRef = useRef([]);

  const chargeRef = useRef(0);
  const isHoldingRef = useRef(false);
  const holdStartRef = useRef(0);
  const lastHoldTickRef = useRef(0);
  const soundOnRef = useRef(true);
  const isLightRef = useRef(isLight);
  const ejectedRef = useRef(false);

  const shakeTimerRef = useRef(null);
  const popTimerRef = useRef(null);
  const bannerTimerRef = useRef(null);

  const [charge, setCharge] = useState(0);
  const [pressed, setPressed] = useState(false);
  const [deployCount, setDeployCount] = useState(0);
  const [miniCount, setMiniCount] = useState(0);
  const [streak, setStreak] = useState(0);
  const [shaking, setShaking] = useState(false);
  const [ejected, setEjected] = useState(false);
  const [banner, setBanner] = useState('');
  const [soundOn, setSoundOn] = useState(true);

  useEffect(() => {
    soundOnRef.current = soundOn;
  }, [soundOn]);

  useEffect(() => {
    isLightRef.current = isLight;
  }, [isLight]);

  const stepIndex = Math.min(5, Math.floor(charge / 20));
  const currentStep = PIPELINE_STEPS[stepIndex];
  const isOverheated = charge >= 60;

  const getCenter = useCallback(() => {
    const stage = stageRef.current;
    if (!stage) return { x: 200, y: 120 };
    const rect = stage.getBoundingClientRect();
    return { x: rect.width / 2, y: rect.height / 2 };
  }, []);

  const spawnElectricArc = useCallback((cx, cy) => {
    const angle = Math.random() * Math.PI * 2;
    const r1 = 44 + Math.random() * 14;
    const r2 = 76 + Math.random() * 26;
    const x1 = cx + Math.cos(angle) * r1;
    const y1 = cy + Math.sin(angle) * r1;
    const midAngle = angle + (Math.random() - 0.5) * 0.45;
    const rm = (r1 + r2) / 2;
    const xm = cx + Math.cos(midAngle) * rm;
    const ym = cy + Math.sin(midAngle) * rm;
    const x2 = cx + Math.cos(angle + (Math.random() - 0.5) * 0.35) * r2;
    const y2 = cy + Math.sin(angle + (Math.random() - 0.5) * 0.35) * r2;
    arcsRef.current.push({ x1, y1, xm, ym, x2, y2, alpha: 0.95 });
  }, []);

  const spawnMiniEnterKeys = useCallback((cx, cy, count, explosive = false) => {
    const list = miniKeysRef.current;

    // Blast impulse on all existing mini-Enter keys already piled in the box!
    if (explosive && list.length > 0) {
      for (let i = 0; i < list.length; i += 1) {
        const k = list[i];
        const dx = k.x - cx;
        const dy = k.y - cy;
        const dist = Math.max(24, Math.hypot(dx, dy));
        const power = Math.min(11, 520 / dist);
        k.vx += (dx / dist) * power + (Math.random() - 0.5) * 3;
        k.vy += (dy / dist) * power - (4.5 + Math.random() * 3.5);
        k.vAngle += (Math.random() - 0.5) * 0.24;
        k.sleeping = false;
        k.sleepFrames = 0;
      }
    }

    for (let i = 0; i < count; i += 1) {
      const angle = explosive
        ? (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.45
        : -Math.PI / 2 + (Math.random() - 0.5) * 1.9;
      const speed = explosive ? 4.2 + Math.random() * 6.4 : 2.8 + Math.random() * 3.4;
      const size = explosive ? 20 + Math.random() * 9 : 18 + Math.random() * 6;
      const palette = MINI_KEY_PALETTES[Math.floor(Math.random() * MINI_KEY_PALETTES.length)];

      list.push({
        x: cx + (Math.random() - 0.5) * 26,
        y: cy + (Math.random() - 0.5) * 18,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - (explosive ? 3.4 : 2.6),
        size,
        r: size * 0.5,
        angle: (Math.random() - 0.5) * 0.8,
        vAngle: (Math.random() - 0.5) * 0.18,
        sleeping: false,
        sleepFrames: 0,
        ...palette,
      });
    }

    // Keep performance silky while preserving a rich overflowing pile
    if (list.length > MAX_MINI_KEYS) {
      list.splice(0, list.length - MAX_MINI_KEYS);
    }
    setMiniCount(list.length);

    ringsRef.current.push({
      x: cx,
      y: cy,
      r: 22,
      maxR: explosive ? 168 : 74,
      alpha: explosive ? 0.95 : 0.52,
      color: isLightRef.current ? '#0d9488' : explosive ? '#2dd4bf' : '#5eead4',
      lineWidth: explosive ? 3.5 : 2,
    });

    if (explosive) {
      ringsRef.current.push({
        x: cx,
        y: cy,
        r: 10,
        maxR: 122,
        alpha: 0.8,
        color: isLightRef.current ? '#0284c7' : '#38bdf8',
        lineWidth: 2,
      });
    }
  }, []);

  const spawnFloatText = useCallback((x, y, text, color, big = false) => {
    floatTextsRef.current.push({
      x,
      y,
      vy: big ? -1.45 : -1.15,
      text,
      color,
      alpha: 1,
      big,
    });
  }, []);

  const triggerDeployExplosion = useCallback(() => {
    isHoldingRef.current = false;
    setPressed(false);

    const { x, y } = getCenter();
    spawnMiniEnterKeys(x, y, 14, true);
    for (let i = 0; i < 6; i += 1) {
      spawnElectricArc(x, y);
    }
    spawnFloatText(
      x,
      y - 34,
      'DEPLOY EM PRODUÇÃO ✓',
      isLightRef.current ? '#0f766e' : '#5eead4',
      true,
    );

    if (soundOnRef.current) {
      playDeployBoom(audioCtxRef);
    }

    setDeployCount((c) => {
      const next = c + 1;
      const msg =
        next >= 5
          ? `DEPLOY #${next}: CHUVA DE ENTERS EM OVERCLOCK!`
          : next >= 3
            ? `DEPLOY #${next}: ZERO DOWNTIME!`
            : `DEPLOY #${next}: ONLINE EM PRODUÇÃO ✓`;
      setBanner(msg);
      return next;
    });

    setShaking(true);
    ejectedRef.current = true;
    setEjected(true);
    chargeRef.current = 100;
    setCharge(100);

    clearTimeout(shakeTimerRef.current);
    shakeTimerRef.current = setTimeout(() => setShaking(false), 360);

    clearTimeout(popTimerRef.current);
    popTimerRef.current = setTimeout(() => {
      ejectedRef.current = false;
      setEjected(false);
      chargeRef.current = 0;
      setCharge(0);
    }, 520);

    clearTimeout(bannerTimerRef.current);
    bannerTimerRef.current = setTimeout(() => setBanner(''), 2300);
  }, [getCenter, spawnElectricArc, spawnFloatText, spawnMiniEnterKeys]);

  const advanceCharge = useCallback(
    (amount = 20, spawnCount = 2) => {
      if (ejectedRef.current) return;
      const { x, y } = getCenter();
      const next = Math.min(100, chargeRef.current + amount);
      chargeRef.current = next;
      setCharge(next);
      setStreak((s) => s + 1);

      if (next >= 100) {
        triggerDeployExplosion();
        return;
      }

      const idx = Math.min(4, Math.floor(next / 20));
      if (soundOnRef.current) {
        playMechanicalDown(audioCtxRef, idx);
      }
      if (spawnCount > 0) {
        spawnMiniEnterKeys(x, y - 10, spawnCount, false);
      }
      if (next >= 60) {
        spawnElectricArc(x, y);
        spawnElectricArc(x, y);
      }
      const tag = PIPELINE_STEPS[idx]?.tag || 'THOCK';
      spawnFloatText(
        x + (Math.random() - 0.5) * 56,
        y - 36,
        `${tag}! ${Math.round(next)}%`,
        next >= 80
          ? isLightRef.current
            ? '#b45309'
            : '#fde047'
          : isLightRef.current
            ? '#0f766e'
            : '#5eead4',
        false,
      );
    },
    [getCenter, spawnElectricArc, spawnFloatText, spawnMiniEnterKeys, triggerDeployExplosion],
  );

  const handleClearPile = () => {
    miniKeysRef.current = [];
    setMiniCount(0);
  };

  // Main 60fps simulation: hold-to-explode + rigid-body physics between mini Enter keys + FX
  useEffect(() => {
    let rafId;
    let frame = 0;

    const resizeCanvas = () => {
      const canvas = canvasRef.current;
      const stage = stageRef.current;
      if (!canvas || !stage) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const { width, height } = stage.getBoundingClientRect();
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      const ctx = canvas.getContext('2d');
      if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    const tick = (timestamp) => {
      frame += 1;

      // Reliable hold-to-supercharge & explode driven directly inside rAF!
      if (isHoldingRef.current && !ejectedRef.current) {
        if (timestamp - holdStartRef.current >= 160 && timestamp - lastHoldTickRef.current >= 115) {
          lastHoldTickRef.current = timestamp;
          advanceCharge(10, 1);
        }
      }

      // Smooth 3D tilt + vibration at high charge / holding
      tiltRef.current.x += (tiltRef.current.targetX - tiltRef.current.x) * 0.12;
      tiltRef.current.y += (tiltRef.current.targetY - tiltRef.current.y) * 0.12;

      if (keyAssemblyRef.current) {
        const vibIntensity = isHoldingRef.current
          ? 2.2 + (chargeRef.current / 100) * 2.5
          : chargeRef.current >= 60
            ? 1.8
            : 0;
        const jitterX = vibIntensity ? (Math.random() - 0.5) * vibIntensity : 0;
        const jitterY = vibIntensity ? (Math.random() - 0.5) * vibIntensity : 0;
        keyAssemblyRef.current.style.transform = `perspective(700px) rotateX(${(tiltRef.current.x + jitterX).toFixed(2)}deg) rotateY(${(tiltRef.current.y + jitterY).toFixed(2)}deg)`;
      }

      if ((chargeRef.current >= 60 || isHoldingRef.current) && frame % 10 === 0) {
        const { x, y } = getCenter();
        spawnElectricArc(x, y);
      }

      const canvas = canvasRef.current;
      if (canvas) {
        const ctx = canvas.getContext('2d');
        const { width, height } = canvas.getBoundingClientRect();
        if (ctx && width > 0 && height > 0) {
          ctx.clearRect(0, 0, width, height);

          // 1. Update rigid-body physics for accumulated mini Enter keys (with realistic sleep/settle)
          const keys = miniKeysRef.current;
          const gravity = 0.36;
          const baseRestitution = 0.34;
          const ptr = pointerStageRef.current;
          const ptrSpeed = Math.hypot(ptr.vx, ptr.vy);

          for (let i = 0; i < keys.length; i += 1) {
            const k = keys[i];

            // Only wake & push resting keys when the cursor is actually moving through them
            if (ptr.active && ptrSpeed > 0.9) {
              const pdx = k.x - ptr.x;
              const pdy = k.y - ptr.y;
              const pdist = Math.hypot(pdx, pdy);
              const pushR = k.r + 22;
              if (pdist > 0.1 && pdist < pushR) {
                k.sleeping = false;
                k.sleepFrames = 0;
                const f = (1 - pdist / pushR) * Math.min(2.2, 0.8 + ptrSpeed * 0.14);
                k.vx += (pdx / pdist) * f + ptr.vx * 0.14;
                k.vy += (pdy / pdist) * f + ptr.vy * 0.14 - 0.35;
                k.vAngle += (pdx > 0 ? 1 : -1) * 0.035;
              }
            }

            if (k.sleeping) continue;

            k.vy += gravity;
            k.vx *= 0.985;
            k.vy *= 0.992;
            k.x += k.vx;
            k.y += k.vy;
            k.angle += k.vAngle;
            k.vAngle *= 0.88;
            if (Math.abs(k.vAngle) < 0.012) k.vAngle = 0;
          }

          // 2. Multi-pass collision solver (key-to-key + box walls) with resting contact damping
          const iterations = 4;
          for (let iter = 0; iter < iterations; iter += 1) {
            for (let i = 0; i < keys.length; i += 1) {
              const a = keys[i];
              for (let j = i + 1; j < keys.length; j += 1) {
                const b = keys[j];
                if (a.sleeping && b.sleeping) continue;

                const dx = b.x - a.x;
                const dy = b.y - a.y;
                const minDist = (a.r + b.r) * 0.96;
                const distSq = dx * dx + dy * dy;

                if (distSq < minDist * minDist) {
                  const dist = Math.sqrt(distSq) || 0.001;
                  const nx = dx / dist;
                  const ny = dy / dist;
                  const overlap = minDist - dist;

                  // Wake sleeping partner only on meaningful impact
                  const rvxPre = b.vx - a.vx;
                  const rvyPre = b.vy - a.vy;
                  const relSpeed = Math.hypot(rvxPre, rvyPre);
                  if (relSpeed > 1.35) {
                    if (a.sleeping) {
                      a.sleeping = false;
                      a.sleepFrames = 0;
                    }
                    if (b.sleeping) {
                      b.sleeping = false;
                      b.sleepFrames = 0;
                    }
                  }

                  // Calm positional separation with small slop to eliminate pile jitter
                  if (overlap > 0.35) {
                    const correction = (overlap - 0.35) * 0.45;
                    if (a.sleeping) {
                      b.x += nx * correction * 2;
                      b.y += ny * correction * 2;
                    } else if (b.sleeping) {
                      a.x -= nx * correction * 2;
                      a.y -= ny * correction * 2;
                    } else {
                      a.x -= nx * correction;
                      a.y -= ny * correction;
                      b.x += nx * correction;
                      b.y += ny * correction;
                    }
                  }

                  const rvx = b.vx - a.vx;
                  const rvy = b.vy - a.vy;
                  const velAlongNormal = rvx * nx + rvy * ny;

                  if (velAlongNormal < 0) {
                    // Zero restitution for slow resting contacts so stacked keys settle cleanly
                    const e = Math.abs(velAlongNormal) > 1.7 ? baseRestitution : 0;
                    const invMassA = a.sleeping ? 0 : 1;
                    const invMassB = b.sleeping ? 0 : 1;
                    const invSum = invMassA + invMassB;
                    if (invSum > 0) {
                      const jImpulse = (-(1 + e) * velAlongNormal) / invSum;
                      const ix = jImpulse * nx;
                      const iy = jImpulse * ny;
                      a.vx -= ix * invMassA;
                      a.vy -= iy * invMassA;
                      b.vx += ix * invMassB;
                      b.vy += iy * invMassB;

                      // Friction & spin only on noticeable sliding
                      const tx = -ny;
                      const ty = nx;
                      const velAlongTangent = rvx * tx + rvy * ty;
                      const friction = (velAlongTangent * 0.28) / invSum;
                      a.vx += tx * friction * invMassA;
                      a.vy += ty * friction * invMassA;
                      b.vx -= tx * friction * invMassB;
                      b.vy -= ty * friction * invMassB;

                      if (Math.abs(velAlongTangent) > 1.2) {
                        const spinKick = velAlongTangent * 0.008;
                        a.vAngle += spinKick * invMassA;
                        b.vAngle -= spinKick * invMassB;
                      } else {
                        a.vAngle *= 0.7;
                        b.vAngle *= 0.7;
                      }
                    }
                  }
                }
              }
            }

            // Box wall & floor boundaries
            for (let i = 0; i < keys.length; i += 1) {
              const k = keys[i];
              if (k.sleeping) continue;
              const pad = k.r + 3;
              if (k.x < pad) {
                k.x = pad;
                k.vx = Math.abs(k.vx) > 1.4 ? Math.abs(k.vx) * baseRestitution : 0;
                k.vAngle *= 0.65;
              } else if (k.x > width - pad) {
                k.x = width - pad;
                k.vx = Math.abs(k.vx) > 1.4 ? -Math.abs(k.vx) * baseRestitution : 0;
                k.vAngle *= 0.65;
              }

              if (k.y < pad) {
                k.y = pad;
                k.vy = Math.abs(k.vy) * baseRestitution;
              } else if (k.y > height - pad) {
                k.y = height - pad;
                if (Math.abs(k.vy) > 1.8) {
                  k.vy = -Math.abs(k.vy) * baseRestitution;
                } else {
                  k.vy = 0;
                }
                k.vx *= 0.78;
                k.vAngle *= 0.6;
                if (Math.abs(k.vx) < 0.08) k.vx = 0;
                if (Math.abs(k.vAngle) < 0.012) k.vAngle = 0;
              }
            }
          }

          // Put settled mini keys cleanly to sleep so the pile stops completely still
          for (let i = 0; i < keys.length; i += 1) {
            const k = keys[i];
            if (k.sleeping) continue;
            const speed = Math.hypot(k.vx, k.vy);
            if (speed < 0.42 && Math.abs(k.vAngle) < 0.018 && k.y > height * 0.25) {
              k.sleepFrames += 1;
              if (k.sleepFrames >= 14) {
                k.vx = 0;
                k.vy = 0;
                k.vAngle = 0;
                k.sleeping = true;
              }
            } else {
              k.sleepFrames = 0;
            }
          }

          // Decay pointer velocity
          ptr.vx *= 0.6;
          ptr.vy *= 0.6;

          // 3. Draw shockwaves
          for (let i = ringsRef.current.length - 1; i >= 0; i -= 1) {
            const r = ringsRef.current[i];
            r.r += (r.maxR - r.r) * 0.14;
            r.alpha -= 0.032;
            if (r.alpha <= 0.01) {
              ringsRef.current.splice(i, 1);
              continue;
            }
            ctx.save();
            ctx.beginPath();
            ctx.arc(r.x, r.y, r.r, 0, Math.PI * 2);
            ctx.strokeStyle = r.color;
            ctx.globalAlpha = r.alpha;
            ctx.lineWidth = r.lineWidth;
            ctx.stroke();
            ctx.restore();
          }

          // 4. Draw electric arcs
          for (let i = arcsRef.current.length - 1; i >= 0; i -= 1) {
            const a = arcsRef.current[i];
            a.alpha -= 0.08;
            if (a.alpha <= 0.01) {
              arcsRef.current.splice(i, 1);
              continue;
            }
            ctx.save();
            ctx.beginPath();
            ctx.moveTo(a.x1, a.y1);
            ctx.lineTo(a.xm, a.ym);
            ctx.lineTo(a.x2, a.y2);
            ctx.strokeStyle = isLightRef.current ? '#0d9488' : '#5eead4';
            ctx.globalAlpha = a.alpha;
            ctx.lineWidth = 1.8;
            ctx.stroke();
            ctx.restore();
          }

          // 5. Draw all accumulated mini 3D Enter keys
          for (let i = 0; i < keys.length; i += 1) {
            drawMiniEnterKey(ctx, keys[i], isLightRef.current);
          }

          // 6. Draw floating labels
          for (let i = floatTextsRef.current.length - 1; i >= 0; i -= 1) {
            const ft = floatTextsRef.current[i];
            ft.y += ft.vy;
            ft.alpha -= ft.big ? 0.016 : 0.026;
            if (ft.alpha <= 0.01) {
              floatTextsRef.current.splice(i, 1);
              continue;
            }
            ctx.save();
            ctx.globalAlpha = ft.alpha;
            ctx.font = ft.big
              ? '800 13px "Plus Jakarta Sans", sans-serif'
              : '700 11px "JetBrains Mono", monospace';
            ctx.textAlign = 'center';
            ctx.fillStyle = ft.color;
            ctx.fillText(ft.text, ft.x, ft.y);
            ctx.restore();
          }
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resizeCanvas);
      clearTimeout(shakeTimerRef.current);
      clearTimeout(popTimerRef.current);
      clearTimeout(bannerTimerRef.current);
    };
  }, [advanceCharge, getCenter, spawnElectricArc]);

  const handleStageMove = (e) => {
    const stage = stageRef.current;
    if (!stage) return;
    const rect = stage.getBoundingClientRect();
    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;
    const prev = pointerStageRef.current;
    pointerStageRef.current = {
      x: px,
      y: py,
      vx: prev.active ? px - prev.x : 0,
      vy: prev.active ? py - prev.y : 0,
      active: true,
    };

    const nx = px / rect.width - 0.5;
    const ny = py / rect.height - 0.5;
    tiltRef.current.targetY = nx * 28;
    tiltRef.current.targetX = 14 - ny * 24;
  };

  const handleStageLeave = () => {
    pointerStageRef.current.active = false;
    tiltRef.current.targetX = 14;
    tiltRef.current.targetY = -12;
  };

  const handleKeyPressDown = (e) => {
    e.preventDefault();
    if (ejectedRef.current) return;
    e.currentTarget.setPointerCapture?.(e.pointerId);
    setPressed(true);
    isHoldingRef.current = true;
    const now = performance.now();
    holdStartRef.current = now;
    lastHoldTickRef.current = now;
    advanceCharge(20, 2);
  };

  const handleKeyPressUp = (e) => {
    if (e?.pointerId != null && e.currentTarget?.hasPointerCapture?.(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    if (!isHoldingRef.current && !pressed) return;
    setPressed(false);
    isHoldingRef.current = false;
    if (soundOnRef.current && !ejectedRef.current) {
      playMechanicalUp(audioCtxRef);
    }
  };

  const handleKeyDownKeyboard = (e) => {
    if (e.key === 'Enter' && !e.repeat) {
      e.preventDefault();
      if (ejectedRef.current) return;
      setPressed(true);
      isHoldingRef.current = true;
      const now = performance.now();
      holdStartRef.current = now;
      lastHoldTickRef.current = now;
      advanceCharge(20, 2);
    }
  };

  const handleKeyUpKeyboard = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleKeyPressUp();
    }
  };

  // Allow pressing/holding the real Enter key on the keyboard directly while viewing the Hero
  useEffect(() => {
    const isOtherInteractiveTarget = (target) => {
      if (!target || target === document.body || target === document.documentElement) return false;
      if (target.classList?.contains('enter-keycap-3d')) return false;
      return Boolean(target.closest?.('a, button, input, textarea, select, [role="tab"]'));
    };

    const onWindowKeyDown = (e) => {
      if (e.key !== 'Enter' || e.repeat || isOtherInteractiveTarget(e.target)) return;
      if (e.target?.classList?.contains('enter-keycap-3d')) return;
      e.preventDefault();
      if (ejectedRef.current) return;
      setPressed(true);
      isHoldingRef.current = true;
      const now = performance.now();
      holdStartRef.current = now;
      lastHoldTickRef.current = now;
      advanceCharge(20, 2);
    };

    const onWindowKeyUp = (e) => {
      if (e.key !== 'Enter') return;
      if (e.target?.classList?.contains('enter-keycap-3d')) return;
      if (!isHoldingRef.current) return;
      e.preventDefault();
      setPressed(false);
      isHoldingRef.current = false;
      if (soundOnRef.current && !ejectedRef.current) {
        playMechanicalUp(audioCtxRef);
      }
    };

    window.addEventListener('keydown', onWindowKeyDown);
    window.addEventListener('keyup', onWindowKeyUp);
    return () => {
      window.removeEventListener('keydown', onWindowKeyDown);
      window.removeEventListener('keyup', onWindowKeyUp);
    };
  }, [advanceCharge]);

  return (
    <div className={`deploy-lab${shaking ? ' shaking' : ''}${isOverheated ? ' overheated' : ''}`}>
      <div className="deploy-topbar">
        <span className="deploy-hint">
          <Zap size={13} aria-hidden="true" />
          Clique, segure ou aperte Enter
        </span>

        <div className="deploy-topbar-right">
          <span className="deploy-counter">DEPLOYS: {deployCount}</span>
          {miniCount > 0 && (
            <button
              type="button"
              className="deploy-sound-btn"
              onClick={handleClearPile}
              aria-label={`Limpar ${miniCount} mini teclas da caixa`}
              title={`Limpar pilha (${miniCount})`}
            >
              <Trash2 size={13} />
            </button>
          )}
          <button
            type="button"
            className="deploy-sound-btn"
            onClick={() => setSoundOn((prev) => !prev)}
            aria-label={soundOn ? 'Silenciar efeitos sonoros' : 'Ativar efeitos sonoros'}
            title={soundOn ? 'Som ativado' : 'Som silenciado'}
          >
            {soundOn ? <Volume2 size={14} /> : <VolumeX size={14} />}
          </button>
        </div>
      </div>

      <div
        ref={stageRef}
        className="deploy-stage"
        onPointerMove={handleStageMove}
        onPointerLeave={handleStageLeave}
      >
        <canvas ref={canvasRef} className="deploy-canvas" aria-hidden="true" />

        {banner && (
          <div className="deploy-banner" role="status" aria-live="polite">
            <CheckCircle2 size={14} aria-hidden="true" />
            <span>{banner}</span>
          </div>
        )}

        <div ref={keyAssemblyRef} className="enter-assembly">
          <svg viewBox="0 0 200 184" className="enter-plate-svg" aria-hidden="true">
            <defs>
              <linearGradient id="enterPlateGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor={isLight ? '#e2e8f0' : '#1b2638'} />
                <stop offset="100%" stopColor={isLight ? '#cbd5e1' : '#090e16'} />
              </linearGradient>
              <filter id="enterGlowBlur" x="-30%" y="-30%" width="160%" height="160%">
                <feGaussianBlur stdDeviation="10" />
              </filter>
            </defs>
            <path
              d={ENTER_PLATE_PATH}
              transform="translate(0, 10)"
              fill={isLight ? '#0d9488' : '#14b8a6'}
              fillOpacity={(isLight ? 0.14 : 0.22) + (charge / 100) * 0.36}
              filter="url(#enterGlowBlur)"
            />
            <path
              d={ENTER_PLATE_PATH}
              transform="translate(0, 10)"
              fill="url(#enterPlateGrad)"
              stroke={isLight ? 'rgba(15, 23, 42, 0.16)' : 'rgba(148, 163, 184, 0.25)'}
              strokeWidth="1.5"
            />
            <path
              d={ENTER_KEY_PATH}
              transform="translate(0, 14)"
              fill={isLight ? '#94a3b8' : '#04070c'}
              stroke={isLight ? 'rgba(13, 148, 136, 0.35)' : 'rgba(45, 212, 191, 0.26)'}
              strokeWidth="1.2"
            />
          </svg>

          <button
            type="button"
            className={`enter-keycap-3d${pressed ? ' pressed' : ''}${ejected ? ' ejected' : ''}`}
            onPointerDown={handleKeyPressDown}
            onPointerUp={handleKeyPressUp}
            onPointerCancel={handleKeyPressUp}
            onKeyDown={handleKeyDownKeyboard}
            onKeyUp={handleKeyUpKeyboard}
            aria-label="Tecla Enter 3D mecânica de Deploy: clique ou segure para explodir em mini teclas Enter"
          >
            <svg viewBox="0 0 200 176" className="enter-key-svg" aria-hidden="true">
              <defs>
                <linearGradient id="enterSkirtGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor={isLight ? '#0d9488' : '#0f4444'} />
                  <stop offset="55%" stopColor={isLight ? '#0f766e' : '#082026'} />
                  <stop offset="100%" stopColor={isLight ? '#115e59' : '#040d12'} />
                </linearGradient>
                <linearGradient id="enterTopGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor={isLight ? '#ffffff' : '#1e3345'} />
                  <stop offset="55%" stopColor={isLight ? '#f8fafc' : '#111d2a'} />
                  <stop offset="100%" stopColor={isLight ? '#e2e8f0' : '#0b131e'} />
                </linearGradient>
                <linearGradient id="enterInnerRim" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#ffffff" stopOpacity={isLight ? '0.9' : '0.28'} />
                  <stop offset="45%" stopColor="#2dd4bf" stopOpacity="0.1" />
                  <stop offset="100%" stopColor={isLight ? '#0d9488' : '#14b8a6'} stopOpacity="0.28" />
                </linearGradient>
              </defs>

              <path
                d={ENTER_KEY_PATH}
                transform={`translate(0, ${pressed ? 4 : 13})`}
                fill="url(#enterSkirtGrad)"
                stroke={isLight ? 'rgba(13, 148, 136, 0.65)' : 'rgba(45, 212, 191, 0.5)'}
                strokeWidth="1.5"
              />

              <path
                d={ENTER_KEY_PATH}
                fill="url(#enterTopGrad)"
                stroke={
                  charge >= 60
                    ? isLight
                      ? '#0d9488'
                      : '#5eead4'
                    : isLight
                      ? 'rgba(13, 148, 136, 0.55)'
                      : 'rgba(45, 212, 191, 0.62)'
                }
                strokeWidth="1.7"
              />

              <path
                d={ENTER_KEY_PATH}
                transform="translate(10, 8) scale(0.9)"
                fill="none"
                stroke="url(#enterInnerRim)"
                strokeWidth="1.2"
              />
            </svg>

            <span className="enter-top-bar">
              <span className="enter-top-meta">
                <span className="keycap-badge">{currentStep.tag}</span>
                <span className={`keycap-led${charge > 0 ? ' active' : ''}`} aria-hidden="true" />
              </span>
              <span className="enter-main-label">
                <Rocket size={18} className="keycap-rocket" aria-hidden="true" />
                <span>DEPLOY</span>
              </span>
            </span>

            <span className="enter-bottom-leg">
              <CornerDownLeft size={16} className="enter-return-icon" aria-hidden="true" />
              <span className="enter-sub-label">ENTER · {charge}%</span>
            </span>
          </button>
        </div>
      </div>

      <div className="deploy-pipeline">
        <div className="deploy-progress-track" aria-label={`Progresso do deploy: ${charge}%`}>
          <div className="deploy-progress-fill" style={{ width: `${charge}%` }} />
        </div>

        <div className="deploy-terminal-row">
          <div className="deploy-terminal-line">
            <Terminal size={13} aria-hidden="true" />
            <span>{currentStep.cmd}</span>
          </div>

          <button
            type="button"
            className="deploy-turbo-btn"
            onClick={triggerDeployExplosion}
            title="Disparar explosão de mini teclas Enter"
          >
            <Zap size={12} />
            Turbo{streak > 0 ? ` · ${streak}x` : ''}
          </button>
        </div>
      </div>
    </div>
  );
}
