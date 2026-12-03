import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import sao1Image from '../../assets/images/sao1-gs.jpg';
import sao2Image from '../../assets/images/sao2-hs.jpg';

// ===== CALUYA DISTRICT ZONE 4 MEET SPORTS MEET =====
import cal1 from '../../assets/SAOfiles/caldistrictzone4/9.jpg';
import cal2 from '../../assets/SAOfiles/caldistrictzone4/10.jpg';
import cal3 from '../../assets/SAOfiles/caldistrictzone4/11.jpg';
import cal4 from '../../assets/SAOfiles/caldistrictzone4/12.jpg';
import cal5 from '../../assets/SAOfiles/caldistrictzone4/13.jpg';
import cal6 from '../../assets/SAOfiles/caldistrictzone4/14.jpg';

// ===== COASTAL CLEAN UP =====
import coast1 from '../../assets/SAOfiles/coastal/2.jpg';
import coast2 from '../../assets/SAOfiles/coastal/3.jpg';
import coast3 from '../../assets/SAOfiles/coastal/4.jpg';
import coast4 from '../../assets/SAOfiles/coastal/5.jpg';
import coast5 from '../../assets/SAOfiles/coastal/6.jpg';

// ===== EDUCATIONAL TOUR 2026 =====
import tour1 from '../../assets/SAOfiles/eductour/1.jpg';
import tour2 from '../../assets/SAOfiles/eductour/2.jpg';
import tour3 from '../../assets/SAOfiles/eductour/3.jpg';
import tour4 from '../../assets/SAOfiles/eductour/4.jpg';
import tour5 from '../../assets/SAOfiles/eductour/5.jpg';
import tour6 from '../../assets/SAOfiles/eductour/6.jpg';

// ===== GREEN CLASSROOM AWARDING =====
import green1 from '../../assets/SAOfiles/greenclassroom/1.jpg';
import green2 from '../../assets/SAOfiles/greenclassroom/2.jpg';
import green3 from '../../assets/SAOfiles/greenclassroom/3.jpg';
import green4 from '../../assets/SAOfiles/greenclassroom/4.jpg';
import green5 from '../../assets/SAOfiles/greenclassroom/5.jpg';
import green6 from '../../assets/SAOfiles/greenclassroom/6.jpg';
import green7 from '../../assets/SAOfiles/greenclassroom/7.jpg';

// ===== MATH AND SCIENCE MONTH =====
import math1 from '../../assets/SAOfiles/mathsci/2.jpg';
import math2 from '../../assets/SAOfiles/mathsci/3.jpg';
import math3 from '../../assets/SAOfiles/mathsci/4.jpg';
import math4 from '../../assets/SAOfiles/mathsci/5.jpg';
import math5 from '../../assets/SAOfiles/mathsci/6.jpg';
import math6 from '../../assets/SAOfiles/mathsci/7.jpg';

// ===== PEACEFUL RALLY =====
import rally1 from '../../assets/SAOfiles/peacefulrally/1.jpg';
import rally2 from '../../assets/SAOfiles/peacefulrally/2.jpg';
import rally3 from '../../assets/SAOfiles/peacefulrally/3.jpg';
import rally4 from '../../assets/SAOfiles/peacefulrally/4.jpg';
import rally5 from '../../assets/SAOfiles/peacefulrally/5.jpg';
import rally6 from '../../assets/SAOfiles/peacefulrally/6.jpg';
import rally7 from '../../assets/SAOfiles/peacefulrally/8.jpg';

// ===== PAGPUPUGAY SA WIKANG FILIPINO =====
import fil1 from '../../assets/SAOfiles/pugayfilipino/1.jpg';
import fil2 from '../../assets/SAOfiles/pugayfilipino/2.jpg';
import fil3 from '../../assets/SAOfiles/pugayfilipino/3.jpg';
import fil4 from '../../assets/SAOfiles/pugayfilipino/4.jpg';
import fil5 from '../../assets/SAOfiles/pugayfilipino/5.jpg';
import fil6 from '../../assets/SAOfiles/pugayfilipino/6.jpg';

const fadeInUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] } }
};

/* ---------- SAO ACTIVITIES DATA ---------- */
const SAO_ACTIVITIES = [
  {
    id: 'sports-meet',
    title: 'Caluya District Zone 4 Meet Sports Meet',
    category: 'Sports',
    cover: cal1,
    photos: [cal1, cal2, cal3, cal4, cal5, cal6]
  },
  {
    id: 'coastal-cleanup',
    title: 'Coastal Clean Up',
    category: 'Community Service',
    cover: coast1,
    photos: [coast1, coast2, coast3, coast4, coast5]
  },
  {
    id: 'educational-tour',
    title: 'Educational Tour 2026',
    category: 'Field Trip',
    cover: tour1,
    photos: [tour1, tour2, tour3, tour4, tour5, tour6]
  },
  {
    id: 'green-classroom',
    title: 'Green Classroom Awarding',
    category: 'Environment',
    cover: green1,
    photos: [green1, green2, green3, green4, green5, green6, green7]
  },
  {
    id: 'math-science',
    title: 'Math and Science Month',
    category: 'Academics',
    cover: math1,
    photos: [math1, math2, math3, math4, math5, math6]
  },
  {
    id: 'peaceful-rally',
    title: 'Peaceful Rally',
    category: 'Advocacy',
    cover: rally1,
    photos: [rally1, rally2, rally3, rally4, rally5, rally6, rally7]
  },
  {
    id: 'wikang-filipino',
    title: 'Pagpupugay sa Wikang Filipino',
    category: 'Cultural',
    cover: fil1,
    photos: [fil1, fil2, fil3, fil4, fil5, fil6]
  }
];

export default function SAO() {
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
            <h1>Student Affairs Office</h1>
            <p className="tagline">Supporting Student Development and Welfare</p>
          </motion.div>
        </div>
      </section>

      {/* ===== SAO PERSONNEL (DIAGONAL LAYOUT) ===== */}
      <section className="sao-office-section">
        <div className="sao-diagonal-grid">
          
          {/* ROW 1: Content (Left) + Person 1 (Upper Right) */}
          <div className="sao-diagonal-row sao-row-top">
            <motion.div 
              className="sao-content-block"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
            >
              <span className="sao-eyebrow">About the Office</span>
              <h2 className="sao-section-title">Nurturing Every Divinian's Journey</h2>
              <p className="sao-text">
                The Student Affairs Office serves as the heart of student life at DWSSII — a safe space where every learner is heard, guided, and empowered. We design and implement programs that go beyond academics, focusing on character formation, leadership development, and emotional well-being.
              </p>
              <p className="sao-text">
                Through orientation sessions, peer mentoring, values integration, and community outreach, we ensure that students develop not just intellectually, but also socially and spiritually. Our office collaborates with teachers, parents, and administrators to create a supportive ecosystem where every Wordian can thrive.
              </p>
            </motion.div>

            <motion.div 
              className="sao-person-card sao-person-upper-right"
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="sao-office-img-wrapper">
                <img src={sao1Image} alt="Annie Lee P. Mintu - Grade School SAO Coordinator" className="sao-office-img" />
              </div>
              <div className="sao-person-info">
                <h4 className="sao-person-name">Annie Lee P. Mintu, LPT</h4>
                <span className="sao-person-title">Grade School Coordinator</span>
              </div>
            </motion.div>
          </div>

          {/* ROW 2: Person 2 (Lower Left) + Content (Right) */}
          <div className="sao-diagonal-row sao-row-bottom">
            <motion.div 
              className="sao-person-card sao-person-lower-left"
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="sao-office-img-wrapper">
                <img src={sao2Image} alt="Greecky G. Hawod - High School SAO Coordinator" className="sao-office-img" />
              </div>
              <div className="sao-person-info">
                <h4 className="sao-person-name">Greecky G. Hawod, LPT</h4>
                <span className="sao-person-title">High School Coordinator</span>
              </div>
            </motion.div>

            <motion.div 
              className="sao-content-block"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
            >
              <p className="sao-text">
                From handling student concerns and conflict resolution to organizing leadership camps and wellness activities, the SAO is present at every step of the student experience. We believe that formation happens not only in classrooms but in the moments between — in conversations, in service, in shared celebrations.
              </p>
              <div className="sao-office-highlight">
                <p className="sao-office-highlight-text">
                  To our students: you are never alone in your journey. We are here to listen, guide, and walk with you. To our parents and partners: thank you for entrusting us with the holistic formation of your children.
                </p>
              </div>
            </motion.div>
          </div>

        </div>
      </section>

      {/* ===== SAO ACTIVITIES (WIDER PHOTOS) ===== */}
      <section className="sao-gallery-section">
        <div className="container">
          <motion.div 
            className="sao-gallery-header"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
          >
            <span className="sao-gallery-eyebrow">Memories & Milestones</span>
            <h2 className="sao-gallery-title">SAO Activities</h2>
            <p className="sao-gallery-subtitle">
              Relive the moments that shaped our Divinian community — from sports triumphs to cultural celebrations.
            </p>
            <p className="sao-gallery-hint">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5M7.188 2.239l.777 2.897M5.136 7.965l-2.898-.777M13.95 4.05l-2.122 2.122m-5.657 5.656l-2.12 2.122"/>
              </svg>
              Click any photo to view the gallery
            </p>
          </motion.div>

          <div className="sao-gallery-grid">
            {SAO_ACTIVITIES.map((activity, idx) => (
              <motion.div
                key={activity.id}
                className="sao-gallery-card"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                onClick={() => openLightbox(activity)}
              >
                <div className="sao-gallery-frame">
                  <img 
                    src={activity.cover} 
                    alt={activity.title} 
                    className="sao-gallery-img"
                    loading="lazy"
                  />
                  <div className="sao-gallery-overlay">
                    <span className="sao-gallery-category">{activity.category}</span>
                    <h3 className="sao-gallery-card-title">{activity.title}</h3>
                    <span className="sao-gallery-view">
                      View Photos
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="5" y1="12" x2="19" y2="12"/>
                        <polyline points="12 5 19 12 12 19"/>
                      </svg>
                    </span>
                  </div>
                  <div className="sao-gallery-count">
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
            className="sao-lightbox-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLightbox}
          >
            <button 
              className="sao-lb-close"
              onClick={(e) => { e.stopPropagation(); closeLightbox(); }}
              aria-label="Close"
            >
              ✕
            </button>

            <div className="sao-lb-header" onClick={(e) => e.stopPropagation()}>
              <span className="sao-lb-category">{lightboxActivity.category}</span>
              <h3 className="sao-lb-title">{lightboxActivity.title}</h3>
              <span className="sao-lb-counter">
                {photoIndex + 1} / {lightboxActivity.photos.length}
              </span>
            </div>

            <motion.img 
              key={photoIndex}
              src={lightboxActivity.photos[photoIndex]} 
              alt={`${lightboxActivity.title} - photo ${photoIndex + 1}`}
              className="sao-lb-image"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3 }}
              onClick={(e) => e.stopPropagation()}
            />

            <button 
              className="sao-lb-nav sao-lb-prev"
              onClick={(e) => { e.stopPropagation(); goPrev(); }}
              aria-label="Previous photo"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="15 18 9 12 15 6"/>
              </svg>
            </button>
            <button 
              className="sao-lb-nav sao-lb-next"
              onClick={(e) => { e.stopPropagation(); goNext(); }}
              aria-label="Next photo"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="9 18 15 12 9 6"/>
              </svg>
            </button>

            <div className="sao-lb-thumbs" onClick={(e) => e.stopPropagation()}>
              {lightboxActivity.photos.map((photo, idx) => (
                <button
                  key={idx}
                  className={`sao-lb-thumb ${idx === photoIndex ? 'active' : ''}`}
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