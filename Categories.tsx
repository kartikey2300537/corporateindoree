/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Job {
  id: string;
  title: string;
  company: string;
  logo: string; // Tailwind bg or letter
  category: string;
  location: string; // e.g. "Vijay Nagar, Indore"
  type: 'Full-time' | 'Part-time' | 'Internship' | 'Contract';
  salary: string;
  experience: string;
  description: string;
  requirements: string[];
  perks: string[];
  postedAt: string;
  isVerified?: boolean;
}

export interface JobCategory {
  id: string;
  name: string;
  count: number;
  icon: string; // Lucide icon name
  description: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  quote: string;
  avatar: string;
}

export interface Application {
  id: string;
  jobId: string;
  jobTitle: string;
  companyName: string;
  name: string;
  email: string;
  resumeText?: string;
  coverLetter?: string;
  status: 'pending' | 'reviewed' | 'shortlisted';
  appliedAt: string;
}

export interface AIAnalysisResult {
  matchScore: number; // 0-100
  analysis: string; // markdown text with reasoning
  resumeSuggestions: string[]; // checklist items
  interviewTips: string[]; // list of tips
  customRecommendations?: string; // custom recommendation description
}
