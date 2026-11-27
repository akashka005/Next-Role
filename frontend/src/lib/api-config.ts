import { ApiConfig } from '../types/analysis';

const STORAGE_KEY = 'nextrole_api_config_v3';

const DEFAULT_CONFIG: ApiConfig = {
  baseUrl: (import.meta as any).env?.VITE_API_BASE_URL || '/api/v1',
  isDemoMode: true,
  githubRepoUrl: 'https://github.com/nextrole/career-intelligence-engine',
};

export function getApiConfig(): ApiConfig {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_CONFIG;
    const parsed = JSON.parse(raw);
    return {
      baseUrl: parsed.baseUrl || DEFAULT_CONFIG.baseUrl,
      isDemoMode: parsed.isDemoMode !== undefined ? Boolean(parsed.isDemoMode) : true,
      githubRepoUrl: parsed.githubRepoUrl || DEFAULT_CONFIG.githubRepoUrl,
    };
  } catch {
    return DEFAULT_CONFIG;
  }
}

export function saveApiConfig(config: Partial<ApiConfig>): ApiConfig {
  const current = getApiConfig();
  const updated: ApiConfig = {
    ...current,
    ...config,
  };
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch (err) {
    console.error('Failed to save API config to localStorage', err);
  }
  return updated;
}

export function resetApiConfig(): ApiConfig {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (err) {
    console.error('Failed to reset API config', err);
  }
  return DEFAULT_CONFIG;
}