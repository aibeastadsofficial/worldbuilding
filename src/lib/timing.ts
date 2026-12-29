/**
 * Motion choreography & 3D camera timing for the WORLDBUILDING flowering signal.
 * Artboard reference: 390 x 693.33
 * Covers 10.20s -> 16.90s (t in [0, 6.70]) plus direct manipulation signalPose(turn).
 */

export const SIGNAL_DURATION = 6.7; // 10.20s to 16.90s
export const ARTBOARD_WIDTH = 390;
export const ARTBOARD_HEIGHT = 693.33;

export interface SignalPoseState {
  /** Artboard X center in [0..390] */
  x: number;
  /** Artboard Y center in [0..693.33] */
  y: number;
  /** Wrapper width in artboard units (1 : 1.23 canvas ratio) */
  width: number;
  /** Wrapper 2D tilt in degrees */
  tilt: number;
  /** Object turn angle around Y in radians (0 = front view) */
  turn: number;
  /** Camera position in world coordinates */
  cameraPosition: [number, number, number];
  /** LookAt target */
  target: [number, number, number];
  /** Camera vertical FOV in degrees */
  verticalFov: number;
  /** Canvas aspect (width / height = 1 / 1.23) */
  aspect: number;
  /** Camera roll in radians applied after lookAt */
  roll: number;
  /** Pre-rendered turntable frame index 0..99 */
  frame: number;
  /** Active sub-beat inside 10.20-16.90 */
  beat: "three-quarter" | "coral-push" | "rear-cable" | "front-hold";
}

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

function easeInOutCubic(t: number): number {
  const x = clamp(t, 0, 1);
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
}

/**
 * Direct-manipulation pose from normalized or radian turn angle.
 * Used when dragging horizontally after 16.90s or in static/fallback views.
 */
export function signalPose(turnRadians: number): SignalPoseState {
  const twoPi = Math.PI * 2;
  const wrapped = ((turnRadians % twoPi) + twoPi) % twoPi;
  const frame = Math.round((wrapped / twoPi) * 100) % 100;

  return {
    x: 195,
    y: 304,
    width: 288,
    tilt: 0,
    turn: turnRadians,
    cameraPosition: [
      Math.sin(turnRadians) * 4.25,
      0.14,
      Math.cos(turnRadians) * 4.25,
    ],
    target: [0, 0.02, 0],
    verticalFov: 34,
    aspect: 1 / 1.23,
    roll: 0,
    frame,
    beat: "front-hold",
  };
}

/**
 * Keyframed 360-degree camera & placement move for t = elapsedSeconds - 10.20 (0..6.70).
 *
 * Sub-beats:
 *  - 0.00 - 0.96 (10.20-11.16): Three-quarter view on the right. Copy left ("GET FOUND.")
 *  - 0.96 - 2.79 (11.16-12.99): Push into coral bloom on the left. Copy right ("TURN CLICKS INTO CALLS.")
 *  - 2.79 - 5.10 (12.99-15.30): Pass side, reveal rear badges and cable on the right. Copy left ("RUN YOUR TEAM.")
 *  - 5.10 - 6.70 (15.30-16.90): Swing through opposite side to centred front view ("ONE TEAM. / FIVE SERVICES.")
 */
export function signalAt(tSeconds: number): SignalPoseState {
  const t = clamp(tSeconds, 0, SIGNAL_DURATION);
  const aspect = 1 / 1.23;

  let x = 195;
  let y = 350;
  let width = 320;
  let tilt = 0;
  let orbitAngle = 0;
  let radius = 4.25;
  let camY = 0.2;
  let targetX = 0;
  let targetY = 0.02;
  let fov = 34;
  let roll = 0;
  let beat: SignalPoseState["beat"] = "three-quarter";

  if (t < 0.96) {
    // 10.20 - 11.16: Three-quarter view on the right
    const u = easeInOutCubic(t / 0.96);
    beat = "three-quarter";
    x = lerp(248, 266, u);
    y = lerp(346, 356, u);
    width = lerp(286, 304, u);
    tilt = lerp(-3.5, -2.0, u);
    orbitAngle = lerp(0.58, 0.88, u);
    radius = lerp(4.35, 4.05, u);
    camY = lerp(0.32, 0.24, u);
    targetX = 0.04;
    targetY = 0.04;
    fov = lerp(35, 34, u);
    roll = lerp(-0.04, -0.02, u);
  } else if (t < 2.79) {
    // 11.16 - 12.99: Push into coral bloom on the left
    const u = easeInOutCubic((t - 0.96) / 1.83);
    beat = "coral-push";
    x = lerp(266, 118, smoothstep(0, 0.55, u));
    y = lerp(356, 342, u);
    width = lerp(304, 348, u);
    tilt = lerp(-2.0, 3.2, u);
    orbitAngle = lerp(0.88, 1.52, u);
    radius = lerp(4.05, 3.15, smoothstep(0.15, 0.85, u));
    camY = lerp(0.24, 0.36, u);
    targetX = lerp(0.04, -0.22, smoothstep(0.2, 0.8, u));
    targetY = lerp(0.04, 0.22, smoothstep(0.2, 0.8, u));
    fov = lerp(34, 30, u);
    roll = lerp(-0.02, 0.045, u);
  } else if (t < 5.10) {
    // 12.99 - 15.30: Pass side, reveal rear badges and cable on the right
    const u = easeInOutCubic((t - 2.79) / 2.31);
    beat = "rear-cable";
    x = lerp(118, 266, smoothstep(0, 0.65, u));
    y = lerp(342, 354, u);
    width = lerp(348, 308, u);
    tilt = lerp(3.2, -2.2, u);
    orbitAngle = lerp(1.52, 3.72, u); // Sweeps past 180° (Math.PI) to show detailed back & cable
    radius = lerp(3.15, 4.08, smoothstep(0, 0.6, u));
    camY = lerp(0.36, -0.06, u);
    targetX = lerp(-0.22, 0.02, smoothstep(0, 0.6, u));
    targetY = lerp(0.22, -0.06, u);
    fov = lerp(30, 34.5, u);
    roll = lerp(0.045, -0.03, u);
  } else {
    // 15.30 - 16.90: Swing through opposite side to centred front view
    const u = easeInOutCubic((t - 5.10) / 1.60);
    beat = "front-hold";
    x = lerp(266, 195, u);
    y = lerp(354, 304, u);
    width = lerp(308, 288, u);
    tilt = lerp(-2.2, 0, u);
    orbitAngle = lerp(3.72, Math.PI * 2, u);
    radius = lerp(4.08, 4.25, u);
    camY = lerp(-0.06, 0.14, u);
    targetX = lerp(0.02, 0, u);
    targetY = lerp(-0.06, 0.02, u);
    fov = lerp(34.5, 34, u);
    roll = lerp(-0.03, 0, u);
  }

  const twoPi = Math.PI * 2;
  const wrapped = ((orbitAngle % twoPi) + twoPi) % twoPi;
  const frame = Math.round((wrapped / twoPi) * 100) % 100;

  return {
    x,
    y,
    width,
    tilt,
    turn: orbitAngle,
    cameraPosition: [
      Math.sin(orbitAngle) * radius,
      camY,
      Math.cos(orbitAngle) * radius,
    ],
    target: [targetX, targetY, 0],
    verticalFov: fov,
    aspect,
    roll,
    frame,
    beat,
  };
}
