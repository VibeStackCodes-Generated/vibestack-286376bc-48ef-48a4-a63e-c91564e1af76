import { ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

interface CTAButtonProps {
  text: string;
  to?: string;
  variant?: 'orange' | 'white' | 'outline';
  className?: string;
}

export default function CTAButton({ text, to = '/waitlist', variant = 'orange', className = '' }: CTAButtonProps) {
  const base = 'group inline-flex items-center gap-2 rounded-full px-7 py-3.5 font-semibold text-base transition-all duration-300 overflow-hidden relative';

  const variants = {
    orange: 'cta-orange text-white hover:brightness-110',
    white: 'bg-white text-[var(--vs-text)] hover:shadow-lg border border-[rgba(30,13,1,0.08)]',
    outline: 'border border-[rgba(249,117,24,0.3)] text-[var(--vs-orange)] hover:bg-[rgba(249,117,24,0.05)]',
  };

  return (
    <Link to={to} className={`${base} ${variants[variant]} ${className}`}>
      <span className="relative">{text}</span>
      <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
    </Link>
  );
}
