import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeSARobotPoseTargets,
  resolveSAAnimationState,
  type SAAnimationInput,
} from './saRobotAnimation';

const BASE_INPUT: SAAnimationInput = {
  mood: 'idle',
  isOpen: false,
  isLoading: false,
  isSpeaking: false,
  isTyping: false,
  isHovered: false,
  isDragging: false,
  welcomeWaveActive: false,
  celebrateBurstActive: false,
  dragTiltX: 0,
  dragTiltY: 0,
  lookAngles: { headYaw: 0.25, headPitch: -0.1, bodyYaw: 0.12 },
};

test('resolveSAAnimationState waves only on initial welcome or hover, returning to calm idle otherwise', () => {
  assert.equal(resolveSAAnimationState(BASE_INPUT), 'idle');
  assert.equal(
    resolveSAAnimationState({ ...BASE_INPUT, isOpen: true }),
    'idle',
    'Simply having chat open should stay calm idle instead of waving endlessly',
  );
  assert.equal(resolveSAAnimationState({ ...BASE_INPUT, welcomeWaveActive: true }), 'waving');
  assert.equal(resolveSAAnimationState({ ...BASE_INPUT, isHovered: true }), 'waving');
});

test('resolveSAAnimationState maps typing/loading -> thinking, speaking -> explaining, and correct/answer -> celebrating', () => {
  assert.equal(resolveSAAnimationState({ ...BASE_INPUT, isTyping: true }), 'thinking');
  assert.equal(resolveSAAnimationState({ ...BASE_INPUT, isLoading: true }), 'thinking');
  assert.equal(resolveSAAnimationState({ ...BASE_INPUT, isSpeaking: true }), 'explaining');
  assert.equal(resolveSAAnimationState({ ...BASE_INPUT, mood: 'celebrate' }), 'celebrating');
  assert.equal(resolveSAAnimationState({ ...BASE_INPUT, celebrateBurstActive: true }), 'celebrating');
  assert.equal(resolveSAAnimationState({ ...BASE_INPUT, isDragging: true }), 'dragging');
});

test('idle pose rests right blue arm down symmetrically at side while waving raises it up', () => {
  const idlePose = computeSARobotPoseTargets(BASE_INPUT, 1.0);
  const wavePose = computeSARobotPoseTargets({ ...BASE_INPUT, isHovered: true }, 1.0);

  // In idle, right arm is lowered (negative Z rotation) and elbow unfolded down
  assert.ok(idlePose.rightArmZ < -0.65, `expected lowered rightArmZ in idle, got ${idlePose.rightArmZ}`);
  assert.ok(idlePose.rightForearmZ < -1.4, `expected relaxed forearm in idle, got ${idlePose.rightForearmZ}`);

  // In waving, right arm lifts up near horizontal/high to wave
  assert.ok(wavePose.rightArmZ > -0.1, `expected raised rightArmZ in wave, got ${wavePose.rightArmZ}`);
  assert.ok(Math.abs(wavePose.rightForearmZ) < 0.6);

  // Mouse eye/head tracking is preserved in idle
  assert.ok(idlePose.headYaw > 0.15);
  assert.ok(idlePose.bodyYaw > 0.05);
});

test('thinking pose lifts hand inward toward chin and tilts head upward thoughtfully', () => {
  const thinkPose = computeSARobotPoseTargets({ ...BASE_INPUT, isTyping: true }, 1.2);
  assert.equal(thinkPose.state, 'thinking');
  assert.ok(thinkPose.rightArmY < -0.5, 'right arm swings forward & inward toward chin');
  assert.ok(thinkPose.rightForearmZ > 0.6, 'right elbow bends upward toward chin');
  assert.ok(thinkPose.headPitch < -0.1, 'head tilts slightly upward while thinking');
});

test('explaining pose moves both arms forward into gentle teaching gestures', () => {
  const explainPose = computeSARobotPoseTargets({ ...BASE_INPUT, isSpeaking: true }, 0.8);
  assert.equal(explainPose.state, 'explaining');
  assert.ok(explainPose.leftArmX < -0.3);
  assert.ok(explainPose.rightArmX < -0.3);
  assert.equal(explainPose.showSparkles, true);
});

test('celebrating pose raises both arms joyfully and hops upward', () => {
  const celebratePose = computeSARobotPoseTargets({ ...BASE_INPUT, mood: 'celebrate' }, 0.25);
  assert.equal(celebratePose.state, 'celebrating');
  assert.ok(celebratePose.rightArmZ > 0.1, 'right blue arm raised high');
  assert.ok(celebratePose.leftArmZ < -1.4, 'left pink arm raised high in symmetry');
  assert.ok(celebratePose.rootY > 0.1, 'robot hops upward in celebration');
  assert.equal(celebratePose.showSparkles, true);
});
