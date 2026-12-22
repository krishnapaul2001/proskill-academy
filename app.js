(function () {
  'use strict';

  const STORAGE_KEYS = {
    CONFIG: 'proskill_academy_config_v4',
    STUDENTS: 'proskill_academy_students_v3',
    LEADS: 'proskill_academy_leads_v1',
    ACTIVE_PHONE: 'proskill_academy_active_phone_v3',
    LANG: 'proskill_academy_lang_v3',
    FIREBASE: 'proskill_academy_firebase_v3'
  };

  const DEFAULT_COURSES = [
    {
      id: 'excel',
      icon: '📊',
      bg: 'bg-emerald',
      level: 'Basic → Advance',
      name: 'MS Excel Mastery',
      fee: 999,
      durationEn: '6 Weeks',
      durationBn: '৬ সপ্তাহ',
      classDays: 'Friday',
      classTime: '9:30 PM IST Onwards',
      nextSession: 'Sat, Sun, Wed • 8:00 PM IST',
      classStatus: 'Live Now',
      meetingUrl: 'https://meet.jit.si/ProSkill-Academy-Excel-LiveClass',
      descEn: 'Formulas, XLOOKUP, Pivot Tables, Conditional Formatting, MIS Reports & Automated Dashboards.',
      descBn: 'ফর্মুলা, XLOOKUP, Pivot Table, MIS রিপোর্ট এবং অটোমেটেড ড্যাশবোর্ড।'
    },
    {
      id: 'powerquery',
      icon: '🔄',
      bg: 'bg-teal',
      level: 'Data Automation',
      name: 'Power Query',
      fee: 699,
      durationEn: '3 Weeks',
      durationBn: '৩ সপ্তাহ',
      classDays: 'Sat',
      classTime: '9:00 PM IST Onwards',
      nextSession: 'Sat, Sun, Wed • 8:00 PM IST',
      classStatus: 'Scheduled',
      meetingUrl: 'https://meet.jit.si/ProSkill-Academy-PowerQuery-LiveClass',
      descEn: 'Clean messy data, combine multiple files, ETL transformations & one-click automated reporting.',
      descBn: 'ডেটা ক্লিনিং, একাধিক ফাইল মার্জ করা এবং অটোমেটিক রিপোর্ট তৈরি।'
    },
    {
      id: 'dbms',
      icon: '🏛️',
      bg: 'bg-indigo',
      level: 'Core Architecture',
      name: 'DBMS',
      fee: 799,
      durationEn: '4 Weeks',
      durationBn: '৪ সপ্তাহ',
      classDays: 'Wed',
      classTime: '8:00 PM IST Onwards',
      nextSession: 'Sat, Sun, Wed • 8:00 PM IST',
      classStatus: 'Scheduled',
      meetingUrl: 'https://meet.jit.si/ProSkill-Academy-DBMS-LiveClass',
      descEn: 'Database Management Systems, ER Diagrams, Normalization, Primary/Foreign Keys & ACID rules.',
      descBn: 'ডেটাবেস ম্যানেজমেন্ট সিস্টেম, ER ডায়াগ্রাম, Normalization ও কী-কনসেপ্ট।'
    },
    {
      id: 'sql',
      icon: '🗄️',
      bg: 'bg-blue',
      level: 'Database Querying',
      name: 'SQL',
      fee: 999,
      durationEn: '5 Weeks',
      durationBn: '৫ সপ্তাহ',
      classDays: 'Sun',
      classTime: '8:00 PM IST Onwards',
      nextSession: 'Sat, Sun, Wed • 8:00 PM IST',
      classStatus: 'Live Now',
      meetingUrl: 'https://meet.jit.si/ProSkill-Academy-SQL-LiveClass',
      descEn: 'SELECT, JOINs, GROUP BY, Subqueries, Window Functions & real business data extraction.',
      descBn: 'SELECT, JOIN, GROUP BY, Subquery ও রিয়েল ডেটাবেস প্রজেক্ট।'
    },
    {
      id: 'powerbi',
      icon: '📈',
      bg: 'bg-orange',
      level: 'Business Intelligence',
      name: 'Power BI',
      fee: 1299,
      durationEn: '6 Weeks',
      durationBn: '৬ সপ্তাহ',
      classDays: 'Sun',
      classTime: '9:00 PM IST Onwards',
      nextSession: 'Sat, Sun, Wed • 8:00 PM IST',
      classStatus: 'Scheduled',
      meetingUrl: 'https://meet.jit.si/ProSkill-Academy-PowerBI-LiveClass',
      descEn: 'Interactive executive dashboards, Data Modeling, DAX measures & visual storytelling.',
      descBn: 'ইন্টারঅ্যাক্টিভ বিজনেস ড্যাশবোর্ড, DAX এবং ডেটা মডেলিং।'
    },
    {
      id: 'python',
      icon: '🐍',
      bg: 'bg-amber',
      level: 'Coding & Analytics',
      name: 'Python Programming',
      fee: 1299,
      durationEn: '8 Weeks',
      durationBn: '৮ সপ্তাহ',
      classDays: 'Sun',
      classTime: '10:00 PM IST Onwards',
      nextSession: 'Sat, Sun, Wed • 8:00 PM IST',
      classStatus: 'Scheduled',
      meetingUrl: 'https://meet.jit.si/ProSkill-Academy-Python-LiveClass',
      descEn: 'Python basics to Pandas, NumPy, data analysis scripts, file automation & problem solving.',
      descBn: 'Python বেসিক থেকে Pandas, NumPy ডেটা অ্যানালাইসিস ও অটোমেশন।'
    },
    {
      id: 'ai',
      icon: '🤖',
      bg: 'bg-purple',
      level: 'Future-Ready Skill',
      name: 'Expert In AI',
      fee: 999,
      durationEn: '4 Weeks',
      durationBn: '৪ সপ্তাহ',
      classDays: 'Wed',
      classTime: '9:00 PM IST Onwards',
      nextSession: 'Sat, Sun, Wed • 8:00 PM IST',
      classStatus: 'Scheduled',
      meetingUrl: 'https://meet.jit.si/ProSkill-Academy-ExpertAI-LiveClass',
      descEn: 'Prompt Engineering, ChatGPT & Gemini workflows, AI-assisted Excel/Python/SQL & smart tools.',
      descBn: 'Prompt Engineering, ChatGPT ও Gemini ব্যবহার করে AI দিয়ে স্মার্ট কাজ ও টুল তৈরি।'
    }
  ];

  const DEFAULT_CONFIG = {
    academyName: 'ProSkill Computer & AI Academy',
    payeeName: 'SRIKRISHNA PAUL',
    contactName: 'Krishna Paul',
    contactPhone: '8116908973',
    upiId: 'krishnapaul9636-5@oksbi',
    comboFee: 5999,
    comboDurationEn: '4–5 Months Complete Track',
    comboDurationBn: '৪–৫ মাস সম্পূর্ণ প্রোগ্রাম',
    adminPin: '2001',
    courses: DEFAULT_COURSES.map((c) => ({ ...c }))
  };

  const I18N = {
    en: {
      brandSub: 'Basic to Advance • Live Online Academy',
      navCourses: 'Courses &amp; Fees',
      navSchedule: 'Live Classroom',
      navInquiry: 'Free Demo &amp; Contact',
      navPortal: '🎓 Student Portal',
      navJobs: 'Job Career',
      teacherAdmin: 'Teacher Admin',
      heroBadge1: 'Live Class: Sat • Sun • Wed | 8:00 PM',
      heroBadge2: 'Pay Once Per Course • Next Time ₹0 Free',
      heroBadge3: '💼 Placement Assistance Included',
      heroTitle: 'Learn <span class="gradient-text">Excel to Expert AI</span> Live &amp; Build a High-Paying Career',
      heroDesc:
        'Pick whichever course you want — starting from just ₹699 (MS Excel ₹999). Classes run live every Saturday, Sunday &amp; Wednesday from 8:00 PM right inside this website\'s built-in Meeting Room!',
      ctaFirstJoin: 'Book Selected Course',
      ctaReturning: 'Already Paid? Join Live Room',
      ctaStudentPortal: '🎓 Student Portal &amp; Certificates',
      ctaFreeDemo: '📞 Free Demo / Callback',
      mentorCallWaLabel: 'Call &amp; WhatsApp Helpdesk:',
      durationLabel: 'Course Duration',
      ribbonDaysK: 'Batch Days',
      ribbonDaysV: 'Sat, Sun &amp; Wed',
      ribbonTimeK: 'Class Time',
      ribbonTimeV: '8:00 PM IST Onwards',
      ribbonRoomK: 'Classroom',
      ribbonRoomV: 'Built-in Live Studio',
      nextClassLabel: 'COURSE BOOKING CARD',
      pickCourseLabel: 'Choose Any Course You Like:',
      scheduleDaysLabel: 'Class Days',
      scheduleTimeLabel: 'Class Time',
      feeLabel: '1st-Time Course Fee',
      feeSubNote: '(Free on next joins)',
      gpayAccountLabel: 'GPay / UPI Scanner',
      cardJoinBtn: 'Book &amp; Pay via GPay Scanner',
      cardFreeReturnBtn: 'Already Paid? Enter Live Classroom Free →',
      howEyebrow: 'SIMPLE &amp; TRANSPARENT',
      howTitle: 'Book Your Choice, Join Live Inside This Website',
      howSubtitle: 'Teacher teaches live from their studio; students join from home — all inside one seamless platform.',
      step1Title: 'Choose Course &amp; Scan GPay',
      step1Desc: 'Select whichever course you want (Excel ₹999, SQL ₹999, Power BI ₹1,299, etc.) and pay once via GPay QR.',
      step2Title: 'Unlock Lifetime Course Pass',
      step2Desc: 'Submit your 12-digit UTR number once. Next time joining that course costs ₹0 — completely free!',
      step3Title: 'Enter In-App Meeting Room',
      step3Desc: 'On Saturday, Sunday &amp; Wednesday at 8:00 PM, click "Join Live Room" to learn directly inside this website.',
      currEyebrow: 'COURSE-WISE PRICING &amp; SYLLABUS',
      currTitle: '7 Job-Ready Courses — Pick &amp; Book What You Need',
      currSubtitle: 'Lowest market fees so every student can afford to learn from Basic to Advance.',
      comboTag: '★ BEST VALUE • SAVE ~30%',
      comboDesc: 'Unlock all 7 courses (MS Excel, Power Query, DBMS, SQL, Power BI, Python &amp; Expert In AI) together at one super-low price!',
      joinComboBtn: 'Book All 7 Courses →',
      schedEyebrow: 'BUILT-IN VIDEO MEETING ROOM',
      schedTitle: 'Live Online Classroom — Teacher &amp; Student Studio',
      schedDesc:
        'No confusing external setup needed. Teacher launches the Host Room from Teacher Admin, and enrolled students join the Live Classroom right here every Saturday, Sunday &amp; Wednesday at 8:00 PM!',
      metaDays: 'Fixed Class Days',
      metaDaysVal: 'Sat, Sun, Wed',
      metaTime: 'Class Timing',
      metaTimeVal: '8:00 PM IST Onwards',
      metaPayee: 'GPay Payee',
      metaUpi: 'GPay / UPI ID',
      avFeatureStrip: '🎙️ <strong>HD Clear Audio &amp; Voice:</strong> AI Noise Filter + Echo Cancellation • 🎥 <strong>1080p HD Video</strong> &amp; Crisp Screen Share',
      gateLockedTitle: 'Student Live Classroom',
      gateLockedDesc: 'First-time students book a course via GPay Scanner. Returning students verify their Mobile Number or Pass ID to join the Live Room free (₹0)!',
      gateJoinNewBtn: 'Book a Course',
      gateFreeBtn: 'Already Paid? Join Room (₹0)',
      teacherShortcut: 'Are you the Teacher? Open Teacher Host Room →',
      gateUnlockedDesc: 'Click "Join Live Room" on your unlocked course to enter the class inside this website:',
      addCourseBtn: '+ Book Another Course',
      openPortalBtn: '🎓 Student Portal &amp; Certificates',
      switchStudentBtn: 'Switch Student',
      jobEyebrow: 'CAREER &amp; JOB OUTCOMES',
      jobTitle: 'Learn Practical Skills &amp; Get Job-Ready',
      jobSubtitle: 'Real industry projects, interview coaching, and career guidance so you can land high-demand jobs or freelance globally.',
      jobSup1: 'Real-world Excel, SQL &amp; Power BI Portfolio Projects',
      jobSup2: 'ATS-friendly Resume &amp; LinkedIn Profile Optimization',
      jobSup3: 'Mock Interviews &amp; Practical Job Question Practice',
      jobSup4: 'Placement Assistance &amp; Interview Opportunities in Top Brands',
      jobSup5: 'Freelancing &amp; Course Completion Guidance',
      placeBadge: '🏢 PLACEMENT ASSISTANCE &amp; HIRING BRANDS',
      placeTitle: 'Companies Where Our Trained Students Get Placement Support',
      placeSub: 'After completing practical MIS, Excel, SQL, Power BI &amp; AI training, we assist eligible students with interview preparation &amp; placement support across leading organizations:',
      enrollTitle: 'Book Course &amp; Pay via GPay Scanner',
      enrollSub: 'Pay once for this course — every future class is ₹0 free!',
      lblSelectCourse: 'Selected Course / Combo *',
      lblName: 'Student Full Name *',
      lblPhone: 'Mobile / WhatsApp Number *',
      lblAddress: 'Address / City *',
      lblEmail: 'Email Address (Optional)',
      lblPortalPass: 'Create Student Portal Password (e.g. 000@lkj) *',
      passRuleHint: 'Used with your Student ID to log into the Student Portal &amp; download Certificates anytime.',
      inqEyebrow: 'FREE DEMO &amp; CAREER COUNSELLING',
      inqTitle: 'Need Course Guidance, Duration Details or a Free Demo Class?',
      inqSub: 'Fill in your Name, Phone Number, Address, and the course you are interested in. <strong>Krishna Paul</strong> will reach out directly to guide you!',
      dcRoleLabel: 'Lead Instructor &amp; Admission Support',
      inqFormTitle: '📋 Visitor Inquiry / Free Demo Request',
      inqFormSub: 'Submit your details — our admission team gets notified right away.',
      lblLeadName: 'Your Full Name *',
      lblLeadPhone: 'Phone / WhatsApp Number *',
      lblLeadAddress: 'Full Address / City / Pin Code *',
      lblLeadCourse: 'Which Course Are You Interested In? *',
      btnSubmitLead: '✅ Submit Details &amp; Request Callback →',
      leadSuccessTitle: '🎉 Details Submitted to Krishna Paul!',
      payableLabel: '1st-Time Course Fee Payable:',
      nextTimeFreePill: 'Next Joins: ₹0 Free',
      proceedPayBtn: 'Continue to GPay Scanner →',
      qrScanHint: 'Scan to pay with any UPI app',
      openGpayBtn: 'Open GPay / UPI App to Pay',
      afterPayTitle: 'After Payment Succeeds:',
      afterPayDesc: 'Scan the QR or pay via GPay, then enter your 12-digit UPI Transaction ID / UTR number below. Your Live Classroom Pass activates once the Teacher verifies &amp; approves it.',
      lblUtr: '12-Digit UPI Ref / UTR Number *',
      confirmUnlockBtn: 'Submit for Teacher Approval ✅',
      returnTitle: 'Returning Student — Free Live Join',
      returnSub: 'Already paid once? Enter your mobile number or Student Pass ID. ₹0 fee!',
      lblLookup: 'Registered Mobile Number or Student Pass ID',
      verifyReturnBtn: 'Unlock My Courses Free (₹0) →'
    },
    bn: {
      brandSub: 'বেসিক থেকে অ্যাডভান্স • লাইভ অনলাইন অ্যাকাডেমি',
      navCourses: 'কোর্স ও ফি',
      navSchedule: 'লাইভ ক্লাসরুম',
      navInquiry: 'ফ্রি ডেমো ও যোগাযোগ',
      navPortal: '🎓 স্টুডেন্ট পোর্টাল',
      navJobs: 'চাকরি ও ক্যারিয়ার',
      teacherAdmin: 'টিচার অ্যাডমিন',
      heroBadge1: 'লাইভ ক্লাস: শনি • রবি • বুধ | রাত ৮:০০ টা',
      heroBadge2: 'প্রতি কোর্সে একবার ফি • পরের সব ক্লাস ₹0 ফ্রি',
      heroBadge3: '💼 জব ও প্লেসমেন্ট সহায়তা',
      heroTitle: 'ঘরে বসে শিখুন <span class="gradient-text">Excel থেকে Expert AI</span> এবং গড়ুন স্মার্ট ক্যারিয়ার',
      heroDesc:
        'আপনার পছন্দের কোর্সটি বেছে নিন — মাত্র ₹699 থেকে শুরু (MS Excel ₹999)। প্রতি শনিবার, রবিবার ও বুধবার রাত ৮:০০ টা থেকে এই ওয়েবসাইটের নিজস্ব মিটিং রুমে লাইভ ক্লাস হবে!',
      ctaFirstJoin: 'কোর্স বুক করুন',
      ctaReturning: 'আগে পেমেন্ট করেছেন? ক্লাস রুমে ঢুকুন',
      ctaStudentPortal: '🎓 স্টুডেন্ট পোর্টাল ও সার্টিফিকেট',
      ctaFreeDemo: '📞 ফ্রি ডেমো / কলব্যাক',
      mentorCallWaLabel: 'কল ও হোয়াটসঅ্যাপ হেল্পলাইন:',
      durationLabel: 'কোর্সের সময়সীমা (Duration)',
      ribbonDaysK: 'ক্লাসের দিন',
      ribbonDaysV: 'শনি, রবি ও বুধ',
      ribbonTimeK: 'ক্লাসের সময়',
      ribbonTimeV: 'রাত ৮:০০ টা থেকে',
      ribbonRoomK: 'মিটিং রুম',
      ribbonRoomV: 'ওয়েবসাইটের ভেতরেই লাইভ',
      nextClassLabel: 'কোর্স বুকিং কার্ড',
      pickCourseLabel: 'পছন্দের কোর্সটি বেছে নিন:',
      scheduleDaysLabel: 'ক্লাসের দিন',
      scheduleTimeLabel: 'ক্লাসের সময়',
      feeLabel: 'প্রথমবারের কোর্স ফি',
      feeSubNote: '(পরের বার থেকে সম্পূর্ণ ফ্রি)',
      gpayAccountLabel: 'GPay / UPI স্ক্যানার',
      cardJoinBtn: 'GPay স্ক্যানারে পেমেন্ট করে বুক করুন',
      cardFreeReturnBtn: 'আগে পেমেন্ট করেছেন? ফ্রি লাইভ রুমে ঢুকুন →',
      howEyebrow: 'সহজ ও স্বচ্ছ নিয়ম',
      howTitle: 'পছন্দের কোর্স বুক করুন, এই ওয়েবসাইটেই লাইভ ক্লাস করুন',
      howSubtitle: 'টিচার তাঁর রুম থেকে পড়াবেন এবং স্টুডেন্টরা বাড়ি থেকে একই ওয়েবসাইটের মিটিং রুমে জয়েন করবে।',
      step1Title: 'কোর্স বেছে GPay স্ক্যান করুন',
      step1Desc: 'আপনার পছন্দের কোর্স (Excel ₹999, SQL ₹999, Power BI ₹1,299 ইত্যাদি) সিলেক্ট করে GPay QR-এ একবার পেমেন্ট করুন।',
      step2Title: 'লাইফটাইম কোর্স পাস পান',
      step2Desc: '১২ সংখ্যার UTR নম্বর দিন। পরের বার থেকে ওই কোর্সে জয়েন করতে ₹0 (কোনো চার্জ লাগবে না)।',
      step3Title: 'ইন-অ্যাপ মিটিং রুমে ক্লাস',
      step3Desc: 'প্রতি শনি, রবি ও বুধবার রাত ৮:০০ টায় "Join Live Room"-এ ক্লিক করলেই ওয়েবসাইটের ভেতরে ক্লাস চালু হবে।',
      currEyebrow: 'কোর্স অনুযায়ী ফি ও সিলেবাস',
      currTitle: '৭টি জব-রেডি কোর্স — আপনার পছন্দমতো বুক করুন',
      currSubtitle: 'বর্তমান বাজারের তুলনায় অনেক কম ফি, যাতে সবাই বেসিক থেকে অ্যাডভান্স শিখতে পারে।',
      comboTag: '★ সেরা অফার • ~30% ছাড়',
      comboDesc: 'সব ৭টি কোর্স (MS Excel, Power Query, DBMS, SQL, Power BI, Python ও Expert In AI) একসাথে ডিসকাউন্টে বুক করুন!',
      joinComboBtn: 'সব ৭টি কোর্স একসাথে বুক করুন →',
      schedEyebrow: 'ইন-অ্যাপ ভিডিও মিটিং রুম',
      schedTitle: 'লাইভ অনলাইন ক্লাসরুম — টিচার ও স্টুডেন্ট স্টুডিও',
      schedDesc:
        'আলাদা অ্যাপের ঝামেলা নেই। টিচার অ্যাডমিন প্যানেল থেকে হোস্ট রুম চালু করবেন, আর স্টুডেন্টরা প্রতি শনি, রবি ও বুধবার রাত ৮:০০ টায় এখানেই লাইভ ক্লাসে জয়েন করবে!',
      metaDays: 'নির্ধারিত ক্লাসের দিন',
      metaDaysVal: 'শনি, রবি, বুধ',
      metaTime: 'ক্লাসের সময়',
      metaTimeVal: 'রাত ৮:০০ টা থেকে',
      metaPayee: 'GPay প্রাপকের নাম',
      metaUpi: 'GPay / UPI ID',
      avFeatureStrip: '🎙️ <strong>পরিষ্কার অডিও ও ভয়েস:</strong> AI নয়েজ ফিল্টার + ইকো ক্যান্সেলেশন • 🎥 <strong>1080p HD ভিডিও</strong> ও স্ক্রিন শেয়ার',
      gateLockedTitle: 'স্টুডেন্ট লাইভ ক্লাসরুম',
      gateLockedDesc: 'নতুন স্টুডেন্টরা GPay স্ক্যানারে কোর্স বুক করুন। আগে পেমেন্ট করা থাকলে মোবাইল নম্বর বা পাস আইডি দিয়ে ফ্রি (₹0) মিটিং রুমে ঢুকুন!',
      gateJoinNewBtn: 'কোর্স বুক করুন',
      gateFreeBtn: 'আগে পেমেন্ট করেছি (ফ্রি রুম)',
      teacherShortcut: 'আপনি কি টিচার? টিচার হোস্ট রুম খুলুন →',
      gateUnlockedDesc: 'আপনার আনলক করা কোর্সে "Join Live Room" বাটনে ক্লিক করে ওয়েবসাইটের ভেতরেই ক্লাস শুরু করুন:',
      addCourseBtn: '+ আরেকটি কোর্স বুক করুন',
      openPortalBtn: '🎓 স্টুডেন্ট পোর্টাল ও সার্টিফিকেট',
      switchStudentBtn: 'অন্য স্টুডেন্ট অ্যাকাউন্ট',
      jobEyebrow: 'ক্যারিয়ার ও চাকরি',
      jobTitle: 'প্র্যাকটিক্যাল কাজ শিখুন ও চাকরি পান',
      jobSubtitle: 'রিয়েল প্রজেক্ট ও ইন্টারভিউ প্রস্তুতির মাধ্যমে আপনাকে চাকরির জন্য তৈরি করা হবে।',
      jobSup1: 'Excel, SQL ও Power BI-এর রিয়েল পোর্টফোলিও প্রজেক্ট',
      jobSup2: 'ATS-ফ্রেন্ডলি সিভি (Resume) ও LinkedIn প্রোফাইল তৈরি',
      jobSup3: 'মক ইন্টারভিউ ও চাকরির প্রশ্ন-উত্তর প্র্যাকটিস',
      jobSup4: 'নামিদামি কোম্পানিতে ইন্টারভিউ ও প্লেসমেন্ট সাপোর্ট',
      jobSup5: 'ফ্রিল্যান্সিং ও কোর্স কমপ্লিশন গাইডেন্স',
      placeBadge: '🏢 প্লেসমেন্ট সহায়তা ও পার্টনার ব্র্যান্ডসমূহ',
      placeTitle: 'যেসব বড় কোম্পানিতে প্লেসমেন্টের ব্যবস্থা ও সহায়তা থাকছে',
      placeSub: 'সফলভাবে প্র্যাকটিক্যাল ট্রেনিং সম্পন্ন করলে যোগ্য স্টুডেন্টদের নিচের জনপ্রিয় ব্র্যান্ড ও কোম্পানিতে কাজের সুযোগ ও ইন্টারভিউয়ের ব্যবস্থা করে দেওয়া হবে:',
      enrollTitle: 'কোর্স বুকিং ও GPay স্ক্যানার পেমেন্ট',
      enrollSub: 'এই কোর্সের জন্য শুধু একবার ফি দিন — পরের সব ক্লাস ₹0 ফ্রি!',
      lblSelectCourse: 'সিলেক্ট করা কোর্স / Combo *',
      lblName: 'স্টুডেন্টের পুরো নাম *',
      lblPhone: 'মোবাইল / হোয়াটসঅ্যাপ নম্বর *',
      lblAddress: 'ঠিকানা / শহর *',
      lblEmail: 'ইমেইল (ঐচ্ছিক)',
      lblPortalPass: 'স্টুডেন্ট পোর্টাল পাসওয়ার্ড তৈরি করুন (যেমন 000@lkj) *',
      passRuleHint: 'আপনার Student ID ও এই পাসওয়ার্ড দিয়ে স্টুডেন্ট পোর্টালে ঢুকে সব তথ্য ও সার্টিফিকেট ডাউনলোড করতে পারবেন।',
      inqEyebrow: 'ফ্রি ডেমো ও ক্যারিয়ার গাইড',
      inqTitle: 'কোর্সের Duration, ফ্রি ডেমো ক্লাস বা ভর্তির পরামর্শ চান?',
      inqSub: 'নিচে আপনার নাম, ফোন নম্বর, ঠিকানা ও পছন্দের কোর্সটি দিন। <strong>Krishna Paul</strong> সরাসরি আপনার সাথে যোগাযোগ করবেন!',
      dcRoleLabel: 'প্রধান প্রশিক্ষক ও ভর্তি সহায়তা',
      inqFormTitle: '📋 ভিজিটর ইনকোয়ারি / ফ্রি ডেমো ফর্ম',
      inqFormSub: 'আপনার তথ্য জমা দিন — সাথে সাথেই আমাদের অ্যাডমিশন টিম জানতে পারবে।',
      lblLeadName: 'আপনার পুরো নাম *',
      lblLeadPhone: 'ফোন / হোয়াটসঅ্যাপ নম্বর *',
      lblLeadAddress: 'সম্পূর্ণ ঠিকানা / শহর *',
      lblLeadCourse: 'কোন কোর্সে আগ্রহী? *',
      btnSubmitLead: '✅ তথ্য জমা দিন ও কলব্যাক রিকোয়েস্ট করুন →',
      leadSuccessTitle: '🎉 আপনার তথ্য Krishna Paul-এর কাছে পাঠানো হয়েছে!',
      payableLabel: 'প্রথমবারের কোর্স ফি:',
      nextTimeFreePill: 'পরের বার: ₹0 ফ্রি',
      proceedPayBtn: 'GPay স্ক্যানারে এগিয়ে যান →',
      qrScanHint: 'যেকোনো UPI অ্যাপ দিয়ে স্ক্যান করে পেমেন্ট করুন',
      openGpayBtn: 'GPay / UPI অ্যাপ ওপেন করে পেমেন্ট করুন',
      afterPayTitle: 'পেমেন্ট সফল হওয়ার পর:',
      afterPayDesc: 'QR স্ক্যান করে বা GPay দিয়ে পেমেন্ট করে নিচে ১২ সংখ্যার UPI Transaction ID / UTR নম্বর জমা দিন। টিচার ভেরিফাই করে Approve করলেই আপনার ক্লাস পাস চালু হবে।',
      lblUtr: '১২ সংখ্যার UPI Ref / UTR নম্বর *',
      confirmUnlockBtn: 'পেমেন্ট জমা দিন (টিচার Approval) ✅',
      returnTitle: 'পুরনো স্টুডেন্ট — ফ্রি লাইভ জয়েন',
      returnSub: 'আগে পেমেন্ট করে থাকলে মোবাইল নম্বর বা পাস আইডি দিন। ₹0 চার্জ!',
      lblLookup: 'রেজিস্টার্ড মোবাইল নম্বর অথবা Student Pass ID',
      verifyReturnBtn: 'আমার কোর্স আনলক করুন (₹0) →'
    }
  };

  let state = {
    config: cloneDefaultConfig(),
    students: [],
    leads: [],
    activePhone: null,
    selectedHeroCourseId: 'excel',
    lang: 'en',
    firebaseConfig: null,
    db: null,
    verifiedAdminPin: null,
    pendingEnrollment: null,
    activeCertStudentPhone: null,
    classroomNoiseSuppression: true,
    classroomVideoQuality: 1080
  };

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

  function matchesStudentLookup(s, rawLookup) {
    const cleanRaw = String(rawLookup || '').trim().replace(/\s+/g, '');
    if (!cleanRaw || !s) return false;
    const phone = normalizePhone(cleanRaw);
    const alphaKey = makePassKey(cleanRaw);
    const rowKey = makePassKey(s.passId || '');
    return Boolean(
      (phone.length === 10 && s.phone === phone) ||
      (alphaKey && (rowKey === alphaKey || (alphaKey.length === 8 && rowKey === `PASS${alphaKey}`)))
    );
  }

  function cloneDefaultConfig() {
    return {
      ...DEFAULT_CONFIG,
      courses: DEFAULT_COURSES.map((c) => ({ ...c }))
    };
  }

  const $ = (id) => document.getElementById(id);

  function showToast(msg) {
    const t = $('globalToast');
    t.textContent = msg;
    t.classList.remove('hidden');
    clearTimeout(t._timer);
    t._timer = setTimeout(() => t.classList.add('hidden'), 3400);
  }

  function normalizePhone(raw) {
    const digits = String(raw || '').replace(/\D/g, '');
    return digits.length > 10 ? digits.slice(-10) : digits;
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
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
    return val.length >= 6 && !/\s/.test(val) && /[0-9]/.test(val) && /[^A-Za-z0-9\s]/.test(val) && /[A-Za-z]/.test(val);
  }

  function getCourseById(id) {
    if (id === 'combo') {
      return {
        id: 'combo',
        name: 'All-7 Master Combo (All Courses)',
        fee: Number(state.config.comboFee) || 4999,
        durationEn: state.config.comboDurationEn || '4–5 Months Complete Track',
        durationBn: state.config.comboDurationBn || '৪–৫ মাস সম্পূর্ণ প্রোগ্রাম',
        classDays: 'Sat, Sun, Wed',
        classTime: '8:00 PM IST Onwards',
        nextSession: 'Sat, Sun, Wed • 8:00 PM IST',
        classStatus: 'Scheduled'
      };
    }
    return state.config.courses.find((c) => c.id === id) || state.config.courses[0];
  }

  function getCourseDuration(course) {
    if (!course) return '4 Weeks';
    if (state.lang === 'bn') return course.durationBn || course.durationEn || '৪ সপ্তাহ';
    return course.durationEn || course.durationBn || '4 Weeks';
  }

  function getTotalSeparateFee() {
    return state.config.courses.reduce((sum, c) => sum + (Number(c.fee) || 0), 0);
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

  function encodeSharePayload(cfg, fbCfg) {
    const safeCfg = {
      academyName: cfg.academyName,
      payeeName: cfg.payeeName,
      contactName: cfg.contactName || DEFAULT_CONFIG.contactName,
      contactPhone: cfg.contactPhone || DEFAULT_CONFIG.contactPhone,
      upiId: cfg.upiId,
      comboFee: Number(cfg.comboFee) || 4999,
      comboDurationEn: cfg.comboDurationEn || DEFAULT_CONFIG.comboDurationEn,
      courses: cfg.courses.map((c) => ({
        id: c.id,
        name: c.name,
        fee: Number(c.fee) || 0,
        durationEn: c.durationEn,
        classDays: c.classDays,
        classTime: c.classTime,
        nextSession: c.nextSession,
        classStatus: c.classStatus,
        meetingUrl: c.meetingUrl
      }))
    };
    if (fbCfg && fbCfg.apiKey && fbCfg.projectId) safeCfg.fb = fbCfg;
    return encodeBase64Json(safeCfg);
  }

  function buildStudentPassPayload(stu) {
    return {
      passId: stu.passId,
      name: stu.name,
      phone: stu.phone,
      address: stu.address || '',
      email: stu.email || '',
      portalPasswordHash: stu.portalPasswordHash || '',
      unlockedCourses: Array.isArray(stu.unlockedCourses) ? stu.unlockedCourses : [],
      pendingCourses: Array.isArray(stu.pendingCourses) ? stu.pendingCourses : [],
      payments: Array.isArray(stu.payments) ? stu.payments : [],
      certificates: Array.isArray(stu.certificates) ? stu.certificates : [],
      examResults: stu.examResults && typeof stu.examResults === 'object' ? stu.examResults : {},
      status: isStudentApproved(stu) ? 'approved' : stu.status,
      joinedAt: stu.joinedAt || new Date().toISOString()
    };
  }

  function buildStudentPassUrl(stu) {
    const base = window.location.href.split('#')[0].split('?')[0];
    const cfgToken = encodeSharePayload(state.config, state.firebaseConfig);
    const passToken = encodeBase64Json(buildStudentPassPayload(stu));
    return `${base}#cfg=${cfgToken}&pass=${passToken}`;
  }

  function buildStudentPortalUrl(stu) {
    const base = window.location.href.split('#')[0].split('?')[0].replace(/\/[^/]*$/, '/student-portal.html');
    const finalBase = base.endsWith('student-portal.html') ? base : `${base.replace(/\/$/, '')}/student-portal.html`;
    const cfgToken = encodeSharePayload(state.config, state.firebaseConfig);
    const passToken = encodeBase64Json(buildStudentPassPayload(stu));
    return `${finalBase}#cfg=${cfgToken}&pass=${passToken}`;
  }

  function syncStudentsFromLocal() {
    try {
      const savedStudents = JSON.parse(localStorage.getItem(STORAGE_KEYS.STUDENTS) || '[]');
      if (Array.isArray(savedStudents)) state.students = savedStudents;
      const savedPhone = localStorage.getItem(STORAGE_KEYS.ACTIVE_PHONE);
      if (savedPhone) state.activePhone = savedPhone;
    } catch (_err) {
      // Ignore storage errors
    }
  }

  function syncLeadsFromLocal() {
    try {
      const savedLeads = JSON.parse(localStorage.getItem(STORAGE_KEYS.LEADS) || '[]');
      if (Array.isArray(savedLeads)) state.leads = savedLeads;
    } catch (_err) {
      // Ignore storage errors
    }
  }

  function saveLeadsLocal() {
    localStorage.setItem(STORAGE_KEYS.LEADS, JSON.stringify(state.leads));
  }

  async function recordVisitorLead(leadData) {
    syncLeadsFromLocal();
    const course = getCourseById(leadData.courseId || 'excel');
    const cleanPhone = normalizePhone(leadData.phone);
    const id = leadData.id || `LD-${Date.now()}-${Math.floor(100 + Math.random() * 900)}`;
    const record = {
      id,
      name: String(leadData.name || '').trim(),
      phone: cleanPhone || String(leadData.phone || '').trim(),
      address: String(leadData.address || '').trim(),
      courseId: course.id,
      courseName: course.name,
      courseDuration: getCourseDuration(course),
      source: leadData.source || 'Main Website',
      status: leadData.status || 'New',
      visitedAt: leadData.visitedAt || new Date().toISOString()
    };

    const existingIdx = state.leads.findIndex(
      (l) => (cleanPhone && l.phone === cleanPhone && l.courseId === record.courseId) || l.id === record.id
    );
    if (existingIdx >= 0) {
      state.leads[existingIdx] = { ...state.leads[existingIdx], ...record };
    } else {
      state.leads.unshift(record);
    }
    saveLeadsLocal();

    if (state.db) {
      try {
        await state.db.collection('leads').doc(record.id).set(record, { merge: true });
      } catch (err) {
        console.warn('Firestore lead save error:', err);
      }
    }
    callSpaceAction('submitLead', {
      phone: record.phone,
      name: record.name,
      address: record.address || 'Not provided',
      courseId: record.courseId,
      courseName: record.courseName,
      source: record.source
    }).catch(() => {});
    return record;
  }

  function buildWhatsAppLeadUrl(lead) {
    const phone = normalizePhone(state.config.contactPhone || DEFAULT_CONFIG.contactPhone) || '8116908973';
    const text = `Hi ${state.config.contactName || 'Krishna Paul'},%0AVisitor / Inquiry Details:%0AName: ${encodeURIComponent(lead.name)}%0APhone: ${encodeURIComponent(lead.phone)}%0AAddress: ${encodeURIComponent(lead.address)}%0AInterested Course: ${encodeURIComponent(lead.courseName)} (${encodeURIComponent(lead.courseDuration || '')})`;
    return `https://wa.me/91${phone}?text=${text}`;
  }

  function mergeCourses(incomingCourses) {
    if (!Array.isArray(incomingCourses)) return state.config.courses;
    return DEFAULT_COURSES.map((def) => {
      const found = incomingCourses.find((x) => x.id === def.id);
      const current = state.config.courses.find((x) => x.id === def.id) || def;
      return found
        ? {
            ...current,
            ...found,
            fee: Number(found.fee) || current.fee,
            durationEn: found.durationEn || current.durationEn || def.durationEn,
            durationBn: found.durationBn || current.durationBn || def.durationBn
          }
        : current;
    });
  }

  function buildShareUrl() {
    const base = window.location.href.split('#')[0].split('?')[0];
    return `${base}#cfg=${encodeSharePayload(state.config, state.firebaseConfig)}`;
  }

  function loadLocalState() {
    try {
      const savedCfg = JSON.parse(localStorage.getItem(STORAGE_KEYS.CONFIG) || 'null');
      if (savedCfg) {
        state.config = { ...state.config, ...savedCfg, courses: mergeCourses(savedCfg.courses) };
      }
      syncStudentsFromLocal();
      syncLeadsFromLocal();

      const savedLang = localStorage.getItem(STORAGE_KEYS.LANG);
      if (savedLang === 'bn' || savedLang === 'en') state.lang = savedLang;

      const savedFb = JSON.parse(localStorage.getItem(STORAGE_KEYS.FIREBASE) || 'null');
      if (savedFb && savedFb.apiKey) state.firebaseConfig = savedFb;
    } catch (_err) {
      // Ignore storage errors
    }

    const hash = window.location.hash || '';
    if (hash.startsWith('#')) {
      const params = new URLSearchParams(hash.slice(1));
      const cfgToken = params.get('cfg');
      const passToken = params.get('pass');
      const leadToken = params.get('lead');

      if (cfgToken) {
        const decoded = decodeBase64Json(cfgToken);
        if (decoded && typeof decoded === 'object') {
          const { fb, courses, ...rest } = decoded;
          state.config = { ...state.config, ...rest, courses: mergeCourses(courses) };
          localStorage.setItem(STORAGE_KEYS.CONFIG, JSON.stringify(state.config));
          if (fb && fb.apiKey && fb.projectId) {
            state.firebaseConfig = fb;
            localStorage.setItem(STORAGE_KEYS.FIREBASE, JSON.stringify(fb));
          }
        }
      }

      if (leadToken) {
        const importedLead = decodeBase64Json(leadToken);
        if (importedLead && importedLead.name && importedLead.phone) {
          recordVisitorLead({ ...importedLead, source: importedLead.source || 'Promo Website' });
          if (window.history && window.history.replaceState) {
            const nextHash = cfgToken ? `#cfg=${cfgToken}` : '';
            window.history.replaceState(null, '', window.location.pathname + window.location.search + nextHash);
          }
        }
      }

      if (passToken) {
        const imported = decodeBase64Json(passToken);
        if (imported && imported.phone && imported.passId) {
          const existing = state.students.find((s) => s.phone === imported.phone);
          const merged = existing
            ? {
                ...existing,
                ...imported,
                unlockedCourses: Array.from(new Set([...(existing.unlockedCourses || []), ...(imported.unlockedCourses || [])]))
              }
            : { payments: [], pendingCourses: [], ...imported };
          const idx = state.students.findIndex((s) => s.phone === merged.phone);
          if (idx >= 0) state.students[idx] = merged;
          else state.students.unshift(merged);
          saveStudentsLocal();
          state.activePhone = merged.phone;
          localStorage.setItem(STORAGE_KEYS.ACTIVE_PHONE, merged.phone);
          if (window.history && window.history.replaceState) {
            const nextHash = cfgToken ? `#cfg=${cfgToken}` : '';
            window.history.replaceState(null, '', window.location.pathname + window.location.search + nextHash);
          }
        }
      }
    }
  }

  function saveConfigLocal() {
    localStorage.setItem(STORAGE_KEYS.CONFIG, JSON.stringify(state.config));
  }

  function saveStudentsLocal() {
    localStorage.setItem(STORAGE_KEYS.STUDENTS, JSON.stringify(state.students));
  }

  function applyLanguage() {
    const dict = I18N[state.lang] || I18N.en;
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key]) el.innerHTML = dict[key];
    });
    const toggleTxt = state.lang === 'en' ? 'বাংলা / EN' : 'EN / বাংলা';
    $('langToggleLabel').textContent = toggleTxt;
    $('mobileLangToggleBtn').textContent = `🌐 ${toggleTxt}`;
    localStorage.setItem(STORAGE_KEYS.LANG, state.lang);
    renderCoursesGrid();
    renderCourseSelectors();
  }

  function renderCourseSelectors() {
    const courseOnlyHtml = state.config.courses
      .map((c) => `<option value="${escapeHtml(c.id)}">${escapeHtml(c.name)} (${escapeHtml(getCourseDuration(c))}) — ₹${Number(c.fee)}</option>`)
      .join('');
    const comboDur = state.lang === 'bn' ? (state.config.comboDurationBn || '৪–৫ মাস') : (state.config.comboDurationEn || '4–5 Months Complete Track');
    const withComboHtml = `${courseOnlyHtml}<option value="combo">★ All-7 Master Combo (${escapeHtml(comboDur)}) — ₹${Number(state.config.comboFee)}</option>`;

    $('heroCourseSelect').innerHTML = withComboHtml;
    $('heroCourseSelect').value = state.selectedHeroCourseId || 'excel';

    const prevEnroll = $('enrollCourseSelect').value || state.selectedHeroCourseId || 'excel';
    $('enrollCourseSelect').innerHTML = withComboHtml;
    $('enrollCourseSelect').value = prevEnroll;

    const leadSel = $('leadCourseSelect');
    if (leadSel) {
      const prevLead = leadSel.value || state.selectedHeroCourseId || 'excel';
      leadSel.innerHTML = withComboHtml;
      leadSel.value = prevLead;
    }

    const prevManual = $('manualStuCourse').value || 'excel';
    $('manualStuCourse').innerHTML = withComboHtml;
    $('manualStuCourse').value = prevManual;

    const prevTeacher = $('teacherRoomCourseSelect').value || 'excel';
    $('teacherRoomCourseSelect').innerHTML = courseOnlyHtml;
    $('teacherRoomCourseSelect').value = prevTeacher;
  }

  function renderHeroCard() {
    const c = getCourseById(state.selectedHeroCourseId);
    const feeStr = `₹${Number(c.fee)}`;
    $('cardCourseTitle').textContent = c.name;
    $('displayClassDays').textContent = c.classDays;
    $('displayClassTime').textContent = c.classTime;
    if ($('displayCourseDuration')) $('displayCourseDuration').textContent = getCourseDuration(c);
    $('displayFeeAmount').textContent = feeStr;
    $('heroSelectedFee').textContent = feeStr;
    $('displayUpiId').textContent = state.config.upiId;

    const badge = $('classStatusBadge');
    badge.textContent = c.classStatus;
    badge.classList.toggle('live', String(c.classStatus).toLowerCase().includes('live'));
  }

  function renderCoursesGrid() {
    const isBn = state.lang === 'bn';
    $('coursesGrid').innerHTML = state.config.courses
      .map((c) => {
        const desc = isBn ? c.descBn : c.descEn;
        const dur = getCourseDuration(c);
        const joinLabel = isBn ? `বুক করুন (₹${Number(c.fee)})` : `Book This Course (₹${Number(c.fee)})`;
        const freeLabel = isBn ? 'আগে পেমেন্ট করেছি? ফ্রি রুম' : 'Already Paid? Join Room Free';
        return `
          <article class="course-card ${c.id === 'ai' ? 'course-card-featured' : ''}">
            <div class="course-top-row">
              <div class="course-icon ${escapeHtml(c.bg)}">${c.icon}</div>
              <div class="course-badges-row">
                <span class="course-duration-pill">⏱️ ${escapeHtml(dur)}</span>
                <span class="course-fee-pill">₹${Number(c.fee)}</span>
              </div>
            </div>
            <div class="course-level">${escapeHtml(c.level)}</div>
            <h3>${escapeHtml(c.name)}</h3>
            <p>${escapeHtml(desc)}</p>
            <div class="course-meta-line">
              🗓️ ${escapeHtml(c.classDays)} • ⏰ ${escapeHtml(c.classTime)}
            </div>
            <div class="course-actions">
              <button type="button" class="btn-primary w-full" data-join-course="${escapeHtml(c.id)}">${joinLabel}</button>
              <button type="button" class="btn-ghost w-full" data-free-course="${escapeHtml(c.id)}">${freeLabel}</button>
            </div>
          </article>
        `;
      })
      .join('');

    $('comboOriginalTotal').textContent = `₹${getTotalSeparateFee()}`;
    $('comboPriceDisplay').textContent = `₹${Number(state.config.comboFee)}`;
    if ($('comboDurationBadge')) {
      $('comboDurationBadge').textContent = isBn
        ? (state.config.comboDurationBn || '৪–৫ মাস সম্পূর্ণ প্রোগ্রাম')
        : (state.config.comboDurationEn || '4–5 Months Complete Track');
    }
  }

  function isStudentApproved(student) {
    return Boolean(student && (student.status === 'approved' || student.status === 'paid'));
  }

  function formatCourseNames(ids) {
    return (Array.isArray(ids) ? ids : [])
      .map((id) => {
        const c = state.config.courses.find((x) => x.id === id);
        return c ? c.name.replace(' Mastery', '').replace(' Programming', '') : id;
      })
      .join(', ');
  }

  function renderClassroomGate() {
    const active = state.activePhone
      ? state.students.find((s) => s.phone === state.activePhone) || null
      : null;

    if (!active) {
      $('gateLockedView').classList.remove('hidden');
      $('gateUnlockedView').classList.add('hidden');
      return;
    }

    $('gateLockedView').classList.add('hidden');
    $('gateUnlockedView').classList.remove('hidden');
    $('unlockedPassId').textContent = active.passId;
    $('unlockedStudentName').textContent = active.name;

    const approved = isStudentApproved(active);
    const rejected = active.status === 'rejected';
    const isBn = state.lang === 'bn';
    const unlockedIds = Array.isArray(active.unlockedCourses) ? active.unlockedCourses : [];
    const pendingIds = Array.isArray(active.pendingCourses) ? active.pendingCourses : [];

    const badge = $('gateApprovalBadge');
    const pendingBanner = $('gatePendingNotice');
    const rejectedBanner = $('gateRejectedNotice');
    const descEl = $('gateUnlockedDescText');

    pendingBanner.classList.add('hidden');
    rejectedBanner.classList.add('hidden');

    if (rejected) {
      $('gateStatusIcon').textContent = '⛔';
      badge.className = 'badge-paid badge-revoked';
      badge.textContent = isBn ? 'রিজেক্ট করা হয়েছে' : 'Rejected';
      rejectedBanner.classList.remove('hidden');
      rejectedBanner.textContent = isBn
        ? '⛔ আপনার অ্যাক্সেস টিচার দ্বারা রিজেক্ট / বাতিল করা হয়েছে। অনুগ্রহ করে সঠিক পেমেন্ট তথ্য দিন বা টিচারের সাথে যোগাযোগ করুন।'
        : '⛔ Your classroom access was rejected by the Teacher. Please contact the admin or re-submit valid payment details.';
      descEl.classList.add('hidden');
      $('unlockedCoursesList').innerHTML = '';
      return;
    }

    if (!approved) {
      $('gateStatusIcon').textContent = '⏳';
      badge.className = 'badge-pending';
      badge.textContent = isBn ? 'টিচার Approval-এর অপেক্ষায়' : 'Pending Approval';
      pendingBanner.classList.remove('hidden');
      pendingBanner.textContent = isBn
        ? '⏳ আপনার পেমেন্ট তথ্য জমা হয়েছে। টিচার অ্যাডমিন প্যানেল থেকে Approve করলেই "Join Live Room" বাটন চালু হবে!'
        : '⏳ Waiting for Teacher Approval: Your payment details are submitted. "Join Live Room" will unlock once the Teacher approves your request.';
      descEl.classList.add('hidden');
      $('unlockedCoursesList').innerHTML = pendingIds
        .map((cid) => {
          const course = state.config.courses.find((x) => x.id === cid);
          if (!course) return '';
          return `
            <div class="unlocked-course-item">
              <div>
                <strong>${course.icon} ${escapeHtml(course.name)}</strong>
                <span>${escapeHtml(course.classDays)} • ${escapeHtml(course.classTime)}</span>
              </div>
              <span class="badge-pending">${isBn ? '⏳ Approval বাকি' : '⏳ Pending Approval'}</span>
            </div>
          `;
        })
        .join('');
      return;
    }

    $('gateStatusIcon').textContent = '✅';
    badge.className = 'badge-paid';
    badge.textContent = isBn ? 'অনুমোদিত (Active)' : 'Approved';
    descEl.classList.remove('hidden');

    if (pendingIds.length) {
      pendingBanner.classList.remove('hidden');
      pendingBanner.textContent = isBn
        ? `⏳ অতিরিক্ত কোর্স (${formatCourseNames(pendingIds)}) টিচার Approval-এর অপেক্ষায় আছে।`
        : `⏳ Additional course request (${formatCourseNames(pendingIds)}) is pending Teacher Approval.`;
    }

    const approvedHtml = unlockedIds
      .map((cid) => {
        const course = state.config.courses.find((x) => x.id === cid);
        if (!course) return '';
        return `
          <div class="unlocked-course-item">
            <div>
              <strong>${course.icon} ${escapeHtml(course.name)}</strong>
              <span>${escapeHtml(course.classDays)} • ${escapeHtml(course.classTime)} (${escapeHtml(course.classStatus)})</span>
            </div>
            <button type="button" class="btn-emerald" data-enter-room="${escapeHtml(course.id)}">
              🎥 Join Live Room
            </button>
          </div>
        `;
      })
      .join('');

    const pendingHtml = pendingIds
      .map((cid) => {
        const course = state.config.courses.find((x) => x.id === cid);
        if (!course) return '';
        return `
          <div class="unlocked-course-item">
            <div>
              <strong>${course.icon} ${escapeHtml(course.name)}</strong>
              <span>${escapeHtml(course.classDays)} • ${escapeHtml(course.classTime)}</span>
            </div>
            <span class="badge-pending">${isBn ? '⏳ Approval বাকি' : '⏳ Pending Approval'}</span>
          </div>
        `;
      })
      .join('');

    $('unlockedCoursesList').innerHTML = approvedHtml + pendingHtml;
  }

  function renderStudentsTable() {
    const tbody = $('studentsTableBody');
    const pendingCount = state.students.filter((s) => !isStudentApproved(s) && s.status !== 'rejected').length;
    const approvedCount = state.students.filter((s) => isStudentApproved(s)).length;
    const rejectedCount = state.students.filter((s) => s.status === 'rejected').length;

    $('stuPendingCount').textContent = String(pendingCount);
    $('stuApprovedCount').textContent = String(approvedCount);
    $('stuRejectedCount').textContent = String(rejectedCount);

    if (!state.students.length) {
      tbody.innerHTML = '<tr><td colspan="8" style="text-align:center;color:#64748b;">No students enrolled yet.</td></tr>';
      return;
    }

    tbody.innerHTML = state.students
      .map((s) => {
        const approved = isStudentApproved(s);
        const rejected = s.status === 'rejected';
        const hasPendingCourses = Array.isArray(s.pendingCourses) && s.pendingCourses.length > 0;
        const unlockedLabels = formatCourseNames(s.unlockedCourses);
        const pendingLabels = formatCourseNames(s.pendingCourses);
        const courseCell = [
          unlockedLabels ? escapeHtml(unlockedLabels) : '',
          pendingLabels ? `<span class="pending-course-note">⏳ Pending: ${escapeHtml(pendingLabels)}</span>` : ''
        ]
          .filter(Boolean)
          .join('');

        const lastPayment = Array.isArray(s.payments) && s.payments.length ? s.payments[s.payments.length - 1] : null;
        const totalPaid = Array.isArray(s.payments)
          ? s.payments.reduce((sum, p) => sum + (Number(p.feePaid) || 0), 0)
          : Number(s.feePaid || 0);
        const certs = Array.isArray(s.certificates) ? s.certificates : [];
        const certIds = new Set(certs.map((c) => c.courseId));
        const examMap = s.examResults && typeof s.examResults === 'object' ? s.examResults : {};
        const pendingApprovalExams = Object.values(examMap).filter((ex) => ex && ex.passed && !certIds.has(ex.courseId)).length;

        let statusBadge = '<span class="badge-pending">Pending</span>';
        if (rejected) statusBadge = '<span class="badge-paid badge-revoked">Rejected</span>';
        else if (approved) statusBadge = '<span class="badge-paid">Approved</span>';

        return `
          <tr>
            <td><code class="pass-id-code">${escapeHtml(s.passId)}</code><span class="student-info-sub">${s.portalPasswordHash ? '🔑 PW Set' : '⚠️ No PW'}</span></td>
            <td><strong>${escapeHtml(s.name)}</strong>${s.address ? `<span class="student-info-sub">📍 ${escapeHtml(s.address)}</span>` : ''}${s.email ? `<span class="student-info-sub">✉️ ${escapeHtml(s.email)}</span>` : ''}</td>
            <td>${escapeHtml(s.phone)}</td>
            <td>${courseCell || '—'}</td>
            <td><span class="cert-count-pill">🎓 ${certs.length} Issued</span>${pendingApprovalExams > 0 ? `<span class="exam-approval-alert">📝 ${pendingApprovalExams} Exam Passed (Approve!)</span>` : ''}</td>
            <td><code>${escapeHtml((lastPayment && lastPayment.utr) || s.utr || '—')}</code><span class="student-info-sub">₹${totalPaid}</span></td>
            <td>${statusBadge}</td>
            <td>
              <div class="student-actions-cell">
                <button type="button" class="btn-approve-sm" data-approve-phone="${escapeHtml(s.phone)}" ${approved && !hasPendingCourses ? 'disabled' : ''}>Approve</button>
                <button type="button" class="btn-reject-sm" data-reject-phone="${escapeHtml(s.phone)}" ${rejected ? 'disabled' : ''}>Reject</button>
                <button type="button" class="btn-link-sm" data-manage-student="${escapeHtml(s.phone)}" title="View full details, reset password &amp; issue certificates">🎓 Certs / Details</button>
                ${approved ? `<button type="button" class="btn-link-sm" data-pass-link="${escapeHtml(s.phone)}" title="Copy 1-click Pass Link for another phone/incognito">🔗 Pass Link</button>` : ''}
                <button type="button" class="btn-delete-sm" data-delete-phone="${escapeHtml(s.phone)}">Delete</button>
              </div>
            </td>
          </tr>
        `;
      })
      .join('');
  }

  function renderContactLinks() {
    const cname = state.config.contactName || DEFAULT_CONFIG.contactName;
    const cphone = normalizePhone(state.config.contactPhone || DEFAULT_CONFIG.contactPhone) || '8116908973';
    const telHref = `tel:+91${cphone}`;
    const waHref = `https://wa.me/91${cphone}?text=${encodeURIComponent(`Hi ${cname}, I want details about ProSkill Computer & AI courses.`)}`;

    if ($('heroContactName')) $('heroContactName').textContent = cname;
    if ($('heroContactPhone')) $('heroContactPhone').textContent = cphone;
    if ($('heroCallLink')) $('heroCallLink').href = telHref;
    if ($('heroWaLink')) $('heroWaLink').href = waHref;

    if ($('sectionContactName')) $('sectionContactName').textContent = cname;
    if ($('sectionContactPhone')) $('sectionContactPhone').textContent = cphone;
    if ($('sectionCallBtn')) {
      $('sectionCallBtn').href = telHref;
      $('sectionCallBtn').textContent = `📞 Call ${cphone}`;
    }
    if ($('sectionWaBtn')) $('sectionWaBtn').href = waHref;

    if ($('floatCallBtn')) {
      $('floatCallBtn').href = telHref;
      $('floatCallBtn').textContent = `📞 Call ${cphone}`;
    }
    if ($('floatWaBtn')) $('floatWaBtn').href = waHref;
  }

  function renderUI() {
    const cname = state.config.contactName || DEFAULT_CONFIG.contactName;
    const cphone = normalizePhone(state.config.contactPhone || DEFAULT_CONFIG.contactPhone) || '8116908973';
    $('brandNameDisplay').textContent = state.config.academyName;
    $('footerBrandName').textContent = state.config.academyName;
    $('schedPayeeName').textContent = state.config.payeeName;
    $('schedUpiText').textContent = state.config.upiId;
    $('footerNoteText').textContent = `Live Online Classes: Sat, Sun & Wed 8:00 PM IST • Mentor: ${cname} (${cphone} Call & WhatsApp)`;

    renderContactLinks();
    renderCourseSelectors();
    renderHeroCard();
    renderCoursesGrid();
    renderClassroomGate();
    $('studentCountBadge').textContent = String(state.students.length);
    renderStudentsTable();
  }

  function openModal(id) {
    $(id).classList.remove('hidden');
  }

  function closeModal(id) {
    $(id).classList.add('hidden');
  }

  // Built-In In-App Live Meeting Room (Clear Audio, Voice & HD Video)
  function syncClassroomToolbarUI() {
    const noiseBtn = $('toggleNoiseBtn');
    const qSel = $('videoQualitySelect');
    if (noiseBtn) {
      noiseBtn.textContent = state.classroomNoiseSuppression ? '🔇 AI Voice Filter: ON' : '🔊 AI Voice Filter: OFF';
      noiseBtn.classList.toggle('btn-av-active', state.classroomNoiseSuppression);
    }
    if (qSel) qSel.value = String(state.classroomVideoQuality || 1080);
  }

  function openLiveClassroom(courseId, roleLabel, displayName) {
    const course = state.config.courses.find((c) => c.id === courseId) || state.config.courses[0];
    const baseUrl = (course.meetingUrl || 'https://meet.jit.si/ProSkill-Academy-LiveClass').trim();

    $('classroomModalTitle').textContent = `${course.icon} ${course.name}`;
    $('classroomMetaInfo').textContent = `Role: ${roleLabel} • ${course.classDays} • ${course.classTime}`;
    syncClassroomToolbarUI();
    openModal('classroomModal');

    if (window.ProSkillClassroomAV) {
      window.ProSkillClassroomAV.mountClassroom({
        containerEl: $('classroomFrameWrap'),
        fallbackLinkEl: $('classroomExternalFallback'),
        statusEl: $('classroomAvStatus'),
        baseUrl,
        displayName,
        isTeacher: String(roleLabel).toLowerCase().includes('teacher'),
        qualityRes: state.classroomVideoQuality,
        noiseSuppression: state.classroomNoiseSuppression
      });
    } else {
      const safeName = encodeURIComponent(displayName || 'Participant');
      const separator = baseUrl.includes('#') ? '&' : '#';
      const embedUrl = `${baseUrl}${separator}userInfo.displayName="${safeName}"&config.prejoinPageEnabled=false`;
      $('classroomExternalFallback').href = baseUrl;
      $('classroomFrameWrap').innerHTML = `<iframe src="${escapeHtml(embedUrl)}" allow="camera; microphone; display-capture; fullscreen; autoplay" allowfullscreen title="Live Online Classroom"></iframe>`;
    }
  }

  function leaveLiveClassroom() {
    if (window.ProSkillClassroomAV) {
      window.ProSkillClassroomAV.unmountClassroom($('classroomFrameWrap'));
    } else {
      $('classroomFrameWrap').innerHTML = '';
    }
    closeModal('classroomModal');
  }

  function updateEnrollModalFee() {
    const cid = $('enrollCourseSelect').value;
    const course = getCourseById(cid);
    $('modalFeeAmount').textContent = `₹${Number(course.fee)}`;
  }

  function startEnrollFlow(courseId) {
    renderCourseSelectors();
    $('enrollCourseSelect').value = courseId || state.selectedHeroCourseId || 'excel';
    updateEnrollModalFee();
    $('enrollStep1').classList.remove('hidden');
    $('enrollStep2').classList.add('hidden');
    $('stuUtr').value = '';
    openModal('enrollModal');
  }

  function buildUpiUri(course) {
    const params = new URLSearchParams({
      pa: state.config.upiId.trim(),
      pn: state.config.payeeName.slice(0, 35),
      am: String(Number(course.fee) || 999),
      cu: 'INR',
      tn: `${course.name} Fee`.slice(0, 45)
    });
    return `upi://pay?${params.toString()}`;
  }

  function studentHasCourse(student, courseId) {
    if (!isStudentApproved(student)) return false;
    const list = Array.isArray(student.unlockedCourses) ? student.unlockedCourses : [];
    if (courseId === 'combo') return state.config.courses.every((c) => list.includes(c.id));
    return list.includes(courseId);
  }

  async function handleProceedToPay() {
    const courseId = $('enrollCourseSelect').value;
    const course = getCourseById(courseId);
    const name = $('stuName').value.trim();
    const phone = normalizePhone($('stuPhone').value);
    const address = $('stuAddress') ? $('stuAddress').value.trim() : '';
    const email = $('stuEmail').value.trim();
    const portalPassRaw = $('stuPortalPass') ? $('stuPortalPass').value.trim() : '';

    if (name.length < 2) {
      showToast('Please enter your full name.');
      return;
    }
    if (phone.length !== 10) {
      showToast('Please enter a valid 10-digit mobile number.');
      return;
    }
    if ($('stuAddress') && address.length < 2) {
      showToast('Please enter your address or city.');
      return;
    }

    const existing = state.students.find((s) => s.phone === phone);
    if ($('stuPortalPass') && !existing && !validatePasswordFormat(portalPassRaw)) {
      showToast('Password must match format like 000@lkj (min 6 chars: numbers + @/#/$ symbol + letters).');
      return;
    }
    if ($('stuPortalPass') && portalPassRaw && !validatePasswordFormat(portalPassRaw)) {
      showToast('Password must match format like 000@lkj (min 6 chars: numbers + @/#/$ symbol + letters).');
      return;
    }

    const portalPasswordHash = portalPassRaw ? await hashPassword(portalPassRaw) : (existing && existing.portalPasswordHash) || '';

    // Automatically log prospective visitor/booking interest to Visitor Leads Admin
    recordVisitorLead({
      name,
      phone,
      address: address || 'Not provided',
      courseId,
      source: 'Main Website (Course Booking)'
    });

    if (existing && studentHasCourse(existing, courseId)) {
      if (portalPassRaw && portalPasswordHash !== existing.portalPasswordHash) {
        existing.portalPasswordHash = portalPasswordHash;
        await upsertStudent(existing);
      }
      state.activePhone = existing.phone;
      localStorage.setItem(STORAGE_KEYS.ACTIVE_PHONE, existing.phone);
      closeModal('enrollModal');
      renderUI();
      showToast(`Welcome back ${existing.name}! You already paid for ${course.name} — ₹0 free access unlocked.`);
      $('schedule').scrollIntoView({ behavior: 'smooth' });
      return;
    }

    state.pendingEnrollment = { courseId, name, phone, address, email, portalPasswordHash };

    const upiUri = buildUpiUri(course);
    $('scannerAvatar').textContent = (state.config.payeeName || 'S').trim().charAt(0).toUpperCase();
    $('scannerPayeeName').textContent = state.config.payeeName;
    $('modalUpiId').textContent = state.config.upiId;
    $('modalPayCourseName').textContent = course.name;
    $('modalPayAmt2').textContent = `₹${Number(course.fee)}`;
    $('upiDeepLinkBtn').href = upiUri;
    $('upiQrContainer').innerHTML = window.SimpleQR.renderSvg(upiUri, 180);

    $('enrollStep1').classList.add('hidden');
    $('enrollStep2').classList.remove('hidden');
  }

  async function upsertStudent(record, opts = {}) {
    const idx = state.students.findIndex((s) => s.phone === record.phone);
    if (idx >= 0) state.students[idx] = record;
    else state.students.unshift(record);
    saveStudentsLocal();

    const adminPin = state.verifiedAdminPin || state.config.adminPin || '2001';
    if (!opts.skipCloud && (opts.isAdminAction !== false || state.verifiedAdminPin)) {
      const payload = {
        unlockedCourses: Array.isArray(record.unlockedCourses) ? record.unlockedCourses : [],
        pendingCourses: Array.isArray(record.pendingCourses) ? record.pendingCourses : [],
        payments: Array.isArray(record.payments) ? record.payments : [],
        certificates: Array.isArray(record.certificates) ? record.certificates : [],
        examResults: record.examResults && typeof record.examResults === 'object' ? record.examResults : {},
        joinedAt: record.joinedAt || new Date().toISOString()
      };
      const cloudRes = await callSpaceAction('adminUpsertStudent', {
        adminPin: String(adminPin),
        phone: String(record.phone || ''),
        passId: String(record.passId || ''),
        name: String(record.name || 'Student'),
        address: String(record.address || ''),
        email: String(record.email || ''),
        portalPasswordHash: String(record.portalPasswordHash || ''),
        status: String(record.status || 'approved'),
        payloadJson: JSON.stringify(payload)
      });
      if (cloudRes.ok && cloudRes.data && cloudRes.data.student) {
        const sIdx = state.students.findIndex((s) => s.phone === cloudRes.data.student.phone);
        if (sIdx >= 0) state.students[sIdx] = cloudRes.data.student;
        saveStudentsLocal();
      }
    }

    if (state.db) {
      try {
        await state.db.collection('students').doc(record.phone).set(record, { merge: true });
      } catch (err) {
        console.warn('Firestore student save error:', err);
      }
    }
  }

  async function deleteStudentByPhone(phone) {
    state.students = state.students.filter((s) => s.phone !== phone);
    saveStudentsLocal();
    if (state.activePhone === phone) {
      state.activePhone = null;
      localStorage.removeItem(STORAGE_KEYS.ACTIVE_PHONE);
    }
    const adminPin = state.verifiedAdminPin || state.config.adminPin || '2001';
    await callSpaceAction('adminDeleteStudent', { adminPin: String(adminPin), phone: String(phone) });
    if (state.db) {
      try {
        await state.db.collection('students').doc(phone).delete();
      } catch (err) {
        console.warn('Firestore student delete error:', err);
      }
    }
  }

  function applyCourseUnlockToRecord(existing, name, phone, email, courseId, utr, feePaid, autoApprove = false, extra = {}) {
    const requestedIds = courseId === 'combo' ? state.config.courses.map((c) => c.id) : [courseId];
    const course = getCourseById(courseId);
    const prevUnlocked = existing && Array.isArray(existing.unlockedCourses) ? existing.unlockedCourses : [];
    const prevPending = existing && Array.isArray(existing.pendingCourses) ? existing.pendingCourses : [];
    const prevPayments = existing && Array.isArray(existing.payments) ? existing.payments : [];
    const prevCerts = existing && Array.isArray(existing.certificates) ? existing.certificates : [];
    const prevExams = existing && existing.examResults && typeof existing.examResults === 'object' ? existing.examResults : {};
    const paymentEntry = {
      courseId,
      courseName: course.name,
      feePaid: Number(feePaid) || 0,
      utr,
      paidAt: new Date().toISOString()
    };

    const wasApproved = isStudentApproved(existing);
    const unlockedCourses = autoApprove
      ? Array.from(new Set([...prevUnlocked, ...requestedIds]))
      : prevUnlocked;
    const pendingCourses = autoApprove
      ? prevPending.filter((id) => !requestedIds.includes(id))
      : Array.from(new Set([...prevPending, ...requestedIds.filter((id) => !prevUnlocked.includes(id))]));

    let status = 'pending';
    if (autoApprove) status = 'approved';
    else if (wasApproved) status = 'approved';

    return {
      passId: (existing && existing.passId) || `PASS-${phone.slice(-4)}-${Math.floor(1000 + Math.random() * 9000)}`,
      name: name || (existing && existing.name) || 'Student',
      phone,
      address: extra.address || (existing && existing.address) || '',
      email: email || (existing && existing.email) || '',
      portalPasswordHash: extra.portalPasswordHash || (existing && existing.portalPasswordHash) || '',
      unlockedCourses,
      pendingCourses,
      payments: [...prevPayments, paymentEntry],
      certificates: prevCerts,
      examResults: prevExams,
      status,
      joinedAt: (existing && existing.joinedAt) || new Date().toISOString()
    };
  }

  async function handleConfirmPayment() {
    const utr = $('stuUtr').value.trim();
    if (utr.length < 6) {
      showToast('Please enter a valid UPI Transaction ID / UTR number.');
      return;
    }
    const pending = state.pendingEnrollment;
    if (!pending) return;

    const course = getCourseById(pending.courseId);
    const existing = state.students.find((s) => s.phone === pending.phone);
    const updated = applyCourseUnlockToRecord(
      existing,
      pending.name,
      pending.phone,
      pending.email,
      pending.courseId,
      utr,
      course.fee,
      false,
      { address: pending.address, portalPasswordHash: pending.portalPasswordHash }
    );

    const cloudBooking = await callSpaceAction('submitBooking', {
      phone: pending.phone,
      passId: updated.passId,
      name: pending.name,
      address: pending.address || '',
      email: pending.email || '',
      portalPasswordHash: pending.portalPasswordHash || '',
      courseId: pending.courseId,
      courseName: course.name,
      utr,
      feePaid: Number(course.fee) || 0
    });
    const finalRecord = cloudBooking.ok && cloudBooking.data && cloudBooking.data.student
      ? cloudBooking.data.student
      : updated;

    await upsertStudent(finalRecord, { skipCloud: true });
    state.activePhone = finalRecord.phone;
    localStorage.setItem(STORAGE_KEYS.ACTIVE_PHONE, finalRecord.phone);
    localStorage.setItem('proskill_academy_portal_session_v1', finalRecord.passId);

    closeModal('enrollModal');
    renderUI();
    showToast(`Booked ${course.name}! Your Student Login ID: ${finalRecord.passId}`);
    $('schedule').scrollIntoView({ behavior: 'smooth' });
  }

  async function handleReturningCheck() {
    const raw = $('returnLookupInput').value.trim();
    const errEl = $('returnErrorMsg');
    errEl.classList.add('hidden');

    if (!raw) {
      errEl.textContent = 'Enter your registered 10-digit mobile number or Student Pass ID.';
      errEl.classList.remove('hidden');
      return;
    }

    // Re-sync from localStorage first
    syncStudentsFromLocal();

    const cleanRaw = raw.replace(/\s+/g, '');
    const phone = normalizePhone(cleanRaw);
    let found = state.students.find((s) => matchesStudentLookup(s, raw));

    // Always query Spacefast Cloud DB so Teacher-created & approved IDs work across any device!
    const cloudLookup = await callSpaceAction('lookupStudent', { lookup: raw });
    if (cloudLookup.ok && cloudLookup.data && cloudLookup.data.found && cloudLookup.data.student) {
      const cloudStu = cloudLookup.data.student;
      found = found && found.portalPasswordHash && !cloudStu.portalPasswordHash
        ? { ...cloudStu, portalPasswordHash: found.portalPasswordHash }
        : cloudStu;
      await upsertStudent(found, { skipCloud: true });
    }

    if (!found && state.db) {
      try {
        if (phone.length === 10) {
          const doc = await state.db.collection('students').doc(phone).get();
          if (doc.exists) found = doc.data();
        } else {
          const snap = await state.db
            .collection('students')
            .where('passId', '==', cleanRaw.toUpperCase())
            .limit(1)
            .get();
          if (!snap.empty) found = snap.docs[0].data();
        }
        if (found) await upsertStudent(found, { skipCloud: true });
      } catch (_err) {
        // Ignore network error
      }
    }

    if (!found) {
      errEl.textContent =
        'No record found for this Mobile / Pass ID. Please check the ID carefully (e.g. 9876543210 or PASS-XXXX-XXXX) or contact Krishna Paul.';
      errEl.classList.remove('hidden');
      return;
    }
    if (found.status === 'rejected') {
      errEl.textContent = 'Your access was rejected by the Teacher. Please contact the admin.';
      errEl.classList.remove('hidden');
      return;
    }
    if (!isStudentApproved(found)) {
      errEl.textContent = `⏳ Pass ID ${found.passId} is pending Teacher Approval. Please wait for the Teacher to approve your payment.`;
      errEl.classList.remove('hidden');
      return;
    }

    state.activePhone = found.phone;
    localStorage.setItem(STORAGE_KEYS.ACTIVE_PHONE, found.phone);
    closeModal('returnModal');
    renderUI();
    showToast(`Welcome back ${found.name}! Click "Join Live Room" on your course.`);
    $('schedule').scrollIntoView({ behavior: 'smooth' });
  }

  function populateAdminInputs() {
    $('cfgAcademyName').value = state.config.academyName;
    $('cfgPayeeName').value = state.config.payeeName;
    if ($('cfgContactName')) $('cfgContactName').value = state.config.contactName || DEFAULT_CONFIG.contactName;
    if ($('cfgContactPhone')) $('cfgContactPhone').value = state.config.contactPhone || DEFAULT_CONFIG.contactPhone;
    $('cfgUpiId').value = state.config.upiId;
    $('cfgComboFee').value = state.config.comboFee;
    if ($('cfgComboDuration')) $('cfgComboDuration').value = state.config.comboDurationEn || DEFAULT_CONFIG.comboDurationEn;
    $('cfgNewPin').value = '';

    const teacherCourse = getCourseById($('teacherRoomCourseSelect').value || 'excel');
    $('teacherRoomStatusToggle').value = teacherCourse.classStatus || 'Scheduled';

    $('adminCoursesEditor').innerHTML = state.config.courses
      .map(
        (c) => `
          <div class="admin-course-card" data-admin-course="${escapeHtml(c.id)}">
            <h4>${c.icon} ${escapeHtml(c.name)}</h4>
            <div class="form-group">
              <label>Course Fee (₹ INR)</label>
              <input type="number" data-field="fee" min="1" step="1" value="${Number(c.fee)}" />
            </div>
            <div class="form-group">
              <label>Course Duration</label>
              <input type="text" data-field="durationEn" value="${escapeHtml(c.durationEn || '4 Weeks')}" />
            </div>
            <div class="form-group">
              <label>Class Days</label>
              <input type="text" data-field="classDays" value="${escapeHtml(c.classDays)}" />
            </div>
            <div class="form-group">
              <label>Class Time</label>
              <input type="text" data-field="classTime" value="${escapeHtml(c.classTime)}" />
            </div>
            <div class="form-group">
              <label>Live Status</label>
              <select data-field="classStatus">
                <option value="Scheduled" ${c.classStatus === 'Scheduled' ? 'selected' : ''}>Scheduled</option>
                <option value="Starting Soon" ${c.classStatus === 'Starting Soon' ? 'selected' : ''}>Starting Soon</option>
                <option value="Live Now" ${c.classStatus === 'Live Now' ? 'selected' : ''}>🔴 Live Now</option>
              </select>
            </div>
            <div class="form-group">
              <label>Meeting Room Link (In-App Jitsi or Custom Meet/Zoom)</label>
              <input type="url" data-field="meetingUrl" value="${escapeHtml(c.meetingUrl)}" />
            </div>
          </div>
        `
      )
      .join('');

    $('shareableLinkOutput').value = buildShareUrl();
    if (state.firebaseConfig) {
      $('cfgFirebaseJson').value = JSON.stringify(state.firebaseConfig, null, 2);
      $('firebaseStatusText').textContent = state.db ? '✅ Connected to Firebase Cloud Sync' : 'Configured';
    }
  }

  async function saveCoursesFromAdmin() {
    const comboFee = Number($('cfgComboFee').value);
    if (!comboFee || comboFee < 1) {
      showToast('Combo fee must be at least ₹1.');
      return;
    }

    const comboDurationEn = ($('cfgComboDuration') && $('cfgComboDuration').value.trim()) || state.config.comboDurationEn;
    const updatedCourses = state.config.courses.map((c) => {
      const card = document.querySelector(`[data-admin-course="${c.id}"]`);
      if (!card) return c;
      const fee = Number(card.querySelector('[data-field="fee"]').value);
      const dur = card.querySelector('[data-field="durationEn"]').value.trim() || c.durationEn;
      return {
        ...c,
        fee: fee && fee >= 1 ? fee : c.fee,
        durationEn: dur,
        durationBn: dur,
        classDays: card.querySelector('[data-field="classDays"]').value.trim() || c.classDays,
        classTime: card.querySelector('[data-field="classTime"]').value.trim() || c.classTime,
        classStatus: card.querySelector('[data-field="classStatus"]').value,
        meetingUrl: card.querySelector('[data-field="meetingUrl"]').value.trim() || c.meetingUrl
      };
    });

    state.config = { ...state.config, comboFee, comboDurationEn, comboDurationBn: comboDurationEn, courses: updatedCourses };
    saveConfigLocal();
    await syncConfigToFirebase();
    $('shareableLinkOutput').value = buildShareUrl();
    renderUI();

    const t = $('coursesSaveToast');
    t.classList.remove('hidden');
    setTimeout(() => t.classList.add('hidden'), 2500);
    showToast('All course fees & timings saved!');
  }

  async function saveGeneralFromAdmin() {
    const newPin = $('cfgNewPin').value.trim();
    const contactPhoneRaw = $('cfgContactPhone') ? $('cfgContactPhone').value : DEFAULT_CONFIG.contactPhone;
    state.config = {
      ...state.config,
      academyName: $('cfgAcademyName').value.trim() || DEFAULT_CONFIG.academyName,
      payeeName: $('cfgPayeeName').value.trim() || DEFAULT_CONFIG.payeeName,
      contactName: ($('cfgContactName') && $('cfgContactName').value.trim()) || DEFAULT_CONFIG.contactName,
      contactPhone: normalizePhone(contactPhoneRaw) || DEFAULT_CONFIG.contactPhone,
      upiId: $('cfgUpiId').value.trim() || DEFAULT_CONFIG.upiId,
      adminPin: newPin || state.config.adminPin
    };
    saveConfigLocal();
    await syncConfigToFirebase();
    $('shareableLinkOutput').value = buildShareUrl();
    renderUI();

    const t = $('generalSaveToast');
    t.classList.remove('hidden');
    setTimeout(() => t.classList.add('hidden'), 2500);
    showToast('General & GPay settings saved!');
  }

  async function syncConfigToFirebase() {
    const adminPin = state.verifiedAdminPin || state.config.adminPin || '2001';
    callSpaceAction('adminSaveConfig', {
      adminPin: String(adminPin),
      configJson: JSON.stringify(state.config)
    }).catch(() => {});

    if (!state.db) return;
    try {
      const { adminPin: _omit, ...publicCfg } = state.config;
      await state.db.collection('settings').doc('main').set(publicCfg, { merge: true });
    } catch (err) {
      console.warn('Firestore settings save error:', err);
    }
  }

  async function initFirebaseIfConfigured() {
    if (!state.firebaseConfig || !state.firebaseConfig.apiKey || !state.firebaseConfig.projectId) return;
    try {
      await loadScript('https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js');
      await loadScript('https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore-compat.js');
      if (!window.firebase.apps.length) window.firebase.initializeApp(state.firebaseConfig);
      state.db = window.firebase.firestore();
      $('firebaseStatusText').textContent = '✅ Connected to Firebase Cloud Sync';

      state.db.collection('settings').doc('main').onSnapshot((snap) => {
        if (snap.exists) {
          const data = snap.data();
          state.config = { ...state.config, ...data, courses: mergeCourses(data.courses) };
          saveConfigLocal();
          renderUI();
        }
      });

      state.db.collection('students').onSnapshot((snap) => {
        const list = [];
        snap.forEach((doc) => list.push(doc.data()));
        state.students = list;
        saveStudentsLocal();
        renderUI();
      });

      state.db.collection('leads').onSnapshot((snap) => {
        const list = [];
        snap.forEach((doc) => list.push(doc.data()));
        list.sort((a, b) => String(b.visitedAt || '').localeCompare(String(a.visitedAt || '')));
        state.leads = list;
        saveLeadsLocal();
      });
    } catch (_err) {
      $('firebaseStatusText').textContent = '⚠️ Firebase connection failed. Check config JSON.';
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

  function copyText(text, label) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => showToast(`${label} copied!`));
    } else {
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
      showToast(`${label} copied!`);
    }
  }

  function bindEvents() {
    $('mobileMenuBtn').addEventListener('click', () => $('mobileDrawer').classList.toggle('hidden'));
    document.querySelectorAll('.mobile-link').forEach((a) => {
      a.addEventListener('click', () => $('mobileDrawer').classList.add('hidden'));
    });

    const toggleLang = () => {
      state.lang = state.lang === 'en' ? 'bn' : 'en';
      applyLanguage();
    };
    $('langToggleBtn').addEventListener('click', toggleLang);
    $('mobileLangToggleBtn').addEventListener('click', toggleLang);

    $('heroCourseSelect').addEventListener('change', (e) => {
      state.selectedHeroCourseId = e.target.value;
      renderHeroCard();
    });

    $('heroJoinFirstBtn').addEventListener('click', () => startEnrollFlow(state.selectedHeroCourseId));
    $('cardJoinBtn').addEventListener('click', () => startEnrollFlow(state.selectedHeroCourseId));
    $('gatePayBtn').addEventListener('click', () => startEnrollFlow(state.selectedHeroCourseId));
    $('addAnotherCourseBtn').addEventListener('click', () => startEnrollFlow('excel'));
    $('joinComboBtn').addEventListener('click', () => startEnrollFlow('combo'));

    $('coursesGrid').addEventListener('click', (e) => {
      const joinBtn = e.target.closest('[data-join-course]');
      if (joinBtn) {
        startEnrollFlow(joinBtn.getAttribute('data-join-course'));
        return;
      }
      const freeBtn = e.target.closest('[data-free-course]');
      if (freeBtn) {
        $('returnErrorMsg').classList.add('hidden');
        openModal('returnModal');
      }
    });

    $('unlockedCoursesList').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-enter-room]');
      if (!btn) return;
      const cid = btn.getAttribute('data-enter-room');
      const stu = state.students.find((s) => s.phone === state.activePhone);
      if (!stu || !isStudentApproved(stu) || !(stu.unlockedCourses || []).includes(cid)) {
        showToast('Access blocked: waiting for Teacher Approval.');
        return;
      }
      openLiveClassroom(cid, 'Student', stu.name || 'Student');
    });

    $('leaveClassroomBtn').addEventListener('click', leaveLiveClassroom);

    if ($('toggleNoiseBtn')) {
      $('toggleNoiseBtn').addEventListener('click', () => {
        state.classroomNoiseSuppression = !state.classroomNoiseSuppression;
        syncClassroomToolbarUI();
        if (window.ProSkillClassroomAV) {
          window.ProSkillClassroomAV.updateLiveQuality({
            containerEl: $('classroomFrameWrap'),
            fallbackLinkEl: $('classroomExternalFallback'),
            statusEl: $('classroomAvStatus'),
            qualityRes: state.classroomVideoQuality,
            noiseSuppression: state.classroomNoiseSuppression
          });
        }
        showToast(state.classroomNoiseSuppression ? 'AI Background Voice Noise Filter ON' : 'AI Background Noise Filter OFF');
      });
    }

    if ($('videoQualitySelect')) {
      $('videoQualitySelect').addEventListener('change', (e) => {
        state.classroomVideoQuality = Number(e.target.value) === 720 ? 720 : 1080;
        if (window.ProSkillClassroomAV) {
          window.ProSkillClassroomAV.updateLiveQuality({
            containerEl: $('classroomFrameWrap'),
            fallbackLinkEl: $('classroomExternalFallback'),
            statusEl: $('classroomAvStatus'),
            qualityRes: state.classroomVideoQuality,
            noiseSuppression: state.classroomNoiseSuppression
          });
        }
        showToast(`Video quality set to ${state.classroomVideoQuality}p HD`);
      });
    }

    if ($('avCheckBtn')) {
      $('avCheckBtn').addEventListener('click', () => {
        if (window.ProSkillClassroomAV) {
          window.ProSkillClassroomAV.toggleAvTestOverlay($('classroomFrameWrap'), { lang: state.lang });
        }
      });
    }

    const openReturn = () => {
      $('returnErrorMsg').classList.add('hidden');
      openModal('returnModal');
    };
    $('heroReturningBtn').addEventListener('click', openReturn);
    $('cardFreeReturnBtn').addEventListener('click', openReturn);
    $('gateFreeBtn').addEventListener('click', openReturn);

    $('enrollCourseSelect').addEventListener('change', updateEnrollModalFee);
    $('proceedToPayBtn').addEventListener('click', handleProceedToPay);
    $('backToStep1Btn').addEventListener('click', () => {
      $('enrollStep2').classList.add('hidden');
      $('enrollStep1').classList.remove('hidden');
    });
    $('confirmPaymentBtn').addEventListener('click', handleConfirmPayment);
    $('copyUpiBtn').addEventListener('click', () => copyText(state.config.upiId, 'UPI ID'));
    $('verifyReturnBtn').addEventListener('click', handleReturningCheck);
    $('returnLookupInput').addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        handleReturningCheck();
      }
    });

    window.addEventListener('storage', (e) => {
      if (e.key === STORAGE_KEYS.STUDENTS || e.key === STORAGE_KEYS.CONFIG || e.key === STORAGE_KEYS.ACTIVE_PHONE) {
        loadLocalState();
        renderUI();
      }
    });

    $('logoutStudentBtn').addEventListener('click', () => {
      state.activePhone = null;
      localStorage.removeItem(STORAGE_KEYS.ACTIVE_PHONE);
      renderUI();
      showToast('Signed out of student pass on this device.');
    });

    // Admin
    const openAdmin = () => {
      $('mobileDrawer').classList.add('hidden');
      $('adminPinInput').value = '';
      $('adminPinError').classList.add('hidden');
      $('adminLoginView').classList.remove('hidden');
      $('adminDashView').classList.add('hidden');
      openModal('adminModal');
    };
    $('openAdminBtn').addEventListener('click', openAdmin);
    $('mobileAdminBtn').addEventListener('click', openAdmin);
    $('footerAdminBtn').addEventListener('click', openAdmin);
    $('gateTeacherRoomBtn').addEventListener('click', openAdmin);

    $('adminLoginSubmitBtn').addEventListener('click', async () => {
      const enteredPin = $('adminPinInput').value.trim();
      const btn = $('adminLoginSubmitBtn');
      const prevBtnTxt = btn.textContent;
      btn.disabled = true;
      btn.textContent = 'Checking...';

      const res = await callSpaceAction('adminVerifyAndLoad', { adminPin: enteredPin });
      btn.disabled = false;
      btn.textContent = prevBtnTxt;

      if (res.ok && res.data) {
        state.verifiedAdminPin = enteredPin;
        const cloudStudents = Array.isArray(res.data.students) ? res.data.students : [];
        const localOnly = state.students.filter((ls) => !cloudStudents.some((cs) => cs.phone === ls.phone));
        state.students = [...localOnly, ...cloudStudents];
        saveStudentsLocal();

        // Automatically upload any legacy local-only students to Spacefast Cloud DB so all devices see them
        for (const stu of localOnly) {
          await upsertStudent(stu);
        }

        if (Array.isArray(res.data.leads) && res.data.leads.length) {
          const mergedLeads = [...res.data.leads];
          state.leads.forEach((ll) => {
            if (!mergedLeads.some((cl) => cl.phone === ll.phone)) mergedLeads.push(ll);
          });
          state.leads = mergedLeads;
          saveLeadsLocal();
        }
        if (res.data.config && typeof res.data.config === 'object') {
          state.config = {
            ...state.config,
            ...res.data.config,
            courses: mergeCourses(res.data.config.courses)
          };
          saveConfigLocal();
        }

        $('adminLoginView').classList.add('hidden');
        $('adminDashView').classList.remove('hidden');
        renderUI();
        populateAdminInputs();
        return;
      }

      // If offline/static-only fallback without /wp-json runtime
      if (!res.status && enteredPin === String(state.config.adminPin)) {
        state.verifiedAdminPin = enteredPin;
        $('adminLoginView').classList.add('hidden');
        $('adminDashView').classList.remove('hidden');
        populateAdminInputs();
        return;
      }

      $('adminPinError').classList.remove('hidden');
    });
    $('adminPinInput').addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        $('adminLoginSubmitBtn').click();
      }
    });

    document.querySelectorAll('.tab-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.tab-btn').forEach((b) => b.classList.remove('active'));
        document.querySelectorAll('.tab-pane').forEach((p) => p.classList.remove('active'));
        btn.classList.add('active');
        $(btn.getAttribute('data-tab')).classList.add('active');
        if (btn.getAttribute('data-tab') === 'tabShare') {
          $('shareableLinkOutput').value = buildShareUrl();
        }
      });
    });

    $('teacherRoomCourseSelect').addEventListener('change', (e) => {
      const c = getCourseById(e.target.value);
      $('teacherRoomStatusToggle').value = c.classStatus || 'Scheduled';
    });

    $('saveTeacherRoomStatusBtn').addEventListener('click', async () => {
      const cid = $('teacherRoomCourseSelect').value;
      const newStatus = $('teacherRoomStatusToggle').value;
      const course = state.config.courses.find((c) => c.id === cid);
      if (!course) return;
      course.classStatus = newStatus;
      saveConfigLocal();
      await syncConfigToFirebase();
      renderUI();
      showToast(`${course.name} status updated to ${newStatus}`);
    });

    $('launchTeacherRoomBtn').addEventListener('click', async () => {
      const cid = $('teacherRoomCourseSelect').value;
      const newStatus = $('teacherRoomStatusToggle').value;
      const course = state.config.courses.find((c) => c.id === cid);
      if (course && course.classStatus !== newStatus) {
        course.classStatus = newStatus;
        saveConfigLocal();
        await syncConfigToFirebase();
        renderUI();
      }
      closeModal('adminModal');
      openLiveClassroom(cid, 'Teacher Host', `${state.config.payeeName} (Teacher)`);
    });

    $('saveCoursesBtn').addEventListener('click', saveCoursesFromAdmin);
    $('saveGeneralBtn').addEventListener('click', saveGeneralFromAdmin);

    $('manualAddStudentBtn').addEventListener('click', async () => {
      const courseId = $('manualStuCourse').value;
      const name = $('manualStuName').value.trim();
      const phone = normalizePhone($('manualStuPhone').value);
      const address = $('manualStuAddress') ? $('manualStuAddress').value.trim() : '';
      const utr = $('manualStuUtr').value.trim() || 'TEACHER-APPROVED';
      if (name.length < 2 || phone.length !== 10) {
        showToast('Enter student name and 10-digit mobile number.');
        return;
      }
      const course = getCourseById(courseId);
      const existing = state.students.find((s) => s.phone === phone);
      const updated = applyCourseUnlockToRecord(existing, name, phone, '', courseId, utr, course.fee, true, { address });
      await upsertStudent(updated);
      $('manualStuName').value = '';
      $('manualStuPhone').value = '';
      if ($('manualStuAddress')) $('manualStuAddress').value = '';
      $('manualStuUtr').value = '';
      renderUI();

      const banner = $('manualCreatedBanner');
      if (banner) {
        banner.innerHTML = `
          <span>✅ <strong>${escapeHtml(updated.name)}</strong> Approved! Student ID: <code>${escapeHtml(updated.passId)}</code> (Mobile: <code>${escapeHtml(updated.phone)}</code>)</span>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" class="btn-link-sm" id="copyCreatedIdBtn">📋 Copy Student ID</button>
            <button type="button" class="btn-link-sm" id="copyCreatedLinkBtn">🔗 Copy Pass Link</button>
          </div>
        `;
        banner.classList.remove('hidden');
        const copyIdBtn = $('copyCreatedIdBtn');
        const copyLinkBtn = $('copyCreatedLinkBtn');
        if (copyIdBtn) copyIdBtn.onclick = () => copyText(updated.passId, 'Student ID');
        if (copyLinkBtn) copyLinkBtn.onclick = () => copyText(buildStudentPassUrl(updated), 'Pass Link');
      }
      showToast(`${name} pre-approved (${updated.passId}) & synced to Cloud!`);
    });

    function renderCertAdminModal(phone) {
      const stu = state.students.find((s) => s.phone === phone);
      if (!stu) return;
      state.activeCertStudentPhone = phone;

      const paymentsCount = Array.isArray(stu.payments) ? stu.payments.length : 0;
      const totalPaid = Array.isArray(stu.payments) ? stu.payments.reduce((s, p) => s + (Number(p.feePaid) || 0), 0) : 0;
      $('certStudentFullInfo').innerHTML = [
        ['Student Login ID', stu.passId],
        ['Full Name', stu.name],
        ['Mobile', stu.phone],
        ['Address / City', stu.address || '—'],
        ['Email', stu.email || '—'],
        ['Portal Password', stu.portalPasswordHash ? '✅ Custom Password Set' : '⚠️ Not set yet'],
        ['Payments Made', `${paymentsCount} (₹${totalPaid})`],
        ['Account Status', stu.status || 'pending']
      ]
        .map(([k, v]) => `<div><span>${escapeHtml(k)}</span><strong>${escapeHtml(v)}</strong></div>`)
        .join('');

      const unlocked = Array.isArray(stu.unlockedCourses) && stu.unlockedCourses.length
        ? stu.unlockedCourses
        : state.config.courses.map((c) => c.id);
      $('certCourseSelect').innerHTML = unlocked
        .map((cid) => {
          const c = getCourseById(cid);
          return `<option value="${escapeHtml(c.id)}">${escapeHtml(c.name)} (${escapeHtml(getCourseDuration(c))})</option>`;
        })
        .join('');

      const certs = Array.isArray(stu.certificates) ? stu.certificates : [];
      const certIds = new Set(certs.map((x) => x.courseId));
      const examList = stu.examResults && typeof stu.examResults === 'object' ? Object.values(stu.examResults) : [];

      if ($('certExamApprovalList')) {
        $('certExamApprovalList').innerHTML = examList.length
          ? examList
              .map((ex) => {
                const alreadyIssued = certIds.has(ex.courseId);
                let actionHtml = '<span class="badge-paid badge-revoked">Failed (&lt;60%)</span>';
                if (alreadyIssued) {
                  actionHtml = '<span class="badge-paid">✅ Certificate Approved</span>';
                } else if (ex.passed) {
                  actionHtml = `<button type="button" class="btn-approve-sm" data-approve-exam-cert="${escapeHtml(ex.courseId)}">✅ Approve &amp; Issue Certificate</button>`;
                }
                return `
                  <div class="issued-cert-row">
                    <div>
                      <strong>📝 ${escapeHtml(ex.courseName)} — ${Number(ex.score)}/${Number(ex.total)} (${Number(ex.percent)}%)</strong>
                      <span class="student-info-sub">${ex.passed ? '✅ Passed Exam' : '❌ Needs Retake'} • ${escapeHtml(new Date(ex.attemptedAt).toLocaleDateString('en-IN'))}</span>
                    </div>
                    ${actionHtml}
                  </div>
                `;
              })
              .join('')
          : '<p class="small-muted" style="margin:0;">Student has not submitted any portal exam yet.</p>';
      }

      $('certIssuedList').innerHTML = certs.length
        ? certs
            .map((cert) => `
              <div class="issued-cert-row">
                <div>
                  <strong>🏆 ${escapeHtml(cert.courseName)} (${escapeHtml(cert.grade)})</strong>
                  <span class="student-info-sub">Cert ID: <code>${escapeHtml(cert.certId)}</code> • Issued: ${escapeHtml(new Date(cert.issuedAt).toLocaleDateString('en-IN'))}</span>
                </div>
                <button type="button" class="btn-delete-sm" data-revoke-cert="${escapeHtml(cert.certId)}">Revoke</button>
              </div>
            `)
            .join('')
        : '<p class="small-muted" style="margin:0;">No certificates issued yet for this student.</p>';

      openModal('certAdminModal');
    }

    $('studentsTableBody').addEventListener('click', async (e) => {
      const manageBtn = e.target.closest('[data-manage-student]');
      if (manageBtn) {
        renderCertAdminModal(manageBtn.getAttribute('data-manage-student'));
        return;
      }

      const passLinkBtn = e.target.closest('[data-pass-link]');
      if (passLinkBtn) {
        const phone = passLinkBtn.getAttribute('data-pass-link');
        const stu = state.students.find((s) => s.phone === phone);
        if (!stu) return;
        copyText(buildStudentPassUrl(stu), `${stu.name}'s Pass Link`);
        return;
      }

      const approveBtn = e.target.closest('[data-approve-phone]');
      if (approveBtn) {
        const phone = approveBtn.getAttribute('data-approve-phone');
        const stu = state.students.find((s) => s.phone === phone);
        if (!stu) return;
        const pending = Array.isArray(stu.pendingCourses) ? stu.pendingCourses : [];
        const unlocked = Array.isArray(stu.unlockedCourses) ? stu.unlockedCourses : [];
        stu.unlockedCourses = Array.from(new Set([...unlocked, ...pending]));
        stu.pendingCourses = [];
        stu.status = 'approved';
        await upsertStudent(stu);
        renderUI();
        showToast(`${stu.name} approved! Classroom access unlocked.`);
        return;
      }

      const rejectBtn = e.target.closest('[data-reject-phone]');
      if (rejectBtn) {
        const phone = rejectBtn.getAttribute('data-reject-phone');
        const stu = state.students.find((s) => s.phone === phone);
        if (!stu) return;
        stu.status = 'rejected';
        await upsertStudent(stu);
        renderUI();
        showToast(`${stu.name} rejected. Classroom access blocked.`);
        return;
      }

      const deleteBtn = e.target.closest('[data-delete-phone]');
      if (deleteBtn) {
        const phone = deleteBtn.getAttribute('data-delete-phone');
        const stu = state.students.find((s) => s.phone === phone);
        await deleteStudentByPhone(phone);
        renderUI();
        showToast(`${stu ? stu.name : 'Student'} deleted.`);
      }
    });

    $('copyStudentPortalLinkBtn').addEventListener('click', () => {
      const stu = state.students.find((s) => s.phone === state.activeCertStudentPhone);
      if (stu) copyText(buildStudentPortalUrl(stu), `${stu.name}'s Student Portal Link`);
    });

    $('resetStudentPortalPassBtn').addEventListener('click', async () => {
      const stu = state.students.find((s) => s.phone === state.activeCertStudentPhone);
      if (!stu) return;
      stu.portalPasswordHash = '';
      await upsertStudent(stu);
      renderUI();
      renderCertAdminModal(stu.phone);
      showToast(`${stu.name}'s password reset! They can create a new password using Student ID + Mobile.`);
    });

    async function approveAndIssueCertificate(stu, cid, gradeOverride) {
      const course = getCourseById(cid);
      const ex = stu.examResults && stu.examResults[cid];
      let autoGrade = 'A+ Distinction';
      if (ex && typeof ex.percent === 'number') {
        if (ex.percent >= 100) autoGrade = 'A+ Distinction';
        else if (ex.percent >= 80) autoGrade = 'A Excellent';
        else autoGrade = 'B+ Passed';
      }
      const grade = gradeOverride || autoGrade;
      const certs = Array.isArray(stu.certificates) ? stu.certificates.filter((x) => x.courseId !== cid) : [];
      const newCert = {
        certId: `CERT-${cid.toUpperCase()}-${String(stu.phone || '0000').slice(-4)}`,
        courseId: cid,
        courseName: course.name,
        duration: course.durationEn || '6 Weeks',
        grade,
        issuedAt: new Date().toISOString(),
        issuedBy: state.config.contactName || 'Krishna Paul'
      };
      certs.unshift(newCert);
      stu.certificates = certs;
      if (stu.examResults && stu.examResults[cid]) {
        stu.examResults[cid].approvalStatus = 'approved';
      }
      await upsertStudent(stu);
      renderUI();
      renderCertAdminModal(stu.phone);
      showToast(`Certificate approved & issued for ${stu.name} (${course.name})!`);
    }

    $('certExamApprovalList').addEventListener('click', async (e) => {
      const btn = e.target.closest('[data-approve-exam-cert]');
      if (!btn) return;
      const stu = state.students.find((s) => s.phone === state.activeCertStudentPhone);
      if (!stu) return;
      await approveAndIssueCertificate(stu, btn.getAttribute('data-approve-exam-cert'), '');
    });

    $('issueCertSubmitBtn').addEventListener('click', async () => {
      const stu = state.students.find((s) => s.phone === state.activeCertStudentPhone);
      if (!stu) return;
      const cid = $('certCourseSelect').value;
      const grade = $('certGradeInput').value || 'A+ Distinction';
      await approveAndIssueCertificate(stu, cid, grade);
    });

    $('certIssuedList').addEventListener('click', async (e) => {
      const revBtn = e.target.closest('[data-revoke-cert]');
      if (!revBtn) return;
      const stu = state.students.find((s) => s.phone === state.activeCertStudentPhone);
      if (!stu) return;
      const certId = revBtn.getAttribute('data-revoke-cert');
      stu.certificates = (stu.certificates || []).filter((x) => x.certId !== certId);
      await upsertStudent(stu);
      renderUI();
      renderCertAdminModal(stu.phone);
      showToast('Certificate revoked.');
    });

    let clearAllArmed = false;
    let clearAllTimer = null;
    $('clearAllStudentsBtn').addEventListener('click', async () => {
      const btn = $('clearAllStudentsBtn');
      if (!state.students.length) {
        showToast('No students to delete.');
        return;
      }
      if (!clearAllArmed) {
        clearAllArmed = true;
        btn.textContent = '⚠️ Click Again to Confirm Delete All';
        clearTimeout(clearAllTimer);
        clearAllTimer = setTimeout(() => {
          clearAllArmed = false;
          btn.textContent = '🗑️ Delete All (Reset Test)';
        }, 3500);
        return;
      }
      clearAllArmed = false;
      clearTimeout(clearAllTimer);
      btn.textContent = '🗑️ Delete All (Reset Test)';
      const phones = state.students.map((s) => s.phone);
      for (const phone of phones) {
        await deleteStudentByPhone(phone);
      }
      renderUI();
      showToast('All student test records deleted!');
    });

    $('copyShareableLinkBtn').addEventListener('click', () => copyText($('shareableLinkOutput').value, 'Student Share Link'));
    $('footerShareBtn').addEventListener('click', () => copyText(buildShareUrl(), 'Student Share Link'));

    $('saveFirebaseBtn').addEventListener('click', () => {
      try {
        const parsed = JSON.parse($('cfgFirebaseJson').value.trim());
        if (!parsed.apiKey || !parsed.projectId) {
          showToast('Invalid Firebase config: apiKey and projectId are required.');
          return;
        }
        state.firebaseConfig = parsed;
        localStorage.setItem(STORAGE_KEYS.FIREBASE, JSON.stringify(parsed));
        $('shareableLinkOutput').value = buildShareUrl();
        initFirebaseIfConfigured();
        showToast('Firebase config saved & Share Link updated!');
      } catch (_err) {
        showToast('Invalid JSON format.');
      }
    });

    const leadForm = $('visitorLeadForm');
    if (leadForm) {
      leadForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const name = $('leadName').value.trim();
        const phone = normalizePhone($('leadPhone').value);
        const address = $('leadAddress').value.trim();
        const courseId = $('leadCourseSelect').value;

        if (name.length < 2) {
          showToast('Please enter your full name.');
          return;
        }
        if (phone.length !== 10) {
          showToast('Please enter a valid 10-digit phone number.');
          return;
        }
        if (address.length < 2) {
          showToast('Please enter your address or city.');
          return;
        }

        const saved = await recordVisitorLead({
          name,
          phone,
          address,
          courseId,
          source: 'Main Website (Inquiry Form)'
        });
        $('leadWaRedirectBtn').href = buildWhatsAppLeadUrl(saved);
        $('leadSuccessBox').classList.remove('hidden');
        leadForm.reset();
        $('leadCourseSelect').value = courseId;
        showToast('Inquiry submitted! Krishna Paul will contact you shortly.');
      });
    }

    document.querySelectorAll('[data-close]').forEach((btn) => {
      btn.addEventListener('click', () => closeModal(btn.getAttribute('data-close')));
    });
    document.querySelectorAll('.modal-overlay').forEach((overlay) => {
      overlay.addEventListener('click', (e) => {
        if (e.target === overlay) {
          if (overlay.id === 'classroomModal') leaveLiveClassroom();
          else overlay.classList.add('hidden');
        }
      });
    });
  }

  async function syncCloudPublicState() {
    try {
      const cfgRes = await callSpaceAction('getPublicConfig', {}, 'GET');
      if (cfgRes.ok && cfgRes.data && cfgRes.data.config) {
        const remoteCfg = cfgRes.data.config;
        state.config = {
          ...state.config,
          ...remoteCfg,
          courses: mergeCourses(remoteCfg.courses)
        };
        saveConfigLocal();
        renderUI();
      }
      if (state.activePhone) {
        const stuRes = await callSpaceAction('lookupStudent', { lookup: state.activePhone });
        if (stuRes.ok && stuRes.data && stuRes.data.found && stuRes.data.student) {
          await upsertStudent(stuRes.data.student, { skipCloud: true });
          renderUI();
        }
      }
    } catch (_err) {
      // Ignore silent cloud refresh error
    }
  }

  function init() {
    loadLocalState();
    applyLanguage();
    renderUI();
    bindEvents();
    initFirebaseIfConfigured();
    syncCloudPublicState();
  }

  document.addEventListener('DOMContentLoaded', init);
})();