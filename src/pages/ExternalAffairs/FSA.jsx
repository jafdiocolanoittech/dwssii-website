import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import fsaImage from '../../assets/images/fsa-group.png';

const CURRENT_YEAR = '2026–2027';

const OFFICERS = [
  { position: 'President', name: 'Joy S. Allen' },
  { position: 'Vice-President', name: 'Lelet J. Barrientos' },
  { position: 'Secretary', name: 'Jayoan H. Ysug' },
  { position: 'Treasurer', name: 'Jonafel Gatdula' },
  { position: 'Auditor', name: 'Jonalisa Guaro' },
  { position: 'NTP Coordinator', name: 'John Reymel P. Parocha' },
  { position: 'Faculty Coordinator', name: 'Enoch Rian Credo' }
];

const fadeInUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] } }
};

export default function FSA() {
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
      if (!ticking) {
        window.requestAnimationFrame(update);
        ticking = true;
      }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', update);

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', update);
    };
  }, []);

  return (
    <main className="subpage">
      {/* Hero Subpage (No breadcrumbs, with scroll-linked shrink) */}
      <section ref={heroRef} className="hero-subpage">
        <div className="container">
          <motion.div initial="hidden" animate="visible" variants={fadeInUp}>
            <h1>Faculty and Staff Association</h1>
            <p className="tagline">Uniting faculty and staff in service, solidarity, and shared purpose</p>
          </motion.div>
        </div>
      </section>

      {/* ===== OFFICERS + CONTENT ===== */}
      <section className="fsa-section">
        <div className="fsa-container">
          {/* LEFT: officers photo with names underneath */}
          <motion.div
            className="fsa-image-col"
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="fsa-image-frame">
              <img 
                src={fsaImage} 
                alt="DWSSII Faculty and Staff Association" 
                className="fsa-image" 
                decoding="async"
              />
            </div>
            
            <h3 className="fsa-year">Officers {CURRENT_YEAR}</h3>
            <ul className="fsa-officers-list">
              {OFFICERS.map((officer) => (
                <li key={officer.position} className="fsa-officer-row">
                  <span className="fsa-officer-pos">{officer.position}</span>
                  <span className="fsa-officer-name">{officer.name}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* RIGHT: content */}
          <motion.div
            className="fsa-content-col"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
          >
            <div className="fsa-content">
              <p className="fsa-text">
                The <strong>Faculty and Staff Association (FSA)</strong> of Divine Word School of Semirara Island, Inc. (DWSSII) serves as the unified voice and support system for the school's educators and non-teaching personnel. It is dedicated to fostering a collaborative, respectful, and empowering work environment that upholds the welfare and professional growth of every member.
              </p>

              <p className="fsa-text">
                Guided by the Divinian values of faith, service, and excellence, the FSA actively promotes solidarity among faculty and staff. By organizing welfare programs, professional development activities, and community-building events, the association ensures that those who dedicate their lives to shaping learners are also cared for, valued, and heard.
              </p>

              <p className="fsa-text">
                Beyond internal support, the FSA partners with the school administration to align personnel welfare with the institution's mission. Through open dialogue and coordinated efforts, the association helps build a harmonious campus where every teacher and staff member is motivated to deliver quality education and service.
              </p>

              <div className="fsa-highlight">
                <p className="fsa-highlight-text">
                  To our faculty and staff: your dedication is the heartbeat of this institution. We are here to ensure your voices are heard, your well-being is prioritized, and your contributions are deeply appreciated. Together, we build a workplace where everyone thrives.
                </p>
                <p className="fsa-highlight-bold">
                  Stronger together, we serve with purpose, lead with compassion, and uphold the Divinian spirit in all that we do.
                </p>
              </div>
            </div>

            <div className="fsa-objectives">
              <h3 className="fsa-objectives-title">Key Objectives of the FSA</h3>
              <ul className="fsa-objectives-list">
                <li>Foster a strong sense of community, solidarity, and mutual support among faculty and staff.</li>
                <li>Advocate for the welfare, rights, and professional development of all teaching and non-teaching personnel.</li>
                <li>Organize programs and activities that promote work-life balance, health, and team building.</li>
                <li>Serve as a constructive bridge of communication between the personnel and the school administration.</li>
                <li>Uphold the Divinian values of faith, service, and excellence in the workplace.</li>
              </ul>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Related Pages Section */}
      <section style={{ padding: '80px 0', background: 'var(--bg-neutral, #f8fafc)' }}>
        <div className="container">
          <motion.div 
            style={{ textAlign: 'center', marginBottom: '48px' }}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
          >
            <span className="section-label-badge" style={{ fontSize: '0.75rem' }}>Student Services</span>
            <h2 style={{ marginTop: '12px', fontSize: '1.75rem', fontFamily: 'Playfair Display, serif' }}>Explore Other Services</h2>
          </motion.div>

          <div className="events-container">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              <Link to="/student-services/hwo" className="related-link">
                <div className="event-card">
                  <div className="event-date" style={{ background: 'var(--primary-green-dark)' }}>
                    <div className="day">HW</div>
                    <div className="month">Wellness</div>
                  </div>
                  <div className="event-details">
                    <h3>Health and Wellness Office</h3>
                    <p>Medical services and health programs for the school community</p>
                  </div>
                </div>
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <Link to="/student-services/guidance" className="related-link">
                <div className="event-card">
                  <div className="event-date" style={{ background: 'var(--primary-green-dark)' }}>
                    <div className="day">GC</div>
                    <div className="month">Center</div>
                  </div>
                  <div className="event-details">
                    <h3>Guidance Center</h3>
                    <p>Support services for students' personal, academic, and career development</p>
                  </div>
                </div>
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              <Link to="/student-services/library" className="related-link">
                <div className="event-card">
                  <div className="event-date" style={{ background: 'var(--primary-green-dark)' }}>
                    <div className="day">LB</div>
                    <div className="month">Library</div>
                  </div>
                  <div className="event-details">
                    <h3>Library</h3>
                    <p>Learning resources and research materials for every Wordian</p>
                  </div>
                </div>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>
    </main>
  );
}