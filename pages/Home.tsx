import React from 'react';
import { Hero } from '../components/Hero';
import { ProblemSolution } from '../components/ProblemSolution';
import { Benefits } from '../components/Benefits';
import { Process } from '../components/Process';
import { Showcase } from '../components/Showcase';
import { Pricing } from '../components/Pricing';
import { Testimonials } from '../components/Testimonials';
import { FAQ } from '../components/FAQ';
import { ContactForm } from '../components/ContactForm';
import { WhatsAppButton } from '../components/WhatsAppButton';
import { CTAStrip } from '../components/CTAStrip';

export const Home: React.FC = () => {
  return (
    <>
      <Hero />
      {/* <ProblemSolution /> */}
      <Benefits />
      {/* <Process /> */}
      <Showcase />
      <CTAStrip />
      <Pricing />
      <Testimonials />
      <FAQ />
      <ContactForm />
      <WhatsAppButton />
    </>
  );
};