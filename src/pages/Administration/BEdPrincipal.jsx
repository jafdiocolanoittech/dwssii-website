import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import principalPhoto from "../../assets/director's council/profile/principal2.png";

/* ---------- EDIT YOUR PRINCIPAL'S OFFICE CONTENT HERE ---------- */

const FUNCTIONS = [
  { title: 'Curriculum and Instruction', desc: 'Overseeing the delivery of the basic education curriculum and the quality of classroom teaching.' },
  { title: 'Faculty Supervision', desc: 'Guiding, observing, and supporting teachers in their professional growth.' },
  { title: 'Learner Progress', desc: 'Monitoring academic performance and coordinating support for learners who need it.' },
  { title: 'Assessment', desc: 'Seeing to it that tests, grading, and reporting follow school and DepEd policies.' },
  { title: 'School Programs', desc: 'Planning academic activities that support the growth of every learner.' },
  { title: 'Family Partnership', desc: 'Working with parents and school offices on matters affecting learners.' }
];

const CYCLE = [
  { title: 'Plan', desc: 'Academic targets, the school calendar, and teaching assignments are prepared.' },
  { title: 'Teach', desc: 'Teachers carry out lessons and learning activities based on the curriculum.' },
  { title: 'Observe', desc: 'Classes are observed and teachers are given feedback and support.' },
  { title: 'Assess', desc: 'Learner results are reviewed to see strengths and learning gaps.' },
  { title: 'Improve', desc: 'Findings guide interventions, training, and the next round of planning.' }
];

const AREAS = [
  'Grade School',
  'Junior High School',
  'Curriculum and lesson planning',
  'Teaching and learning resources',
  'Learner assessment and records'
];

const ACTIVITIES = [
  { title: 'Faculty Meetings', desc: 'Regular discussion of academic plans, concerns, and updates.' },
  { title: 'Classroom Observation', desc: 'Visits that help teachers strengthen their teaching practice.' },
  { title: 'Teacher Development', desc: 'Training and learning sessions for faculty members.' },
  { title: 'Parent Conferences', desc: 'Conversations with families about learner progress.' }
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

export default function BEdPrincipal() {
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
            <h1>Basic Education Principal</h1>
            <p className="tagline">Leading Teaching and Learning</p>
          </motion.div>
        </div>
      </section>

      {/* ===== PRINCIPAL ===== */}
      <section className="bed-office-section">
        <div className="bed-office-grid">
          <motion.div className="bed-office-images-col" {...reveal}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
              
              {/* Click the photo to open the Principal's profile */}
              <Link to="/administration/principal" className="bed-office-img-link" aria-label="View the profile of Grace A. Arguelles">
                <div className="bed-office-img-wrapper" style={{ background: 'var(--bg-neutral)' }}>
                  <img src={principalPhoto} alt="Grace A. Arguelles, Basic Education Principal" className="bed-office-img" />
                </div>
              </Link>
              
              <div className="bed-person-info" style={{ marginTop: '16px', alignItems: 'center' }}>
                <h4 className="bed-person-name">Grace A. Arguelles</h4>
                <span className="bed-person-title">Basic Education Principal</span>
              </div>

              <Link to="/administration/principal" className="bed-credentials-btn">
                View Credentials
              </Link>
            </div>
          </motion.div>

          <motion.div className="bed-office-content-col" {...reveal}>
            <p className="bed-office-text">
              The <strong>Office of the Basic Education Principal of Divine Word School of Semirara Island, Inc. (DWSSII)</strong> leads the academic life of the Grade School and Junior High School.
            </p>
            <p className="bed-office-text">
              The office works with teachers, learners, and parents to provide quality education rooted in Christian values and guided by the school’s vision and mission.
            </p>
            <p className="bed-office-text">
              It sees to it that instruction, assessment, and school programs support the growth of every learner, and that teachers receive the guidance they need to do their work well.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ===== FUNCTIONS ===== */}
      <section className="bed-section bed-tinted">
        <motion.div className="bed-wrap" {...reveal}>
          <header className="bed-header">
            <h2 className="bed-title">What the Principal’s Office Does</h2>
            <p>Core work that supports teaching and learning.</p>
          </header>
          <dl className="bed-functions">
            {FUNCTIONS.map((item) => (
              <div key={item.title}>
                <dt>{item.title}</dt>
                <dd>{item.desc}</dd>
              </div>
            ))}
          </dl>
        </motion.div>
      </section>

      {/* ===== CYCLE AND AREAS ===== */}
      <section className="bed-section">
        <motion.div className="bed-wrap bed-careers" {...reveal}>
          <div>
            <h2 className="bed-title">The Instructional Cycle</h2>
            <p className="bed-lead">Improvement follows a repeating process.</p>
            <ol className="bed-steps">
              {CYCLE.map((step) => (
                <li key={step.title}>
                  <h3>{step.title}</h3>
                  <p>{step.desc}</p>
                </li>
              ))}
            </ol>
          </div>
          <aside className="bed-requirements">
            <h2 className="bed-title">Areas of Supervision</h2>
            <p className="bed-lead">The office looks after the following:</p>
            <ul>
              {AREAS.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </aside>
        </motion.div>
      </section>

      {/* ===== ACTIVITIES ===== */}
      <section className="bed-section bed-tinted">
        <motion.div className="bed-wrap" {...reveal}>
          <header className="bed-header">
            <h2 className="bed-title">Academic Activities</h2>
            <p>Working together for better learning.</p>
          </header>
          <div className="bed-commitments">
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