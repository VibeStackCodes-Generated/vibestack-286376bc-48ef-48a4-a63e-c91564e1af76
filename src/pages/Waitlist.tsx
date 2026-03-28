import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ChevronRight, CheckCircle } from 'lucide-react';

export default function Waitlist() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) setSubmitted(true);
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-5" style={{ background: 'var(--vs-bg)' }}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-[480px] w-full text-center"
      >
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm font-medium mb-8 hover:opacity-70 transition-opacity"
          style={{ color: 'var(--vs-text-muted)' }}
        >
          <ArrowLeft className="w-4 h-4" />
          Back to home
        </Link>

        <div className="flex items-center justify-center gap-2 mb-6">
          <svg width="36" height="36" viewBox="0 0 32 32" fill="none">
            <rect width="32" height="32" rx="8" fill="#f97518"/>
            <path d="M10 8L18 8L13 17H20L11 26L14 18H10L10 8Z" fill="white"/>
          </svg>
          <span className="font-geist text-xl font-medium tracking-tight" style={{ color: 'var(--vs-text)' }}>VibeStack</span>
        </div>

        {!submitted ? (
          <>
            <h1 className="font-geist font-medium text-[32px] md:text-[40px] tracking-[-2px] leading-[1.1em] mb-4" style={{ color: 'var(--vs-text)' }}>
              Join the Waitlist
            </h1>
            <p className="text-base font-medium leading-[1.7em] mb-8" style={{ color: 'var(--vs-text-muted)' }}>
              Be among the first to experience the future of product building. We'll notify you when it's your turn.
            </p>

            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                required
                className="flex-1 px-5 py-3.5 rounded-full border text-base font-medium outline-none focus:ring-2 focus:ring-[var(--vs-orange)] focus:ring-opacity-30 transition-all"
                style={{ borderColor: 'rgba(30,13,1,0.12)', background: 'white', color: 'var(--vs-text)' }}
              />
              <button
                type="submit"
                className="cta-orange text-white rounded-full px-7 py-3.5 font-semibold text-base inline-flex items-center justify-center gap-2 hover:brightness-110 transition-all"
              >
                Join
                <ChevronRight className="w-4 h-4" />
              </button>
            </form>
          </>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4 }}
          >
            <CheckCircle className="w-16 h-16 mx-auto mb-4" style={{ color: 'var(--vs-orange)' }} />
            <h1 className="font-geist font-medium text-[32px] tracking-[-2px] leading-[1.1em] mb-4" style={{ color: 'var(--vs-text)' }}>
              You're on the list!
            </h1>
            <p className="text-base font-medium leading-[1.7em] mb-8" style={{ color: 'var(--vs-text-muted)' }}>
              Thanks for joining! We'll send you an invite to <strong style={{ color: 'var(--vs-text)' }}>{email}</strong> when it's your turn.
            </p>
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-base font-semibold hover:opacity-70 transition-opacity"
              style={{ color: 'var(--vs-orange)' }}
            >
              <ArrowLeft className="w-4 h-4" />
              Back to home
            </Link>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}
