import { useRef, useEffect, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// Physical Plant Photos
import ppCover from '../../assets/facilities/physicalplant/gso.png';
import pp1 from '../../assets/facilities/physicalplant/c61e9619-5899-444b-b4d7-47077db9030f.jpeg';
import pp2 from '../../assets/facilities/physicalplant/d97cfe0d-2f7e-4711-b60d-35db7747d30f.jpeg';
import pp3 from '../../assets/facilities/physicalplant/dfb067fe-bee6-499f-98c7-9402a471188c.jpeg';
import pp4 from '../../assets/facilities/physicalplant/e776deeb-4d97-4bcd-9cee-20013d0ab8c3.jpeg';
import pp5 from '../../assets/facilities/physicalplant/e6138a90-dd4a-4bb8-a4b3-3b7781c6cb2b.jpeg';
import pp6 from '../../assets/facilities/physicalplant/1e4ba7fc-eb55-41f4-9327-0b3d7b7966ad.jpeg';
import pp7 from '../../assets/facilities/physicalplant/07e2bd8a-a851-4895-9a10-3fa1a43ce7e7.jpeg';
import pp8 from '../../assets/facilities/physicalplant/7f33581c-2324-4b4e-9da5-6ab81fabd9a6.jpeg';
import pp9 from '../../assets/facilities/physicalplant/25bcfa15-5ed4-437d-9c76-64c130a33f6b.jpeg';
import pp10 from '../../assets/facilities/physicalplant/45e0f76f-1ea1-4022-af23-09c7c3c0d2d4.jpeg';
import pp11 from '../../assets/facilities/physicalplant/58e5d212-af98-45a0-91c5-1fa734d6c653.jpeg';
import pp12 from '../../assets/facilities/physicalplant/98e1e0a8-c99a-4dd4-9637-69b04376ca97.jpeg';
import pp13 from '../../assets/facilities/physicalplant/652f1ce7-f630-43a0-8358-b02e5ac56b03.jpeg';
import pp14 from '../../assets/facilities/physicalplant/656a4fbe-2090-48cc-8c1a-d7065fae5722.jpeg';
import pp15 from '../../assets/facilities/physicalplant/928b71ae-434f-4991-965a-f0fcb8eaa7fd.jpeg';
import pp16 from '../../assets/facilities/physicalplant/1221d0cc-f4ea-4e8d-a51c-e36ffca3d381.jpeg';
import pp17 from '../../assets/facilities/physicalplant/2450d680-fd34-465b-9557-d7e869d69216.jpeg';
import pp18 from '../../assets/facilities/physicalplant/26607ab6-481c-4d92-ac5f-25a7b543f7e9.jpeg';
import pp19 from '../../assets/facilities/physicalplant/a838d524-4129-4dec-94d7-c13edc6f6886.jpeg';
import pp20 from '../../assets/facilities/physicalplant/af1d8e55-2b8e-4909-a600-5f844554f3fa.jpeg';
import pp21 from '../../assets/facilities/physicalplant/b6709de2-311c-4fd3-8dfa-12f7cf36e683.jpeg';
import pp22 from '../../assets/facilities/physicalplant/ba939fa8-e872-4635-8695-e7cd6b255194.jpeg';
import pp23 from '../../assets/facilities/physicalplant/bc2424a1-a2de-4db0-a44f-380c72daa796.jpeg';
import pp24 from '../../assets/facilities/physicalplant/476643442_586197457743921_72466277423035208_n.jpg';
import pp25 from '../../assets/facilities/physicalplant/476788732_586197217743945_1177457282314403710_n.jpg';
import pp26 from '../../assets/facilities/physicalplant/477387406_586197431077257_6135678308580931767_n.jpg';
import pp27 from '../../assets/facilities/physicalplant/477709110_586197214410612_8345381655557603528_n.jpg';
import pp28 from '../../assets/facilities/physicalplant/477713554_586197341077266_3645780152711231253_n.jpg';

/* ---------- EDIT YOUR CONTENT AND PHOTO ORDER HERE ---------- */

// Large photo beside the introduction
const featurePhoto = ppCover;

// Each area shows two photos. Swap the names so photos match the text.
const AREAS = [
  {
    title: 'Building Maintenance and Repair',
    desc: 'Routine inspection, minor repairs, and upkeep of classrooms, offices, roofs, walls, doors, windows, and furniture so that school buildings remain safe and usable.',
    photos: [pp1, pp2]
  },
  {
    title: 'Electrical and Water Systems',
    desc: 'Checking and maintaining lighting, wiring, electric fans, water lines, drainage, and comfort rooms, and attending to reported problems as early as possible.',
    photos: [pp4, pp5]
  },
  {
    title: 'Grounds and Landscaping',
    desc: 'Caring for the school grounds, gardens, pathways, and open spaces to keep the campus clean, green, and welcoming.',
    photos: [pp6, pp7]
  },
  {
    title: 'Cleanliness and Sanitation',
    desc: 'Maintaining the cleanliness of learning areas and common spaces and supporting proper waste segregation and disposal.',
    photos: [pp8, pp9]
  }
];

// Photo gallery (all remaining photos)
const GALLERY = [pp28, pp3, pp10, pp11, pp12, pp13, pp14, pp15, pp16, pp17, pp18, pp19, pp20, pp21, pp22, pp23, pp24, pp25, pp26, pp27];

const GUIDELINES = [
  'Report damaged facilities or equipment to the Physical Plant Office as soon as possible.',
  'Include the exact location and a short description of the problem.',
  'Do not attempt electrical or structural repairs on your own.',
  'Use school facilities responsibly and help keep them clean.'
];

// Lightbox order: introduction, areas, then gallery
const ALL_PHOTOS = [featurePhoto, ...AREAS.flatMap((area) => area.photos), ...GALLERY];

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

// Groups photos into rows that fill the width. Once every photo's shape is known, the photos after the
// first one are reshuffled so each row adds up close to the target and the rows come out an even height.
function buildRows(ratios, target, smart) {
  const rows = [];
  const left = ratios.map((_, i) => i);
  while (left.length) {
    const row = [left.shift()];
    let sum = ratios[row[0]];
    while (left.length && sum < target) {
      let pick = 0;
      if (smart) {
        pick = left.reduce((best, idx, k) => (
          Math.abs(target - (sum + ratios[idx])) < Math.abs(target - (sum + ratios[left[best]])) ? k : best
        ), 0);
        if (Math.abs(target - (sum + ratios[left[pick]])) >= Math.abs(target - sum)) break;
      }
      const idx = left.splice(pick, 1)[0];
      row.push(idx);
      sum += ratios[idx];
    }
    rows.push(row);
  }
  // A short last row joins the one above, so no photo gets oversized
  if (rows.length > 1) {
    const last = rows[rows.length - 1];
    if (last.reduce((t, i) => t + ratios[i], 0) < target * 0.6) rows.pop(), rows[rows.length - 1].push(...last);
  }
  return rows;
}

const getTarget = () => (window.innerWidth <= 600 ? 2 : window.innerWidth <= 900 ? 3.2 : 4.5);

export default function PhysicalPlant() {
  const heroRef = useRef(null);
  const closeRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(null);
  const isOpen = activeIndex !== null;

  const [ratios, setRatios] = useState(() => GALLERY.map(() => 4 / 3)); // width / height of each gallery photo
  const [target, setTarget] = useState(getTarget);
  const [loadedCount, setLoadedCount] = useState(0);
  const loaded = useRef(new Set());

  useEffect(() => {
    const onResize = () => setTarget(getTarget());
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const saveRatio = (i, img) => {
    const ratio = img.naturalWidth / img.naturalHeight;
    if (!loaded.current.has(i)) { loaded.current.add(i); setLoadedCount(loaded.current.size); }
    setRatios((prev) => (prev[i] === ratio ? prev : prev.map((r, n) => (n === i ? ratio : r))));
  };

  const close = useCallback(() => setActiveIndex(null), []);
  const step = useCallback((dir) => {
    setActiveIndex((i) => (i === null ? i : (i + dir + ALL_PHOTOS.length) % ALL_PHOTOS.length));
  }, []);

  // Scroll-linked subpage hero shrink (same as the other pages)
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
      if (!ticking) {
        window.requestAnimationFrame(update);
        ticking = true;
      }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', update);
    };
  }, []);

  // Lightbox keyboard controls and scroll lock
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

  const photoButton = (photo, className) => (
    <button
      type="button"
      className={`pp-photo ${className}`}
      onClick={() => setActiveIndex(ALL_PHOTOS.indexOf(photo))}
      aria-label={`View photo ${ALL_PHOTOS.indexOf(photo) + 1}`}
    >
      <img src={photo} alt={`DWSSII Physical Plant ${ALL_PHOTOS.indexOf(photo) + 1}`} loading="lazy" />
    </button>
  );

  return (
    <main className="subpage pp-root">
      {/* ===== SUBPAGE HERO ===== */}
      <section ref={heroRef} className="hero-subpage">
        <div className="container">
          <motion.div initial="hidden" animate="visible" variants={fadeInUp}>
            <h1>Physical Plant &amp; Maintenance Office</h1>
            <p className="tagline">Maintaining a safe, clean, and conducive campus for the DWSSII community</p>
          </motion.div>
        </div>
      </section>

      {/* ===== INTRODUCTION ===== */}
      <section className="pp-section">
        <div className="pp-wrap pp-intro">
          <motion.div {...reveal}>
            <h2 className="pp-title">Physical Plant</h2>
            <p className="pp-text">
              The <strong>Physical Plant Office of Divine Word School of Semirara Island, Inc. (DWSSII)</strong> maintains the campus facilities and infrastructure to provide a safe, conducive, and excellent learning environment for the DWSSII community.
            </p>
            <p className="pp-text">
              The office looks after the buildings, utilities, grounds, and equipment that support daily school life. Through regular inspection, preventive maintenance, and timely repair, it helps keep every space ready for learning, work, worship, and recreation.
            </p>
            <p className="pp-text">
              It also assists in preparing venues for school activities and works with the different offices and departments in attending to their facility needs.
            </p>
            <div className="pp-highlight">
              <p>
                In the spirit of care for God's creation, we are committed to the responsible use and upkeep of our school resources.
              </p>
            </div>
          </motion.div>
          <motion.div {...reveal}>
            {photoButton(featurePhoto, 'pp-feature')}
          </motion.div>
        </div>
      </section>

      {/* ===== AREAS OF WORK (Alternating Rows) ===== */}
      <section className="pp-section pp-tinted">
        <div className="pp-wrap">
          <motion.h2 className="pp-title pp-center" {...reveal}>Areas of Work</motion.h2>
          {AREAS.map((area, i) => (
            <motion.article key={area.title} className="pp-area" {...reveal}>
              <div className="pp-area-text">
                <span className="pp-number">{String(i + 1).padStart(2, '0')}</span>
                <h3>{area.title}</h3>
                <p className="pp-text">{area.desc}</p>
              </div>
              <div className="pp-area-photos">
                {area.photos.map((photo) => (
                  <div key={photo}>{photoButton(photo, 'pp-area-photo')}</div>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      {/* ===== GALLERY ===== */}
      <section className="pp-section">
        <div className="pp-wrap pp-wrap-wide">
          <motion.h2 className="pp-title pp-center" {...reveal}>Our Work on Campus</motion.h2>
          <div className="pp-collage">
            {buildRows(ratios, target, loadedCount === GALLERY.length).map((row) => (
              <div className="pp-collage-row" key={row[0]}>
                {row.map((i) => {
                  const n = ALL_PHOTOS.indexOf(GALLERY[i]);
                  return (
                    <button
                      key={GALLERY[i]}
                      type="button"
                      className="pp-photo pp-collage-item"
                      style={{ flex: `${ratios[i]} 1 0`, aspectRatio: ratios[i] }}
                      onClick={() => setActiveIndex(n)}
                      aria-label={`View photo ${n + 1}`}
                    >
                      <img
                        src={GALLERY[i]}
                        alt={`DWSSII Physical Plant ${n + 1}`}
                        onLoad={(e) => saveRatio(i, e.currentTarget)}
                      />
                    </button>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== GUIDELINES ===== */}
      <section className="pp-section pp-tinted">
        <motion.div className="pp-wrap pp-guide" {...reveal}>
          <h2 className="pp-title">Maintenance Concerns</h2>
          <ul>
            {GUIDELINES.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </motion.div>
      </section>

      {/* ===== LIGHTBOX ===== */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="pp-lightbox"
            role="dialog"
            aria-modal="true"
            aria-label="Photo viewer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
          >
            <button ref={closeRef} type="button" className="pp-lb-btn pp-lb-close" onClick={close} aria-label="Close">×</button>
            <button type="button" className="pp-lb-btn pp-lb-prev" onClick={(e) => { e.stopPropagation(); step(-1); }} aria-label="Previous photo">‹</button>
            <img src={ALL_PHOTOS[activeIndex]} alt={`DWSSII Physical Plant ${activeIndex + 1}`} onClick={(e) => e.stopPropagation()} />
            <button type="button" className="pp-lb-btn pp-lb-next" onClick={(e) => { e.stopPropagation(); step(1); }} aria-label="Next photo">›</button>
            <span className="pp-lb-count">{activeIndex + 1} / {ALL_PHOTOS.length}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}