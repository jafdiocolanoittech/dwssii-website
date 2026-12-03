import { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

import foundation1 from '../../assets/LITURGICAL/foundationday/839490915_122121221277436524_8221436509879532162_n.jpg';
import foundation2 from '../../assets/LITURGICAL/foundationday/833199499_122121221181436524_981995995167309634_n.jpg';
import foundation3 from '../../assets/LITURGICAL/foundationday/833242918_122121222105436524_6025170574494313761_n.jpg';
import foundation4 from '../../assets/LITURGICAL/foundationday/834320693_122121221235436524_8568809140289128060_n.jpg';
import foundation5 from '../../assets/LITURGICAL/foundationday/836200102_122121221259436524_1922724003902616594_n.jpg';
import foundation6 from '../../assets/LITURGICAL/foundationday/836960163_122121221289436524_2379223801769633001_n.jpg';
import guadalupe1 from '../../assets/LITURGICAL/guadalueparishchurch/863383706_122125338237436524_435593420283835.jpg';
import guadalupe2 from '../../assets/LITURGICAL/guadalueparishchurch/825268450_122119223079436524_8880072301950679896_n.jpg';
import guadalupe3 from '../../assets/LITURGICAL/guadalueparishchurch/825336389_122119223031436524_6768304099511734958_n.jpg';
import guadalupe4 from '../../assets/LITURGICAL/guadalueparishchurch/859676493_122125338201436524_557144986367578962_n.jpg';
import guadalupe5 from '../../assets/LITURGICAL/guadalueparishchurch/860072330_122125337751436524_1670473076151308058_n.jpg';
import guadalupe6 from '../../assets/LITURGICAL/guadalueparishchurch/860150570_122125338135436524_924135919322507719_n.jpg';
import guadalupe7 from '../../assets/LITURGICAL/guadalueparishchurch/861861983_122125337793436524_3916422267724814155_n.jpg';
import rosary1 from '../../assets/LITURGICAL/livingrosary/871558545_2073300963318723_8146062495797813638_n.jfif';
import rosary2 from '../../assets/LITURGICAL/livingrosary/873396373_1599305071445731_37264.jfif';
import rosary3 from '../../assets/LITURGICAL/livingrosary/875308528_1549593740258727_15250.jfif';
import rosary4 from '../../assets/LITURGICAL/livingrosary/875352220_2553771278790762_83186.jfif';
import rosary5 from '../../assets/LITURGICAL/livingrosary/876483482_4575085402750639_22938.jfif';
import rosary6 from '../../assets/LITURGICAL/livingrosary/876745055_1595796958510166_22423.jfif';
import rosary7 from '../../assets/LITURGICAL/livingrosary/862806353_1438199004952061_80201.jfif';
import rosary8 from '../../assets/LITURGICAL/livingrosary/862934061_1114912721365844_47445.jfif';
import rosary9 from '../../assets/LITURGICAL/livingrosary/864991365_2022792465029396_34133.jfif';
import rosary10 from '../../assets/LITURGICAL/livingrosary/865140421_1494432292529948_73849.jfif';
import rosary11 from '../../assets/LITURGICAL/livingrosary/867177190_2171025567148650_41046.jfif';
import rosary12 from '../../assets/LITURGICAL/livingrosary/867595287_1987089191971903_38240.jfif';
import rosary13 from '../../assets/LITURGICAL/livingrosary/869774023_2237012363510252_43800.jfif';
import svd1 from '../../assets/LITURGICAL/151yearsofsvd/801465508_865690666511321_9030802512857513906_n.jfif';
import svd2 from '../../assets/LITURGICAL/151yearsofsvd/799676861_1018977481189842_4733125705292142924_n.jfif';
import svd3 from '../../assets/LITURGICAL/151yearsofsvd/799972298_1797106711470827_8851514618459693016_n.jfif';
import svd4 from '../../assets/LITURGICAL/151yearsofsvd/800756457_1061504186592777_7272105251622549452_n.jfif';
import svd5 from '../../assets/LITURGICAL/151yearsofsvd/800862883_2223222745741055_6852771899107707439_n.jfif';
import svd6 from '../../assets/LITURGICAL/151yearsofsvd/800935022_1608342370644249_2953880049986258598_n.jfif';
import svd7 from '../../assets/LITURGICAL/151yearsofsvd/800965818_1426126952770415_3822622411572952300_n.jfif';
import svd8 from '../../assets/LITURGICAL/151yearsofsvd/801056426_4674982519401487_2762077121327435171_n.jfif';
import svd9 from '../../assets/LITURGICAL/151yearsofsvd/801396616_1953264288643202_1515521581558223859_n.jfif';
import svd10 from '../../assets/LITURGICAL/151yearsofsvd/801429621_925852836786913_4874145582023740318_n.jfif';
import confirmation1 from '../../assets/LITURGICAL/cofirmation/844544971_29247982984806514_4961188634780860471_n.jfif';
import confirmation2 from '../../assets/LITURGICAL/cofirmation/833274419_1602664978004858_7624568849628485460_n.jfif';
import confirmation3 from '../../assets/LITURGICAL/cofirmation/839806906_1682166297027309_7721682552912519144_.jfif';
import confirmation4 from '../../assets/LITURGICAL/cofirmation/839915030_4368341953477943_3351449651132141486_n.jfif';
import confirmation5 from '../../assets/LITURGICAL/cofirmation/840578442_1121166193709531_9055413186557600313_n.jfif';
import confirmation6 from '../../assets/LITURGICAL/cofirmation/842421945_1047010645018225_8507787610323275272_n.jfif';
import confirmation7 from '../../assets/LITURGICAL/cofirmation/843029394_1113494777888397_5206491675126664316_n.jfif';
import confirmation8 from '../../assets/LITURGICAL/cofirmation/843042211_1762917084818375_7246808504443023566_n.jfif';
import confirmation9 from '../../assets/LITURGICAL/cofirmation/843976380_1160321392987390_6359544444754818220_n.jfif';
import confirmation10 from '../../assets/LITURGICAL/cofirmation/844296191_2282963935825993_7508006862514871450_n.jfif';
import faith1 from '../../assets/LITURGICAL/faithculture/763805977_1588516149606351_2233434970450411101_n.jfif';
import faith2 from '../../assets/LITURGICAL/faithculture/760671583_3123718724685979_4659434254935339244_n.jfif';
import faith3 from '../../assets/LITURGICAL/faithculture/762606361_4055460748092103_4504874532582410842_n.jfif';
import faith4 from '../../assets/LITURGICAL/faithculture/763129216_1022040087277567_8776496807728323091_n.jfif';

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

const activities = [
  {
    id: 1,
    date: 'October 30, 2026',
    location: '',
    category: 'Marian Devotion',
    title: 'DWSSII Living Rosary 2026: A Community of Faith and Hope Amid Uncertainties',
    paragraphs: [
      'Amid the uncertainties facing Semirara Island, the DWSSII Community gathered this morning, October 30, for the Living Rosary 2026, marking the culmination of the Month of the Holy Rosary.',
      'Guided by the theme, “With Mary, We Pray in Faith, Walk in Hope, and Live in Love,” the activity brought together Divinians in prayer, seeking the guidance and intercession of Our Lady of Guadalupe for our school, our families, and the entire island community.',
      'More than an expression of Marian devotion, the Living Rosary served as a reminder that in times of uncertainty, faith strengthens us, hope sustains us, and prayer unites us.',
      'May Mary continue to guide our community toward brighter days.'
    ],
    hashtag: '#VivereVerbumIntegritate',
    fbLink: 'https://www.facebook.com/share/p/1EchnbfSz3/',
    photos: toPhotos('DWSSII Living Rosary 2026: A Community of Faith and Hope Amid Uncertainties', [
      rosary1, rosary2, rosary3, rosary4, rosary5, rosary6, rosary7, rosary8, rosary9, rosary10, rosary11, rosary12, rosary13
    ])
  },
  {
    id: 2,
    date: 'October 25, 2026',
    location: 'Our Lady of Guadalupe Parish Church',
    category: 'Mass Sponsorship',
    title: 'Mass Sponsorship | Our Lady of Guadalupe Parish Church',
    paragraphs: [
      'With grateful hearts, our JHS, SHS students, faculty and staff gathered for the Mass Sponsorship at Our Lady of Guadalupe Parish Church on October 25, 2026.',
      'We sincerely thank everyone who participated and shared their time and service in this meaningful celebration of faith. May this experience strengthen our faith, deepen our devotion to our Blessed Mother Mary, and inspire us to continue serving God and our community with humble hearts.',
      'May Our Lady of Guadalupe continue to guide and bless us all. 💙🤍',
      'To God be the glory! 🙏✨'
    ],
    hashtag: '#VivereVerbumIntegritate',
    fbLink: 'https://www.facebook.com/share/p/19yvKGpWpi/',
    photos: toPhotos('Mass Sponsorship | Our Lady of Guadalupe Parish Church', [
      guadalupe1, guadalupe2, guadalupe3, guadalupe4, guadalupe5, guadalupe6, guadalupe7
    ])
  },
  {
    id: 3,
    date: 'October 9, 2026',
    location: 'Our Lady of Guadalupe Parish Church, Semirara, Caluya, Antique',
    category: 'Sacrament',
    title: 'DWSSII Confirmation Rites 2026 | A Moment of Faith and Grace',
    paragraphs: [
      'A meaningful celebration of faith as our DWSSII learners received the Sacrament of Confirmation on October 9, 2026, at Our Lady of Guadalupe Parish Church, Semirara, Caluya, Antique.',
      'The Eucharistic Celebration and Confirmation Rites were presided over by His Excellency, Most Rev. Bishop Marvyn A. Maceda, D.D., Bishop of the Diocese of San Jose de Antique.',
      'Through this sacred sacrament, our confirmands were strengthened by the gifts of the Holy Spirit and called to live out their faith as true disciples of Christ.',
      'May the Holy Spirit continue to guide, strengthen, and inspire our confirmands as they grow in faith, wisdom, and love.',
      '“Receive the gift of the Holy Spirit.” Acts 2:38'
    ],
    hashtag: '#VivereVerbumIntegritate',
    fbLink: 'https://www.facebook.com/share/p/19z9TSnF2s/',
    photos: toPhotos('DWSSII Confirmation Rites 2026 | A Moment of Faith and Grace', [
      confirmation1, confirmation2, confirmation3, confirmation4, confirmation5, confirmation6, confirmation7, confirmation8, confirmation9, confirmation10
    ])
  },
  {
    id: 4,
    date: 'October 2026',
    location: '',
    category: 'Eucharistic Celebration',
    title: 'Foundation Day | Eucharistic Celebration 🙏🏻✨',
    paragraphs: [
      'In grateful celebration of 23 years of God’s grace, guidance, and blessings, the Divine Word School of Semirara Island, Inc. gathered as one community for a meaningful Eucharistic Celebration.',
      'As we commemorate another year of our school’s journey, may we continue to live the Word with integrity, rooted in faith, excellence, and service. May God continue to bless our school, our teachers, students, staff, parents, and the entire DWSSII community.',
      'Happy 23rd Founding Anniversary, DWSSII!',
      'Living the Word with Integrity. 🙏🏻✨'
    ],
    hashtag: '#VivereVerbumIntegritate',
    fbLink: 'https://www.facebook.com/share/p/1d7F6dJcry/',
    photos: toPhotos('Foundation Day | Eucharistic Celebration 🙏🏻✨', [
      foundation1, foundation2, foundation3, foundation4, foundation5, foundation6
    ])
  },
  {
    id: 5,
    date: 'September 8, 2026',
    location: '',
    category: 'Eucharistic Celebration',
    title: 'United in Faith: Celebrating Mary’s Nativity and 151 Years of SVD',
    paragraphs: [
      'DWSSII community came together in a Eucharistic celebration commemorating the Feast of the Nativity of the Blessed Virgin Mary and the 151st Founding Anniversary of the Society of the Divine Word (SVD).',
      'The celebration highlighted the community’s shared faith and gratitude for the continued presence and mission of the Divine Word in the lives of its members. It also served as an opportunity to reflect on the SVD’s 151 years of service and commitment to proclaiming the Good News and bringing people together in faith and love.',
      'As the community continues to journey together, the celebration renewed its call to live the Gospel with faith, compassion, and integrity.'
    ],
    hashtag: '#VivereVerbumIntegritate',
    fbLink: 'https://www.facebook.com/share/p/1EF1BG7X8m/',
    photos: toPhotos('United in Faith: Celebrating Mary’s Nativity and 151 Years of SVD', [
      svd1, svd2, svd3, svd4, svd5, svd6, svd7, svd8, svd9, svd10
    ])
  },
  {
    id: 6,
    date: 'August 3, 2026',
    location: '',
    category: 'Eucharistic Celebration',
    title: 'DWSSII Celebrates Faith, Culture, and Service',
    paragraphs: [
      'The Divine Word School of Semirara Island, Inc. community gathered for a meaningful celebration that brought together faith, culture, and a shared commitment to service.',
      'The program began with the Mass of the Holy Spirit, where students, parents, faculty, and staff sought God\'s guidance and blessings for the School Year 2026–2027. This was followed by the launching of the Buwan ng Wikang Pambansa, marking the start of activities that honor the richness of the Filipino language and culture.',
      'The celebration also featured the Induction of Officers of the different school clubs and organizations, together with their moderators and the PTACB.',
      'May this celebration inspire us all to live out our faith, cherish our culture, and serve with purpose throughout the school year.'
    ],
    hashtag: '#VivereVerbumIntegritate',
    fbLink: 'https://www.facebook.com/share/p/19TChVEo71/',
    photos: toPhotos('DWSSII Celebrates Faith, Culture, and Service', [
      faith1, faith2, faith3, faith4
    ])
  }
];

function PhotoMosaic({ photos, onOpen }) {
  const preview = photos.slice(0, 3);
  const extra = photos.length - preview.length;

  return (
    <div className={`lit-mosaic lit-mosaic-${preview.length}`}>
      {preview.map((photo, i) => (
        <button
          key={i}
          type="button"
          className="lit-mosaic-item"
          onClick={() => onOpen(i)}
          aria-label={`View photo ${i + 1} of ${photos.length}`}
        >
          <img src={photo.src} alt={photo.caption} loading="lazy" decoding="async" />
          {i === preview.length - 1 && extra > 0 && (
            <span className="lit-mosaic-more">+{extra}</span>
          )}
          <span className="lit-mosaic-hint" aria-hidden="true">View</span>
        </button>
      ))}
    </div>
  );
}

function Lightbox({ photos, index, onClose, onNext, onPrev }) {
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

  return (
    <motion.div
      className="lit-lightbox"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Photo gallery"
    >
      <button className="lit-lb-close" onClick={onClose} aria-label="Close gallery">&times;</button>

      <button className="lit-lb-nav lit-lb-prev" onClick={(e) => { e.stopPropagation(); onPrev(); }} aria-label="Previous photo">&#10094;</button>

      <motion.figure
        className="lit-lb-figure"
        key={index}
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3 }}
        onClick={(e) => e.stopPropagation()}
      >
        <img src={photo.src} alt={photo.caption} className="lit-lb-image" />
        <figcaption className="lit-lb-caption">
          <span className="lit-lb-counter">{index + 1} / {photos.length}</span>
          {photo.caption}
        </figcaption>
      </motion.figure>

      <button className="lit-lb-nav lit-lb-next" onClick={(e) => { e.stopPropagation(); onNext(); }} aria-label="Next photo">&#10095;</button>

      <div className="lit-lb-thumbs" onClick={(e) => e.stopPropagation()}>
        {photos.map((p, i) => (
          <button
            key={i}
            className={`lit-lb-thumb ${i === index ? 'active' : ''}`}
            onClick={() => onNext(i)}
            aria-label={`Go to photo ${i + 1}`}
          >
            <img src={p.src} alt="" />
          </button>
        ))}
      </div>
    </motion.div>
  );
}

export default function LiturgicalActivities() {
  const [lightbox, setLightbox] = useState({ open: false, post: 0, index: 0 });
  const heroRef = useRef(null);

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

  const openLightbox = (post, index) => setLightbox({ open: true, post, index });
  const closeLightbox = () => setLightbox((s) => ({ ...s, open: false }));

  const currentPhotos = activities[lightbox.post]?.photos || [];

  const nextPhoto = useCallback((direct) => {
    setLightbox((s) => {
      const total = activities[s.post].photos.length;
      const idx = typeof direct === 'number' ? direct : (s.index + 1) % total;
      return { ...s, index: idx };
    });
  }, []);

  const prevPhoto = useCallback(() => {
    setLightbox((s) => {
      const total = activities[s.post].photos.length;
      return { ...s, index: (s.index - 1 + total) % total };
    });
  }, []);

  return (
    <main className="subpage">
      {/* Hero Subpage */}
      <section ref={heroRef} className="hero-subpage">
        <div className="container">
          <motion.div initial="hidden" animate="visible" variants={fadeInUp}>
            <h1>Liturgical Activities</h1>
            <p className="tagline">Living our faith through prayer, worship, and service as one DWSSII community</p>
          </motion.div>
        </div>
      </section>

      {/* ===== NEWS / ARTICLE FEED WITH MULTI-PHOTO GALLERIES ===== */}
      <section className="seminars-section" style={{ padding: '80px 0' }}>
        <div className="container">
          {activities.map((post, pIndex) => {
            const isEven = pIndex % 2 === 0;
            return (
              <motion.article
                key={post.id}
                className={`news-item lit-article ${isEven ? '' : 'reverse'}`}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-100px' }}
                variants={isEven ? fadeInLeft : fadeInRight}
              >
                <div className="lit-gallery-col">
                  <PhotoMosaic photos={post.photos} onOpen={(i) => openLightbox(pIndex, i)} />
                  <p className="lit-gallery-note">
                    {post.photos.length} photos — click any photo to view the gallery
                  </p>
                </div>

                <div className="news-content">
                  <div className="lit-meta">
                    <span className="lit-category">{post.category}</span>
                    <span className="lit-dot" aria-hidden="true">•</span>
                    <span className="lit-date">{post.date}</span>
                  </div>

                  <h3 className="news-title lit-title">{post.title}</h3>
                  {post.location && <span className="news-location">{post.location}</span>}

                  {post.paragraphs.map((p, i) => (
                    <p key={i} className="news-description lit-paragraph">{p}</p>
                  ))}

                  <span className="lit-hashtag">{post.hashtag}</span>

                  {post.fbLink && (
                    <a href={post.fbLink} target="_blank" rel="noopener noreferrer" className="lit-fb-link">
                      <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18" style={{ marginRight: '8px' }}>
                        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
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

      {/* ===== ACTIVITY CARDS ===== */}
      <section className="goals-section">
        <div className="container">
          <div className="history-section" style={{ marginBottom: '48px', borderTop: '2px solid var(--primary-green)' }}>
            <h2 style={{ marginBottom: '24px' }}>Our Liturgical Life</h2>
            <p>
              Divine Word School of Semirara Island Inc. nurtures the faith of its community through prayer, worship, and service.
            </p>
          </div>

          <div className="values-grid">
            <div className="value-card">
              <div className="value-letter">EC</div>
              <h3>Eucharistic Celebrations</h3>
              <p>Masses that gather the school community in thanksgiving, prayer, and worship.</p>
            </div>

            <div className="value-card">
              <div className="value-letter">SA</div>
              <h3>Sacraments</h3>
              <p>Moments of grace, such as Confirmation, that strengthen our learners in faith.</p>
            </div>

            <div className="value-card">
              <div className="value-letter">MD</div>
              <h3>Marian Devotion</h3>
              <p>The Living Rosary and other devotions that draw us closer to Christ through Mary.</p>
            </div>

            <div className="value-card">
              <div className="value-letter">MS</div>
              <h3>Mass Sponsorship</h3>
              <p>Students, faculty, and staff sharing their time and service in the parish.</p>
            </div>
          </div>
        </div>
      </section>

      {/* LIGHTBOX */}
      <AnimatePresence>
        {lightbox.open && (
          <Lightbox
            photos={currentPhotos}
            index={lightbox.index}
            onClose={closeLightbox}
            onNext={nextPhoto}
            onPrev={prevPhoto}
          />
        )}
      </AnimatePresence>
    </main>
  );
}