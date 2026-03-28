import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { useCountUp } from '../hooks/useCountUp';
import SectionPill from './SectionPill';
import { Smile } from 'lucide-react';

const aboutText = "We're not just another Vibecode tool. We're a full-stack AI-native platform that takes you from idea to product. Our AI agents handle everything — architecture, code, design, testing, deployment, and commercialisation — so you can focus on what matters: building something people love.";

const floatingTags = [
  { label: 'Startup Studios', bg: 'linear-gradient(135deg, #a5ff00 0%, #7acc00 100%)', top: '5%', right: '-5%', rotate: -8 },
  { label: 'Lead Gen Tools', bg: 'linear-gradient(135deg, #f97518 0%, #e65f00 100%)', top: '20%', right: '-10%', rotate: 12 },
  { label: 'AI - Startups', bg: 'linear-gradient(135deg, #00d4aa 0%, #00a88a 100%)', top: '38%', right: '-3%', rotate: -5 },
  { label: 'No-Code Tools', bg: 'linear-gradient(135deg, #4a90d9 0%, #2d6cb5 100%)', top: '55%', right: '-8%', rotate: 15 },
  { label: 'B2B Platforms', bg: 'linear-gradient(135deg, #eba100 0%, #cc8a00 100%)', top: '72%', right: '-2%', rotate: -10 },
  { label: 'Faster workflow', bg: 'linear-gradient(135deg, #9b59b6 0%, #7d3c98 100%)', top: '88%', right: '-6%', rotate: 6 },
];

function ScrollRevealText({ text }: { text: string }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      const start = windowHeight * 0.8;
      const end = windowHeight * 0.2;
      const p = Math.max(0, Math.min(1, (start - rect.top) / (start - end)));
      setProgress(p);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const words = text.split(' ');

  return (
    <div ref={containerRef} className="font-geist text-xl md:text-[28px] lg:text-[32px] leading-[1.4em] tracking-[-1px] max-w-[800px]">
      {words.map((word, i) => {
        const wordProgress = Math.max(0, Math.min(1, (progress * words.length - i) / 1.5));
        const color = wordProgress > 0.5 ? 'var(--vs-text)' : '#888888';
        return (
          <span key={i} className="inline-block mr-[0.3em] transition-colors duration-200" style={{ color }}>
            {word}
          </span>
        );
      })}
    </div>
  );
}

function StatCounter({ target, suffix, label }: { target: number; suffix: string; label: string }) {
  const { ref, isVisible } = useScrollReveal(0.3);
  const count = useCountUp(target, isVisible);

  return (
    <div ref={ref} className="text-center">
      <div className="font-geist text-[36px] md:text-[48px] font-normal tracking-[-2px] leading-[1.04em]" style={{ color: 'var(--vs-text)' }}>
        {count}{suffix}
      </div>
      <div className="text-sm md:text-base font-medium mt-2" style={{ color: 'var(--vs-text-muted)' }}>
        {label}
      </div>
    </div>
  );
}

export default function AboutSection() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section className="relative py-16 md:py-[84px] px-5 md:px-[30px]">
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 60 }}
        animate={isVisible ? { opacity: 1, y: 0 } : {}}
        transition={{ type: 'spring', stiffness: 400, damping: 80 }}
        className="max-w-[1136px] mx-auto relative"
      >
        <div className="mb-8">
          <SectionPill label="About Company" icon={<Smile className="w-4 h-4" />} />
        </div>

        <div className="relative">
          <div className="max-w-[800px]">
            <ScrollRevealText text={aboutText} />
          </div>

          {/* Floating tags - hidden on mobile/tablet */}
          <div className="hidden xl:block absolute top-0 right-0 w-[200px] h-full">
            {floatingTags.map((tag, i) => (
              <div
                key={i}
                className="absolute px-4 py-2 rounded-full text-white text-xs font-medium whitespace-nowrap shadow-lg"
                style={{
                  background: tag.bg,
                  top: tag.top,
                  right: tag.right,
                  transform: `rotate(${tag.rotate}deg)`,
                  boxShadow: 'inset 0 1px 2px rgba(255,255,255,0.3), 0 4px 12px rgba(0,0,0,0.1)',
                }}
              >
                {tag.label}
              </div>
            ))}
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 mt-16 max-w-[700px]">
          <StatCounter target={20} suffix="+" label="AI Agents" />
          <StatCounter target={500} suffix="+" label="Days saved per project" />
          <StatCounter target={200} suffix="+" label="Integrations" />
        </div>
      </motion.div>
    </section>
  );
}