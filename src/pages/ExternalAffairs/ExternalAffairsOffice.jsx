import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

// ===== PERSONNEL PHOTOS =====
import eroProfile from "../../assets/director's council/profile/john2.png"; 

const fadeInUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] } }
};

export default function ExternalAffairsOffice() {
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

  const departments = [
    { name: 'Radio & Publication', path: '/external-affairs/radio-publication', desc: 'Handles school publications, announcements, and media communications.' },
    { name: 'Alternative Learning System (ALS)', path: '/external-affairs/als', desc: 'Manages the ALS program for out-of-school youth and adult learners.' },
    { name: 'Parent Teacher Association (PTA)', path: '/external-affairs/pta', desc: 'Coordinates activities between parents and teachers to support students.' },
    { name: 'Faculty & Staff Association (FSA)', path: '/external-affairs/fsa', desc: 'Represents faculty and staff welfare, interests, and professional growth.' },
    { name: 'Alumni Association', path: '/external-affairs/alumni-association', desc: 'Connects graduates with the school through events, networks, and outreach.' }
  ];

  return (
    <main className="subpage">
      {/* Hero Subpage */}
      <section ref={heroRef} className="hero-subpage">
        <div className="container">
          <motion.div initial="hidden" animate="visible" variants={fadeInUp}>
            <h1>External Affairs Office</h1>
            <p className="tagline">Building connections between the school, the community, and our partners.</p>
          </motion.div>
        </div>
      </section>

      {/* ===== EXTERNAL AFFAIRS OFFICE & PERSONNEL ===== */}
      <section className="ea-office-section">
        <div className="ea-diagonal-grid">
          
          {/* ROW 1: Officer (Left) + Content (Right) */}
          <div className="ea-diagonal-row ea-row-top">
            <motion.div 
              className="ea-person-card"
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              {/* CLICKABLE LINK TO JOHN PROFILE */}
              <Link to="/administration/john" className="ea-office-img-link">
                <div className="ea-office-img-wrapper">
                  <img src={eroProfile} alt="Johnie L. Taday, LPT" className="ea-office-img" />
                </div>
              </Link>

              <div className="ea-person-info">
                <h4 className="ea-person-name">Johnie L. Taday, LPT</h4>
                <span className="ea-person-title">External Relations Officer</span>
                <Link to="/administration/john" className="ea-credentials-link">
                  View Credentials
                </Link>
              </div>
            </motion.div>

            <motion.div 
              className="ea-content-block"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
            >
              <span className="ea-eyebrow">About the Office</span>
              {/* white-space: nowrap is applied in CSS to keep this on one line */}
              <h2 className="ea-section-title">Connecting the School to the Wider Community</h2>
              <p className="ea-text">
                The External Affairs Office of Divine Word School of Semirara Island, Inc. (DWSSII) serves as the main link between the school and the outside community. We work with parents, alumni, partner organizations, and local stakeholders to support the school's programs and keep our community informed about what's happening on campus.
              </p>
              <p className="ea-text">
                From managing school publications and coordinating with the PTA to reaching out to our alumni and supporting the Alternative Learning System, our office makes sure that DWSSII stays connected to the people and groups that matter most to our mission.
              </p>
            </motion.div>
          </div>

          {/* ROW 2: Content (Left) + Highlight/Quote (Right) - SIDE BY SIDE */}
          <div className="ea-diagonal-row ea-row-bottom">
            <motion.div 
              className="ea-content-block"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
            >
              <p className="ea-text">
                We also handle communications between the school and the public, making sure that announcements, events, and important updates reach the right people at the right time. Whether it's a school publication, an alumni homecoming, or a partnership meeting, the External Affairs Office is here to make it happen.
              </p>
            </motion.div>

            <motion.div 
              className="ea-office-highlight ea-highlight-right"
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <p className="ea-office-highlight-text">
                "A strong school is built on strong relationships. We are here to keep those relationships active, meaningful, and growing."
              </p>
            </motion.div>
          </div>

        </div>
      </section>

      {/* ===== EXTERNAL AFFAIRS DEPARTMENTS SECTION ===== */}
      <section className="ea-departments-section">
        <div className="container">
          <div className="ea-departments-header">
            <span className="section-label">Our Departments</span>
            <h2 className="ea-section-title">External Affairs Departments</h2>
            <p className="ea-departments-text">
              The External Affairs Office oversees several departments that handle outreach, communications, and community partnerships. Click on any department below to learn more.
            </p>
          </div>
          
          <div className="ea-departments-grid">
            {departments.map((dept, index) => (
              <motion.div
                key={index}
                className="ea-department-card"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
              >
                <Link to={dept.path} className="ea-department-link-wrapper">
                  <h3 className="ea-department-name">{dept.name}</h3>
                  <p className="ea-department-desc">{dept.desc}</p>
                  <span className="ea-department-arrow">Learn more &rarr;</span>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}