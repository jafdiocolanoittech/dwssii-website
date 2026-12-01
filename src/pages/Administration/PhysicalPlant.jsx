import React, { useRef, useEffect, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// Import facility images
import lawntennis from '../../assets/facilities/lawntennis.png';
import oval from '../../assets/facilities/oval.png';
import principalsoffice from '../../assets/facilities/principalsoffice.png';

import sciencelab from '../../assets/facilities/sciencelab.png';

import swimmingpool from '../../assets/facilities/swimmingpool.png';
import admin from '../../assets/facilities/admin.png';
import bbcourt from '../../assets/facilities/bbcourt.png';
import chappel from '../../assets/facilities/chappel.png';
import comlab from '../../assets/facilities/comlab.png';
import fitnessgym from '../../assets/facilities/fitnessgym.png';
import gs from '../../assets/facilities/gs.png';
import hallway from '../../assets/facilities/hallway.png';
import jhs1 from '../../assets/facilities/jhs1.png';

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
const GALLERY = [pp3, pp10, pp11, pp12, pp13, pp14, pp15, pp16, pp17, pp18, pp19, pp20, pp21, pp22, pp23];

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

function PhysicalPlantSection() {
  const closeRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(null);
  const isOpen = activeIndex !== null;

  const close = useCallback(() => setActiveIndex(null), []);
  const step = useCallback((dir) => {
    setActiveIndex((i) => (i === null ? i : (i + dir + ALL_PHOTOS.length) % ALL_PHOTOS.length));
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
    <div className="pp-root">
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
        <div className="pp-wrap">
          <motion.h2 className="pp-title pp-center" {...reveal}>Our Work on Campus</motion.h2>
          <div className="pp-gallery">
            {GALLERY.map((photo) => (
              <div key={photo} className="pp-gallery-item">{photoButton(photo, 'pp-gallery-photo')}</div>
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
    </div>
  );
}

/* ---------- FACILITIES AND PHYSICAL PLANT PAGE ---------- */

export default function PhysicalPlant() {
  const heroRef = useRef(null);
  const [lightboxIndex, setLightboxIndex] = useState(null); // Tracks which image is open

  // Scroll-linked hero shrink effect
  useEffect(() => {
    const handleScroll = () => {
      if (heroRef.current) {
        const scrollY = window.scrollY;
        const maxScroll = 350; 
        const progress = Math.min(scrollY / maxScroll, 1);
        heroRef.current.style.setProperty('--p', progress);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Keyboard navigation for lightbox (Arrow keys & Escape)
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (lightboxIndex === null) return;
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') nextImage();
      if (e.key === 'ArrowLeft') prevImage();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex]);

  const nextImage = () => {
    setLightboxIndex((prev) => (prev + 1) % facilities.length);
  };

  const prevImage = () => {
    setLightboxIndex((prev) => (prev - 1 + facilities.length) % facilities.length);
  };

  const facilities = [
    { img: admin, label: "Admin Building" },
    { img: principalsoffice, label: "Principal's Office" },

    { img: gs, label: "Grade School Department" },
    { img: jhs1, label: "Junior High School" },
    
    { img: sciencelab, label: "Science Laboratory" },
    { img: comlab, label: "Computer Laboratory" },
    { img: chappel, label: "School Chapel" },
    { img: hallway, label: "School Hallway" },
    { img: oval, label: "Oval" },
    { img: bbcourt, label: "Basketball Court" },
    { img: lawntennis, label: "Lawn Tennis Court" },
    { img: swimmingpool, label: "Swimming Pool" },
    { img: fitnessgym, label: "Fitness Gym" },
  ];

  return (
    <main className="facilities-page bg-gray-50 font-sans">
      {/* Hero Section */}
      <div ref={heroRef} className="facilities-hero">
        <img src={admin} alt="DWSSII Campus Banner" />
        <div className="absolute inset-0 bg-green-900/30"></div>
      </div>

      {/* Compact Intro Section */}
      <section className="facilities-intro">
        <div className="facilities-intro-card">
          <span className="inline-block px-3 py-1 mb-2 text-xs font-bold tracking-wider text-green-800 uppercase bg-green-100 rounded-full">
           
          </span>
          <h2 className="text-xl md:text-2xl font-bold text-green-900 mb-2">
            Facilities / Physical Plant
          </h2>
        </div>
      </section>

      {/* Organized, Compact Image Grid */}
      <section className="facilities-grid">
        {facilities.map((facility, index) => (
          <div key={index} className="facility-card">
            <div 
              className="facility-img-wrap" 
              onClick={() => setLightboxIndex(index)}
              role="button"
              tabIndex={0}
              aria-label={`View ${facility.label}`}
            >
              <img src={facility.img} alt={facility.label} loading="lazy" />
            </div>
            <div className="facility-label">
              {facility.label}
            </div>
          </div>
        ))}
      </section>

      {/* Physical Plant */}
      <PhysicalPlantSection />

      {/* Lightbox / Slideshow Modal */}
      {lightboxIndex !== null && (
        <div className="lightbox-overlay" onClick={() => setLightboxIndex(null)}>
          <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
            <button className="lightbox-close" onClick={() => setLightboxIndex(null)} aria-label="Close">
              &times;
            </button>
            
            <button className="lightbox-nav lightbox-prev" onClick={prevImage} aria-label="Previous">
              &#10094;
            </button>
            
            <img 
              src={facilities[lightboxIndex].img} 
              alt={facilities[lightboxIndex].label} 
              className="lightbox-image" 
            />
            
            <button className="lightbox-nav lightbox-next" onClick={nextImage} aria-label="Next">
              &#10095;
            </button>
            
            <div className="lightbox-caption">
              {facilities[lightboxIndex].label} 
              <span className="text-gray-400 text-sm ml-2">({lightboxIndex + 1} / {facilities.length})</span>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}