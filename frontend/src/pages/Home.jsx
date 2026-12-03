import React from 'react';
import Hero from '../components/Hero';
import RotatingPrismShowcase from '../components/RotatingPrismShowcase';
import ParticlePortal from '../components/ParticlePortal';
import ExpertiseMatrix from '../components/ExpertiseMatrix';
import WebsitePreviews from '../components/WebsitePreviews';
import Testimonials from '../components/Testimonials';
import StudioProcess from '../components/StudioProcess';
import FAQ from '../components/FAQ';
import CTA from '../components/CTA';

const Home = () => {
  return (
    <div className="page-home">
      <Hero />
      <RotatingPrismShowcase />
      <ParticlePortal />

      <ExpertiseMatrix />
      <WebsitePreviews />
      <Testimonials />
      <StudioProcess />
      <FAQ />
      <CTA />
    </div>
  );
};

export default Home;
