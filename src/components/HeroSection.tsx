import { motion } from 'framer-motion';
import CTAButton from './CTAButton';

const wordAnimation = {
  hidden: { opacity: 0, y: 10, filter: 'blur(10px)' },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { delay: 0.3 + i * 0.08, duration: 0.5, ease: 'easeOut' },
  }),
};

const subtitleWordAnimation = {
  hidden: { opacity: 0, y: 10, filter: 'blur(10px)' },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { delay: 0.6 + i * 0.06, duration: 0.5, ease: 'easeOut' },
  }),
};

export default function HeroSection() {
  const titleWords = ['From', 'idea', 'to', 'product'];
  const subtitleWords = ['Lightning', 'Speed.', 'Contextual', 'Intelligence.', 'Enterprise', 'Scale.'];

  return (
    <section className="relative pt-[200px] pb-20 px-5 md:px-[30px]">
      <div className="max-w-[630px] mx-auto text-center relative z-10">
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

        {/* H1 Title */}
        <h1 className="font-geist font-medium text-[38px] md:text-[48px] lg:text-[60px] leading-[1em] tracking-[-3.5px] mb-5" style={{ color: 'var(--vs-text)' }}>
          {titleWords.map((word, i) => (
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

        {/* Subtitle */}
        <h3 className="font-inter-display text-lg md:text-2xl font-medium italic leading-[1.5em] mb-5" style={{ color: 'var(--vs-text)' }}>
          {subtitleWords.map((word, i) => (
            <motion.span
              key={i}
              custom={i}
              initial="hidden"
              animate="visible"
              variants={subtitleWordAnimation}
              className="inline-block mr-[0.25em]"
            >
              {word}
            </motion.span>
          ))}
        </h3>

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
          className="mt-16 rounded-3xl overflow-hidden frosted-glass border"
          style={{ borderColor: 'rgba(255,255,255,0.3)' }}
        >
          <div
            className="w-full aspect-video rounded-2xl"
            style={{
              background: 'linear-gradient(135deg, #1e0d01 0%, #3d1f08 30%, #1e0d01 60%, #2a1505 100%)',
            }}
          >
            <div className="w-full h-full flex items-center justify-center">
              <div className="text-center">
                <div className="w-16 h-16 rounded-full bg-[rgba(249,117,24,0.2)] flex items-center justify-center mx-auto mb-4">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polygon points="5 3 19 12 5 21 5 3" />
                  </svg>
                </div>
                <p className="text-white/50 text-sm font-medium">Product Demo</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
