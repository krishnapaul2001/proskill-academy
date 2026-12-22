(function () {
  'use strict';

  const ACADEMY_BASE_URL = '../index.html';
  const CONTACT_PHONE = '8116908973';
  const CONTACT_NAME = 'Krishna Paul';
  const STORAGE_LEADS = 'proskill_promo_leads_v1';

  const COURSE_MAP = {
    excel: { name: 'MS Excel Mastery', duration: '6 Weeks', fee: 999 },
    powerquery: { name: 'Power Query', duration: '3 Weeks', fee: 699 },
    dbms: { name: 'DBMS', duration: '4 Weeks', fee: 799 },
    sql: { name: 'SQL', duration: '5 Weeks', fee: 999 },
    powerbi: { name: 'Power BI', duration: '6 Weeks', fee: 1299 },
    python: { name: 'Python Programming', duration: '8 Weeks', fee: 1299 },
    ai: { name: 'Expert In AI', duration: '4 Weeks', fee: 999 },
    combo: { name: 'All-7 Master Combo Bundle', duration: '4–5 Months', fee: 4999 }
  };

  const I18N = {
    bn: {
      tickerText: '🔥 নতুন লাইভ ব্যাচে ভর্তি চলছে • প্রতি শনি, রবি ও বুধ রাত ৮:০০ টা • কল ও হোয়াটসঅ্যাপ: Krishna Paul (8116908973)',
      brandSub: 'জব-রেডি লাইভ অনলাইন ট্রেনিং',
      navPortal: '🎓 স্টুডেন্ট পোর্টাল',
      navEnrollBtn: 'ভর্তি / ফ্রি ডেমো →',
      heroTag1: '🚀 YouTube & Facebook স্পেশাল অফার',
      heroTag2: 'মাত্র ₹699 থেকে কোর্স শুরু',
      heroTag3: '💼 প্লেসমেন্ট ও চাকরির সহায়তা',
      heroTitle: 'শূন্য থেকে <span class="hl">Computer ও AI এক্সপার্ট</span> হোন — ঘরে বসেই তৈরি করুন <span class="hl-gold">চাকরির ক্যারিয়ার!</span>',
      heroSub: 'MS Excel (৬ সপ্তাহ), Power Query (৩ সপ্তাহ), DBMS (৪ সপ্তাহ), SQL (৫ সপ্তাহ), Power BI (৬ সপ্তাহ), Python (৮ সপ্তাহ) ও Expert AI (৪ সপ্তাহ) শিখুন একদম বেসিক থেকে অ্যাডভান্স। প্রতি <strong>শনিবার, রবিবার ও বুধবার রাত ৮:০০ টা থেকে</strong> সরাসরি লাইভ ক্লাস। মাত্র ১ বার ফি দিন — পরের বার থেকে জয়েন সম্পূর্ণ ফ্রি!',
      heroPrimaryCta: '🚀 আপনার পছন্দের কোর্স বুক করুন →',
      heroInquiryCta: '📋 ফ্রি ডেমো ও কলব্যাক চান →',
      heroSecondaryCta: 'কোর্স ও Duration দেখুন ↓',
      mentorTitle: 'সরাসরি কথা বলুন: Krishna Paul',
      mentorSub: 'Call & WhatsApp হেল্পলাইন: 8116908973',
      stat1: 'চাহিদাসম্পন্ন স্কিল',
      stat2: 'কোর্স Duration',
      stat3: 'লাইভ প্র্যাকটিক্যাল',
      stat4: 'পরবর্তী জয়েনিং চার্জ',
      offerBadge: '★ সবচেয়ে জনপ্রিয় বান্ডেল',
      offerDurBadge: '⏱️ ৪–৫ মাস সম্পূর্ণ প্রোগ্রাম',
      offerTitle: 'All-7 Master Combo',
      offerSub: 'সব ৭টি কোর্স একসাথে শিখে কম খরচে ফুল-স্ট্যাক ডেটা ও AI প্রফেশনাল হোন',
      dExcel: '৬ সপ্তাহ',
      dPQ: '৩ সপ্তাহ',
      dDBMS: '৪ সপ্তাহ',
      dSQL: '৫ সপ্তাহ',
      dBI: '৬ সপ্তাহ',
      dPython: '৮ সপ্তাহ',
      dAI: '৪ সপ্তাহ',
      totalValLabel: 'আলাদা নিলে মোট ফি:',
      offerCta: '🔥 কম্বো অফার বুক করুন (৩০% ছাড়) →',
      offerNote: 'অথবা আপনার প্রয়োজন অনুযায়ী যেকোনো ১টি কোর্স আলাদা করে বুক করতে পারবেন!',
      whyEyebrow: 'কেন এই ক্লাসে জয়েন করবেন?',
      whyTitle: 'কম খরচে আসল স্কিল — যেগুলো কোম্পানি চায়',
      b1Title: 'নিজস্ব ওয়েবসাইটে লাইভ ক্লাস',
      b1Desc: 'প্রতি শনি, রবি ও বুধ রাত ৮:০০ টায় আমাদের ওয়েবসাইটের ভেতরেই টিচার ও স্টুডেন্ট লাইভ ক্লাস হয়। কোনো ঝামেলা নেই।',
      b2Title: 'শুধুমাত্র প্রথমবার ফি',
      b2Desc: 'অন্যান্য জায়গার মতো প্রতি মাসে ফি দিতে হবে না। একবার যে কোর্স নেবেন, পরের সব ক্লাস সম্পূর্ণ ফ্রি!',
      b3Title: 'প্লেসমেন্ট ও চাকরির সহায়তা',
      b3Desc: 'রিয়েল প্রজেক্ট, সিভি তৈরি, মক ইন্টারভিউয়ের পাশাপাশি Wow! Momo, Airtel, Paytm, Reliance, CenturyPly-সহ বড় ব্র্যান্ডে প্লেসমেন্ট সাপোর্ট।',
      b4Title: 'Krishna Paul-এর ডাইরেক্ট সাপোর্ট',
      b4Desc: 'কোর্স বা ভর্তি নিয়ে কোনো প্রশ্ন থাকলে সরাসরি কল বা হোয়াটসঅ্যাপ করুন: 8116908973 (Krishna Paul)।',
      courseEyebrow: 'পছন্দের কোর্স ও সময়সীমা',
      courseTitle: '৭টি জব-রেডি কোর্স (ফি ও Duration-সহ)',
      courseSub: 'যে কোর্সটি আপনার সবচেয়ে দরকার, আজই সেটি বুক করে শেখা শুরু করুন',
      pcExcel: 'বেসিক ফর্মুলা থেকে XLOOKUP, Pivot Table, MIS রিপোর্ট ও অটোমেটেড ড্যাশবোর্ড।',
      pcPQ: 'অগোছালো ডেটা ক্লিনিং, একাধিক ফাইল মার্জ ও ওয়ান-ক্লিক অটোমেশন।',
      pcDBMS: 'ডেটাবেস ডিজাইন, ER ডায়াগ্রাম, Normalization ও প্রাইমারি/ফরেন কী।',
      pcSQL: 'SELECT, JOIN, GROUP BY, Subquery, Window Functions ও বিজনেস কুয়েরি।',
      pcBI: 'এক্সিকিউটিভ বিজনেস ড্যাশবোর্ড, DAX ফর্মুলা ও প্রফেশনাল ডেটা মডেলিং।',
      pcPython: 'Python বেসিক কোডিং থেকে Pandas, NumPy ডেটা অ্যানালাইসিস ও অটোমেশন।',
      pcAI: 'Prompt Engineering, ChatGPT ও Gemini দিয়ে স্মার্ট কাজ এবং AI টুল তৈরি।',
      bookNow: 'বুক করুন →',
      inqBadge: '📞 ফ্রি গাইডলাইন ও ডেমো ক্লাস',
      inqTitle: 'ভর্তি হওয়ার আগে ফ্রি পরামর্শ চান? আপনার তথ্য দিন!',
      inqDesc: 'আপনার নাম, ফোন নম্বর, ঠিকানা এবং কোন কোর্সে আগ্রহী তা লিখুন — <strong>Krishna Paul (8116908973)</strong> নিজেই আপনার সাথে যোগাযোগ করে সিলেবাস ও সময় জানিয়ে দেবেন।',
      dcLabel: 'সরাসরি কল ও হোয়াটসঅ্যাপ সাপোর্ট',
      formTitle: '📋 আপনার ভিজিট / ইনকোয়ারি ফর্ম',
      lblPName: 'আপনার পুরো নাম *',
      lblPPhone: 'ফোন / হোয়াটসঅ্যাপ নম্বর *',
      lblPAddress: 'সম্পূর্ণ ঠিকানা / শহর *',
      lblPCourse: 'কোন কোর্সে আগ্রহী? *',
      btnPSubmit: '✅ তথ্য জমা দিন ও কলব্যাক পান →',
      pSuccessTitle: '🎉 ধন্যবাদ! আপনার তথ্য জমা হয়েছে।',
      pSuccessDesc: 'এখন সরাসরি কোর্স বুক করতে পারেন অথবা WhatsApp-এ Krishna Paul-কে মেসেজ পাঠাতে পারেন:',
      pSuccessBook: '🚀 কোর্স বুকিং পোর্টালে যান →',
      pSuccessWa: '💬 WhatsApp-এ পাঠান (8116908973)',
      careerEyebrow: 'শিখে কী কী চাকরি পাবেন?',
      careerTitle: 'এই স্কিলগুলো শিখে আপনি আবেদন করতে পারবেন:',
      placeBadge: '🏢 প্লেসমেন্ট সহায়তা ও পার্টনার কোম্পানি',
      placeTitle: 'যেসব নামিদামি কোম্পানিতে প্লেসমেন্টের ব্যবস্থা থাকছে',
      placeSub: 'কোর্স শেষে প্র্যাকটিক্যাল দক্ষতা ও ইন্টারভিউ প্রস্তুতির ভিত্তিতে যোগ্য স্টুডেন্টদের নিচের কোম্পানিগুলোতে প্লেসমেন্টের ব্যবস্থা ও সহায়তা করা হবে:',
      faqTitle: 'সাধারণ কিছু প্রশ্ন ও উত্তর',
      faq1Q: '১. আমি একদম নতুন, কম্পিউটারের বেসিক জানি — আমি কি শিখতে পারব?',
      faq1A: 'হ্যাঁ, একদম! প্রতিটি কোর্স একদম শূন্য (Basic) থেকে শুরু করে অ্যাডভান্স (Advance) লেভেল পর্যন্ত হাতে-কলমে শেখানো হয়।',
      faq2Q: '২. পরের ক্লাসগুলোতে জয়েন করতে কি আবার টাকা লাগবে?',
      faq2A: 'না! আপনি যে কোর্স একবার ফি দিয়ে বুক করবেন, পরের বার থেকে সেই কোর্সের সব ক্লাসে ₹0 (সম্পূর্ণ ফ্রি)-তে জয়েন করতে পারবেন।',
      faq3Q: '৩. ক্লাস কবে ও কখন হবে এবং কোর্স Duration কতদিনের?',
      faq3A: 'প্রতি শনিবার, রবিবার ও বুধবার রাত ৮:০০ টা থেকে অনলাইনে লাইভ ক্লাস হবে। কোর্স অনুযায়ী Duration ৩ সপ্তাহ থেকে ৮ সপ্তাহ (Combo প্রোগ্রাম ৪–৫ মাস)।',
      faq4Q: '৪. ভর্তি বা ক্লাস সংক্রান্ত যেকোনো প্রশ্নে কোথায় যোগাযোগ করব?',
      faq4A: 'যেকোনো সাহায্যের জন্য সরাসরি Krishna Paul-কে কল বা হোয়াটসঅ্যাপ করুন: 8116908973। আমাদের নিজস্ব ওয়েবসাইটের ভেতরেই লাইভ ক্লাস হয়।',
      finalTitle: 'আজই আপনার স্কিল আপগ্রেড শুরু করুন!',
      finalSub: 'শনি, রবি ও বুধ রাত ৮:০০ টার পরবর্তী লাইভ ব্যাচে জয়েন করতে নিচের বাটনে ক্লিক করুন বা কল করুন 8116908973',
      finalBtn: '🚀 ক্লাস বুকিং ও লাইভ পোর্টালে যান →',
      copyLinkBtn: '🔗 প্রমোশন লিংক কপি করুন',
      footerPortalLogin: '🎓 স্টুডেন্ট লগইন পোর্টাল →',
      footerPortal: 'স্টুডেন্ট ক্লাসরুম পোর্টাল →',
      stickyFee: 'শুরু ₹699 থেকে • 8116908973',
      stickyTime: 'শনি • রবি • বুধ | রাত ৮টা',
      stickyBtn: 'বুক করুন →'
    },
    en: {
      tickerText: '🔥 New Live Batch Open • Sat, Sun & Wed at 8:00 PM IST • Call & WhatsApp: Krishna Paul (8116908973)',
      brandSub: 'Job-Ready Live Online Training',
      navPortal: '🎓 Student Portal',
      navEnrollBtn: 'Enroll / Free Demo →',
      heroTag1: '🚀 YouTube & Facebook Special Offer',
      heroTag2: 'Courses Starting at Just ₹699',
      heroTag3: '💼 Placement Support Included',
      heroTitle: 'Go from Beginner to <span class="hl">Computer & AI Expert</span> — Build a <span class="hl-gold">High-Paying Career!</span>',
      heroSub: 'Learn MS Excel (6 Weeks), Power Query (3 Weeks), DBMS (4 Weeks), SQL (5 Weeks), Power BI (6 Weeks), Python (8 Weeks) & Expert AI (4 Weeks) from Basic to Advance. Live classes every <strong>Sat, Sun & Wed at 8:00 PM</strong>. Pay once — next joins ₹0 free!',
      heroPrimaryCta: '🚀 Book Your Preferred Course →',
      heroInquiryCta: '📋 Get Free Demo & Callback →',
      heroSecondaryCta: 'View Courses & Duration ↓',
      mentorTitle: 'Direct Mentor Support: Krishna Paul',
      mentorSub: 'Call & WhatsApp Helpline: 8116908973',
      stat1: 'In-Demand Skills',
      stat2: 'Course Duration',
      stat3: 'Live Practical Class',
      stat4: 'Future Joining Fee',
      offerBadge: '★ MOST POPULAR BUNDLE',
      offerDurBadge: '⏱️ 4–5 Months Complete Program',
      offerTitle: 'All-7 Master Combo',
      offerSub: 'Master all 7 skills together and become a job-ready Data & AI professional at huge savings',
      dExcel: '6 Weeks',
      dPQ: '3 Weeks',
      dDBMS: '4 Weeks',
      dSQL: '5 Weeks',
      dBI: '6 Weeks',
      dPython: '8 Weeks',
      dAI: '4 Weeks',
      totalValLabel: 'Total if booked separately:',
      offerCta: '🔥 Book Master Combo (Save 30%) →',
      offerNote: 'Or pick any single course individually based on your goal!',
      whyEyebrow: 'WHY JOIN THIS TRAINING?',
      whyTitle: 'Real Practical Skills Companies Actually Hire For',
      b1Title: 'Built-In Live Classroom',
      b1Desc: 'Join live classes every Sat, Sun & Wed at 8:00 PM directly inside our website — no messy setup.',
      b2Title: '1st-Time Fee Only',
      b2Desc: 'No recurring monthly fees. Once you unlock a course, every future session in it is 100% free!',
      b3Title: 'Job & Placement Support',
      b3Desc: 'Portfolio projects, CV prep, mock interviews & placement support across brands like Wow! Momo, Airtel, Paytm, Reliance & CenturyPly.',
      b4Title: 'Direct Support: Krishna Paul',
      b4Desc: 'Have questions on duration, fees or joining? Call or WhatsApp Krishna Paul directly at 8116908973.',
      courseEyebrow: 'PICK WHAT YOU WANT TO LEARN',
      courseTitle: '7 Job-Ready Courses (Fees & Durations)',
      courseSub: 'Choose the exact skill you need and start learning live at affordable fees',
      pcExcel: 'Formulas to XLOOKUP, Pivot Tables, MIS Reports & Automated Dashboards.',
      pcPQ: 'Clean messy datasets, merge multiple files & automate reports in one click.',
      pcDBMS: 'Database architecture, ER Diagrams, Normalization & Primary/Foreign keys.',
      pcSQL: 'SELECT, JOINs, GROUP BY, Subqueries, Window Functions & business queries.',
      pcBI: 'Interactive executive dashboards, DAX formulas & professional data modeling.',
      pcPython: 'Python basics to Pandas, NumPy data analytics & practical automation.',
      pcAI: 'Prompt Engineering, ChatGPT & Gemini workflows & building smart AI tools.',
      bookNow: 'Book Course →',
      inqBadge: '📞 FREE CAREER GUIDANCE & DEMO',
      inqTitle: 'Want Fee Details or a Free Demo? Submit Your Inquiry!',
      inqDesc: 'Enter your Name, Phone Number, Address, and Interested Course — <strong>Krishna Paul (8116908973)</strong> will guide you directly!',
      dcLabel: 'Direct Call & WhatsApp Support',
      formTitle: '📋 Visitor Callback & Inquiry Form',
      lblPName: 'Your Full Name *',
      lblPPhone: 'Phone / WhatsApp Number *',
      lblPAddress: 'Full Address / City *',
      lblPCourse: 'Which Course Are You Interested In? *',
      btnPSubmit: '✅ Submit Details & Request Callback →',
      pSuccessTitle: '🎉 Thank You! Details Submitted.',
      pSuccessDesc: 'You can book your course right away or message Krishna Paul directly on WhatsApp:',
      pSuccessBook: '🚀 Go to Course Booking Portal →',
      pSuccessWa: '💬 Send on WhatsApp (8116908973)',
      careerEyebrow: 'CAREER OUTCOMES',
      careerTitle: 'Target Roles After Completing Training:',
      placeBadge: '🏢 PLACEMENT ASSISTANCE & HIRING NETWORK',
      placeTitle: 'Top Companies Where Placement Support Is Provided',
      placeSub: 'Eligible students who complete practical training & interview prep receive placement assistance with leading brands including:',
      faqTitle: 'Frequently Asked Questions',
      faq1Q: '1. I am a complete beginner — can I learn from scratch?',
      faq1A: 'Yes! Every course starts from absolute basics and takes you step-by-step to advanced practical projects.',
      faq2Q: '2. Do I have to pay again for future classes?',
      faq2A: 'No! You pay only once for the course you choose. Every future class in that course is ₹0 completely free.',
      faq3Q: '3. What are the live class timings and course durations?',
      faq3A: 'Live classes run every Sat, Sun & Wed at 8:00 PM IST. Individual courses take 3 to 8 weeks; Master Combo runs 4–5 months.',
      faq4Q: '4. Who can I contact for admission help?',
      faq4A: 'Call or WhatsApp Krishna Paul anytime at 8116908973. Live classes run directly inside our Academy website!',
      finalTitle: 'Start Upgrading Your Career Today!',
      finalSub: 'Join the upcoming Sat, Sun & Wed 8:00 PM live batch or Call/WhatsApp 8116908973',
      finalBtn: '🚀 Go to Course Booking Portal →',
      copyLinkBtn: '🔗 Copy Promo Link',
      footerPortalLogin: '🎓 Student Login Portal →',
      footerPortal: 'Student Classroom Portal →',
      stickyFee: 'Starts ₹699 • 8116908973',
      stickyTime: 'Sat • Sun • Wed | 8 PM',
      stickyBtn: 'Book Now →'
    }
  };

  let lang = 'bn';
  let fbDb = null;
  let fbCfg = null;
  const $ = (id) => document.getElementById(id);

  function showToast(msg) {
    const t = $('promoToast');
    t.textContent = msg;
    t.classList.remove('hidden');
    clearTimeout(t._timer);
    t._timer = setTimeout(() => t.classList.add('hidden'), 2800);
  }

  function encodeBase64Json(obj) {
    const json = JSON.stringify(obj);
    const bytes = new TextEncoder().encode(json);
    let bin = '';
    bytes.forEach((b) => { bin += String.fromCharCode(b); });
    return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }

  function decodeBase64Json(encoded) {
    try {
      const b64 = encoded.replace(/-/g, '+').replace(/_/g, '/');
      const bin = atob(b64);
      const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0));
      return JSON.parse(new TextDecoder().decode(bytes));
    } catch (_err) {
      return null;
    }
  }

  function loadScript(src) {
    return new Promise((resolve, reject) => {
      if (document.querySelector(`script[src="${src}"]`)) return resolve();
      const s = document.createElement('script');
      s.src = src;
      s.onload = resolve;
      s.onerror = reject;
      document.head.appendChild(s);
    });
  }

  async function initOptionalFirebase() {
    const hash = window.location.hash || '';
    if (hash.startsWith('#')) {
      const params = new URLSearchParams(hash.slice(1));
      const fbToken = params.get('fb');
      if (fbToken) {
        fbCfg = decodeBase64Json(fbToken);
        if (fbCfg && fbCfg.apiKey) localStorage.setItem('proskill_academy_firebase_v3', JSON.stringify(fbCfg));
      }
    }
    if (!fbCfg) {
      try {
        fbCfg = JSON.parse(localStorage.getItem('proskill_academy_firebase_v3') || 'null');
      } catch (_err) {
        fbCfg = null;
      }
    }
    if (fbCfg && fbCfg.apiKey && fbCfg.projectId) {
      try {
        await loadScript('https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js');
        await loadScript('https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore-compat.js');
        if (!window.firebase.apps.length) window.firebase.initializeApp(fbCfg);
        fbDb = window.firebase.firestore();
      } catch (_err) {
        fbDb = null;
      }
    }
  }

  function applyLang() {
    const dict = I18N[lang];
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const k = el.getAttribute('data-i18n');
      if (dict[k]) el.innerHTML = dict[k];
    });
    $('langToggleBtn').textContent = lang === 'bn' ? '🌐 EN / বাংলা' : '🌐 বাংলা / EN';
  }

  async function savePromoLead(name, phone, address, courseId) {
    const info = COURSE_MAP[courseId] || COURSE_MAP.excel;
    const lead = {
      id: `LD-${Date.now()}-${Math.floor(100 + Math.random() * 900)}`,
      name,
      phone,
      address,
      courseId,
      courseName: info.name,
      courseDuration: info.duration,
      source: 'Promo Website',
      status: 'New',
      visitedAt: new Date().toISOString()
    };

    try {
      const existing = JSON.parse(localStorage.getItem(STORAGE_LEADS) || '[]');
      const list = Array.isArray(existing) ? existing : [];
      list.unshift(lead);
      localStorage.setItem(STORAGE_LEADS, JSON.stringify(list));
    } catch (_err) {
      // Ignore storage error
    }

    try {
      await fetch('/wp-json/spacepress/v1/actions/submitLead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          phone: lead.phone,
          name: lead.name,
          address: lead.address,
          courseId: lead.courseId,
          courseName: lead.courseName,
          source: lead.source
        })
      });
    } catch (_err) {
      // Offline / static fallback
    }

    if (fbDb) {
      try {
        await fbDb.collection('leads').doc(lead.id).set(lead, { merge: true });
      } catch (_err) {
        // Ignore cloud error
      }
    }
    return lead;
  }

  document.addEventListener('DOMContentLoaded', () => {
    applyLang();
    initOptionalFirebase();

    $('langToggleBtn').addEventListener('click', () => {
      lang = lang === 'bn' ? 'en' : 'bn';
      applyLang();
    });

    document.querySelectorAll('.faq-q').forEach((btn) => {
      btn.addEventListener('click', () => {
        btn.parentElement.classList.toggle('open');
      });
    });

    $('copyPromoUrlBtn').addEventListener('click', () => {
      const url = window.location.href.split('#')[0];
      navigator.clipboard?.writeText(url).then(() => {
        showToast(lang === 'bn' ? 'প্রমোশন লিংক কপি হয়েছে!' : 'Promo link copied!');
      });
    });

    $('promoLeadForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      const name = $('pLeadName').value.trim();
      const rawPhone = $('pLeadPhone').value.replace(/\D/g, '');
      const phone = rawPhone.length > 10 ? rawPhone.slice(-10) : rawPhone;
      const address = $('pLeadAddress').value.trim();
      const courseId = $('pLeadCourse').value;

      if (name.length < 2 || phone.length !== 10 || address.length < 2) {
        showToast(lang === 'bn' ? 'সঠিক নাম, ১০ সংখ্যার ফোন ও ঠিকানা লিখুন।' : 'Enter Name, 10-digit Phone & Address.');
        return;
      }

      const lead = await savePromoLead(name, phone, address, courseId);
      const leadToken = encodeBase64Json(lead);
      const handoffUrl = `${ACADEMY_BASE_URL}#lead=${leadToken}`;

      // Attach handoff token to academy links so booking carries visitor details directly into Academy & Leads Admin
      document.querySelectorAll('.academy-cta-link').forEach((a) => {
        a.href = handoffUrl;
      });
      $('pSuccessBookLink').href = handoffUrl;

      const waMsg = `Hi ${CONTACT_NAME},%0AVisitor / Inquiry Details (Promo Site):%0AName: ${encodeURIComponent(name)}%0APhone: ${encodeURIComponent(phone)}%0AAddress: ${encodeURIComponent(address)}%0AInterested Course: ${encodeURIComponent(lead.courseName)} (${encodeURIComponent(lead.courseDuration)})`;
      $('pSuccessWaLink').href = `https://wa.me/91${CONTACT_PHONE}?text=${waMsg}`;

      $('promoLeadSuccess').classList.remove('hidden');
      $('promoLeadForm').reset();
      $('pLeadCourse').value = courseId;
      showToast(lang === 'bn' ? 'আপনার তথ্য সফলভাবে জমা হয়েছে!' : 'Details submitted!');
    });
  });
})();