import {
  Award,
  BarChart3,
  BookOpen,
  Bot,
  Brain,
  Briefcase,
  Code2,
  Cpu,
  Database,
  FlaskConical,
  Github,
  GraduationCap,
  Layout,
  Linkedin,
  Mail,
  Newspaper,
  Rocket,
  Server,
  Sigma,
  Sparkles,
  Trophy,
  type LucideIcon,
} from 'lucide-react';

/** One place that maps content names to icons, so content files stay plain text. */
const map: Record<string, LucideIcon> = {
  brain: Brain,
  chart: BarChart3,
  sigma: Sigma,
  bot: Bot,
  server: Server,
  layout: Layout,
  database: Database,
  rocket: Rocket,
  code: Code2,
  cpu: Cpu,
  award: Award,
  briefcase: Briefcase,
  graduation: GraduationCap,
  book: BookOpen,
  flask: FlaskConical,
  sparkles: Sparkles,
  trophy: Trophy,
  newspaper: Newspaper,
  GitHub: Github,
  LinkedIn: Linkedin,
  Medium: Newspaper,
  Kaggle: Trophy,
  Email: Mail,
};

export function Icon({ name, size = 20, className }: { name: string; size?: number; className?: string }) {
  const C = map[name] ?? Sparkles;
  return <C size={size} aria-hidden="true" className={className} strokeWidth={1.75} />;
}
