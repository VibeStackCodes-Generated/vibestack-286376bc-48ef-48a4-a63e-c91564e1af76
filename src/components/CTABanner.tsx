import { motion } from 'framer-motion';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

export default function CTABanner() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section className="relative py-8 md:py-12 px-5 md:px-[30px]">
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 60 }}
        animate={isVisible ? { opacity: 1, y: 0 } : {}}
        transition={{ type: 'spring', stiffness: 400, damping: 80 }}
        className="max-w-[1136px] mx-auto"
      >
        <div
          className="relative rounded-[24px] md:rounded-[32px] overflow-hidden px-6 md:px-[30px] py-16 md:py-[95px] text-center"
          style={{
            background: 'linear-gradient(135deg, #1e0d01 0%, #3d1f08 30%, #1e0d01 60%, #2a1505 100%)',
          }}
        >
          {/* Subtle gradient overlay */}
          <div
            className="absolute inset-0 opacity-30"
            style={{
              background: 'radial-gradient(ellipse at 50% 0%, rgba(249,117,24,0.3) 0%, transparent 60%)',
            }}
          />

          <div className="relative z-10">
            <h2 className="font-geist font-medium text-[28px] md:text-[36px] lg:text-[44px] tracking-[-0.03em] leading-[1.1em] text-white mb-4">
              Are you ready to build what matters?
            </h2>
            <p className="text-base md:text-lg font-medium text-white/60 mb-8">
              Your journey starts today
            </p>
            <Link
              to="/waitlist"
              className="group inline-flex items-center gap-2 bg-white rounded-full px-7 py-3.5 font-semibold text-base hover:shadow-lg transition-all duration-300"
              style={{ color: 'var(--vs-text)' }}
            >
              Build My Site
              <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>
      </motion.div>
    </section>
  );
}