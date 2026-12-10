import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import shsImage from '../../assets/images/shs-group.png';
import headPhoto from "../../assets/director's council/profile/asst2.png";

// SHS photos shown under the Head of the Department (left, middle, right)
import shsPhoto1 from '../../assets/SHS/shsphotos/ec70990d-2c3a-4693-a429-d5d638e07097.jpeg';
import shsPhoto2 from '../../assets/SHS/shsphotos/acads3.jpg';
import shsPhoto3 from '../../assets/SHS/shsphotos/00c4a3c1-1836-4757-a32c-e358df4875ea.jpeg';

// Route of the Assistant Principal profile page (AsstPrincipal.jsx): must match your router
const HEAD_PROFILE_PATH = '/administration/asst-principal';

const fadeInUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] } }
};

const TEACHERS = [
  { position: 'SHS Math Teacher / Class Formator', name: 'ABANCIO, EMMA SHEILA LYN A., LPT' },
  { position: 'SHS Filipino Teacher / Class Formator', name: 'CAÑA, MAILA C., MAED-FIL' },
  { position: 'SHS AP Teacher', name: 'DAPUCANTA, AMGELYN M., LPT' },
  { position: 'Tech Prof Program Coordinator', name: 'DIONELA, MELANIE A., LPT' },
  { position: 'SHS Math Teacher / Class Formator', name: 'DIVINAGRACIA, JOHN CRISTOPHER P., LPT' },
  { position: 'SHS MAPEH Teacher / Class Formator', name: 'GOZAR, ANNA MAE S.' },
  { position: 'SHS MAPEH Teacher / Class Formator', name: 'GRAGASIN, ARC ADRIAN C.' },
  { position: 'SHS Filipino Teacher / Class Formator', name: 'LEONAR, MARIVIC C., LPT' },
  { position: 'SHS Science Teacher / Class Formator', name: 'PANAGSAGAN, DANICA T., LPT' },
  { position: 'Academic Program Coordinator', name: 'PASCUAL, JOYCE Y., LPT' },
  { position: 'SHS Science Teacher / Class Formator', name: 'YSUG, GAEA ATHENA A., LPT' },
];

// Photos under the Head of the Department (edit here to add/remove)
const HEAD_GALLERY = [
  { img: shsPhoto1, alt: 'Senior High School students and activities' },
  { img: shsPhoto2, alt: 'Senior High School academic personnel' },
  { img: shsPhoto3, alt: 'Senior High School students and activities' },
];

export default function SeniorHighSchool() {
  const heroRef = useRef(null);

  // Width/height ratio of each gallery photo, read when it loads.
  // Used so all 3 photos show in full at the same height.
  const [ratios, setRatios] = useState({});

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
            <h1>Senior High School</h1>
            <p className="tagline">Preparing for the Future</p>
          </motion.div>
        </div>
      </section>

      <section className="shs-section">
        <div className="shs-container">
          <motion.div
            className="shs-image-col"
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="shs-image-frame">
              <img src={shsImage} alt="DWSSII Senior High School Students" className="shs-image" />
            </div>
            <p className="shs-image-caption">"Equipping learners for college, career, and beyond."</p>

            {/* Teachers List — under the photo, same width, no borders */}
            <ul className="shs-teachers-list">
              {TEACHERS.map((teacher, index) => (
                <li key={index} className="shs-teacher-row">
                  <span className="shs-teacher-pos">{teacher.position}</span>
                  <span className="shs-teacher-name">{teacher.name}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            className="shs-content-col"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
          >
            <div className="shs-content">
              <p className="shs-text">
                The <strong>Senior High School (SHS) Department of Divine Word School of Semirara Island, Inc. (DWSSII)</strong> is the final stage of basic education, designed to prepare Grade 11 and Grade 12 learners for higher education, middle-level skills development, employment, or entrepreneurship. Aligned with the K to 12 curriculum and guided by the SVD missionary tradition, we empower our students to make informed choices about their future pathways.
              </p>

              <p className="shs-text">
                Our department offers specialized tracks and strands that cater to the diverse interests, strengths, and aspirations of our learners. Through focused academic instruction, specialized subjects, and real-world applications, we equip students with the competencies they need to succeed in their chosen fields—whether they pursue a college degree, enter the workforce, or launch their own ventures.
              </p>

              <p className="shs-text">
                Beyond the classroom, SHS students engage in Work Immersion, Research Capstones, and community-based projects that connect their learning to real-life challenges. These experiences develop critical thinking, problem-solving, and professional skills while grounding them in the SVD CHIMES values—Christ-Centered, Harmony with Nature, Integrity, Mission-Hearted, Excellence, and Servant Leadership. Our graduates leave DWSSII not only academically prepared but also morally grounded and mission-driven.
              </p>

              <div className="shs-highlight">
                <p className="shs-highlight-text">
                  To our SHS students: these two years are your bridge to the future. Choose your path wisely, work with purpose, and never stop dreaming. To our parents and guardians: thank you for walking this journey with us. Your support and guidance are vital as your children step closer to their goals.
                </p>
                <p className="shs-highlight-bold">
                  Together, let us shape competent, compassionate, and Christ-centered young adults ready to serve God, country, and community.
                </p>
              </div>
            </div>

            <div className="shs-objectives">
              <h3 className="shs-objectives-title">Department Objectives</h3>
              <ul className="shs-objectives-list">
                <li>Provide specialized and relevant SHS tracks and strands aligned with the K to 12 curriculum.</li>
                <li>Prepare students for college entrance, technical-vocational certification, employment, or entrepreneurship.</li>
                <li>Develop advanced research, communication, and critical thinking skills through specialized subjects and capstone projects.</li>
                <li>Offer meaningful Work Immersion experiences that connect classroom learning to real-world industry practice.</li>
                <li>Form graduates who embody the SVD CHIMES values and are ready to serve as responsible, mission-hearted citizens.</li>
              </ul>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ===== HEAD OF THE DEPARTMENT ===== */}
      <section className="shs-head-section" aria-labelledby="shs-head-heading">
        <div className="shs-head-container">
          <motion.div
            className="shs-head-photo-col"
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {/* Click the photo to open the Head of the Department's profile */}
            <Link
              to={HEAD_PROFILE_PATH}
              className="shs-head-img-link"
              aria-label="View the profile of Joy P. Sanico"
            >
              <div className="shs-head-img-wrapper">
                <img
                  src={headPhoto}
                  alt="Joy P. Sanico, Assistant Principal for Senior High School"
                  className="shs-head-img"
                  decoding="async"
                />
              </div>
            </Link>

            <div className="shs-head-info">
              <h4 className="shs-head-name">Joy P. Sanico, MAEd</h4>
              <span className="shs-head-title">Assistant Principal - Senior High School</span>
            </div>

            <Link to={HEAD_PROFILE_PATH} className="shs-head-btn">
              View Credentials
            </Link>
          </motion.div>

          <motion.div
            className="shs-head-content-col"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
          >
            <h2 id="shs-head-heading" className="shs-head-heading">Head of the Department</h2>
            <p className="shs-head-text">
              The <strong>Head of the Department of the Senior High School of Divine Word School of Semirara Island, Inc. (DWSSII)</strong> leads the academic life of the Grade 11 and Grade 12 learners, serving as the Assistant Principal for Senior High School.
            </p>
            <p className="shs-head-text">
              The office works with teachers, learners, and parents to provide quality senior high school education rooted in Christian values and guided by the school&rsquo;s vision and mission, helping learners prepare for college, work, or entrepreneurship.
            </p>
            <p className="shs-head-text">
              It sees to it that instruction, assessment, and school programs support the growth of every SHS learner, and that teachers receive the guidance they need to do their work well.
            </p>
          </motion.div>
        </div>

        {/* ===== 3 PHOTOS UNDER THE HEAD OF THE DEPARTMENT ===== */}
        {/* Each photo shows in full; widths follow each photo's shape so all 3 have the same height */}
        <motion.div
          className="shs-gallery"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
        >
          {HEAD_GALLERY.map((photo, index) => (
            <div
              key={index}
              className="shs-gallery-item"
              style={{ flexGrow: ratios[index] || 1 }}
            >
              <img
                src={photo.img}
                alt={photo.alt}
                className="shs-gallery-img"
                decoding="async"
                onLoad={(e) => {
                  const { naturalWidth, naturalHeight } = e.currentTarget;
                  if (naturalHeight) {
                    setRatios((prev) => ({ ...prev, [index]: naturalWidth / naturalHeight }));
                  }
                }}
              />
            </div>
          ))}
        </motion.div>
      </section>
    </main>
  );
}