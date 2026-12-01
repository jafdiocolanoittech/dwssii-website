import { useCallback, useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// Personnel Image
import officerImage from '../../assets/images/sbqrto.png';

// SBQRT Photos
import qr1 from '../../assets/sbqrt/926070739_1645779590927237_1591087556564606097_n.jpg';
import qr2 from '../../assets/sbqrt/927887192_971233195810621_1915690336266741396_n.jpg';
import qr3 from '../../assets/sbqrt/929411281_2067988667238243_3731848265950385519_n.jpg';
import qr4 from '../../assets/sbqrt/930672619_29830425676551685_8859358491428387280_n.jpg';
import qr5 from '../../assets/sbqrt/932765849_3393829040800734_5167347083428757303_n.jpg';
import qr6 from '../../assets/sbqrt/934819131_1675132850824466_8914566185763034863_n.jpg';
import qr7 from '../../assets/sbqrt/918896212_969549319316186_5476552095600345684_n.jpg';
import qr8 from '../../assets/sbqrt/919268502_3443603419143291_2065185733317386701_n.jpg';
import qr9 from '../../assets/sbqrt/920786956_1679249980658607_8186518380012279301_n.jpg';
import qr10 from '../../assets/sbqrt/923836933_29162012740133971_6098019397820628883_n.jpg';
import qr11 from '../../assets/sbqrt/924411617_2320736438704474_3696914925196586677_n.jpg';
import qr12 from '../../assets/sbqrt/925482586_1868194187539907_4205305044595625417_n.jpg';

/* ---------- EDIT YOUR CONTENT AND PHOTO ORDER HERE ---------- */

const featurePhoto = qr1;

const HOW_WE_WORK = [
  { title: 'Before an Emergency', desc: 'The team prepares the school ahead of time. Evacuation routes and assembly areas are identified, first aid kits and emergency equipment are kept in good condition, and contact numbers are kept up to date. Drills and orientations give learners and personnel a chance to practice what to do.' },
  { title: 'During an Emergency', desc: 'Members move to their assigned tasks. They give first aid, guide learners and personnel along safe routes, take a headcount at the assembly area, and send accurate reports to the administration. Responders are called in whenever more help is needed.' },
  { title: 'After an Emergency', desc: 'When it is safe, the team helps account for everyone, looks out for injuries and damage, and supports the school as classes and activities return to normal.' },
  { title: 'Learning from Every Incident', desc: 'Each incident is documented and talked over with the administration. What the team learns is carried into the next preparation, so the school\u2019s response keeps improving.' }
];

const SAFETY_GUIDES = [
  { hazard: 'Earthquake', advice: 'Drop, cover, and hold on. Stay away from windows and falling objects. When the shaking stops, evacuate calmly.' },
  { hazard: 'Fire', advice: 'Alert others and activate the alarm. Leave at once and stay low if there is smoke. Never go back inside a burning building.' },
  { hazard: 'Typhoon and Flood', advice: 'Follow PAGASA and school advisories. Avoid floodwaters and fallen power lines. Keep an emergency bag ready.' },
  { hazard: 'Tsunami', advice: 'After a strong or long earthquake near the coast, move to higher ground at once without waiting for a warning. Return only when authorities say it is safe.' }
];

// Team activities photos (the first photo is shown wider)
const GALLERY = [qr2, qr3, qr4, qr5, qr6, qr7, qr8, qr9, qr10, qr11, qr12];

const ALL_PHOTOS = [featurePhoto, ...GALLERY];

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

export default function SBQRT() {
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
      <button type="button" className={`qr-photo ${className}`} onClick={() => setActiveIndex(index)} aria-label={`View photo ${index + 1}`}>
        <img src={photo} alt={`SBQRT activity ${index + 1}`} loading="lazy" />
      </button>
    );
  };

  return (
    <main className="subpage">
      {/* Hero Subpage */}
      <section ref={heroRef} className="hero-subpage">
        <div className="container">
          <motion.div initial="hidden" animate="visible" variants={fadeInUp}>
            <h1>School-Based Quick Response Team</h1>
            <p className="tagline">Disaster Preparedness and Emergency Response</p>
          </motion.div>
        </div>
      </section>

      {/* ===== ABOUT ===== */}
      <section className="qr-section">
        <div className="qr-wrap qr-about">
          <motion.div {...reveal}>
            <p className="qr-text">
              The <strong>School-Based Quick Response Team (SBQRT)</strong> of Divine Word School of Semirara Island, Inc. (DWSSII) looks after the safety of learners, personnel, and visitors during emergencies and disasters.
            </p>
            <p className="qr-text">
              Its members help the school prepare for hazards, respond when incidents happen, and assist in recovery afterward. This work forms part of the school's disaster risk reduction and management program, guided by Republic Act 10121, the Philippine Disaster Risk Reduction and Management Act of 2010.
            </p>
          </motion.div>
          <motion.div {...reveal}>{photoButton(featurePhoto, 'qr-feature')}</motion.div>
        </div>
      </section>

      {/* ===== SBQRT OFFICER ===== */}
      <section className="qr-officer">
        <div className="qr-wrap">
          <motion.div className="qr-officer-grid" {...reveal}>
            <figure className="qr-officer-figure">
              <div className="qr-officer-img-wrapper">
                <img src={officerImage} alt="Rodesto E. Fernandez, SBQRT Officer" />
              </div>
              <figcaption>
                <strong>Rodesto E. Fernandez, MAEd-Fil</strong>
                <span>SAC - Filipino / SBQRT Officer</span>
              </figcaption>
            </figure>
            <div className="qr-officer-content">
              <p className="qr-text">
                The SBQRT is led by Mr. Rodesto E. Fernandez, who works closely with the school administration, personnel, learners, and community partners. Under his guidance, the team treats safety as something the whole school shares, and not only its members.
              </p>
              <p className="qr-text">
                Members are organized with assigned tasks, so everyone already knows their part when something happens. The team also keeps a working relationship with barangay officials, the local disaster risk reduction and management office, and health personnel, so help is easy to reach when it is needed.
              </p>
              <p className="qr-text">
                Safety is also taught by example. Learners and personnel see the team act calmly and follow procedures, which helps build the same habits across the school.
              </p>
              <div className="qr-officer-highlight">
                <p>
                  Through the SBQRT, DWSSII works toward a school community that is prepared, alert, and ready to help one another, where the safety of every learner and member of the personnel is a shared responsibility.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ===== HOW THE TEAM WORKS ===== */}
      <section className="qr-section">
        <motion.div className="qr-wrap" {...reveal}>
          <h2 className="qr-title qr-title-ruled">How the Team Works</h2>
          <div className="qr-duties">
            {HOW_WE_WORK.map((item) => (
              <div key={item.title} className="qr-duty">
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* ===== TEAM ACTIVITIES ===== */}
      <section className="qr-section qr-tinted">
        <div className="qr-wrap">
          <motion.h2 className="qr-title qr-title-ruled" {...reveal}>Team Activities</motion.h2>
          <div className="qr-gallery">
            {GALLERY.map((photo) => (
              <div key={photo} className="qr-tile">{photoButton(photo, 'qr-tile-photo')}</div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== EMERGENCY GUIDE ===== */}
      <section className="qr-section">
        <motion.div className="qr-wrap" {...reveal}>
          <h2 className="qr-title qr-title-ruled">Emergency Preparedness Guide</h2>
          <table className="qr-table">
            <thead>
              <tr>
                <th scope="col">Emergency</th>
                <th scope="col">What to Do</th>
              </tr>
            </thead>
            <tbody>
              {SAFETY_GUIDES.map((guide) => (
                <tr key={guide.hazard}>
                  <th scope="row">{guide.hazard}</th>
                  <td>{guide.advice}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="qr-hotline">National Emergency Hotline: <a href="tel:911">911</a></p>
        </motion.div>
      </section>

      {/* ===== LIGHTBOX ===== */}
      <AnimatePresence>
        {isOpen && (
          <motion.div className="qr-lightbox" role="dialog" aria-modal="true" aria-label="Photo viewer" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={close}>
            <button ref={closeRef} type="button" className="qr-lb-btn qr-lb-close" onClick={close} aria-label="Close">×</button>
            <button type="button" className="qr-lb-btn qr-lb-prev" onClick={(e) => { e.stopPropagation(); step(-1); }} aria-label="Previous photo">‹</button>
            <img src={ALL_PHOTOS[activeIndex]} alt={`SBQRT activity ${activeIndex + 1}`} onClick={(e) => e.stopPropagation()} />
            <button type="button" className="qr-lb-btn qr-lb-next" onClick={(e) => { e.stopPropagation(); step(1); }} aria-label="Next photo">›</button>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}