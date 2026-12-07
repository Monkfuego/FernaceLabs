import React from 'react';
import SeoHead from '../components/SeoHead';
import { faqs } from '../mockData';
import Hero from '../components/Hero';
import RotatingPrismShowcase from '../components/RotatingPrismShowcase';
import ParticlePortal from '../components/ParticlePortal';
import ExpertiseMatrix from '../components/ExpertiseMatrix';
import WebsitePreviews from '../components/WebsitePreviews';
import Testimonials from '../components/Testimonials';
import StudioProcess from '../components/StudioProcess';
import FAQ from '../components/FAQ';
import StudioEntityFacts from '../components/StudioEntityFacts';
import CTA from '../components/CTA';

const Home = () => {
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: f.answer,
      },
    })),
  };

  return (
    <div className="page-home">
      <SeoHead
        title="Fernace Labs (Fernace) — Software, AI & Digital Studio"
        description="Fernace Labs (fernace.tech) engineers e-commerce & luxury websites, booking platforms, custom CRM/ERP software, AI voice agents, trade bots, and AI SEO/GEO."
        path="/"
        jsonLd={faqSchema}
      />
      <Hero />
      <RotatingPrismShowcase />
      <ParticlePortal />

      <ExpertiseMatrix />
      <WebsitePreviews />
      <Testimonials />
      <StudioProcess />
      <FAQ />
      <StudioEntityFacts />
      <CTA />
    </div>
  );
};

export default Home;
