export const CENTRE_INFO = {
  name: "Raghav's Coaching Centre",
  shortName: "Raghav's Coaching",
  tagline: 'Personal attention. Clear concepts. Better results.',
  area: 'Basavanagudi, Bengaluru',
  address:
    'Sajjan Rao Circle, Parvathipuram, Vishweshwarapura, Shankarapura, Bengaluru, Karnataka 560004',
  phoneDisplay: '+91 98454 56335',
  phoneHref: 'tel:+919845456335',
  whatsappNumber: '919845456335',
  rating: '4.6',
  reviewCount: '61',
  hours: [
    { days: 'Mon–Sat', time: '12:00 PM – 9:00 PM' },
    { days: 'Sunday', time: '10:00 AM – 2:00 PM' },
  ],
  googleReviewsUrl:
    'https://www.google.com/maps/search/?api=1&query=Raghav%27s+Coaching+Centre+Basavanagudi',
  directionsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=Sajjan+Rao+Circle,+Parvathipuram,+Vishweshwarapura,+Shankarapura,+Bengaluru,+Karnataka+560004',
  mapEmbedUrl:
    'https://maps.google.com/maps?q=Sajjan%20Rao%20Circle%2C%20Parvathipuram%2C%20Vishweshwarapura%2C%20Shankarapura%2C%20Bengaluru%2C%20Karnataka%20560004&t=&z=16&ie=UTF8&iwloc=&output=embed',
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${CENTRE_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const DEFAULT_WHATSAPP_URL = buildWhatsAppUrl(
  "Hello, I would like to enquire about classes at Raghav's Coaching Centre."
);

export interface CourseItem {
  id: string;
  index: string;
  title: string;
  summary: string;
}

export const COURSES: CourseItem[] = [
  {
    id: 'class-7-10',
    index: '01',
    title: 'Class 7–10 Tuition',
    summary: 'Building steady school fundamentals and regular study habits.',
  },
  {
    id: 'pu-1-2',
    index: '02',
    title: '1st & 2nd PU (Science & Commerce)',
    summary: 'Guided board preparation with clear explanations across core subjects.',
  },
  {
    id: 'cet',
    index: '03',
    title: 'CET Coaching',
    summary: 'Focused concept revision and practice for Karnataka CET.',
  },
  {
    id: 'jee',
    index: '04',
    title: 'JEE Foundation',
    summary: 'Early problem-solving practice to strengthen maths and science basics.',
  },
];

export interface ReasonItem {
  id: string;
  title: string;
  description: string;
}

export const REASONS: ReasonItem[] = [
  {
    id: 'batches',
    title: 'Small batches & personal attention',
    description:
      'Every student is noticed in class, so questions do not go unanswered.',
  },
  {
    id: 'teachers',
    title: 'Patient and approachable teachers',
    description:
      'A calm classroom where students feel comfortable asking doubts freely.',
  },
  {
    id: 'tests',
    title: 'Regular tests and doubt-clearing',
    description:
      'Consistent practice and revision help students stay prepared through the year.',
  },
  {
    id: 'timings',
    title: 'Flexible timings',
    description:
      'Afternoon, evening, and Sunday hours to fit comfortably around school and college.',
  },
];

export interface TeacherItem {
  id: string;
  name: string;
  initials: string;
  role: string;
  bio: string;
  avatarBg: string;
  avatarText: string;
}

export const TEACHERS: TeacherItem[] = [
  {
    id: 'raghav',
    name: 'Raghav Sir',
    initials: 'RS',
    role: 'Teacher',
    bio: 'Focuses on explaining topics step by step and helping students build confidence through steady practice.',
    avatarBg: 'bg-navy-900',
    avatarText: 'text-sun-300',
  },
  {
    id: 'aparna',
    name: "Aparna Ma'am",
    initials: 'AM',
    role: 'Teacher',
    bio: 'Known for a patient, approachable teaching style that supports students with everyday doubts and exam preparation.',
    avatarBg: 'bg-sun-300',
    avatarText: 'text-navy-950',
  },
];

export const CLASS_OPTIONS = [
  'Class 7',
  'Class 8',
  'Class 9',
  'Class 10',
  '1st PU (Science)',
  '1st PU (Commerce)',
  '2nd PU (Science)',
  '2nd PU (Commerce)',
  'CET Coaching',
  'JEE Foundation',
] as const;
