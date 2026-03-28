import { motion } from 'framer-motion';
import { useScrollReveal } from '../hooks/useScrollReveal';
import SectionPill from './SectionPill';
import { Flame, Check } from 'lucide-react';
import { Link } from 'react-router-dom';

const plans = [
  {
    name: 'Starter',
    price: '$0',
    period: '/month',
    description: 'Discover what VibeStack can do for you to make your idea a reality',
    cta: 'outline' as const,
    highlight: false,
    features: [
      '5 daily credits (up to 30/month)',
      'Public projects',
      'Unlimited collaborators',
      '5 vibestack.site domains',
      'Cloud',
      'Priority support',
    ],
  },
  {
    name: 'Pro',
    price: '$25',
    period: '/month',
    description: 'Designed for fast-moving teams building together in real time.',
    cta: 'outline' as const,
    highlight: false,
    features: [
      '100 monthly credits',
      'Access to all AI agents',
      'Unlimited vibestack.site domains',
      'Custom domains',
      'Remove the VibeStack badge',
      'On-demand credit top-ups',
    ],
  },
  {
    name: 'Business',
    price: '$50',
    period: '/month',
    description: 'Advanced controls and power features for growing departments',
    cta: 'orange' as const,
    highlight: true,
    badge: 'Save 20%',
    features: [
      'Everything in Pro',
      'Internal publish',
      'SSO',
      'Design templates',
      'User roles & permissions',
      'Security center',
    ],
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    period: '',
    description: 'Built for large orgs needing flexibility, scale, and governance.',
    cta: 'outline' as const,
    highlight: false,
    features: [
      'All features in Business',
      'Dedicated AI Strategist',
      'Onboarding services',
      'Design systems',
      'SCIM',
      'Support for custom connectors',
    ],
  },
];

function PricingCard({ plan, index, isVisible }: { plan: typeof plans[0]; index: number; isVisible: boolean }) {
  const cardContent = (
    <div className="h-full rounded-[16px] overflow-hidden" style={{ background: 'var(--vs-near-white)' }}>
      {/* Title area */}
      <div className="p-5 rounded-xl m-3" style={{ background: 'var(--vs-bg)' }}>
        <div className="flex items-center justify-between mb-3">
          <span className="text-lg font-medium" style={{ color: 'var(--vs-text)' }}>{plan.name}</span>
          {plan.badge && (
            <span className="px-3 py-1 rounded-full bg-white text-xs font-semibold" style={{ color: 'var(--vs-orange)' }}>
              {plan.badge}
            </span>
          )}
        </div>
        <div className="flex items-baseline gap-1 mb-2">
          <span className="font-geist text-[44px] font-normal tracking-[-0.03em] leading-[1.1em]" style={{ color: 'var(--vs-text)' }}>
            {plan.price}
          </span>
          {plan.period && (
            <span className="text-sm font-medium" style={{ color: 'var(--vs-text-muted)' }}>{plan.period}</span>
          )}
        </div>
        <p className="text-sm font-medium leading-[1.5em]" style={{ color: 'var(--vs-text-muted)' }}>
          {plan.description}
        </p>
      </div>

      {/* CTA */}
      <div className="px-5 mb-4">
        {plan.cta === 'orange' ? (
          <Link
            to="/waitlist"
            className="w-full flex items-center justify-center gap-2 rounded-full py-3 font-semibold text-sm text-white cta-orange transition-all hover:brightness-110"
          >
            Get Started Now
          </Link>
        ) : (
          <Link
            to="/waitlist"
            className="w-full flex items-center justify-center gap-2 rounded-full py-3 font-semibold text-sm border transition-all hover:bg-[rgba(249,117,24,0.05)]"
            style={{ color: 'var(--vs-orange)', borderColor: 'rgba(249,117,24,0.3)' }}
          >
            Get Started Now
          </Link>
        )}
      </div>

      {/* Features */}
      <div className="px-5 pb-5">
        {plan.features.map((feature, i) => (
          <div key={i}>
            {i > 0 && <div className="h-px" style={{ background: 'rgba(30,13,1,0.08)' }} />}
            <div className="flex items-center gap-3 py-3">
              <Check className="w-4 h-4 flex-shrink-0" style={{ color: 'var(--vs-orange)' }} />
              <span className="text-sm font-medium" style={{ color: 'var(--vs-text)' }}>{feature}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      animate={isVisible ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: 0.1 * index, type: 'spring', stiffness: 400, damping: 80 }}
      className="relative"
    >
      {plan.highlight ? (
        <div className="pricing-highlight h-full">
          {cardContent}
        </div>
      ) : (
        <div className="h-full rounded-[16px] border" style={{ borderColor: 'rgba(30,13,1,0.12)' }}>
          {cardContent}
        </div>
      )}
    </motion.div>
  );
}

export default function PricingSection() {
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
            <SectionPill label="Pricing" icon={<Flame className="w-4 h-4" />} />
          </div>
          <h2 className="font-geist font-medium text-[32px] md:text-[40px] lg:text-[44px] tracking-[-0.03em] leading-[1.1em] mb-4" style={{ color: 'var(--vs-text)' }}>
            Pick a plan. build smarter
          </h2>
          <p className="text-base md:text-lg font-medium leading-[1.7em] max-w-[620px] mx-auto" style={{ color: 'var(--vs-text-muted)' }}>
            Choose a plan that scales with your vision. Built for solo founders, fast growing teams and modern SaaS agencies.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          {plans.map((plan, i) => (
            <PricingCard key={i} plan={plan} index={i} isVisible={isVisible} />
          ))}
        </div>
      </motion.div>
    </section>
  );
}
