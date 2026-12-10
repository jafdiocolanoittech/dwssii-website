import { useState, useEffect, useCallback, useRef } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { createPortal } from 'react-dom';

// ===== SUBHERO + DIRECTOR PORTRAIT (same assets the School Director page already uses) =====
import sdBanner from '../../assets/navbar/sd.png';
import directorImage from "../../assets/director's council/profile/sd-1.jpeg";
import joanImage from "../../assets/director's council/profile/joan.png";

// ===== ASSET LOADING =====
// import.meta.glob handles filenames with spaces/parentheses safely and
// reads straight from the folders, so nothing is hand-typed into import paths.
const secretaryModules = import.meta.glob(
  '../../assets/directorsoffice/secretary/*.{jpeg,jpg,png,webp}',
  { eager: true, import: 'default' }
);
const officeModules = import.meta.glob(
  '../../assets/directorsoffice/office/*.{jpeg,jpg,png,webp}',
  { eager: true, import: 'default' }
);
const meetingModules = import.meta.glob(
  '../../assets/directorsoffice/meetings/*.{jpeg,jpg,png,webp}',
  { eager: true, import: 'default' }
);
const galleryModules = import.meta.glob(
  '../../assets/directorsoffice/gallery/*.{jpeg,jpg,png,webp}',
  { eager: true, import: 'default' }
);

const fileName = (path) => path.split('/').pop();

// Pick modules by the exact filenames supplied, in the supplied order.
// Any filename that is not found is skipped (and warned about in dev).
const pickInOrder = (modules, names) => {
  const byName = Object.fromEntries(
    Object.entries(modules).map(([p, url]) => [fileName(p), url])
  );
  return names
    .map((n) => {
      if (!byName[n] && import.meta.env.DEV) console.warn('Missing asset:', n);
      return byName[n] ? { name: n, src: byName[n] } : null;
    })
    .filter(Boolean);
};

const SECRETARY_FILES = [
  'c5af9ab5-4005-4cf7-8b5f-a3715b9bba22 (1).jpeg',
  'e7d471b5-8234-4b27-880b-6f5604fae142 (1).jpeg',
  '5f15d3ef-e0f1-4953-b1db-f423468b24f0 (2).jpeg',
  '51e9b282-ad78-4115-9b03-e8680fc76d32 (1).jpeg',
  'c0dd87ff-42db-4bb4-bf5a-ad798931c0a8 (1).jpeg',
];

const OFFICE_FILES = [
  '3528978a-633f-45d1-8bc7-5cc8bdb4a4f0.jpeg',
  '0e7b0d67-85a0-40e4-8447-b2bf53d60827.jpeg',
  
  
  'da64703d-30ed-49e6-b98a-126198f7655f.jpeg',
  '2c4ee974-b05f-43b7-b7df-fa6f7ac3417f.jpeg',
  '17f323a9-a24e-47cc-80ea-2dbcc6d58450.jpeg',
  
  '97f5351d-2044-4c64-8f19-666de0f31534.jpeg',
  '77cabb0a-1fd7-4c98-b37d-77711d563a0c.jpeg',
  '22f125bf-814e-484b-a44b-d5c013d89c6f.jpeg',
  'edc17b24-0af5-4334-bebb-15ab120c6dce.jpeg',
  '9de40029-ed91-43f7-bbe9-c83ef20733d3.jpeg',
  '96a31c84-8cc1-4406-9ee9-2aa4a98c3ff9.jpeg',
  '12c01c21-02e2-40ad-ae60-bba011e3f2f0.jpeg',
  '0f958aaa-4a53-484a-855c-ab2b9850d102.jpeg',
];

const MEETING_FILES = [
  'd5b99e09-a2cd-4401-aee8-9adfa5ffc959 (1).jpeg',
  '250c960d-c948-41ff-8541-950985e1b872 (1).jpeg',
  '0948d5a9-025e-4ba8-bb39-1cf684e56a6d.jpeg',
  'b1849c28-fd65-4eed-8968-584b1fc3e171.jpeg',
  '99085baa-6f8f-46f0-9e8d-ef7cf18b592b.jpeg',
  'de93d215-daaa-4377-b12f-f6fa592bca61.jpeg',
  'e35746b1-f8ad-4d2f-8f80-323828de6dfe (1).jpeg',
  'ead51c3e-98cf-44a1-92cb-03d6cdfe42e5.jpeg',
  '1ef7deb5-b592-44e3-9ec6-bfc88065b6d0.jpeg',
  '8c3834b7-8c32-4d12-b14a-83701cadf330.jpeg',
  '66c17e9e-95ea-43d5-93d2-af26808d25b5.jpeg',
];

// The gallery photo that must always come first.
const GALLERY_FIRST = '915b3ef6-01d3-4336-96a7-e809fa5ea19d.jpeg';

// The secretary photos now live in the Events and Activities gallery.
const secretaryGalleryImages = pickInOrder(secretaryModules, SECRETARY_FILES);

// The one photo that stays in the secretary section.
const SECRETARY_KEPT_FILE = 'c29740f9-eb05-4d06-b6e6-97ec13cdaf75.jpeg';
const secretaryImages = pickInOrder(officeModules, [SECRETARY_KEPT_FILE]);
const officeImages = pickInOrder(officeModules, OFFICE_FILES);
const meetingImages = pickInOrder(meetingModules, MEETING_FILES);

// Gallery: pinned first image, then the rest in stable alphabetical order.
// Files like "name (1).jpeg" are skipped when "name.jpeg" also exists
// (filename-based duplicate guard; byte-identical check is done at build time, see notes).
const buildGallery = () => {
  const entries = Object.entries(galleryModules).map(([p, src]) => ({
    name: fileName(p),
    src,
  }));
  const names = new Set(entries.map((e) => e.name));
  const withoutCopies = entries.filter((e) => {
    const m = e.name.match(/^(.*?)\s*\(\d+\)(\.[^.]+)$/);
    return !(m && names.has(m[1] + m[2]));
  });
  const first = withoutCopies.find((e) => e.name === GALLERY_FIRST);
  const rest = withoutCopies
    .filter((e) => e.name !== GALLERY_FIRST)
    .sort((a, b) => a.name.localeCompare(b.name));
  if (!first && import.meta.env.DEV) console.warn('Missing first gallery image:', GALLERY_FIRST);
  // The secretary photos are added at the end of the gallery.
  const all = [...(first ? [first] : []), ...rest, ...secretaryGalleryImages];
  return all;
};

const galleryImages = buildGallery();

const fadeInUp = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] },
  },
};

// ===== LIGHTBOX =====
function Lightbox({ images, index, onClose, onPrev, onNext, altPrefix }) {
  const touchStartX = useRef(null);
  const closeBtnRef = useRef(null);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowLeft') onPrev();
      else if (e.key === 'ArrowRight') onNext();
    };
    window.addEventListener('keydown', onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [onClose, onPrev, onNext]);

  const onTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };
  const onTouchEnd = (e) => {
    if (touchStartX.current == null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(dx) > 50) (dx > 0 ? onPrev : onNext)();
    touchStartX.current = null;
  };

  return (
    <div
      className="do-lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={`${altPrefix} image viewer`}
      onClick={onClose}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      <button
        ref={closeBtnRef}
        className="do-lightbox__btn do-lightbox__close"
        onClick={onClose}
        aria-label="Close image viewer"
      >
        &times;
      </button>
      <button
        className="do-lightbox__btn do-lightbox__prev"
        onClick={(e) => { e.stopPropagation(); onPrev(); }}
        aria-label="Previous photograph"
      >
        &#8249;
      </button>
      <figure className="do-lightbox__figure" onClick={(e) => e.stopPropagation()}>
        <img
          src={images[index].src}
          alt={`${altPrefix} photograph ${index + 1} of ${images.length}`}
          className="do-lightbox__img"
          decoding="async"
        />
        <figcaption className="do-lightbox__count">
          {index + 1} / {images.length}
        </figcaption>
      </figure>
      <button
        className="do-lightbox__btn do-lightbox__next"
        onClick={(e) => { e.stopPropagation(); onNext(); }}
        aria-label="Next photograph"
      >
        &#8250;
      </button>
    </div>
  );
}

export default function SchoolDirector() {
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [secretaryIndex, setSecretaryIndex] = useState(null);
  const [highlightIndex, setHighlightIndex] = useState(null);
  const [meetingIndex, setMeetingIndex] = useState(null);

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);
  const prev = useCallback(
    () => setLightboxIndex((i) => (i === null ? i : (i - 1 + galleryImages.length) % galleryImages.length)),
    []
  );
  const next = useCallback(
    () => setLightboxIndex((i) => (i === null ? i : (i + 1) % galleryImages.length)),
    []
  );

  const closeMeeting = useCallback(() => setMeetingIndex(null), []);
  const prevMeeting = useCallback(
    () => setMeetingIndex((i) => (i === null ? i : (i - 1 + meetingImages.length) % meetingImages.length)),
    []
  );
  const nextMeeting = useCallback(
    () => setMeetingIndex((i) => (i === null ? i : (i + 1) % meetingImages.length)),
    []
  );
  const closeHighlight = useCallback(() => setHighlightIndex(null), []);
  const prevHighlight = useCallback(
    () => setHighlightIndex((i) => (i === null ? i : (i - 1 + officeImages.length) % officeImages.length)),
    []
  );
  const nextHighlight = useCallback(
    () => setHighlightIndex((i) => (i === null ? i : (i + 1) % officeImages.length)),
    []
  );
  const closeSecretary = useCallback(() => setSecretaryIndex(null), []);
  const prevSecretary = useCallback(
    () => setSecretaryIndex((i) => (i === null ? i : (i - 1 + secretaryImages.length) % secretaryImages.length)),
    []
  );
  const nextSecretary = useCallback(
    () => setSecretaryIndex((i) => (i === null ? i : (i + 1) % secretaryImages.length)),
    []
  );

  return (
    <main className="subpage">
      {/* ===== 2. SUBHERO (unchanged markup/classes from the School Director page) ===== */}
      <section className="sd-hero">
        <img
          src={sdBanner}
          alt="Office of the School Director banner"
          className="sd-hero__img"
        />
        <div className="sd-hero__overlay" />
      </section>

      {/* ===== 3. CENTERED DIRECTOR PORTRAIT -> EXISTING CREDENTIALS PAGE ===== */}
      <section className="do-portrait-section" aria-labelledby="do-portrait-heading">
        <div className="do-wrap">
          <motion.div
            className="do-portrait"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
          >
            <h1 id="do-portrait-heading" className="do-visually-hidden">
              Director&rsquo;s Office
            </h1>
            <Link
              to="/administration/school-director/credentials"
              className="do-portrait__link"
              aria-label="View Fr. Rico Glenn C. Deuna's profile and credentials"
            >
              <div className="do-portrait__frame">
                <img
                  src={directorImage}
                  alt="Fr. Rico Glenn C. Deuna, School Director of DWSSII"
                  className="do-portrait__img"
                  decoding="async"
                />
              </div>
            </Link>
            <div className="do-portrait__caption">
              <Link to="/administration/school-director/credentials" className="do-portrait__cta">
                View Director&rsquo;s Profile <span aria-hidden="true">&rarr;</span>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ===== 4. INTRODUCTION: SECRETARY (LEFT) + DESCRIPTION & PHOTO ROW (RIGHT) ===== */}
      <section className="do-intro-section" aria-labelledby="do-intro-heading">
        <div className="do-intro-grid">
          <motion.div
            className="do-intro-media"
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="do-secretary__frame">
              <img
                src={joanImage}
                alt="Joan Frances M. Anobong, Secretary of the School Director's Office"
                className="do-secretary__img"
                decoding="async"
              />
            </div>
            <div className="do-secretary__caption">
              <h3 className="do-secretary__name">Joan Frances M. Anobong</h3>
              <p className="do-secretary__label">Secretary &middot; Office of the School Director</p>
            </div>

            {/* Short blurb under Joan's name, filling the left column */}
            <div className="do-secretary__desk">
              <h3 className="do-secretary__desk-title">The Secretary&rsquo;s Desk</h3>
              <p className="do-secretary__desk-text">
                Visitors, letters, and requests for the School Director first pass through
                this desk. The secretary receives them, keeps his calendar in order, and
                makes sure each concern reaches the right office, so that meetings start
                on time and nothing waits unanswered.
              </p>
              <ul className="do-secretary__desk-tags">
                <li>Welcoming visitors</li>
                <li>Handling letters and requests</li>
                <li>Keeping the Director&rsquo;s calendar</li>
              </ul>
            </div>
          </motion.div>

          <motion.div
            className="do-intro-content"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
          >
            <span className="do-eyebrow">About the Office</span>
            <h2 id="do-intro-heading" className="do-section-title">Director&rsquo;s Office</h2>
            <p className="do-text">
              The Director&rsquo;s Office of Divine Word School of Semirara Island, Inc. (DWSSII)
              provides administrative leadership for the school. It serves as the central point
              for coordinating the work of the school&rsquo;s offices and departments in support
              of its overall operations.
            </p>
            <p className="do-text">
              Together with the School Director&rsquo;s secretary, the office assists with
              correspondence, scheduling, and communication, helping ensure that the
              school&rsquo;s administration is organized, responsive, and aligned with its
              Catholic, Divine Word mission.
            </p>
          </motion.div>

          {/* Photo row lives INSIDE the grid, under the description and beside Joan */}
          {secretaryImages.length > 0 && (
            <motion.div
              className="do-intro-row2"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
            >
              <button
                type="button"
                className="do-intro-row2__photo"
                onClick={() => setSecretaryIndex(0)}
                aria-label="Enlarge secretary photograph"
              >
                <img
                  src={secretaryImages[0].src}
                  alt="Director's Office secretary at work"
                  loading="lazy"
                  decoding="async"
                />
              </button>
            </motion.div>
          )}
        </div>
      </section>

      {/* ===== 5. OFFICE HIGHLIGHTS ===== */}
      {officeImages.length > 0 && (
        <section className="do-highlights-section" aria-labelledby="do-highlights-heading">
          <div className="do-wrap">
            <div className="do-section-header">
              <span className="do-eyebrow">Inside the Office</span>
              <h2 id="do-highlights-heading" className="do-section-title">Director's Office</h2>
            </div>
            <div className="do-highlights-grid">
              {officeImages.map((img, i) => (
                <motion.figure
                  key={img.name}
                  className={`do-highlight do-highlight--${i % 15}`}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.5, delay: (i % 3) * 0.06 }}
                >
                  <button
                    type="button"
                    className="do-highlight__btn"
                    onClick={() => setHighlightIndex(i)}
                    aria-label={`Enlarge office highlight ${i + 1} of ${officeImages.length}`}
                  >
                    <img
                      src={img.src}
                      alt={`Director's Office highlight ${i + 1}`}
                      loading="lazy"
                      decoding="async"
                    />
                  </button>
                </motion.figure>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ===== MEETINGS ===== */}
      {meetingImages.length > 0 && (
        <section className="do-meetings-section" aria-labelledby="do-meetings-heading">
          <div className="do-wrap">
            <div className="do-section-header">
              <span className="do-eyebrow">Coordination</span>
              <h2 id="do-meetings-heading" className="do-section-title">In Session</h2>
            </div>
            <div className="do-meetings-grid">
              {meetingImages.map((img, i) => (
                <motion.figure
                  key={img.name}
                  className={`do-meeting do-meeting--${i}`}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.5, delay: (i % 3) * 0.06 }}
                >
                  <button
                    type="button"
                    className="do-meeting__btn"
                    onClick={() => setMeetingIndex(i)}
                    aria-label={`Enlarge meeting photograph ${i + 1} of ${meetingImages.length}`}
                  >
                    <img
                      src={img.src}
                      alt={`Director's Office meeting photograph ${i + 1}`}
                      loading="lazy"
                      decoding="async"
                    />
                  </button>
                </motion.figure>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ===== 6. GALLERY ===== */}
      {galleryImages.length > 0 && (
        <section className="do-gallery-section" aria-labelledby="do-gallery-heading">
          <div className="do-wrap">
            <div className="do-section-header">
              <span className="do-eyebrow">Photo Collection</span>
              <h2 id="do-gallery-heading" className="do-section-title">Events and Activities</h2>
            </div>

            <div className="do-gallery-grid">
              {galleryImages.map((img, i) => (
                <button
                  key={img.src}
                  type="button"
                  className={`do-gallery-item do-gallery-item--${i % 10}`}
                  onClick={() => setLightboxIndex(i)}
                  aria-label={`Open gallery photograph ${i + 1} of ${galleryImages.length}`}
                >
                  <img
                    src={img.src}
                    alt={`Director's Office gallery photograph ${i + 1}`}
                    loading={i < 6 ? 'eager' : 'lazy'}
                    decoding="async"
                    onLoad={(e) => {
                      const r = e.currentTarget.naturalWidth / e.currentTarget.naturalHeight;
                      e.currentTarget.parentElement.style.flex = `${r} 1 calc(var(--row-h) * ${r})`;
                    }}
                  />
                </button>
              ))}
            </div>
          </div>
        </section>
      )}

      {meetingIndex !== null && (
        <Lightbox
          images={meetingImages}
          index={meetingIndex}
          onClose={closeMeeting}
          onPrev={prevMeeting}
          onNext={nextMeeting}
          altPrefix="Director's Office meetings"
        />
      )}

      {highlightIndex !== null && (
        <Lightbox
          images={officeImages}
          index={highlightIndex}
          onClose={closeHighlight}
          onPrev={prevHighlight}
          onNext={nextHighlight}
          altPrefix="Director's Office highlights"
        />
      )}

      {secretaryIndex !== null && (
        <Lightbox
          images={secretaryImages}
          index={secretaryIndex}
          onClose={closeSecretary}
          onPrev={prevSecretary}
          onNext={nextSecretary}
          altPrefix="Director's Office secretary"
        />
      )}

      {lightboxIndex !== null && (
        <Lightbox
          images={galleryImages}
          index={lightboxIndex}
          onClose={closeLightbox}
          onPrev={prev}
          onNext={next}
          altPrefix="Events and Activities"
        />
      )}
    </main>
  );
}