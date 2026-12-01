import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

// Officer Image
import hwoOfficerImage from '../../assets/images/shema.jpg';

// HWO Clinic Activity Images
import hwoPic1 from '../../assets/hwoclinic/1.png';
import hwoPic2 from '../../assets/hwoclinic/2.png';
import hwoPic3 from '../../assets/hwoclinic/3.png';
import hwoPic4 from '../../assets/hwoclinic/4.png';
import hwoPic5 from '../../assets/hwoclinic/5.png';

const fadeInUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] } }
};

export default function HWO() {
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

  // Updated with actual HWO clinic photos
  const sidePics = [hwoPic1, hwoPic2, hwoPic3];
  const galleryPics = [hwoPic4, hwoPic5];

  return (
    <main className="subpage">
      {/* Hero Subpage (No Breadcrumb) */}
      <section ref={heroRef} className="hero-subpage">
        <div className="container">
          <motion.div initial="hidden" animate="visible" variants={fadeInUp}>
            <h1>Health and Wellness Office</h1>
            <p className="tagline">Caring for the Health and Well-being of the Wordian Community</p>
          </motion.div>
        </div>
      </section>

      {/* ===== HWO OFFICER (Single Stacked Photo) ===== */}
      <section className="hwo-office-section">
        <div className="hwo-office-grid">
          <motion.div
            className="hwo-office-images-col"
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {/* OFFICER: Shema B. Alimonsurin, RM (Stacked - Bigger Photo) */}
            <div className="hwo-person-row hwo-pic-stacked">
              <div className="hwo-office-img-wrapper hwo-head-img-wrapper">
                <img src={hwoOfficerImage} alt="Shema B. Alimonsurin, RM" className="hwo-office-img" />
              </div>
              <div className="hwo-person-info">
                <h4 className="hwo-person-name">Shema B. Alimonsurin, RM</h4>
                <span className="hwo-person-title">Health & Wellness Officer</span>
              </div>
            </div>
          </motion.div>

          {/* RIGHT SIDE: Content */}
          <motion.div
            className="hwo-office-content-col"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
          >
            <p className="hwo-office-text">
              The Health and Wellness Office at <strong>Divine Word School of Semirara Island, Inc.</strong> is the place students, faculty, and staff go when they need care. Whether it is a scraped knee, a sudden fever, or just a quiet moment to decompress, the clinic is designed to be a safe and welcoming space. The focus here is simple: making sure everyone in the school community feels supported, both physically and emotionally, so they can focus on what matters most.
            </p>
            <p className="hwo-office-text">
              Led by <strong>Ms. Shema B. Alimonsurin, RM</strong>, the clinic is run with a blend of professional nursing expertise and genuine, everyday care. It is not just about handing out ice packs or checking temperatures. It is about listening to a student who is feeling overwhelmed, noticing when someone needs a little extra help, and making sure every child gets the right medical attention to stay healthy and keep up with their classes.
            </p>
            <p className="hwo-office-text">
              Keeping a school healthy takes teamwork. The office works closely with teachers, parents, and local health partners to look after the bigger picture. This means keeping an eye on nutrition, managing health records, and making sure students understand the basics of taking care of themselves. The belief here is straightforward: a healthy learner is a ready learner.
            </p>
            <div className="hwo-office-highlight">
              <p className="hwo-office-highlight-text">
                To our students: if you are not feeling well, do not hesitate to come by. The clinic doors are always open, whether you need a bandage, a rest, or just someone to talk to. To our parents and partners: thank you for trusting us with your children. Together, we make sure the school remains a place where health, safety, and compassion are part of everyday life.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ===== HWO SERVICES SECTION (Content Left, 3 Pics Right - Aligned) ===== */}
      <section className="hwo-services-section">
        <div className="hwo-services-grid">
          {/* LEFT SIDE: Content */}
          <motion.div
            className="hwo-services-content"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
          >
            <span className="section-label">Our Services</span>
            <h2 className="hwo-section-title">Comprehensive Health and Wellness Services</h2>
            <p className="hwo-services-text">
              The Health and Wellness Office offers a wide range of medical and wellness services designed to keep our school community healthy, safe, and ready to learn. From routine check-ups to emergency care, we are here to support every Wordian.
            </p>
            <ul className="hwo-services-list">
              <li><strong>Medical Consultations and Check-ups:</strong> On-site clinical services for students, faculty, and staff, providing primary healthcare and medical advice.</li>
              <li><strong>First Aid and Emergency Care:</strong> Immediate response to minor injuries, accidents, and medical emergencies within the campus.</li>
              <li><strong>Health Screenings:</strong> Regular vision, dental, BMI, and general physical examinations to monitor student health and development.</li>
              <li><strong>Immunization Coordination:</strong> Assistance in managing and monitoring student immunization records in compliance with health standards.</li>
              <li><strong>Medicine Dispensary:</strong> Provision of basic over-the-counter medicines and first-aid supplies for minor ailments and injuries.</li>
              <li><strong>Health Education and Promotion:</strong> Seminars, campaigns, and wellness programs on nutrition, hygiene, mental health, and disease prevention.</li>
              <li><strong>Mental Health Support and Referrals:</strong> Initial counseling and coordination with guidance counselors or external specialists for students needing emotional or psychological support.</li>
              <li><strong>Health Records Management:</strong> Secure and confidential management of student health profiles, medical histories, and wellness reports.</li>
            </ul>
            <div className="hwo-services-highlight">
              <p className="hwo-services-highlight-text">
                At HWO, we believe that health is the foundation of learning. We are committed to providing compassionate, professional, and accessible healthcare services that empower every Wordian to live a balanced and fulfilling life.
              </p>
            </div>
          </motion.div>

          {/* RIGHT SIDE: 3 Pics Stacked */}
          <motion.div
            className="hwo-services-images"
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {sidePics.map((img, index) => (
              <motion.div
                key={index}
                className="hwo-service-img-wrapper"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <img src={img} alt={`HWO Service ${index + 1}`} className="hwo-service-img" />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ===== HWO GALLERY SECTION (2 Pics, Side by Side) ===== */}
      <section className="hwo-gallery-section">
        <div className="container">
          <div className="hwo-gallery-grid">
            {galleryPics.map((img, index) => (
              <motion.div
                key={index}
                className="hwo-gallery-img-wrapper"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <img src={img} alt={`HWO Activity ${index + 1}`} className="hwo-gallery-img" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}