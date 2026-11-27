import React, { useState } from 'react';
import {
  Compass,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  Copy,
  Check,
  Download,
  FileDown,
  Printer,
  ChevronDown,
  ChevronRight,
  FileText,
  Briefcase,
  Layers,
  Sparkles,
  Info,
  ShieldCheck,
  RotateCcw,
  TrendingUp,
  Award,
  DollarSign,
  Rocket,
  Timer,
  Play,
  Terminal,
} from 'lucide-react';
import { Card, Button, Badge } from '../components/ui/Common';
import {
  AnalysisResponse,
  InterviewBattlecard,
  Question,
  TailoringSuggestion,
} from '../types/analysis';
import { calculateSkillMatchRate } from '../lib/validation';
import {
  generateBattlecardMarkdown,
  generateBattlecardPlainText,
  downloadFile,
} from '../lib/export';
import { exportBattlecardToPdf } from '../lib/pdf-export';
import { generateCareerTrajectory, TrajectoryProject, TrajectoryCertification } from '../lib/trajectory';
import { PressureTestModal } from '../components/battlecard/PressureTestModal';

interface CareerIntelligencePageProps {
  analysis: AnalysisResponse;
  onNotify: (type: 'success' | 'warning' | 'error' | 'info', message: string) => void;
  onOpenBattlecardStudio?: () => void;
}

export function CareerIntelligencePage({
  analysis,
  onNotify,
  onOpenBattlecardStudio,
}: CareerIntelligencePageProps) {
  const [activeTab, setActiveTab] = useState<number>(0);
  const [checkedPlanItems, setCheckedPlanItems] = useState<Record<number, boolean>>({});
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const [questionCategory, setQuestionCategory] = useState<'technical' | 'behavioral' | 'project'>('technical');
  const [expandedQuestions, setExpandedQuestions] = useState<Record<string, boolean>>({
    'tech-0': true,
    'behav-0': true,
    'proj-0': true,
  });
  const [checkedPrepPoints, setCheckedPrepPoints] = useState<Record<string, boolean>>({});
  const [pressureTestQuestion, setPressureTestQuestion] = useState<{
    question: Question;
    index: number;
    total: number;
  } | null>(null);
  const [userNotes, setUserNotes] = useState<Record<number, string>>({});
  const [checkedReviewItems, setCheckedReviewItems] = useState<Record<number, boolean>>({});
  const [isDownloadingPdf, setIsDownloadingPdf] = useState(false);
  const [copiedJsonType, setCopiedJsonType] = useState<string | null>(null);
  const [copiedBulletId, setCopiedBulletId] = useState<string | null>(null);

  const {
    id,
    created_at,
    status,
    candidate_profile,
    job_requirements,
    skill_gap_result,
    tailoring_suggestions,
    interview_preparation,
    battlecard,
  } = analysis;

  const roleTitle = battlecard?.role || 'Senior Software Engineer';
  const companyName = job_requirements?.responsibilities?.[0]?.includes('Stripe')
    ? 'Stripe'
    : 'Target Organization';
  const strongCount = skill_gap_result?.strong_matches.length || 0;
  const partialCount = skill_gap_result?.partial_matches.length || 0;
  const missingCount = skill_gap_result?.missing_skills.length || 0;
  const matchRate = calculateSkillMatchRate(strongCount, partialCount, missingCount);
  const trajectory = generateCareerTrajectory(analysis);
  const togglePlanItem = (idx: number) => {
    setCheckedPlanItems((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  const handleCopyText = async (text: string, label: string) => {
    try {
      await navigator.clipboard.writeText(text);
      onNotify('success', `${label} copied to clipboard`);
    } catch {
      onNotify('error', 'Failed to copy to clipboard.');
    }
  };

  const handleCopyAllSuggestions = async () => {
    if (!tailoring_suggestions?.suggestions) return;
    const all = tailoring_suggestions.suggestions
      .map(
        (s, i) =>
          `[${i + 1}] Section: ${s.section}\nOriginal: ${s.original || 'N/A'}\nSuggested: ${
            s.suggested
          }\nReason: ${s.reason}\n`
      )
      .join('\n---\n\n');
    await handleCopyText(all, 'All tailoring suggestions');
  };

  const handleExportBattlecardMarkdown = () => {
    if (!battlecard) return;
    const md = generateBattlecardMarkdown(battlecard, roleTitle, companyName, userNotes);
    downloadFile(md, `battlecard-${roleTitle.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.md`, 'text/markdown');
    onNotify('success', 'Battlecard downloaded as Markdown (.md)');
  };

  const handleDownloadBattlecardPdf = async () => {
    if (!battlecard) return;
    setIsDownloadingPdf(true);
    onNotify('info', 'Rendering PDF document...');

    try {
      await exportBattlecardToPdf(
        'battlecard-tab4-target',
        battlecard,
        roleTitle,
        companyName
      );
      onNotify('success', 'PDF battlecard downloaded.');
    } catch (err) {
      onNotify('error', 'Failed to export PDF directly. Opening print view.');
      window.print();
    } finally {
      setIsDownloadingPdf(false);
    }
  };

  const handlePrintBattlecard = () => {
    window.print();
  };

  const handleDownloadJson = (data: any, filename: string) => {
    const jsonStr = JSON.stringify(data, null, 2);
    downloadFile(jsonStr, filename, 'application/json');
    onNotify('success', `${filename} downloaded successfully`);
  };

  const tabs = [
    { id: 0, label: 'Skill Gap & Fit Matrix' },
    { id: 1, label: 'Resume Tailoring Studio' },
    { id: 2, label: 'Interview Preparation' },
    { id: 3, label: 'Interview Day Battlecard' },
    { id: 4, label: 'Parsed Profile & Specs' },
    { id: 5, label: 'Career Trajectory & Growth' },
  ];

  return (
    <div className="space-y-6 max-w-6xl mx-auto animate-in fade-in duration-200">
      <Card className="p-5 md:p-6 bg-gradient-to-r from-[#151D2B] via-[#151D2B] to-[#101622] border-[#273246] ethereal-glow-border print-hidden">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-mono text-[#748197] uppercase">
                Analysis ID: {id}
              </span>
              <Badge variant="success" size="sm">
                Status: {status}
              </Badge>
              {created_at && (
                <span className="text-xs font-mono text-[#748197]">
                  {new Date(created_at).toLocaleDateString()}
                </span>
              )}
            </div>
            <h1 className="text-xl md:text-2xl font-bold tracking-tight text-[#F1F5F9]">
              {roleTitle}
            </h1>
            <p className="text-xs md:text-sm text-[#A1ADBD]">
              Comprehensive technical alignment dossier & interview execution strategy.
            </p>
          </div>
          <div className="flex items-center gap-4 bg-[#101622] px-4 py-3 rounded-xl border border-[#273246]">
            <div>
              <div className="text-[11px] font-mono uppercase tracking-wider text-[#748197]">
                Calculated Fit
              </div>
              <div className="text-2xl font-bold font-mono text-[#F1F5F9] flex items-baseline gap-1">
                <span>{matchRate}%</span>
                <span className="text-xs font-normal text-[#A1ADBD]">match</span>
              </div>
            </div>
            <div className="w-[1px] h-9 bg-[#273246]" />
            <div className="text-[11px] font-mono space-y-0.5">
              <div className="text-[#45B889]">{strongCount} strong</div>
              <div className="text-[#E6B566]">{partialCount} partial</div>
              <div className="text-[#E77983]">{missingCount} missing</div>
            </div>
          </div>
        </div>
      </Card>
      <div className="flex items-center border-b border-[#273246] gap-1 overflow-x-auto pb-px print-hidden">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2.5 text-xs font-medium whitespace-nowrap rounded-t-lg transition-all border-b-2 cursor-pointer ${
                isActive
                  ? 'border-[#8299FF] text-[#F1F5F9] bg-[#151D2B]'
                  : 'border-transparent text-[#748197] hover:text-[#A1ADBD] hover:bg-[#151D2B]/40'
              }`}
            >
              {tab.label}
              {tab.id === 5 && (
                <span className="ml-1.5 px-1.5 py-0.2 rounded text-[10px] bg-[#8299FF]/20 text-[#8299FF] font-mono">
                  New
                </span>
              )}
            </button>
          );
        })}
      </div>
      {activeTab === 0 && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <Card className="p-5 space-y-4 border-[#45B889]/30 bg-[#151D2B]">
              <div className="flex items-center justify-between pb-2 border-b border-[#273246]">
                <div className="flex items-center gap-2">
                  <CheckCircle2 size={16} className="text-[#45B889]" />
                  <h3 className="text-sm font-semibold text-[#F1F5F9]">Strong Matches</h3>
                </div>
                <Badge variant="success" size="sm">
                  {strongCount} verified
                </Badge>
              </div>

              <div className="space-y-3">
                {skill_gap_result?.strong_matches.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-lg bg-[#101622] border border-[#273246] space-y-1.5"
                  >
                    <div className="text-xs font-semibold text-[#45B889]">
                      {item.skill}
                    </div>
                    <p className="text-xs text-[#A1ADBD] leading-relaxed">
                      {item.evidence}
                    </p>
                  </div>
                ))}
              </div>
            </Card>

            <Card className="p-5 space-y-4 border-[#E6B566]/30 bg-[#151D2B]">
              <div className="flex items-center justify-between pb-2 border-b border-[#273246]">
                <div className="flex items-center gap-2">
                  <AlertTriangle size={16} className="text-[#E6B566]" />
                  <h3 className="text-sm font-semibold text-[#F1F5F9]">Partial Matches</h3>
                </div>
                <Badge variant="warning" size="sm">
                  {partialCount} bridging
                </Badge>
              </div>

              <div className="space-y-3">
                {skill_gap_result?.partial_matches.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-lg bg-[#101622] border border-[#273246] space-y-1.5"
                  >
                    <div className="text-xs font-semibold text-[#E6B566]">
                      {item.skill}
                    </div>
                    <p className="text-xs text-[#A1ADBD] leading-relaxed">
                      {item.evidence}
                    </p>
                  </div>
                ))}
              </div>
            </Card>

            <Card className="p-5 space-y-4 border-[#E77983]/30 bg-[#151D2B]">
              <div className="flex items-center justify-between pb-2 border-b border-[#273246]">
                <div className="flex items-center gap-2">
                  <XCircle size={16} className="text-[#E77983]" />
                  <h3 className="text-sm font-semibold text-[#F1F5F9]">Missing / Unverified</h3>
                </div>
                <Badge variant="error" size="sm">
                  {missingCount} gaps
                </Badge>
              </div>

              <div className="space-y-3">
                {skill_gap_result?.missing_skills.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-lg bg-[#101622] border border-[#273246] space-y-1.5"
                  >
                    <div className="text-xs font-semibold text-[#E77983]">
                      {item.skill}
                    </div>
                    <p className="text-xs text-[#A1ADBD] leading-relaxed">
                      {item.importance}
                    </p>
                  </div>
                ))}
              </div>
              <p className="text-[11px] text-[#748197] leading-tight">
                *Note: Missing evidence in the resume does not mean you lack the skill; it indicates an absence of written proof for this job requirement.
              </p>
            </Card>
          </div>

          <Card className="p-5 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 border-b border-[#273246]">
              <div>
                <h3 className="text-sm font-semibold text-[#F1F5F9]">
                  Strategic Action Plan
                </h3>
                <p className="text-xs text-[#748197]">
                  Concrete steps to bridge gaps and position yourself ahead of interviews.
                </p>
              </div>
              <div className="text-xs font-mono text-[#8299FF]">
                Completed:{' '}
                {
                  Object.values(checkedPlanItems).filter(Boolean).length
                }{' '}
                /{' '}
                {skill_gap_result?.recommendations.length || 0}
              </div>
            </div>

            <div className="space-y-2">
              {skill_gap_result?.recommendations.map((rec, idx) => {
                const isChecked = !!checkedPlanItems[idx];
                return (
                  <label
                    key={idx}
                    className={`flex items-start gap-3 p-3 rounded-lg border transition-all cursor-pointer ${
                      isChecked
                        ? 'bg-[#101622]/40 border-[#273246] text-[#748197] line-through'
                        : 'bg-[#101622] border-[#273246] text-[#F1F5F9] hover:border-[#8299FF]/40'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={isChecked}
                      onChange={() => togglePlanItem(idx)}
                      className="mt-0.5 rounded border-[#273246] text-[#8299FF] focus:ring-0 cursor-pointer"
                    />
                    <span className="text-xs leading-relaxed select-none">{rec}</span>
                  </label>
                );
              })}
            </div>
          </Card>
        </div>
      )}
      {activeTab === 1 && (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-xl bg-[#151D2B] border border-[#273246]">
            <div className="flex items-center gap-2.5">
              <ShieldCheck size={18} className="text-[#8299FF]" />
              <div className="text-xs text-[#A1ADBD]">
                <span className="font-semibold text-[#F1F5F9]">Evidence Integrity:</span> Candidates must verify all metrics and claims before incorporating them into actual applications.
              </div>
            </div>
            <Button
              variant="secondary"
              size="sm"
              onClick={handleCopyAllSuggestions}
              icon={<Copy size={14} />}
            >
              Copy All Suggestions
            </Button>
          </div>

          <div className="space-y-4">
            {tailoring_suggestions?.suggestions.map((item: TailoringSuggestion, idx: number) => {
              const isCopied = copiedIndex === idx;

              return (
                <Card key={idx} className="p-5 space-y-4">
                  <div className="flex items-center justify-between pb-2 border-b border-[#273246]">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-mono px-2 py-0.5 rounded bg-[#101622] text-[#8299FF] border border-[#273246]">
                        {item.section}
                      </span>
                    </div>

                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={async () => {
                        await handleCopyText(item.suggested, `Suggestion for ${item.section}`);
                        setCopiedIndex(idx);
                        setTimeout(() => setCopiedIndex(null), 2000);
                      }}
                      icon={isCopied ? <Check size={14} className="text-[#45B889]" /> : <Copy size={14} />}
                    >
                      {isCopied ? 'Copied' : 'Copy Replacement'}
                    </Button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1.5 p-3.5 rounded-lg bg-[#101622] border border-[#273246]">
                      <div className="text-[11px] font-mono text-[#748197] uppercase">
                        Current Resume Content
                      </div>
                      <p className="text-xs text-[#A1ADBD] leading-relaxed select-text">
                        {item.original || '—'}
                      </p>
                    </div>

                    <div className="space-y-1.5 p-3.5 rounded-lg bg-[#1B2637] border border-[#8299FF]/30">
                      <div className="text-[11px] font-mono text-[#8299FF] uppercase flex items-center justify-between">
                        <span>High-Impact Revision</span>
                        <span className="text-[10px] text-[#45B889]">Metrics & Alignment</span>
                      </div>
                      <p className="text-xs text-[#F1F5F9] leading-relaxed font-medium select-text">
                        {item.suggested}
                      </p>
                    </div>
                  </div>

                  <div className="text-xs text-[#748197] flex items-start gap-1.5 pt-1">
                    <Info size={14} className="shrink-0 mt-0.5 text-[#8299FF]" />
                    <span><strong className="text-[#A1ADBD]">Rationale:</strong> {item.reason}</span>
                  </div>
                </Card>
              );
            })}
          </div>

          {tailoring_suggestions?.general_advice && (
            <Card className="p-5 space-y-3 bg-[#151D2B]">
              <h3 className="text-xs font-mono uppercase tracking-wider text-[#748197]">
                Strategic Application Guidelines
              </h3>
              <ul className="space-y-2">
                {tailoring_suggestions.general_advice.map((adv, idx) => (
                  <li key={idx} className="text-xs text-[#A1ADBD] flex items-start gap-2">
                    <span className="text-[#8299FF]">•</span>
                    <span>{adv}</span>
                  </li>
                ))}
              </ul>
            </Card>
          )}
        </div>
      )}
      {activeTab === 2 && (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2 p-1 bg-[#101622] rounded-lg border border-[#273246] max-w-md">
              <button
                onClick={() => setQuestionCategory('technical')}
                className={`flex-1 py-1.5 text-xs font-medium rounded-md transition-all cursor-pointer ${
                  questionCategory === 'technical'
                    ? 'bg-[#1B2637] text-[#8299FF] shadow-xs'
                    : 'text-[#748197] hover:text-[#F1F5F9]'
                }`}
              >
                Technical ({interview_preparation?.technical_questions.length || 0})
              </button>
              <button
                onClick={() => setQuestionCategory('behavioral')}
                className={`flex-1 py-1.5 text-xs font-medium rounded-md transition-all cursor-pointer ${
                  questionCategory === 'behavioral'
                    ? 'bg-[#1B2637] text-[#8299FF] shadow-xs'
                    : 'text-[#748197] hover:text-[#F1F5F9]'
                }`}
              >
                Behavioral ({interview_preparation?.behavioral_questions.length || 0})
              </button>
              <button
                onClick={() => setQuestionCategory('project')}
                className={`flex-1 py-1.5 text-xs font-medium rounded-md transition-all cursor-pointer ${
                  questionCategory === 'project'
                    ? 'bg-[#1B2637] text-[#8299FF] shadow-xs'
                    : 'text-[#748197] hover:text-[#F1F5F9]'
                }`}
              >
                Project ({interview_preparation?.project_questions.length || 0})
              </button>
            </div>

            <span className="text-xs text-[#748197] font-mono">
              Tip: Click "Pressure Test" to practice questions under real interview timer conditions.
            </span>
          </div>

          <div className="space-y-3">
            {(() => {
              const questionsList =
                questionCategory === 'technical'
                  ? interview_preparation?.technical_questions || []
                  : questionCategory === 'behavioral'
                  ? interview_preparation?.behavioral_questions || []
                  : interview_preparation?.project_questions || [];

              if (questionsList.length === 0) {
                return (
                  <Card className="p-8 text-center text-xs text-[#748197]">
                    No questions generated in this category.
                  </Card>
                );
              }

              return questionsList.map((q: Question, idx: number) => {
                const key = `${questionCategory}-${idx}`;
                const isExpanded = !!expandedQuestions[key];

                return (
                  <Card key={key} className="overflow-hidden">
                    <div className="w-full p-4 flex items-start justify-between gap-3 text-left hover:bg-[#1B2637]/40 transition-colors">
                      <div
                        className="flex items-start gap-3 flex-1 cursor-pointer"
                        onClick={() =>
                          setExpandedQuestions((prev) => ({ ...prev, [key]: !prev[key] }))
                        }
                      >
                        <span className="text-xs font-mono font-semibold px-2 py-0.5 rounded bg-[#101622] text-[#8299FF] border border-[#273246] mt-0.5 shrink-0">
                          Q{idx + 1}
                        </span>
                        <div>
                          <div className="text-xs font-semibold text-[#F1F5F9] leading-relaxed">
                            {q.question}
                          </div>
                          <span className="text-[11px] font-mono text-[#748197]">
                            Category: {questionCategory.toUpperCase()}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() =>
                            setPressureTestQuestion({
                              question: q,
                              index: idx,
                              total: questionsList.length,
                            })
                          }
                          icon={<Timer size={13} className="text-[#E77983]" />}
                          title="Launch 120s Pressure Test Practice Simulator"
                        >
                          Pressure Test
                        </Button>

                        <button
                          onClick={() =>
                            setExpandedQuestions((prev) => ({ ...prev, [key]: !prev[key] }))
                          }
                          className="text-[#748197] p-1 rounded hover:bg-[#1B2637] cursor-pointer"
                        >
                          {isExpanded ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
                        </button>
                      </div>
                    </div>

                    {isExpanded && (
                      <div className="p-5 border-t border-[#273246] bg-[#101622]/40 space-y-4 animate-in fade-in duration-150">
                        <div className="p-3 rounded-lg bg-[#151D2B] border border-[#273246] space-y-1">
                          <span className="text-[11px] font-mono text-[#8299FF] uppercase tracking-wider">
                            Why the Interviewer Asks This:
                          </span>
                          <p className="text-xs text-[#A1ADBD] leading-relaxed">
                            {q.rationale}
                          </p>
                        </div>

                        <div className="space-y-2">
                          <span className="text-[11px] font-mono text-[#748197] uppercase tracking-wider">
                            Expected Technical & Delivery Key Points:
                          </span>
                          <div className="space-y-1.5">
                            {q.expected_key_points.map((pt, pIdx) => {
                              const pKey = `${key}-pt-${pIdx}`;
                              const isChecked = !!checkedPrepPoints[pKey];

                              return (
                                <label
                                  key={pIdx}
                                  className={`flex items-start gap-2.5 p-2 rounded-lg border text-xs cursor-pointer transition-colors ${
                                    isChecked
                                      ? 'bg-[#151D2B]/50 border-[#273246] text-[#748197] line-through'
                                      : 'bg-[#151D2B] border-[#273246] text-[#F1F5F9] hover:border-[#8299FF]/40'
                                  }`}
                                >
                                  <input
                                    type="checkbox"
                                    checked={isChecked}
                                    onChange={() =>
                                      setCheckedPrepPoints((prev) => ({
                                        ...prev,
                                        [pKey]: !prev[pKey],
                                      }))
                                    }
                                    className="mt-0.5 rounded border-[#273246] text-[#8299FF] focus:ring-0 cursor-pointer"
                                  />
                                  <span className="select-none leading-relaxed">{pt}</span>
                                </label>
                              );
                            })}
                          </div>
                        </div>

                        {questionCategory === 'behavioral' ? (
                          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2">
                            <div className="p-2 rounded bg-[#151D2B] border border-[#273246] text-center">
                              <span className="text-[10px] font-mono text-[#8299FF] block">Situation</span>
                              <span className="text-[11px] text-[#A1ADBD]">Quantify scale & impact</span>
                            </div>
                            <div className="p-2 rounded bg-[#151D2B] border border-[#273246] text-center">
                              <span className="text-[10px] font-mono text-[#8299FF] block">Task</span>
                              <span className="text-[11px] text-[#A1ADBD]">Your exact responsibility</span>
                            </div>
                            <div className="p-2 rounded bg-[#151D2B] border border-[#273246] text-center">
                              <span className="text-[10px] font-mono text-[#8299FF] block">Action</span>
                              <span className="text-[11px] text-[#A1ADBD]">Key engineering steps</span>
                            </div>
                            <div className="p-2 rounded bg-[#151D2B] border border-[#273246] text-center">
                              <span className="text-[10px] font-mono text-[#8299FF] block">Result</span>
                              <span className="text-[11px] text-[#A1ADBD]">Measurable metrics (85% P99)</span>
                            </div>
                          </div>
                        ) : (
                          <div className="text-[11px] text-[#748197] italic">
                            Framework: State trade-offs upfront, define production constraints, discuss failure modes before solutioning.
                          </div>
                        )}
                      </div>
                    )}
                  </Card>
                );
              });
            })()}
          </div>
        </div>
      )}
      {activeTab === 3 && (
        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-xl bg-[#151D2B] border border-[#273246] print-hidden">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#45B889] animate-pulse" />
              <span className="text-xs font-semibold text-[#F1F5F9]">
                Print & PDF-Ready 1-Page Interview Reference
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <Button
                variant="primary"
                size="sm"
                disabled={isDownloadingPdf}
                onClick={handleDownloadBattlecardPdf}
                icon={<FileDown size={14} className={isDownloadingPdf ? 'animate-bounce' : ''} />}
              >
                {isDownloadingPdf ? 'Exporting PDF...' : 'Download PDF'}
              </Button>
              <Button
                variant="secondary"
                size="sm"
                onClick={handlePrintBattlecard}
                icon={<Printer size={14} />}
              >
                Print
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={handleExportBattlecardMarkdown}
                icon={<Download size={14} />}
              >
                Export Markdown (.md)
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  if (battlecard) {
                    const txt = generateBattlecardPlainText(battlecard, roleTitle, companyName);
                    handleCopyText(txt, 'Clean Battlecard text');
                  }
                }}
                icon={<Copy size={14} />}
              >
                Copy Text
              </Button>
            </div>
          </div>

          <div
            id="battlecard-tab4-target"
            className="battlecard-sheet p-6 md:p-8 rounded-xl bg-[#151D2B] border border-[#273246] space-y-6 shadow-xl"
          >
            <div className="battlecard-section border-b border-[#273246] pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#8299FF]">
                  NEXTROLE INTERVIEW DAY BATTLECARD
                </span>
                <h2 className="text-lg md:text-xl font-bold text-[#F1F5F9]">
                  {roleTitle}
                </h2>
                <span className="text-xs text-[#A1ADBD]">
                  Target Organization: {companyName} • Strategy Sheet
                </span>
              </div>
              <div className="text-right">
                <span className="text-xs font-mono text-[#748197] block">
                  Date: {new Date().toISOString().split('T')[0]}
                </span>
                <span className="text-xs font-mono text-[#45B889]">
                  Prepared & Verified
                </span>
              </div>
            </div>

            <div className="battlecard-section space-y-2">
              <h3 className="text-xs font-mono uppercase tracking-wider text-[#748197]">
                1. Top Technical Competencies to Emphasize
              </h3>
              <div className="flex flex-wrap gap-2">
                {battlecard?.top_skills.map((skill, idx) => (
                  <span
                    key={idx}
                    className="text-xs font-mono font-medium px-3 py-1 rounded-md bg-[#101622] text-[#F1F5F9] border border-[#273246]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="battlecard-section space-y-2">
              <h3 className="text-xs font-mono uppercase tracking-wider text-[#748197]">
                2. Anchor Projects to Feature
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {battlecard?.projects_to_highlight.map((proj, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-lg bg-[#101622] border border-[#273246] space-y-1"
                  >
                    <div className="text-[11px] font-mono text-[#8299FF]">
                      Anchor 0{idx + 1}
                    </div>
                    <div className="text-xs font-medium text-[#F1F5F9] leading-relaxed">
                      {proj}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="battlecard-section space-y-2">
              <h3 className="text-xs font-mono uppercase tracking-wider text-[#748197]">
                3. High-Probability Questions & Scratchpad
              </h3>
              <div className="space-y-3">
                {battlecard?.likely_questions.map((q, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 rounded-lg bg-[#101622] border border-[#273246] space-y-2"
                  >
                    <div className="text-xs font-medium text-[#F1F5F9] flex items-start gap-2">
                      <span className="text-[#8299FF] font-mono">Q{idx + 1}:</span>
                      <span>{q}</span>
                    </div>

                    <div className="pt-1 print-hidden">
                      <input
                        type="text"
                        placeholder="Personal quick notes or metric anchors for this question..."
                        value={userNotes[idx] || ''}
                        onChange={(e) =>
                          setUserNotes((prev) => ({ ...prev, [idx]: e.target.value }))
                        }
                        className="w-full text-xs font-mono bg-[#151D2B] border border-[#273246] focus:border-[#8299FF] text-[#F1F5F9] px-2.5 py-1.5 rounded"
                      />
                    </div>
                    {userNotes[idx] && (
                      <div className="text-[11px] text-[#A1ADBD] font-mono italic hidden print:block">
                        Notes: {userNotes[idx]}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="battlecard-section space-y-2">
              <h3 className="text-xs font-mono uppercase tracking-wider text-[#748197]">
                4. STAR Story Matrix
              </h3>
              <div className="space-y-3">
                {battlecard?.key_stories.map((story, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 rounded-lg bg-[#101622] border border-[#273246] space-y-2"
                  >
                    <div className="text-xs font-semibold text-[#F1F5F9] flex items-center justify-between">
                      <span>Story {idx + 1}: {story.title}</span>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-2 text-xs">
                      <div className="p-2 rounded bg-[#151D2B] border border-[#273246]/60">
                        <span className="text-[10px] font-mono text-[#E77983] block uppercase">Problem (S & T)</span>
                        <p className="text-[#A1ADBD] text-[11px] leading-relaxed mt-0.5">{story.problem}</p>
                      </div>
                      <div className="p-2 rounded bg-[#151D2B] border border-[#273246]/60">
                        <span className="text-[10px] font-mono text-[#8299FF] block uppercase">Action Taken</span>
                        <p className="text-[#A1ADBD] text-[11px] leading-relaxed mt-0.5">{story.action}</p>
                      </div>
                      <div className="p-2 rounded bg-[#151D2B] border border-[#273246]/60">
                        <span className="text-[10px] font-mono text-[#45B889] block uppercase">Measured Result</span>
                        <p className="text-[#F1F5F9] text-[11px] font-medium leading-relaxed mt-0.5">{story.result}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="battlecard-section space-y-2">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-mono uppercase tracking-wider text-[#748197]">
                  5. Final 15-Minute Pre-Interview Protocol
                </h3>
                <span className="text-xs font-mono text-[#8299FF]">
                  {Object.values(checkedReviewItems).filter(Boolean).length} / {battlecard?.last_minute_review.length || 0} Ready
                </span>
              </div>
              <div className="space-y-1.5">
                {battlecard?.last_minute_review.map((item, idx) => {
                  const isChecked = !!checkedReviewItems[idx];
                  return (
                    <label
                      key={idx}
                      className={`flex items-start gap-2.5 p-2 rounded-lg border text-xs cursor-pointer transition-colors ${
                        isChecked
                          ? 'bg-[#101622]/40 border-[#273246] text-[#748197] line-through'
                          : 'bg-[#101622] border-[#273246] text-[#F1F5F9]'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={isChecked}
                        onChange={() =>
                          setCheckedReviewItems((prev) => ({ ...prev, [idx]: !prev[idx] }))
                        }
                        className="mt-0.5 rounded border-[#273246] text-[#8299FF] focus:ring-0 cursor-pointer"
                      />
                      <span className="select-none leading-relaxed">{item}</span>
                    </label>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}
      {activeTab === 4 && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="p-5 space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-[#273246]">
                <div>
                  <h3 className="text-xs font-semibold text-[#F1F5F9]">
                    Parsed Candidate Profile
                  </h3>
                  <span className="text-[11px] font-mono text-[#748197]">
                    candidate_profile schema
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                      handleCopyText(
                        JSON.stringify(candidate_profile, null, 2),
                        'Candidate Profile JSON'
                      );
                      setCopiedJsonType('candidate');
                      setTimeout(() => setCopiedJsonType(null), 2000);
                    }}
                    icon={
                      copiedJsonType === 'candidate' ? (
                        <Check size={14} className="text-[#45B889]" />
                      ) : (
                        <Copy size={14} />
                      )
                    }
                  >
                    Copy
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() =>
                      handleDownloadJson(candidate_profile, 'candidate_profile.json')
                    }
                    icon={<Download size={14} />}
                  >
                    JSON
                  </Button>
                </div>
              </div>

              <pre className="p-3.5 rounded-lg bg-[#0B0F17] border border-[#273246] text-[11px] font-mono text-[#8299FF] max-h-96 overflow-y-auto leading-relaxed select-text">
                {JSON.stringify(candidate_profile, null, 2)}
              </pre>
            </Card>

            <Card className="p-5 space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-[#273246]">
                <div>
                  <h3 className="text-xs font-semibold text-[#F1F5F9]">
                    Extracted Job Requirements
                  </h3>
                  <span className="text-[11px] font-mono text-[#748197]">
                    job_requirements schema
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                      handleCopyText(
                        JSON.stringify(job_requirements, null, 2),
                        'Job Requirements JSON'
                      );
                      setCopiedJsonType('job');
                      setTimeout(() => setCopiedJsonType(null), 2000);
                    }}
                    icon={
                      copiedJsonType === 'job' ? (
                        <Check size={14} className="text-[#45B889]" />
                      ) : (
                        <Copy size={14} />
                      )
                    }
                  >
                    Copy
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() =>
                      handleDownloadJson(job_requirements, 'job_requirements.json')
                    }
                    icon={<Download size={14} />}
                  >
                    JSON
                  </Button>
                </div>
              </div>

              <pre className="p-3.5 rounded-lg bg-[#0B0F17] border border-[#273246] text-[11px] font-mono text-[#78B9C7] max-h-96 overflow-y-auto leading-relaxed select-text">
                {JSON.stringify(job_requirements, null, 2)}
              </pre>
            </Card>
          </div>
        </div>
      )}
      {activeTab === 5 && (
        <div className="space-y-6 animate-in fade-in duration-200">
          {/* Seniority Horizon Ladder */}
          <Card className="p-6 space-y-5 bg-[#151D2B] border-[#273246] ethereal-glow-border">
            <div className="flex items-center justify-between pb-2 border-b border-[#273246]">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-[#1B2637] flex items-center justify-center text-[#8299FF]">
                  <TrendingUp size={18} />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-[#F1F5F9]">
                    Predictive Seniority Milestone Horizon
                  </h3>
                  <p className="text-xs text-[#748197]">
                    Trajectory progression benchmarked against candidate evidence and market thresholds.
                  </p>
                </div>
              </div>
              <Badge variant="accent" size="sm">
                L5 → L6 Fast-Track
              </Badge>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 rounded-xl bg-[#101622] border border-[#273246] space-y-2">
                <span className="text-[10px] font-mono text-[#748197] uppercase">Current Level</span>
                <div className="text-sm font-bold text-[#F1F5F9]">{trajectory.currentTier.title}</div>
                <div className="text-xs font-mono text-[#A1ADBD]">
                  {trajectory.currentTier.level} • {trajectory.currentTier.experienceYears} Years Production Exp
                </div>
                <p className="text-[11px] text-[#748197] leading-relaxed">
                  Solid ownership of core microservices, P99 optimization, and high-concurrency event ingestion.
                </p>
              </div>
              <div className="p-4 rounded-xl bg-[#1B2637] border border-[#8299FF]/40 space-y-2 shadow-md relative">
                <span className="text-[10px] font-mono text-[#8299FF] uppercase flex items-center justify-between">
                  <span>Target Benchmark</span>
                  <span className="text-[#45B889]">High Match</span>
                </span>
                <div className="text-sm font-bold text-[#F1F5F9]">{trajectory.targetHorizon.title}</div>
                <div className="text-xs font-mono text-[#8299FF]">
                  {trajectory.targetHorizon.level}
                </div>
                <p className="text-[11px] text-[#A1ADBD] leading-relaxed">
                  Immediate readiness for mission-critical distributed systems and ledger settlement workloads.
                </p>
              </div>
              <div className="p-4 rounded-xl bg-[#101622] border border-[#273246] space-y-2">
                <span className="text-[10px] font-mono text-[#78B9C7] uppercase">Next Horizon (18–24 mo)</span>
                <div className="text-sm font-bold text-[#F1F5F9]">{trajectory.nextHorizon.title}</div>
                <div className="text-xs font-mono text-[#78B9C7]">
                  {trajectory.nextHorizon.level}
                </div>
                <ul className="text-[11px] text-[#748197] space-y-1">
                  {trajectory.nextHorizon.focusAreas.slice(0, 2).map((fa, i) => (
                    <li key={i} className="flex items-start gap-1.5">
                      <span className="text-[#78B9C7]">•</span>
                      <span>{fa}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Card>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-semibold text-[#F1F5F9] flex items-center gap-2">
                  <Rocket size={16} className="text-[#8299FF]" />
                  <span>Curated Side Projects to Bridge Identified Gaps</span>
                </h3>
                <p className="text-xs text-[#748197]">
                  Custom engineering projects specifically tailored to produce concrete resume evidence for missing or partial requirements.
                </p>
              </div>
              <Badge variant="secondary" size="sm">
                3 Actionable Blueprints
              </Badge>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {trajectory.bridgeProjects.map((proj: TrajectoryProject) => {
                const isCopied = copiedBulletId === proj.id;

                return (
                  <Card key={proj.id} className="p-5 flex flex-col justify-between space-y-4 hover:border-[#8299FF]/40 transition-colors">
                    <div className="space-y-3">
                      <div className="space-y-1">
                        <span className="text-[10px] font-mono text-[#E6B566] uppercase block">
                          Bridges Gap: {proj.bridgesSkill}
                        </span>
                        <h4 className="text-sm font-bold text-[#F1F5F9] leading-tight">
                          {proj.title}
                        </h4>
                        <p className="text-xs text-[#A1ADBD] leading-relaxed">
                          {proj.tagline}
                        </p>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {proj.techStack.map((tech, tIdx) => (
                          <span
                            key={tIdx}
                            className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#101622] text-[#78B9C7] border border-[#273246]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                      <div className="p-2.5 rounded-lg bg-[#101622] border border-[#273246] space-y-1.5">
                        <span className="text-[10px] font-mono text-[#748197] uppercase block">
                          Architectural Scope ({proj.estimatedEffort})
                        </span>
                        <ul className="space-y-1 text-[11px] text-[#A1ADBD]">
                          {proj.architecture.map((arch, aIdx) => (
                            <li key={aIdx} className="flex items-start gap-1.5">
                              <span className="text-[#8299FF]">•</span>
                              <span>{arch}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                    <div className="pt-2 border-t border-[#273246] space-y-2">
                      <div className="text-[10px] font-mono text-[#45B889] uppercase flex items-center justify-between">
                        <span>Resume Bullet to Unlock</span>
                        <button
                          onClick={async () => {
                            await handleCopyText(proj.resumeBulletToUnlock, 'Resume bullet');
                            setCopiedBulletId(proj.id);
                            setTimeout(() => setCopiedBulletId(null), 2000);
                          }}
                          className="text-[#748197] hover:text-[#F1F5F9] flex items-center gap-1 cursor-pointer"
                        >
                          {isCopied ? <Check size={12} className="text-[#45B889]" /> : <Copy size={12} />}
                          <span>{isCopied ? 'Copied' : 'Copy'}</span>
                        </button>
                      </div>
                      <p className="text-[11px] font-mono text-[#F1F5F9] bg-[#0B0F17] p-2.5 rounded border border-[#273246] leading-relaxed select-text">
                        "{proj.resumeBulletToUnlock}"
                      </p>
                    </div>
                  </Card>
                );
              })}
            </div>
          </div>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-semibold text-[#F1F5F9] flex items-center gap-2">
                  <Award size={16} className="text-[#E6B566]" />
                  <span>Targeted Industry Certifications Radar</span>
                </h3>
                <p className="text-xs text-[#748197]">
                  High-leverage credentials that provide immediate external validation for senior hiring committees.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {trajectory.certifications.map((cert: TrajectoryCertification) => (
                <Card key={cert.id} className="p-4 space-y-3 bg-[#151D2B]">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="text-[10px] font-mono text-[#8299FF] uppercase">
                        {cert.issuer}
                      </span>
                      <h4 className="text-xs font-bold text-[#F1F5F9] leading-snug">
                        {cert.name}
                      </h4>
                      <span className="text-[10px] font-mono text-[#748197]">
                        Exam: {cert.examCode} • ~{cert.estimatedHours} hrs study
                      </span>
                    </div>
                    <Badge variant={cert.recruiterImpact === 'High Priority' ? 'accent' : 'secondary'} size="sm">
                      {cert.recruiterImpact}
                    </Badge>
                  </div>

                  <div className="p-2.5 rounded bg-[#101622] border border-[#273246] space-y-1 text-xs">
                    <span className="text-[10px] font-mono text-[#E6B566] block">
                      Targeted Gap: {cert.bridgesSkill}
                    </span>
                    <p className="text-[#A1ADBD] text-[11px] leading-relaxed">
                      {cert.whyItMatters}
                    </p>
                  </div>
                </Card>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Compensation Bands */}
            <Card className="p-5 space-y-4">
              <div className="flex items-center gap-2 pb-2 border-b border-[#273246]">
                <DollarSign size={16} className="text-[#45B889]" />
                <h3 className="text-sm font-semibold text-[#F1F5F9]">
                  Market Compensation Benchmark Bands
                </h3>
              </div>

              <div className="space-y-3">
                {trajectory.compensationBands.map((band, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 rounded-lg bg-[#101622] border border-[#273246] space-y-1.5"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-mono font-semibold px-2 py-0.5 rounded bg-[#151D2B] text-[#8299FF] border border-[#273246]">
                        {band.percentile} Band
                      </span>
                      <span className="text-sm font-mono font-bold text-[#45B889]">
                        {band.totalComp} Total
                      </span>
                    </div>
                    <div className="text-xs font-mono text-[#A1ADBD]">
                      Base: <span className="text-[#F1F5F9]">{band.baseSalary}</span> • Annual Equity: <span className="text-[#F1F5F9]">{band.equityAnnual}</span>
                    </div>
                    <p className="text-[11px] text-[#748197] leading-relaxed">
                      {band.framing}
                    </p>
                  </div>
                ))}
              </div>
            </Card>
            <Card className="p-5 space-y-4">
              <div className="flex items-center gap-2 pb-2 border-b border-[#273246]">
                <ShieldCheck size={16} className="text-[#8299FF]" />
                <h3 className="text-sm font-semibold text-[#F1F5F9]">
                  Offer Negotiation Leverage Strategies
                </h3>
              </div>

              <div className="space-y-2.5">
                {trajectory.negotiationTalkingPoints.map((point, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-lg bg-[#101622] border border-[#273246] text-xs text-[#A1ADBD] flex items-start gap-2.5 leading-relaxed"
                  >
                    <span className="text-[#8299FF] font-mono font-semibold">0{idx + 1}.</span>
                    <span>{point}</span>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      )}
      {pressureTestQuestion && (
        <PressureTestModal
          isOpen={true}
          onClose={() => setPressureTestQuestion(null)}
          question={pressureTestQuestion.question}
          questionIndex={pressureTestQuestion.index}
          totalQuestions={pressureTestQuestion.total}
        />
      )}
    </div>
  );
}