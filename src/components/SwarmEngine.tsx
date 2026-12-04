import { useEffect, useLayoutEffect, useRef, useState } from 'react';

interface SwarmEngineProps {
  runKey: number;
}

interface TextSegment {
  node: Text;
  full: string;
}

interface GatherCursor {
  angle: number;
  radius: number;
  speed: number;
  color: string;
  size: number;
}

interface BoxJob {
  id: number;
  el: HTMLElement;
  startTime: number;
  swoopMs: number;
  dragMs: number;
  holdMs: number;
  exitMs: number;
  entryX: number;
  entryY: number;
  exitDx: number;
  exitDy: number;
  color: string;
  revealed: boolean;
  showGuides: boolean;
}

interface TypeJob {
  id: number;
  el: HTMLElement;
  segments: TextSegment[];
  totalChars: number;
  startTime: number;
  durationMs: number;
  exitMs: number;
  color: string;
  done: boolean;
  lastLen: number;
}

interface AmbientCursor {
  startX: number;
  startY: number;
  targetX: number;
  targetY: number;
  exitX: number;
  exitY: number;
  startTime: number;
  arriveMs: number;
  holdMs: number;
  exitMs: number;
  color: string;
}

interface FlockArrow {
  x: number;
  y: number;
  vx: number;
  vy: number;
  angle: number;
  orbitR: number;
  orbitFreq: number;
  phase: number;
  color: string;
  scale: number;
  alpha: number;
  trail: Array<{ x: number; y: number }>;
}

const CURSOR_PALETTE = [
  '#FFFFFF',
  '#FFFFFF',
  '#3B82F6',
  '#22D3EE',
  '#E5192B',
  '#F59E0B',
  '#10B981',
  '#A855F7',
];

function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3);
}

function easeOutExpo(t: number): number {
  return t >= 1 ? 1 : 1 - Math.pow(2, -10 * t);
}

function easeInOutQuad(t: number): number {
  return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
}

function drawSwarmDart(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  headingAngle: number,
  color: string,
  alpha: number,
  scale = 1,
) {
  if (alpha <= 0.01) return;
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(headingAngle);
  if (scale !== 1) ctx.scale(scale, scale);
  ctx.globalAlpha = alpha;

  ctx.shadowColor = 'rgba(0, 0, 0, 0.55)';
  ctx.shadowBlur = 4;
  ctx.shadowOffsetY = 1.5;

  ctx.beginPath();
  ctx.moveTo(8, 0);
  ctx.lineTo(-7, 5.8);
  ctx.lineTo(-3.8, 0);
  ctx.lineTo(-7, -5.8);
  ctx.closePath();

  ctx.fillStyle = color;
  ctx.fill();

  ctx.shadowColor = 'transparent';
  ctx.lineWidth = 1.1;
  ctx.strokeStyle = '#060608';
  ctx.stroke();

  ctx.restore();
}

function drawPointerCursor(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  color: string,
  alpha: number,
  scale = 1,
) {
  if (alpha <= 0.01) return;
  ctx.save();
  ctx.translate(x, y);
  if (scale !== 1) ctx.scale(scale, scale);
  ctx.globalAlpha = alpha;

  ctx.shadowColor = 'rgba(0, 0, 0, 0.6)';
  ctx.shadowBlur = 4;
  ctx.shadowOffsetY = 1.5;

  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(0, 14.5);
  ctx.lineTo(3.8, 11);
  ctx.lineTo(7, 17);
  ctx.lineTo(9.3, 15.8);
  ctx.lineTo(6.1, 9.8);
  ctx.lineTo(11.2, 9.5);
  ctx.closePath();

  ctx.fillStyle = color;
  ctx.fill();

  ctx.shadowColor = 'transparent';
  ctx.lineWidth = 1.2;
  ctx.strokeStyle = '#060608';
  ctx.stroke();

  ctx.restore();
}

function drawCrosshair(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  color: string,
  alpha: number,
) {
  if (alpha <= 0.01) return;
  ctx.save();
  ctx.translate(x, y);
  ctx.globalAlpha = alpha;
  ctx.strokeStyle = color;
  ctx.lineWidth = 1.5;

  ctx.beginPath();
  ctx.moveTo(-7, 0);
  ctx.lineTo(7, 0);
  ctx.moveTo(0, -7);
  ctx.lineTo(0, 7);
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(0, 0, 2.2, 0, Math.PI * 2);
  ctx.fillStyle = '#FFFFFF';
  ctx.fill();
  ctx.restore();
}

function drawDimensionTag(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  alpha: number,
) {
  if (alpha <= 0.01) return;
  const label = `${Math.max(1, Math.round(w))}×${Math.max(1, Math.round(h))}`;
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.font = '600 10px "JetBrains Mono", ui-monospace, monospace';
  const metrics = ctx.measureText(label);
  const padX = 5;
  const boxW = metrics.width + padX * 2;
  const boxH = 16;

  ctx.fillStyle = '#3B82F6';
  ctx.beginPath();
  ctx.roundRect(x, y, boxW, boxH, 3);
  ctx.fill();

  ctx.fillStyle = '#FFFFFF';
  ctx.textBaseline = 'middle';
  ctx.fillText(label, x + padX, y + boxH / 2 + 0.5);
  ctx.restore();
}

function collectTextSegments(el: HTMLElement): TextSegment[] {
  const segments: TextSegment[] = [];
  const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  let current = walker.nextNode();
  while (current) {
    const textNode = current as Text;
    const val = textNode.nodeValue ?? '';
    if (val.length > 0) {
      segments.push({ node: textNode, full: val });
    }
    current = walker.nextNode();
  }
  return segments;
}

function applyTypedLength(
  segments: TextSegment[],
  charCount: number,
): { activeNode: Text | null; activeOffset: number } {
  let remaining = charCount;
  let activeNode: Text | null = null;
  let activeOffset = 0;

  for (const seg of segments) {
    if (!seg.node.isConnected) continue;
    if (remaining <= 0) {
      seg.node.nodeValue = '';
    } else if (remaining >= seg.full.length) {
      seg.node.nodeValue = seg.full;
      remaining -= seg.full.length;
      activeNode = seg.node;
      activeOffset = seg.full.length;
    } else {
      seg.node.nodeValue = seg.full.slice(0, remaining);
      activeNode = seg.node;
      activeOffset = remaining;
      remaining = 0;
    }
  }

  return { activeNode, activeOffset };
}

function restoreSegments(segments: TextSegment[]) {
  for (const seg of segments) {
    if (seg.node.isConnected) {
      seg.node.nodeValue = seg.full;
    }
  }
}

export function SwarmEngine({ runKey }: SwarmEngineProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const rafRef = useRef<number>(0);
  const segmentMapRef = useRef<WeakMap<HTMLElement, TextSegment[]>>(new WeakMap());
  const boxJobsRef = useRef<BoxJob[]>([]);
  const typeJobsRef = useRef<TypeJob[]>([]);
  const ambientRef = useRef<AmbientCursor[]>([]);
  const flockRef = useRef<FlockArrow[]>([]);
  const flockSpawnedRef = useRef(false);
  const mouseRef = useRef<{ x: number; y: number; moved: boolean }>({
    x: 0,
    y: 0,
    moved: false,
  });
  const gatherUntilRef = useRef<number>(0);
  const gatherCursorsRef = useRef<GatherCursor[]>([]);
  const idCounterRef = useRef(0);
  const finishAllRef = useRef<() => void>(() => {});
  const [isBuilding, setIsBuilding] = useState(false);

  const prepareTypeElement = (el: HTMLElement) => {
    const existing = segmentMapRef.current.get(el);
    const validExisting =
      existing && existing.length > 0 && existing.every((s) => s.node.isConnected);
    if (!validExisting) {
      segmentMapRef.current.set(el, collectTextSegments(el));
    } else {
      restoreSegments(existing);
    }
    delete el.dataset.swarmTyped;
  };

  // Capture text node segments & reset element states before first paint
  useLayoutEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const boxes = Array.from(
      document.querySelectorAll<HTMLElement>('[data-swarm-box]'),
    );
    const types = Array.from(
      document.querySelectorAll<HTMLElement>('[data-swarm-type]'),
    );

    types.forEach(prepareTypeElement);

    if (prefersReducedMotion) {
      boxes.forEach((el) => {
        el.style.opacity = '1';
        el.classList.remove('swarm-wireframe-flash');
        delete el.dataset.swarmBoxed;
      });
      types.forEach((el) => {
        const segs = segmentMapRef.current.get(el);
        if (segs) restoreSegments(segs);
        el.style.minHeight = '';
        el.style.opacity = '1';
        el.classList.remove('swarm-typing-active');
      });
      flockRef.current = [];
      flockSpawnedRef.current = false;
      setIsBuilding(false);
      return;
    }

    boxes.forEach((el) => {
      el.classList.remove('swarm-wireframe-flash');
      el.style.transition = 'none';
      el.style.opacity = '0';
      delete el.dataset.swarmBoxed;
    });

    types.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.height > 0) {
        el.style.minHeight = `${Math.ceil(rect.height)}px`;
      }
      const segs = segmentMapRef.current.get(el);
      if (segs) {
        applyTypedLength(segs, 0);
      }
      el.classList.remove('swarm-typing-active');
    });

    flockRef.current = [];
    flockSpawnedRef.current = false;
  }, [runKey]);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    mouseRef.current = {
      x: window.innerWidth * 0.72,
      y: window.innerHeight * 0.55,
      moved: false,
    };

    const resizeCanvas = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = window.innerWidth;
      const h = window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current.x = e.clientX;
      mouseRef.current.y = e.clientY;
      mouseRef.current.moved = true;
    };
    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    const initNow = performance.now();
    gatherUntilRef.current = initNow + 920;
    gatherCursorsRef.current = Array.from({ length: 24 }, (_, i) => ({
      angle: (i / 24) * Math.PI * 2,
      radius: 28 + (i % 4) * 26,
      speed: (i % 2 === 0 ? 1 : -1) * (3.4 + (i % 5) * 0.7),
      color: CURSOR_PALETTE[i % CURSOR_PALETTE.length],
      size: 0.92 + (i % 3) * 0.12,
    }));

    const spawnFlock = () => {
      if (flockSpawnedRef.current) return;
      flockSpawnedRef.current = true;
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const targetX = mouseRef.current.moved ? mouseRef.current.x : vw * 0.76;
      const targetY = mouseRef.current.moved ? mouseRef.current.y : vh * 0.52;

      flockRef.current = Array.from({ length: 28 }, (_, i) => {
        const angle = (i / 28) * Math.PI * 2;
        const dist = 160 + (i % 4) * 85;
        return {
          x: Math.max(10, Math.min(vw - 10, targetX + Math.cos(angle) * dist)),
          y: Math.max(10, Math.min(vh - 10, targetY + Math.sin(angle) * dist)),
          vx: Math.cos(angle + Math.PI * 0.5) * 2.4,
          vy: Math.sin(angle + Math.PI * 0.5) * 2.4,
          angle: angle + Math.PI * 0.5,
          orbitR: 28 + (i % 6) * 14,
          orbitFreq: (i % 2 === 0 ? 1 : -1) * (1.2 + (i % 5) * 0.35),
          phase: angle,
          color: CURSOR_PALETTE[i % CURSOR_PALETTE.length],
          scale: 0.82 + (i % 3) * 0.1,
          alpha: 0,
          trail: [],
        };
      });
      setIsBuilding(false);
    };

    const revealElementImmediately = (boxEl: HTMLElement) => {
      boxEl.dataset.swarmBoxed = String(runKey);
      boxEl.style.transition = 'none';
      boxEl.style.opacity = '1';
      boxEl.classList.remove('swarm-wireframe-flash');

      boxEl.querySelectorAll<HTMLElement>('[data-swarm-type]').forEach((tEl) => {
        const segs = segmentMapRef.current.get(tEl);
        if (segs) restoreSegments(segs);
        tEl.style.minHeight = '';
        tEl.classList.remove('swarm-typing-active');
        tEl.dataset.swarmTyped = String(runKey);
      });
      if (boxEl.hasAttribute('data-swarm-type')) {
        const segs = segmentMapRef.current.get(boxEl);
        if (segs) restoreSegments(segs);
        boxEl.style.minHeight = '';
        boxEl.classList.remove('swarm-typing-active');
        boxEl.dataset.swarmTyped = String(runKey);
      }
    };

    const finishAll = () => {
      document.querySelectorAll<HTMLElement>('[data-swarm-box]').forEach((el) => {
        revealElementImmediately(el);
      });
      boxJobsRef.current = [];
      typeJobsRef.current = [];
      ambientRef.current = [];
      flockRef.current = [];
      flockSpawnedRef.current = true;
      gatherUntilRef.current = 0;
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = 0;
      }
      setIsBuilding(false);
    };

    finishAllRef.current = finishAll;

    const startLoop = () => {
      if (rafRef.current) return;

      const tick = (now: number) => {
        const w = window.innerWidth;
        const h = window.innerHeight;
        ctx.clearRect(0, 0, w, h);

        let hasBuildWork = false;

        // 0. Draw opening Swarm Gather vortex around center K
        if (now < gatherUntilRef.current) {
          hasBuildWork = true;
          const totalGather = 920;
          const remaining = gatherUntilRef.current - now;
          const progress = 1 - remaining / totalGather;
          const cx = w * 0.5;
          const cy = Math.min(h * 0.38, 300);

          const nodeAlpha = progress < 0.75 ? 1 : (1 - progress) / 0.25;
          ctx.save();
          ctx.globalAlpha = nodeAlpha;
          ctx.fillStyle = '#E5192B';
          ctx.beginPath();
          ctx.roundRect(cx - 16, cy - 16, 32, 32, 6);
          ctx.fill();
          ctx.fillStyle = '#FFFFFF';
          ctx.font = '700 14px "JetBrains Mono", monospace';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText('K', cx, cy + 1);
          ctx.restore();

          for (const gc of gatherCursorsRef.current) {
            const explode = progress > 0.65 ? easeOutCubic((progress - 0.65) / 0.35) : 0;
            const curRadius =
              progress < 0.3
                ? gc.radius * (2.2 - easeOutCubic(progress / 0.3) * 1.2)
                : gc.radius * (1 + explode * 6.5);
            const curAngle = gc.angle + progress * gc.speed;
            const gx = cx + Math.cos(curAngle) * curRadius;
            const gy = cy + Math.sin(curAngle) * curRadius;
            const tangentAngle = curAngle + (gc.speed >= 0 ? Math.PI * 0.5 : -Math.PI * 0.5);
            const alpha = progress > 0.78 ? 1 - (progress - 0.78) / 0.22 : 1;
            drawSwarmDart(ctx, gx, gy, tangentAngle, gc.color, alpha, gc.size);
          }
        }

        // 1. Process Crosshair Box Construction Jobs
        const nextBoxes: BoxJob[] = [];
        for (const job of boxJobsRef.current) {
          if (!job.el.isConnected) continue;
          const elapsed = now - job.startTime;
          if (elapsed < 0) {
            nextBoxes.push(job);
            hasBuildWork = true;
            continue;
          }

          const total = job.swoopMs + job.dragMs + job.holdMs + job.exitMs;
          if (elapsed >= total) {
            if (!job.revealed) {
              job.el.style.transition = 'opacity 140ms ease-out';
              job.el.style.opacity = '1';
              job.el.classList.remove('swarm-wireframe-flash');
              job.revealed = true;
            }
            continue;
          }

          hasBuildWork = true;
          const rect = job.el.getBoundingClientRect();
          const inView = rect.bottom > -120 && rect.top < h + 120;

          if (elapsed < job.swoopMs) {
            const p = easeOutCubic(elapsed / job.swoopMs);
            const cx = job.entryX + (rect.left - job.entryX) * p;
            const cy = job.entryY + (rect.top - job.entryY) * p;
            const flyAngle = Math.atan2(rect.top - job.entryY, rect.left - job.entryX);
            if (inView) {
              drawSwarmDart(ctx, cx, cy, flyAngle, job.color, Math.min(1, elapsed / 60), 0.95);
            }
          } else if (elapsed < job.swoopMs + job.dragMs) {
            const p = easeOutExpo((elapsed - job.swoopMs) / job.dragMs);
            const curW = Math.max(4, rect.width * p);
            const curH = Math.max(4, rect.height * p);

            if (inView) {
              if (job.showGuides) {
                ctx.save();
                ctx.strokeStyle = 'rgba(229, 25, 43, 0.35)';
                ctx.lineWidth = 1;
                ctx.setLineDash([4, 4]);
                ctx.beginPath();
                ctx.moveTo(rect.left, 0);
                ctx.lineTo(rect.left, h);
                ctx.moveTo(0, rect.top);
                ctx.lineTo(w, rect.top);
                ctx.stroke();
                ctx.restore();
              }

              ctx.save();
              ctx.fillStyle = 'rgba(59, 130, 246, 0.06)';
              ctx.strokeStyle = 'rgba(59, 130, 246, 0.92)';
              ctx.lineWidth = 1.25;
              ctx.fillRect(rect.left, rect.top, curW, curH);
              ctx.strokeRect(rect.left, rect.top, curW, curH);

              ctx.fillStyle = '#FFFFFF';
              ctx.strokeStyle = '#3B82F6';
              ctx.lineWidth = 1;
              const hs = 4;
              const corners = [
                [rect.left, rect.top],
                [rect.left + curW, rect.top],
                [rect.left, rect.top + curH],
                [rect.left + curW, rect.top + curH],
              ];
              for (const [hx, hy] of corners) {
                ctx.fillRect(hx - hs / 2, hy - hs / 2, hs, hs);
                ctx.strokeRect(hx - hs / 2, hy - hs / 2, hs, hs);
              }
              ctx.restore();

              const tipX = rect.left + curW;
              const tipY = rect.top + curH;
              drawCrosshair(ctx, tipX, tipY, job.color, 0.95);
              drawDimensionTag(
                ctx,
                Math.min(w - 72, tipX + 10),
                Math.min(h - 24, tipY + 10),
                curW,
                curH,
                0.95,
              );
            }
          } else if (elapsed < job.swoopMs + job.dragMs + job.holdMs) {
            if (!job.revealed) {
              job.el.style.transition = 'opacity 120ms ease-out';
              job.el.style.opacity = '1';
              job.el.classList.add('swarm-wireframe-flash');
              job.revealed = true;
            }
            if (inView) {
              drawPointerCursor(ctx, rect.right, rect.bottom, job.color, 1);
            }
          } else {
            if (job.el.classList.contains('swarm-wireframe-flash')) {
              job.el.classList.remove('swarm-wireframe-flash');
            }
            const exitElapsed = elapsed - job.swoopMs - job.dragMs - job.holdMs;
            const p = easeInOutQuad(exitElapsed / job.exitMs);
            const exitAngle = Math.atan2(job.exitDy, job.exitDx);
            if (inView) {
              drawSwarmDart(
                ctx,
                rect.right + job.exitDx * p,
                rect.bottom + job.exitDy * p,
                exitAngle,
                job.color,
                1 - p,
                0.95,
              );
            }
          }

          nextBoxes.push(job);
        }
        boxJobsRef.current = nextBoxes;

        // 2. Process Mechanical Character-by-Character Typing Jobs
        const nextTypes: TypeJob[] = [];
        for (const job of typeJobsRef.current) {
          if (!job.el.isConnected) continue;
          const elapsed = now - job.startTime;
          if (elapsed < 0) {
            nextTypes.push(job);
            hasBuildWork = true;
            continue;
          }

          const total = job.durationMs + job.exitMs;
          if (elapsed >= total) {
            if (!job.done) {
              restoreSegments(job.segments);
              job.el.style.minHeight = '';
              job.el.classList.remove('swarm-typing-active');
              job.done = true;
            }
            continue;
          }

          hasBuildWork = true;
          const rect = job.el.getBoundingClientRect();
          const inView = rect.bottom > -80 && rect.top < h + 80;

          if (elapsed < job.durationMs) {
            const p = Math.min(1, elapsed / job.durationMs);
            const charCount = Math.max(1, Math.floor(p * job.totalChars));
            let activeNode: Text | null = null;
            let activeOffset = 0;

            if (charCount !== job.lastLen) {
              const res = applyTypedLength(job.segments, charCount);
              activeNode = res.activeNode;
              activeOffset = res.activeOffset;
              job.lastLen = charCount;
              job.el.classList.add('swarm-typing-active');
            } else {
              let rem = charCount;
              for (const seg of job.segments) {
                if (rem <= seg.full.length) {
                  activeNode = seg.node;
                  activeOffset = rem;
                  break;
                }
                rem -= seg.full.length;
              }
            }

            if (inView && activeNode && activeNode.isConnected) {
              const range = document.createRange();
              const safeOffset = Math.min(
                activeOffset,
                activeNode.nodeValue?.length ?? 0,
              );
              range.setStart(activeNode, safeOffset);
              range.collapse(true);
              const caretRect = range.getBoundingClientRect();

              const cx = caretRect.left > 0 && caretRect.height > 0 ? caretRect.left : rect.left;
              const cy = caretRect.height > 0 ? caretRect.top : rect.top;
              const ch = caretRect.height > 0 ? caretRect.height : 18;

              ctx.save();
              ctx.fillStyle = '#3B82F6';
              ctx.fillRect(cx + 1, cy + 1, 2, ch - 2);
              ctx.restore();

              drawPointerCursor(ctx, cx + 6, cy + ch * 0.55, job.color, 0.95, 0.9);
            }
          } else {
            if (!job.done) {
              restoreSegments(job.segments);
              job.el.style.minHeight = '';
              job.el.classList.remove('swarm-typing-active');
              job.done = true;
            }
            const exitP = easeInOutQuad((elapsed - job.durationMs) / job.exitMs);
            if (inView) {
              drawSwarmDart(
                ctx,
                rect.right + exitP * 90,
                rect.bottom - exitP * 60,
                -0.55,
                job.color,
                1 - exitP,
                0.9,
              );
            }
          }

          nextTypes.push(job);
        }
        typeJobsRef.current = nextTypes;

        // 3. Process Ambient Section Helper Arrows
        const nextAmbient: AmbientCursor[] = [];
        for (const ac of ambientRef.current) {
          const elapsed = now - ac.startTime;
          if (elapsed < 0) {
            nextAmbient.push(ac);
            hasBuildWork = true;
            continue;
          }
          const total = ac.arriveMs + ac.holdMs + ac.exitMs;
          if (elapsed >= total) continue;

          hasBuildWork = true;
          let cx = ac.targetX;
          let cy = ac.targetY;
          let angle = Math.atan2(ac.targetY - ac.startY, ac.targetX - ac.startX);
          let alpha = 1;

          if (elapsed < ac.arriveMs) {
            const p = easeOutCubic(elapsed / ac.arriveMs);
            cx = ac.startX + (ac.targetX - ac.startX) * p;
            cy = ac.startY + (ac.targetY - ac.startY) * p;
            alpha = Math.min(1, elapsed / 70);
          } else if (elapsed < ac.arriveMs + ac.holdMs) {
            cx = ac.targetX;
            cy = ac.targetY;
            angle = Math.atan2(ac.exitY - ac.targetY, ac.exitX - ac.targetX);
          } else {
            const p = easeInOutQuad((elapsed - ac.arriveMs - ac.holdMs) / ac.exitMs);
            cx = ac.targetX + (ac.exitX - ac.targetX) * p;
            cy = ac.targetY + (ac.exitY - ac.targetY) * p;
            angle = Math.atan2(ac.exitY - ac.targetY, ac.exitX - ac.targetX);
            alpha = 1 - p;
          }

          drawSwarmDart(ctx, cx, cy, angle, ac.color, alpha, 0.92);
          nextAmbient.push(ac);
        }
        ambientRef.current = nextAmbient;

        // Check if entire site has finished building -> launch floating Boids Swarm Flock!
        if (!hasBuildWork && !flockSpawnedRef.current) {
          const remainingUnboxed = Array.from(
            document.querySelectorAll<HTMLElement>('[data-swarm-box]'),
          ).some((el) => el.dataset.swarmBoxed !== String(runKey));
          if (!remainingUnboxed) {
            spawnFlock();
          }
        }

        // 4. Floating Swarm Boids Mode (softens slightly while dynamic modals/tabs build)
        if (flockRef.current.length > 0) {
          const t = now * 0.001;
          const targetCenterX = mouseRef.current.moved
            ? mouseRef.current.x
            : w * 0.76 + Math.cos(t * 0.65) * 65;
          const targetCenterY = mouseRef.current.moved
            ? mouseRef.current.y
            : h * 0.52 + Math.sin(t * 0.85) * 45;

          const flock = flockRef.current;
          const maxAlpha = hasBuildWork ? 0.3 : 0.95;

          for (let i = 0; i < flock.length; i++) {
            const f = flock[i];
            f.alpha += (maxAlpha - f.alpha) * 0.08;

            const goalX =
              targetCenterX +
              Math.cos(t * f.orbitFreq + f.phase) * f.orbitR +
              Math.sin(t * 0.6 + f.phase) * 16;
            const goalY =
              targetCenterY +
              Math.sin(t * f.orbitFreq * 0.88 + f.phase) * (f.orbitR * 0.82);

            let ax = (goalX - f.x) * 0.0052;
            let ay = (goalY - f.y) * 0.0052;

            for (let j = 0; j < flock.length; j++) {
              if (i === j) continue;
              const other = flock[j];
              const dx = f.x - other.x;
              const dy = f.y - other.y;
              const dSq = dx * dx + dy * dy;
              if (dSq > 1 && dSq < 625) {
                const inv = 0.045 / Math.sqrt(dSq);
                ax += dx * inv;
                ay += dy * inv;
              }
            }

            f.vx = (f.vx + ax) * 0.92;
            f.vy = (f.vy + ay) * 0.92;

            const speed = Math.hypot(f.vx, f.vy);
            if (speed > 7.5) {
              f.vx = (f.vx / speed) * 7.5;
              f.vy = (f.vy / speed) * 7.5;
            }

            f.x += f.vx;
            f.y += f.vy;

            if (speed > 0.2) {
              const targetAngle = Math.atan2(f.vy, f.vx);
              let diff = targetAngle - f.angle;
              while (diff > Math.PI) diff -= Math.PI * 2;
              while (diff < -Math.PI) diff += Math.PI * 2;
              f.angle += diff * 0.25;
            }

            f.trail.push({ x: f.x, y: f.y });
            if (f.trail.length > 6) f.trail.shift();

            if (f.trail.length > 1) {
              ctx.save();
              ctx.beginPath();
              ctx.moveTo(f.trail[0].x, f.trail[0].y);
              for (let k = 1; k < f.trail.length; k++) {
                ctx.lineTo(f.trail[k].x, f.trail[k].y);
              }
              ctx.strokeStyle = f.color;
              ctx.globalAlpha = f.alpha * 0.16;
              ctx.lineWidth = 1.4;
              ctx.stroke();
              ctx.restore();
            }

            drawSwarmDart(ctx, f.x, f.y, f.angle, f.color, f.alpha, f.scale);
          }
        }

        if (hasBuildWork || flockRef.current.length > 0) {
          setIsBuilding(hasBuildWork);
          rafRef.current = requestAnimationFrame(tick);
        } else {
          ctx.clearRect(0, 0, w, h);
          rafRef.current = 0;
          setIsBuilding(false);
        }
      };

      rafRef.current = requestAnimationFrame(tick);
    };

    // Trigger individual element box + its internal typing jobs
    const triggerBox = (el: HTMLElement, batchIdx: number, isDynamic = false) => {
      if (el.dataset.swarmBoxed === String(runKey)) return;
      el.dataset.swarmBoxed = String(runKey);

      const isHeader = Boolean(el.closest('header'));
      const isHero = Boolean(el.closest('#top'));
      const now = performance.now();
      const baseDelay =
        !isDynamic && (isHero || isHeader)
          ? Math.max(0, gatherUntilRef.current - now - 240)
          : 0;
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const rect = el.getBoundingClientRect();

      const staggerMs = isDynamic ? 85 : isHeader ? 95 : 130;
      const idx = idCounterRef.current++;
      const angle = ((idx * 137.5 + runKey * 37) % 360) * (Math.PI / 180);
      const swoopMs = isDynamic ? 150 : isHeader ? 160 : 220;
      const dragMs = isDynamic ? 430 : isHeader ? 380 : 600;
      const startTime = now + baseDelay + batchIdx * staggerMs;

      boxJobsRef.current.push({
        id: idx,
        el,
        startTime,
        swoopMs,
        dragMs,
        holdMs: isDynamic ? 100 : 140,
        exitMs: isDynamic ? 280 : 380,
        entryX: Math.max(8, Math.min(vw - 8, rect.left + Math.cos(angle) * 145)),
        entryY: Math.max(8, Math.min(vh - 8, rect.top + Math.sin(angle) * 115)),
        exitDx: Math.cos(angle - 0.6) * 135,
        exitDy: Math.sin(angle - 0.6) * 95 - 25,
        color: CURSOR_PALETTE[(idx + runKey) % CURSOR_PALETTE.length],
        revealed: false,
        showGuides: idx % 2 === 0,
      });

      const textTargets: HTMLElement[] = [];
      if (el.hasAttribute('data-swarm-type')) {
        textTargets.push(el);
      }
      el.querySelectorAll<HTMLElement>('[data-swarm-type]').forEach((child) => {
        if (child.closest('[data-swarm-box]') === el) {
          textTargets.push(child);
        }
      });

      textTargets.forEach((tEl, tIdx) => {
        if (tEl.dataset.swarmTyped === String(runKey)) return;
        tEl.dataset.swarmTyped = String(runKey);

        const segs = segmentMapRef.current.get(tEl);
        if (!segs || segs.length === 0) return;
        const totalChars = segs.reduce((sum, s) => sum + s.full.length, 0);
        if (totalChars === 0) return;

        const durationMs = isDynamic
          ? Math.min(950, Math.max(280, totalChars * 14))
          : Math.min(1650, Math.max(440, totalChars * 21));
        typeJobsRef.current.push({
          id: ++idCounterRef.current,
          el: tEl,
          segments: segs,
          totalChars,
          startTime: startTime + swoopMs + dragMs - 30 + tIdx * (isDynamic ? 90 : 145),
          durationMs,
          exitMs: isDynamic ? 240 : 340,
          color: CURSOR_PALETTE[(idx + tIdx + 2 + runKey) % CURSOR_PALETTE.length],
          done: false,
          lastLen: -1,
        });
      });

      if (batchIdx === 0) {
        const randX = vw * (0.18 + ((idx * 29) % 64) / 100);
        const randY = Math.max(60, Math.min(vh - 60, rect.top + rect.height * 0.4));
        const fromLeft = idx % 2 === 0;
        ambientRef.current.push({
          startX: fromLeft ? -24 : vw + 24,
          startY: randY + (idx % 3 === 0 ? -90 : 90),
          targetX: randX,
          targetY: randY,
          exitX: randX + (fromLeft ? 190 : -190),
          exitY: randY - 95,
          startTime: startTime + 60,
          arriveMs: isDynamic ? 440 : 660,
          holdMs: isDynamic ? 110 : 160,
          exitMs: isDynamic ? 340 : 500,
          color: CURSOR_PALETTE[(idx + 3 + runKey) % CURSOR_PALETTE.length],
        });
      }

      startLoop();
    };

    const observer = new IntersectionObserver(
      (entries) => {
        let batchIdx = 0;
        entries.forEach((entry) => {
          const el = entry.target as HTMLElement;
          if (entry.isIntersecting) {
            triggerBox(el, batchIdx++);
            observer.unobserve(el);
          } else if (
            entry.boundingClientRect.bottom < 0 &&
            el.dataset.swarmBoxed !== String(runKey)
          ) {
            revealElementImmediately(el);
            observer.unobserve(el);
          }
        });
      },
      { threshold: 0.18, rootMargin: '0px 0px -10% 0px' },
    );

    const allBoxes = Array.from(
      document.querySelectorAll<HTMLElement>('[data-swarm-box]'),
    );

    let initialBatch = 0;
    allBoxes.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.88 && rect.bottom > 0) {
        triggerBox(el, initialBatch++);
      } else {
        observer.observe(el);
      }
    });

    // Watch for dynamically opened tabs, accordions, project filters, and modals
    const mutationObserver = new MutationObserver((mutations) => {
      const newlyMountedBoxes: HTMLElement[] = [];

      for (const mutation of mutations) {
        mutation.addedNodes.forEach((node) => {
          if (!(node instanceof HTMLElement)) return;

          if (
            node.hasAttribute('data-swarm-box') &&
            node.dataset.swarmBoxed !== String(runKey)
          ) {
            newlyMountedBoxes.push(node);
          }
          node.querySelectorAll<HTMLElement>('[data-swarm-box]').forEach((childBox) => {
            if (childBox.dataset.swarmBoxed !== String(runKey)) {
              newlyMountedBoxes.push(childBox);
            }
          });
        });
      }

      if (newlyMountedBoxes.length === 0) return;

      // Deduplicate while preserving DOM order
      const uniqueBoxes = Array.from(new Set(newlyMountedBoxes));

      // Lock height & hide new dynamic boxes + empty their text nodes immediately before first paint
      uniqueBoxes.forEach((boxEl) => {
        boxEl.classList.remove('swarm-wireframe-flash');
        boxEl.style.transition = 'none';
        boxEl.style.opacity = '0';

        const ownedTypes: HTMLElement[] = [];
        if (boxEl.hasAttribute('data-swarm-type')) ownedTypes.push(boxEl);
        boxEl.querySelectorAll<HTMLElement>('[data-swarm-type]').forEach((tEl) => {
          if (tEl.closest('[data-swarm-box]') === boxEl) {
            ownedTypes.push(tEl);
          }
        });

        ownedTypes.forEach((tEl) => {
          prepareTypeElement(tEl);
          const rect = tEl.getBoundingClientRect();
          if (rect.height > 0) {
            tEl.style.minHeight = `${Math.ceil(rect.height)}px`;
          }
          const segs = segmentMapRef.current.get(tEl);
          if (segs) applyTypedLength(segs, 0);
          tEl.classList.remove('swarm-typing-active');
        });
      });

      let dynamicBatch = 0;
      uniqueBoxes.forEach((boxEl) => {
        const rect = boxEl.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.96 && rect.bottom > -40) {
          triggerBox(boxEl, dynamicBatch++, true);
        } else {
          observer.observe(boxEl);
        }
      });
    });

    mutationObserver.observe(document.body, {
      childList: true,
      subtree: true,
    });

    startLoop();

    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (document.querySelector('[role="dialog"]')) return;
        finishAll();
      }
    };

    window.addEventListener('keydown', handleEscape);

    return () => {
      mutationObserver.disconnect();
      observer.disconnect();
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('keydown', handleEscape);
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = 0;
      }
      boxJobsRef.current = [];
      typeJobsRef.current = [];
      ambientRef.current = [];
      flockRef.current = [];
    };
  }, [runKey]);

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="fixed inset-0 z-[60] pointer-events-none"
      />
      {isBuilding && (
        <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-[60] pointer-events-auto">
          <button
            type="button"
            onClick={() => finishAllRef.current()}
            className="px-3.5 py-1.5 rounded-full bg-[#0F0F13]/95 border border-white/15 hover:border-[#E5192B] text-[11px] font-mono text-[#D4D4D8] hover:text-white shadow-lg cursor-pointer whitespace-nowrap"
          >
            Skip Swarm · Esc
          </button>
        </div>
      )}
    </>
  );
}
