import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

import bus1 from '../../assets/transportation/a95c926e-8c39-4df1-9f01-ccc26ed5dacf.jpeg';
import bus2 from '../../assets/transportation/415b62a2-62bf-48d5-935e-345e6814e9d5.jpeg';

const fadeInUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] } }
};

const REMINDERS = [
  'Be at the pick-up point early and wait away from the road.',
  'Stay seated while the bus is moving.',
  'Keep your head and hands inside the windows.',
  'Wait for a complete stop before getting off, and look both ways before crossing.'
];

export default function Transportation() {
  const heroRef = useRef(null);

  // Scroll-linked hero shrink effect (same as the SAO page)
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
            <h1>Transportation</h1>
            <p className="tagline">School Transport Services</p>
          </motion.div>
        </div>
      </section>

      <section className="trn-page">
        <div className="trn-intro">
          <h2>Getting our school community there and home again.</h2>
          <p>
            The Transportation Office manages the school's transport services, serving students, teachers, and school personnel as they travel to and from campus safely and on time.
          </p>
        </div>

        <motion.img
          className="trn-feature-photo"
          src={bus1}
          alt="School bus of Divine Word School of Semirara Island"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
        />

        <motion.div
          className="trn-split"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
        >
          <img src={bus2} alt="School transport vehicle of Divine Word School of Semirara Island" />
          <div className="trn-panel">
            <h2>When you ride</h2>
            <ul>
              {REMINDERS.map((r) => <li key={r}>{r}</li>)}
            </ul>
          </div>
        </motion.div>
      </section>
    </main>
  );
}