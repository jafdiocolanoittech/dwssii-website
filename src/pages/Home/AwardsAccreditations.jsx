import { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// Trophies & certificates
import award1 from '../../assets/awards/awards/f6fbb3bf-fc5c-41d5-9904-6f290adeb8e2.jpeg';
import award2 from '../../assets/awards/awards/4b65ae5d-a804-4bb5-84d5-65a27c711979.jpeg';
import award3 from '../../assets/awards/awards/5b8418ee-2b68-4c0c-9fd9-41fca1dcb5a1.jpeg';
import award4 from '../../assets/awards/awards/5e8a0b3a-8979-4c2f-8faf-d9ac7e903ccd.jpeg';
import award5 from '../../assets/awards/awards/7f9a5e4c-a133-4ed5-ae1d-8af40ef17821.jpeg';
import award6 from '../../assets/awards/awards/9a1939e6-e9cc-4a78-9774-faddce79c024.jpeg';
import award7 from '../../assets/awards/awards/16e8d766-bddc-418e-be52-b561ab3dc73a.jpeg';
import award8 from '../../assets/awards/awards/93e1a502-d8fe-44cc-94b5-4d79fafd0902.jpeg';
import award9 from '../../assets/awards/awards/693b2881-dffd-44e1-b3d2-0cfd01105568.jpeg';
import award10 from '../../assets/awards/awards/987eccea-cf5a-4022-a042-7933f098d1d9.jpeg';
import award11 from '../../assets/awards/awards/02334c5f-28fe-49e4-8000-218d1ab95015.jpeg';
import award12 from '../../assets/awards/awards/8330a0a8-7d15-472f-a79f-482ecbeaf2b1.jpeg';
import award13 from '../../assets/awards/awards/8682f377-44cc-4ba4-855e-253fa16824ea.jpeg';
import award14 from '../../assets/awards/awards/22382bce-e5f7-4318-9f9b-7af33fcf9ffe.jpeg';
import award15 from '../../assets/awards/awards/726615f1-3250-4859-9b59-6727a2133aac.jpeg';
import award16 from '../../assets/awards/awards/a839c64d-e8f7-4e8c-b06b-21692112e31e.jpeg';
import award17 from '../../assets/awards/awards/aa1761bf-886d-484c-b091-6046c2266ff5.jpeg';
import award18 from '../../assets/awards/awards/b856d1c9-4e02-4e14-ad48-74f07f7550b8.jpeg';
import award19 from '../../assets/awards/awards/ba4ded4c-7658-4f50-af9f-301bc0f00293.jpeg';
import award20 from '../../assets/awards/awards/d1dfb8d5-cd1e-435d-a7da-4f300be44c7f.jpeg';
import award21 from '../../assets/awards/awards/eb80ab76-3f49-4381-9285-9e0df30bb2ad.jpeg';
import award22 from '../../assets/awards/awards/ee6b5b8b-c58d-45ff-894b-fce883cc972a.jpeg';

// Facebook award posts: Medalists
import medalist1 from '../../assets/awards/fbawards/medalists/933598432_122185680962647603_3121335230650538259_n.jpg';

// Facebook award posts: Likha Fashion House
import likha1 from '../../assets/awards/fbawards/likhafashionhouse/931399478_122131617141436524_8405900310553197443_n.jpg';
import likha2 from '../../assets/awards/fbawards/likhafashionhouse/931847508_122131617153436524_6925803662013600662_n.jpg';
import likha3 from '../../assets/awards/fbawards/likhafashionhouse/933018904_122131617165436524_492739303008842315_n.jpg';
import likha4 from '../../assets/awards/fbawards/likhafashionhouse/933564045_122131617045436524_2383695610693699846_n.jpg';
import likha5 from '../../assets/awards/fbawards/likhafashionhouse/929650485_122131617123436524_1334195931475207105_n.jpg';
import likha6 from '../../assets/awards/fbawards/likhafashionhouse/929822232_122131617069436524_2818686421720546190_n.jpg';

const fadeInUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] } }
};
const fadeInLeft = {
  hidden: { opacity: 0, x: -40 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] } }
};
const fadeInRight = {
  hidden: { opacity: 0, x: 40 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] } }
};

const toPhotos = (title, images) => images.map((src) => ({ src, caption: title }));

/* ---------- 1. AWARD POSTS (from Facebook). Add new posts at the TOP. ----------
   Fields:
   - date, level, hashtag, fbLink: optional (left empty = not shown)
   - awardees: [{ award, name }]              -> simple award / name rows
   - results:  [{ heading, items: ['...'] }]  -> grouped list of awards
   The layout zigzags automatically (left, right, left, ...).
*/
const AWARD_POSTS = [
  {
    id: 1,
    date: '',
    category: 'Sports',
    level: 'APAAM 2026',
    title: 'DWSSII Athlete Bags First Gold of the Year for the community at APAAM!',
    paragraphs: [
      'A Divinian secured his first gold medal of the year at the APAAM 2026 Athletics Events.',
      'Hello, WVRAA, DWSSII is on its way!',
      'Congratulations, John B. Villagracia!'
    ],
    awardees: [],
    results: [],
    hashtag: '#VivereVerbumIntegritate',
    fbLink: 'https://www.facebook.com/share/p/1K3W3iCnnF/',
    photos: toPhotos('DWSSII Athlete Bags First Gold of the Year for the community at APAAM!', [medalist1])
  },
  {
    id: 2,
    date: '',
    category: 'Arts & Fashion',
    level: 'FashionIsla 2026',
    title: 'Back-to-Back Grand Champions!',
    paragraphs: [
      'Another year, another remarkable achievement for the Divine Word School of Semirara Island, Incorporated.',
      'Congratulations to Likha Fashion House 2026 for successfully defending its title and bringing home the Grand Championship at this year’s FashionIsla!',
      'Carrying the mindset of “Go Beyond Usual,” our students once again proved that creativity, teamwork, dedication, and perseverance can turn extraordinary ideas into remarkable creations. This victory is not only a recognition of their artistic talents but also a testament to the hard work, countless preparations, and commitment poured into every detail of their presentation.',
      'We proudly recognize the efforts of our Creative Director, head designers, head stylists, student assistants, and models, whose collective talents and contributions made this achievement possible. Behind every creation was a team willing to learn, collaborate, overcome challenges, and give their very best.',
      'We also extend our appreciation to SK Semirara for providing our students with this meaningful platform to showcase their talents and creativity, as well as to everyone who supported and guided the team throughout their journey.',
      'To our students, may this victory remind you that your talents become even more meaningful when shared with others. Continue to create, lead, inspire, and go beyond what is expected of you.'
    ],
    awardees: [],
    results: [
      {
        heading: 'Street Wear',
        items: ['Best in Design Male', 'Best in Model Male']
      },
      {
        heading: 'Avant Garde',
        items: ['Best in Design Male', 'Best in Design Female', 'Best in Model Male']
      },
      {
        heading: 'Haute Couture',
        items: ['Best in Design Male', 'Best in Design Female', 'Best in Model Male', 'Best in Model Female']
      },
      {
        heading: 'Overall',
        items: ['Grand Champion']
      }
    ],
    closing: 'We are incredibly proud of you! Likha Fashion House 2026, Grand Champion! Congratulations, Divinians! Your DWSSII family celebrates with you!',
    hashtag: '',
    fbLink: 'https://www.facebook.com/share/p/1CXeQPtCSf/',
    photos: toPhotos('Likha Fashion House 2026: Grand Champion, FashionIsla', [
      likha1, likha2, likha3, likha4, likha5, likha6
    ])
  }
];

/* ---------- 2. TROPHIES & CERTIFICATES (photos only) ---------- */
const WALL_PHOTOS = toPhotos('DWSSII Awards & Recognitions', [
  award1, award2, award3, award4, award5, award6, award7, award8,
  award9, award10, award11, award12, award13, award14, award15, award16,
  award17, award18, award19, award20, award21, award22
]);

/* ---------- COMPONENTS ---------- */
function PhotoMosaic({ photos, onOpen }) {
  if (!photos.length) {
    return <div className="aw-mosaic-empty">Photos coming soon</div>;
  }
  const preview = photos.slice(0, 3);
  const extra = photos.length - preview.length;

  return (
    <div className={`aw-mosaic aw-mosaic-${preview.length}`}>
      {preview.map((photo, i) => (
        <button
          key={i}
          type="button"
          className="aw-mosaic-item"
          onClick={() => onOpen(i)}
          aria-label={`View photo ${i + 1} of ${photos.length}`}
        >
          <img src={photo.src} alt={photo.caption} loading="lazy" decoding="async" />
          {i === preview.length - 1 && extra > 0 && <span className="aw-mosaic-more">+{extra}</span>}
          <span className="aw-mosaic-hint" aria-hidden="true">View</span>
        </button>
      ))}
    </div>
  );
}

function Lightbox({ photos, index, onClose, onNext, onPrev, onJump }) {
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNext();
      if (e.key === 'ArrowLeft') onPrev();
    };
    document.addEventListener('keydown', onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [onClose, onNext, onPrev]);

  const photo = photos[index];
  if (!photo) return null;

  return (
    <motion.div
      className="aw-lightbox"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Awards gallery"
    >
      <button className="aw-lb-close" onClick={onClose} aria-label="Close gallery">&times;</button>

      <button className="aw-lb-nav aw-lb-prev" onClick={(e) => { e.stopPropagation(); onPrev(); }} aria-label="Previous photo">&#10094;</button>

      <motion.figure
        className="aw-lb-figure"
        key={index}
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3 }}
        onClick={(e) => e.stopPropagation()}
      >
        <img src={photo.src} alt={photo.caption} className="aw-lb-image" />
        <figcaption className="aw-lb-caption">
          <span className="aw-lb-counter">{index + 1} / {photos.length}</span>
          {photo.caption}
        </figcaption>
      </motion.figure>

      <button className="aw-lb-nav aw-lb-next" onClick={(e) => { e.stopPropagation(); onNext(); }} aria-label="Next photo">&#10095;</button>

      <div className="aw-lb-thumbs" onClick={(e) => e.stopPropagation()}>
        {photos.map((p, i) => (
          <button
            key={i}
            className={`aw-lb-thumb ${i === index ? 'active' : ''}`}
            onClick={() => onJump(i)}
            aria-label={`Go to photo ${i + 1}`}
          >
            <img src={p.src} alt="" />
          </button>
        ))}
      </div>
    </motion.div>
  );
}

export default function AwardsAccreditations() {
  const heroRef = useRef(null);
  const [lightbox, setLightbox] = useState({ open: false, photos: [], index: 0 });

  // Scroll-linked hero shrink (same as the other subpages)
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

  // Lightbox controls (shared by the posts and the wall)
  const openLightbox = (photos, index) => setLightbox({ open: true, photos, index });
  const closeLightbox = () => setLightbox((s) => ({ ...s, open: false }));
  const nextPhoto = useCallback(() => {
    setLightbox((s) => ({ ...s, index: (s.index + 1) % s.photos.length }));
  }, []);
  const prevPhoto = useCallback(() => {
    setLightbox((s) => ({ ...s, index: (s.index - 1 + s.photos.length) % s.photos.length }));
  }, []);
  const jumpPhoto = useCallback((i) => {
    setLightbox((s) => ({ ...s, index: i }));
  }, []);

  return (
    <main className="subpage">
      {/* Hero */}
      <section ref={heroRef} className="hero-subpage">
        <div className="container">
          <motion.div initial="hidden" animate="visible" variants={fadeInUp}>
            <h1>Awards & Accreditations</h1>
            <p className="tagline">A Legacy of Excellence and Recognition</p>
          </motion.div>
        </div>
      </section>

      {/* ===== AWARD NEWS FEED (zigzag; hidden if the list is empty) ===== */}
      {AWARD_POSTS.length > 0 && (
        <section className="aw-feed-section">
          <div className="container">
            <motion.div
              className="aw-section-head"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
            >
              <span className="aw-eyebrow">Latest Awards</span>
              <h2 className="aw-section-title">Award Highlights</h2>
            </motion.div>

            {AWARD_POSTS.map((post, pIndex) => {
              const isEven = pIndex % 2 === 0;
              return (
                <motion.article
                  key={post.id}
                  className={`aw-article ${isEven ? '' : 'reverse'}`}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: '-100px' }}
                  variants={isEven ? fadeInLeft : fadeInRight}
                >
                  <div className="aw-gallery-col">
                    <PhotoMosaic photos={post.photos} onOpen={(i) => openLightbox(post.photos, i)} />
                    {post.photos.length > 1 && (
                      <p className="aw-gallery-note">
                        {post.photos.length} photos — click any photo to view the gallery
                      </p>
                    )}
                  </div>

                  <div className="aw-content">
                    <div className="aw-meta">
                      <span className="aw-category">{post.category}</span>
                      {post.level && <span className="aw-level">{post.level}</span>}
                      {post.date && <span className="aw-date">{post.date}</span>}
                    </div>

                    <h3 className="aw-title">{post.title}</h3>

                    {post.paragraphs.map((p, i) => (
                      <p key={i} className="aw-paragraph">{p}</p>
                    ))}

                    {post.awardees && post.awardees.length > 0 && (
                      <ul className="aw-awardees">
                        {post.awardees.map((a, i) => (
                          <li key={i} className="aw-awardee">
                            <span className="aw-awardee-award">{a.award}</span>
                            <span className="aw-awardee-name">{a.name}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    {post.results && post.results.length > 0 && (
                      <div className="aw-results">
                        {post.results.map((group, gi) => (
                          <div key={gi} className="aw-results-group">
                            <h4 className="aw-results-heading">{group.heading}</h4>
                            <ul className="aw-results-list">
                              {group.items.map((item, ii) => (
                                <li key={ii}>{item}</li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    )}

                    {post.closing && <p className="aw-paragraph aw-closing">{post.closing}</p>}

                    {post.hashtag && <span className="aw-hashtag">{post.hashtag}</span>}

                    {post.fbLink && (
                      <a href={post.fbLink} target="_blank" rel="noopener noreferrer" className="aw-fb-link">
                        <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18" style={{ marginRight: '8px' }}>
                          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                        </svg>
                        View Full Post on Facebook
                      </a>
                    )}
                  </div>
                </motion.article>
              );
            })}
          </div>
        </section>
      )}

      {/* ===== TROPHIES & CERTIFICATES ===== */}
      <section className="aw-wall-section">
        <div className="container">
          <motion.div
            className="aw-section-head"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
          >
            <span className="aw-eyebrow">Our Collection</span>
            <h2 className="aw-section-title">Trophies & Certificates</h2>
            <p className="aw-section-sub">Click any photo to view it in full.</p>
          </motion.div>

          <div className="aw-wall">
            {WALL_PHOTOS.map((photo, i) => (
              <button
                key={i}
                type="button"
                className="aw-wall-item"
                onClick={() => openLightbox(WALL_PHOTOS, i)}
                aria-label={`View award photo ${i + 1}`}
              >
                <img src={photo.src} alt={`DWSSII award ${i + 1}`} loading="lazy" decoding="async" />
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* LIGHTBOX */}
      <AnimatePresence>
        {lightbox.open && (
          <Lightbox
            photos={lightbox.photos}
            index={lightbox.index}
            onClose={closeLightbox}
            onNext={nextPhoto}
            onPrev={prevPhoto}
            onJump={jumpPhoto}
          />
        )}
      </AnimatePresence>
    </main>
  );
}