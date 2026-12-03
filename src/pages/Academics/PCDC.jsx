import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import pcdcImage from '../../assets/images/pcdc-group.png';

const fadeInUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] } }
};

const TEACHERS = [
  { position: 'P-CDC Teacher / Class Formator', name: 'CORDERO, LIZ ANN A., LPT' },
  { position: 'P-CDC Teacher / Class Formator', name: 'ILUSTRE, DYNAWIL B., LPT' },
  { position: 'P-CDC Teacher', name: 'MIGUEL, LOSIE G., LPT' },
  { position: 'P-CDC Teacher / Class Formator', name: 'SALGAN, ARCHIE MAY S., LPT' },
];

export default function PCDC() {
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

  return (
    <main className="subpage">
      <section ref={heroRef} className="hero-subpage">
        <div className="container">
          <motion.div initial="hidden" animate="visible" variants={fadeInUp}>
            <h1>PCDC</h1>
            <p className="tagline">Pre-School Child Development Center</p>
          </motion.div>
        </div>
      </section>

      <section className="pcdc-section">
        <div className="pcdc-container">
          <motion.div
            className="pcdc-image-col"
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="pcdc-image-frame">
              <img src={pcdcImage} alt="DWSSII Pre-School Child Development Center" className="pcdc-image" />
            </div>
            <p className="pcdc-image-caption">"Where little minds grow big dreams."</p>

            {/* Teachers List — UNDER the photo, same width, no borders */}
            <ul className="pcdc-teachers-list">
              {TEACHERS.map((teacher, index) => (
                <li key={index} className="pcdc-teacher-row">
                  <span className="pcdc-teacher-pos">{teacher.position}</span>
                  <span className="pcdc-teacher-name">{teacher.name}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            className="pcdc-content-col"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
          >
            <div className="pcdc-content">
              <p className="pcdc-text">
                The <strong>Pre-School Child Development Center (PCDC) of Divine Word School of Semirara Island, Inc. (DWSSII)</strong> provides a nurturing, safe, and stimulating environment where young learners ages 3 to 5 begin their educational journey. Rooted in the SVD tradition of holistic formation, our pre-school program lays the foundation for lifelong learning through play-based activities, creative exploration, and age-appropriate instruction.
              </p>

              <p className="pcdc-text">
                Our curriculum is designed to develop the whole child—cognitively, socially, emotionally, physically, and spiritually. Through guided play, storytelling, arts and crafts, music, and movement, we help children build essential pre-literacy and pre-numeracy skills while fostering curiosity, confidence, and a love for learning. Every activity is carefully crafted to match the developmental stage of our young learners.
              </p>

              <p className="pcdc-text">
                At PCDC, we believe that early childhood is the most critical period for shaping attitudes, values, and habits. Our dedicated teachers create a warm, family-like atmosphere where every child feels valued and encouraged. We integrate the CHIMES core values—Christ-Centered, Harmony with Nature, Integrity, Mission-Hearted, Excellence, and Servant Leadership—into daily routines, helping our youngest Divinians grow not just in knowledge, but in character.
              </p>

              <div className="pcdc-highlight">
                <p className="pcdc-highlight-text">
                  To our little learners: every day is a new adventure! Keep asking questions, keep exploring, and keep smiling. To our parents: thank you for entrusting us with your children during these precious formative years. Your partnership and involvement are key to their growth and happiness.
                </p>
                <p className="pcdc-highlight-bold">
                  Together, let us nurture these young hearts and minds as they take their first steps toward a bright and promising future.
                </p>
              </div>
            </div>

            <div className="pcdc-objectives">
              <h3 className="pcdc-objectives-title">Center Objectives</h3>
              <ul className="pcdc-objectives-list">
                <li>Provide a developmentally appropriate curriculum that fosters cognitive, social, emotional, and physical growth.</li>
                <li>Create a safe, nurturing, and joyful learning environment where children feel secure and valued.</li>
                <li>Develop foundational literacy, numeracy, and communication skills through play-based and hands-on learning.</li>
                <li>Instill basic Christian values and the SVD CHIMES core values in age-appropriate ways.</li>
                <li>Strengthen the partnership between home and school to support the holistic development of every child.</li>
              </ul>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}