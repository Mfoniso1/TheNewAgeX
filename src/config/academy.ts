export type AudienceMode = 'kids' | 'uni';
export type UniTrackId = 'web-dev' | 'mobile-dev' | 'video-animation' | 'web-mobile-bundle';
export type AgeGroupId = '7-9' | '10-13' | '14-17';
export type GoalId = 'coding' | 'animation' | 'robotics';
export type TrackId = 'yab' | 'animation' | 'robotics';

export interface UniTrack {
  id: UniTrackId;
  title: string;
  badge: string;
  tagline: string;
  description: string;
  stack: string[];
  projects: string[];
  outcome: string;
}

export interface LearningTier {
  id: AgeGroupId;
  name: string;
  ageLabel: string;
  summary: string;
  projects: string[];
  outcome: string;
}

export interface ProgramTrack {
  id: TrackId;
  goalId: GoalId;
  title: string;
  softwareName: string;
  softwareShort: string;
  status: 'enrolling' | 'coming-soon';
  statusBadge: string;
  ageRange: string;
  tagline: string;
  description: string;
  highlights: string[];
  ctaLabel: string;
  accent: 'emerald' | 'violet' | 'amber';
}

export interface PricingPlan {
  id: string;
  months: number;
  label: string;
  shortLabel: string;
  discountPercent: number;
  badge?: string;
  highlight?: boolean;
  positioning: string;
  features: string[];
}

export interface PromoCodeRule {
  code: string;
  type: 'percent' | 'fixed';
  value: number;
  label: string;
  description: string;
  stackable: boolean;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const ACADEMY_CONFIG = {
  brandName: 'NAX Tech Academy',
  legacyName: 'The New Age X',
  parentCompany: 'Page Solutions Ltd',
  rcNumber: 'RC 9478749',
  location: 'Port Harcourt, Nigeria',
  baseMonthlyRate: 30000,
  uniBaseMonthlyRate: 40000,
  uniAnimationBaseMonthlyRate: 30000,
  uniBundleBaseMonthlyRate: 80000,
  siblingDiscountPercent: 10,
  currencySymbol: '₦',
  whatsappNumber: '2349162676176',
  whatsappDisplay: '+234 916 267 6176',
  callPhoneDisplay: '08152104849',
  admissionsEmail: 'techskill.inclusion@gmail.com',
  studentPortalUrl: 'https://youngappbuilders.vercel.app/',
  websiteUrl: 'https://www.thenewagetechx.org',
  bankTransfer: {
    bankName: 'Polaris Bank',
    accountName: 'Page Solutions Ltd',
    accountNumber: '4092350734',
  },
  schedule: {
    liveClassesPerWeek: 2,
    liveDays: 'Fridays & Saturdays',
    classDuration: '2 hours per live class',
    maxClassSize: 20,
    weeklyProjectNote: 'Plus self-paced weekly projects (at least 2 practice days/week on YAB)',
    dataUsageNote: '~500MB per live class (works smoothly on 4G / MiFi)',
    recordedClasses: true,
  },
} as const;

export interface CohortInfo {
  monthYear: string;
  startDateLabel: string;
  shortLabel: string;
}

export type QuarterId = 'Q1' | 'Q2' | 'Q3' | 'Q4';

export interface MonthlyCohort {
  id: string; // e.g. 'cohort-2027-01'
  monthIndex: number; // 0..11
  monthName: string;
  monthYear: string;
  quarter: QuarterId;
  startIso: string; // YYYY-MM-DD
  openingWeekend: string;
  startDateLabel: string;
  shortLabel: string;
  schoolContext: string;
  highlightNote?: string;
}

export const COHORTS_2027: MonthlyCohort[] = [
  {
    id: 'cohort-2027-01',
    monthIndex: 0,
    monthName: 'January',
    monthYear: 'January 2027',
    quarter: 'Q1',
    startIso: '2027-01-08',
    openingWeekend: 'Fri, Jan 8 & Sat, Jan 9',
    startDateLabel: 'Friday, January 8, 2027',
    shortLabel: 'January 2027 Cohort · Starts Fri, Jan 8',
    schoolContext: '2nd Term Kickoff',
    highlightNote: 'New Year shift',
  },
  {
    id: 'cohort-2027-02',
    monthIndex: 1,
    monthName: 'February',
    monthYear: 'February 2027',
    quarter: 'Q1',
    startIso: '2027-02-05',
    openingWeekend: 'Fri, Feb 5 & Sat, Feb 6',
    startDateLabel: 'Friday, February 5, 2027',
    shortLabel: 'February 2027 Cohort · Starts Fri, Feb 5',
    schoolContext: 'Mid-Term Intake',
  },
  {
    id: 'cohort-2027-03',
    monthIndex: 2,
    monthName: 'March',
    monthYear: 'March 2027',
    quarter: 'Q1',
    startIso: '2027-03-05',
    openingWeekend: 'Fri, Mar 5 & Sat, Mar 6',
    startDateLabel: 'Friday, March 5, 2027',
    shortLabel: 'March 2027 Cohort · Starts Fri, Mar 5',
    schoolContext: 'Pre-Easter Intake',
  },
  {
    id: 'cohort-2027-04',
    monthIndex: 3,
    monthName: 'April',
    monthYear: 'April 2027',
    quarter: 'Q2',
    startIso: '2027-04-02',
    openingWeekend: 'Fri, Apr 2 & Sat, Apr 3',
    startDateLabel: 'Friday, April 2, 2027',
    shortLabel: 'April 2027 Cohort · Starts Fri, Apr 2',
    schoolContext: 'Easter Holiday Intake',
  },
  {
    id: 'cohort-2027-05',
    monthIndex: 4,
    monthName: 'May',
    monthYear: 'May 2027',
    quarter: 'Q2',
    startIso: '2027-05-07',
    openingWeekend: 'Fri, May 7 & Sat, May 8',
    startDateLabel: 'Friday, May 7, 2027',
    shortLabel: 'May 2027 Cohort · Starts Fri, May 7',
    schoolContext: '3rd Term Kickoff',
  },
  {
    id: 'cohort-2027-06',
    monthIndex: 5,
    monthName: 'June',
    monthYear: 'June 2027',
    quarter: 'Q2',
    startIso: '2027-06-04',
    openingWeekend: 'Fri, Jun 4 & Sat, Jun 5',
    startDateLabel: 'Friday, June 4, 2027',
    shortLabel: 'June 2027 Cohort · Starts Fri, Jun 4',
    schoolContext: '3rd Term Mid-Intake',
  },
  {
    id: 'cohort-2027-07',
    monthIndex: 6,
    monthName: 'July',
    monthYear: 'July 2027',
    quarter: 'Q3',
    startIso: '2027-07-02',
    openingWeekend: 'Fri, Jul 2 & Sat, Jul 3',
    startDateLabel: 'Friday, July 2, 2027',
    shortLabel: 'July 2027 Cohort · Starts Fri, Jul 2',
    schoolContext: 'Pre-Summer Intake',
  },
  {
    id: 'cohort-2027-08',
    monthIndex: 7,
    monthName: 'August',
    monthYear: 'August 2027',
    quarter: 'Q3',
    startIso: '2027-08-06',
    openingWeekend: 'Fri, Aug 6 & Sat, Aug 7',
    startDateLabel: 'Friday, August 6, 2027',
    shortLabel: 'August 2027 Cohort · Starts Fri, Aug 6',
    schoolContext: 'Summer Holiday Cohort',
    highlightNote: 'High Demand',
  },
  {
    id: 'cohort-2027-09',
    monthIndex: 8,
    monthName: 'September',
    monthYear: 'September 2027',
    quarter: 'Q3',
    startIso: '2027-09-03',
    openingWeekend: 'Fri, Sep 3 & Sat, Sep 4',
    startDateLabel: 'Friday, September 3, 2027',
    shortLabel: 'September 2027 Cohort · Starts Fri, Sep 3',
    schoolContext: 'New Academic Year (1st Term)',
  },
  {
    id: 'cohort-2027-10',
    monthIndex: 9,
    monthName: 'October',
    monthYear: 'October 2027',
    quarter: 'Q4',
    startIso: '2027-10-02',
    openingWeekend: 'Sat, Oct 2 (Independence Day shift)',
    startDateLabel: 'Saturday, October 2, 2027',
    shortLabel: 'October 2027 Cohort · Starts Sat, Oct 2',
    schoolContext: '1st Term Mid-Intake',
    highlightNote: 'Starts Sat Oct 2',
  },
  {
    id: 'cohort-2027-11',
    monthIndex: 10,
    monthName: 'November',
    monthYear: 'November 2027',
    quarter: 'Q4',
    startIso: '2027-11-05',
    openingWeekend: 'Fri, Nov 5 & Sat, Nov 6',
    startDateLabel: 'Friday, November 5, 2027',
    shortLabel: 'November 2027 Cohort · Starts Fri, Nov 5',
    schoolContext: 'Year-End Builder Cohort',
  },
  {
    id: 'cohort-2027-12',
    monthIndex: 11,
    monthName: 'December',
    monthYear: 'December 2027',
    quarter: 'Q4',
    startIso: '2027-12-03',
    openingWeekend: 'Fri, Dec 3 & Sat, Dec 4',
    startDateLabel: 'Friday, December 3, 2027',
    shortLabel: 'December 2027 Cohort · Starts Fri, Dec 3',
    schoolContext: 'Christmas Holiday Cohort',
  },
];

export function getActiveCohort(referenceDate: Date = new Date()): MonthlyCohort {
  const todayIso = referenceDate.toISOString().slice(0, 10);
  const upcoming = COHORTS_2027.find((c) => c.startIso >= todayIso);
  return upcoming || COHORTS_2027[0];
}

/**
 * Returns the upcoming monthly cohort info from the verified 2027 schedule.
 */
export function getNextCohortInfo(referenceDate: Date = new Date()): CohortInfo {
  const active = getActiveCohort(referenceDate);
  return {
    monthYear: active.monthYear,
    startDateLabel: active.startDateLabel,
    shortLabel: active.shortLabel,
  };
}

export function getFreeTrialWhatsAppUrl(): string {
  const cohort = getNextCohortInfo();
  return `https://wa.me/${ACADEMY_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    `Hello ${ACADEMY_CONFIG.parentCompany} / NAX Tech Academy! I would like to book a Free 30-Min Trial / Assessment Class for my child ahead of the ${cohort.monthYear} Cohort.`
  )}`;
}

export const YAB_TIERS: Record<AgeGroupId, LearningTier> = {
  '7-9': {
    id: '7-9',
    name: 'Explorers',
    ageLabel: 'Ages 7–9',
    summary:
      'Starter Track on the YAB Research & Solution Lab — kids type real HTML & CSS step-by-step in our 24/7 Typing Lab to solve everyday school and home problems.',
    projects: [
      'Homework & Exam Timetable Board (School) — keeps every homework & Friday test clear on a parent’s phone',
      'School Tuck-Shop & Pocket Money Guide (School) — neat snack menu webpage to practice budgeting',
      'Healthy Family Lunch & Water Tracker (Home) — colorful meal cards & daily hydration checklist',
    ],
    outcome:
      'Builds real typing fluency, Memory Stars (no-peeking code recall), and early digital confidence.',
  },
  '10-13': {
    id: '10-13',
    name: 'Builders',
    ageLabel: 'Ages 10–13',
    summary:
      'Builder Track on the YAB Research & Solution Lab — students graduate to clickable links, status badges, visual cards, and real community problem-solving webpages.',
    projects: [
      'Neighborhood Emergency & Help Card (Community) — clickable parent, clinic & power-fault links in one place',
      'Rainy-Day Road & Flood Safety Board (Community) — safe route status board for cities like Port Harcourt & Lagos',
      'School Lost & Found Notice Board (School) — visual webpage with photos & claim links for missing items',
    ],
    outcome:
      'Masters structured HTML & CSS, independent recall via Memory Stars, and real-world problem solving.',
  },
  '14-17': {
    id: '14-17',
    name: 'Innovators',
    ageLabel: 'Ages 14–17',
    summary:
      'Creator, Champion & Capstone Track — teens graduate to reusable CSS classes, multi-section navigation, CSS Flexbox layouts, and a custom Capstone portfolio solution.',
    projects: [
      'Clean Compound & Recycling Club Page (Community) — graduates to clean reusable CSS classes inside <style>',
      'Explore My City Mini-Guide (Culture) — mini travel site with smooth section navigation & local landmarks',
      'School Football & Coding Club Hub (School) — CSS Flexbox team cards + final Capstone Solution Project',
    ],
    outcome:
      'Equips teens with real-world web engineering skills, 24/7 self-paced coding fluency, and a live portfolio.',
  },
};

export const YAB_PORTAL_PILLARS = [
  {
    badge: '24/7 Self-Paced',
    title: 'Typing & Coding Lab',
    description:
      'Students practice typing real HTML & CSS step-by-step anytime between live classes while watching their webpage come alive instantly.',
  },
  {
    badge: 'Zero Copy-Paste',
    title: 'Memory Stars Recall Mode',
    description:
      'After guided steps, kids test their memory without peeking to earn Memory Stars — then customize the design to make the solution truly theirs.',
  },
  {
    badge: '10 Progressive Projects',
    title: 'Full Learning Portal & Smart Unlocks',
    description:
      'Tracks Projects Built (10), Memory Stars, and Steps Typed — with paced unlocks so students finish and master each project properly.',
  },
] as const;

export const PROGRAM_TRACKS: ProgramTrack[] = [
  {
    id: 'yab',
    goalId: 'coding',
    title: 'Coding & App Building',
    softwareName: 'Young App Builders',
    softwareShort: 'YAB',
    status: 'enrolling',
    statusBadge: 'Enrolling Now · Flagship',
    ageRange: 'Ages 7–17',
    tagline: 'From first webpage to real-world web apps — no prior coding experience required.',
    description:
      'Live instructor-led online classes every Friday & Saturday (2 hrs each, max 20 students) paired with 24/7 access to Young App Builders for self-paced weekly projects, coding labs, and recorded class replays.',
    highlights: [
      '2 live online classes/week (Fridays & Saturdays · 2 hrs each)',
      'Self-paced weekly projects (2+ practice days/week on YAB)',
      'All live classes recorded for easy rewatch anytime',
      'Weekly parent progress updates & digital certificates',
    ],
    ctaLabel: 'Choose a Plan & Enroll',
    accent: 'emerald',
  },
  {
    id: 'animation',
    goalId: 'animation',
    title: '2D & 3D Animation',
    softwareName: 'NAX Animation Studio',
    softwareShort: 'Animation Studio',
    status: 'coming-soon',
    statusBadge: 'Coming Soon · Waitlist Open',
    ageRange: 'Ages 8–17',
    tagline: 'Turn imagination into characters, motion graphics, and animated short films.',
    description:
      'A guided creative studio track focused on digital storytelling, character design, keyframe motion graphics, and animated short film production.',
    highlights: [
      'Digital storytelling & storyboarding',
      'Character design & motion graphics',
      'Animated short film portfolio pieces',
      'Priority early-bird invite for waitlisted families',
    ],
    ctaLabel: 'Join Waitlist',
    accent: 'violet',
  },
  {
    id: 'robotics',
    goalId: 'robotics',
    title: 'Robotics & Smart Systems',
    softwareName: 'Buildray',
    softwareShort: 'Buildray',
    status: 'coming-soon',
    statusBadge: 'Coming Soon · Waitlist Open',
    ageRange: 'Ages 9–17',
    tagline: 'Explore sensors, automation logic, and virtual-to-real engineering systems.',
    description:
      'Hands-on virtual and guided robotics built around sensors, smart automation logic, and real-world engineering problem-solving.',
    highlights: [
      'Virtual & guided robotics simulations',
      'Sensors, circuits & automation logic',
      'Structured engineering problem-solving',
      'Priority early-bird invite for waitlisted families',
    ],
    ctaLabel: 'Join Waitlist',
    accent: 'amber',
  },
];

export const UNI_TRACKS: Record<UniTrackId, UniTrack> = {
  'web-dev': {
    id: 'web-dev',
    title: 'Full-Stack Web Development',
    badge: 'Enrolling Now · 18+ & University',
    tagline: 'Go from fundamentals to deploying production full-stack web applications.',
    description:
      'Designed around university timetables — commence on the first Friday or Saturday of your cohort, then book flexible live mentor sessions on your custom learning platform while building real-world apps.',
    stack: ['HTML5 & Modern CSS', 'JavaScript & TypeScript', 'React & Tailwind', 'APIs, SQL & Supabase', 'Git & Deployment'],
    projects: [
      'Responsive business & SaaS landing web apps deployed live',
      'Full-stack authenticated dashboard with real database & APIs',
      'Production developer portfolio & GitHub profile ready for internships or freelance',
    ],
    outcome:
      'Graduate with live deployed web apps and flexible mentor guidance that fits around lectures and exams.',
  },
  'mobile-dev': {
    id: 'mobile-dev',
    title: 'Mobile App Development',
    badge: 'Enrolling Now · 18+ & University',
    tagline: 'Design, build, and ship real cross-platform iOS & Android mobile applications.',
    description:
      'Learn modern mobile engineering on our custom learning platform with flexible mentor booking — commencing first Friday or Saturday of your chosen cohort month.',
    stack: ['Mobile UI/UX Architecture', 'Cross-Platform (React Native / Flutter)', 'Auth & Cloud Databases', 'State & REST APIs', 'App Store & Play Store Prep'],
    projects: [
      'Interactive multi-screen mobile utility & campus companion app',
      'Full-featured mobile app with user login, live data & push notifications',
      'Deployable portfolio APK / demo build ready for clients or tech roles',
    ],
    outcome:
      'Build real installable mobile apps for iOS & Android on a flexible mentor-guided university schedule.',
  },
  'video-animation': {
    id: 'video-animation',
    title: 'Video Animation & Motion',
    badge: 'Enrolling Now · 18+ & University',
    tagline: 'Create client-ready 2D/3D animations, brand promos, and motion graphics.',
    description:
      'Designed for university students, content creators, and aspiring freelancers — commence on the first Friday or Saturday of your cohort, then book mentors flexibly on your custom learning platform to build a monetizable animation showreel.',
    stack: ['2D & 3D Animation', 'Motion Graphics', 'Character Design & Storyboarding', 'Brand Explainer Videos', 'Sound & Social Export'],
    projects: [
      'Animated brand commercial & social media promo ready for paying clients',
      '2D character storytelling & explainer video from storyboard to final render',
      'Complete 2D/3D motion graphics showreel for freelance gigs, agencies & YouTube',
    ],
    outcome:
      'Master in-demand video animation on a flexible university schedule — at ₦30,000/mo (or ₦25,000/mo on the 1-Year plan).',
  },
  'web-mobile-bundle': {
    id: 'web-mobile-bundle',
    title: 'Web + Mobile App Bundle',
    badge: '1-Year Dual Mastery · Save ₦240,000',
    tagline: 'Master BOTH Full-Stack Web Development & Mobile App Development in one 1-year program.',
    description:
      'Built for ambitious 18+ & university students who want the complete software engineer skillset — ₦60,000/month on our 1-Year Program (₦720,000 total instead of ₦960,000 separately), with flexible mentor booking and portal access activating on your cohort resumption day.',
    stack: ['HTML5, CSS & TypeScript', 'React & Tailwind Web Apps', 'iOS & Android Mobile Apps', 'APIs, SQL & Supabase', 'Git & Production Launches'],
    projects: [
      'Full-stack production web application + admin dashboard',
      'Cross-platform iOS & Android companion mobile app connected to the same backend',
      'Complete dual-discipline Web + Mobile engineering portfolio & verified certificate',
    ],
    outcome:
      'Graduate in 12 months capable of shipping both Web and Mobile apps — saving ₦240,000 vs. separate monthly enrollments.',
  },
};

export const UNI_ANIMATION_PRICING_PLANS: PricingPlan[] = [
  {
    id: 'uni-anim-1-month',
    months: 1,
    label: '1 Month',
    shortLabel: '1 Mo',
    discountPercent: 0,
    positioning: 'Starter / Flexible Monthly Access',
    features: [
      'Custom 18+ animation learning platform (24/7)',
      'Flexible mentor booking around university lectures',
      'Portal access activates on your cohort resumption day',
    ],
  },
  {
    id: 'uni-anim-3-months',
    months: 3,
    label: '3 Months',
    shortLabel: '3 Mo',
    discountPercent: 5,
    positioning: 'Save 5% (₦4,500 off) · First Client Promo',
    features: [
      '2D animation, storyboarding & motion graphics core',
      'Flexible 1-on-1 & group mentor reviews',
      'First client-ready animated commercial project',
    ],
  },
  {
    id: 'uni-anim-6-months',
    months: 6,
    label: '6 Months',
    shortLabel: '6 Mo',
    discountPercent: 8,
    badge: 'Most Popular',
    highlight: true,
    positioning: 'Save 8% (₦14,400 off) · Freelance Ready',
    features: [
      '2D + 3D animation & brand explainer portfolio',
      'Flexible mentor feedback & rendering guidance',
      'Verified completion certificate & showreel polish',
    ],
  },
  {
    id: 'uni-anim-12-months',
    months: 12,
    label: '1 Year (12 Mo)',
    shortLabel: '12 Mo',
    discountPercent: 16.6667,
    badge: 'Best Value · ₦25k/mo',
    positioning: '₦25,000/mo · Save ₦60,000 (1-Year Plan)',
    features: [
      'Full 1-Year 2D & 3D Video Animation Mastery',
      'Locked-in ₦25,000/mo rate (₦300,000 total — save ₦60k)',
      'Flexible mentor booking + studio-grade showreel',
    ],
  },
];

export const UNI_BUNDLE_PRICING_PLANS: PricingPlan[] = [
  {
    id: 'uni-bundle-12-months',
    months: 12,
    label: '1 Year Dual Bundle (12 Mo)',
    shortLabel: '1 Yr Bundle',
    discountPercent: 25,
    badge: '₦60k/mo · Dual Track',
    highlight: true,
    positioning: 'Web + Mobile App Dev · ₦60,000/mo (Save ₦240,000)',
    features: [
      'BOTH Full-Stack Web Dev & Mobile App Dev included',
      'Flexible mentor booking on your custom learning platform',
      'Portal access activates on your cohort resumption day',
    ],
  },
];

export const UNI_PRICING_PLANS: PricingPlan[] = [
  {
    id: 'uni-1-month',
    months: 1,
    label: '1 Month',
    shortLabel: '1 Mo',
    discountPercent: 0,
    positioning: 'Starter / Flexible Monthly Access',
    features: [
      'Custom 18+ learning platform access (24/7)',
      'Flexible mentor session booking around lectures',
      'Cohort kickoff on first Friday or Saturday',
    ],
  },
  {
    id: 'uni-3-months',
    months: 3,
    label: '3 Months',
    shortLabel: '3 Mo',
    discountPercent: 5,
    positioning: 'Save 5% (₦6,000 off) · 1 Full Semester Track',
    features: [
      'Complete core Web or Mobile foundation module',
      'Flexible 1-on-1 & group mentor booking',
      'First live deployed project & code review',
    ],
  },
  {
    id: 'uni-6-months',
    months: 6,
    label: '6 Months',
    shortLabel: '6 Mo',
    discountPercent: 7.5,
    badge: 'Most Popular',
    highlight: true,
    positioning: 'Save 7.5% (₦18,000 off) · Portfolio Ready',
    features: [
      'Full-stack Web or Mobile App portfolio build',
      'Flexible mentor booking + architecture reviews',
      'Verified completion certificate & GitHub polish',
    ],
  },
  {
    id: 'uni-12-months',
    months: 12,
    label: '1 Year (12 Mo)',
    shortLabel: '12 Mo',
    discountPercent: 12.5,
    badge: 'Best Value · ₦35k/mo',
    positioning: '₦35,000/mo · Save ₦60,000 (12.5% Off)',
    features: [
      'Complete 1-Year Web or Mobile Engineering Mastery',
      'Locked-in ₦35,000/mo rate (save ₦60,000)',
      'Flexible mentor booking + Capstone production launch',
    ],
  },
];

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: '1-month',
    months: 1,
    label: '1 Month',
    shortLabel: '1 Mo',
    discountPercent: 0,
    positioning: 'Starter / Try-It Plan · 8 Live Sessions (16 hrs)',
    features: [
      'Live Friday & Saturday classes (2 hrs each)',
      'Full Young App Builders portal & class replays',
      'First mini-project & progress report',
    ],
  },
  {
    id: '3-months',
    months: 3,
    label: '3 Months',
    shortLabel: '3 Mo',
    discountPercent: 5,
    positioning: 'Save 5% · 1 Full Term + 1-on-1 Project Showcase Review',
    features: [
      'Complete 1 full term (24 live sessions)',
      '5% launch savings (save ₦4,500)',
      '1-on-1 project showcase review & certificate',
    ],
  },
  {
    id: '4-months',
    months: 4,
    label: '4 Months',
    shortLabel: '4 Mo',
    discountPercent: 7,
    positioning: 'Save 7% · Extended Term + Guaranteed Cohort Seat',
    features: [
      'Extended practice & portfolio polish',
      '7% launch savings (save ₦8,400)',
      'Guaranteed seat & detailed parent progress review',
    ],
  },
  {
    id: '6-months',
    months: 6,
    label: '6 Months',
    shortLabel: '6 Mo',
    discountPercent: 12,
    badge: 'Most Popular',
    highlight: true,
    positioning: 'Save 12% (₦21,600 off) · 2 Full Terms',
    features: [
      '2 full terms of structured mastery',
      '12% multi-month tuition savings',
      'Verified showcase portfolio & certificates',
    ],
  },
  {
    id: '12-months',
    months: 12,
    label: '1 Year (12 Mo)',
    shortLabel: '12 Mo',
    discountPercent: 20,
    badge: 'Best Value',
    positioning: 'Save 20% (₦72,000 off) · Full-Year Mastery',
    features: [
      'Full-year coding & app building mastery',
      '20% maximum annual savings',
      'Priority early access to Animation & Robotics',
    ],
  },
];

export const PROMO_CODES: Record<string, PromoCodeRule> = {
  NAX10: {
    code: 'NAX10',
    type: 'percent',
    value: 10,
    label: '10% Launch Promo',
    description: '10% extra off your tuition total.',
    stackable: true,
  },
  EARLYBIRD: {
    code: 'EARLYBIRD',
    type: 'fixed',
    value: 5000,
    label: '₦5,000 Early Bird Credit',
    description: 'Instant ₦5,000 discount on any plan.',
    stackable: true,
  },
  SIBLING10: {
    code: 'SIBLING10',
    type: 'percent',
    value: 10,
    label: '10% Sibling Discount',
    description: '10% off when enrolling siblings together.',
    stackable: true,
  },
};

export const HOW_IT_WORKS_STEPS = [
  {
    step: '01',
    title: 'Enroll & Get Portal Access',
    description:
      "Receive your child's Young App Builders (YAB) login credentials, age-matched tier placement, and cohort timetable.",
  },
  {
    step: '02',
    title: 'Attend Live Fri & Sat Classes',
    description:
      'Interactive 2-hour live sessions every Friday & Saturday (max 20 students/class) led by trained, kid-friendly instructors.',
  },
  {
    step: '03',
    title: 'Build Self-Paced Weekly Projects',
    description:
      'During the week, students spend at least 2 self-paced days on YAB completing coding projects, quizzes, and typing drills.',
  },
  {
    step: '04',
    title: 'Track Progress & Celebrate',
    description:
      'Rewatch recorded classes anytime, review real portfolio projects, and celebrate with digital award certificates.',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Is NAX Tech Academy registered and trustworthy?',
    answer:
      'Yes. NAX Tech Academy (The New Age X) is an online learning product built and operated by Page Solutions Ltd (RC 9478749), based in Port Harcourt, Nigeria. All payments go directly to our corporate Polaris Bank account (Page Solutions Ltd).',
  },
  {
    question: 'When does my student portal access start after payment?',
    answer:
      'Your seat is locked immediately once your Polaris Bank transfer is confirmed on WhatsApp. Your learning portal login (Young App Builders for ages 7–17 or the custom 18+ platform) is activated on the resumption day of your chosen cohort (first Friday or Saturday of that month).',
  },
  {
    question: 'When are live classes held, and how many hours per week?',
    answer:
      'Live classes hold twice a week — every Friday and Saturday — for 2 hours per session (4 hours of live instruction weekly), with a maximum of 20 students per class. Students also complete self-paced weekly projects on the Young App Builders portal requiring at least 2 practice days during the week. New cohorts start on the first Friday of every month.',
  },
  {
    question: 'What if light (NEPA) goes out or network fluctuates during a class?',
    answer:
      'Every live class is recorded so your child can rewatch it anytime on Young App Builders. Live sessions use roughly 500MB of data per class and run smoothly on standard 4G or MiFi connections.',
  },
  {
    question: 'What device does my child need for classes?',
    answer:
      'A laptop or desktop computer (Windows, Mac, or Chromebook) is ideal, and a tablet or iPad paired with an external keyboard also works great — along with a reliable internet connection.',
  },
  {
    question: 'Can my child try a free class before we pay?',
    answer:
      'Yes! You can book a Free 30-Minute Trial / Assessment Class on WhatsApp so your child can experience Young App Builders and get placed in the right age tier before you commit.',
  },
  {
    question: 'Can I enroll siblings together, or upgrade my plan later?',
    answer:
      'Yes! When you add a second child inside the enrollment form, a 10% Sibling Discount is automatically applied to your family total. You can also start with 1 month and upgrade to 3, 6, or 12 months later anytime.',
  },
];

export const UNI_FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Is NAX Tech Academy registered and trustworthy?',
    answer:
      'Yes. NAX Tech Academy (The New Age X) is operated by Page Solutions Ltd (RC 9478749), based in Port Harcourt, Nigeria. All tuition payments go strictly to our verified corporate Polaris Bank account (Page Solutions Ltd).',
  },
  {
    question: 'How do classes fit around my job, university lectures, NYSC, or exams?',
    answer:
      'Your cohort commences on the first Friday or Saturday of your chosen month. After kickoff, you book live 1-on-1 and small-group mentor sessions flexibly on your custom learning platform at times that fit your work hours, university lectures, NYSC, or exam timetable.',
  },
  {
    question: 'When does my learning portal access start after payment?',
    answer:
      'Once your Polaris Bank transfer is verified on WhatsApp, your seat is locked immediately. Your custom 18+ learning platform login is activated on the resumption day of your chosen cohort (first Friday or Saturday of that month).',
  },
  {
    question: 'What are the tuition rates for 18+ Web Dev, Mobile Dev, Video Animation, and the Dual Bundle?',
    answer:
      'Video Animation & Motion is ₦30,000/month — or ₦25,000/month (₦300,000 total, saving ₦60,000) on the 1-Year plan. Full-Stack Web Development or Mobile App Development individually is ₦40,000/month — or ₦35,000/month (₦420,000 total) on the 1-Year plan. Taking BOTH Web and Mobile together on our 1-Year Dual Bundle is ₦60,000/month (₦720,000 total, saving ₦240,000).',
  },
  {
    question: 'Do I need prior coding experience before joining?',
    answer:
      'No prior coding experience is required. Our custom learning platform starts with clear fundamentals and guides you step-by-step with flexible mentor code reviews until you deploy real Web or Mobile apps to your portfolio.',
  },
  {
    question: 'What laptop and internet connection do I need?',
    answer:
      'Any working Windows, Mac, or Linux laptop with standard 4G or MiFi internet is enough to code, attend booked mentor sessions, and deploy production projects.',
  },
];

export function formatNaira(amount: number): string {
  return `${ACADEMY_CONFIG.currencySymbol}${Math.round(amount).toLocaleString('en-NG')}`;
}

export interface PriceBreakdown {
  regularTotal: number;
  planDiscountAmount: number;
  afterPlanDiscount: number;
  promoDiscountAmount: number;
  siblingDiscountAmount: number;
  finalTotal: number;
  effectiveMonthly: number;
  totalSavings: number;
}

export function calculatePlanPricing(
  plan: PricingPlan,
  promo: PromoCodeRule | null,
  studentCount: number = 1,
  autoSiblingDiscount: boolean = false,
  baseMonthlyRate: number = ACADEMY_CONFIG.baseMonthlyRate
): PriceBreakdown {
  const count = Math.max(1, studentCount);
  const regularTotal = baseMonthlyRate * plan.months * count;
  const planDiscountAmount = Math.round((regularTotal * plan.discountPercent) / 100);
  const afterPlanDiscount = regularTotal - planDiscountAmount;

  // Apply auto sibling discount (10%) when 2+ students and SIBLING10 isn't already applied as promo
  let siblingDiscountAmount = 0;
  const hasSiblingPromo = promo?.code === 'SIBLING10';
  if (autoSiblingDiscount && count >= 2 && !hasSiblingPromo) {
    siblingDiscountAmount = Math.round(
      (afterPlanDiscount * ACADEMY_CONFIG.siblingDiscountPercent) / 100
    );
  }

  const afterSibling = afterPlanDiscount - siblingDiscountAmount;

  let promoDiscountAmount = 0;
  if (promo) {
    const canApply = promo.stackable || plan.discountPercent === 0;
    if (canApply) {
      if (promo.type === 'percent') {
        promoDiscountAmount = Math.round((afterSibling * promo.value) / 100);
      } else {
        promoDiscountAmount = Math.min(promo.value * count, afterSibling);
      }
    }
  }

  const finalTotal = Math.max(0, afterSibling - promoDiscountAmount);
  const effectiveMonthly = Math.round(finalTotal / (plan.months * count));
  const totalSavings = regularTotal - finalTotal;

  return {
    regularTotal,
    planDiscountAmount,
    afterPlanDiscount,
    promoDiscountAmount,
    siblingDiscountAmount,
    finalTotal,
    effectiveMonthly,
    totalSavings,
  };
}
