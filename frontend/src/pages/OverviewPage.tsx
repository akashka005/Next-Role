import React from 'react';
import {
  ArrowRight,
  Sparkles,
  TrendingUp,
  Clock,
  Layers,
  ChevronRight,
  ExternalLink,
  HelpCircle,
} from 'lucide-react';
import { Card, Button, Badge } from '../components/ui/Common';
import { EtherealNavIcon, EtherealLogo } from '../components/ui/EtherealIcons';
import { Faq, FaqItem } from '../components/ui/Faq';
import { AnalysisResponse, ViewMode } from '../types/analysis';
import { getHistory, HistoryItem } from '../lib/history';

interface OverviewPageProps {
  onNavigate: (view: ViewMode) => void;
  isDemoMode: boolean;
  activeAnalysis: AnalysisResponse | null;
  onOpenAnalysis: (analysis: AnalysisResponse) => void;
  onStartDemoAnalysis: () => void;
}

export function OverviewPage({
  onNavigate,
  isDemoMode,
  activeAnalysis,
  onOpenAnalysis,
  onStartDemoAnalysis,
}: OverviewPageProps) {
  const history = getHistory();
  const recentItems = history.slice(0, 5);

  const totalCompleted = history.length;
  const avgMatch = history.length > 0
    ? `${Math.round(history.reduce((a, b) => a + b.matchRate, 0) / history.length)}%`
    : activeAnalysis ? '85%' : '—';
  const skillsToDevelop = activeAnalysis?.skill_gap_result
    ? `${activeAnalysis.skill_gap_result.missing_skills.length + activeAnalysis.skill_gap_result.partial_matches.length}`
    : history.length > 0 && history[0].analysis?.skill_gap_result
    ? `${history[0].analysis.skill_gap_result.missing_skills.length + history[0].analysis.skill_gap_result.partial_matches.length}`
    : '—';
  const battlecardsCount = history.filter((h) => !!h.analysis?.battlecard).length || (activeAnalysis?.battlecard ? 1 : '—');

  const faqItems: FaqItem[] = [
    {
      id: 'faq-pipeline',
      question: 'How does the multi-agent career intelligence pipeline work?',
      answer: (
        <span>
          NextRole runs a synchronized 6-agent chain: <strong>Agent 01</strong> parses your raw resume, <strong>Agent 02</strong> breaks down target job requirements into hard/soft requirements, <strong>Agent 03</strong> computes a calibrated skill gap matrix, <strong>Agent 04</strong> refines resume bullet points with quantifiable STAR metrics, <strong>Agent 05</strong> synthesizes predicted technical & behavioral questions, and <strong>Agent 06</strong> compiles your 1-page tactical Interview Battlecard.
        </span>
      ),
    },
    {
      id: 'faq-battlecard',
      question: 'What is an Interview Day Battlecard and how do I use it?',
      answer: (
        <span>
          The Battlecard is an executive single-page field manual designed for the 30 minutes before your interview. It distills your core alignment narrative, top 3 projects with architectural metrics, defensive talking points for skill gaps, expected curveball questions, and insightful questions to ask the hiring team. You can print it, download high-res PDF, or export to Markdown.
        </span>
      ),
    },
    {
      id: 'faq-privacy',
      question: 'Is my resume and career data kept private?',
      answer: (
        <span>
          Yes. NextRole operates with strict local-first privacy principles. In Demo Mode, all analysis happens in your browser session with zero external network transmission. When connecting to a live FastAPI or Gemini backend, your data is processed strictly in-memory over encrypted TLS without retaining or training on your proprietary resume data.
        </span>
      ),
    },
    {
      id: 'faq-backend',
      question: 'Can I connect NextRole to a custom self-hosted FastAPI backend?',
      answer: (
        <span>
          Absolutely. You can open the <strong>API Config</strong> dialog at the top right to configure your own backend URL, custom Bearer authentication tokens, and request timeout thresholds. NextRole automatically detects server health with real-time ping probes and falls back gracefully to deterministic demo intelligence if disconnected.
        </span>
      ),
    },
    {
      id: 'faq-trajectory',
      question: 'How does the Career Trajectory engine suggest certifications and projects?',
      answer: (
        <span>
          The predictive trajectory engine analyzes missing competencies and low-match vectors against contemporary hiring datasets. It recommends targeted, high-ROI credentials (like AWS SAP, CKA, or CKAD) and generates concrete side-project blueprints complete with system architecture diagrams, tech stacks, and bullet points ready for your resume.
        </span>
      ),
    },
  ];

  return (
    <div className="space-y-6 max-w-6xl mx-auto animate-in fade-in duration-200">
      <Card className="p-6 md:p-8 relative overflow-hidden bg-gradient-to-br from-[#151D2B] via-[#101622] to-[#0B0F17] border-[#273246] ethereal-glow-border">
        <div className="relative z-10 max-w-2xl space-y-4">
          <div className="flex items-center gap-2.5">
            <Badge variant={isDemoMode ? 'accent' : 'success'} size="sm">
              {isDemoMode ? 'Demo Workspace Active' : 'Live FastAPI Connected'}
            </Badge>
            <span className="text-xs text-[#748197] font-mono">
              Research-Grade Multi-Agent Pipeline
            </span>
          </div>

          <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-[#F1F5F9] leading-tight">
            Your next opportunity starts with better preparation.
          </h1>

          <p className="text-sm md:text-base text-[#A1ADBD] leading-relaxed">
            Analyze your fit, strengthen your resume, and walk into technical and behavioral interviews with an evidence-backed strategy.
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-3">
            <Button
              variant="primary"
              size="lg"
              onClick={() => onNavigate('analyze')}
              icon={<ArrowRight size={16} />}
            >
              Start New Analysis
            </Button>
            <Button
              variant="secondary"
              size="lg"
              onClick={() => onNavigate('battlecard')}
              icon={<EtherealNavIcon name="battlecard" size={16} isActive />}
            >
              Open Battlecard Studio
            </Button>
          </div>
        </div>
        <div className="absolute -right-8 -top-8 w-80 h-80 opacity-10 pointer-events-none hidden md:flex items-center justify-center animate-spin-slow">
          <svg viewBox="0 0 200 200" fill="none">
            <circle cx="100" cy="100" r="90" stroke="#8299FF" strokeWidth="1.5" strokeDasharray="4 8" />
            <circle cx="100" cy="100" r="60" stroke="#78B9C7" strokeWidth="1" />
            <rect x="50" y="50" width="100" height="100" rx="16" transform="rotate(45 100 100)" stroke="#45B889" strokeWidth="1" strokeDasharray="2 6" />
          </svg>
        </div>
      </Card>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="p-4 space-y-1.5 hover:border-[#8299FF]/40 transition-colors">
          <span className="text-xs font-mono text-[#748197] uppercase tracking-wider">
            Analyses Completed
          </span>
          <div className="text-2xl font-bold font-mono text-[#F1F5F9]">
            {totalCompleted > 0 ? totalCompleted : activeAnalysis ? '1' : '0'}
          </div>
          <span className="text-[11px] text-[#A1ADBD] flex items-center gap-1">
            <span className="text-[#45B889] font-medium">{totalCompleted}</span> recorded
          </span>
        </Card>

        <Card className="p-4 space-y-1.5 hover:border-[#8299FF]/40 transition-colors">
          <span className="text-xs font-mono text-[#748197] uppercase tracking-wider">
            Average Skill Match
          </span>
          <div className="text-2xl font-bold font-mono text-[#F1F5F9]">
            {avgMatch}
          </div>
          <span className="text-[11px] text-[#A1ADBD] flex items-center gap-1">
            <TrendingUp size={12} className="text-[#45B889]" />
            Real backend evaluations
          </span>
        </Card>

        <Card className="p-4 space-y-1.5 hover:border-[#8299FF]/40 transition-colors">
          <span className="text-xs font-mono text-[#748197] uppercase tracking-wider">
            Skills to Develop
          </span>
          <div className="text-2xl font-bold font-mono text-[#F1F5F9]">
            {skillsToDevelop}
          </div>
          <span className="text-[11px] text-[#748197]">
            Active bridging roadmap
          </span>
        </Card>

        <Card className="p-4 space-y-1.5 hover:border-[#8299FF]/40 transition-colors">
          <span className="text-xs font-mono text-[#748197] uppercase tracking-wider">
            Battlecards Generated
          </span>
          <div className="text-2xl font-bold font-mono text-[#F1F5F9]">
            {battlecardsCount}
          </div>
          <span className="text-[11px] text-[#A1ADBD]">
            Ready for live interviews
          </span>
        </Card>
      </div>
      <div className="space-y-3">
        <h2 className="text-xs font-mono uppercase tracking-wider text-[#748197]">
          Quick Workflows
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <button
            onClick={() => onNavigate('analyze')}
            className="p-4 rounded-xl bg-[#151D2B] border border-[#273246] hover:border-[#8299FF]/50 hover:bg-[#1B2637] transition-all text-left group cursor-pointer"
          >
            <div className="w-10 h-10 rounded-xl bg-[#101622] border border-[#273246] flex items-center justify-center text-[#8299FF] mb-3 group-hover:scale-105 transition-transform">
              <EtherealNavIcon name="analyze" size={20} isActive />
            </div>
            <h3 className="text-sm font-semibold text-[#F1F5F9] group-hover:text-[#8299FF] transition-colors">
              Analyze a Resume
            </h3>
            <p className="text-xs text-[#A1ADBD] mt-1 leading-relaxed">
              Upload CV and compare against target role specifications.
            </p>
          </button>

          <button
            onClick={() => onNavigate('intelligence')}
            className="p-4 rounded-xl bg-[#151D2B] border border-[#273246] hover:border-[#78B9C7]/50 hover:bg-[#1B2637] transition-all text-left group cursor-pointer"
          >
            <div className="w-10 h-10 rounded-xl bg-[#101622] border border-[#273246] flex items-center justify-center text-[#78B9C7] mb-3 group-hover:scale-105 transition-transform">
              <EtherealNavIcon name="intelligence" size={20} isActive />
            </div>
            <h3 className="text-sm font-semibold text-[#F1F5F9] group-hover:text-[#78B9C7] transition-colors">
              Review Skill Gaps
            </h3>
            <p className="text-xs text-[#A1ADBD] mt-1 leading-relaxed">
              Inspect strong matches, missing requirements, and action steps.
            </p>
          </button>

          <button
            onClick={() => onNavigate('intelligence')}
            className="p-4 rounded-xl bg-[#151D2B] border border-[#273246] hover:border-[#E6B566]/50 hover:bg-[#1B2637] transition-all text-left group cursor-pointer"
          >
            <div className="w-10 h-10 rounded-xl bg-[#101622] border border-[#273246] flex items-center justify-center text-[#E6B566] mb-3 group-hover:scale-105 transition-transform">
              <Sparkles size={20} className="text-[#E6B566]" />
            </div>
            <h3 className="text-sm font-semibold text-[#F1F5F9] group-hover:text-[#E6B566] transition-colors">
              Prepare for an Interview
            </h3>
            <p className="text-xs text-[#A1ADBD] mt-1 leading-relaxed">
              Drill predicted technical, behavioral, and architecture questions.
            </p>
          </button>

          <button
            onClick={() => onNavigate('battlecard')}
            className="p-4 rounded-xl bg-[#151D2B] border border-[#273246] hover:border-[#45B889]/50 hover:bg-[#1B2637] transition-all text-left group cursor-pointer"
          >
            <div className="w-10 h-10 rounded-xl bg-[#101622] border border-[#273246] flex items-center justify-center text-[#45B889] mb-3 group-hover:scale-105 transition-transform">
              <EtherealNavIcon name="battlecard" size={20} isActive />
            </div>
            <h3 className="text-sm font-semibold text-[#F1F5F9] group-hover:text-[#45B889] transition-colors">
              Open Battlecard Studio
            </h3>
            <p className="text-xs text-[#A1ADBD] mt-1 leading-relaxed">
              Export printable 1-page cheatsheet with STAR stories and talking points.
            </p>
          </button>
        </div>
      </div>
      <Card className="overflow-hidden">
        <div className="p-4 border-b border-[#273246] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Clock size={16} className="text-[#748197]" />
            <h2 className="text-sm font-semibold text-[#F1F5F9]">
              Recent Analyses
            </h2>
          </div>
          <span className="text-xs text-[#748197] font-mono">
            {isDemoMode ? 'Device-Local Fictional History' : 'Live Session Record'}
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#101622] text-[#748197] font-mono uppercase tracking-wider border-b border-[#273246]">
              <tr>
                <th className="py-3 px-4 font-medium">Target Role</th>
                <th className="py-3 px-4 font-medium">Company</th>
                <th className="py-3 px-4 font-medium">Date</th>
                <th className="py-3 px-4 font-medium">Status</th>
                <th className="py-3 px-4 font-medium text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#273246] text-[#A1ADBD]">
              {recentItems.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-8 text-center text-[#748197]">
                    <p className="text-sm font-medium text-[#F1F5F9] mb-1">No analyses recorded yet</p>
                    <p className="text-xs mb-3 text-[#A1ADBD]">Upload a resume and job description to see your real-time career intelligence history here.</p>
                    <Button variant="primary" size="sm" onClick={() => onNavigate('analyze')} icon={<ArrowRight size={14} />}>
                      Start First Analysis
                    </Button>
                  </td>
                </tr>
              ) : (
                recentItems.map((item) => (
                  <tr key={item.id} className="hover:bg-[#1B2637]/50 transition-colors">
                    <td className="py-3 px-4 font-medium text-[#F1F5F9]">
                      {item.role}
                    </td>
                    <td className="py-3 px-4">{item.company}</td>
                    <td className="py-3 px-4 font-mono text-[#748197]">{item.date}</td>
                    <td className="py-3 px-4">
                      <Badge variant="success" size="sm">
                        {item.status} ({item.matchRate}%)
                      </Badge>
                    </td>
                    <td className="py-3 px-4 text-right">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => {
                          onOpenAnalysis(item.analysis);
                          onNavigate('intelligence');
                        }}
                        icon={<ChevronRight size={14} />}
                      >
                        View Report
                      </Button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </Card>
      <div className="space-y-4 pt-2">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <HelpCircle size={18} className="text-[#8299FF]" />
              <h2 className="text-base font-semibold text-[#F1F5F9]">
                Platform Knowledge Base & FAQs
              </h2>
            </div>
            <p className="text-xs text-[#748197]">
              Interactive conversational insights on pipeline orchestration, battlecards, and security.
            </p>
          </div>
          <Badge variant="accent" size="sm">
            Spring Animated • Arrow Nav
          </Badge>
        </div>

        <Card className="p-5 md:p-7 bg-[#151D2B]/80 border-[#273246] ethereal-glow-border flex flex-col items-center">
          <Faq
            items={faqItems}
            accent="#8299FF"
            defaultValue="faq-pipeline"
            className="w-full max-w-2xl"
          />
        </Card>
      </div>
    </div>
  );
}