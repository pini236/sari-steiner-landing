import { FadeIn } from '@/components/motion';

interface SectionHeaderProps {
  label: string;
  title: string;
  light?: boolean;
  className?: string;
}

export function SectionHeader({ label, title, light = true, className }: SectionHeaderProps) {
  const textColor = light ? 'text-dark-secondary' : 'text-light-primary';
  const labelColor = light ? 'text-accent-gold-muted' : 'text-accent-gold';

  return (
    <FadeIn className={`text-center ${className}`}>
      <p className={`text-[10px] tracking-[0.3em] ${labelColor} mb-3.5`}>
        {label.toUpperCase()}
      </p>
      <h2 className={`font-serif text-3xl md:text-4xl ${textColor}`}>
        {title}
      </h2>
      <div className="w-15 h-px bg-accent-gold mx-auto mt-5" />
    </FadeIn>
  );
}
