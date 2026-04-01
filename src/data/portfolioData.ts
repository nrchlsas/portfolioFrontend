export const skillsData = [
  { name: 'React' },
  { name: 'React Native' },
  { name: 'Next.js' },
  { name: 'Vue.js' },
  { name: 'TypeScript' },
  { name: 'JavaScript (ES6+)' },
  { name: 'Redux' },
  { name: 'Zustand' },
  { name: 'Tailwind CSS' },
  { name: 'Styled Components' },
  { name: 'Node.js' },
  { name: 'REST API' },
  { name: 'Java' },
  { name: 'SEEBURGER' },
  { name: 'Oracle Database' },
  { name: 'PL/SQL' },
  { name: 'Docker' },
  { name: 'Linux (Red Hat)' },
  { name: 'Git' },
];

export const experienceData = [
  {
    title: 'Frontend Engineer — Web & Mobile',
    company: 'PT Ogya Tekno Nusantara',
    period: '2018 - Present',
    description:
      'Developed scalable web and mobile applications for national-level government services (BKKBN). Built frontend systems using React, React Native, and Next.js, including dashboards and mobile apps used by millions of users across Indonesia.',
    highlights: [
      'Built cross-platform applications (web & mobile) with high code reusability',
      'Implemented offline-first mobile features using AsyncStorage & Background Sync',
      'Designed responsive dashboards using Recharts, D3.js, and Tailwind CSS',
      'Optimized performance using Hermes, Flipper, and profiling tools',
      'Implemented monitoring with Sentry, Firebase Crashlytics, and LogRocket',
      'Conducted code reviews and mentoring using GitHub PR, ESLint, Prettier',
    ],
  },
  {
    title: 'System Integration Engineer',
    company: 'PT Bank Mandiri (SEEBURGER Project)',
    period: '2018 - Present',
    description:
      'Built enterprise integration solutions using Java and SEEBURGER framework for banking systems, ensuring reliable and high-volume data processing.',
    highlights: [
      'Developed middleware integration using SEEBURGER BIS',
      'Handled large-scale data transactions with Oracle & PL/SQL',
      'Monitored systems using BIS Monitor and logging tools',
      'Deployed apps on Red Hat Linux using shell scripting & cron jobs',
    ],
  },
];

export const servicesData = [
  {
    icon: '💻',
    title: 'Frontend Engineering',
    description:
      'Building scalable and high-performance web & mobile applications using React, React Native, Next.js, and Vue.js with modern architecture.',
    gradient: 'from-indigo-50 to-purple-50',
    darkGradient: 'dark:from-indigo-950/30 dark:to-purple-950/30',
    bgGradient: 'from-indigo-500 to-purple-500',
    color: 'indigo',
  },
  {
    icon: '📱',
    title: 'Mobile App Optimization',
    description:
      'Optimizing React Native apps for performance, offline-first capabilities, and seamless user experience using modern tools and profiling techniques.',
    gradient: 'from-emerald-50 to-green-50',
    darkGradient: 'dark:from-emerald-950/30 dark:to-green-950/30',
    bgGradient: 'from-emerald-500 to-green-500',
    color: 'emerald',
  },
  {
    icon: '⚙️',
    title: 'System Integration',
    description:
      'Developing enterprise-grade integrations using Java, SEEBURGER, and Oracle for high-volume, mission-critical systems.',
    gradient: 'from-blue-50 to-cyan-50',
    darkGradient: 'dark:from-blue-950/30 dark:to-cyan-950/30',
    bgGradient: 'from-blue-500 to-cyan-500',
    color: 'blue',
  },
];

export const projectsData = [
  {
    title: 'National Public Service Platform (BKKBN)',
    description:
      'Built scalable frontend ecosystem for national services including dashboards and mobile apps serving millions of users across Indonesia.',
    tags: ['React', 'React Native', 'Next.js'],
    gradient: 'from-indigo-500 via-purple-500 to-pink-500',
    year: '2024',
    emoji: '🏗️',
    tagGradients: [
      { bg: 'bg-indigo-100', darkBg: 'dark:bg-indigo-900/40', text: 'text-indigo-800', darkText: 'dark:text-indigo-300' },
      { bg: 'bg-purple-100', darkBg: 'dark:bg-purple-900/40', text: 'text-purple-800', darkText: 'dark:text-purple-300' },
      { bg: 'bg-pink-100', darkBg: 'dark:bg-pink-900/40', text: 'text-pink-800', darkText: 'dark:text-pink-300' },
    ],
    linkColor: 'indigo',
  },
  {
    title: 'Mobile Offline-First System',
    description:
      'Developed mobile apps with offline-first capabilities using AsyncStorage and synchronization strategies for low connectivity environments.',
    tags: ['React Native', 'Offline Sync', 'Performance'],
    gradient: 'from-emerald-500 via-green-500 to-lime-500',
    year: '2023',
    emoji: '📱',
    tagGradients: [
      { bg: 'bg-emerald-100', darkBg: 'dark:bg-emerald-900/40', text: 'text-emerald-800', darkText: 'dark:text-emerald-300' },
      { bg: 'bg-green-100', darkBg: 'dark:bg-green-900/40', text: 'text-green-800', darkText: 'dark:text-green-300' },
      { bg: 'bg-lime-100', darkBg: 'dark:bg-lime-900/40', text: 'text-lime-800', darkText: 'dark:text-lime-300' },
    ],
    linkColor: 'emerald',
  },
  {
    title: 'Enterprise Integration System',
    description:
      'Built middleware integration for banking systems using Java and SEEBURGER, handling high-volume transactions with Oracle database.',
    tags: ['Java', 'SEEBURGER', 'Oracle'],
    gradient: 'from-blue-500 via-cyan-500 to-teal-500',
    year: '2022',
    emoji: '⚙️',
    tagGradients: [
      { bg: 'bg-blue-100', darkBg: 'dark:bg-blue-900/40', text: 'text-blue-800', darkText: 'dark:text-blue-300' },
      { bg: 'bg-cyan-100', darkBg: 'dark:bg-cyan-900/40', text: 'text-cyan-800', darkText: 'dark:text-cyan-300' },
      { bg: 'bg-teal-100', darkBg: 'dark:bg-teal-900/40', text: 'text-teal-800', darkText: 'dark:text-teal-300' },
    ],
    linkColor: 'blue',
  },
];

export const contactData = {
  email: 'nurcholisas123@gmail.com',
  phone: '+62 859-5960-1389',
  location: 'Jakarta, Indonesia',
  social: [
    { name: 'LinkedIn', url: 'https://linkedin.com/in/nurcholis-ahmad-syarif', initials: 'in', gradient: 'from-blue-600 to-blue-700' },
    { name: 'GitHub', initials: 'gh', gradient: 'from-gray-800 to-gray-900' },
    { name: 'Twitter', initials: 'tw', gradient: 'from-blue-400 to-blue-500' },
    { name: 'Instagram', initials: 'ig', gradient: 'from-purple-600 to-pink-600' },
  ],
};
