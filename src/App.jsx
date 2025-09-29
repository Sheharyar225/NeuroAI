// src/App.jsx
import React from 'react';
import { ChakraProvider, Box } from '@chakra-ui/react';
import { theme } from './theme';
import { Navigation } from './components/Navigation';
import { Hero } from './components/Hero';
import { AIFeatures } from './components/AIFeatures';
import { DashboardPreview } from './components/DashboardPreview';
import { UseCases } from './components/UseCases';
import { Integration } from './components/Integration';
import { Testimonials } from './components/Testimonials';
import { Pricing } from './components/Pricing';
import { FAQ } from './components/FAQ';
import { CTA } from './components/CTA';
import { Footer } from './components/Footer';

function App() {
  return (
    <ChakraProvider theme={theme}>
      <Box bg="gray.50" overflow="hidden">
        <Navigation />
        <section id="home">
          <Hero />
        </section>
        <section id="features">
          <AIFeatures />
        </section>
        <section id="dashboard">
          <DashboardPreview />
        </section>
        <section id="use-cases">
          <UseCases />
        </section>
        <section id="integration">
          <Integration />
        </section>
        <section id="testimonials">
          <Testimonials />
        </section>
        <section id="pricing">
          <Pricing />
        </section>
        <section id="faq">
          <FAQ />
        </section>
        <CTA />
        <Footer />
      </Box>
    </ChakraProvider>
  );
}

export default App;