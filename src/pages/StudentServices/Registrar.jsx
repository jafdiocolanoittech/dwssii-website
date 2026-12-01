import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

// Personnel Images
import reg1Image from '../../assets/images/reg1.jpg';
import reg2Image from '../../assets/images/reg2.png';

// Registrar Service Images
import regService1 from '../../assets/registrar/1.png';
import regService2 from '../../assets/registrar/2.png';
import regService3 from '../../assets/registrar/3.png';

// Registrar Gallery Images
import regGallery1 from '../../assets/registrar/941248982_2656390054799261_982016042897054164_n.jpg';
import regGallery2 from '../../assets/registrar/936500456_978606915060993_323219615426005653_n.jpg';
import regGallery3 from '../../assets/registrar/936696981_29759446747007239_2539602292135262626_n.jpg';
import regGallery4 from '../../assets/registrar/937834338_1151472101139171_2449378260785129151_n.jpg';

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

export default function Registrar() {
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
            <h1>Registrar's Office</h1>
            <p className="tagline">Records and Enrollment</p>
          </motion.div>
        </div>
      </section>

      {/* ===== REGISTRAR PERSONNEL (ZIGZAG - EXACT ORIGINAL 250x320px) ===== */}
      <section className="registrar-office-section">
        <div className="registrar-office-grid">
          <motion.div
            className="registrar-office-images-col"
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {/* Person 1: Registrar (Left) */}
            <div className="registrar-person-row registrar-pic-left">
              <div className="registrar-office-img-wrapper">
                <img src={reg1Image} alt="Babylyn C. Tabujara - Registrar" className="registrar-office-img" />
              </div>
              <div className="registrar-person-info">
                <h4 className="registrar-person-name">Babylyn C. Tabujara, LPT</h4>
                <span className="registrar-person-title">Registrar</span>
              </div>
            </div>

            {/* Person 2: Registrar Staff (Right) */}
            <div className="registrar-person-row registrar-pic-right">
              <div className="registrar-office-img-wrapper">
                <img src={reg2Image} alt="Jonarose L. Eguia - Registrar Staff" className="registrar-office-img" />
              </div>
              <div className="registrar-person-info">
                <h4 className="registrar-person-name">Jonarose L. Eguia, LPT, MSIT</h4>
                <span className="registrar-person-title">Registrar Staff</span>
              </div>
            </div>
          </motion.div>

          {/* RIGHT SIDE: Content */}
          <motion.div
            className="registrar-office-content-col"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
          >
            <p className="registrar-office-text">
              The <strong>Registrar's Office of Divine Word School of Semirara Island, Inc. (DWSSII)</strong> serves as the official custodian of all student academic records. We are committed to providing efficient, accurate, and secure services in managing enrollment, transcripts, certifications, and other academic documents essential to every learner's educational journey.
            </p>
            <p className="registrar-office-text">
              Under the leadership of Mrs. Babylyn C. Tabujara, LPT, and supported by Mrs. Jonarose L. Eguia, LPT, MSIT, our office ensures that every student's records are handled with integrity, confidentiality, and professionalism. We work closely with students, parents, and faculty to streamline processes and make academic services accessible and hassle-free.
            </p>
            <div className="registrar-office-highlight">
              <p className="registrar-office-highlight-text">
                To our students and parents: your records are in good hands. We are here to assist you with clarity, care, and commitment — because every record tells a story of growth, achievement, and Wordian excellence.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ===== REGISTRAR SERVICES SECTION (Content Left, 3 Pics Right) ===== */}
      <section className="registrar-services-section">
        <div className="registrar-services-grid">
          {/* LEFT SIDE: Content */}
          <motion.div
            className="registrar-services-content"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
          >
            <span className="registrar-label">Our Services</span>
            <h2 className="registrar-section-title">Academic Record Management</h2>
            <p className="registrar-services-text">
              The Registrar's Office at Divine Word School of Semirara Island, Inc. (DWSSII) continues to uphold excellence in managing student records, enrollment processes, and academic documentation. Our team ensures that every transaction is handled with accuracy, confidentiality, and timely service.
            </p>
            <ul className="registrar-services-list">
              <li><strong>Enrollment Processing:</strong> Smooth and organized enrollment for every student, from basic education to senior high school.</li>
              <li><strong>Transcript of Records:</strong> Official copies of academic records prepared with care and released on time.</li>
              <li><strong>Certifications and Clearances:</strong> Good moral certificates, enrollment certificates, and other school documents.</li>
              <li><strong>Records Management:</strong> Secure storage and organized filing of student academic records.</li>
              <li><strong>Student Data Support:</strong> Assistance to students, parents, and faculty on academic record concerns.</li>
            </ul>
            <div className="registrar-services-highlight">
              <p className="registrar-services-highlight-text">
                From enrollment to the issuance of transcripts, certifications, and other academic credentials, we remain dedicated to supporting the academic success of every Wordian.
              </p>
            </div>
          </motion.div>

          {/* RIGHT SIDE: 3 Pics Stacked */}
          <motion.div
            className="registrar-services-images"
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {[regService1, regService2, regService3].map((img, index) => (
              <motion.div
                key={index}
                className="registrar-service-img-wrapper"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <img src={img} alt={`Registrar Service ${index + 1}`} className="registrar-service-img" />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ===== REGISTRAR GALLERY SECTION (2 Pics, Side by Side) ===== */}
      <section className="registrar-gallery-section">
        <div className="container">
          <div className="registrar-gallery-grid">
            {[regGallery1, regGallery2, regGallery3, regGallery4].map((img, index) => (
              <motion.div
                key={index}
                className="registrar-gallery-img-wrapper"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
              >
                <img src={img} alt={`Registrar Activity ${index + 1}`} className="registrar-gallery-img" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}