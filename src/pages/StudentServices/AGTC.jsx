import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom'; // <-- ADDED LINK IMPORT

// ===== PERSONNEL PHOTOS =====
import marilynImage from "../../assets/director's council/profile/agtc2.png"; // Marilyn A. Lim, MAEd
import tcImage from "../../assets/images/tc.png"; // Contains BOTH Frederick E. Orca (left) and James M. Benegildo (right)

// ===== AGTC ACTIVITY/SERVICE IMAGES =====
import agtcPic1 from '../../assets/agtc/100.png';
import agtcPic2 from '../../assets/agtc/0.png';
import agtcPic3 from '../../assets/agtc/1.png';
import agtcPic4 from '../../assets/agtc/2.png';
import agtcPic5 from '../../assets/agtc/3.png';
import agtcPic6 from '../../assets/agtc/4.png';
import agtcPic7 from '../../assets/agtc/5.png';
import agtcPic8 from '../../assets/agtc/6.png';
import agtcPic9 from '../../assets/agtc/7.png';
import agtcPic10 from '../../assets/agtc/8.png';
import agtcPic11 from '../../assets/agtc/9.png';
import agtcPic12 from '../../assets/agtc/11.png';
import agtcPic13 from '../../assets/agtc/12.png';

const fadeInUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] } }
};

export default function AGTC() {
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

  const sidePics = [agtcPic1, agtcPic2];
  const galleryPics = [agtcPic3, agtcPic4, agtcPic5, agtcPic6, agtcPic7, agtcPic8, agtcPic9, agtcPic10, agtcPic11, agtcPic12, agtcPic13];

  return (
    <main className="subpage">
      {/* Hero Subpage */}
      <section ref={heroRef} className="hero-subpage">
        <div className="container">
          <motion.div initial="hidden" animate="visible" variants={fadeInUp}>
            <h1>Admissions, Guidance, and Testing Center</h1>
            <p className="tagline">Empowering Learners Through Quality Training and Assessment</p>
          </motion.div>
        </div>
      </section>

      {/* ===== AGTC OFFICE & PERSONNEL (DIAGONAL LAYOUT) ===== */}
      <section className="agtc-office-section">
        <div className="agtc-diagonal-grid">
          
          {/* ROW 1: Coordinator (Top Left) + Content (Top Right) */}
          <div className="agtc-diagonal-row agtc-row-top">
            <motion.div 
              className="agtc-person-card agtc-person-upper-left"
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              {/* WRAPPED IN LINK TO PROFILE PAGE */}
              <Link to="/administration/agtc" className="agtc-office-img-link">
                <div className="agtc-office-img-wrapper">
                  <img src={marilynImage} alt="Marilyn A. Lim, MAEd" className="agtc-office-img" />
                </div>
              </Link>
              
              <div className="agtc-person-info">
                <h4 className="agtc-person-name">Marilyn A. Lim, MAEd</h4>
                <span className="agtc-person-title">AGTC & TEP Coordinator</span>
                <Link to="/administration/agtc" className="agtc-credentials-link">
                  View Credentials
                </Link>
              </div>
            </motion.div>

            <motion.div 
              className="agtc-content-block"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
            >
              <span className="agtc-eyebrow">About the Center</span>
              <h2 className="agtc-section-title">Your Starting Point for Academic Excellence</h2>
              <p className="agtc-text">
                The <strong>Admissions, Guidance, and Testing Center (AGTC)</strong> of Divine Word School of Semirara Island, Inc. (DWSSII) serves as the central hub for student enrollment, holistic guidance, and academic assessment. We are dedicated to providing a welcoming, streamlined, and supportive environment where every learner’s educational journey begins with clarity and confidence.
              </p>
              <p className="agtc-text">
                By bringing admissions, testing, and guidance services under one roof, we ensure that students and their families receive seamless, compassionate, and efficient support from the very first inquiry to their final year of study.
              </p>
            </motion.div>
          </div>

          {/* ROW 2: Content (Bottom Left) + Staff Photo (Bottom Right) */}
          <div className="agtc-diagonal-row agtc-row-bottom">
            <motion.div 
              className="agtc-content-block"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
            >
              <p className="agtc-text">
                Through comprehensive entrance examinations, skills assessments, and personalized guidance programs, the AGTC ensures that every student is accurately placed and fully supported. We believe that fair, accurate, and compassionate evaluation is the foundation of academic excellence.
              </p>
              <div className="agtc-office-highlight">
                <p className="agtc-office-highlight-text">
                  To our students: your potential is limitless, and we are here to help you discover it. Together, we build a foundation of excellence, integrity, and lifelong learning.
                </p>
              </div>
            </motion.div>

            <motion.div 
              className="agtc-person-card agtc-person-lower-right"
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="agtc-combined-photo-wrapper">
                <img src={tcImage} alt="Frederick E. Orca and James M. Benegildo" className="agtc-office-img" />
              </div>
              <div className="agtc-dual-info">
                <div className="agtc-info-block">
                  <h4 className="agtc-person-name">Frederick E. Orca</h4>
                  <span className="agtc-person-title">Admissions In-Charge</span>
                </div>
                <div className="agtc-info-block">
                  <h4 className="agtc-person-name">James M. Benegildo</h4>
                  <span className="agtc-person-title">Psychometrician</span>
                  <span className="agtc-person-title">AGTC Testing-in-Charge</span>
                </div>
              </div>
            </motion.div>
          </div>

        </div>
      </section>

      {/* ===== AGTC SERVICES SECTION ===== */}
      <section className="agtc-services-section">
        <div className="agtc-services-grid">
          <motion.div
            className="agtc-services-content"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
          >
            <span className="section-label">Our Services</span>
            <h2 className="agtc-section-title">Comprehensive Academic & Training Services</h2>
            <p className="agtc-services-text">
              The AGTC offers a wide array of services designed to support the academic and professional growth of our students. From standardized testing to specialized skills training, we ensure that every learner is equipped to succeed.
            </p>
            <ul className="agtc-services-list">
              <li><strong>Entrance & Placement Examinations:</strong> Standardized testing to accurately assess student readiness and appropriate academic placement.</li>
              <li><strong>Skills Assessment & Development:</strong> Targeted programs to identify and enhance specific academic and vocational skills.</li>
              <li><strong>Admissions Assistance:</strong> Streamlined and supportive guidance for prospective students and their families throughout the enrollment process.</li>
              <li><strong>Specialized Training Programs:</strong> Workshops and seminars aimed at holistic student development and career readiness.</li>
              <li><strong>Records & Documentation:</strong> Efficient management of student records, certifications, and other academic credentials.</li>
            </ul>
          </motion.div>

          <motion.div
            className="agtc-services-images"
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {sidePics.map((img, index) => (
              <motion.div
                key={index}
                className="agtc-service-img-wrapper"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <img src={img} alt={`AGTC Service ${index + 1}`} className="agtc-service-img" />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ===== AGTC GALLERY SECTION ===== */}
      <section className="agtc-gallery-section">
        <div className="container">
          <div className="agtc-gallery-header">
            <span className="section-label">Moments in Action</span>
            <h2 className="agtc-section-title">AGTC Activities & Events</h2>
          </div>
          <div className="agtc-gallery-grid">
            {galleryPics.map((img, index) => (
              <motion.div
                key={index}
                className="agtc-gallery-img-wrapper"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
              >
                <img src={img} alt={`AGTC Activity ${index + 1}`} className="agtc-gallery-img" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}