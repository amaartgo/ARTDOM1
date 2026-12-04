import type { CursorLookAngles } from './saWidgetDrag';

export type SARobotMood =
  | 'idle'
  | 'curious'
  | 'celebrate'
  | 'streak'
  | 'encourage'
  | 'oops'
  | 'victory';

export type SAAnimationState =
  | 'dragging'
  | 'celebrating'
  | 'thinking'
  | 'explaining'
  | 'encourage'
  | 'curious'
  | 'waving'
  | 'idle';

// ============================================================================
// 90 Extended Keyframe Poses & Micro-Animations
// (40 Original + 50 New: +15 Celebrate, +10 Wrong/Encourage, +15 Idle, +10 Think/Explain)
// ============================================================================

export type SAEyeExpression =
  | 'normal'
  | 'heart'
  | 'star'
  | 'happy'
  | 'dizzy'
  | 'sad'
  | 'shy'
  | 'x_stunned'
  | 'focused'
  | 'wink_right';

export const IDLE_POSE_POOL = [
  // Original 15 Idle Poses (preserved 100%)
  'idle_curious_tilt_left',
  'idle_curious_tilt_right',
  'idle_explore_look_around',
  'idle_relaxed_float_bent_knees',
  'idle_light_stretch',
  'idle_antenna_wiggle_angles',
  'idle_hand_on_hip_left',
  'idle_hand_on_hip_right',
  'idle_hands_behind_back',
  'idle_foot_tap_swing',
  'idle_quick_wave_right',
  'idle_quick_wave_left',
  'idle_peek_lean_forward',
  'idle_zen_sway_hover',
  'idle_shoulder_bounce_groove',
  // 15 New Idle Variations
  'idle_curious_left_right_peek',
  'idle_big_yawn_stretch',
  'idle_air_sit_relax',
  'idle_play_with_hands',
  'idle_inspect_nails_body',
  'idle_spontaneous_friendly_wave',
  'idle_light_hop_in_place',
  'idle_head_bob_hum',
  'idle_check_antenna_pat',
  'idle_balance_one_foot',
  'idle_peekaboo_shy_duck',
  'idle_arm_circles_warmup',
  'idle_daydream_float_gaze',
  'idle_dust_off_chest_pride',
  'idle_tiny_twirl_hover',
  'idle_dynamic_screen_knock',
] as const;

export const THINKING_POSE_POOL = [
  // Original 10 Thinking Poses (preserved 100%)
  'think_right_hand_chin',
  'think_left_hand_head',
  'think_look_up_focused',
  'think_slow_analyzing_nod',
  'think_lean_forward_attentive',
  'think_antenna_spin_scan',
  'think_hands_folded_ponder',
  'think_head_tilt_listen_left',
  'think_chin_tap_rhythm',
  'think_deep_hover_meditate',
  // 5 New Thinking Interactive Poses
  'think_deep_chin_focus',
  'think_nod_agree_understanding',
  'think_lean_forward_interest',
  'think_scratch_head_puzzle',
  'think_finger_tap_calculate',
] as const;

export const EXPLAINING_POSE_POOL = [
  // Original 10 Explaining Poses (preserved 100%)
  'explain_both_hands_gesture',
  'explain_open_arms_welcome',
  'explain_eureka_point_up',
  'explain_point_toward_chat',
  'explain_alternating_hands',
  'explain_left_hand_highlight',
  'explain_right_hand_present',
  'explain_enthusiastic_lean_teach',
  'explain_count_points_rhythm',
  'explain_warm_summary_arc',
  // 5 New Explaining Interactive Poses
  'explain_whiteboard_pointer',
  'explain_approving_nod_guide',
  'explain_lean_forward_secret_tip',
  'explain_scale_compare_hands',
  'explain_grand_conductor_flow',
] as const;

export const CELEBRATING_POSE_POOL = [
  // Original 5 Celebrating Poses (preserved 100%)
  'celebrate_joy_jump',
  'celebrate_arms_raised_high',
  'celebrate_gentle_clap',
  'celebrate_excited_spin_360',
  'celebrate_quick_encouraging_nod',
  // 15 New Correct-Answer Celebratory Poses
  'celebrate_heart_eyes_glow',
  'celebrate_jump_360_air_spin',
  'celebrate_fast_enthusiastic_clap',
  'celebrate_cute_victory_dance',
  'celebrate_hands_high_triumph',
  'celebrate_happy_antenna_wiggle',
  'celebrate_playful_salute',
  'celebrate_star_eyes_double_fist_pump',
  'celebrate_superhero_power_pose',
  'celebrate_moonwalk_shuffle',
  'celebrate_disco_point_groove',
  'celebrate_backflip_tuck_cheer',
  'celebrate_air_guitar_rock',
  'celebrate_heart_hands_sway',
  'celebrate_confetti_bow_ta_da',
] as const;

export const ENCOURAGE_POSE_POOL = [
  // 10 New Wrong-Answer Cute & Funny Dramatic Poses
  'wrong_dramatic_collapse_dust_off',
  'wrong_cover_eyes_shy',
  'wrong_gentle_facepalm',
  'wrong_sad_tilt_droopy_shoulders',
  'wrong_dizzy_head_spin',
  'wrong_dramatic_faint_sway',
  'wrong_head_shake_nope',
  'wrong_shrug_oops_smile',
  'wrong_deflate_sigh_reinflate',
  'wrong_tumble_wobble_recover',
] as const;

export type SAIdlePoseId = (typeof IDLE_POSE_POOL)[number];
export type SAThinkingPoseId = (typeof THINKING_POSE_POOL)[number];
export type SAExplainingPoseId = (typeof EXPLAINING_POSE_POOL)[number];
export type SACelebratingPoseId = (typeof CELEBRATING_POSE_POOL)[number];
export type SAEncouragePoseId = (typeof ENCOURAGE_POSE_POOL)[number];

export type SAExtendedPoseId =
  | SAIdlePoseId
  | SAThinkingPoseId
  | SAExplainingPoseId
  | SACelebratingPoseId
  | SAEncouragePoseId
  | SAPixar152To201PoseId;

// ============================================================================
// 50 NEW Categorized Interactive Pixar-Smooth Motions (IDs 152–201)
// Append-Only Expansion — Zero Eye Scaling / Zero Non-Uniform Stretch
// ============================================================================

export type SAMotionCategory =
  | 'userCursor'
  | 'creativityDesign'
  | 'acrobaticsAgility'
  | 'relaxationCuriosity'
  | 'celebrationMotivation';

export type SAPixar152To201PoseId =
  // 1. User & Cursor Interaction (152–161)
  | 'pixar_152_cursor_curious_head_tilt'
  | 'pixar_153_hover_gentle_hand_greet'
  | 'pixar_154_quick_click_excited_hop'
  | 'pixar_155_two_hand_friendly_wave'
  | 'pixar_156_gentle_approval_nod'
  | 'pixar_157_quick_left_right_expectant_glance'
  | 'pixar_158_artistic_respect_bow'
  | 'pixar_159_fast_scroll_quick_turn'
  | 'pixar_160_light_soft_clap'
  | 'pixar_161_friendly_wink_fixed_eye'
  // 2. Creativity & Design (162–171)
  | 'pixar_162_air_draw_line_gesture'
  | 'pixar_163_artistic_chin_contemplation'
  | 'pixar_164_light_pen_twirl'
  | 'pixar_165_eureka_idea_light_hop'
  | 'pixar_166_proud_brow_wipe'
  | 'pixar_167_confident_stance_adjust'
  | 'pixar_168_designer_dimension_measure'
  | 'pixar_169_quick_air_browse_swipe'
  | 'pixar_170_excellent_hand_sign'
  | 'pixar_171_soft_artistic_showcase_pose'
  // 3. Acrobatics & Agility (172–181)
  | 'pixar_172_balanced_quick_air_flip'
  | 'pixar_173_light_spiral_spin_360'
  | 'pixar_174_slow_zero_gravity_float'
  | 'pixar_175_gentle_elastic_bounce'
  | 'pixar_176_smooth_moonwalk_glide'
  | 'pixar_177_tiptoe_one_foot_balance'
  | 'pixar_178_two_cheerful_hops'
  | 'pixar_179_calm_pendulum_sway'
  | 'pixar_180_soft_parachute_landing'
  | 'pixar_181_quick_forward_dash_return'
  // 4. Relaxation & Curiosity (182–191)
  | 'pixar_182_light_energizing_stretch'
  | 'pixar_183_quick_cute_yawn'
  | 'pixar_184_calm_deep_breath'
  | 'pixar_185_gentle_curious_shrug'
  | 'pixar_186_side_edge_lean'
  | 'pixar_187_half_peek_edge_emerge'
  | 'pixar_188_upward_watch_gaze'
  | 'pixar_189_half_turn_inspect'
  | 'pixar_190_light_musical_head_groove'
  | 'pixar_191_calm_contemplation_stance'
  // 5. Celebration & Motivation (192–201)
  | 'pixar_192_short_victory_dance'
  | 'pixar_193_enthusiastic_hands_up'
  | 'pixar_194_light_star_jump'
  | 'pixar_195_cheerful_salute'
  | 'pixar_196_celebration_spin_sparkle'
  | 'pixar_197_coordinated_side_dance_step'
  | 'pixar_198_fist_bump_encourage'
  | 'pixar_199_final_theatrical_bow'
  | 'pixar_200_gentle_farewell_wave'
  | 'pixar_201_confident_hero_stance';

export interface SAPixarMotionSpec {
  readonly id: number;
  readonly poseId: SAPixar152To201PoseId;
  readonly category: SAMotionCategory;
  readonly titleAr: string;
  readonly titleEn: string;
  readonly states: readonly ('idle' | 'thinking' | 'explaining' | 'celebrating' | 'encourage')[];
  readonly durationSec: number;
}

export const PIXAR_INTERACTIVE_MOTIONS_50: readonly SAPixarMotionSpec[] = [
  // Category 1: User & Cursor Interaction (152–161)
  { id: 152, poseId: 'pixar_152_cursor_curious_head_tilt', category: 'userCursor', titleAr: 'إمالة الرأس بفضول نحو مؤشر الماوس', titleEn: 'Curious head tilt toward cursor', states: ['idle'], durationSec: 3.2 },
  { id: 153, poseId: 'pixar_153_hover_gentle_hand_greet', category: 'userCursor', titleAr: 'تحية لطيفة باليد عند التمرير فوقه', titleEn: 'Gentle hand greeting on hover', states: ['idle'], durationSec: 2.8 },
  { id: 154, poseId: 'pixar_154_quick_click_excited_hop', category: 'userCursor', titleAr: 'قفزة حماسية صغيرة عند النقر السريع', titleEn: 'Small excited hop on quick click', states: ['idle', 'celebrating'], durationSec: 1.9 },
  { id: 155, poseId: 'pixar_155_two_hand_friendly_wave', category: 'userCursor', titleAr: 'التلويح باليدين معاً', titleEn: 'Friendly two-hand wave', states: ['idle', 'celebrating'], durationSec: 2.9 },
  { id: 156, poseId: 'pixar_156_gentle_approval_nod', category: 'userCursor', titleAr: 'إيماءة موافقة لطيفة', titleEn: 'Gentle approval nod', states: ['idle', 'thinking', 'explaining'], durationSec: 2.8 },
  { id: 157, poseId: 'pixar_157_quick_left_right_expectant_glance', category: 'userCursor', titleAr: 'نظرة ترقب سريعة يميناً ويساراً', titleEn: 'Quick expectant glance left and right', states: ['idle'], durationSec: 3.1 },
  { id: 158, poseId: 'pixar_158_artistic_respect_bow', category: 'userCursor', titleAr: 'انحناءة احترام فنية', titleEn: 'Artistic bow of respect', states: ['idle', 'explaining'], durationSec: 2.9 },
  { id: 159, poseId: 'pixar_159_fast_scroll_quick_turn', category: 'userCursor', titleAr: 'التفاتة سريعة عند التمرير السريع للصفحة', titleEn: 'Quick turn on fast page scroll', states: ['idle'], durationSec: 2.2 },
  { id: 160, poseId: 'pixar_160_light_soft_clap', category: 'userCursor', titleAr: 'التصفيق الخفيف', titleEn: 'Light soft clap', states: ['idle', 'celebrating'], durationSec: 2.7 },
  { id: 161, poseId: 'pixar_161_friendly_wink_fixed_eye', category: 'userCursor', titleAr: 'غمزة ودودة بدون تغيير حجم العين', titleEn: 'Friendly wink without eye scaling', states: ['idle', 'explaining'], durationSec: 2.7 },

  // Category 2: Creativity & Design (162–171)
  { id: 162, poseId: 'pixar_162_air_draw_line_gesture', category: 'creativityDesign', titleAr: 'حركة رسم خط وهمي في الهواء بيده', titleEn: 'Air drawing stroke gesture', states: ['idle', 'explaining'], durationSec: 3.4 },
  { id: 163, poseId: 'pixar_163_artistic_chin_contemplation', category: 'creativityDesign', titleAr: 'تأمل فني بوضع اليد على الذقن', titleEn: 'Artistic chin contemplation', states: ['idle', 'thinking'], durationSec: 3.6 },
  { id: 164, poseId: 'pixar_164_light_pen_twirl', category: 'creativityDesign', titleAr: 'تدوير قلم وهمي بخفة', titleEn: 'Light imaginary stylus twirl', states: ['idle', 'thinking'], durationSec: 3.2 },
  { id: 165, poseId: 'pixar_165_eureka_idea_light_hop', category: 'creativityDesign', titleAr: 'لقطة «فكرة عبقرية!» مع قفزة خفيفة', titleEn: 'Eureka idea with light hop', states: ['idle', 'explaining', 'celebrating'], durationSec: 2.6 },
  { id: 166, poseId: 'pixar_166_proud_brow_wipe', category: 'creativityDesign', titleAr: 'مسح الجبين بفخر بعد الإنجاز', titleEn: 'Proud brow wipe after achievement', states: ['idle', 'celebrating'], durationSec: 3.1 },
  { id: 167, poseId: 'pixar_167_confident_stance_adjust', category: 'creativityDesign', titleAr: 'تعديل وقفته بثقة', titleEn: 'Confident posture adjustment', states: ['idle'], durationSec: 2.9 },
  { id: 168, poseId: 'pixar_168_designer_dimension_measure', category: 'creativityDesign', titleAr: 'حركة قياس الأبعاد بيديه كالمصممين', titleEn: 'Designer dimension measuring hands', states: ['idle', 'thinking', 'explaining'], durationSec: 3.5 },
  { id: 169, poseId: 'pixar_169_quick_air_browse_swipe', category: 'creativityDesign', titleAr: 'تصفح هوائي سريع', titleEn: 'Quick air browse swipe', states: ['idle', 'thinking'], durationSec: 3.0 },
  { id: 170, poseId: 'pixar_170_excellent_hand_sign', category: 'creativityDesign', titleAr: 'إشارة «ممتاز» باليد', titleEn: 'Excellent hand sign', states: ['idle', 'explaining', 'celebrating'], durationSec: 2.7 },
  { id: 171, poseId: 'pixar_171_soft_artistic_showcase_pose', category: 'creativityDesign', titleAr: 'وقفة استعراض فني ناعمة', titleEn: 'Soft artistic showcase pose', states: ['idle', 'explaining'], durationSec: 3.3 },

  // Category 3: Acrobatics & Agility (172–181)
  { id: 172, poseId: 'pixar_172_balanced_quick_air_flip', category: 'acrobaticsAgility', titleAr: 'شقلبة هوائية سريعة متزنة', titleEn: 'Balanced quick air flip', states: ['idle', 'celebrating'], durationSec: 2.1 },
  { id: 173, poseId: 'pixar_173_light_spiral_spin_360', category: 'acrobaticsAgility', titleAr: 'دوران لولبي خفيف (360°)', titleEn: 'Light 360 spiral spin', states: ['idle', 'celebrating'], durationSec: 2.3 },
  { id: 174, poseId: 'pixar_174_slow_zero_gravity_float', category: 'acrobaticsAgility', titleAr: 'طفو انعدام الجاذبية ببطء', titleEn: 'Slow zero-gravity float', states: ['idle'], durationSec: 4.0 },
  { id: 175, poseId: 'pixar_175_gentle_elastic_bounce', category: 'acrobaticsAgility', titleAr: 'ارتداد مطاطي لطيف في المكان', titleEn: 'Gentle elastic bounce in place', states: ['idle'], durationSec: 3.0 },
  { id: 176, poseId: 'pixar_176_smooth_moonwalk_glide', category: 'acrobaticsAgility', titleAr: 'انزلاق جانبي ناعم (Moonwalk Glide)', titleEn: 'Smooth lateral Moonwalk Glide', states: ['idle', 'celebrating'], durationSec: 3.4 },
  { id: 177, poseId: 'pixar_177_tiptoe_one_foot_balance', category: 'acrobaticsAgility', titleAr: 'توازن على طرف قدم واحدة', titleEn: 'Tiptoe one-foot balance', states: ['idle'], durationSec: 3.5 },
  { id: 178, poseId: 'pixar_178_two_cheerful_hops', category: 'acrobaticsAgility', titleAr: 'قفزتان متتاليتان بمرح', titleEn: 'Two cheerful sequential hops', states: ['idle', 'celebrating'], durationSec: 2.5 },
  { id: 179, poseId: 'pixar_179_calm_pendulum_sway', category: 'acrobaticsAgility', titleAr: 'تأرجح بندولي هادئ', titleEn: 'Calm pendulum sway', states: ['idle'], durationSec: 3.8 },
  { id: 180, poseId: 'pixar_180_soft_parachute_landing', category: 'acrobaticsAgility', titleAr: 'هبوط مظلي ناعم', titleEn: 'Soft parachute landing', states: ['idle'], durationSec: 3.3 },
  { id: 181, poseId: 'pixar_181_quick_forward_dash_return', category: 'acrobaticsAgility', titleAr: 'اندفاعة سريعة للأمام ثم العودة', titleEn: 'Quick forward dash and return', states: ['idle'], durationSec: 2.5 },

  // Category 4: Relaxation & Curiosity (182–191)
  { id: 182, poseId: 'pixar_182_light_energizing_stretch', category: 'relaxationCuriosity', titleAr: 'تمطّي خفيف لتنشيط الجسم', titleEn: 'Light energizing body stretch', states: ['idle'], durationSec: 3.6 },
  { id: 183, poseId: 'pixar_183_quick_cute_yawn', category: 'relaxationCuriosity', titleAr: 'تثاؤب لطيف وسريع', titleEn: 'Quick cute yawn', states: ['idle'], durationSec: 3.0 },
  { id: 184, poseId: 'pixar_184_calm_deep_breath', category: 'relaxationCuriosity', titleAr: 'تنفس عميق هادئ', titleEn: 'Calm deep breath', states: ['idle'], durationSec: 3.8 },
  { id: 185, poseId: 'pixar_185_gentle_curious_shrug', category: 'relaxationCuriosity', titleAr: 'هز الكتفين باستغراب لطيف', titleEn: 'Gentle curious shoulder shrug', states: ['idle', 'encourage'], durationSec: 2.9 },
  { id: 186, poseId: 'pixar_186_side_edge_lean', category: 'relaxationCuriosity', titleAr: 'الاستناد الجانبي على حافة الشاشة', titleEn: 'Casual side screen-edge lean', states: ['idle'], durationSec: 3.7 },
  { id: 187, poseId: 'pixar_187_half_peek_edge_emerge', category: 'relaxationCuriosity', titleAr: 'التسلل بنصف جسمه من طرف الشاشة ثم الظهور', titleEn: 'Half-body edge peek and emerge', states: ['idle'], durationSec: 3.6 },
  { id: 188, poseId: 'pixar_188_upward_watch_gaze', category: 'relaxationCuriosity', titleAr: 'النظر للأعلى كأنه يراقب شيئاً', titleEn: 'Looking upward watching something', states: ['idle', 'thinking'], durationSec: 3.4 },
  { id: 189, poseId: 'pixar_189_half_turn_inspect', category: 'relaxationCuriosity', titleAr: 'الدوران بنصف لفة للتفقد', titleEn: 'Half-turn inspection', states: ['idle'], durationSec: 3.2 },
  { id: 190, poseId: 'pixar_190_light_musical_head_groove', category: 'relaxationCuriosity', titleAr: 'هز الرأس بإيقاع موسيقي خفيف', titleEn: 'Light musical head groove', states: ['idle'], durationSec: 3.6 },
  { id: 191, poseId: 'pixar_191_calm_contemplation_stance', category: 'relaxationCuriosity', titleAr: 'وقفة تأمل هادئة', titleEn: 'Calm contemplation stance', states: ['idle', 'thinking'], durationSec: 3.8 },

  // Category 5: Celebration & Motivation (192–201)
  { id: 192, poseId: 'pixar_192_short_victory_dance', category: 'celebrationMotivation', titleAr: 'رقصة انتصار قصيرة', titleEn: 'Short victory dance', states: ['idle', 'celebrating'], durationSec: 2.8 },
  { id: 193, poseId: 'pixar_193_enthusiastic_hands_up', category: 'celebrationMotivation', titleAr: 'رفع اليدين للأعلى بحماس', titleEn: 'Enthusiastic hands raised up', states: ['idle', 'celebrating'], durationSec: 2.6 },
  { id: 194, poseId: 'pixar_194_light_star_jump', category: 'celebrationMotivation', titleAr: 'قفزة نجمية خفيفة', titleEn: 'Light star jump', states: ['idle', 'celebrating'], durationSec: 2.2 },
  { id: 195, poseId: 'pixar_195_cheerful_salute', category: 'celebrationMotivation', titleAr: 'تحية عسكرية مرحة', titleEn: 'Cheerful playful salute', states: ['idle', 'celebrating'], durationSec: 2.8 },
  { id: 196, poseId: 'pixar_196_celebration_spin_sparkle', category: 'celebrationMotivation', titleAr: 'دوران احتفالي مع وميض خفيف حوله', titleEn: 'Celebration spin with subtle sparkle', states: ['idle', 'celebrating'], durationSec: 2.4 },
  { id: 197, poseId: 'pixar_197_coordinated_side_dance_step', category: 'celebrationMotivation', titleAr: 'خطوة رقص جانبية متناسقة', titleEn: 'Coordinated side dance step', states: ['idle', 'celebrating'], durationSec: 3.1 },
  { id: 198, poseId: 'pixar_198_fist_bump_encourage', category: 'celebrationMotivation', titleAr: 'إشارة تشجيع بالقبضة', titleEn: 'Encouraging fist bump gesture', states: ['idle', 'celebrating', 'encourage'], durationSec: 2.6 },
  { id: 199, poseId: 'pixar_199_final_theatrical_bow', category: 'celebrationMotivation', titleAr: 'انحناءة مسرحية ختامية', titleEn: 'Final theatrical bow', states: ['idle', 'celebrating'], durationSec: 3.0 },
  { id: 200, poseId: 'pixar_200_gentle_farewell_wave', category: 'celebrationMotivation', titleAr: 'تلويح وداع لطيف', titleEn: 'Gentle farewell wave', states: ['idle'], durationSec: 3.0 },
  { id: 201, poseId: 'pixar_201_confident_hero_stance', category: 'celebrationMotivation', titleAr: 'وقفة البطل الواثق', titleEn: 'Confident hero stance', states: ['idle', 'celebrating'], durationSec: 3.3 },
] as const;

export const PIXAR_POSE_POOL_152_201: readonly SAPixar152To201PoseId[] =
  PIXAR_INTERACTIVE_MOTIONS_50.map((m) => m.poseId);

const PIXAR_MOTION_DURATION_MAP: Record<SAPixar152To201PoseId, number> = Object.fromEntries(
  PIXAR_INTERACTIVE_MOTIONS_50.map((m) => [m.poseId, m.durationSec]),
) as Record<SAPixar152To201PoseId, number>;

export function getPixarMotionDuration(poseId: SAExtendedPoseId | null): number | null {
  if (!poseId) return null;
  return (PIXAR_MOTION_DURATION_MAP as Partial<Record<string, number>>)[poseId] ?? null;
}

const IDLE_COMBINED_POSE_POOL: readonly SAExtendedPoseId[] = [
  ...IDLE_POSE_POOL,
  ...PIXAR_INTERACTIVE_MOTIONS_50.filter((m) => m.states.includes('idle')).map((m) => m.poseId),
];

const THINKING_COMBINED_POSE_POOL: readonly SAExtendedPoseId[] = [
  ...THINKING_POSE_POOL,
  ...PIXAR_INTERACTIVE_MOTIONS_50.filter((m) => m.states.includes('thinking')).map((m) => m.poseId),
];

const EXPLAINING_COMBINED_POSE_POOL: readonly SAExtendedPoseId[] = [
  ...EXPLAINING_POSE_POOL,
  ...PIXAR_INTERACTIVE_MOTIONS_50.filter((m) => m.states.includes('explaining')).map((m) => m.poseId),
];

const CELEBRATING_COMBINED_POSE_POOL: readonly SAExtendedPoseId[] = [
  ...CELEBRATING_POSE_POOL,
  ...PIXAR_INTERACTIVE_MOTIONS_50.filter((m) => m.states.includes('celebrating')).map((m) => m.poseId),
];

const ENCOURAGE_COMBINED_POSE_POOL: readonly SAExtendedPoseId[] = [
  ...ENCOURAGE_POSE_POOL,
  ...PIXAR_INTERACTIVE_MOTIONS_50.filter((m) => m.states.includes('encourage')).map((m) => m.poseId),
];

export const ALL_EXTENDED_POSES: readonly SAExtendedPoseId[] = [
  ...IDLE_POSE_POOL,
  ...THINKING_POSE_POOL,
  ...EXPLAINING_POSE_POOL,
  ...CELEBRATING_POSE_POOL,
  ...ENCOURAGE_POSE_POOL,
  ...PIXAR_POSE_POOL_152_201,
];

export interface SAAnimationInput {
  mood: SARobotMood;
  isOpen: boolean;
  isLoading: boolean;
  isSpeaking: boolean;
  isTyping: boolean;
  isHovered: boolean;
  isDragging: boolean;
  welcomeWaveActive: boolean;
  celebrateBurstActive: boolean;
  dragTiltX: number;
  dragTiltY: number;
  lookAngles: CursorLookAngles;
  /** Optional extended pose ID selected by the autonomous pose scheduler */
  activePoseId?: SAExtendedPoseId | null;
  /** Seconds elapsed since the active pose started (for smooth keyframe envelopes) */
  poseElapsed?: number;
  /** Direction toward the open chat window (-1 = left, 1 = right) for pointing gestures */
  chatDirectionX?: -1 | 1;
  /** Seconds elapsed inside the current double-knock beat for synchronized articulated hand taps */
  knockTapElapsed?: number;
}

export interface SARobotPoseTargets {
  state: SAAnimationState;
  poseId: SAExtendedPoseId | SAAnimationState;
  rootX: number;
  rootY: number;
  spinYaw: number;
  flipPitch: number;
  torsoScaleX: number;
  torsoScaleY: number;
  bodyYaw: number;
  bodyPitch: number;
  bodyRoll: number;
  headYaw: number;
  headPitch: number;
  headRoll: number;
  // Antenna articulation
  antennaX: number;
  antennaY: number;
  antennaZ: number;
  // Left (Pink) arm joints
  leftArmX: number;
  leftArmY: number;
  leftArmZ: number;
  leftForearmX: number;
  leftForearmZ: number;
  // Right (Blue) arm joints
  rightArmX: number;
  rightArmY: number;
  rightArmZ: number;
  rightForearmX: number;
  rightForearmZ: number;
  rightHandZ: number;
  rightShoulderForwardZ: number;
  rightHandForwardZ: number;
  rightHandOffsetY: number;
  rightHandScale: number;
  // Legs & knees
  leftLegX: number;
  leftLegZ: number;
  leftKneeX: number;
  rightLegX: number;
  rightLegZ: number;
  rightKneeX: number;
  // Facial & FX
  eyeScale: number;
  eyeGlow: number;
  eyeExpression: SAEyeExpression;
  smileScale: number;
  smileScaleY: number;
  showSparkles: boolean;
}

function clamp(v: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, v));
}

export function smoothstep(edge0: number, edge1: number, x: number): number {
  if (edge1 === edge0) return x < edge0 ? 0 : 1;
  const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

export function lerpNumber(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

/**
 * Shortest-path angular linear interpolation (prevents sudden 360° unwind snaps).
 */
export function lerpAngle(current: number, target: number, alpha: number): number {
  const twoPi = Math.PI * 2;
  let diff = (target - current) % twoPi;
  if (diff > Math.PI) diff -= twoPi;
  if (diff < -Math.PI) diff += twoPi;
  return current + diff * alpha;
}

/**
 * Smoothly blends two complete robot pose targets using factor `alpha` in [0, 1].
 */
export function blendSARobotPoseTargets(
  from: SARobotPoseTargets,
  to: SARobotPoseTargets,
  alpha: number,
): SARobotPoseTargets {
  const t = clamp(alpha, 0, 1);
  if (t <= 0) return from;
  if (t >= 1) return to;

  return {
    state: to.state,
    poseId: to.poseId,
    rootX: lerpNumber(from.rootX, to.rootX, t),
    rootY: lerpNumber(from.rootY, to.rootY, t),
    spinYaw: lerpAngle(from.spinYaw, to.spinYaw, t),
    flipPitch: lerpAngle(from.flipPitch, to.flipPitch, t),
    torsoScaleX: lerpNumber(from.torsoScaleX, to.torsoScaleX, t),
    torsoScaleY: lerpNumber(from.torsoScaleY, to.torsoScaleY, t),
    bodyYaw: lerpNumber(from.bodyYaw, to.bodyYaw, t),
    bodyPitch: lerpNumber(from.bodyPitch, to.bodyPitch, t),
    bodyRoll: lerpNumber(from.bodyRoll, to.bodyRoll, t),
    headYaw: lerpNumber(from.headYaw, to.headYaw, t),
    headPitch: lerpNumber(from.headPitch, to.headPitch, t),
    headRoll: lerpNumber(from.headRoll, to.headRoll, t),
    antennaX: lerpNumber(from.antennaX, to.antennaX, t),
    antennaY: lerpAngle(from.antennaY, to.antennaY, t),
    antennaZ: lerpNumber(from.antennaZ, to.antennaZ, t),
    leftArmX: lerpNumber(from.leftArmX, to.leftArmX, t),
    leftArmY: lerpNumber(from.leftArmY, to.leftArmY, t),
    leftArmZ: lerpNumber(from.leftArmZ, to.leftArmZ, t),
    leftForearmX: lerpNumber(from.leftForearmX, to.leftForearmX, t),
    leftForearmZ: lerpNumber(from.leftForearmZ, to.leftForearmZ, t),
    rightArmX: lerpNumber(from.rightArmX, to.rightArmX, t),
    rightArmY: lerpNumber(from.rightArmY, to.rightArmY, t),
    rightArmZ: lerpNumber(from.rightArmZ, to.rightArmZ, t),
    rightForearmX: lerpNumber(from.rightForearmX, to.rightForearmX, t),
    rightForearmZ: lerpNumber(from.rightForearmZ, to.rightForearmZ, t),
    rightHandZ: lerpNumber(from.rightHandZ, to.rightHandZ, t),
    rightShoulderForwardZ: lerpNumber(from.rightShoulderForwardZ, to.rightShoulderForwardZ, t),
    rightHandForwardZ: lerpNumber(from.rightHandForwardZ, to.rightHandForwardZ, t),
    rightHandOffsetY: lerpNumber(from.rightHandOffsetY, to.rightHandOffsetY, t),
    rightHandScale: lerpNumber(from.rightHandScale, to.rightHandScale, t),
    leftLegX: lerpNumber(from.leftLegX, to.leftLegX, t),
    leftLegZ: lerpNumber(from.leftLegZ, to.leftLegZ, t),
    leftKneeX: lerpNumber(from.leftKneeX, to.leftKneeX, t),
    rightLegX: lerpNumber(from.rightLegX, to.rightLegX, t),
    rightLegZ: lerpNumber(from.rightLegZ, to.rightLegZ, t),
    rightKneeX: lerpNumber(from.rightKneeX, to.rightKneeX, t),
    eyeScale: lerpNumber(from.eyeScale, to.eyeScale, t),
    eyeGlow: lerpNumber(from.eyeGlow, to.eyeGlow, t),
    eyeExpression: t > 0.35 ? to.eyeExpression : from.eyeExpression,
    smileScale: lerpNumber(from.smileScale, to.smileScale, t),
    smileScaleY: lerpNumber(from.smileScaleY, to.smileScaleY, t),
    showSparkles: t > 0.35 ? to.showSparkles : from.showSparkles,
  };
}

/**
 * Returns the extended pose pool associated with a given animation state, if any.
 */
export function getPosePoolForState(
  state: SAAnimationState,
): readonly SAExtendedPoseId[] | null {
  switch (state) {
    case 'idle':
      return IDLE_COMBINED_POSE_POOL;
    case 'thinking':
      return THINKING_COMBINED_POSE_POOL;
    case 'explaining':
      return EXPLAINING_COMBINED_POSE_POOL;
    case 'celebrating':
      return CELEBRATING_COMBINED_POSE_POOL;
    case 'encourage':
      return ENCOURAGE_COMBINED_POSE_POOL;
    default:
      return null;
  }
}

/**
 * Picks a random non-repeating pose from a pool using a shuffle-bag queue
 * so all poses are experienced evenly before repeating.
 */
export function drawNextPoseFromBag<T extends string>(
  pool: readonly T[],
  bag: T[],
  lastPose: T | null,
  randomFn: () => number = Math.random,
): T {
  if (bag.length === 0) {
    bag.push(...pool);
    for (let i = bag.length - 1; i > 0; i--) {
      const j = Math.floor(randomFn() * (i + 1));
      const tmp = bag[i];
      bag[i] = bag[j];
      bag[j] = tmp;
    }
    if (bag.length > 1 && bag[bag.length - 1] === lastPose) {
      const swapIdx = Math.floor(randomFn() * (bag.length - 1));
      const tmp = bag[bag.length - 1];
      bag[bag.length - 1] = bag[swapIdx];
      bag[swapIdx] = tmp;
    }
  }
  return bag.pop() as T;
}

/**
 * Resolves the highest-priority expressive animation state from live user/chat context.
 * Ensures waving ONLY occurs on initial welcome or hover, never continuously in idle.
 */
export function resolveSAAnimationState(input: SAAnimationInput): SAAnimationState {
  if (input.isDragging) return 'dragging';
  if (
    input.mood === 'celebrate' ||
    input.mood === 'streak' ||
    input.mood === 'victory' ||
    input.celebrateBurstActive
  ) {
    return 'celebrating';
  }
  if (input.isLoading || input.isTyping) return 'thinking';
  if (input.isSpeaking) return 'explaining';
  if (input.mood === 'encourage' || input.mood === 'oops') return 'encourage';
  if (input.mood === 'curious') return 'curious';
  if (input.welcomeWaveActive || input.isHovered) return 'waving';
  return 'idle';
}

/**
 * Computes smooth, periodic autonomous micro-behavior offsets for classic Idle mode
 * (gentle curious head tilts and subtle living shifts every ~6.4 seconds).
 */
function computeIdleMicroMotion(elapsed: number): {
  headRoll: number;
  headPitch: number;
  headYaw: number;
  armShift: number;
} {
  const cycle = elapsed % 6.4;
  let headRoll = Math.sin(elapsed * 0.95) * 0.035;
  let headPitch = Math.sin(elapsed * 1.1) * 0.025;
  let headYaw = 0;
  let armShift = Math.sin(elapsed * 1.65) * 0.035;

  if (cycle > 1.8 && cycle < 3.6) {
    const phase = Math.sin(((cycle - 1.8) / 1.8) * Math.PI);
    const dir = Math.floor(elapsed / 6.4) % 2 === 0 ? 1 : -1;
    headRoll += dir * 0.14 * phase;
    headPitch += -0.055 * phase;
    headYaw += dir * 0.08 * phase;
    armShift += 0.05 * phase;
  }

  return { headRoll, headPitch, headYaw, armShift };
}

// ============================================================================
// 15 New Idle Keyframe Poses & Micro-Animations
// ============================================================================

function applyIdleExtendedPose(
  pose: SARobotPoseTargets,
  poseId: SAIdlePoseId,
  elapsed: number,
  poseElapsed: number,
  lookHeadYaw: number,
  lookHeadPitch: number,
  lookBodyYaw: number,
  breath: number,
  knockTapElapsed?: number,
): void {
  pose.poseId = poseId;
  const softIn = smoothstep(0, 0.55, poseElapsed);
  const gentleWave = Math.sin(elapsed * 2.2);

  switch (poseId) {
    case 'idle_curious_tilt_left': {
      // 1. Curious head tilt left with inquisitive upward peek & leaning antenna
      pose.rootY = 0.025 + breath * 0.045;
      pose.bodyRoll = 0.055 * softIn;
      pose.bodyYaw = lookBodyYaw * 0.85 + 0.06 * softIn;
      pose.headYaw = clamp(lookHeadYaw * 0.85 + 0.1 * softIn, -0.62, 0.62);
      pose.headPitch = clamp(lookHeadPitch * 0.8 - 0.09 * softIn, -0.34, 0.3);
      pose.headRoll = (0.24 + Math.sin(elapsed * 2.0) * 0.04) * softIn;
      pose.antennaZ = 0.22 * softIn + Math.sin(elapsed * 3.4) * 0.06;
      pose.antennaX = -0.08 * softIn;
      pose.leftArmZ = -0.14 - breath * 0.03;
      pose.rightArmZ = -0.72 + breath * 0.03;
      pose.rightForearmZ = -1.52 + Math.sin(elapsed * 2.2) * 0.08;
      pose.eyeGlow = 1.72;
      pose.smileScale = 1.08;
      return;
    }

    case 'idle_curious_tilt_right': {
      // 2. Curious head tilt right with subtle opposite cheek lean
      pose.rootY = 0.025 + breath * 0.045;
      pose.bodyRoll = -0.055 * softIn;
      pose.bodyYaw = lookBodyYaw * 0.85 - 0.06 * softIn;
      pose.headYaw = clamp(lookHeadYaw * 0.85 - 0.1 * softIn, -0.62, 0.62);
      pose.headPitch = clamp(lookHeadPitch * 0.8 - 0.06 * softIn, -0.34, 0.3);
      pose.headRoll = (-0.24 + Math.sin(elapsed * 1.9) * 0.04) * softIn;
      pose.antennaZ = -0.22 * softIn + Math.sin(elapsed * 3.2) * 0.06;
      pose.leftArmZ = -0.2 - breath * 0.03;
      pose.leftForearmZ = -0.14;
      pose.rightArmZ = -0.8 + breath * 0.03;
      pose.eyeGlow = 1.7;
      pose.smileScale = 1.07;
      return;
    }

    case 'idle_explore_look_around': {
      // 3. Looking right & left smoothly as if exploring the page
      const scan = Math.sin(poseElapsed * 1.45);
      const scanDetail = Math.sin(poseElapsed * 2.9) * 0.05;
      pose.rootY = 0.03 + breath * 0.04;
      pose.bodyYaw = clamp(lookBodyYaw * 0.55 + scan * 0.24 * softIn, -0.5, 0.5);
      pose.bodyPitch = 0.04 * softIn;
      pose.headYaw = clamp(lookHeadYaw * 0.55 + scan * 0.36 * softIn, -0.62, 0.62);
      pose.headPitch = clamp(lookHeadPitch * 0.65 - 0.04 + scanDetail, -0.34, 0.3);
      pose.headRoll = -scan * 0.09 * softIn;
      pose.antennaZ = -scan * 0.24 * softIn;
      pose.antennaX = 0.08 * softIn;
      pose.leftArmX = -0.12 + scan * 0.06;
      pose.leftArmZ = -0.12;
      pose.rightArmX = -0.12 - scan * 0.06;
      pose.rightArmZ = -0.74;
      pose.rightForearmZ = -1.6;
      pose.eyeGlow = 1.74;
      return;
    }

    case 'idle_relaxed_float_bent_knees': {
      // 4. Relaxed buoyant hover higher in the air with both knees gently bent
      const floatBob = Math.sin(elapsed * 1.85);
      pose.rootY = (0.14 + floatBob * 0.06) * softIn;
      pose.bodyPitch = -0.06 * softIn;
      pose.bodyRoll = Math.sin(elapsed * 1.2) * 0.05 * softIn;
      pose.headYaw = clamp(lookHeadYaw * 0.9, -0.62, 0.62);
      pose.headPitch = clamp(lookHeadPitch * 0.85 + 0.04 * softIn, -0.34, 0.3);
      pose.headRoll = Math.sin(elapsed * 1.2) * 0.06;
      pose.leftArmX = -0.14;
      pose.leftArmZ = -0.32 - floatBob * 0.08;
      pose.leftForearmX = -0.22;
      pose.leftForearmZ = 0.14;
      pose.rightArmX = -0.14;
      pose.rightArmZ = -0.54 + floatBob * 0.08;
      pose.rightForearmX = -0.14;
      pose.rightForearmZ = -1.35 + floatBob * 0.08;
      // Gently bent floating knees!
      pose.leftLegX = (-0.34 + Math.sin(elapsed * 1.9) * 0.08) * softIn;
      pose.rightLegX = (-0.28 - Math.sin(elapsed * 1.9) * 0.08) * softIn;
      pose.leftKneeX = (0.64 + Math.sin(elapsed * 1.9 + 0.5) * 0.1) * softIn;
      pose.rightKneeX = (0.56 - Math.sin(elapsed * 1.9 + 0.5) * 0.1) * softIn;
      pose.leftLegZ = -0.06 * softIn;
      pose.rightLegZ = 0.06 * softIn;
      pose.eyeGlow = 1.62;
      pose.smileScale = 1.1;
      return;
    }

    case 'idle_light_stretch': {
      // 5. Light refreshing stretch (elongate torso, raise both arms gently, relax back)
      const stretchArc = Math.sin(clamp(poseElapsed / 3.4, 0, 1) * Math.PI);
      const env = stretchArc * stretchArc * (3 - 2 * stretchArc);
      pose.rootY = 0.03 + env * 0.09 + breath * 0.025;
      pose.torsoScaleY = 1 + breath * 0.015 + env * 0.075;
      pose.torsoScaleX = 1 - env * 0.035;
      pose.bodyPitch = -0.12 * env;
      pose.headPitch = clamp(lookHeadPitch * 0.6 - 0.18 * env, -0.36, 0.28);
      pose.headRoll = Math.sin(poseElapsed * 2.2) * 0.07 * env;
      pose.antennaX = -0.22 * env;
      // Both arms lift outward & upward comfortably during the stretch peak
      pose.leftArmX = -0.18 * env;
      pose.leftArmZ = -0.06 - env * 1.48;
      pose.leftForearmX = -0.16 * env;
      pose.leftForearmZ = 0.06 - env * 0.24;
      pose.rightArmX = -0.18 * env;
      pose.rightArmZ = -0.82 + env * 1.02;
      pose.rightForearmZ = -1.74 + env * 1.72;
      pose.rightHandZ = -0.1 - env * 0.14;
      pose.leftLegX = 0.1 * env;
      pose.rightLegX = 0.1 * env;
      pose.eyeGlow = 1.6 + env * 0.25;
      pose.smileScale = 1.04 + env * 0.14;
      return;
    }

    case 'idle_antenna_wiggle_angles': {
      // 6. Playful antenna angling left, right, forward & tiny spin while head follows
      const w1 = Math.sin(poseElapsed * 4.2);
      const w2 = Math.cos(poseElapsed * 3.1);
      pose.rootY = 0.02 + breath * 0.04;
      pose.headYaw = clamp(lookHeadYaw * 0.85 + w2 * 0.08, -0.62, 0.62);
      pose.headPitch = clamp(lookHeadPitch * 0.8 + w2 * 0.05, -0.34, 0.3);
      pose.headRoll = w1 * 0.1 * softIn;
      pose.antennaZ = w1 * 0.42 * softIn;
      pose.antennaX = w2 * 0.3 * softIn;
      pose.antennaY = poseElapsed * 1.4;
      pose.leftArmZ = -0.1 - w1 * 0.06;
      pose.rightArmZ = -0.78 - w1 * 0.06;
      pose.eyeGlow = 1.65 + Math.abs(w1) * 0.25;
      pose.smileScale = 1.08;
      return;
    }

    case 'idle_hand_on_hip_left': {
      // 7. Confident cute pose with pink left hand resting on hip
      pose.rootY = 0.02 + breath * 0.04;
      pose.bodyYaw = lookBodyYaw * 0.8 + 0.12 * softIn;
      pose.bodyRoll = -0.06 * softIn;
      pose.headYaw = clamp(lookHeadYaw * 0.85 - 0.04, -0.62, 0.62);
      pose.headRoll = 0.1 * softIn + Math.sin(elapsed * 1.8) * 0.03;
      // Left (pink) arm angled outward then forearm tucked neatly onto left hip
      pose.leftArmX = 0.08 * softIn;
      pose.leftArmY = -0.18 * softIn;
      pose.leftArmZ = -0.48 * softIn;
      pose.leftForearmX = -0.16 * softIn;
      pose.leftForearmZ = 0.98 * softIn;
      // Right (blue) arm relaxed swaying lightly
      pose.rightArmZ = -0.78 + gentleWave * 0.05;
      pose.rightForearmZ = -1.68 + gentleWave * 0.06;
      pose.leftLegZ = -0.05 * softIn;
      pose.rightLegX = 0.08 * softIn;
      pose.eyeGlow = 1.72;
      pose.smileScale = 1.12;
      return;
    }

    case 'idle_hand_on_hip_right': {
      // 8. Playful confident pose with blue right hand resting on hip
      pose.rootY = 0.02 + breath * 0.04;
      pose.bodyYaw = lookBodyYaw * 0.8 - 0.12 * softIn;
      pose.bodyRoll = 0.06 * softIn;
      pose.headYaw = clamp(lookHeadYaw * 0.85 + 0.04, -0.62, 0.62);
      pose.headRoll = -0.1 * softIn + Math.sin(elapsed * 1.8) * 0.03;
      // Right (blue) arm elbow bent out, hand tucked onto right hip
      pose.rightArmX = 0.08 * softIn;
      pose.rightArmY = 0.16 * softIn;
      pose.rightArmZ = -0.44 * softIn + (1 - softIn) * -0.82;
      pose.rightForearmX = 0.12 * softIn;
      pose.rightForearmZ = -2.32 * softIn + (1 - softIn) * -1.74;
      pose.rightHandZ = 0.22 * softIn;
      // Left arm softly relaxed
      pose.leftArmZ = -0.08 - gentleWave * 0.05;
      pose.rightLegZ = 0.05 * softIn;
      pose.leftLegX = 0.08 * softIn;
      pose.eyeGlow = 1.72;
      pose.smileScale = 1.12;
      return;
    }

    case 'idle_hands_behind_back': {
      // 9. Polite adorable posture with BOTH hands tucked behind back & gentle sway
      const sway = Math.sin(elapsed * 1.8);
      pose.rootY = 0.025 + breath * 0.04;
      pose.bodyPitch = 0.07 * softIn;
      pose.bodyRoll = sway * 0.065 * softIn;
      pose.bodyYaw = lookBodyYaw * 0.78 + sway * 0.08 * softIn;
      pose.headYaw = clamp(lookHeadYaw * 0.88, -0.62, 0.62);
      pose.headPitch = clamp(lookHeadPitch * 0.8 - 0.04 * softIn, -0.34, 0.3);
      pose.headRoll = -sway * 0.08 * softIn;
      // Left arm swept gently behind back
      pose.leftArmX = 0.54 * softIn;
      pose.leftArmY = -0.26 * softIn;
      pose.leftArmZ = -0.14 * softIn;
      pose.leftForearmX = 0.24 * softIn;
      pose.leftForearmZ = 0.82 * softIn;
      // Right arm swept gently behind back
      pose.rightArmX = 0.38 * softIn;
      pose.rightArmY = 0.54 * softIn;
      pose.rightArmZ = -0.84;
      pose.rightForearmX = 0.26 * softIn;
      pose.rightForearmZ = -2.18 * softIn + (1 - softIn) * -1.74;
      pose.rightHandZ = 0.16 * softIn;
      pose.leftKneeX = 0.14 * softIn;
      pose.rightKneeX = 0.14 * softIn;
      pose.eyeGlow = 1.66;
      pose.smileScale = 1.1;
      return;
    }

    case 'idle_foot_tap_swing': {
      // 10. Gently swinging / tapping foot rhythmically in mid-air
      const tap = Math.sin(poseElapsed * 5.2);
      const groove = Math.sin(poseElapsed * 2.6);
      pose.rootY = 0.06 + Math.abs(groove) * 0.035;
      pose.bodyRoll = groove * 0.05 * softIn;
      pose.headRoll = -groove * 0.07 * softIn;
      pose.headPitch = clamp(lookHeadPitch * 0.85 + tap * 0.035, -0.34, 0.3);
      pose.antennaZ = groove * 0.18 * softIn;
      pose.leftArmZ = -0.14 - groove * 0.06;
      pose.rightArmZ = -0.72 + groove * 0.06;
      pose.rightForearmZ = -1.58 + groove * 0.08;
      // Right foot swings & taps playfully while left leg floats softly
      pose.rightLegX = (-0.2 + tap * 0.22) * softIn;
      pose.rightKneeX = (0.34 + Math.max(0, -tap) * 0.32) * softIn;
      pose.leftLegX = -0.06 * softIn;
      pose.leftKneeX = 0.16 * softIn;
      pose.eyeGlow = 1.68;
      pose.smileScale = 1.1;
      return;
    }

    case 'idle_quick_wave_right': {
      // 11. Quick friendly greeting mini-wave with BLUE right hand alone
      const env = Math.sin(clamp(poseElapsed / 2.4, 0, 1) * Math.PI);
      const wag = Math.sin(poseElapsed * 10.5) * 0.32 * env;
      pose.rootY = 0.035 + env * 0.04 + breath * 0.03;
      pose.bodyYaw = lookBodyYaw * 0.8;
      pose.headYaw = clamp(lookHeadYaw * 0.88, -0.62, 0.62);
      pose.headRoll = -0.08 * env + wag * 0.15;
      pose.rightArmX = -0.08 * env;
      pose.rightArmY = 0.05 * env;
      pose.rightArmZ = lerpNumber(-0.82, 0.02, env);
      pose.rightForearmZ = lerpNumber(-1.74, wag, env);
      pose.rightHandZ = lerpNumber(-0.1, -0.22 + wag * 0.55, env);
      pose.leftArmZ = -0.1 - env * 0.06;
      pose.eyeGlow = 1.6 + env * 0.28;
      pose.smileScale = 1.05 + env * 0.15;
      return;
    }

    case 'idle_quick_wave_left': {
      // 12. Quick adorable mini-wave with PINK left hand alone
      const env = Math.sin(clamp(poseElapsed / 2.4, 0, 1) * Math.PI);
      const wag = Math.sin(poseElapsed * 10.5) * 0.3 * env;
      pose.rootY = 0.035 + env * 0.04 + breath * 0.03;
      pose.bodyYaw = lookBodyYaw * 0.8;
      pose.headYaw = clamp(lookHeadYaw * 0.88, -0.62, 0.62);
      pose.headRoll = 0.09 * env - wag * 0.15;
      pose.leftArmX = -0.22 * env;
      pose.leftArmY = 0.08 * env;
      pose.leftArmZ = lerpNumber(-0.04, -1.55, env);
      pose.leftForearmX = -0.26 * env;
      pose.leftForearmZ = lerpNumber(0.04, -0.18 + wag, env);
      // Right arm stays comfortably down
      pose.rightArmZ = -0.8 + env * 0.05;
      pose.rightForearmZ = -1.72;
      pose.eyeGlow = 1.6 + env * 0.28;
      pose.smileScale = 1.05 + env * 0.15;
      return;
    }

    case 'idle_peek_lean_forward': {
      // 13. Curious lean forward toward screen peering at student's progress
      pose.rootY = 0.04 + breath * 0.035;
      pose.bodyPitch = 0.18 * softIn;
      pose.bodyYaw = lookBodyYaw * 0.9;
      pose.headYaw = clamp(lookHeadYaw * 0.92, -0.62, 0.62);
      pose.headPitch = clamp(lookHeadPitch * 0.7 - 0.12 * softIn, -0.36, 0.25);
      pose.headRoll = 0.08 * softIn * Math.sin(poseElapsed * 1.6);
      pose.antennaX = 0.22 * softIn;
      pose.leftArmX = 0.22 * softIn;
      pose.leftArmZ = -0.18;
      pose.rightArmX = 0.18 * softIn;
      pose.rightArmZ = -0.7;
      pose.rightForearmZ = -1.58;
      pose.leftLegX = 0.16 * softIn;
      pose.rightLegX = 0.16 * softIn;
      pose.leftKneeX = 0.24 * softIn;
      pose.rightKneeX = 0.24 * softIn;
      pose.eyeGlow = 1.82;
      pose.smileScale = 1.06;
      return;
    }

    case 'idle_zen_sway_hover': {
      // 14. Calm zero-gravity pendulum sway side-to-side with dreamy leg float
      const sway = Math.sin(poseElapsed * 1.5);
      pose.rootX = sway * 0.055 * softIn;
      pose.rootY = 0.09 + Math.cos(poseElapsed * 3.0) * 0.03;
      pose.bodyRoll = -sway * 0.12 * softIn;
      pose.headRoll = sway * 0.08 * softIn;
      pose.headYaw = clamp(lookHeadYaw * 0.85, -0.62, 0.62);
      pose.antennaZ = -sway * 0.24 * softIn;
      pose.leftArmZ = -0.22 - sway * 0.14;
      pose.leftForearmZ = -0.08 - sway * 0.08;
      pose.rightArmZ = -0.64 - sway * 0.14;
      pose.rightForearmZ = -1.52 - sway * 0.1;
      pose.leftLegZ = -sway * 0.12 * softIn;
      pose.rightLegZ = -sway * 0.12 * softIn;
      pose.leftKneeX = 0.28 * softIn;
      pose.rightKneeX = 0.28 * softIn;
      pose.eyeGlow = 1.58;
      pose.smileScale = 1.09;
      return;
    }

    case 'idle_shoulder_bounce_groove': {
      // 15. Playful subtle shoulder bounce & cheerful mini-nod groove
      const beat = Math.sin(poseElapsed * 5.0);
      const bounce = Math.abs(beat);
      pose.rootY = 0.02 + bounce * 0.065;
      pose.torsoScaleY = 1 + bounce * 0.03;
      pose.bodyYaw = lookBodyYaw * 0.78 + beat * 0.09 * softIn;
      pose.headPitch = clamp(lookHeadPitch * 0.75 + bounce * 0.09, -0.34, 0.3);
      pose.headRoll = beat * 0.09 * softIn;
      pose.antennaZ = -beat * 0.2 * softIn;
      pose.leftArmX = -0.18 * softIn;
      pose.leftArmZ = -0.18 - bounce * 0.12;
      pose.leftForearmX = -0.26 * softIn;
      pose.rightArmX = -0.18 * softIn;
      pose.rightArmZ = -0.66 + bounce * 0.12;
      pose.rightForearmX = -0.16 * softIn;
      pose.rightForearmZ = -1.42 + bounce * 0.16;
      pose.leftKneeX = bounce * 0.22 * softIn;
      pose.rightKneeX = bounce * 0.22 * softIn;
      pose.eyeGlow = 1.76;
      pose.smileScale = 1.14;
      return;
    }

    // ---- 15 NEW Idle Variations (16–30) ----

    case 'idle_curious_left_right_peek': {
      // 16. Curious double-take looking far right then far left with inquisitive lean
      const tNorm = poseElapsed % 4.4;
      const lookDir =
        tNorm < 2.0
          ? smoothstep(0.1, 0.7, tNorm) * (1 - smoothstep(1.5, 2.0, tNorm))
          : -smoothstep(2.1, 2.7, tNorm) * (1 - smoothstep(3.7, 4.3, tNorm));
      pose.rootX = lookDir * 0.06 * softIn;
      pose.rootY = 0.03 + Math.abs(lookDir) * 0.035 + breath * 0.03;
      pose.bodyYaw = clamp(lookBodyYaw * 0.45 + lookDir * 0.34, -0.55, 0.55);
      pose.bodyPitch = 0.08 * Math.abs(lookDir);
      pose.bodyRoll = -lookDir * 0.09;
      pose.headYaw = clamp(lookHeadYaw * 0.4 + lookDir * 0.52, -0.66, 0.66);
      pose.headPitch = clamp(lookHeadPitch * 0.65 - 0.08 * Math.abs(lookDir), -0.34, 0.28);
      pose.headRoll = lookDir * 0.14;
      pose.antennaZ = -lookDir * 0.3;
      pose.antennaX = 0.14 * Math.abs(lookDir);
      pose.leftArmX = -0.16 * Math.abs(lookDir);
      pose.leftArmZ = -0.12 - Math.max(0, -lookDir) * 0.16;
      pose.rightArmZ = -0.74 + Math.max(0, lookDir) * 0.18;
      pose.rightForearmZ = -1.52 + Math.max(0, lookDir) * 0.24;
      pose.eyeGlow = 1.8;
      pose.smileScale = 1.06;
      return;
    }

    case 'idle_big_yawn_stretch': {
      // 17. Luxurious full-body overhead stretch & relaxed sigh back down
      const env = Math.sin(clamp(poseElapsed / 3.8, 0, 1) * Math.PI);
      const peak = env * env * (3 - 2 * env);
      pose.rootY = 0.03 + peak * 0.13 + breath * 0.02;
      pose.torsoScaleY = 1 + peak * 0.11;
      pose.torsoScaleX = 1 - peak * 0.055;
      pose.bodyPitch = -0.2 * peak;
      pose.headYaw = clamp(lookHeadYaw * 0.55, -0.5, 0.5);
      pose.headPitch = clamp(lookHeadPitch * 0.4 - 0.28 * peak, -0.4, 0.22);
      pose.headRoll = Math.sin(poseElapsed * 2.8) * 0.11 * peak;
      pose.antennaX = -0.3 * peak;
      pose.leftArmX = -0.22 * peak;
      pose.leftArmZ = lerpNumber(-0.06, -2.02, peak);
      pose.leftForearmX = -0.18 * peak;
      pose.leftForearmZ = lerpNumber(0.04, -0.26, peak);
      pose.rightArmX = -0.22 * peak;
      pose.rightArmZ = lerpNumber(-0.82, 0.44, peak);
      pose.rightForearmZ = lerpNumber(-1.74, 0.24, peak);
      pose.rightHandZ = lerpNumber(-0.1, -0.28, peak);
      pose.leftLegX = 0.18 * peak;
      pose.rightLegX = -0.14 * peak;
      pose.leftKneeX = 0.24 * peak;
      pose.eyeExpression = peak > 0.45 ? 'happy' : 'normal';
      pose.eyeGlow = 1.65 + peak * 0.25;
      pose.smileScale = 1.0 + peak * 0.18;
      return;
    }

    case 'idle_air_sit_relax': {
      // 18. Floating seated mid-air in chilled zero-gravity lounge pose
      const hover = Math.sin(elapsed * 1.65);
      pose.rootY = (0.17 + hover * 0.055) * softIn;
      pose.bodyPitch = -0.14 * softIn;
      pose.bodyRoll = Math.sin(elapsed * 1.1) * 0.05 * softIn;
      pose.bodyYaw = lookBodyYaw * 0.78;
      pose.headYaw = clamp(lookHeadYaw * 0.88, -0.62, 0.62);
      pose.headPitch = clamp(lookHeadPitch * 0.75 + 0.08 * softIn, -0.3, 0.32);
      pose.headRoll = Math.sin(elapsed * 1.1) * 0.06;
      pose.antennaX = -0.14 * softIn;
      // Legs lifted into a cute floating seated posture
      pose.leftLegX = -0.88 * softIn;
      pose.rightLegX = -0.78 * softIn;
      pose.leftLegZ = -0.18 * softIn;
      pose.rightLegZ = 0.18 * softIn;
      pose.leftKneeX = (1.18 + Math.sin(elapsed * 2.2) * 0.08) * softIn;
      pose.rightKneeX = (1.12 - Math.sin(elapsed * 2.2) * 0.08) * softIn;
      // Arms resting relaxed near knees / hips
      pose.leftArmX = -0.42 * softIn;
      pose.leftArmY = 0.24 * softIn;
      pose.leftArmZ = -0.22;
      pose.leftForearmX = -0.34 * softIn;
      pose.rightArmX = -0.34 * softIn;
      pose.rightArmY = -0.36 * softIn;
      pose.rightArmZ = -0.66;
      pose.rightForearmZ = -1.24;
      pose.eyeExpression = 'happy';
      pose.eyeGlow = 1.66;
      pose.smileScale = 1.14;
      return;
    }

    case 'idle_play_with_hands': {
      // 19. Cute fidgeting — playfully tapping & twiddling both hands in front of chest
      const fidget = Math.sin(poseElapsed * 7.2);
      const fidgetAlt = Math.cos(poseElapsed * 7.2);
      pose.rootY = 0.025 + breath * 0.035;
      pose.bodyYaw = lookBodyYaw * 0.68;
      pose.bodyPitch = 0.06 * softIn;
      pose.headYaw = clamp(lookHeadYaw * 0.6 + fidget * 0.06, -0.58, 0.58);
      pose.headPitch = clamp(lookHeadPitch * 0.4 + 0.18 * softIn, -0.2, 0.34);
      pose.headRoll = fidget * 0.07 * softIn;
      pose.leftArmX = (-0.72 + fidget * 0.08) * softIn;
      pose.leftArmY = (0.56 + fidgetAlt * 0.1) * softIn;
      pose.leftArmZ = -0.16;
      pose.leftForearmX = (-0.54 + fidgetAlt * 0.12) * softIn;
      pose.leftForearmZ = (0.58 + fidget * 0.16) * softIn;
      pose.rightArmX = (-0.24 - fidget * 0.08) * softIn;
      pose.rightArmY = (-0.76 - fidgetAlt * 0.1) * softIn;
      pose.rightArmZ = -0.54 + fidget * 0.08;
      pose.rightForearmX = 0.14 * softIn;
      pose.rightForearmZ = -0.46 + fidgetAlt * 0.2;
      pose.rightHandZ = 0.12 + fidget * 0.24;
      pose.eyeGlow = 1.72;
      pose.smileScale = 1.12;
      return;
    }

    case 'idle_inspect_nails_body': {
      // 20. Nonchalantly lifting right hand to inspect fingers/nails, then admiring shiny SA chest
      const phase = poseElapsed % 4.4;
      const inspectingHand = smoothstep(0.1, 0.6, phase) * (1 - smoothstep(2.2, 2.7, phase));
      const inspectingChest = smoothstep(2.4, 2.9, phase) * (1 - smoothstep(4.0, 4.4, phase));
      pose.rootY = 0.03 + breath * 0.035;
      pose.bodyYaw = lookBodyYaw * 0.55 - inspectingHand * 0.14;
      pose.headYaw = clamp(lookHeadYaw * 0.5 + inspectingHand * 0.24, -0.58, 0.58);
      pose.headPitch = clamp(
        lookHeadPitch * 0.4 - inspectingHand * 0.06 + inspectingChest * 0.28,
        -0.3,
        0.36,
      );
      pose.headRoll = -inspectingHand * 0.14 + inspectingChest * 0.1;
      // Right hand raised near eyes to inspect fingers
      pose.rightArmX = lerpNumber(0.04, -0.34, inspectingHand);
      pose.rightArmY = lerpNumber(0, -0.74, inspectingHand);
      pose.rightArmZ = lerpNumber(-0.82, -0.14 + Math.sin(poseElapsed * 4.0) * 0.05, inspectingHand);
      pose.rightForearmZ = lerpNumber(-1.74, 0.24 + Math.sin(poseElapsed * 3.5) * 0.12, inspectingHand);
      pose.rightHandZ = lerpNumber(-0.1, 0.24 + Math.sin(poseElapsed * 5.0) * 0.18, inspectingHand);
      // Left hand rests proudly on hip during inspection
      pose.leftArmX = 0.06 * softIn;
      pose.leftArmY = -0.18 * softIn;
      pose.leftArmZ = -0.44 * softIn;
      pose.leftForearmZ = 0.92 * softIn;
      pose.eyeGlow = 1.72;
      pose.smileScale = 1.1;
      return;
    }

    case 'idle_spontaneous_friendly_wave': {
      // 21. Spontaneous cheerful wave with bright double-beat & playful wink
      const env = Math.sin(clamp(poseElapsed / 2.8, 0, 1) * Math.PI);
      const wag = Math.sin(poseElapsed * 11.2) * 0.36 * env;
      pose.rootY = 0.04 + env * 0.06 + breath * 0.025;
      pose.bodyRoll = -0.06 * env;
      pose.bodyYaw = lookBodyYaw * 0.8;
      pose.headYaw = clamp(lookHeadYaw * 0.88, -0.62, 0.62);
      pose.headRoll = 0.12 * env;
      pose.antennaZ = wag * 0.55;
      pose.rightArmX = -0.1 * env;
      pose.rightArmY = 0.04 * env;
      pose.rightArmZ = lerpNumber(-0.82, 0.14, env);
      pose.rightForearmZ = lerpNumber(-1.74, 0.08 + wag, env);
      pose.rightHandZ = lerpNumber(-0.1, -0.22 + wag * 0.6, env);
      pose.leftArmZ = -0.16 - env * 0.1;
      pose.leftKneeX = 0.14 * env;
      pose.eyeExpression = env > 0.55 ? 'wink_right' : 'normal';
      pose.eyeGlow = 1.65 + env * 0.32;
      pose.smileScale = 1.08 + env * 0.18;
      return;
    }

    case 'idle_light_hop_in_place': {
      // 22. Light joyful hops in place with bouncy squash-and-stretch
      const hopPhase = Math.abs(Math.sin(poseElapsed * 5.2));
      const squash = 1 - hopPhase;
      pose.rootY = 0.015 + hopPhase * 0.16;
      pose.torsoScaleY = 1 + hopPhase * 0.055 - squash * 0.045;
      pose.torsoScaleX = 1 - hopPhase * 0.025 + squash * 0.035;
      pose.bodyYaw = lookBodyYaw * 0.85;
      pose.headYaw = clamp(lookHeadYaw * 0.88, -0.62, 0.62);
      pose.headPitch = clamp(lookHeadPitch * 0.8 - hopPhase * 0.06, -0.34, 0.28);
      pose.antennaZ = Math.sin(poseElapsed * 5.2) * 0.18;
      pose.leftArmZ = -0.14 - hopPhase * 0.28;
      pose.rightArmZ = -0.74 + hopPhase * 0.28;
      pose.rightForearmZ = -1.58 + hopPhase * 0.34;
      pose.leftLegX = -0.22 * hopPhase;
      pose.rightLegX = -0.22 * hopPhase;
      pose.leftKneeX = 0.42 * hopPhase + squash * 0.16;
      pose.rightKneeX = 0.42 * hopPhase + squash * 0.16;
      pose.eyeGlow = 1.78;
      pose.smileScale = 1.15;
      return;
    }

    case 'idle_head_bob_hum': {
      // 23. Content humming groove — rhythmic head bobs, happy closed-arc eyes & foot sway
      const beat = Math.sin(poseElapsed * 5.6);
      const halfBeat = Math.sin(poseElapsed * 2.8);
      pose.rootY = 0.03 + Math.abs(beat) * 0.04;
      pose.bodyRoll = halfBeat * 0.08 * softIn;
      pose.bodyYaw = lookBodyYaw * 0.72 + halfBeat * 0.08;
      pose.headYaw = clamp(lookHeadYaw * 0.78, -0.6, 0.6);
      pose.headPitch = clamp(lookHeadPitch * 0.6 + beat * 0.11, -0.3, 0.32);
      pose.headRoll = halfBeat * 0.14 * softIn;
      pose.antennaZ = -halfBeat * 0.24 * softIn;
      pose.leftArmZ = -0.16 - Math.max(0, halfBeat) * 0.14;
      pose.rightArmZ = -0.72 + Math.max(0, -halfBeat) * 0.16;
      pose.rightForearmZ = -1.48 + beat * 0.12;
      pose.leftLegX = beat * 0.12 * softIn;
      pose.rightLegX = -beat * 0.12 * softIn;
      pose.leftKneeX = Math.max(0, beat) * 0.24;
      pose.rightKneeX = Math.max(0, -beat) * 0.24;
      pose.eyeExpression = 'happy';
      pose.eyeGlow = 1.74;
      pose.smileScale = 1.16;
      return;
    }

    case 'idle_check_antenna_pat': {
      // 24. Reaching up playfully to pat/adjust its own split antenna orb!
      const env = Math.sin(clamp(poseElapsed / 3.2, 0, 1) * Math.PI);
      const pat = Math.sin(poseElapsed * 10.0) * 0.14 * env;
      pose.rootY = 0.025 + breath * 0.035;
      pose.bodyRoll = -0.06 * env;
      pose.headYaw = clamp(lookHeadYaw * 0.8, -0.58, 0.58);
      pose.headPitch = clamp(lookHeadPitch * 0.7 - 0.1 * env, -0.34, 0.25);
      pose.headRoll = 0.12 * env + pat * 0.4;
      // Antenna bounces springily in response to the hand pat!
      pose.antennaZ = -0.26 * env + pat * 1.4;
      pose.antennaX = 0.16 * env;
      // Right blue arm reaches up & pats top of head/antenna
      pose.rightArmX = -0.18 * env;
      pose.rightArmY = -0.45 * env;
      pose.rightArmZ = lerpNumber(-0.82, 0.42, env);
      pose.rightForearmZ = lerpNumber(-1.74, 0.88 + pat, env);
      pose.rightHandZ = lerpNumber(-0.1, 0.28 + pat, env);
      pose.leftArmZ = -0.12 - breath * 0.03;
      pose.eyeGlow = 1.75;
      pose.smileScale = 1.12;
      return;
    }

    case 'idle_balance_one_foot': {
      // 25. Playful tightrope balance on one foot with arms spread out for balance
      const wobble = Math.sin(poseElapsed * 3.4);
      pose.rootX = wobble * 0.04 * softIn;
      pose.rootY = 0.08 + Math.abs(wobble) * 0.03;
      pose.bodyRoll = wobble * 0.16 * softIn;
      pose.bodyYaw = lookBodyYaw * 0.72;
      pose.headYaw = clamp(lookHeadYaw * 0.85, -0.6, 0.6);
      pose.headRoll = -wobble * 0.12 * softIn;
      pose.antennaZ = -wobble * 0.32 * softIn;
      // Both arms spread wide like a cute tightrope walker
      pose.leftArmZ = (-1.18 + wobble * 0.22) * softIn;
      pose.leftForearmZ = -0.12;
      pose.rightArmZ = lerpNumber(-0.82, -0.02 + wobble * 0.22, softIn);
      pose.rightForearmZ = lerpNumber(-1.74, -0.58 + wobble * 0.18, softIn);
      // Left leg tucked up high while balancing on right boot
      pose.leftLegX = -0.62 * softIn;
      pose.leftKneeX = 1.1 * softIn;
      pose.leftLegZ = -0.14 * softIn;
      pose.rightLegX = 0.05 * softIn;
      pose.rightKneeX = 0.08 * softIn;
      pose.eyeExpression = 'focused';
      pose.eyeGlow = 1.8;
      pose.smileScale = 1.06;
      return;
    }

    case 'idle_peekaboo_shy_duck': {
      // 26. Playful crouch-duck low then popping cheerfully back up!
      const tNorm = clamp(poseElapsed / 3.4, 0, 1);
      const duck = smoothstep(0.05, 0.3, tNorm) * (1 - smoothstep(0.55, 0.72, tNorm));
      const pop = smoothstep(0.68, 0.82, tNorm) * (1 - smoothstep(0.86, 1.0, tNorm));
      pose.rootY = 0.02 - duck * 0.18 + pop * 0.14;
      pose.torsoScaleY = 1 - duck * 0.07 + pop * 0.07;
      pose.torsoScaleX = 1 + duck * 0.06 - pop * 0.03;
      pose.bodyPitch = duck * 0.2 - pop * 0.08;
      pose.headYaw = clamp(lookHeadYaw * 0.88, -0.6, 0.6);
      pose.headPitch = clamp(lookHeadPitch * 0.7 - duck * 0.18, -0.36, 0.25);
      pose.leftArmX = -0.55 * duck;
      pose.leftArmZ = -0.16 - pop * 0.78;
      pose.rightArmX = -0.35 * duck;
      pose.rightArmZ = -0.78 + pop * 0.85;
      pose.rightForearmZ = -1.68 + pop * 1.45;
      pose.leftKneeX = duck * 0.88;
      pose.rightKneeX = duck * 0.88;
      pose.leftLegX = -duck * 0.48;
      pose.rightLegX = -duck * 0.48;
      pose.eyeExpression = pop > 0.35 ? 'happy' : 'normal';
      pose.eyeGlow = 1.68 + pop * 0.4;
      pose.smileScale = 1.06 + pop * 0.2;
      return;
    }

    case 'idle_arm_circles_warmup': {
      // 27. Cheerful robotic arm-circle warm-up exercise
      const c = poseElapsed * 4.4;
      pose.rootY = 0.04 + Math.abs(Math.sin(c)) * 0.035;
      pose.bodyYaw = lookBodyYaw * 0.7 + Math.sin(c * 0.5) * 0.1;
      pose.headYaw = clamp(lookHeadYaw * 0.85, -0.6, 0.6);
      pose.headRoll = Math.sin(c * 0.5) * 0.08;
      pose.leftArmX = Math.sin(c) * 0.62 * softIn;
      pose.leftArmZ = (-0.64 + Math.cos(c) * 0.48) * softIn;
      pose.leftForearmX = -0.24 * softIn;
      pose.rightArmX = Math.sin(c + Math.PI) * 0.52 * softIn;
      pose.rightArmZ = lerpNumber(-0.82, -0.28 + Math.cos(c + Math.PI) * 0.42, softIn);
      pose.rightForearmZ = lerpNumber(-1.74, -0.78 + Math.sin(c) * 0.24, softIn);
      pose.leftKneeX = (0.14 + Math.max(0, Math.sin(c)) * 0.18) * softIn;
      pose.rightKneeX = (0.14 + Math.max(0, -Math.sin(c)) * 0.18) * softIn;
      pose.eyeGlow = 1.74;
      pose.smileScale = 1.12;
      return;
    }

    case 'idle_daydream_float_gaze': {
      // 28. Dreamy slow figure-8 zero-gravity float gazing softly upward
      const t = poseElapsed * 1.35;
      pose.rootX = Math.sin(t) * 0.075 * softIn;
      pose.rootY = (0.13 + Math.sin(t * 2.0) * 0.045) * softIn;
      pose.bodyRoll = -Math.cos(t) * 0.1 * softIn;
      pose.bodyPitch = -0.1 * softIn;
      pose.bodyYaw = lookBodyYaw * 0.6 + Math.sin(t) * 0.14;
      pose.headYaw = clamp(lookHeadYaw * 0.6 + Math.sin(t) * 0.18, -0.6, 0.6);
      pose.headPitch = clamp(lookHeadPitch * 0.45 - 0.2 * softIn, -0.36, 0.2);
      pose.headRoll = Math.sin(t) * 0.14 * softIn;
      pose.antennaZ = -Math.sin(t) * 0.22 * softIn;
      pose.leftArmZ = -0.34 - Math.sin(t) * 0.12;
      pose.rightArmZ = -0.52 + Math.sin(t) * 0.12;
      pose.rightForearmZ = -1.32 + Math.cos(t) * 0.12;
      pose.leftLegX = -0.24 * softIn;
      pose.rightLegX = -0.12 * softIn;
      pose.leftKneeX = 0.48 * softIn;
      pose.rightKneeX = 0.32 * softIn;
      pose.eyeGlow = 1.68;
      pose.smileScale = 1.14;
      return;
    }

    case 'idle_dust_off_chest_pride': {
      // 29. Playfully brushing/polishing its shiny SA chest emblem with proud posture
      const brush = Math.sin(poseElapsed * 9.5);
      const env = Math.sin(clamp(poseElapsed / 3.2, 0, 1) * Math.PI);
      pose.rootY = 0.03 + env * 0.04 + breath * 0.025;
      pose.torsoScaleY = 1 + env * 0.04;
      pose.bodyPitch = -0.08 * env;
      pose.bodyYaw = lookBodyYaw * 0.78;
      pose.headYaw = clamp(lookHeadYaw * 0.82, -0.6, 0.6);
      pose.headPitch = clamp(lookHeadPitch * 0.5 + 0.16 * env, -0.25, 0.34);
      pose.headRoll = 0.08 * env;
      // Right blue hand sweeps across SA chest badge polishing it
      pose.rightArmX = -0.28 * env;
      pose.rightArmY = (-0.82 + brush * 0.14) * env;
      pose.rightArmZ = lerpNumber(-0.82, -0.44 + brush * 0.12, env);
      pose.rightForearmZ = lerpNumber(-1.74, -0.18 + brush * 0.32, env);
      pose.rightHandZ = 0.18 * env;
      // Left pink hand proudly on hip
      pose.leftArmX = 0.06 * env;
      pose.leftArmY = -0.18 * env;
      pose.leftArmZ = -0.46 * env;
      pose.leftForearmZ = 0.96 * env;
      pose.eyeExpression = env > 0.45 ? 'happy' : 'normal';
      pose.eyeGlow = 1.82;
      pose.smileScale = 1.18;
      return;
    }

    case 'idle_tiny_twirl_hover': {
      // 30. Graceful slow-motion spontaneous 360° hover twirl settling smoothly back
      const spinProgress = smoothstep(0.15, 2.25, poseElapsed);
      const lift = Math.sin(clamp((poseElapsed - 0.1) / 2.2, 0, 1) * Math.PI);
      pose.spinYaw = spinProgress * Math.PI * 2;
      pose.rootY = 0.04 + lift * 0.14 + breath * 0.025;
      pose.bodyRoll = Math.sin(spinProgress * Math.PI * 2) * 0.1 * lift;
      pose.bodyYaw = lookBodyYaw * 0.65;
      pose.headYaw = clamp(lookHeadYaw * 0.75, -0.6, 0.6);
      pose.antennaZ = -0.22 * lift;
      pose.leftArmZ = -0.12 - lift * 0.92;
      pose.leftForearmZ = -0.14 * lift;
      pose.rightArmZ = lerpNumber(-0.82, -0.08, lift);
      pose.rightForearmZ = lerpNumber(-1.74, -0.64, lift);
      pose.leftLegX = -0.16 * lift;
      pose.rightLegX = 0.16 * lift;
      pose.leftKneeX = 0.36 * lift;
      pose.rightKneeX = 0.22 * lift;
      pose.eyeExpression = lift > 0.4 ? 'happy' : 'normal';
      pose.eyeGlow = 1.72 + lift * 0.24;
      pose.smileScale = 1.14;
      return;
    }

    case 'idle_dynamic_screen_knock': {
      // 151. Realistic 3-Phase Screen Knock (#151):
      // 5 consecutive knocks per burst separated by 230ms; each knock = 70ms Anticipation -> 50ms Impact -> 110ms Recoil
      const KNOCK_COUNT = 5;
      const SINGLE_KNOCK_DURATION = 0.23;
      const KNOCK_BURST_DURATION = SINGLE_KNOCK_DURATION * KNOCK_COUNT;
      const ANTICIPATION_END = 0.07; // 70ms
      const IMPACT_END = 0.12; // 70ms + 50ms = 120ms (exact glass contact moment)
      const tapTime =
        typeof knockTapElapsed === 'number'
          ? knockTapElapsed
          : poseElapsed;

      const localTap =
        tapTime >= 0 && tapTime < KNOCK_BURST_DURATION
          ? tapTime % SINGLE_KNOCK_DURATION
          : -1;

      let handScale = 1.0;
      let screenTranslateYPx = 0;
      let forwardImpulse = 0;
      let wristTilt = 0;

      if (localTap >= 0) {
        if (localTap < ANTICIPATION_END) {
          // Phase 1: Anticipation (70ms) -> scale(0.94) translateY(-3px) + slight wrist tilt
          const p = smoothstep(0, ANTICIPATION_END, localTap);
          handScale = lerpNumber(1.0, 0.94, p);
          screenTranslateYPx = lerpNumber(0, -3, p);
          forwardImpulse = lerpNumber(0, -0.32, p);
          wristTilt = lerpNumber(0, 0.16, p);
        } else if (localTap < IMPACT_END) {
          // Phase 2: Sharp Impact (50ms) -> scale(1.16) translateY(2px) hitting glass at 120ms
          const t = (localTap - ANTICIPATION_END) / (IMPACT_END - ANTICIPATION_END);
          const p = t * t;
          handScale = lerpNumber(0.94, 1.16, p);
          screenTranslateYPx = lerpNumber(-3, 2, p);
          forwardImpulse = lerpNumber(-0.32, 1.0, p);
          wristTilt = lerpNumber(0.16, -0.18, p);
        } else {
          // Phase 3: Elastic Recoil (110ms) -> immediate solid-glass rebound back to scale(1.0)
          const t = (localTap - IMPACT_END) / (SINGLE_KNOCK_DURATION - IMPACT_END);
          const rebound = 1 - Math.pow(1 - t, 3);
          handScale = lerpNumber(1.16, 1.0, rebound);
          screenTranslateYPx = lerpNumber(2, 0, rebound);
          forwardImpulse = lerpNumber(1.0, 0.0, rebound);
          wristTilt = lerpNumber(-0.18, 0.0, rebound);
        }
      }

      const contactImpact = Math.max(0, forwardImpulse);

      // Strict proportional preservation — zero stretching or eye enlargement
      pose.torsoScaleX = 1;
      pose.torsoScaleY = 1;
      pose.eyeScale = 1;
      pose.eyeExpression = 'normal';
      pose.eyeGlow = 1.55;
      pose.smileScale = 1.02;
      pose.smileScaleY = 1;

      // Shoulder & torso respond physically to each glass impact
      pose.rootY = 0.03 + breath * 0.02 + contactImpact * 0.01;
      pose.bodyPitch = 0.1 * softIn + forwardImpulse * 0.14;
      pose.bodyYaw = clamp(lookBodyYaw * 0.3 - 0.1 * softIn - contactImpact * 0.08, -0.45, 0.45);
      pose.bodyRoll = -0.03 * softIn;

      // Natural head tilt keeping default eyes & facial features untouched
      pose.headYaw = clamp(lookHeadYaw * 0.4 + 0.08 * softIn, -0.5, 0.5);
      pose.headPitch = clamp(lookHeadPitch * 0.4 - 0.04 * softIn, -0.32, 0.26);
      pose.headRoll = 0.12 * softIn + Math.sin(poseElapsed * 1.4) * 0.012;
      pose.antennaZ = -0.08 * softIn - contactImpact * 0.04;
      pose.antennaX = 0.08 * softIn + forwardImpulse * 0.06;

      // Left (Pink) arm stays relaxed & natural at side
      pose.leftArmX = 0;
      pose.leftArmY = 0;
      pose.leftArmZ = -0.1 - breath * 0.025;
      pose.leftForearmX = 0;
      pose.leftForearmZ = -0.02;

      // Right (Blue) arm locked laterally & driven through 3-phase glass knock physics
      pose.rightArmX = lerpNumber(0.04, -0.34 - forwardImpulse * 0.22, softIn);
      pose.rightArmY = lerpNumber(0, -1.02, softIn);
      pose.rightArmZ = lerpNumber(-0.82, -0.44, softIn);
      pose.rightForearmX = lerpNumber(0, 0.88 + forwardImpulse * 0.42, softIn);
      pose.rightForearmZ = lerpNumber(-1.74, -0.14, softIn);
      pose.rightHandZ = lerpNumber(-0.1, 0.02, softIn) + wristTilt;
      pose.rightShoulderForwardZ = 0.07 * softIn + forwardImpulse * 0.1;
      pose.rightHandForwardZ = 0.04 * softIn + forwardImpulse * 0.18;
      // Convert screen-space translateY (-3px/+2px) to Three.js +Y (upward)
      pose.rightHandOffsetY = -screenTranslateYPx * 0.0205;
      pose.rightHandScale = handScale;
      return;
    }
  }
}

// ============================================================================
// 10 New Thinking & Listening Keyframe Poses
// ============================================================================

function applyThinkingExtendedPose(
  pose: SARobotPoseTargets,
  poseId: SAThinkingPoseId,
  elapsed: number,
  poseElapsed: number,
  lookHeadYaw: number,
  lookHeadPitch: number,
  lookBodyYaw: number,
): void {
  pose.poseId = poseId;
  const softIn = smoothstep(0, 0.45, poseElapsed);
  const ponder = Math.sin(elapsed * 2.4);

  switch (poseId) {
    case 'think_right_hand_chin': {
      // 1. Right blue hand thoughtfully resting on chin, tilted upward in concentration
      pose.rootY = 0.03 + Math.sin(elapsed * 2.2) * 0.035;
      pose.bodyYaw = lookBodyYaw * 0.45 - 0.08;
      pose.headYaw = clamp(lookHeadYaw * 0.65 + Math.sin(elapsed * 1.6) * 0.12, -0.58, 0.58);
      pose.headPitch = clamp(lookHeadPitch * 0.35 - 0.21 + ponder * 0.04, -0.34, 0.18);
      pose.headRoll = 0.18 + ponder * 0.04;
      pose.antennaZ = -0.14 + ponder * 0.06;
      pose.rightArmX = -0.34;
      pose.rightArmY = 0.72;
      pose.rightArmZ = -0.2 + ponder * 0.04;
      pose.rightForearmX = 0.15;
      pose.rightForearmZ = 0.78 + Math.sin(elapsed * 3.2) * 0.05;
      pose.rightHandZ = 0.18;
      pose.leftArmX = -0.18;
      pose.leftArmY = 0.25;
      pose.leftArmZ = 0.1;
      pose.leftForearmX = -0.22;
      pose.leftForearmZ = 0.2;
      pose.eyeGlow = 1.45 + Math.sin(elapsed * 6.5) * 0.4;
      pose.smileScale = 0.94;
      return;
    }

    case 'think_left_hand_head': {
      // 2. Left pink hand raised thoughtfully to side of head / temple
      pose.rootY = 0.035 + Math.sin(elapsed * 2.1) * 0.03;
      pose.bodyYaw = lookBodyYaw * 0.5 + 0.08 * softIn;
      pose.bodyRoll = -0.05 * softIn;
      pose.headYaw = clamp(lookHeadYaw * 0.62 - 0.08 * softIn, -0.58, 0.58);
      pose.headPitch = clamp(lookHeadPitch * 0.4 - 0.12 + ponder * 0.03, -0.34, 0.2);
      pose.headRoll = -0.16 * softIn + ponder * 0.035;
      pose.antennaZ = 0.18 * softIn;
      // Left pink arm lifted up & bent inward toward temple
      pose.leftArmX = -0.28 * softIn;
      pose.leftArmY = 0.24 * softIn;
      pose.leftArmZ = -1.64 * softIn;
      pose.leftForearmX = -0.3 * softIn;
      pose.leftForearmZ = 1.38 * softIn + Math.sin(elapsed * 3.6) * 0.06;
      // Right arm tucked calmly by waist
      pose.rightArmX = -0.12;
      pose.rightArmY = -0.2;
      pose.rightArmZ = -0.76;
      pose.rightForearmZ = -1.62;
      pose.eyeGlow = 1.5 + Math.sin(elapsed * 6.0) * 0.35;
      pose.smileScale = 0.95;
      return;
    }

    case 'think_look_up_focused': {
      // 3. Looking upward in deep focused calculation, hands gently poised in front
      pose.rootY = 0.05 + Math.sin(elapsed * 2.0) * 0.03;
      pose.bodyPitch = -0.08 * softIn;
      pose.bodyYaw = lookBodyYaw * 0.45;
      pose.headYaw = clamp(lookHeadYaw * 0.5 + Math.sin(elapsed * 1.4) * 0.14, -0.58, 0.58);
      pose.headPitch = clamp(lookHeadPitch * 0.25 - 0.3 + Math.sin(elapsed * 2.0) * 0.04, -0.38, 0.1);
      pose.headRoll = 0.07 * Math.sin(elapsed * 1.5);
      pose.antennaX = -0.22 * softIn;
      pose.antennaY = poseElapsed * 1.2;
      pose.leftArmX = -0.45 * softIn;
      pose.leftArmY = 0.38 * softIn;
      pose.leftArmZ = -0.14;
      pose.leftForearmX = -0.48 * softIn;
      pose.leftForearmZ = 0.32 * softIn;
      pose.rightArmX = -0.36 * softIn;
      pose.rightArmY = -0.42 * softIn;
      pose.rightArmZ = -0.58;
      pose.rightForearmZ = -1.05;
      pose.eyeGlow = 1.65 + Math.sin(elapsed * 7.2) * 0.35;
      pose.smileScale = 0.96;
      return;
    }

    case 'think_slow_analyzing_nod': {
      // 4. Slow deliberate nodding as if absorbing & analyzing each detail
      const nod = Math.sin(poseElapsed * 2.6);
      pose.rootY = 0.025 + Math.sin(elapsed * 2.1) * 0.03;
      pose.bodyPitch = 0.06 * softIn + nod * 0.035;
      pose.bodyYaw = lookBodyYaw * 0.65;
      pose.headYaw = clamp(lookHeadYaw * 0.72, -0.58, 0.58);
      pose.headPitch = clamp(lookHeadPitch * 0.45 + 0.04 + nod * 0.15, -0.28, 0.32);
      pose.headRoll = 0.07 * softIn;
      pose.antennaX = nod * 0.18;
      pose.leftArmX = -0.26 * softIn;
      pose.leftArmY = 0.3 * softIn;
      pose.leftArmZ = -0.12;
      pose.leftForearmX = -0.32 * softIn;
      pose.rightArmX = -0.22 * softIn;
      pose.rightArmY = -0.62 * softIn;
      pose.rightArmZ = -0.42;
      pose.rightForearmZ = -0.35 + nod * 0.08;
      pose.eyeGlow = 1.65 + Math.sin(elapsed * 5.0) * 0.22;
      pose.smileScale = 1.02;
      return;
    }

    case 'think_lean_forward_attentive': {
      // 5. Leaning torso forward attentively to listen carefully to the student
      pose.rootY = 0.035 + Math.sin(elapsed * 2.3) * 0.025;
      pose.bodyPitch = 0.2 * softIn;
      pose.bodyYaw = lookBodyYaw * 0.72;
      pose.headYaw = clamp(lookHeadYaw * 0.78, -0.6, 0.6);
      pose.headPitch = clamp(lookHeadPitch * 0.5 - 0.12 * softIn, -0.32, 0.22);
      pose.headRoll = 0.12 * softIn;
      pose.antennaX = 0.25 * softIn;
      pose.antennaZ = -0.1 * softIn;
      pose.leftArmX = -0.3 * softIn;
      pose.leftArmZ = -0.18;
      pose.leftForearmX = -0.35 * softIn;
      pose.rightArmX = -0.3 * softIn;
      pose.rightArmY = -0.24 * softIn;
      pose.rightArmZ = -0.56;
      pose.rightForearmZ = -1.12;
      pose.leftKneeX = 0.22 * softIn;
      pose.rightKneeX = 0.22 * softIn;
      pose.eyeGlow = 1.85;
      pose.smileScale = 1.04;
      return;
    }

    case 'think_antenna_spin_scan': {
      // 6. Spinning/twirling the split pink-blue antenna like an active idea radar!
      pose.rootY = 0.045 + Math.sin(elapsed * 2.8) * 0.035;
      pose.bodyYaw = lookBodyYaw * 0.6;
      pose.headYaw = clamp(lookHeadYaw * 0.7 + Math.sin(poseElapsed * 2.0) * 0.08, -0.58, 0.58);
      pose.headPitch = clamp(lookHeadPitch * 0.45 - 0.08, -0.32, 0.22);
      pose.headRoll = Math.sin(poseElapsed * 2.2) * 0.12;
      // Continuous smooth 360° antenna spin with slight orbital wobble!
      pose.antennaY = poseElapsed * 5.8;
      pose.antennaZ = Math.sin(poseElapsed * 5.8) * 0.18 * softIn;
      pose.antennaX = Math.cos(poseElapsed * 5.8) * 0.18 * softIn;
      pose.leftArmX = -0.22;
      pose.leftArmZ = -0.2 - Math.sin(poseElapsed * 3.0) * 0.06;
      pose.rightArmX = -0.22;
      pose.rightArmZ = -0.62 + Math.sin(poseElapsed * 3.0) * 0.06;
      pose.rightForearmZ = -1.25;
      pose.eyeGlow = 1.65 + Math.sin(elapsed * 8.5) * 0.4;
      pose.smileScale = 1.0;
      return;
    }

    case 'think_hands_folded_ponder': {
      // 7. Both hands folded neatly in front of torso with gentle contemplative sway
      const sway = Math.sin(elapsed * 1.9);
      pose.rootY = 0.03 + Math.sin(elapsed * 2.0) * 0.03;
      pose.bodyRoll = sway * 0.065 * softIn;
      pose.bodyYaw = lookBodyYaw * 0.58 + sway * 0.06;
      pose.headYaw = clamp(lookHeadYaw * 0.68, -0.58, 0.58);
      pose.headPitch = clamp(lookHeadPitch * 0.45 - 0.06, -0.3, 0.24);
      pose.headRoll = -sway * 0.1 * softIn;
      pose.leftArmX = -0.52 * softIn;
      pose.leftArmY = 0.55 * softIn;
      pose.leftArmZ = -0.06;
      pose.leftForearmX = -0.55 * softIn;
      pose.leftForearmZ = 0.52 * softIn;
      pose.rightArmX = -0.32 * softIn;
      pose.rightArmY = -0.78 * softIn;
      pose.rightArmZ = -0.62;
      pose.rightForearmX = 0.12 * softIn;
      pose.rightForearmZ = -0.52;
      pose.eyeGlow = 1.55 + Math.sin(elapsed * 5.5) * 0.3;
      pose.smileScale = 0.98;
      return;
    }

    case 'think_head_tilt_listen_left': {
      // 8. Tilting ear cup attentively while right hand floats poised mid-air
      pose.rootY = 0.035 + Math.sin(elapsed * 2.2) * 0.03;
      pose.bodyYaw = lookBodyYaw * 0.6 + 0.14 * softIn;
      pose.bodyPitch = 0.08 * softIn;
      pose.headYaw = clamp(lookHeadYaw * 0.6 + 0.18 * softIn, -0.6, 0.6);
      pose.headPitch = clamp(lookHeadPitch * 0.45 - 0.05, -0.3, 0.24);
      pose.headRoll = 0.22 * softIn;
      pose.antennaZ = 0.2 * softIn;
      pose.rightArmX = -0.28 * softIn;
      pose.rightArmY = -0.36 * softIn;
      pose.rightArmZ = -0.36 + ponder * 0.05;
      pose.rightForearmZ = -0.45 + ponder * 0.08;
      pose.leftArmX = -0.12;
      pose.leftArmZ = -0.14;
      pose.eyeGlow = 1.75;
      pose.smileScale = 1.02;
      return;
    }

    case 'think_chin_tap_rhythm': {
      // 9. Hand near chin with gentle rhythmic thinking micro-taps
      const tap = Math.sin(poseElapsed * 6.5) * 0.09;
      pose.rootY = 0.03 + Math.sin(elapsed * 2.3) * 0.03;
      pose.bodyYaw = lookBodyYaw * 0.5 - 0.06;
      pose.headYaw = clamp(lookHeadYaw * 0.65 - 0.08, -0.58, 0.58);
      pose.headPitch = clamp(lookHeadPitch * 0.35 - 0.16 + tap * 0.25, -0.34, 0.2);
      pose.headRoll = 0.15 + Math.sin(elapsed * 1.8) * 0.04;
      pose.antennaZ = -0.16 + tap * 0.6;
      pose.rightArmX = -0.34;
      pose.rightArmY = 0.72;
      pose.rightArmZ = -0.2;
      pose.rightForearmX = 0.16;
      pose.rightForearmZ = 0.8 + tap;
      pose.rightHandZ = 0.18 + tap * 1.4;
      // Left hand resting on hip while thinking
      pose.leftArmX = 0.06;
      pose.leftArmY = -0.16;
      pose.leftArmZ = -0.44 * softIn;
      pose.leftForearmZ = 0.92 * softIn;
      pose.eyeGlow = 1.52 + Math.sin(elapsed * 7.0) * 0.35;
      pose.smileScale = 0.96;
      return;
    }

    case 'think_deep_hover_meditate': {
      // 10. Calm floating deep-concentration pose with bent knees & slow glowing antenna
      const hover = Math.sin(elapsed * 2.0);
      pose.rootY = (0.12 + hover * 0.045) * softIn;
      pose.bodyPitch = -0.04 * softIn;
      pose.bodyYaw = lookBodyYaw * 0.55;
      pose.headYaw = clamp(lookHeadYaw * 0.65, -0.58, 0.58);
      pose.headPitch = clamp(lookHeadPitch * 0.4 - 0.1, -0.32, 0.22);
      pose.antennaY = poseElapsed * 2.4;
      pose.antennaX = -0.12 * softIn;
      pose.leftArmX = -0.38 * softIn;
      pose.leftArmY = 0.18 * softIn;
      pose.leftArmZ = -0.34;
      pose.leftForearmX = -0.42 * softIn;
      pose.leftForearmZ = -0.14;
      pose.rightArmX = -0.38 * softIn;
      pose.rightArmY = -0.18 * softIn;
      pose.rightArmZ = -0.48;
      pose.rightForearmX = -0.16 * softIn;
      pose.rightForearmZ = -0.92;
      pose.leftLegX = -0.28 * softIn;
      pose.rightLegX = -0.28 * softIn;
      pose.leftKneeX = 0.58 * softIn;
      pose.rightKneeX = 0.58 * softIn;
      pose.eyeGlow = 1.6 + Math.sin(elapsed * 6.0) * 0.4;
      pose.smileScale = 1.0;
      return;
    }

    // ---- 5 NEW Thinking Interactive Poses (11–15) ----

    case 'think_deep_chin_focus': {
      // 11. Intense classic "Thinker" pose — hand firmly on chin, other arm supporting elbow, focused eyes!
      const pulse = Math.sin(elapsed * 2.2);
      pose.rootY = 0.025 + pulse * 0.028;
      pose.bodyPitch = 0.08 * softIn;
      pose.bodyYaw = lookBodyYaw * 0.45 - 0.1 * softIn;
      pose.headYaw = clamp(lookHeadYaw * 0.62 - 0.08, -0.58, 0.58);
      pose.headPitch = clamp(lookHeadPitch * 0.35 - 0.12 + pulse * 0.03, -0.32, 0.2);
      pose.headRoll = 0.14 * softIn;
      pose.antennaX = 0.14 * softIn;
      pose.antennaY = poseElapsed * 1.6;
      // Blue right hand cupped firmly at chin
      pose.rightArmX = -0.38 * softIn;
      pose.rightArmY = -0.78 * softIn;
      pose.rightArmZ = lerpNumber(-0.82, -0.14, softIn);
      pose.rightForearmX = 0.24 * softIn;
      pose.rightForearmZ = lerpNumber(-1.74, 0.72 + pulse * 0.04, softIn);
      pose.rightHandZ = 0.24 * softIn;
      // Pink left arm folded across waist supporting the thinking elbow
      pose.leftArmX = -0.56 * softIn;
      pose.leftArmY = 0.62 * softIn;
      pose.leftArmZ = -0.1;
      pose.leftForearmX = -0.46 * softIn;
      pose.leftForearmZ = 0.72 * softIn;
      pose.eyeExpression = 'focused';
      pose.eyeGlow = 1.6 + Math.sin(elapsed * 6.2) * 0.35;
      pose.smileScale = 0.9;
      pose.smileScaleY = 0.38;
      return;
    }

    case 'think_nod_agree_understanding': {
      // 12. Warm affirming nods showing active agreement & comprehension
      const nod = Math.sin(poseElapsed * 5.2);
      const agree = (nod + 1) * 0.5;
      pose.rootY = 0.035 + agree * 0.04;
      pose.bodyPitch = 0.05 + nod * 0.045;
      pose.bodyYaw = lookBodyYaw * 0.7;
      pose.headYaw = clamp(lookHeadYaw * 0.78, -0.58, 0.58);
      pose.headPitch = clamp(lookHeadPitch * 0.4 + 0.04 + nod * 0.2, -0.26, 0.34);
      pose.headRoll = Math.sin(poseElapsed * 2.6) * 0.07;
      pose.antennaX = nod * 0.2;
      pose.rightArmX = -0.32 * softIn;
      pose.rightArmY = -0.35 * softIn;
      pose.rightArmZ = -0.46 + agree * 0.16;
      pose.rightForearmZ = -0.88 + agree * 0.24;
      pose.leftArmX = -0.28 * softIn;
      pose.leftArmY = 0.28 * softIn;
      pose.leftArmZ = -0.24 - agree * 0.1;
      pose.leftForearmX = -0.32 * softIn;
      pose.eyeExpression = agree > 0.7 ? 'happy' : 'normal';
      pose.eyeGlow = 1.82;
      pose.smileScale = 1.16;
      return;
    }

    case 'think_lean_forward_interest': {
      // 13. Eagerly leaning forward with fascinated wide eyes & perked antenna
      const bob = Math.sin(elapsed * 2.8);
      pose.rootY = 0.04 + bob * 0.03;
      pose.bodyPitch = 0.25 * softIn;
      pose.bodyYaw = lookBodyYaw * 0.82;
      pose.headYaw = clamp(lookHeadYaw * 0.86, -0.6, 0.6);
      pose.headPitch = clamp(lookHeadPitch * 0.5 - 0.18 * softIn, -0.38, 0.18);
      pose.headRoll = 0.14 * softIn + Math.sin(elapsed * 1.9) * 0.04;
      pose.antennaX = 0.32 * softIn;
      pose.antennaZ = -0.14 * softIn;
      // Both hands tucked excitedly near chest/waist as SA leans in
      pose.leftArmX = -0.34 * softIn;
      pose.leftArmY = 0.32 * softIn;
      pose.leftArmZ = -0.24;
      pose.leftForearmX = -0.58 * softIn;
      pose.rightArmX = -0.28 * softIn;
      pose.rightArmY = -0.42 * softIn;
      pose.rightArmZ = -0.52;
      pose.rightForearmZ = -0.82;
      pose.leftLegX = 0.18 * softIn;
      pose.rightLegX = 0.18 * softIn;
      pose.leftKneeX = 0.3 * softIn;
      pose.rightKneeX = 0.3 * softIn;
      pose.eyeGlow = 1.98;
      pose.smileScale = 1.12;
      return;
    }

    case 'think_scratch_head_puzzle': {
      // 14. Cute puzzled head-scratch reaching pink left hand behind ear/crown
      const scratch = Math.sin(poseElapsed * 9.5) * 0.12;
      pose.rootY = 0.03 + Math.sin(elapsed * 2.1) * 0.03;
      pose.bodyRoll = 0.08 * softIn;
      pose.bodyYaw = lookBodyYaw * 0.55 + 0.08 * softIn;
      pose.headYaw = clamp(lookHeadYaw * 0.65 - 0.1 * softIn, -0.58, 0.58);
      pose.headPitch = clamp(lookHeadPitch * 0.4 - 0.1, -0.32, 0.24);
      pose.headRoll = -0.2 * softIn + scratch * 0.2;
      pose.antennaZ = 0.24 * softIn + scratch * 0.6;
      // Left pink arm raised up & bent behind left side of head
      pose.leftArmX = -0.36 * softIn;
      pose.leftArmY = 0.16 * softIn;
      pose.leftArmZ = -1.78 * softIn;
      pose.leftForearmX = -0.32 * softIn;
      pose.leftForearmZ = (1.42 + scratch) * softIn;
      // Right hand casually on hip
      pose.rightArmX = 0.08 * softIn;
      pose.rightArmZ = -0.48 * softIn + (1 - softIn) * -0.82;
      pose.rightForearmZ = -2.28 * softIn + (1 - softIn) * -1.74;
      pose.eyeExpression = 'focused';
      pose.eyeGlow = 1.66;
      pose.smileScale = 0.96;
      pose.smileScaleY = 0.45;
      return;
    }

    case 'think_finger_tap_calculate': {
      // 15. Fast calculating rhythm — alternating finger/hand taps while scanning left-right
      const calc = Math.sin(poseElapsed * 8.5);
      const scan = Math.sin(poseElapsed * 2.2);
      pose.rootY = 0.045 + Math.abs(calc) * 0.03;
      pose.bodyYaw = lookBodyYaw * 0.55 + scan * 0.1;
      pose.headYaw = clamp(lookHeadYaw * 0.6 + scan * 0.2, -0.6, 0.6);
      pose.headPitch = clamp(lookHeadPitch * 0.4 - 0.06, -0.3, 0.24);
      pose.antennaY = poseElapsed * 4.5;
      pose.antennaZ = scan * 0.2;
      pose.leftArmX = -0.62 * softIn;
      pose.leftArmY = 0.36 * softIn;
      pose.leftArmZ = -0.18;
      pose.leftForearmX = (-0.52 + Math.max(0, calc) * 0.22) * softIn;
      pose.leftForearmZ = 0.22 * softIn;
      pose.rightArmX = -0.36 * softIn;
      pose.rightArmY = -0.58 * softIn;
      pose.rightArmZ = -0.48 + Math.max(0, -calc) * 0.16;
      pose.rightForearmZ = -0.62 + Math.max(0, -calc) * 0.28;
      pose.rightHandZ = calc * 0.22;
      pose.eyeExpression = 'focused';
      pose.eyeGlow = 1.65 + Math.abs(calc) * 0.35;
      pose.smileScale = 0.96;
      return;
    }
  }
}

// ============================================================================
// 10 New Explaining & Hint-Presentation Keyframe Poses
// ============================================================================

function applyExplainingExtendedPose(
  pose: SARobotPoseTargets,
  poseId: SAExplainingPoseId,
  elapsed: number,
  poseElapsed: number,
  lookHeadYaw: number,
  lookHeadPitch: number,
  lookBodyYaw: number,
  chatDirectionX: -1 | 1,
): void {
  pose.poseId = poseId;
  const softIn = smoothstep(0, 0.38, poseElapsed);
  const gA = Math.sin(elapsed * 5.2);
  const gB = Math.sin(elapsed * 5.2 + 0.9);
  pose.showSparkles = true;

  switch (poseId) {
    case 'explain_both_hands_gesture': {
      // 1. Warm conversational dual-hand teaching gestures + attentive nods
      pose.rootY = 0.04 + Math.abs(Math.sin(elapsed * 4.4)) * 0.07;
      pose.bodyYaw = lookBodyYaw * 0.5 + Math.sin(elapsed * 2.6) * 0.12;
      pose.bodyPitch = 0.04 + Math.sin(elapsed * 4.4) * 0.03;
      pose.headYaw = clamp(lookHeadYaw * 0.72 + Math.sin(elapsed * 2.6) * 0.08, -0.56, 0.56);
      pose.headPitch = clamp(lookHeadPitch * 0.45 + Math.sin(elapsed * 5.6) * 0.1, -0.28, 0.26);
      pose.headRoll = Math.sin(elapsed * 3.2) * 0.09;
      pose.rightArmX = -0.44;
      pose.rightArmY = -0.26;
      pose.rightArmZ = -0.34 + gA * 0.18;
      pose.rightForearmX = -0.18;
      pose.rightForearmZ = -0.78 + gB * 0.24;
      pose.rightHandZ = -0.12 + gA * 0.15;
      pose.leftArmX = -0.44;
      pose.leftArmY = 0.26;
      pose.leftArmZ = -0.46 - gA * 0.18;
      pose.leftForearmX = -0.26;
      pose.leftForearmZ = -0.34 - gB * 0.22;
      pose.eyeGlow = 1.95;
      pose.smileScale = 1.2;
      return;
    }

    case 'explain_open_arms_welcome': {
      // 2. Opening both arms wide to welcome and present the explanation
      const pulse = Math.sin(elapsed * 3.6);
      pose.rootY = 0.06 + Math.abs(pulse) * 0.05;
      pose.bodyPitch = -0.04 + pulse * 0.03;
      pose.bodyYaw = lookBodyYaw * 0.6;
      pose.headYaw = clamp(lookHeadYaw * 0.75, -0.56, 0.56);
      pose.headPitch = clamp(lookHeadPitch * 0.45 - 0.04 + pulse * 0.06, -0.28, 0.24);
      pose.headRoll = pulse * 0.07;
      pose.antennaZ = -pulse * 0.14;
      pose.leftArmX = -0.32 * softIn;
      pose.leftArmY = -0.2 * softIn;
      pose.leftArmZ = -0.86 * softIn - pulse * 0.14;
      pose.leftForearmX = -0.18 * softIn;
      pose.leftForearmZ = -0.32 * softIn;
      pose.rightArmX = -0.32 * softIn;
      pose.rightArmY = 0.2 * softIn;
      pose.rightArmZ = -0.12 * softIn + (1 - softIn) * -0.82 + pulse * 0.14;
      pose.rightForearmX = -0.14 * softIn;
      pose.rightForearmZ = -0.74 * softIn + (1 - softIn) * -1.74 + pulse * 0.14;
      pose.rightHandZ = -0.22;
      pose.eyeGlow = 2.02;
      pose.smileScale = 1.24;
      return;
    }

    case 'explain_eureka_point_up': {
      // 3. "Aha! / Eureka!" moment — pointing right blue hand brightly upward!
      const pop = Math.sin(elapsed * 6.0);
      pose.rootY = 0.08 + Math.max(0, pop) * 0.07;
      pose.bodyPitch = -0.05 * softIn;
      pose.bodyYaw = lookBodyYaw * 0.55 - 0.08 * softIn;
      pose.headYaw = clamp(lookHeadYaw * 0.7, -0.56, 0.56);
      pose.headPitch = clamp(lookHeadPitch * 0.4 - 0.12 + pop * 0.05, -0.32, 0.22);
      pose.headRoll = -0.1 * softIn;
      pose.antennaY = poseElapsed * 3.2;
      pose.antennaZ = 0.16 * softIn;
      // Blue right arm lifted high in Eureka point!
      pose.rightArmX = -0.2 * softIn;
      pose.rightArmY = -0.2 * softIn;
      pose.rightArmZ = lerpNumber(-0.82, 0.48 + pop * 0.08, softIn);
      pose.rightForearmX = 0.05;
      pose.rightForearmZ = lerpNumber(-1.74, 0.22 + pop * 0.08, softIn);
      pose.rightHandZ = 0.04;
      // Pink left arm open at chest height supporting the idea
      pose.leftArmX = -0.35 * softIn;
      pose.leftArmY = 0.22 * softIn;
      pose.leftArmZ = -0.28 * softIn;
      pose.leftForearmX = -0.3 * softIn;
      pose.eyeGlow = 2.15;
      pose.smileScale = 1.26;
      return;
    }

    case 'explain_point_toward_chat': {
      // 4. Turning slightly & gesturing cleanly toward the chat window!
      const beat = Math.sin(elapsed * 4.8);
      const dir = chatDirectionX; // -1 (chat on left) or +1 (chat on right)
      pose.rootY = 0.045 + Math.abs(beat) * 0.04;
      pose.bodyYaw = clamp(lookBodyYaw * 0.45 + dir * 0.24 * softIn, -0.52, 0.52);
      pose.headYaw = clamp(lookHeadYaw * 0.65 + dir * 0.16 * softIn, -0.58, 0.58);
      pose.headPitch = clamp(lookHeadPitch * 0.45 + beat * 0.06, -0.28, 0.24);
      pose.headRoll = -dir * 0.08 * softIn;
      if (dir < 0) {
        // Point smoothly with pink left arm toward left chat panel
        pose.leftArmX = -0.36 * softIn;
        pose.leftArmY = -0.18 * softIn;
        pose.leftArmZ = -1.18 * softIn + beat * 0.12;
        pose.leftForearmX = -0.16 * softIn;
        pose.leftForearmZ = -0.26 * softIn + beat * 0.14;
        // Right arm warmly poised near chest
        pose.rightArmX = -0.32 * softIn;
        pose.rightArmY = -0.35 * softIn;
        pose.rightArmZ = -0.52;
        pose.rightForearmZ = -0.95;
      } else {
        // Point smoothly with blue right arm toward right chat panel
        pose.rightArmX = -0.24 * softIn;
        pose.rightArmY = 0.18 * softIn;
        pose.rightArmZ = lerpNumber(-0.82, -0.02 + beat * 0.12, softIn);
        pose.rightForearmZ = lerpNumber(-1.74, -0.62 + beat * 0.16, softIn);
        pose.rightHandZ = -0.18;
        pose.leftArmX = -0.32 * softIn;
        pose.leftArmY = 0.3 * softIn;
        pose.leftArmZ = -0.18;
        pose.leftForearmX = -0.32 * softIn;
      }
      pose.eyeGlow = 1.98;
      pose.smileScale = 1.22;
      return;
    }

    case 'explain_alternating_hands': {
      // 5. Rhythmic alternating left-then-right explanatory hand beats
      const alt = Math.sin(elapsed * 4.8);
      const liftR = Math.max(0, alt);
      const liftL = Math.max(0, -alt);
      pose.rootY = 0.04 + Math.abs(alt) * 0.055;
      pose.bodyYaw = lookBodyYaw * 0.55 + alt * 0.14;
      pose.headYaw = clamp(lookHeadYaw * 0.7 + alt * 0.1, -0.56, 0.56);
      pose.headPitch = clamp(lookHeadPitch * 0.45 + Math.sin(elapsed * 9.6) * 0.06, -0.28, 0.24);
      pose.headRoll = alt * 0.1;
      pose.rightArmX = -0.36 - liftR * 0.24;
      pose.rightArmY = -0.28;
      pose.rightArmZ = -0.52 + liftR * 0.46;
      pose.rightForearmZ = -1.05 + liftR * 0.65;
      pose.rightHandZ = -0.14 + liftR * 0.2;
      pose.leftArmX = -0.36 - liftL * 0.24;
      pose.leftArmY = 0.28;
      pose.leftArmZ = -0.28 - liftL * 0.54;
      pose.leftForearmX = -0.24 - liftL * 0.24;
      pose.leftForearmZ = -0.14 - liftL * 0.26;
      pose.eyeGlow = 1.96;
      pose.smileScale = 1.2;
      return;
    }

    case 'explain_left_hand_highlight': {
      // 6. Left pink hand sweeping forward to highlight a key clue
      const sweep = Math.sin(elapsed * 4.2);
      pose.rootY = 0.04 + Math.abs(sweep) * 0.045;
      pose.bodyYaw = lookBodyYaw * 0.55 + 0.12 * softIn;
      pose.headYaw = clamp(lookHeadYaw * 0.72, -0.56, 0.56);
      pose.headPitch = clamp(lookHeadPitch * 0.45 + sweep * 0.07, -0.28, 0.24);
      pose.headRoll = 0.09 * softIn;
      pose.leftArmX = -0.52 * softIn;
      pose.leftArmY = 0.18 + sweep * 0.2;
      pose.leftArmZ = -0.68 * softIn - sweep * 0.18;
      pose.leftForearmX = -0.36 * softIn;
      pose.leftForearmZ = -0.25 - sweep * 0.2;
      pose.rightArmX = -0.24;
      pose.rightArmY = -0.38;
      pose.rightArmZ = -0.62;
      pose.rightForearmZ = -1.18;
      pose.eyeGlow = 1.94;
      pose.smileScale = 1.18;
      return;
    }

    case 'explain_right_hand_present': {
      // 7. Right blue hand sweeping outward like a friendly presenter
      const sweep = Math.sin(elapsed * 4.2);
      pose.rootY = 0.04 + Math.abs(sweep) * 0.045;
      pose.bodyYaw = lookBodyYaw * 0.55 - 0.12 * softIn;
      pose.headYaw = clamp(lookHeadYaw * 0.72, -0.56, 0.56);
      pose.headPitch = clamp(lookHeadPitch * 0.45 + sweep * 0.07, -0.28, 0.24);
      pose.headRoll = -0.09 * softIn;
      pose.rightArmX = -0.38 * softIn;
      pose.rightArmY = -0.18 + sweep * 0.22;
      pose.rightArmZ = lerpNumber(-0.82, -0.18 + sweep * 0.18, softIn);
      pose.rightForearmX = -0.14;
      pose.rightForearmZ = lerpNumber(-1.74, -0.56 + sweep * 0.24, softIn);
      pose.rightHandZ = -0.18 + sweep * 0.14;
      pose.leftArmX = -0.24;
      pose.leftArmY = 0.34;
      pose.leftArmZ = -0.18;
      pose.leftForearmX = -0.26;
      pose.eyeGlow = 1.94;
      pose.smileScale = 1.18;
      return;
    }

    case 'explain_enthusiastic_lean_teach': {
      // 8. Eager forward teaching lean with energetic animated small hand beats
      const fast = Math.sin(elapsed * 6.4);
      pose.rootY = 0.05 + Math.abs(fast) * 0.05;
      pose.bodyPitch = 0.14 * softIn;
      pose.bodyYaw = lookBodyYaw * 0.6;
      pose.headYaw = clamp(lookHeadYaw * 0.72, -0.56, 0.56);
      pose.headPitch = clamp(lookHeadPitch * 0.4 - 0.06 + fast * 0.08, -0.3, 0.24);
      pose.antennaX = 0.18 * softIn + fast * 0.1;
      pose.leftArmX = -0.56 * softIn;
      pose.leftArmY = 0.32 * softIn;
      pose.leftArmZ = -0.34 - fast * 0.14;
      pose.leftForearmX = -0.36;
      pose.leftForearmZ = -0.12 - fast * 0.16;
      pose.rightArmX = -0.52 * softIn;
      pose.rightArmY = -0.34 * softIn;
      pose.rightArmZ = -0.4 + fast * 0.14;
      pose.rightForearmX = -0.16;
      pose.rightForearmZ = -0.72 + fast * 0.18;
      pose.eyeGlow = 2.02;
      pose.smileScale = 1.24;
      return;
    }

    case 'explain_count_points_rhythm': {
      // 9. Structured step-by-step cadence (1-2-3 rhythmic emphasis)
      const stepBeat = Math.sin(poseElapsed * 4.5);
      const emphasis = Math.pow(Math.max(0, stepBeat), 2);
      pose.rootY = 0.04 + emphasis * 0.06;
      pose.bodyYaw = lookBodyYaw * 0.55 + Math.sin(poseElapsed * 2.25) * 0.12;
      pose.headYaw = clamp(lookHeadYaw * 0.72, -0.56, 0.56);
      pose.headPitch = clamp(lookHeadPitch * 0.45 + emphasis * 0.12, -0.28, 0.28);
      pose.headRoll = Math.sin(poseElapsed * 2.25) * 0.1;
      pose.rightArmX = -0.42;
      pose.rightArmY = -0.32;
      pose.rightArmZ = -0.4 + emphasis * 0.36;
      pose.rightForearmZ = -0.82 + emphasis * 0.48;
      pose.leftArmX = -0.42;
      pose.leftArmY = 0.3;
      pose.leftArmZ = -0.36 - (1 - emphasis) * 0.24;
      pose.leftForearmX = -0.34;
      pose.leftForearmZ = -0.18;
      pose.eyeGlow = 1.92 + emphasis * 0.18;
      pose.smileScale = 1.2;
      return;
    }

    case 'explain_warm_summary_arc': {
      // 10. Graceful sweeping arc gathering both hands together then opening warmly
      const arc = Math.sin(poseElapsed * 3.0);
      pose.rootY = 0.055 + Math.sin(elapsed * 3.0) * 0.035;
      pose.bodyPitch = 0.04 * arc;
      pose.bodyYaw = lookBodyYaw * 0.58;
      pose.headYaw = clamp(lookHeadYaw * 0.75, -0.56, 0.56);
      pose.headPitch = clamp(lookHeadPitch * 0.45 + arc * 0.08, -0.28, 0.26);
      pose.headRoll = arc * 0.07;
      pose.leftArmX = -0.46 * softIn;
      pose.leftArmY = 0.26 - arc * 0.36;
      pose.leftArmZ = -0.52 - arc * 0.28;
      pose.leftForearmX = -0.28;
      pose.leftForearmZ = -0.1 - arc * 0.26;
      pose.rightArmX = -0.42 * softIn;
      pose.rightArmY = -0.26 + arc * 0.36;
      pose.rightArmZ = -0.34 + arc * 0.24;
      pose.rightForearmZ = -0.78 + arc * 0.26;
      pose.rightHandZ = -0.16;
      pose.eyeGlow = 2.0;
      pose.smileScale = 1.24;
      return;
    }

    // ---- 5 NEW Explaining Interactive Poses (11–15) ----

    case 'explain_whiteboard_pointer': {
      // 11. Professor-style pointing & sweeping across an imaginary whiteboard, glancing back to student!
      const dir = chatDirectionX;
      const sweepY = Math.sin(poseElapsed * 3.8);
      const sweepX = Math.cos(poseElapsed * 2.4);
      pose.rootY = 0.05 + Math.abs(sweepY) * 0.04;
      pose.bodyYaw = clamp(lookBodyYaw * 0.4 + dir * 0.32 * softIn, -0.55, 0.55);
      pose.bodyPitch = -0.04 * softIn;
      // Glances back attentively toward the student
      pose.headYaw = clamp(lookHeadYaw * 0.72 - dir * 0.08 + sweepX * 0.1, -0.58, 0.58);
      pose.headPitch = clamp(lookHeadPitch * 0.4 - 0.08 + sweepY * 0.06, -0.32, 0.22);
      pose.headRoll = -dir * 0.08 * softIn;
      pose.antennaZ = dir * 0.16 * softIn;
      // Right blue arm extended high sweeping & pointing on the imaginary whiteboard
      pose.rightArmX = (-0.28 + sweepX * 0.16) * softIn;
      pose.rightArmY = (-0.24 + sweepX * 0.22) * softIn;
      pose.rightArmZ = lerpNumber(-0.82, 0.24 + sweepY * 0.22, softIn);
      pose.rightForearmZ = lerpNumber(-1.74, 0.04 + sweepY * 0.24, softIn);
      pose.rightHandZ = -0.16 + sweepX * 0.16;
      // Left pink arm resting politely near waist holding imaginary chalk/notes
      pose.leftArmX = -0.38 * softIn;
      pose.leftArmY = 0.4 * softIn;
      pose.leftArmZ = -0.16;
      pose.leftForearmX = -0.42 * softIn;
      pose.leftForearmZ = 0.38 * softIn;
      pose.eyeGlow = 2.04;
      pose.smileScale = 1.22;
      return;
    }

    case 'explain_approving_nod_guide': {
      // 12. Encouraging approving nods paired with reassuring guiding palm sweeps
      const nod = Math.sin(poseElapsed * 5.6);
      const up = (nod + 1) * 0.5;
      pose.rootY = 0.045 + up * 0.05;
      pose.bodyPitch = 0.04 + nod * 0.05;
      pose.bodyYaw = lookBodyYaw * 0.62;
      pose.headYaw = clamp(lookHeadYaw * 0.76, -0.56, 0.56);
      pose.headPitch = clamp(lookHeadPitch * 0.4 + 0.04 + nod * 0.18, -0.26, 0.32);
      pose.headRoll = Math.sin(poseElapsed * 2.8) * 0.08;
      pose.antennaX = nod * 0.2;
      pose.leftArmX = -0.48 * softIn;
      pose.leftArmY = 0.24 * softIn;
      pose.leftArmZ = -0.44 - up * 0.16;
      pose.leftForearmX = -0.32;
      pose.rightArmX = -0.42 * softIn;
      pose.rightArmY = -0.28 * softIn;
      pose.rightArmZ = -0.36 + up * 0.2;
      pose.rightForearmZ = -0.78 + up * 0.26;
      pose.eyeExpression = up > 0.65 ? 'happy' : 'normal';
      pose.eyeGlow = 2.02;
      pose.smileScale = 1.24;
      return;
    }

    case 'explain_lean_forward_secret_tip': {
      // 13. Leaning forward with conspiratorial warmth to share a clever study shortcut!
      const pulse = Math.sin(elapsed * 4.4);
      pose.rootY = 0.05 + Math.abs(pulse) * 0.035;
      pose.bodyPitch = 0.22 * softIn;
      pose.bodyYaw = lookBodyYaw * 0.65 + 0.1 * softIn;
      pose.headYaw = clamp(lookHeadYaw * 0.78, -0.58, 0.58);
      pose.headPitch = clamp(lookHeadPitch * 0.4 - 0.14 * softIn, -0.34, 0.2);
      pose.headRoll = -0.1 * softIn;
      pose.antennaX = 0.26 * softIn;
      // Right hand raised near cheek/mouth in cute "pro tip!" gesture
      pose.rightArmX = -0.36 * softIn;
      pose.rightArmY = -0.72 * softIn;
      pose.rightArmZ = lerpNumber(-0.82, -0.18 + pulse * 0.08, softIn);
      pose.rightForearmZ = lerpNumber(-1.74, 0.38 + pulse * 0.1, softIn);
      pose.rightHandZ = 0.14;
      // Left arm invitingly open forward
      pose.leftArmX = -0.48 * softIn;
      pose.leftArmY = 0.12 * softIn;
      pose.leftArmZ = -0.52 - pulse * 0.12;
      pose.leftForearmX = -0.28;
      pose.eyeExpression = 'wink_right';
      pose.eyeGlow = 2.08;
      pose.smileScale = 1.24;
      return;
    }

    case 'explain_scale_compare_hands': {
      // 14. Weighing two options like a balance scale — alternating left & right palm lifts
      const weigh = Math.sin(poseElapsed * 3.4);
      pose.rootY = 0.05 + Math.abs(weigh) * 0.035;
      pose.bodyRoll = -weigh * 0.1 * softIn;
      pose.bodyYaw = lookBodyYaw * 0.58 + weigh * 0.12;
      pose.headYaw = clamp(lookHeadYaw * 0.72 + weigh * 0.14, -0.58, 0.58);
      pose.headPitch = clamp(lookHeadPitch * 0.45, -0.28, 0.24);
      pose.headRoll = weigh * 0.12 * softIn;
      pose.antennaZ = -weigh * 0.2;
      // Left palm goes up when weigh < 0, down when weigh > 0
      pose.leftArmX = (-0.52 + weigh * 0.18) * softIn;
      pose.leftArmY = 0.14 * softIn;
      pose.leftArmZ = -0.58 + weigh * 0.28;
      pose.leftForearmX = -0.44 * softIn;
      pose.leftForearmZ = -0.18;
      // Right palm opposes left palm like a scale
      pose.rightArmX = (-0.42 - weigh * 0.18) * softIn;
      pose.rightArmY = -0.24 * softIn;
      pose.rightArmZ = -0.34 + weigh * 0.28;
      pose.rightForearmZ = -0.78 + weigh * 0.28;
      pose.rightHandZ = -0.12 + weigh * 0.12;
      pose.eyeGlow = 1.98;
      pose.smileScale = 1.18;
      return;
    }

    case 'explain_grand_conductor_flow': {
      // 15. Graceful orchestral conductor-style sweeping arms weaving ideas together
      const wave = Math.sin(poseElapsed * 3.6);
      const wave2 = Math.cos(poseElapsed * 3.6);
      pose.rootY = 0.07 + Math.abs(wave) * 0.055;
      pose.bodyPitch = -0.04 + wave2 * 0.05;
      pose.bodyRoll = wave * 0.08 * softIn;
      pose.bodyYaw = lookBodyYaw * 0.55 + wave * 0.14;
      pose.headYaw = clamp(lookHeadYaw * 0.72, -0.56, 0.56);
      pose.headPitch = clamp(lookHeadPitch * 0.4 + wave2 * 0.08, -0.3, 0.24);
      pose.headRoll = -wave * 0.1;
      pose.antennaZ = wave * 0.2;
      pose.leftArmX = (-0.46 + wave2 * 0.24) * softIn;
      pose.leftArmY = (0.16 + wave * 0.26) * softIn;
      pose.leftArmZ = (-0.86 - wave * 0.34) * softIn;
      pose.leftForearmX = -0.24;
      pose.leftForearmZ = -0.2 - wave2 * 0.24;
      pose.rightArmX = (-0.36 - wave2 * 0.24) * softIn;
      pose.rightArmY = (-0.16 + wave * 0.26) * softIn;
      pose.rightArmZ = lerpNumber(-0.82, -0.04 + wave * 0.32, softIn);
      pose.rightForearmZ = lerpNumber(-1.74, -0.46 + wave2 * 0.32, softIn);
      pose.rightHandZ = -0.18 + wave * 0.18;
      pose.eyeGlow = 2.06;
      pose.smileScale = 1.24;
      return;
    }
  }
}

// ============================================================================
// 5 New Celebrating & Happy Keyframe Poses
// ============================================================================

function applyCelebratingExtendedPose(
  pose: SARobotPoseTargets,
  poseId: SACelebratingPoseId,
  elapsed: number,
  poseElapsed: number,
  lookHeadYaw: number,
  lookHeadPitch: number,
  lookBodyYaw: number,
): void {
  pose.poseId = poseId;
  const softIn = smoothstep(0, 0.25, poseElapsed);
  pose.showSparkles = true;

  switch (poseId) {
    case 'celebrate_joy_jump': {
      // 1. Light joy jump in the air with tucked happy knees & bouncy squash/stretch
      const jumpArc = Math.abs(Math.sin(poseElapsed * 5.8));
      pose.rootY = 0.06 + jumpArc * 0.28;
      pose.torsoScaleY = 1 + jumpArc * 0.065 - (1 - jumpArc) * 0.03;
      pose.torsoScaleX = 1 - jumpArc * 0.03 + (1 - jumpArc) * 0.025;
      pose.bodyYaw = lookBodyYaw * 0.45 + Math.sin(elapsed * 4.6) * 0.24;
      pose.bodyPitch = -0.14 * jumpArc;
      pose.headYaw = clamp(lookHeadYaw * 0.65, -0.5, 0.5);
      pose.headPitch = -0.12 + Math.sin(elapsed * 9.0) * 0.07;
      pose.headRoll = Math.sin(elapsed * 7.2) * 0.12;
      pose.antennaZ = Math.sin(elapsed * 9.0) * 0.22;
      pose.rightArmX = -0.16;
      pose.rightArmZ = 0.24 + jumpArc * 0.26;
      pose.rightForearmZ = 0.14 + jumpArc * 0.22;
      pose.rightHandZ = -0.18 + Math.sin(elapsed * 11.0) * 0.2;
      pose.leftArmX = -0.16;
      pose.leftArmZ = -1.72 - jumpArc * 0.24;
      pose.leftForearmZ = -0.16 - jumpArc * 0.18;
      pose.leftLegX = -0.44 * jumpArc;
      pose.rightLegX = -0.44 * jumpArc;
      pose.leftKneeX = 0.72 * jumpArc;
      pose.rightKneeX = 0.72 * jumpArc;
      pose.eyeGlow = 2.18;
      pose.smileScale = 1.28;
      return;
    }

    case 'celebrate_arms_raised_high': {
      // 2. Raising both arms high into the air with happy cheering sway
      const cheer = Math.sin(elapsed * 7.8);
      pose.rootY = 0.08 + Math.abs(cheer) * 0.12;
      pose.bodyRoll = cheer * 0.12;
      pose.bodyYaw = lookBodyYaw * 0.5 + cheer * 0.14;
      pose.headYaw = clamp(lookHeadYaw * 0.68, -0.5, 0.5);
      pose.headPitch = clamp(lookHeadPitch * 0.35 - 0.16, -0.34, 0.15);
      pose.headRoll = -cheer * 0.12;
      pose.antennaZ = cheer * 0.26;
      pose.rightArmX = -0.12;
      pose.rightArmZ = lerpNumber(-0.82, 0.44 + cheer * 0.16, softIn);
      pose.rightForearmZ = lerpNumber(-1.74, 0.16 + cheer * 0.22, softIn);
      pose.rightHandZ = -0.16 + cheer * 0.24;
      pose.leftArmX = -0.12;
      pose.leftArmZ = lerpNumber(-0.04, -2.02 - cheer * 0.16, softIn);
      pose.leftForearmZ = -0.14 - cheer * 0.2;
      pose.leftLegZ = -0.12 * softIn;
      pose.rightLegZ = 0.12 * softIn;
      pose.eyeGlow = 2.2;
      pose.smileScale = 1.3;
      return;
    }

    case 'celebrate_gentle_clap': {
      // 3. Cute rhythmic gentle clapping in front of chest with happy bounce
      const clapWave = Math.sin(poseElapsed * 12.5);
      const clapIn = (clapWave + 1) * 0.5; // 0 = open, 1 = palms meeting
      pose.rootY = 0.04 + clapIn * 0.075;
      pose.bodyPitch = 0.05 * softIn;
      pose.bodyYaw = lookBodyYaw * 0.65;
      pose.headYaw = clamp(lookHeadYaw * 0.72, -0.5, 0.5);
      pose.headPitch = clamp(lookHeadPitch * 0.4 + clapIn * 0.08 - 0.04, -0.26, 0.24);
      pose.headRoll = Math.sin(poseElapsed * 6.25) * 0.1;
      pose.antennaZ = Math.sin(poseElapsed * 6.25) * 0.18;
      // Left pink arm swings forward & claps rhythmically inward
      pose.leftArmX = -0.78 * softIn;
      pose.leftArmY = (0.48 + clapIn * 0.28) * softIn;
      pose.leftArmZ = -0.26 + clapIn * 0.2;
      pose.leftForearmX = -0.56 * softIn;
      pose.leftForearmZ = (0.42 + clapIn * 0.34) * softIn;
      // Right blue arm swings forward & claps rhythmically inward
      pose.rightArmX = -0.22 * softIn;
      pose.rightArmY = (-0.72 - clapIn * 0.26) * softIn;
      pose.rightArmZ = -0.58 + clapIn * 0.14;
      pose.rightForearmX = 0.16 * softIn;
      pose.rightForearmZ = -0.54 + clapIn * 0.42;
      pose.rightHandZ = 0.1 + clapIn * 0.12;
      pose.leftKneeX = clapIn * 0.18;
      pose.rightKneeX = clapIn * 0.18;
      pose.eyeGlow = 2.12;
      pose.smileScale = 1.28;
      return;
    }

    case 'celebrate_excited_spin_360': {
      // 4. Excited buoyant 360° celebratory spin in mid-air!
      const spinProgress = smoothstep(0.06, 1.38, poseElapsed);
      const lift = Math.sin(clamp(poseElapsed / 1.45, 0, 1) * Math.PI);
      pose.spinYaw = spinProgress * Math.PI * 2;
      pose.rootY = 0.07 + lift * 0.2;
      pose.bodyPitch = -0.08 * lift;
      pose.bodyRoll = Math.sin(spinProgress * Math.PI * 2) * 0.1;
      pose.bodyYaw = lookBodyYaw * 0.4;
      pose.headYaw = clamp(lookHeadYaw * 0.55, -0.45, 0.45);
      pose.headPitch = -0.1 * lift;
      pose.antennaZ = -0.26 * lift;
      // Arms flared joyfully out during the spin!
      pose.rightArmX = -0.12;
      pose.rightArmZ = lerpNumber(-0.82, 0.18 + lift * 0.22, softIn);
      pose.rightForearmZ = lerpNumber(-1.74, -0.12 + lift * 0.25, softIn);
      pose.rightHandZ = -0.2;
      pose.leftArmX = -0.12;
      pose.leftArmZ = lerpNumber(-0.04, -1.52 - lift * 0.25, softIn);
      pose.leftForearmZ = -0.22;
      pose.leftLegX = -0.28 * lift;
      pose.rightLegX = 0.18 * lift;
      pose.leftKneeX = 0.52 * lift;
      pose.rightKneeX = 0.36 * lift;
      pose.eyeGlow = 2.25;
      pose.smileScale = 1.3;
      return;
    }

    case 'celebrate_quick_encouraging_nod': {
      // 5. Fast encouraging nods with pumped happy hands & proud antenna bounce
      const nod = Math.sin(poseElapsed * 11.5);
      const pump = (nod + 1) * 0.5;
      pose.rootY = 0.04 + pump * 0.08;
      pose.bodyPitch = 0.05 + nod * 0.06;
      pose.bodyYaw = lookBodyYaw * 0.65;
      pose.headYaw = clamp(lookHeadYaw * 0.72, -0.5, 0.5);
      pose.headPitch = clamp(lookHeadPitch * 0.35 + 0.04 + nod * 0.22, -0.28, 0.34);
      pose.headRoll = Math.sin(poseElapsed * 5.75) * 0.08;
      pose.antennaX = nod * 0.26;
      // Happy cheering fists/hands pumping near shoulders
      pose.rightArmX = -0.42;
      pose.rightArmY = -0.25;
      pose.rightArmZ = -0.22 + pump * 0.24;
      pose.rightForearmZ = -0.35 + pump * 0.45;
      pose.rightHandZ = -0.12 + pump * 0.16;
      pose.leftArmX = -0.46;
      pose.leftArmY = 0.25;
      pose.leftArmZ = -0.58 - pump * 0.26;
      pose.leftForearmX = -0.52;
      pose.leftForearmZ = 0.12 + pump * 0.2;
      pose.eyeGlow = 2.15;
      pose.smileScale = 1.28;
      return;
    }

    // ---- 15 NEW Correct-Answer Celebratory Poses (6–20) ----

    case 'celebrate_heart_eyes_glow': {
      // 6. HEART EYES! Eyes transform into glowing pulsing 3D hearts with adoring floating sway
      const sway = Math.sin(poseElapsed * 4.8);
      const pulse = Math.abs(Math.sin(poseElapsed * 6.4));
      pose.rootY = 0.09 + pulse * 0.09;
      pose.torsoScaleY = 1 + pulse * 0.045;
      pose.bodyRoll = sway * 0.12;
      pose.bodyPitch = -0.06;
      pose.bodyYaw = lookBodyYaw * 0.55 + sway * 0.14;
      pose.headYaw = clamp(lookHeadYaw * 0.72, -0.52, 0.52);
      pose.headPitch = clamp(lookHeadPitch * 0.35 - 0.08, -0.32, 0.2);
      pose.headRoll = sway * 0.16;
      pose.antennaZ = -sway * 0.28;
      // Both hands clasped adorably near cheeks / heart
      pose.leftArmX = -0.82 * softIn;
      pose.leftArmY = 0.52 * softIn;
      pose.leftArmZ = -0.46;
      pose.leftForearmX = -0.78 * softIn;
      pose.leftForearmZ = 0.62 * softIn;
      pose.rightArmX = -0.32 * softIn;
      pose.rightArmY = -0.74 * softIn;
      pose.rightArmZ = lerpNumber(-0.82, -0.14 + pulse * 0.12, softIn);
      pose.rightForearmZ = lerpNumber(-1.74, 0.52 + pulse * 0.12, softIn);
      pose.rightHandZ = 0.16;
      pose.leftLegX = -0.22 * softIn;
      pose.rightLegX = -0.22 * softIn;
      pose.leftKneeX = 0.44 * softIn;
      pose.rightKneeX = 0.44 * softIn;
      pose.eyeExpression = 'heart';
      pose.eyeGlow = 2.3;
      pose.smileScale = 1.32;
      pose.smileScaleY = 1.2;
      return;
    }

    case 'celebrate_jump_360_air_spin': {
      // 7. Joyful high leap into the air with crisp 360° celebratory spin & tucked boots!
      const airPhase = clamp(poseElapsed / 1.4, 0, 1);
      const jump = Math.sin(airPhase * Math.PI);
      const spin = smoothstep(0.08, 0.92, airPhase);
      pose.spinYaw = spin * Math.PI * 2;
      pose.rootY = 0.04 + jump * 0.27;
      pose.torsoScaleY = 1 + jump * 0.08 - (1 - jump) * 0.03;
      pose.torsoScaleX = 1 - jump * 0.04 + (1 - jump) * 0.03;
      pose.bodyPitch = -0.12 * jump;
      pose.bodyYaw = lookBodyYaw * 0.35;
      pose.headYaw = clamp(lookHeadYaw * 0.5, -0.45, 0.45);
      pose.headPitch = -0.14 * jump;
      pose.antennaZ = -0.3 * jump;
      pose.rightArmX = -0.14;
      pose.rightArmZ = lerpNumber(-0.82, 0.48, Math.max(softIn, jump));
      pose.rightForearmZ = lerpNumber(-1.74, 0.22, Math.max(softIn, jump));
      pose.rightHandZ = -0.2;
      pose.leftArmX = -0.14;
      pose.leftArmZ = lerpNumber(-0.04, -2.02, Math.max(softIn, jump));
      pose.leftForearmZ = -0.2;
      pose.leftLegX = -0.54 * jump;
      pose.rightLegX = -0.34 * jump;
      pose.leftKneeX = 0.92 * jump;
      pose.rightKneeX = 0.72 * jump;
      pose.eyeExpression = 'star';
      pose.eyeGlow = 2.35;
      pose.smileScale = 1.34;
      pose.smileScaleY = 1.22;
      return;
    }

    case 'celebrate_fast_enthusiastic_clap': {
      // 8. Rapid enthusiastic clapping with energetic happy bouncing & star eyes!
      const clapWave = Math.sin(poseElapsed * 19.5);
      const clapIn = (clapWave + 1) * 0.5;
      pose.rootY = 0.05 + clapIn * 0.11;
      pose.torsoScaleY = 1 + clapIn * 0.04;
      pose.bodyPitch = 0.06 * softIn;
      pose.bodyRoll = Math.sin(poseElapsed * 9.75) * 0.08;
      pose.bodyYaw = lookBodyYaw * 0.6;
      pose.headYaw = clamp(lookHeadYaw * 0.7, -0.5, 0.5);
      pose.headPitch = clamp(lookHeadPitch * 0.35 + clapIn * 0.08 - 0.06, -0.28, 0.24);
      pose.headRoll = Math.sin(poseElapsed * 9.75) * 0.12;
      pose.antennaZ = Math.sin(poseElapsed * 9.75) * 0.26;
      pose.leftArmX = -0.82 * softIn;
      pose.leftArmY = (0.46 + clapIn * 0.36) * softIn;
      pose.leftArmZ = -0.28 + clapIn * 0.24;
      pose.leftForearmX = -0.6 * softIn;
      pose.leftForearmZ = (0.4 + clapIn * 0.42) * softIn;
      pose.rightArmX = -0.24 * softIn;
      pose.rightArmY = (-0.7 + -clapIn * 0.34) * softIn;
      pose.rightArmZ = -0.54 + clapIn * 0.18;
      pose.rightForearmX = 0.16 * softIn;
      pose.rightForearmZ = -0.56 + clapIn * 0.52;
      pose.rightHandZ = 0.12 + clapIn * 0.16;
      pose.leftKneeX = clapIn * 0.26;
      pose.rightKneeX = clapIn * 0.26;
      pose.eyeExpression = 'happy';
      pose.eyeGlow = 2.24;
      pose.smileScale = 1.32;
      pose.smileScaleY = 1.18;
      return;
    }

    case 'celebrate_cute_victory_dance': {
      // 9. Adorable rhythmic side-to-side victory dance with groovy shoulders, hips & feet!
      const beat = Math.sin(poseElapsed * 7.6);
      const bounce = Math.abs(beat);
      const step = Math.cos(poseElapsed * 7.6);
      pose.rootX = beat * 0.095 * softIn;
      pose.rootY = 0.035 + bounce * 0.11;
      pose.torsoScaleY = 1 + bounce * 0.045;
      pose.bodyRoll = -beat * 0.18 * softIn;
      pose.bodyYaw = lookBodyYaw * 0.5 + beat * 0.26;
      pose.headYaw = clamp(lookHeadYaw * 0.65 - beat * 0.12, -0.52, 0.52);
      pose.headRoll = beat * 0.2 * softIn;
      pose.headPitch = -0.06 + bounce * 0.08;
      pose.antennaZ = -beat * 0.36;
      // Alternating groovy dance arms
      pose.leftArmX = -0.35 + step * 0.24;
      pose.leftArmZ = -0.82 - Math.max(0, beat) * 0.92;
      pose.leftForearmX = -0.42;
      pose.leftForearmZ = -0.18 + beat * 0.25;
      pose.rightArmX = -0.35 - step * 0.24;
      pose.rightArmZ = -0.26 + Math.max(0, -beat) * 0.62;
      pose.rightForearmZ = -0.62 + Math.max(0, -beat) * 0.78;
      pose.rightHandZ = -0.14 + beat * 0.28;
      // Alternating dance knee kicks
      pose.leftLegX = -Math.max(0, beat) * 0.42;
      pose.rightLegX = -Math.max(0, -beat) * 0.42;
      pose.leftKneeX = Math.max(0, beat) * 0.68;
      pose.rightKneeX = Math.max(0, -beat) * 0.68;
      pose.eyeExpression = 'happy';
      pose.eyeGlow = 2.25;
      pose.smileScale = 1.32;
      pose.smileScaleY = 1.2;
      return;
    }

    case 'celebrate_hands_high_triumph': {
      // 10. Both hands thrust sky-high in wide V-victory triumph with beaming star eyes!
      const pulse = Math.sin(poseElapsed * 8.4);
      pose.rootY = 0.09 + Math.abs(pulse) * 0.14;
      pose.torsoScaleY = 1.04 + Math.abs(pulse) * 0.04;
      pose.bodyPitch = -0.12 * softIn;
      pose.bodyYaw = lookBodyYaw * 0.55;
      pose.headYaw = clamp(lookHeadYaw * 0.68, -0.5, 0.5);
      pose.headPitch = -0.22 * softIn;
      pose.headRoll = pulse * 0.08;
      pose.antennaX = -0.18 * softIn;
      pose.antennaY = poseElapsed * 4.5;
      pose.leftArmX = -0.14;
      pose.leftArmZ = lerpNumber(-0.04, -2.24 - pulse * 0.1, softIn);
      pose.leftForearmZ = -0.18 - pulse * 0.12;
      pose.rightArmX = -0.14;
      pose.rightArmZ = lerpNumber(-0.82, 0.6 + pulse * 0.1, softIn);
      pose.rightForearmZ = lerpNumber(-1.74, 0.28 + pulse * 0.14, softIn);
      pose.rightHandZ = -0.18 + pulse * 0.18;
      pose.leftLegZ = -0.16 * softIn;
      pose.rightLegZ = 0.16 * softIn;
      pose.eyeExpression = 'star';
      pose.eyeGlow = 2.34;
      pose.smileScale = 1.35;
      pose.smileScaleY = 1.25;
      return;
    }

    case 'celebrate_happy_antenna_wiggle': {
      // 11. Super-excited antenna wiggle & rapid celebratory spin with giggling hops!
      const wag = Math.sin(poseElapsed * 16.0);
      const hop = Math.abs(Math.sin(poseElapsed * 7.5));
      pose.rootY = 0.05 + hop * 0.12;
      pose.bodyRoll = Math.sin(poseElapsed * 8.0) * 0.1;
      pose.bodyYaw = lookBodyYaw * 0.6;
      pose.headYaw = clamp(lookHeadYaw * 0.72, -0.52, 0.52);
      pose.headPitch = -0.06 + hop * 0.08;
      pose.headRoll = wag * 0.09;
      // Intense happy antenna wiggle + joyful spin!
      pose.antennaZ = wag * 0.52;
      pose.antennaX = Math.cos(poseElapsed * 14.0) * 0.34;
      pose.antennaY = poseElapsed * 9.5;
      pose.leftArmX = -0.28;
      pose.leftArmZ = -1.32 - hop * 0.36;
      pose.leftForearmZ = -0.2;
      pose.rightArmX = -0.28;
      pose.rightArmZ = lerpNumber(-0.82, 0.18 + hop * 0.26, softIn);
      pose.rightForearmZ = lerpNumber(-1.74, 0.04 + hop * 0.26, softIn);
      pose.leftKneeX = hop * 0.34;
      pose.rightKneeX = hop * 0.34;
      pose.eyeExpression = 'star';
      pose.eyeGlow = 2.28 + Math.abs(wag) * 0.25;
      pose.smileScale = 1.3;
      pose.smileScaleY = 1.2;
      return;
    }

    case 'celebrate_playful_salute': {
      // 12. Playful proud military salute — crisp blue hand to brow, proud chest, cheeky wink!
      const bounce = Math.sin(clamp(poseElapsed / 0.45, 0, 1) * Math.PI) * 0.08;
      pose.rootY = 0.05 + bounce + Math.sin(elapsed * 3.0) * 0.025;
      pose.torsoScaleY = 1.045 * softIn + (1 - softIn);
      pose.bodyPitch = -0.07 * softIn;
      pose.bodyYaw = lookBodyYaw * 0.55 - 0.1 * softIn;
      pose.headYaw = clamp(lookHeadYaw * 0.72, -0.52, 0.52);
      pose.headPitch = clamp(lookHeadPitch * 0.35 - 0.08 * softIn, -0.3, 0.2);
      pose.headRoll = -0.06 * softIn;
      pose.antennaX = -0.1 * softIn;
      // Crisp blue right hand salute right at right brow!
      pose.rightArmX = -0.22 * softIn;
      pose.rightArmY = -0.62 * softIn;
      pose.rightArmZ = lerpNumber(-0.82, 0.26, softIn);
      pose.rightForearmX = 0.24 * softIn;
      pose.rightForearmZ = lerpNumber(-1.74, 0.94, softIn);
      pose.rightHandZ = 0.12 * softIn;
      // Left pink arm snapped smartly at side / behind back
      pose.leftArmX = 0.18 * softIn;
      pose.leftArmZ = -0.06;
      pose.leftForearmZ = 0.16 * softIn;
      pose.eyeExpression = 'wink_right';
      pose.eyeGlow = 2.2;
      pose.smileScale = 1.26;
      return;
    }

    case 'celebrate_star_eyes_double_fist_pump': {
      // 13. Energetic double fist pump ("YES!!") with bright golden star eyes
      const pump = Math.pow((Math.sin(poseElapsed * 9.0) + 1) * 0.5, 1.5);
      pose.rootY = 0.04 + pump * 0.14;
      pose.torsoScaleY = 1 + pump * 0.055;
      pose.bodyPitch = 0.06 - pump * 0.14;
      pose.bodyYaw = lookBodyYaw * 0.6;
      pose.headYaw = clamp(lookHeadYaw * 0.7, -0.52, 0.52);
      pose.headPitch = -0.14 * pump;
      pose.antennaX = -0.2 * pump;
      // Both elbows drive sharply downward & upward in victory fist pumps
      pose.leftArmX = (-0.65 - pump * 0.22) * softIn;
      pose.leftArmY = 0.18 * softIn;
      pose.leftArmZ = (-0.52 - pump * 0.78) * softIn;
      pose.leftForearmX = (-0.72 - pump * 0.28) * softIn;
      pose.leftForearmZ = 0.34 * softIn;
      pose.rightArmX = (-0.36 - pump * 0.18) * softIn;
      pose.rightArmY = -0.28 * softIn;
      pose.rightArmZ = lerpNumber(-0.82, -0.18 + pump * 0.54, softIn);
      pose.rightForearmZ = lerpNumber(-1.74, -0.1 + pump * 0.44, softIn);
      pose.rightHandZ = 0.18;
      pose.leftKneeX = (1 - pump) * 0.3;
      pose.rightKneeX = (1 - pump) * 0.3;
      pose.eyeExpression = 'star';
      pose.eyeGlow = 2.34;
      pose.smileScale = 1.32;
      pose.smileScaleY = 1.22;
      return;
    }

    case 'celebrate_superhero_power_pose': {
      // 14. Proud hovering superhero power pose — both hands on hips, heroic chin up!
      const hover = Math.sin(elapsed * 3.0);
      pose.rootY = (0.16 + hover * 0.045) * softIn;
      pose.torsoScaleY = 1.05 * softIn + (1 - softIn);
      pose.bodyPitch = -0.12 * softIn;
      pose.bodyYaw = lookBodyYaw * 0.5 + 0.14 * softIn;
      pose.headYaw = clamp(lookHeadYaw * 0.65 - 0.1 * softIn, -0.52, 0.52);
      pose.headPitch = -0.18 * softIn;
      pose.antennaX = -0.22 * softIn;
      // Both hands planted heroically on hips
      pose.leftArmX = 0.1 * softIn;
      pose.leftArmY = -0.22 * softIn;
      pose.leftArmZ = -0.58 * softIn;
      pose.leftForearmZ = 1.12 * softIn;
      pose.rightArmX = 0.1 * softIn;
      pose.rightArmY = 0.22 * softIn;
      pose.rightArmZ = lerpNumber(-0.82, -0.36, softIn);
      pose.rightForearmZ = lerpNumber(-1.74, -2.42, softIn);
      pose.rightHandZ = 0.28 * softIn;
      pose.leftLegZ = -0.14 * softIn;
      pose.rightLegZ = 0.14 * softIn;
      pose.leftLegX = -0.12 * softIn;
      pose.rightLegX = 0.16 * softIn;
      pose.rightKneeX = 0.22 * softIn;
      pose.eyeExpression = 'star';
      pose.eyeGlow = 2.3;
      pose.smileScale = 1.3;
      return;
    }

    case 'celebrate_moonwalk_shuffle': {
      // 15. Smooth playful moonwalk / glide shuffle side-to-side with rhythmic leg slides!
      const glide = Math.sin(poseElapsed * 4.4);
      const stride = Math.sin(poseElapsed * 8.8);
      pose.rootX = glide * 0.11 * softIn;
      pose.rootY = 0.03 + Math.abs(stride) * 0.04;
      pose.bodyPitch = 0.1 * softIn;
      pose.bodyYaw = lookBodyYaw * 0.45 + Math.cos(poseElapsed * 4.4) * 0.26;
      pose.bodyRoll = -glide * 0.08;
      pose.headYaw = clamp(lookHeadYaw * 0.72, -0.52, 0.52);
      pose.headPitch = -0.06 + Math.abs(stride) * 0.06;
      pose.antennaZ = -glide * 0.24;
      // Smooth opposing arm swings
      pose.leftArmX = -0.24 + stride * 0.46;
      pose.leftArmZ = -0.32;
      pose.leftForearmX = -0.45;
      pose.rightArmX = -0.24 - stride * 0.46;
      pose.rightArmZ = -0.46 + Math.abs(stride) * 0.2;
      pose.rightForearmZ = -0.95 - stride * 0.34;
      // Classic alternating smooth knee-slide stride
      pose.leftLegX = stride * 0.42;
      pose.rightLegX = -stride * 0.42;
      pose.leftKneeX = Math.max(0, stride) * 0.62;
      pose.rightKneeX = Math.max(0, -stride) * 0.62;
      pose.eyeExpression = 'happy';
      pose.eyeGlow = 2.18;
      pose.smileScale = 1.26;
      return;
    }

    case 'celebrate_disco_point_groove': {
      // 16. Retro disco finger-point groove — alternating high sky-point & hip-point!
      const disco = Math.sin(poseElapsed * 6.0);
      const rightUp = smoothstep(-0.2, 0.2, disco);
      const leftUp = 1 - rightUp;
      pose.rootX = disco * 0.07 * softIn;
      pose.rootY = 0.04 + Math.abs(disco) * 0.09;
      pose.bodyRoll = -disco * 0.16 * softIn;
      pose.bodyYaw = lookBodyYaw * 0.45 + disco * 0.24;
      pose.headYaw = clamp(lookHeadYaw * 0.65 - disco * 0.14, -0.52, 0.52);
      pose.headRoll = disco * 0.14;
      pose.antennaZ = -disco * 0.3;
      // Right blue arm alternates pointing diagonally sky-high vs across hip
      pose.rightArmX = -0.18;
      pose.rightArmY = lerpNumber(-0.48, 0.12, rightUp);
      pose.rightArmZ = lerpNumber(-0.62, 0.56, rightUp);
      pose.rightForearmZ = lerpNumber(-1.05, 0.24, rightUp);
      // Left pink arm alternates pointing sky-high vs resting on hip
      pose.leftArmX = -0.18;
      pose.leftArmY = lerpNumber(-0.18, 0.12, leftUp);
      pose.leftArmZ = lerpNumber(-0.46, -2.08, leftUp);
      pose.leftForearmZ = lerpNumber(0.95, -0.22, leftUp);
      pose.leftKneeX = rightUp * 0.3;
      pose.rightKneeX = leftUp * 0.3;
      pose.eyeExpression = 'star';
      pose.eyeGlow = 2.26;
      pose.smileScale = 1.3;
      return;
    }

    case 'celebrate_backflip_tuck_cheer': {
      // 17. Joyful mid-air 360° celebratory somersault flip landing in a proud cheer!
      const flipProgress = smoothstep(0.08, 1.08, poseElapsed);
      const airLift = Math.sin(clamp(poseElapsed / 1.18, 0, 1) * Math.PI);
      const landed = smoothstep(1.05, 1.35, poseElapsed);
      pose.flipPitch = -flipProgress * Math.PI * 2;
      pose.rootY = 0.05 + airLift * 0.25 + landed * 0.06;
      pose.bodyYaw = lookBodyYaw * 0.45;
      pose.headYaw = clamp(lookHeadYaw * 0.6, -0.48, 0.48);
      pose.headPitch = -0.14 * landed;
      // Tucked neatly mid-flip, then arms burst wide open on landing!
      pose.leftArmX = lerpNumber(-0.7, -0.16, landed);
      pose.leftArmZ = lerpNumber(-0.32, -1.96, landed);
      pose.leftForearmX = lerpNumber(-0.7, -0.1, landed);
      pose.rightArmX = lerpNumber(-0.4, -0.16, landed);
      pose.rightArmZ = lerpNumber(-0.52, 0.46, landed);
      pose.rightForearmZ = lerpNumber(-0.6, 0.2, landed);
      pose.leftLegX = -0.72 * airLift;
      pose.rightLegX = -0.72 * airLift;
      pose.leftKneeX = 1.18 * airLift;
      pose.rightKneeX = 1.18 * airLift;
      pose.eyeExpression = landed > 0.4 ? 'star' : 'happy';
      pose.eyeGlow = 2.34;
      pose.smileScale = 1.34;
      pose.smileScaleY = 1.22;
      return;
    }

    case 'celebrate_air_guitar_rock': {
      // 18. Playful celebratory rockstar air-guitar jam with enthusiastic head bob!
      const strum = Math.sin(poseElapsed * 16.0);
      const bob = Math.sin(poseElapsed * 8.0);
      pose.rootY = 0.04 + Math.abs(bob) * 0.09;
      pose.bodyYaw = lookBodyYaw * 0.45 + 0.22 * softIn;
      pose.bodyRoll = -0.1 * softIn + bob * 0.08;
      pose.bodyPitch = 0.06;
      pose.headYaw = clamp(lookHeadYaw * 0.6 - 0.14, -0.52, 0.52);
      pose.headPitch = 0.04 + bob * 0.18;
      pose.headRoll = bob * 0.1;
      pose.antennaZ = -bob * 0.28;
      // Left pink hand holds imaginary guitar neck out to the left
      pose.leftArmX = -0.62 * softIn;
      pose.leftArmY = -0.18 * softIn;
      pose.leftArmZ = -0.84 * softIn;
      pose.leftForearmX = -0.42 * softIn;
      pose.leftForearmZ = -0.22;
      // Right blue hand strums rapidly across torso
      pose.rightArmX = -0.34 * softIn;
      pose.rightArmY = -0.76 * softIn;
      pose.rightArmZ = lerpNumber(-0.82, -0.44 + strum * 0.22, softIn);
      pose.rightForearmZ = lerpNumber(-1.74, -0.36 + strum * 0.44, softIn);
      pose.rightHandZ = strum * 0.3;
      pose.leftLegZ = -0.14 * softIn;
      pose.rightLegZ = 0.14 * softIn;
      pose.leftKneeX = 0.24 + Math.max(0, bob) * 0.2;
      pose.rightKneeX = 0.24 + Math.max(0, -bob) * 0.2;
      pose.eyeExpression = 'star';
      pose.eyeGlow = 2.28;
      pose.smileScale = 1.32;
      return;
    }

    case 'celebrate_heart_hands_sway': {
      // 19. Both arms curved gracefully overhead into a giant cute heart + glowing Heart Eyes!
      const sway = Math.sin(poseElapsed * 4.2);
      pose.rootY = 0.08 + Math.abs(sway) * 0.07;
      pose.bodyRoll = sway * 0.14 * softIn;
      pose.bodyYaw = lookBodyYaw * 0.55;
      pose.headYaw = clamp(lookHeadYaw * 0.72, -0.52, 0.52);
      pose.headPitch = clamp(lookHeadPitch * 0.35 - 0.06, -0.3, 0.2);
      pose.headRoll = -sway * 0.12 * softIn;
      pose.antennaZ = sway * 0.2;
      // Left pink arm arches up & curves inward over crown
      pose.leftArmX = -0.14 * softIn;
      pose.leftArmZ = lerpNumber(-0.04, -2.04, softIn);
      pose.leftForearmZ = 1.02 * softIn;
      // Right blue arm arches up & curves inward meeting pink hand overhead
      pose.rightArmX = -0.14 * softIn;
      pose.rightArmZ = lerpNumber(-0.82, 0.52, softIn);
      pose.rightForearmZ = lerpNumber(-1.74, 0.96, softIn);
      pose.rightHandZ = 0.28 * softIn;
      pose.leftKneeX = 0.2 * softIn;
      pose.rightKneeX = 0.2 * softIn;
      pose.eyeExpression = 'heart';
      pose.eyeGlow = 2.32;
      pose.smileScale = 1.32;
      pose.smileScaleY = 1.22;
      return;
    }

    case 'celebrate_confetti_bow_ta_da': {
      // 20. Theatrical celebratory bow followed by an exuberant "Ta-Da!" wide flourish!
      const t = clamp(poseElapsed / 2.2, 0, 1);
      const bow = smoothstep(0.05, 0.3, t) * (1 - smoothstep(0.42, 0.62, t));
      const tada = smoothstep(0.54, 0.76, t);
      pose.rootY = 0.03 - bow * 0.05 + tada * 0.14;
      pose.bodyPitch = bow * 0.44 - tada * 0.1;
      pose.bodyYaw = lookBodyYaw * 0.55;
      pose.headYaw = clamp(lookHeadYaw * 0.68, -0.52, 0.52);
      pose.headPitch = bow * 0.24 - tada * 0.14;
      pose.antennaX = bow * 0.32 - tada * 0.18;
      // Bowing flourish arms sweeping gracefully out into Ta-Da!
      pose.leftArmX = lerpNumber(-0.4, -0.18, tada);
      pose.leftArmY = bow * 0.42 - tada * 0.2;
      pose.leftArmZ = lerpNumber(-0.22, -1.78, tada);
      pose.leftForearmZ = lerpNumber(0.35, -0.26, tada);
      pose.rightArmX = lerpNumber(-0.35, -0.18, tada);
      pose.rightArmY = -bow * 0.45 + tada * 0.2;
      pose.rightArmZ = lerpNumber(-0.62, 0.38, tada);
      pose.rightForearmZ = lerpNumber(-0.92, 0.12, tada);
      pose.rightHandZ = -0.22 * tada;
      pose.leftKneeX = bow * 0.22;
      pose.rightKneeX = bow * 0.22;
      pose.eyeExpression = tada > 0.35 ? 'star' : 'happy';
      pose.eyeGlow = 2.15 + tada * 0.22;
      pose.smileScale = 1.24 + tada * 0.12;
      pose.smileScaleY = 1.18;
      return;
    }
  }
}

// ============================================================================
// 10 New Wrong-Answer / Oops Cute & Funny Dramatic Keyframe Poses
// ============================================================================

function applyEncourageExtendedPose(
  pose: SARobotPoseTargets,
  poseId: SAEncouragePoseId,
  elapsed: number,
  poseElapsed: number,
  lookHeadYaw: number,
  lookHeadPitch: number,
  lookBodyYaw: number,
): void {
  pose.poseId = poseId;
  const softIn = smoothstep(0, 0.32, poseElapsed);

  switch (poseId) {
    case 'wrong_dramatic_collapse_dust_off': {
      // 1. DRAMATIC COLLAPSE ON FLOOR -> EXHAUSTED PAUSE -> SLOW RISE -> DUST SELF OFF -> SMILE!
      const collapseIn = smoothstep(0.06, 0.58, poseElapsed);
      const getUp = smoothstep(1.75, 2.75, poseElapsed);
      const downAmount = collapseIn * (1 - getUp);
      const dustEnv =
        smoothstep(2.75, 3.0, poseElapsed) * (1 - smoothstep(3.85, 4.15, poseElapsed));
      const dustBrush = Math.sin(poseElapsed * 17.0) * dustEnv;

      pose.rootY = -0.24 * downAmount + 0.02 * (1 - downAmount) + Math.abs(dustBrush) * 0.02;
      pose.torsoScaleY = 1 - 0.1 * downAmount + 0.03 * dustEnv;
      pose.torsoScaleX = 1 + 0.09 * downAmount;
      // Dramatically flops forward & slightly sideways onto the floor, then stands right back up
      pose.bodyPitch = 1.05 * downAmount + 0.06 * dustEnv;
      pose.bodyRoll = 0.42 * downAmount + dustBrush * 0.06;
      pose.bodyYaw = lookBodyYaw * (1 - downAmount * 0.85);
      pose.headYaw = clamp(lookHeadYaw * (1 - downAmount * 0.85) + dustBrush * 0.08, -0.58, 0.58);
      pose.headPitch = clamp(0.32 * downAmount + 0.16 * dustEnv + lookHeadPitch * 0.3, -0.25, 0.46);
      pose.headRoll = 0.34 * downAmount;
      pose.antennaX = 0.42 * downAmount;
      pose.antennaZ = 0.35 * downAmount + dustBrush * 0.2;

      // Arms flop flat/splayed during collapse, then briskly dust off left & right sides of chest!
      pose.leftArmX = lerpNumber(-0.35, -0.85, downAmount) - 0.46 * dustEnv;
      pose.leftArmY = 0.52 * dustEnv + dustBrush * 0.26;
      pose.leftArmZ = -0.78 * downAmount - 0.22 * dustEnv - 0.08 * (1 - downAmount - dustEnv);
      pose.leftForearmX = -0.35 * downAmount - 0.52 * dustEnv;
      pose.leftForearmZ = 0.58 * dustEnv + dustBrush * 0.34;

      pose.rightArmX = -0.42 * downAmount - 0.32 * dustEnv;
      pose.rightArmY = -0.78 * dustEnv - dustBrush * 0.26;
      pose.rightArmZ =
        -0.82 * (1 - downAmount - dustEnv) +
        -0.18 * downAmount +
        (-0.46 + dustBrush * 0.16) * dustEnv;
      pose.rightForearmZ =
        -1.74 * (1 - downAmount - dustEnv) +
        -0.65 * downAmount +
        (-0.22 - dustBrush * 0.36) * dustEnv;
      pose.rightHandZ = 0.14 * dustEnv + dustBrush * 0.24;

      // Knees buckle dramatically while collapsed
      pose.leftLegX = -0.58 * downAmount;
      pose.rightLegX = -0.44 * downAmount;
      pose.leftKneeX = 1.05 * downAmount;
      pose.rightKneeX = 0.92 * downAmount;

      if (downAmount > 0.35) {
        pose.eyeExpression = 'x_stunned';
        pose.eyeGlow = 1.25;
        pose.smileScale = 0.82;
        pose.smileScaleY = -0.82;
      } else if (dustEnv > 0.15) {
        pose.eyeExpression = 'focused';
        pose.eyeGlow = 1.72;
        pose.smileScale = 1.0;
        pose.smileScaleY = 0.55;
      } else {
        pose.eyeExpression = 'happy';
        pose.eyeGlow = 1.88;
        pose.smileScale = 1.16;
        pose.smileScaleY = 1.08;
      }
      return;
    }

    case 'wrong_cover_eyes_shy': {
      // 2. Covering BOTH eyes shyly with hands, sneaking a tiny peek midway!
      const peek = smoothstep(1.6, 2.0, poseElapsed) * (1 - smoothstep(2.45, 2.85, poseElapsed));
      const cover = softIn * (1 - peek * 0.38);
      const shyWiggle = Math.sin(poseElapsed * 5.2);
      pose.rootY = -0.02 + Math.sin(elapsed * 2.4) * 0.02;
      pose.bodyPitch = 0.14 * softIn;
      pose.bodyRoll = shyWiggle * 0.09 * softIn;
      pose.bodyYaw = lookBodyYaw * 0.55 + shyWiggle * 0.08;
      pose.headYaw = clamp(lookHeadYaw * 0.55, -0.5, 0.5);
      pose.headPitch = 0.2 * softIn - peek * 0.12;
      pose.headRoll = -shyWiggle * 0.1 * softIn;
      pose.antennaX = 0.24 * softIn;
      pose.antennaZ = shyWiggle * 0.18;
      // Left pink hand lifted cleanly up to cover left eye
      pose.leftArmX = -1.62 * cover;
      pose.leftArmY = -0.26 * cover;
      pose.leftArmZ = -0.22 * cover;
      pose.leftForearmX = -1.05 * cover;
      pose.leftForearmZ = 0.42 * cover;
      // Right blue hand lifted cleanly up to cover right eye
      pose.rightArmX = -0.34 * cover;
      pose.rightArmY = -0.86 * cover;
      pose.rightArmZ = lerpNumber(-0.82, 0.16, cover);
      pose.rightForearmX = 0.24 * cover;
      pose.rightForearmZ = lerpNumber(-1.74, 0.92, cover);
      pose.rightHandZ = 0.18 * cover;
      pose.leftLegZ = 0.08 * softIn;
      pose.rightLegZ = -0.08 * softIn;
      pose.leftKneeX = 0.18 * softIn;
      pose.rightKneeX = 0.18 * softIn;
      pose.eyeExpression = 'shy';
      pose.eyeGlow = 1.5;
      pose.smileScale = 0.88;
      pose.smileScaleY = 0.5;
      return;
    }

    case 'wrong_gentle_facepalm': {
      // 3. Cute gentle Facepalm — slaps right blue hand to forehead with sheepish head shake!
      const slap = smoothstep(0.08, 0.34, poseElapsed);
      const impact = Math.sin(clamp((poseElapsed - 0.28) / 0.32, 0, 1) * Math.PI);
      const shake =
        smoothstep(0.55, 0.8, poseElapsed) * Math.sin((poseElapsed - 0.55) * 6.5) * 0.14;
      pose.rootY = -0.015 - impact * 0.04 + Math.sin(elapsed * 2.2) * 0.02;
      pose.bodyPitch = 0.1 * slap - impact * 0.12;
      pose.bodyRoll = -0.08 * slap;
      pose.bodyYaw = lookBodyYaw * 0.55;
      pose.headYaw = clamp(lookHeadYaw * 0.55 + shake, -0.55, 0.55);
      pose.headPitch = 0.18 * slap - impact * 0.26;
      pose.headRoll = 0.12 * slap + shake * 0.5;
      pose.antennaX = 0.22 * slap - impact * 0.35;
      // Right blue hand placed right onto forehead!
      pose.rightArmX = -0.36 * slap;
      pose.rightArmY = -0.84 * slap;
      pose.rightArmZ = lerpNumber(-0.82, 0.24, slap);
      pose.rightForearmX = 0.28 * slap;
      pose.rightForearmZ = lerpNumber(-1.74, 0.96, slap);
      pose.rightHandZ = 0.18 * slap;
      // Left pink hand drops exasperatedly on hip
      pose.leftArmX = 0.08 * slap;
      pose.leftArmY = -0.18 * slap;
      pose.leftArmZ = -0.46 * slap;
      pose.leftForearmZ = 0.94 * slap;
      pose.eyeExpression = 'shy';
      pose.eyeGlow = 1.45;
      pose.smileScale = 0.86;
      pose.smileScaleY = -0.68;
      return;
    }

    case 'wrong_sad_tilt_droopy_shoulders': {
      // 4. Cute sad head tilt with droopy slumped shoulders & gentle puppy-eye sigh
      const sigh = Math.sin(poseElapsed * 2.4);
      const droop = softIn * (0.92 + sigh * 0.08);
      pose.rootY = -0.065 * droop + sigh * 0.018;
      pose.torsoScaleY = 1 - 0.055 * droop;
      pose.torsoScaleX = 1 + 0.03 * droop;
      pose.bodyPitch = 0.2 * droop;
      pose.bodyRoll = 0.1 * droop;
      pose.bodyYaw = lookBodyYaw * 0.65;
      pose.headYaw = clamp(lookHeadYaw * 0.72, -0.55, 0.55);
      pose.headPitch = clamp(lookHeadPitch * 0.4 + 0.24 * droop, -0.2, 0.38);
      pose.headRoll = 0.28 * droop;
      // Antenna droops sadly downward
      pose.antennaX = 0.44 * droop;
      pose.antennaZ = 0.34 * droop;
      // Shoulders and both arms droop heavy and low in front
      pose.leftArmX = 0.18 * droop;
      pose.leftArmZ = 0.08 * droop;
      pose.leftForearmX = 0.1 * droop;
      pose.leftForearmZ = 0.12 * droop;
      pose.rightArmX = 0.18 * droop;
      pose.rightArmZ = -0.96 * droop + (1 - droop) * -0.82;
      pose.rightForearmZ = -1.86;
      pose.leftKneeX = 0.22 * droop;
      pose.rightKneeX = 0.22 * droop;
      pose.eyeExpression = 'sad';
      pose.eyeGlow = 1.32;
      pose.smileScale = 0.88;
      pose.smileScaleY = -0.9;
      return;
    }

    case 'wrong_dizzy_head_spin': {
      // 5. Stunned dizzy head wobble & spinning spiral eyes like "Whoa, what happened?!"
      const wobbleAngle = poseElapsed * 6.8;
      const decay = 1 - smoothstep(2.8, 3.9, poseElapsed) * 0.65;
      const w = softIn * decay;
      pose.rootX = Math.sin(wobbleAngle * 0.5) * 0.07 * w;
      pose.rootY = 0.02 + Math.cos(wobbleAngle) * 0.03 * w;
      pose.bodyRoll = Math.sin(wobbleAngle * 0.5) * 0.2 * w;
      pose.bodyPitch = Math.cos(wobbleAngle * 0.5) * 0.12 * w;
      pose.bodyYaw = lookBodyYaw * 0.45 + Math.sin(wobbleAngle * 0.5) * 0.16 * w;
      // Head orbits dizzily in circles!
      pose.headYaw = clamp(lookHeadYaw * 0.35 + Math.sin(wobbleAngle) * 0.38 * w, -0.62, 0.62);
      pose.headPitch = Math.cos(wobbleAngle) * 0.22 * w;
      pose.headRoll = Math.sin(wobbleAngle + 0.8) * 0.28 * w;
      pose.antennaY = poseElapsed * 8.5;
      pose.antennaZ = Math.sin(wobbleAngle) * 0.42 * w;
      pose.antennaX = Math.cos(wobbleAngle) * 0.36 * w;
      // Arms flail slightly trying to balance while dizzy
      pose.leftArmZ = (-0.64 + Math.sin(wobbleAngle) * 0.32) * w - 0.06;
      pose.rightArmZ = lerpNumber(-0.82, -0.24 - Math.sin(wobbleAngle) * 0.32, w);
      pose.rightForearmZ = lerpNumber(-1.74, -0.82 + Math.cos(wobbleAngle) * 0.36, w);
      pose.eyeExpression = 'dizzy';
      pose.eyeGlow = 1.62 + Math.sin(poseElapsed * 10.0) * 0.25;
      pose.smileScale = 0.82;
      pose.smileScaleY = -0.55;
      return;
    }

    case 'wrong_dramatic_faint_sway': {
      // 6. Movie-star theatrical faint swoon — back of hand to forehead leaning dramatically backward, then recovers!
      const swoon = smoothstep(0.08, 0.75, poseElapsed) * (1 - smoothstep(2.35, 3.3, poseElapsed));
      const stagger = Math.sin(poseElapsed * 4.5) * 0.08 * swoon;
      pose.rootY = 0.01 - swoon * 0.14;
      pose.bodyPitch = -0.46 * swoon;
      pose.bodyRoll = 0.28 * swoon + stagger;
      pose.bodyYaw = lookBodyYaw * (1 - swoon * 0.6) - 0.18 * swoon;
      pose.headYaw = clamp(lookHeadYaw * 0.5 - 0.2 * swoon, -0.58, 0.58);
      pose.headPitch = -0.34 * swoon;
      pose.headRoll = 0.26 * swoon;
      pose.antennaX = -0.36 * swoon;
      // Theatrical right hand draped across forehead
      pose.rightArmX = -0.24 * swoon;
      pose.rightArmY = -0.72 * swoon;
      pose.rightArmZ = lerpNumber(-0.82, 0.32, swoon);
      pose.rightForearmZ = lerpNumber(-1.74, 0.84, swoon);
      pose.rightHandZ = -0.26 * swoon;
      // Left arm flung dramatically out to the side
      pose.leftArmX = 0.16 * swoon;
      pose.leftArmZ = -1.16 * swoon - 0.06;
      pose.leftForearmZ = -0.24 * swoon;
      pose.leftKneeX = 0.42 * swoon;
      pose.rightKneeX = 0.22 * swoon;
      pose.eyeExpression = swoon > 0.4 ? 'x_stunned' : 'normal';
      pose.eyeGlow = 1.38 + (1 - swoon) * 0.4;
      pose.smileScale = 0.85 + (1 - swoon) * 0.22;
      pose.smileScaleY = lerpNumber(1.0, -0.82, swoon);
      return;
    }

    case 'wrong_head_shake_nope': {
      // 7. Cute "Uh-oh / Not quite!" brisk side-to-side head shake with waving palms
      const shake = Math.sin(poseElapsed * 10.5) * (1 - smoothstep(2.2, 3.3, poseElapsed));
      pose.rootY = 0.02 + Math.sin(elapsed * 2.5) * 0.025;
      pose.bodyYaw = lookBodyYaw * 0.65 - shake * 0.08;
      pose.bodyRoll = shake * 0.07;
      pose.headYaw = clamp(lookHeadYaw * 0.4 + shake * 0.46, -0.62, 0.62);
      pose.headPitch = clamp(lookHeadPitch * 0.5 + 0.08 * softIn, -0.25, 0.3);
      pose.headRoll = -shake * 0.12;
      pose.antennaZ = -shake * 0.34;
      // Both palms lifted gently waving "nope, try again!"
      pose.leftArmX = -0.46 * softIn;
      pose.leftArmY = 0.18 * softIn;
      pose.leftArmZ = -0.34 - shake * 0.14;
      pose.leftForearmX = -0.44 * softIn;
      pose.leftForearmZ = shake * 0.24;
      pose.rightArmX = -0.38 * softIn;
      pose.rightArmY = -0.28 * softIn;
      pose.rightArmZ = -0.42 + shake * 0.14;
      pose.rightForearmZ = -0.78 + shake * 0.26;
      pose.rightHandZ = shake * 0.32;
      pose.eyeExpression = 'sad';
      pose.eyeGlow = 1.62;
      pose.smileScale = 0.92;
      pose.smileScaleY = -0.42;
      return;
    }

    case 'wrong_shrug_oops_smile': {
      // 8. Endearing exaggerated "Oops, close one!" shoulder shrug with upturned hands
      const shrug = smoothstep(0.08, 0.42, poseElapsed) * (1 - smoothstep(2.6, 3.4, poseElapsed) * 0.5);
      pose.rootY = 0.015 + shrug * 0.04;
      pose.torsoScaleY = 1 - 0.05 * shrug;
      pose.torsoScaleX = 1 + 0.045 * shrug;
      pose.bodyYaw = lookBodyYaw * 0.72;
      pose.bodyRoll = 0.08 * shrug;
      pose.headYaw = clamp(lookHeadYaw * 0.78, -0.58, 0.58);
      pose.headPitch = clamp(lookHeadPitch * 0.45 - 0.06 * shrug, -0.3, 0.25);
      pose.headRoll = -0.22 * shrug;
      pose.antennaZ = -0.22 * shrug;
      // Both arms raised at elbows with hands flared outward in classic shrug!
      pose.leftArmX = -0.32 * shrug;
      pose.leftArmY = -0.22 * shrug;
      pose.leftArmZ = -0.82 * shrug;
      pose.leftForearmX = -0.52 * shrug;
      pose.leftForearmZ = -0.52 * shrug;
      pose.rightArmX = -0.26 * shrug;
      pose.rightArmY = 0.22 * shrug;
      pose.rightArmZ = lerpNumber(-0.82, -0.14, shrug);
      pose.rightForearmX = -0.18 * shrug;
      pose.rightForearmZ = lerpNumber(-1.74, -0.62, shrug);
      pose.rightHandZ = -0.36 * shrug;
      pose.eyeExpression = 'wink_right';
      pose.eyeGlow = 1.72;
      pose.smileScale = 1.04;
      pose.smileScaleY = 0.65;
      return;
    }

    case 'wrong_deflate_sigh_reinflate': {
      // 9. Funny cartoon "deflating sigh" squashing flat, then puffing right back up!
      const deflate =
        smoothstep(0.1, 0.9, poseElapsed) * (1 - smoothstep(2.05, 2.95, poseElapsed));
      const puffUp =
        smoothstep(2.55, 3.15, poseElapsed) * (1 - smoothstep(3.35, 3.9, poseElapsed));
      pose.rootY = -0.15 * deflate + 0.08 * puffUp;
      pose.torsoScaleY = 1 - 0.22 * deflate + 0.1 * puffUp;
      pose.torsoScaleX = 1 + 0.18 * deflate - 0.05 * puffUp;
      pose.bodyPitch = 0.26 * deflate - 0.1 * puffUp;
      pose.bodyYaw = lookBodyYaw * 0.7;
      pose.headYaw = clamp(lookHeadYaw * 0.72, -0.58, 0.58);
      pose.headPitch = 0.28 * deflate - 0.14 * puffUp;
      pose.antennaX = 0.52 * deflate - 0.18 * puffUp;
      pose.leftArmZ = 0.08 * deflate - 0.68 * puffUp - 0.06;
      pose.rightArmZ = -0.94 * deflate + 0.14 * puffUp + -0.82 * (1 - deflate - puffUp);
      pose.rightForearmZ = -1.86 * deflate - 0.42 * puffUp + -1.74 * (1 - deflate - puffUp);
      pose.leftKneeX = 0.76 * deflate;
      pose.rightKneeX = 0.76 * deflate;
      pose.leftLegX = -0.4 * deflate;
      pose.rightLegX = -0.4 * deflate;
      pose.eyeExpression = deflate > 0.35 ? 'sad' : puffUp > 0.3 ? 'happy' : 'normal';
      pose.eyeGlow = 1.3 + (1 - deflate) * 0.55;
      pose.smileScale = 0.85 + puffUp * 0.3;
      pose.smileScaleY = lerpNumber(1.0, -0.85, deflate);
      return;
    }

    case 'wrong_tumble_wobble_recover': {
      // 10. Cute off-balance slip wobble windmilling arms to catch balance, then confident recovery nod!
      const slipEnv = smoothstep(0.04, 0.22, poseElapsed) * (1 - smoothstep(1.9, 2.6, poseElapsed));
      const windmill = poseElapsed * 12.5;
      const sway = Math.sin(poseElapsed * 7.2) * slipEnv;
      const recoverNod =
        smoothstep(2.55, 2.9, poseElapsed) * Math.sin((poseElapsed - 2.55) * 8.0) * 0.14;
      pose.rootX = sway * 0.12;
      pose.rootY = 0.04 + Math.abs(sway) * 0.08;
      pose.bodyRoll = sway * 0.38;
      pose.bodyPitch = -0.14 * slipEnv + recoverNod * 0.3;
      pose.bodyYaw = lookBodyYaw * 0.6 + sway * 0.24;
      pose.headYaw = clamp(lookHeadYaw * 0.65, -0.56, 0.56);
      pose.headPitch = -0.12 * slipEnv + recoverNod;
      pose.headRoll = -sway * 0.22;
      pose.antennaZ = -sway * 0.45;
      // Both arms windmill frantically while catching balance!
      pose.leftArmX = Math.sin(windmill) * 0.85 * slipEnv;
      pose.leftArmZ = -1.18 * slipEnv - 0.06;
      pose.rightArmX = Math.cos(windmill) * 0.85 * slipEnv;
      pose.rightArmZ = lerpNumber(-0.82, 0.12, slipEnv);
      pose.rightForearmZ = lerpNumber(-1.74, -0.24 + Math.sin(windmill) * 0.35, slipEnv);
      // One leg kicks out cartoonishly during the slip
      pose.leftLegX = -0.54 * Math.max(0, sway);
      pose.rightLegX = -0.54 * Math.max(0, -sway);
      pose.leftKneeX = 0.65 * Math.max(0, sway);
      pose.rightKneeX = 0.65 * Math.max(0, -sway);
      pose.eyeExpression = slipEnv > 0.35 ? 'dizzy' : 'happy';
      pose.eyeGlow = 1.85;
      pose.smileScale = slipEnv > 0.35 ? 0.84 : 1.18;
      pose.smileScaleY = slipEnv > 0.35 ? -0.45 : 1.1;
      return;
    }
  }
}

// ============================================================================
// 50 NEW Categorized Interactive Pixar-Smooth Poses (IDs 152–201)
// STRICT LOCK: eyeScale = 1, torsoScaleX = 1, torsoScaleY = 1, rightHandScale = 1
// ============================================================================

function applyPixar152To201Pose(
  pose: SARobotPoseTargets,
  poseId: SAPixar152To201PoseId,
  elapsed: number,
  poseElapsed: number,
  lookHeadYaw: number,
  lookHeadPitch: number,
  lookBodyYaw: number,
  breath: number,
): void {
  pose.poseId = poseId;
  // Strict Visual & Proportion Lock across ALL 50 new poses
  pose.eyeScale = 1;
  pose.torsoScaleX = 1;
  pose.torsoScaleY = 1;
  pose.rightHandScale = 1;
  pose.eyeExpression = 'normal';
  pose.smileScaleY = 1;

  const softIn = smoothstep(0, 0.42, poseElapsed);

  switch (poseId) {
    // ---- Category 1: User & Cursor Interaction (152–161) ----

    case 'pixar_152_cursor_curious_head_tilt': {
      // 152. Curious head tilt toward live cursor angle with gentle perked antenna
      const tiltDir = lookHeadYaw >= 0 ? -1 : 1;
      const sway = Math.sin(poseElapsed * 2.2) * 0.04;
      pose.rootY = 0.025 + breath * 0.035;
      pose.bodyYaw = clamp(lookBodyYaw * 0.95, -0.42, 0.42);
      pose.bodyPitch = 0.07 * softIn;
      pose.bodyRoll = tiltDir * 0.06 * softIn;
      pose.headYaw = clamp(lookHeadYaw * 1.05, -0.62, 0.62);
      pose.headPitch = clamp(lookHeadPitch * 0.95 - 0.06 * softIn, -0.34, 0.3);
      pose.headRoll = clamp((tiltDir * 0.22 + lookHeadYaw * 0.14 + sway) * softIn, -0.32, 0.32);
      pose.antennaZ = -pose.headRoll * 0.95;
      pose.antennaX = 0.12 * softIn;
      pose.leftArmX = -0.14 * softIn;
      pose.leftArmZ = -0.14 - breath * 0.03;
      pose.rightArmX = -0.14 * softIn;
      pose.rightArmZ = -0.74 + breath * 0.03;
      pose.rightForearmZ = -1.56;
      pose.eyeGlow = 1.72;
      pose.smileScale = 1.08;
      break;
    }

    case 'pixar_153_hover_gentle_hand_greet': {
      // 153. Gentle soft Pixar greeting wave with right hand
      const env = Math.sin(clamp(poseElapsed / 2.8, 0, 1) * Math.PI);
      const wave = Math.sin(poseElapsed * 7.6) * 0.26 * env;
      pose.rootY = 0.03 + env * 0.04 + breath * 0.025;
      pose.bodyYaw = lookBodyYaw * 0.75;
      pose.bodyRoll = -0.05 * env;
      pose.headYaw = clamp(lookHeadYaw * 0.85, -0.6, 0.6);
      pose.headPitch = clamp(lookHeadPitch * 0.8 - 0.04 * env, -0.32, 0.28);
      pose.headRoll = 0.09 * env + wave * 0.14;
      pose.antennaZ = wave * 0.38;
      pose.rightArmX = -0.12 * env;
      pose.rightArmY = 0.06 * env;
      pose.rightArmZ = lerpNumber(-0.82, 0.04, env);
      pose.rightForearmZ = lerpNumber(-1.74, -0.12 + wave, env);
      pose.rightHandZ = lerpNumber(-0.1, -0.2 + wave * 0.45, env);
      pose.leftArmZ = -0.12 - env * 0.06;
      pose.eyeGlow = 1.75;
      pose.smileScale = 1.14;
      break;
    }

    case 'pixar_154_quick_click_excited_hop': {
      // 154. Snappy Pixar anticipation dip -> crisp mini excited hop -> smooth settle
      const t = clamp(poseElapsed / 1.85, 0, 1);
      const dip = smoothstep(0.0, 0.16, t) * (1 - smoothstep(0.16, 0.3, t));
      const hop = Math.sin(smoothstep(0.22, 0.72, t) * Math.PI);
      const settle = smoothstep(0.68, 0.9, t) * (1 - smoothstep(0.88, 1.0, t));
      pose.rootY = clamp(-0.07 * dip + 0.21 * hop - 0.02 * settle, -0.1, 0.24);
      pose.bodyPitch = 0.12 * dip - 0.08 * hop;
      pose.bodyYaw = lookBodyYaw * 0.75;
      pose.headYaw = clamp(lookHeadYaw * 0.85, -0.6, 0.6);
      pose.headPitch = clamp(lookHeadPitch * 0.75 - 0.1 * hop, -0.34, 0.28);
      pose.headRoll = Math.sin(poseElapsed * 6.0) * 0.08 * hop;
      pose.antennaX = -0.22 * hop + 0.16 * dip;
      pose.leftArmZ = -0.08 - hop * 1.15;
      pose.leftForearmZ = -0.16 * hop;
      pose.rightArmZ = lerpNumber(-0.82, 0.22, hop);
      pose.rightForearmZ = lerpNumber(-1.74, -0.1, hop);
      pose.leftLegX = -0.26 * hop;
      pose.rightLegX = -0.26 * hop;
      pose.leftKneeX = 0.38 * dip + 0.56 * hop;
      pose.rightKneeX = 0.38 * dip + 0.56 * hop;
      pose.eyeGlow = 1.84;
      pose.smileScale = 1.16;
      break;
    }

    case 'pixar_155_two_hand_friendly_wave': {
      // 155. Warm symmetrical two-handed wave
      const env = Math.sin(clamp(poseElapsed / 2.9, 0, 1) * Math.PI);
      const wagR = Math.sin(poseElapsed * 8.4) * 0.28 * env;
      const wagL = Math.sin(poseElapsed * 8.4 + 0.6) * 0.26 * env;
      pose.rootY = 0.04 + env * 0.05 + breath * 0.025;
      pose.bodyYaw = lookBodyYaw * 0.75;
      pose.headYaw = clamp(lookHeadYaw * 0.85, -0.6, 0.6);
      pose.headRoll = Math.sin(poseElapsed * 4.2) * 0.08 * env;
      pose.antennaZ = wagR * 0.35;
      pose.leftArmX = -0.12 * env;
      pose.leftArmZ = lerpNumber(-0.04, -1.62, env);
      pose.leftForearmZ = lerpNumber(0.04, -0.18 + wagL, env);
      pose.rightArmX = -0.12 * env;
      pose.rightArmZ = lerpNumber(-0.82, 0.08, env);
      pose.rightForearmZ = lerpNumber(-1.74, -0.08 + wagR, env);
      pose.rightHandZ = lerpNumber(-0.1, -0.2 + wagR * 0.4, env);
      pose.eyeGlow = 1.8;
      pose.smileScale = 1.16;
      break;
    }

    case 'pixar_156_gentle_approval_nod': {
      // 156. Warm gentle affirmative nod sequence
      const env = Math.sin(clamp(poseElapsed / 2.8, 0, 1) * Math.PI);
      const nod = Math.sin(poseElapsed * 5.4) * env;
      pose.rootY = 0.025 + Math.max(0, nod) * 0.03 + breath * 0.025;
      pose.bodyPitch = 0.04 * env + nod * 0.04;
      pose.bodyYaw = lookBodyYaw * 0.8;
      pose.headYaw = clamp(lookHeadYaw * 0.88, -0.6, 0.6);
      pose.headPitch = clamp(lookHeadPitch * 0.65 + 0.06 * env + nod * 0.16, -0.3, 0.34);
      pose.antennaX = nod * 0.16;
      pose.leftArmX = -0.22 * env;
      pose.leftArmY = 0.2 * env;
      pose.leftArmZ = -0.14;
      pose.leftForearmX = -0.28 * env;
      pose.rightArmX = -0.22 * env;
      pose.rightArmY = -0.22 * env;
      pose.rightArmZ = -0.66 + Math.max(0, nod) * 0.12;
      pose.rightForearmZ = -1.25 + Math.max(0, nod) * 0.2;
      pose.eyeGlow = 1.74;
      pose.smileScale = 1.14;
      break;
    }

    case 'pixar_157_quick_left_right_expectant_glance': {
      // 157. Quick alert expectant glance right then left
      const p = clamp(poseElapsed / 3.1, 0, 1);
      const glanceRight = smoothstep(0.06, 0.24, p) * (1 - smoothstep(0.42, 0.56, p));
      const glanceLeft = smoothstep(0.5, 0.68, p) * (1 - smoothstep(0.84, 0.98, p));
      const dir = glanceRight - glanceLeft;
      pose.rootY = 0.03 + Math.abs(dir) * 0.025 + breath * 0.025;
      pose.bodyYaw = clamp(lookBodyYaw * 0.5 + dir * 0.24, -0.48, 0.48);
      pose.headYaw = clamp(lookHeadYaw * 0.45 + dir * 0.44, -0.62, 0.62);
      pose.headPitch = clamp(lookHeadPitch * 0.7 - 0.06 * Math.abs(dir), -0.32, 0.28);
      pose.headRoll = -dir * 0.11;
      pose.antennaZ = -dir * 0.22;
      pose.leftArmX = -0.18 * Math.abs(dir);
      pose.leftArmZ = -0.12;
      pose.rightArmX = -0.18 * Math.abs(dir);
      pose.rightArmZ = -0.72;
      pose.rightForearmZ = -1.48;
      pose.eyeGlow = 1.78;
      pose.smileScale = 1.06;
      break;
    }

    case 'pixar_158_artistic_respect_bow': {
      // 158. Graceful artistic respect bow
      const bow = Math.sin(clamp(poseElapsed / 2.9, 0, 1) * Math.PI);
      const easeBow = bow * bow * (3 - 2 * bow);
      pose.rootY = 0.02 - easeBow * 0.03;
      pose.bodyPitch = easeBow * 0.36;
      pose.bodyYaw = lookBodyYaw * 0.6;
      pose.headYaw = clamp(lookHeadYaw * 0.65, -0.56, 0.56);
      pose.headPitch = clamp(lookHeadPitch * 0.5 + easeBow * 0.18, -0.26, 0.38);
      pose.antennaX = easeBow * 0.24;
      // Right hand sweeps gracefully across chest, left hand tucked softly behind waist
      pose.rightArmX = -0.34 * easeBow;
      pose.rightArmY = -0.78 * easeBow;
      pose.rightArmZ = lerpNumber(-0.82, -0.48, easeBow);
      pose.rightForearmZ = lerpNumber(-1.74, -0.26, easeBow);
      pose.rightHandZ = 0.12 * easeBow;
      pose.leftArmX = 0.36 * easeBow;
      pose.leftArmY = -0.22 * easeBow;
      pose.leftArmZ = -0.12;
      pose.leftForearmZ = 0.64 * easeBow;
      pose.leftKneeX = 0.16 * easeBow;
      pose.rightKneeX = 0.16 * easeBow;
      pose.eyeGlow = 1.72;
      pose.smileScale = 1.12;
      break;
    }

    case 'pixar_159_fast_scroll_quick_turn': {
      // 159. Quick attentive glance/turn reacting to fast page scroll
      const t = clamp(poseElapsed / 2.2, 0, 1);
      const turn = Math.sin(t * Math.PI);
      const flick = Math.sin(t * Math.PI * 2) * 0.14;
      pose.rootY = 0.04 + turn * 0.06;
      pose.bodyYaw = clamp(lookBodyYaw * 0.55 + flick + turn * 0.22, -0.52, 0.52);
      pose.bodyPitch = 0.06 * turn;
      pose.headYaw = clamp(lookHeadYaw * 0.6 + turn * 0.34, -0.62, 0.62);
      pose.headPitch = clamp(lookHeadPitch * 0.65 - 0.1 * turn, -0.34, 0.28);
      pose.headRoll = -turn * 0.12;
      pose.antennaX = -0.16 * turn;
      pose.antennaZ = -turn * 0.26;
      pose.leftArmZ = -0.12 - turn * 0.26;
      pose.rightArmZ = lerpNumber(-0.82, -0.42, turn);
      pose.rightForearmZ = lerpNumber(-1.74, -1.05, turn);
      pose.eyeGlow = 1.82;
      pose.smileScale = 1.08;
      break;
    }

    case 'pixar_160_light_soft_clap': {
      // 160. Polite light gentle applause
      const env = Math.sin(clamp(poseElapsed / 2.7, 0, 1) * Math.PI);
      const clap = (Math.sin(poseElapsed * 10.5) + 1) * 0.5 * env;
      pose.rootY = 0.03 + clap * 0.04 + breath * 0.02;
      pose.bodyPitch = 0.04 * env;
      pose.bodyYaw = lookBodyYaw * 0.7;
      pose.headYaw = clamp(lookHeadYaw * 0.8, -0.58, 0.58);
      pose.headRoll = Math.sin(poseElapsed * 5.25) * 0.08 * env;
      pose.leftArmX = -0.72 * env;
      pose.leftArmY = (0.44 + clap * 0.24) * env;
      pose.leftArmZ = -0.22 + clap * 0.16;
      pose.leftForearmX = -0.52 * env;
      pose.leftForearmZ = (0.38 + clap * 0.28) * env;
      pose.rightArmX = -0.22 * env;
      pose.rightArmY = (-0.68 - clap * 0.22) * env;
      pose.rightArmZ = lerpNumber(-0.82, -0.54 + clap * 0.14, env);
      pose.rightForearmX = 0.14 * env;
      pose.rightForearmZ = lerpNumber(-1.74, -0.52 + clap * 0.36, env);
      pose.rightHandZ = 0.08 * env;
      pose.eyeGlow = 1.78;
      pose.smileScale = 1.15;
      break;
    }

    case 'pixar_161_friendly_wink_fixed_eye': {
      // 161. Friendly warm wink strictly keeping eyeScale = 1 (zero eye scaling!)
      const env = Math.sin(clamp(poseElapsed / 2.7, 0, 1) * Math.PI);
      pose.rootY = 0.03 + env * 0.03 + breath * 0.025;
      pose.bodyYaw = lookBodyYaw * 0.78 - 0.08 * env;
      pose.bodyRoll = 0.05 * env;
      pose.headYaw = clamp(lookHeadYaw * 0.85, -0.6, 0.6);
      pose.headPitch = clamp(lookHeadPitch * 0.75 - 0.04 * env, -0.32, 0.28);
      pose.headRoll = -0.14 * env;
      pose.antennaZ = -0.16 * env;
      pose.rightArmX = -0.18 * env;
      pose.rightArmY = 0.08 * env;
      pose.rightArmZ = lerpNumber(-0.82, -0.18, env);
      pose.rightForearmZ = lerpNumber(-1.74, -0.44, env);
      pose.rightHandZ = -0.16 * env;
      pose.leftArmX = 0.06 * env;
      pose.leftArmY = -0.16 * env;
      pose.leftArmZ = -0.4 * env - 0.04;
      pose.leftForearmZ = 0.82 * env;
      pose.eyeExpression = env > 0.38 ? 'wink_right' : 'normal';
      pose.eyeScale = 1;
      pose.eyeGlow = 1.72;
      pose.smileScale = 1.16;
      break;
    }

    // ---- Category 2: Creativity & Design (162–171) ----

    case 'pixar_162_air_draw_line_gesture': {
      // 162. Smoothly draws a graceful imaginary design curve in the air
      const env = Math.sin(clamp(poseElapsed / 3.4, 0, 1) * Math.PI);
      const strokeX = Math.sin(poseElapsed * 2.6) * env;
      const strokeY = Math.sin(poseElapsed * 5.2) * 0.5 * env;
      pose.rootY = 0.04 + Math.abs(strokeY) * 0.04 + breath * 0.02;
      pose.bodyYaw = lookBodyYaw * 0.5 + strokeX * 0.18;
      pose.bodyPitch = 0.06 * env;
      pose.headYaw = clamp(lookHeadYaw * 0.45 + strokeX * 0.26, -0.6, 0.6);
      pose.headPitch = clamp(lookHeadPitch * 0.4 - 0.06 - strokeY * 0.14, -0.34, 0.26);
      pose.antennaZ = -strokeX * 0.18;
      pose.rightArmX = (-0.42 - strokeY * 0.16) * env;
      pose.rightArmY = (-0.24 + strokeX * 0.45) * env;
      pose.rightArmZ = lerpNumber(-0.82, -0.05 + strokeY * 0.24, env);
      pose.rightForearmZ = lerpNumber(-1.74, -0.25 + strokeY * 0.3, env);
      pose.rightHandZ = -0.15 + strokeX * 0.2;
      pose.leftArmX = -0.2 * env;
      pose.leftArmZ = -0.16;
      pose.eyeGlow = 1.78;
      pose.smileScale = 1.12;
      break;
    }

    case 'pixar_163_artistic_chin_contemplation': {
      // 163. Refined artistic contemplation — hand softly at chin, elbow supported
      pose.rootY = 0.03 + breath * 0.03;
      pose.bodyYaw = lookBodyYaw * 0.55 - 0.1 * softIn;
      pose.bodyRoll = 0.05 * softIn;
      pose.headYaw = clamp(lookHeadYaw * 0.68, -0.58, 0.58);
      pose.headPitch = clamp(lookHeadPitch * 0.4 - 0.14 * softIn, -0.34, 0.2);
      pose.headRoll = 0.15 * softIn + Math.sin(poseElapsed * 1.8) * 0.03;
      pose.antennaZ = -0.14 * softIn;
      pose.rightArmX = -0.36 * softIn;
      pose.rightArmY = -0.74 * softIn;
      pose.rightArmZ = lerpNumber(-0.82, -0.18, softIn);
      pose.rightForearmX = 0.22 * softIn;
      pose.rightForearmZ = lerpNumber(-1.74, 0.68, softIn);
      pose.rightHandZ = 0.2 * softIn;
      pose.leftArmX = -0.52 * softIn;
      pose.leftArmY = 0.58 * softIn;
      pose.leftArmZ = -0.12;
      pose.leftForearmX = -0.44 * softIn;
      pose.leftForearmZ = 0.66 * softIn;
      pose.eyeGlow = 1.68;
      pose.smileScale = 1.02;
      break;
    }

    case 'pixar_164_light_pen_twirl': {
      // 164. Lightly spinning an imaginary stylus/pen with relaxed creative poise
      const env = Math.sin(clamp(poseElapsed / 3.2, 0, 1) * Math.PI);
      const twirl = poseElapsed * 8.5;
      pose.rootY = 0.035 + breath * 0.03;
      pose.bodyYaw = lookBodyYaw * 0.65 - 0.06 * env;
      pose.headYaw = clamp(lookHeadYaw * 0.72 + Math.sin(poseElapsed * 2.0) * 0.08, -0.58, 0.58);
      pose.headPitch = clamp(lookHeadPitch * 0.45 + 0.06 * env, -0.28, 0.3);
      pose.headRoll = -0.09 * env;
      pose.rightArmX = -0.36 * env;
      pose.rightArmY = -0.46 * env;
      pose.rightArmZ = lerpNumber(-0.82, -0.28, env);
      pose.rightForearmX = 0.16 * env;
      pose.rightForearmZ = lerpNumber(-1.74, -0.45 + Math.sin(twirl) * 0.18, env);
      pose.rightHandZ = Math.cos(twirl) * 0.38 * env;
      pose.leftArmX = -0.14 * env;
      pose.leftArmZ = -0.16;
      pose.eyeGlow = 1.72;
      pose.smileScale = 1.1;
      break;
    }

    case 'pixar_165_eureka_idea_light_hop': {
      // 165. "Genius Idea!" upward point + light buoyant hop
      const t = clamp(poseElapsed / 2.6, 0, 1);
      const hop = Math.sin(smoothstep(0.12, 0.55, t) * Math.PI);
      const hold = smoothstep(0.18, 0.38, t) * (1 - smoothstep(0.78, 1.0, t));
      pose.rootY = clamp(0.03 + hop * 0.17, -0.05, 0.22);
      pose.bodyPitch = -0.06 * hold;
      pose.bodyYaw = lookBodyYaw * 0.6;
      pose.headYaw = clamp(lookHeadYaw * 0.75, -0.58, 0.58);
      pose.headPitch = clamp(lookHeadPitch * 0.5 - 0.14 * hold, -0.34, 0.22);
      pose.headRoll = -0.09 * hold;
      pose.antennaY = poseElapsed * 3.8;
      pose.antennaZ = 0.14 * hold;
      pose.rightArmX = -0.16 * hold;
      pose.rightArmZ = lerpNumber(-0.82, 0.44, hold);
      pose.rightForearmZ = lerpNumber(-1.74, 0.2, hold);
      pose.rightHandZ = -0.04;
      pose.leftArmX = -0.24 * hold;
      pose.leftArmZ = -0.18 - hold * 0.2;
      pose.leftKneeX = 0.36 * hop;
      pose.rightKneeX = 0.36 * hop;
      pose.showSparkles = hold > 0.3;
      pose.eyeGlow = 1.88;
      pose.smileScale = 1.18;
      break;
    }

    case 'pixar_166_proud_brow_wipe': {
      // 166. Proudly wiping brow after completing creative work, then smiling warmly
      const t = clamp(poseElapsed / 3.1, 0, 1);
      const raise = smoothstep(0.08, 0.3, t) * (1 - smoothstep(0.65, 0.88, t));
      const wipe = Math.sin(smoothstep(0.28, 0.68, t) * Math.PI * 1.5) * raise;
      pose.rootY = 0.03 + breath * 0.025 + (1 - raise) * 0.02;
      pose.bodyRoll = -0.06 * raise;
      pose.bodyPitch = -0.05 * (1 - raise);
      pose.bodyYaw = lookBodyYaw * 0.7;
      pose.headYaw = clamp(lookHeadYaw * 0.75 + wipe * 0.14, -0.58, 0.58);
      pose.headPitch = clamp(lookHeadPitch * 0.5 - 0.06 * raise, -0.32, 0.24);
      pose.headRoll = 0.1 * raise;
      pose.rightArmX = -0.26 * raise;
      pose.rightArmY = (-0.72 + wipe * 0.28) * raise;
      pose.rightArmZ = lerpNumber(-0.82, 0.22, raise);
      pose.rightForearmX = 0.22 * raise;
      pose.rightForearmZ = lerpNumber(-1.74, 0.82 + wipe * 0.18, raise);
      pose.rightHandZ = 0.16 * raise;
      pose.leftArmX = 0.06 * softIn;
      pose.leftArmY = -0.16 * softIn;
      pose.leftArmZ = -0.44 * softIn;
      pose.leftForearmZ = 0.9 * softIn;
      pose.eyeGlow = 1.78;
      pose.smileScale = 1.16;
      break;
    }

    case 'pixar_167_confident_stance_adjust': {
      // 167. Confident posture adjustment — shoulder roll + proud upright settle
      const t = clamp(poseElapsed / 2.9, 0, 1);
      const rollPhase = Math.sin(smoothstep(0.1, 0.65, t) * Math.PI);
      const proud = smoothstep(0.5, 0.8, t) * (1 - smoothstep(0.9, 1.0, t));
      pose.rootY = 0.03 + rollPhase * 0.035 + proud * 0.03;
      pose.bodyPitch = -0.08 * (rollPhase + proud * 0.8);
      pose.bodyYaw = lookBodyYaw * 0.8;
      pose.headYaw = clamp(lookHeadYaw * 0.85, -0.6, 0.6);
      pose.headPitch = clamp(lookHeadPitch * 0.7 - 0.06 * proud, -0.32, 0.26);
      pose.leftArmX = 0.22 * rollPhase;
      pose.leftArmZ = -0.16 * (rollPhase + proud);
      pose.leftForearmZ = 0.3 * proud;
      pose.rightArmX = 0.22 * rollPhase;
      pose.rightArmZ = lerpNumber(-0.82, -0.64, rollPhase);
      pose.rightForearmZ = lerpNumber(-1.74, -1.48, rollPhase);
      pose.eyeGlow = 1.76;
      pose.smileScale = 1.14;
      break;
    }

    case 'pixar_168_designer_dimension_measure': {
      // 168. Framing & measuring visual proportions between both palms like a designer
      const env = Math.sin(clamp(poseElapsed / 3.5, 0, 1) * Math.PI);
      const span = Math.sin(poseElapsed * 3.2) * 0.22 * env;
      pose.rootY = 0.035 + breath * 0.025;
      pose.bodyYaw = lookBodyYaw * 0.55;
      pose.bodyPitch = 0.06 * env;
      pose.headYaw = clamp(lookHeadYaw * 0.65, -0.58, 0.58);
      pose.headPitch = clamp(lookHeadPitch * 0.5 + 0.04 * env, -0.28, 0.28);
      pose.headRoll = Math.sin(poseElapsed * 2.4) * 0.08 * env;
      pose.leftArmX = -0.68 * env;
      pose.leftArmY = (0.28 - span) * env;
      pose.leftArmZ = (-0.38 - Math.abs(span) * 0.3) * env;
      pose.leftForearmX = -0.48 * env;
      pose.leftForearmZ = 0.22 * env;
      pose.rightArmX = -0.54 * env;
      pose.rightArmY = (-0.28 + span) * env;
      pose.rightArmZ = lerpNumber(-0.82, -0.32 + Math.abs(span) * 0.25, env);
      pose.rightForearmZ = lerpNumber(-1.74, -0.68, env);
      pose.rightHandZ = -0.14 * env;
      pose.eyeGlow = 1.74;
      pose.smileScale = 1.08;
      break;
    }

    case 'pixar_169_quick_air_browse_swipe': {
      // 169. Quick mid-air swipe gestures browsing creative artboards
      const env = Math.sin(clamp(poseElapsed / 3.0, 0, 1) * Math.PI);
      const swipe = Math.sin(poseElapsed * 6.2) * env;
      pose.rootY = 0.035 + Math.abs(swipe) * 0.03;
      pose.bodyYaw = lookBodyYaw * 0.6 + swipe * 0.14;
      pose.headYaw = clamp(lookHeadYaw * 0.65 + swipe * 0.18, -0.6, 0.6);
      pose.headPitch = clamp(lookHeadPitch * 0.5 + 0.04, -0.28, 0.28);
      pose.antennaZ = -swipe * 0.16;
      pose.rightArmX = -0.44 * env;
      pose.rightArmY = (-0.32 + swipe * 0.42) * env;
      pose.rightArmZ = lerpNumber(-0.82, -0.26, env);
      pose.rightForearmZ = lerpNumber(-1.74, -0.58 + swipe * 0.26, env);
      pose.rightHandZ = swipe * 0.26;
      pose.leftArmX = -0.24 * env;
      pose.leftArmZ = -0.16;
      pose.eyeGlow = 1.76;
      pose.smileScale = 1.1;
      break;
    }

    case 'pixar_170_excellent_hand_sign': {
      // 170. Crisp "Excellent!" upward-forward hand signal + proud nod
      const env = Math.sin(clamp(poseElapsed / 2.7, 0, 1) * Math.PI);
      const nod = Math.sin(poseElapsed * 5.0) * 0.08 * env;
      pose.rootY = 0.04 + env * 0.045;
      pose.bodyYaw = lookBodyYaw * 0.7 - 0.08 * env;
      pose.headYaw = clamp(lookHeadYaw * 0.8, -0.58, 0.58);
      pose.headPitch = clamp(lookHeadPitch * 0.5 + nod, -0.3, 0.28);
      pose.headRoll = -0.07 * env;
      pose.rightArmX = -0.36 * env;
      pose.rightArmY = -0.22 * env;
      pose.rightArmZ = lerpNumber(-0.82, 0.18, env);
      pose.rightForearmZ = lerpNumber(-1.74, -0.08, env);
      pose.rightHandZ = 0.12 * env;
      pose.leftArmX = 0.06 * env;
      pose.leftArmY = -0.16 * env;
      pose.leftArmZ = -0.44 * env;
      pose.leftForearmZ = 0.9 * env;
      pose.eyeGlow = 1.84;
      pose.smileScale = 1.18;
      break;
    }

    case 'pixar_171_soft_artistic_showcase_pose': {
      // 171. Elegant presenter showcase pose gesturing softly outward
      const env = Math.sin(clamp(poseElapsed / 3.3, 0, 1) * Math.PI);
      const float = Math.sin(poseElapsed * 2.6) * 0.04 * env;
      pose.rootY = 0.04 + env * 0.04 + float;
      pose.bodyYaw = lookBodyYaw * 0.65 - 0.14 * env;
      pose.bodyRoll = -0.05 * env;
      pose.headYaw = clamp(lookHeadYaw * 0.8, -0.58, 0.58);
      pose.headRoll = 0.08 * env;
      pose.rightArmX = -0.26 * env;
      pose.rightArmY = 0.18 * env;
      pose.rightArmZ = lerpNumber(-0.82, 0.02, env);
      pose.rightForearmZ = lerpNumber(-1.74, -0.42, env);
      pose.rightHandZ = -0.22 * env;
      pose.leftArmX = -0.34 * env;
      pose.leftArmY = 0.38 * env;
      pose.leftArmZ = -0.18;
      pose.leftForearmX = -0.38 * env;
      pose.leftForearmZ = 0.42 * env;
      pose.eyeGlow = 1.8;
      pose.smileScale = 1.16;
      break;
    }

    // ---- Category 3: Acrobatics & Agility (172–181) ----

    case 'pixar_172_balanced_quick_air_flip': {
      // 172. Smooth balanced 360° mid-air flip landing cleanly
      const t = clamp(poseElapsed / 2.1, 0, 1);
      const flip = smoothstep(0.12, 0.76, t);
      const air = Math.sin(smoothstep(0.08, 0.8, t) * Math.PI);
      pose.flipPitch = -flip * Math.PI * 2;
      pose.rootY = clamp(0.03 + air * 0.21, -0.05, 0.24);
      pose.bodyYaw = lookBodyYaw * 0.45;
      pose.headYaw = clamp(lookHeadYaw * 0.6, -0.52, 0.52);
      pose.leftArmX = -0.45 * air;
      pose.leftArmZ = -0.24 - air * 0.85;
      pose.rightArmX = -0.35 * air;
      pose.rightArmZ = lerpNumber(-0.82, 0.14, air);
      pose.rightForearmZ = lerpNumber(-1.74, -0.22, air);
      pose.leftLegX = -0.62 * air;
      pose.rightLegX = -0.62 * air;
      pose.leftKneeX = 0.98 * air;
      pose.rightKneeX = 0.98 * air;
      pose.eyeGlow = 1.86;
      pose.smileScale = 1.16;
      break;
    }

    case 'pixar_173_light_spiral_spin_360': {
      // 173. Light corkscrew 360° spin rising smoothly and descending
      const t = clamp(poseElapsed / 2.3, 0, 1);
      const spin = smoothstep(0.08, 0.88, t);
      const lift = Math.sin(t * Math.PI);
      pose.spinYaw = spin * Math.PI * 2;
      pose.rootY = clamp(0.03 + lift * 0.18, -0.04, 0.22);
      pose.bodyRoll = Math.sin(spin * Math.PI * 2) * 0.08 * lift;
      pose.bodyYaw = lookBodyYaw * 0.5;
      pose.headYaw = clamp(lookHeadYaw * 0.65, -0.54, 0.54);
      pose.antennaZ = -0.2 * lift;
      pose.leftArmZ = -0.1 - lift * 0.95;
      pose.rightArmZ = lerpNumber(-0.82, 0.06, lift);
      pose.rightForearmZ = lerpNumber(-1.74, -0.34, lift);
      pose.leftKneeX = 0.26 * lift;
      pose.rightKneeX = 0.26 * lift;
      pose.eyeGlow = 1.82;
      pose.smileScale = 1.14;
      break;
    }

    case 'pixar_174_slow_zero_gravity_float': {
      // 174. Slow dreamy zero-gravity weightless drift
      const env = Math.sin(clamp(poseElapsed / 4.0, 0, 1) * Math.PI);
      const drift = Math.sin(poseElapsed * 1.6);
      pose.rootX = clamp(Math.sin(poseElapsed * 1.1) * 0.12 * env, -0.24, 0.24);
      pose.rootY = clamp(0.06 + env * 0.14 + drift * 0.03, -0.02, 0.23);
      pose.bodyPitch = -0.08 * env;
      pose.bodyRoll = -Math.sin(poseElapsed * 1.1) * 0.09 * env;
      pose.headYaw = clamp(lookHeadYaw * 0.8, -0.58, 0.58);
      pose.headRoll = Math.sin(poseElapsed * 1.1) * 0.08 * env;
      pose.leftArmZ = -0.22 - env * 0.34 + drift * 0.08;
      pose.leftForearmX = -0.24 * env;
      pose.rightArmZ = lerpNumber(-0.82, -0.38 - drift * 0.08, env);
      pose.rightForearmZ = lerpNumber(-1.74, -1.1 + drift * 0.1, env);
      pose.leftLegX = (-0.24 + drift * 0.08) * env;
      pose.rightLegX = (-0.18 - drift * 0.08) * env;
      pose.leftKneeX = 0.42 * env;
      pose.rightKneeX = 0.36 * env;
      pose.eyeGlow = 1.68;
      pose.smileScale = 1.1;
      break;
    }

    case 'pixar_175_gentle_elastic_bounce': {
      // 175. Gentle elastic spring bounces in place (via legs/rootY, zero torso distortion)
      const env = Math.sin(clamp(poseElapsed / 3.0, 0, 1) * Math.PI);
      const bounce = Math.abs(Math.sin(poseElapsed * 4.8)) * env;
      const crouch = (1 - Math.abs(Math.sin(poseElapsed * 4.8))) * env;
      pose.rootY = clamp(0.02 + bounce * 0.14 - crouch * 0.04, -0.06, 0.2);
      pose.bodyYaw = lookBodyYaw * 0.8;
      pose.headYaw = clamp(lookHeadYaw * 0.85, -0.6, 0.6);
      pose.headPitch = clamp(lookHeadPitch * 0.75 - bounce * 0.06, -0.32, 0.28);
      pose.antennaZ = Math.sin(poseElapsed * 4.8) * 0.16 * env;
      pose.leftArmZ = -0.1 - bounce * 0.32;
      pose.rightArmZ = lerpNumber(-0.82, -0.45, bounce);
      pose.rightForearmZ = lerpNumber(-1.74, -1.25, bounce);
      pose.leftKneeX = crouch * 0.34 + bounce * 0.24;
      pose.rightKneeX = crouch * 0.34 + bounce * 0.24;
      pose.eyeGlow = 1.78;
      pose.smileScale = 1.14;
      break;
    }

    case 'pixar_176_smooth_moonwalk_glide': {
      // 176. Silky lateral Moonwalk Glide within viewport-safe canvas bounds
      const env = Math.sin(clamp(poseElapsed / 3.4, 0, 1) * Math.PI);
      const glide = Math.sin(poseElapsed * 2.8) * env;
      const stride = Math.sin(poseElapsed * 5.6) * env;
      pose.rootX = clamp(glide * 0.22, -0.26, 0.26);
      pose.rootY = 0.025 + Math.abs(stride) * 0.035;
      pose.bodyPitch = 0.08 * env;
      pose.bodyYaw = clamp(lookBodyYaw * 0.45 + Math.cos(poseElapsed * 2.8) * 0.22 * env, -0.48, 0.48);
      pose.bodyRoll = -glide * 0.07;
      pose.headYaw = clamp(lookHeadYaw * 0.72, -0.56, 0.56);
      pose.antennaZ = -glide * 0.2;
      pose.leftArmX = -0.18 + stride * 0.36;
      pose.leftArmZ = -0.24;
      pose.rightArmX = -0.18 - stride * 0.36;
      pose.rightArmZ = -0.54 + Math.abs(stride) * 0.16;
      pose.rightForearmZ = -1.1 - stride * 0.28;
      pose.leftLegX = stride * 0.34;
      pose.rightLegX = -stride * 0.34;
      pose.leftKneeX = Math.max(0, stride) * 0.5;
      pose.rightKneeX = Math.max(0, -stride) * 0.5;
      pose.eyeGlow = 1.78;
      pose.smileScale = 1.14;
      break;
    }

    case 'pixar_177_tiptoe_one_foot_balance': {
      // 177. Graceful tiptoe balance on one foot with poised arms
      const env = Math.sin(clamp(poseElapsed / 3.5, 0, 1) * Math.PI);
      const sway = Math.sin(poseElapsed * 2.6) * 0.09 * env;
      pose.rootX = clamp(sway * 0.45, -0.18, 0.18);
      pose.rootY = 0.06 * env + breath * 0.02;
      pose.bodyRoll = sway;
      pose.bodyYaw = lookBodyYaw * 0.72;
      pose.headYaw = clamp(lookHeadYaw * 0.85, -0.58, 0.58);
      pose.headRoll = -sway * 0.8;
      pose.antennaZ = -sway * 1.4;
      pose.leftArmZ = (-1.08 + sway * 1.2) * env;
      pose.leftForearmZ = -0.1 * env;
      pose.rightArmZ = lerpNumber(-0.82, -0.08 + sway * 1.2, env);
      pose.rightForearmZ = lerpNumber(-1.74, -0.62, env);
      pose.rightLegX = -0.52 * env;
      pose.rightKneeX = 0.92 * env;
      pose.rightLegZ = 0.1 * env;
      pose.leftLegX = 0.04 * env;
      pose.eyeGlow = 1.76;
      pose.smileScale = 1.1;
      break;
    }

    case 'pixar_178_two_cheerful_hops': {
      // 178. Two distinct sequential cheerful hops (hop 1 + hop 2)
      const t = clamp(poseElapsed / 2.5, 0, 1);
      const hop1 = t < 0.48 ? Math.sin((t / 0.48) * Math.PI) : 0;
      const hop2 = t >= 0.48 ? Math.sin(((t - 0.48) / 0.52) * Math.PI) : 0;
      const air = Math.max(hop1, hop2);
      const dir = hop1 > 0 ? 1 : -1;
      pose.rootY = clamp(0.02 + air * 0.19, -0.04, 0.22);
      pose.bodyRoll = dir * air * 0.09;
      pose.bodyYaw = lookBodyYaw * 0.72;
      pose.headYaw = clamp(lookHeadYaw * 0.82, -0.58, 0.58);
      pose.headRoll = -dir * air * 0.1;
      pose.antennaZ = dir * air * 0.22;
      pose.leftArmZ = -0.1 - air * 0.82;
      pose.rightArmZ = lerpNumber(-0.82, 0.06, air);
      pose.rightForearmZ = lerpNumber(-1.74, -0.28, air);
      pose.leftLegX = -0.28 * air;
      pose.rightLegX = -0.28 * air;
      pose.leftKneeX = 0.56 * air;
      pose.rightKneeX = 0.56 * air;
      pose.eyeGlow = 1.84;
      pose.smileScale = 1.16;
      break;
    }

    case 'pixar_179_calm_pendulum_sway': {
      // 179. Smooth calm pendulum arc side-to-side
      const env = Math.sin(clamp(poseElapsed / 3.8, 0, 1) * Math.PI);
      const pend = Math.sin(poseElapsed * 2.2) * env;
      pose.rootX = clamp(pend * 0.14, -0.22, 0.22);
      pose.rootY = 0.06 + (1 - Math.abs(pend)) * 0.03;
      pose.bodyRoll = -pend * 0.18;
      pose.headRoll = pend * 0.11;
      pose.headYaw = clamp(lookHeadYaw * 0.8, -0.58, 0.58);
      pose.antennaZ = -pend * 0.24;
      pose.leftArmZ = -0.16 - pend * 0.22;
      pose.rightArmZ = -0.68 - pend * 0.22;
      pose.rightForearmZ = -1.48 - pend * 0.18;
      pose.leftLegZ = -pend * 0.1;
      pose.rightLegZ = -pend * 0.1;
      pose.eyeGlow = 1.66;
      pose.smileScale = 1.1;
      break;
    }

    case 'pixar_180_soft_parachute_landing': {
      // 180. Soft airborne parachute float settling gently into cushioned knee-bend landing
      const t = clamp(poseElapsed / 3.3, 0, 1);
      const floatHigh = smoothstep(0.0, 0.24, t) * (1 - smoothstep(0.45, 0.78, t));
      const cushion = smoothstep(0.68, 0.82, t) * (1 - smoothstep(0.84, 1.0, t));
      const sway = Math.sin(poseElapsed * 3.0) * floatHigh;
      pose.rootY = clamp(0.02 + floatHigh * 0.2 - cushion * 0.06, -0.08, 0.23);
      pose.bodyRoll = sway * 0.1;
      pose.bodyPitch = 0.08 * cushion;
      pose.headYaw = clamp(lookHeadYaw * 0.8, -0.58, 0.58);
      pose.headPitch = clamp(lookHeadPitch * 0.65 - 0.08 * floatHigh + 0.08 * cushion, -0.32, 0.3);
      pose.leftArmZ = -0.1 - floatHigh * 1.65;
      pose.rightArmZ = lerpNumber(-0.82, 0.36, floatHigh);
      pose.rightForearmZ = lerpNumber(-1.74, 0.12, floatHigh);
      pose.leftKneeX = 0.25 * floatHigh + 0.44 * cushion;
      pose.rightKneeX = 0.25 * floatHigh + 0.44 * cushion;
      pose.eyeGlow = 1.74;
      pose.smileScale = 1.12;
      break;
    }

    case 'pixar_181_quick_forward_dash_return': {
      // 181. Quick energetic forward lean/dash impulse and smooth elastic return
      const t = clamp(poseElapsed / 2.5, 0, 1);
      const dash = smoothstep(0.12, 0.36, t) * (1 - smoothstep(0.55, 0.88, t));
      pose.rootY = 0.03 + dash * 0.07;
      pose.bodyPitch = 0.28 * dash;
      pose.bodyYaw = lookBodyYaw * 0.75;
      pose.headYaw = clamp(lookHeadYaw * 0.88, -0.6, 0.6);
      pose.headPitch = clamp(lookHeadPitch * 0.6 - 0.18 * dash, -0.36, 0.24);
      pose.antennaX = 0.34 * dash;
      pose.leftArmX = 0.56 * dash;
      pose.leftArmZ = -0.16 * (1 + dash);
      pose.rightArmX = 0.56 * dash;
      pose.rightArmZ = lerpNumber(-0.82, -0.58, dash);
      pose.rightForearmZ = lerpNumber(-1.74, -1.25, dash);
      pose.leftKneeX = 0.24 * dash;
      pose.rightKneeX = 0.24 * dash;
      pose.eyeGlow = 1.82;
      pose.smileScale = 1.12;
      break;
    }

    // ---- Category 4: Relaxation & Curiosity (182–191) ----

    case 'pixar_182_light_energizing_stretch': {
      // 182. Light energizing body stretch (strictly keeping torsoScaleX/Y = 1!)
      const stretch = Math.sin(clamp(poseElapsed / 3.6, 0, 1) * Math.PI);
      const env = stretch * stretch * (3 - 2 * stretch);
      pose.rootY = 0.03 + env * 0.09 + breath * 0.02;
      pose.bodyPitch = -0.12 * env;
      pose.bodyRoll = Math.sin(poseElapsed * 2.2) * 0.08 * env;
      pose.headPitch = clamp(lookHeadPitch * 0.55 - 0.14 * env, -0.34, 0.24);
      pose.headRoll = Math.sin(poseElapsed * 2.2) * 0.07 * env;
      pose.antennaX = -0.18 * env;
      pose.leftArmX = -0.16 * env;
      pose.leftArmZ = -0.06 - env * 1.56;
      pose.leftForearmZ = -0.18 * env;
      pose.rightArmX = -0.16 * env;
      pose.rightArmZ = lerpNumber(-0.82, 0.28, env);
      pose.rightForearmZ = lerpNumber(-1.74, 0.08, env);
      pose.eyeGlow = 1.72;
      pose.smileScale = 1.12;
      break;
    }

    case 'pixar_183_quick_cute_yawn': {
      // 183. Quick polite cute yawn raising right hand near mouth
      const t = clamp(poseElapsed / 3.0, 0, 1);
      const yawn = smoothstep(0.12, 0.4, t) * (1 - smoothstep(0.66, 0.92, t));
      pose.rootY = 0.025 + yawn * 0.03 + breath * 0.02;
      pose.bodyPitch = -0.08 * yawn;
      pose.headYaw = clamp(lookHeadYaw * 0.65, -0.56, 0.56);
      pose.headPitch = clamp(lookHeadPitch * 0.4 - 0.18 * yawn, -0.36, 0.24);
      pose.headRoll = 0.1 * yawn;
      pose.antennaX = -0.16 * yawn;
      pose.rightArmX = -0.38 * yawn;
      pose.rightArmY = -0.76 * yawn;
      pose.rightArmZ = lerpNumber(-0.82, -0.16, yawn);
      pose.rightForearmX = 0.24 * yawn;
      pose.rightForearmZ = lerpNumber(-1.74, 0.64, yawn);
      pose.rightHandZ = 0.18 * yawn;
      pose.leftArmZ = -0.1 - yawn * 0.18;
      pose.eyeGlow = 1.58;
      pose.smileScale = 1.0 - yawn * 0.08;
      break;
    }

    case 'pixar_184_calm_deep_breath': {
      // 184. Calm deep restorative breathing cycle
      const t = clamp(poseElapsed / 3.8, 0, 1);
      const inhale = Math.sin(t * Math.PI);
      const smoothInhale = inhale * inhale * (3 - 2 * inhale);
      pose.rootY = 0.02 + smoothInhale * 0.085;
      pose.bodyPitch = -0.08 * smoothInhale;
      pose.headYaw = clamp(lookHeadYaw * 0.8, -0.58, 0.58);
      pose.headPitch = clamp(lookHeadPitch * 0.6 - 0.1 * smoothInhale, -0.32, 0.26);
      pose.antennaX = -0.12 * smoothInhale;
      pose.leftArmZ = -0.08 - smoothInhale * 0.42;
      pose.leftForearmZ = -0.08 * smoothInhale;
      pose.rightArmZ = lerpNumber(-0.82, -0.44, smoothInhale);
      pose.rightForearmZ = lerpNumber(-1.74, -1.22, smoothInhale);
      pose.eyeGlow = 1.58 + smoothInhale * 0.18;
      pose.smileScale = 1.06 + smoothInhale * 0.08;
      break;
    }

    case 'pixar_185_gentle_curious_shrug': {
      // 185. Adorable gentle curious shrug with upturned palms
      const shrug = Math.sin(clamp(poseElapsed / 2.9, 0, 1) * Math.PI);
      const env = shrug * shrug * (3 - 2 * shrug);
      pose.rootY = 0.02 + env * 0.04;
      pose.bodyYaw = lookBodyYaw * 0.72;
      pose.bodyRoll = 0.06 * env;
      pose.headYaw = clamp(lookHeadYaw * 0.82, -0.58, 0.58);
      pose.headPitch = clamp(lookHeadPitch * 0.6 - 0.05 * env, -0.32, 0.26);
      pose.headRoll = -0.18 * env;
      pose.antennaZ = -0.18 * env;
      pose.leftArmX = -0.28 * env;
      pose.leftArmY = -0.18 * env;
      pose.leftArmZ = -0.68 * env;
      pose.leftForearmX = -0.46 * env;
      pose.leftForearmZ = -0.38 * env;
      pose.rightArmX = -0.24 * env;
      pose.rightArmY = 0.18 * env;
      pose.rightArmZ = lerpNumber(-0.82, -0.22, env);
      pose.rightForearmZ = lerpNumber(-1.74, -0.68, env);
      pose.rightHandZ = -0.28 * env;
      pose.eyeGlow = 1.72;
      pose.smileScale = 1.06;
      break;
    }

    case 'pixar_186_side_edge_lean': {
      // 186. Casual side screen-edge lean (clamped safely within canvas viewport)
      const env = Math.sin(clamp(poseElapsed / 3.7, 0, 1) * Math.PI);
      const lean = env * env * (3 - 2 * env);
      pose.rootX = clamp(lean * 0.28, -0.3, 0.3);
      pose.rootY = 0.025 + breath * 0.025;
      pose.bodyRoll = -0.14 * lean;
      pose.bodyYaw = clamp(lookBodyYaw * 0.6 - 0.12 * lean, -0.48, 0.48);
      pose.headYaw = clamp(lookHeadYaw * 0.78, -0.58, 0.58);
      pose.headRoll = 0.16 * lean;
      pose.antennaZ = 0.18 * lean;
      // Right arm bent casually as if leaning elbow on side edge
      pose.rightArmX = -0.12 * lean;
      pose.rightArmZ = lerpNumber(-0.82, -0.12, lean);
      pose.rightForearmZ = lerpNumber(-1.74, -0.24, lean);
      pose.leftArmX = 0.08 * lean;
      pose.leftArmY = -0.18 * lean;
      pose.leftArmZ = -0.42 * lean;
      pose.leftForearmZ = 0.88 * lean;
      pose.leftLegZ = -0.06 * lean;
      pose.rightKneeX = 0.24 * lean;
      pose.eyeGlow = 1.7;
      pose.smileScale = 1.12;
      break;
    }

    case 'pixar_187_half_peek_edge_emerge': {
      // 187. Playfully peeking sideways from the edge and emerging back smoothly
      const t = clamp(poseElapsed / 3.6, 0, 1);
      const tuckOut = smoothstep(0.08, 0.34, t) * (1 - smoothstep(0.58, 0.88, t));
      const peekLean = smoothstep(0.28, 0.5, t) * (1 - smoothstep(0.62, 0.85, t));
      pose.rootX = clamp(-0.34 * tuckOut, -0.36, 0.36);
      pose.rootY = 0.03 + peekLean * 0.05;
      pose.bodyYaw = clamp(lookBodyYaw * 0.5 + 0.36 * tuckOut, -0.5, 0.5);
      pose.bodyRoll = -0.18 * tuckOut;
      pose.headYaw = clamp(lookHeadYaw * 0.55 - 0.22 * peekLean, -0.6, 0.6);
      pose.headRoll = 0.24 * peekLean;
      pose.antennaZ = 0.24 * peekLean;
      pose.rightArmX = -0.22 * peekLean;
      pose.rightArmZ = lerpNumber(-0.82, -0.32, peekLean);
      pose.rightForearmZ = lerpNumber(-1.74, -0.68, peekLean);
      pose.leftArmZ = -0.12;
      pose.eyeGlow = 1.78;
      pose.smileScale = 1.12;
      break;
    }

    case 'pixar_188_upward_watch_gaze': {
      // 188. Looking upward curiously watching something pass overhead
      const env = Math.sin(clamp(poseElapsed / 3.4, 0, 1) * Math.PI);
      const track = Math.sin(poseElapsed * 1.9) * 0.28 * env;
      pose.rootY = 0.03 + breath * 0.025;
      pose.bodyPitch = -0.1 * env;
      pose.bodyYaw = clamp(lookBodyYaw * 0.4 + track * 0.5, -0.45, 0.45);
      pose.headYaw = clamp(track, -0.56, 0.56);
      pose.headPitch = clamp(-0.28 * env, -0.36, 0.2);
      pose.headRoll = -track * 0.22;
      pose.antennaX = -0.2 * env;
      pose.leftArmX = 0.26 * env;
      pose.leftArmZ = -0.1;
      pose.leftForearmZ = 0.5 * env;
      pose.rightArmX = 0.26 * env;
      pose.rightArmZ = lerpNumber(-0.82, -0.84, env);
      pose.rightForearmZ = lerpNumber(-1.74, -2.05, env);
      pose.eyeGlow = 1.74;
      pose.smileScale = 1.08;
      break;
    }

    case 'pixar_189_half_turn_inspect': {
      // 189. Smooth half-turn (180°) inspection to look around and smoothly return
      const t = clamp(poseElapsed / 3.2, 0, 1);
      const halfTurn = smoothstep(0.1, 0.42, t) * (1 - smoothstep(0.58, 0.9, t));
      pose.spinYaw = halfTurn * Math.PI;
      pose.rootY = 0.04 + halfTurn * 0.05;
      pose.bodyPitch = 0.06 * halfTurn;
      pose.headYaw = clamp(lookHeadYaw * (1 - halfTurn * 0.7), -0.58, 0.58);
      pose.headRoll = 0.1 * halfTurn;
      pose.leftArmX = -0.22 * halfTurn;
      pose.leftArmZ = -0.18;
      pose.rightArmX = -0.22 * halfTurn;
      pose.rightArmZ = -0.66;
      pose.rightForearmZ = -1.42;
      pose.eyeGlow = 1.72;
      pose.smileScale = 1.08;
      break;
    }

    case 'pixar_190_light_musical_head_groove': {
      // 190. Light musical rhythmic head bob & gentle toe-tap groove
      const env = Math.sin(clamp(poseElapsed / 3.6, 0, 1) * Math.PI);
      const beat = Math.sin(poseElapsed * 5.2) * env;
      const sway = Math.sin(poseElapsed * 2.6) * env;
      pose.rootY = 0.03 + Math.abs(beat) * 0.035;
      pose.bodyRoll = sway * 0.08;
      pose.bodyYaw = lookBodyYaw * 0.72 + sway * 0.08;
      pose.headYaw = clamp(lookHeadYaw * 0.8, -0.58, 0.58);
      pose.headPitch = clamp(lookHeadPitch * 0.65 + beat * 0.1, -0.3, 0.3);
      pose.headRoll = sway * 0.12;
      pose.antennaZ = -sway * 0.22;
      pose.leftArmZ = -0.14 - Math.max(0, sway) * 0.14;
      pose.rightArmZ = -0.7 + Math.max(0, -sway) * 0.14;
      pose.rightForearmZ = -1.45 + beat * 0.14;
      pose.rightLegX = (-0.12 + beat * 0.14) * env;
      pose.rightKneeX = (0.2 + Math.max(0, -beat) * 0.24) * env;
      pose.eyeGlow = 1.76;
      pose.smileScale = 1.15;
      break;
    }

    case 'pixar_191_calm_contemplation_stance': {
      // 191. Serene mindful contemplation stance with gently folded low hands
      const env = Math.sin(clamp(poseElapsed / 3.8, 0, 1) * Math.PI);
      const calm = env * env * (3 - 2 * env);
      pose.rootY = 0.03 + breath * 0.035;
      pose.bodyPitch = 0.04 * calm;
      pose.bodyYaw = lookBodyYaw * 0.75;
      pose.headYaw = clamp(lookHeadYaw * 0.85, -0.58, 0.58);
      pose.headPitch = clamp(lookHeadPitch * 0.7 + 0.05 * calm, -0.3, 0.3);
      pose.headRoll = Math.sin(poseElapsed * 1.4) * 0.04 * calm;
      pose.leftArmX = -0.44 * calm;
      pose.leftArmY = 0.46 * calm;
      pose.leftArmZ = -0.08;
      pose.leftForearmX = -0.44 * calm;
      pose.leftForearmZ = 0.44 * calm;
      pose.rightArmX = -0.28 * calm;
      pose.rightArmY = -0.68 * calm;
      pose.rightArmZ = lerpNumber(-0.82, -0.62, calm);
      pose.rightForearmZ = lerpNumber(-1.74, -0.56, calm);
      pose.eyeGlow = 1.64;
      pose.smileScale = 1.08;
      break;
    }

    // ---- Category 5: Celebration & Motivation (192–201) ----

    case 'pixar_192_short_victory_dance': {
      // 192. Crisp short celebratory victory dance
      const env = Math.sin(clamp(poseElapsed / 2.8, 0, 1) * Math.PI);
      const beat = Math.sin(poseElapsed * 7.8) * env;
      const bounce = Math.abs(beat);
      pose.rootX = clamp(beat * 0.09, -0.2, 0.2);
      pose.rootY = 0.035 + bounce * 0.1;
      pose.bodyRoll = -beat * 0.14;
      pose.bodyYaw = lookBodyYaw * 0.5 + beat * 0.2;
      pose.headYaw = clamp(lookHeadYaw * 0.68 - beat * 0.1, -0.54, 0.54);
      pose.headRoll = beat * 0.16;
      pose.antennaZ = -beat * 0.28;
      pose.leftArmX = -0.28;
      pose.leftArmZ = -0.72 - Math.max(0, beat) * 0.85;
      pose.leftForearmX = -0.34;
      pose.rightArmX = -0.28;
      pose.rightArmZ = -0.28 + Math.max(0, -beat) * 0.56;
      pose.rightForearmZ = -0.68 + Math.max(0, -beat) * 0.68;
      pose.leftKneeX = Math.max(0, beat) * 0.48;
      pose.rightKneeX = Math.max(0, -beat) * 0.48;
      pose.showSparkles = env > 0.3;
      pose.eyeGlow = 1.86;
      pose.smileScale = 1.18;
      break;
    }

    case 'pixar_193_enthusiastic_hands_up': {
      // 193. Raising both hands up enthusiastically with joyful bounce
      const env = Math.sin(clamp(poseElapsed / 2.6, 0, 1) * Math.PI);
      const cheer = Math.sin(poseElapsed * 7.2) * 0.14 * env;
      pose.rootY = 0.04 + env * 0.1 + Math.abs(cheer) * 0.35;
      pose.bodyPitch = -0.07 * env;
      pose.bodyYaw = lookBodyYaw * 0.65;
      pose.headYaw = clamp(lookHeadYaw * 0.75, -0.56, 0.56);
      pose.headPitch = clamp(lookHeadPitch * 0.5 - 0.14 * env, -0.34, 0.22);
      pose.antennaZ = cheer * 1.4;
      pose.leftArmX = -0.12 * env;
      pose.leftArmZ = lerpNumber(-0.04, -1.98 - cheer, env);
      pose.leftForearmZ = -0.14 * env;
      pose.rightArmX = -0.12 * env;
      pose.rightArmZ = lerpNumber(-0.82, 0.44 + cheer, env);
      pose.rightForearmZ = lerpNumber(-1.74, 0.16 + cheer, env);
      pose.leftLegZ = -0.1 * env;
      pose.rightLegZ = 0.1 * env;
      pose.showSparkles = env > 0.3;
      pose.eyeGlow = 1.88;
      pose.smileScale = 1.18;
      break;
    }

    case 'pixar_194_light_star_jump': {
      // 194. Light airborne star jump spreading arms & legs neatly at apex
      const t = clamp(poseElapsed / 2.2, 0, 1);
      const jump = Math.sin(smoothstep(0.12, 0.86, t) * Math.PI);
      pose.rootY = clamp(0.02 + jump * 0.21, -0.04, 0.23);
      pose.bodyPitch = -0.06 * jump;
      pose.headYaw = clamp(lookHeadYaw * 0.72, -0.54, 0.54);
      pose.headPitch = -0.1 * jump;
      pose.leftArmZ = -0.08 - jump * 1.85;
      pose.leftForearmZ = -0.18 * jump;
      pose.rightArmZ = lerpNumber(-0.82, 0.36, jump);
      pose.rightForearmZ = lerpNumber(-1.74, 0.08, jump);
      pose.leftLegZ = -0.26 * jump;
      pose.rightLegZ = 0.26 * jump;
      pose.leftLegX = -0.16 * jump;
      pose.rightLegX = -0.16 * jump;
      pose.showSparkles = jump > 0.35;
      pose.eyeGlow = 1.88;
      pose.smileScale = 1.18;
      break;
    }

    case 'pixar_195_cheerful_salute': {
      // 195. Cheerful playful salute keeping both eyes normal (zero eye scaling)
      const env = Math.sin(clamp(poseElapsed / 2.8, 0, 1) * Math.PI);
      const hop = Math.sin(clamp(poseElapsed / 0.5, 0, 1) * Math.PI) * 0.06;
      pose.rootY = 0.035 + hop + breath * 0.02;
      pose.bodyPitch = -0.06 * env;
      pose.bodyYaw = lookBodyYaw * 0.6 - 0.08 * env;
      pose.headYaw = clamp(lookHeadYaw * 0.76, -0.56, 0.56);
      pose.headPitch = clamp(lookHeadPitch * 0.45 - 0.06 * env, -0.3, 0.24);
      pose.headRoll = -0.05 * env;
      pose.rightArmX = -0.22 * env;
      pose.rightArmY = -0.58 * env;
      pose.rightArmZ = lerpNumber(-0.82, 0.24, env);
      pose.rightForearmX = 0.22 * env;
      pose.rightForearmZ = lerpNumber(-1.74, 0.88, env);
      pose.rightHandZ = 0.1 * env;
      pose.leftArmX = 0.14 * env;
      pose.leftArmZ = -0.08;
      pose.eyeGlow = 1.82;
      pose.smileScale = 1.16;
      break;
    }

    case 'pixar_196_celebration_spin_sparkle': {
      // 196. Celebratory 360° spin surrounded by subtle orbiting sparkles
      const t = clamp(poseElapsed / 2.4, 0, 1);
      const spin = smoothstep(0.08, 0.88, t);
      const lift = Math.sin(t * Math.PI);
      pose.spinYaw = spin * Math.PI * 2;
      pose.rootY = clamp(0.04 + lift * 0.15, -0.04, 0.2);
      pose.bodyRoll = Math.sin(spin * Math.PI * 2) * 0.08 * lift;
      pose.leftArmZ = -0.14 - lift * 1.48;
      pose.rightArmZ = lerpNumber(-0.82, 0.24, lift);
      pose.rightForearmZ = lerpNumber(-1.74, 0.04, lift);
      pose.leftKneeX = 0.34 * lift;
      pose.rightKneeX = 0.22 * lift;
      pose.showSparkles = lift > 0.2;
      pose.eyeGlow = 1.88;
      pose.smileScale = 1.18;
      break;
    }

    case 'pixar_197_coordinated_side_dance_step': {
      // 197. Coordinated side-to-side dance step
      const env = Math.sin(clamp(poseElapsed / 3.1, 0, 1) * Math.PI);
      const step = Math.sin(poseElapsed * 4.4) * env;
      const bounce = Math.abs(Math.cos(poseElapsed * 4.4)) * env;
      pose.rootX = clamp(step * 0.14, -0.22, 0.22);
      pose.rootY = 0.025 + bounce * 0.07;
      pose.bodyRoll = -step * 0.12;
      pose.bodyYaw = lookBodyYaw * 0.55 + step * 0.16;
      pose.headYaw = clamp(lookHeadYaw * 0.72, -0.56, 0.56);
      pose.headRoll = step * 0.12;
      pose.leftArmX = -0.34 * env;
      pose.leftArmZ = -0.34 - Math.max(0, step) * 0.45;
      pose.leftForearmX = -0.36 * env;
      pose.rightArmX = -0.34 * env;
      pose.rightArmZ = lerpNumber(-0.82, -0.38 + Math.max(0, -step) * 0.45, env);
      pose.rightForearmZ = lerpNumber(-1.74, -0.82 + Math.max(0, -step) * 0.4, env);
      pose.leftLegX = -Math.max(0, step) * 0.26;
      pose.rightLegX = -Math.max(0, -step) * 0.26;
      pose.leftKneeX = Math.max(0, step) * 0.42;
      pose.rightKneeX = Math.max(0, -step) * 0.42;
      pose.showSparkles = env > 0.3;
      pose.eyeGlow = 1.82;
      pose.smileScale = 1.16;
      break;
    }

    case 'pixar_198_fist_bump_encourage': {
      // 198. Encouraging forward fist-bump / "You got this!" pump
      const t = clamp(poseElapsed / 2.6, 0, 1);
      const reach = smoothstep(0.08, 0.34, t) * (1 - smoothstep(0.72, 0.96, t));
      const bump = Math.sin(smoothstep(0.32, 0.65, t) * Math.PI) * reach;
      pose.rootY = 0.03 + bump * 0.04;
      pose.bodyPitch = 0.1 * reach + 0.06 * bump;
      pose.bodyYaw = lookBodyYaw * 0.65 - 0.12 * reach;
      pose.headYaw = clamp(lookHeadYaw * 0.78, -0.56, 0.56);
      pose.headRoll = -0.08 * reach;
      pose.rightArmX = (-0.42 - bump * 0.18) * reach;
      pose.rightArmY = -0.68 * reach;
      pose.rightArmZ = lerpNumber(-0.82, -0.34, reach);
      pose.rightForearmX = (0.48 + bump * 0.25) * reach;
      pose.rightForearmZ = lerpNumber(-1.74, -0.18, reach);
      pose.rightHandZ = 0.16 * reach;
      pose.leftArmX = 0.06 * reach;
      pose.leftArmZ = -0.2 * reach - 0.04;
      pose.eyeGlow = 1.84;
      pose.smileScale = 1.18;
      break;
    }

    case 'pixar_199_final_theatrical_bow': {
      // 199. Grand theatrical finale bow
      const t = clamp(poseElapsed / 3.0, 0, 1);
      const bow = smoothstep(0.1, 0.42, t) * (1 - smoothstep(0.65, 0.94, t));
      pose.rootY = 0.02 - bow * 0.04;
      pose.bodyPitch = bow * 0.42;
      pose.bodyYaw = lookBodyYaw * 0.5;
      pose.headYaw = clamp(lookHeadYaw * 0.65, -0.52, 0.52);
      pose.headPitch = bow * 0.2;
      pose.antennaX = bow * 0.28;
      // Wide theatrical flourish on left arm, right arm tucked elegantly at waist
      pose.leftArmX = -0.2 * bow;
      pose.leftArmY = -0.18 * bow;
      pose.leftArmZ = -0.08 - bow * 1.15;
      pose.leftForearmZ = -0.24 * bow;
      pose.rightArmX = -0.32 * bow;
      pose.rightArmY = -0.82 * bow;
      pose.rightArmZ = lerpNumber(-0.82, -0.44, bow);
      pose.rightForearmZ = lerpNumber(-1.74, -0.22, bow);
      pose.leftKneeX = bow * 0.22;
      pose.rightKneeX = bow * 0.22;
      pose.showSparkles = bow > 0.35;
      pose.eyeGlow = 1.82;
      pose.smileScale = 1.16;
      break;
    }

    case 'pixar_200_gentle_farewell_wave': {
      // 200. Warm gentle farewell wave
      const env = Math.sin(clamp(poseElapsed / 3.0, 0, 1) * Math.PI);
      const wave = Math.sin(poseElapsed * 5.8) * 0.28 * env;
      pose.rootY = 0.03 + env * 0.035 + breath * 0.02;
      pose.bodyYaw = lookBodyYaw * 0.75;
      pose.headYaw = clamp(lookHeadYaw * 0.85, -0.58, 0.58);
      pose.headRoll = 0.1 * env + wave * 0.1;
      pose.antennaZ = wave * 0.35;
      pose.rightArmX = -0.1 * env;
      pose.rightArmZ = lerpNumber(-0.82, 0.18, env);
      pose.rightForearmZ = lerpNumber(-1.74, 0.04 + wave, env);
      pose.rightHandZ = lerpNumber(-0.1, -0.18 + wave * 0.4, env);
      pose.leftArmZ = -0.1 - env * 0.08;
      pose.eyeGlow = 1.76;
      pose.smileScale = 1.16;
      break;
    }

    case 'pixar_201_confident_hero_stance': {
      // 201. Confident hero stance — hands on hips, proud upright posture
      const env = Math.sin(clamp(poseElapsed / 3.3, 0, 1) * Math.PI);
      const stance = env * env * (3 - 2 * env);
      pose.rootY = 0.04 + stance * 0.06 + breath * 0.02;
      pose.bodyPitch = -0.1 * stance;
      pose.bodyYaw = lookBodyYaw * 0.7 + 0.08 * stance;
      pose.headYaw = clamp(lookHeadYaw * 0.8, -0.56, 0.56);
      pose.headPitch = clamp(lookHeadPitch * 0.55 - 0.1 * stance, -0.32, 0.24);
      pose.antennaX = -0.14 * stance;
      pose.leftArmX = 0.08 * stance;
      pose.leftArmY = -0.2 * stance;
      pose.leftArmZ = -0.52 * stance;
      pose.leftForearmZ = 1.04 * stance;
      pose.rightArmX = 0.08 * stance;
      pose.rightArmY = 0.2 * stance;
      pose.rightArmZ = lerpNumber(-0.82, -0.38, stance);
      pose.rightForearmZ = lerpNumber(-1.74, -2.34, stance);
      pose.rightHandZ = 0.22 * stance;
      pose.leftLegZ = -0.1 * stance;
      pose.rightLegZ = 0.1 * stance;
      pose.showSparkles = stance > 0.45;
      pose.eyeGlow = 1.84;
      pose.smileScale = 1.16;
      break;
    }
  }
}

/**
 * Generates smooth target bone transforms for the 3D SA robot at time `elapsed` (seconds).
 * Preserves ALL existing poses and full mouse eye/head tracking across states,
 * while supporting 40 extended interactive poses when `activePoseId` is provided.
 */
export function computeSARobotPoseTargets(
  input: SAAnimationInput,
  elapsed: number,
): SARobotPoseTargets {
  const state = resolveSAAnimationState(input);
  const breath = Math.sin(elapsed * 2.1);
  const poseElapsed = input.poseElapsed ?? elapsed;
  const chatDirectionX = input.chatDirectionX ?? -1;

  // Base mouse-tracking angles (always preserved so SA looks naturally toward the cursor)
  const lookHeadYaw = input.lookAngles.headYaw;
  const lookHeadPitch = input.lookAngles.headPitch;
  const lookBodyYaw = input.lookAngles.bodyYaw;

  // Default relaxed symmetric standing pose (BOTH arms resting comfortably down at sides!)
  const pose: SARobotPoseTargets = {
    state,
    poseId: state,
    rootX: 0,
    rootY: breath * 0.048,
    spinYaw: 0,
    flipPitch: 0,
    torsoScaleX: 1,
    torsoScaleY: 1 + breath * 0.016,
    bodyYaw: lookBodyYaw,
    bodyPitch: 0,
    bodyRoll: 0,
    headYaw: lookHeadYaw,
    headPitch: lookHeadPitch,
    headRoll: 0,
    // Antenna natural rest
    antennaX: 0,
    antennaY: 0,
    antennaZ: 0,
    // Left (pink) relaxed at side
    leftArmX: 0.04,
    leftArmY: 0,
    leftArmZ: -0.04 - breath * 0.035,
    leftForearmX: 0,
    leftForearmZ: 0.04,
    // Right (blue) relaxed symmetrically at side (folded down from its default waving rig)
    rightArmX: 0.04,
    rightArmY: 0,
    rightArmZ: -0.82 + breath * 0.035,
    rightForearmX: 0,
    rightForearmZ: -1.74,
    rightHandZ: -0.1,
    rightShoulderForwardZ: 0,
    rightHandForwardZ: 0,
    rightHandOffsetY: 0,
    rightHandScale: 1,
    // Legs gently floating
    leftLegX: Math.sin(elapsed * 2.1) * 0.045,
    leftLegZ: 0,
    leftKneeX: 0,
    rightLegX: -Math.sin(elapsed * 2.1) * 0.045,
    rightLegZ: 0,
    rightKneeX: 0,
    eyeScale: 1,
    eyeGlow: 1.55,
    eyeExpression: 'normal',
    smileScale: 1.02,
    smileScaleY: 1,
    showSparkles: false,
  };

  const activePoseId = input.activePoseId;

  if (
    state !== 'dragging' &&
    activePoseId &&
    (PIXAR_POSE_POOL_152_201 as readonly string[]).includes(activePoseId)
  ) {
    applyPixar152To201Pose(
      pose,
      activePoseId as SAPixar152To201PoseId,
      elapsed,
      poseElapsed,
      lookHeadYaw,
      lookHeadPitch,
      lookBodyYaw,
      breath,
    );
    return pose;
  }

  if (state === 'idle') {
    if (
      activePoseId &&
      (IDLE_POSE_POOL as readonly string[]).includes(activePoseId)
    ) {
      applyIdleExtendedPose(
        pose,
        activePoseId as SAIdlePoseId,
        elapsed,
        poseElapsed,
        lookHeadYaw,
        lookHeadPitch,
        lookBodyYaw,
        breath,
        input.knockTapElapsed,
      );
      return pose;
    }

    // Classic existing Idle pose (preserved 100%)
    const micro = computeIdleMicroMotion(elapsed);
    pose.headRoll = micro.headRoll;
    pose.headPitch = clamp(lookHeadPitch + micro.headPitch, -0.34, 0.3);
    pose.headYaw = clamp(lookHeadYaw + micro.headYaw, -0.62, 0.62);
    pose.leftArmZ = -0.05 - breath * 0.035 - micro.armShift * 0.6;
    pose.rightArmZ = -0.82 + breath * 0.035 + micro.armShift * 0.6;
    pose.rightForearmZ = -1.74 + Math.sin(elapsed * 1.6) * 0.05;
    pose.leftForearmZ = 0.04 - Math.sin(elapsed * 1.6) * 0.05;
    return pose;
  }

  if (state === 'waving') {
    // Classic existing friendly greeting wave (welcome or hover ONLY)
    const wave = Math.sin(elapsed * 8.4) * 0.34;
    pose.rootY = 0.05 + Math.sin(elapsed * 3.4) * 0.05;
    pose.bodyYaw = lookBodyYaw * 0.65;
    pose.headYaw = lookHeadYaw * 0.78;
    pose.headRoll = Math.sin(elapsed * 4.2) * 0.07;
    pose.rightArmX = -0.08;
    pose.rightArmY = 0.06;
    pose.rightArmZ = 0.04;
    pose.rightForearmX = 0;
    pose.rightForearmZ = wave;
    pose.rightHandZ = -0.24 + wave * 0.55;
    pose.leftArmZ = -0.14 - Math.sin(elapsed * 4.2) * 0.05;
    pose.leftArmX = -0.05;
    pose.eyeGlow = 1.85;
    pose.smileScale = 1.16;
    return pose;
  }

  if (state === 'thinking') {
    if (
      activePoseId &&
      (THINKING_POSE_POOL as readonly string[]).includes(activePoseId)
    ) {
      applyThinkingExtendedPose(
        pose,
        activePoseId as SAThinkingPoseId,
        elapsed,
        poseElapsed,
        lookHeadYaw,
        lookHeadPitch,
        lookBodyYaw,
      );
      return pose;
    }

    // Classic existing Thinking pose (preserved 100%)
    const ponder = Math.sin(elapsed * 2.4);
    pose.rootY = 0.03 + Math.sin(elapsed * 2.2) * 0.035;
    pose.bodyYaw = lookBodyYaw * 0.45 - 0.08;
    pose.headYaw = clamp(lookHeadYaw * 0.65 + Math.sin(elapsed * 1.6) * 0.12, -0.58, 0.58);
    pose.headPitch = clamp(lookHeadPitch * 0.35 - 0.21 + ponder * 0.04, -0.34, 0.18);
    pose.headRoll = 0.18 + ponder * 0.04;
    pose.rightArmX = -0.34;
    pose.rightArmY = 0.72;
    pose.rightArmZ = -0.2 + ponder * 0.04;
    pose.rightForearmX = 0.15;
    pose.rightForearmZ = 0.78 + Math.sin(elapsed * 3.2) * 0.05;
    pose.rightHandZ = 0.18;
    pose.leftArmX = -0.18;
    pose.leftArmY = 0.25;
    pose.leftArmZ = 0.1;
    pose.leftForearmX = -0.22;
    pose.leftForearmZ = 0.2;
    pose.eyeGlow = 1.45 + Math.sin(elapsed * 6.5) * 0.4;
    pose.smileScale = 0.94;
    return pose;
  }

  if (state === 'explaining') {
    if (
      activePoseId &&
      (EXPLAINING_POSE_POOL as readonly string[]).includes(activePoseId)
    ) {
      applyExplainingExtendedPose(
        pose,
        activePoseId as SAExplainingPoseId,
        elapsed,
        poseElapsed,
        lookHeadYaw,
        lookHeadPitch,
        lookBodyYaw,
        chatDirectionX,
      );
      return pose;
    }

    // Classic existing Explaining pose (preserved 100%)
    const gestureA = Math.sin(elapsed * 5.2);
    const gestureB = Math.sin(elapsed * 5.2 + 0.9);
    pose.rootY = 0.04 + Math.abs(Math.sin(elapsed * 4.4)) * 0.07;
    pose.bodyYaw = lookBodyYaw * 0.5 + Math.sin(elapsed * 2.6) * 0.12;
    pose.bodyPitch = 0.04 + Math.sin(elapsed * 4.4) * 0.03;
    pose.headYaw = clamp(lookHeadYaw * 0.72 + Math.sin(elapsed * 2.6) * 0.08, -0.56, 0.56);
    pose.headPitch = clamp(lookHeadPitch * 0.45 + Math.sin(elapsed * 5.6) * 0.1, -0.28, 0.26);
    pose.headRoll = Math.sin(elapsed * 3.2) * 0.09;
    pose.rightArmX = -0.44;
    pose.rightArmY = -0.26;
    pose.rightArmZ = -0.34 + gestureA * 0.18;
    pose.rightForearmX = -0.18;
    pose.rightForearmZ = -0.78 + gestureB * 0.24;
    pose.rightHandZ = -0.12 + gestureA * 0.15;
    pose.leftArmX = -0.44;
    pose.leftArmY = 0.26;
    pose.leftArmZ = -0.46 - gestureA * 0.18;
    pose.leftForearmX = -0.26;
    pose.leftForearmZ = -0.34 - gestureB * 0.22;
    pose.eyeGlow = 1.95;
    pose.smileScale = 1.2;
    pose.showSparkles = true;
    return pose;
  }

  if (state === 'celebrating') {
    if (
      activePoseId &&
      (CELEBRATING_POSE_POOL as readonly string[]).includes(activePoseId)
    ) {
      applyCelebratingExtendedPose(
        pose,
        activePoseId as SACelebratingPoseId,
        elapsed,
        poseElapsed,
        lookHeadYaw,
        lookHeadPitch,
        lookBodyYaw,
      );
      return pose;
    }

    // Classic existing Celebrating pose (preserved 100%)
    const jumpArc = Math.abs(Math.sin(elapsed * 6.0));
    pose.rootY = 0.06 + jumpArc * 0.25;
    pose.bodyYaw = lookBodyYaw * 0.45 + Math.sin(elapsed * 4.6) * 0.28;
    pose.bodyPitch = -0.14 * jumpArc;
    pose.headYaw = clamp(lookHeadYaw * 0.65, -0.5, 0.5);
    pose.headPitch = -0.12 + Math.sin(elapsed * 9.0) * 0.08;
    pose.headRoll = Math.sin(elapsed * 7.5) * 0.13;
    pose.rightArmX = -0.15;
    pose.rightArmY = 0;
    pose.rightArmZ = 0.28 + Math.sin(elapsed * 10.5) * 0.14;
    pose.rightForearmZ = 0.16 + Math.sin(elapsed * 11.5) * 0.24;
    pose.rightHandZ = -0.18 + Math.sin(elapsed * 11.5) * 0.22;
    pose.leftArmX = -0.15;
    pose.leftArmY = 0;
    pose.leftArmZ = -1.82 - Math.sin(elapsed * 10.5) * 0.14;
    pose.leftForearmZ = -0.16 - Math.sin(elapsed * 11.5) * 0.18;
    pose.leftLegX = -0.46 * jumpArc;
    pose.rightLegX = -0.46 * jumpArc;
    pose.eyeGlow = 2.15;
    pose.smileScale = 1.28;
    pose.showSparkles = true;
    return pose;
  }

  if (state === 'encourage') {
    if (
      activePoseId &&
      (ENCOURAGE_POSE_POOL as readonly string[]).includes(activePoseId)
    ) {
      applyEncourageExtendedPose(
        pose,
        activePoseId as SAEncouragePoseId,
        elapsed,
        poseElapsed,
        lookHeadYaw,
        lookHeadPitch,
        lookBodyYaw,
      );
      return pose;
    }

    // Classic existing Encourage pose (preserved 100%)
    const sway = Math.sin(elapsed * 5.2);
    pose.rootY = 0.02 + Math.sin(elapsed * 3.0) * 0.04;
    pose.bodyRoll = sway * 0.08;
    pose.headRoll = Math.sin(elapsed * 6.2) * 0.16;
    pose.headPitch = clamp(lookHeadPitch * 0.5 + 0.05, -0.25, 0.25);
    pose.rightArmX = -0.32;
    pose.rightArmZ = -0.48 + sway * 0.12;
    pose.rightForearmZ = -1.05 + sway * 0.18;
    pose.leftArmX = -0.32;
    pose.leftArmZ = -0.32 - sway * 0.12;
    pose.leftForearmZ = -0.22 - sway * 0.16;
    pose.eyeGlow = 1.78;
    pose.smileScale = 1.1;
    return pose;
  }

  if (state === 'curious') {
    // Classic existing Curious pose (preserved 100%)
    pose.rootY = 0.04 + Math.sin(elapsed * 3.0) * 0.045;
    pose.headRoll = 0.18;
    pose.headPitch = clamp(lookHeadPitch * 0.65 - 0.08, -0.32, 0.25);
    pose.rightArmX = -0.22;
    pose.rightArmZ = -0.52;
    pose.rightForearmZ = -1.15 + Math.sin(elapsed * 3.4) * 0.08;
    pose.leftArmZ = -0.12;
    pose.eyeGlow = 1.82;
    pose.smileScale = 1.08;
    return pose;
  }

  // state === 'dragging': carried mid-air with velocity tilt and playful kicks!
  pose.rootY = 0.12;
  pose.bodyRoll = clamp(-input.dragTiltX * 0.022, -0.35, 0.35);
  pose.bodyPitch = clamp(input.dragTiltY * 0.018, -0.24, 0.24);
  pose.bodyYaw = clamp(input.dragTiltX * 0.03, -0.5, 0.5);
  pose.headPitch = -0.1;
  pose.rightArmZ = 0.22 + Math.sin(elapsed * 10) * 0.16;
  pose.rightForearmZ = 0.1 + Math.sin(elapsed * 11) * 0.22;
  pose.leftArmZ = -1.42 - Math.sin(elapsed * 10) * 0.16;
  pose.leftLegX = 0.34 + Math.sin(elapsed * 12) * 0.24;
  pose.rightLegX = 0.34 - Math.sin(elapsed * 12) * 0.24;
  pose.leftKneeX = 0.28 + Math.max(0, Math.sin(elapsed * 12)) * 0.24;
  pose.rightKneeX = 0.28 + Math.max(0, -Math.sin(elapsed * 12)) * 0.24;
  pose.eyeGlow = 1.9;
  pose.smileScale = 1.18;
  return pose;
}
