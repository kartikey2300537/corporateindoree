/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI, Type } from '@google/genai';
import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

// Pre-populated jobs data for the backend
const INDORE_JOBS = [
  {
    id: 'job-1',
    title: 'Associate Software Engineer',
    company: 'Yash Technologies',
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
    ]
  },
  {
    id: 'job-2',
    title: 'AI & Deep Learning Specialist',
    company: 'Impetus Technologies',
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
    ]
  },
  {
    id: 'job-3',
    title: 'Frontend Developer Intern (React)',
    company: 'Walkover',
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
    ]
  },
  {
    id: 'job-4',
    title: 'Data Analyst',
    company: 'TCS (Tata Consultancy Services)',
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
    ]
  },
  {
    id: 'job-5',
    title: 'Senior React Developer (Work From Home)',
    company: 'HashedIn by Deloitte',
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
    ]
  },
  {
    id: 'job-6',
    title: 'Full Stack Engineer (Node/React)',
    company: 'Razorpay',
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
    ]
  },
  {
    id: 'job-7',
    title: 'Data Analyst & Visualization Expert',
    company: 'Infosys',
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
    ]
  },
  {
    id: 'job-8',
    title: 'Product Designer (UI/UX)',
    company: 'ShopKirana',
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
    ]
  },
  {
    id: 'job-9',
    title: 'Financial & Budget Analyst',
    company: 'Teleperformance',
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
    ]
  },
  {
    id: 'job-10',
    title: 'Associate Product Manager',
    company: 'Reliance Jio',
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
    ]
  },
  {
    id: 'job-11',
    title: 'Growth Marketing Executive',
    company: 'Walkover',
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
    ]
  },
  {
    id: 'job-12',
    title: 'Machine Learning Scientist',
    company: 'Microsoft',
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
    ]
  },
  {
    id: 'job-13',
    title: 'Cloud Security Analyst (Work From Home)',
    company: 'Cognizant',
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
    ]
  },
  {
    id: 'job-14',
    title: 'Talent Acquisition Partner',
    company: 'Yash Technologies',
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
    ]
  },
  {
    id: 'job-15',
    title: 'Talent Sourcer (Work From Home)',
    company: 'Adobe',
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
    ]
  },
  {
    id: 'job-16',
    title: 'Senior Business Development Lead',
    company: 'Pine Labs',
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
    ]
  },
  {
    id: 'job-17',
    title: 'Digital Marketing Strategist (Work From Home)',
    company: 'GrowthX',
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
    ]
  },
  {
    id: 'job-18',
    title: 'Business Development Representative',
    company: 'CDN Solutions Group',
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
    ]
  }
];

// In-memory array for tracking user job applications submitted during this runtime session
const applications: any[] = [];

// Lazy load Gemini API Client
let aiClient: GoogleGenAI | null = null;

function getGeminiClient(): GoogleGenAI {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error('GEMINI_API_KEY environment variable is not defined.');
    }
    aiClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return aiClient;
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Middlewares
  app.use(express.json());

  // API: Get all jobs
  app.get('/api/jobs', (req, res) => {
    res.json(INDORE_JOBS);
  });

  // API: Create a new job listing
  app.post('/api/jobs', (req, res) => {
    const { title, company, category, location, type, salary, experience, description, requirements, perks } = req.body;
    
    if (!title || !company || !category || !location || !type || !description) {
      return res.status(400).json({ error: 'Title, Company, Category, Location, Type, and Description are required.' });
    }

    const newJob = {
      id: `job-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      title,
      company,
      logo: company.substring(0, 3).toUpperCase(),
      category,
      location,
      type,
      salary: salary || 'Negotiable',
      experience: experience || 'Fresher',
      description,
      requirements: requirements || [],
      perks: perks || [],
      postedAt: 'Just now',
      isVerified: true
    };

    INDORE_JOBS.unshift(newJob); // Add to the beginning of the list
    res.status(201).json(newJob);
  });

  // API: Post custom job application
  app.post('/api/applications', (req, res) => {
    const { jobId, name, email, resumeText, coverLetter } = req.body;
    if (!jobId || !name || !email) {
      return res.status(400).json({ error: 'Job ID, Name, and Email are required.' });
    }

    const targetJob = INDORE_JOBS.find(j => j.id === jobId);
    const newApplication = {
      id: `app-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      jobId,
      jobTitle: targetJob ? targetJob.title : 'Unknown Position',
      companyName: targetJob ? targetJob.company : 'CorporateIndore Partner',
      name,
      email,
      resumeText,
      coverLetter,
      status: 'pending',
      appliedAt: new Date().toISOString()
    };

    applications.push(newApplication);
    res.status(201).json(newApplication);
  });

  // API: Get applications
  app.get('/api/applications', (req, res) => {
    res.json(applications);
  });

  // API: Smart Job Search with Gemini API
  app.post('/api/jobs/search', async (req, res) => {
    const { query, resumeText } = req.body;

    if (!query && !resumeText) {
      return res.status(400).json({ error: 'Please provide either a search query or resume details.' });
    }

    try {
      const client = getGeminiClient();
      
      const prompt = `
        You are CorporateIndore's Smart Career Counselor.
        The user is seeking job recommendations and resume optimization tips based in Indore, India.
        
        Here is the user's search query / description of themselves:
        "${query || 'Not provided'}"
        
        Here is the user's Resume Text or skills list:
        "${resumeText || 'Not provided'}"
        
        Here is our current repository of available Indore jobs (JSON):
        ${JSON.stringify(INDORE_JOBS, null, 2)}
        
        Please match this user's profile with the BEST job in our repository.
        If there are multiple reasonable matches, choose the SINGLE absolute best one.
        If there are NO direct matches, select the closest one and explain how they can adapt.
        
        Analyze the match and provide the output as a clean, compliant JSON object.
        Make sure the feedback is constructive, elite, encouraging, and written in a professional, modern corporate style.
        
        Output MUST strictly adhere to the following JSON schema:
        {
          "matchScore": number (integer between 0 and 100),
          "analysis": "A concise paragraph analyzing their profile, highlighting why they are a strong match or what gaps they need to bridge for this role. Use markdown if helpful.",
          "resumeSuggestions": [
            "Specific tip 1 on how to optimize their resume for this role to make it ATS-friendly.",
            "Specific tip 2...",
            "Specific tip 3..."
          ],
          "interviewTips": [
            "Practical interview prep tip 1 targeting this company or role.",
            "Practical interview prep tip 2...",
            "Practical interview prep tip 3..."
          ],
          "matchedJobId": "The exact string ID of the matched job (e.g., 'job-3')",
          "customRecommendations": "Brief additional advice on local certifications, Indore tech groups, or skill expansions to boost their career."
        }
      `;

      const response = await client.models.generateContent({
        model: 'gemini-3.5-flash',
        contents: prompt,
        config: {
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              matchScore: { type: Type.INTEGER, description: 'Match percentage from 0 to 100.' },
              analysis: { type: Type.STRING, description: 'Analysis of how the user skills match the job.' },
              resumeSuggestions: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: '3-4 actionable tips to make their resume ATS-ready.'
              },
              interviewTips: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: '3-4 tips on how to prepare for the interview.'
              },
              matchedJobId: { type: Type.STRING, description: 'The exact matching job ID from the provided list.' },
              customRecommendations: { type: Type.STRING, description: 'Curated career guidance or next steps.' }
            },
            required: ['matchScore', 'analysis', 'resumeSuggestions', 'interviewTips', 'matchedJobId']
          }
        }
      });

      const responseText = response.text;
      if (!responseText) {
        throw new Error('Empty response from Gemini API.');
      }

      const parsedResult = JSON.parse(responseText.trim());
      res.json(parsedResult);
    } catch (error: any) {
      console.error('Gemini Smart Search Error:', error);
      res.status(500).json({
        error: 'AI search engine is currently offline or warming up.',
        details: error.message
      });
    }
  });

  // Vite development middleware
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`CorporateIndore server listening on port ${PORT}`);
  });
}

startServer();
