import { motion } from 'framer-motion';
import CTAButton from './CTAButton';

const wordAnimation = {
  hidden: { opacity: 0, y: 10, filter: 'blur(10px)' },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { delay: 0.3 + i * 0.05, type: 'spring', stiffness: 400, damping: 80 },
  }),
};

export default function HeroSection() {
  const heroWords = [
    'VibeStack:', 'From', 'idea', 'to', 'product', 'at',
    'Lightning', 'Speed', 'with', 'Contextual', 'Intelligence',
    'at', 'Enterprise', 'Scale.',
  ];

  return (
    <section className="relative pt-[200px] pb-20 px-5 md:px-[30px]">
      <div className="max-w-[800px] mx-auto text-center relative z-10">
        {/* Version Badge */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, type: 'spring', stiffness: 300, damping: 20 }}
          className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full border mb-8"
          style={{ borderColor: 'rgba(30,13,1,0.08)', background: 'white' }}
        >
          <span className="w-2 h-2 rounded-full bg-[var(--vs-orange)] pulse-dot" />
          <span className="text-sm font-medium" style={{ color: 'var(--vs-orange)' }}>New</span>
          <span className="text-sm font-medium" style={{ color: 'var(--vs-text-muted)' }}>Version 1.0</span>
        </motion.div>

        {/* H1 Title — word-by-word blur animation */}
        <h1 className="font-geist font-medium text-[38px] md:text-[48px] lg:text-[60px] leading-[1em] tracking-[-3.5px] mb-5" style={{ color: 'var(--vs-text)' }}>
          {heroWords.map((word, i) => (
            <motion.span
              key={i}
              custom={i}
              initial="hidden"
              animate="visible"
              variants={wordAnimation}
              className="inline-block mr-[0.25em]"
            >
              {word}
            </motion.span>
          ))}
        </h1>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.75, duration: 0.6 }}
          className="text-base md:text-lg font-medium leading-[1.7em] mb-8 max-w-[520px] mx-auto"
          style={{ color: 'var(--vs-text-muted)' }}
        >
          Built for SaaS founders, solo creators, small and mid-sized enterprises (SMEs), and large corporations.
        </motion.p>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.6 }}
        >
          <CTAButton text="Join Waitlist" />
        </motion.div>

        {/* Video/Demo Container */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, type: 'spring', stiffness: 400, damping: 80 }}
          className="mt-12 max-w-[800px] mx-auto rounded-[20px] overflow-hidden frosted-glass p-2.5"
          style={{ border: '1px solid rgba(30,13,1,0.08)' }}
        >
          <video
            autoPlay
            muted
            loop
            playsInline
            className="w-full rounded-xl"
            src="https://framerusercontent.com/assets/WbM47c2hMtReVp23FY0g2sxjVP4.mp4"
          />
        </motion.div>
      </div>
    </section>
  );
}
