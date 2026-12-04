import test from 'node:test';
import assert from 'node:assert/strict';
import {
  clampWidgetPosition,
  computeChatPopoverPlacement,
  computeCursorLookAngles,
  computeDefaultWidgetPosition,
  isDragExceeded,
} from './saWidgetDrag';

test('clampWidgetPosition keeps widget strictly within viewport bounds', () => {
  const viewport = { width: 1280, height: 800 };
  const widget = { width: 116, height: 124 };

  assert.deepEqual(clampWidgetPosition({ x: -120, y: -50 }, widget, viewport, 12), {
    x: 12,
    y: 12,
  });

  assert.deepEqual(clampWidgetPosition({ x: 5000, y: 5000 }, widget, viewport, 12), {
    x: 1280 - 116 - 12,
    y: 800 - 124 - 12,
  });

  assert.deepEqual(clampWidgetPosition({ x: 420, y: 310 }, widget, viewport, 12), {
    x: 420,
    y: 310,
  });
});

test('computeDefaultWidgetPosition places widget bottom-right in RTL and bottom-left in LTR', () => {
  const viewport = { width: 1440, height: 900 };
  const widget = { width: 116, height: 124 };

  const rtl = computeDefaultWidgetPosition(viewport, widget, true, 16);
  assert.equal(rtl.x, 1440 - 116 - 16);
  assert.equal(rtl.y, 900 - 124 - 16);

  const ltr = computeDefaultWidgetPosition(viewport, widget, false, 16);
  assert.equal(ltr.x, 16);
  assert.equal(ltr.y, 900 - 124 - 16);
});

test('isDragExceeded separates taps from drags accurately', () => {
  assert.equal(isDragExceeded({ x: 100, y: 100 }, { x: 103, y: 104 }, 6), false);
  assert.equal(isDragExceeded({ x: 100, y: 100 }, { x: 106, y: 100 }, 6), true);
  assert.equal(isDragExceeded({ x: 100, y: 100 }, { x: 92, y: 105 }, 6), true);
});

test('computeChatPopoverPlacement opens below when dragged to top of screen and above at bottom', () => {
  const viewport = { width: 1440, height: 900 };
  const widget = { width: 116, height: 124 };
  const panel = { width: 372, height: 460 };

  const nearTop = computeChatPopoverPlacement({ x: 40, y: 20 }, widget, panel, viewport);
  assert.equal(nearTop.verticalSide, 'below');
  assert.ok(nearTop.top >= 12);
  assert.ok(nearTop.left >= 12);
  assert.ok(nearTop.left + panel.width <= viewport.width - 12);

  const nearBottomRight = computeChatPopoverPlacement({ x: 1300, y: 740 }, widget, panel, viewport);
  assert.equal(nearBottomRight.verticalSide, 'above');
  assert.ok(nearBottomRight.top >= 12);
  assert.ok(nearBottomRight.left + panel.width <= viewport.width - 12);
});

test('computeCursorLookAngles clamps smoothly in all directions', () => {
  const center = { x: 1000, y: 700 };

  const left = computeCursorLookAngles({ x: 200, y: 700 }, center);
  assert.ok(left.headYaw < -0.5);
  assert.ok(left.bodyYaw < -0.25);

  const right = computeCursorLookAngles({ x: 1800, y: 700 }, center);
  assert.ok(right.headYaw > 0.5);
  assert.ok(right.bodyYaw > 0.25);

  const up = computeCursorLookAngles({ x: 1000, y: 50 }, center);
  assert.ok(up.headPitch < -0.25);

  const centered = computeCursorLookAngles({ x: 1000, y: 700 }, center);
  assert.equal(centered.headYaw, 0);
  assert.equal(centered.headPitch, 0);
  assert.equal(centered.bodyYaw, 0);
});
