import {
  AnalysisResponse,
  InterviewBattlecard,
  SkillGapResult,
} from '../types/analysis';
import {
  DEMO_ANALYSIS_FIXTURE,
  DEMO_RESUME_TEXT,
} from '../mocks/fixtures';

export interface DemoStepProgress {
  currentAgent: number;
  totalAgents: number;
  agentName: string;
  isComplete: boolean;
}

export const demoApi = {
  checkHealth: async () => {
    await new Promise((r) => setTimeout(r, 200));
    return {
      status: 'operational',
      version: '1.4.2-demo',
      database: 'connected (in-memory demo)',
      active_workers: 4,
      timestamp: new Date().toISOString(),
    };
  },

  uploadResume: async (file?: File): Promise<{ resume_id: string; filename: string; extracted_text: string }> => {
    await new Promise((r) => setTimeout(r, 600));
    return {
      resume_id: `res-demo-${Date.now().toString(36)}`,
      filename: file?.name || 'Alexander_Chen_Senior_Backend_Resume.pdf',
      extracted_text: DEMO_RESUME_TEXT,
    };
  },

  createJob: async (job: { title?: string; company?: string; description: string }): Promise<{ job_id: string }> => {
    await new Promise((r) => setTimeout(r, 400));
    return {
      job_id: `job-demo-${Date.now().toString(36)}`,
    };
  },

  runAnalysis: async (
    targetRole?: string,
    company?: string,
    onStepUpdate?: (step: number) => void
  ): Promise<AnalysisResponse> => {
    for (let i = 1; i <= 6; i++) {
      if (onStepUpdate) onStepUpdate(i);
      await new Promise((r) => setTimeout(r, 700));
    }
    const fixture: AnalysisResponse = JSON.parse(JSON.stringify(DEMO_ANALYSIS_FIXTURE));
    fixture.id = `anls-${Date.now().toString(36)}-demo`;
    fixture.created_at = new Date().toISOString();
    fixture.completed_at = new Date().toISOString();

    if (targetRole && targetRole.trim()) {
      if (fixture.battlecard) {
        fixture.battlecard.role = targetRole;
      }
    }

    return fixture;
  },

  generateBattlecard: async (analysis: AnalysisResponse): Promise<InterviewBattlecard> => {
    await new Promise((r) => setTimeout(r, 500));
    return analysis.battlecard || DEMO_ANALYSIS_FIXTURE.battlecard!;
  },

  calculateSkillGap: async (): Promise<SkillGapResult> => {
    await new Promise((r) => setTimeout(r, 400));
    return DEMO_ANALYSIS_FIXTURE.skill_gap_result!;
  },
};