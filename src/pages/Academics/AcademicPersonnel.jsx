import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

// Existing individual photographs of Ma'am Grace and Ma'am Joy (unchanged imports)
import principalImg from '../../assets/director\'s council/profile/principal2.png';
import asstPrincipalImg from '../../assets/director\'s council/profile/asst2.png';

// Group photographs (Academic Personnel section only)
import graceGroupPhoto from '../../assets/images/jhs-group.png';
import joyGroupPhoto from '../../assets/images/shs-group.png';

const fadeInUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] } }
};

/* =====================================================
   GROUP PHOTOGRAPHS (Academic Personnel section only)
   JHS group photo -> Ma'am Grace, SHS group photo -> Ma'am Joy
===================================================== */
const GRACE_GROUP_PHOTO = graceGroupPhoto;
const JOY_GROUP_PHOTO = joyGroupPhoto;

/* ================= LEADERS (individual photographs) ================= */

const leaders = [
  {
    img: principalImg,
    name: 'Grace A. Arguelles',
    role: 'Basic Education Principal',
    to: '/administration/principal',
  },
  {
    img: asstPrincipalImg,
    name: 'Joy P. Sanico',
    role: 'Assistant Principal - Senior High School',
    to: '/administration/asst-principal',
  },
];

/* ================= PERSONNEL LISTING ================= */

const graceGroups = [
  {
    title: '',
    rows: [
      { position: "P-CDC Coordinator", name: "ADLAWON, SHAELAMIE L., MAED-SPED" },
      { position: "SAC - MAPEH", name: "BALLEZA, LORABEL B., LPT" },
      { position: "SAC - Computer Education & Robotics", name: "BARONGAN, KAREN S., LPT" },
      { position: "SAC - English / FSA - TP Representative", name: "CREDO, ENOCH RIAN A., LPT" },
      { position: "SAC - C.L.V.E", name: "DIAGBEL, EDCYNTH ROSE R., LPT" },
      { position: "SAC - Filipino", name: "FERNANDEZ, RODESTO E., MAED-FIL" },
      { position: "SAC - Math / FSA - Auditor", name: "GUARO, JONALISA S., MAED-MATH" },
      { position: "SAC - Araling Panlipunan", name: "GUPONG, EMILYN P., MAED-SST" },
      { position: "SAC - Science", name: "VILLANUEVA, ANAMARIE F., LPT" },
    ],
  },
  {
    title: '',
    rows: [
      { position: "SHS Head Class Formator", name: "BALAO, JOHN ALEXANDER N., LPT" },
      { position: "JHS Head Class Formator", name: "BARTOLO, JESSA F., LPT" },
      { position: "Grade School Head Class Formator", name: "VILLARAMA, MARVEE JOY A., LPT" },
    ],
  },
];

const joyGroups = [
  {
    title: null,
    rows: [
      { position: "SHS Head Class Formator", name: "BALAO, JOHN ALEXANDER N., LPT" },
      { position: "Tech Prof Program Coordinator", name: "DIONELA, MELANIE A., LPT" },
      { position: "Academic Program Coordinator", name: "PASCUAL, JOYCE Y., LPT" },
    ],
  },
];

/* ================= SUB-COMPONENTS ================= */

function Leader({ img, name, role, to, index }) {
  return (
    <motion.figure
      className="pdir-leader"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.12 }}
    >
      <Link to={to} className="pdir-leader-photo" title={`View credentials of ${name}`}>
        <img src={img} alt={`${name} - ${role} of DWSSII`} decoding="async" />
      </Link>
      <figcaption>
        <strong>{name}</strong>
        <span>{role}</span>
        <Link to={to} className="pdir-leader-link">View Credentials →</Link>
      </figcaption>
    </motion.figure>
  );
}

function GroupPhoto({ src, label }) {
  return (
    <figure className="pdir-photo">
      {src ? (
        <img src={src} alt={label} decoding="async" />
      ) : (
        <div className="pdir-photo-placeholder">
          <span>{label}</span>
        </div>
      )}
    </figure>
  );
}

function Listing({ heading, groups }) {
  return (
    <motion.div
      className="pdir-listing"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={fadeInUp}
    >
      <h3 className="pdir-under">{heading}</h3>

      {groups.map((group, gi) => (
        <div key={gi} className="pdir-group">
          {group.title && <h4 className="pdir-group-title">{group.title}</h4>}
          <ul className="pdir-rows">
            {group.rows.map((r, i) => (
              <li key={i} className="pdir-row">
                <span className="pdir-pos">{r.position}</span>
                <span className="pdir-name">{r.name}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </motion.div>
  );
}

/* ================= MAIN PAGE ================= */

export default function AcademicPersonnel() {
  const heroRef = useRef(null);

  // Scroll-linked shrink: writes a 0 -> 1 progress value (--p) straight to the
  // hero's CSS. No React state, no re-renders, no class toggling, so no flicker.
  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;

    let ticking = false;

    const update = () => {
      const scrollY = window.scrollY || window.pageYOffset || document.documentElement.scrollTop || 0;
      const shrink = parseFloat(getComputedStyle(hero).getPropertyValue('--hero-shrink')) || 80;
      const safeShrink = shrink > 0 ? shrink : 80;
      const p = Math.min(Math.max(scrollY / safeShrink, 0), 1);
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
    window.addEventListener('resize', update, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', update);
    };
  }, []);

  return (
    <main className="subpage">
      {/* ===== 1. BASIC EDUCATION HEADING ===== */}
      <section ref={heroRef} className="hero-subpage">
        <div className="container">
          <motion.div initial="hidden" animate="visible" variants={fadeInUp}>
            <h1>Academic Personnel</h1>
            <p className="tagline">
              Meet our dedicated faculty and academic staff at Divine Word School of Semirara Island, Inc.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ===== 2 + 3. INDIVIDUAL PHOTOGRAPHS, THEN DESCRIPTION ===== */}
      <section className="pdir-section pdir-intro">
        <div className="pdir-wrap">
          <div className="pdir-leaders">
            {leaders.map((l, i) => (
              <Leader key={l.name} index={i} {...l} />
            ))}
          </div>

          <motion.div
            className="pdir-description"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
          >
            <p className="pdir-lead">
              Basic Education at Divine Word School of Semirara Island, Inc. (DWSSII) accompanies learners from the Pre-Child Care and Development Center through Grade School, Junior High School, and Senior High School, guided by the SVD missionary tradition and the CHIMES core values. Together, Ma'am Grace and Ma'am Joy commit Basic Education to academic excellence, to the development of every student, and to their formation in faith, character, and service.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ===== 4. ACADEMIC PERSONNEL HEADING ===== */}
      <section className="pdir-section pdir-tinted pdir-personnel-head">
        <div className="pdir-wrap">
          <motion.h2
            className="pdir-title"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
          >
            Subject Area Coordinators and Class Formators
          </motion.h2>
        </div>
      </section>

      {/* ===== 5. UNDER MA'AM GRACE: group photo LEFT, list RIGHT ===== */}
      <section className="pdir-section pdir-tinted pdir-flush-top">
        <div className="pdir-wrap">
          <div className="pdir-grid">
            <GroupPhoto
              src={GRACE_GROUP_PHOTO}
              label="Group photograph of the personnel under Ma'am Grace"
            />
            <Listing heading="Under Ma'am Grace" groups={graceGroups} />
          </div>
        </div>
      </section>

      {/* ===== 6. UNDER MA'AM JOY: group photo LEFT, list RIGHT ===== */}
      <section className="pdir-section">
        <div className="pdir-wrap">
          <div className="pdir-grid">
            <GroupPhoto
              src={JOY_GROUP_PHOTO}
              label="Group photograph of the personnel under Ma'am Joy"
            />
            <Listing heading="Under Ma'am Joy" groups={joyGroups} />
          </div>
        </div>
      </section>
    </main>
  );
}