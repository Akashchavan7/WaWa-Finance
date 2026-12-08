import {
  Bike,
  Building2,
  Eye,
  FileCheck2,
  GraduationCap,
  HeartPulse,
  Home,
  Landmark,
  Scale,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Users,
  Wallet,
  Zap,
  type LucideProps,
} from 'lucide-react';
import type { IconName } from '@/content/site';

const icons = {
  landmark: Landmark,
  users: Users,
  building: Building2,
  wallet: Wallet,
  graduation: GraduationCap,
  'heart-pulse': HeartPulse,
  home: Home,
  bike: Bike,
  zap: Zap,
  smartphone: Smartphone,
  sparkles: Sparkles,
  shield: ShieldCheck,
  scale: Scale,
  'file-check': FileCheck2,
  eye: Eye,
} satisfies Record<IconName, React.ComponentType<LucideProps>>;

export function Icon({ name, ...props }: { name: IconName } & LucideProps) {
  const Cmp = icons[name];
  return <Cmp aria-hidden strokeWidth={1.4} {...props} />;
}
