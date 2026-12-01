import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

// Personnel Images
import it1Image from '../../assets/images/it1.jpg';
import it2Image from '../../assets/images/it2.png';

// IT Infrastructure & Activities Images
import itActivity1 from '../../assets/it/1.jpg';
import itActivity2 from '../../assets/it/69a7ffab-2da2-495f-8a73-460049bb3fec.jpeg';
import itActivity3 from '../../assets/it/206ed44f-8464-4934-bd77-8367a6c7d6ee.jpeg';
import itActivity4 from '../../assets/it/563694218_1285360846700874_7826766043392558310_n.jpg';
import itActivity5 from '../../assets/it/669672781_816769778163164_8939583596678891814_n.jpg';
import itActivity6 from '../../assets/it/db464c7f-a4bf-4e16-b865-2e0922983f8b.jpeg';

const fadeInUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] } }
};

const IT_SERVICES = [
  { num: '01', title: 'Learning Management System', desc: 'Students and teachers use this to check assignments, submit work, and see grades. It is where most of the digital learning happens.' },
  { num: '02', title: 'Student Portal', desc: 'Parents and students log in here to check enrollment status, view academic records, and see financial statements.' },
  { num: '03', title: 'Computer Labs', desc: 'We maintain the school computer labs, making sure they are clean, the internet works, and the software is up to date.' },
  { num: '04', title: 'Technical Support', desc: 'When a teacher cannot connect to the projector or a student cannot access the LMS, we are the ones they call.' },
];

const IT_POLICIES = [
  { title: 'Acceptable Use Policy', desc: 'Rules about how to use the school network and devices responsibly. This covers what is allowed and what is not.' },
  { title: 'Data Privacy', desc: 'We follow the Data Privacy Act of 2012. Student and staff information is kept secure and confidential.' },
];

const IT_ICONS = [
  <path key="lms" d="M2 4h7a3 3 0 0 1 3 3v13a2.5 2.5 0 0 0-2.5-2.5H2zM22 4h-7a3 3 0 0 0-3 3v13a2.5 2.5 0 0 1 2.5-2.5H22z" />,
  <path key="portal" d="M3 5h18v14H3zM9 9a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM6 16c.5-2 5.5-2 6 0M15 10h3M15 14h3" />,
  <path key="lab" d="M3 4h18v12H3zM8 20h8M12 16v4" />,
  <path key="help" d="M4 14v-2a8 8 0 0 1 16 0v2M4 13h3v6H4zM17 13h3v6h-3zM18 19c0 2-3 2-5 2" />
];

export default function ITServices() {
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
    <main className="subpage it-page">
      {/* Hero Subpage */}
      <section ref={heroRef} className="hero-subpage">
        <div className="container">
          <motion.div initial="hidden" animate="visible" variants={fadeInUp}>
            <h1>Information Technology</h1>
            <p className="tagline">Keeping the School Connected and Running</p>
          </motion.div>
        </div>
      </section>

      {/* ===== IT OFFICE & PERSONNEL ===== */}
      <section className="it-office-section">
        <div className="it-office-grid">
          <motion.div
            className="it-office-images-col"
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="it-person-row it-pic-left">
              <div className="it-office-img-wrapper">
                <img src={it1Image} alt="Joko Ali F. Diocolano - IT Specialist" className="it-office-img" />
              </div>
              <div className="it-person-info">
                <h4 className="it-person-name">Joko Ali F. Diocolano</h4>
                <span className="it-person-title">IT Specialist</span>
              </div>
            </div>

            <div className="it-person-row it-pic-right">
              <div className="it-office-img-wrapper">
                <img src={it2Image} alt="Rod Anthony W. Fugoso - IT Technician" className="it-office-img" />
              </div>
              <div className="it-person-info">
                <h4 className="it-person-name">Rod Anthony W. Fugoso</h4>
                <span className="it-person-title">IT Technician</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="it-office-content-col"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
          >
            <p className="it-office-text">
              The IT Office at <strong>Divine Word School of Semirara Island, Inc.</strong> handles the school's computer systems, internet connection, and digital tools. When the internet goes down, when a teacher needs help with the projector, or when a student cannot log in to the LMS, we are the ones who fix it. We work behind the scenes to make sure the technology side of the school runs smoothly so teachers can teach and students can learn without technical problems getting in the way.
            </p>
            <p className="it-office-text">
              We manage the Learning Management System where students submit assignments and check grades. We maintain the computer labs, making sure they are clean and the software works. We also handle the Student Portal where parents can check enrollment and academic records. Most of what we do is invisible when it works well, but when something breaks, we are the first call.
            </p>
            <p className="it-office-text">
              We also help students and staff use technology safely. This means making sure personal data is protected, teaching people how to avoid phishing emails, and keeping the school network secure. We work with different departments to make sure everyone follows the data privacy rules.
            </p>
            <div className="it-office-highlight">
              <p className="it-office-highlight-text">
                If you are having trouble with a computer, cannot access the LMS, or just have a question about school technology, come by the office. We are here to help.
              </p>
            </div>

            <div className="it-office-objectives">
              <h3 className="it-office-objectives-title">What We Focus On</h3>
              <ul className="it-office-objectives-list">
                <li>Keep the school's internet and computer systems working reliably.</li>
                <li>Help teachers, students, and staff when they have technical problems.</li>
                <li>Make sure the digital tools we use actually make things easier, not harder.</li>
                <li>Keep student and staff data safe and follow privacy rules.</li>
              </ul>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ===== IT SERVICES GRID ===== */}
      <section className="it-services-section">
        <div className="container">
          <motion.header
            className="it-section-header"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
          >
            <span className="it-chip">What We Manage</span>
            <h2 className="it-section-title">Systems and Tools</h2>
            <p className="it-section-subtitle"></p>
          </motion.header>

          <div className="it-services-grid">
            {IT_SERVICES.map((service, index) => (
              <motion.div
                key={service.num}
                className="it-service-item"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <article className="it-service-card">
                  <div className="it-service-top">
                    <span className="it-service-icon">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        {IT_ICONS[index]}
                      </svg>
                    </span>
                    <span className="it-service-num">{service.num}</span>
                  </div>
                  <h3 className="it-service-title">{service.title}</h3>
                  <p className="it-service-desc">{service.desc}</p>
                </article>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== IT POLICIES & GOVERNANCE ===== */}
      <section className="it-policy-section">
        <div className="container">
          <motion.header
            className="it-section-header"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
          >
            
            <h2 className="it-section-title">IT Policies</h2>
            <p className="it-section-subtitle"></p>
          </motion.header>

          <div className="it-policy-grid">
            {IT_POLICIES.map((policy, index) => (
              <motion.div
                key={policy.title}
                className="it-policy-card"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeInUp}
                transition={{ delay: index * 0.15 }}
              >
                <h3 className="it-policy-title">{policy.title}</h3>
                <p className="it-policy-desc">{policy.desc}</p>
                <Link to="#" className="it-policy-link">
                  Read More <span aria-hidden="true">→</span>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== IT INFRASTRUCTURE GALLERY ===== */}
      <section className="it-gallery-section">
        <div className="container">
          <motion.header
            className="it-section-header"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
          >
           
            <h2 className="it-section-title">What We Do</h2>
            <p className="it-section-subtitle"></p>
          </motion.header>

          <div className="it-gallery-grid">
            {[itActivity1, itActivity2, itActivity3, itActivity4, itActivity5, itActivity6].map((img, index) => (
              <motion.div
                key={index}
                className="it-gallery-item"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
              >
                <img src={img} alt={`IT Work ${index + 1}`} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}