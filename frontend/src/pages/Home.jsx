import React from 'react';
import Hero from '../components/Hero';
import Services from '../components/Services';
import FeaturedWork from '../components/FeaturedWork';
import Manifesto from '../components/Manifesto';
import Stats from '../components/Stats';
import Testimonials from '../components/Testimonials';
import ClientLogos from '../components/ClientLogos';
import Newsletter from '../components/Newsletter';
import CTA from '../components/CTA';
import FAQ from '../components/FAQ';
import Blueprint from './Blueprint';

const Home = () => {
  return (
    <div className="page-home">
      <Hero />
      <Blueprint embedded />
      <ClientLogos />
      <Services />
      <FeaturedWork />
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
