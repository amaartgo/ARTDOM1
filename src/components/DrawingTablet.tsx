import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Download,
  Eraser,
  Grid,
  Highlighter,
  Moon,
  Pen,
  Pencil,
  PenTool,
  Redo2,
  Rows3,
  Square,
  Trash2,
  Undo2,
  X,
} from 'lucide-react';
import type { Language } from '../i18n/translations';
import { soundEngine } from '../utils/sound';

export type DrawingTool = 'pen' | 'highlighter' | 'pencil' | 'eraser';
export type CanvasBackground = 'white' | 'dark' | 'ruled' | 'dots';

interface StrokePoint {
  x: number;
  y: number;
  pressure: number;
}

interface Stroke {
  id: number;
  tool: DrawingTool;
  color: string;
  size: number;
  points: StrokePoint[];
}

interface ColorSwatch {
  id: string;
  hex: string;
  labelAr: string;
  labelEn: string;
  glow: string;
}

const MAX_HISTORY_STEPS = 30;

const RICH_COLOR_PALETTE: ColorSwatch[] = [
  {
    id: 'charcoal',
    hex: '#1E2028',
    labelAr: 'الأسود الفحمي',
    labelEn: 'Charcoal Black',
    glow: 'rgba(30, 32, 40, 0.45)',
  },
  {
    id: 'white',
    hex: '#FFFFFF',
    labelAr: 'الأبيض الناصع',
    labelEn: 'Pure White',
    glow: 'rgba(148, 163, 184, 0.55)',
  },
  {
    id: 'royal-blue',
    hex: '#142D8C',
    labelAr: 'الأزرق الملكي',
    labelEn: 'Royal Blue',
    glow: 'rgba(20, 45, 140, 0.5)',
  },
  {
    id: 'cyan',
    hex: '#0EA5E9',
    labelAr: 'السماوي',
    labelEn: 'Sky Cyan',
    glow: 'rgba(14, 165, 233, 0.5)',
  },
  {
    id: 'gold',
    hex: '#EAB308',
    labelAr: 'الذهبي',
    labelEn: 'Gold',
    glow: 'rgba(234, 179, 8, 0.55)',
  },
  {
    id: 'coral',
    hex: '#F43F5E',
    labelAr: 'الأحمر المرجاني',
    labelEn: 'Coral Red',
    glow: 'rgba(244, 63, 94, 0.5)',
  },
  {
    id: 'emerald',
    hex: '#10B981',
    labelAr: 'الأخضر الزمردي',
    labelEn: 'Emerald Green',
    glow: 'rgba(16, 185, 129, 0.5)',
  },
  {
    id: 'violet',
    hex: '#8B5CF6',
    labelAr: 'البنفسجي',
    labelEn: 'Violet',
    glow: 'rgba(139, 92, 246, 0.5)',
  },
  {
    id: 'orange',
    hex: '#F97316',
    labelAr: 'البرتقالي',
    labelEn: 'Orange',
    glow: 'rgba(249, 115, 22, 0.5)',
  },
];

const QUICK_STROKE_SIZES = [2, 5, 10, 18, 30] as const;

interface DrawingTabletProps {
  onClose: () => void;
  lang?: Language;
}

function getEffectivePressure(e: PointerEvent | React.PointerEvent<HTMLCanvasElement>): number {
  if (e.pointerType === 'pen') {
    const p = typeof e.pressure === 'number' && e.pressure > 0 ? e.pressure : 0.5;
    return Math.min(1, Math.max(0.12, p));
  }
  return 0.5;
}

function renderBackgroundToContext(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  bg: CanvasBackground,
  isRtl: boolean,
) {
  ctx.save();
  if (bg === 'dark') {
    ctx.fillStyle = '#0B1324';
    ctx.fillRect(0, 0, width, height);
  } else if (bg === 'ruled') {
    ctx.fillStyle = '#FCFDFE';
    ctx.fillRect(0, 0, width, height);

    const lineGap = 32;
    ctx.strokeStyle = 'rgba(37, 99, 235, 0.13)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let y = lineGap; y < height; y += lineGap) {
      ctx.moveTo(0, y + 0.5);
      ctx.lineTo(width, y + 0.5);
    }
    ctx.stroke();

    const marginX = isRtl ? Math.max(48, width - 72) : Math.min(72, width - 48);
    ctx.strokeStyle = 'rgba(244, 63, 94, 0.22)';
    ctx.lineWidth = 1.25;
    ctx.beginPath();
    ctx.moveTo(marginX + 0.5, 0);
    ctx.lineTo(marginX + 0.5, height);
    ctx.stroke();
  } else if (bg === 'dots') {
    ctx.fillStyle = '#F8FAFC';
    ctx.fillRect(0, 0, width, height);

    const spacing = 24;
    ctx.fillStyle = 'rgba(15, 41, 66, 0.22)';
    for (let y = spacing; y < height; y += spacing) {
      for (let x = spacing; x < width; x += spacing) {
        ctx.beginPath();
        ctx.arc(x, y, 1.15, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  } else {
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, width, height);
  }
  ctx.restore();
}

function hasMeaningfulPressureVariance(points: StrokePoint[]): boolean {
  if (points.length < 3) return false;
  let min = 1;
  let max = 0;
  for (let i = 0; i < points.length; i++) {
    const p = points[i].pressure;
    if (p < min) min = p;
    if (p > max) max = p;
    if (max - min > 0.045) return true;
  }
  return false;
}

function renderSmoothQuadraticPath(
  ctx: CanvasRenderingContext2D,
  points: StrokePoint[],
  lineWidth: number,
) {
  const len = points.length;
  if (len === 0) return;

  if (len === 1) {
    ctx.beginPath();
    ctx.arc(points[0].x, points[0].y, Math.max(0.5, lineWidth / 2), 0, Math.PI * 2);
    ctx.fill();
    return;
  }

  ctx.beginPath();
  ctx.lineWidth = lineWidth;
  ctx.moveTo(points[0].x, points[0].y);

  if (len === 2) {
    ctx.lineTo(points[1].x, points[1].y);
    ctx.stroke();
    return;
  }

  for (let i = 1; i < len - 1; i++) {
    const midX = (points[i].x + points[i + 1].x) / 2;
    const midY = (points[i].y + points[i + 1].y) / 2;
    ctx.quadraticCurveTo(points[i].x, points[i].y, midX, midY);
  }

  const last = points[len - 1];
  ctx.lineTo(last.x, last.y);
  ctx.stroke();
}

function renderVariablePressureQuadratic(
  ctx: CanvasRenderingContext2D,
  points: StrokePoint[],
  baseSize: number,
) {
  const len = points.length;
  if (len === 0) return;

  const widthForPressure = (p: number) => Math.max(0.8, baseSize * (0.38 + 0.94 * p));

  if (len === 1) {
    ctx.beginPath();
    ctx.arc(
      points[0].x,
      points[0].y,
      Math.max(0.5, widthForPressure(points[0].pressure) / 2),
      0,
      Math.PI * 2,
    );
    ctx.fill();
    return;
  }

  if (len === 2) {
    const w = widthForPressure((points[0].pressure + points[1].pressure) / 2);
    ctx.beginPath();
    ctx.lineWidth = w;
    ctx.moveTo(points[0].x, points[0].y);
    ctx.lineTo(points[1].x, points[1].y);
    ctx.stroke();
    return;
  }

  let prevMidX = points[0].x;
  let prevMidY = points[0].y;
  let prevP = points[0].pressure;

  for (let i = 1; i < len - 1; i++) {
    const ctrl = points[i];
    const next = points[i + 1];
    const nextMidX = (ctrl.x + next.x) / 2;
    const nextMidY = (ctrl.y + next.y) / 2;
    const nextP = (ctrl.pressure + next.pressure) / 2;

    const dist = Math.hypot(nextMidX - prevMidX, nextMidY - prevMidY);
    const steps = Math.min(12, Math.max(3, Math.ceil(dist / 3)));

    let sx = prevMidX;
    let sy = prevMidY;

    for (let s = 1; s <= steps; s++) {
      const t = s / steps;
      const omt = 1 - t;
      const qx = omt * omt * prevMidX + 2 * omt * t * ctrl.x + t * t * nextMidX;
      const qy = omt * omt * prevMidY + 2 * omt * t * ctrl.y + t * t * nextMidY;
      const qp = prevP + (nextP - prevP) * t;

      ctx.beginPath();
      ctx.lineWidth = widthForPressure(qp);
      ctx.moveTo(sx, sy);
      ctx.lineTo(qx, qy);
      ctx.stroke();

      sx = qx;
      sy = qy;
    }

    prevMidX = nextMidX;
    prevMidY = nextMidY;
    prevP = nextP;
  }

  const last = points[len - 1];
  ctx.beginPath();
  ctx.lineWidth = widthForPressure((prevP + last.pressure) / 2);
  ctx.moveTo(prevMidX, prevMidY);
  ctx.lineTo(last.x, last.y);
  ctx.stroke();
}

function renderStrokeToContext(ctx: CanvasRenderingContext2D, stroke: Stroke) {
  if (stroke.points.length === 0) return;

  ctx.save();
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  if (stroke.tool === 'eraser') {
    ctx.globalCompositeOperation = 'destination-out';
    ctx.strokeStyle = 'rgba(0,0,0,1)';
    ctx.fillStyle = 'rgba(0,0,0,1)';
    ctx.globalAlpha = 1;
    renderSmoothQuadraticPath(ctx, stroke.points, stroke.size);
    ctx.restore();
    return;
  }

  ctx.globalCompositeOperation = 'source-over';
  ctx.strokeStyle = stroke.color;
  ctx.fillStyle = stroke.color;

  if (stroke.tool === 'highlighter') {
    ctx.globalAlpha = 0.34;
    const highlighterWidth = Math.max(stroke.size, Math.round(stroke.size * 1.25));
    renderSmoothQuadraticPath(ctx, stroke.points, highlighterWidth);
    ctx.restore();
    return;
  }

  if (stroke.tool === 'pencil') {
    const usePressure = hasMeaningfulPressureVariance(stroke.points);
    ctx.globalAlpha = 0.72;
    ctx.shadowColor = stroke.color;
    ctx.shadowBlur = Math.max(0.6, stroke.size * 0.08);
    if (usePressure) {
      renderVariablePressureQuadratic(ctx, stroke.points, stroke.size * 0.92);
    } else {
      renderSmoothQuadraticPath(ctx, stroke.points, stroke.size * 0.92);
    }

    ctx.shadowBlur = 0;
    ctx.globalAlpha = 0.24;
    const offsetPoints = stroke.points.map((pt, idx) => ({
      x: pt.x + (idx % 2 === 0 ? 0.65 : -0.55),
      y: pt.y + (idx % 2 === 0 ? -0.55 : 0.65),
      pressure: pt.pressure,
    }));
    renderSmoothQuadraticPath(ctx, offsetPoints, Math.max(1, stroke.size * 0.55));
    ctx.restore();
    return;
  }

  // Smooth Ink Pen (60FPS Pressure-Sensitive Quadratic Bezier)
  ctx.globalAlpha = 1;
  if (hasMeaningfulPressureVariance(stroke.points)) {
    renderVariablePressureQuadratic(ctx, stroke.points, stroke.size);
  } else {
    renderSmoothQuadraticPath(ctx, stroke.points, stroke.size);
  }
  ctx.restore();
}

export function DrawingTablet({ onClose, lang = 'ar' }: DrawingTabletProps) {
  const isEn = lang === 'en';
  const isRtl = !isEn;

  const stageRef = useRef<HTMLDivElement | null>(null);
  const bgCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const committedCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const liveCanvasRef = useRef<HTMLCanvasElement | null>(null);

  const [tool, setTool] = useState<DrawingTool>('pen');
  const [color, setColor] = useState<string>('#1E2028');
  const [customColor, setCustomColor] = useState<string>('#EC4899');
  const [strokeSize, setStrokeSize] = useState<number>(6);
  const [background, setBackground] = useState<CanvasBackground>('white');
  const [toolbarExpanded, setToolbarExpanded] = useState<boolean>(true);
  const [saveToastVisible, setSaveToastVisible] = useState<boolean>(false);
  const [isDrawingActive, setIsDrawingActive] = useState<boolean>(false);

  // Undo/Redo snapshots up to MAX_HISTORY_STEPS (30 steps)
  const historyRef = useRef<Stroke[][]>([[]]);
  const historyIndexRef = useRef<number>(0);
  const [historyMeta, setHistoryMeta] = useState<{ index: number; total: number }>({
    index: 0,
    total: 1,
  });

  const activeStrokeRef = useRef<Stroke | null>(null);
  const strokeIdCounterRef = useRef<number>(1);
  const rafRef = useRef<number | null>(null);
  const stageSizeRef = useRef<{ width: number; height: number; dpr: number }>({
    width: 0,
    height: 0,
    dpr: 1,
  });
  const toastTimerRef = useRef<number | null>(null);

  const syncHistoryMeta = useCallback(() => {
    setHistoryMeta({
      index: historyIndexRef.current,
      total: historyRef.current.length,
    });
  }, []);

  const redrawBackground = useCallback(
    (bgMode: CanvasBackground) => {
      const bgCanvas = bgCanvasRef.current;
      const { width, height, dpr } = stageSizeRef.current;
      if (!bgCanvas || width <= 0 || height <= 0) return;
      const ctx = bgCanvas.getContext('2d');
      if (!ctx) return;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      renderBackgroundToContext(ctx, width, height, bgMode, isRtl);
    },
    [isRtl],
  );

  const replayCommittedStrokes = useCallback((strokes: Stroke[]) => {
    const canvas = committedCanvasRef.current;
    const { width, height, dpr } = stageSizeRef.current;
    if (!canvas || width <= 0 || height <= 0) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    for (let i = 0; i < strokes.length; i++) {
      renderStrokeToContext(ctx, strokes[i]);
    }
  }, []);

  const clearLiveCanvas = useCallback(() => {
    const live = liveCanvasRef.current;
    if (!live) return;
    const ctx = live.getContext('2d');
    if (!ctx) return;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, live.width, live.height);
  }, []);

  // ResizeObserver for crisp High-DPI scaling
  useEffect(() => {
    const stageEl = stageRef.current;
    if (!stageEl) return;

    const updateCanvasSizes = () => {
      const rect = stageEl.getBoundingClientRect();
      const width = Math.max(1, Math.floor(rect.width));
      const height = Math.max(1, Math.floor(rect.height));
      const dpr = Math.min(window.devicePixelRatio || 1, 3);

      stageSizeRef.current = { width, height, dpr };

      const pixelW = Math.round(width * dpr);
      const pixelH = Math.round(height * dpr);

      [bgCanvasRef.current, committedCanvasRef.current, liveCanvasRef.current].forEach((cvs) => {
        if (!cvs) return;
        if (cvs.width !== pixelW || cvs.height !== pixelH) {
          cvs.width = pixelW;
          cvs.height = pixelH;
        }
      });

      redrawBackground(background);
      const currentStrokes = historyRef.current[historyIndexRef.current] ?? [];
      replayCommittedStrokes(currentStrokes);
    };

    updateCanvasSizes();

    const observer = new ResizeObserver(() => {
      updateCanvasSizes();
    });
    observer.observe(stageEl);

    return () => {
      observer.disconnect();
    };
  }, [background, redrawBackground, replayCommittedStrokes]);

  useEffect(() => {
    redrawBackground(background);
  }, [background, redrawBackground]);

  const commitHistorySnapshot = useCallback(
    (nextStrokes: Stroke[]) => {
      const baseHistory = historyRef.current.slice(0, historyIndexRef.current + 1);
      baseHistory.push(nextStrokes);
      // Keep initial state + up to MAX_HISTORY_STEPS (30) undoable steps
      if (baseHistory.length > MAX_HISTORY_STEPS + 1) {
        baseHistory.shift();
      }
      historyRef.current = baseHistory;
      historyIndexRef.current = baseHistory.length - 1;
      syncHistoryMeta();
    },
    [syncHistoryMeta],
  );

  const handleUndo = useCallback(() => {
    if (historyIndexRef.current <= 0) return;
    soundEngine.playClick();
    historyIndexRef.current -= 1;
    const targetStrokes = historyRef.current[historyIndexRef.current] ?? [];
    replayCommittedStrokes(targetStrokes);
    syncHistoryMeta();
  }, [replayCommittedStrokes, syncHistoryMeta]);

  const handleRedo = useCallback(() => {
    if (historyIndexRef.current >= historyRef.current.length - 1) return;
    soundEngine.playClick();
    historyIndexRef.current += 1;
    const targetStrokes = historyRef.current[historyIndexRef.current] ?? [];
    replayCommittedStrokes(targetStrokes);
    syncHistoryMeta();
  }, [replayCommittedStrokes, syncHistoryMeta]);

  const handleClearCanvas = useCallback(() => {
    const current = historyRef.current[historyIndexRef.current] ?? [];
    if (current.length === 0) return;
    soundEngine.playClick();
    commitHistorySnapshot([]);
    replayCommittedStrokes([]);
  }, [commitHistorySnapshot, replayCommittedStrokes]);

  // Keyboard shortcuts (Ctrl+Z, Ctrl+Y, Escape)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') {
        e.preventDefault();
        if (e.shiftKey) {
          handleRedo();
        } else {
          handleUndo();
        }
      } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'y') {
        e.preventDefault();
        handleRedo();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleRedo, handleUndo, onClose]);

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
      if (toastTimerRef.current !== null) window.clearTimeout(toastTimerRef.current);
    };
  }, []);

  const scheduleLiveStrokeRender = useCallback(() => {
    if (rafRef.current !== null) return;
    rafRef.current = window.requestAnimationFrame(() => {
      rafRef.current = null;
      const stroke = activeStrokeRef.current;
      const live = liveCanvasRef.current;
      const { dpr } = stageSizeRef.current;
      if (!stroke || !live) return;
      const ctx = live.getContext('2d');
      if (!ctx) return;

      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, live.width, live.height);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (stroke.tool === 'eraser') {
        // Draw subtle cursor ring showing live eraser footprint
        const last = stroke.points[stroke.points.length - 1];
        if (last) {
          ctx.save();
          ctx.strokeStyle = background === 'dark' ? 'rgba(255,255,255,0.65)' : 'rgba(15,41,66,0.55)';
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.arc(last.x, last.y, Math.max(2, stroke.size / 2), 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();
        }
      } else {
        renderStrokeToContext(ctx, stroke);
      }
    });
  }, [background]);

  const applyIncrementalEraserPoint = useCallback((prev: StrokePoint, curr: StrokePoint, size: number) => {
    const committed = committedCanvasRef.current;
    const { dpr } = stageSizeRef.current;
    if (!committed) return;
    const ctx = committed.getContext('2d');
    if (!ctx) return;
    ctx.save();
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.globalCompositeOperation = 'destination-out';
    ctx.strokeStyle = 'rgba(0,0,0,1)';
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = size;
    ctx.beginPath();
    ctx.moveTo(prev.x, prev.y);
    ctx.lineTo(curr.x, curr.y);
    ctx.stroke();
    ctx.restore();
  }, []);

  const getLocalPoint = (e: PointerEvent | React.PointerEvent<HTMLCanvasElement>): StrokePoint => {
    const canvas = liveCanvasRef.current;
    if (!canvas) return { x: 0, y: 0, pressure: 0.5 };
    const rect = canvas.getBoundingClientRect();
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      pressure: getEffectivePressure(e),
    };
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    e.preventDefault();
    const canvas = liveCanvasRef.current;
    if (!canvas) return;
    try {
      canvas.setPointerCapture(e.pointerId);
    } catch {
      // Ignore pointer capture errors on synthetic events
    }

    const pt = getLocalPoint(e);
    const newStroke: Stroke = {
      id: strokeIdCounterRef.current++,
      tool,
      color,
      size: strokeSize,
      points: [pt],
    };
    activeStrokeRef.current = newStroke;
    setIsDrawingActive(true);

    if (tool === 'eraser') {
      applyIncrementalEraserPoint(pt, pt, strokeSize);
    }
    scheduleLiveStrokeRender();
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const stroke = activeStrokeRef.current;
    if (!stroke) return;
    e.preventDefault();

    const nativeEvent = e.nativeEvent;
    const coalesced =
      typeof nativeEvent.getCoalescedEvents === 'function'
        ? nativeEvent.getCoalescedEvents()
        : null;
    const eventsToProcess = coalesced && coalesced.length > 0 ? coalesced : [nativeEvent];

    for (let i = 0; i < eventsToProcess.length; i++) {
      const pt = getLocalPoint(eventsToProcess[i]);
      const last = stroke.points[stroke.points.length - 1];
      const dist = last ? Math.hypot(pt.x - last.x, pt.y - last.y) : 999;
      if (dist >= 0.75) {
        stroke.points.push(pt);
        if (stroke.tool === 'eraser' && last) {
          applyIncrementalEraserPoint(last, pt, stroke.size);
        }
      }
    }

    scheduleLiveStrokeRender();
  };

  const finishActiveStroke = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const stroke = activeStrokeRef.current;
    if (!stroke) return;
    e.preventDefault();

    const canvas = liveCanvasRef.current;
    if (canvas) {
      try {
        if (canvas.hasPointerCapture(e.pointerId)) {
          canvas.releasePointerCapture(e.pointerId);
        }
      } catch {
        // Ignore
      }
    }

    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }

    activeStrokeRef.current = null;
    setIsDrawingActive(false);
    clearLiveCanvas();

    // Commit finished stroke onto committedCanvas & push to history
    if (stroke.tool !== 'eraser') {
      const committed = committedCanvasRef.current;
      const { dpr } = stageSizeRef.current;
      if (committed) {
        const ctx = committed.getContext('2d');
        if (ctx) {
          ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
          renderStrokeToContext(ctx, stroke);
        }
      }
    } else {
      // Re-render cleanly with quadratic smoothing for committed eraser stroke
      const prevStrokes = historyRef.current[historyIndexRef.current] ?? [];
      replayCommittedStrokes([...prevStrokes, stroke]);
    }

    const currentStrokes = historyRef.current[historyIndexRef.current] ?? [];
    commitHistorySnapshot([...currentStrokes, stroke]);
  };

  // High-Res Export: Background + High-Res Drawing Layer + "منصة المبدعين ARTDOM" Watermark -> PNG Download
  const handleExportPng = useCallback(() => {
    const committed = committedCanvasRef.current;
    const { width, height, dpr } = stageSizeRef.current;
    if (!committed || width <= 0 || height <= 0) return;

    soundEngine.playClick();

    const exportCanvas = document.createElement('canvas');
    exportCanvas.width = committed.width;
    exportCanvas.height = committed.height;

    const ctx = exportCanvas.getContext('2d');
    if (!ctx) return;

    // 1. Background color & pattern (never transparent)
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    renderBackgroundToContext(ctx, width, height, background, isRtl);

    // 2. Full high-res drawing layer
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.drawImage(committed, 0, 0);

    // 3. Subtle, refined watermark signature in bottom corner: "منصة المبدعين ARTDOM"
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const watermarkText = 'منصة المبدعين ARTDOM';
    ctx.save();
    ctx.font = '700 13px "Cairo", "IBM Plex Sans Arabic", system-ui, sans-serif';
    const textMetrics = ctx.measureText(watermarkText);
    const badgePadX = 12;
    const badgeW = textMetrics.width + badgePadX * 2 + 12;
    const badgeH = 28;
    const margin = 16;
    const badgeX = width - badgeW - margin;
    const badgeY = height - badgeH - margin;

    const isDarkPaper = background === 'dark';
    ctx.fillStyle = isDarkPaper ? 'rgba(15, 23, 42, 0.72)' : 'rgba(255, 255, 255, 0.82)';
    ctx.strokeStyle = isDarkPaper ? 'rgba(148, 163, 184, 0.28)' : 'rgba(15, 41, 66, 0.14)';
    ctx.lineWidth = 1;

    // Rounded pill rect for watermark
    const r = 10;
    ctx.beginPath();
    ctx.moveTo(badgeX + r, badgeY);
    ctx.lineTo(badgeX + badgeW - r, badgeY);
    ctx.quadraticCurveTo(badgeX + badgeW, badgeY, badgeX + badgeW, badgeY + r);
    ctx.lineTo(badgeX + badgeW, badgeY + badgeH - r);
    ctx.quadraticCurveTo(badgeX + badgeW, badgeY + badgeH, badgeX + badgeW - r, badgeY + badgeH);
    ctx.lineTo(badgeX + r, badgeY + badgeH);
    ctx.quadraticCurveTo(badgeX, badgeY + badgeH, badgeX, badgeY + badgeH - r);
    ctx.lineTo(badgeX, badgeY + r);
    ctx.quadraticCurveTo(badgeX, badgeY, badgeX + r, badgeY);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Accent dot inside watermark
    ctx.fillStyle = '#00A884';
    ctx.beginPath();
    ctx.arc(badgeX + 12, badgeY + badgeH / 2, 3.2, 0, Math.PI * 2);
    ctx.fill();

    // Watermark text
    ctx.fillStyle = isDarkPaper ? 'rgba(241, 245, 249, 0.92)' : 'rgba(15, 41, 66, 0.86)';
    ctx.textBaseline = 'middle';
    ctx.textAlign = 'center';
    ctx.direction = 'rtl';
    ctx.fillText(watermarkText, badgeX + 20 + textMetrics.width / 2, badgeY + badgeH / 2 + 0.5);
    ctx.restore();

    const filename = `ARTDOM-Sketch-${Date.now()}.png`;

    const triggerDownload = (url: string, revokeAfter: boolean) => {
      const link = document.createElement('a');
      link.href = url;
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      if (revokeAfter) {
        window.setTimeout(() => URL.revokeObjectURL(url), 1500);
      }

      setSaveToastVisible(true);
      if (toastTimerRef.current !== null) window.clearTimeout(toastTimerRef.current);
      toastTimerRef.current = window.setTimeout(() => {
        setSaveToastVisible(false);
      }, 3600);
    };

    if (typeof exportCanvas.toBlob === 'function') {
      exportCanvas.toBlob(
        (blob) => {
          if (blob) {
            const url = URL.createObjectURL(blob);
            triggerDownload(url, true);
          } else {
            triggerDownload(exportCanvas.toDataURL('image/png'), false);
          }
        },
        'image/png',
        1.0,
      );
    } else {
      triggerDownload(exportCanvas.toDataURL('image/png'), false);
    }
  }, [background, isRtl]);

  const handleSelectBackground = (nextBg: CanvasBackground) => {
    soundEngine.playClick();
    setBackground(nextBg);
    // Smartly switch ink contrast if default black/white would be invisible on dark/light switch
    if (nextBg === 'dark' && color === '#1E2028') {
      setColor('#FFFFFF');
    } else if (nextBg !== 'dark' && color === '#FFFFFF') {
      setColor('#1E2028');
    }
  };

  const canUndo = historyMeta.index > 0;
  const canRedo = historyMeta.index < historyMeta.total - 1;
  const isCustomColorActive = !RICH_COLOR_PALETTE.some(
    (swatch) => swatch.hex.toLowerCase() === color.toLowerCase(),
  );

  const isDarkPaper = background === 'dark';

  const toolsList: Array<{
    id: DrawingTool;
    label: string;
    icon: React.ReactNode;
  }> = [
    {
      id: 'pen',
      label: isEn ? 'Smooth Ink Pen' : 'قلم حبر ناعم',
      icon: <PenTool className="h-4 w-4" aria-hidden="true" />,
    },
    {
      id: 'highlighter',
      label: isEn ? 'Highlighter' : 'قلم تحديد شفاف',
      icon: <Highlighter className="h-4 w-4" aria-hidden="true" />,
    },
    {
      id: 'pencil',
      label: isEn ? 'Art Pencil' : 'قلم رصاص فني',
      icon: <Pencil className="h-4 w-4" aria-hidden="true" />,
    },
    {
      id: 'eraser',
      label: isEn ? 'Smart Eraser' : 'ممحاة ذكية',
      icon: <Eraser className="h-4 w-4" aria-hidden="true" />,
    },
  ];

  const backgroundsList: Array<{
    id: CanvasBackground;
    label: string;
    icon: React.ReactNode;
  }> = [
    {
      id: 'white',
      label: isEn ? 'White Paper' : 'ورقة بيضاء',
      icon: <Square className="h-3.5 w-3.5" aria-hidden="true" />,
    },
    {
      id: 'dark',
      label: isEn ? 'Night Mode' : 'وضع ليلي داكن',
      icon: <Moon className="h-3.5 w-3.5" aria-hidden="true" />,
    },
    {
      id: 'ruled',
      label: isEn ? 'Ruled Paper' : 'ورقة مسطّرة',
      icon: <Rows3 className="h-3.5 w-3.5" aria-hidden="true" />,
    },
    {
      id: 'dots',
      label: isEn ? 'Dot Grid' : 'شبكة نقاط',
      icon: <Grid className="h-3.5 w-3.5" aria-hidden="true" />,
    },
  ];

  const activeToolLabel = toolsList.find((tItem) => tItem.id === tool)?.label ?? '';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={isEn ? 'Pro Digital Drawing Tablet' : 'لوحة الرسم الذكية'}
      dir={isRtl ? 'rtl' : 'ltr'}
      className={`fixed inset-0 z-[70] flex flex-col overflow-hidden transition-colors duration-200 ${
        isDarkPaper ? 'bg-[#0B1324] text-slate-100' : 'bg-[#F8FAFC] text-[#0F2942]'
      }`}
    >
      {/* TOP BAR */}
      <header
        className={`relative z-30 flex flex-wrap items-center justify-between gap-3 border-b px-4 py-2.5 backdrop-blur-xl transition-colors sm:px-6 ${
          isDarkPaper
            ? 'border-white/12 bg-slate-900/80 text-white'
            : 'border-[#0F2942]/10 bg-white/85 text-[#0F2942]'
        }`}
      >
        {/* Brand & Close */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              onClose();
            }}
            aria-label={isEn ? 'Close Drawing Tablet' : 'إغلاق لوحة الرسم'}
            className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-extrabold transition-all hover:scale-[1.02] focus-visible:outline-2 focus-visible:outline-offset-2 ${
              isDarkPaper
                ? 'border-white/15 bg-white/8 text-slate-200 hover:bg-white/15 focus-visible:outline-white'
                : 'border-[#0F2942]/15 bg-[#0F2942]/5 text-[#0F2942] hover:bg-[#0F2942]/10 focus-visible:outline-[#142D8C]'
            }`}
          >
            <X className="h-4 w-4" aria-hidden="true" />
            <span>{isEn ? 'Close' : 'إغلاق'}</span>
          </button>

          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#142D8C] to-[#00A884] text-white shadow-sm">
              <Pen className="h-4 w-4" aria-hidden="true" />
            </span>
            <div className="leading-tight">
              <h1 className="text-sm font-black sm:text-base">
                {isEn ? 'Pro Drawing Tablet' : 'لوحة الرسم الذكية'}
              </h1>
              <p
                className={`text-[11px] font-bold ${
                  isDarkPaper ? 'text-emerald-300/90' : 'text-[#007A65]'
                }`}
              >
                منصة المبدعين ARTDOM
              </p>
            </div>
          </div>
        </div>

        {/* History + Background Switcher + High-Res Save Button */}
        <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
          {/* Undo / Redo (up to 30 steps) + Clear */}
          <div
            className={`flex items-center gap-1 rounded-xl border p-1 ${
              isDarkPaper ? 'border-white/12 bg-white/5' : 'border-[#0F2942]/10 bg-[#0F2942]/4'
            }`}
          >
            <button
              type="button"
              onClick={handleUndo}
              disabled={!canUndo}
              title={isEn ? 'Undo (Ctrl+Z)' : 'تراجع (حتى 30 خطوة)'}
              aria-label={isEn ? 'Undo' : 'تراجع'}
              className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-bold transition-all disabled:cursor-not-allowed disabled:opacity-35 ${
                isDarkPaper ? 'hover:bg-white/10' : 'hover:bg-white'
              }`}
            >
              <Undo2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">{isEn ? 'Undo' : 'تراجع'}</span>
            </button>
            <button
              type="button"
              onClick={handleRedo}
              disabled={!canRedo}
              title={isEn ? 'Redo (Ctrl+Y)' : 'إعادة'}
              aria-label={isEn ? 'Redo' : 'إعادة'}
              className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-bold transition-all disabled:cursor-not-allowed disabled:opacity-35 ${
                isDarkPaper ? 'hover:bg-white/10' : 'hover:bg-white'
              }`}
            >
              <Redo2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">{isEn ? 'Redo' : 'إعادة'}</span>
            </button>
            <span
              aria-hidden="true"
              className={`mx-0.5 h-4 w-px ${isDarkPaper ? 'bg-white/15' : 'bg-[#0F2942]/12'}`}
            />
            <button
              type="button"
              onClick={handleClearCanvas}
              title={isEn ? 'Clear Canvas' : 'مسح اللوحة'}
              aria-label={isEn ? 'Clear Canvas' : 'مسح اللوحة'}
              className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-bold text-rose-500 transition-colors hover:bg-rose-500/12"
            >
              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">{isEn ? 'Clear' : 'مسح اللوحة'}</span>
            </button>
          </div>

          {/* Background Selector */}
          <div
            role="group"
            aria-label={isEn ? 'Canvas Background' : 'نمط الخلفية'}
            className={`hidden items-center gap-1 rounded-xl border p-1 md:flex ${
              isDarkPaper ? 'border-white/12 bg-white/5' : 'border-[#0F2942]/10 bg-[#0F2942]/4'
            }`}
          >
            {backgroundsList.map((bgOpt) => {
              const active = background === bgOpt.id;
              return (
                <button
                  key={bgOpt.id}
                  type="button"
                  onClick={() => handleSelectBackground(bgOpt.id)}
                  aria-pressed={active}
                  className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg px-2.5 py-1.5 text-xs font-bold transition-all ${
                    active
                      ? isDarkPaper
                        ? 'bg-white text-slate-900 shadow-sm'
                        : 'bg-[#142D8C] text-white shadow-sm'
                      : isDarkPaper
                        ? 'text-slate-300 hover:bg-white/10'
                        : 'text-[#334E68] hover:bg-white/80'
                  }`}
                >
                  {bgOpt.icon}
                  <span>{bgOpt.label}</span>
                </button>
              );
            })}
          </div>

          {/* Prominent High-Res Save Image Button */}
          <button
            type="button"
            onClick={handleExportPng}
            data-testid="drawing-tablet-save-btn"
            className="inline-flex items-center gap-2 whitespace-nowrap rounded-xl bg-gradient-to-l from-[#00A884] to-[#008F72] px-4 py-2 text-xs font-black text-white shadow-md transition-all hover:scale-[1.03] hover:shadow-lg active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00A884] sm:px-5 sm:text-sm"
          >
            <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{isEn ? 'Save Image' : 'حفظ الصورة'}</span>
          </button>
        </div>
      </header>

      {/* DRAWING STAGE */}
      <div
        ref={stageRef}
        className="relative flex-1 select-none overflow-hidden"
        style={{ touchAction: 'none' }}
      >
        {/* Layer 1: Background Paper */}
        <canvas
          ref={bgCanvasRef}
          className="pointer-events-none absolute inset-0 h-full w-full"
        />

        {/* Layer 2: Committed High-DPI Drawing Ink */}
        <canvas
          ref={committedCanvasRef}
          className="pointer-events-none absolute inset-0 h-full w-full"
        />

        {/* Layer 3: Live 60FPS Pointer Input Canvas */}
        <canvas
          ref={liveCanvasRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={finishActiveStroke}
          onPointerCancel={finishActiveStroke}
          style={{ touchAction: 'none' }}
          className={`absolute inset-0 h-full w-full select-none ${
            tool === 'eraser' ? 'cursor-cell' : 'cursor-crosshair'
          }`}
        />

        {/* Save Toast Notification */}
        {saveToastVisible && (
          <div
            role="status"
            aria-live="polite"
            className="pointer-events-none absolute top-4 left-1/2 z-40 flex -translate-x-1/2 items-center gap-2.5 rounded-2xl border border-emerald-400/40 bg-[#0F2942]/95 px-5 py-3 text-sm font-extrabold text-white shadow-2xl backdrop-blur-md transition-all"
          >
            <CheckCircle2 className="h-5 w-5 shrink-0 text-[#6CEAD6]" aria-hidden="true" />
            <span>{isEn ? 'Your sketch has been saved successfully!' : 'تم حفظ رسمتك بنجاح!'}</span>
          </div>
        )}

        {/* Mobile Background Switcher Pill Row (visible < md) */}
        <div
          className={`absolute top-3 left-1/2 z-20 flex -translate-x-1/2 items-center gap-1 rounded-2xl border p-1 shadow-lg backdrop-blur-xl transition-opacity md:hidden ${
            isDrawingActive ? 'pointer-events-none opacity-25' : 'opacity-100'
          } ${
            isDarkPaper
              ? 'border-white/15 bg-slate-900/75 text-white'
              : 'border-[#0F2942]/12 bg-white/80 text-[#0F2942]'
          }`}
        >
          {backgroundsList.map((bgOpt) => {
            const active = background === bgOpt.id;
            return (
              <button
                key={bgOpt.id}
                type="button"
                onClick={() => handleSelectBackground(bgOpt.id)}
                title={bgOpt.label}
                aria-label={bgOpt.label}
                className={`inline-flex items-center gap-1 rounded-xl px-2.5 py-1.5 text-[11px] font-bold transition-all ${
                  active
                    ? isDarkPaper
                      ? 'bg-white text-slate-900'
                      : 'bg-[#142D8C] text-white'
                    : 'opacity-75 hover:opacity-100'
                }`}
              >
                {bgOpt.icon}
                <span className="hidden sm:inline">{bgOpt.label}</span>
              </button>
            );
          })}
        </div>

        {/* FLOATING GLASSMORPHIC TOOLBAR DOCK */}
        <aside
          aria-label={isEn ? 'Drawing Tools' : 'أدوات الرسم'}
          className={`absolute bottom-4 left-1/2 z-30 w-[calc(100%-1.5rem)] max-w-4xl -translate-x-1/2 transition-all duration-200 ${
            isDrawingActive ? 'pointer-events-none opacity-35' : 'opacity-100'
          }`}
        >
          <div
            className={`rounded-3xl border shadow-2xl backdrop-blur-2xl transition-all duration-200 ${
              isDarkPaper
                ? 'border-white/15 bg-slate-900/78 text-white shadow-black/50'
                : 'border-white/85 bg-white/78 text-[#0F2942] shadow-[#0F2942]/15'
            }`}
          >
            {/* Dock Header / Collapse Bar */}
            <div className="flex items-center justify-between gap-3 px-4 py-2">
              <div className="flex items-center gap-2.5">
                <span
                  className="h-4 w-4 rounded-full border border-black/15 shadow-xs transition-transform"
                  style={{
                    backgroundColor: tool === 'eraser' ? 'transparent' : color,
                    borderStyle: tool === 'eraser' ? 'dashed' : 'solid',
                  }}
                />
                <span className="text-xs font-extrabold">{activeToolLabel}</span>
                <span
                  aria-hidden="true"
                  className={`text-xs ${isDarkPaper ? 'text-white/30' : 'text-[#0F2942]/25'}`}
                >
                  ·
                </span>
                <span className="font-mono text-xs font-bold tabular-nums" dir="ltr">
                  {strokeSize}px
                </span>
              </div>

              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setToolbarExpanded((prev) => !prev);
                }}
                aria-expanded={toolbarExpanded}
                className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1 text-xs font-extrabold transition-colors ${
                  isDarkPaper
                    ? 'bg-white/10 text-slate-200 hover:bg-white/20'
                    : 'bg-[#0F2942]/6 text-[#0F2942] hover:bg-[#0F2942]/12'
                }`}
              >
                {toolbarExpanded ? (
                  <>
                    <span>{isEn ? 'Collapse' : 'طي الشريط'}</span>
                    <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                  </>
                ) : (
                  <>
                    <span>{isEn ? 'Expand Tools' : 'توسيع الأدوات'}</span>
                    <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                  </>
                )}
              </button>
            </div>

            {/* Expandable Controls Body */}
            {toolbarExpanded && (
              <div
                className={`space-y-3 border-t px-4 pt-3 pb-3.5 ${
                  isDarkPaper ? 'border-white/10' : 'border-[#0F2942]/10'
                }`}
              >
                {/* Row 1: Pens + Rich Color Palette */}
                <div className="flex flex-wrap items-center justify-between gap-3">
                  {/* Drawing Tools */}
                  <div
                    role="group"
                    aria-label={isEn ? 'Pens and Eraser' : 'الأقلام والممحاة'}
                    className={`flex flex-wrap items-center gap-1.5 rounded-2xl border p-1 ${
                      isDarkPaper
                        ? 'border-white/12 bg-white/5'
                        : 'border-[#0F2942]/10 bg-[#0F2942]/4'
                    }`}
                  >
                    {toolsList.map((tItem) => {
                      const active = tool === tItem.id;
                      return (
                        <button
                          key={tItem.id}
                          type="button"
                          onClick={() => {
                            soundEngine.playClick();
                            setTool(tItem.id);
                          }}
                          aria-pressed={active}
                          className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl px-3 py-2 text-xs font-extrabold transition-all duration-150 ${
                            active
                              ? 'scale-[1.03] bg-gradient-to-l from-[#142D8C] to-[#00A884] text-white shadow-md'
                              : isDarkPaper
                                ? 'text-slate-200 hover:bg-white/10'
                                : 'text-[#334E68] hover:bg-white'
                          }`}
                        >
                          {tItem.icon}
                          <span>{tItem.label}</span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Rich Color Palette + Custom Color Picker */}
                  <div
                    role="group"
                    aria-label={isEn ? 'Color Palette' : 'لوحة الألوان'}
                    className="flex flex-wrap items-center gap-2"
                  >
                    {RICH_COLOR_PALETTE.map((swatch) => {
                      const isSelected =
                        tool !== 'eraser' && color.toLowerCase() === swatch.hex.toLowerCase();
                      return (
                        <button
                          key={swatch.id}
                          type="button"
                          onClick={() => {
                            soundEngine.playClick();
                            setColor(swatch.hex);
                            if (tool === 'eraser') setTool('pen');
                          }}
                          title={isEn ? swatch.labelEn : swatch.labelAr}
                          aria-label={isEn ? swatch.labelEn : swatch.labelAr}
                          aria-pressed={isSelected}
                          style={{
                            backgroundColor: swatch.hex,
                            boxShadow: isSelected
                              ? `0 0 0 3px ${isDarkPaper ? '#0F172A' : '#FFFFFF'}, 0 0 0 5px ${swatch.hex}, 0 4px 14px ${swatch.glow}`
                              : undefined,
                          }}
                          className={`h-7 w-7 rounded-full border transition-all duration-150 hover:scale-110 ${
                            swatch.hex === '#FFFFFF'
                              ? 'border-slate-300'
                              : 'border-black/15'
                          } ${isSelected ? 'scale-[1.15]' : 'scale-100'}`}
                        />
                      );
                    })}

                    {/* Custom Color Picker */}
                    <label
                      title={isEn ? 'Custom Color Picker' : 'منتقي ألوان حر'}
                      aria-label={isEn ? 'Custom Color Picker' : 'منتقي ألوان حر'}
                      className={`relative flex h-7 w-7 cursor-pointer items-center justify-center overflow-hidden rounded-full border transition-transform duration-150 hover:scale-110 ${
                        isCustomColorActive && tool !== 'eraser'
                          ? 'scale-[1.15] border-white ring-2 ring-[#00A884] ring-offset-2'
                          : 'border-black/15'
                      }`}
                      style={{
                        background: isCustomColorActive
                          ? color
                          : 'conic-gradient(from 0deg, #ef4444, #eab308, #10b981, #0ea5e9, #8b5cf6, #ec4899, #ef4444)',
                      }}
                    >
                      <input
                        type="color"
                        value={isCustomColorActive ? color : customColor}
                        onChange={(e) => {
                          const nextHex = e.target.value;
                          setCustomColor(nextHex);
                          setColor(nextHex);
                          if (tool === 'eraser') setTool('pen');
                        }}
                        className="sr-only"
                      />
                    </label>
                  </div>
                </div>

                {/* Row 2: Interactive Stroke Size Control (5 Quick Presets + 1-60px Slider + Live Preview Dot) */}
                <div
                  className={`flex flex-wrap items-center justify-between gap-3 rounded-2xl border px-3.5 py-2 ${
                    isDarkPaper
                      ? 'border-white/10 bg-white/5'
                      : 'border-[#0F2942]/8 bg-[#0F2942]/3'
                  }`}
                >
                  {/* 5 Quick Preset Sizes */}
                  <div className="flex items-center gap-1.5">
                    <span className="text-[11px] font-bold opacity-75">
                      {isEn ? 'Presets:' : 'أحجام سريعة:'}
                    </span>
                    <div className="flex items-center gap-1.5">
                      {QUICK_STROKE_SIZES.map((preset) => {
                        const isSelected = strokeSize === preset;
                        // Visual proportional circle diameter (clamped neatly inside 34px button)
                        const dotPx = Math.max(3, Math.min(24, Math.round(preset * 0.78)));
                        return (
                          <button
                            key={preset}
                            type="button"
                            onClick={() => {
                              soundEngine.playClick();
                              setStrokeSize(preset);
                            }}
                            title={`${preset}px`}
                            aria-label={`${isEn ? 'Stroke size' : 'حجم الخط'} ${preset}px`}
                            aria-pressed={isSelected}
                            className={`flex h-9 w-9 items-center justify-center rounded-xl border transition-all duration-150 ${
                              isSelected
                                ? 'scale-105 border-[#00A884] bg-[#00A884]/15 shadow-sm'
                                : isDarkPaper
                                  ? 'border-white/12 bg-white/5 hover:bg-white/12'
                                  : 'border-[#0F2942]/12 bg-white/90 hover:border-[#00A884]'
                            }`}
                          >
                            <span
                              className="rounded-full transition-colors"
                              style={{
                                width: `${dotPx}px`,
                                height: `${dotPx}px`,
                                backgroundColor:
                                  tool === 'eraser'
                                    ? isDarkPaper
                                      ? '#E2E8F0'
                                      : '#475569'
                                    : color === '#FFFFFF' && !isDarkPaper
                                      ? '#CBD5E1'
                                      : color,
                              }}
                            />
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Smooth Range Slider (1px - 60px) + Live Stroke Preview Dot */}
                  <div className="flex flex-1 items-center gap-3 min-w-[220px]">
                    <label
                      htmlFor="artdom-stroke-slider"
                      className="whitespace-nowrap text-[11px] font-bold opacity-80"
                    >
                      {isEn ? 'Size' : 'الحجم'}
                    </label>
                    <input
                      id="artdom-stroke-slider"
                      type="range"
                      min={1}
                      max={60}
                      step={1}
                      value={strokeSize}
                      onChange={(e) => setStrokeSize(Number(e.target.value))}
                      className="h-2 flex-1 cursor-pointer accent-[#00A884]"
                    />
                    <span
                      className="w-11 text-center font-mono text-xs font-extrabold tabular-nums"
                      dir="ltr"
                    >
                      {strokeSize}px
                    </span>

                    {/* Live Stroke Preview Dot */}
                    <div
                      title={isEn ? 'Live Stroke Preview' : 'معاينة حية للخط'}
                      aria-label={isEn ? 'Live Stroke Preview' : 'معاينة حية للخط'}
                      className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border transition-colors ${
                        isDarkPaper
                          ? 'border-white/15 bg-[#0B1324]'
                          : 'border-[#0F2942]/12 bg-white'
                      }`}
                    >
                      <span
                        className="rounded-full transition-all duration-75"
                        style={{
                          width: `${strokeSize}px`,
                          height: `${strokeSize}px`,
                          opacity: tool === 'highlighter' ? 0.38 : tool === 'pencil' ? 0.78 : 1,
                          backgroundColor: tool === 'eraser' ? 'transparent' : color,
                          border:
                            tool === 'eraser'
                              ? `2px dashed ${isDarkPaper ? '#94A3B8' : '#475569'}`
                              : color === '#FFFFFF' && !isDarkPaper
                                ? '1px solid #CBD5E1'
                                : undefined,
                        }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}
