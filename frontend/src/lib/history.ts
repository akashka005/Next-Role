import { AnalysisResponse } from '../types/analysis';

export interface HistoryItem {
  id: string;
  role: string;
  company: string;
  date: string;
  status: 'completed' | 'processing' | 'failed';
  matchRate: number;
  analysis: AnalysisResponse;
}

const HISTORY_KEY = 'nextrole_analysis_history';

export function getHistory(): HistoryItem[] {
  try {
    const raw = localStorage.getItem(HISTORY_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (err) {
    console.error('Failed to parse history from localStorage', err);
    return [];
  }
}

export function saveAnalysisToHistory(
  analysis: AnalysisResponse,
  role?: string,
  company?: string
): HistoryItem[] {
  try {
    const current = getHistory();
    const roleTitle =
      role ||
      analysis.battlecard?.role ||
      analysis.job_requirements?.responsibilities?.[0] ||
      'Software Engineer';
    const companyName = company || 'Target Company';
    const strong = analysis.skill_gap_result?.strong_matches?.length || 0;
    const partial = analysis.skill_gap_result?.partial_matches?.length || 0;
    const missing = analysis.skill_gap_result?.missing_skills?.length || 0;
    const total = strong + partial + missing;
    const matchRate = total > 0 ? Math.round(((strong + partial * 0.5) / total) * 100) : 85;

    const newItem: HistoryItem = {
      id: analysis.id,
      role: roleTitle,
      company: companyName,
      date: new Date().toISOString().split('T')[0],
      status: (analysis.status as any) || 'completed',
      matchRate,
      analysis,
    };
    const updated = [newItem, ...current.filter((item) => item.id !== analysis.id)];
    localStorage.setItem(HISTORY_KEY, JSON.stringify(updated));
    return updated;
  } catch (err) {
    console.error('Failed to save analysis to history', err);
    return getHistory();
  }
}

export function clearHistory(): void {
  try {
    localStorage.removeItem(HISTORY_KEY);
  } catch (err) {
    console.error('Failed to clear history', err);
  }
}