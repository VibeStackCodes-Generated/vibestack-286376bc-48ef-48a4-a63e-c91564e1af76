import { motion } from 'framer-motion';
import { useScrollReveal } from '../hooks/useScrollReveal';
import SectionPill from './SectionPill';
import { Zap } from 'lucide-react';

const features = [
  {
    title: 'AI-Assisted Page Builder',
    description: 'Drag, drop, and let AI optimize your layouts in real-time for maximum conversion.',
    gradient: 'linear-gradient(135deg, #f97518 0%, #e65f00 40%, #1e0d01 100%)',
    large: true,
  },
  {
    title: 'Pre-Built Portfolio Layouts',
    description: 'Start with beautiful, conversion-optimized templates designed for every industry.',
    gradient: 'linear-gradient(135deg, #4a90d9 0%, #2d6cb5 40%, #1e0d01 100%)',
    large: false,
  },
  {
    title: 'Clean, Modular Design System',
    description: 'A consistent component library that scales with your brand and product needs.',
    gradient: 'linear-gradient(135deg, #00d4aa 0%, #00a88a 40%, #1e0d01 100%)',
    large: false,
  },
  {
    title: 'Real-time Contextual Product Intelligence',
    description: 'Get actionable insights about user behavior and product performance as it happens.',
    gradient: 'linear-gradient(135deg, #9b59b6 0%, #7d3c98 40%, #1e0d01 100%)',
    large: false,
  },
  {
    title: 'Ship with Confidence',
    description: 'Automated testing, staging environments, and one-click deployments to production.',
    gradient: 'linear-gradient(135deg, #eba100 0%, #cc8a00 40%, #1e0d01 100%)',
    large: false,
  },
];

export default function FeaturesSection() {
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
            <SectionPill label="Features" icon={<Zap className="w-4 h-4" />} />
          </div>
          <h2 className="font-geist font-normal text-[32px] md:text-[40px] lg:text-[48px] tracking-[-3.5px] leading-[1.04em] mb-4" style={{ color: 'var(--vs-text)' }}>
            Smarter tools for faster launches
          </h2>
          <p className="text-base md:text-lg font-medium leading-[1.7em] max-w-[600px] mx-auto" style={{ color: 'var(--vs-text-muted)' }}>
            Every feature is designed to reduce friction and help you ship products that users love.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Large card */}
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1, type: 'spring', stiffness: 400, damping: 80 }}
            className="lg:col-span-2 rounded-[20px] border border-white overflow-hidden hover:shadow-lg transition-shadow duration-300"
            style={{ background: 'var(--vs-near-white)' }}
          >
            <div className="relative h-[200px] md:h-[260px] overflow-hidden">
              <div className="absolute inset-0" style={{ background: features[0].gradient }} />
              <div className="absolute bottom-0 left-0 right-0 h-24" style={{ background: 'linear-gradient(1deg, #fafafa 0%, rgba(255,255,255,0) 100%)' }} />
            </div>
            <div className="p-6">
              <h4 className="text-xl font-medium mb-2" style={{ color: 'var(--vs-text)' }}>{features[0].title}</h4>
              <p className="text-base font-medium" style={{ color: 'var(--vs-text-muted)' }}>{features[0].description}</p>
            </div>
          </motion.div>

          {/* Small card */}
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2, type: 'spring', stiffness: 400, damping: 80 }}
            className="rounded-[20px] border border-white overflow-hidden hover:shadow-lg transition-shadow duration-300"
            style={{ background: 'var(--vs-near-white)' }}
          >
            <div className="relative h-[200px] overflow-hidden">
              <div className="absolute inset-0" style={{ background: features[1].gradient }} />
              <div className="absolute bottom-0 left-0 right-0 h-24" style={{ background: 'linear-gradient(1deg, #fafafa 0%, rgba(255,255,255,0) 100%)' }} />
            </div>
            <div className="p-6">
              <h4 className="text-xl font-medium mb-2" style={{ color: 'var(--vs-text)' }}>{features[1].title}</h4>
              <p className="text-base font-medium" style={{ color: 'var(--vs-text-muted)' }}>{features[1].description}</p>
            </div>
          </motion.div>

          {/* Row 2: 3 equal cards */}
          {features.slice(2).map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 60 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3 + i * 0.1, type: 'spring', stiffness: 400, damping: 80 }}
              className="rounded-[20px] border border-white overflow-hidden hover:shadow-lg transition-shadow duration-300"
              style={{ background: 'var(--vs-near-white)' }}
            >
              <div className="relative h-[160px] overflow-hidden">
                <div className="absolute inset-0" style={{ background: feature.gradient }} />
                <div className="absolute bottom-0 left-0 right-0 h-24" style={{ background: 'linear-gradient(1deg, #fafafa 0%, rgba(255,255,255,0) 100%)' }} />
              </div>
              <div className="p-6">
                <h4 className="text-xl font-medium mb-2" style={{ color: 'var(--vs-text)' }}>{feature.title}</h4>
                <p className="text-base font-medium" style={{ color: 'var(--vs-text-muted)' }}>{feature.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}