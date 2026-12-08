import { useRef, useEffect, useState, useCallback } from 'react';

// Import facility images
import entranceSign from '../../assets/facilities/Screenshot 2026-12-07 122808.png';
import lawntennis from '../../assets/facilities/lawntennis.png';
import oval from '../../assets/facilities/oval.png';
import principalsoffice from '../../assets/facilities/principalsoffice.png';
import sciencelab from '../../assets/facilities/sciencelab.png';
import swimmingpool from '../../assets/facilities/swimmingpool.png';
import admin from '../../assets/facilities/admin.png';
import bbcourt from '../../assets/facilities/bbcourt.png';
import comlab from '../../assets/facilities/comlab.png';
import fitnessgym from '../../assets/facilities/fitnessgym.png';
import gs from '../../assets/facilities/gs.png';
import jhs1 from '../../assets/facilities/jhs1.png';

// Chapel photos
import chapel1 from '../../assets/facilities/chapel/chappel.png';
import chapel2 from '../../assets/facilities/chapel/Symmetrical School Entrance in Sunlight.png';

// Covered Hallway & Common Areas photos
import covered1 from '../../assets/facilities/coveredhallways/ec2b2459-2e7e-443f-bcfc-c777944161f2.jpeg';
import covered2 from '../../assets/facilities/coveredhallways/1bf770ae-9e3b-4b43-ac8d-7c792aa58f45.jpeg';
import covered3 from '../../assets/facilities/coveredhallways/7d584d6a-7830-45d1-bbab-0862d3c65a4f.jpeg';
import covered4 from '../../assets/facilities/coveredhallways/199f8886-e4ce-49d2-b713-c20a1002229f.jpeg';
import covered5 from '../../assets/facilities/coveredhallways/646dfa74-ddf4-410d-9d34-f8c49dbc644f.jpeg';
import covered6 from '../../assets/facilities/coveredhallways/a686dec9-7e2f-4cc9-a8da-f07a92cf4760.jpeg';
import covered7 from '../../assets/facilities/coveredhallways/c129f82d-d9d5-4d36-8a81-dd75b79b9653.jpeg';
import covered8 from '../../assets/facilities/coveredhallways/d6c146c0-c623-49db-9902-14adf4b02fe2.jpeg';
import covered9 from '../../assets/facilities/coveredhallways/f03cdddf-170b-4dc3-a7fd-f8e5017aa189.jpeg';
import covered10 from '../../assets/facilities/coveredhallways/f6e5afc8-a730-46bb-a3f4-7e70ec65f790.jpeg';
import covered11 from '../../assets/facilities/coveredhallways/96238f4f-4c45-45f7-b805-ce29b8631087.jpeg';
import covered12 from '../../assets/facilities/coveredhallways/a244064e-0ea7-4ca2-b197-7486178ddfe6.jpeg';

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

// Buildings photos
import building1 from '../../assets/facilities/buildings/c9550c60-feb9-42e6-af7e-20ac72516c37.jpeg';
import building2 from '../../assets/facilities/buildings/chappel.png';
import building3 from '../../assets/facilities/buildings/dc911b68-a7af-4b0b-aed3-39751de9aa7e.jpeg';
import building4 from '../../assets/facilities/buildings/e56642d3-fe88-43cd-aa32-08a3b114dc2c.jpeg';
import building5 from '../../assets/facilities/buildings/f3d7ff0d-d730-4a61-bcbf-26667c35ad74.jpeg';
import building6 from '../../assets/facilities/buildings/Symmetrical School Entrance in Sunlight.png';
import building7 from '../../assets/facilities/buildings/4b8010fb-ffb9-4cdb-8ab0-45084be27e7f.jpeg';
import building8 from '../../assets/facilities/buildings/7e8a99eb-19db-4917-9c0c-9152b2de63e1.jpeg';
import building9 from '../../assets/facilities/buildings/77fb7e9b-c44e-4b1b-a2e8-e1983c98f18c.jpeg';

// Transportation photos
import transport1 from '../../assets/facilities/transportation/a95c926e-8c39-4df1-9f01-ccc26ed5dacf.jpeg';
import transport2 from '../../assets/facilities/transportation/415b62a2-62bf-48d5-935e-345e6814e9d5.jpeg';

/* ---------- EDIT THE GROUPS AND PHOTOS HERE ---------- */
// Each group shows as one clickable card. The first photo is the cover.
const GROUPS = [
  {
    id: 'administrative',
    title: 'Administrative Offices',
    items: [
      { img: admin, label: 'Admin Building' },
      { img: principalsoffice, label: "Principal's Office" }
    ]
  },
  {
    id: 'buildings',
    title: 'Buildings',
    items: [
      { img: building1, label: 'School Building' },
      { img: building2, label: 'School Chapel' },
      { img: building3, label: 'School Building' },
      { img: building4, label: 'School Building' },
      { img: building5, label: 'School Building' },
      { img: building6, label: 'School Entrance' },
      { img: building7, label: 'School Building' },
      { img: building8, label: 'School Building' },
      { img: building9, label: 'School Building' }
    ]
  },
  {
    id: 'academic',
    title: 'Classrooms & Laboratories',
    items: [
      { img: gs, label: 'Grade School Department' },
      { img: jhs1, label: 'Junior High School' },
      { img: sciencelab, label: 'Science Laboratory' },
      { img: comlab, label: 'Computer Laboratory' }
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
    id: 'covered-hallway',
    title: 'Covered Hallway & Common Areas',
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
      { img: covered12, label: 'Covered Hallway' }
    ]
  },

  {
    id: 'sports',
    title: 'Sports Facilities',
    items: [
      // New photos first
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
    id: 'transportation',
    title: 'Transportation',
    items: [
      { img: transport1, label: 'School Transportation' },
      { img: transport2, label: 'School Transportation' }
    ]
  }
];

export default function Facilities() {
  const heroRef = useRef(null);
  const [activeGroup, setActiveGroup] = useState(null); // index of the opened group
  const [lightboxIndex, setLightboxIndex] = useState(null); // index of the opened photo

  const group = activeGroup !== null ? GROUPS[activeGroup] : null;
  const photos = group ? group.items : [];

  // Scroll-linked hero shrink effect (only while the hero is visible on the main page)
  useEffect(() => {
    if (group) return;
    const handleScroll = () => {
      if (heroRef.current) {
        const scrollY = window.scrollY;
        const maxScroll = 350;
        const progress = Math.min(scrollY / maxScroll, 1);
        heroRef.current.style.setProperty('--p', progress);
      }
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [group]);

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
    <main className="facilities-page bg-gray-50 font-sans">
      {/* Hero Section: only on the main Facilities page */}
      {!group && (
        <div
          ref={heroRef}
          className="facilities-hero"
          style={{ width: '100%', maxWidth: '1917px', aspectRatio: '1917 / 958', height: 'auto', margin: '0 auto' }}
        >
          <img
            src={entranceSign}
            alt="Divine Word School entrance in sunlight"
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
          <div className="absolute inset-0 bg-green-900/30"></div>
        </div>
      )}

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
          <h2 className="text-xl md:text-2xl font-bold text-green-900 mb-2">
            {group ? group.title : ''}
          </h2>
          {!group && <p>Select a category to view its photos.</p>}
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
                <img src={g.items[0].img} alt={g.title} loading="lazy" />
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
      {group && (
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