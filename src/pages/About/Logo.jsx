import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import logoImage from '../../assets/images/dwssii-logo.jpeg';

const fadeInUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] } }
};

const historyParagraphs = [
  'The Divine Word School of Semirara Island, Inc. (DWSSII) was established in 2003. The school seal that it had been using was the adapted seal of the Divine Word College of San Jose, Occidental Mindoro, since it started as an annex of the said college.',
  'For 23 years now, DWSSII has been an autonomous institution. Thus, it was deemed necessary that the school have its own logo which would represent DWSSII’s philosophy, vision, and mission.'
];

// Swatch colors are approximations. Adjust to match the exact seal colors.
const logoColors = [
  {
    title: 'Green',
    hex: '#00652A',
    text: 'The color of life, renewal, nature, and energy. It is associated with meanings of growth, harmony, freshness, safety, fertility, and environment.'
  },
  {
    title: 'Orange',
    hex: '#FF6B00',
    text: 'Associated with meanings of joy, warmth, enthusiasm, creativity, success, encouragement, change, determination, health, stimulation, happiness, enjoyment, balance, freedom, expression, and fascination. These meanings represent the goal of the school to make learning fun and meaningful for our students. Moreover, this is the color which represents the Semirara Mining and Power Corporation, which owns the school.'
  },
  {
    title: 'Blue',
    hex: '#1F4E9C',
    text: 'The color of the sky and sea, often associated with depth and stability. It symbolizes trust, loyalty, wisdom, confidence, intelligence, faith, truth, and heaven. Blue is considered beneficial to the mind, body, and soul. As students and personnel of DWSSII, it is expected that we have a deep faith in Jesus Christ, the Divine Word, and that we continue to cultivate this faith even after leaving the school to continue with our own life’s journey.'
  },
  {
    title: 'Maroon',
    hex: '#7A1F2B',
    text: 'A dark red color of fire and blood. It is associated with energy, courage, strength, power, and determination, as well as passion, desire, and love. As members of the DWSSII community, we are energized to live out the goals and principles of the school.'
  }
];

const logoSymbols = [
  {
    title: 'The Laurel',
    text: 'The laurel symbolizes victory. It is the hope of DWSSII that all our graduates will be successful in their chosen fields and be productive citizens of our country, of whom the school and their families will be proud.'
  },
  {
    title: 'The Shield',
    text: 'The shield stands for protection against evils and falsities. DWSSII is a shield guarding the seed of the Catholic traditions where she stands. In all her undertakings, whether academic, cultural, or secular, she shines with the militant spirit to protect her values. Thus, in our school seal, we hope and pray that God would keep the following protected:'
  }
];

const shieldItems = [
  {
    label: 'a.',
    title: 'Semirara Island',
    text: 'It symbolizes the fertile soil in which the seed of the Catholic faith is planted, nourished, and bore fruit. It also represents the richness and the wide range of opportunities that await its settlers, particularly the youth whom DWSSII so devotedly serves.'
  },
  {
    label: 'b.',
    title: 'Society of the Divine Word (SVD)',
    text: 'The SVD logo appears on the school seal in recognition of the Society of the Divine Word that envelops and nurtures the very presence of DWSSII. Being faithful disciples of the Lord, the SVDs take on the mission entrusted to them: the spreading of the Good News to the ends of the earth. Thus, we have the motto: VIVERE VERBUM INTEGRITATE!'
  },
  {
    label: 'c.',
    title: 'Curricula',
    text: 'The education that DWSSII fosters hopes to kindle the inspiration and the courage among students to prepare them for their future. It provides them the tools that will develop the whole human person to become technically and professionally competent. Thus, the new seal also has the symbols of books (basic education); atom, gear, pi, etc. (science and technology); and welding masks, pliers, screwdrivers, etc. (tech voc).'
  }
];

export default function Logo() {
  const heroRef = useRef(null);

  // Scroll-linked shrink: writes a 0 -> 1 progress value (--p) straight to the
  // hero's CSS. No React state, no re-renders, no class toggling, so no flicker.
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
      {/* Hero: shrinks as you scroll; the title stays pinned under the navbar */}
      <section ref={heroRef} className="hero-subpage">
        <div className="container">
          <motion.div initial="hidden" animate="visible" variants={fadeInUp}>
            <h1>School Logo</h1>
            <p className="tagline">Symbol of Our Identity</p>
          </motion.div>
        </div>
      </section>

      {/* ===== LOGO SECTION ===== */}
      <section className="logo-section">
        <div className="container">
          <div className="logo-layout">

            {/* LEFT: logo, motto, and the four colors underneath */}
            <motion.div
              className="logo-image-col"
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="logo-image-frame">
                <img
                  src={logoImage}
                  alt="Divine Word School of Semirara Island, Inc. Official Logo"
                  className="logo-image"
                  decoding="async"
                />
              </div>
              <p className="logo-motto">“Vivere Verbum Integritate”</p>

              <div className="logo-colors">
                <h3 className="logo-meaning-title">The Four Colors</h3>
                <p className="logo-intro">The new DWSSII Seal has four colors in it.</p>

                {logoColors.map((item, index) => (
                  <motion.div
                    key={item.title}
                    className="logo-color-item"
                    style={{ '--swatch': item.hex }}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.05, duration: 0.4 }}
                  >
                    <h4>
                      <span className="logo-swatch" aria-hidden="true" />
                      {item.title}
                    </h4>
                    <p>{item.text}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* RIGHT: history, symbols, shield items */}
            <motion.div
              className="logo-text-col"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
            >
              <h3 className="logo-meaning-title">A Seal of Our Own</h3>
              {historyParagraphs.map((p, i) => (
                <p key={i} className="logo-history">{p}</p>
              ))}

              <h3 className="logo-meaning-title logo-meaning-spaced">The Two Main Symbols</h3>
              {logoSymbols.map((item, index) => (
                <motion.div
                  key={item.title}
                  className="logo-symbol-item"
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05, duration: 0.4 }}
                >
                  <h4>{item.title}</h4>
                  <p>{item.text}</p>
                </motion.div>
              ))}

              <div className="logo-shield-list">
                {shieldItems.map((item, index) => (
                  <motion.div
                    key={item.label}
                    className="logo-shield-item"
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.05, duration: 0.4 }}
                  >
                    <h5>{item.label} {item.title}</h5>
                    <p>{item.text}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>

          </div>
        </div>
      </section>
    </main>
  );
}