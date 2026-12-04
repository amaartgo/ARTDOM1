import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import type { CursorLookAngles } from '../utils/saWidgetDrag';
import {
  blendSARobotPoseTargets,
  computeSARobotPoseTargets,
  drawNextPoseFromBag,
  getPixarMotionDuration,
  getPosePoolForState,
  lerpAngle,
  resolveSAAnimationState,
  smoothstep,
  type SAAnimationInput,
  type SAAnimationState,
  type SAExtendedPoseId,
  type SAEyeExpression,
  type SARobotMood,
} from '../utils/saRobotAnimation';

export type { SARobotMood, SAAnimationState, SAEyeExpression };

export interface SAKnockSyncState {
  cycleStartPerfMs: number;
  getHandTipScreenPos: (() => { x: number; y: number } | null) | null;
}

export interface SAInteractivePoseTrigger {
  poseId: SAExtendedPoseId;
  seq: number;
  durationSec?: number;
}

export interface SARobot3DProps {
  mood: SARobotMood;
  isOpen: boolean;
  isLoading: boolean;
  isSpeaking: boolean;
  isTyping: boolean;
  isHovered: boolean;
  isDragging: boolean;
  celebrateTrigger?: number;
  encourageTrigger?: number;
  knockTrigger?: number;
  interactiveTrigger?: SAInteractivePoseTrigger | null;
  isKnocking?: boolean;
  onEnterKnockMode?: () => boolean | void;
  knockSyncRef?: React.MutableRefObject<SAKnockSyncState>;
  dragTilt: { x: number; y: number };
  lookAngles: CursorLookAngles;
  size?: number;
  className?: string;
}

interface DynamicStateRef {
  mood: SARobotMood;
  isOpen: boolean;
  isLoading: boolean;
  isSpeaking: boolean;
  isTyping: boolean;
  isHovered: boolean;
  isDragging: boolean;
  isKnocking: boolean;
  dragTiltX: number;
  dragTiltY: number;
  headYaw: number;
  headPitch: number;
  bodyYaw: number;
  celebrateBurstTime: number;
  celebrateVersion: number;
  encourageVersion: number;
  knockVersion: number;
  interactivePose: SAInteractivePoseTrigger | null;
  welcomeWaveTime: number;
  onEnterKnockMode?: () => boolean | void;
  knockSyncRef?: React.MutableRefObject<SAKnockSyncState>;
}

const FALLBACK_MASCOT_SRC = '/assets/sa-mascot.png';

function detectSoftwareWebGL(): boolean {
  try {
    const probeCanvas = document.createElement('canvas');
    const gl = probeCanvas.getContext('webgl2') || probeCanvas.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

function hasWebGLSupport(): boolean {
  try {
    const c = document.createElement('canvas');
    const gl = c.getContext('webgl2') || c.getContext('webgl');
    if (!gl) return false;
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return true;
  } catch {
    return false;
  }
}

/**
 * Splits a LatheGeometry cleanly along the exact vertical plane x = 0 so
 * x < 0 receives material index 0 (Pink) and x >= 0 receives material index 1 (Blue).
 * Using an even radial segment count ensures vertices lie right on x = 0 for a razor-sharp seam.
 */
function createSplitLatheGeometry(
  profile: THREE.Vector2[],
  radialSegments = 32,
): THREE.BufferGeometry {
  const segs = radialSegments % 2 === 0 ? radialSegments : radialSegments + 1;
  const geom = new THREE.LatheGeometry(profile, segs);
  const index = geom.getIndex();
  const pos = geom.getAttribute('position');

  if (!index || !pos) return geom;

  const leftIndices: number[] = [];
  const rightIndices: number[] = [];

  for (let i = 0; i < index.count; i += 3) {
    const a = index.getX(i);
    const b = index.getX(i + 1);
    const c = index.getX(i + 2);
    const cx = (pos.getX(a) + pos.getX(b) + pos.getX(c)) / 3;
    if (cx < 0) {
      leftIndices.push(a, b, c);
    } else {
      rightIndices.push(a, b, c);
    }
  }

  const combined = new Uint32Array(leftIndices.length + rightIndices.length);
  combined.set(leftIndices, 0);
  combined.set(rightIndices, leftIndices.length);

  geom.setIndex(new THREE.BufferAttribute(combined, 1));
  geom.clearGroups();
  geom.addGroup(0, leftIndices.length, 0);
  geom.addGroup(leftIndices.length, rightIndices.length, 1);
  geom.computeVertexNormals();
  return geom;
}

/**
 * Generates crisp procedural CanvasTextures (SRGB albedo + linear grayscale bump)
 * for the embossed split-color "SA" emblem curved onto the robot's chest.
 */
function createSAEmblemTextures(maxAnisotropy: number): {
  colorMap: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
} {
  const width = 512;
  const height = 256;

  const colorCanvas = document.createElement('canvas');
  colorCanvas.width = width;
  colorCanvas.height = height;
  const ctx = colorCanvas.getContext('2d');

  if (ctx) {
    ctx.clearRect(0, 0, width, height);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '900 206px "Cairo", "Arial Black", system-ui, sans-serif';
    ctx.lineJoin = 'round';

    // Crisp 3D drop bevel shadow behind both letters
    ctx.save();
    ctx.fillStyle = 'rgba(10, 16, 32, 0.72)';
    ctx.fillText('S', 174, 146);
    ctx.fillText('A', 338, 146);
    ctx.restore();

    // Letter "S" (Rich vibrant pink with crisp dark outline)
    const sGrad = ctx.createLinearGradient(110, 30, 235, 225);
    sGrad.addColorStop(0, '#FF80C8');
    sGrad.addColorStop(0.5, '#EC2F94');
    sGrad.addColorStop(1, '#A80F66');
    ctx.lineWidth = 22;
    ctx.strokeStyle = '#2B0D28';
    ctx.strokeText('S', 172, 134);
    ctx.fillStyle = sGrad;
    ctx.fillText('S', 172, 134);
    ctx.lineWidth = 4;
    ctx.strokeStyle = 'rgba(255, 210, 236, 0.72)';
    ctx.strokeText('S', 172, 134);

    // Letter "A" (Rich vibrant azure-cyan with crisp dark outline)
    const aGrad = ctx.createLinearGradient(270, 30, 395, 225);
    aGrad.addColorStop(0, '#6CE0FF');
    aGrad.addColorStop(0.5, '#0F8CE8');
    aGrad.addColorStop(1, '#074B94');
    ctx.lineWidth = 22;
    ctx.strokeStyle = '#0A1E3D';
    ctx.strokeText('A', 338, 134);
    ctx.fillStyle = aGrad;
    ctx.fillText('A', 338, 134);
    ctx.lineWidth = 4;
    ctx.strokeStyle = 'rgba(200, 244, 255, 0.78)';
    ctx.strokeText('A', 338, 134);
  }

  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = width;
  bumpCanvas.height = height;
  const bCtx = bumpCanvas.getContext('2d');
  if (bCtx) {
    bCtx.fillStyle = '#000000';
    bCtx.fillRect(0, 0, width, height);
    bCtx.textAlign = 'center';
    bCtx.textBaseline = 'middle';
    bCtx.font = '900 206px "Cairo", "Arial Black", system-ui, sans-serif';
    bCtx.fillStyle = '#FFFFFF';
    bCtx.fillText('S', 172, 134);
    bCtx.fillText('A', 338, 134);
  }

  const colorMap = new THREE.CanvasTexture(colorCanvas);
  colorMap.colorSpace = THREE.SRGBColorSpace;
  colorMap.anisotropy = maxAnisotropy;
  colorMap.needsUpdate = true;

  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.colorSpace = THREE.NoColorSpace;
  bumpMap.anisotropy = maxAnisotropy;
  bumpMap.needsUpdate = true;

  return { colorMap, bumpMap };
}

function createContactShadowTexture(): THREE.CanvasTexture {
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(size / 2, size / 2, 4, size / 2, size / 2, size / 2);
    grad.addColorStop(0, 'rgba(15, 30, 56, 0.45)');
    grad.addColorStop(0.55, 'rgba(15, 30, 56, 0.18)');
    grad.addColorStop(1, 'rgba(15, 30, 56, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/** Procedural 3D plump heart geometry for Heart Eyes celebratory expression */
function createHeartEyeGeometry(): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape();
  shape.moveTo(0, -0.095);
  shape.bezierCurveTo(0.015, -0.09, 0.115, -0.025, 0.115, 0.042);
  shape.bezierCurveTo(0.115, 0.095, 0.068, 0.115, 0.032, 0.105);
  shape.bezierCurveTo(0.012, 0.098, 0.002, 0.082, 0, 0.068);
  shape.bezierCurveTo(-0.002, 0.082, -0.012, 0.098, -0.032, 0.105);
  shape.bezierCurveTo(-0.068, 0.115, -0.115, 0.095, -0.115, 0.042);
  shape.bezierCurveTo(-0.115, -0.025, -0.015, -0.09, 0, -0.095);

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.018,
    bevelEnabled: true,
    bevelThickness: 0.008,
    bevelSize: 0.006,
    bevelSegments: 3,
    curveSegments: 14,
  });
  geo.center();
  return geo;
}

/** Procedural 3D 5-point radiant star geometry for Star Eyes celebratory expression */
function createStarEyeGeometry(): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape();
  const outerR = 0.112;
  const innerR = 0.048;
  const spikes = 5;
  for (let i = 0; i < spikes * 2; i++) {
    const r = i % 2 === 0 ? outerR : innerR;
    const angle = (i * Math.PI) / spikes + Math.PI / 2;
    const x = Math.cos(angle) * r;
    const y = Math.sin(angle) * r;
    if (i === 0) shape.moveTo(x, y);
    else shape.lineTo(x, y);
  }
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.016,
    bevelEnabled: true,
    bevelThickness: 0.006,
    bevelSize: 0.004,
    bevelSegments: 2,
  });
  geo.center();
  return geo;
}

/** Procedural 3D joyful squinting crescent (^_^) geometry */
function createHappyArcGeometry(): THREE.TubeGeometry {
  const curve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.092, -0.028, 0),
    new THREE.Vector3(-0.048, 0.032, 0.006),
    new THREE.Vector3(0, 0.052, 0.008),
    new THREE.Vector3(0.048, 0.032, 0.006),
    new THREE.Vector3(0.092, -0.028, 0),
  ]);
  return new THREE.TubeGeometry(curve, 18, 0.02, 10, false);
}

/** Procedural 3D dizzy spiral geometry for stunned/wrong-answer spins */
function createDizzySpiralGeometry(): THREE.TubeGeometry {
  const pts: THREE.Vector3[] = [];
  const turns = 2.15;
  const steps = 34;
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const angle = t * turns * Math.PI * 2;
    const radius = 0.012 + t * 0.094;
    pts.push(new THREE.Vector3(Math.cos(angle) * radius, Math.sin(angle) * radius, 0));
  }
  const curve = new THREE.CatmullRomCurve3(pts);
  return new THREE.TubeGeometry(curve, 36, 0.013, 8, false);
}

export function SARobot3D({
  mood,
  isOpen,
  isLoading,
  isSpeaking,
  isTyping,
  isHovered,
  isDragging,
  celebrateTrigger = 0,
  encourageTrigger = 0,
  knockTrigger = 0,
  interactiveTrigger = null,
  isKnocking = false,
  onEnterKnockMode,
  knockSyncRef,
  dragTilt,
  lookAngles,
  size = 112,
  className = '',
}: SARobot3DProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [webglReady, setWebglReady] = useState<boolean>(() =>
    typeof window !== 'undefined' ? hasWebGLSupport() : true,
  );

  const stateRef = useRef<DynamicStateRef>({
    mood,
    isOpen,
    isLoading,
    isSpeaking,
    isTyping,
    isHovered,
    isDragging,
    isKnocking,
    dragTiltX: dragTilt.x,
    dragTiltY: dragTilt.y,
    headYaw: lookAngles.headYaw,
    headPitch: lookAngles.headPitch,
    bodyYaw: lookAngles.bodyYaw,
    celebrateBurstTime: 0,
    celebrateVersion: 0,
    encourageVersion: 0,
    knockVersion: 0,
    interactivePose: interactiveTrigger,
    welcomeWaveTime: 2.6,
    onEnterKnockMode,
    knockSyncRef,
  });

  const prevMoodRef = useRef<SARobotMood>(mood);
  const prevCelebrateTriggerRef = useRef<number>(celebrateTrigger);
  const prevEncourageTriggerRef = useRef<number>(encourageTrigger);
  const prevKnockTriggerRef = useRef<number>(knockTrigger);

  // Sync React props into mutable ref without tearing down the WebGL context
  useEffect(() => {
    const s = stateRef.current;
    const becameCelebratory =
      (mood === 'celebrate' || mood === 'streak' || mood === 'victory') &&
      prevMoodRef.current !== mood;
    const becameEncourage =
      (mood === 'encourage' || mood === 'oops') && prevMoodRef.current !== mood;
    const triggeredByAnswer = celebrateTrigger !== prevCelebrateTriggerRef.current;
    const triggeredByWrong = encourageTrigger !== prevEncourageTriggerRef.current;
    const triggeredByKnock = knockTrigger !== prevKnockTriggerRef.current;
    prevMoodRef.current = mood;
    prevCelebrateTriggerRef.current = celebrateTrigger;
    prevEncourageTriggerRef.current = encourageTrigger;
    prevKnockTriggerRef.current = knockTrigger;

    s.mood = mood;
    s.isOpen = isOpen;
    s.isLoading = isLoading;
    s.isSpeaking = isSpeaking;
    s.isTyping = isTyping;
    s.isHovered = isHovered;
    s.isDragging = isDragging;
    s.isKnocking = isKnocking;
    s.onEnterKnockMode = onEnterKnockMode;
    s.knockSyncRef = knockSyncRef;
    s.dragTiltX = dragTilt.x;
    s.dragTiltY = dragTilt.y;
    s.headYaw = lookAngles.headYaw;
    s.headPitch = lookAngles.headPitch;
    s.bodyYaw = lookAngles.bodyYaw;
    s.interactivePose = interactiveTrigger;
    if (becameCelebratory || triggeredByAnswer) {
      s.celebrateBurstTime = 2.8;
      s.celebrateVersion += 1;
    }
    if (becameEncourage || triggeredByWrong) {
      s.encourageVersion += 1;
    }
    if (triggeredByKnock) {
      s.knockVersion += 1;
    }
  }, [
    mood,
    isOpen,
    isLoading,
    isSpeaking,
    isTyping,
    isHovered,
    isDragging,
    isKnocking,
    onEnterKnockMode,
    knockSyncRef,
    celebrateTrigger,
    encourageTrigger,
    knockTrigger,
    interactiveTrigger,
    dragTilt.x,
    dragTilt.y,
    lookAngles.headYaw,
    lookAngles.headPitch,
    lookAngles.bodyYaw,
  ]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container || !webglReady) return;

    let disposed = false;
    const isSoftwareGl = detectSoftwareWebGL();
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglReady(false);
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 0.96;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(size, size, false);
    renderer.setClearColor(0x000000, 0);

    const canvas = renderer.domElement;
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.display = 'block';
    canvas.style.pointerEvents = 'none';
    canvas.setAttribute('aria-hidden', 'true');
    container.innerHTML = '';
    container.appendChild(canvas);

    const scene = new THREE.Scene();

    // Studio PBR environment reflections via RoomEnvironment
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envRenderTarget = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envRenderTarget.texture;
    roomEnv.dispose();
    pmremGenerator.dispose();

    // Generous vertical framing so boots, shadow, raised waving hand, AND top antenna orb never clip
    const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 25);
    camera.position.set(0, 0.68, 5.25);
    camera.lookAt(0, 0.64, 0);

    // Balanced studio 3-point + pink/cyan rim lighting without blowing out saturation
    const hemiLight = new THREE.HemisphereLight(0xdaf3ff, 0x2a183d, 0.62);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff7ec, 1.15);
    keyLight.position.set(2.4, 3.8, 3.6);
    scene.add(keyLight);

    const pinkRim = new THREE.DirectionalLight(0xff42ab, 0.95);
    pinkRim.position.set(-3.2, 1.8, -1.6);
    scene.add(pinkRim);

    const cyanRim = new THREE.DirectionalLight(0x16c8ff, 0.95);
    cyanRim.position.set(3.2, 1.8, -1.6);
    scene.add(cyanRim);

    // Track disposable GPU resources cleanly
    const geometries: THREE.BufferGeometry[] = [];
    const materials: THREE.Material[] = [];
    const textures: THREE.Texture[] = [];

    const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => {
      geometries.push(g);
      return g;
    };
    const trackMat = <T extends THREE.Material>(m: T): T => {
      materials.push(m);
      return m;
    };
    const trackTex = <T extends THREE.Texture>(t: T): T => {
      textures.push(t);
      return t;
    };

    // Signature glossy lacquer materials matching the official vibrant Pink/Blue SA robot
    const pinkShellMat = trackMat(
      new THREE.MeshPhysicalMaterial({
        color: 0xe83392,
        roughness: 0.27,
        metalness: 0.08,
        clearcoat: 0.68,
        clearcoatRoughness: 0.18,
        envMapIntensity: 0.68,
      }),
    );

    const blueShellMat = trackMat(
      new THREE.MeshPhysicalMaterial({
        color: 0x0f8de8,
        roughness: 0.27,
        metalness: 0.08,
        clearcoat: 0.68,
        clearcoatRoughness: 0.18,
        envMapIntensity: 0.68,
      }),
    );

    const gunmetalMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x3b4659,
        roughness: 0.36,
        metalness: 0.78,
        envMapIntensity: 0.95,
      }),
    );

    const darkRubberMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x2b3342,
        roughness: 0.78,
        metalness: 0.16,
      }),
    );

    const visorSocketMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x101624,
        roughness: 0.26,
        metalness: 0.3,
      }),
    );

    const pupilMat = trackMat(
      new THREE.MeshPhysicalMaterial({
        color: 0x060912,
        roughness: 0.08,
        metalness: 0.08,
        clearcoat: 1.0,
      }),
    );

    const pinkEyeGlowMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0xff62dc,
        emissive: 0xff1ec2,
        emissiveIntensity: 1.85,
        roughness: 0.15,
        metalness: 0.04,
      }),
    );

    const cyanEyeGlowMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x4ae8ff,
        emissive: 0x00c8ff,
        emissiveIntensity: 1.85,
        roughness: 0.15,
        metalness: 0.04,
      }),
    );

    const catchlightMat = trackMat(
      new THREE.MeshBasicMaterial({ color: 0xffffff }),
    );

    const heartEyeMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0xff459e,
        emissive: 0xff1774,
        emissiveIntensity: 2.1,
        roughness: 0.14,
        metalness: 0.05,
      }),
    );

    const starEyeMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0xffe46b,
        emissive: 0xffae00,
        emissiveIntensity: 2.05,
        roughness: 0.16,
        metalness: 0.12,
      }),
    );

    const smileMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x0e1420,
        roughness: 0.4,
        metalness: 0.1,
      }),
    );

    const seamMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x222b3d,
        roughness: 0.5,
        metalness: 0.4,
      }),
    );

    const maxAniso = renderer.capabilities.getMaxAnisotropy();
    const { colorMap: saColorMap, bumpMap: saBumpMap } = createSAEmblemTextures(maxAniso);
    trackTex(saColorMap);
    trackTex(saBumpMap);

    const saBadgeMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0xffffff,
        map: saColorMap,
        bumpMap: saBumpMap,
        bumpScale: 0.032,
        transparent: true,
        alphaTest: 0.1,
        roughness: 0.34,
        metalness: 0.06,
        envMapIntensity: 0.45,
        polygonOffset: true,
        polygonOffsetFactor: -1,
        polygonOffsetUnits: -1,
      }),
    );

    // =========================================================================
    // Composite 3D Robot Hierarchy (Bottom-Center Grounded Pivot)
    // =========================================================================
    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // Soft floating ground contact shadow
    const shadowTex = trackTex(createContactShadowTexture());
    const shadowMat = trackMat(
      new THREE.MeshBasicMaterial({
        map: shadowTex,
        transparent: true,
        opacity: 0.55,
        depthWrite: false,
      }),
    );
    const shadowMesh = new THREE.Mesh(trackGeo(new THREE.CircleGeometry(0.56, 28)), shadowMat);
    shadowMesh.rotation.x = -Math.PI / 2;
    shadowMesh.position.set(0, -0.68, 0);
    scene.add(shadowMesh);

    const bodyPivot = new THREE.Group();
    rootGroup.add(bodyPivot);

    // --- 1. Sculpted Split Pink/Blue Torso ---
    const torsoGroup = new THREE.Group();
    torsoGroup.position.set(0, 0.02, 0);
    bodyPivot.add(torsoGroup);

    const torsoProfile: THREE.Vector2[] = [
      new THREE.Vector2(0.0, 0.0),
      new THREE.Vector2(0.16, 0.02),
      new THREE.Vector2(0.32, 0.11),
      new THREE.Vector2(0.42, 0.25),
      new THREE.Vector2(0.45, 0.42),
      new THREE.Vector2(0.43, 0.58),
      new THREE.Vector2(0.36, 0.71),
      new THREE.Vector2(0.24, 0.78),
      new THREE.Vector2(0.0, 0.79),
    ];
    const torsoGeo = trackGeo(createSplitLatheGeometry(torsoProfile, 32));
    const torsoMesh = new THREE.Mesh(torsoGeo, [pinkShellMat, blueShellMat]);
    torsoGroup.add(torsoMesh);

    // Curved embossed "SA" chest badge snugly wrapping the front chest curve
    const badgeGeo = trackGeo(
      new THREE.CylinderGeometry(0.464, 0.454, 0.4, 24, 1, true, -0.74, 1.48),
    );
    const badgeMesh = new THREE.Mesh(badgeGeo, saBadgeMat);
    badgeMesh.position.set(0, 0.43, 0.008);
    torsoGroup.add(badgeMesh);

    // Chest shoulder accent rivets & waist line ring
    const rivetGeo = trackGeo(new THREE.CylinderGeometry(0.042, 0.046, 0.03, 16));
    rivetGeo.rotateX(Math.PI / 2);
    const leftRivet = new THREE.Mesh(rivetGeo, gunmetalMat);
    leftRivet.position.set(-0.27, 0.62, 0.31);
    leftRivet.rotation.y = -0.52;
    torsoGroup.add(leftRivet);

    const rightRivet = new THREE.Mesh(rivetGeo, gunmetalMat);
    rightRivet.position.set(0.27, 0.62, 0.31);
    rightRivet.rotation.y = 0.52;
    torsoGroup.add(rightRivet);

    // --- 2. Corrugated Metallic Neck ---
    const neckGroup = new THREE.Group();
    neckGroup.position.set(0, 0.79, 0);
    torsoGroup.add(neckGroup);

    const neckCore = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.155, 0.175, 0.12, 20)),
      gunmetalMat,
    );
    neckCore.position.y = 0.05;
    neckGroup.add(neckCore);

    const neckRingGeo = trackGeo(new THREE.TorusGeometry(0.165, 0.018, 10, 24));
    neckRingGeo.rotateX(Math.PI / 2);
    for (let i = 0; i < 2; i++) {
      const ring = new THREE.Mesh(neckRingGeo, seamMat);
      ring.position.y = 0.03 + i * 0.045;
      neckGroup.add(ring);
    }

    // --- 3. Sculpted Split Pink/Blue Head + Glowing Eyes + Antenna ---
    const headGroup = new THREE.Group();
    headGroup.position.set(0, 0.11, 0);
    neckGroup.add(headGroup);

    const headProfile: THREE.Vector2[] = [
      new THREE.Vector2(0.0, 0.0),
      new THREE.Vector2(0.26, 0.02),
      new THREE.Vector2(0.43, 0.1),
      new THREE.Vector2(0.51, 0.25),
      new THREE.Vector2(0.52, 0.4),
      new THREE.Vector2(0.47, 0.55),
      new THREE.Vector2(0.35, 0.67),
      new THREE.Vector2(0.18, 0.74),
      new THREE.Vector2(0.0, 0.76),
    ];
    const headGeo = trackGeo(createSplitLatheGeometry(headProfile, 32));
    const headMesh = new THREE.Mesh(headGeo, [pinkShellMat, blueShellMat]);
    headGroup.add(headMesh);

    // Side Ear Cups (Pink left, Blue right)
    const earOuterGeo = trackGeo(new THREE.CylinderGeometry(0.13, 0.145, 0.08, 22));
    earOuterGeo.rotateZ(Math.PI / 2);
    const earInnerRingGeo = trackGeo(new THREE.TorusGeometry(0.095, 0.016, 10, 22));
    earInnerRingGeo.rotateY(Math.PI / 2);

    const leftEar = new THREE.Mesh(earOuterGeo, pinkShellMat);
    leftEar.position.set(-0.5, 0.36, 0);
    headGroup.add(leftEar);
    const leftEarRing = new THREE.Mesh(earInnerRingGeo, seamMat);
    leftEarRing.position.set(-0.535, 0.36, 0);
    headGroup.add(leftEarRing);

    const rightEar = new THREE.Mesh(earOuterGeo, blueShellMat);
    rightEar.position.set(0.5, 0.36, 0);
    headGroup.add(rightEar);
    const rightEarRing = new THREE.Mesh(earInnerRingGeo, seamMat);
    rightEarRing.position.set(0.535, 0.36, 0);
    headGroup.add(rightEarRing);

    // Top Antenna Stem + Split Pink/Blue Glowing Orb
    const antennaGroup = new THREE.Group();
    antennaGroup.position.set(0, 0.75, 0);
    headGroup.add(antennaGroup);

    const antennaBase = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.065, 0.085, 0.04, 16)),
      gunmetalMat,
    );
    antennaBase.position.y = 0.015;
    antennaGroup.add(antennaBase);

    const antennaStem = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.024, 0.028, 0.18, 14)),
      gunmetalMat,
    );
    antennaStem.position.y = 0.11;
    antennaGroup.add(antennaStem);

    const orbProfile: THREE.Vector2[] = [];
    for (let i = 0; i <= 14; i++) {
      const t = (i / 14) * Math.PI;
      orbProfile.push(new THREE.Vector2(Math.sin(t) * 0.09, -Math.cos(t) * 0.09));
    }
    const antennaOrbGeo = trackGeo(createSplitLatheGeometry(orbProfile, 24));
    const antennaOrbMesh = new THREE.Mesh(antennaOrbGeo, [pinkShellMat, blueShellMat]);
    antennaOrbMesh.position.y = 0.25;
    antennaGroup.add(antennaOrbMesh);

    // Recessed Dark Eye Sockets & Luminous Pink / Cyan Eyes + Procedural 3D Expressions
    const sharedHeartEyeGeo = trackGeo(createHeartEyeGeometry());
    const sharedStarEyeGeo = trackGeo(createStarEyeGeometry());
    const sharedHappyArcGeo = trackGeo(createHappyArcGeometry());
    const sharedDizzySpiralGeo = trackGeo(createDizzySpiralGeometry());
    const sharedXBarGeo = trackGeo(new THREE.CapsuleGeometry(0.017, 0.145, 4, 8));
    const sharedEyelidGeo = trackGeo(new THREE.BoxGeometry(0.28, 0.12, 0.055));

    interface EyeRig {
      eyeGroup: THREE.Group;
      normalGroup: THREE.Group;
      pupilGroup: THREE.Group;
      heartMesh: THREE.Mesh;
      starMesh: THREE.Mesh;
      happyArcMesh: THREE.Mesh;
      dizzyMesh: THREE.Mesh;
      xGroup: THREE.Group;
      eyelidMesh: THREE.Mesh;
      side: -1 | 1;
    }

    const buildEye = (xPos: number, glowMat: THREE.Material): EyeRig => {
      const side: -1 | 1 = xPos < 0 ? -1 : 1;
      const eyeGroup = new THREE.Group();
      eyeGroup.position.set(xPos, 0.37, 0.465);
      eyeGroup.rotation.y = side * 0.22;

      const socket = new THREE.Mesh(
        trackGeo(new THREE.CylinderGeometry(0.152, 0.158, 0.068, 24)),
        visorSocketMat,
      );
      socket.rotation.x = Math.PI / 2;
      socket.position.z = -0.015;
      eyeGroup.add(socket);

      // Default signature SA luminous eye (100% preserved)
      const normalGroup = new THREE.Group();
      eyeGroup.add(normalGroup);

      const glowRing = new THREE.Mesh(
        trackGeo(new THREE.TorusGeometry(0.108, 0.025, 14, 28)),
        glowMat,
      );
      glowRing.position.z = 0.018;
      normalGroup.add(glowRing);

      const pupilGroup = new THREE.Group();
      normalGroup.add(pupilGroup);

      const pupil = new THREE.Mesh(
        trackGeo(new THREE.SphereGeometry(0.095, 20, 16)),
        pupilMat,
      );
      pupil.scale.set(1, 1, 0.45);
      pupil.position.z = 0.008;
      pupilGroup.add(pupil);

      const catchLarge = new THREE.Mesh(
        trackGeo(new THREE.SphereGeometry(0.028, 12, 10)),
        catchlightMat,
      );
      catchLarge.position.set(0.036, 0.036, 0.048);
      pupilGroup.add(catchLarge);

      const catchSmall = new THREE.Mesh(
        trackGeo(new THREE.SphereGeometry(0.013, 10, 8)),
        catchlightMat,
      );
      catchSmall.position.set(-0.03, -0.032, 0.048);
      pupilGroup.add(catchSmall);

      // Subtle movable upper eyelid for sad / focused expressions (hidden in normal state)
      const eyelidMesh = new THREE.Mesh(sharedEyelidGeo, visorSocketMat);
      eyelidMesh.position.set(0, 0.16, 0.036);
      eyelidMesh.visible = false;
      normalGroup.add(eyelidMesh);

      // Heart Eye 3D overlay (hidden by default)
      const heartMesh = new THREE.Mesh(sharedHeartEyeGeo, heartEyeMat);
      heartMesh.position.set(0, 0.004, 0.026);
      heartMesh.scale.setScalar(0.001);
      heartMesh.visible = false;
      eyeGroup.add(heartMesh);

      // Star Eye 3D overlay (hidden by default)
      const starMesh = new THREE.Mesh(sharedStarEyeGeo, starEyeMat);
      starMesh.position.set(0, 0, 0.026);
      starMesh.scale.setScalar(0.001);
      starMesh.visible = false;
      eyeGroup.add(starMesh);

      // Happy Arc (^_^) 3D overlay (hidden by default)
      const happyArcMesh = new THREE.Mesh(sharedHappyArcGeo, glowMat);
      happyArcMesh.position.set(0, -0.008, 0.028);
      happyArcMesh.scale.setScalar(0.001);
      happyArcMesh.visible = false;
      eyeGroup.add(happyArcMesh);

      // Dizzy Spiral 3D overlay (hidden by default)
      const dizzyMesh = new THREE.Mesh(sharedDizzySpiralGeo, glowMat);
      dizzyMesh.position.set(0, 0, 0.026);
      dizzyMesh.scale.setScalar(0.001);
      dizzyMesh.visible = false;
      eyeGroup.add(dizzyMesh);

      // X-Stunned 3D overlay for dramatic collapse / faint (hidden by default)
      const xGroup = new THREE.Group();
      xGroup.position.set(0, 0, 0.028);
      const xBarA = new THREE.Mesh(sharedXBarGeo, glowMat);
      xBarA.rotation.z = Math.PI / 4;
      const xBarB = new THREE.Mesh(sharedXBarGeo, glowMat);
      xBarB.rotation.z = -Math.PI / 4;
      xGroup.add(xBarA, xBarB);
      xGroup.scale.setScalar(0.001);
      xGroup.visible = false;
      eyeGroup.add(xGroup);

      headGroup.add(eyeGroup);
      return {
        eyeGroup,
        normalGroup,
        pupilGroup,
        heartMesh,
        starMesh,
        happyArcMesh,
        dizzyMesh,
        xGroup,
        eyelidMesh,
        side,
      };
    };

    const leftEyeRig = buildEye(-0.185, pinkEyeGlowMat);
    const rightEyeRig = buildEye(0.185, cyanEyeGlowMat);
    const eyeRigs = [leftEyeRig, rightEyeRig] as const;

    // Cute Curved Smile (centered in local pivot so scale.y smoothly transitions between grin, neutral, and cute pout)
    const smilePivot = new THREE.Group();
    smilePivot.position.set(0, 0.182, 0.49);
    headGroup.add(smilePivot);

    const smileCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.11, 0.023, -0.015),
      new THREE.Vector3(-0.055, -0.012, 0.005),
      new THREE.Vector3(0.0, -0.022, 0.012),
      new THREE.Vector3(0.055, -0.012, 0.005),
      new THREE.Vector3(0.11, 0.023, -0.015),
    ]);
    const smileMesh = new THREE.Mesh(
      trackGeo(new THREE.TubeGeometry(smileCurve, 18, 0.017, 10, false)),
      smileMat,
    );
    smilePivot.add(smileMesh);

    // --- 4. Left Arm (Pink Side — Relaxed & Expressive Gesture Arm) ---
    const leftArmGroup = new THREE.Group();
    leftArmGroup.position.set(-0.46, 0.61, 0.0);
    torsoGroup.add(leftArmGroup);

    const shoulderGeo = trackGeo(new THREE.SphereGeometry(0.095, 18, 14));
    const upperJointGeo = trackGeo(new THREE.CylinderGeometry(0.052, 0.056, 0.18, 14));
    const forearmGeo = trackGeo(new THREE.CylinderGeometry(0.092, 0.072, 0.24, 18));
    const palmGeo = trackGeo(new THREE.SphereGeometry(0.075, 16, 12));
    const fingerGeo = trackGeo(new THREE.CapsuleGeometry(0.02, 0.055, 6, 10));

    leftArmGroup.add(new THREE.Mesh(shoulderGeo, pinkShellMat));

    const leftUpper = new THREE.Mesh(upperJointGeo, gunmetalMat);
    leftUpper.position.set(-0.07, -0.11, 0);
    leftUpper.rotation.z = -0.38;
    leftArmGroup.add(leftUpper);

    const leftForearmPivot = new THREE.Group();
    leftForearmPivot.position.set(-0.12, -0.2, 0.02);
    leftArmGroup.add(leftForearmPivot);

    const leftForearm = new THREE.Mesh(forearmGeo, pinkShellMat);
    leftForearm.position.set(-0.03, -0.1, 0.02);
    leftForearm.rotation.z = -0.18;
    leftForearmPivot.add(leftForearm);

    const leftPalm = new THREE.Mesh(palmGeo, pinkShellMat);
    leftPalm.scale.set(0.95, 1.05, 0.72);
    leftPalm.position.set(-0.045, -0.245, 0.03);
    leftForearmPivot.add(leftPalm);

    for (let f = -1; f <= 1; f++) {
      const finger = new THREE.Mesh(fingerGeo, pinkShellMat);
      finger.position.set(-0.045 + f * 0.035, -0.315, 0.045);
      finger.rotation.x = 0.35;
      leftForearmPivot.add(finger);
    }

    // --- 5. Right Arm (Blue Side — Signature Raised Waving Arm!) ---
    const rightArmGroup = new THREE.Group();
    rightArmGroup.position.set(0.46, 0.61, 0.0);
    torsoGroup.add(rightArmGroup);

    rightArmGroup.add(new THREE.Mesh(shoulderGeo, blueShellMat));

    const rightUpper = new THREE.Mesh(upperJointGeo, gunmetalMat);
    rightUpper.position.set(0.11, -0.04, 0.02);
    rightUpper.rotation.z = 1.25;
    rightArmGroup.add(rightUpper);

    const rightForearmPivot = new THREE.Group();
    rightForearmPivot.position.set(0.2, -0.06, 0.04);
    rightArmGroup.add(rightForearmPivot);

    const rightForearm = new THREE.Mesh(forearmGeo, blueShellMat);
    rightForearm.position.set(0.06, 0.13, 0.02);
    rightForearm.rotation.z = -0.34;
    rightForearmPivot.add(rightForearm);

    const rightHandGroup = new THREE.Group();
    rightHandGroup.position.set(0.11, 0.27, 0.03);
    rightHandGroup.rotation.z = -0.24;
    rightForearmPivot.add(rightHandGroup);

    const rightPalm = new THREE.Mesh(palmGeo, blueShellMat);
    rightPalm.scale.set(1.05, 0.98, 0.62);
    rightHandGroup.add(rightPalm);

    // 4 splayed waving fingers + thumb on the iconic blue hand
    const fingerSpecs = [
      { x: -0.075, y: 0.02, rz: 0.72, s: 0.85 }, // thumb
      { x: -0.046, y: 0.085, rz: 0.24, s: 0.95 },
      { x: -0.01, y: 0.102, rz: 0.05, s: 1.05 },
      { x: 0.028, y: 0.095, rz: -0.14, s: 0.98 },
      { x: 0.062, y: 0.072, rz: -0.34, s: 0.84 },
    ];
    for (const spec of fingerSpecs) {
      const fMesh = new THREE.Mesh(fingerGeo, blueShellMat);
      fMesh.position.set(spec.x, spec.y, 0.005);
      fMesh.rotation.z = spec.rz;
      fMesh.scale.setScalar(spec.s);
      rightHandGroup.add(fMesh);
    }

    // --- 6. Left & Right Legs (Articulated Gunmetal Knees + Flared Pink/Blue Boots) ---
    const hipJointGeo = trackGeo(new THREE.CylinderGeometry(0.068, 0.064, 0.16, 16));
    const bootGreaveGeo = trackGeo(new THREE.CylinderGeometry(0.095, 0.138, 0.28, 20));
    const shoeToeGeo = trackGeo(new THREE.SphereGeometry(0.132, 18, 14));
    const soleGeo = trackGeo(new THREE.CylinderGeometry(0.136, 0.142, 0.045, 20));
    const ankleBoltGeo = trackGeo(new THREE.CylinderGeometry(0.036, 0.036, 0.025, 14));
    ankleBoltGeo.rotateZ(Math.PI / 2);

    const buildLeg = (xPos: number, shellMat: THREE.Material) => {
      const legGroup = new THREE.Group();
      legGroup.position.set(xPos, 0.08, 0);

      const hip = new THREE.Mesh(hipJointGeo, gunmetalMat);
      hip.position.y = -0.1;
      legGroup.add(hip);

      // Articulated knee pivot placed at y = -0.18 with exact local offset compensation
      // so at kneePivot.rotation.x === 0 the silhouette is 100% identical to rest geometry.
      const kneePivot = new THREE.Group();
      kneePivot.position.set(0, -0.18, 0);
      legGroup.add(kneePivot);

      const greave = new THREE.Mesh(bootGreaveGeo, shellMat);
      greave.position.y = -0.14;
      kneePivot.add(greave);

      const toe = new THREE.Mesh(shoeToeGeo, shellMat);
      toe.scale.set(0.96, 0.68, 1.18);
      toe.position.set(0, -0.27, 0.045);
      kneePivot.add(toe);

      const sole = new THREE.Mesh(soleGeo, darkRubberMat);
      sole.scale.set(1.0, 1.0, 1.24);
      sole.position.set(0, -0.32, 0.035);
      kneePivot.add(sole);

      const bolt = new THREE.Mesh(ankleBoltGeo, gunmetalMat);
      bolt.position.set(xPos < 0 ? -0.13 : 0.13, -0.24, 0.0);
      kneePivot.add(bolt);

      bodyPivot.add(legGroup);
      return { legGroup, kneePivot };
    };

    const { legGroup: leftLegGroup, kneePivot: leftKneePivot } = buildLeg(-0.21, pinkShellMat);
    const { legGroup: rightLegGroup, kneePivot: rightKneePivot } = buildLeg(0.21, blueShellMat);

    // --- 7. Celebratory 3D Floating Sparkle Stars ---
    const sparkleGroup = new THREE.Group();
    sparkleGroup.position.set(0, 0.65, 0);
    scene.add(sparkleGroup);

    const sparkleGeo = trackGeo(new THREE.OctahedronGeometry(0.055, 0));
    const sparkleColors = [0xff60c4, 0x38e2ff, 0xfacc15, 0xff60c4, 0x38e2ff, 0xfacc15];
    const sparkles: THREE.Mesh[] = sparkleColors.map((hex) => {
      const mat = trackMat(
        new THREE.MeshBasicMaterial({ color: hex, transparent: true, opacity: 0 }),
      );
      const mesh = new THREE.Mesh(sparkleGeo, mat);
      sparkleGroup.add(mesh);
      return mesh;
    });

    // Pre-warm shaders on GPU (skip on software WebGL per threejs skill)
    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // =========================================================================
    // Continuous Interactive Animation Loop (Software-WebGL Safe with afterDraw)
    // =========================================================================
    let frameId = 0;
    let isTimeoutFrame = false;
    let lastNow = performance.now();
    let elapsed = 0;
    let blinkTimer = 2.8;
    let blinkProgress = 0;

    function afterDraw(cb: () => void) {
      if (disposed) return;
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (typeof gl.fenceSync === 'function') {
        const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
        gl.flush();
        const poll = () => {
          if (disposed) {
            if (sync) gl.deleteSync(sync);
            return;
          }
          const status = sync ? gl.getSyncParameter(sync, gl.SYNC_STATUS) : gl.SIGNALED;
          if (status === gl.UNSIGNALED) {
            isTimeoutFrame = true;
            frameId = window.setTimeout(poll, 5);
          } else {
            if (sync) gl.deleteSync(sync);
            isTimeoutFrame = true;
            frameId = window.setTimeout(cb, 80);
          }
        };
        isTimeoutFrame = true;
        frameId = window.setTimeout(poll, 5);
      } else {
        isTimeoutFrame = true;
        frameId = window.setTimeout(cb, 90);
      }
    }

    let lastAnimState: SAAnimationState | '' = '';
    let lastPoseAttr = '';
    let lastEyeAttr = '';

    // Autonomous 90-pose shuffle-bag scheduler for continuous natural liveliness
    const poseBags: Record<
      'idle' | 'thinking' | 'explaining' | 'celebrating' | 'encourage',
      SAExtendedPoseId[]
    > = {
      idle: [],
      thinking: [],
      explaining: [],
      celebrating: [],
      encourage: [],
    };
    const lastPoseByState: Partial<Record<SAAnimationState, SAExtendedPoseId>> = {};
    let activeState: SAAnimationState | '' = '';
    let activePoseId: SAExtendedPoseId | null = null;
    let activePoseStartedAt = 0;
    let nextPoseSwitchAt = 2.6;
    let prevPoseState: SAAnimationState | null = null;
    let prevPoseId: SAExtendedPoseId | null = null;
    let prevPoseStartedAt = 0;
    let blendDuration = 0.52;
    let lastCelebrateVersion = stateRef.current.celebrateVersion;
    let lastEncourageVersion = stateRef.current.encourageVersion;
    let lastKnockVersion = stateRef.current.knockVersion;
    let lastInteractiveSeq = stateRef.current.interactivePose?.seq ?? 0;
    let knockTapElapsed = 99;
    let wasKnocking = stateRef.current.isKnocking;
    let cachedChatDirectionX: -1 | 1 = -1;

    const detectChatDirection = (): -1 | 1 => {
      try {
        const panel = document.querySelector('[data-testid="sa-chat-panel"]');
        if (!panel) return document.dir === 'ltr' ? -1 : 1;
        const panelRect = panel.getBoundingClientRect();
        const robotRect = container.getBoundingClientRect();
        const panelCenterX = panelRect.left + panelRect.width * 0.5;
        const robotCenterX = robotRect.left + robotRect.width * 0.5;
        return panelCenterX < robotCenterX ? -1 : 1;
      } catch {
        return -1;
      }
    };

    const computeHoldDuration = (state: SAAnimationState, poseId: SAExtendedPoseId | null): number => {
      const pixarDuration = getPixarMotionDuration(poseId);
      if (pixarDuration !== null) {
        return pixarDuration;
      }
      if (state === 'idle') {
        if (
          poseId === 'idle_quick_wave_right' ||
          poseId === 'idle_quick_wave_left' ||
          poseId === 'idle_spontaneous_friendly_wave'
        ) {
          return 2.8;
        }
        if (poseId === 'idle_light_stretch' || poseId === 'idle_big_yawn_stretch') {
          return 3.85;
        }
        if (poseId === 'idle_tiny_twirl_hover') {
          return 2.65;
        }
        if (poseId === 'idle_peekaboo_shy_duck' || poseId === 'idle_dust_off_chest_pride') {
          return 3.5;
        }
        return 3.6 + Math.random() * 2.2;
      }
      if (state === 'thinking') {
        return 3.4 + Math.random() * 1.4;
      }
      if (state === 'explaining') {
        return 2.9 + Math.random() * 1.1;
      }
      if (state === 'celebrating') {
        if (
          poseId === 'celebrate_excited_spin_360' ||
          poseId === 'celebrate_jump_360_air_spin'
        ) {
          return 1.75;
        }
        if (poseId === 'celebrate_backflip_tuck_cheer') {
          return 2.05;
        }
        if (poseId === 'celebrate_confetti_bow_ta_da') {
          return 2.4;
        }
        return 2.2 + Math.random() * 0.8;
      }
      if (state === 'encourage') {
        if (poseId === 'wrong_dramatic_collapse_dust_off') {
          return 4.3;
        }
        if (poseId === 'wrong_deflate_sigh_reinflate') {
          return 4.0;
        }
        if (poseId === 'wrong_dramatic_faint_sway') {
          return 3.6;
        }
        return 3.4 + Math.random() * 0.8;
      }
      return 4.0;
    };

    const schedulePoseForState = (nextState: SAAnimationState, nowElapsed: number, isStateChange: boolean) => {
      const pool = getPosePoolForState(nextState);
      prevPoseState = activeState || null;
      prevPoseId = activePoseId;
      prevPoseStartedAt = activePoseStartedAt;

      if (
        pool &&
        (nextState === 'idle' ||
          nextState === 'thinking' ||
          nextState === 'explaining' ||
          nextState === 'celebrating' ||
          nextState === 'encourage')
      ) {
        // On initial calm idle entry, briefly show classic idle before cycling the 30-pose idle pool
        if (nextState === 'idle' && isStateChange && activeState === '') {
          activePoseId = null;
          nextPoseSwitchAt = nowElapsed + 2.4;
        } else {
          let picked = drawNextPoseFromBag(
            pool,
            poseBags[nextState],
            lastPoseByState[nextState] ?? null,
          );
          if (
            picked === 'idle_dynamic_screen_knock' &&
            (stateRef.current.isOpen ||
              stateRef.current.isDragging ||
              stateRef.current.mood !== 'idle' ||
              !stateRef.current.onEnterKnockMode)
          ) {
            picked = drawNextPoseFromBag(pool, poseBags[nextState], picked);
            if (picked === 'idle_dynamic_screen_knock') {
              picked = pool[0];
            }
          }
          activePoseId = picked;
          lastPoseByState[nextState] = picked;
          if (picked === 'idle_dynamic_screen_knock') {
            const entered = stateRef.current.onEnterKnockMode?.();
            if (entered === false) {
              picked = drawNextPoseFromBag(pool, poseBags[nextState], picked);
              if (picked === 'idle_dynamic_screen_knock') {
                picked = pool[0];
              }
              activePoseId = picked;
              lastPoseByState[nextState] = picked;
              nextPoseSwitchAt = nowElapsed + computeHoldDuration(nextState, picked);
            } else {
              nextPoseSwitchAt = nowElapsed + 999999;
              knockTapElapsed = 99;
            }
          } else {
            nextPoseSwitchAt = nowElapsed + computeHoldDuration(nextState, picked);
          }
        }
        if (nextState === 'explaining') {
          cachedChatDirectionX = detectChatDirection();
        }
      } else {
        activePoseId = null;
        nextPoseSwitchAt = nowElapsed + 999;
      }

      activeState = nextState;
      activePoseStartedAt = nowElapsed;
      blendDuration =
        nextState === 'celebrating' || nextState === 'encourage'
          ? 0.32
          : isStateChange
            ? 0.44
            : 0.58;
    };

    const tick = () => {
      if (disposed) return;
      const now = performance.now();
      const dt = Math.min(0.05, Math.max(0.001, (now - lastNow) / 1000));
      lastNow = now;
      if (!prefersReducedMotion) {
        elapsed += dt;
      }

      const s = stateRef.current;

      if (s.welcomeWaveTime > 0) {
        s.welcomeWaveTime = Math.max(0, s.welcomeWaveTime - dt);
      }
      if (s.celebrateBurstTime > 0) {
        s.celebrateBurstTime = Math.max(0, s.celebrateBurstTime - dt);
      }

      // 1. Natural blinking cycle (every 2.6–4.8s)
      blinkTimer -= dt;
      if (blinkTimer <= 0 && !prefersReducedMotion) {
        blinkProgress += dt * 11.5;
        if (blinkProgress >= Math.PI) {
          blinkProgress = 0;
          blinkTimer = 2.6 + (Math.sin(elapsed * 1.7) * 0.5 + 0.5) * 2.2;
        }
      }
      const blinkScaleY =
        blinkProgress > 0 ? Math.max(0.09, 1 - Math.sin(blinkProgress) * 0.91) : 1;

      // 2. Context-aware state resolution & 40-pose autonomous scheduler
      const baseInput: SAAnimationInput = {
        mood: s.mood,
        isOpen: s.isOpen,
        isLoading: s.isLoading,
        isSpeaking: s.isSpeaking,
        isTyping: s.isTyping,
        isHovered: s.isHovered,
        isDragging: s.isDragging,
        welcomeWaveActive: s.welcomeWaveTime > 0,
        celebrateBurstActive: s.celebrateBurstTime > 0,
        dragTiltX: s.dragTiltX,
        dragTiltY: s.dragTiltY,
        lookAngles: {
          headYaw: s.headYaw,
          headPitch: s.headPitch,
          bodyYaw: s.bodyYaw,
        },
        chatDirectionX: cachedChatDirectionX,
      };

      const resolvedState = resolveSAAnimationState(baseInput);
      const celebrateTriggeredNow = s.celebrateVersion !== lastCelebrateVersion;
      if (celebrateTriggeredNow) {
        lastCelebrateVersion = s.celebrateVersion;
      }
      const encourageTriggeredNow = s.encourageVersion !== lastEncourageVersion;
      if (encourageTriggeredNow) {
        lastEncourageVersion = s.encourageVersion;
      }
      if (!prefersReducedMotion) {
        knockTapElapsed += dt;
      }

      const knockTriggeredNow = s.knockVersion !== lastKnockVersion;
      if (knockTriggeredNow) {
        lastKnockVersion = s.knockVersion;
        knockTapElapsed = 0;
      }

      const interactiveSeqNow = s.interactivePose?.seq ?? 0;
      const interactiveTriggeredNow = interactiveSeqNow !== lastInteractiveSeq;
      if (interactiveTriggeredNow) {
        lastInteractiveSeq = interactiveSeqNow;
      }

      const syncCycleStart = s.knockSyncRef?.current?.cycleStartPerfMs ?? 0;
      const syncedKnockTapElapsed =
        syncCycleStart > 0 ? Math.max(0, (now - syncCycleStart) / 1000) : knockTapElapsed;

      const keepPersistentKnock =
        s.isKnocking && !s.isDragging && s.mood === 'idle' && !s.isOpen;

      if (keepPersistentKnock) {
        if (activePoseId !== 'idle_dynamic_screen_knock') {
          prevPoseState = activeState || null;
          prevPoseId = activePoseId;
          prevPoseStartedAt = activePoseStartedAt;
          activeState = 'idle';
          activePoseId = 'idle_dynamic_screen_knock';
          lastPoseByState.idle = 'idle_dynamic_screen_knock';
          activePoseStartedAt = elapsed;
          knockTapElapsed = 99;
          blendDuration = 0.36;
        }
        nextPoseSwitchAt = elapsed + 999999;
      } else if (wasKnocking && !s.isKnocking) {
        if (resolvedState === 'idle') {
          prevPoseState = activeState || null;
          prevPoseId = activePoseId;
          prevPoseStartedAt = activePoseStartedAt;
          activeState = 'idle';
          activePoseId = null;
          activePoseStartedAt = elapsed;
          blendDuration = 0.44;
          nextPoseSwitchAt = elapsed + 2.8;
        } else {
          schedulePoseForState(resolvedState, elapsed, true);
        }
      } else if (knockTriggeredNow) {
        prevPoseState = activeState || null;
        prevPoseId = activePoseId;
        prevPoseStartedAt = activePoseStartedAt;
        activeState = 'idle';
        activePoseId = 'idle_dynamic_screen_knock';
        activePoseStartedAt = elapsed;
        blendDuration = 0.36;
        nextPoseSwitchAt = elapsed + 999999;
      } else if (
        interactiveTriggeredNow &&
        !s.isKnocking &&
        !s.isDragging &&
        (resolvedState === 'idle' || resolvedState === 'waving') &&
        s.interactivePose
      ) {
        prevPoseState = activeState || resolvedState;
        prevPoseId = activePoseId;
        prevPoseStartedAt = activePoseStartedAt;
        activeState = resolvedState;
        activePoseId = s.interactivePose.poseId;
        lastPoseByState.idle = s.interactivePose.poseId;
        activePoseStartedAt = elapsed;
        blendDuration = 0.28;
        nextPoseSwitchAt =
          elapsed +
          (s.interactivePose.durationSec ?? getPixarMotionDuration(s.interactivePose.poseId) ?? 2.4);
      } else if (resolvedState !== activeState) {
        schedulePoseForState(resolvedState, elapsed, true);
      } else if (celebrateTriggeredNow && resolvedState === 'celebrating') {
        schedulePoseForState('celebrating', elapsed, false);
      } else if (encourageTriggeredNow && resolvedState === 'encourage') {
        schedulePoseForState('encourage', elapsed, false);
      } else if (!prefersReducedMotion && elapsed >= nextPoseSwitchAt) {
        schedulePoseForState(resolvedState, elapsed, false);
      }
      wasKnocking = s.isKnocking;

      const poseElapsed = Math.max(0, elapsed - activePoseStartedAt);
      const currentTarget = computeSARobotPoseTargets(
        {
          ...baseInput,
          activePoseId,
          poseElapsed,
          knockTapElapsed:
            activePoseId === 'idle_dynamic_screen_knock' ? syncedKnockTapElapsed : undefined,
        },
        elapsed,
      );

      // Smooth crossfade between previous pose and current pose for zero-snap transitions
      let pose = currentTarget;
      if (prevPoseState && poseElapsed < blendDuration && !prefersReducedMotion) {
        const blendAlpha = smoothstep(0, blendDuration, poseElapsed);
        const prevInput: SAAnimationInput = {
          ...baseInput,
          isDragging: prevPoseState === 'dragging',
          celebrateBurstActive: prevPoseState === 'celebrating',
          mood:
            prevPoseState === 'celebrating'
              ? 'celebrate'
              : prevPoseState === 'encourage'
                ? 'encourage'
                : prevPoseState === 'curious'
                  ? 'curious'
                  : 'idle',
          isLoading: prevPoseState === 'thinking',
          isTyping: prevPoseState === 'thinking',
          isSpeaking: prevPoseState === 'explaining',
          welcomeWaveActive: prevPoseState === 'waving',
          isHovered: prevPoseState === 'waving',
          activePoseId: prevPoseId,
          poseElapsed: Math.max(0, elapsed - prevPoseStartedAt),
        };
        const prevTarget = computeSARobotPoseTargets(prevInput, elapsed);
        pose = blendSARobotPoseTargets(prevTarget, currentTarget, blendAlpha);
      }

      if (pose.state !== lastAnimState) {
        lastAnimState = pose.state;
        container.dataset.saAnim = pose.state;
      }
      if (pose.poseId !== lastPoseAttr) {
        lastPoseAttr = pose.poseId;
        container.dataset.saPose = pose.poseId;
      }
      if (pose.eyeExpression !== lastEyeAttr) {
        lastEyeAttr = pose.eyeExpression;
        container.dataset.saEye = pose.eyeExpression;
      }

      // 3. Silky-smooth frame-rate-independent exponential easing across all joints
      const isKnockPose = activePoseId === 'idle_dynamic_screen_knock';
      const isKnockContactFrame =
        isKnockPose &&
        syncCycleStart > 0 &&
        syncedKnockTapElapsed >= 0 &&
        syncedKnockTapElapsed < 1.15 &&
        Math.abs((syncedKnockTapElapsed % 0.23) - 0.12) < 0.055;
      const dampHead = 1 - Math.exp(-8.5 * dt);
      const dampArms = isKnockPose ? 1 - Math.exp(-48.0 * dt) : 1 - Math.exp(-6.6 * dt);
      const dampKnockStrike = isKnockContactFrame ? Math.max(dampArms, 0.92) : dampArms;
      const dampBody = 1 - Math.exp(-6.0 * dt);
      const dampKnockBody = isKnockPose ? Math.max(dampBody, 1 - Math.exp(-18.0 * dt)) : dampBody;
      const dampSpin = 1 - Math.exp(-10.5 * dt);

      rootGroup.position.x = THREE.MathUtils.lerp(rootGroup.position.x, pose.rootX, dampBody);
      rootGroup.position.y = THREE.MathUtils.lerp(rootGroup.position.y, pose.rootY, dampBody);
      rootGroup.rotation.y = lerpAngle(rootGroup.rotation.y, pose.spinYaw, dampSpin);
      rootGroup.rotation.x = lerpAngle(rootGroup.rotation.x, pose.flipPitch, dampSpin);

      torsoGroup.scale.x = THREE.MathUtils.lerp(torsoGroup.scale.x, pose.torsoScaleX, dampBody);
      torsoGroup.scale.y = THREE.MathUtils.lerp(torsoGroup.scale.y, pose.torsoScaleY, dampBody);
      torsoGroup.scale.z = THREE.MathUtils.lerp(torsoGroup.scale.z, pose.torsoScaleX, dampBody);

      bodyPivot.rotation.y = THREE.MathUtils.lerp(bodyPivot.rotation.y, pose.bodyYaw, dampKnockBody);
      bodyPivot.rotation.x = THREE.MathUtils.lerp(bodyPivot.rotation.x, pose.bodyPitch, dampKnockBody);
      bodyPivot.rotation.z = THREE.MathUtils.lerp(bodyPivot.rotation.z, pose.bodyRoll, dampKnockBody);

      headGroup.rotation.y = THREE.MathUtils.lerp(
        headGroup.rotation.y,
        pose.headYaw - bodyPivot.rotation.y * 0.5,
        dampHead,
      );
      headGroup.rotation.x = THREE.MathUtils.lerp(headGroup.rotation.x, pose.headPitch, dampHead);
      headGroup.rotation.z = THREE.MathUtils.lerp(headGroup.rotation.z, pose.headRoll, dampHead);

      // Antenna springy follow-through + expressive tilt & spin angles
      antennaGroup.rotation.z = THREE.MathUtils.lerp(
        antennaGroup.rotation.z,
        pose.antennaZ + Math.sin(elapsed * 3.6) * 0.06 - bodyPivot.rotation.z * 0.7 - headGroup.rotation.z * 0.35,
        dampArms,
      );
      antennaGroup.rotation.x = THREE.MathUtils.lerp(
        antennaGroup.rotation.x,
        pose.antennaX + Math.cos(elapsed * 3.1) * 0.04 - headGroup.rotation.x * 0.25,
        dampArms,
      );
      antennaGroup.rotation.y = lerpAngle(antennaGroup.rotation.y, pose.antennaY, dampArms);

      // Left (Pink) arm & elbow smooth interpolation
      leftArmGroup.rotation.x = THREE.MathUtils.lerp(leftArmGroup.rotation.x, pose.leftArmX, dampArms);
      leftArmGroup.rotation.y = THREE.MathUtils.lerp(leftArmGroup.rotation.y, pose.leftArmY, dampArms);
      leftArmGroup.rotation.z = THREE.MathUtils.lerp(leftArmGroup.rotation.z, pose.leftArmZ, dampArms);
      leftForearmPivot.rotation.x = THREE.MathUtils.lerp(
        leftForearmPivot.rotation.x,
        pose.leftForearmX,
        dampArms,
      );
      leftForearmPivot.rotation.z = THREE.MathUtils.lerp(
        leftForearmPivot.rotation.z,
        pose.leftForearmZ,
        dampArms,
      );

      // Right (Blue) arm, elbow, wrist & forward Z-depth glass contact interpolation
      rightArmGroup.position.z = THREE.MathUtils.lerp(
        rightArmGroup.position.z,
        pose.rightShoulderForwardZ,
        dampKnockStrike,
      );
      rightArmGroup.rotation.x = THREE.MathUtils.lerp(
        rightArmGroup.rotation.x,
        pose.rightArmX,
        dampKnockStrike,
      );
      rightArmGroup.rotation.y = THREE.MathUtils.lerp(rightArmGroup.rotation.y, pose.rightArmY, dampArms);
      rightArmGroup.rotation.z = THREE.MathUtils.lerp(rightArmGroup.rotation.z, pose.rightArmZ, dampArms);
      rightForearmPivot.rotation.x = THREE.MathUtils.lerp(
        rightForearmPivot.rotation.x,
        pose.rightForearmX,
        dampKnockStrike,
      );
      rightForearmPivot.rotation.z = THREE.MathUtils.lerp(
        rightForearmPivot.rotation.z,
        pose.rightForearmZ,
        dampArms,
      );
      rightHandGroup.position.y = THREE.MathUtils.lerp(
        rightHandGroup.position.y,
        0.27 + pose.rightHandOffsetY,
        dampKnockStrike,
      );
      rightHandGroup.position.z = THREE.MathUtils.lerp(
        rightHandGroup.position.z,
        0.03 + pose.rightHandForwardZ,
        dampKnockStrike,
      );
      const nextHandScale = THREE.MathUtils.lerp(
        rightHandGroup.scale.x,
        pose.rightHandScale,
        dampKnockStrike,
      );
      rightHandGroup.scale.setScalar(nextHandScale);
      rightHandGroup.rotation.z = THREE.MathUtils.lerp(
        rightHandGroup.rotation.z,
        pose.rightHandZ,
        isKnockPose ? dampKnockStrike : dampHead,
      );

      // Articulated hips & knees smooth interpolation
      leftLegGroup.rotation.x = THREE.MathUtils.lerp(leftLegGroup.rotation.x, pose.leftLegX, dampHead);
      leftLegGroup.rotation.z = THREE.MathUtils.lerp(leftLegGroup.rotation.z, pose.leftLegZ, dampHead);
      leftKneePivot.rotation.x = THREE.MathUtils.lerp(leftKneePivot.rotation.x, pose.leftKneeX, dampHead);
      rightLegGroup.rotation.x = THREE.MathUtils.lerp(rightLegGroup.rotation.x, pose.rightLegX, dampHead);
      rightLegGroup.rotation.z = THREE.MathUtils.lerp(rightLegGroup.rotation.z, pose.rightLegZ, dampHead);
      rightKneePivot.rotation.x = THREE.MathUtils.lerp(rightKneePivot.rotation.x, pose.rightKneeX, dampHead);

      // Eyes blink, subtle cursor pupil tracking, procedural 3D expressions & dynamic smile
      const isKnockingEyeLock = s.isKnocking || pose.poseId === 'idle_dynamic_screen_knock';
      const expr: SAEyeExpression = isKnockingEyeLock ? 'normal' : pose.eyeExpression;
      const heartPulse = 1 + Math.sin(elapsed * 8.4) * 0.11;
      const starPulse = 1 + Math.sin(elapsed * 10.2) * 0.1;
      const pupilTrackX = THREE.MathUtils.clamp(s.headYaw * 0.022, -0.015, 0.015);
      const pupilTrackY = THREE.MathUtils.clamp(-s.headPitch * 0.024, -0.014, 0.014);

      for (let i = 0; i < eyeRigs.length; i++) {
        const rig = eyeRigs[i];
        const isRight = rig.side > 0;

        // Determine active expression per eye (wink_right closes only right eye into happy arc)
        const wantHeart = expr === 'heart';
        const wantStar = expr === 'star';
        const wantHappy =
          expr === 'happy' || expr === 'shy' || (expr === 'wink_right' && isRight);
        const wantDizzy = expr === 'dizzy';
        const wantX = expr === 'x_stunned';
        const wantNormal = !wantHeart && !wantStar && !wantHappy && !wantDizzy && !wantX;

        // Smooth scale morphing between normal eyes and procedural 3D expression overlays
        // Hard-lock eyeScale = 1 and pupilScale = 1 during isKnocking (zero surprise widening)
        const normalScale = isKnockingEyeLock
          ? 1
          : THREE.MathUtils.lerp(rig.normalGroup.scale.x, wantNormal ? 1 : 0.001, dampHead);
        const eyeScale = isKnockingEyeLock ? 1 : pose.eyeScale;
        const normalFocusSquash = isKnockingEyeLock
          ? 1
          : expr === 'focused'
            ? 0.78
            : expr === 'sad'
              ? 0.92
              : 1;
        rig.normalGroup.scale.set(
          normalScale * eyeScale,
          normalScale * blinkScaleY * normalFocusSquash * eyeScale,
          normalScale * eyeScale,
        );
        rig.normalGroup.visible = normalScale > 0.03;

        // Preserve mouse eye tracking on pupils while locking pupilScale = 1 (no dilation)
        const targetPupilScale = 1;
        const nextPupilScale = isKnockingEyeLock
          ? 1
          : THREE.MathUtils.lerp(rig.pupilGroup.scale.x, targetPupilScale, dampHead);
        rig.pupilGroup.scale.setScalar(nextPupilScale);
        rig.pupilGroup.position.x = THREE.MathUtils.lerp(
          rig.pupilGroup.position.x,
          pupilTrackX,
          dampHead,
        );
        rig.pupilGroup.position.y = THREE.MathUtils.lerp(
          rig.pupilGroup.position.y,
          pupilTrackY,
          dampHead,
        );

        // Subtle tilted upper eyelid for adorable sad or focused eyes
        const wantLid = wantNormal && (expr === 'sad' || expr === 'focused');
        const targetLidY = expr === 'sad' ? 0.118 : expr === 'focused' ? 0.126 : 0.185;
        const targetLidRotZ =
          expr === 'sad' ? rig.side * -0.34 : expr === 'focused' ? rig.side * 0.2 : 0;
        rig.eyelidMesh.position.y = THREE.MathUtils.lerp(
          rig.eyelidMesh.position.y,
          targetLidY,
          dampHead,
        );
        rig.eyelidMesh.rotation.z = THREE.MathUtils.lerp(
          rig.eyelidMesh.rotation.z,
          targetLidRotZ,
          dampHead,
        );
        rig.eyelidMesh.visible = wantLid || rig.eyelidMesh.position.y < 0.172;

        // Heart eyes (pulsing joyful love hearts)
        const hScale = THREE.MathUtils.lerp(
          rig.heartMesh.scale.x,
          wantHeart ? heartPulse : 0.001,
          dampHead,
        );
        rig.heartMesh.scale.setScalar(hScale);
        rig.heartMesh.visible = hScale > 0.03;

        // Star eyes (twinkling golden celebration stars)
        const sScale = THREE.MathUtils.lerp(
          rig.starMesh.scale.x,
          wantStar ? starPulse : 0.001,
          dampHead,
        );
        rig.starMesh.scale.setScalar(sScale);
        if (sScale > 0.03) {
          rig.starMesh.rotation.z = Math.sin(elapsed * 5.2 + i) * 0.24;
        }
        rig.starMesh.visible = sScale > 0.03;

        // Happy / Shy / Wink crescent arcs (^_^)
        const aScale = THREE.MathUtils.lerp(
          rig.happyArcMesh.scale.x,
          wantHappy ? 1 : 0.001,
          dampHead,
        );
        rig.happyArcMesh.scale.setScalar(aScale);
        rig.happyArcMesh.visible = aScale > 0.03;

        // Dizzy rotating spirals
        const dScale = THREE.MathUtils.lerp(
          rig.dizzyMesh.scale.x,
          wantDizzy ? 1 : 0.001,
          dampHead,
        );
        rig.dizzyMesh.scale.setScalar(dScale);
        if (dScale > 0.03) {
          rig.dizzyMesh.rotation.z += dt * 7.8 * rig.side;
        }
        rig.dizzyMesh.visible = dScale > 0.03;

        // X-Stunned dramatic collapse eyes
        const xScale = THREE.MathUtils.lerp(
          rig.xGroup.scale.x,
          wantX ? 1 : 0.001,
          dampHead,
        );
        rig.xGroup.scale.setScalar(xScale);
        rig.xGroup.visible = xScale > 0.03;
      }

      pinkEyeGlowMat.emissiveIntensity = THREE.MathUtils.lerp(
        pinkEyeGlowMat.emissiveIntensity,
        pose.eyeGlow,
        dampBody,
      );
      cyanEyeGlowMat.emissiveIntensity = THREE.MathUtils.lerp(
        cyanEyeGlowMat.emissiveIntensity,
        pose.eyeGlow,
        dampBody,
      );
      heartEyeMat.emissiveIntensity = THREE.MathUtils.lerp(
        heartEyeMat.emissiveIntensity,
        pose.eyeGlow * 1.05,
        dampBody,
      );
      starEyeMat.emissiveIntensity = THREE.MathUtils.lerp(
        starEyeMat.emissiveIntensity,
        pose.eyeGlow * 1.05,
        dampBody,
      );

      smilePivot.scale.x = THREE.MathUtils.lerp(smilePivot.scale.x, pose.smileScale, dampBody);
      smilePivot.scale.y = THREE.MathUtils.lerp(smilePivot.scale.y, pose.smileScaleY, dampBody);

      // Ground contact shadow reacts dynamically to hover height & lateral sway
      const shadowScale = THREE.MathUtils.clamp(1 - rootGroup.position.y * 0.9, 0.62, 1.05);
      shadowMesh.position.x = rootGroup.position.x;
      shadowMesh.scale.set(shadowScale, shadowScale, 1);
      shadowMat.opacity = THREE.MathUtils.clamp(0.55 - rootGroup.position.y * 0.8, 0.2, 0.58);

      // 3D Sparkles orbiting on celebration or enthusiastic hint presentation
      for (let i = 0; i < sparkles.length; i++) {
        const sp = sparkles[i];
        const spMat = sp.material as THREE.MeshBasicMaterial;
        const targetOp = pose.showSparkles ? 0.92 : 0;
        spMat.opacity = THREE.MathUtils.lerp(spMat.opacity, targetOp, dampBody);
        if (spMat.opacity > 0.02) {
          const angle = elapsed * 2.8 + (i * Math.PI * 2) / sparkles.length;
          const radius = 0.72 + Math.sin(elapsed * 4.5 + i) * 0.1;
          sp.position.set(
            Math.cos(angle) * radius,
            Math.sin(elapsed * 3.6 + i * 1.4) * 0.34,
            Math.sin(angle) * radius * 0.45,
          );
          sp.rotation.y = elapsed * 4 + i;
          sp.rotation.x = elapsed * 3 + i;
          const sc = 0.7 + Math.sin(elapsed * 7 + i) * 0.35;
          sp.scale.setScalar(sc);
        }
      }

      if (s.knockSyncRef?.current) {
        s.knockSyncRef.current.getHandTipScreenPos = () => {
          if (disposed) return null;
          rootGroup.updateMatrixWorld(true);
          const tip = new THREE.Vector3(0, 0.075, 0.06);
          rightHandGroup.localToWorld(tip);
          tip.project(camera);
          const rect = canvas.getBoundingClientRect();
          if (!rect.width || !rect.height) return null;
          return {
            x: rect.left + (tip.x * 0.5 + 0.5) * rect.width,
            y: rect.top + (-tip.y * 0.5 + 0.5) * rect.height,
          };
        };
      }

      renderer.render(scene, camera);

      if (prefersReducedMotion) {
        return;
      }
      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        isTimeoutFrame = false;
        frameId = window.requestAnimationFrame(tick);
      }
    };

    tick();

    return () => {
      disposed = true;
      if (stateRef.current.knockSyncRef?.current) {
        stateRef.current.knockSyncRef.current.getHandTipScreenPos = null;
      }
      if (isTimeoutFrame) {
        window.clearTimeout(frameId);
      } else {
        window.cancelAnimationFrame(frameId);
      }
      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      textures.forEach((t) => t.dispose());
      envRenderTarget.dispose();
      renderer.dispose();
      if (container.contains(canvas)) {
        container.removeChild(canvas);
      }
    };
  }, [size, webglReady]);

  if (!webglReady) {
    return (
      <img
        src={FALLBACK_MASCOT_SRC}
        alt=""
        aria-hidden="true"
        draggable={false}
        className={`h-full w-full select-none object-contain ${className}`}
      />
    );
  }

  return (
    <div
      ref={mountRef}
      data-testid="sa-robot-3d-canvas"
      className={`pointer-events-none h-full w-full select-none ${className}`}
      style={{
        width: size,
        height: size,
        transform: 'translate3d(0, 0, 0)',
        willChange: 'transform, opacity',
      }}
    />
  );
}
