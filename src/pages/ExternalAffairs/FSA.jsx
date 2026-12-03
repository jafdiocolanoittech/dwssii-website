import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import fsaImage from '../../assets/images/fsa-group.png';

const fadeInUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] } }
};

export default function FSA() {
  const heroRef = useRef(null);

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
      <section ref={heroRef} className="hero-subpage">
        <div className="container">
          <motion.div initial="hidden" animate="visible" variants={fadeInUp}>
            <h1>Faculty and Staff Association</h1>
            <p className="tagline">Uniting faculty and staff in service, solidarity, and shared purpose</p>
          </motion.div>
        </div>
      </section>

      <section className="fsa-section">
        <div className="fsa-container">
          <motion.div
            className="fsa-image-col"
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="fsa-image-frame">
              <img src={fsaImage} alt="DWSSII Food Service Administration" className="fsa-image" />
            </div>
            <p className="fsa-image-caption">"Good food fuels good learning — every meal matters."</p>
          </motion.div>

          <motion.div
            className="fsa-content-col"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
          >
            <div className="fsa-content">
              <p className="fsa-text">
                The <strong>Food Service Administration (FSA)</strong> of Divine Word School of Semirara Island, Inc. (DWSSII) is responsible for managing the school's canteen and food services. Its main goal is to make sure that every student, teacher, and staff member has access to safe, nutritious, and affordable meals during their time on campus.
              </p>

              <p className="fsa-text">
                The office handles the day-to-day operations of the canteen, from meal planning and food preparation to inventory and vendor coordination. It also makes sure that all food served follows proper hygiene and safety standards, in line with the guidelines set by the Department of Health and the Food and Drug Administration.
              </p>

              <p className="fsa-text">
                Beyond serving meals, the FSA also promotes healthy eating habits among students. Through information campaigns, menu planning, and coordination with the Health and Wellness Office, it encourages the school community to make better food choices that support their growth, focus, and overall well-being.
              </p>

              <div className="fsa-highlight">
                <p className="fsa-highlight-text">
                  To our students: the canteen is here to serve you. If you have concerns about food quality, meal options, or anything related to the canteen, our doors are always open. To our parents: thank you for trusting us to take care of your children's meals while they are in school.
                </p>
                <p className="fsa-highlight-bold">
                  Safe food, fair prices, and good service — that is the standard we aim for every day.
                </p>
              </div>
            </div>

            <div className="fsa-objectives">
              <h3 className="fsa-objectives-title">Key Objectives of the FSA</h3>
              <ul className="fsa-objectives-list">
                <li>Provide safe, clean, and nutritious meals to the entire school community.</li>
                <li>Maintain high standards of food hygiene and safety in all canteen operations.</li>
                <li>Offer affordable meal options that fit the needs of students and staff.</li>
                <li>Promote healthy eating habits through proper menu planning and information campaigns.</li>
                <li>Coordinate with the Health and Wellness Office on nutrition-related concerns.</li>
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