import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsImage from '../../assets/images/gs-group.png';

const fadeInUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] } }
};

const TEACHERS = [
  { position: 'GS Makabansa Teacher / Class Formator', name: 'CARDOZA, ROMARIE B., LPT' },
  { position: 'GS A.P & Reading English Teacher / Class Formator', name: 'CORESIS, ROGELYN E., LPT' },
  { position: 'GS English & Math Teacher / Class Formator', name: 'ENCABO, JOVY T., LPT' },
  { position: 'GS Filipino & Science Enrichment Teacher', name: 'GERALDO, NELSON A., LPT' },
  { position: 'GS English Teacher / Class Formator', name: 'GERALDO, PRINCESS Q., LPT' },
  { position: 'GS Science & AP Teacher / Class Formator', name: 'GONZALES, MARY CHRISTINE B., LPT' },
  { position: 'GS Math Teacher / Class Formator', name: 'GREGORIO, SHEENA B., LPT' },
  { position: 'GS C.L.V.E Teacher / Class Formator', name: 'LAMANILAO, NOVIE GRACE R., LPT' },
  { position: 'GS English Reading / SRA', name: 'MADARCOS, BERLITA S.' },
  { position: 'GS Filipino Teacher', name: 'MANALO, JONA E., LPT' },
  { position: 'GS Science & CLVE Teacher / Class Formator', name: 'NERI, APRIL JANE E., LPT' },
  { position: 'GS HELE Teacher / TLE Lab Custodian', name: 'QUIAMBAO, DAISY M., LPT' },
  { position: 'GS Filipino Reading Teacher / Class Formator', name: 'REYES, JANEN PIE S., LPT' },
  { position: 'GS Comp. Ed. & Robotics Teacher / Class Formator', name: 'YSUG, APPLE GRACE, LPT' },
];

export default function GradeSchool() {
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
            <h1>Grade School</h1>
            <p className="tagline">Building Strong Foundations</p>
          </motion.div>
        </div>
      </section>

      <section className="gs-section">
        <div className="gs-container">
          <motion.div
            className="gs-image-col"
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="gs-image-frame">
              <img src={gsImage} alt="DWSSII Grade School Students" className="gs-image" />
            </div>
            <p className="gs-image-caption">"Nurturing young minds in faith, knowledge, and character."</p>

            {/* Teachers List — under the photo, same width, no borders */}
            <ul className="gs-teachers-list">
              {TEACHERS.map((teacher, index) => (
                <li key={index} className="gs-teacher-row">
                  <span className="gs-teacher-pos">{teacher.position}</span>
                  <span className="gs-teacher-name">{teacher.name}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            className="gs-content-col"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
          >
            <div className="gs-content">
              <p className="gs-text">
                The <strong>Grade School Department of Divine Word School of Semirara Island, Inc. (DWSSII)</strong> provides a solid academic foundation for learners from Grade 1 to Grade 6. Guided by the SVD missionary tradition and the CHIMES core values, we create a learning environment where children develop not only essential academic skills but also strong moral character and a deep love for God and country.
              </p>

              <p className="gs-text">
                Our curriculum follows the Department of Education's K to 12 standards, ensuring that every student gains mastery in reading, writing, mathematics, science, and social studies. We employ interactive and child-centered teaching strategies that make learning enjoyable and meaningful. Through hands-on activities, collaborative projects, and creative expression, our students build confidence and critical thinking skills that prepare them for Junior High School and beyond.
              </p>

              <p className="gs-text">
                Beyond academics, the Grade School Department emphasizes holistic formation. We integrate values education, catechism, and character-building activities into everyday learning. Our students participate in various co-curricular activities—scouting, arts, sports, and community service—that help them discover their talents, develop leadership, and learn the joy of serving others. Every child is encouraged to grow at their own pace in a supportive and nurturing atmosphere.
              </p>

              <div className="gs-highlight">
                <p className="gs-highlight-text">
                  To our Grade School learners: every lesson you learn today is a stepping stone to your dreams. Be curious, be kind, and always do your best. To our parents: thank you for partnering with us in your children's formation. Your love, guidance, and support are the greatest gifts you can give them.
                </p>
                <p className="gs-highlight-bold">
                  Together, let us build strong foundations so our children can rise high and shine bright as future leaders of our community and Church.
                </p>
              </div>
            </div>

            <div className="gs-objectives">
              <h3 className="gs-objectives-title">Department Objectives</h3>
              <ul className="gs-objectives-list">
                <li>Provide a strong academic foundation in literacy, numeracy, and critical thinking aligned with the K to 12 curriculum.</li>
                <li>Instill the SVD CHIMES core values to develop morally upright and Christ-centered learners.</li>
                <li>Foster a love for learning through engaging, interactive, and age-appropriate teaching methods.</li>
                <li>Develop social skills, creativity, and leadership through co-curricular activities and community involvement.</li>
                <li>Prepare students holistically for the challenges of Junior High School and lifelong learning.</li>
              </ul>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}