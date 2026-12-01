import React, { useEffect, useState, useRef } from 'react';
import { motion } from 'framer-motion';
import directorPhoto from '../../assets/images/school-director2.jpg';
import gratitudePhoto from '../../assets/images/855073801_1630952711767333_1106752617571146096_n.jpeg';
import roboticsPhoto from '../../assets/images/851323762_1837310190594452_125867304900222355_n.jpeg';

const SNOW = 'https://fonts.gstatic.com/s/e/notoemoji/latest/2744_fe0f/512.png';

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } }
};

/* ---------- EDIT THE DIRECTOR'S MESSAGES HERE ---------- */
const MESSAGES = [
  {
    id: 'gratitude',
    photo: gratitudePhoto,
    alt: 'DWSSII message of gratitude to teachers and personnel',
    title: 'DWSSII Message of Gratitude: Honoring Our Teachers and Celebrating Our DWSSII Community',
    greeting: 'To All DWSSII Personnel',
    paragraphs: [
      'The celebration of the 23rd Foundation Day of our school was indeed a fruitful and memorable occasion. It was a joyous event worth reminiscing about, especially during these times of uncertainty. The success of this milestone reminds us of the strength and resilience that define our school community.',
      'With this, we extend our heartfelt gratitude to the members of the different committees who worked tirelessly to make the celebration festive and meaningful. Your dedication, creativity, and hard work played a significant role in its success. Beyond the decorations and the program, you gave our community a moment of joy and unity. May we continue to work together with the same enthusiasm as we look forward to our next milestone.',
      'Furthermore, as we celebrate World Teachers’ Day this month, we express our profound appreciation to all our teachers. Words are not enough to convey our gratitude for your noble and invaluable contributions to the school, especially to our students. You are the heart of this institution.',
      'Every day is Teachers’ Day, for without your commitment, patience, and love for teaching, there would be no school to speak of. You shape the future with every lesson you impart.',
      'To the entire DWSSII personnel, thank you for being the backbone of our institution. Your collective efforts help turn our shared vision into reality.',
      'Happy Teachers’ Day and Happy Foundation Month to everyone!'
    ],
    
  },
  {
    id: 'robotics',
    photo: roboticsPhoto,
    alt: 'Congratulatory message to Gwen and Jacob',
    title: 'School Director’s Congratulatory Message to Gwen and Jacob',
    greeting: 'Dear Gwen and Jacob,',
    paragraphs: [
      'Congratulations on representing the Philippines at the 2026 MakeX Robotics Competition–Asia International Tournament held in Bangkok, Thailand, on October 2–4, 2026!',
      'Your hard work, determination, and passion for robotics have brought honor not only to yourselves but also to our school and country. Competing on an international stage is a remarkable achievement, and you have proven that Filipino students can stand tall among the best in the world.',
      'Your dedication and perseverance have been truly inspiring. You have shown our community what can be achieved through commitment, teamwork, and a genuine love for learning. Your journey is a shining example for every Divinian who dreams of making a difference.',
      'May you continue to be role models and inspire your fellow Divinians. As you move forward, may you keep reaching for greater heights and never stop believing in your ability to achieve the extraordinary.',
      'We are immensely proud of you, and we celebrate this achievement with you and your families. Thank you for bringing pride and honor to our school.',
      'Keep shining, and congratulations once again!'
    ]
  }
];

/* ---- Inline SVG decorations (no external images = never breaks) ---- */
const PineSprig = () => (
  <svg viewBox="0 0 120 60" fill="none" stroke="#2e6b34" strokeWidth="3" strokeLinecap="round">
    <line x1="6" y1="30" x2="114" y2="30" />
    <line x1="20" y1="30" x2="12" y2="14" /><line x1="20" y1="30" x2="12" y2="46" />
    <line x1="40" y1="30" x2="32" y2="10" /><line x1="40" y1="30" x2="32" y2="50" />
    <line x1="60" y1="30" x2="52" y2="8"  /><line x1="60" y1="30" x2="52" y2="52" />
    <line x1="80" y1="30" x2="74" y2="12" /><line x1="80" y1="30" x2="74" y2="48" />
    <line x1="100" y1="30" x2="96" y2="18"/><line x1="100" y1="30" x2="96" y2="42" />
  </svg>
);

const GiftBox = () => (
  <svg viewBox="0 0 100 100">
    <rect x="14" y="40" width="72" height="52" rx="4" fill="#f3ead7" stroke="#d8c9a3" strokeWidth="2"/>
    <rect x="10" y="30" width="80" height="14" rx="3" fill="#efe2c8" stroke="#d8c9a3" strokeWidth="2"/>
    <rect x="44" y="30" width="12" height="62" fill="#d4af37"/>
    <rect x="10" y="34" width="80" height="6" fill="#d4af37"/>
    <ellipse cx="38" cy="22" rx="12" ry="9" fill="#d4af37" stroke="#b8860b" strokeWidth="1.5"/>
    <ellipse cx="62" cy="22" rx="12" ry="9" fill="#d4af37" stroke="#b8860b" strokeWidth="1.5"/>
    <circle cx="50" cy="24" r="6" fill="#f4d03f" stroke="#b8860b" strokeWidth="1.5"/>
  </svg>
);

const Star = ({ color }) => (
  <svg viewBox="0 0 24 24" fill={color}>
    <path d="M12 2l2.9 6.3 6.9.8-5.1 4.7 1.4 6.8L12 17.3 5.9 20.6l1.4-6.8L2.2 9.1l6.9-.8z"/>
  </svg>
);

const Pinecone = () => (
  <svg viewBox="0 0 60 80">
    <ellipse cx="30" cy="42" rx="22" ry="32" fill="#8B5A2B"/>
    <path d="M10 30h40M10 44h40M10 58h40M22 14v56M38 14v56" stroke="#5D3A1A" strokeWidth="2" fill="none"/>
  </svg>
);

const Berries = () => (
  <svg viewBox="0 0 130 60" fill="none">
    <path d="M10 30 Q65 18 120 30" stroke="#7a4a2b" strokeWidth="3"/>
    <ellipse cx="40" cy="22" rx="9" ry="5" fill="#2e6b34" transform="rotate(-25 40 22)"/>
    <ellipse cx="90" cy="22" rx="9" ry="5" fill="#2e6b34" transform="rotate(25 90 22)"/>
    <circle cx="55" cy="34" r="7" fill="#c41e3a"/><circle cx="68" cy="38" r="7" fill="#a01729"/>
    <circle cx="80" cy="34" r="7" fill="#c41e3a"/><circle cx="66" cy="28" r="6" fill="#d63b54"/>
  </svg>
);

const Beads = () => (
  <svg viewBox="0 0 460 200" className="deco deco-beads" fill="none">
    <circle cx="40"  cy="40"  r="4" fill="#d4af37"/><circle cx="420" cy="40"  r="4" fill="#d4af37"/>
    <circle cx="30"  cy="120" r="3" fill="#c41e3a"/><circle cx="430" cy="120" r="3" fill="#c41e3a"/>
    <circle cx="120" cy="20"  r="3" fill="#ffffff" stroke="#ccc"/><circle cx="340" cy="20" r="3" fill="#ffffff" stroke="#ccc"/>
    <circle cx="90"  cy="150" r="3" fill="#d4af37"/><circle cx="370" cy="150" r="3" fill="#d4af37"/>
  </svg>
);

export default function DMessage() {
  const [showSnow, setShowSnow] = useState(true);
  const heroRef = useRef(null);

  useEffect(() => {
    const t = setTimeout(() => setShowSnow(false), 6000);
    return () => clearTimeout(t);
  }, []);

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
    <>
      {showSnow && (
        <div className="snowfall-container">
          {Array.from({ length: 40 }).map((_, i) => (
            <img 
              key={i} 
              src={SNOW} 
              alt="" 
              className="snowflake-img" 
              style={{
                left: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 3}s`,
                animationDuration: `${Math.random() * 3 + 4}s`,
                width: `${Math.random() * 18 + 14}px`
              }} 
            />
          ))}
        </div>
      )}

      {/* Hero: shrinks as you scroll; the title stays pinned under the navbar */}
      <section ref={heroRef} className="hero-subpage">
        <div className="container">
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            Director's Message
          </motion.h1>
          <motion.p className="tagline" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}>
            A word of welcome, vision, and inspiration from our School Director
          </motion.p>
        </div>
      </section>

      {/* ===== CHRISTMAS MESSAGE (same layout as the other messages) ===== */}
      <section className="dm-section">
        <div className="container">
          <motion.article
            className="dm-message"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
          >
            <div className="dm-photo-col">
              <img src={directorPhoto} alt="School Director" className="dm-photo" />
            </div>
            <div className="dm-text-col">
              <h2 className="dm-title">School Director’s Christmas Message</h2>
              <p className="dm-text">
                On behalf of the entire DWSSII Community, I wish you all a very merry Christmas filled with Love, Joy, and peace.
              </p>
              <p className="dm-text">
                May this Festive season bring you closer to your loved ones and ignite the Flame of hope and happiness in your hearts.
              </p>

              <motion.div 
                className="festive-wrapper" 
                style={{ marginTop: '32px' }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }} 
                viewport={{ once: true }} 
                transition={{ duration: 0.6, delay: 0.4 }}
              >
                <div className="festive-stage">
                  <div className="deco deco-pine-l"><PineSprig /></div>
                  <div className="deco deco-pine-r"><PineSprig /></div>
                  <div className="deco deco-gift"><GiftBox /></div>
                  <div className="deco deco-berries"><Berries /></div>

                  <div className="greeting-text-container">
                    <div className="greet-merry">Merry</div>
                    <div className="greet-christmas">Christmas</div>
                    <div className="greet-and">And</div>
                    <div className="greet-newyear">Happy New Year</div>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.article>
        </div>
      </section>

      {/* ===== MORE MESSAGES FROM THE DIRECTOR ===== */}
      {MESSAGES.map((message, i) => (
        <section key={message.id} className={`dm-section ${i % 2 ? '' : 'dm-reverse dm-tinted'}`}>
          <div className="container">
            <motion.article
              className="dm-message"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
            >
              <div className="dm-photo-col">
                <img src={message.photo} alt={message.alt} className="dm-photo" loading="lazy" />
              </div>
              <div className="dm-text-col">
                <h2 className="dm-title">{message.title}</h2>
                <p className="dm-greeting">{message.greeting}</p>
                {message.paragraphs.map((text) => (
                  <p key={text} className="dm-text">{text}</p>
                ))}
                {message.signature && (
                  <div className="dm-signature">
                    <strong>{message.signature.name}</strong>
                    <span>{message.signature.role}</span>
                  </div>
                )}
              </div>
            </motion.article>
          </div>
        </section>
      ))}
    </>
  );
}