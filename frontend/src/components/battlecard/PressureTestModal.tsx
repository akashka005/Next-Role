import React, { useState, useEffect } from 'react';
import {
  X,
  Play,
  Pause,
  RotateCcw,
  Sparkles,
  Eye,
  EyeOff,
  Clock,
  CheckCircle2,
  Mic,
  Volume2,
} from 'lucide-react';
import { Card, Button, Badge } from '../ui/Common';
import { Question } from '../../types/analysis';

interface PressureTestModalProps {
  isOpen: boolean;
  onClose: () => void;
  question: Question | null;
  questionIndex: number;
  totalQuestions: number;
}

export function PressureTestModal({
  isOpen,
  onClose,
  question,
  questionIndex,
  totalQuestions,
}: PressureTestModalProps) {
  const TOTAL_SECONDS = 120; // 2 minutes standard for structured answer
  const [secondsRemaining, setSecondsRemaining] = useState(TOTAL_SECONDS);
  const [isRunning, setIsRunning] = useState(false);
  const [showHints, setShowHints] = useState(false);
  const [candidateAnswer, setCandidateAnswer] = useState('');
  const [isCompleted, setIsCompleted] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setSecondsRemaining(TOTAL_SECONDS);
      setIsRunning(true);
      setShowHints(false);
      setCandidateAnswer('');
      setIsCompleted(false);
    } else {
      setIsRunning(false);
    }
  }, [isOpen, question]);

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    if (isRunning && secondsRemaining > 0) {
      interval = setInterval(() => {
        setSecondsRemaining((prev) => prev - 1);
      }, 1000);
    } else if (secondsRemaining === 0 && isRunning) {
      setIsRunning(false);
      setIsCompleted(true);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isRunning, secondsRemaining]);

  if (!isOpen || !question) return null;

  const minutes = Math.floor(secondsRemaining / 60);
  const seconds = secondsRemaining % 60;
  const timeFormatted = `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
  const progressPercent = ((TOTAL_SECONDS - secondsRemaining) / TOTAL_SECONDS) * 100;

  const wordCount = candidateAnswer.trim() ? candidateAnswer.trim().split(/\s+/).length : 0;
  const elapsedMinutes = (TOTAL_SECONDS - secondsRemaining) / 60;
  const wpm = elapsedMinutes > 0.1 ? Math.round(wordCount / elapsedMinutes) : 0;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0B0F17]/85 backdrop-blur-md animate-in fade-in duration-150">
      <div className="bg-[#151D2B] border border-[#273246] rounded-2xl w-full max-w-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        <div className="px-5 py-4 border-b border-[#273246] flex items-center justify-between bg-[#101622]">
          <div className="flex items-center gap-2.5">
            <div className="w-2.5 h-2.5 rounded-full bg-[#E77983] animate-pulse" />
            <div>
              <span className="text-[10px] font-mono text-[#8299FF] uppercase tracking-wider">
                Interview Pressure Test Simulator
              </span>
              <h2 className="text-sm font-semibold text-[#F1F5F9]">
                Question {questionIndex + 1} of {totalQuestions}
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div
              className={`px-3 py-1 rounded-lg font-mono text-sm font-bold border transition-colors ${
                secondsRemaining <= 20
                  ? 'bg-[#E77983]/15 text-[#E77983] border-[#E77983]/30 animate-pulse'
                  : secondsRemaining <= 45
                  ? 'bg-[#E6B566]/15 text-[#E6B566] border-[#E6B566]/30'
                  : 'bg-[#151D2B] text-[#78B9C7] border-[#273246]'
              }`}
            >
              {timeFormatted}
            </div>

            <button
              onClick={onClose}
              className="text-[#748197] hover:text-[#F1F5F9] p-1.5 rounded-lg hover:bg-[#1B2637] transition-colors cursor-pointer"
            >
              <X size={18} />
            </button>
          </div>
        </div>
        <div className="w-full bg-[#101622] h-1.5 overflow-hidden">
          <div
            className={`h-full transition-all duration-1000 ${
              secondsRemaining <= 20
                ? 'bg-[#E77983]'
                : secondsRemaining <= 45
                ? 'bg-[#E6B566]'
                : 'bg-[#8299FF]'
            }`}
            style={{ width: `${progressPercent}%` }}
          />
        </div>
        <div className="p-6 space-y-5 overflow-y-auto flex-1">
          <div className="p-4 rounded-xl bg-[#101622] border border-[#273246] space-y-1">
            <span className="text-[11px] font-mono text-[#748197] uppercase">
              Live Interrogation Prompt:
            </span>
            <div className="text-base font-semibold text-[#F1F5F9] leading-relaxed select-text">
              "{question.question}"
            </div>
          </div>
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono uppercase tracking-wider text-[#748197]">
                Key Talking Point Anchors
              </span>
              <button
                onClick={() => setShowHints(!showHints)}
                className="text-xs text-[#8299FF] hover:underline flex items-center gap-1 cursor-pointer font-medium"
              >
                {showHints ? <EyeOff size={13} /> : <Eye size={13} />}
                <span>{showHints ? 'Hide Hints (Blind Mode)' : 'Reveal Key Points'}</span>
              </button>
            </div>

            {showHints ? (
              <div className="p-3.5 rounded-xl bg-[#1B2637] border border-[#8299FF]/30 space-y-2 animate-in fade-in duration-150">
                <p className="text-xs text-[#A1ADBD] italic mb-2">
                  Interviewer Context: {question.rationale}
                </p>
                <div className="space-y-1.5">
                  {question.expected_key_points.map((pt, idx) => (
                    <div key={idx} className="text-xs text-[#F1F5F9] flex items-start gap-2">
                      <span className="text-[#8299FF] font-mono">0{idx + 1}.</span>
                      <span>{pt}</span>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div
                onClick={() => setShowHints(true)}
                className="p-3.5 rounded-xl bg-[#101622]/60 border border-dashed border-[#273246] text-center text-xs text-[#748197] cursor-pointer hover:border-[#8299FF]/40 transition-colors"
              >
                Blind recall mode active. Practice your spontaneous delivery without hints, or click to reveal talking points.
              </div>
            )}
          </div>
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs font-mono text-[#748197]">
              <span>Candidate Practice Speech / Notes:</span>
              <div className="flex items-center gap-3">
                <span>{wordCount} words</span>
                <span>{wpm} WPM</span>
              </div>
            </div>
            <textarea
              rows={4}
              value={candidateAnswer}
              onChange={(e) => setCandidateAnswer(e.target.value)}
              placeholder="Speak or type your structured answer here (Situation, Task, Action, Result)..."
              className="w-full bg-[#101622] border border-[#273246] focus:border-[#8299FF] focus:outline-hidden text-xs text-[#F1F5F9] p-3 rounded-xl leading-relaxed resize-none"
            />
          </div>

          {isCompleted && (
            <div className="p-3.5 rounded-xl bg-[#45B889]/10 border border-[#45B889]/30 text-xs text-[#45B889] flex items-center justify-between">
              <div className="flex items-center gap-2">
                <CheckCircle2 size={16} />
                <span>Timer completed! Great drill round. Review your pacing and talking points.</span>
              </div>
            </div>
          )}
        </div>
        <div className="p-4 border-t border-[#273246] bg-[#101622] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Button
              variant="secondary"
              size="sm"
              onClick={() => setIsRunning(!isRunning)}
              icon={isRunning ? <Pause size={14} /> : <Play size={14} />}
            >
              {isRunning ? 'Pause Timer' : 'Resume'}
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                setSecondsRemaining(TOTAL_SECONDS);
                setIsRunning(true);
                setIsCompleted(false);
              }}
              icon={<RotateCcw size={14} />}
            >
              Reset Timer
            </Button>
          </div>

          <Button
            variant="primary"
            size="sm"
            onClick={onClose}
          >
            Finish Drill
          </Button>
        </div>
      </div>
    </div>
  );
}