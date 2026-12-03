import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import directorPhoto from '../../assets/images/school-director2.jpg';
import gratitudePhoto from '../../assets/images/855073801_1630952711767333_1106752617571146096_n.jpeg';
import roboticsPhoto from '../../assets/images/851323762_1837310190594452_125867304900222355_n.jpeg';
import dmssge1 from '../../assets/images/dmssge1.jpeg';
import dmssge2 from '../../assets/images/dmssge2.jpeg';

const SNOW = 'https://fonts.gstatic.com/s/e/notoemoji/latest/2744_fe0f/512.png';

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } }
};

/* Generates the snowflake positions */
const createSnowflakes = () =>
  Array.from({ length: 40 }, () => ({
    left: `${Math.random() * 100}%`,
    animationDelay: `${Math.random() * 3}s`,
    animationDuration: `${Math.random() * 3 + 4}s`,
    width: `${Math.random() * 18 + 14}px`
  }));

/* ---------- EDIT THE DIRECTOR'S MESSAGES HERE ---------- */
const MESSAGES = [
  {
    id: 'gratitude',
    photos: [gratitudePhoto],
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
    ]
  },
  {
    id: 'robotics',
    photos: [roboticsPhoto, dmssge1, dmssge2],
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

/* ---- Inline SVG decorations ---- */
const PineSprig = () => (
  <svg viewBox="0 0 120 60" fill="none" stroke="#2e6b34" strokeWidth="3" strokeLinecap="round">
    <line x1="6" y1="30" x2="114" y2="30" />
    <line x1="20" y1="30" x2="12" y2="14" /><line x1="20" y1="30" x2="12" y2="46" />
    <line x1="40" y1="30" x2="32" y2="10" /><line x1="40" y1="30" x2="32" y2="50" />
    <line x1="60" y1="30" x2="52" y2="8" /><line x1="60" y1="30" x2="52" y2="52" />
    <line x1="80" y1="30" x2="74" y2="12" /><line x1="80" y1="30" x2="74" y2="48" />
    <line x1="100" y1="30" x2="96" y2="18" /><line x1="100" y1="30" x2="96" y2="42" />
  </svg>
);

const GiftBox = () => (
  <svg viewBox="0 0 100 100">
    <rect x="14" y="40" width="72" height="52" rx="4" fill="#f3ead7" stroke="#d8c9a3" strokeWidth="2" />
    <rect x="10" y="30" width="80" height="14" rx="3" fill="#efe2c8" stroke="#d8c9a3" strokeWidth="2" />
    <rect x="44" y="30" width="12" height="62" fill="#d4af37" />
    <rect x="10" y="34" width="80" height="6" fill="#d4af37" />
    <ellipse cx="38" cy="22" rx="12" ry="9" fill="#d4af37" stroke="#b8860b" strokeWidth="1.5" />
    <ellipse cx="62" cy="22" rx="12" ry="9" fill="#d4af37" stroke="#b8860b" strokeWidth="1.5" />
    <circle cx="50" cy="24" r="6" fill="#f4d03f" stroke="#b8860b" strokeWidth="1.5" />
  </svg>
);

const Berries = () => (
  <svg viewBox="0 0 130 60" fill="none">
    <path d="M10 30 Q65 18 120 30" stroke="#7a4a2b" strokeWidth="3" />
    <ellipse cx="40" cy="22" rx="9" ry="5" fill="#2e6b34" transform="rotate(-25 40 22)" />
    <ellipse cx="90" cy="22" rx="9" ry="5" fill="#2e6b34" transform="rotate(25 90 22)" />
    <circle cx="55" cy="34" r="7" fill="#c41e3a" /><circle cx="68" cy="38" r="7" fill="#a01729" />
    <circle cx="80" cy="34" r="7" fill="#c41e3a" /><circle cx="66" cy="28" r="6" fill="#d63b54" />
  </svg>
);

export default function DMessage() {
  const [showSnow, setShowSnow] = useState(true);
  const [snowflakes] = useState(createSnowflakes);
  const [selectedImage, setSelectedImage] = useState(null);
  const [expanded, setExpanded] = useState(false);
  const heroRef = useRef(null);
  const xmasRef = useRef(null);
  const photoColRef = useRef(null);
  const textColRef = useRef(null);
  const collapseRef = useRef(null);
  const footerRef = useRef(null);
  const [collapsedHeight, setCollapsedHeight] = useState(420);

  /* Fits the preview text to the height of the photo + greeting column */
  useEffect(() => {
    const measure = () => {
      if (window.innerWidth <= 900) {
        setCollapsedHeight(320); // phone & tablet preview height
        return;
      }
      const textTop = textColRef.current.getBoundingClientRect().top;
      const collapseTop = collapseRef.current.getBoundingClientRect().top;
      const available =
        photoColRef.current.offsetHeight - (collapseTop - textTop) - footerRef.current.offsetHeight;
      setCollapsedHeight(Math.max(Math.round(available), 320));
    };
    const observer = new ResizeObserver(measure);
    observer.observe(photoColRef.current);
    observer.observe(textColRef.current);
    window.addEventListener('resize', measure);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, []);

  const toggleMessage = () => {
    if (expanded) xmasRef.current?.scrollIntoView({ behavior: 'smooth' });
    setExpanded(!expanded);
  };

  useEffect(() => {
    const t = setTimeout(() => setShowSnow(false), 6000);
    return () => clearTimeout(t);
  }, []);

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
          {snowflakes.map((style, i) => (
            <img key={i} src={SNOW} alt="" className="snowflake-img" style={style} />
          ))}
        </div>
      )}

      {/* Hero Section */}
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

      {/* ===== CHRISTMAS MESSAGE ===== */}
      <section ref={xmasRef} className="dm-section dm-xmas">
        <div className="container">
          <motion.article className="dm-message" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}>
            <div ref={photoColRef} className="dm-photo-col">
              <img
                src={directorPhoto}
                alt="School Director"
                className="dm-photo-main clickable-image"
                onClick={() => setSelectedImage(directorPhoto)}
              />

              <motion.div className="festive-wrapper" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.4 }}>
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

            <div ref={textColRef} className="dm-text-col">
              <h2 className="dm-title">School Director’s Christmas Message</h2>
              <p className="dm-greeting">Dear Members of the DWSSII Community,</p>

              <p className="dm-text">Christmas comes to us once again, but perhaps not in the way we once imagined. We welcome this season carrying different stories some of gratitude and joy, others of sacrifice, uncertainty, and quiet struggles. For many of us, the year has raised questions that remain unanswered and brought circumstances we never anticipated. And as we look toward the future, we may find ourselves wishing for greater certainty, clearer directions, and reasons to feel more secure.</p>

              <p className="dm-text">But Christmas has a way of reminding us that hope does not require perfect circumstances.</p>

              <motion.div
                ref={collapseRef}
                id="xmas-more"
                className={`dm-collapse ${expanded ? 'is-open' : ''}`}
                initial={false}
                animate={{ height: expanded ? 'auto' : collapsedHeight }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              >
                <p className="dm-text">The first Christmas was not born into a world of comfort and certainty. Christ came into the simplicity of a manger, into a world burdened by hardship, fear, and uncertainty. There was no grandeur in His birthplace, no guarantee of an easy journey ahead. Yet, in that humble beginning, the greatest hope of humanity was revealed. God chose to be with us—not from a distance, not only when life is comfortable, but right in the midst of our human struggles.</p>

                <p className="dm-text">This is the heart of Christmas: God's love does not depend on the condition of our lives. It remains constant, even when everything else seems uncertain.</p>

                <p className="dm-text">As members of one school community, we have shared a journey that has not always been easy. We have worked, served, sacrificed, and persevered together. There may have been days when our strength was tested, when our efforts seemed insufficient, and when the road ahead appeared uncertain. Yet, here we are not because everything has gone according to plan, but because grace has sustained us through moments we once thought we could not overcome.</p>

                <p className="dm-text">Perhaps we have been looking too closely at the difficulties before us that we have forgotten to recognize how far we have come. Perhaps we have been so concerned about what we might lose that we have overlooked the blessings that remain. And perhaps, in our search for certainty, we have forgotten that faith is not the absence of fear, but the courage to move forward despite it.</p>

                <p className="dm-text">Let this Christmas remind us that our worth is not measured by what we possess, our strength is not defined by the absence of difficulties, and our future is not determined by our present circumstances. There is always room for hope when we allow God's love to guide us.</p>

                <p className="dm-text">More importantly, may we remember that we are called to become bearers of that love. In the way we treat one another, in the patience we extend, in the burdens we help carry, and in the kindness we offer without expecting anything in return, we make the presence of Christ real in our community. Sometimes, the greatest Christmas gift we can give is simply to remind another person that they are not forgotten, that they are valued, and that they are not alone.</p>

                <p className="dm-text">As we celebrate the birth of our Lord, may we find the courage to release the worries we cannot resolve, the humility to accept what we cannot control, and the faith to entrust tomorrow to the God who has never ceased to care for us.</p>

                <p className="dm-text">We may not know what the coming year will bring. But we know the One who holds our future. And that is reason enough to hope.</p>

                <p className="dm-text">On behalf of the School Administration, I wish every member of the DWSSII community and your families a blessed and meaningful Christmas. May the light of Christ find its way into our homes, bring peace to our hearts, and inspire us to face whatever lies ahead with faith, courage, and love.</p>

                <p className="dm-text">May we never lose sight of the greatest truth of Christmas: Even when life gives us every reason to worry, God's love gives us every reason to hope.</p>

                <p className="dm-text">Merry Christmas, and may God bless us all!</p>
              </motion.div>

              <div ref={footerRef} className="dm-xmas-footer">
                <button
                  type="button"
                  className="dm-readmore"
                  onClick={toggleMessage}
                  aria-expanded={expanded}
                  aria-controls="xmas-more"
                >
                  {expanded ? 'Show Less ↑' : 'Read Full Message ↓'}
                </button>

                <div className="dm-signature">
                  <p className="dm-text">In the Divine Word,</p>
                  <strong>FR. RICO GLENN C. DEUNA, SVD</strong>
                  <span>School Director</span>
                </div>
              </div>
            </div>
          </motion.article>
        </div>
      </section>

      {/* ===== MORE MESSAGES FROM THE DIRECTOR ===== */}
      {MESSAGES.map((message, i) => (
        <section key={message.id} className={`dm-section ${i % 2 ? '' : 'dm-reverse dm-tinted'}`}>
          <div className="container">
            <motion.article className="dm-message" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}>
              <div className="dm-photo-col">
                <img
                  src={message.photos[0]}
                  alt={message.alt}
                  className="dm-photo-main clickable-image"
                  loading="lazy"
                  onClick={() => setSelectedImage(message.photos[0])}
                />

                {message.photos.length > 1 && (
                  <div className="dm-photo-grid">
                    {message.photos.slice(1).map((photo, index) => (
                      <img
                        key={`sub-${index}`}
                        src={photo}
                        alt={`${message.alt} - detail ${index + 1}`}
                        className="dm-photo-sub clickable-image"
                        loading="lazy"
                        onClick={() => setSelectedImage(photo)}
                      />
                    ))}
                  </div>
                )}

                {message.id === 'robotics' && (
                  <div className="dm-highlight-box">
                    <span className="dm-highlight-badge">🏆 International Achievement</span>
                    <p className="dm-highlight-text">
                      Proudly representing the Philippines at the 2026 MakeX Robotics Competition–Asia International Tournament in Bangkok, Thailand.
                    </p>
                  </div>
                )}
              </div>

              <div className="dm-text-col">
                <h2 className="dm-title">{message.title}</h2>
                <p className="dm-greeting">{message.greeting}</p>
                {message.paragraphs.map((text, idx) => (
                  <p key={idx} className="dm-text">{text}</p>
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

      {/* ===== LIGHTBOX MODAL ===== */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            className="lightbox-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
          >
            <motion.button
              className="lightbox-close"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              onClick={(e) => { e.stopPropagation(); setSelectedImage(null); }}
            >
              ✕
            </motion.button>
            <motion.img
              src={selectedImage}
              alt="Enlarged view"
              className="lightbox-image"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}