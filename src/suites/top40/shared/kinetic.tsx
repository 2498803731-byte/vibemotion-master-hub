import React from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { clamp01, easeInOutCubic, easeOutCubic, lerp } from './math';

/**
 * Beat clock for rhythmic 120-132 BPM choreography at 30fps.
 * Provides crisp downbeat kick, elastic groove bounce, and swing wave.
 */
export function useBeatClock(bpm = 126) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const framesPerBeat = (fps * 60) / bpm;
  const beatFloat = frame / framesPerBeat;
  const beatIndex = Math.floor(beatFloat);
  const beatProgress = beatFloat - beatIndex;
  // Silky C-infinity smooth rhythmic breath (eliminates harsh heartbeat snap while keeping gentle micro-groove)
  const kick = (0.5 - 0.5 * Math.cos(beatFloat * Math.PI)) * 0.18;
  // Secondary upbeat wave
  const bounce = Math.sin(beatProgress * Math.PI);
  // Continuous smooth sway synced to 2-beat groove
  const groove = Math.sin((beatFloat * Math.PI) / 2);
  const barIndex = Math.floor(beatIndex / 4);
  return { frame, fps, framesPerBeat, beatFloat, beatIndex, beatProgress, kick, bounce, groove, barIndex };
}

export interface DisneyMotionState {
  progress: number;
  tx: number;
  ty: number;
  scaleX: number;
  scaleY: number;
  rotate: number;
  skewX: number;
  opacity: number;
  shakeX: number;
  shakeY: number;
  impact: number;
}

/**
 * True Disney 12 Principles multi-phase impulse evaluator:
 *  Phase 0 (before start - anticipation): Rest
 *  Phase 1 (start - antic .. start): Anticipation crouch / pullback
 *  Phase 2 (start .. start + launch): Explosive acceleration with velocity stretch & skew
 *  Phase 3 (start + launch .. start + launch + squash): Contact squash + camera impact shake
 *  Phase 4 (after contact): Underdamped follow-through oscillation & settle
 */
export function disneyImpulse(
  frame: number,
  startFrame: number,
  opts?: {
    fromX?: number;
    fromY?: number;
    fromRot?: number;
    anticipationFrames?: number;
    launchFrames?: number;
    squashIntensity?: number;
  }
): DisneyMotionState {
  const fromX = opts?.fromX ?? 0;
  const fromY = opts?.fromY ?? 140;
  const fromRot = opts?.fromRot ?? -8;
  const anticF = opts?.anticipationFrames ?? 6;
  const launchF = opts?.launchFrames ?? 10;
  const sq = opts?.squashIntensity ?? 0.24;

  const rel = frame - startFrame;

  if (rel < -anticF) {
    return {
      progress: 0,
      tx: fromX,
      ty: fromY,
      scaleX: 0.72,
      scaleY: 0.72,
      rotate: fromRot,
      skewX: 0,
      opacity: 0,
      shakeX: 0,
      shakeY: 0,
      impact: 0,
    };
  }

  // Phase 1: Anticipation pullback before launch
  if (rel < 0) {
    const p = (rel + anticF) / anticF; // 0 -> 1
    const pull = Math.sin(p * Math.PI);
    return {
      progress: 0,
      tx: fromX + Math.sign(fromX || 1) * pull * 18,
      ty: fromY + Math.sign(fromY || 1) * pull * 22,
      scaleX: 0.75 + pull * 0.14,
      scaleY: 0.75 - pull * 0.12,
      rotate: fromRot * (1 + pull * 0.25),
      skewX: 0,
      opacity: clamp01(p * 1.4),
      shakeX: 0,
      shakeY: 0,
      impact: 0,
    };
  }

  // Phase 2: High-velocity launch along curved arc with stretch & velocity smear skew
  if (rel < launchF) {
    const p = rel / launchF;
    const move = easeOutCubic(p);
    const vel = Math.sin(p * Math.PI); // peaks mid-flight
    const arcOffset = Math.sin(p * Math.PI) * -28;
    return {
      progress: move,
      tx: lerp(fromX, 0, move) + (fromY !== 0 ? arcOffset * 0.4 : 0),
      ty: lerp(fromY, 0, move) + (fromX !== 0 ? arcOffset : 0),
      scaleX: 1 - vel * sq * 0.75,
      scaleY: 1 + vel * sq * 1.15,
      rotate: lerp(fromRot, -fromRot * 0.35, move),
      skewX: -Math.sign(fromX || fromRot || 1) * vel * 9,
      opacity: 1,
      shakeX: 0,
      shakeY: 0,
      impact: 0,
    };
  }

  // Phase 3 & 4: Contact Squash + Underdamped Follow-Through & Micro-Shake
  const post = rel - launchF;
  const damp = Math.exp(-post * 0.17);
  const osc = Math.cos(post * 0.68);
  const squashWave = damp * osc * sq;
  const impact = post < 8 ? Math.pow(1 - post / 8, 2) : 0;
  const shakeX = impact * Math.sin(post * 3.7) * 7;
  const shakeY = impact * Math.cos(post * 4.3) * 5;

  return {
    progress: 1,
    tx: -Math.sign(fromX || 0) * damp * Math.sin(post * 0.55) * 14,
    ty: -Math.sign(fromY || 0) * damp * Math.sin(post * 0.55) * 14,
    scaleX: 1 + squashWave,
    scaleY: 1 - squashWave * 0.9,
    rotate: damp * Math.sin(post * 0.62) * (fromRot * 0.45),
    skewX: damp * Math.sin(post * 0.62) * 3.5,
    opacity: 1,
    shakeX,
    shakeY,
    impact,
  };
}

/**
 * Rapid Whip-Pan transition state around a cut frame.
 * Returns displacement (px) and directional motion-blur/stretch factor.
 */
export function whipPanState(
  frame: number,
  cutFrame: number,
  spanPx: number,
  duration = 12
): { offset: number; blurPx: number; stretch: number; active: boolean } {
  const half = duration / 2;
  const rel = frame - cutFrame;
  if (Math.abs(rel) > half) {
    return { offset: rel < 0 ? 0 : -spanPx, blurPx: 0, stretch: 1, active: false };
  }
  const t = (rel + half) / duration; // 0 -> 1
  const eased = easeInOutCubic(t);
  const speed = Math.sin(t * Math.PI); // 0 -> 1 -> 0
  return {
    offset: -eased * spanPx,
    blurPx: speed * 14,
    stretch: 1 + speed * 0.24,
    active: true,
  };
}

/**
 * Kinetic Camera Wrapper: adds living 126 BPM breathing zoom, subtle orbital sway,
 * and optional impact micro-shake so no frame ever feels like a dead PPT slide.
 */
export const KineticCamera: React.FC<{
  bpm?: number;
  punchAmount?: number;
  swayDeg?: number;
  shakeX?: number;
  shakeY?: number;
  baseScale?: number;
  children: React.ReactNode;
}> = ({
  bpm = 126,
  swayDeg = 0.7,
  shakeX = 0,
  shakeY = 0,
  baseScale = 1.008,
  children,
}) => {
  const { frame } = useBeatClock(bpm);
  // Subtle cinematic handheld breathing drift (zero heartbeat thump)
  const scale = baseScale + Math.sin(frame * 0.032) * 0.004;
  const rot = Math.sin(frame * 0.022) * Math.min(0.28, swayDeg * 0.25);
  const driftX = Math.cos(frame * 0.025) * 2.2;
  const driftY = Math.sin(frame * 0.033) * 1.8;

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        transform: `translate3d(${driftX + shakeX * 0.65}px, ${driftY + shakeY * 0.65}px, 0) scale(${scale}) rotate(${rot}deg)`,
        transformOrigin: 'center center',
        willChange: 'transform',
      }}
    >
      {children}
    </div>
  );
};
