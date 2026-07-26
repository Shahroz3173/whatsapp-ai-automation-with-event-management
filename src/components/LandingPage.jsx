import React from 'react';
import Navbar from './Navbar';
import Hero from './Hero';
import WhyEventFlow from './WhyEventFlow';
import WhatsAppWorkflow from './WhatsAppWorkflow';
import ChatDemo from './ChatDemo';
import PlatformFeatures from './PlatformFeatures';
import HowItWorks from './HowItWorks';
import DashboardPreview from './DashboardPreview';
import SupabasePowered from './SupabasePowered';
import Testimonials from './Testimonials';
import Pricing from './Pricing';
import FAQ from './FAQ';
import CTA from './CTA';
import Footer from './Footer';

export default function LandingPage() {
  return (
    <>
      <Navbar />
      <Hero />
      <WhyEventFlow />
      <WhatsAppWorkflow />
      <ChatDemo />
      <PlatformFeatures />
      <HowItWorks />
      <DashboardPreview />
      <SupabasePowered />
      <Testimonials />
      <Pricing />
      <FAQ />
      <CTA />
      <Footer />
    </>
  );
}
