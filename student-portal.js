(function () {
  'use strict';

  const STORAGE_KEYS = {
    CONFIG: 'proskill_academy_config_v4',
    STUDENTS: 'proskill_academy_students_v3',
    PORTAL_SESSION: 'proskill_academy_portal_session_v1',
    LANG: 'proskill_academy_lang_v3',
    FIREBASE: 'proskill_academy_firebase_v3'
  };

  const DEFAULT_COURSES = [
    { id: 'excel', icon: '📊', name: 'MS Excel Mastery', durationEn: '6 Weeks', durationBn: '৬ সপ্তাহ', classDays: 'Friday', classTime: '9:30 PM IST Onwards', classStatus: 'Live Now', meetingUrl: 'https://meet.jit.si/ProSkill-Academy-Excel-LiveClass' },
    { id: 'powerquery', icon: '🔄', name: 'Power Query', durationEn: '3 Weeks', durationBn: '৩ সপ্তাহ', classDays: 'Sat', classTime: '9:00 PM IST Onwards', classStatus: 'Scheduled', meetingUrl: 'https://meet.jit.si/ProSkill-Academy-PowerQuery-LiveClass' },
    { id: 'dbms', icon: '🏛️', name: 'DBMS', durationEn: '4 Weeks', durationBn: '৪ সপ্তাহ', classDays: 'Wed', classTime: '8:00 PM IST Onwards', classStatus: 'Scheduled', meetingUrl: 'https://meet.jit.si/ProSkill-Academy-DBMS-LiveClass' },
    { id: 'sql', icon: '🗄️', name: 'SQL', durationEn: '5 Weeks', durationBn: '৫ সপ্তাহ', classDays: 'Sun', classTime: '8:00 PM IST Onwards', classStatus: 'Live Now', meetingUrl: 'https://meet.jit.si/ProSkill-Academy-SQL-LiveClass' },
    { id: 'powerbi', icon: '📈', name: 'Power BI', durationEn: '6 Weeks', durationBn: '৬ সপ্তাহ', classDays: 'Sun', classTime: '9:00 PM IST Onwards', classStatus: 'Scheduled', meetingUrl: 'https://meet.jit.si/ProSkill-Academy-PowerBI-LiveClass' },
    { id: 'python', icon: '🐍', name: 'Python Programming', durationEn: '8 Weeks', durationBn: '৮ সপ্তাহ', classDays: 'Sun', classTime: '10:00 PM IST Onwards', classStatus: 'Scheduled', meetingUrl: 'https://meet.jit.si/ProSkill-Academy-Python-LiveClass' },
    { id: 'ai', icon: '🤖', name: 'Expert In AI', durationEn: '4 Weeks', durationBn: '৪ সপ্তাহ', classDays: 'Wed', classTime: '9:00 PM IST Onwards', classStatus: 'Scheduled', meetingUrl: 'https://meet.jit.si/ProSkill-Academy-ExpertAI-LiveClass' }
  ];

  const COURSE_EXAMS = {
    excel: [
      { q: 'Which function performs a modern vertical/horizontal lookup without column index counting?', opts: ['VLOOKUP', 'XLOOKUP', 'SUMIF', 'COUNT'], ans: 1 },
      { q: 'Which Excel tool quickly summarizes thousands of rows by category using drag-and-drop fields?', opts: ['Pivot Table', 'Goal Seek', 'Flash Fill', 'Data Validation'], ans: 0 },
      { q: 'Which symbol freezes a cell reference (absolute reference) like $A$1?', opts: ['#', '@', '$', '%'], ans: 2 },
      { q: 'What feature highlights cells automatically when a condition (e.g., Sales < 500) is met?', opts: ['Conditional Formatting', 'Page Break', 'Freeze Panes', 'Macro Recorder'], ans: 0 },
      { q: 'Which formula counts only non-empty cells that meet a single criterion?', opts: ['COUNTA', 'COUNTIF', 'SUMPRODUCT', 'AVERAGE'], ans: 1 }
    ],
    powerquery: [
      { q: 'What language runs behind the scenes in Power Query transformations?', opts: ['Python', 'SQL', 'M Language', 'HTML'], ans: 2 },
      { q: 'Which Power Query action converts column headers into attribute-value rows?', opts: ['Transpose', 'Unpivot Columns', 'Group By', 'Split Column'], ans: 1 },
      { q: 'Where do you load cleaned data from Power Query into Excel or Power BI?', opts: ['Close & Load', 'Print Area', 'Solver', 'Sparkline'], ans: 0 },
      { q: 'Which operation combines rows from two tables with matching column structure vertically?', opts: ['Append Queries', 'Merge Queries', 'Pivot', 'Drill Down'], ans: 0 },
      { q: 'How do you refresh all cleaned files after adding new monthly CSV data to a folder?', opts: ['Rewrite formulas manually', 'Click Refresh All', 'Export to PDF', 'Clear Formatting'], ans: 1 }
    ],
    dbms: [
      { q: 'Which key uniquely identifies every row in a database table?', opts: ['Foreign Key', 'Primary Key', 'Composite Null', 'Index Alias'], ans: 1 },
      { q: 'Which normalization form removes repeating groups and ensures atomic column values?', opts: ['1NF (First Normal Form)', '0NF', 'Denormalization', 'RAID'], ans: 0 },
      { q: 'What do the letters ACID stand for in database transactions?', opts: ['Atomicity, Consistency, Isolation, Durability', 'Access, Control, Index, Data', 'Add, Create, Insert, Delete', 'All Columns In Database'], ans: 0 },
      { q: 'Which key links a child table row to a Primary Key in a parent table?', opts: ['Super Key', 'Foreign Key', 'Unique Trigger', 'View Key'], ans: 1 },
      { q: 'What diagram visually models Entities, Attributes, and Relationships?', opts: ['Gantt Chart', 'ER Diagram', 'Histogram', 'Scatter Plot'], ans: 1 }
    ],
    sql: [
      { q: 'Which SQL clause filters aggregated groups created by GROUP BY?', opts: ['WHERE', 'HAVING', 'ORDER BY', 'DISTINCT'], ans: 1 },
      { q: 'Which JOIN returns all rows from the left table and matching rows from the right table?', opts: ['INNER JOIN', 'RIGHT JOIN', 'LEFT JOIN', 'CROSS JOIN'], ans: 2 },
      { q: 'Which keyword removes duplicate rows from a SELECT result set?', opts: ['UNIQUE', 'DISTINCT', 'LIMIT', 'OFFSET'], ans: 1 },
      { q: 'Which window function assigns a unique sequential rank even when values tie?', opts: ['SUM()', 'ROW_NUMBER()', 'COUNT()', 'GROUP_CONCAT()'], ans: 1 },
      { q: 'Which SQL statement modifies existing rows inside a table?', opts: ['ALTER', 'INSERT', 'UPDATE', 'TRUNCATE'], ans: 2 }
    ],
    powerbi: [
      { q: 'What formula language is used to create calculated columns and measures in Power BI?', opts: ['VBA', 'DAX', 'CSS', 'JSON'], ans: 1 },
      { q: 'Which schema structure (1 central Fact table connected to Dimension tables) is best practice?', opts: ['Star Schema', 'Flat File', 'Circular Join', 'Single Giant Table'], ans: 0 },
      { q: 'Which DAX function dynamically modifies filter context during a calculation?', opts: ['CALCULATE', 'CONCATENATE', 'SUM', 'YEAR'], ans: 0 },
      { q: 'Which visual allows users to filter dashboard charts interactively by Region or Date?', opts: ['Gauge', 'Slicer', 'Card', 'Waterfall'], ans: 1 },
      { q: 'Where do you build relationships (1-to-Many) between imported tables in Power BI Desktop?', opts: ['Model View', 'Format Painter', 'Bookmarks Pane', 'Selection Pane'], ans: 0 }
    ],
    python: [
      { q: 'Which Python library is most widely used for DataFrames and Excel/CSV analysis?', opts: ['Tkinter', 'Pandas', 'PyGame', 'Turtle'], ans: 1 },
      { q: 'Which keyword defines a reusable function in Python?', opts: ['func', 'def', 'function', 'lambda_def'], ans: 1 },
      { q: 'Which data structure stores key-value pairs in Python?', opts: ['List', 'Tuple', 'Dictionary', 'Set'], ans: 2 },
      { q: 'What method in Pandas displays the first 5 rows of a DataFrame?', opts: ['df.top()', 'df.head()', 'df.first()', 'df.preview()'], ans: 1 },
      { q: 'Which loop iterates directly over each item in a Python list?', opts: ['for item in list:', 'repeat until', 'switch case', 'do-while'], ans: 0 }
    ],
    ai: [
      { q: 'What is "Prompt Engineering"?', opts: ['Fixing hardware BIOS', 'Designing clear structured instructions & context for AI models', 'Writing only assembly code', 'Installing RAM'], ans: 1 },
      { q: 'Providing 2–3 input/output examples inside your prompt is called:', opts: ['Zero-shot prompting', 'Few-shot prompting', 'Fine-tuning GPU', 'Token clipping'], ans: 1 },
      { q: 'What is an AI "hallucination"?', opts: ['Monitor brightness issue', 'When an AI confidently generates inaccurate or fabricated facts', 'Fast GPU cooling', 'Voice recognition'], ans: 1 },
      { q: 'Which technique helps Excel/Python/SQL learners work faster with ChatGPT or Gemini?', opts: ['Sharing sample schema + expected output format', 'Typing a single vague word', 'Disabling internet', 'Deleting headers'], ans: 0 },
      { q: 'Before trusting AI-generated business numbers or formulas in production, you should:', opts: ['Never read them', 'Verify & test the output on real sample data', 'Delete backups', 'Hide errors'], ans: 1 }
    ]
  };

  const I18N = {
    en: {
      brandSub: 'My Courses • Live Class • Payments • Certificates',
      navAcademy: '🏫 Main Academy',
      btnLogout: '🚪 Logout',
      authBadge: '🎓 STUDENT SELF-SERVICE PORTAL',
      authTitle: 'Access Your Courses, Live Class, Payment History &amp; Certificates',
      authDesc: 'Sign in using your <strong>Student ID</strong> (e.g. <code>PASS-3210-4821</code>) and your personal password (format like <code>000@lkj</code>). Create or update your password anytime!',
      feat1: '✅ View all unlocked &amp; pending courses with durations',
      feat2: '🎥 Join Saturday, Sunday &amp; Wednesday 8:00 PM Live Class directly',
      feat3: '💳 Check your 1st-time fee receipts &amp; UTR verification status',
      feat4: '🏆 View &amp; download official Course Completion Certificates',
      feat5: '💼 Placement support across 10+ hiring partner companies',
      helpLabel: 'Need your Student ID or Help?',
      tabLogin: '🔐 Student Login',
      tabSetup: '🔑 Set / Reset Password',
      lblStudentId: 'Student ID (Login ID) *',
      lblPassword: 'Portal Password *',
      noPassYetBtn: 'First time here? Create your password (e.g. 000@lkj) →',
      btnSignIn: 'Unlock My Student Portal →',
      setupIntro: 'Verify your <strong>Student ID</strong> and <strong>Registered Mobile Number</strong> to create or change your own portal password.',
      lblRegPhone: 'Registered 10-Digit Mobile Number *',
      lblNewPass: 'Create Your Password (format like 000@lkj) *',
      lblConfirmPass: 'Confirm Password *',
      btnSavePass: 'Save Password &amp; Enter Portal →',
      kpiCourses: 'Unlocked Courses',
      kpiCerts: 'Certificates',
      kpiPaid: 'Total Paid',
      tabCourses: '📚 My Courses &amp; Live Class',
      tabExams: '📝 Course Exams',
      tabCerts: '🎓 My Certificates',
      tabPayments: '💳 Payment History',
      tabProfile: '👤 Profile &amp; Password',
      tabPlacement: '💼 Placement Support',
      myCoursesHeading: 'Your Enrolled Courses &amp; Live Classroom Access',
      myCoursesSub: 'Join live sessions every Saturday, Sunday &amp; Wednesday from 8:00 PM IST at ₹0 extra charge.',
      btnBookMore: '+ Book Another Course',
      examsHeading: 'Course Final Exams (Pass 60%+ For Certificate Approval)',
      examsSub: 'Pass the 5-question assessment (3/5 or higher). Once you pass, your request automatically goes to Teacher Admin for final Certificate approval!',
      certHeading: 'Official Course Completion Certificates',
      certSub: 'Once you finish a course, your Certificate is issued by Teacher Admin and appears right here for preview &amp; download.',
      payHeading: 'Payment Receipts &amp; UTR Verification',
      paySub: '1st-time course fees paid via GPay Scanner (SRIKRISHNA PAUL • krishnapaul9636-5@oksbi).',
      profHeading: 'Student Information (Synced With Admin)',
      changePassHeading: '🔑 Change / Customize Password',
      changePassSub: 'Set your own custom password following the format <code>000@lkj</code> (numbers + symbol + letters, min 6 chars).',
      lblNewPortalPass: 'New Password (e.g. 000@lkj) *',
      btnUpdatePass: 'Update My Password ✅',
      placeHeading: 'Job Placement Support With Top Partner Brands',
      placeDesc: 'After completing your training &amp; portfolio projects, reach out to Krishna Paul (<strong>8116908973</strong>) for mock interviews, ATS resume review, and placement opportunities across these companies:'
    },
    bn: {
      brandSub: 'কোর্স • লাইভ ক্লাস • পেমেন্ট • সার্টিফিকেট',
      navAcademy: '🏫 মেইন ওয়েবসাইট',
      btnLogout: '🚪 লগআউট',
      authBadge: '🎓 স্টুডেন্ট লগইন পোর্টাল',
      authTitle: 'আপনার কোর্স, লাইভ ক্লাস, পেমেন্ট ও সার্টিফিকেট দেখুন',
      authDesc: 'আপনার <strong>Student ID</strong> (যেমন <code>PASS-3210-4821</code>) এবং নিজের সেট করা পাসওয়ার্ড (যেমন <code>000@lkj</code>) দিয়ে লগইন করুন। যেকোনো সময় পাসওয়ার্ড পরিবর্তন করতে পারবেন!',
      feat1: '✅ আপনার সব কোর্স ও Duration দেখুন',
      feat2: '🎥 শনি, রবি ও বুধ রাত ৮:০০ টার লাইভ ক্লাসে জয়েন করুন',
      feat3: '💳 আপনার পেমেন্ট রসিদ ও UTR ভেরিফিকেশন স্ট্যাটাস দেখুন',
      feat4: '🏆 কোর্স শেষে সার্টিফিকেট দেখুন ও ডাউনলোড করুন',
      feat5: '💼 ১০+ বড় কোম্পানিতে চাকরির প্লেসমেন্ট সাপোর্ট',
      helpLabel: 'Student ID বা সাহায্য প্রয়োজন?',
      tabLogin: '🔐 স্টুডেন্ট লগইন',
      tabSetup: '🔑 পাসওয়ার্ড সেট / রিসেট',
      lblStudentId: 'Student ID (লগইন আইডি) *',
      lblPassword: 'পোর্টাল পাসওয়ার্ড *',
      noPassYetBtn: 'প্রথমবার এসেছেন? পাসওয়ার্ড তৈরি করুন (যেমন 000@lkj) →',
      btnSignIn: 'স্টুডেন্ট পোর্টাল খুলুন →',
      setupIntro: 'আপনার <strong>Student ID</strong> ও <strong>রেজিস্টার্ড মোবাইল নম্বর</strong> দিয়ে নিজের পছন্দমতো পাসওয়ার্ড সেট বা পরিবর্তন করুন।',
      lblRegPhone: 'রেজিস্টার্ড ১০-সংখ্যার মোবাইল নম্বর *',
      lblNewPass: 'পাসওয়ার্ড তৈরি করুন (যেমন 000@lkj) *',
      lblConfirmPass: 'পাসওয়ার্ড পুনরায় লিখুন *',
      btnSavePass: 'পাসওয়ার্ড সেভ করে পোর্টালে ঢুকুন →',
      kpiCourses: 'আনলকড কোর্স',
      kpiCerts: 'সার্টিফিকেট',
      kpiPaid: 'মোট পেমেন্ট',
      tabCourses: '📚 আমার কোর্স ও লাইভ ক্লাস',
      tabExams: '📝 কোর্স পরীক্ষা (Exam)',
      tabCerts: '🎓 আমার সার্টিফিকেট',
      tabPayments: '💳 পেমেন্টের ইতিহাস',
      tabProfile: '👤 প্রোফাইল ও পাসওয়ার্ড',
      tabPlacement: '💼 প্লেসমেন্ট সাপোর্ট',
      myCoursesHeading: 'আপনার কোর্সসমূহ ও লাইভ ক্লাসরুম অ্যাক্সেস',
      myCoursesSub: 'প্রতি শনিবার, রবিবার ও বুধবার রাত ৮:০০ টায় সম্পূর্ণ ফ্রি (₹0)-তে লাইভ ক্লাসে জয়েন করুন।',
      btnBookMore: '+ আরেকটি কোর্স বুক করুন',
      examsHeading: 'কোর্স ফাইনাল পরীক্ষা (৬০%+ পেলে সার্টিফিকেট Approval হবে)',
      examsSub: '৫টি প্রশ্নের পরীক্ষায় কমপক্ষে ৩টি সঠিক উত্তর (৬০%) দিন। পরীক্ষায় পাস করলেই Teacher Admin আপনার সার্টিফিকেট Approve করবেন!',
      certHeading: 'অফিসিয়াল কোর্স কমপ্লিশন সার্টিফিকেট',
      certSub: 'কোর্স সম্পন্ন হলে টিচার আপনার সার্টিফিকেট ইস্যু করবেন এবং এখান থেকেই প্রিভিউ ও ডাউনলোড করতে পারবেন।',
      payHeading: 'পেমেন্ট রসিদ ও UTR ভেরিফিকেশন',
      paySub: 'GPay স্ক্যানারে পেমেন্ট করা কোর্স ফির তালিকা (SRIKRISHNA PAUL • krishnapaul9636-5@oksbi)।',
      profHeading: 'স্টুডেন্টের সম্পূর্ণ তথ্য (অ্যাডমিনের সাথে সিঙ্কড)',
      changePassHeading: '🔑 পাসওয়ার্ড পরিবর্তন করুন',
      changePassSub: '<code>000@lkj</code> ফরম্যাটে (সংখ্যা + চিহ্ন + অক্ষর, কমপক্ষে ৬ অক্ষর) নিজের পাসওয়ার্ড সেট করুন।',
      lblNewPortalPass: 'নতুন পাসওয়ার্ড (যেমন 000@lkj) *',
      btnUpdatePass: 'পাসওয়ার্ড আপডেট করুন ✅',
      placeHeading: 'শীর্ষ পার্টনার কোম্পানিতে জব প্লেসমেন্ট সহায়তা',
      placeDesc: 'প্র্যাকটিক্যাল প্রজেক্ট ও কোর্স শেষ হলে ইন্টারভিউ ও চাকরির সহায়তার জন্য Krishna Paul (<strong>8116908973</strong>)-এর সাথে যোগাযোগ করুন:'
    }
  };

  let config = { academyName: 'ProSkill Computer & AI Academy', payeeName: 'SRIKRISHNA PAUL', contactName: 'Krishna Paul', contactPhone: '8116908973', courses: DEFAULT_COURSES.map((c) => ({ ...c })) };
  let students = [];
  let currentStudentPassId = null;
  let activeExamCourseId = null;
  let lang = 'en';
  let db = null;
  let portalNoiseSuppression = true;
  let portalVideoQuality = 1080;
  const $ = (id) => document.getElementById(id);

  function showToast(msg) {
    const t = $('portalToast');
    t.textContent = msg;
    t.classList.remove('hidden');
    clearTimeout(t._timer);
    t._timer = setTimeout(() => t.classList.add('hidden'), 3200);
  }

  function escapeHtml(str) {
    return String(str || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function normalizePhone(raw) {
    const d = String(raw || '').replace(/\D/g, '');
    return d.length > 10 ? d.slice(-10) : d;
  }

  function normalizeId(raw) {
    return String(raw || '').replace(/\s+/g, '').toUpperCase();
  }

  function decodeBase64Json(encoded) {
    try {
      const b64 = encoded.replace(/-/g, '+').replace(/_/g, '/');
      const bin = atob(b64);
      const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0));
      return JSON.parse(new TextDecoder().decode(bytes));
    } catch (_e) {
      return null;
    }
  }

  async function hashPassword(plain) {
    const val = String(plain || '');
    if (window.crypto && window.crypto.subtle && window.isSecureContext) {
      const buf = await window.crypto.subtle.digest('SHA-256', new TextEncoder().encode(`proskill:${val}`));
      return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, '0')).join('');
    }
    let h = 2166136261;
    for (let i = 0; i < val.length; i += 1) {
      h ^= val.charCodeAt(i);
      h += (h << 1) + (h << 4) + (h << 7) + (h << 8) + (h << 24);
    }
    return `fbk-${(h >>> 0).toString(16)}`;
  }

  function validatePasswordFormat(pw) {
    const val = String(pw || '');
    return {
      len: val.length >= 6 && !/\s/.test(val),
      num: /[0-9]/.test(val),
      sym: /[^A-Za-z0-9\s]/.test(val),
      let: /[A-Za-z]/.test(val),
      valid: val.length >= 6 && !/\s/.test(val) && /[0-9]/.test(val) && /[^A-Za-z0-9\s]/.test(val) && /[A-Za-z]/.test(val)
    };
  }

  function updateRuleChips(containerId, pw) {
    const box = $(containerId);
    if (!box) return;
    const res = validatePasswordFormat(pw);
    ['len', 'num', 'sym', 'let'].forEach((k) => {
      const chip = box.querySelector(`[data-rule="${k}"]`);
      if (chip) chip.classList.toggle('ok', res[k]);
    });
  }

  function loadLocalData() {
    try {
      const savedCfg = JSON.parse(localStorage.getItem(STORAGE_KEYS.CONFIG) || 'null');
      if (savedCfg) {
        config = { ...config, ...savedCfg };
        if (Array.isArray(savedCfg.courses)) {
          config.courses = DEFAULT_COURSES.map((def) => {
            const found = savedCfg.courses.find((x) => x.id === def.id);
            return found ? { ...def, ...found } : def;
          });
        }
      }
      const savedStu = JSON.parse(localStorage.getItem(STORAGE_KEYS.STUDENTS) || '[]');
      if (Array.isArray(savedStu)) students = savedStu;
      const savedLang = localStorage.getItem(STORAGE_KEYS.LANG);
      if (savedLang === 'bn' || savedLang === 'en') lang = savedLang;
      const sess = localStorage.getItem(STORAGE_KEYS.PORTAL_SESSION);
      if (sess) currentStudentPassId = sess;
    } catch (_e) {
      // Ignore storage error
    }

    const hash = window.location.hash || '';
    if (hash.startsWith('#')) {
      const params = new URLSearchParams(hash.slice(1));
      const cfgToken = params.get('cfg');
      const passToken = params.get('pass');
      if (cfgToken) {
        const dec = decodeBase64Json(cfgToken);
        if (dec && typeof dec === 'object') {
          const { fb, courses, ...rest } = dec;
          config = { ...config, ...rest };
          if (Array.isArray(courses)) {
            config.courses = DEFAULT_COURSES.map((def) => {
              const found = courses.find((x) => x.id === def.id);
              return found ? { ...def, ...found } : def;
            });
          }
          localStorage.setItem(STORAGE_KEYS.CONFIG, JSON.stringify(config));
          if (fb && fb.apiKey) localStorage.setItem(STORAGE_KEYS.FIREBASE, JSON.stringify(fb));
        }
      }
      if (passToken) {
        const imp = decodeBase64Json(passToken);
        if (imp && imp.phone && imp.passId) {
          const idx = students.findIndex((s) => s.phone === imp.phone);
          const merged = idx >= 0
            ? {
                ...students[idx],
                ...imp,
                unlockedCourses: Array.from(new Set([...(students[idx].unlockedCourses || []), ...(imp.unlockedCourses || [])])),
                certificates: Array.isArray(imp.certificates) ? imp.certificates : (students[idx].certificates || []),
                examResults: imp.examResults || students[idx].examResults || {},
                payments: Array.isArray(imp.payments) && imp.payments.length ? imp.payments : (students[idx].payments || [])
              }
            : { payments: [], pendingCourses: [], certificates: [], examResults: {}, ...imp };
          if (idx >= 0) students[idx] = merged;
          else students.unshift(merged);
          localStorage.setItem(STORAGE_KEYS.STUDENTS, JSON.stringify(students));
          currentStudentPassId = merged.passId;
          localStorage.setItem(STORAGE_KEYS.PORTAL_SESSION, merged.passId);
          if (window.history && window.history.replaceState) {
            window.history.replaceState(null, '', window.location.pathname + window.location.search);
          }
        }
      }
    }
  }

  async function callSpaceAction(actionName, payload = {}, method = 'POST') {
    try {
      const res = await fetch(`/wp-json/spacepress/v1/actions/${encodeURIComponent(actionName)}`, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: method === 'GET' ? undefined : JSON.stringify(payload || {})
      });
      const json = await res.json().catch(() => null);
      if (!res.ok) {
        return { ok: false, status: res.status, error: (json && (json.message || json.detail)) || 'Server error' };
      }
      return { ok: true, data: json && json.data !== undefined ? json.data : json };
    } catch (err) {
      return { ok: false, error: err && err.message ? err.message : 'Network error' };
    }
  }

  function makePassKey(raw) {
    return String(raw || '').replace(/[^a-zA-Z0-9]/g, '').toUpperCase();
  }

  function saveStudentsLocal() {
    localStorage.setItem(STORAGE_KEYS.STUDENTS, JSON.stringify(students));
  }

  async function saveStudentRecord(stu) {
    const idx = students.findIndex((s) => s.phone === stu.phone);
    if (idx >= 0) students[idx] = stu;
    else students.unshift(stu);
    saveStudentsLocal();
    if (db) {
      try {
        await db.collection('students').doc(stu.phone).set(stu, { merge: true });
      } catch (err) {
        console.warn('Firestore student update error:', err);
      }
    }
  }

  function findStudentById(rawId) {
    const alpha = makePassKey(rawId);
    const phone = normalizePhone(rawId);
    return (
      students.find((s) => {
        const sk = makePassKey(s.passId);
        return (
          (alpha && (sk === alpha || (alpha.length === 8 && sk === `PASS${alpha}`))) ||
          (phone.length === 10 && s.phone === phone)
        );
      }) || null
    );
  }

  function isApproved(stu) {
    return Boolean(stu && (stu.status === 'approved' || stu.status === 'paid'));
  }

  function getCourse(cid) {
    return config.courses.find((c) => c.id === cid) || { id: cid, icon: '📘', name: cid, durationEn: '4 Weeks', durationBn: '৪ সপ্তাহ', classDays: 'Sat, Sun, Wed', classTime: '8:00 PM IST Onwards', classStatus: 'Scheduled', meetingUrl: 'https://meet.jit.si/ProSkill-Academy-LiveClass' };
  }

  function applyLanguage() {
    const dict = I18N[lang] || I18N.en;
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const k = el.getAttribute('data-i18n');
      if (dict[k]) el.innerHTML = dict[k];
    });
    $('portalLangBtn').textContent = lang === 'en' ? '🌐 বাংলা / EN' : '🌐 EN / বাংলা';
    localStorage.setItem(STORAGE_KEYS.LANG, lang);
    renderDashboard();
  }

  function renderCertificateCanvas(stu, cert) {
    const canvas = $('certCanvas');
    const ctx = canvas.getContext('2d');
    const W = canvas.width;
    const H = canvas.height;

    // Background
    const bgGrad = ctx.createLinearGradient(0, 0, W, H);
    bgGrad.addColorStop(0, '#fffdf7');
    bgGrad.addColorStop(1, '#fef6e4');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, W, H);

    // Outer navy frame & inner gold frame
    ctx.strokeStyle = '#060d1f';
    ctx.lineWidth = 24;
    ctx.strokeRect(32, 32, W - 64, H - 64);

    ctx.strokeStyle = '#d97706';
    ctx.lineWidth = 6;
    ctx.strokeRect(64, 64, W - 128, H - 128);

    ctx.strokeStyle = '#10b981';
    ctx.lineWidth = 2;
    ctx.strokeRect(78, 78, W - 156, H - 156);

    // Top Academy Title
    ctx.textAlign = 'center';
    ctx.fillStyle = '#059669';
    ctx.font = 'bold 26px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('OFFICIAL COURSE COMPLETION CERTIFICATE', W / 2, 165);

    ctx.fillStyle = '#060d1f';
    ctx.font = '800 50px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(config.academyName || 'ProSkill Computer & AI Academy', W / 2, 232);

    ctx.fillStyle = '#475569';
    ctx.font = '600 24px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('THIS IS PROUDLY PRESENTED TO', W / 2, 330);

    // Student Name
    ctx.fillStyle = '#1d4ed8';
    ctx.font = '800 66px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(stu.name || 'Student', W / 2, 425);

    // Underline
    ctx.strokeStyle = '#cbd5e1';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(W / 2 - 360, 452);
    ctx.lineTo(W / 2 + 360, 452);
    ctx.stroke();

    ctx.fillStyle = '#334155';
    ctx.font = '600 24px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(`Student ID: ${stu.passId}`, W / 2, 495);

    ctx.fillStyle = '#0f172a';
    ctx.font = '500 28px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('for successfully completing practical Basic-to-Advance training in', W / 2, 575);

    // Course Name
    ctx.fillStyle = '#059669';
    ctx.font = '800 48px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(cert.courseName, W / 2, 650);

    ctx.fillStyle = '#475569';
    ctx.font = '700 24px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(`Duration: ${cert.duration || '6 Weeks'}   •   Grade: ${cert.grade || 'A+ Distinction'}`, W / 2, 705);

    // Seal badge center-bottom
    ctx.beginPath();
    ctx.arc(W / 2, 855, 62, 0, Math.PI * 2);
    ctx.fillStyle = '#059669';
    ctx.fill();
    ctx.lineWidth = 5;
    ctx.strokeStyle = '#fbbf24';
    ctx.stroke();
    ctx.fillStyle = '#ffffff';
    ctx.font = '800 20px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('VERIFIED', W / 2, 852);
    ctx.font = '700 16px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('PROSKILL', W / 2, 878);

    // Left metadata (Date + Cert ID)
    ctx.textAlign = 'left';
    ctx.fillStyle = '#0f172a';
    ctx.font = '700 22px "Plus Jakarta Sans", sans-serif';
    const dateStr = cert.issuedAt ? new Date(cert.issuedAt).toLocaleDateString('en-IN', { year: 'numeric', month: 'short', day: 'numeric' }) : 'Issued';
    ctx.fillText(`Issue Date: ${dateStr}`, 130, 860);
    ctx.fillStyle = '#475569';
    ctx.font = '600 19px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(`Certificate No: ${cert.certId}`, 130, 898);

    // Right signature
    ctx.textAlign = 'right';
    ctx.fillStyle = '#1d4ed8';
    ctx.font = 'italic 700 34px Georgia, serif';
    ctx.fillText(cert.issuedBy || 'Krishna Paul', W - 130, 845);
    ctx.strokeStyle = '#64748b';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(W - 430, 860);
    ctx.lineTo(W - 130, 860);
    ctx.stroke();
    ctx.fillStyle = '#475569';
    ctx.font = '700 19px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('Lead Instructor • ProSkill Academy (8116908973)', W - 130, 898);

    return canvas.toDataURL('image/png');
  }

  function downloadCertificatePng(stu, cert) {
    const dataUrl = renderCertificateCanvas(stu, cert);
    const link = document.createElement('a');
    const safeCourse = String(cert.courseName || 'Course').replace(/[^A-Za-z0-9]+/g, '-');
    link.href = dataUrl;
    link.download = `ProSkill-Certificate-${stu.passId}-${safeCourse}.png`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    showToast(`Certificate downloaded (${cert.certId})!`);
  }

  function printCertificate(stu, cert) {
    const dataUrl = renderCertificateCanvas(stu, cert);
    const win = window.open('', '_blank', 'width=1000,height=740');
    if (!win) {
      downloadCertificatePng(stu, cert);
      return;
    }
    win.document.write(`<!DOCTYPE html><html><head><title>Certificate - ${escapeHtml(stu.name)}</title><style>body{margin:0;display:grid;place-items:center;min-height:100vh;background:#f8fafc;}img{max-width:96%;height:auto;box-shadow:0 12px 30px rgba(0,0,0,0.2);}@media print{body{background:#fff;}img{max-width:100%;box-shadow:none;}}</style></head><body><img src="${dataUrl}" onload="window.print()" /></body></html>`);
    win.document.close();
  }

  function renderDashboard() {
    const stu = currentStudentPassId ? findStudentById(currentStudentPassId) : null;
    if (!stu) {
      $('portalAuthView').classList.remove('hidden');
      $('portalDashView').classList.add('hidden');
      $('portalLogoutBtn').classList.add('hidden');
      return;
    }

    $('portalAuthView').classList.add('hidden');
    $('portalDashView').classList.remove('hidden');
    $('portalLogoutBtn').classList.remove('hidden');

    const isBn = lang === 'bn';
    const approved = isApproved(stu);
    const rejected = stu.status === 'rejected';
    const unlocked = Array.isArray(stu.unlockedCourses) ? stu.unlockedCourses : [];
    const pending = Array.isArray(stu.pendingCourses) ? stu.pendingCourses : [];
    const certs = Array.isArray(stu.certificates) ? stu.certificates : [];
    const examResults = stu.examResults && typeof stu.examResults === 'object' ? stu.examResults : {};
    const payments = Array.isArray(stu.payments) ? stu.payments : [];
    const totalPaid = payments.reduce((sum, p) => sum + (Number(p.feePaid) || 0), 0);

    $('dashAvatar').textContent = (stu.name || 'S').trim().charAt(0).toUpperCase();
    $('dashStudentId').textContent = stu.passId;
    $('dashStudentName').textContent = isBn ? `স্বাগতম, ${stu.name}!` : `Welcome, ${stu.name}!`;
    const joinStr = stu.joinedAt ? new Date(stu.joinedAt).toLocaleDateString('en-IN') : '—';
    $('dashStudentMeta').textContent = `📞 ${stu.phone} • 📍 ${stu.address || 'Not provided'} • Joined: ${joinStr}`;

    const badge = $('dashStatusBadge');
    const banner = $('dashStatusBanner');
    banner.classList.add('hidden');
    banner.classList.remove('rejected');
    if (rejected) {
      badge.textContent = isBn ? 'রিজেক্টেড' : 'Rejected';
      badge.className = 'status-pill rejected';
      banner.textContent = isBn
        ? '⛔ আপনার অ্যাক্সেস টিচার দ্বারা বাতিল/রিজেক্ট করা হয়েছে। অনুগ্রহ করে Krishna Paul (8116908973)-এর সাথে যোগাযোগ করুন।'
        : '⛔ Your account status is currently Rejected. Please contact Krishna Paul (8116908973).';
      banner.classList.remove('hidden');
      banner.classList.add('rejected');
    } else if (!approved) {
      badge.textContent = isBn ? '⏳ Approval বাকি' : '⏳ Pending Approval';
      badge.className = 'status-pill pending';
      banner.textContent = isBn
        ? '⏳ আপনার পেমেন্ট তথ্য টিচারের কাছে পাঠানো হয়েছে। Approval হলেই লাইভ ক্লাসরুম আনলক হবে।'
        : '⏳ Your payment is pending Teacher Approval. Live Classroom buttons will unlock once Krishna Paul approves your pass.';
      banner.classList.remove('hidden');
    } else {
      badge.textContent = isBn ? '✅ Approved' : '✅ Approved';
      badge.className = 'status-pill';
    }

    $('kpiCourseCount').textContent = String(unlocked.length);
    $('kpiCertCount').textContent = String(certs.length);
    $('kpiTotalPaid').textContent = `₹${totalPaid}`;
    if ($('certTabBadge')) $('certTabBadge').textContent = String(certs.length);

    // Courses Grid
    const courseCards = [];
    const examCards = [];
    const issuedIds = new Set(certs.map((c) => c.courseId));

    if (approved) {
      unlocked.forEach((cid) => {
        const c = getCourse(cid);
        const dur = isBn ? (c.durationBn || c.durationEn) : c.durationEn;
        const ex = examResults[cid];
        const hasCert = issuedIds.has(cid);
        let examActionHtml = `<button type="button" class="btn-outline-card" data-take-exam="${escapeHtml(c.id)}">📝 ${isBn ? 'ফাইনাল পরীক্ষা দিন' : 'Take Final Exam'}</button>`;
        let examStatusBadge = `<span class="c-badge-pending">${isBn ? '📝 পরীক্ষা বাকি' : '📝 Exam Not Taken'}</span>`;

        if (hasCert) {
          examStatusBadge = `<span class="c-badge-unlocked">🏆 ${isBn ? 'সার্টিফিকেট Approved' : 'Certificate Approved'}</span>`;
          examActionHtml = `<button type="button" class="btn-primary-sm w-full" data-goto-certs="1">🎓 ${isBn ? 'সার্টিফিকেট দেখুন / ডাউনলোড' : 'View / Download Certificate'}</button>`;
        } else if (ex && ex.passed) {
          examStatusBadge = `<span class="c-badge-exam-pending">⏳ ${isBn ? `পাস (${ex.percent}%) — অ্যাডমিন Approval বাকি` : `Passed (${ex.percent}%) — Admin Approval Pending`}</span>`;
          examActionHtml = `<button type="button" class="btn-outline-card" disabled>⏳ ${isBn ? 'টিচার Approval-এর অপেক্ষায়' : 'Awaiting Teacher Approval'}</button>`;
        } else if (ex && !ex.passed) {
          examStatusBadge = `<span class="c-badge-exam-fail">❌ ${isBn ? `স্কোর ${ex.percent}% (কমপক্ষে ৬০% প্রয়োজন)` : `Score ${ex.percent}% (Need 60% to Pass)`}</span>`;
          examActionHtml = `<button type="button" class="btn-outline-card" data-take-exam="${escapeHtml(c.id)}">🔄 ${isBn ? 'পুনরায় পরীক্ষা দিন' : 'Retake Final Exam'}</button>`;
        }

        courseCards.push(`
          <article class="c-card">
            <div class="c-top"><span class="c-icon">${c.icon}</span><span class="c-dur">⏱️ ${escapeHtml(dur)}</span></div>
            <span class="c-badge-unlocked">${isBn ? '✅ আনলক করা হয়েছে (₹0 ফ্রি)' : '✅ Unlocked (₹0 Free Joins)'}</span>
            <h3>${escapeHtml(c.name)}</h3>
            <div class="c-meta">🗓️ ${escapeHtml(c.classDays)} • ⏰ ${escapeHtml(c.classTime)} (${escapeHtml(c.classStatus)})</div>
            <div class="c-actions-col">
              <button type="button" class="btn-emerald w-full" data-join-live="${escapeHtml(c.id)}">🎥 ${isBn ? 'লাইভ ক্লাসরুমে ঢুকুন' : 'Join Live Classroom'}</button>
              ${examActionHtml}
            </div>
          </article>
        `);

        examCards.push(`
          <article class="c-card">
            <div class="c-top"><span class="c-icon">${c.icon}</span><span class="c-dur">⏱️ ${escapeHtml(dur)}</span></div>
            ${examStatusBadge}
            <h3>${escapeHtml(c.name)}</h3>
            <div class="c-meta">${isBn ? '৫টি প্রশ্ন • পাস মার্ক: ৬০% (৩/৫)' : '5 Questions • Pass Mark: 60% (3/5)'}</div>
            <div class="c-actions-col">${examActionHtml}</div>
          </article>
        `);
      });
    }
    pending.forEach((cid) => {
      const c = getCourse(cid);
      const dur = isBn ? (c.durationBn || c.durationEn) : c.durationEn;
      courseCards.push(`
        <article class="c-card">
          <div class="c-top"><span class="c-icon">${c.icon}</span><span class="c-dur">⏱️ ${escapeHtml(dur)}</span></div>
          <span class="c-badge-pending">${isBn ? '⏳ Approval-এর অপেক্ষায়' : '⏳ Pending Teacher Approval'}</span>
          <h3>${escapeHtml(c.name)}</h3>
          <div class="c-meta">🗓️ ${escapeHtml(c.classDays)} • ⏰ ${escapeHtml(c.classTime)}</div>
        </article>
      `);
    });
    $('dashCoursesGrid').innerHTML = courseCards.length
      ? courseCards.join('')
      : `<div class="panel-card"><p class="muted">${isBn ? 'এখনও কোনো কোর্স যোগ করা হয়নি।' : 'No courses enrolled yet.'}</p></div>`;
    if ($('examsGrid')) {
      $('examsGrid').innerHTML = examCards.length
        ? examCards.join('')
        : `<div class="panel-card"><p class="muted">${isBn ? 'প্রথমে কোর্স অনুমোদিত (Approved) হলে পরীক্ষা দিতে পারবেন।' : 'Exams unlock once your course pass is approved by the Teacher.'}</p></div>`;
    }

    // Certificates Panel
    if (certs.length) {
      $('certificatesGrid').innerHTML = certs
        .map((cert) => {
          const dt = cert.issuedAt ? new Date(cert.issuedAt).toLocaleDateString('en-IN', { year: 'numeric', month: 'short', day: 'numeric' }) : 'Issued';
          return `
            <div class="cert-visual-card">
              <div class="cert-inner-border">
                <div class="cert-top-tag">🏆 OFFICIAL COMPLETION CERTIFICATE</div>
                <div class="cert-academy-title">${escapeHtml(config.academyName || 'ProSkill Computer & AI Academy')}</div>
                <div class="cert-recipient-label">${isBn ? 'সার্টিফিকেট প্রাপক' : 'Presented To'}</div>
                <div class="cert-student-name">${escapeHtml(stu.name)}</div>
                <div class="cert-recipient-label">ID: ${escapeHtml(stu.passId)}</div>
                <div class="cert-course-title">${escapeHtml(cert.courseName)} (${escapeHtml(cert.duration || '')})</div>
                <div class="cert-recipient-label">Grade: <strong>${escapeHtml(cert.grade || 'A+ Distinction')}</strong></div>
                <div class="cert-meta-row">
                  <span>Cert ID: <strong>${escapeHtml(cert.certId)}</strong></span>
                  <span>Date: <strong>${escapeHtml(dt)}</strong></span>
                </div>
              </div>
              <div class="cert-actions">
                <button type="button" class="btn-emerald" data-dl-cert="${escapeHtml(cert.certId)}">⬇️ ${isBn ? 'ডাউনলোড (PNG)' : 'Download PNG'}</button>
                <button type="button" class="btn-primary-sm" data-print-cert="${escapeHtml(cert.certId)}">🖨️ ${isBn ? 'প্রিন্ট / PDF' : 'Print / PDF'}</button>
              </div>
            </div>
          `;
        })
        .join('');
    } else {
      $('certificatesGrid').innerHTML = `
        <div class="panel-card">
          <h3>🎓 ${isBn ? 'এখনও কোনো সার্টিফিকেট ইস্যু হয়নি' : 'No Certificates Issued Yet'}</h3>
          <p class="muted">${isBn ? 'কোর্স সম্পূর্ণ হলে টিচার অ্যাডমিন প্যানেল থেকে আপনার সার্টিফিকেট ইস্যু করবেন এবং এখান থেকেই ডাউনলোড করতে পারবেন।' : 'When you finish a course, your Teacher issues your official certificate from Teacher Admin and it unlocks right here for download.'}</p>
        </div>
      `;
    }

    const awaiting = unlocked.filter((cid) => !issuedIds.has(cid));
    $('inProgressCertList').innerHTML = awaiting.length
      ? `<h3>${isBn ? 'পরীক্ষা ও অ্যাডমিন সার্টিফিকেট Approval:' : 'Exam & Admin Certificate Approval Status:'}</h3>` +
        awaiting
          .map((cid) => {
            const c = getCourse(cid);
            const ex = examResults[cid];
            if (ex && ex.passed) {
              return `<div class="inprog-row"><strong>${c.icon} ${escapeHtml(c.name)}</strong><span class="c-badge-exam-pending">⏳ ${isBn ? `পরীক্ষায় পাস (${ex.percent}%) — Teacher Admin Approval-এর অপেক্ষায়` : `Exam Passed (${ex.percent}%) — Waiting for Teacher Admin Approval`}</span></div>`;
            }
            return `<div class="inprog-row"><strong>${c.icon} ${escapeHtml(c.name)}</strong><button type="button" class="btn-primary-sm" data-take-exam="${escapeHtml(cid)}">📝 ${isBn ? 'সার্টিফিকেটের জন্য পরীক্ষা দিন' : 'Take Exam to Apply'}</button></div>`;
          })
          .join('')
      : '';

    // Payments Table
    $('paymentsTableBody').innerHTML = payments.length
      ? payments
          .map((p) => {
            const dt = p.paidAt ? new Date(p.paidAt).toLocaleDateString('en-IN') : '—';
            const st = approved ? (isBn ? '✅ অনুমোদিত' : '✅ Approved') : (isBn ? '⏳ পেন্ডিং' : '⏳ Pending');
            return `<tr><td>${escapeHtml(dt)}</td><td>${escapeHtml(p.courseName)}</td><td><strong>₹${Number(p.feePaid || 0)}</strong></td><td><code>${escapeHtml(p.utr || '—')}</code></td><td>${st}</td></tr>`;
          })
          .join('')
      : `<tr><td colspan="5" style="text-align:center;color:#64748b;">No payment records found.</td></tr>`;

    // Profile KV
    $('profileDetailsList').innerHTML = [
      ['Student Login ID', stu.passId],
      ['Full Name', stu.name],
      ['Mobile Number', stu.phone],
      ['Address / City', stu.address || '—'],
      ['Email', stu.email || '—'],
      ['Portal Password', stu.portalPasswordHash ? '✅ Custom Password Set' : '⚠️ Not set yet'],
      ['Account Status', approved ? 'Approved' : stu.status || 'Pending'],
      ['Mentor Helpline', `${config.contactName || 'Krishna Paul'} (${config.contactPhone || '8116908973'})`]
    ]
      .map(([k, v]) => `<div class="kv-item"><span>${escapeHtml(k)}</span><strong>${escapeHtml(v)}</strong></div>`)
      .join('');
  }

  async function initOptionalFirebase() {
    let fbCfg = null;
    try {
      fbCfg = JSON.parse(localStorage.getItem(STORAGE_KEYS.FIREBASE) || 'null');
    } catch (_e) {
      fbCfg = null;
    }
    if (!fbCfg || !fbCfg.apiKey || !fbCfg.projectId) return;

    const loadScript = (src) =>
      new Promise((resolve, reject) => {
        if (document.querySelector(`script[src="${src}"]`)) return resolve();
        const s = document.createElement('script');
        s.src = src;
        s.onload = resolve;
        s.onerror = reject;
        document.head.appendChild(s);
      });

    try {
      await loadScript('https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js');
      await loadScript('https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore-compat.js');
      if (!window.firebase.apps.length) window.firebase.initializeApp(fbCfg);
      db = window.firebase.firestore();
      db.collection('students').onSnapshot((snap) => {
        const list = [];
        snap.forEach((d) => list.push(d.data()));
        students = list;
        saveStudentsLocal();
        renderDashboard();
      });
    } catch (_e) {
      db = null;
    }
  }

  function bindEvents() {
    $('portalLangBtn').addEventListener('click', () => {
      lang = lang === 'en' ? 'bn' : 'en';
      applyLanguage();
    });

    document.querySelectorAll('[data-auth-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('[data-auth-tab]').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        const target = btn.getAttribute('data-auth-tab');
        $('portalLoginForm').classList.toggle('hidden', target !== 'loginPane');
        $('portalSetupForm').classList.toggle('hidden', target !== 'setupPane');
      });
    });

    $('goToSetupHintBtn').addEventListener('click', () => {
      $('setupStudentId').value = $('loginStudentId').value.trim();
      $('tabSetupBtn').click();
    });

    document.querySelectorAll('[data-toggle-eye]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const inp = $(btn.getAttribute('data-toggle-eye'));
        if (inp) inp.type = inp.type === 'password' ? 'text' : 'password';
      });
    });

    $('setupPassword').addEventListener('input', (e) => updateRuleChips('setupPassRules', e.target.value));
    $('newPortalPass').addEventListener('input', (e) => updateRuleChips('changePassRules', e.target.value));

    $('portalLoginForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      loadLocalData();
      const errEl = $('loginErrorMsg');
      errEl.classList.add('hidden');
      $('goToSetupHintBtn').classList.add('hidden');

      const rawSid = $('loginStudentId').value.trim();
      const pw = $('loginPassword').value;
      const enteredHash = await hashPassword(pw);

      // Try Spacefast Cloud DB login first so Student IDs created by Teacher on any device work!
      let stu = null;
      const cloudRes = await callSpaceAction('portalLogin', { lookup: rawSid, passwordHash: enteredHash });
      if (cloudRes.ok && cloudRes.data) {
        if (cloudRes.data.ok && cloudRes.data.student) {
          stu = cloudRes.data.student;
          await saveStudentRecord(stu);
          currentStudentPassId = stu.passId;
          localStorage.setItem(STORAGE_KEYS.PORTAL_SESSION, stu.passId);
          renderDashboard();
          showToast(lang === 'bn' ? `স্বাগতম ${stu.name}!` : `Welcome back, ${stu.name}!`);
          return;
        }
        if (cloudRes.data.errorCode === 'no_password') {
          if (cloudRes.data.student) $('setupStudentId').value = cloudRes.data.student.passId || rawSid;
          errEl.textContent = lang === 'bn'
            ? 'এই Student ID-র পাসওয়ার্ড এখনও তৈরি করা হয়নি। নিচের বাটনে ক্লিক করে নিজের পাসওয়ার্ড সেট করুন।'
            : 'No portal password is set for this Student ID yet. Create your own password now!';
          errEl.classList.remove('hidden');
          $('goToSetupHintBtn').classList.remove('hidden');
          return;
        }
        if (cloudRes.data.errorCode === 'wrong_password') {
          errEl.textContent = lang === 'bn'
            ? 'ভুল পাসওয়ার্ড! আবার চেষ্টা করুন বা "Set / Reset Password" ট্যাব ব্যবহার করুন।'
            : 'Incorrect password! Please try again or reset it in "Set / Reset Password".';
          errEl.classList.remove('hidden');
          return;
        }
      }

      // Offline / localStorage fallback
      stu = findStudentById(rawSid);
      if (!stu) {
        errEl.textContent = lang === 'bn'
          ? 'এই Student ID পাওয়া যায়নি। কোর্স বুকিং করুন অথবা Krishna Paul (8116908973)-এর সাথে যোগাযোগ করুন।'
          : 'No student found with this Student ID. Please book a course or contact Krishna Paul (8116908973).';
        errEl.classList.remove('hidden');
        return;
      }

      if (!stu.portalPasswordHash) {
        errEl.textContent = lang === 'bn'
          ? 'এই Student ID-র পাসওয়ার্ড এখনও তৈরি করা হয়নি। নিচের বাটনে ক্লিক করে নিজের পাসওয়ার্ড সেট করুন।'
          : 'No portal password is set for this Student ID yet. Create your own password now!';
        errEl.classList.remove('hidden');
        $('goToSetupHintBtn').classList.remove('hidden');
        return;
      }

      if (enteredHash !== stu.portalPasswordHash) {
        errEl.textContent = lang === 'bn'
          ? 'ভুল পাসওয়ার্ড! আবার চেষ্টা করুন বা "Set / Reset Password" ট্যাব ব্যবহার করুন।'
          : 'Incorrect password! Please try again or reset it in "Set / Reset Password".';
        errEl.classList.remove('hidden');
        return;
      }

      currentStudentPassId = stu.passId;
      localStorage.setItem(STORAGE_KEYS.PORTAL_SESSION, stu.passId);
      renderDashboard();
      showToast(lang === 'bn' ? `স্বাগতম ${stu.name}!` : `Welcome back, ${stu.name}!`);
    });

    $('portalSetupForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      loadLocalData();
      const errEl = $('setupErrorMsg');
      errEl.classList.add('hidden');

      const rawSid = $('setupStudentId').value.trim();
      const phone = normalizePhone($('setupPhone').value);
      const pw = $('setupPassword').value;
      const cpw = $('setupConfirmPass').value;

      const check = validatePasswordFormat(pw);
      if (!check.valid) {
        errEl.textContent = lang === 'bn'
          ? 'পাসওয়ার্ডটি অবশ্যই 000@lkj ফরম্যাটে হতে হবে (সংখ্যা + @/#/$ চিহ্ন + অক্ষর, কমপক্ষে ৬ অক্ষর, স্পেস ছাড়া)।'
          : 'Password must follow the format like 000@lkj (at least 6 chars, with numbers, @/#/$ symbol & letters, no spaces).';
        errEl.classList.remove('hidden');
        return;
      }
      if (pw !== cpw) {
        errEl.textContent = lang === 'bn' ? 'দুইবারের পাসওয়ার্ড মেলেনি।' : 'Passwords do not match.';
        errEl.classList.remove('hidden');
        return;
      }

      const newHash = await hashPassword(pw);
      const cloudSet = await callSpaceAction('portalSetPassword', {
        lookup: rawSid,
        phone,
        newPasswordHash: newHash
      });

      let stu = null;
      if (cloudSet.ok && cloudSet.data && cloudSet.data.student) {
        stu = cloudSet.data.student;
        await saveStudentRecord(stu);
      } else if (!cloudSet.status || cloudSet.status >= 500) {
        stu = findStudentById(rawSid);
        if (!stu || normalizePhone(stu.phone) !== phone) {
          stu = null;
        } else {
          stu.portalPasswordHash = newHash;
          await saveStudentRecord(stu);
        }
      }

      if (!stu) {
        errEl.textContent = lang === 'bn'
          ? 'Student ID এবং রেজিস্টার্ড মোবাইল নম্বর মিলছে না!'
          : 'Student ID and Registered Mobile Number do not match.';
        errEl.classList.remove('hidden');
        return;
      }

      currentStudentPassId = stu.passId;
      localStorage.setItem(STORAGE_KEYS.PORTAL_SESSION, stu.passId);
      $('portalSetupForm').reset();
      renderDashboard();
      showToast(lang === 'bn' ? 'পাসওয়ার্ড সেট হয়েছে ও পোর্টালে লগইন সম্পন্ন!' : 'Password saved & logged into Student Portal!');
    });

    $('changePasswordForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      const msgEl = $('changePassMsg');
      msgEl.classList.add('hidden');
      msgEl.classList.remove('ok-banner');

      const stu = currentStudentPassId ? findStudentById(currentStudentPassId) : null;
      if (!stu) return;

      const pw = $('newPortalPass').value;
      const cpw = $('confirmNewPortalPass').value;
      if (!validatePasswordFormat(pw).valid) {
        msgEl.textContent = lang === 'bn'
          ? 'পাসওয়ার্ডটি 000@lkj ফরম্যাটে হতে হবে (সংখ্যা + চিহ্ন + অক্ষর, কমপক্ষে ৬ অক্ষর)।'
          : 'Password must match format like 000@lkj (6+ chars, numbers + symbol + letters).';
        msgEl.classList.remove('hidden');
        return;
      }
      if (pw !== cpw) {
        msgEl.textContent = lang === 'bn' ? 'পাসওয়ার্ড মেলেনি।' : 'Passwords do not match.';
        msgEl.classList.remove('hidden');
        return;
      }

      const newHash = await hashPassword(pw);
      const cloudSet = await callSpaceAction('portalSetPassword', {
        lookup: stu.passId,
        phone: stu.phone,
        newPasswordHash: newHash
      });
      stu.portalPasswordHash = newHash;
      await saveStudentRecord(cloudSet.ok && cloudSet.data && cloudSet.data.student ? cloudSet.data.student : stu);
      $('changePasswordForm').reset();
      updateRuleChips('changePassRules', '');
      msgEl.textContent = lang === 'bn' ? '✅ আপনার নতুন পাসওয়ার্ড সেভ হয়েছে!' : '✅ Password updated successfully!';
      msgEl.classList.add('ok-banner');
      msgEl.classList.remove('hidden');
      renderDashboard();
    });

    document.querySelectorAll('[data-dash-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('[data-dash-tab]').forEach((b) => b.classList.remove('active'));
        document.querySelectorAll('.dash-panel').forEach((p) => p.classList.remove('active'));
        btn.classList.add('active');
        $(btn.getAttribute('data-dash-tab')).classList.add('active');
      });
    });

    function openCourseExam(cid) {
      const stu = currentStudentPassId ? findStudentById(currentStudentPassId) : null;
      if (!stu || !isApproved(stu)) return;
      const questions = COURSE_EXAMS[cid] || COURSE_EXAMS.excel;
      const course = getCourse(cid);
      activeExamCourseId = cid;

      $('examModalTitle').textContent = `${course.icon} ${course.name} — Final Assessment`;
      $('examValidationMsg').classList.add('hidden');
      $('examQuizForm').classList.remove('hidden');
      $('examResultView').classList.add('hidden');

      $('examQuestionsWrap').innerHTML = questions
        .map(
          (item, qIdx) => `
            <div class="exam-q-card">
              <div class="exam-q-title">${qIdx + 1}. ${escapeHtml(item.q)}</div>
              <div class="exam-opts">
                ${item.opts
                  .map(
                    (opt, oIdx) => `
                      <label class="exam-opt">
                        <input type="radio" name="exam_q_${qIdx}" value="${oIdx}" />
                        <span>${escapeHtml(opt)}</span>
                      </label>
                    `
                  )
                  .join('')}
              </div>
            </div>
          `
        )
        .join('');

      $('portalExamModal').classList.remove('hidden');
    }

    const handlePortalActionClick = (e) => {
      const liveBtn = e.target.closest('[data-join-live]');
      if (liveBtn) {
        const stu = currentStudentPassId ? findStudentById(currentStudentPassId) : null;
        if (!stu || !isApproved(stu)) return;
        const c = getCourse(liveBtn.getAttribute('data-join-live'));
        const base = c.meetingUrl || 'https://meet.jit.si/ProSkill-Academy-LiveClass';
        $('portalClassTitle').textContent = `${c.icon} ${c.name}`;
        if ($('portalToggleNoiseBtn')) {
          $('portalToggleNoiseBtn').textContent = portalNoiseSuppression ? '🔇 AI Voice Filter: ON' : '🔊 AI Voice Filter: OFF';
          $('portalToggleNoiseBtn').classList.toggle('btn-av-active', portalNoiseSuppression);
        }
        if ($('portalVideoQualitySelect')) $('portalVideoQualitySelect').value = String(portalVideoQuality);
        $('portalClassroomModal').classList.remove('hidden');

        if (window.ProSkillClassroomAV) {
          window.ProSkillClassroomAV.mountClassroom({
            containerEl: $('portalClassFrameWrap'),
            fallbackLinkEl: $('portalExternalClassLink'),
            statusEl: $('portalAvStatus'),
            baseUrl: base,
            displayName: stu.name || 'Student',
            isTeacher: false,
            qualityRes: portalVideoQuality,
            noiseSuppression: portalNoiseSuppression
          });
        } else {
          const sep = base.includes('#') ? '&' : '#';
          const embed = `${base}${sep}userInfo.displayName="${encodeURIComponent(stu.name || 'Student')}"&config.prejoinPageEnabled=false`;
          $('portalExternalClassLink').href = base;
          $('portalClassFrameWrap').innerHTML = `<iframe src="${escapeHtml(embed)}" allow="camera; microphone; display-capture; fullscreen; autoplay" allowfullscreen title="Live Classroom"></iframe>`;
        }
        return;
      }
      const examBtn = e.target.closest('[data-take-exam]');
      if (examBtn) {
        openCourseExam(examBtn.getAttribute('data-take-exam'));
        return;
      }
      const certNavBtn = e.target.closest('[data-goto-certs]');
      if (certNavBtn) {
        const tabBtn = document.querySelector('[data-dash-tab="panelCertificates"]');
        if (tabBtn) tabBtn.click();
      }
    };

    $('dashCoursesGrid').addEventListener('click', handlePortalActionClick);
    if ($('examsGrid')) $('examsGrid').addEventListener('click', handlePortalActionClick);
    $('inProgressCertList').addEventListener('click', handlePortalActionClick);

    $('closeExamModalBtn').addEventListener('click', () => $('portalExamModal').classList.add('hidden'));
    $('examDoneBtn').addEventListener('click', () => $('portalExamModal').classList.add('hidden'));
    $('examRetakeBtn').addEventListener('click', () => {
      if (activeExamCourseId) openCourseExam(activeExamCourseId);
    });

    $('examQuizForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      const stu = currentStudentPassId ? findStudentById(currentStudentPassId) : null;
      if (!stu || !activeExamCourseId) return;

      const questions = COURSE_EXAMS[activeExamCourseId] || COURSE_EXAMS.excel;
      let score = 0;
      for (let i = 0; i < questions.length; i += 1) {
        const picked = document.querySelector(`input[name="exam_q_${i}"]:checked`);
        if (!picked) {
          $('examValidationMsg').textContent = lang === 'bn'
            ? `অনুগ্রহ করে সব ${questions.length}টি প্রশ্নের উত্তর দিন।`
            : `Please answer all ${questions.length} questions before submitting.`;
          $('examValidationMsg').classList.remove('hidden');
          return;
        }
        if (Number(picked.value) === questions[i].ans) score += 1;
      }

      const percent = Math.round((score / questions.length) * 100);
      const passed = percent >= 60;
      const course = getCourse(activeExamCourseId);

      const examResults = stu.examResults && typeof stu.examResults === 'object' ? { ...stu.examResults } : {};
      examResults[activeExamCourseId] = {
        courseId: activeExamCourseId,
        courseName: course.name,
        score,
        total: questions.length,
        percent,
        passed,
        attemptedAt: new Date().toISOString(),
        approvalStatus: passed ? 'pending_approval' : 'failed'
      };
      stu.examResults = examResults;
      const examRes = await callSpaceAction('submitStudentExam', {
        passId: stu.passId,
        passwordHash: stu.portalPasswordHash || '',
        courseId: activeExamCourseId,
        examResultJson: JSON.stringify(examResults[activeExamCourseId])
      });
      if (examRes.ok && examRes.data && examRes.data.student) {
        await saveStudentRecord(examRes.data.student);
      } else {
        await saveStudentRecord(stu);
      }

      $('examQuizForm').classList.add('hidden');
      $('examResultView').classList.remove('hidden');

      if (passed) {
        $('examResultIcon').textContent = '🎉';
        $('examResultTitle').textContent = lang === 'bn'
          ? `অভিনন্দন! আপনি পরীক্ষায় পাস করেছেন (${score}/${questions.length} — ${percent}%)`
          : `Congratulations! Exam Passed (${score}/${questions.length} — ${percent}%)`;
        $('examResultDesc').textContent = lang === 'bn'
          ? 'আপনার পরীক্ষার ফলাফল Teacher Admin প্যানেলে পাঠানো হয়েছে। Krishna Paul সার্টিফিকেট Approve করলেই ডাউনলোড করতে পারবেন!'
          : 'Your passed exam result has been submitted to Teacher Admin. Once Krishna Paul approves your Certificate, it will unlock for PNG/PDF download!';
        $('examRetakeBtn').classList.add('hidden');
      } else {
        $('examResultIcon').textContent = '📘';
        $('examResultTitle').textContent = lang === 'bn'
          ? `স্কোর: ${score}/${questions.length} (${percent}%) — পাস মার্ক ৬০%`
          : `Score: ${score}/${questions.length} (${percent}%) — Minimum 60% Required`;
        $('examResultDesc').textContent = lang === 'bn'
          ? 'চিন্তা নেই! আরেকবার প্রস্তুতি নিয়ে পুনরায় পরীক্ষা দিন এবং সার্টিফিকেট Approval-এর জন্য আবেদন করুন।'
          : 'Don’t worry! Review your course notes and retake the exam anytime to qualify for Admin Certificate Approval.';
        $('examRetakeBtn').classList.remove('hidden');
      }

      renderDashboard();
    });

    $('closePortalClassBtn').addEventListener('click', () => {
      if (window.ProSkillClassroomAV) {
        window.ProSkillClassroomAV.unmountClassroom($('portalClassFrameWrap'));
      } else {
        $('portalClassFrameWrap').innerHTML = '';
      }
      $('portalClassroomModal').classList.add('hidden');
    });

    if ($('portalToggleNoiseBtn')) {
      $('portalToggleNoiseBtn').addEventListener('click', () => {
        portalNoiseSuppression = !portalNoiseSuppression;
        $('portalToggleNoiseBtn').textContent = portalNoiseSuppression ? '🔇 AI Voice Filter: ON' : '🔊 AI Voice Filter: OFF';
        $('portalToggleNoiseBtn').classList.toggle('btn-av-active', portalNoiseSuppression);
        if (window.ProSkillClassroomAV) {
          window.ProSkillClassroomAV.updateLiveQuality({
            containerEl: $('portalClassFrameWrap'),
            fallbackLinkEl: $('portalExternalClassLink'),
            statusEl: $('portalAvStatus'),
            qualityRes: portalVideoQuality,
            noiseSuppression: portalNoiseSuppression
          });
        }
        showToast(portalNoiseSuppression ? 'AI Background Voice Noise Filter ON' : 'AI Background Noise Filter OFF');
      });
    }

    if ($('portalVideoQualitySelect')) {
      $('portalVideoQualitySelect').addEventListener('change', (e) => {
        portalVideoQuality = Number(e.target.value) === 720 ? 720 : 1080;
        if (window.ProSkillClassroomAV) {
          window.ProSkillClassroomAV.updateLiveQuality({
            containerEl: $('portalClassFrameWrap'),
            fallbackLinkEl: $('portalExternalClassLink'),
            statusEl: $('portalAvStatus'),
            qualityRes: portalVideoQuality,
            noiseSuppression: portalNoiseSuppression
          });
        }
        showToast(`Video quality set to ${portalVideoQuality}p HD`);
      });
    }

    if ($('portalAvCheckBtn')) {
      $('portalAvCheckBtn').addEventListener('click', () => {
        if (window.ProSkillClassroomAV) {
          window.ProSkillClassroomAV.toggleAvTestOverlay($('portalClassFrameWrap'), { lang });
        }
      });
    }

    $('certificatesGrid').addEventListener('click', (e) => {
      const stu = currentStudentPassId ? findStudentById(currentStudentPassId) : null;
      if (!stu) return;
      const dlBtn = e.target.closest('[data-dl-cert]');
      if (dlBtn) {
        const cert = (stu.certificates || []).find((x) => x.certId === dlBtn.getAttribute('data-dl-cert'));
        if (cert) downloadCertificatePng(stu, cert);
        return;
      }
      const prBtn = e.target.closest('[data-print-cert]');
      if (prBtn) {
        const cert = (stu.certificates || []).find((x) => x.certId === prBtn.getAttribute('data-print-cert'));
        if (cert) printCertificate(stu, cert);
      }
    });

    $('portalLogoutBtn').addEventListener('click', () => {
      currentStudentPassId = null;
      localStorage.removeItem(STORAGE_KEYS.PORTAL_SESSION);
      $('portalLoginForm').reset();
      renderDashboard();
      showToast(lang === 'bn' ? 'পোর্টাল থেকে লগআউট হয়েছে।' : 'Logged out of Student Portal.');
    });

    window.addEventListener('storage', (e) => {
      if (e.key === STORAGE_KEYS.STUDENTS || e.key === STORAGE_KEYS.CONFIG) {
        loadLocalData();
        renderDashboard();
      }
    });
  }

  async function syncCloudPortal() {
    try {
      const cfgRes = await callSpaceAction('getPublicConfig', {}, 'GET');
      if (cfgRes.ok && cfgRes.data && cfgRes.data.config) {
        config = { ...config, ...cfgRes.data.config };
        localStorage.setItem(STORAGE_KEYS.CONFIG, JSON.stringify(config));
        renderDashboard();
      }
      if (currentStudentPassId) {
        const localStu = findStudentById(currentStudentPassId);
        const res = await callSpaceAction('lookupStudent', { lookup: currentStudentPassId });
        if (res.ok && res.data && res.data.found && res.data.student) {
          const merged = {
            ...res.data.student,
            portalPasswordHash: (localStu && localStu.portalPasswordHash) || ''
          };
          await saveStudentRecord(merged);
          renderDashboard();
        }
      }
    } catch (_err) {
      // Ignore silent cloud sync errors
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    loadLocalData();
    bindEvents();
    applyLanguage();
    renderDashboard();
    initOptionalFirebase();
    syncCloudPortal();
  });
})();