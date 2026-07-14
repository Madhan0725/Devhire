// Mock Data for DevHire Application (supports India regional context)

const getRegion = () => 'in';

// ==========================================
// 1. INDIAN DATASET (Default)
// ==========================================
const indianJobs = [
  {
    id: 'job-1',
    company: 'Razorpay',
    role: 'Senior Frontend Engineer',
    package: '₹24 - ₹30 LPA',
    location: 'Bangalore (Hybrid)',
    appliedDate: '2026-06-15',
    status: 'Interview',
    notes: 'Had initial recruiter call. Technical panel interview scheduled for July 8.'
  },
  {
    id: 'job-2',
    company: 'Zomato',
    role: 'Product Engineer',
    package: '₹18 - ₹22 LPA',
    location: 'Gurugram (On-site)',
    appliedDate: '2026-06-20',
    status: 'Assessment',
    notes: 'Coding round completed. System design assignment received: build an optimized image delivery component.'
  },
  {
    id: 'job-3',
    company: 'CRED',
    role: 'UI Developer (Design Systems)',
    package: '₹20 - ₹25 LPA',
    location: 'Bangalore (Hybrid)',
    appliedDate: '2026-06-10',
    status: 'Applied',
    notes: 'Applied through referral. Resume under review status.'
  },
  {
    id: 'job-4',
    company: 'Google India',
    role: 'Software Engineer III',
    package: '₹35 - ₹45 LPA',
    location: 'Hyderabad',
    appliedDate: '2026-05-01',
    status: 'Offer',
    notes: 'Received written offer details. Negotiation in progress.'
  },
  {
    id: 'job-5',
    company: 'Flipkart',
    role: 'UI Engineer II',
    package: '₹22 - ₹28 LPA',
    location: 'Bangalore (On-site)',
    appliedDate: '2026-05-15',
    status: 'Rejected',
    notes: 'Completed all interview loops. Rejected due to head-count freeze in the core logistics division.'
  },
  {
    id: 'job-6',
    company: 'Paytm',
    role: 'Frontend Architect',
    package: '₹26 - ₹32 LPA',
    location: 'Noida (Remote)',
    appliedDate: '2026-06-28',
    status: 'Wishlist',
    notes: 'Recruiter connected on LinkedIn. Aligning resume credentials before applying.'
  }
];

const indianQuestions = [
  {
    id: 'q-1',
    category: 'Technical',
    question: 'Explain the difference between Virtual DOM and Shadow DOM.',
    answer: 'The Virtual DOM is a React-specific concept: a lightweight JS copy of the real DOM. React syncs it with the real DOM via reconciliation. The Shadow DOM is a browser technology (part of Web Components) designed to provide scoping for CSS and HTML. It isolates the internals of a component from the rest of the document.',
    difficulty: 'Medium',
    bookmarked: false,
    completed: true
  },
  {
    id: 'q-2',
    category: 'Technical',
    question: 'What are React Fiber, and how does concurrent rendering work?',
    answer: 'React Fiber is the core reconciliation engine rewritten in React 16. It enables React to split rendering work into incremental chunks, pause and resume rendering, prioritize updates, and support concurrent features like transitions and Suspense without blocking the main browser thread.',
    difficulty: 'Hard',
    bookmarked: true,
    completed: false
  },
  {
    id: 'q-3',
    category: 'HR',
    question: 'Why do you want to join our company?',
    answer: 'Align your answer with the company’s product culture and engineering excellence. For example, for Razorpay, highlight their impact on the global payment infrastructure, their developer-first API elegance, and how your experience building high-quality UI widgets matches their quality standards.',
    difficulty: 'Easy',
    bookmarked: false,
    completed: true
  },
  {
    id: 'q-4',
    category: 'HR',
    question: 'Tell me about a time you had a conflict with a teammate.',
    answer: 'Use the STAR method (Situation, Task, Action, Result). Focus on a technical disagreement, explain how you objectively compared options (e.g., prototyping, benchmarking), communicated respectfully, found a compromise or deferred to the decision for team velocity, and maintained a healthy working relationship.',
    difficulty: 'Medium',
    bookmarked: false,
    completed: false
  },
  {
    id: 'q-5',
    category: 'Coding',
    question: 'Write a function to perform deep cloning of a JavaScript object, handling circular references.',
    answer: 'Use a WeakMap to track visited objects. If an object is in the map, return it directly to avoid infinite loops. Recursively clone keys and values, checking if they are objects or arrays.',
    difficulty: 'Hard',
    bookmarked: true,
    completed: false
  },
  {
    id: 'q-6',
    category: 'Behavioral',
    question: 'Describe a situation where you had to work under a tight deadline with incomplete requirements.',
    answer: 'Explain how you prioritized the core user path (MVP), actively reached out to stakeholders to resolve key ambiguities, made logical, documented assumptions for non-blocking items, and shipped a high-quality iteration on time while setting up follow-up tickets.',
    difficulty: 'Medium',
    bookmarked: false,
    completed: true
  }
];

const indianCalendarEvents = [
  {
    id: 'ev-1',
    title: 'Razorpay Tech Round 1',
    type: 'Interview',
    date: '2026-07-08',
    time: '10:00 AM',
    color: 'bg-indigo-500/20 text-indigo-500 border-indigo-500/30'
  },
  {
    id: 'ev-2',
    title: 'Zomato Assignment Submission',
    type: 'Deadline',
    date: '2026-07-05',
    time: '11:59 PM',
    color: 'bg-amber-500/20 text-amber-500 border-amber-500/30'
  },
  {
    id: 'ev-3',
    title: 'LeetCode Weekly Contest',
    type: 'Coding Contest',
    date: '2026-07-04',
    time: '08:00 AM',
    color: 'bg-emerald-500/20 text-emerald-500 border-emerald-500/30'
  },
  {
    id: 'ev-4',
    title: 'Mock Session: System Design',
    type: 'Tasks',
    date: '2026-07-07',
    time: '04:00 PM',
    color: 'bg-sky-500/20 text-sky-500 border-sky-500/30'
  },
  {
    id: 'ev-5',
    title: 'Flipkart HR Recruiter Call',
    type: 'Interview',
    date: '2026-07-03',
    time: '02:00 PM',
    color: 'bg-indigo-500/20 text-indigo-500 border-indigo-500/30'
  }
];

const indianProfile = {
  name: 'Alex Rivera',
  role: 'Senior Frontend Engineer',
  photo: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=256&auto=format&fit=crop',
  email: 'alex.rivera@devhire.io',
  location: 'Bangalore, Karnataka',
  github: 'https://github.com/alexrivera',
  linkedin: 'https://linkedin.com/in/alexrivera',
  portfolio: 'https://alexrivera.dev',
  skills: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'GraphQL', 'Webpack', 'Node.js', 'Jest'],
  education: [
    {
      institution: 'Indian Institute of Technology, Bombay',
      degree: 'B.Tech. in Computer Science',
      period: '2017 - 2021'
    }
  ],
  experience: [
    {
      company: 'Razorpay Software',
      role: 'Frontend Developer',
      period: '2021 - 2024',
      details: 'Built and scaled Razorpay Payment Links interface using React and Tailwind, leading to a 30% reduction in customer integration onboarding time.'
    },
    {
      company: 'CRED',
      role: 'React Engineering Intern',
      period: '2020 - 2020',
      details: 'Maintained and migrated design tokens library from CSS modules to styled-components.'
    }
  ],
  certificates: [
    {
      title: 'AWS Certified Cloud Practitioner',
      issuer: 'Amazon Web Services',
      date: '2025'
    },
    {
      title: 'Meta Frontend Developer Professional Certificate',
      issuer: 'Meta',
      date: '2022'
    }
  ]
};

const indianNotifications = [
  {
    id: 'n-1',
    title: 'Interview scheduled',
    description: 'Your interview with Razorpay is set for July 8th, 10:00 AM.',
    type: 'reminder',
    time: '2 hours ago',
    unread: true
  },
  {
    id: 'n-2',
    title: 'Application updated',
    description: 'Zomato has moved your application to the "Assessment" stage.',
    type: 'update',
    time: '5 hours ago',
    unread: true
  },
  {
    id: 'n-3',
    title: 'New Job Matching Your Profile',
    description: 'CRED just posted a new role: Frontend Platform Engineer.',
    type: 'job',
    time: '1 day ago',
    unread: false
  },
  {
    id: 'n-4',
    title: 'AI Career Coach Tip',
    description: 'Your resume compatibility score with Razorpay can be improved by 15% by adding "Webpack".',
    type: 'message',
    time: '2 days ago',
    unread: false
  }
];

// ==========================================
// 2. INDIAN STATES DATASET
// ==========================================
export const indianStates = [
  "Andhra Pradesh",
  "Arunachal Pradesh",
  "Assam",
  "Bihar",
  "Chhattisgarh",
  "Goa",
  "Gujarat",
  "Haryana",
  "Himachal Pradesh",
  "Jharkhand",
  "Karnataka",
  "Kerala",
  "Madhya Pradesh",
  "Maharashtra",
  "Manipur",
  "Meghalaya",
  "Mizoram",
  "Nagaland",
  "Odisha",
  "Punjab",
  "Rajasthan",
  "Sikkim",
  "Tamil Nadu",
  "Telangana",
  "Tripura",
  "Uttar Pradesh",
  "Uttarakhand",
  "West Bengal",
  "Andaman and Nicobar Islands",
  "Chandigarh",
  "Dadra and Nagar Haveli and Daman and Diu",
  "Delhi",
  "Jammu and Kashmir",
  "Ladakh",
  "Lakshadweep",
  "Puducherry"
];

// ==========================================
// 3. COMMON ANALYTICS DATA
// ==========================================
export const mockAnalyticsData = {
  monthlyApplications: [
    { name: 'Jan', count: 12 },
    { name: 'Feb', count: 18 },
    { name: 'Mar', count: 15 },
    { name: 'Apr', count: 22 },
    { name: 'May', count: 28 },
    { name: 'Jun', count: 32 }
  ],
  interviewSuccessRate: [
    { name: 'Initial Recruiter', percentage: 85 },
    { name: 'Technical Test', percentage: 60 },
    { name: 'System Design', percentage: 40 },
    { name: 'HR / Culture Fit', percentage: 90 }
  ],
  skillsRadar: [
    { subject: 'React/Next.js', A: 95, B: 80, fullMark: 100 },
    { subject: 'CSS/Tailwind', A: 90, B: 85, fullMark: 100 },
    { subject: 'System Design', A: 75, B: 60, fullMark: 100 },
    { subject: 'TypeScript', A: 85, B: 75, fullMark: 100 },
    { subject: 'Testing (Jest)', A: 70, B: 70, fullMark: 100 },
    { subject: 'State Mgmt', A: 90, B: 80, fullMark: 100 }
  ],
  companyApplications: [
    { company: 'FAANG', count: 8 },
    { company: 'Unicorns', count: 14 },
    { company: 'Early Stage', count: 10 },
    { company: 'Mid Market', count: 12 }
  ],
  offerRatio: [
    { name: 'Offers', value: 2, color: '#10B981' },
    { name: 'Pending', value: 3, color: '#6366F1' },
    { name: 'Rejections', value: 5, color: '#EF4444' }
  ],
  dailyActivity: [
    { day: 'Mon', count: 4 },
    { day: 'Tue', count: 7 },
    { day: 'Wed', count: 5 },
    { day: 'Thu', count: 8 },
    { day: 'Fri', count: 6 },
    { day: 'Sat', count: 2 },
    { day: 'Sun', count: 1 }
  ]
};

// ==========================================
// 4. DYNAMIC GETTERS (EXPORTS)
// ==========================================
export const getInitialJobs = () => indianJobs;
export const getMockQuestions = () => indianQuestions;
export const getMockCalendarEvents = () => indianCalendarEvents;
export const getDefaultProfile = () => indianProfile;
export const getMockNotifications = () => indianNotifications;

// Legacy property exports (evaluate at import time based on current region)
export const initialJobs = getInitialJobs();
export const mockQuestions = getMockQuestions();
export const mockCalendarEvents = getMockCalendarEvents();
export const defaultProfile = getDefaultProfile();
export const mockNotifications = getMockNotifications();

export const defaultSettings = {
  theme: 'dark',
  notifications: {
    interviews: true,
    updates: true,
    newsletters: false,
    offers: true
  },
  language: 'en',
  privacy: {
    publicProfile: false,
    shareStats: true
  },
  security: {
    twoFactor: false
  }
};
