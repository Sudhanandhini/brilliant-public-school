import { Link } from 'react-router-dom';
import { useEffect } from 'react';
import { school, principal, images, features, steps } from '../data/siteData';
import { aboutPages } from '../data/aboutPages';
import useReveal from '../hooks/useReveal';
import TopBar from '../components/TopBar';
import Header from '../components/Header';
import Footer from '../components/Footer';
import BackToTop from '../components/BackToTop';
import Img from '../components/Img';
import Icon from '../components/Icon';

export default function AboutPage() {
  const years = new Date().getFullYear() - school.established;
  useReveal();
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'instant' }); }, []);

  return (
    <>
      <TopBar />
      <Header />

      <main className="bg-cream">
        <section className="section pb-4">
          <div className="container-xl">
            <div className="row align-items-center g-5">
              <div className="col-lg-6">
                <p className="eyebrow reveal">Our Story</p>
                <h1 className="section-title reveal">A School Built on Values, Learning, and Confidence</h1>
                <p className="lead-serif reveal">
                  Since {school.established}, {school.name} has helped children grow into capable,
                  compassionate, and curious young adults.
                </p>
                <p className="reveal">
                  We believe education should stretch beyond marks and textbooks. Our mission is to create a warm and
                  disciplined learning environment where every student feels seen, challenged, and encouraged to realise
                  their full potential.
                </p>
                <div className="d-flex flex-wrap gap-3 reveal">
                  <Link to="/" className="btn-x btn-navy">Back to Home</Link>
                  <Link to="/about/history" className="btn-x btn-outline-light btn-navy">Read Our History</Link>
                </div>
              </div>

              <div className="col-lg-6">
                <div className="about-media reveal">
                  <div className="about-slider">
                    {images.aboutSlides.map((slide, index) => (
                      <div key={slide.src} className={`about-slide active`} style={{ opacity: index === 0 ? 1 : 0.9 }}>
                        <Img src={slide.src} alt={slide.alt} sizes="(min-width: 992px) 50vw, 100vw" />
                      </div>
                    ))}
                    <div className="about-badge">
                      <span className="about-badge-num">{years}+</span>
                      <span className="about-badge-label">Years of nurturing young minds</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section pt-0">
          <div className="container-xl">
            <div className="row g-4 g-lg-5">
              <div className="col-lg-6">
                <div className="bg-white p-4 p-lg-5 rounded-4 shadow-sm h-100 reveal">
                  <p className="eyebrow">Our Vision</p>
                  <h2 className="section-title mb-3">To nurture learners who lead with wisdom and heart.</h2>
                  <p>
                    We aim to create an environment where children become confident thinkers, empathetic citizens,
                    and resilient achievers prepared to contribute meaningfully to society.
                  </p>
                </div>
              </div>

              <div className="col-lg-6">
                <div className="bg-navy p-4 p-lg-5 rounded-4 shadow-sm h-100 reveal">
                  <p className="eyebrow is-light">Our Mission</p>
                  <h2 className="section-title text-white mb-3">To ignite curiosity, discipline, and excellence in every child.</h2>
                  <p className="text-white-50">
                    Through strong academics, character-building, co-curricular engagement, and caring mentorship, we help
                    students grow into purposeful and balanced individuals.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section pt-0">
          <div className="container-xl">
            <div className="row align-items-center g-5">
              <div className="col-lg-4">
                <div className="about-media reveal">
                  <div className="about-slider">
                    <div className="about-slide active">
                      <Img src={images.principal.src} alt={principal.name} sizes="(min-width: 992px) 33vw, 100vw" />
                    </div>
                  </div>
                </div>
              </div>

              <div className="col-lg-8">
                <div className="about-copy ps-lg-4 reveal">
                  <p className="eyebrow">Leadership</p>
                  <h2 className="section-title">{principal.name}</h2>
                  <p className="lead-serif">{principal.title} • {principal.qualification}</p>
                  <p>
                    Under the guidance of {principal.name}, our school continues to foster a balance of academic rigour,
                    vibrant student culture, and lifelong values. We believe strong leadership creates a safe space for every
                    learner, and that every child deserves thoughtful guidance, encouragement, and opportunity.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section bg-white">
          <div className="container-xl">
            <div className="section-heading is-center reveal">
              <p className="eyebrow">What Makes Us Different</p>
              <h2 className="section-title">A balanced approach to learning and growth</h2>
            </div>

            <div className="row g-4">
              {features.map((feature, index) => (
                <div key={feature.title} className="col-md-6 col-xl-4 reveal" style={{ transitionDelay: `${index * 60}ms` }}>
                  <div className="h-100 border border-slate-200 rounded-4 p-4 bg-cream shadow-sm">
                    <div className="shield-icon d-inline-flex align-items-center justify-content-center mb-3" style={{ width: 48, height: 48, background: 'rgba(247,148,29,0.12)' }}>
                      <Icon name={feature.icon} size={22} />
                    </div>
                    <h3 className="h4 mb-2 text-brand-navy">{feature.title}</h3>
                    <p className="mb-0">{feature.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section pt-0">
          <div className="container-xl">
            <div className="section-heading is-center reveal">
              <p className="eyebrow">Learning Journey</p>
              <h2 className="section-title">How we help children thrive</h2>
            </div>

            <div className="row g-4">
              {steps.map((step) => (
                <div key={step.n} className="col-md-6 col-xl-4 reveal">
                  <div className="bg-white border border-slate-200 p-4 rounded-4 h-100 shadow-sm">
                    <div className="d-flex align-items-center justify-content-between mb-3">
                      <span className="text-brand-gold fw-bold">{step.n}</span>
                      <Icon name={step.icon} size={26} />
                    </div>
                    <h3 className="h4 mb-2">{step.title}</h3>
                    <p className="mb-0">{step.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
        <section className="section pt-0">
          <div className="container-xl">
            <div className="section-heading is-center reveal">
              <p className="eyebrow">Explore</p>
              <h2 className="section-title">More about our school</h2>
            </div>
            <div className="row g-3">
              {aboutPages.map((p) => (
                <div key={p.path} className="col-sm-6 col-lg-4 reveal">
                  <Link to={p.path} className="explore-link">
                    {p.label}
                    <Icon name="arrowRight" size={18} />
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <BackToTop />
    </>
  );
}
