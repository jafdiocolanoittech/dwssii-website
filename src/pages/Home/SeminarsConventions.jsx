import { useState, useEffect, useCallback, useRef, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

/* ===============================================================
   PHOTO LOADER
   Your Institutional page imports from '../../assets/...', so this
   file lives two folders below src. The glob path below matches that.
   If photos still don't show, open the browser Console (F12): it
   prints exactly which folder/file could not be found.
   Matching ignores UPPER/lower case and the file extension, so
   "1.jpg" also finds "1.JPG" or "1.jfif".
================================================================ */
const photoModules = import.meta.glob('../../assets/SEMINARS/**/*.{jpg,jpeg,jfif,png,webp,JPG,JPEG,JFIF,PNG,WEBP}', {
  eager: true,
  import: 'default'
});

const photoIndex = {};
Object.entries(photoModules).forEach(([path, url]) => {
  const rel = path.split('/assets/SEMINARS/')[1]; // "aashpi/3.JPG"
  if (!rel) return;
  photoIndex[rel.replace(/\.[^./]+$/, '').toLowerCase()] = url; // "aashpi/3"
});

if (import.meta.env?.DEV && Object.keys(photoIndex).length === 0) {
  console.error(
    '[Seminars] No images found. The glob path at the top of this file must ' +
    'point to src/assets/SEMINARS relative to THIS file.'
  );
}

// files = the order you want (first = cover photo)
const buildPhotos = (folder, files, label) =>
  files
    .map((file, i) => {
      const key = `${folder}/${file}`.replace(/\.[^./]+$/, '').toLowerCase();
      const src = photoIndex[key];
      if (!src && import.meta.env?.DEV) {
        console.warn(`[Seminars] Missing photo: SEMINARS/${folder}/${file}`);
      }
      return src ? { src, caption: `${label} (${i + 1} of ${files.length})` } : null;
    })
    .filter(Boolean);

/* ===============================================================
   ANIMATIONS
================================================================ */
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

/* ===============================================================
   SEMINAR DATA
   `sortDate` (start date) drives the order: latest on top, oldest at
   the bottom. The order of items in this array doesn't matter.
================================================================ */
const TAGS_4 = '#TatakDivinian #TatakSVD #TatakSMPC #TatakSemirara';
const TAGS_3 = '#TatakDivinian #TatakSVD #TatakSMPC';
const VVI = '#VivereVerbumIntegritate';

const seminarData = [
  {
    id: 'aecon2026',
    sortDate: '2026-10-22',
    date: 'October 22–23, 2026',
    location: 'Marquis Events Place, BGC, Taguig',
    category: 'Educators’ Congress',
    title: 'DWSSII at AECON 2026: Learning Today, Shaping the Future of Education',
    paragraphs: [
      'The recently concluded Annual Educators’ Congress (AECON) 2026, organized by REX Education on October 22–23 at Marquis Events Place, Bonifacio Global City, was a meaningful opportunity for DWSSII administrators to learn, connect, and envision the future of education together.',
      'Anchored on the theme “Navigating Our Education Futures Together,” the two-day congress offered valuable insights into the evolving educational landscape and the challenges and opportunities that come with it.',
      'AECON 2026 reminded us of the importance of embracing innovation, strengthening collaboration, remaining responsive to change, and keeping learners at the heart of every educational decision.',
      'Our heartfelt gratitude to the REX Education family, especially Ma’am Amera Lyn Cañares and Sir Roger Ledesma of REX Education Visayas, for making this enriching experience possible.',
      'Together, let us keep learning, innovating, and moving forward for the future of education!',
      'Photo credits: REX Education Official Facebook Page'
    ],
    hashtag: VVI,
    fbLink: 'https://www.facebook.com/share/p/19YCRSrjUZ/',
    folder: 'aecon2026',
    files: [
  '1.jfif', '2.jfif', '3.jfif', '4.jfif', '5.jfif',
  '6.jfif', '7.jfif', '8.jfif', '9.jfif', '10.jfif',
  '27e145e2-5cc8-49c4-811c-337defba63fc.jpeg',
  '89be718b-ce41-4a54-a26d-4b7c9fd63fab.jpeg',
  '88180f37-8ab4-4f8a-a556-73931d089bef.jpeg'
    ],
  },

   {
    id: 'sugbu2026',
    sortDate: '2026-09-22',
    date: 'September 22–25, 2026',
    location: 'Waterfront Hotel, Cebu City',
    category: 'National Convention',
    title: 'DWSSII Delegation Embarks on Journey to CEAP National Convention SUGBU 2026',
    paragraphs: [
      'The DWSSII delegation is on its way to Cebu! The CEAP National Convention SUGBU 2026 gathers Catholic educators from across the country on September 22–25, 2026 at the Waterfront Hotel Cebu.',
      'Representing DWSSII are Rev. Fr. Rico Glenn C. Deuna, SVD, School Director; Fr. Jerome A. Ormita, SVD, Spiritual Enrichment and Development Officer; Mrs. Grace A. Arguelles, Principal; Mrs. Joy P. Sanico, Assistant Principal for Senior High School; Mr. Ronald C. Ledda, HRD Officer; and Mrs. Czarina Z. Choco, Community Extension Services Officer.',
      'Carrying the theme “Newness in Catholic Education: Charting a Constellation of Hope,” the convention offers an opportunity to discover fresh perspectives, exchange meaningful practices, and deepen the shared mission of Catholic education.',
      'The journey begins, and a new constellation of hope awaits!'
    ],
    hashtag: VVI,
    fbLink: 'https://www.facebook.com/share/p/18v82WYV3t/',
    folder: 'nationalconventionsugbu',
    files: [
      '4.jfif', '1.jfif', '2.jfif', '3.jfif',
      'a033095c-a4ab-4cac-93dc-47c40c818aa7.jpeg',
      'a211976d-e090-4278-9e83-ce10017d76ef.jpeg',
      'ccdb1f47-4e48-447e-a1cf-b7e7924db95e.jpeg',
      'f5da317c-92bf-44ef-acf7-c5d1afc4c74a.jpeg',
      'f59f2ae2-ea28-4b5f-8a71-b46713eec6ce.jpeg',
      'fc09b272-a0c7-4fc0-865e-0623c7e6b6a9.jpeg',
      '4ba92863-fa26-43d0-953e-28853be8b54b.jpeg',
      '1230cb75-335f-4495-9591-0ed0ced5efaa.jpeg'
    ]
  },
  {
    id: 'adminfuture',
    sortDate: '2026-09-16',
    date: 'September 16–17, 2026',
    location: 'Bayview Park Hotel, Manila',
    category: 'Annual Convention',
    title: 'DWSSII Administrators Step Into the Future of School Leadership',
    paragraphs: [
      'Our administrators, headed by Rev. Fr. Rico Glenn C. Deuna, SVD, together with Mrs. Doreen E. Morgado (Research Planning and Development Officer), Mrs. Sarah Jane R. Canabo (Student Support Services Officer), and Mrs. Marilyn A. Lim (Admissions, Guidance and Testing Center Officer), joined school leaders from across the country at the Principals Circle of the Philippines Annual Convention 2026.',
      'With the theme “Leading Future-Ready Schools: Building Safe, Caring, and Resilient Learning Communities,” the convention explored innovative approaches to school management, assessment, leadership, and student well-being.',
      'Learning today. Leading tomorrow. Building a future-ready DWSSII.'
    ],
    hashtag: VVI,
    fbLink: 'https://www.facebook.com/share/p/1D1hvmAZV4/',
    folder: 'adminfuture',
    files: ['6.jfif', '1.jfif', '2.jfif', '3.jfif', '4.jfif', '5.jfif']
  },
  {
    // ⚠️ The post had no exact dates. Edit `sortDate` and `date` to move it.
    id: 'youthsummit',
    sortDate: '2026-09-01',
    date: '2026',
    location: 'Christ the King Seminary, Quezon City',
    category: 'Youth & Mission',
    title: 'Seven Youth, One Mission: DWSSII at the Word Youth Summit 2026',
    paragraphs: [
      'With grateful hearts, DWSSII sends seven (7) youth delegates to the Word Youth Summit 2026 at Christ the King Seminary, Quezon City, in celebration of the 150th Jubilee of the Society of the Divine Word.',
      'Rooted in Arnoldus Mission Spirituality, the summit gathers young people, schools, and mission partners for formation, prayer, fellowship, and celebration, highlighted by meaningful WORDshops and the SVD @150 Concert.',
      'May this grace-filled experience deepen our delegates’ faith, strengthen their missionary spirit, and inspire them to joyfully share God’s Word in their communities and beyond.'
    ],
    hashtag: TAGS_4,
    fbLink: 'https://www.facebook.com/share/p/1GEv3u6QrD/',
    folder: 'youthsummit',
    files: ['6.jpg', '1.jpg', '2.jpg', '3.jpg', '4.jpg', '5.jpg']
  },

  {
    id: 'dwea2026',
    sortDate: '2026-07-20',
    date: 'July 20–22, 2026',
    location: 'Holy Name University, Tagbilaran City, Bohol',
    category: 'National Assembly',
    title: 'DWEA 11th National Assembly: Beyond WE',
    paragraphs: [
      'With grateful hearts and renewed hope, we joyfully gather for the 11th National Assembly of the Divine Word Educational Association (DWEA) on July 20–22, 2026, at Holy Name University, Tagbilaran City, Bohol.',
      'Inspired by the missionary zeal of St. Arnold Janssen and the enduring charism of the Society of the Divine Word (SVD), this year’s theme, “Beyond WE: Advancing the Divine Word Mission through Transformative Education in Service, Leadership, and Formation,” invites us to deepen our communion and strengthen our shared commitment to the Divine Word mission.',
      'Together, we continue to form minds, touch hearts, and transform lives through Catholic education rooted in faith, excellence, service, and compassion.',
      'We warmly invite all members of the Divine Word educational community to join us in this meaningful gathering. May these days renew our shared mission, strengthen the bonds of our Divine Word family, and inspire us to become ever more faithful witnesses of Christ in our schools, our communities, and beyond.',
      'Together, let us Share the Word, Live the Word, and Proclaim the Word, bringing Christ’s light, hope, and love to every learner and every heart.',
      'See you in Tagbilaran City, Bohol!'
    ],
    hashtag: '#DWEA #SVDMission #EducationWithAMission #BeyondWE #WitnessToTheWord',
    fbLink: 'https://www.facebook.com/share/p/1Cy2UD2fjt/?mibextid=wwXIfr',
    folder: 'dwea',
    files: [
  '4641df22-930f-49bd-b57b-77e38a3d0385.jpeg',
  '46584f98-6d64-489b-ae78-49da6501cadc.jpeg',
  '35f93fee-90d7-4233-ba54-cdd9b064fe65.jpeg',
  '24345255-c2b2-44bf-8185-653d11226b88.jpeg',
  'a9459299-0e13-4e1f-bdb2-9e3e850b9ae5.jpeg',
  'b1ec3b18-0060-4417-9bbe-4333a9e24875.jpeg',
  'fe6ea99d-3a52-4e2d-b0de-d6f01977a2eb.jpeg',
  '9ed3e25e-30a1-4cb4-ad0f-beb435de348c.jpeg',
  '46016c74-7439-4dd8-a8a9-b5d4e44d445c.jpeg',
  '74745d8c-4731-4347-8bf7-d5137c096868.jpeg',
  '2a2ecb60-05b7-417f-9730-e051fcbe1785.jpeg',
  '738368273_958213853932503_7383762576256670711_n.jpg'
  
]
  },

  {
    id: 'researchwebinar',
    sortDate: '2026-08-19',
    date: 'August 19–20, 2026',
    location: 'Via Zoom',
    category: 'Webinar',
    title: 'DWSSII Strengthens Research Practices Through Professional Webinar',
    paragraphs: [
      'Administrators and Practical Research teachers of DWSSII participated in the Webinar on Trends and Best Practices in Research Teaching and Thesis Advising, held on August 19–20, 2026 via Zoom.',
      'Representing DWSSII were Ma’am Doreen Morgado, Research Planning and Development Officer; Ms. Ana Marie Felipe-Villanueva; and Mr. Johnie L. Taday.',
      'The two-day webinar focused on innovative research pedagogy, smart technologies, Generative AI, research ethics, and effective research advising.',
      'Photo credit: ASTR Inc.'
    ],
    hashtag: VVI,
    fbLink: 'https://www.facebook.com/share/p/1Jt8JPBCpD/',
    folder: 'researchwebinar',
    files: ['5.jfif', '1.jfif', '2.jfif', '3.jfif', '4.jfif']
  },
  {
    id: 'cocopearex',
    sortDate: '2026-04-14',
    date: 'April 14–15, 2026',
    location: 'Colegio del Sagrado Corazon de Jesus, Iloilo City',
    category: 'Curriculum Training',
    title: 'DWSSII Educators Attend 2026 COCOPEA–REX Curriculum Cascade',
    paragraphs: [
      'Educators from DWSSII participated in the 2026 COCOPEA-REX Curriculum Cascade Regional Runs held on April 14–15, 2026 at Colegio del Sagrado Corazon de Jesus in Iloilo City.',
      'The two-day activity gathered educators from various schools to strengthen their understanding of curriculum implementation and innovative teaching strategies.'
    ],
    hashtag: TAGS_4,
    fbLink: 'https://www.facebook.com/share/p/1EG7psL1NT/',
    folder: 'cocopearex',
    files: ['1.jpg', '2.jpg', '3.jpg', '4.jpg', '5.jpg', '6.jpg', '7.jpg', '8.jpg']
  },
  {
    id: 'ceapresearch',
    sortDate: '2026-03-03',
    date: 'March 3–5, 2026',
    location: 'Sacred Heart School–Ateneo de Cebu',
    category: 'Research & Partnership',
    title: 'DWSSII Faculty Attend CEAP Research and Partnership Capacity Building in Cebu',
    paragraphs: [
      'Mrs. Joy P. Sanico, Subject Area Coordinator in Science, and Mrs. Lelet G. Barrientos, Assistant Research Planning and Development Officer, represented DWSSII at the CEAP Capacity Building through Institutional Partnerships and Joint Research Presentation & Publication, held from March 3 to 5, 2026.',
      'The three-day program aimed to strengthen collaboration among CEAP member schools and enhance research skills for joint presentation and publication.',
      'Their participation underscores DWSSII’s commitment to professional growth, academic excellence, and fostering a strong research culture within the school.'
    ],
    hashtag: TAGS_4,
    fbLink: 'https://www.facebook.com/share/p/1CUfbHnwkT/',
    folder: 'ceapresearch',
    files: ['1.jpg', '2.jpg', '3.jpg', '4.jpg', '5.jpg']
  },
  {
    id: 'bededconnect',
    sortDate: '2026-02-26',
    date: 'February 26–27, 2026',
    location: 'Seda Vertis North, Quezon City',
    category: 'Leadership Conference',
    title: 'DWSSII Leaders Take the Stage at BED EdConnect 2026',
    paragraphs: [
      'BED Principal Mrs. Grace A. Arguelles and JHS Head Class Formator Mrs. Jessa F. Bartolo proudly represented DWSSII at BED EdConnect 2026 – A Strategic Dialogue for Basic Education Leaders, sponsored by C&E Adaptive Learning Solutions.',
      'The conference brought together education leaders, innovators, and practitioners for meaningful discussions on leadership, teaching, governance, and the responsible integration of technology in Basic Education.',
      'Participants gained practical insights, grounded strategies, and forward-looking perspectives to help schools address today’s challenges while preparing learners for tomorrow.',
      'Empowered leaders build empowered schools.'
    ],
    hashtag: TAGS_4,
    fbLink: 'https://www.facebook.com/share/p/1Jf8qYL1qj/',
    folder: 'bededconnect',
    files: ['4.jpg', '1.jpg', '2.jpg', '3.jpg']
  },
  {
    id: 'philed',
    sortDate: '2025-12-02',
    date: 'December 2–4, 2025',
    location: 'SMX Convention Center, Pasay City',
    category: 'National Conference',
    title: 'Advancing Education: DWSSII Administrators Take Part in 2025 PhilEd Conference',
    paragraphs: [
      'DWSSII administrators attended the 2025 PhilEd Conference held last December 2–4, 2025 at the SMX Convention Center, Pasay City.',
      'With the theme “Changing the Narratives of Philippine Education by Making Reforms Work,” the national gathering brought together educators, school leaders, and policymakers to explore new strategies that support meaningful and sustainable reforms in the education sector.',
      'DWSSII delegates participated in discussions and workshops highlighting innovative practices, system strengthening, and learner-focused reforms, insights they aim to bring back and apply in the institution’s continuing efforts to uplift the quality of education for all Semiraranhon learners.'
    ],
    hashtag: TAGS_3,
    fbLink: 'https://www.facebook.com/share/p/1FpqX8xpMk/',
    folder: 'philedconference',
    files: ['1.jpg', '2.jpg', '3.jpg', '4.jpg', '5.jpg']
  },
  {
    id: 'payroll',
    sortDate: '2025-11-10',
    date: 'November 10–11, 2025',
    location: 'Businessmaker Academy, Ortigas, Pasig City',
    category: 'Staff Training',
    title: 'DWSSII Staff Attends Payroll & Benefits Training',
    paragraphs: [
      'DWSSII personnel joined a two-day Mandatory Payroll and Benefits Administration Training at Businessmaker Academy, Tektite Tower, Ortigas, led by Jonafel B. Gatdula (Payroll In-Charge) and Loida C. Zapatero (Compensation & Benefits In-Charge).',
      'The workshop enhanced staff skills in computing payroll, processing government-mandated benefits, and managing employee inquiries, reflecting DWSSII’s commitment to professional development and efficient HR management.'
    ],
    hashtag: TAGS_3,
    fbLink: 'https://www.facebook.com/share/p/1JVL1YkBkZ/',
    folder: 'payrol&benefitstraining',
    files: ['1.jpg', '2.jpg', '3.jpg', '4.jpg', '5.jpg']
  },
  {
    id: 'aashpi',
    sortDate: '2025-11-05',
    date: 'November 5–7, 2025',
    location: 'Summit Galleria Hotel, Cebu City',
    category: 'National Convention',
    title: 'Empowering HR Excellence: DWSSII at the 26th AASHPI National Convention',
    paragraphs: [
      'Mr. Ronald Ledda, DWSSII HRD Officer, represented the institution in the 26th National Convention of the Asian Association of School HRMD Practitioners, Inc. (AASHPI) held from November 5 to 7, 2025.',
      'Through the support of Semirara Mining and Power Corporation (SMPC), DWSSII became an Institutional Member of AASHPI, strengthening its commitment to continuous learning, innovation, and excellence in human resource management and development.'
    ],
    hashtag: TAGS_3,
    fbLink: 'https://www.facebook.com/share/p/1AUJqsRCGx/',
    folder: 'aashpi',
    files: ['3.jpg', '4.jpg', '1.jpg', '2.jpg']
  },
  {
    id: 'businessmaker',
    sortDate: '2025-11-05',
    date: 'November 5, 2025',
    location: 'Ortigas Center, Pasig City',
    category: 'Leadership Training',
    title: 'DWSSII Office Heads Strengthen Leadership Skills Through Business Maker Academy Training',
    paragraphs: [
      'Mr. Joseph Sulabo, Head of the General Services Office, and Mr. Rhammel Laudemer Quijano, Facilities and Maintenance Officer, represented DWSSII in the Leadership for Supervisors training course conducted by the Business Maker Academy.',
      'The one-day program equipped participants with practical tools and strategies to enhance supervisory performance, communication, and team management, with workshops focused on leading with accountability and fostering a productive work environment.',
      'Through continuous professional development initiatives such as this, DWSSII reaffirms its commitment to building capable, service-driven leaders who contribute to the school’s mission of excellence and community stewardship.'
    ],
    hashtag: TAGS_3,
    fbLink: 'https://www.facebook.com/share/p/14vCno14LiT/',
    folder: 'businnesmaker',
    files: ['5.jpg', '1.jpg', '2.jpg', '3.jpg', '4.jpg']
  },
  {
    id: 'svdph',
    sortDate: '2025-11-03',
    date: 'November 3–4, 2025',
    location: 'University of San Carlos, Cebu',
    category: 'Seminar-Workshop',
    title: 'DWSSII Gears Up for Stronger HR Development Through SVDPH Seminar-Workshop',
    paragraphs: [
      'Mr. Ronald C. Ledda represented DWSSII as an officer and working committee member in a pivotal meeting in preparation for the 2nd Human Resource Management Seminar-Workshop.',
      'DWSSII’s participation reflects its commitment to professional growth and the continuous strengthening of human resource management within the school’s staff and operations.'
    ],
    hashtag: TAGS_3,
    fbLink: 'https://www.facebook.com/share/p/1CeyuAfLQ2/',
    folder: 'svdphseminar',
    files: ['1.jpg', '2.jpg', '3.jpg', '4.jpg', '5.jpg']
  },
  {
    id: 'profoffice',
    sortDate: '2025-10-28',
    date: 'October 28, 2025',
    location: 'Business Maker Academy, Ortigas Center, Pasig City',
    category: 'Staff Seminar',
    title: 'DWSSII Staff Enhance Administrative Skills at Professional Office Seminar',
    paragraphs: [
      'Staff from DWSSII attended the seminar “Fundamentals of Professional Office Administration.”',
      'Representatives included Maeca Joyce Sisican (Finance Office), Joan Frances Anobong (Director’s Office), Babylyn Tabujara (School Registrar), and Jayoan Ysug (Research, Planning, and Development Office).',
      'The seminar focused on enhancing administrative skills, improving office efficiency, and promoting professional workplace practices, supporting DWSSII’s commitment to staff development and operational excellence.'
    ],
    hashtag: TAGS_3,
    fbLink: 'https://www.facebook.com/share/p/1Dvr1kRcRF/',
    folder: 'profofficeseminar',
    files: ['3.jpg', '1.jpg', '2.jpg']
  },
  {
    id: 'peac',
    sortDate: '2025-10-23',
    date: 'October 23–24, 2025',
    location: 'St. Paul College Pasig, Pasig City',
    category: 'Curriculum Training',
    title: 'DWSSII Leaders Join PEAC Training on Strengthened SHS Curriculum',
    paragraphs: [
      'DWSSII joined the PEAC Training for Administrators on the Strengthened Senior High School Curriculum.',
      'Representing the school were Mrs. Grace A. Arguelles, School Principal; Mrs. Joy P. Sanico, SAC Science; and Mr. Alexander Balao, SHS Head Class Formator.',
      'Through this training, DWSSII continues to strengthen its commitment to providing quality education by equipping its administrators with the knowledge and tools to effectively implement the enhanced SHS curriculum.'
    ],
    hashtag: TAGS_3,
    fbLink: 'https://www.facebook.com/share/p/1CkoqNgXC5/',
    folder: 'peactraining',
    files: ['1.jpg', '2.jpg', '3.jpg', '4.jpg']
  },
  {
    id: 'journalism',
    sortDate: '2025-10-17',
    date: 'October 17, 2025',
    location: 'Caluya, Antique',
    category: 'Seminar-Workshop',
    title: 'DWSSII Joins Caluya’s First Photojournalism Seminar-Workshop',
    paragraphs: [
      'Personnel from the Divine Courier and Communications Office, together with selected DWSSII students, participated in the first-ever Photojournalism Seminar-Workshop organized by the Local Government Unit of Caluya through the Caluya Municipal Tourism Office (CMTO).',
      'The one-day event gave participants the opportunity to learn the art of telling stories through powerful images, blending theory, ethics, and hands-on experience guided by professional photojournalists.',
      'Truly an inspiring day for our young and aspiring storytellers!'
    ],
    hashtag: TAGS_3,
    fbLink: 'https://www.facebook.com/share/p/1PjSCRy2Lm/',
    folder: 'journalismseminar',
    files: ['1.jpg', '2.jpg', '3.jpg', '4.jpg', '5.jpg']
  },
  {
    id: 'sports',
    sortDate: '2025-10-10',
    date: 'October 10–12, 2025',
    location: 'NOMO Mall, Bacoor, Cavite',
    category: 'Sports & Coaching',
    title: 'DWSSII Smashes Forward in Sports Excellence Through Coaching Course',
    paragraphs: [
      'DWSSII was represented by Coach Daryll Bartolo at the Basic Intensive Coaching Course by the Philippine Table Tennis Federation Inc.',
      'The three-day training focused on enhancing coaching skills, athlete development, and performance strategies.',
      'Coach Bartolo’s participation reflects DWSSII’s commitment to advancing sports excellence and holistic formation among its student-athletes.'
    ],
    hashtag: TAGS_3,
    fbLink: 'https://www.facebook.com/share/p/1E894SwWLo/',
    folder: 'sports',
    files: ['1.jpg', '2.jpg', '3.jpg', '4.jpg', '5.jpg', '6.jpg']
  },
  {
    id: 'younglearners',
    sortDate: '2025-10-10',
    date: 'October 10–12, 2025',
    location: 'Philippine Normal University, Manila',
    category: 'National Conference',
    title: 'Sowing Seeds of Peace for Semirara’s Young Learners',
    paragraphs: [
      'DWSSII proudly participated in the National Conference on Peace Education with the theme “Planting Seeds of Peace in Early Childhood Education,” held at the HRD Auditorium, Philippine Normal University.',
      'Representing the school were Ms. Junie Rose Alisla, PCDC Coordinator, and Ms. Archie May Salimbagat, Preschool Teacher. They joined preschool site visits and panel discussions that highlighted ways to nurture peace, empathy, and understanding among young learners.',
      'Their participation reflects DWSSII’s commitment to cultivating a culture of peace and compassion among the children of Semirara Island, our future peacemakers.'
    ],
    hashtag: TAGS_3,
    fbLink: 'https://www.facebook.com/share/p/1AWn1HmJHz/',
    folder: 'younglearners',
    files: ['5.jpg', '1.jpg', '2.jpg', '3.jpg', '4.jpg']
  },
  {
    id: 'ceap2025',
    sortDate: '2025-09-30',
    date: 'September 30 – October 3, 2025',
    location: 'SMX Convention Center, Manila',
    category: 'National Convention',
    title: 'Embracing Faith, Hope, and Learning: DWSSII at CEAP National Convention 2025',
    paragraphs: [
      'Administrators, teachers, parent, and student representatives from DWSSII joined the CEAP National Convention 2025.',
      'The event brought together Catholic educators and learners from across the country to celebrate the gift of Catholic education in a hopeful nation, fostering unity, renewal, and shared commitment to faith-based learning.'
    ],
    hashtag: `${TAGS_3} #CEAP2025`,
    fbLink: 'https://www.facebook.com/share/p/19rhW8dANC/',
    folder: 'ceap',
    files: ['1.jpg', '2.jpg', '3.jpg', '4.jpg', '5.jpg']
  }
];

// Latest on top, oldest at the bottom; photos resolved once.
const seminars = [...seminarData]
  .sort((a, b) => b.sortDate.localeCompare(a.sortDate))
  .map((s) => ({ ...s, photos: buildPhotos(s.folder, s.files, s.title) }));

/* ===============================================================
   COMPONENTS (same look as the Institutional Activities page)
================================================================ */
function PhotoMosaic({ photos, onOpen }) {
  const preview = photos.slice(0, 3);
  const extra = photos.length - preview.length;

  if (preview.length === 0) {
    return <div className="lit-mosaic lit-mosaic-1" style={{ background: '#e9edf2', minHeight: 260 }} />;
  }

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
  if (!photo) return null;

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

/* ===============================================================
   PAGE
================================================================ */
export default function SeminarsConventions() {
  const [lightbox, setLightbox] = useState({ open: false, post: 0, index: 0 });
  const heroRef = useRef(null);

  // Scroll-linked hero shrink (CSS variable only, no re-renders)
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
  const closeLightbox = useCallback(() => setLightbox((s) => ({ ...s, open: false })), []);

  const currentPhotos = useMemo(() => seminars[lightbox.post]?.photos || [], [lightbox.post]);

  const nextPhoto = useCallback((direct) => {
    setLightbox((s) => {
      const total = seminars[s.post].photos.length;
      const idx = typeof direct === 'number' ? direct : (s.index + 1) % total;
      return { ...s, index: idx };
    });
  }, []);

  const prevPhoto = useCallback(() => {
    setLightbox((s) => {
      const total = seminars[s.post].photos.length;
      return { ...s, index: (s.index - 1 + total) % total };
    });
  }, []);

  return (
    <main className="subpage">
      {/* Hero */}
      <section ref={heroRef} className="hero-subpage">
        <div className="container">
          <motion.div initial="hidden" animate="visible" variants={fadeInUp}>
            <h1>Seminars & Conventions</h1>
            <p className="tagline">Continuous Learning and Professional Development</p>
          </motion.div>
        </div>
      </section>

      {/* Zigzag article feed with photo galleries, latest first */}
      <section className="seminars-section" style={{ padding: '80px 0' }}>
        <div className="container">
          {seminars.map((post, pIndex) => {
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
                  <span className="news-location">{post.location}</span>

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

      {/* Lightbox */}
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