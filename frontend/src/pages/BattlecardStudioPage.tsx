import React, { useState } from 'react';
import {
  Printer,
  Download,
  Copy,
  Sparkles,
  ArrowRight,
  RotateCcw,
  FileCheck2,
  FileDown,
  Layers,
  ShieldCheck,
  Check,
  SlidersHorizontal,
} from 'lucide-react';
import { Card, Button, Badge } from '../components/ui/Common';
import { EtherealNavIcon } from '../components/ui/EtherealIcons';
import { AnalysisResponse, InterviewBattlecard, ViewMode } from '../types/analysis';
import {
  generateBattlecardMarkdown,
  generateBattlecardPlainText,
  downloadFile,
} from '../lib/export';
import { exportBattlecardToPdf } from '../lib/pdf-export';

interface BattlecardStudioPageProps {
  activeAnalysis: AnalysisResponse | null;
  onNavigate: (view: ViewMode) => void;
  onLoadDemo: () => void;
  onNotify: (type: 'success' | 'warning' | 'error' | 'info', message: string) => void;
}

export function BattlecardStudioPage({
  activeAnalysis,
  onNavigate,
  onLoadDemo,
  onNotify,
}: BattlecardStudioPageProps) {
  const [userNotes, setUserNotes] = useState<Record<number, string>>({});
  const [checkedReview, setCheckedReview] = useState<Record<number, boolean>>({});
  const [isGeneratingPdf, setIsGeneratingPdf] = useState(false);
  const [interviewPersona, setInterviewPersona] = useState<'architect' | 'builder' | 'leader'>('architect');
  const [copiedClean, setCopiedClean] = useState(false);

  const battlecard = activeAnalysis?.battlecard;
  const roleTitle = battlecard?.role || 'Senior Backend / Distributed Systems Engineer';
  const companyName = 
    (roleTitle.includes(' at ') ? roleTitle.split(' at ')[1] : '') ||
    'Target Organization';

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadPdf = async () => {
    if (!battlecard) return;
    setIsGeneratingPdf(true);
    onNotify('info', 'Compiling high-resolution PDF document...');

    try {
      await exportBattlecardToPdf(
        'battlecard-print-target',
        battlecard,
        roleTitle,
        companyName
      );
      onNotify('success', 'PDF battlecard downloaded successfully.');
    } catch (err: any) {
      console.error(err);
      onNotify('error', 'PDF generation error. Using print dialog as backup.');
      window.print();
    } finally {
      setIsGeneratingPdf(false);
    }
  };

  const handleExportMarkdown = () => {
    if (!battlecard) return;
    const md = generateBattlecardMarkdown(battlecard, roleTitle, companyName, userNotes);
    downloadFile(md, `battlecard-${roleTitle.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.md`, 'text/markdown');
    onNotify('success', 'Battlecard exported as Markdown (.md)');
  };

  const handleCopyCleanText = async () => {
    if (!battlecard) return;
    const txt = generateBattlecardPlainText(battlecard, roleTitle, companyName);
    try {
      await navigator.clipboard.writeText(txt);
      setCopiedClean(true);
      onNotify('success', 'Clean battlecard copied to clipboard');
      setTimeout(() => setCopiedClean(false), 2000);
    } catch {
      onNotify('error', 'Failed to copy to clipboard.');
    }
  };

  if (!battlecard) {
    return (
      <div className="max-w-2xl mx-auto py-16 text-center space-y-5 animate-in fade-in duration-300">
        <div className="w-16 h-16 rounded-2xl bg-[#151D2B] border border-[#273246] flex items-center justify-center text-[#8299FF] mx-auto shadow-xl ethereal-glow-border">
          <EtherealNavIcon name="battlecard" size={32} isActive />
        </div>
        <div className="space-y-1.5">
          <h2 className="text-xl font-bold tracking-tight text-[#F1F5F9]">
            No Active Battlecard Found
          </h2>
          <p className="text-xs md:text-sm text-[#A1ADBD] max-w-md mx-auto">
            Battlecards are generated automatically by synthesizing your resume against a target role in the Career Intelligence pipeline.
          </p>
        </div>
        <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
          <Button
            variant="primary"
            size="md"
            onClick={() => onNavigate('analyze')}
            icon={<ArrowRight size={16} />}
          >
            Run New Analysis
          </Button>
          <Button
            variant="secondary"
            size="md"
            onClick={onLoadDemo}
            icon={<Sparkles size={16} className="text-[#8299FF]" />}
          >
            Load Sample Battlecard
          </Button>
        </div>
      </div>
    );
  }

  const personaGuidance = {
    architect: {
      label: 'Staff Systems Architect',
      desc: 'Emphasizes boundary isolation, trade-offs, fault domains, and non-functional requirements (P99, throughput).',
      badgeColor: 'accent',
    },
    builder: {
      label: 'Pragmatic Builder',
      desc: 'Focuses on rapid execution, clean code, hands-on debugging, and measurable velocity.',
      badgeColor: 'secondary',
    },
    leader: {
      label: 'Engineering Leader',
      desc: 'Highlights cross-functional influence, mentorship, incident command, and business value delivery.',
      badgeColor: 'success',
    },
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto animate-in fade-in duration-200">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 p-5 rounded-xl bg-[#151D2B] border border-[#273246] ethereal-glow-border print-hidden">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2.5">
            <EtherealNavIcon name="battlecard" size={20} isActive />
            <h1 className="text-lg font-bold tracking-tight text-[#F1F5F9]">
              Interview Day Battlecard Studio
            </h1>
            <Badge variant="accent" size="sm">
              Print & PDF Ready
            </Badge>
          </div>
          <p className="text-xs text-[#A1ADBD]">
            Single-sheet high-density reference sheet for rapid pre-interview review.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Button
            variant="primary"
            size="sm"
            disabled={isGeneratingPdf}
            onClick={handleDownloadPdf}
            icon={<FileDown size={15} className={isGeneratingPdf ? 'animate-bounce' : ''} />}
          >
            {isGeneratingPdf ? 'Exporting PDF...' : 'Download PDF'}
          </Button>

          <Button
            variant="secondary"
            size="sm"
            onClick={handlePrint}
            icon={<Printer size={14} />}
          >
            Print
          </Button>

          <Button
            variant="outline"
            size="sm"
            onClick={handleExportMarkdown}
            icon={<Download size={14} />}
          >
            Markdown (.md)
          </Button>

          <Button
            variant="ghost"
            size="sm"
            onClick={handleCopyCleanText}
            icon={copiedClean ? <Check size={14} className="text-[#45B889]" /> : <Copy size={14} />}
          >
            {copiedClean ? 'Copied' : 'Copy Text'}
          </Button>

          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              setCheckedReview({});
              setUserNotes({});
              onNotify('info', 'Checklist and notes reset.');
            }}
            icon={<RotateCcw size={14} />}
          >
            Reset
          </Button>
        </div>
      </div>
      <Card className="p-4 bg-[#101622] border-[#273246] print-hidden flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <SlidersHorizontal size={15} className="text-[#8299FF]" />
          <span className="text-xs font-semibold text-[#F1F5F9]">
            Interview Framing Posture:
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          {(['architect', 'builder', 'leader'] as const).map((mode) => (
            <button
              key={mode}
              onClick={() => setInterviewPersona(mode)}
              className={`text-xs px-3 py-1.5 rounded-lg border font-mono transition-all cursor-pointer ${
                interviewPersona === mode
                  ? 'bg-[#1B2637] text-[#8299FF] border-[#8299FF]/40 shadow-xs'
                  : 'bg-[#151D2B] text-[#748197] border-[#273246] hover:text-[#A1ADBD]'
              }`}
            >
              {personaGuidance[mode].label}
            </button>
          ))}
        </div>
      </Card>
      <div
        id="battlecard-print-target"
        className="battlecard-sheet p-6 md:p-10 rounded-xl bg-[#151D2B] border border-[#273246] space-y-7 shadow-2xl relative overflow-hidden"
      >
        <div className="absolute right-0 top-0 w-64 h-64 opacity-5 pointer-events-none print-hidden">
          <svg viewBox="0 0 100 100" fill="none" stroke="currentColor">
            <circle cx="50" cy="50" r="40" strokeWidth="0.5" strokeDasharray="2 4" />
            <circle cx="50" cy="50" r="25" strokeWidth="0.5" />
            <polygon points="50,10 90,90 10,90" strokeWidth="0.5" />
          </svg>
        </div>
        <div className="battlecard-section border-b border-[#273246] pb-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="text-[10px] font-mono uppercase tracking-widest text-[#8299FF] mb-1 flex items-center gap-2">
              <span>NEXTROLE AI CAREER INTELLIGENCE PLATFORM</span>
              <span className="text-[#748197]">•</span>
              <span className="text-[#78B9C7]">{personaGuidance[interviewPersona].label} Posture</span>
            </div>
            <h2 className="text-xl md:text-2xl font-bold text-[#F1F5F9] tracking-tight">
              {roleTitle}
            </h2>
            <div className="text-xs text-[#A1ADBD] mt-0.5">
              Candidate Reference Dossier • Target: <span className="text-[#F1F5F9] font-medium">{companyName}</span>
            </div>
          </div>
          <div className="text-right">
            <div className="text-xs font-mono text-[#748197]">
              Date: {new Date().toISOString().split('T')[0]}
            </div>
            <div className="text-xs font-mono text-[#45B889] font-medium mt-0.5 flex items-center gap-1.5 justify-end">
              <ShieldCheck size={13} />
              <span>CONFIDENTIAL • VERIFIED EVIDENCE</span>
            </div>
          </div>
        </div>
        <div className="p-3 rounded-lg bg-[#101622] border border-[#273246] text-xs text-[#A1ADBD] flex items-center justify-between">
          <span>
            <strong className="text-[#F1F5F9]">Core Delivery Framing: </strong>
            {personaGuidance[interviewPersona].desc}
          </span>
          <span className="text-[10px] font-mono text-[#8299FF] uppercase tracking-wider shrink-0 ml-3">
            Strategy Active
          </span>
        </div>
        <div className="battlecard-section space-y-2.5">
          <div className="text-xs font-mono uppercase tracking-wider text-[#748197] flex items-center justify-between">
            <span>1. Core Technical Value Proposition (Skills to Emphasize)</span>
            <span className="text-[10px] text-[#45B889] font-mono">High Alignment</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {battlecard.top_skills.map((skill, idx) => (
              <span
                key={idx}
                className="text-xs font-mono font-medium px-3 py-1 rounded-md bg-[#101622] text-[#F1F5F9] border border-[#273246]"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
        <div className="battlecard-section space-y-2.5">
          <div className="text-xs font-mono uppercase tracking-wider text-[#748197]">
            2. Anchor Production Projects to Feature
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {battlecard.projects_to_highlight.map((proj, idx) => (
              <div
                key={idx}
                className="p-3.5 rounded-lg bg-[#101622] border border-[#273246] space-y-1"
              >
                <div className="text-[10px] font-mono text-[#8299FF] flex items-center justify-between">
                  <span>Anchor Project 0{idx + 1}</span>
                  <span className="text-[#45B889]">Production</span>
                </div>
                <div className="text-xs font-medium text-[#F1F5F9] leading-relaxed">
                  {proj}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="battlecard-section space-y-2.5">
          <div className="text-xs font-mono uppercase tracking-wider text-[#748197]">
            3. High-Probability Interview Questions & Talking Points
          </div>
          <div className="space-y-3">
            {battlecard.likely_questions.map((q, idx) => (
              <div
                key={idx}
                className="p-3.5 rounded-lg bg-[#101622] border border-[#273246] space-y-2"
              >
                <div className="text-xs font-medium text-[#F1F5F9] flex items-start gap-2">
                  <span className="text-[#8299FF] font-mono shrink-0">Q{idx + 1}:</span>
                  <span>{q}</span>
                </div>
                <div className="print-hidden">
                  <input
                    type="text"
                    value={userNotes[idx] || ''}
                    onChange={(e) =>
                      setUserNotes((prev) => ({ ...prev, [idx]: e.target.value }))
                    }
                    placeholder="Candidate personal anchor note or metric reminder..."
                    className="w-full text-xs font-mono bg-[#151D2B] border border-[#273246] focus:border-[#8299FF] text-[#F1F5F9] px-2.5 py-1.5 rounded transition-colors"
                  />
                </div>
                {userNotes[idx] && (
                  <div className="text-[11px] font-mono text-[#A1ADBD] italic hidden print:block">
                    Notes: {userNotes[idx]}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
        <div className="battlecard-section space-y-2.5">
          <div className="text-xs font-mono uppercase tracking-wider text-[#748197]">
            4. STAR Story Matrix (Evidence Architecture)
          </div>
          <div className="space-y-3">
            {battlecard.key_stories.map((story, idx) => (
              <div
                key={idx}
                className="p-4 rounded-lg bg-[#101622] border border-[#273246] space-y-2.5"
              >
                <div className="text-xs font-semibold text-[#F1F5F9] flex items-center justify-between">
                  <span>Story {idx + 1}: {story.title}</span>
                  <span className="text-[10px] font-mono text-[#78B9C7]">Verified Metric</span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5 text-xs">
                  <div className="p-2.5 rounded bg-[#151D2B] border border-[#273246]/60">
                    <span className="text-[10px] font-mono text-[#E77983] uppercase block">
                      Problem / Obstacle
                    </span>
                    <p className="text-[#A1ADBD] text-[11px] leading-relaxed mt-1">
                      {story.problem}
                    </p>
                  </div>
                  <div className="p-2.5 rounded bg-[#151D2B] border border-[#273246]/60">
                    <span className="text-[10px] font-mono text-[#8299FF] uppercase block">
                      Engineering Action
                    </span>
                    <p className="text-[#A1ADBD] text-[11px] leading-relaxed mt-1">
                      {story.action}
                    </p>
                  </div>
                  <div className="p-2.5 rounded bg-[#151D2B] border border-[#273246]/60">
                    <span className="text-[10px] font-mono text-[#45B889] uppercase block">
                      Verifiable Result
                    </span>
                    <p className="text-[#F1F5F9] text-[11px] font-medium leading-relaxed mt-1">
                      {story.result}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="battlecard-section space-y-2.5">
          <div className="flex items-center justify-between">
            <div className="text-xs font-mono uppercase tracking-wider text-[#748197]">
              5. Final 15-Minute Pre-Call Readiness Checklist
            </div>
            <span className="text-xs font-mono text-[#8299FF]">
              {Object.values(checkedReview).filter(Boolean).length} / {battlecard.last_minute_review.length} Checked
            </span>
          </div>
          <div className="space-y-1.5">
            {battlecard.last_minute_review.map((item, idx) => {
              const isChecked = !!checkedReview[idx];
              return (
                <label
                  key={idx}
                  className={`flex items-start gap-2.5 p-2 rounded-lg border text-xs cursor-pointer transition-colors ${
                    isChecked
                      ? 'bg-[#101622]/40 border-[#273246] text-[#748197] line-through'
                      : 'bg-[#101622] border-[#273246] text-[#F1F5F9] hover:border-[#8299FF]/40'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={isChecked}
                    onChange={() =>
                      setCheckedReview((prev) => ({ ...prev, [idx]: !prev[idx] }))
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
  );
}