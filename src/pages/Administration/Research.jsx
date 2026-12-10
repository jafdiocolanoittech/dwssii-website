import { useCallback, useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom'; // <-- ADDED LINK IMPORT

// Personnel Images
import officerImage from "../../assets/director's council/profile/rpdo2.png";
import assistantImage from '../../assets/images/927982733_1860418068428209_880766283983174900_n.jpg';

// RPDO Photos
import rs1 from '../../assets/rpdo/636b6f03-20ce-40a4-83bf-72e4799375a0.jpg';
import rs2 from '../../assets/rpdo/015a1e55-2717-48f4-bb34-6aa068afcf13.jpg';
import rs3 from '../../assets/rpdo/717037960_1622856852131042_95309803140668363_n.jpg';
import rs4 from '../../assets/rpdo/791142499_1663184638758707_2707390057283252363_n.jpg';
import rs5 from '../../assets/rpdo/791418911_1454207116529921_3884078157660684267_n.jpg';
import rs6 from '../../assets/rpdo/916886106_2142131436394775_1685108016076512337_n.jpg';
import rs7 from '../../assets/rpdo/928399325_1162136169798673_3485518370960784278_n.jpg';
import rs8 from '../../assets/rpdo/932473712_1174229148447453_2717673703832096205_n.jpg';
import rs9 from '../../assets/rpdo/932765850_1743233793989602_2363006804398052707_n.jpg';
import rs10 from '../../assets/rpdo/933495001_1901750927647780_7425882887789023321_n.jpg';
import rs11 from '../../assets/rpdo/grant1.jpg';
import rs12 from '../../assets/rpdo/grant3.jpg';
import rs13 from '../../assets/rpdo/grant4.jpg';
import rs14 from '../../assets/rpdo/4c582059-22ce-48d5-9a24-cc1e8dae2e20.jpg';

/* ---------- EDIT YOUR CONTENT AND PHOTO ORDER HERE ---------- */

// Added profileLink to the officer so we know to wrap it in a <Link>
const PEOPLE = [
  { 
    name: 'Doreen P. Morgado', 
    role: 'RPDO Officer', 
    photo: officerImage,
    profileLink: '/administration/rpdo' 
  },
  { 
    name: 'Jayoan H. Ysug', 
    role: 'Research Assistant | FSA - Secretary', 
    photo: assistantImage 
  }
];

const FUNCTIONS = [
  { title: 'Research Coordination', desc: 'Guides and monitors research activities of teachers, personnel, and learners across the school.' },
  { title: 'Grants and Funding', desc: 'Looks for grant opportunities and supports the preparation and submission of proposals.' },
  { title: 'Capacity Building', desc: 'Organizes trainings, seminars, and mentoring to strengthen research skills.' },
  { title: 'Documentation', desc: 'Keeps organized records of proposals, ongoing studies, research manuscripts, journals, and documents for certification and accreditation.' },
  { title: 'Dissemination', desc: 'Promotes the sharing and presentation of research findings within and beyond the school.' },
  { title: 'Research for Improvement', desc: 'Encourages the use of research results to improve instruction, programs, and school services.' }
];

const PROCESS = [
  { stage: 'Proposal', detail: 'The researcher submits a proposal to the office for review and guidance.' },
  { stage: 'Implementation', detail: 'The study is carried out with ethical practice and regular monitoring.' },
  { stage: 'Reporting', detail: 'Findings are written up and submitted to the office for documentation.' },
  { stage: 'Dissemination', detail: 'Results are shared through presentations, forums, or publications.' }
];

// Gallery order (the first and last photos are shown wider)
const GALLERY = [rs1, rs2, rs3, rs4, rs5, rs6, rs7, rs8, rs9, rs10, rs11, rs12, rs13, rs14];

// The About photo is not clickable, so only gallery photos open in the lightbox
const ALL_PHOTOS = GALLERY;

const fadeInUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] } }
};

const reveal = {
  initial: 'hidden',
  whileInView: 'visible',
  viewport: { once: true },
  variants: fadeInUp
};

export default function Research() {
  const heroRef = useRef(null);
  const closeRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(null);
  const isOpen = activeIndex !== null;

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

  const close = useCallback(() => setActiveIndex(null), []);
  const step = useCallback((dir) => {
    setActiveIndex((i) => (i === null ? i : (i + dir + ALL_PHOTOS.length) % ALL_PHOTOS.length));
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus({ preventScroll: true });

    const onKey = (e) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'ArrowLeft') step(-1);
    };
    window.addEventListener('keydown', onKey);

    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen, close, step]);

  const photoButton = (photo, className) => {
    const index = ALL_PHOTOS.indexOf(photo);
    return (
      <button type="button" className={`rs-photo ${className}`} onClick={() => setActiveIndex(index)} aria-label={`View photo ${index + 1}`}>
        <img src={photo} alt={`RPDO activity ${index + 1}`} loading="lazy" />
      </button>
    );
  };

  return (
    <main className="subpage">
      {/* Hero Subpage */}
      <section ref={heroRef} className="hero-subpage">
        <div className="container">
          <motion.div initial="hidden" animate="visible" variants={fadeInUp}>
            <h1>Research Planning and Development Office</h1>
            <p className="tagline">Advancing Inquiry, Innovation, and Excellence in Education</p>
          </motion.div>
        </div>
      </section>

      {/* ===== ABOUT + PERSONNEL ===== */}
      <section className="hr-office-section">
        <div className="hr-office-grid rs-flip">
          {/* LEFT SIDE: content */}
          <motion.div className="hr-office-content-col" {...reveal}>
            <p className="hr-office-text">
              The <strong>Research Planning and Development Office (RPDO)</strong> of Divine Word School of Semirara Island, Inc. (DWSSII) supports and promotes a culture of inquiry among its teachers, personnel, and learners. The office serves as the depository for research manuscripts, journals, and pertinent documents for certification and accreditation.
            </p>
            <p className="hr-office-text">
              It helps plan, monitor, and document research activities, and encourages the use of findings to improve teaching, learning, and school programs. It also guides those who wish to conduct a study, from shaping a research question and preparing a proposal to completing the work.
            </p>
            <p className="hr-office-text">
              Beyond research, the office takes part in the school’s planning and development efforts. It gathers and organizes information that supports sound decision-making and seeks grants, trainings, and partnerships that can strengthen the school’s programs and services.
            </p>
            <p className="hr-office-text">
              In keeping with the Divine Word mission, the RPDO encourages research that is honest, responsible, and relevant to the Divinian community, so that new knowledge is shared and applied for the good of its learners.
            </p>
          </motion.div>

          {/* RIGHT SIDE: personnel (zigzag) */}
          <motion.div
            className="hr-office-images-col"
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {PEOPLE.map((person, i) => (
              <div key={person.name} className={`hr-person-row ${i % 2 === 1 ? 'hr-pic-right' : 'hr-pic-left'}`}>
                
                {/* CONDITIONALLY WRAP IN LINK IF profileLink EXISTS */}
                {person.profileLink ? (
                  <Link to={person.profileLink} className="hr-office-img-link">
                    <div className="hr-office-img-wrapper">
                      <img src={person.photo} alt={`${person.name} - ${person.role}`} className="hr-office-img" />
                    </div>
                  </Link>
                ) : (
                  <div className="hr-office-img-wrapper">
                    <img src={person.photo} alt={`${person.name} - ${person.role}`} className="hr-office-img" />
                  </div>
                )}
                
                <div className="hr-person-info">
                  <h4 className="hr-person-name">{person.name}</h4>
                  <span className="hr-person-title">{person.role}</span>
                  {person.profileLink && (
                    <Link to={person.profileLink} className="rs-credentials-link">
                      View Credentials
                    </Link>
                  )}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ===== FUNCTIONS ===== */}
      <section className="rs-section">
        <motion.div className="rs-wrap" {...reveal}>
          <div className="rs-head">
            <span className="rs-eyebrow">What We Do</span>
            <h2 className="rs-title">Functions and Responsibilities</h2>
          </div>
          <div className="rs-duties">
            {FUNCTIONS.map((item, i) => (
              <div key={item.title} className="rs-duty">
                <span className="rs-duty-num">{String(i + 1).padStart(2, '0')}</span>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* ===== GALLERY ===== */}
      <section className="rs-section rs-tinted">
        <div className="rs-wrap">
          <motion.div className="rs-head" {...reveal}>
            <span className="rs-eyebrow">Moments</span>
            <h2 className="rs-title">Photo Gallery</h2>
          </motion.div>
          <div className="rs-gallery">
            {GALLERY.map((photo) => (
              <div key={photo} className="rs-tile">{photoButton(photo, 'rs-tile-photo')}</div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== RESEARCH PROCESS ===== */}
      <section className="rs-section">
        <motion.div className="rs-wrap" {...reveal}>
          <div className="rs-head">
            <span className="rs-eyebrow">How It Works</span>
            <h2 className="rs-title">Research Process</h2>
          </div>
          <table className="rs-table">
            <thead>
              <tr>
                <th scope="col">Stage</th>
                <th scope="col">What Happens</th>
              </tr>
            </thead>
            <tbody>
              {PROCESS.map((row) => (
                <tr key={row.stage}>
                  <th scope="row">{row.stage}</th>
                  <td>{row.detail}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </motion.div>
      </section>

      {/* ===== LIGHTBOX ===== */}
      <AnimatePresence>
        {isOpen && (
          <motion.div className="rs-lightbox" role="dialog" aria-modal="true" aria-label="Photo viewer" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={close}>
            <button ref={closeRef} type="button" className="rs-lb-btn rs-lb-close" onClick={close} aria-label="Close">×</button>
            <button type="button" className="rs-lb-btn rs-lb-prev" onClick={(e) => { e.stopPropagation(); step(-1); }} aria-label="Previous photo">‹</button>
            <img src={ALL_PHOTOS[activeIndex]} alt={`RPDO activity ${activeIndex + 1}`} onClick={(e) => e.stopPropagation()} />
            <button type="button" className="rs-lb-btn rs-lb-next" onClick={(e) => { e.stopPropagation(); step(1); }} aria-label="Next photo">›</button>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}