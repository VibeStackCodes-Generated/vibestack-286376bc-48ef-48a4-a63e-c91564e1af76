import { ReactNode } from 'react';

interface SectionPillProps {
  label: string;
  icon: ReactNode;
}

export default function SectionPill({ label, icon }: SectionPillProps) {
  return (
    <div className="section-pill">
      <span style={{ color: 'var(--vs-orange)' }}>{icon}</span>
      <span>{label}</span>
    </div>
  );
}
