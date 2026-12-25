import React from 'react';
import { z } from 'zod';

export const effectPropsSchema = z.object({
  title: z.string(),
  subtitle: z.string(),
  accent: z.string(),
  showSafeZone: z.boolean().optional(),
  speed: z.number().optional(),
});

export type EffectProps = z.infer<typeof effectPropsSchema>;

export type Orientation = 'landscape' | 'portrait';

export interface EffectMeta {
  id: string;
  code: string;
  name: string;
  enName: string;
  orientation: Orientation;
  width: number;
  height: number;
  durationInFrames: number;
  fps: number;
  repo: string;
  repoUrl: string;
  stars: number;
  category: string;
  summary: string;
  tags: string[];
  defaultProps: EffectProps;
  component: React.FC<EffectProps>;
}
