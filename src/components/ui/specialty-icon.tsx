import {
  Activity,
  Bone,
  Brain,
  Ear,
  HeartPulse,
  ScanLine,
  Sparkles,
  Stethoscope,
  type LucideIcon,
} from 'lucide-react';
import type { SpecialtyIconName } from '@/types';

const iconMap: Record<SpecialtyIconName, LucideIcon> = {
  stethoscope: Stethoscope,
  'heart-pulse': HeartPulse,
  sparkles: Sparkles,
  bone: Bone,
  brain: Brain,
  ear: Ear,
  activity: Activity,
  scan: ScanLine,
};

interface SpecialtyIconProps {
  name: SpecialtyIconName;
  className?: string;
  strokeWidth?: number;
}

export function SpecialtyIcon({ name, className, strokeWidth = 1.8 }: SpecialtyIconProps) {
  const Icon = iconMap[name];
  return <Icon aria-hidden="true" className={className} strokeWidth={strokeWidth} />;
}
