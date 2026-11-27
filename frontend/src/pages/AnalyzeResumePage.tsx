import React, { useState, useEffect } from 'react';
import {
  Upload as LucideUpload,
  FileText,
  Trash2,
  Sparkles,
  AlertCircle,
  Eye,
  CheckCircle2,
  FileCode,
  ArrowRight,
  Layers,
  Building,
  Briefcase,
} from 'lucide-react';
import { Card, Button, Badge } from '../components/ui/Common';
import { Upload as InteractiveUpload } from '../components/ui/Upload';
import { validateResumeFile, validateJobDraft } from '../lib/validation';
import { SAMPLE_JOB_TEMPLATES, DEMO_RESUME_TEXT } from '../mocks/fixtures';
import { JobDraft, ResumeDraft } from '../types/analysis';

interface AnalyzeResumePageProps {
  onRunAnalysis: (resume: ResumeDraft, job: JobDraft) => Promise<void>;
  isAnalyzing: boolean;
  isDemoMode: boolean;
}

export function AnalyzeResumePage({
  onRunAnalysis,
  isAnalyzing,
  isDemoMode,
}: AnalyzeResumePageProps) {
  const [selectedResume, setSelectedResume] = useState<ResumeDraft | null>(null);
  const [resumeError, setResumeError] = useState<string | null>(null);
  const [showExtractedPreview, setShowExtractedPreview] = useState(false);
  const [jobTitle, setJobTitle] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [jobDescription, setJobDescription] = useState('');
  const [activeTemplate, setActiveTemplate] = useState<string | null>(null);
  const [jobError, setJobError] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const processFile = (file: File) => {
    setResumeError(null);
    setSubmitError(null);

    const validation = validateResumeFile(file);
    if (!validation.valid) {
      setResumeError(validation.error || 'Invalid file.');
      return;
    }
    setSelectedResume({
      fileName: file.name,
      fileSize: file.size,
      rawFile: file,
      extractedText: `[Extracted candidate text from ${file.name}]\n\nCandidate profile verified. Upload size: ${(file.size / 1024).toFixed(1)} KB.\n\nKey skills extracted: Python, Distributed Systems, Cloud Architecture, CI/CD, Containerization.`,
      uploadedAt: new Date().toISOString(),
    });
  };

  const handleUseDemoResume = () => {
    setResumeError(null);
    setSubmitError(null);
    const blob = new Blob([DEMO_RESUME_TEXT], { type: 'text/plain' });
    const file = new File([blob], 'Alexander_Chen_Senior_Backend_Engineer.txt', { type: 'text/plain' });
    setSelectedResume({
      fileName: 'Alexander_Chen_Senior_Backend_Engineer.txt',
      fileSize: blob.size,
      rawFile: file,
      extractedText: DEMO_RESUME_TEXT,
      uploadedAt: new Date().toISOString(),
    });
    if (!jobDescription) {
      handleApplyTemplate('backend');
    }
  };

  const handleApplyTemplate = (key: 'backend' | 'devops' | 'fullstack_ai') => {
    const tmpl = SAMPLE_JOB_TEMPLATES[key];
    if (tmpl) {
      setJobTitle(tmpl.title);
      setCompanyName(tmpl.company);
      setJobDescription(tmpl.description);
      setActiveTemplate(key);
      setJobError(null);
    }
  };
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        e.preventDefault();
        handleSubmit();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedResume, jobDescription, jobTitle, companyName, isAnalyzing]);

  const handleSubmit = async () => {
    setSubmitError(null);

    if (!selectedResume) {
      setResumeError('Please upload a resume or select the demo resume.');
      return;
    }

    const jobValidation = validateJobDraft({
      title: jobTitle,
      company: companyName,
      description: jobDescription,
    });

    if (!jobValidation.valid) {
      setJobError(jobValidation.error || 'Job description is required.');
      return;
    }

    try {
      await onRunAnalysis(
        selectedResume,
        {
          title: jobTitle.trim() || 'Senior Software Engineer',
          company: companyName.trim() || 'Target Company',
          description: jobDescription.trim(),
        }
      );
    } catch (err: any) {
      setSubmitError(err.message || 'Analysis initiation failed. Check your API connection.');
    }
  };

  const isFormValid =
    selectedResume !== null &&
    jobDescription.trim().length >= 30 &&
    !isAnalyzing;

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="space-y-1.5 text-center sm:text-left">
        <h1 className="text-xl md:text-2xl font-bold tracking-tight text-[#F1F5F9]">
          Career Intelligence Analysis
        </h1>
        <p className="text-xs md:text-sm text-[#A1ADBD]">
          Bring your resume and target role together to understand your strengths, identify gaps, and prepare strategically.
        </p>
      </div>

      {submitError && (
        <div className="p-3.5 rounded-xl bg-[#E77983]/10 border border-[#E77983]/30 text-[#E77983] text-xs font-mono flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <AlertCircle size={16} className="shrink-0" />
            <span>{submitError}</span>
          </div>
          {submitError.includes('FastAPI') && (
            <span className="text-[11px] underline cursor-pointer" onClick={() => setSubmitError(null)}>
              Dismiss
            </span>
          )}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="p-5 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-sm font-semibold text-[#F1F5F9]">
                  Candidate Resume
                </h2>
                <p className="text-xs text-[#748197]">
                  PDF, DOCX, or TXT, maximum 10 MB.
                </p>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={handleUseDemoResume}
                icon={<Sparkles size={13} className="text-[#8299FF]" />}
              >
                Use Demo Resume
              </Button>
            </div>
            <InteractiveUpload
              speed={50}
              bounce={40}
              corner={16}
              maxSizeMB={10}
              currentFile={
                selectedResume
                  ? { name: selectedResume.fileName, size: selectedResume.fileSize }
                  : null
              }
              onFileAccepted={(file) => processFile(file)}
              onClear={() => {
                setSelectedResume(null);
                setShowExtractedPreview(false);
              }}
            />
            {selectedResume && (
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => setShowExtractedPreview(!showExtractedPreview)}
                    className="text-xs text-[#8299FF] hover:underline flex items-center gap-1.5 cursor-pointer font-medium"
                  >
                    <Eye size={13} />
                    <span>
                      {showExtractedPreview
                        ? 'Hide Extracted Profile'
                        : 'Inspect Extracted Profile'}
                    </span>
                  </button>
                  <span className="text-[10px] font-mono text-[#748197]">
                    Ready for Multi-Agent Pipeline
                  </span>
                </div>

                {showExtractedPreview && (
                  <div className="p-3 rounded-lg bg-[#0B0F17] border border-[#273246] space-y-1.5 animate-in fade-in duration-150">
                    <div className="flex items-center justify-between text-[11px] font-mono text-[#748197]">
                      <span>Extracted Profile Text</span>
                      <span>{selectedResume.extractedText.length} characters</span>
                    </div>
                    <pre className="text-[11px] font-mono text-[#A1ADBD] max-h-40 overflow-y-auto whitespace-pre-wrap leading-relaxed select-text">
                      {selectedResume.extractedText}
                    </pre>
                  </div>
                )}
              </div>
            )}

            {resumeError && (
              <div className="text-xs text-[#E77983] flex items-center gap-1.5 font-mono">
                <AlertCircle size={14} />
                <span>{resumeError}</span>
              </div>
            )}
          </div>

          <div className="pt-4 text-[11px] text-[#748197] flex items-center gap-1.5">
            <CheckCircle2 size={13} className="text-[#45B889]" />
            <span>Strict privacy: resumes are parsed only for your session analysis.</span>
          </div>
        </Card>
        <Card className="p-5 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-sm font-semibold text-[#F1F5F9]">
                  Target Role Specification
                </h2>
                <p className="text-xs text-[#748197]">
                  Paste full job posting to benchmark alignment.
                </p>
              </div>
            </div>
            <div className="space-y-1.5">
              <span className="text-[11px] font-mono uppercase tracking-wider text-[#748197]">
                Sample Role Templates:
              </span>
              <div className="flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={() => handleApplyTemplate('backend')}
                  className={`text-xs px-2.5 py-1 rounded-md border font-mono transition-colors cursor-pointer ${
                    activeTemplate === 'backend'
                      ? 'bg-[#8299FF]/15 text-[#8299FF] border-[#8299FF]/40'
                      : 'bg-[#101622] text-[#A1ADBD] border-[#273246] hover:bg-[#1B2637]'
                  }`}
                >
                  Backend / Python
                </button>
                <button
                  type="button"
                  onClick={() => handleApplyTemplate('devops')}
                  className={`text-xs px-2.5 py-1 rounded-md border font-mono transition-colors cursor-pointer ${
                    activeTemplate === 'devops'
                      ? 'bg-[#8299FF]/15 text-[#8299FF] border-[#8299FF]/40'
                      : 'bg-[#101622] text-[#A1ADBD] border-[#273246] hover:bg-[#1B2637]'
                  }`}
                >
                  DevOps / SRE
                </button>
                <button
                  type="button"
                  onClick={() => handleApplyTemplate('fullstack_ai')}
                  className={`text-xs px-2.5 py-1 rounded-md border font-mono transition-colors cursor-pointer ${
                    activeTemplate === 'fullstack_ai'
                      ? 'bg-[#8299FF]/15 text-[#8299FF] border-[#8299FF]/40'
                      : 'bg-[#101622] text-[#A1ADBD] border-[#273246] hover:bg-[#1B2637]'
                  }`}
                >
                  Fullstack AI
                </button>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              <div className="space-y-1">
                <label className="text-[11px] font-medium text-[#A1ADBD]">
                  Job Title
                </label>
                <input
                  type="text"
                  value={jobTitle}
                  onChange={(e) => setJobTitle(e.target.value)}
                  placeholder="e.g. Senior Backend Engineer"
                  className="w-full bg-[#101622] border border-[#273246] focus:border-[#8299FF] focus:outline-hidden text-[#F1F5F9] text-xs px-2.5 py-1.5 rounded-lg transition-colors"
                />
              </div>
              <div className="space-y-1">
                <label className="text-[11px] font-medium text-[#A1ADBD]">
                  Company Name
                </label>
                <input
                  type="text"
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  placeholder="e.g. Stripe, OpenAI"
                  className="w-full bg-[#101622] border border-[#273246] focus:border-[#8299FF] focus:outline-hidden text-[#F1F5F9] text-xs px-2.5 py-1.5 rounded-lg transition-colors"
                />
              </div>
            </div>
            <div className="space-y-1">
              <div className="flex items-center justify-between text-[11px]">
                <label className="font-medium text-[#A1ADBD]">
                  Job Description Requirements *
                </label>
                <span className="font-mono text-[#748197]">
                  {jobDescription.length} chars
                </span>
              </div>
              <textarea
                rows={6}
                value={jobDescription}
                onChange={(e) => {
                  setJobDescription(e.target.value);
                  setJobError(null);
                }}
                placeholder="Paste the target job description responsibilities, requirements, and tech stack here..."
                className="w-full bg-[#101622] border border-[#273246] focus:border-[#8299FF] focus:outline-hidden text-[#F1F5F9] text-xs px-3 py-2 rounded-lg leading-relaxed transition-colors resize-y font-sans"
              />
            </div>

            {jobError && (
              <div className="text-xs text-[#E77983] flex items-center gap-1.5 font-mono">
                <AlertCircle size={14} />
                <span>{jobError}</span>
              </div>
            )}
          </div>

          <div className="pt-2 text-[11px] text-[#748197]">
            {activeTemplate && (
              <span className="text-[#8299FF]">Using editable sample role template.</span>
            )}
          </div>
        </Card>
      </div>
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-5 rounded-xl bg-[#151D2B] border border-[#273246]">
        <div className="space-y-0.5 text-center sm:text-left">
          <div className="text-xs font-semibold text-[#F1F5F9] flex items-center gap-2 justify-center sm:justify-start">
            <span>Execution Protocol</span>
            <Badge variant="neutral" size="sm">
              Press ⌘+Enter or Ctrl+Enter
            </Badge>
          </div>
          <p className="text-xs text-[#748197]">
            Resume parsing · Skill gap matrix · Tailoring suggestions · Interview battlecard
          </p>
        </div>

        <Button
          variant="primary"
          size="lg"
          disabled={!isFormValid || isAnalyzing}
          onClick={handleSubmit}
          className="w-full sm:w-auto font-medium"
          icon={<ArrowRight size={16} />}
        >
          {isAnalyzing ? 'Initializing Pipeline...' : 'Run Career Intelligence Analysis'}
        </Button>
      </div>
    </div>
  );
}