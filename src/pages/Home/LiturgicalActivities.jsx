import { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

import foundation1 from '../../assets/LITURGICAL/foundationday/839490915_122121221277436524_8221436509879532162_n.jpg';
import foundation2 from '../../assets/LITURGICAL/foundationday/833199499_122121221181436524_981995995167309634_n.jpg';
import foundation3 from '../../assets/LITURGICAL/foundationday/833242918_122121222105436524_6025170574494313761_n.jpg';
import foundation4 from '../../assets/LITURGICAL/foundationday/834320693_122121221235436524_8568809140289128060_n.jpg';
import foundation5 from '../../assets/LITURGICAL/foundationday/836200102_122121221259436524_1922724003902616594_n.jpg';
import foundation6 from '../../assets/LITURGICAL/foundationday/836960163_122121221289436524_2379223801769633001_n.jpg';
import foundation7 from '../../assets/LITURGICAL/foundationday/84f37b9a-c979-47e8-a9f3-1cfb853289fd.jpeg';
import foundation8 from '../../assets/LITURGICAL/foundationday/377e9762-aa37-4c60-bcca-d0c4ef6c485f.jpeg';
import foundation9 from '../../assets/LITURGICAL/foundationday/2194c2a4-72c4-4a12-8daa-144f07a1fc09 (1).jpeg';
import foundation10 from '../../assets/LITURGICAL/foundationday/2194c2a4-72c4-4a12-8daa-144f07a1fc09.jpeg';
import foundation11 from '../../assets/LITURGICAL/foundationday/2312fa12-238d-4ebc-add2-d501f1e4d646.jpeg';
import foundation12 from '../../assets/LITURGICAL/foundationday/4659c790-e123-48fe-b8af-1102d7c12248.jpeg';
import foundation13 from '../../assets/LITURGICAL/foundationday/7951e7c7-d945-4979-97f5-fc41e6fe2c44.jpeg';
import foundation14 from '../../assets/LITURGICAL/foundationday/dcc2f085-2389-44db-9e71-09af845f4662.jpeg';
import foundation15 from '../../assets/LITURGICAL/foundationday/f3375953-a10f-4e38-8c9c-d45793b2afba.jpeg';
import foundation16 from '../../assets/LITURGICAL/foundationday/fe46f4c6-8956-43bd-a679-b5bdf8665346.jpeg';
import foundation17 from '../../assets/LITURGICAL/foundationday/0fb798d3-2ea6-484f-bda2-54be9924c2ea.jpeg';
import foundation18 from '../../assets/LITURGICAL/foundationday/1b41fdf4-df4a-43fa-8b0e-f81e3d181720.jpeg';
import foundation19 from '../../assets/LITURGICAL/foundationday/3ce8a397-4bd4-4348-a4cc-aa68ae2c0c1b.jpeg';
import foundation20 from '../../assets/LITURGICAL/foundationday/63a7bd0c-1380-4c6f-b19e-e8d72e9bde01.jpeg';
import guadalupe1 from '../../assets/LITURGICAL/guadalueparishchurch/863383706_122125338237436524_435593420283835.jpg';
import guadalupe2 from '../../assets/LITURGICAL/guadalueparishchurch/825268450_122119223079436524_8880072301950679896_n.jpg';
import guadalupe3 from '../../assets/LITURGICAL/guadalueparishchurch/825336389_122119223031436524_6768304099511734958_n.jpg';
import guadalupe4 from '../../assets/LITURGICAL/guadalueparishchurch/859676493_122125338201436524_557144986367578962_n.jpg';
import guadalupe5 from '../../assets/LITURGICAL/guadalueparishchurch/860072330_122125337751436524_1670473076151308058_n.jpg';
import guadalupe6 from '../../assets/LITURGICAL/guadalueparishchurch/860150570_122125338135436524_924135919322507719_n.jpg';
import guadalupe7 from '../../assets/LITURGICAL/guadalueparishchurch/861861983_122125337793436524_3916422267724814155_n.jpg';
import guadalupe8 from '../../assets/LITURGICAL/guadalueparishchurch/1a794ed3-5140-4c39-9640-e08004d4a009.jpeg';
import guadalupe9 from '../../assets/LITURGICAL/guadalueparishchurch/1ad46bdc-0f48-4ae0-ad73-c0f5363571ea.jpeg';
import guadalupe10 from '../../assets/LITURGICAL/guadalueparishchurch/2c44feae-ed94-47b4-b229-c9f857da654b.jpeg';
import guadalupe11 from '../../assets/LITURGICAL/guadalueparishchurch/3bc1c648-b720-42a3-a264-0fba11569c17.jpeg';
import guadalupe12 from '../../assets/LITURGICAL/guadalueparishchurch/9c5e4a9c-84df-4bc5-b1e0-88f440455434.jpeg';
import guadalupe13 from '../../assets/LITURGICAL/guadalueparishchurch/74e5e53b-c0e3-4f1b-a215-8b84311df2ba.jpeg';
import guadalupe14 from '../../assets/LITURGICAL/guadalueparishchurch/a8c6d2c2-0283-46b1-bb83-d3a1ed3de164.jpeg';
import guadalupe15 from '../../assets/LITURGICAL/guadalueparishchurch/7486ebef-079f-4d7d-95e2-e78c1c7be905.jpeg';
import guadalupe16 from '../../assets/LITURGICAL/guadalueparishchurch/f120ab8d-8700-4108-95a8-a31a6f160d7a.jpeg';
import guadalupe17 from '../../assets/LITURGICAL/guadalueparishchurch/585e431e-0d13-44a5-9677-682de9c7d6d0.jpeg';
import rosary1 from '../../assets/LITURGICAL/livingrosary/871558545_2073300963318723_8146062495797813638_n.jfif';
import rosary2 from '../../assets/LITURGICAL/livingrosary/873396373_1599305071445731_37264.jfif';
import rosary3 from '../../assets/LITURGICAL/livingrosary/875308528_1549593740258727_15250.jfif';
import rosary4 from '../../assets/LITURGICAL/livingrosary/875352220_2553771278790762_83186.jfif';
import rosary5 from '../../assets/LITURGICAL/livingrosary/876483482_4575085402750639_22938.jfif';
import rosary6 from '../../assets/LITURGICAL/livingrosary/876745055_1595796958510166_22423.jfif';
import rosary7 from '../../assets/LITURGICAL/livingrosary/862806353_1438199004952061_80201.jfif';
import rosary8 from '../../assets/LITURGICAL/livingrosary/862934061_1114912721365844_47445.jfif';
import rosary9 from '../../assets/LITURGICAL/livingrosary/864991365_2022792465029396_34133.jfif';
import rosary10 from '../../assets/LITURGICAL/livingrosary/865140421_1494432292529948_73849.jfif';
import rosary11 from '../../assets/LITURGICAL/livingrosary/867177190_2171025567148650_41046.jfif';
import rosary12 from '../../assets/LITURGICAL/livingrosary/867595287_1987089191971903_38240.jfif';
import rosary13 from '../../assets/LITURGICAL/livingrosary/869774023_2237012363510252_43800.jfif';
import svd1 from '../../assets/LITURGICAL/151yearsofsvd/801465508_865690666511321_9030802512857513906_n.jfif';
import svd2 from '../../assets/LITURGICAL/151yearsofsvd/799676861_1018977481189842_4733125705292142924_n.jfif';
import svd3 from '../../assets/LITURGICAL/151yearsofsvd/799972298_1797106711470827_8851514618459693016_n.jfif';
import svd4 from '../../assets/LITURGICAL/151yearsofsvd/800756457_1061504186592777_7272105251622549452_n.jfif';
import svd5 from '../../assets/LITURGICAL/151yearsofsvd/800862883_2223222745741055_6852771899107707439_n.jfif';
import svd6 from '../../assets/LITURGICAL/151yearsofsvd/800935022_1608342370644249_2953880049986258598_n.jfif';
import svd7 from '../../assets/LITURGICAL/151yearsofsvd/800965818_1426126952770415_3822622411572952300_n.jfif';
import svd8 from '../../assets/LITURGICAL/151yearsofsvd/801056426_4674982519401487_2762077121327435171_n.jfif';
import svd9 from '../../assets/LITURGICAL/151yearsofsvd/801396616_1953264288643202_1515521581558223859_n.jfif';
import svd10 from '../../assets/LITURGICAL/151yearsofsvd/801429621_925852836786913_4874145582023740318_n.jfif';
import svd11 from '../../assets/LITURGICAL/151yearsofsvd/b37e6c6c-895a-49ca-b07f-b40895e5f9d3.jpeg';
import svd12 from '../../assets/LITURGICAL/151yearsofsvd/b3408ddb-b6b7-4043-bdd2-f604ad5ec7c5.jpeg';
import svd13 from '../../assets/LITURGICAL/151yearsofsvd/f7a7d8db-b4d1-40a8-80a5-47baf07cd98e.jpeg';
import svd14 from '../../assets/LITURGICAL/151yearsofsvd/fe1cfcc8-1059-4f15-bf21-ef7fa6ac055a.jpeg';
import svd15 from '../../assets/LITURGICAL/151yearsofsvd/04cecfc4-32f8-4476-9a52-44928b897db6.jpeg';
import svd16 from '../../assets/LITURGICAL/151yearsofsvd/4a80f638-cd06-4224-9094-c8835d59f5c0.jpeg';
import svd17 from '../../assets/LITURGICAL/151yearsofsvd/08b5de4c-c2c3-4a07-adb1-c67243bdbfde.jpeg';
import svd18 from '../../assets/LITURGICAL/151yearsofsvd/107c7710-d0f0-415e-9bed-d2c42aed2aa4.jpeg';
import svd19 from '../../assets/LITURGICAL/151yearsofsvd/224c29d7-ba89-4a36-a695-9b11b875e6b3.jpeg';
import svd20 from '../../assets/LITURGICAL/151yearsofsvd/980b26a6-ebb8-49a6-b32c-e3caf3072405.jpeg';
import svd21 from '../../assets/LITURGICAL/151yearsofsvd/8557dbc8-70d9-462a-b275-703688b9e0c3.jpeg';
import svd22 from '../../assets/LITURGICAL/151yearsofsvd/1265156d-3cf3-42c4-8e74-abd95d989c60.jpeg';
import svd23 from '../../assets/LITURGICAL/151yearsofsvd/b4e1b426-f316-4358-bcac-80efdbd46265.jpeg';
import svd24 from '../../assets/LITURGICAL/151yearsofsvd/b724d490-ccfc-4d43-b514-e108dd43e695.jpeg';
import svd25 from '../../assets/LITURGICAL/151yearsofsvd/bcc6792f-b995-4327-ab73-12b58cbd54a5.jpeg';
import svd26 from '../../assets/LITURGICAL/151yearsofsvd/f7182066-857b-4e88-96ee-409c850171f3.jpeg';
import svd27 from '../../assets/LITURGICAL/151yearsofsvd/497ef860-fd3d-4942-986d-e89106761253.jpeg';
import svd28 from '../../assets/LITURGICAL/151yearsofsvd/1dda9e82-d278-482d-9954-b2952c21443b.jpeg';
import confirmation1 from '../../assets/LITURGICAL/cofirmation/844544971_29247982984806514_4961188634780860471_n.jfif';
import confirmation2 from '../../assets/LITURGICAL/cofirmation/833274419_1602664978004858_7624568849628485460_n.jfif';
import confirmation3 from '../../assets/LITURGICAL/cofirmation/839806906_1682166297027309_7721682552912519144_.jfif';
import confirmation4 from '../../assets/LITURGICAL/cofirmation/839915030_4368341953477943_3351449651132141486_n.jfif';
import confirmation5 from '../../assets/LITURGICAL/cofirmation/840578442_1121166193709531_9055413186557600313_n.jfif';
import confirmation6 from '../../assets/LITURGICAL/cofirmation/842421945_1047010645018225_8507787610323275272_n.jfif';
import confirmation7 from '../../assets/LITURGICAL/cofirmation/843029394_1113494777888397_5206491675126664316_n.jfif';
import confirmation8 from '../../assets/LITURGICAL/cofirmation/843042211_1762917084818375_7246808504443023566_n.jfif';
import confirmation9 from '../../assets/LITURGICAL/cofirmation/843976380_1160321392987390_6359544444754818220_n.jfif';
import confirmation10 from '../../assets/LITURGICAL/cofirmation/844296191_2282963935825993_7508006862514871450_n.jfif';
import confirmation11 from '../../assets/LITURGICAL/cofirmation/2d648d23-078b-4ed4-9ad9-be9fabd99756.jpeg';
import confirmation12 from '../../assets/LITURGICAL/cofirmation/07f28a28-5220-4de0-9f0c-bc96a6835f93.jpeg';
import confirmation13 from '../../assets/LITURGICAL/cofirmation/7aa9f2be-9d64-4617-8f26-da5c28ecbdae.jpeg';
import confirmation14 from '../../assets/LITURGICAL/cofirmation/60b1ee78-1ebc-4a3a-8853-110081a8c721.jpeg';
import confirmation15 from '../../assets/LITURGICAL/cofirmation/893e8ebb-1f50-4a27-89a5-7c7b788111b5.jpeg';
import confirmation16 from '../../assets/LITURGICAL/cofirmation/d1e8b30e-5792-4c69-8b27-c998b85aae59.jpeg';
import confirmation17 from '../../assets/LITURGICAL/cofirmation/ef73f934-6622-4b91-b1c0-6d0bd566d13d.jpeg';
import faith1 from '../../assets/LITURGICAL/faithculture/763805977_1588516149606351_2233434970450411101_n.jfif';
import faith2 from '../../assets/LITURGICAL/faithculture/760671583_3123718724685979_4659434254935339244_n.jfif';
import faith3 from '../../assets/LITURGICAL/faithculture/762606361_4055460748092103_4504874532582410842_n.jfif';
import faith4 from '../../assets/LITURGICAL/faithculture/763129216_1022040087277567_8776496807728323091_n.jfif';
import faith5 from '../../assets/LITURGICAL/faithculture/194ed184-6ea5-4823-babf-048c2c954427.jpeg';
import faith6 from '../../assets/LITURGICAL/faithculture/682af43b-1f90-4911-b678-dd8fc2a8570e.jpeg';
import faith7 from '../../assets/LITURGICAL/faithculture/a0e434ae-36fc-425d-b25e-20431d8ed372.jpeg';
import faith8 from '../../assets/LITURGICAL/faithculture/ce3a5691-3d51-4550-9efb-c4cb5b53a2fa.jpeg';
import faith9 from '../../assets/LITURGICAL/faithculture/06ebedaa-8e79-46b1-a088-cfa8d3f017ac.jpeg';
import faith10 from '../../assets/LITURGICAL/faithculture/08b55748-1c33-497a-9e1f-f216d1ca794b.jpeg';
import faith11 from '../../assets/LITURGICAL/faithculture/9f22bb9f-b6bc-435d-973f-fe8fa79ab1dd.jpeg';
import faith12 from '../../assets/LITURGICAL/faithculture/31b32fc4-ddc6-443c-9692-480ffbe757b3.jpeg';

const fadeInUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] } }
};

const fadeInLeft = {
  hidden: { opacity: 0, x: -40 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] } }
};

const fadeInRight = {
  hidden: { opacity: 0, x: 40 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] } }
};

const toPhotos = (title, images) => images.map((src) => ({ src, caption: title }));

const activities = [
  {
    id: 1,
    date: 'October 30, 2026',
    location: '',
    category: 'Marian Devotion',
    title: 'DWSSII Living Rosary 2026: A Community of Faith and Hope Amid Uncertainties',
    paragraphs: [
      'Amid the uncertainties facing Semirara Island, the DWSSII Community gathered this morning, October 30, for the Living Rosary 2026, marking the culmination of the Month of the Holy Rosary.',
      'Guided by the theme, “With Mary, We Pray in Faith, Walk in Hope, and Live in Love,” the activity brought together Divinians in prayer, seeking the guidance and intercession of Our Lady of Guadalupe for our school, our families, and the entire island community.',
      'More than an expression of Marian devotion, the Living Rosary served as a reminder that in times of uncertainty, faith strengthens us, hope sustains us, and prayer unites us.',
      'May Mary continue to guide our community toward brighter days.'
    ],
    hashtag: '#VivereVerbumIntegritate',
    fbLink: 'https://www.facebook.com/share/p/1EchnbfSz3/',
    photos: toPhotos('DWSSII Living Rosary 2026: A Community of Faith and Hope Amid Uncertainties', [
      rosary2, rosary3, rosary4, rosary5, rosary6, rosary7, rosary8, rosary9, rosary10, rosary11, rosary12, rosary13
    ])
  },
  {
    id: 2,
    date: 'October 25, 2026',
    location: 'Our Lady of Guadalupe Parish Church',
    category: 'Mass Sponsorship',
    title: 'Mass Sponsorship | Our Lady of Guadalupe Parish Church',
    paragraphs: [
      'With grateful hearts, our JHS, SHS students, faculty and staff gathered for the Mass Sponsorship at Our Lady of Guadalupe Parish Church every 4th Sunday of the month (9:00am & 5:30pm Mass).',
      'We sincerely thank everyone who participated and shared their time and service in this meaningful celebration of faith. May this experience strengthen our faith, deepen our devotion to our Blessed Mother Mary, and inspire us to continue serving God and our community with humble hearts.',
      'May Our Lady of Guadalupe continue to guide and bless us all. 💙🤍',
      'To God be the glory! 🙏✨'
    ],
    hashtag: '#VivereVerbumIntegritate',
    fbLink: 'https://www.facebook.com/share/p/19yvKGpWpi/',
    photos: toPhotos('Mass Sponsorship | Our Lady of Guadalupe Parish Church', [
      // New photos first
      guadalupe15, guadalupe16, guadalupe17,
      guadalupe8, guadalupe9, guadalupe10, guadalupe11, guadalupe12, guadalupe13, guadalupe14,
      guadalupe1, guadalupe2, guadalupe3, guadalupe4, guadalupe5, guadalupe6, guadalupe7
    ])
  },
  {
    id: 3,
    date: 'October 9, 2026',
    location: 'Our Lady of Guadalupe Parish Church, Semirara, Caluya, Antique',
    category: 'Sacrament',
    title: 'DWSSII Confirmation Rites 2026 | A Moment of Faith and Grace',
    paragraphs: [
      'A meaningful celebration of faith as our DWSSII learners received the Sacrament of Confirmation on October 9, 2026, at Our Lady of Guadalupe Parish Church, Semirara, Caluya, Antique.',
      'The Eucharistic Celebration and Confirmation Rites were presided over by His Excellency, Most Rev. Bishop Marvyn A. Maceda, D.D., Bishop of the Diocese of San Jose de Antique.',
      'Through this sacred sacrament, our confirmands were strengthened by the gifts of the Holy Spirit and called to live out their faith as true disciples of Christ.',
      'May the Holy Spirit continue to guide, strengthen, and inspire our confirmands as they grow in faith, wisdom, and love.',
      '“Receive the gift of the Holy Spirit.” Acts 2:38'
    ],
    hashtag: '#VivereVerbumIntegritate',
    fbLink: 'https://www.facebook.com/share/p/19z9TSnF2s/',
    photos: toPhotos('DWSSII Confirmation Rites 2026 | A Moment of Faith and Grace', [
      // New photos first
      confirmation11, confirmation12, confirmation13, confirmation14, confirmation15, confirmation16, confirmation17,
      confirmation1, confirmation2, confirmation3, confirmation4, confirmation5, confirmation6, confirmation7, confirmation8, confirmation9, confirmation10
    ])
  },
  {
    id: 4,
    date: 'October 2026',
    location: '',
    category: 'Eucharistic Celebration',
    title: 'Foundation Day | Eucharistic Celebration 🙏🏻✨',
    paragraphs: [
      'In grateful celebration of 23 years of God’s grace, guidance, and blessings, the Divine Word School of Semirara Island, Inc. gathered as one community for a meaningful Eucharistic Celebration.',
      'As we commemorate another year of our school’s journey, may we continue to live the Word with integrity, rooted in faith, excellence, and service. May God continue to bless our school, our teachers, students, staff, parents, and the entire DWSSII community.',
      'Happy 23rd Founding Anniversary, DWSSII!',
      'Living the Word with Integrity. 🙏🏻✨'
    ],
    hashtag: '#VivereVerbumIntegritate',
    fbLink: 'https://www.facebook.com/share/p/1d7F6dJcry/',
    photos: toPhotos('Foundation Day | Eucharistic Celebration 🙏🏻✨', [
      // New photos first
      foundation7, foundation8, foundation9, foundation10, foundation11, foundation12, foundation13,
      foundation14, foundation15, foundation16, foundation17, foundation18, foundation19, foundation20,
      foundation1, foundation2, foundation3, foundation4, foundation5, foundation6
    ])
  },
  {
    id: 5,
    date: 'September 8, 2026',
    location: '',
    category: 'Eucharistic Celebration',
    title: 'United in Faith: Celebrating Mary’s Nativity and 151 Years of SVD',
    paragraphs: [
      'DWSSII community came together in a Eucharistic celebration commemorating the Feast of the Nativity of the Blessed Virgin Mary and the 151st Founding Anniversary of the Society of the Divine Word (SVD).',
      'The celebration highlighted the community’s shared faith and gratitude for the continued presence and mission of the Divine Word in the lives of its members. It also served as an opportunity to reflect on the SVD’s 151 years of service and commitment to proclaiming the Good News and bringing people together in faith and love.',
      'As the community continues to journey together, the celebration renewed its call to live the Gospel with faith, compassion, and integrity.'
    ],
    hashtag: '#VivereVerbumIntegritate',
    fbLink: 'https://www.facebook.com/share/p/1EF1BG7X8m/',
    photos: toPhotos('United in Faith: Celebrating Mary’s Nativity and 151 Years of SVD', [
      // Newest photos first
      svd28, svd21, svd22, svd23, svd24, svd25, svd26, svd27,
      svd11, svd12, svd13, svd14, svd15, svd16, svd17, svd18, svd19, svd20,
      svd1, svd2, svd3, svd4, svd5, svd6, svd7, svd8, svd9, svd10
    ])
  },
  {
    id: 6,
    date: 'August 3, 2026',
    location: '',
    category: 'Eucharistic Celebration',
    title: 'DWSSII Celebrates Faith, Culture, and Service',
    paragraphs: [
      'The Divine Word School of Semirara Island, Inc. community gathered for a meaningful celebration that brought together faith, culture, and a shared commitment to service.',
      'The program began with the Mass of the Holy Spirit, where students, parents, faculty, and staff sought God\'s guidance and blessings for the School Year 2026–2027. This was followed by the launching of the Buwan ng Wikang Pambansa, marking the start of activities that honor the richness of the Filipino language and culture.',
      'The celebration also featured the Induction of Officers of the different school clubs and organizations, together with their moderators and the PTACB.',
      'May this celebration inspire us all to live out our faith, cherish our culture, and serve with purpose throughout the school year.'
    ],
    hashtag: '#VivereVerbumIntegritate',
    fbLink: 'https://www.facebook.com/share/p/19TChVEo71/',
    photos: toPhotos('DWSSII Celebrates Faith, Culture, and Service', [
      // New photos first
      faith5, faith6, faith7, faith8, faith9, faith10, faith11, faith12,
      faith1, faith2, faith3, faith4
    ])
  }
];

function PhotoMosaic({ photos, onOpen }) {
  const preview = photos.slice(0, 3);
  const extra = photos.length - preview.length;

  return (
    <div className={`lit-mosaic lit-mosaic-${preview.length}`}>
      {preview.map((photo, i) => (
        <button
          key={i}
          type="button"
          className="lit-mosaic-item"
          onClick={() => onOpen(i)}
          aria-label={`View photo ${i + 1} of ${photos.length}`}
        >
          <img src={photo.src} alt={photo.caption} loading="lazy" decoding="async" />
          {i === preview.length - 1 && extra > 0 && (
            <span className="lit-mosaic-more">+{extra}</span>
          )}
          <span className="lit-mosaic-hint" aria-hidden="true">View</span>
        </button>
      ))}
    </div>
  );
}

function Lightbox({ photos, index, onClose, onNext, onPrev }) {
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNext();
      if (e.key === 'ArrowLeft') onPrev();
    };
    document.addEventListener('keydown', onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [onClose, onNext, onPrev]);

  const photo = photos[index];

  return (
    <motion.div
      className="lit-lightbox"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Photo gallery"
    >
      <button className="lit-lb-close" onClick={onClose} aria-label="Close gallery">&times;</button>

      <button className="lit-lb-nav lit-lb-prev" onClick={(e) => { e.stopPropagation(); onPrev(); }} aria-label="Previous photo">&#10094;</button>

      <motion.figure
        className="lit-lb-figure"
        key={index}
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3 }}
        onClick={(e) => e.stopPropagation()}
      >
        <img src={photo.src} alt={photo.caption} className="lit-lb-image" />
        <figcaption className="lit-lb-caption">
          <span className="lit-lb-counter">{index + 1} / {photos.length}</span>
          {photo.caption}
        </figcaption>
      </motion.figure>

      <button className="lit-lb-nav lit-lb-next" onClick={(e) => { e.stopPropagation(); onNext(); }} aria-label="Next photo">&#10095;</button>

      <div className="lit-lb-thumbs" onClick={(e) => e.stopPropagation()}>
        {photos.map((p, i) => (
          <button
            key={i}
            className={`lit-lb-thumb ${i === index ? 'active' : ''}`}
            onClick={() => onNext(i)}
            aria-label={`Go to photo ${i + 1}`}
          >
            <img src={p.src} alt="" />
          </button>
        ))}
      </div>
    </motion.div>
  );
}

export default function LiturgicalActivities() {
  const [lightbox, setLightbox] = useState({ open: false, post: 0, index: 0 });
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

  const openLightbox = (post, index) => setLightbox({ open: true, post, index });
  const closeLightbox = () => setLightbox((s) => ({ ...s, open: false }));

  const currentPhotos = activities[lightbox.post]?.photos || [];

  const nextPhoto = useCallback((direct) => {
    setLightbox((s) => {
      const total = activities[s.post].photos.length;
      const idx = typeof direct === 'number' ? direct : (s.index + 1) % total;
      return { ...s, index: idx };
    });
  }, []);

  const prevPhoto = useCallback(() => {
    setLightbox((s) => {
      const total = activities[s.post].photos.length;
      return { ...s, index: (s.index - 1 + total) % total };
    });
  }, []);

  return (
    <main className="subpage">
      {/* Hero Subpage */}
      <section ref={heroRef} className="hero-subpage">
        <div className="container">
          <motion.div initial="hidden" animate="visible" variants={fadeInUp}>
            <h1>Liturgical Activities</h1>
            <p className="tagline">Living our faith through prayer, worship, and service as one DWSSII community</p>
          </motion.div>
        </div>
      </section>

      {/* ===== NEWS / ARTICLE FEED WITH MULTI-PHOTO GALLERIES ===== */}
      <section className="seminars-section" style={{ padding: '80px 0' }}>
        <div className="container">
          {activities.map((post, pIndex) => {
            const isEven = pIndex % 2 === 0;
            return (
              <motion.article
                key={post.id}
                className={`news-item lit-article ${isEven ? '' : 'reverse'}`}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-100px' }}
                variants={isEven ? fadeInLeft : fadeInRight}
              >
                <div className="lit-gallery-col">
                  <PhotoMosaic photos={post.photos} onOpen={(i) => openLightbox(pIndex, i)} />
                  <p className="lit-gallery-note">
                    {post.photos.length} photos — click any photo to view the gallery
                  </p>
                </div>

                <div className="news-content">
                  <div className="lit-meta">
                    <span className="lit-category">{post.category}</span>
                    <span className="lit-dot" aria-hidden="true">•</span>
                    <span className="lit-date">{post.date}</span>
                  </div>

                  <h3 className="news-title lit-title">{post.title}</h3>
                  {post.location && <span className="news-location">{post.location}</span>}

                  {post.paragraphs.map((p, i) => (
                    <p key={i} className="news-description lit-paragraph">{p}</p>
                  ))}

                  <span className="lit-hashtag">{post.hashtag}</span>

                  {post.fbLink && (
                    <a href={post.fbLink} target="_blank" rel="noopener noreferrer" className="lit-fb-link">
                      <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18" style={{ marginRight: '8px' }}>
                        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                      </svg>
                      View Full Post on Facebook
                    </a>
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>
      </section>

      {/* ===== ACTIVITY CARDS ===== */}
      <section className="goals-section">
        <div className="container">
          <div className="history-section" style={{ marginBottom: '48px', borderTop: '2px solid var(--primary-green)' }}>
            <h2 style={{ marginBottom: '24px' }}>Our Liturgical Life</h2>
            <p>
              Divine Word School of Semirara Island Inc. nurtures the faith of its community through prayer, worship, and service.
            </p>
          </div>

          <div className="values-grid">
            <div className="value-card">
              <div className="value-letter">EC</div>
              <h3>Eucharistic Celebrations</h3>
              <p>Masses that gather the school community in thanksgiving, prayer, and worship.</p>
            </div>

            <div className="value-card">
              <div className="value-letter">SA</div>
              <h3>Sacraments</h3>
              <p>Moments of grace, such as Confirmation, that strengthen our learners in faith.</p>
            </div>

            <div className="value-card">
              <div className="value-letter">MD</div>
              <h3>Marian Devotion</h3>
              <p>The Living Rosary and other devotions that draw us closer to Christ through Mary.</p>
            </div>

            <div className="value-card">
              <div className="value-letter">MS</div>
              <h3>Mass Sponsorship</h3>
              <p>Students, faculty, and staff sharing their time and service in the parish.</p>
            </div>
          </div>
        </div>
      </section>

      {/* LIGHTBOX */}
      <AnimatePresence>
        {lightbox.open && (
          <Lightbox
            photos={currentPhotos}
            index={lightbox.index}
            onClose={closeLightbox}
            onNext={nextPhoto}
            onPrev={prevPhoto}
          />
        )}
      </AnimatePresence>
    </main>
  );
}