import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom'; // <-- ADDED LINK IMPORT

/* ---------- OFFICER PHOTO ----------
   When the photo is ready, uncomment the import (use your real filename)
   and delete the "const officerPhoto = null;" line.
*/
import officerPhoto from '../../assets/director\'s council/profile/jo.jpg';

/* ---------- EDIT YOUR QA CONTENT HERE ---------- */

const FUNCTIONS = [
  { title: 'Quality Standards', desc: 'Helping offices and departments understand the standards, policies, and targets that guide their work.' },
  { title: 'Monitoring and Review', desc: 'Following up on the implementation of plans and programs to see what is working and what needs attention.' },
  { title: 'Self-Assessment', desc: 'Coordinating internal reviews so that each area can identify its strengths and gaps using evidence.' },
  { title: 'Accreditation Readiness', desc: 'Organizing documents and coordinating preparations for accreditation and other external evaluations.' },
  { title: 'Documentation and Records', desc: 'Keeping reports, evidence, and action plans organized, updated, and ready for reference.' },
  { title: 'Feedback and Improvement', desc: 'Gathering feedback from the school community and turning findings into concrete actions.' }
];

const CYCLE = [
  { title: 'Plan', desc: 'Goals, standards, and measures of success are set in line with the school’s vision and mission.' },
  { title: 'Implement', desc: 'Offices and departments carry out their programs and keep records of what has been done.' },
  { title: 'Monitor', desc: 'Progress is checked through reports, observations, and follow-ups.' },
  { title: 'Evaluate', desc: 'Results are compared with the standards to identify strengths and areas for improvement.' },
  { title: 'Improve', desc: 'Recommendations become action plans, which are followed up in the next cycle.' }
];

const AREAS = [
  'Vision, mission, and goals',
  'Teaching and learning',
  'Faculty and staff development',
  'Student services',
  'Community involvement',
  'Facilities and learning resources',
  'Leadership and management'
];

const ACTIVITIES = [
  { title: 'Orientation on Standards', desc: 'Sessions that explain quality standards, requirements, and timelines to personnel.' },
  { title: 'Internal Assessment', desc: 'Review of documents and practices in the different areas of the school.' },
  { title: 'Document Preparation', desc: 'Gathering and organizing evidence needed for reviews and accreditation.' },
  { title: 'Action Planning', desc: 'Discussion of findings and agreement on steps for improvement.' }
];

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

export default function QualityAssurance() {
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

  return (
    <main className="subpage">
      {/* Hero Subpage */}
      <section ref={heroRef} className="hero-subpage">
        <div className="container">
          <motion.div initial="hidden" animate="visible" variants={fadeInUp}>
            <h1>Quality Assurance Office</h1>
            <p className="tagline">Continuous Improvement in Service of Quality Education</p>
          </motion.div>
        </div>
      </section>

      {/* ===== QA OFFICER ===== */}
      <section className="hr-office-section">
        <div className="hr-office-grid">
          <motion.div className="hr-office-images-col" {...reveal}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
              
              {/* WRAPPED IN LINK TO QA PROFILE PAGE */}
              <Link to="/administration/qa" className="hr-office-img-link">
                <div className="hr-office-img-wrapper" style={{ background: 'var(--bg-neutral)' }}>
                  {officerPhoto && (
                    <img src={officerPhoto} alt="Josephine P. Romero, Quality Assurance Officer" className="hr-office-img" />
                  )}
                </div>
              </Link>
              
              <div className="hr-person-info" style={{ marginTop: '16px', alignItems: 'center' }}>
                <h4 className="hr-person-name">Josephine P. Romero</h4>
                <span className="hr-person-title">Quality Assurance Officer</span>
              </div>
            </div>
          </motion.div>

          <motion.div className="hr-office-content-col" {...reveal}>
            <p className="hr-office-text">
              The <strong>Quality Assurance (QA) Office of Divine Word School of Semirara Island, Inc. (DWSSII)</strong> helps the school keep its promise of quality Divine Word education. Its work looks at how programs and services are planned, carried out, and improved across the institution.
            </p>
            <p className="hr-office-text">
              Quality assurance is a continuing process. The office coordinates with academic and non-academic units to review practices against school policies and applicable educational standards, using documents, reports, observations, and feedback as evidence.
            </p>
            <p className="hr-office-text">
              Findings from these reviews show what the school is doing well and where it can do better. They are shared with the offices concerned and used to prepare action plans, which are then monitored so that recommendations lead to real improvement.
            </p>
            <p className="hr-office-text">
              The office also helps the school prepare for accreditation and other evaluations. Through this work, it encourages a culture of excellence and shared responsibility among everyone in the DWSSII community.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ===== QA FUNCTIONS ===== */}
      <section className="hr-section hr-tinted">
        <motion.div className="hr-wrap" {...reveal}>
          <header className="hr-header">
            <h2 className="hr-title">What the QA Office Does</h2>
            <p>Core work that supports quality across the school.</p>
          </header>
          <dl className="hr-functions">
            {FUNCTIONS.map((item) => (
              <div key={item.title}>
                <dt>{item.title}</dt>
                <dd>{item.desc}</dd>
              </div>
            ))}
          </dl>
        </motion.div>
      </section>

      {/* ===== QA CYCLE AND AREAS ===== */}
      <section className="hr-section">
        <motion.div className="hr-wrap hr-careers" {...reveal}>
          <div>
            <h2 className="hr-title">The Quality Assurance Cycle</h2>
            <p className="hr-lead">Improvement follows a repeating process.</p>
            <ol className="hr-steps">
              {CYCLE.map((step) => (
                <li key={step.title}>
                  <h3>{step.title}</h3>
                  <p>{step.desc}</p>
                </li>
              ))}
            </ol>
          </div>
          <aside className="hr-requirements">
            <h2 className="hr-title">Areas of Review</h2>
            <p className="hr-lead">Quality reviews commonly look into the following:</p>
            <ul>
              {AREAS.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </aside>
        </motion.div>
      </section>

      {/* ===== QA ACTIVITIES (text only until photos are available) ===== */}
      <section className="hr-section hr-tinted">
        <motion.div className="hr-wrap" {...reveal}>
          <header className="hr-header">
            <h2 className="hr-title">Quality Assurance Activities</h2>
            <p>Working together to review, document, and improve.</p>
          </header>
          <div className="hr-commitments">
            {ACTIVITIES.map((item) => (
              <div key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </section>
    </main>
  );
}