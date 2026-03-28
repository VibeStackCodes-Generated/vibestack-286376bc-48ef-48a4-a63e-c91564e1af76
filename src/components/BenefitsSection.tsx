import { motion } from 'framer-motion';
import { useScrollReveal } from '../hooks/useScrollReveal';
import SectionPill from './SectionPill';
import { Smile, Users, Code, ShieldCheck, Rocket, Brain } from 'lucide-react';

const benefits = [
  {
    icon: <Users className="w-7 h-7" strokeWidth={1.5} />,
    title: 'AI Agent Teams',
    description: 'Specialized agents collaborate on user research, market analysis, and validation simultaneously, turning ideas into validated concepts in hours.',
  },
  {
    icon: <Code className="w-7 h-7" strokeWidth={1.5} />,
    title: 'Architecture & Code Generation',
    description: 'Architecture agents design while code agents build in parallel, with version control maintaining full traceability to deployment-ready code.',
  },
  {
    icon: <ShieldCheck className="w-7 h-7" strokeWidth={1.5} />,
    title: 'Autonomous Quality Assurance',
    description: 'Testing agents collaborate with quality and governance agents to run comprehensive tests and enforce standards automatically.',
  },
  {
    icon: <Rocket className="w-7 h-7" strokeWidth={1.5} />,
    title: 'Built-In Product Commercialisation',
    description: 'Marketing, sales, pricing, and launch agents work together to create positioning, demos, revenue models, and launch assets.',
  },
  {
    icon: <Brain className="w-7 h-7" strokeWidth={1.5} />,
    title: 'Enterprise Product Intelligence',
    description: 'Context agents capture decisions while integration, security, and compliance agents maintain connections, controls, and audit trails.',
  },
];

export default function BenefitsSection() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section className="relative py-16 md:py-[84px] px-5 md:px-[30px]">
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 60 }}
        animate={isVisible ? { opacity: 1, y: 0 } : {}}
        transition={{ type: 'spring', stiffness: 400, damping: 80 }}
        className="max-w-[1136px] mx-auto"
      >
        <div className="text-center mb-12">
          <div className="flex justify-center mb-6">
            <SectionPill label="Benefits" icon={<Smile className="w-4 h-4" />} />
          </div>
          <h2 className="font-geist font-normal text-[32px] md:text-[40px] lg:text-[48px] tracking-[-3.5px] leading-[1.04em] mb-4" style={{ color: 'var(--vs-text)' }}>
            Build smarter sites, faster
          </h2>
          <p className="text-base md:text-lg font-medium leading-[1.7em] max-w-[580px] mx-auto" style={{ color: 'var(--vs-text-muted)' }}>
            Pre-optimized templates and AI tools that help founders launch bold, client winning sites without the usual grind.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {benefits.map((benefit, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 60 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1 * i, type: 'spring', stiffness: 400, damping: 80 }}
              className={`p-[30px] rounded-[20px] border border-white hover:shadow-lg transition-shadow duration-300 ${
                i >= 3 ? 'lg:col-span-1' : ''
              }`}
              style={{ background: 'var(--vs-bg)' }}
            >
              <div
                className="w-14 h-14 rounded-xl flex items-center justify-center mb-5 border"
                style={{
                  background: 'linear-gradient(134deg, #f5f5f5 0%, #ffffff 100%)',
                  borderColor: 'rgba(30,13,1,0.12)',
                  color: 'var(--vs-text)',
                }}
              >
                {benefit.icon}
              </div>
              <h4 className="text-xl font-medium mb-2 leading-[1em]" style={{ color: 'var(--vs-text)' }}>
                {benefit.title}
              </h4>
              <p className="text-base font-medium leading-[1.5em]" style={{ color: 'var(--vs-text-muted)' }}>
                {benefit.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Center the last 2 cards on large screens */}
        <style>{`
          @media (min-width: 1024px) {
            .grid > :nth-child(4) { grid-column: 1; }
            .grid > :nth-child(5) { grid-column: 3; }
          }
        `}</style>
      </motion.div>
    </section>
  );
}