import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import prefectImage from '../../assets/prefect/prefect.jpg';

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

export default function PrefectOfDiscipline() {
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
            <h1>Prefect of Discipline</h1>
            <p className="tagline">Student Discipline & Maintenance Office</p>
          </motion.div>
        </div>
      </section>

      {/* ===== PREFECT PERSONNEL (Single Picture, Dual Designation) ===== */}
      <section className="prefect-office-section">
        <div className="prefect-office-grid">
          <motion.div
            className="prefect-office-images-col"
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="prefect-person-row prefect-pic-stacked">
              <div className="prefect-office-img-wrapper">
                <img src={prefectImage} alt="Rhammel Laudemer G. Quijano" className="prefect-office-img" />
              </div>
              <div className="prefect-person-info">
                <h4 className="prefect-person-name">Rhammel Laudemer G. Quijano</h4>
                <span className="prefect-person-title">Prefect of Discipline</span>
                <span className="prefect-person-title">Physical Plant and Maintenance Officer</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="prefect-office-content-col"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
          >
            <p className="prefect-office-text">
              The Prefect of Discipline office at <strong>Divine Word School of Semirara Island, Inc. (DWSSII)</strong> takes care of two things that keep the school running smoothly: the students and the campus. When there are questions about behavior, attendance, or school rules, this is where students and parents come to talk things through. At the same time, the office makes sure that classrooms, buildings, and school grounds stay clean, safe, and in good working order.
            </p>
            <p className="prefect-office-text">
              The office sees discipline and stewardship as connected. A school that is well-kept sends a message: that people matter, that rules are not just words on paper, and that everyone has a part in making the campus a good place to learn and work.
            </p>
            <div className="prefect-office-highlight">
              <p className="prefect-office-highlight-text">
                The goal is not to make students afraid. The goal is to help them understand that their choices matter, and that the school is here to guide them, not just to correct them.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ===== ABOUT THE OFFICE ===== */}
      <section className="prefect-section prefect-tinted">
        <div className="prefect-wrap">
          <motion.div className="prefect-header" {...reveal}>
            <h2 className="prefect-title">About the Office</h2>
            <p className="prefect-lead">What the Prefect of Discipline office is for, and how it fits into the life of the school.</p>
          </motion.div>
          <div className="prefect-about">
            <p className="prefect-text">
              The Prefect of Discipline office exists to help students grow into responsible members of the school community. It is not a place students visit only when they are in trouble. It is also where they go when they need guidance, when they have concerns, or when they want to understand how the school's rules apply to their situation.
            </p>
            <p className="prefect-text">
              Every day, the office handles a mix of things: checking attendance, walking the campus during class hours and break time, talking with students who need reminders about the uniform or grooming standards, and meeting with parents when their child's situation calls for it. Behind these routines is a simple idea: that students do better when they know what is expected of them, and when the people around them are consistent and fair.
            </p>
            <p className="prefect-text">
              The office also works closely with class advisers, the guidance counselor, and school administrators. When a student keeps missing classes, when there is a conflict that needs to be settled, or when a family needs support, the Prefect of Discipline is usually the first person involved.
            </p>
          </div>
        </div>
      </section>

      {/* ===== PROGRAMS & INITIATIVES ===== */}
      <section className="prefect-section">
        <div className="prefect-wrap">
          <motion.div className="prefect-header" {...reveal}>
            <h2 className="prefect-title">Programs and Activities</h2>
            <p className="prefect-lead">The things the office runs throughout the school year to support students and keep the campus in order.</p>
          </motion.div>
          <dl className="prefect-functions">
            <div>
              <dt>Values Formation Talks</dt>
              <dd>Short sessions held during flag ceremony or homeroom, where students are reminded about the school's expectations. Not as a lecture, but as a conversation about what it means to be a Wordian.</dd>
            </div>
            <div>
              <dt>Student Leadership Orientation</dt>
              <dd>Before the school year starts, class officers and student leaders meet with the office to go over their roles, the rules they need to uphold, and how they can set a good example for their classmates.</dd>
            </div>
            <div>
              <dt>Campus Safety Drills</dt>
              <dd>Fire, earthquake, and lockdown drills are planned and led by the office, in coordination with local agencies. Students and staff are trained on what to do, where to go, and how to stay calm during emergencies.</dd>
            </div>
            <div>
              <dt>Uniform and Grooming Checks</dt>
              <dd>Done regularly at the gate or during flag ceremony. Students who are not in complete uniform are reminded, not scolded, and given a chance to fix the issue before anything else is done.</dd>
            </div>
            <div>
              <dt>Parent-Teacher Conferences</dt>
              <dd>When a student's behavior or attendance becomes a concern, the office sets up a meeting with the parents. The goal is always to work together, not to point fingers.</dd>
            </div>
            <div>
              <dt>Campus Clean-Up Drives</dt>
              <dd>Organized with student councils and class officers to keep the school grounds clean. These are also a chance to teach students that caring for the campus is everyone's job.</dd>
            </div>
          </dl>
        </div>
      </section>

      {/* ===== FOR STUDENTS & PARENTS ===== */}
      <section className="prefect-section prefect-tinted">
        <div className="prefect-wrap prefect-careers">
          <div>
            <h2 className="prefect-title">For Students</h2>
            <p className="prefect-lead">What you should know about the office, and what to expect if you need to visit.</p>
            <ol className="prefect-steps">
              <li>
                <h3>You will be heard first</h3>
                <p>Before any decision is made, the office will ask you what happened. Your side of the story matters.</p>
              </li>
              <li>
                <h3>The rules are the same for everyone</h3>
                <p>It does not matter who you are or who your parents are. The same standards apply to all students.</p>
              </li>
              <li>
                <h3>Correction comes with guidance</h3>
                <p>If you break a rule, the office will explain why it matters and what you can do differently next time. It is not about punishment.</p>
              </li>
              <li>
                <h3>Your parents may be called</h3>
                <p>For serious or repeated concerns, the office will reach out to your parents. This is done so that the school and your family can work together.</p>
              </li>
              <li>
                <h3>You can always ask for help</h3>
                <p>If something is bothering you, a conflict with a classmate, a problem at home, or something you are not sure about, the office is open to listen.</p>
              </li>
            </ol>
          </div>
          <aside className="prefect-requirements">
            <h2 className="prefect-title">For Parents</h2>
            <p className="prefect-lead">How the office works with families.</p>
            <ul>
              <li>We keep parents informed when their child needs guidance</li>
              <li>Meetings are scheduled at a time that works for both sides</li>
              <li>Concerns are handled with respect and confidentiality</li>
              <li>We work with parents, not against them</li>
              <li>You are always welcome to visit the office</li>
            </ul>
          </aside>
        </div>
      </section>

      {/* ===== CLOSING MESSAGE ===== */}
      <section className="prefect-section">
        <div className="prefect-wrap">
          <motion.div className="prefect-closing" {...reveal}>
            <p className="prefect-closing-text">
              The Prefect of Discipline office is not here to make students' lives difficult. It is here to make sure that the school stays a place where everyone can learn, grow, and feel safe. That kind of environment does not happen on its own. It takes patience, consistency, and a community that agrees on what matters.
            </p>
            <p className="prefect-closing-author">
              Office of the Prefect of Discipline, DWSSII
            </p>
          </motion.div>
        </div>
      </section>
    </main>
  );
}