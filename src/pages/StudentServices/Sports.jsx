import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

import s1 from '../../assets/sports/04b7c5f8-1b3a-468d-af29-d45e51f0a279.jpeg';
import s2 from '../../assets/sports/5a02cc84-f68c-44fa-8a09-a451cc95c7e6.jpeg';
import s3 from '../../assets/sports/6de34a9a-3fab-4203-8af4-1230bcc4f4b1.jpeg';
import s4 from '../../assets/sports/7f8a6944-50fb-4a7c-a170-79ec6f6058ca.jpeg';
import s5 from '../../assets/sports/7ff35e2a-86c0-41ca-b000-a27bc6ba2970.jpeg';
import s6 from '../../assets/sports/21e5ef2b-db46-46f6-83af-8813e639025b.jpeg';
// import s7 from '../../assets/sports/72ad696b-1219-415d-b78e-ad786c78c1df.jpeg';
import s8 from '../../assets/sports/300a69eb-c6c3-42f5-9a70-17008a8e2d35.jpeg';
import s9 from '../../assets/sports/434d9dd9-3212-4165-9bbc-f64f59f78b93.jpeg';
import s10 from '../../assets/sports/465ded4b-c3ad-4d6d-8ff9-6ad9a080838b.jpeg';
import s11 from '../../assets/sports/9142b359-a957-4b22-90bc-1bfd4ad45ed9.jpeg';
import s12 from '../../assets/sports/9612ced5-72af-4641-9301-13a297514c54.jpeg';
import s13 from '../../assets/sports/a9dba3bb-bfbf-4fbc-87c7-2f2cc197bf52.jpeg';
import s14 from '../../assets/sports/ae9a3c43-6762-4c81-910f-3cea158d290c.jpeg';
import s15 from '../../assets/sports/b75be3df-55e6-4a70-8752-e11d4fed3be3.jpeg';
// import s16 from '../../assets/sports/b1992954-11d5-4db9-9f1f-0bd186e022ad.jpeg';
import s17 from '../../assets/sports/c987ad53-d2c7-4292-9615-82b831eab2de.jpeg';
import s18 from '../../assets/sports/e2cc2094-81f4-404a-a434-01a0322ba4fa.jpeg';
import s19 from '../../assets/sports/0f23f5d7-d1ee-4e3b-8615-ba85c87a0eee.jpeg';
import s20 from '../../assets/sports/02af6112-46e8-4cf6-8613-9587436664ab.jpeg';

const fadeInUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] } }
};

// Cover photo
const HERO_IMAGE = s11;

const GALLERY = [s1, s2, s3, s4, s5, s6, s8, s9, s10, s11, s12, s13, s14, s15,  s17, s18, s19, s20];

// Groups photos into rows. A bigger "target" means more (and smaller) photos per row.
function buildRows(ratios, target) {
  const rows = [];
  let row = [];
  let sum = 0;
  ratios.forEach((ratio, i) => {
    row.push(i);
    sum += ratio;
    if (sum >= target) {
      rows.push(row);
      row = [];
      sum = 0;
    }
  });
  // A short last row joins the one above, so no photo gets oversized
  if (row.length) {
    if (rows.length && sum < target * 0.6) rows[rows.length - 1].push(...row);
    else rows.push(row);
  }
  return rows;
}

const getTarget = () => (window.innerWidth <= 768 ? 2 : window.innerWidth <= 1024 ? 3.2 : 4.5);

export default function Sports() {
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const [ratios, setRatios] = useState(() => GALLERY.map(() => 4 / 3)); // width / height of each photo
  const [target, setTarget] = useState(getTarget);

  useEffect(() => {
    const onResize = () => setTarget(getTarget());
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const saveRatio = (i, img) => {
    const ratio = img.naturalWidth / img.naturalHeight;
    setRatios((prev) => (prev[i] === ratio ? prev : prev.map((r, n) => (n === i ? ratio : r))));
  };

  const isOpen = lightboxIndex !== null;
  const closeLightbox = () => setLightboxIndex(null);
  const goNext = () => setLightboxIndex((i) => (i + 1) % GALLERY.length);
  const goPrev = () => setLightboxIndex((i) => (i - 1 + GALLERY.length) % GALLERY.length);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') goNext();
      if (e.key === 'ArrowLeft') goPrev();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  return (
    <main className="subpage">
      {/* ===== HERO (1917x960, photo only, not sticky) ===== */}
      <section
        className="hero hero-subpage sp-hero"
        style={{ '--sp-hero-img': `url(${HERO_IMAGE})` }}
        role="img"
        aria-label="DWSSII student-athletes"
      >
        <h1 className="sp-visually-hidden"></h1>
      </section>

      {/* ===== ABOUT ===== */}
      <section className="sp-about" aria-labelledby="sp-about-heading">
        <div className="sp-wrap sp-about-grid">
          <motion.div
            className="sp-about-text"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
          >
            <span className="sp-eyebrow">About the Office</span>
            <h2 id="sp-about-heading" className="sp-section-title">Sports Office</h2>
            <p className="sp-text">
              The Sports Office of Divine Word School of Semirara Island, Inc. promotes physical
              fitness, sportsmanship, and athletic excellence among all Divinians. Through
              structured training, inter-class competitions, and external tournaments, we help
              student-athletes grow in discipline, teamwork, and character.
            </p>
            <p className="sp-text">
              Guided by the SVD CHIMES core values, we believe sports are a school for life:
              a place to learn humility in victory, resilience in defeat, and service to others.
            </p>
            <ul className="sp-values">
              <li>Sportsmanship</li>
              <li>Teamwork</li>
              <li>Discipline</li>
              <li>Excellence</li>
            </ul>
          </motion.div>

          <motion.div
            className="sp-about-media"
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <img src={s3} alt="DWSSII student-athletes" className="sp-about-img sp-about-img-main" decoding="async" />
            <img src={s4} alt="DWSSII sports activity" className="sp-about-img sp-about-img-accent" decoding="async" />
          </motion.div>
        </div>
      </section>

      {/* ===== GALLERY ===== */}
      <section className="sp-section sp-gallery" aria-labelledby="sp-gallery-heading">
        <div className="sp-wrap">
          <div className="sp-section-header">
             
            <h2 id="sp-gallery-heading" className="sp-section-title">Sports Activities</h2>
            <p className="sp-text sp-section-sub">
              Moments of effort, teamwork, and victory from our student-athletes.
            </p>
          </div>

          <div className="sp-collage">
            {buildRows(ratios, target).map((row) => (
              <div className="sp-collage-row" key={row[0]}>
                {row.map((i) => (
                  <button
                    key={GALLERY[i]}
                    type="button"
                    className="sp-gallery-item"
                    style={{ flex: `${ratios[i]} 1 0`, aspectRatio: ratios[i] }}
                    onClick={() => setLightboxIndex(i)}
                    aria-label={`Open sports photograph ${i + 1} of ${GALLERY.length}`}
                  >
                    <img
                      src={GALLERY[i]}
                      alt={`Sports photograph ${i + 1}`}
                      onLoad={(e) => saveRatio(i, e.currentTarget)}
                      decoding="async"
                    />
                  </button>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== LIGHTBOX ===== */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="sp-lb-overlay"
            role="dialog"
            aria-modal="true"
            aria-label="Sports photo viewer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLightbox}
          >
            <button className="sp-lb-btn sp-lb-close" onClick={(e) => { e.stopPropagation(); closeLightbox(); }} aria-label="Close image viewer">&times;</button>
            <button className="sp-lb-btn sp-lb-prev" onClick={(e) => { e.stopPropagation(); goPrev(); }} aria-label="Previous photograph">&#8249;</button>

            <figure className="sp-lb-figure" onClick={(e) => e.stopPropagation()}>
              <motion.img
                key={lightboxIndex}
                src={GALLERY[lightboxIndex]}
                alt={`Sports photograph ${lightboxIndex + 1} of ${GALLERY.length}`}
                className="sp-lb-image"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.25 }}
              />
              <figcaption className="sp-lb-count">{lightboxIndex + 1} / {GALLERY.length}</figcaption>
            </figure>

            <button className="sp-lb-btn sp-lb-next" onClick={(e) => { e.stopPropagation(); goNext(); }} aria-label="Next photograph">&#8250;</button>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}