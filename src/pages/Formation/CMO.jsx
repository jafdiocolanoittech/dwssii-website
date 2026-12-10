import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

// Personnel Images
import cmoHeadImage from "../../assets/director's council/profile/minister2.png";
import cmoCombinedImage from '../../assets/images/cmo.png'; // Combined photo for staff

// Gallery / Activity Images (50 photos, in display order)
import cmoGal1 from '../../assets/cmo/867595287_1987089191971903_38240.jfif';
import cmoGal2 from '../../assets/cmo/869774023_2237012363510252_43800.jfif';
import cmoGal3 from '../../assets/cmo/873396373_1599305071445731_37264.jfif';
import cmoGal4 from '../../assets/cmo/875308528_1549593740258727_15250.jfif';
import cmoGal5 from '../../assets/cmo/876483482_4575085402750639_22938.jfif';
import cmoGal6 from '../../assets/cmo/a31ff581-5e4f-408c-b59f-86caa4960014.jpeg';
import cmoGal7 from '../../assets/cmo/bb9a9501-9446-4049-acd0-33e8beaba859.jpeg';
import cmoGal8 from '../../assets/cmo/bc398383-109b-4a47-b615-554c499e7240.jpeg';
import cmoGal9 from '../../assets/cmo/bcc5aedf-1bc4-48c4-83b7-7f4ccb8f9d3d.jpeg';
import cmoGal10 from '../../assets/cmo/c0e9a614-d56e-482f-87c8-81635f2fd758.jpeg';
import cmoGal11 from '../../assets/cmo/c0fd027a-bd20-4bca-bf4a-4aae45fc3dd0.jpeg';
import cmoGal12 from '../../assets/cmo/d1c7041c-4c5a-4092-a303-78b7d20e922f.jpeg';
import cmoGal13 from '../../assets/cmo/d8be95f0-8ad3-4f09-80eb-d50de14cd6b4.jpeg';
import cmoGal14 from '../../assets/cmo/dc89417e-03d8-4652-965c-43194d0e9c92.jpeg';
import cmoGal15 from '../../assets/cmo/e2c0d494-93cd-4c57-9b5f-c1c3880ce8c7.jpeg';
import cmoGal16 from '../../assets/cmo/e5abdb5e-8ff0-425d-a349-92677819fdf5.jpeg';
import cmoGal17 from '../../assets/cmo/e033e58b-fd0d-4938-a5ce-7d2abdf41c85.jpeg';
import cmoGal18 from '../../assets/cmo/e68e6705-3af1-422d-b345-09c06184a0c6.jpeg';
import cmoGal19 from '../../assets/cmo/e95ef7c6-abb8-45d9-8e09-3b0ea3db6f04.jpeg';
import cmoGal20 from '../../assets/cmo/f1ecf7c4-a32c-4240-8a55-29542f6e7302.jpeg';
import cmoGal21 from '../../assets/cmo/f24822c7-f84e-46c7-9028-f4033f1646fc.jpeg';
import cmoGal22 from '../../assets/cmo/f7560227-c679-40dc-9f40-098c44fe55a5.jpeg';
import cmoGal23 from '../../assets/cmo/1b879799-2fd5-4c9f-890d-392cb6ece1fc.jpeg';
import cmoGal24 from '../../assets/cmo/1cfaa77d-e409-41b4-b4c5-a1f8d24fd9e6.jpeg';
import cmoGal25 from '../../assets/cmo/5e3f12b1-28a2-4c42-a234-ee681909bdcb.jpeg';
import cmoGal26 from '../../assets/cmo/5fac21f0-44ea-4295-acd2-43ea28e766d6.jpeg';
import cmoGal27 from '../../assets/cmo/8aaa454f-5841-43eb-b247-273fa3033d76.jpeg';
import cmoGal28 from '../../assets/cmo/9a27b079-fe06-4c2a-8212-3ca500e30f02.jpeg';
import cmoGal29 from '../../assets/cmo/53a2c206-4d08-4da6-aca0-d239351bda5c.jpeg';
import cmoGal30 from '../../assets/cmo/59f81198-d879-460f-a1ce-1375b2679a02.jpeg';
import cmoGal31 from '../../assets/cmo/67a37898-c86e-4f3b-ab98-6ffb23fd127a.jpeg';
import cmoGal32 from '../../assets/cmo/81b0b5ff-aa25-405e-a995-cd5c86edea6f.jpeg';
import cmoGal33 from '../../assets/cmo/88f32ecb-5ec0-4ae9-91a7-eb88fed672fb.jpeg';
import cmoGal34 from '../../assets/cmo/177f4712-7b6a-48db-a732-7f6147c8ba2d.jpeg';
import cmoGal35 from '../../assets/cmo/447e0803-c5b1-4955-b963-9c0e1455733f.jpeg';
import cmoGal36 from '../../assets/cmo/5085e33d-a404-4a16-822f-909db08746ee.jpeg';
import cmoGal37 from '../../assets/cmo/7401d7b8-442e-44c7-93e6-24b46004214e.jpeg';
import cmoGal38 from '../../assets/cmo/7725b77c-c731-4df3-b5a0-85ff7ac42fea.jpeg';
import cmoGal39 from '../../assets/cmo/8964c8e4-67b0-4b81-b8c3-600a690176a3.jpeg';
import cmoGal40 from '../../assets/cmo/20091a6c-7642-484b-b30b-515ec61f03f1.jpeg';
import cmoGal41 from '../../assets/cmo/49571f5a-8066-4676-9c40-3bf4dfaa4309.jpeg';
import cmoGal42 from '../../assets/cmo/799676861_1018977481189842_4733125705292142924_n.jfif';
import cmoGal43 from '../../assets/cmo/800756457_1061504186592777_7272105251622549452_n.jfif';
import cmoGal44 from '../../assets/cmo/800862883_2223222745741055_6852771899107707439_n.jfif';
import cmoGal45 from '../../assets/cmo/801056426_4674982519401487_2762077121327435171_n.jfif';
import cmoGal46 from '../../assets/cmo/801396616_1953264288643202_1515521581558223859_n.jfif';
import cmoGal47 from '../../assets/cmo/825336389_122119223031436524_6768304099511734958_n.jpg';
import cmoGal48 from '../../assets/cmo/860072330_122125337751436524_1670473076151308058_n.jpg';
import cmoGal49 from '../../assets/cmo/862934061_1114912721365844_47445.jfif';
import cmoGal50 from '../../assets/cmo/865140421_1494432292529948_73849.jfif';

const fadeInUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] } }
};

// First 3 images for the Services section, the remaining 47 for the Gallery
const sidePics = [cmoGal1, cmoGal2, cmoGal3];
const galleryPics = [
  cmoGal4, cmoGal5, cmoGal6, cmoGal7, cmoGal8, cmoGal9, cmoGal10, cmoGal11, cmoGal12, cmoGal13, cmoGal14, cmoGal15, cmoGal16, cmoGal17, cmoGal18, cmoGal19, cmoGal20, cmoGal21, cmoGal22, cmoGal23, cmoGal24, cmoGal25, cmoGal26, cmoGal27, cmoGal28, cmoGal29, cmoGal30, cmoGal31, cmoGal32, cmoGal33, cmoGal34, cmoGal35, cmoGal36, cmoGal37, cmoGal38, cmoGal39, cmoGal40, cmoGal41, cmoGal42, cmoGal43, cmoGal44, cmoGal45, cmoGal46, cmoGal47, cmoGal48, cmoGal49, cmoGal50
];

// ===== LIGHTBOX (same behavior as the School Director page) =====
function Lightbox({ images, index, onClose, onMove }) {
  const touchStartX = useRef(null);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowLeft') onMove(-1);
      else if (e.key === 'ArrowRight') onMove(1);
    };
    window.addEventListener('keydown', onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [onClose, onMove]);

  const move = (step) => (e) => {
    e.stopPropagation();
    onMove(step);
  };

  return createPortal(
    <div
      className="cmo-lightbox"
      role="dialog"
      aria-modal="true"
      aria-label="CMO image viewer"
      onClick={onClose}
      onTouchStart={(e) => { touchStartX.current = e.touches[0].clientX; }}
      onTouchEnd={(e) => {
        const dx = e.changedTouches[0].clientX - touchStartX.current;
        if (Math.abs(dx) > 50) onMove(dx > 0 ? -1 : 1);
      }}
    >
      <button type="button" className="cmo-lightbox__btn cmo-lightbox__close" onClick={onClose} aria-label="Close image viewer">&times;</button>
      <button type="button" className="cmo-lightbox__btn cmo-lightbox__prev" onClick={move(-1)} aria-label="Previous photograph">&#8249;</button>
      <figure className="cmo-lightbox__figure" onClick={(e) => e.stopPropagation()}>
        <img src={images[index]} alt={`CMO Activity ${index + 1}`} className="cmo-lightbox__img" />
        <figcaption>{index + 1} / {images.length}</figcaption>
      </figure>
      <button type="button" className="cmo-lightbox__btn cmo-lightbox__next" onClick={move(1)} aria-label="Next photograph">&#8250;</button>
    </div>,
    document.body
  );
}

// Rows of 3; leftover photos make the last rows 4, so none ends up oversized
const photoRows = [];
for (let i = 0; i < galleryPics.length;) {
  const left = galleryPics.length - i;
  const size = left % 3 !== 0 && left <= 4 * (left % 3) ? 4 : 3;
  photoRows.push(galleryPics.slice(i, i + size));
  i += size;
}

export default function CMO() {
  const heroRef = useRef(null);
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const closeLightbox = useCallback(() => setLightboxIndex(null), []);
  const moveLightbox = useCallback(
    (step) => setLightboxIndex((i) => (i === null ? i : (i + step + galleryPics.length) % galleryPics.length)),
    []
  );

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

  return (
    <main className="subpage">
      {/* Hero Subpage (No Breadcrumb) */}
      <section ref={heroRef} className="hero-subpage">
        <div className="container">
          <motion.div initial="hidden" animate="visible" variants={fadeInUp}>
            <h1>Campus Ministry Office</h1>
            <p className="tagline">Nurturing the Spiritual Life of the Campus Community</p>
          </motion.div>
        </div>
      </section>

      {/* ===== CMO PERSONNEL (Head Stacked, Combined Staff Photo Below) ===== */}
      <section className="cmo-office-section">
        <div className="cmo-office-grid">
          <motion.div
            className="cmo-office-images-col"
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {/* HEAD */}
            <div className="cmo-person-row cmo-pic-stacked">
              <Link to="/administration/minister" className="cmo-office-img-link">
                <div className="cmo-office-img-wrapper cmo-head-img-wrapper">
                  <img src={cmoHeadImage} alt="Fr. Jerome A. Ormita, SVD, LPT" className="cmo-office-img" />
                </div>
              </Link>

              <div className="cmo-person-info">
                <h4 className="cmo-person-name">Fr. Jerome A. Ormita, SVD, LPT</h4>
                <span className="cmo-person-title">Spiritual Enrichment and Development Officer</span>
                <Link to="/administration/minister" className="cmo-credentials-link">
                  View Credentials
                </Link>
              </div>
            </div>

            {/* COMBINED STAFF PHOTO */}
            <div className="cmo-person-row cmo-pic-stacked">
              <div className="cmo-office-img-wrapper cmo-combined-img-wrapper">
                <img src={cmoCombinedImage} alt="CMO Staff" className="cmo-office-img" />
              </div>
              <div className="cmo-person-info cmo-combined-info">
                <div className="cmo-staff-member">
                  <h4 className="cmo-person-name">Glorifelle B. Laredo, LPT</h4>
                  <span className="cmo-person-title">Spiritual Formation Coordinator</span>
                </div>

                <div className="cmo-staff-divider"></div>

                <div className="cmo-staff-member">
                  <h4 className="cmo-person-name">Leonell E. Patchicoy</h4>
                  <span className="cmo-person-title">CMO Staff</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* RIGHT SIDE: Content */}
          <motion.div
            className="cmo-office-content-col"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
          >
            <p className="cmo-office-text">
              The <strong>Campus Ministry Office (CMO) of Divine Word School of Semirara Island, Inc. (DWSSII)</strong> is the heart of the school's spiritual life. Guided by the charism of the Society of the Divine Word (SVD), we accompany students, faculty, and staff in their journey of faith, prayer, and service — forming a community that lives the Word and bears witness to the Gospel in every aspect of school life.
            </p>
            <p className="cmo-office-text">
              Under the pastoral leadership of <strong>Fr. Jerome A. Ormita, SVD, LPT</strong>, our Spiritual Enrichment and Development Officer, the office oversees liturgical celebrations, retreats, recollections, and values formation programs. He provides spiritual guidance, leads the community in prayer, and ensures that the Wordian mission of evangelization and service remains at the core of everything we do.
            </p>
            <p className="cmo-office-text">
              Supported by <strong>Mrs. Glorifelle B. Laredo, LPT</strong> as Spiritual Formation Coordinator and <strong>Mr. Leonell E. Patchicoy</strong> as CMO Staff, we ensure that every activity is meaningful, well-prepared, and rooted in the Wordian spirit. Together, we organize programs that nurture the spiritual, moral, and social development of every learner.
            </p>
            <div className="cmo-office-highlight">
              <p className="cmo-office-highlight-text">
                To our students: may your faith be the light that guides your every decision. To our families and community partners: thank you for walking with us in forming hearts that love God, neighbor, and creation. Together, we build a community where the Word is lived, shared, and celebrated.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ===== CMO SERVICES SECTION (Content Left, 3 Pics Right - Aligned) ===== */}
      <section className="cmo-services-section">
        <div className="cmo-services-grid">
          <motion.div
            className="cmo-services-content"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
          >
            <span className="section-label">Our Services</span>
            <h2 className="cmo-section-title">Spiritual Formation and Ministry Services</h2>
            <p className="cmo-services-text">
              The Campus Ministry Office offers a comprehensive suite of programs designed to nurture the spiritual, moral, and social development of the DWSSII community, anchoring our learners in faith and service.
            </p>
            <ul className="cmo-services-list">
              <li><strong>Liturgical Celebrations:</strong> Regular Masses, prayer services, and sacramental preparations that anchor the school community in faith.</li>
              <li><strong>Retreats and Recollections:</strong> Guided spiritual exercises for students and staff to foster personal reflection, renewal, and a deeper relationship with God.</li>
              <li><strong>Values Formation Programs:</strong> Workshops and seminars aimed at integrating Wordian values of integrity, compassion, and service into daily life.</li>
              <li><strong>Community Outreach and Advocacy:</strong> Organized volunteerism and social action initiatives that empower students to serve marginalized communities.</li>
              <li><strong>Student Ministry and Leadership:</strong> Training and support for student ministers, altar servers, and campus ministry volunteers.</li>
            </ul>
            <div className="cmo-services-highlight">
              <p className="cmo-services-highlight-text">
                At CMO, we believe that true education forms the whole person—mind, heart, and spirit. We are committed to accompanying every Wordian in their journey of faith and service.
              </p>
            </div>
          </motion.div>

          {/* RIGHT SIDE: 3 Pics Stacked */}
          <motion.div
            className="cmo-services-images"
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {sidePics.map((img, index) => (
              <motion.div
                key={index}
                className="cmo-service-img-wrapper"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <img src={img} alt={`CMO Service ${index + 1}`} className="cmo-service-img" />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ===== CMO GALLERY (organized like the School Director gallery) ===== */}
      <section className="cmo-photos-section">
        <div className="cmo-photos">
          {photoRows.map((row) => (
            <div key={row[0]} className="cmo-photo-row">
              {row.map((img) => {
                const i = galleryPics.indexOf(img);
                return (
                  <button
                    key={img}
                    type="button"
                    className="cmo-photo"
                    onClick={() => setLightboxIndex(i)}
                    aria-label={`Open gallery photograph ${i + 1} of ${galleryPics.length}`}
                  >
                    <img
                      src={img}
                      alt={`CMO Activity ${i + 1}`}
                      loading={i < 6 ? 'eager' : 'lazy'}
                      decoding="async"
                      onLoad={(e) => {
                        const r = e.currentTarget.naturalWidth / e.currentTarget.naturalHeight;
                        e.currentTarget.parentElement.style.flex = `${r * 100} 1 0%`;
                      }}
                    />
                  </button>
                );
              })}
            </div>
          ))}
        </div>
      </section>

      {lightboxIndex !== null && (
        <Lightbox
          images={galleryPics}
          index={lightboxIndex}
          onClose={closeLightbox}
          onMove={moveLightbox}
        />
      )}
    </main>
  );
}