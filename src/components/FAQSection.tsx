import { useState } from 'react';
import { motion } from 'framer-motion';
import { useScrollReveal } from '../hooks/useScrollReveal';
import SectionPill from './SectionPill';
import CTAButton from './CTAButton';
import { HelpCircle, ChevronDown } from 'lucide-react';

const faqs = [
  {
    question: 'What can your AI Agents do?',
    answer: 'Our AI agents handle the full product lifecycle — from architecture and code generation to design, testing, deployment, and even commercialisation. They work together like a real development team, with specialized agents for product management, frontend, backend, QA, DevOps, and growth.',
  },
  {
    question: 'Do I need technical knowledge to use your service?',
    answer: 'Not at all. VibeStack is designed for everyone — from non-technical founders to experienced developers. Our AI agents handle the technical complexity while you focus on your vision and business goals.',
  },
  {
    question: 'Can your AI Agents integrate with our existing tools?',
    answer: 'Yes! We support 200+ integrations out of the box, including popular tools like Slack, GitHub, Jira, Figma, Stripe, and many more. Our Enterprise plan also supports custom connectors for proprietary systems.',
  },
  {
    question: 'How fast can I get my site live?',
    answer: 'Most projects go from idea to live product in hours, not weeks. Our AI agents work in parallel to dramatically accelerate every phase of development, from initial architecture to final deployment.',
  },
  {
    question: 'Can I use this for client projects?',
    answer: 'Absolutely. Many agencies and freelancers use VibeStack to deliver client projects faster. Our Pro and Business plans include features specifically designed for client work, including custom domains and white-labeling.',
  },
  {
    question: 'Is your AI secure and compliant?',
    answer: 'Security is our top priority. We use enterprise-grade encryption, SOC 2 compliance, and our Business and Enterprise plans include SSO, SCIM, and a dedicated security center for full visibility into your data.',
  },
];

function FAQItem({ faq, isOpen, onToggle }: { faq: typeof faqs[0]; isOpen: boolean; onToggle: () => void }) {
  return (
    <div
      className="rounded-xl border cursor-pointer transition-colors hover:bg-[rgba(249,117,24,0.02)]"
      style={{ background: 'var(--vs-bg)', borderColor: 'rgba(30,13,1,0.12)' }}
      onClick={onToggle}
    >
      <div className="flex items-center justify-between px-5 md:px-6 py-5">
        <span className="text-base md:text-lg font-medium pr-4" style={{ color: 'var(--vs-text)' }}>
          {faq.question}
        </span>
        <ChevronDown
          className="w-5 h-5 flex-shrink-0 transition-transform duration-300"
          style={{ color: 'var(--vs-text)', transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}
        />
      </div>
      <motion.div
        initial={false}
        animate={{ height: isOpen ? 'auto' : 0, opacity: isOpen ? 1 : 0 }}
        transition={{ duration: 0.3, ease: 'easeInOut' }}
        className="overflow-hidden"
      >
        <div className="px-5 md:px-6 pb-5">
          <p className="text-base font-normal leading-[1.6em]" style={{ color: 'var(--vs-text-muted)' }}>
            {faq.answer}
          </p>
        </div>
      </motion.div>
    </div>
  );
}

export default function FAQSection() {
  const { ref, isVisible } = useScrollReveal();
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="relative py-16 md:py-[84px] px-5 md:px-[30px]">
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 60 }}
        animate={isVisible ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="max-w-[1136px] mx-auto"
      >
        <div className="grid grid-cols-1 lg:grid-cols-[380px_1fr] gap-12 lg:gap-16">
          {/* Left column */}
          <div>
            <div className="mb-6">
              <SectionPill label="FAQs" icon={<HelpCircle className="w-4 h-4" />} />
            </div>
            <h2 className="font-geist font-normal text-[32px] md:text-[40px] lg:text-[48px] tracking-[-3.5px] leading-[1.04em] mb-4" style={{ color: 'var(--vs-text)' }}>
              Frequently Asked Questions
            </h2>
            <p className="text-base font-medium leading-[1.7em] mb-8" style={{ color: 'var(--vs-text-muted)' }}>
              Everything you need to know about VibeStack and how it can help you build better products.
            </p>
            <CTAButton text="Join Waitlist" />
          </div>

          {/* Right column */}
          <div className="flex flex-col gap-3">
            {faqs.map((faq, i) => (
              <FAQItem
                key={i}
                faq={faq}
                isOpen={openIndex === i}
                onToggle={() => setOpenIndex(openIndex === i ? -1 : i)}
              />
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
