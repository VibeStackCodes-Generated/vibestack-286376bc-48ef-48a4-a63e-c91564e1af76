import { motion } from 'framer-motion';
import { useScrollReveal } from '../hooks/useScrollReveal';
import SectionPill from './SectionPill';
import { LayoutTemplate, Settings, Globe, Triangle } from 'lucide-react';

const steps = [
  {
    icon: <LayoutTemplate className="w-6 h-6" strokeWidth={1.5} />,
    title: 'Pick a template',
    description: 'Guide the agent to understand your specific needs and project requirements.',
  },
  {
    icon: <Settings className="w-6 h-6" strokeWidth={1.5} />,
    title: 'AI Agent Team',
    description: 'See our proprietary agents bring your idea to life with production-ready code.',
  },
  {
    icon: <Globe className="w-6 h-6" strokeWidth={1.5} />,
    title: 'Launch your site',
    description: 'Across all regions for superfast user experience and global reach.',
  },
];

function CurvedConnector() {
  return (
    <svg className="hidden lg:block absolute top-[40px] left-0 right-0 w-full h-[60px]" viewBox="0 0 400 60" fill="none" preserveAspectRatio="none">
      <path
        d="M0 50 Q100 0 200 50"
        stroke="rgba(249,117,24,0.4)"
        strokeWidth="1.5"
        strokeDasharray="4.5"
        fill="none"
      />
    </svg>
  );
}

export default function HowItWorksSection() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section className="relative py-16 md:py-[84px] px-5 md:px-[30px]">
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 60 }}
        animate={isVisible ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="max-w-[1136px] mx-auto"
      >
        <div className="text-center mb-16">
          <div className="flex justify-center mb-6">
            <SectionPill label="How it works" icon={<Triangle className="w-4 h-4" />} />
          </div>
          <h2 className="font-geist font-normal text-[32px] md:text-[40px] lg:text-[48px] tracking-[-3.5px] leading-[1.04em] mb-4" style={{ color: 'var(--vs-text)' }}>
            How it works
          </h2>
          <p className="text-base md:text-lg font-medium leading-[1.7em] max-w-[580px] mx-auto" style={{ color: 'var(--vs-text-muted)' }}>
            A smooth 3-step process to get your SaaS or client site live
          </p>
        </div>

        <div className="relative">
          {/* Connectors between steps */}
          <div className="hidden lg:flex absolute top-[44px] left-[20%] right-[20%] justify-between items-start z-0">
            <svg width="100%" height="40" viewBox="0 0 600 40" fill="none" preserveAspectRatio="none" className="w-full">
              <path d="M50 35 Q175 0 300 35" stroke="rgba(249,117,24,0.4)" strokeWidth="1.5" strokeDasharray="4.5" fill="none" />
              <path d="M300 35 Q425 0 550 35" stroke="rgba(249,117,24,0.4)" strokeWidth="1.5" strokeDasharray="4.5" fill="none" />
            </svg>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-8 relative z-10">
            {steps.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                animate={isVisible ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.2 + i * 0.15, duration: 0.6 }}
                className="text-center"
              >
                {/* Icon circle */}
                <div className="relative w-[88px] h-[88px] mx-auto mb-6">
                  {/* Dashed border circle */}
                  <div
                    className="absolute inset-0 rounded-full"
                    style={{
                      border: '1.5px dashed rgba(249,117,24,0.4)',
                    }}
                  />
                  {/* Inner white circle */}
                  <div className="absolute inset-[8px] rounded-full bg-white flex items-center justify-center shadow-sm" style={{ color: 'var(--vs-text)' }}>
                    {step.icon}
                  </div>
                </div>

                <h4 className="text-xl font-medium mb-3" style={{ color: 'var(--vs-text)' }}>
                  {step.title}
                </h4>
                <p className="text-base font-medium leading-[1.5em] max-w-[280px] mx-auto" style={{ color: 'var(--vs-text-muted)' }}>
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
