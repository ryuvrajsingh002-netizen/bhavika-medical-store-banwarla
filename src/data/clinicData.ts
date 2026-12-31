import heroPortrait from '../assets/images/hero_healthcare_portrait_1797852364663.jpg';
import bpMonitor from '../assets/images/service_bp_monitor_1797852366047.jpg';
import sugarTest from '../assets/images/service_sugar_test_1797852367083.jpg';
import generalMedicines from '../assets/images/service_general_medicines_1797852366635.jpg';
import healthcareSupport from '../assets/images/service_healthcare_support_1797852368095.jpg';
import clinicInterior from '../assets/images/clinic_luxury_interior_1797852364543.jpg';

export const ASSETS = {
  heroPortrait,
  bpMonitor,
  sugarTest,
  generalMedicines,
  healthcareSupport,
  clinicInterior,
} as const;

export const CLINIC_INFO = {
  name: 'Bhavika Healthcare & Medical Store',
  shortBrand: 'BHAVIKA',
  subBrand: 'HEALTHCARE & MEDICAL',
  category: 'Medical Clinic',
  owner: 'Jaimal Singh Rathore',
  ownerHindi: 'जयमल सिंह राठौर',
  addressLine1: 'Ramsari Road, Near Adarsh School',
  addressLine2: 'Banwarla, Rajasthan 341503',
  areaHindi: 'Banwarla गाँव, ईडवा के पास, राजस्थान',
  fullAddress: 'Ramsari Road, Near Adarsh School, Banwarla, Rajasthan 341503',
  phonePrimary: '9667680582',
  phoneSecondary: '8824389634',
  whatsappDigits: '919667680582',
  whatsappDisplay: '+91 9667680582',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Ramsari+Road+Near+Adarsh+School+Banwarla+Rajasthan+341503',
  mapsEmbedUrl:
    'https://www.google.com/maps?q=Banwarla,+Rajasthan+341503&output=embed',
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${CLINIC_INFO.whatsappDigits}?text=${encodeURIComponent(message)}`;
}

export interface HeroSlide {
  id: string;
  index: string;
  kicker: string;
  headingLine1: string;
  headingItalic: string;
  hindiTagline: string;
  description: string;
  image: string;
  imageAlt: string;
  objectPosition: string;
  circleNote: string;
  circleTarget: string;
  sceneMode: 'cross' | 'capsules' | 'orbit';
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'healthcare-services',
    index: '01',
    kicker: 'HEALTHCARE · MEDICINE · WELLNESS',
    headingLine1: 'Better Health,',
    headingItalic: 'A Better Life.',
    hindiTagline: 'आपका स्वास्थ्य, हमारी प्राथमिकता।',
    description: 'आपके अपने क्षेत्र में स्वास्थ्य सेवाएँ, जरूरी दवाइयाँ और बेहतर देखभाल।',
    image: ASSETS.heroPortrait,
    imageAlt: 'Calm morning wellness portrait representing Bhavika Healthcare in Banwarla',
    objectPosition: 'object-[70%_22%]',
    circleNote: 'Accessible healthcare support & medicine assistance.',
    circleTarget: '#services',
    sceneMode: 'cross',
  },
  {
    id: 'medical-store',
    index: '02',
    kicker: 'MEDICAL STORE · ESSENTIAL MEDICINES',
    headingLine1: 'Essential Care,',
    headingItalic: 'Trusted Store.',
    hindiTagline: 'दवाइयों की उपलब्धता एवं जानकारी।',
    description: 'BP, Diabetes, Migraine एवं सामान्य स्वास्थ्य जरूरतों की दवाइयों के लिए सीधा संपर्क।',
    image: ASSETS.generalMedicines,
    imageAlt: 'Minimalist translucent capsules and glass medicine vials',
    objectPosition: 'object-center',
    circleNote: 'Direct WhatsApp enquiry for medicine availability.',
    circleTarget: '#healthcare',
    sceneMode: 'capsules',
  },
  {
    id: 'better-care',
    index: '03',
    kicker: 'LOCAL CLINIC · BANWARLA RAJASTHAN',
    headingLine1: 'Local Access,',
    headingItalic: 'Lasting Care.',
    hindiTagline: 'Banwarla, ईडवा के पास स्वास्थ्य सुविधा।',
    description: 'Ramsari Road, Near Adarsh School — आपके परिवार के लिए सुविधाजनक स्थान।',
    image: ASSETS.clinicInterior,
    imageAlt: 'Serene curved navy and travertine healthcare clinic interior',
    objectPosition: 'object-[68%_center]',
    circleNote: 'Visit us for BP & blood sugar checking.',
    circleTarget: '#clinic',
    sceneMode: 'orbit',
  },
];

export interface ServiceItem {
  id: string;
  code: string;
  title: string;
  shortTitle: string;
  hindiTitle: string;
  description: string;
  points: string[];
  category: 'checks' | 'medicines';
  image?: string;
  imageAlt: string;
  accentLabel: string;
  whatsappMessage: string;
  featuredInCarousel: boolean;
}

export const HEALTHCARE_SERVICES: ServiceItem[] = [
  {
    id: 'bp-checking',
    code: '01',
    title: 'Blood Pressure Checking',
    shortTitle: 'BP CHECKING',
    hindiTitle: 'BP की जाँच',
    description: 'Blood pressure checking facility available at the store for routine monitoring and wellness awareness.',
    points: ['On-site BP checking', 'Routine family monitoring', 'Direct store assistance'],
    category: 'checks',
    image: ASSETS.bpMonitor,
    imageAlt: 'Modern digital blood pressure monitor and slate arm cuff on stone counter',
    accentLabel: 'Health Check',
    whatsappMessage:
      'Namaste, I would like to enquire about BP Checking at Bhavika Healthcare & Medical Store, Banwarla.',
    featuredInCarousel: true,
  },
  {
    id: 'sugar-testing',
    code: '02',
    title: 'Blood Sugar Checking',
    shortTitle: 'BLOOD SUGAR TESTING',
    hindiTitle: 'Sugar की जाँच',
    description: 'Basic blood sugar checking facility available conveniently for local patients and regular check-ups.',
    points: ['Basic glucose checking', 'Convenient local access', 'Supportive guidance'],
    category: 'checks',
    image: ASSETS.sugarTest,
    imageAlt: 'Compact blood glucose meter and test vial on frosted glass surface',
    accentLabel: 'Health Check',
    whatsappMessage:
      'Namaste, I would like to enquire about Blood Sugar Checking at Bhavika Healthcare & Medical Store, Banwarla.',
    featuredInCarousel: true,
  },
  {
    id: 'general-medicines',
    code: '03',
    title: 'General Medicines',
    shortTitle: 'GENERAL MEDICINES',
    hindiTitle: 'सामान्य दवाइयाँ',
    description: 'Medicines for general day-to-day healthcare needs with direct availability confirmation over phone or WhatsApp.',
    points: ['Everyday healthcare needs', 'Availability enquiry', 'Guidance per prescription'],
    category: 'medicines',
    image: ASSETS.generalMedicines,
    imageAlt: 'Translucent teal and cream capsules alongside amber glass vials',
    accentLabel: 'Medical Store',
    whatsappMessage:
      'Namaste, I want to check availability of General Medicines at Bhavika Healthcare & Medical Store.',
    featuredInCarousel: true,
  },
  {
    id: 'healthcare-support',
    code: '04',
    title: 'Other Healthcare & Medicine Assistance',
    shortTitle: 'HEALTHCARE SUPPORT',
    hindiTitle: 'अन्य स्वास्थ्य सहायता',
    description: 'Healthcare-related assistance and medicine availability enquiries for Banwarla and nearby communities.',
    points: ['Medicine enquiries', 'Phone & WhatsApp help', 'Appointment coordination'],
    category: 'checks',
    image: ASSETS.healthcareSupport,
    imageAlt: 'Brushed steel stethoscope and digital clinical thermometer on clean medical surface',
    accentLabel: 'Support',
    whatsappMessage:
      'Namaste, I need healthcare or medicine availability assistance at Bhavika Healthcare & Medical Store.',
    featuredInCarousel: true,
  },
  {
    id: 'bp-medicines',
    code: '05',
    title: 'BP-Related Medicine Enquiries',
    shortTitle: 'BP MEDICINES',
    hindiTitle: 'BP से संबंधित दवाइयाँ',
    description: 'Enquire about blood pressure-related medicines and confirm availability before visiting the store.',
    points: ['Check stock quickly', 'Share prescription note', 'Use as doctor advises'],
    category: 'medicines',
    imageAlt: 'BP-related medicine enquiry emblem',
    accentLabel: 'Medicine Enquiry',
    whatsappMessage:
      'Namaste, I would like to enquire about BP-related medicine availability at Bhavika Healthcare & Medical Store.',
    featuredInCarousel: false,
  },
  {
    id: 'diabetes-medicines',
    code: '06',
    title: 'Diabetes-Related Medicine Enquiries',
    shortTitle: 'DIABETES MEDICINES',
    hindiTitle: 'Sugar / Diabetes दवाइयाँ',
    description: 'Direct availability enquiry for sugar and diabetes-related medicines advised by your physician.',
    points: ['Sugar & diabetes support', 'Fast WhatsApp reply', 'On-site sugar check'],
    category: 'medicines',
    imageAlt: 'Diabetes-related medicine enquiry emblem',
    accentLabel: 'Medicine Enquiry',
    whatsappMessage:
      'Namaste, I would like to enquire about Diabetes / Sugar-related medicine availability at Bhavika Healthcare & Medical Store.',
    featuredInCarousel: false,
  },
  {
    id: 'migraine-medicines',
    code: '07',
    title: 'Migraine-Related Medicine Enquiries',
    shortTitle: 'MIGRAINE MEDICINES',
    hindiTitle: 'Migraine से संबंधित दवाइयाँ',
    description: 'Contact the medical store to check availability of migraine-related medicines prescribed by your doctor.',
    points: ['Quick stock verification', 'Direct owner assistance', 'Banwarla store pickup'],
    category: 'medicines',
    imageAlt: 'Migraine-related medicine enquiry emblem',
    accentLabel: 'Medicine Enquiry',
    whatsappMessage:
      'Namaste, I would like to enquire about Migraine-related medicine availability at Bhavika Healthcare & Medical Store.',
    featuredInCarousel: false,
  },
  {
    id: 'paralysis-medicines',
    code: '08',
    title: 'Paralysis-Related Medicine Enquiries',
    shortTitle: 'PARALYSIS MEDICINES',
    hindiTitle: 'लकवे से संबंधित दवाइयाँ',
    description: 'Contact the store directly for availability enquiries regarding paralysis-related medicines and ongoing support needs.',
    points: ['Direct phone enquiry', 'Call before visiting', 'Doctor advice required'],
    category: 'medicines',
    imageAlt: 'Paralysis-related medicine enquiry emblem',
    accentLabel: 'Medicine Enquiry',
    whatsappMessage:
      'Namaste, I would like to enquire about Paralysis-related medicine availability at Bhavika Healthcare & Medical Store.',
    featuredInCarousel: false,
  },
];

export const CLINIC_FEATURES = [
  {
    index: '01',
    title: 'Healthcare Support',
    description: 'Basic health checking facilities including BP and blood sugar checking.',
    icon: 'activity' as const,
  },
  {
    index: '02',
    title: 'Medical Assistance',
    description: 'Medicine availability enquiries and helpful customer assistance.',
    icon: 'pill' as const,
  },
  {
    index: '03',
    title: 'Convenient Location',
    description: 'Accessible healthcare support at Ramsari Road, Near Adarsh School, Banwarla.',
    icon: 'mapPin' as const,
  },
];

export const CATEGORY_HIGHLIGHTS = [
  {
    title: 'Healthcare Services',
    subtitle: 'Local Clinic Support',
    icon: 'stethoscope' as const,
  },
  {
    title: 'Medical Assistance',
    subtitle: 'Medicine Enquiries',
    icon: 'pill' as const,
  },
  {
    title: 'BP Checking',
    subtitle: 'Blood Pressure Facility',
    icon: 'heartPulse' as const,
  },
  {
    title: 'Sugar Testing',
    subtitle: 'Blood Sugar Checking',
    icon: 'droplets' as const,
  },
];

export interface ScheduleDay {
  day: string;
  shortDay: string;
  hindiDay: string;
  jsDay: number; // 0 = Sun ... 6 = Sat
  timing: string;
  hindiTiming: string;
}

export const JAIMAL_TIMING = {
  name: 'Jaimal Singh Rathore',
  hindiName: 'जयमल सिंह राठौर',
  role: 'Evening Consultation · Bhavika Healthcare',
  hoursDisplay: '5:40 PM – 9:00 PM',
  hindiHours: 'शाम 5:40 बजे से रात 9:00 बजे तक उपलब्ध',
  note: 'Please call or message on WhatsApp to confirm availability on holidays or before your visit.',
  hindiNote: 'अवकाश या समय परिवर्तन की पुष्टि के लिए आने से पहले कॉल या WhatsApp करें।',
};

export const WEEKLY_CONSULTATION_DAYS: ScheduleDay[] = [
  { day: 'Monday', shortDay: 'Mon', hindiDay: 'सोमवार', jsDay: 1, timing: '5:40 PM – 9:00 PM', hindiTiming: 'शाम 5:40 – रात 9:00' },
  { day: 'Tuesday', shortDay: 'Tue', hindiDay: 'मंगलवार', jsDay: 2, timing: '5:40 PM – 9:00 PM', hindiTiming: 'शाम 5:40 – रात 9:00' },
  { day: 'Wednesday', shortDay: 'Wed', hindiDay: 'बुधवार', jsDay: 3, timing: '5:40 PM – 9:00 PM', hindiTiming: 'शाम 5:40 – रात 9:00' },
  { day: 'Thursday', shortDay: 'Thu', hindiDay: 'गुरुवार', jsDay: 4, timing: '5:40 PM – 9:00 PM', hindiTiming: 'शाम 5:40 – रात 9:00' },
  { day: 'Friday', shortDay: 'Fri', hindiDay: 'शुक्रवार', jsDay: 5, timing: '5:40 PM – 9:00 PM', hindiTiming: 'शाम 5:40 – रात 9:00' },
  { day: 'Saturday', shortDay: 'Sat', hindiDay: 'शनिवार', jsDay: 6, timing: '5:40 PM – 9:00 PM', hindiTiming: 'शाम 5:40 – रात 9:00' },
  { day: 'Sunday', shortDay: 'Sun', hindiDay: 'रविवार', jsDay: 0, timing: '5:40 PM – 9:00 PM', hindiTiming: 'शाम 5:40 – रात 9:00' },
];

export const VISITING_PRACTITIONERS_INFO = {
  title: 'Visiting Practitioners',
  hindiTitle: 'विज़िटिंग चिकित्सक',
  subtitle: 'By Prior Confirmation',
  description:
    'Availability and consultation days for visiting practitioners vary by schedule. Please call or send a WhatsApp enquiry to confirm visiting doctor timings before arriving.',
  hindiDescription:
    'विज़िटिंग चिकित्सकों के आने का समय और उपलब्धता बदलती रहती है। कृपया आने से पहले कॉल या WhatsApp पर जानकारी लें।',
  whatsappMessage:
    'Namaste, I would like to know the schedule and availability of visiting practitioners at Bhavika Healthcare & Medical Store, Banwarla.',
};

export const TIME_SLOTS = [
  'Evening Consultation: 5:40 PM - 9:00 PM (Jaimal Singh) · शाम 5:40 - रात 9:00',
  'Morning (9 AM - 12 PM) · सुबह',
  'Afternoon (12 PM - 3 PM) · दोपहर',
  'Late Afternoon (3 PM - 6 PM) · शाम',
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  hindiAnswer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'location',
    question: 'Where is Bhavika Healthcare Center located?',
    answer:
      'Bhavika Healthcare & Medical Store is located at Ramsari Road, Near Adarsh School, Banwarla (near Idwa), Rajasthan 341503.',
    hindiAnswer: 'यह Ramsari Road, आदर्श स्कूल के पास, Banwarla (ईडवा के पास), राजस्थान 341503 में स्थित है।',
  },
  {
    id: 'bp-check',
    question: 'Is BP checking available?',
    answer:
      'Yes, basic Blood Pressure (BP) checking facility is available on-site at Bhavika Healthcare & Medical Store.',
    hindiAnswer: 'हाँ, स्टोर पर Blood Pressure (BP) जाँच की सुविधा उपलब्ध है।',
  },
  {
    id: 'sugar-check',
    question: 'Is Blood Sugar testing available?',
    answer:
      'Yes, basic Blood Sugar checking facility is available at the clinic for regular local wellness monitoring.',
    hindiAnswer: 'हाँ, यहाँ Blood Sugar जाँच की बुनियादी सुविधा उपलब्ध है।',
  },
  {
    id: 'medicine-enquiry',
    question: 'How can I enquire about medicines?',
    answer:
      'You can enquire about general medicines as well as BP, Diabetes/Sugar, Migraine, Paralysis, or other medicines directly through WhatsApp (+91 9667680582) or by calling 9667680582 / 8824389634.',
    hindiAnswer:
      'आप WhatsApp (+91 9667680582) या फोन (9667680582 / 8824389634) पर सीधे दवाइयों की उपलब्धता की जानकारी ले सकते हैं।',
  },
  {
    id: 'book-appointment',
    question: 'How can I book an appointment?',
    answer:
      'Fill out the Appointment Booking form on this page with your name, mobile number, preferred date, time slot, and reason for visit. Submitting opens WhatsApp with your details ready to send. Please note that your appointment is confirmed only after the clinic replies.',
    hindiAnswer:
      'अपॉइंटमेंट फॉर्म भरकर सबमिट करने पर WhatsApp खुलता है। अपॉइंटमेंट केवल क्लिनिक के रिप्लाई के बाद confirm माना जाएगा।',
  },
  {
    id: 'contact',
    question: 'How can I contact the healthcare center?',
    answer:
      'You can reach Jaimal Singh Rathore at Bhavika Healthcare & Medical Store by calling 9667680582 or 8824389634, messaging on WhatsApp (+91 9667680582), or visiting us at Ramsari Road, Near Adarsh School, Banwarla.',
    hindiAnswer:
      'आप जयमल सिंह राठौर से 9667680582 या 8824389634 पर कॉल करके, WhatsApp पर मैसेज करके, या सीधे पते पर संपर्क कर सकते हैं।',
  },
];
