import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

// Personnel Images
import financeHeadImage from '../../assets/images/financeofficer.jpg';
import financeGroupImage from '../../assets/images/finance.png';

/* ---------- EDIT YOUR FINANCE DETAILS HERE ---------- */

const SERVICES = [
  { title: 'Assessment of Fees', desc: 'Computation of tuition and other school fees upon enrollment.' },
  { title: 'Payment and Collection', desc: 'Receiving of payments and issuance of official receipts.' },
  { title: 'Statement of Account', desc: 'Information on balances, payments made, and upcoming dues.' },
  { title: 'Scholarships and Discounts', desc: 'Processing of approved scholarships, discounts, and assistance programs.' },
  { title: 'Financial Clearance', desc: 'Verification of accounts for examinations, records, and year-end clearance.' },
  { title: 'Billing Inquiries', desc: 'Assistance with questions or concerns about fees and payments.' }
];

const PAYMENT_GUIDELINES = [
  'Request your assessment form or statement of account from the Finance Office.',
  'Check the student name, grade or program, fees, discounts, and balance.',
  'Pay only through payment options approved by the school.',
  'Secure your official receipt and keep it for future verification.'
];

const REMINDERS = [
  'Do not send payments to personal accounts.',
  'Confirm payment details with the Finance Office before paying.',
  'Bring a valid school ID when asking about your account.',
  'Settle or verify your account before requesting financial clearance.'
];

const fadeInUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] } }
};

export default function Finance() {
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
            <h1>Finance Office</h1>
            <p className="tagline">Faithful Stewardship in Service of the School Community</p>
          </motion.div>
        </div>
      </section>

      {/* ===== FINANCE PERSONNEL (Each Photo With Its Own Content) ===== */}
      <section className="fin-office-section">
        {/* Finance Officer */}
        <div className="fin-office-grid">
          <motion.div
            className="fin-office-images-col"
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="fin-person-row fin-pic-stacked">
              <div className="fin-office-img-wrapper fin-head-img-wrapper">
                <img src={financeHeadImage} alt="Paoline S. Salinas, Finance Officer" className="fin-office-img" />
              </div>
              <div className="fin-person-info">
                <h4 className="fin-person-name">Paoline S. Salinas</h4>
                <span className="fin-person-title">School Accounting Officer</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="fin-office-content-col"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
          >
            <p className="fin-office-text">
              The <strong>Finance Office of Divine Word School of Semirara Island, Inc. (DWSSII)</strong> manages the school’s financial resources with honesty, accuracy, and accountability. Its work supports daily school operations and helps sustain the delivery of quality Divine Word education to the learners of Semirara Island.
            </p>
            <p className="fin-office-text">
              Day to day, the office handles collections and disbursements. Payments received are acknowledged with official receipts and recorded in the proper accounts, while school expenses are checked against supporting documents and approvals before they are released. This careful documentation ensures that every amount received and spent can be accounted for.
            </p>
            <p className="fin-office-text">
              The office also takes part in preparing and monitoring the school budget. By keeping track of income and spending, it helps direct resources to instruction, student services, facilities, and other institutional priorities.
            </p>
            <p className="fin-office-text">
              Financial records are regularly reviewed and organized into reports that guide the school administration in planning and decision-making. Through approved financial policies, internal controls, and support for audit requirements, the office safeguards school funds and promotes transparency in their use.
            </p>
          </motion.div>
        </div>

        {/* Finance Office Team */}
        <div className="fin-office-grid fin-team-row">
          <motion.div
            className="fin-office-images-col"
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="fin-person-row fin-pic-stacked">
              <div className="fin-office-img-wrapper fin-combined-img-wrapper">
                <img src={financeGroupImage} alt="DWSSII Finance Office Team" className="fin-office-img" />
              </div>
              <div className="fin-person-info fin-combined-info">
                <div className="fin-staff-member">
                  <h4 className="fin-person-name">Finance Office Team</h4>
                  <span className="fin-person-title">DWSSII</span>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="fin-office-content-col"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
          >
            <p className="fin-office-text">
              The Finance Office is also the point of service for students, parents, and employees on matters involving fees, payments, and accounts. Its work begins at enrollment with the assessment of tuition and other school fees, which gives families a clear picture of what is due.
            </p>
            <p className="fin-office-text">
              Throughout the school year, the office receives payments, updates student accounts, and prepares statements of account showing the payments made, remaining balances, and upcoming dues. It also processes approved scholarships, discounts, and assistance programs so that these are properly reflected in each account.
            </p>
            <p className="fin-office-text">
              For examinations, school records, and year-end requirements, the office verifies accounts and processes financial clearance. It likewise attends to billing questions and account concerns while protecting the confidentiality of financial information.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ===== SERVICES ===== */}
      <section className="fin-section fin-tinted">
        <motion.div
          className="fin-wrap fin-block"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
        >
          <h2 className="fin-title">Finance Services</h2>
          <dl className="fin-services">
            {SERVICES.map((service) => (
              <div key={service.title}>
                <dt>{service.title}</dt>
                <dd>{service.desc}</dd>
              </div>
            ))}
          </dl>
        </motion.div>
      </section>

      {/* ===== PAYMENT GUIDELINES AND REMINDERS ===== */}
      <section className="fin-section">
        <div className="fin-wrap">
          <motion.div
            className="fin-block"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
          >
            <h2 className="fin-title">Payment Guidelines</h2>
            <ol className="fin-list">
              {PAYMENT_GUIDELINES.map((item) => <li key={item}>{item}</li>)}
            </ol>
          </motion.div>
          <motion.div
            className="fin-block"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
          >
            <h2 className="fin-title">Important Reminders</h2>
            <ul className="fin-list">
              {REMINDERS.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </motion.div>
        </div>
      </section>
    </main>
  );
}