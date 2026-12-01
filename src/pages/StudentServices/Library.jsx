import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

// Library Images
import libraryCover from '../../assets/library/cover.jpeg';
import libraryService1 from '../../assets/library/1.jpeg';
import libraryService2 from '../../assets/library/2.jpeg';
import libraryService3 from '../../assets/library/7b13361d-3017-445b-9f93-2112ee6d2349.jpeg';
import libraryGallery1 from '../../assets/library/3c3d27fa-b487-46e1-a039-c9872188e6f5.jpeg';
import libraryGallery2 from '../../assets/library/3d131f67-dfee-4c02-8fd6-23cdd3326a61.jpeg';
import libraryGallery3 from '../../assets/library/5ab317a1-a1d4-4a2d-9f3d-0ce57470249e.jpeg';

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

export default function Library() {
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
            <h1>Library</h1>
            <p className="tagline">Learning Resources Center</p>
          </motion.div>
        </div>
      </section>

      {/* ===== LIBRARY COVER + DESCRIPTION ===== */}
      <section className="lib-office-section">
        <div className="lib-office-grid">
          <motion.div
            className="lib-office-images-col"
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {/* Cover Photo */}
            <div className="lib-group-img-wrapper">
              <img src={libraryCover} alt="DWSSII Library" className="lib-office-img" />
            </div>
          </motion.div>

          {/* RIGHT SIDE: Content */}
          <motion.div
            className="lib-office-content-col"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
          >
            <p className="lib-office-text">
              The <strong>Library of Divine Word School of Semirara Island, Inc. (DWSSII)</strong> serves as the heart of learning and research in the institution. It provides students, faculty, and staff with access to a wide range of print and digital resources that support academic excellence and lifelong learning.
            </p>
            <p className="lib-office-text">
              The library offers a quiet and conducive environment for study, research, and intellectual growth. With its collection of books, periodicals, reference materials, and online databases, it supports the curriculum across all departments and encourages students to explore beyond the classroom.
            </p>
            <p className="lib-office-text">
              Beyond lending books, the library also conducts information literacy sessions, research assistance, and reading promotion activities. It is a space where curiosity is nurtured, knowledge is shared, and every Wordian is empowered to become a critical thinker and independent learner.
            </p>
            <div className="lib-office-highlight">
              <p className="lib-office-highlight-text">
                The library is more than a room full of books. It is a gateway to discovery, a partner in learning, and a space where every student can find the resources they need to succeed.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ===== LIBRARY SERVICES SECTION (Content Left, 3 Pics Right) ===== */}
      <section className="lib-services-section">
        <div className="lib-services-grid">
          {/* LEFT SIDE: Content */}
          <motion.div
            className="lib-services-content"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
          >
            <span className="lib-label">Our Services</span>
            <h2 className="lib-section-title">Library Services and Resources</h2>
            <p className="lib-services-text">
              The library provides a variety of services to support the academic and research needs of the DWSSII community. From borrowing materials to accessing digital resources, the library is committed to making learning accessible and convenient.
            </p>
            <ul className="lib-services-list">
              <li><strong>Book Lending:</strong> Students and faculty can borrow textbooks, reference books, and fiction for academic and personal use.</li>
              <li><strong>Research Assistance:</strong> Librarians help students locate credible sources, format citations, and navigate research databases.</li>
              <li><strong>Information Literacy Sessions:</strong> Workshops on how to evaluate sources, avoid plagiarism, and use library tools effectively.</li>
              <li><strong>Digital Resources:</strong> Access to e-books, online journals, and educational databases for remote learning and research.</li>
              <li><strong>Reading Promotion:</strong> Activities and programs that encourage reading habits and foster a love for literature among students.</li>
            </ul>
            <div className="lib-services-highlight">
              <p className="lib-services-highlight-text">
                Whether you are looking for a specific book, need help with a research paper, or just want a quiet place to study, the library is here to support you.
              </p>
            </div>
          </motion.div>

          {/* RIGHT SIDE: 3 Pics Stacked */}
          <motion.div
            className="lib-services-images"
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {[libraryService1, libraryService2, libraryService3].map((img, index) => (
              <motion.div
                key={index}
                className="lib-service-img-wrapper"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <img src={img} alt={`Library Service ${index + 1}`} className="lib-service-img" />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ===== LIBRARY GALLERY SECTION ===== */}
      <section className="lib-gallery-section">
        <div className="container">
          <div className="lib-gallery-grid">
            {[libraryGallery1, libraryGallery2, libraryGallery3].map((img, index) => (
              <motion.div
                key={index}
                className="lib-gallery-img-wrapper"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
              >
                <img src={img} alt={`Library ${index + 1}`} className="lib-gallery-img" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}