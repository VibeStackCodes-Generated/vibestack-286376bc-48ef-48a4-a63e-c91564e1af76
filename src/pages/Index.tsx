import Navbar from '../components/Navbar';
import HeroSection from '../components/HeroSection';
import AboutSection from '../components/AboutSection';
import BenefitsSection from '../components/BenefitsSection';
import FeaturesSection from '../components/FeaturesSection';
import HowItWorksSection from '../components/HowItWorksSection';
import PricingSection from '../components/PricingSection';
import FAQSection from '../components/FAQSection';
import CTABanner from '../components/CTABanner';
import Footer from '../components/Footer';
import BlurBlobs from '../components/BlurBlobs';
import DashedGridLines from '../components/DashedGridLines';

export default function Index() {
  return (
    <div className="relative min-h-screen" style={{ background: 'var(--vs-bg)' }}>
      <BlurBlobs />
      <div className="relative">
        <DashedGridLines />
        <Navbar />
        <main className="relative z-[1]">
          <HeroSection />
          <AboutSection />
          <BenefitsSection />
          <FeaturesSection />
          <HowItWorksSection />
          <PricingSection />
          <FAQSection />
          <CTABanner />
        </main>
        <Footer />
      </div>
    </div>
  );
}
