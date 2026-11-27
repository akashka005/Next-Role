export interface CandidateProfile {
  skills: string[];
  experience: {
    title: string;
    company: string;
    duration: string;
    description: string[];
  }[];
  projects: string[];
  education: {
    degree: string;
    institution: string;
    year: string;
  }[];
  certifications: string[];
  achievements: string[];
}

export interface JobRequirements {
  required_skills: string[];
  preferred_skills: string[];
  programming_languages: string[];
  frameworks: string[];
  cloud_technologies: string[];
  databases: string[];
  experience_requirements: string[];
  responsibilities: string[];
  qualifications: string[];
  soft_skills: string[];
}

export interface SkillGapMatch {
  skill: string;
  evidence: string;
}

export interface SkillGapMissing {
  skill: string;
  importance: string;
}

export interface SkillGapResult {
  strong_matches: SkillGapMatch[];
  partial_matches: SkillGapMatch[];
  missing_skills: SkillGapMissing[];
  recommendations: string[];
}

export interface TailoringSuggestion {
  section: string;
  original?: string;
  suggested: string;
  reason: string;
}

export interface TailoringSuggestions {
  suggestions: TailoringSuggestion[];
  general_advice: string[];
}

export interface Question {
  question: string;
  rationale: string;
  expected_key_points: string[];
}

export interface InterviewPreparation {
  technical_questions: Question[];
  behavioral_questions: Question[];
  project_questions: Question[];
}

export interface KeyStory {
  title: string;
  problem: string;
  action: string;
  result: string;
}

export interface InterviewBattlecard {
  role: string;
  top_skills: string[];
  projects_to_highlight: string[];
  likely_questions: string[];
  key_stories: KeyStory[];
  last_minute_review: string[];
}

export interface AnalysisResponse {
  id: string;
  resume_id: string;
  job_id: string;
  status: "pending" | "processing" | "completed" | "failed";
  candidate_profile?: CandidateProfile;
  job_requirements?: JobRequirements;
  skill_gap_result?: SkillGapResult;
  tailoring_suggestions?: TailoringSuggestions;
  interview_preparation?: InterviewPreparation;
  battlecard?: InterviewBattlecard;
  created_at: string;
  completed_at?: string;
}

export type ViewMode = 
  | 'overview' 
  | 'analyze' 
  | 'orchestration' 
  | 'intelligence' 
  | 'battlecard' 
  | 'history' 
  | 'metrics' 
  | 'settings' 
  | 'api-docs';

export interface AppNotification {
  id: string;
  type: 'success' | 'warning' | 'error' | 'info';
  message: string;
  timestamp: number;
}

export interface ApiConfig {
  baseUrl: string;
  isDemoMode: boolean;
  githubRepoUrl: string;
}

export interface JobDraft {
  title: string;
  company: string;
  description: string;
}

export interface ResumeDraft {
  fileName: string;
  fileSize: number;
  extractedText: string;
  rawFile?: File;
  uploadedAt: string;
}
