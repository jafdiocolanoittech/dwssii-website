import { useRef, useEffect, useState, useCallback } from 'react';
import { motion } from 'framer-motion';

// Import facility images
import lawntennis from '../../assets/facilities/lawntennis.png';
import oval from '../../assets/facilities/oval.png';
import sciencelab from '../../assets/facilities/sciencelab.png';
import swimmingpool from '../../assets/facilities/swimmingpool.png';
import bbcourt from '../../assets/facilities/bbcourt.png';
import comlab from '../../assets/facilities/comlab.png';
import fitnessgym from '../../assets/facilities/fitnessgym.png';
import gs from '../../assets/facilities/gs.png';
import jhs1 from '../../assets/facilities/jhs1.png';

// Chapel photos
import chapel1 from '../../assets/facilities/chapel/chappel.png';
import chapel2 from '../../assets/facilities/chapel/Symmetrical School Entrance in Sunlight.png';

// Buildings photos (building1 is the cover)
import building1 from '../../assets/facilities/buildings/chappel.png';
import building2 from '../../assets/facilities/buildings/Symmetrical School Entrance in Sunlight.png';
import building3 from '../../assets/facilities/buildings/4b8010fb-ffb9-4cdb-8ab0-45084be27e7f.jpeg';
import building4 from '../../assets/facilities/buildings/7e8a99eb-19db-4917-9c0c-9152b2de63e1.jpeg';
import building5 from '../../assets/facilities/buildings/73035946-6e3a-4d41-8a06-fcfec03d6152.jpeg';
import building6 from '../../assets/facilities/buildings/9cbb59ad-ec59-4185-b51c-14dcd56f632d.jpeg';
import building7 from '../../assets/facilities/buildings/77fb7e9b-c44e-4b1b-a2e8-e1983c98f18c.jpeg';
import building8 from '../../assets/facilities/buildings/b28fa6ba-c8c7-49e7-a58c-e14d12303d26.jpeg';
import building9 from '../../assets/facilities/buildings/c8c027ed-2f61-4580-8a28-d328aca7e867.jpeg';
import building10 from '../../assets/facilities/buildings/c9550c60-feb9-42e6-af7e-20ac72516c37.jpeg';
import building11 from '../../assets/facilities/buildings/dc911b68-a7af-4b0b-aed3-39751de9aa7e.jpeg';
import building12 from '../../assets/facilities/buildings/e56642d3-fe88-43cd-aa32-08a3b114dc2c.jpeg';
import building13 from '../../assets/facilities/buildings/f3d7ff0d-d730-4a61-bcbf-26667c35ad74.jpeg';
import building14 from '../../assets/facilities/buildings/f9eb0223-1024-4823-a561-ff2e6e9e4581.jpeg';
import building15 from '../../assets/facilities/buildings/d5caac16-8274-4e6f-bd1d-412ba96768df.jpeg';

// Signages photos
import signage1 from '../../assets/facilities/signages/646dfa74-ddf4-410d-9d34-f8c49dbc644f.jpeg';
import signage2 from '../../assets/facilities/signages/675a11da-c757-41b2-be4b-d4b6a6b5a477.jpeg';
import signage3 from '../../assets/facilities/signages/6bc52445-5512-464b-b298-4af2cb82636c.jpeg';
import signage4 from '../../assets/facilities/signages/199f8886-e4ce-49d2-b713-c20a1002229f.jpeg';

// Covered Hallway photos
import covered1 from '../../assets/facilities/coveredhallways/f6e5afc8-a730-46bb-a3f4-7e70ec65f790.jpeg';
import covered2 from '../../assets/facilities/coveredhallways/1bf770ae-9e3b-4b43-ac8d-7c792aa58f45.jpeg';
import covered3 from '../../assets/facilities/coveredhallways/7d584d6a-7830-45d1-bbab-0862d3c65a4f.jpeg';
import covered4 from '../../assets/facilities/coveredhallways/43dff882-4359-46d0-9667-30057962ad21.jpeg';
import covered5 from '../../assets/facilities/coveredhallways/96238f4f-4c45-45f7-b805-ce29b8631087.jpeg';
import covered6 from '../../assets/facilities/coveredhallways/a244064e-0ea7-4ca2-b197-7486178ddfe6.jpeg';
import covered7 from '../../assets/facilities/coveredhallways/b0719559-dc68-4f79-afc3-679cbc57e926.jpeg';
import covered8 from '../../assets/facilities/coveredhallways/c129f82d-d9d5-4d36-8a81-dd75b79b9653.jpeg';
import covered9 from '../../assets/facilities/coveredhallways/d6c146c0-c623-49db-9902-14adf4b02fe2.jpeg';
import covered10 from '../../assets/facilities/coveredhallways/d9bf16db-273b-4a4f-9e77-2cb9ca7279dd.jpeg';
import covered11 from '../../assets/facilities/coveredhallways/ec2b2459-2e7e-443f-bcfc-c777944161f2.jpeg';
import covered12 from '../../assets/facilities/coveredhallways/ee2a08c6-b387-4877-8bc3-3a7a8bdd5e95.jpeg';
import covered13 from '../../assets/facilities/coveredhallways/f03cdddf-170b-4dc3-a7fd-f8e5017aa189.jpeg';

// Common Areas photos (in display order; common1 is the cover)
import common1 from '../../assets/facilities/commonareas/90dc4c8b-4f57-487a-9cdc-54ab32a3a54e.jpeg';
import common2 from '../../assets/facilities/commonareas/f94317a1-c1e3-4b69-b3db-0da554634283.jpeg';
import common3 from '../../assets/facilities/commonareas/0f1d523c-2881-4e88-9700-5f51a6f25027.jpeg';
import common4 from '../../assets/facilities/commonareas/3c9b2ef2-4f20-4c49-8177-00595409d84f.jpeg';
import common5 from '../../assets/facilities/commonareas/6ee6da18-f337-43ef-b386-25866a0b4456.jpeg';
import common6 from '../../assets/facilities/commonareas/09d6e65a-44f0-4647-8285-2637c18d5c6e.jpeg';
import common7 from '../../assets/facilities/commonareas/9e9b7af6-8f65-4a75-9763-9e0a370f72ea.jpeg';
import common8 from '../../assets/facilities/commonareas/46db5be1-65f1-43bb-9ef7-3268521d1f7d.jpeg';
import common9 from '../../assets/facilities/commonareas/2643ecf4-8597-444f-b1f8-9a54a3d6d98c.jpeg';
import common10 from '../../assets/facilities/commonareas/745964fa-baa3-4e6e-bd4d-17cfd5a2376e.jpeg';
import common11 from '../../assets/facilities/commonareas/a1c72b87-78ab-4a2b-8d9e-67d7d1569dc5.jpeg';
import common12 from '../../assets/facilities/commonareas/a686dec9-7e2f-4cc9-a8da-f07a92cf4760.jpeg';
import common13 from '../../assets/facilities/commonareas/cf8ac4ec-1210-4bff-bf36-b565bbc81d20.jpeg';
import common14 from '../../assets/facilities/commonareas/dc5e4d19-60ca-43f4-a3cd-98e6b1707eb6.jpeg';
import common15 from '../../assets/facilities/commonareas/e0216499-74a0-46d7-bde5-08ca7cacd5d9.jpeg';
import common16 from '../../assets/facilities/commonareas/ea5b1102-a71e-4df3-bd8c-46cf34c25466.jpeg';

// Sports Facilities photos
import sports1 from '../../assets/facilities/sports/656b88f1-325b-404f-998f-ff06bb64cd79.jpeg';
import sports2 from '../../assets/facilities/sports/23358371-ce74-43d3-b907-a37bf1abea8a.jpeg';
import sports3 from '../../assets/facilities/sports/b0b8a7b1-dddc-4730-b08c-0911b1140cbc.jpeg';
import sports4 from '../../assets/facilities/sports/bfe4fa65-b4cf-475c-9310-06d4e5ef5e40.jpeg';
import sports5 from '../../assets/facilities/sports/ca197c35-c8bf-4859-98ff-6a3ed527d2bc.jpeg';
import sports6 from '../../assets/facilities/sports/e48b9c05-6ecc-4d9b-b542-3bedcb51d282.jpeg';
import sports7 from '../../assets/facilities/sports/e7878d1d-847c-49c5-8029-9a7103cbac9c.jpeg';
import sports8 from '../../assets/facilities/sports/5c8b4415-fcb1-47b1-9fad-adecc4e78664.jpeg';
import sports9 from '../../assets/facilities/sports/09e80c5d-8b5e-46b1-ac2c-7c6c3cbf313b.jpeg';
import sports10 from '../../assets/facilities/sports/61d9fb70-8e58-44c9-b010-e94fd04154c0.jpeg';

// Transportation photos
import transport1 from '../../assets/facilities/transportation/a95c926e-8c39-4df1-9f01-ccc26ed5dacf.jpeg';
import transport2 from '../../assets/facilities/transportation/415b62a2-62bf-48d5-935e-345e6814e9d5.jpeg';

// Offices photos
import office1 from '../../assets/facilities/offices/cab312b4-e563-42b5-99a9-4ff93fc98f03.jpeg';
import office2 from '../../assets/facilities/offices/eb6e3379-b053-4b67-a380-2021ae26df2d.jpeg';
import office3 from '../../assets/facilities/offices/f45cdd75-2e64-4ed1-a9e6-11c65b15b64e.jpeg';
import office4 from '../../assets/facilities/offices/0d6adc40-0d22-49ff-97bd-992e4f89831b.jpeg';
import office5 from '../../assets/facilities/offices/0ed8c9f6-5302-4cff-85c6-99339a75ef98.jpeg';
import office6 from '../../assets/facilities/offices/90d2816e-0e63-4e53-9901-dd4b285b19be.jpeg';
import office7 from '../../assets/facilities/offices/2479e8eb-08a8-468b-bb8b-d96f80d06c11.jpeg';
import office8 from '../../assets/facilities/offices/8309c4c3-05cc-45eb-884d-06353fb48787.jpeg';
import office9 from '../../assets/facilities/offices/3504693b-571f-4ee9-9df0-e436d8359ee2.jpeg';
import office10 from '../../assets/facilities/offices/8665774f-dc9a-4c50-8911-4e3765636d6c.jpeg';
import office11 from '../../assets/facilities/offices/96a31c84-8cc1-4406-9ee9-2aa4a98c3ff9.jpeg';
import office12 from '../../assets/facilities/offices/3528978a-633f-45d1-8bc7-5cc8bdb4a4f0.jpeg';
import office13 from '../../assets/facilities/offices/da64703d-30ed-49e6-b98a-126198f7655f.jpeg';

// Classroom photos
import classroom1 from '../../assets/facilities/classrooms/bcfcfcb8-b3be-43b4-8359-253ec942819c.jpeg';
import classroom2 from '../../assets/facilities/classrooms/867c4a2b-c528-4210-9a56-e17ea231e2ce.jpeg';
import classroom3 from '../../assets/facilities/classrooms/b3b42b97-ecab-4fd0-ae69-d7cb40e3b6c0.jpeg';

// St. Arnold Activity Center photos
import arnold1 from '../../assets/facilities/activitycenter/405d5771-a3f3-43f1-a747-650f2072d988.png';

// Library photos (in display order; library1 is the cover)
import library1 from '../../assets/facilities/library/2.jpeg';
import library2 from '../../assets/facilities/library/3c3d27fa-b487-46e1-a039-c9872188e6f5.jpeg';
import library3 from '../../assets/facilities/library/3d131f67-dfee-4c02-8fd6-23cdd3326a61.jpeg';
import library4 from '../../assets/facilities/library/5ab317a1-a1d4-4a2d-9f3d-0ce57470249e.jpeg';
import library5 from '../../assets/facilities/library/7b13361d-3017-445b-9f93-2112ee6d2349.jpeg';
import library6 from '../../assets/facilities/library/30cf75f4-4d4e-4cb4-8e5e-ed858e54e315.jpeg';
import library7 from '../../assets/facilities/library/74808636-2b7d-4d8c-b39c-b8f55dd98cb4.jpeg';
import library8 from '../../assets/facilities/library/0f9c4ff7-a551-4515-94c1-dcb47f187910.jpeg';
import library9 from '../../assets/facilities/library/1.jpeg';

// AVR & Conference Room photos (add imports here when ready)
// import avr1 from '../../assets/facilities/avr/xxxx.jpeg';

const fadeInUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] } }
};

/* ---------- EDIT THE GROUPS AND PHOTOS HERE ---------- */
// Each group shows as one clickable card. The first photo is the cover.
// The order of this list is the order the cards appear on the page.
// Groups with no photos yet show a "Photos coming soon" placeholder.
const GROUPS = [
  {
    id: 'buildings',
    title: 'Buildings',
    items: [
      { img: building1, label: 'School Chapel' },
      { img: building2, label: 'School Entrance' },
      { img: building3, label: 'School Building' },
      { img: building4, label: 'School Building' },
      { img: building5, label: 'School Building' },
      { img: building6, label: 'School Building' },
      { img: building7, label: 'School Building' },
      { img: building8, label: 'School Building' },
      { img: building9, label: 'School Building' },
      { img: building10, label: 'School Building' },
      { img: building11, label: 'School Building' },
      { img: building12, label: 'School Building' },
      { img: building13, label: 'School Building' },
      { img: building14, label: 'School Building' },
      { img: gs, label: 'Grade School Department' },
      { img: jhs1, label: 'Junior High School' },
      { img: building15, label: 'School Building' }
    ]
  },
  {
    id: 'signages',
    title: 'Signages',
    items: [
      { img: signage2, label: 'Signage' },
      { img: signage1, label: 'Signage' },
      { img: signage3, label: 'Signage' },
      { img: signage4, label: 'Signage' }
    ]
  },
  {
    id: 'common-areas',
    title: 'Common Areas',
    items: [
      { img: common1, label: 'Common Area' },
      { img: common2, label: 'Common Area' },
      { img: common3, label: 'Common Area' },
      { img: common4, label: 'Common Area' },
      { img: common5, label: 'Common Area' },
      { img: common6, label: 'Common Area' },
      { img: common7, label: 'Common Area' },
      { img: common8, label: 'Common Area' },
      { img: common9, label: 'Common Area' },
      { img: common10, label: 'Common Area' },
      { img: common11, label: 'Common Area' },
      { img: common12, label: 'Common Area' },
      { img: common13, label: 'Common Area' },
      { img: common14, label: 'Common Area' },
      { img: common15, label: 'Common Area' },
      { img: common16, label: 'Common Area' }
    ]
  },
  {
    id: 'covered-hallway',
    title: 'Covered Hallways',
    items: [
      { img: covered1, label: 'Covered Hallway' },
      { img: covered2, label: 'Covered Hallway' },
      { img: covered3, label: 'Covered Hallway' },
      { img: covered4, label: 'Covered Hallway' },
      { img: covered5, label: 'Covered Hallway' },
      { img: covered6, label: 'Covered Hallway' },
      { img: covered7, label: 'Covered Hallway' },
      { img: covered8, label: 'Covered Hallway' },
      { img: covered9, label: 'Covered Hallway' },
      { img: covered10, label: 'Covered Hallway' },
      { img: covered11, label: 'Covered Hallway' },
      { img: covered12, label: 'Covered Hallway' },
      { img: covered13, label: 'Covered Hallway' }
    ]
  },
  {
    id: 'chapel',
    title: 'Chapel',
    items: [
      { img: chapel1, label: 'School Chapel' },
      { img: chapel2, label: 'School Chapel' }
    ]
  },
  {
    id: 'sports',
    title: 'Sports Facilities',
    items: [
      { img: sports5, label: 'Sports Facilities' },
      { img: sports6, label: 'Sports Facilities' },
      { img: swimmingpool, label: 'Swimming Pool' },
      { img: sports1, label: 'Sports Facilities' },
      { img: sports10, label: 'Sports Facilities' },
      { img: sports3, label: 'Sports Facilities' },
      { img: oval, label: 'Oval' },
      { img: sports4, label: 'Sports Facilities' },
      { img: sports9, label: 'Sports Facilities' },
      { img: bbcourt, label: 'Basketball Court' },
      { img: sports2, label: 'Sports Facilities' },
      { img: sports7, label: 'Sports Facilities' },
      { img: sports8, label: 'Sports Facilities' },
      { img: lawntennis, label: 'Lawn Tennis Court' },
      { img: fitnessgym, label: 'Fitness Gym' }
    ]
  },
  {
    id: 'offices',
    title: 'Offices',
    items: [
      { img: office12, label: 'Office' },
      { img: office1, label: 'Office' },
      { img: office2, label: 'Office' },
      { img: office3, label: 'Office' },
      { img: office4, label: 'Office' },
      { img: office5, label: 'Office' },
      { img: office6, label: 'Office' },
      { img: office7, label: 'Office' },
      { img: office8, label: 'Office' },
      { img: office9, label: 'Office' },
      { img: office10, label: 'Office' },
      { img: office11, label: 'Office' },
      { img: office13, label: 'Office' }
    ]
  },
  {
    id: 'academic',
    title: 'Classrooms & Laboratories',
    items: [
      
      { img: sciencelab, label: 'Science Laboratory' },
      { img: comlab, label: 'Computer Laboratory' },
      { img: classroom1, label: 'Classroom' },
      { img: classroom2, label: 'Classroom' },
      { img: classroom3, label: 'Classroom' }
    ]
  },
  {
    id: 'transportation',
    title: 'Transportation',
    items: [
      { img: transport1, label: 'School Transportation' },
      { img: transport2, label: 'School Transportation' }
    ]
  },
  {
    id: 'st-arnold',
    title: 'St. Arnold Activity Center',
    items: [
      { img: arnold1, label: 'St. Arnold Activity Center' }
    ]
  },
  {
    id: 'library',
    title: 'Library',
    items: [
      { img: library1, label: 'Library' },
      { img: library2, label: 'Library' },
      { img: library3, label: 'Library' },
      { img: library4, label: 'Library' },
      { img: library5, label: 'Library' },
      { img: library6, label: 'Library' },
      { img: library7, label: 'Library' },
      { img: library8, label: 'Library' },
      { img: library9, label: 'Library' }
    ]
  },
  {
    id: 'avr-conference',
    title: 'AVR & Conference Room',
    items: [
      // { img: avr1, label: 'AVR & Conference Room' },
    ]
  }
];

// Shown in place of a cover photo when a group has no photos yet
function PhotoPlaceholder() {
  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        minHeight: '200px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: '#e5e7eb',
        color: '#6b7280',
        fontSize: '0.95rem',
        fontWeight: 500
      }}
    >
      Photos coming soon
    </div>
  );
}

export default function Facilities() {
  const heroRef = useRef(null);
  const [activeGroup, setActiveGroup] = useState(null); // index of the opened group
  const [lightboxIndex, setLightboxIndex] = useState(null); // index of the opened photo

  const group = activeGroup !== null ? GROUPS[activeGroup] : null;
  const photos = group ? group.items : [];

  // Scroll-linked shrink: writes a 0 -> 1 progress value (--p) straight to the
  // hero's CSS. No React state, no re-renders, no class toggling, so no flicker.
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

  const nextImage = useCallback(() => {
    setLightboxIndex((prev) => (prev === null ? prev : (prev + 1) % photos.length));
  }, [photos.length]);

  const prevImage = useCallback(() => {
    setLightboxIndex((prev) => (prev === null ? prev : (prev - 1 + photos.length) % photos.length));
  }, [photos.length]);

  // Keyboard navigation for lightbox (Arrow keys & Escape)
  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') nextImage();
      if (e.key === 'ArrowLeft') prevImage();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, nextImage, prevImage]);

  const openGroup = (index) => {
    setActiveGroup(index);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const closeGroup = () => {
    setActiveGroup(null);
    setLightboxIndex(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <main className="subpage facilities-page">
      {/* Hero: shrinks as you scroll; the title stays pinned under the navbar */}
      <section ref={heroRef} className="hero-subpage">
        <div className="container">
          <motion.div initial="hidden" animate="visible" variants={fadeInUp}>
            <h1>Facilities</h1>
            <p className="tagline">Our Campus and Learning Spaces</p>
          </motion.div>
        </div>
      </section>

      {/* Intro / Group title */}
      <section className="facilities-intro">
        <div className="facilities-intro-card">
          {group && (
            <button type="button" className="facilities-back" onClick={closeGroup}>
              <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
                <path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              Back to Facilities
            </button>
          )}
          {group && (
            <h2 className="text-xl md:text-2xl font-bold text-green-900 mb-2">{group.title}</h2>
          )}
          {!group && <p>Select a category to view its photos.</p>}
          {group && photos.length === 0 && <p>Photos for this facility are coming soon.</p>}
        </div>
      </section>

      {/* LEVEL 1: Category cards */}
      {!group && (
        <section className="facilities-grid">
          {GROUPS.map((g, index) => (
            <div key={g.id} className="facility-card facility-group-card">
              <div
                className="facility-img-wrap"
                onClick={() => openGroup(index)}
                onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && openGroup(index)}
                role="button"
                tabIndex={0}
                aria-label={`Open ${g.title}, ${g.items.length} photos`}
              >
                {g.items.length > 0 ? (
                  <img src={g.items[0].img} alt={g.title} loading="lazy" />
                ) : (
                  <PhotoPlaceholder />
                )}
              </div>
              <div className="facility-label">
                {g.title}
                <span className="facility-count">{g.items.length} {g.items.length === 1 ? 'photo' : 'photos'}</span>
              </div>
            </div>
          ))}
        </section>
      )}

      {/* LEVEL 2: Photos of the selected category */}
      {group && photos.length > 0 && (
        <section className="facilities-grid">
          {photos.map((facility, index) => (
            <div key={index} className="facility-card">
              <div
                className="facility-img-wrap"
                onClick={() => setLightboxIndex(index)}
                onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && setLightboxIndex(index)}
                role="button"
                tabIndex={0}
                aria-label={`View ${facility.label}`}
              >
                <img src={facility.img} alt={facility.label} loading="lazy" />
              </div>
              <div className="facility-label">{facility.label}</div>
            </div>
          ))}
        </section>
      )}

      {/* Lightbox / Slideshow Modal */}
      {group && lightboxIndex !== null && photos[lightboxIndex] && (
        <div className="lightbox-overlay" onClick={() => setLightboxIndex(null)}>
          <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
            <button className="lightbox-close" onClick={() => setLightboxIndex(null)} aria-label="Close">
              &times;
            </button>

            <button className="lightbox-nav lightbox-prev" onClick={prevImage} aria-label="Previous">
              &#10094;
            </button>

            <img
              src={photos[lightboxIndex].img}
              alt={photos[lightboxIndex].label}
              className="lightbox-image"
            />

            <button className="lightbox-nav lightbox-next" onClick={nextImage} aria-label="Next">
              &#10095;
            </button>

            <div className="lightbox-caption">
              {photos[lightboxIndex].label}
              <span className="text-gray-400 text-sm ml-2">({lightboxIndex + 1} / {photos.length})</span>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}