import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

// ===== PERSONNEL PHOTOS =====
import sssoProfile from "../../assets/director's council/profile/ssso2.png"; 

const fadeInUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] } }
};

export default function StudentServicesOffice() {
  const heroRef = useRef(null);

  // Scroll-linked hero shrink effect
  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;

    let ticking = false;
    const update = () => {
      const shrink = parseFloat(getComputedStyle(hero).getPropertyValue('--hero-shrink')) || 180;
      const p = Math.min(Math.max(window.scrollY / shrink, 0), 1);
      hero.style.setProperty('--p', p.toFixed(3));
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) { window.requestAnimationFrame(update); ticking = true; }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', update);

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', update);
    };
  }, []);

  const services = [
    { name: 'Registrar', path: '/student-services/registrar', desc: 'Handles enrollment, student records, and transcript requests.' },
    { name: 'Library', path: '/student-services/library', desc: 'Provides academic resources, reading materials, and research support.' },
    { name: 'HWO / Clinic', path: '/student-services/hwo', desc: 'Offers basic health and wellness services for students and staff.' },
    { name: 'SAO', path: '/student-services/sao', desc: 'Manages student affairs, organizations, and campus activities.' },
    { name: 'AGTC', path: '/student-services/agtc', desc: 'Provides guidance, counseling, and academic assessment.' },
    { name: 'SBQRT', path: '/student-services/sbqrt', desc: 'Addresses student queries, concerns, and general welfare.' },
    { name: 'Sports', path: '/student-services/sports', desc: 'Oversees athletic programs, intramurals, and physical development.' },
    { name: 'Transportation', path: '/student-services/transportation', desc: 'Manages school bus routes, schedules, and safety protocols.' }
  ];

  return (
    <main className="subpage">
      {/* Hero Subpage */}
      <section ref={heroRef} className="hero-subpage">
        <div className="container">
          <motion.div initial="hidden" animate="visible" variants={fadeInUp}>
            <h1>Student Services Office</h1>
            <p className="tagline">Supporting the academic and personal growth of every Divine Wordian student.</p>
          </motion.div>
        </div>
      </section>

      {/* ===== STUDENT SERVICES OFFICE & PERSONNEL ===== */}
      <section className="ss-office-section">
        <div className="ss-diagonal-grid">
          
          {/* ROW 1: Officer (Left) + Content (Right) */}
          <div className="ss-diagonal-row ss-row-top">
            <motion.div 
              className="ss-person-card"
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              {/* CLICKABLE LINK TO SSSO PROFILE */}
              <Link to="/administration/ssso" className="ss-office-img-link">
                <div className="ss-office-img-wrapper">
                  <img src={sssoProfile} alt="Sarah Jane R. Canabo, MAEd" className="ss-office-img" />
                </div>
              </Link>
              
              <div className="ss-person-info">
                <h4 className="ss-person-name">Sarah Jane R. Canabo, MAEd</h4>
                <span className="ss-person-title">Student Services Officer</span>
                <Link to="/administration/ssso" className="ss-credentials-link">
                  View Credentials
                </Link>
              </div>
            </motion.div>

            <motion.div 
              className="ss-content-block"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
            >
              <span className="ss-eyebrow">About the Office</span>
              <h2 className="ss-section-title">Supporting Students Every Step of the Way</h2>
              <p className="ss-text">
                The Student Services Office at Divine Word School of Semirara Island, Inc. (DWSSII) is dedicated to supporting the overall well-being and development of our students. We coordinate various student-facing departments to ensure that learners receive the guidance, resources, and care they need throughout their academic journey. 
              </p>
              <p className="ss-text">
                From enrollment and records to health services and student activities, our team is here to help students focus on what matters most: their education and personal growth.
              </p>
            </motion.div>
          </div>

          {/* ROW 2: Content (Left) + Highlight/Quote (Right) - SIDE BY SIDE */}
          <div className="ss-diagonal-row ss-row-bottom">
            <motion.div 
              className="ss-content-block"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
            >
              <p className="ss-text">
                We work closely with parents, faculty, and the community to maintain a safe and organized campus environment. Whether a student needs academic guidance, health assistance, or help with school requirements, the Student Services Office is always ready to assist.
              </p>
            </motion.div>

            <motion.div 
              className="ss-office-highlight ss-highlight-right"
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <p className="ss-office-highlight-text">
                "Our goal is simple: to provide a supportive and well-organized environment where every Divine Wordian student can learn, grow, and succeed."
              </p>
            </motion.div>
          </div>

        </div>
      </section>

      {/* ===== STUDENT SERVICES DEPARTMENTS SECTION ===== */}
      <section className="ss-services-section">
        <div className="container">
          <div className="ss-services-header">
            <span className="section-label">Our Departments</span>
            <h2 className="ss-section-title">Student Support Services</h2>
            <p className="ss-services-text">
              The Student Services Office oversees several departments designed to assist students with their academic, physical, and administrative needs. Click on any department below to learn more.
            </p>
          </div>
          
          <div className="ss-services-grid">
            {services.map((service, index) => (
              <motion.div
                key={index}
                className="ss-service-card"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
              >
                <Link to={service.path} className="ss-service-link-wrapper">
                  <h3 className="ss-service-name">{service.name}</h3>
                  <p className="ss-service-desc">{service.desc}</p>
                  <span className="ss-service-arrow">Learn more &rarr;</span>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}