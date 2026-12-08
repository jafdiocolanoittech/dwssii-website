import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

import secuPhoto from '../../assets/images/secu.png';

import photo1 from '../../assets/security/12fe3dec-1686-4731-b784-ae82e7fa9147.jpeg';
import photo2 from '../../assets/security/0368b3fd-0677-41d9-8c37-332d2b598971.jpeg';
import photo3 from '../../assets/security/779ac4eb-8069-429b-844d-33aa0b69ba86.jpeg';
import photo4 from '../../assets/security/e36f1080-6eaa-46ca-adbc-19c7ed31175d.jpeg';
import photo5 from '../../assets/security/e65ee0fa-5cc9-450c-904a-bb45a37fa132.jpeg';
import photo6 from '../../assets/security/edfda58d-f62f-49eb-9fb1-269b17e9f3ee.jpeg';
import photo7 from '../../assets/security/ff1bda7e-664a-4fa0-90bc-aa0da359af13.jpeg';
import photo8 from '../../assets/security/2a53defe-dffc-4dfe-abec-9bd5354b14d3.jpeg';

const SCHOOL_NAME = 'Divine Word School of Semirara Island, Inc.';

// Edit each "alt" to describe what the photo actually shows.
const GALLERY = [
  { src: photo1, alt: 'Campus security photo 1' },
  { src: photo2, alt: 'Campus security photo 2' },
  { src: photo3, alt: 'Campus security photo 3' },
  { src: photo4, alt: 'Campus security photo 4' },
  { src: photo5, alt: 'Campus security photo 5' },
  { src: photo6, alt: 'Campus security photo 6' },
  { src: photo7, alt: 'Campus security photo 7' },
  { src: photo8, alt: 'Campus security photo 8' }
];

const fadeInUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.08, ease: [0.25, 0.46, 0.45, 0.94] }
  })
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

const EMERGENCIES = [
  {
    title: 'Fire',
    steps: ['Alert others and sound the alarm.', 'Leave calmly using the nearest safe exit.', 'Go to the assembly area and do not go back inside.']
  },
  {
    title: 'Earthquake',
    steps: ['Drop, cover, and hold on.', 'Stay away from windows and falling objects.', 'When the shaking stops, evacuate to open ground.']
  },
  {
    title: 'Lockdown',
    steps: ['Go inside the nearest room and lock the door.', 'Stay quiet, out of sight, and away from windows.', 'Wait for the all-clear from school officials.']
  }
];

const PROTOCOLS = [
  { num: '01', title: 'Identify', desc: 'Verify every visitor and confirm authorization before entry.' },
  { num: '02', title: 'Monitor', desc: 'Conduct regular patrols and surveillance to detect risks.' },
  { num: '03', title: 'Respond', desc: 'Take immediate action during incidents using established procedures.' },
  { num: '04', title: 'Report', desc: 'Document events and submit reports to the proper authorities.' },
  { num: '05', title: 'Review', desc: 'Analyze incidents and update protocols to prevent recurrence.' }
];

const REMINDERS = [
  'Wear your school ID at all times inside the campus.',
  'Visitors must register at the gate before entering.',
  'Report suspicious persons or objects to the guard on duty.',
  'Follow traffic guidance during arrival and dismissal.',
  'Know the exits and assembly area nearest your room.',
  'Take every safety drill seriously.'
];

export default function Security() {
  const heroRef = useRef(null);
  const [active, setActive] = useState(null); // index of the opened photo
  const isOpen = active !== null;

  const step = (dir) => setActive((i) => (i + dir + GALLERY.length) % GALLERY.length);

  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;

    let frame = 0;
    const update = () => {
      const shrink = parseFloat(getComputedStyle(hero).getPropertyValue('--hero-shrink')) || 180;
      const p = Math.min(Math.max(window.scrollY / shrink, 0), 1);
      hero.style.setProperty('--p', p.toFixed(3));
      frame = 0;
    };

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', update);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', update);
    };
  }, []);

  // Keyboard controls and scroll lock for the photo viewer
  useEffect(() => {
    if (!isOpen) return;

    const onKey = (e) => {
      if (e.key === 'Escape') setActive(null);
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'ArrowLeft') step(-1);
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [isOpen]);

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
          <img src={secuPhoto} alt={`Security at ${SCHOOL_NAME}`} />
          <div className="sec-pillars">
            <span>Vigilance</span>
            <span>Discipline</span>
            <span>Care</span>
          </div>
        </motion.div>
      </section>

      {/* ===== MAIN DESCRIPTION ===== */}
      <section className="sec-intro">
        <div className="sec-intro-inner">
          <motion.div {...reveal}>
            <span className="sec-eyebrow">Campus Safety</span>
            <h2 className="sec-title">Safety First, Always</h2>
            <div className="sec-ornament" />
          </motion.div>

          <motion.div className="sec-intro-text" {...reveal}>
            <p>
              The Security team of {SCHOOL_NAME} is responsible for protecting every student, faculty member, staff, and visitor on campus. Through daily patrols, gate monitoring, and close coordination with school administrators and local authorities, the team ensures that learning and work continue without disruption.
            </p>
            <p>
              Beyond response, the office also prepares the community for emergencies. Fire drills, earthquake drills, and lockdown procedures are conducted regularly so that everyone knows what to do when it matters most.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ===== SERVICES ===== */}
      <section className="sec-section sec-section--tint">
        <div className="sec-wrap">
          <motion.div className="sec-head" {...reveal}>
            <h2 className="sec-title">Core Services</h2>
            <div className="sec-ornament" />
            <p className="sec-lead">The essential functions that keep the campus protected and orderly.</p>
          </motion.div>

          <div className="sec-services-grid">
            {SERVICES.map((item, i) => (
              <motion.div key={item.title} {...reveal} custom={i}>
                <div className="sec-service-card">
                  <div className="sec-service-num">{String(i + 1).padStart(2, '0')}</div>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== GALLERY ===== */}
      <section className="sec-section">
        <div className="sec-wrap sec-wrap--wide">
          <motion.div className="sec-head" {...reveal}>
            <h2 className="sec-title">Security in Action</h2>
            <div className="sec-ornament" />
            <p className="sec-lead">A look at how we keep our school safe. Select a photo to enlarge it.</p>
          </motion.div>

          <div className="sec-gallery">
            {GALLERY.map((photo, i) => (
              <motion.button
                type="button"
                key={photo.src}
                className="sec-gallery-item"
                onClick={() => setActive(i)}
                aria-label={`Enlarge: ${photo.alt}`}
                {...reveal}
                custom={i % 4}
              >
                <img src={photo.src} alt={photo.alt} loading="lazy" />
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* ===== EMERGENCY GUIDE ===== */}
      <section className="sec-section sec-emergency">
        <div className="sec-wrap">
          <motion.div className="sec-head" {...reveal}>
            <h2 className="sec-title">In an Emergency</h2>
            <div className="sec-ornament" />
            <p className="sec-lead">Stay calm, follow your teacher or the guard on duty, and remember these steps.</p>
          </motion.div>

          <div className="sec-emergency-grid">
            {EMERGENCIES.map((item, i) => (
              <motion.div key={item.title} className="sec-emergency-card" {...reveal} custom={i}>
                <h3>{item.title}</h3>
                <ol>
                  {item.steps.map((s) => <li key={s}>{s}</li>)}
                </ol>
              </motion.div>
            ))}
          </div>

          <p className="sec-hotline">
            National Emergency Hotline: <a href="tel:911">911</a>
          </p>
        </div>
      </section>

      {/* ===== PROTOCOLS ===== */}
      <section className="sec-section">
        <div className="sec-wrap sec-wrap--narrow">
          <motion.div className="sec-head" {...reveal}>
            <h2 className="sec-title">Security Protocol</h2>
            <div className="sec-ornament" />
          </motion.div>

          <div>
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

      {/* ===== SAFETY REMINDERS ===== */}
      <section className="sec-section sec-section--tint">
        <div className="sec-wrap sec-wrap--narrow">
          <motion.div className="sec-head" {...reveal}>
            <h2 className="sec-title">Safety Reminders</h2>
            <div className="sec-ornament" />
          </motion.div>

          <motion.ul className="sec-reminders" {...reveal}>
            {REMINDERS.map((r) => <li key={r}>{r}</li>)}
          </motion.ul>
        </div>
      </section>

      {/* ===== CLOSING ===== */}
      <section className="sec-closing">
        <div className="sec-closing-inner">
          <motion.blockquote {...reveal}>
            <p>A safe campus is a shared responsibility — built on vigilance, discipline, and care for one another.</p>
            <cite>— {SCHOOL_NAME}</cite>
          </motion.blockquote>
        </div>
      </section>

      {/* ===== PHOTO VIEWER ===== */}
      {isOpen && (
        <div className="sec-lightbox" role="dialog" aria-modal="true" aria-label="Photo viewer" onClick={() => setActive(null)}>
          <img src={GALLERY[active].src} alt={GALLERY[active].alt} onClick={(e) => e.stopPropagation()} />
          <button type="button" className="sec-lb-btn sec-lb-close" aria-label="Close" autoFocus>×</button>
          <button type="button" className="sec-lb-btn sec-lb-prev" aria-label="Previous photo" onClick={(e) => { e.stopPropagation(); step(-1); }}>‹</button>
          <button type="button" className="sec-lb-btn sec-lb-next" aria-label="Next photo" onClick={(e) => { e.stopPropagation(); step(1); }}>›</button>
        </div>
      )}
    </main>
  );
}