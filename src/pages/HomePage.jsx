import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import useReveal from '../hooks/useReveal';
import ScrollProgress from '../components/ScrollProgress';
import TopBar from '../components/TopBar';
import Header from '../components/Header';
import Hero from '../components/Hero';
import About from '../components/About';
import Academics from '../components/Academics';
import WhyChooseUs from '../components/WhyChooseUs';
import PrincipalMessage from '../components/PrincipalMessage';
import LearningApproach from '../components/LearningApproach';
import Facilities from '../components/Facilities';
import Activities from '../components/Activities';
import Achievements from '../components/Achievements';
import Gallery from '../components/Gallery';
import Testimonials from '../components/Testimonials';
import AdmissionsCTA from '../components/AdmissionsCTA';
import Contact from '../components/Contact';
import Footer from '../components/Footer';
import BackToTop from '../components/BackToTop';

export default function HomePage() {
  useReveal();
  const { hash, key } = useLocation();

  // Menu links from other pages land on '/#section': scroll to it once rendered.
  // A plain '/' (the Home link) goes back to the top.
  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView();
  }, [hash, key]);

  return (
    <>
      <a href="#main" className="skip-link">Skip to main content</a>
      <ScrollProgress />
      <TopBar />
      <Header />
      <main id="main">
        <Hero />
        <About />
        <Academics />
        <WhyChooseUs />
        {/* <PrincipalMessage /> */}
        <LearningApproach />
        <Facilities />
        <Activities />
        <Achievements />
        <Gallery />
        <Testimonials />
        <AdmissionsCTA />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
