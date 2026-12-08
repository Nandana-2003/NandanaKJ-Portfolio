// ─── Single source of truth. Edit your content here. ───
export const CONFIG = {
  name: 'Nandana K J',
  email: 'nandanajayan2003@gmail.com',
  github: 'https://github.com/Nandana-2003',
  linkedin: 'https://linkedin.com/in/nandana-k-j',
  location: 'Thrissur, Kerala, India',
}

export const NAV = [
  ['about', 'About'], ['experience', 'Experience'], ['skills', 'Skills'],
  ['projects', 'Projects'], ['education', 'Education'], ['contact', 'Contact'],
] as const

export const EXPERIENCE = {
  company: 'ProbeStone Technologies Pvt. Ltd.',
  role: 'Software Engineer',
  period: 'June 2023 – Present',
  place: 'Thrissur, Kerala',
  points: [
    'Built and deployed backend and frontend components for 10+ production web applications using Python (Django), PHP, React, Tailwind CSS, JavaScript, HTML5 and CSS3, across the full SDLC with cross-functional teams.',
    'Engineered secure RESTful APIs in Django and PHP with authentication and secure session management, connecting frontend interfaces, backend services and MySQL databases.',
    'Designed responsive, dynamic user interfaces with React, Tailwind CSS, JavaScript, AJAX, HTML5 and CSS3 that consume REST APIs to render real-time data.',
    'Reduced MySQL and MariaDB query time by up to 35% by profiling slow queries, adding indexes, restructuring schemas and rewriting inefficient queries.',
    'Created custom CNN image-classification models with TensorFlow, Keras and OpenCV (up to 92% accuracy) and deployed them as Docker-containerised REST APIs in production web apps.',
    'Reviewed production code and wrote unit tests; root-cause debugging and documentation cut post-release defects by 40% and bug resolution time by 30%.',
  ],
  tech: ['Python', 'Django', 'PHP', 'MySQL', 'REST APIs', 'TensorFlow', 'OpenCV', 'Docker', 'React', 'Tailwind CSS', 'JavaScript'],
}

export const STATS = [
  { to: 3, suffix: '+', label: 'Years of experience' },
  { to: 10, suffix: '+', label: 'Production applications' },
  { to: 40, suffix: '%', label: 'Fewer post-release defects' },
  { to: 35, suffix: '%', label: 'Query performance improvement' },
]

export const SKILLS = [
  { title: 'Languages', icon: 'code', items: ['Python', 'PHP', 'JavaScript (ES6)', 'SQL'] },
  { title: 'Frontend', icon: 'web', items: ['React', 'Tailwind CSS', 'HTML5', 'CSS3', 'AJAX', 'JSON', 'Responsive Design', 'DOM Manipulation'] },
  { title: 'Backend', icon: 'server', items: ['Django', 'RESTful APIs', 'API Integration', 'Authentication', 'Secure Sessions', 'OOP', 'System Design', 'Application Architecture'] },
  { title: 'Databases', icon: 'db', items: ['MySQL', 'MariaDB', 'Schema Modeling', 'Query Optimization', 'Indexing', 'Joins'] },
  { title: 'AI / ML', icon: 'brain', items: ['TensorFlow', 'Keras', 'OpenCV', 'CNN', 'Computer Vision', 'Image Classification', 'Model Training & Evaluation', 'Data Preprocessing', 'Feature Engineering', 'ML Pipelines', 'NumPy', 'Pandas', 'Pillow'] },
  { title: 'DevOps & Tools', icon: 'tools', items: ['Docker', 'Docker Compose', 'Git', 'GitHub', 'CI/CD'] },
  { title: 'Engineering Practices', icon: 'check', items: ['Code Review', 'Unit Testing', 'Debugging', 'Root-Cause Analysis', 'Technical Documentation', 'SDLC'] },
]

export const EDUCATION = [
  { degree: 'MCA — Master of Computer Applications', school: 'Indira Gandhi National Open University (IGNOU)', note: '2024 – Dec 2026 (Expected) · New Delhi, India' },
  { degree: "BVoc — Software Development", school: "St. Mary's College", note: '2020 – 2023 · Thrissur, Kerala' },
]

export type Project = {
  slug: string; title: string; short: string; category: 'Web' | 'AI/ML'
  hl: string // highlighted word in the card title
  tags: string[]; problem: string; solution: string
}

export const PROJECTS: Project[] = [
  {
    slug: 'harbour-fish-trading', hl: 'Harbour', title: 'Harbour Fish Trading Management System', category: 'Web',
    short: 'Django-based business management application with MySQL, featuring transaction processing, automated GST calculations, account ledgers, expense management, and reporting modules.',
    tags: ['Python', 'Django', 'MySQL', 'React', 'Tailwind CSS', 'JavaScript'],
    problem: 'The business required a centralized platform to replace manual record-keeping and streamline purchase and sales transactions, GST calculations, party account reconciliation, and operational expense tracking.',
    solution: 'Engineered a modular Django application with a normalized MySQL database, implementing purchase and sales workflows, automated GST computation, party-wise ledger management, categorized expense tracking, and dynamic reporting with printable PDF exports.',
  },
  {
    slug: 'bird-species-detection', hl: 'Bird Species', title: 'AI-Powered Bird Species Detection', category: 'AI/ML',
    short: 'AI-powered computer vision platform for bird species identification, featuring top-5 predictions, species information retrieval, and API-based integration with request limits.',
    tags: ['CNN', 'Python', 'TensorFlow', 'Keras', 'Django', 'OpenCV', 'React', 'Tailwind CSS'],
    problem: 'Manual bird species identification requires considerable expertise and time. The objective was to develop an accessible platform that enables users to identify birds and explore species-specific information through image uploads or camera capture.',
    solution: 'Developed a Django web application integrated with a custom-trained CNN model for image classification, supporting image uploads and live camera capture. Implemented top-5 ranked predictions, database-driven species information retrieval, reference images, and API endpoints with request limits to control usage and manage service access.',
  },
  {
    slug: 'digital-card-management', hl: 'Digital Card',
    title: 'Digital Card Management System', category: 'Web',
    short: 'PHP and MySQL-based digital business card platform featuring product showcases, image galleries, YouTube video integration, and tier-based access control.',
    tags: ['PHP', 'MySQL', 'REST APIs', 'JavaScript', 'Docker'],
    problem: 'Traditional paper business cards offer limited space for presenting products, services, and business information. The platform aimed to provide an interactive digital alternative with richer content and customizable features.',
    solution: 'Developed a PHP-based digital card management module with MySQL integration, enabling users to create and manage interactive business profiles with product cards, image galleries, embedded YouTube videos, and tier-based feature access. Implemented REST API endpoints and Docker-based containerization for deployment.',
  },
  {
    slug: 'theatre-food-ordering', hl: 'Food Ordering',
    title: 'Theatre Food Ordering System', category: 'Web',
    short: 'PHP and MySQL-based theatre food ordering platform featuring digital menu management, order processing, and seat-specific delivery coordination.',
    tags: ['PHP', 'MySQL', 'React', 'Tailwind CSS', 'REST APIs'],
    problem: 'Theatre guests needed a convenient way to browse menus and place food orders without leaving their seats, while staff required a centralized system to manage menu items, incoming orders, and delivery assignments.',
    solution: 'Developed a PHP-based ordering application with MySQL integration, implementing dynamic menu management, order placement and processing workflows, seat-based order tracking, and RESTful API endpoints to support communication between application components.',
  },
  {
    slug: 'travel-management', hl: 'Travel', title: 'Travel Management Web Application', category: 'Web',
    short: 'Django and MySQL-based travel management platform featuring program listings, user registrations, booking workflows, and administrative controls.',
    tags: ['Python', 'Django', 'MySQL', 'React', 'Tailwind CSS', 'JavaScript'],
    problem: 'Travel operations required a centralized platform to manage travel program listings, participant registrations, schedules, and bookings, reducing reliance on manual coordination and record-keeping.',
    solution: 'Developed a Django web application with MySQL database integration, implementing dynamic travel program listings, user registration and booking management, package administration, schedule management, and participant tracking through an administrative interface.',
  },
]
