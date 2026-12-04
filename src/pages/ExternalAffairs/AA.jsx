import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

// Officers photo
import officersImage from '../../assets/images/AA.png';

/* ---------- EDIT YOUR CONTENT HERE ---------- */

const OFFICERS = [
  { position: 'President', name: 'Haris Bastasa' },
  { position: 'Vice President', name: 'Richelle Javier' },
  { position: 'Secretary', name: 'Ericka S. Joy Allen' },
  { position: 'Treasurer', name: 'Daruis Ysug' }
];

const CURRENT_YEAR = '2026\u20132027';

// Past officers: add one block per school year. Example:
// {
//   year: '2025\u20132026',
//   officers: [
//     { position: 'President', name: 'Full Name' },
//     { position: 'Vice President', name: 'Full Name' },
//     { position: 'Secretary', name: 'Full Name' },
//     { position: 'Treasurer', name: 'Full Name' }
//   ]
// }
const PAST_OFFICERS = [];

const HOW_IT_WORKS = [
  'Graduates stay connected with one another and with the school through the association and its officers.',
  'Members take part in school celebrations and gatherings, and are welcomed back to the campus they once called home.',
  'The association lends its time, ideas, and support to the school’s programs whenever its help is needed.',
  'Alumni carry the Divine Word values with them into their families, work, and communities.'
];

const fadeInUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] } }
};

export default function AA() {
  const heroRef = useRef(null);

  // Scroll-linked hero shrink (same as the other pages)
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
            <h1>Alumni Association</h1>
            <p className="tagline">Once a Divinian, Always a Divinian</p>
          </motion.div>
        </div>
      </section>

      {/* ===== OFFICERS + CONTENT ===== */}
      <section className="aa-section">
        <div className="aa-container">
          {/* LEFT: officers photo with names underneath */}
          <motion.div
            className="aa-image-col"
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="aa-image-frame">
              <img
                src={officersImage}
                alt="Officers of the DWSSII Alumni Association"
                className="aa-image"
                decoding="async"
              />
            </div>

            <h3 className="aa-year">Officers {CURRENT_YEAR}</h3>

            <ul className="aa-officers-list">
              {OFFICERS.map((officer) => (
                <li key={officer.position} className="aa-officer-row">
                  <span className="aa-officer-pos">{officer.position}</span>
                  <span className="aa-officer-name">{officer.name}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* RIGHT: content */}
          <motion.div
            className="aa-content-col"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
          >
            <div className="aa-content">
              <p className="aa-text">
                The <strong>Alumni Association</strong> of Divine Word School of Semirara Island, Inc. (DWSSII) brings together the graduates of the school and keeps them connected to one another and to the place where they studied.
              </p>
              <p className="aa-text">
                For many alumni, DWSSII is where they first learned, made lifelong friends, and grew in faith. The association gives them a way to stay close to that community, to celebrate its milestones, and to share in its life long after graduation.
              </p>
              <p className="aa-text">
                Guided by its elected officers, the association also looks for ways to help the school, so that the support that once helped alumni can now be passed on to the learners who follow.
              </p>

              <div className="aa-highlight">
                <p className="aa-highlight-text">
                  Whatever path alumni take, they remain part of the Divinian family, and they carry the school&apos;s motto, <strong><em>Vivere Verbum Integritate</em></strong>, wherever they go.
                </p>
              </div>
            </div>

            <div className="aa-how">
              <h3 className="aa-how-title">How the Association Works</h3>
              <ul className="aa-how-list">
                {HOW_IT_WORKS.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ===== PAST OFFICERS ===== */}
      <section className="aa-past-section">
        <div className="aa-past-container">
          <h2 className="aa-past-title">Past Officers</h2>

          {PAST_OFFICERS.length === 0 ? (
            <p className="aa-past-empty">The names of past officers will be added here.</p>
          ) : (
            <div className="aa-past-grid">
              {PAST_OFFICERS.map((group) => (
                <div key={group.year} className="aa-past-card">
                  <h3 className="aa-year">Officers {group.year}</h3>
                  <ul className="aa-officers-list">
                    {group.officers.map((officer) => (
                      <li key={officer.position + officer.name} className="aa-officer-row">
                        <span className="aa-officer-pos">{officer.position}</span>
                        <span className="aa-officer-name">{officer.name}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}