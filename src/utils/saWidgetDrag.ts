export interface WidgetPoint {
  x: number;
  y: number;
}

export interface WidgetSize {
  width: number;
  height: number;
}

export interface PopoverPlacement {
  left: number;
  top: number;
  verticalSide: 'above' | 'below';
}

export interface CursorLookAngles {
  headYaw: number;
  headPitch: number;
  bodyYaw: number;
}

export const DEFAULT_DRAG_THRESHOLD_PX = 6;
export const DEFAULT_VIEWPORT_MARGIN_PX = 12;

function clamp(value: number, min: number, max: number): number {
  if (max < min) return min;
  return Math.min(Math.max(value, min), max);
}

/**
 * Clamps a floating widget's top-left (x, y) coordinates so it stays completely
 * inside the visible viewport across desktop, mobile, and window resizes.
 */
export function clampWidgetPosition(
  pos: WidgetPoint,
  widgetSize: WidgetSize,
  viewport: WidgetSize,
  margin: number = DEFAULT_VIEWPORT_MARGIN_PX,
): WidgetPoint {
  const maxX = Math.max(margin, viewport.width - widgetSize.width - margin);
  const maxY = Math.max(margin, viewport.height - widgetSize.height - margin);
  return {
    x: Math.round(clamp(pos.x, margin, maxX)),
    y: Math.round(clamp(pos.y, margin, maxY)),
  };
}

/**
 * Computes the default bottom-corner resting coordinate for the SA floating widget.
 * In RTL (Arabic), starts at bottom-right; in LTR (English), starts at bottom-left.
 */
export function computeDefaultWidgetPosition(
  viewport: WidgetSize,
  widgetSize: WidgetSize,
  isRtl: boolean,
  margin: number = 16,
): WidgetPoint {
  const rawX = isRtl ? viewport.width - widgetSize.width - margin : margin;
  const rawY = viewport.height - widgetSize.height - margin;
  return clampWidgetPosition({ x: rawX, y: rawY }, widgetSize, viewport, DEFAULT_VIEWPORT_MARGIN_PX);
}

/**
 * Returns true once the pointer has moved far enough from pointerdown to count
 * as an intentional drag rather than a click/tap.
 */
export function isDragExceeded(
  start: WidgetPoint,
  current: WidgetPoint,
  thresholdPx: number = DEFAULT_DRAG_THRESHOLD_PX,
): boolean {
  const dx = current.x - start.x;
  const dy = current.y - start.y;
  return dx * dx + dy * dy >= thresholdPx * thresholdPx;
}

/**
 * Computes a viewport-safe (left, top) coordinate for the SA chat popover
 * anchored near the draggable 3D robot so it never clips off-screen regardless
 * of where the user drags the widget.
 */
export function computeChatPopoverPlacement(
  widgetPos: WidgetPoint,
  widgetSize: WidgetSize,
  panelSize: WidgetSize,
  viewport: WidgetSize,
  gap: number = 10,
  margin: number = DEFAULT_VIEWPORT_MARGIN_PX,
): PopoverPlacement {
  const spaceAbove = widgetPos.y - margin;
  const spaceBelow = viewport.height - (widgetPos.y + widgetSize.height) - margin;
  const verticalSide: 'above' | 'below' =
    spaceAbove >= panelSize.height + gap || spaceAbove >= spaceBelow ? 'above' : 'below';

  const rawTop =
    verticalSide === 'above'
      ? widgetPos.y - panelSize.height - gap
      : widgetPos.y + widgetSize.height + gap;

  const widgetCenterX = widgetPos.x + widgetSize.width / 2;
  const isRightHalf = widgetCenterX > viewport.width / 2;
  const rawLeft = isRightHalf
    ? widgetPos.x + widgetSize.width - panelSize.width
    : widgetPos.x;

  const clamped = clampWidgetPosition(
    { x: rawLeft, y: rawTop },
    panelSize,
    viewport,
    margin,
  );

  return {
    left: clamped.x,
    top: clamped.y,
    verticalSide,
  };
}

/**
 * Maps cursor screen position relative to the 3D robot center into smooth,
 * natural head & torso yaw/pitch target angles (radians) for eye/head tracking.
 */
export function computeCursorLookAngles(
  pointer: WidgetPoint,
  widgetCenter: WidgetPoint,
): CursorLookAngles {
  const dx = pointer.x - widgetCenter.x;
  const dy = pointer.y - widgetCenter.y;

  const normX = clamp(dx / 380, -1, 1);
  const normY = clamp(dy / 340, -1, 1);

  return {
    headYaw: normX * 0.58,
    headPitch: clamp(normY * 0.34, -0.32, 0.28),
    bodyYaw: normX * 0.32,
  };
}
