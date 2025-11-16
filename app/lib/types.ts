// Shared TypeScript types for the Job Portal

export type Job = {
  id: string; // uuid
  title: string;
  company: string;
  location: string;
  category: string;
  experienceLevel: "Intern" | "Junior" | "Mid" | "Senior" | "Lead";
  salaryMin?: number;
  salaryMax?: number;
  description: string;
  postedAt: string; // ISO date
};

export type Application = {
  id: string; // uuid
  jobId: string;
  name: string;
  email: string;
  resumeUrl?: string;
  coverLetter?: string;
  appliedAt: string; // ISO date
};

export type AdminSession = {
  token: string;
  createdAt: string;
};

export type Paginated<T> = {
  data: T[];
  total: number;
};

export type JobFilters = {
  q?: string;
  location?: string;
  category?: string;
  experienceLevel?: Job["experienceLevel"];
};
