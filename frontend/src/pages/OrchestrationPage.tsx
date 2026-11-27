import React from 'react';
import {
  CheckCircle2,
  Clock,
  AlertCircle,
  ArrowRight,
  RotateCcw,
  RefreshCw,
  Sparkles,
} from 'lucide-react';
import { Card, Button, Badge } from '../components/ui/Common';
import { EtherealAgentIcon } from '../components/ui/EtherealIcons';
import { AnalysisResponse, ViewMode } from '../types/analysis';

interface OrchestrationPageProps {
  currentStage: number; // 1 to 6, or 7 for completed
  status: 'processing' | 'completed' | 'failed';
  roleTitle: string;
  companyName: string;
  isDemoMode: boolean;
  errorMessage?: string;
  onViewResults: () => void;
  onRetry: () => void;
  onReturnToInput: () => void;
}

export function OrchestrationPage({
  currentStage,
  status,
  roleTitle,
  companyName,
  isDemoMode,
  errorMessage,
  onViewResults,
  onRetry,
  onReturnToInput,
}: OrchestrationPageProps) {
  const agents = [
    {
      num: '01',
      name: 'Resume Agent',
      desc: 'Extracting candidate profile, experience, projects, and skills.',
    },
    {
      num: '02',
      name: 'Job Description Agent',
      desc: 'Identifying role requirements, responsibilities, and technical expectations.',
    },
    {
      num: '03',
      name: 'Skill Gap Agent',
      desc: 'Comparing candidate evidence against the requirements of the target role.',
    },
    {
      num: '04',
      name: 'Resume Tailoring Agent',
      desc: 'Developing evidence-based improvements to resume content.',
    },
    {
      num: '05',
      name: 'Interview Preparation Agent',
      desc: 'Preparing technical, behavioral, and project-specific interview questions.',
    },
    {
      num: '06',
      name: 'Battlecard Agent',
      desc: 'Consolidating career intelligence into a concise interview-day reference.',
    },
  ];

  const isCompleted = status === 'completed' || currentStage > 6;
  const isFailed = status === 'failed';

  return (
    <div className="max-w-3xl mx-auto space-y-6 animate-in fade-in duration-200">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 rounded-xl bg-[#151D2B] border border-[#273246] ethereal-glow-border">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <h1 className="text-lg md:text-xl font-bold tracking-tight text-[#F1F5F9]">
              Career Intelligence Pipeline
            </h1>
            <Badge
              variant={isCompleted ? 'success' : isFailed ? 'error' : 'accent'}
              size="sm"
            >
              {isCompleted ? 'Completed' : isFailed ? 'Pipeline Failed' : 'Executing'}
            </Badge>
          </div>
          <p className="text-xs text-[#A1ADBD]">
            Target Role: <span className="font-semibold text-[#F1F5F9]">{roleTitle}</span>
            {companyName && (
              <span> at <span className="text-[#F1F5F9]">{companyName}</span></span>
            )}
          </p>
        </div>

        {isDemoMode && (
          <div className="text-right">
            <span className="text-[11px] font-mono text-[#8299FF] bg-[#8299FF]/10 border border-[#8299FF]/20 px-2.5 py-1 rounded-md">
              Simulated 6-Agent Execution
            </span>
          </div>
        )}
      </div>

      {isFailed && (
        <Card className="p-4 border-[#E77983]/30 bg-[#E77983]/5 text-[#E77983] space-y-2">
          <div className="flex items-center gap-2 text-xs font-semibold">
            <AlertCircle size={16} />
            <span>Analysis Execution Error</span>
          </div>
          <p className="text-xs text-[#A1ADBD] font-mono">
            {errorMessage || 'Unable to complete multi-agent pipeline with current configuration.'}
          </p>
          <div className="pt-2 flex items-center gap-2">
            <Button variant="secondary" size="sm" onClick={onRetry} icon={<RotateCcw size={14} />}>
              Retry Execution
            </Button>
            <Button variant="ghost" size="sm" onClick={onReturnToInput}>
              Return to Intake
            </Button>
          </div>
        </Card>
      )}
      <Card className="p-5 md:p-6 space-y-4">
        <div className="text-xs font-mono uppercase tracking-wider text-[#748197] pb-1 border-b border-[#273246]">
          Execution Stages
        </div>

        <div className="relative pl-6 space-y-5 before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-[2px] before:bg-[#273246]">
          {agents.map((agent, index) => {
            const stageNum = index + 1;
            let agentState: 'waiting' | 'active' | 'completed' | 'failed' = 'waiting';

            if (isFailed && stageNum === currentStage) {
              agentState = 'failed';
            } else if (stageNum < currentStage || isCompleted) {
              agentState = 'completed';
            } else if (stageNum === currentStage) {
              agentState = 'active';
            }

            const stateStyles = {
              waiting: {
                dot: 'bg-[#1B2637] text-[#748197] border-[#273246]',
                card: 'border-[#273246]/60 bg-[#101622]/30 text-[#748197]',
                badge: 'neutral',
                badgeText: 'Queued',
              },
              active: {
                dot: 'bg-[#8299FF] text-[#0B0F17] border-[#8299FF] ring-4 ring-[#8299FF]/20 animate-pulse',
                card: 'border-[#8299FF]/40 bg-[#151D2B] text-[#F1F5F9] shadow-lg',
                badge: 'accent',
                badgeText: 'Synthesizing...',
              },
              completed: {
                dot: 'bg-[#45B889] text-[#0B0F17] border-[#45B889]',
                card: 'border-[#273246] bg-[#151D2B] text-[#F1F5F9]',
                badge: 'success',
                badgeText: 'Completed',
              },
              failed: {
                dot: 'bg-[#E77983] text-[#0B0F17] border-[#E77983]',
                card: 'border-[#E77983]/30 bg-[#151D2B] text-[#E77983]',
                badge: 'error',
                badgeText: 'Failed',
              },
            };

            const curStyle = stateStyles[agentState];

            return (
              <div key={agent.num} className="relative group">
                <span
                  className={`absolute -left-[30px] top-3 w-5 h-5 rounded-full border flex items-center justify-center text-[10px] font-bold font-mono transition-all ${curStyle.dot}`}
                >
                  {agentState === 'completed' ? (
                    <CheckCircle2 size={12} strokeWidth={3} />
                  ) : agentState === 'active' ? (
                    <span className="w-1.5 h-1.5 rounded-full bg-[#0B0F17]" />
                  ) : (
                    agent.num
                  )}
                </span>
                <div
                  className={`p-4 rounded-xl border transition-all ${curStyle.card}`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-3.5">
                      <div className="p-2 rounded-xl bg-[#101622] border border-[#273246] shrink-0 mt-0.5">
                        <EtherealAgentIcon
                          agentNum={agent.num}
                          size={24}
                          active={agentState === 'active'}
                        />
                      </div>
                      <div className="space-y-0.5">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-mono text-[#748197]">
                            Agent {agent.num}
                          </span>
                          <span className="text-xs font-semibold text-[#F1F5F9]">
                            {agent.name}
                          </span>
                        </div>
                        <p className="text-xs text-[#A1ADBD] leading-relaxed">
                          {agent.desc}
                        </p>
                      </div>
                    </div>

                    <div className="shrink-0 flex items-center gap-2">
                      <Badge variant={curStyle.badge as any} size="sm">
                        {curStyle.badgeText}
                      </Badge>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        {isCompleted && (
          <div className="pt-4 border-t border-[#273246] flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs text-[#45B889]">
              <CheckCircle2 size={16} />
              <span className="font-medium">All 6 agents finished. Intelligence dossier synthesized.</span>
            </div>
            <Button
              variant="primary"
              size="md"
              onClick={onViewResults}
              icon={<ArrowRight size={16} />}
            >
              View Career Intelligence
            </Button>
          </div>
        )}
      </Card>
    </div>
  );
}