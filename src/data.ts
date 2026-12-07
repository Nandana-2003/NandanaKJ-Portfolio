// ─── Single source of truth. Edit placeholders marked [..] with real info. ───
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
  hl: string; note: string; role: string; stat?: { to: number; suffix: string } // card highlight word, one-line note, my role, optional animated stat
  tags: string[]; problem: string; solution: string; architecture: string[]
  responsibilities: string[]; features: string[]; results: string[]; screenshots: string[]
}

export const PROJECTS: Project[] = [
  {
    slug: 'harbour-fish-trading', hl: 'Harbour', note: 'Automated GST and party ledgers', role: 'Database, backend, UI and reports', title: 'Harbour Fish Trading Management System', category: 'Web',
    short: 'Django + MySQL system for fish purchases, GST sales, party ledgers, expenses and reports.',
    tags: ['Python', 'Django', 'MySQL', 'React', 'Tailwind CSS', 'JavaScript'],
    problem: 'A fish trading business needed one dependable place for purchases, sales with GST, buyer/supplier balances and daily expenses instead of scattered manual records.',
    solution: 'A responsive Django web application with a MySQL database covering purchases, GST-aware sales, parties and ledgers, multi-category expenses and printable/PDF reports.',
    architecture: ['Responsive browser UI (Django templates, React, Tailwind CSS, JavaScript)', 'Django views & business logic (GST, totals, ledgers)', 'MySQL relational database', 'Server-side PDF report generation', 'Role-based access (admin full access, others view-only)'],
    responsibilities: ['Database schema and Django backend', 'Frontend UI and mobile-responsive layouts', 'GST calculation and totals display', 'Reports, filters and print/PDF output', 'Role-based permissions'],
    features: ['Automated GST computation and party-wise ledgers', 'Role-based access control and brute-force login protection', 'Audit trail of financial transactions', 'Real-time stock and outstanding-balance tracking', 'Purchases and sales with GST', 'Party (buyer/supplier) ledger with payments', 'Combined multi-category expense entry', 'Report centre with date-range print and PDF export', 'Admin-controlled user permissions'],
    results: ['One system for purchases, sales, party balances and expenses', 'Reports ready to print or export as PDF', 'Secure, auditable financial records with mobile-friendly daily operations'],
    screenshots: ['https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=1200&q=70', 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=70'],
  },
  {
    slug: 'bird-species-detection', hl: 'Bird Species', note: 'Model accuracy', stat: { to: 92, suffix: '%+' }, role: 'I built and trained the CNN model myself, plus the API', title: 'AI-Powered Bird Species Detection', category: 'AI/ML',
    short: 'Computer-vision web platform that identifies bird species from images with top-5 predictions.',
    tags: ['Python', 'Django', 'TensorFlow', 'Keras', 'OpenCV', 'React', 'Tailwind CSS'],
    problem: 'Identifying bird species by hand is slow and needs expert knowledge. The goal was an accessible tool anyone could use from a browser or phone.',
    solution: 'A Django web platform backed by a custom-built deep-learning model. Users upload a photo or capture one with the camera and get ranked species predictions with reference images.',
    architecture: ['Browser UI with upload & camera capture (React, Tailwind CSS)', 'Django backend and image-handling endpoints', 'OpenCV preprocessing pipeline', 'TensorFlow/Keras CNN inference', 'Results with top-5 predictions and reference gallery'],
    responsibilities: ['Built and trained the deep-learning model', 'Image preprocessing with OpenCV', 'Django integration and API endpoints', 'Frontend results experience', 'Developed for St. Mary\'s College at ProbeStone'],
    features: ['Image upload and live camera capture', 'Top-5 species predictions', 'Reference image gallery and audio', 'Self-contained, modern responsive UI'],
    results: ['92%+ model evaluation accuracy', 'Dockerized REST API returning top-5 species with probability scores','Delivered as a working web platform for St. Mary\'s College'],
    screenshots: ['https://images.unsplash.com/photo-1444464666168-49d633b86797?auto=format&fit=crop&w=1200&q=70', 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=70'],
  },
  {
    slug: 'digital-card-management', hl: 'Digital Card', note: 'Tiered user access', role: 'Module design and REST APIs',
    title: 'Digital Card Management System', category: 'Web',
    short: 'PHP + MySQL module for creating and managing digital cards, with tiered user access.',
    tags: ['PHP', 'MySQL', 'REST APIs', 'JavaScript', 'Docker'],
    problem: 'Users on different tiers needed one dependable place to create and manage digital cards.',
    solution: 'A PHP and MySQL module with tiered user access and digital card management, backed by REST APIs and containerised with Docker.',
    architecture: ['Web UI (JavaScript)', 'REST API endpoints', 'PHP application layer', 'MySQL database', 'Docker container'],
    responsibilities: ['Module design', 'REST API development', 'Database query tuning', 'Docker containerisation'],
    features: ['Tiered user access', 'Digital card management'],
    results: ['Tiered access backed by REST APIs', 'Containerised with Docker for consistent deployment'],
    screenshots: [],
  },
  {
    slug: 'theatre-food-ordering', hl: 'Food Ordering', note: 'Seat-based delivery', role: 'Ordering flow and database',
    title: 'Theatre Food Ordering System', category: 'Web',
    short: 'In-theatre food ordering with menu management, order processing and seat-based delivery.',
    tags: ['PHP', 'MySQL', 'React', 'Tailwind CSS', 'REST APIs'],
    problem: 'Theatre guests needed a way to order food without leaving their seats, and staff needed one place to manage menus and orders.',
    solution: 'A PHP and MySQL ordering system with menu management, order processing and seat-based delivery, backed by REST APIs.',
    architecture: ['React and Tailwind CSS frontend', 'REST API endpoints', 'PHP application layer', 'MySQL database'],
    responsibilities: ['Ordering flow design', 'REST API development', 'Database design and query tuning'],
    features: ['Menu management', 'Order processing', 'Seat-based delivery'],
    results: ['Orders processed and delivered to the guest’s seat'],
    screenshots: [],
  },
  {
    slug: 'travel-management', hl: 'Travel', note: 'Separate admin and member roles', role: 'Django backend and MySQL schema', title: 'Travel Management Web Application', category: 'Web',
    short: 'Platform to browse, register for and manage travel programs with admin controls.',
    tags: ['Python', 'Django', 'MySQL', 'React', 'Tailwind CSS', 'JavaScript'],
    problem: 'Travel programs needed one place for listings, registrations and booking management instead of manual coordination.',
    solution: 'A Django and MySQL platform where users browse, register for and manage travel programs, with admin tools to manage packages, schedules and participants.',
    architecture: ['Web UI (React, Tailwind CSS, HTML5, CSS3, JavaScript)','Django application layer','REST APIs','MySQL database'],
    responsibilities: ['Django backend and MySQL schema','Secure login with admin and member roles','Query optimisation for schedules and bookings','Responsive frontend'], features: ['Dynamic trip listings','Booking management','Admin controls for packages','Separate admin and member permissions'], results: ['Optimised queries for schedules, participant lists and bookings','Secure role-based access'], screenshots: ['https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=1200&q=70', 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=70'],
  },
]
