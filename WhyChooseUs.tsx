/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Job, JobCategory, Testimonial } from '../types';

export const JOB_CATEGORIES: JobCategory[] = [
  {
    id: 'software',
    name: 'Software Development',
    count: 142,
    icon: 'Code',
    description: 'Build robust scalable software, web apps, and modern services.'
  },
  {
    id: 'analytics',
    name: 'Data Analytics',
    count: 58,
    icon: 'BarChart2',
    description: 'Derive insights, create metrics, and guide key business decisions.'
  },
  {
    id: 'ai-ml',
    name: 'AI & Machine Learning',
    count: 36,
    icon: 'Brain',
    description: 'Implement intelligence models, deep learning, and LLM integrations.'
  },
  {
    id: 'finance',
    name: 'Finance',
    count: 84,
    icon: 'Coins',
    description: 'Corporate accounting, investment planning, and financial analysis.'
  },
  {
    id: 'marketing',
    name: 'Marketing',
    count: 95,
    icon: 'Megaphone',
    description: 'Digital growth, SEO, media campaigns, and brand storytelling.'
  },
  {
    id: 'sales',
    name: 'Sales',
    count: 110,
    icon: 'TrendingUp',
    description: 'Client acquisition, partnership development, and revenue scaling.'
  },
  {
    id: 'hr',
    name: 'Human Resources',
    count: 48,
    icon: 'Users',
    description: 'Talent sourcing, culture building, and employee development.'
  },
  {
    id: 'design',
    name: 'Design',
    count: 67,
    icon: 'Palette',
    description: 'Craft beautiful user experiences, interfaces, and branding assets.'
  }
];

export const INDORE_JOBS: Job[] = [
  {
    id: 'job-1',
    title: 'Associate Software Engineer',
    company: 'Yash Technologies',
    logo: 'YT',
    category: 'Software Development',
    location: 'Crystal IT Park, Indore',
    type: 'Full-time',
    salary: '₹5,00,000 - ₹8,00,000 / year',
    experience: 'Fresher',
    description: 'Join our world-class enterprise services division in Indore. You will be responsible for developing backend solutions, writing clean unit tests, and working with cloud infrastructure alongside senior tech architects.',
    requirements: [
      'Bachelor’s or Master’s in Computer Science, IT, or related fields',
      'Solid understanding of Java, C#, or Python and relational databases',
      'Strong knowledge of core Data Structures and Algorithms',
      'Excellent analytical, troubleshooting, and communication skills'
    ],
    perks: [
      'Comprehensive health insurance for self and family',
      'Modern, highly engaging workspace at Crystal IT Park',
      'Dedicated learning paths and professional certifications'
    ],
    postedAt: '1 day ago',
    isVerified: true
  },
  {
    id: 'job-2',
    title: 'AI & Deep Learning Specialist',
    company: 'Impetus Technologies',
    logo: 'IM',
    category: 'AI & Machine Learning',
    location: 'Super Corridor, Indore',
    type: 'Full-time',
    salary: '₹14,00,000 - ₹22,00,000 / year',
    experience: '1-3 years',
    description: 'Help us push the boundaries of big data and intelligent systems. We are building massive-scale AI models for Fortune 500 companies, and we need hands-on developers passionate about transformer models and neural networks.',
    requirements: [
      '1+ years of professional experience deploying machine learning models',
      'Proficiency in Python, PyTorch or TensorFlow, and pandas/numpy',
      'Experience with natural language processing (NLP) or computer vision',
      'Familiarity with AWS, GCP, or Docker'
    ],
    perks: [
      'High-end developer machine (M3 Max or equivalent setup)',
      'Quarterly performance bonuses and profit sharing',
      'Flexible remote/hybrid options (3 days office, 2 days home)'
    ],
    postedAt: '2 days ago',
    isVerified: true
  },
  {
    id: 'job-3',
    title: 'Frontend Developer Intern (React)',
    company: 'Walkover',
    logo: 'WO',
    category: 'Software Development',
    location: 'Vijay Nagar, Indore',
    type: 'Internship',
    salary: '₹20,000 - ₹35,000 / month',
    experience: 'Fresher',
    description: 'Are you a student or recent graduate obsessed with beautiful interfaces and animations? Walkover is looking for an enthusiastic Frontend Intern to build stunning user journeys using React, Tailwind CSS, and Framer Motion.',
    requirements: [
      'Strong hands-on experience building custom projects with React.js',
      'Deep understanding of CSS, responsive designs, and Tailwind CSS',
      'Knowledge of git version control and NPM ecosystem',
      'A great portfolio showcasing visual animations or layouts'
    ],
    perks: [
      'Direct mentoring by principal engineers',
      'Pre-Placement Offer (PPO) opportunities based on performance',
      'Free gourmet meals, snacks, and game room access'
    ],
    postedAt: 'Just now',
    isVerified: true
  },
  {
    id: 'job-4',
    title: 'Data Analyst',
    company: 'TCS (Tata Consultancy Services)',
    logo: 'TCS',
    category: 'Data Analytics',
    location: 'Super Corridor, Indore',
    type: 'Full-time',
    salary: '₹6,50,000 - ₹10,00,000 / year',
    experience: '1-3 years',
    description: 'Analyze operational data, generate automated reports, and present critical business intelligence findings to international banking clients. You will work with heavy dataset processing pipelines and beautiful dashboards.',
    requirements: [
      'B.Tech/BE or BCA/MCA with strong quantitative skills',
      'Expertise in SQL query optimization and SQL Server/Postgres',
      'Advanced knowledge of Tableau, PowerBI, or Excel formulas',
      'Basic scripting with Python or R is a significant plus'
    ],
    perks: [
      'Stable corporate growth with global exposure',
      'Corporate transport facilities across Indore',
      'Comprehensive wellness and dental benefits packages'
    ],
    postedAt: '3 days ago',
    isVerified: true
  },
  {
    id: 'job-5',
    title: 'Senior React Developer (Work From Home)',
    company: 'HashedIn by Deloitte',
    logo: 'HI',
    category: 'Software Development',
    location: 'Remote Jobs (Work From Home)',
    type: 'Full-time',
    salary: '₹12,00,000 - ₹18,00,000 / year',
    experience: '1-3 years',
    description: 'Work from the comfort of your home anywhere in India. You will build high-fidelity React platforms for cloud SaaS applications, collaborate with cross-functional global squads, and deliver pixel-perfect user experiences.',
    requirements: [
      '2+ years of professional React and TypeScript development experience',
      'Expertise in Redux Toolkit, React Query, and modern bundlers (Vite/Webpack)',
      'Highly self-motivated and experienced with remote async workflows',
      'Good written and spoken English communication skills'
    ],
    perks: [
      '100% Remote / Work From Home flexibility',
      'One-time home office setup allowance of ₹25,000',
      'Latest high-performance MacBook Air and noise-cancelling headset'
    ],
    postedAt: 'Just now',
    isVerified: true
  },
  {
    id: 'job-6',
    title: 'Full Stack Engineer (Node/React)',
    company: 'Razorpay',
    logo: 'RP',
    category: 'Software Development',
    location: 'Bangalore, India',
    type: 'Full-time',
    salary: '₹15,00,000 - ₹24,00,000 / year',
    experience: '1-3 years',
    description: 'Join the core payment gateway platform squad in Bangalore. Develop highly available backend microservices with Node.js/Go and frontend experiences with React, handling billions of API transactions every day.',
    requirements: [
      '1-3 years of full-stack engineering experience in high-scale platforms',
      'Strong proficiency in JavaScript, Node.js, Express, and React',
      'Experience with database engines (PostgreSQL, Redis, MongoDB)',
      'Familiarity with Kafka, Docker, and Kubernetes'
    ],
    perks: [
      'Premium medical insurance for parents, spouse, and kids',
      'Generous gym and wellness subsidies',
      'Free breakfast, lunch, and high-quality gourmet snacks on campus'
    ],
    postedAt: '2 days ago',
    isVerified: true
  },
  {
    id: 'job-7',
    title: 'Data Analyst & Visualization Expert',
    company: 'Infosys',
    logo: 'INF',
    category: 'Data Analytics',
    location: 'Pune, India',
    type: 'Full-time',
    salary: '₹7,00,000 - ₹11,50,000 / year',
    experience: '1-3 years',
    description: 'Collaborate with automotive and retail leaders to transform raw operational datasets into actionable corporate insights. You will be based at Hinjewadi IT Park in Pune, utilizing advanced analytics stack.',
    requirements: [
      'Bachelor’s degree in Engineering, Mathematics, or Economics',
      'Strong hands-on experience with SQL and Power BI/Tableau',
      'Familiarity with ETL pipelines and data warehousing principles',
      'Outstanding presentation and data storytelling abilities'
    ],
    perks: [
      'Structured multinational corporate career advancement',
      'Free cab services for daily commute within Pune',
      'Inhouse sports, gym, and relaxation centers'
    ],
    postedAt: '4 days ago',
    isVerified: true
  },
  {
    id: 'job-8',
    title: 'Product Designer (UI/UX)',
    company: 'ShopKirana',
    logo: 'SK',
    category: 'Design',
    location: 'Phadnis Complex, Indore',
    type: 'Full-time',
    salary: '₹8,00,000 - ₹15,00,000 / year',
    experience: '1-3 years',
    description: 'Design the future of B2B e-commerce for millions of retailers across Tier-2 India. You will lead design systems, execute comprehensive user research in the field, and translate complex problems into intuitive mobile app designs.',
    requirements: [
      'Strong UI/UX design portfolio with real mobile/web products',
      'Expert level familiarity with Figma, auto-layouts, and design libraries',
      'Empathy for regional users and understanding of micro-interactions',
      'Ability to articulate design decisions to engineers and founders'
    ],
    perks: [
      'Equity options (ESOPs) in a fast-growing, funded startup',
      'Casual, high-energy startup environment with absolute flat structure',
      'Annual hardware allowance to design your own setup'
    ],
    postedAt: '4 days ago',
    isVerified: true
  },
  {
    id: 'job-9',
    title: 'Financial & Budget Analyst',
    company: 'Teleperformance',
    logo: 'TP',
    category: 'Finance',
    location: 'Vijay Nagar, Indore',
    type: 'Full-time',
    salary: '₹7,00,000 - ₹11,00,000 / year',
    experience: '1-3 years',
    description: 'We are seeking an analytical Finance Specialist to manage cost-centers, oversee operational budget allocations, and forecast margins for our European service verticals based at our Indore corporate center.',
    requirements: [
      'MBA in Finance, PGDM, or qualified/semi-qualified CA/CWA',
      'Strong financial modeling skills in MS Excel or Google Sheets',
      'Comfortable processing multi-currency transactions and compliance reports',
      'Ability to present monthly cost variations to executive leadership'
    ],
    perks: [
      'Structured career path in a major global multinational',
      'Shift-allowances and modern workspace with recreation center',
      'Annual health checks and gym discount plans'
    ],
    postedAt: '5 days ago',
    isVerified: true
  },
  {
    id: 'job-10',
    title: 'Associate Product Manager',
    company: 'Reliance Jio',
    logo: 'JIO',
    category: 'Design',
    location: 'Mumbai, India',
    type: 'Full-time',
    salary: '₹14,00,000 - ₹20,00,000 / year',
    experience: '1-3 years',
    description: 'Manage lifecycle roadmaps for consumer-facing digital applications at Jio’s corporate headquarters in Mumbai. Work closely with software engineers, designers, and business strategists to execute product rollouts.',
    requirements: [
      'Strong interest in product management with a tech-analytical background',
      'Excellent wireframing, market research, and agile process expertise',
      'Exceptional prioritization skills and data-backed decision-making capabilities'
    ],
    perks: [
      'Premium standard of corporate life and career growth',
      'Free high-speed corporate broadband and devices',
      'Subsidized dining halls and wellness programs'
    ],
    postedAt: '1 week ago',
    isVerified: true
  },
  {
    id: 'job-11',
    title: 'Growth Marketing Executive',
    company: 'Walkover',
    logo: 'WO',
    category: 'Marketing',
    location: 'Vijay Nagar, Indore',
    type: 'Full-time',
    salary: '₹6,00,000 - ₹9,50,000 / year',
    experience: 'Fresher',
    description: 'Drive organic and paid user acquisition for our global SaaS products. You will build content strategies, run Google/Meta ad campaigns, and analyze conversion funnels to expand our footprint in the US and EU markets.',
    requirements: [
      'Exceptional written English skills and creative copywriting abilities',
      'Basic knowledge of Google Analytics, SEO, and paid ad campaign structures',
      'A self-starter attitude who loves testing and running small experiments',
      'Prior internship or projects in blogging, copywriting, or video creation'
    ],
    perks: [
      'Unlimited growth potential in product marketing',
      'Fun corporate retreats and team dinners in Indore',
      'Free access to top premium training courses and newsletters'
    ],
    postedAt: '1 week ago',
    isVerified: true
  },
  {
    id: 'job-12',
    title: 'Machine Learning Scientist',
    company: 'Microsoft',
    logo: 'MS',
    category: 'AI & Machine Learning',
    location: 'Hyderabad, India',
    type: 'Full-time',
    salary: '₹22,00,000 - ₹35,00,000 / year',
    experience: '1-3 years',
    description: 'Execute deep research and deploy custom generative AI solutions at scale on Microsoft Azure. Work with high-performance model pre-training, fine-tuning techniques, and modern AI pipelines.',
    requirements: [
      'Master’s or PhD in Computer Science with a focus on AI/ML or Deep Learning',
      'Strong publication record or hands-on model deployment history',
      'Proficiency in Python, PyTorch, C++, and GPU acceleration (CUDA)'
    ],
    perks: [
      'Extensive stock options (RSUs) and performance bonuses',
      'Global corporate benefits and state-of-the-art office setups',
      'Generous learning budgets and conference registration sponsorship'
    ],
    postedAt: '3 days ago',
    isVerified: true
  },
  {
    id: 'job-13',
    title: 'Cloud Security Analyst (Work From Home)',
    company: 'Cognizant',
    logo: 'COG',
    category: 'Software Development',
    location: 'Remote Jobs (Work From Home)',
    type: 'Full-time',
    salary: '₹8,50,000 - ₹13,00,000 / year',
    experience: '1-3 years',
    description: 'Support enterprise security audits, identity management configurations, and threat analyses for international banking clients from home. Ensure pristine compliance scores across cloud setups.',
    requirements: [
      '1+ years in IT security, cloud networking, or security operations',
      'Certifications such as AWS Security, CompTIA Security+, or CCNA',
      'Excellent diagnostic, documentation, and communication skills'
    ],
    perks: [
      '100% remote job with absolute work-life balance',
      'Broadband internet cost reimbursement',
      'Subsidized security certification training programs'
    ],
    postedAt: '5 days ago',
    isVerified: true
  },
  {
    id: 'job-14',
    title: 'Talent Acquisition Partner',
    company: 'Yash Technologies',
    logo: 'YT',
    category: 'Human Resources',
    location: 'Crystal IT Park, Indore',
    type: 'Full-time',
    salary: '₹5,50,000 - ₹9,00,000 / year',
    experience: '1-3 years',
    description: 'Help us scale our engineering and consulting divisions. You will manage the end-to-end recruitment lifecycle, from headhunting on LinkedIn to conducting interviews, extending offers, and executing onboarding for Indore roles.',
    requirements: [
      '1-3 years of technical recruitment experience in IT services or startups',
      'Expertise sourcing on LinkedIn Recruiter, Naukri, and GitHub',
      'Charming interpersonal skills with a strong focus on candidate experience',
      'Efficient in tracking applicant pipelines on modern ATS software'
    ],
    perks: [
      'Lucrative recruitment incentives for high performance',
      'Flexible work hours and massive global team network',
      'Paid annual leaves and family festival gift vouchers'
    ],
    postedAt: '2 days ago',
    isVerified: true
  },
  {
    id: 'job-15',
    title: 'Talent Sourcer (Work From Home)',
    company: 'Adobe',
    logo: 'ADB',
    category: 'Human Resources',
    location: 'Ahmedabad, India',
    type: 'Contract',
    salary: '₹40,000 - ₹60,000 / month',
    experience: 'Fresher',
    description: 'Source premium executive and engineering talent across India for Adobe’s product divisions. This is a fully remote 12-month contract opportunity with a highly reputable global software powerhouse.',
    requirements: [
      'Passionate about networking, social media, and candidate outreach',
      'Exceptional written communication and email copywriting skills',
      'Familiarity with standard search operators, LinkedIn, and hiring channels'
    ],
    perks: [
      'Flexible Work From Home framework',
      'Potential contract extension or conversion to permanent roles',
      'High-grade corporate laptop and accessories delivered to your door'
    ],
    postedAt: '6 days ago',
    isVerified: true
  },
  {
    id: 'job-16',
    title: 'Senior Business Development Lead',
    company: 'Pine Labs',
    logo: 'PL',
    category: 'Sales',
    location: 'Noida, India',
    type: 'Full-time',
    salary: '₹14,00,000 - ₹22,00,000 / year',
    experience: '1-3 years',
    description: 'Drive strategic corporate partnerships and enterprise merchant acquisitions in Delhi NCR. You will be based at Pine Labs corporate offices in Noida, collaborating on cutting-edge fintech solutions.',
    requirements: [
      '2+ years of enterprise B2B sales or business development experience',
      'Strong network within regional commercial hubs and enterprises',
      'Stellar negotiating and presentation skill sets'
    ],
    perks: [
      'Competitive base pay + highly attractive quarterly commissions',
      'Corporate travel allowances and fuel reimbursement benefits',
      'Excellent standard medical and retirement configurations'
    ],
    postedAt: '3 days ago',
    isVerified: true
  },
  {
    id: 'job-17',
    title: 'Digital Marketing Strategist (Work From Home)',
    company: 'GrowthX',
    logo: 'GX',
    category: 'Marketing',
    location: 'Chennai, India',
    type: 'Full-time',
    salary: '₹8,00,000 - ₹13,00,000 / year',
    experience: '1-3 years',
    description: 'Work from anywhere in India. Manage digital campaigns, oversee conversion-rate optimization (CRO), and analyze web traffic metrics to grow our premium career accelerator membership cohort.',
    requirements: [
      '1-3 years of marketing or content strategy experience',
      'Advanced skills in Webflow, Google Analytics, and ad management platforms',
      'Ability to work independently in a remote environment'
    ],
    perks: [
      '100% remote Work From Home framework',
      'Free lifetime access to all GrowthX programs and masterclasses',
      'Annual company retreats and collaborative meetups'
    ],
    postedAt: '1 week ago',
    isVerified: true
  },
  {
    id: 'job-18',
    title: 'Business Development Representative',
    company: 'CDN Solutions Group',
    logo: 'CDN',
    category: 'Sales',
    location: 'Palasia, Indore',
    type: 'Full-time',
    salary: '₹4,50,000 - ₹8,00,000 / year + Uncapped Incentives',
    experience: 'Fresher',
    description: 'Connect with international clients, understand their software requirements, and book qualified demo meetings for our core technical consulting teams. Perfect for energetic individuals who love communication and sales.',
    requirements: [
      'Excellent verbal and written English communication skills',
      'High persistence and capability of handling cold calls/emails',
      'Passionate about networking and presenting value propositions',
      'Understanding of modern technology terms (Cloud, Web, Mobile Apps)'
    ],
    perks: [
      'Highly rewarding uncapped monthly performance commissions',
      'Comprehensive sales training bootcamps',
      'Vibrant team culture with regular outdoor events and parties'
    ],
    postedAt: '3 days ago',
    isVerified: true
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'test-1',
    name: 'Rohit Sharma',
    role: 'Associate Cloud Engineer',
    company: 'Yash Technologies',
    quote: 'CorporateIndore helped me land my first job within weeks of graduation. The application process was incredibly simple, and the company was verified, so I knew it was safe!',
    avatar: 'https://images.unsplash.com/photo-1507152832244-10d45a7e3b93?auto=format&fit=crop&q=80&w=200&h=200'
  },
  {
    id: 'test-2',
    name: 'Anjali Mandloi',
    role: 'UI/UX Designer',
    company: 'ShopKirana',
    quote: 'The platform is simple, modern, and filled with genuine opportunities in Indore. The black-and-white layout is beautiful and makes job searching feel so premium!',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=200&h=200'
  },
  {
    id: 'test-3',
    name: 'Prateek Rathore',
    role: 'AI Researcher',
    company: 'Impetus Technologies',
    quote: 'A fantastic experience for freshers and professionals alike. I loved the seamless, premium job board experience, which helped me connect directly with Impetus at the Super Corridor.',
    avatar: 'https://images.unsplash.com/photo-1607990283143-e81e7a2c93ab?auto=format&fit=crop&q=80&w=200&h=200'
  }
];

export const WHY_CHOOSE_US_ITEMS = [
  { id: 'item-1', title: 'Direct Connections', desc: 'Directly contact companies or HR on WhatsApp without middle agency fees or spam.' },
  { id: 'item-2', title: 'Curated Jobs', desc: 'Each opportunity is verified. We showcase both local options and pan-India packages.' },
  { id: 'item-3', title: 'Design First', desc: 'A modern, eye-safe cinematic layout optimized for developers and professionals alike.' },
  { id: 'item-4', title: 'Professional Edge', desc: 'Built on high-fidelity user flows, smooth scroll dynamics, and zero clutter.' }
];
