import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import als1Image from '../../assets/images/als1.jpg';
import als2Image from '../../assets/images/als2.jpg';

// ALS Activity Photos (one per activity; add or remove as needed)
import a1 from '../../assets/als/2d15db83-b799-4fe4-8a60-fc2718c25baf.jpeg';
import a2 from '../../assets/als/6dd1d3af-51b0-4ee5-83de-56b57bd6c570.jpeg';
import a3 from '../../assets/als/7f204b00-7a5e-4de9-9878-52cbdf7b8fdf.jpeg';
import a4 from '../../assets/als/9efda450-7639-4630-8680-97afbe73b704.jpeg';
import a5 from '../../assets/als/67c6b171-3571-4d6b-81be-0abde815d1ba.jpeg';
import a6 from '../../assets/als/95dcbc03-c28b-41f8-be19-ab7f61ca5b7b.jpeg';

/* ---------- EDIT YOUR CONTENT HERE ---------- */

const PROGRAMS = [
  { title: 'Basic Literacy Program', desc: 'Helps learners build reading, writing, and numeracy skills so they can take part confidently in daily life and further learning.' },
  { title: 'Accreditation and Equivalency', desc: 'Prepares learners for the A&E Test, which recognizes their learning and certifies elementary or junior high school equivalency.' },
  { title: 'Learner-Centered Modules', desc: 'Uses flexible modules and facilitated sessions that fit the pace, schedule, and needs of each learner.' },
  { title: 'Life and Livelihood Skills', desc: 'Builds practical skills and good values that prepare learners for work, community life, and continuing education.' },
  { title: 'Guidance and Support', desc: 'Keeps learners encouraged through regular facilitation, follow-up, and the support of the school community.' },
  { title: 'Values Formation', desc: 'Forms learners in the Divine Word mission and the values of Vivere Verbum Integritate.' }
];

const PATHWAY = [
  { stage: 'Enrollment', detail: 'Learners register with the ALS office and meet with the coordinator or facilitator.' },
  { stage: 'Assessment', detail: 'A learning assessment helps identify the learner\u2019s current level and the right place to start.' },
  { stage: 'Learning Sessions', detail: 'Learners study through modules and facilitated sessions on a flexible schedule.' },
  { stage: 'Examination', detail: 'Learners take the appropriate assessment to show what they have learned.' },
  { stage: 'Certification', detail: 'Successful learners receive recognition that opens the way to further education and work.' }
];

// Placeholder activities: replace titles and descriptions with real details
const ACTIVITIES = [
  { img: a1, title: 'Learner Orientation', desc: 'New learners meet the ALS team, tour the learning space, and learn how the program works.' },
  { img: a2, title: 'Facilitated Learning Sessions', desc: 'Guided sessions on modules in literacy, numeracy, and the core learning strands.' },
  { img: a3, title: 'Review for the A&E Test', desc: 'Focused review and practice exams to prepare learners for accreditation and equivalency.' },
  { img: a4, title: 'Life and Livelihood Skills Workshop', desc: 'Hands-on training in practical skills that prepare learners for work and community life.' },
  { img: a5, title: 'Values Formation and Recollection', desc: 'Reflection and formation activities rooted in the Divine Word mission.' },
  { img: a6, title: 'Community Outreach', desc: 'Learners and personnel take part in school and community service activities.' }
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

export default function ALS() {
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
            <h1>Alternative Learning System</h1>
            <p className="tagline">Empowering Communities Through Accessible Education</p>
          </motion.div>
        </div>
      </section>

      {/* ===== ALS PERSONNEL ===== */}
      <section className="hr-office-section">
        <div className="hr-office-grid">
          <motion.div
            className="hr-office-images-col"
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {/* Person 1: ALS Coordinator (Left) */}
            <div className="hr-person-row hr-pic-left">
              <div className="hr-office-img-wrapper">
                <img src={als1Image} alt="Claudine A. Oliveros - ALS Coordinator" className="hr-office-img" />
              </div>
              <div className="hr-person-info">
                <h4 className="hr-person-name">Claudine A. Oliveros, LPT</h4>
                <span className="hr-person-title">ALS Coordinator</span>
              </div>
            </div>

            {/* Person 2: ALS Learning Facilitator (Right) */}
            <div className="hr-person-row hr-pic-right">
              <div className="hr-office-img-wrapper">
                <img src={als2Image} alt="Shanley Blanche S. Taglucop - ALS Learning Facilitator" className="hr-office-img" />
              </div>
              <div className="hr-person-info">
                <h4 className="hr-person-name">Shanley Blanche S. Taglucop, LPT</h4>
                <span className="hr-person-title">ALS Learning Facilitator</span>
              </div>
            </div>
          </motion.div>

          <motion.div className="hr-office-content-col" {...reveal}>
            <p className="hr-office-text">
              The <strong>Alternative Learning System (ALS)</strong> of <strong>Divine Word School of Semirara Island, Inc. (DWSSII)</strong> opens the door to learning for out-of-school youth and adults who wish to continue their education. Many learners have had to pause their studies because of work, family responsibilities, financial difficulties, or other circumstances. Through ALS, DWSSII gives them another opportunity to return to learning, complete what they started, and work toward their goals.
            </p>
            <p className="hr-office-text">
              Rooted in the mission of the Society of the Divine Word (SVD) and the school’s philosophy as a <strong>“Center of Learning and New Discovery in the Pursuit of Truth and Wisdom,”</strong> DWSSII ALS offers flexible and learner-centered education. Learning modules and facilitated sessions are designed to respond to the needs, pace, and schedule of each learner, so that studies can fit alongside responsibilities at home, at work, and in the community.
            </p>
            <p className="hr-office-text">
              The program helps learners strengthen their reading, writing, and numeracy skills, develop practical life and livelihood skills, and prepare for the Accreditation and Equivalency (A&amp;E) Test. These experiences build the knowledge and confidence they need to pursue further studies, seek better employment opportunities, and take an active part in the life of their families and communities.
            </p>
            <p className="hr-office-text">
              Beyond academic preparation, DWSSII ALS is committed to the formation of the whole person. Guided by the <strong>CHIMES</strong> values of Christ-centeredness, Harmony with Nature, Integrity, Mission-Heartedness, Excellence, and Servant Leadership, the program encourages learners to grow in character and to use what they learn in the service of others. In this way, ALS extends the educational mission of DWSSII to more members of the Semirara Island community.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ===== PROGRAMS ===== */}
      <section className="hr-section hr-tinted">
        <motion.div className="hr-wrap" {...reveal}>
          <header className="hr-header">
            <h2 className="hr-title">Programs and Learning Opportunities</h2>
            <p>Flexible education for out-of-school youth and adults</p>
          </header>
          <dl className="hr-functions">
            {PROGRAMS.map((item) => (
              <div key={item.title}>
                <dt>{item.title}</dt>
                <dd>{item.desc}</dd>
              </div>
            ))}
          </dl>
        </motion.div>
      </section>

      {/* ===== LEARNING PATHWAY ===== */}
      <section className="hr-section">
        <motion.div className="hr-wrap" {...reveal}>
          <header className="hr-header">
            <h2 className="hr-title">Learning Pathway</h2>
            <p>From enrollment to certification</p>
          </header>
          <table className="alx-table">
            <thead>
              <tr>
                <th scope="col">Stage</th>
                <th scope="col">What Happens</th>
              </tr>
            </thead>
            <tbody>
              {PATHWAY.map((row) => (
                <tr key={row.stage}>
                  <th scope="row">{row.stage}</th>
                  <td>{row.detail}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </motion.div>
      </section>

      {/* ===== ACTIVITIES ===== */}
      <section className="hr-section hr-tinted">
        <div className="hr-wrap">
          <motion.header className="hr-header" {...reveal}>
            <span className="alx-label">Our Activities</span>
            <h2 className="hr-title">Learning Activities</h2>
            <p>Learning knows no age or boundaries.</p>
          </motion.header>

          <div className="alx-modules">
            {ACTIVITIES.map((item, i) => (
              <motion.article
                key={item.title}
                className="alx-module"
                tabIndex={0}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: (i % 3) * 0.1 }}
              >
                <img src={item.img} alt={item.title} loading="lazy" />
                <div className="alx-module-caption">
                  <strong>{item.title}</strong>
                  {item.desc}
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}