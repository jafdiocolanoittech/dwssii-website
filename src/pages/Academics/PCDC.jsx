import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import pcdcImage from '../../assets/images/pcdc-group.png';

// PCDC Activities: Toddler's Play Time
import play1 from '../../assets/PCDC/toddlersplaytime/940179923_1131638702992860_7741006607628770175_n.jpg';
import play2 from '../../assets/PCDC/toddlersplaytime/941045619_1667410001848145_6619487786022458755_n.jpg';
import play3 from '../../assets/PCDC/toddlersplaytime/941978880_1092610490488649_7837314506350349995_n.jpg';
import play4 from '../../assets/PCDC/toddlersplaytime/942014196_1770597444034950_1524860699720385972_n.jpg';
import play5 from '../../assets/PCDC/toddlersplaytime/942446601_1147349858039910_4380760003144009600_n.jpg';
import play6 from '../../assets/PCDC/toddlersplaytime/942546242_1549852947194136_1432572215802186058_n.jpg';
import play7 from '../../assets/PCDC/toddlersplaytime/935700565_1406511171354050_8472408629226809182_n.jpg';
import play8 from '../../assets/PCDC/toddlersplaytime/936226566_1145573708087754_175092261692997273_n.jpg';
import play9 from '../../assets/PCDC/toddlersplaytime/936532227_1388500016546370_3970288393330598177_n.jpg';
import play10 from '../../assets/PCDC/toddlersplaytime/937254433_2212189926055771_2536496201866349639_n.jpg';
import play11 from '../../assets/PCDC/toddlersplaytime/939752140_1625542735435515_2676319026653798981_n.jpg';
import play12 from '../../assets/PCDC/toddlersplaytime/939943229_1191431743349885_6793774955604338732_n.jpg';

// PCDC Activities: Kid's Christmas Party
import xmas1 from '../../assets/PCDC/xmasparty/941887811_4902493743307163_2872840134308452232_n.jpg';
import xmas2 from '../../assets/PCDC/xmasparty/942164527_4056383691336317_4020603065469844011_n.jpg';
import xmas3 from '../../assets/PCDC/xmasparty/939351627_1477738250988387_386821569274212367_n.jpg';
import xmas4 from '../../assets/PCDC/xmasparty/941217347_1887284145778711_3401952379290007_n.jpg';

// PCDC Activities: Kindergarten Day
import kday1 from '../../assets/PCDC/kindergartenday/943533523_1448458246948119_4616952753085109642_n.jpg';
import kday2 from '../../assets/PCDC/kindergartenday/934556194_4127284024244266_1820508684324465328_n.jpg';
import kday3 from '../../assets/PCDC/kindergartenday/938052164_1720300726330344_5384609352858168066_n.jpg';
import kday4 from '../../assets/PCDC/kindergartenday/939898658_1222642240467739_8490671355649659888_n.jpg';

// PCDC Activities: Buwan ng Wika
import bnw1 from '../../assets/PCDC/bnw/943390984_2066391530669690_7039955075311598843_n.jpg';
import bnw2 from '../../assets/PCDC/bnw/939898658_1222642240467739_8490671355649659888_n.jpg';
import bnw3 from '../../assets/PCDC/bnw/942587665_2260811098204158_2933846992370580418_n.jpg';

// PCDC Activities: Little Mr. & Ms. Intramurals
import mrms1 from '../../assets/PCDC/littlemr&ms/940665238_1145806948318044_535925407226575432_n.jpg';
import mrms2 from '../../assets/PCDC/littlemr&ms/939621754_2122169961761733_4964238348793303163_n.jpg';
import mrms3 from '../../assets/PCDC/littlemr&ms/939709943_1510429400983506_8466600505434005710_n.jpg';
import mrms4 from '../../assets/PCDC/littlemr&ms/939752139_1163788119833076_6001871404072404268_n.jpg';

// PCDC Activities: Kindergarten Feast Day
import feast1 from '../../assets/PCDC/kinderfeastday/941006848_1902364014229513_7918759970041646408_n.jpg';
import feast2 from '../../assets/PCDC/kinderfeastday/942358554_1734403174959194_1908917358923896305_n.jpg';
import feast3 from '../../assets/PCDC/kinderfeastday/937441413_1699020945141978_3248346387837517974_n.jpg';

const fadeInUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] } }
};

const TEACHERS = [
  { position: 'P-CDC Teacher / Class Formator', name: 'CORDERO, LIZ ANN A., LPT' },
  { position: 'P-CDC Teacher / Class Formator', name: 'ILUSTRE, DYNAWIL B., LPT' },
  { position: 'P-CDC Teacher', name: 'MIGUEL, LOSIE G., LPT' },
  { position: 'P-CDC Teacher / Class Formator', name: 'SALGAN, ARCHIE MAY S., LPT' },
];

/* ---------- PCDC ACTIVITIES DATA (Grouped by Activity) ---------- */
const PCDC_ACTIVITIES = [
  {
    id: 'play',
    title: 'Toddler\'s Play Time',
    category: 'Early Childhood',
    cover: play1,
    photos: [play1, play2, play3, play4, play5, play6, play7, play8, play9, play10, play11, play12]
  },
  {
    id: 'xmas',
    title: 'Kid\'s Christmas Party',
    category: 'Celebration',
    cover: xmas1,
    photos: [xmas1, xmas2, xmas3, xmas4]
  },
  {
    id: 'kday',
    title: 'Kindergarten Day',
    category: 'Milestone',
    cover: kday1,
    photos: [kday1, kday2, kday3, kday4]
  },
  {
    id: 'bnw',
    title: 'Buwan ng Wika',
    category: 'Cultural',
    cover: bnw1,
    photos: [bnw1, bnw2, bnw3]
  },
  {
    id: 'mrms',
    title: 'Little Mr. & Ms. Intramurals',
    category: 'Sports & Arts',
    cover: mrms1,
    photos: [mrms1, mrms2, mrms3, mrms4]
  },
  {
    id: 'feast',
    title: 'Kindergarten Feast Day',
    category: 'Celebration',
    cover: feast1,
    photos: [feast1, feast2, feast3]
  }
];

export default function PCDC() {
  const heroRef = useRef(null);
  const [lightboxActivity, setLightboxActivity] = useState(null);
  const [photoIndex, setPhotoIndex] = useState(0);

  const openLightbox = (activity) => {
    setLightboxActivity(activity);
    setPhotoIndex(0);
  };

  const closeLightbox = () => {
    setLightboxActivity(null);
    setPhotoIndex(0);
  };

  const goNext = () => {
    if (!lightboxActivity) return;
    setPhotoIndex((prev) => (prev + 1) % lightboxActivity.photos.length);
  };

  const goPrev = () => {
    if (!lightboxActivity) return;
    setPhotoIndex((prev) => (prev - 1 + lightboxActivity.photos.length) % lightboxActivity.photos.length);
  };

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

  useEffect(() => {
    if (!lightboxActivity) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') goNext();
      if (e.key === 'ArrowLeft') goPrev();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxActivity]);

  return (
    <main className="subpage">
      {/* Hero Subpage */}
      <section ref={heroRef} className="hero-subpage">
        <div className="container">
          <motion.div initial="hidden" animate="visible" variants={fadeInUp}>
            <h1>PCDC</h1>
            <p className="tagline">Pre-School Child Development Center</p>
          </motion.div>
        </div>
      </section>

      {/* ===== PCDC CONTENT & TEACHERS ===== */}
      <section className="pcdc-section">
        <div className="pcdc-container">
          <motion.div
            className="pcdc-image-col"
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="pcdc-image-frame">
              <img src={pcdcImage} alt="DWSSII Pre-School Child Development Center" className="pcdc-image" />
            </div>
            <p className="pcdc-image-caption">"Where little minds grow big dreams."</p>

            <ul className="pcdc-teachers-list">
              {TEACHERS.map((teacher, index) => (
                <li key={index} className="pcdc-teacher-row">
                  <span className="pcdc-teacher-pos">{teacher.position}</span>
                  <span className="pcdc-teacher-name">{teacher.name}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            className="pcdc-content-col"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
          >
            <div className="pcdc-content">
              <p className="pcdc-text">
                The <strong>Pre-School Child Development Center (PCDC) of Divine Word School of Semirara Island, Inc. (DWSSII)</strong> provides a nurturing, safe, and stimulating environment where young learners ages 3 to 5 begin their educational journey. Rooted in the SVD tradition of holistic formation, our pre-school program lays the foundation for lifelong learning through play-based activities, creative exploration, and age-appropriate instruction.
              </p>

              <p className="pcdc-text">
                Our curriculum is designed to develop the whole child—cognitively, socially, emotionally, physically, and spiritually. Through guided play, storytelling, arts and crafts, music, and movement, we help children build essential pre-literacy and pre-numeracy skills while fostering curiosity, confidence, and a love for learning. Every activity is carefully crafted to match the developmental stage of our young learners.
              </p>

              <p className="pcdc-text">
                At PCDC, we believe that early childhood is the most critical period for shaping attitudes, values, and habits. Our dedicated teachers create a warm, family-like atmosphere where every child feels valued and encouraged. We integrate the CHIMES core values—Christ-Centered, Harmony with Nature, Integrity, Mission-Hearted, Excellence, and Servant Leadership—into daily routines, helping our youngest Divinians grow not just in knowledge, but in character.
              </p>

              <div className="pcdc-highlight">
                <p className="pcdc-highlight-text">
                  To our little learners: every day is a new adventure! Keep asking questions, keep exploring, and keep smiling. To our parents: thank you for entrusting us with your children during these precious formative years. Your partnership and involvement are key to their growth and happiness.
                </p>
                <p className="pcdc-highlight-bold">
                  Together, let us nurture these young hearts and minds as they take their first steps toward a bright and promising future.
                </p>
              </div>
            </div>

            <div className="pcdc-objectives">
              <h3 className="pcdc-objectives-title">Center Objectives</h3>
              <ul className="pcdc-objectives-list">
                <li>Provide a developmentally appropriate curriculum that fosters cognitive, social, emotional, and physical growth.</li>
                <li>Create a safe, nurturing, and joyful learning environment where children feel secure and valued.</li>
                <li>Develop foundational literacy, numeracy, and communication skills through play-based and hands-on learning.</li>
                <li>Instill basic Christian values and the SVD CHIMES core values in age-appropriate ways.</li>
                <li>Strengthen the partnership between home and school to support the holistic development of every child.</li>
              </ul>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ===== PCDC ACTIVITIES GALLERY (Single Grid, Grouped by Activity) ===== */}
      <section className="pcdc-gallery-section">
        <div className="pcdc-activities-container">
          <motion.div 
            className="pcdc-gallery-header"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
          >
            <span className="pcdc-gallery-eyebrow">Memories & Milestones</span>
            <h2 className="pcdc-gallery-title">PCDC Activities</h2>
            <p className="pcdc-gallery-subtitle">
              Relive the joyful moments, creative explorations, and memorable milestones of our young learners.
            </p>
            <p className="pcdc-gallery-hint">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8"></circle>
                <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
              </svg>
              Click any photo to view the gallery
            </p>
          </motion.div>

          <div className="pcdc-gallery-grid">
            {PCDC_ACTIVITIES.map((activity, idx) => (
              <motion.div
                key={activity.id}
                className="pcdc-gallery-card"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                onClick={() => openLightbox(activity)}
              >
                <div className="pcdc-gallery-frame">
                  <img 
                    src={activity.cover} 
                    alt={activity.title} 
                    className="pcdc-gallery-img"
                    loading="lazy"
                  />
                  <div className="pcdc-gallery-overlay">
                    <span className="pcdc-gallery-category">{activity.category}</span>
                    <h3 className="pcdc-gallery-card-title">{activity.title}</h3>
                    <span className="pcdc-gallery-view">
                      View Photos
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="5" y1="12" x2="19" y2="12"/>
                        <polyline points="12 5 19 12 12 19"/>
                      </svg>
                    </span>
                  </div>
                  <div className="pcdc-gallery-count">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
                      <circle cx="8.5" cy="8.5" r="1.5"/>
                      <polyline points="21 15 16 10 5 21"/>
                    </svg>
                    {activity.photos.length}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== LIGHTBOX MODAL ===== */}
      <AnimatePresence>
        {lightboxActivity && (
          <motion.div 
            className="pcdc-lightbox-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLightbox}
          >
            <button 
              className="pcdc-lb-close"
              onClick={(e) => { e.stopPropagation(); closeLightbox(); }}
              aria-label="Close"
            >
              ✕
            </button>

            <div className="pcdc-lb-header" onClick={(e) => e.stopPropagation()}>
              <span className="pcdc-lb-category">{lightboxActivity.category}</span>
              <h3 className="pcdc-lb-title">{lightboxActivity.title}</h3>
              <span className="pcdc-lb-counter">
                {photoIndex + 1} / {lightboxActivity.photos.length}
              </span>
            </div>

            <motion.img 
              key={photoIndex}
              src={lightboxActivity.photos[photoIndex]} 
              alt={`${lightboxActivity.title} - photo ${photoIndex + 1}`}
              className="pcdc-lb-image"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3 }}
              onClick={(e) => e.stopPropagation()}
            />

            <button 
              className="pcdc-lb-nav pcdc-lb-prev"
              onClick={(e) => { e.stopPropagation(); goPrev(); }}
              aria-label="Previous photo"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="15 18 9 12 15 6"/>
              </svg>
            </button>
            <button 
              className="pcdc-lb-nav pcdc-lb-next"
              onClick={(e) => { e.stopPropagation(); goNext(); }}
              aria-label="Next photo"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="9 18 15 12 9 6"/>
              </svg>
            </button>

            <div className="pcdc-lb-thumbs" onClick={(e) => e.stopPropagation()}>
              {lightboxActivity.photos.map((photo, idx) => (
                <button
                  key={idx}
                  className={`pcdc-lb-thumb ${idx === photoIndex ? 'active' : ''}`}
                  onClick={() => setPhotoIndex(idx)}
                >
                  <img src={photo} alt={`Thumbnail ${idx + 1}`} />
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}