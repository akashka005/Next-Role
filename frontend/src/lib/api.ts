import { getApiConfig } from './api-config';
import { AnalysisResponse, InterviewBattlecard, SkillGapResult } from '../types/analysis';

export interface HealthCheckResponse {
  status: string;
  version?: string;
  timestamp?: string;
  database?: string;
  active_workers?: number;
}

export interface UploadResumeResponse {
  resume_id: string;
  filename: string;
  extracted_text?: string;
  file_size?: number;
}

export interface CreateJobResponse {
  job_id: string;
  title?: string;
  company?: string;
  description: string;
}

export class ApiError extends Error {
  public status?: number;
  public details?: any;

  constructor(message: string, status?: number, details?: any) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.details = details;
  }
}

async function request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
  const { baseUrl } = getApiConfig();
  const url = `${baseUrl.replace(/\/+$/, '')}/${endpoint.replace(/^\/+/, '')}`;

  const headers: Record<string, string> = {
    ...(options.headers as Record<string, string>),
  };
  if (!(options.body instanceof FormData) && !headers['Content-Type']) {
    headers['Content-Type'] = 'application/json';
  }

  try {
    const response = await fetch(url, {
      ...options,
      headers,
    });

    if (!response.ok) {
      let errorMessage = `API request failed with status ${response.status}`;
      try {
        const text = await response.text();
        try {
          const parsed = JSON.parse(text);
          errorMessage = parsed?.detail || parsed?.message || errorMessage;
        } catch {
          if (text) errorMessage = text;
        }
      } catch {
      }
      throw new ApiError(errorMessage, response.status);
    }
    const contentType = response.headers.get('content-type') || '';
    if (contentType.includes('application/json')) {
      return (await response.json()) as T;
    }
    return (await response.text()) as unknown as T;
  } catch (err: any) {
    if (err instanceof ApiError) throw err;
    throw new ApiError(
      `Unable to connect to backend at ${baseUrl}: ${err.message || 'Network error'}`,
      0,
      err
    );
  }
}

export const liveApi = {
  checkHealth: async (): Promise<HealthCheckResponse> => {
    return request<HealthCheckResponse>('health', { method: 'GET' });
  },

  uploadResume: async (file: File): Promise<UploadResumeResponse> => {
    const formData = new FormData();
    formData.append('file', file);
    const res = await request<any>('resume/upload', {
      method: 'POST',
      body: formData,
    });
    return {
      resume_id: res.id || res.resume_id,
      filename: res.filename,
      extracted_text: res.raw_text,
      file_size: res.file_size,
    };
  },

  createJob: async (job: { title?: string; company?: string; description: string }): Promise<CreateJobResponse> => {
    const res = await request<any>('jobs/', {
      method: 'POST',
      body: JSON.stringify(job),
    });
    return {
      job_id: res.id || res.job_id,
      title: res.title,
      company: res.company,
      description: res.description,
    };
  },

  runAnalysis: async (payload: { resume_id: string; job_id: string }): Promise<AnalysisResponse> => {
    return request<AnalysisResponse>('analysis/', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  },

  getAnalysis: async (analysisId: string): Promise<AnalysisResponse> => {
    return request<AnalysisResponse>(`analysis/${analysisId}`, {
      method: 'GET',
    });
  },

  generateBattlecard: async (payload: {
    analysis_id?: string;
    resume_id?: string;
    job_id?: string;
  }): Promise<InterviewBattlecard> => {
    return request<InterviewBattlecard>('battlecard/', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  },

  calculateSkillGap: async (payload: {
    resume_id: string;
    job_id: string;
  }): Promise<SkillGapResult> => {
    return request<SkillGapResult>('skill-gap/', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  },
};