export type AgeGroupId = '7-9' | '10-13' | '14-17';
export type GoalId = 'coding' | 'animation' | 'robotics';
export type TrackId = 'yab' | 'animation' | 'robotics';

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

/**
 * Returns the upcoming monthly cohort starting on the First Friday of each month.
 * Note: January 2027 starts on Friday, Jan 8, 2027 (skipping Jan 1 New Year's Day),
 * and February 2027+ starts on the first Friday of each month.
 */
export function getNextCohortInfo(referenceDate: Date = new Date()): CohortInfo {
  const minStart = new Date(2027, 0, 8); // Jan 8, 2027
  const now = referenceDate < new Date(2027, 0, 1) ? new Date(2026, 11, 17) : referenceDate;

  const getCohortDateForMonth = (year: number, monthIndex: number): Date => {
    if (year === 2027 && monthIndex === 0) {
      return new Date(2027, 0, 8); // Friday, Jan 8, 2027
    }
    const firstOfMonth = new Date(year, monthIndex, 1);
    const dayOfWeek = firstOfMonth.getDay(); // 0=Sun ... 5=Fri
    const offsetToFriday = (5 - dayOfWeek + 7) % 7;
    return new Date(year, monthIndex, 1 + offsetToFriday);
  };

  let year = now.getFullYear();
  let month = now.getMonth();

  if (now < minStart) {
    year = 2027;
    month = 0;
  }

  let cohortDate = getCohortDateForMonth(year, month);
  if (cohortDate <= now) {
    month += 1;
    if (month > 11) {
      month = 0;
      year += 1;
    }
    cohortDate = getCohortDateForMonth(year, month);
  }

  const monthName = cohortDate.toLocaleString('en-US', { month: 'long' });
  const dayNum = cohortDate.getDate();

  return {
    monthYear: `${monthName} ${year}`,
    startDateLabel: `Friday, ${monthName} ${dayNum}, ${year}`,
    shortLabel: `${monthName} ${year} Cohort · Starts Fri, ${monthName.slice(0, 3)} ${dayNum}`,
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
    summary: 'Fun web foundations, typing drills, colors/images, and first mini-webpages.',
    projects: [
      'Interactive "All About Me" mini-webpage',
      'Color, shapes & picture storybook page',
      'Weekly keyboard mastery & typing speed drills',
    ],
    outcome: 'Builds early digital confidence and turns screen time into creative building.',
  },
  '10-13': {
    id: '10-13',
    name: 'Builders',
    ageLabel: 'Ages 10–13',
    summary: 'Multi-page HTML & CSS websites, interactive quizzes, badges, and a personal project showcase.',
    projects: [
      'Multi-page hobby or school club website (HTML & CSS)',
      'Interactive trivia & quiz mini-app',
      'Personal YAB project showcase with earned skill badges',
    ],
    outcome: 'Masters real web structure, styling, and problem-solving through guided projects.',
  },
  '14-17': {
    id: '14-17',
    name: 'Innovators',
    ageLabel: 'Ages 14–17',
    summary: 'Real-world web apps, responsive layouts, structured coding challenges, and a deployable portfolio.',
    projects: [
      'Responsive real-world web application',
      'Structured JavaScript & UI coding challenges',
      'Live, deployable student developer portfolio',
    ],
    outcome: 'Prepares teens with real-world software skills and a portfolio they can share proudly.',
  },
};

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
  autoSiblingDiscount: boolean = false
): PriceBreakdown {
  const count = Math.max(1, studentCount);
  const regularTotal = ACADEMY_CONFIG.baseMonthlyRate * plan.months * count;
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
