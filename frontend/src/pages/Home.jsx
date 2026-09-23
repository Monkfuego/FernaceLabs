import React from 'react';
import Hero from '../components/Hero';
import Services from '../components/Services';
import WebsitePreviews from '../components/WebsitePreviews';
import Manifesto from '../components/Manifesto';
import Stats from '../components/Stats';
import Testimonials from '../components/Testimonials';
import ClientLogos from '../components/ClientLogos';
import Newsletter from '../components/Newsletter';
import CTA from '../components/CTA';
import FAQ from '../components/FAQ';

const Home = () => {
  return (
    <div className="page-home">
      <Hero />
      <ClientLogos />
      <Services />
      <WebsitePreviews />
      <Stats />
      <Manifesto />
      <Testimonials />
      <FAQ />
      <Newsletter />
      <CTA />
    </div>
  );
};

export default Home;
