import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

import secuPhoto from '../../assets/images/secu.png';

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

const SERVICES = [
  { title: 'Campus Patrol', desc: 'Regular rounds across the premises to keep students, staff, and visitors safe.' },
  { title: 'Access Control', desc: 'Verification of IDs and logging of all entries and exits at the gates.' },
  { title: 'Emergency Response', desc: 'Coordination with school officials and local authorities during incidents.' },
  { title: 'Traffic Management', desc: 'Guidance of vehicles during arrival and dismissal to prevent accidents.' },
  { title: 'Incident Records', desc: 'Accurate documentation of concerns, reports, and actions taken.' },
  { title: 'Safety Drills', desc: 'Assistance in fire, earthquake, and lockdown drills for the whole community.' }
];

const PROTOCOLS = [
  { num: '01', title: 'Identify', desc: 'Verify every visitor and confirm authorization before entry.' },
  { num: '02', title: 'Monitor', desc: 'Conduct regular patrols and surveillance to detect risks.' },
  { num: '03', title: 'Respond', desc: 'Take immediate action during incidents using established procedures.' },
  { num: '04', title: 'Report', desc: 'Document events and submit reports to the proper authorities.' },
  { num: '05', title: 'Review', desc: 'Analyze incidents and update protocols to prevent recurrence.' }
];

export default function Security() {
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
      {/* ===== HERO ===== */}
      <section ref={heroRef} className="hero-subpage">
        <div className="container">
          <motion.div initial="hidden" animate="visible" variants={fadeInUp}>
            <h1>Security</h1>
            <p className="tagline">Keeping the Campus Safe and Secure</p>
          </motion.div>
        </div>
      </section>

      {/* ===== CINEMATIC PHOTO ===== */}
      <section className="sec-hero-photo">
        <motion.div className="sec-hero-frame" {...reveal}>
          <img src={secuPhoto} alt="Divine Word School of Semirara Security" />
        </motion.div>
      </section>

      {/* ===== MAIN DESCRIPTION ===== */}
      <section className="sec-intro">
        <div className="sec-intro-inner">
          <motion.div {...reveal}>
            <h2 className="sec-intro-title">Safety First, Always</h2>
            <div className="sec-ornament" />
          </motion.div>

          <motion.div className="sec-intro-text" {...reveal}>
            <p>
              The Security team of Divine Word School of Semirara Island, Inc. is responsible for protecting every student, faculty member, staff, and visitor on campus. Through daily patrols, gate monitoring, and close coordination with school administrators and local authorities, the team ensures that learning and work continue without disruption.
            </p>
            <p>
              Beyond response, the office also prepares the community for emergencies. Fire drills, earthquake drills, and lockdown procedures are conducted regularly so that everyone knows what to do when it matters most.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ===== SERVICES ===== */}
      <section className="sec-services">
        <div className="sec-services-inner">
          <motion.div className="sec-services-head" {...reveal}>
            <h2 className="sec-services-title">Core Services</h2>
            <div className="sec-ornament" />
            <p className="sec-services-lead">The essential functions that keep the campus protected and orderly.</p>
          </motion.div>

          <div className="sec-services-grid">
            {SERVICES.map((item, i) => (
              <motion.div key={item.title} className="sec-service-card" {...reveal} transition={{ delay: i * 0.08 }}>
                <div className="sec-service-num">{String(i + 1).padStart(2, '0')}</div>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== PROTOCOLS ===== */}
      <section className="sec-protocols">
        <div className="sec-protocols-inner">
          <motion.div className="sec-protocols-head" {...reveal}>
            <h2 className="sec-protocols-title">Security Protocol</h2>
            <div className="sec-ornament" />
          </motion.div>

          <div className="sec-protocols-list">
            {PROTOCOLS.map((item) => (
              <motion.div key={item.num} className="sec-protocol-row" {...reveal}>
                <div className="sec-protocol-num">{item.num}</div>
                <div className="sec-protocol-body">
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CLOSING ===== */}
      <section className="sec-closing">
        <div className="sec-closing-inner">
          <motion.blockquote {...reveal}>
            <p>
              "A safe campus is a shared responsibility — built on vigilance, discipline, and care for one another."
            </p>
            <cite>— Divine Word School of Semirara, Inc.</cite>
          </motion.blockquote>
        </div>
      </section>
    </main>
  );
}