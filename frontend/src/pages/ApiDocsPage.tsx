import React, { useState } from 'react';
import {
  BookOpen,
  Copy,
  Check,
  ExternalLink,
  Code2,
  Server,
  Layers,
} from 'lucide-react';
import { Card, Button, Badge } from '../components/ui/Common';
import { getApiConfig } from '../lib/api-config';

interface ApiDocsPageProps {
  onNotify: (type: 'success' | 'warning' | 'error' | 'info', message: string) => void;
}

export function ApiDocsPage({ onNotify }: ApiDocsPageProps) {
  const config = getApiConfig();
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const handleCopy = async (text: string, key: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      onNotify('success', 'Code copied to clipboard');
      setTimeout(() => setCopiedKey(null), 2000);
    } catch {
      onNotify('error', 'Failed to copy to clipboard.');
    }
  };

  const endpoints = [
    {
      id: 'health',
      method: 'GET',
      path: '/api/v1/health',
      desc: 'System health diagnostic endpoint for container uptime and database connectivity.',
      curl: `curl -X GET "${config.baseUrl}/health" \\
  -H "Accept: application/json"`,
      response: `{
  "status": "operational",
  "version": "1.4.2",
  "database": "connected",
  "active_workers": 4,
  "timestamp": "2026-10-26T23:50:00Z"
}`,
    },
    {
      id: 'upload',
      method: 'POST',
      path: '/api/v1/resume/upload',
      desc: 'Uploads candidate resume in PDF or DOCX format for extraction and parsing into candidate_profile schema.',
      curl: `curl -X POST "${config.baseUrl}/resume/upload" \\
  -F "file=@/path/to/resume.pdf"`,
      response: `{
  "resume_id": "res-9428-prod",
  "filename": "resume.pdf",
  "extracted_text": "Alexander Chen - Senior Backend Engineer...",
  "file_size": 342000
}`,
    },
    {
      id: 'jobs',
      method: 'POST',
      path: '/api/v1/jobs/',
      desc: 'Creates a normalized job requirement record and extracts technical competencies.',
      curl: `curl -X POST "${config.baseUrl}/jobs/" \\
  -H "Content-Type: application/json" \\
  -d '{
    "title": "Senior Backend / Python Engineer",
    "company": "Stripe",
    "description": "We are seeking a Senior Backend Engineer to architect high-throughput FastAPI services..."
  }'`,
      response: `{
  "job_id": "job-8834-stripe",
  "title": "Senior Backend / Python Engineer",
  "company": "Stripe",
  "created_at": "2026-10-26T23:50:00Z"
}`,
    },
    {
      id: 'analysis',
      method: 'POST',
      path: '/api/v1/analysis/',
      desc: 'Initializes the 6-agent career intelligence pipeline comparing candidate profile against job specifications.',
      curl: `curl -X POST "${config.baseUrl}/analysis/" \\
  -H "Content-Type: application/json" \\
  -d '{
    "resume_id": "res-9428-prod",
    "job_id": "job-8834-stripe"
  }'`,
      response: `{
  "id": "anls-94028471",
  "resume_id": "res-9428-prod",
  "job_id": "job-8834-stripe",
  "status": "completed",
  "candidate_profile": { ... },
  "job_requirements": { ... },
  "skill_gap_result": { ... },
  "tailoring_suggestions": { ... },
  "interview_preparation": { ... },
  "battlecard": { ... },
  "created_at": "2026-10-26T23:50:00Z"
}`,
    },
    {
      id: 'battlecard',
      method: 'POST',
      path: '/api/v1/battlecard/',
      desc: 'Generates or updates the interview-day battlecard for a specific analysis session.',
      curl: `curl -X POST "${config.baseUrl}/battlecard/" \\
  -H "Content-Type: application/json" \\
  -d '{
    "analysis_id": "anls-94028471"
  }'`,
      response: `{
  "role": "Senior Backend / Distributed Systems Engineer",
  "top_skills": ["Python / FastAPI Async", "Distributed Idempotency", "Kafka"],
  "projects_to_highlight": ["FastAPI Core Migration", "Sentinel Rate Limiter"],
  "likely_questions": ["How do you handle duplicate webhooks?", "Scaling Postgres..."],
  "key_stories": [ ... ],
  "last_minute_review": [ ... ]
}`,
    },
  ];

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 rounded-xl bg-[#151D2B] border border-[#273246]">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <h1 className="text-lg font-bold tracking-tight text-[#F1F5F9]">
              FastAPI Central API Specification
            </h1>
            <Badge variant="accent" size="sm">
              REST v1 Contract
            </Badge>
          </div>
          <p className="text-xs text-[#A1ADBD]">
            Official endpoints implemented by the Python/FastAPI backend for NextRole.
          </p>
        </div>

        <div className="text-right">
          <span className="text-[11px] font-mono text-[#748197] block">
            Configured API: {config.baseUrl}
          </span>
        </div>
      </div>
      <div className="space-y-5">
        {endpoints.map((ep) => {
          const isCopied = copiedKey === ep.id;

          return (
            <Card key={ep.id} className="p-5 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-[#273246]">
                <div className="flex items-center gap-3">
                  <Badge
                    variant={ep.method === 'GET' ? 'secondary' : 'accent'}
                    size="md"
                    className="font-bold"
                  >
                    {ep.method}
                  </Badge>
                  <code className="text-xs font-mono font-semibold text-[#F1F5F9]">
                    {ep.path}
                  </code>
                </div>

                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleCopy(ep.curl, ep.id)}
                  icon={isCopied ? <Check size={14} className="text-[#45B889]" /> : <Copy size={14} />}
                >
                  {isCopied ? 'Copied' : 'Copy cURL'}
                </Button>
              </div>

              <p className="text-xs text-[#A1ADBD] leading-relaxed">
                {ep.desc}
              </p>
              <div className="space-y-1">
                <span className="text-[10px] font-mono uppercase tracking-wider text-[#748197]">
                  Example Request
                </span>
                <pre className="p-3 rounded-lg bg-[#0B0F17] border border-[#273246] text-[11px] font-mono text-[#F1F5F9] overflow-x-auto leading-relaxed select-text">
                  {ep.curl}
                </pre>
              </div>
              <div className="space-y-1">
                <span className="text-[10px] font-mono uppercase tracking-wider text-[#748197]">
                  Response (200 OK)
                </span>
                <pre className="p-3 rounded-lg bg-[#0B0F17] border border-[#273246] text-[11px] font-mono text-[#8299FF] max-h-48 overflow-y-auto leading-relaxed select-text">
                  {ep.response}
                </pre>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}