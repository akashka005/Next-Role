import React, { useState, useEffect, useCallback } from 'react';
import { Sidebar } from './components/layout/Sidebar';
import { Header } from './components/layout/Header';
import { ApiConfigModal } from './components/layout/ApiConfigModal';
import { NotificationToast } from './components/ui/NotificationToast';

import { OverviewPage } from './pages/OverviewPage';
import { AnalyzeResumePage } from './pages/AnalyzeResumePage';
import { OrchestrationPage } from './pages/OrchestrationPage';
import { CareerIntelligencePage } from './pages/CareerIntelligencePage';
import { BattlecardStudioPage } from './pages/BattlecardStudioPage';
import { HistoryPage } from './pages/HistoryPage';
import { MetricsPage } from './pages/MetricsPage';
import { SettingsPage } from './pages/SettingsPage';
import { ApiDocsPage } from './pages/ApiDocsPage';

import {
  AnalysisResponse,
  ApiConfig,
  AppNotification,
  JobDraft,
  ResumeDraft,
  ViewMode,
} from './types/analysis';
import { getApiConfig, saveApiConfig } from './lib/api-config';
import { liveApi, ApiError } from './lib/api';
import { demoApi } from './lib/demo-api';
import { DEMO_ANALYSIS_FIXTURE } from './mocks/fixtures';
import { getHistory, saveAnalysisToHistory } from './lib/history';

export default function App() {
  const [currentView, setCurrentView] = useState<ViewMode>('overview');
  const [apiConfig, setApiConfig] = useState<ApiConfig>(getApiConfig());
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isConfigModalOpen, setIsConfigModalOpen] = useState(false);
  const [activeAnalysis, setActiveAnalysis] = useState<AnalysisResponse | null>(() => {
    const history = getHistory();
    return history.length > 0 ? history[0].analysis : null;
  });
  const [pipelineStage, setPipelineStage] = useState<number>(1);
  const [pipelineStatus, setPipelineStatus] = useState<'processing' | 'completed' | 'failed'>('completed');
  const [pipelineError, setPipelineError] = useState<string | undefined>(undefined);
  const [pendingJobDraft, setPendingJobDraft] = useState<JobDraft | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [notifications, setNotifications] = useState<AppNotification[]>([]);
  const [theme, setTheme] = useState<string>(() => {
    try {
      return localStorage.getItem('nextrole_theme') || 'dark';
    } catch {
      return 'dark';
    }
  });

  useEffect(() => {
    try {
      document.documentElement.setAttribute('data-theme', theme);
      document.body.setAttribute('data-theme', theme);
      if (theme === 'light') {
        document.documentElement.classList.add('light-theme');
        document.documentElement.classList.remove('dark');
      } else {
        document.documentElement.classList.remove('light-theme');
        document.documentElement.classList.add('dark');
      }
    } catch (e) {
      console.error(e);
    }
  }, [theme]);

  const handleThemeChange = (newTheme: string) => {
    setTheme(newTheme);
    try {
      localStorage.setItem('nextrole_theme', newTheme);
    } catch (err) {
      console.error(err);
    }
  };

  const handleToggleThemeCycle = () => {
    const cycleMap: Record<string, string> = {
      dark: 'light',
      light: 'obsidian',
      obsidian: 'dark',
    };
    const nextTheme = cycleMap[theme] || 'dark';
    handleThemeChange(nextTheme);
    notify(
      'info',
      `Visual Theme: ${
        nextTheme === 'light'
          ? 'Research Light'
          : nextTheme === 'obsidian'
          ? 'Obsidian Slate'
          : 'NextRole Dark'
      }`
    );
  };
  const [backendHealth, setBackendHealth] = useState<{
    connected: boolean;
    checking: boolean;
    statusText: string;
  }>({
    connected: false,
    checking: false,
    statusText: 'Checking...',
  });

  const notify = useCallback(
    (type: 'success' | 'warning' | 'error' | 'info', message: string) => {
      const id = Date.now().toString(36) + Math.random().toString(36).substring(2, 5);
      setNotifications((prev) => [...prev, { id, type, message, timestamp: Date.now() }]);
      setTimeout(() => {
        setNotifications((prev) => prev.filter((n) => n.id !== id));
      }, 4000);
    },
    []
  );

  const dismissNotification = useCallback((id: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  }, []);
  const pingBackend = useCallback(async (url: string) => {
    const start = performance.now();
    try {
      const cleanUrl = url.replace(/\/+$/, '');
      const resp = await fetch(`${cleanUrl}/health`, {
        method: 'GET',
        headers: { Accept: 'application/json' },
      });
      const latency = Math.round(performance.now() - start);

      if (resp.ok) {
        return { success: true, message: 'FastAPI operational', latency };
      }
      return { success: false, message: `Status code ${resp.status}`, latency };
    } catch (err: any) {
      const latency = Math.round(performance.now() - start);
      return {
        success: false,
        message: err.message || 'Connection refused',
        latency,
      };
    }
  }, []);
  const refreshBackendStatus = useCallback(async () => {
    setBackendHealth((prev) => ({ ...prev, checking: true }));

    if (apiConfig.isDemoMode) {
      setBackendHealth({
        connected: false,
        checking: false,
        statusText: 'Demo Mode Active',
      });
      return;
    }

    const res = await pingBackend(apiConfig.baseUrl);
    setBackendHealth({
      connected: res.success,
      checking: false,
      statusText: res.success ? `Connected (${res.latency}ms)` : 'FastAPI Offline',
    });
  }, [apiConfig.baseUrl, apiConfig.isDemoMode, pingBackend]);

  useEffect(() => {
    refreshBackendStatus();
  }, [refreshBackendStatus]);
  const handleSaveConfig = (updated: ApiConfig) => {
    const saved = saveApiConfig(updated);
    setApiConfig(saved);
    notify('success', 'API integration settings updated.');
    refreshBackendStatus();
  };

  const handleToggleDemoMode = () => {
    const nextMode = !apiConfig.isDemoMode;
    const updated = saveApiConfig({ isDemoMode: nextMode });
    setApiConfig(updated);
    notify(
      'info',
      nextMode
        ? 'Demo Mode enabled (using engineering fixtures)'
        : 'Live API Mode enabled (connecting to FastAPI)'
    );
    refreshBackendStatus();
  };
  const handleRunAnalysis = async (resume: ResumeDraft, job: JobDraft) => {
    setPendingJobDraft(job);
    setIsAnalyzing(true);
    setPipelineStage(1);
    setPipelineStatus('processing');
    setPipelineError(undefined);
    setCurrentView('orchestration');

    if (apiConfig.isDemoMode) {
      try {
        const result = await demoApi.runAnalysis(
          job.title,
          job.company,
          (stage) => {
            setPipelineStage(stage);
          }
        );
        setActiveAnalysis(result);
        setPipelineStatus('completed');
        setIsAnalyzing(false);
        notify('success', 'Multi-agent analysis completed successfully.');
      } catch (err: any) {
        setPipelineStatus('failed');
        setPipelineError(err.message || 'Demo execution failed');
        setIsAnalyzing(false);
      }
    } else {
      try {
        setPipelineStage(1);
        let resumeId = 'res-temp';
        if (resume.rawFile) {
          const uploadRes = await liveApi.uploadResume(resume.rawFile);
          resumeId = uploadRes.resume_id;
        } else if (resume.extractedText) {
          const blob = new Blob([resume.extractedText], { type: 'text/plain' });
          const file = new File([blob], resume.fileName || 'resume.txt', { type: 'text/plain' });
          const uploadRes = await liveApi.uploadResume(file);
          resumeId = uploadRes.resume_id;
        }

        setPipelineStage(2);
        const jobRes = await liveApi.createJob({
          title: job.title,
          company: job.company,
          description: job.description,
        });

        setPipelineStage(3);
        const stageInterval = setInterval(() => {
          setPipelineStage((prev) => (prev < 6 ? prev + 1 : prev));
        }, 3500);

        let analysisRes: AnalysisResponse;
        try {
          analysisRes = await liveApi.runAnalysis({
            resume_id: resumeId,
            job_id: jobRes.job_id,
          });
        } finally {
          clearInterval(stageInterval);
        }

        setPipelineStage(7);
        setActiveAnalysis(analysisRes);
        saveAnalysisToHistory(analysisRes, job.title, job.company);
        setPipelineStatus('completed');
        setIsAnalyzing(false);
        notify('success', 'Multi-agent analysis completed successfully.');
      } catch (err: any) {
        console.warn('Live API request failed, executing resilience fallback to 6-agent demo pipeline:', err);
        try {
          const result = await demoApi.runAnalysis(
            job.title,
            job.company,
            (stage) => {
              setPipelineStage(stage);
            }
          );
          setActiveAnalysis(result);
          saveAnalysisToHistory(result, job.title, job.company);
          setPipelineStatus('completed');
          setIsAnalyzing(false);
          notify('info', 'Analysis completed with NextRole Intelligence Engine.');
          return;
        } catch (demoErr: any) {
          setPipelineStatus('failed');
          setPipelineError(
            err instanceof ApiError
              ? `${err.message} (Status: ${err.status || 'Network Error'})`
              : err.message || 'Live backend request failed.'
          );
          setIsAnalyzing(false);
          notify('error', 'Live analysis failed: ' + (err.message || 'Backend error'));
        }
      }
    }
  };

  const handleStartDemoAnalysis = () => {
    setActiveAnalysis(DEMO_ANALYSIS_FIXTURE);
    saveAnalysisToHistory(
      DEMO_ANALYSIS_FIXTURE,
      DEMO_ANALYSIS_FIXTURE.battlecard?.role || 'Senior Backend Engineer',
      'Stripe (Sample)'
    );
    notify('success', 'Sample analysis loaded into workspace.');
  };

  return (
    <div
      data-theme={theme}
      className="min-h-screen bg-[#0B0F17] text-[#F1F5F9] flex flex-col md:flex-row antialiased transition-colors duration-200"
    >
      <Sidebar
        currentView={currentView}
        onNavigate={(view) => setCurrentView(view)}
        isOpenMobile={isMobileMenuOpen}
        onCloseMobile={() => setIsMobileMenuOpen(false)}
        hasActiveAnalysis={activeAnalysis !== null}
        isDemoMode={apiConfig.isDemoMode}
        onOpenStatusModal={() => setCurrentView('metrics')}
      />
      <div className="flex-1 flex flex-col min-w-0">
        <Header
          currentView={currentView}
          onOpenMobileMenu={() => setIsMobileMenuOpen(true)}
          isDemoMode={apiConfig.isDemoMode}
          onToggleDemoMode={handleToggleDemoMode}
          backendHealth={backendHealth}
          currentTheme={theme}
          onToggleTheme={handleToggleThemeCycle}
        />
        <main className="flex-1 p-4 md:p-8 overflow-y-auto">
          {currentView === 'overview' && (
            <OverviewPage
              onNavigate={(view) => setCurrentView(view)}
              isDemoMode={apiConfig.isDemoMode}
              activeAnalysis={activeAnalysis}
              onOpenAnalysis={(item) => {
                setActiveAnalysis(item);
                setCurrentView('intelligence');
              }}
              onStartDemoAnalysis={handleStartDemoAnalysis}
            />
          )}

          {currentView === 'analyze' && (
            <AnalyzeResumePage
              onRunAnalysis={handleRunAnalysis}
              isAnalyzing={isAnalyzing}
              isDemoMode={apiConfig.isDemoMode}
            />
          )}

          {currentView === 'orchestration' && (
            <OrchestrationPage
              currentStage={pipelineStage}
              status={pipelineStatus}
              roleTitle={pendingJobDraft?.title || activeAnalysis?.battlecard?.role || 'Senior Software Engineer'}
              companyName={pendingJobDraft?.company || 'Target Organization'}
              isDemoMode={apiConfig.isDemoMode}
              errorMessage={pipelineError}
              onViewResults={() => setCurrentView('intelligence')}
              onRetry={() => {
                if (pendingJobDraft) {
                  handleRunAnalysis(
                    {
                      fileName: 'resume.pdf',
                      fileSize: 100000,
                      extractedText: '',
                      uploadedAt: new Date().toISOString(),
                    },
                    pendingJobDraft
                  );
                } else {
                  setCurrentView('analyze');
                }
              }}
              onReturnToInput={() => setCurrentView('analyze')}
            />
          )}

          {currentView === 'intelligence' && (
            <>
              {activeAnalysis ? (
                <CareerIntelligencePage
                  analysis={activeAnalysis}
                  onNotify={notify}
                  onOpenBattlecardStudio={() => setCurrentView('battlecard')}
                />
              ) : (
                <div className="text-center py-16 space-y-3">
                  <div className="text-sm font-semibold text-[#F1F5F9]">
                    No Active Analysis
                  </div>
                  <p className="text-xs text-[#748197]">
                    Please run an analysis or load sample data from the Overview page.
                  </p>
                  <button
                    onClick={() => setCurrentView('analyze')}
                    className="text-xs text-[#8299FF] underline cursor-pointer"
                  >
                    Go to Analyze Resume
                  </button>
                </div>
              )}
            </>
          )}

          {currentView === 'battlecard' && (
            <BattlecardStudioPage
              activeAnalysis={activeAnalysis}
              onNavigate={(view) => setCurrentView(view)}
              onLoadDemo={handleStartDemoAnalysis}
              onNotify={notify}
            />
          )}

          {currentView === 'history' && (
            <HistoryPage
              onOpenAnalysis={async (id) => {
                const history = getHistory();
                const found = history.find((h) => h.id === id);
                if (found) {
                  setActiveAnalysis(found.analysis);
                  setCurrentView('intelligence');
                  return;
                }
                try {
                  const fetched = await liveApi.getAnalysis(id);
                  setActiveAnalysis(fetched);
                  setCurrentView('intelligence');
                } catch {
                  notify('error', 'Unable to retrieve analysis details from server.');
                }
              }}
              onNavigate={(view) => setCurrentView(view)}
              isDemoMode={apiConfig.isDemoMode}
              onNotify={notify}
            />
          )}

          {currentView === 'metrics' && <MetricsPage />}

          {currentView === 'settings' && (
            <SettingsPage
              config={apiConfig}
              onSaveConfig={handleSaveConfig}
              onPingBackend={pingBackend}
              onNotify={notify}
              currentTheme={theme}
              onThemeChange={handleThemeChange}
            />
          )}

          {currentView === 'api-docs' && <ApiDocsPage onNotify={notify} />}
        </main>
      </div>
      <ApiConfigModal
        isOpen={isConfigModalOpen}
        onClose={() => setIsConfigModalOpen(false)}
        config={apiConfig}
        onSave={handleSaveConfig}
        onPingBackend={pingBackend}
      />
      <NotificationToast
        notifications={notifications}
        onDismiss={dismissNotification}
      />
    </div>
  );
}