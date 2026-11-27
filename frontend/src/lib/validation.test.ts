import test from 'node:test';
import assert from 'node:assert/strict';
import { validateResumeFile, validateJobDraft, calculateSkillMatchRate } from './validation';
import { generateBattlecardMarkdown, generateBattlecardPlainText } from './export';
import { InterviewBattlecard } from '../types/analysis';

test('validateResumeFile detects missing file', () => {
  const result = validateResumeFile(null);
  assert.equal(result.valid, false);
  assert.match(result.error || '', /select a resume/i);
});

test('validateResumeFile rejects invalid extension', () => {
  const result = validateResumeFile({ name: 'resume.txt', size: 1024 });
  assert.equal(result.valid, false);
  assert.match(result.error || '', /only PDF and DOCX/i);
});

test('validateResumeFile rejects files larger than 10MB', () => {
  const result = validateResumeFile({ name: 'resume.pdf', size: 11 * 1024 * 1024 });
  assert.equal(result.valid, false);
  assert.match(result.error || '', /exceeds the 10 MB limit/i);
});

test('validateResumeFile accepts valid PDF and DOCX', () => {
  assert.equal(validateResumeFile({ name: 'engineer_cv.pdf', size: 500000 }).valid, true);
  assert.equal(validateResumeFile({ name: 'resume_alex.DOCX', size: 250000 }).valid, true);
});

test('validateJobDraft enforces minimum length', () => {
  const emptyRes = validateJobDraft({ description: '' });
  assert.equal(emptyRes.valid, false);

  const shortRes = validateJobDraft({ description: 'Short job desc' });
  assert.equal(shortRes.valid, false);

  const validRes = validateJobDraft({
    description: 'We are looking for a Senior Python and Distributed Systems Engineer with 5+ years of production experience.',
  });
  assert.equal(validRes.valid, true);
});

test('calculateSkillMatchRate computes weighted percentage', () => {
  const rate = calculateSkillMatchRate(3, 2, 1);
  assert.equal(rate, 67);
  assert.equal(calculateSkillMatchRate(5, 0, 0), 100);
  assert.equal(calculateSkillMatchRate(0, 0, 0), 0);
});

test('generateBattlecardMarkdown builds complete markdown', () => {
  const mockCard: InterviewBattlecard = {
    role: 'Staff ML Infrastructure Engineer',
    top_skills: ['Kubernetes', 'Ray / vLLM', 'FastAPI'],
    projects_to_highlight: ['Distributed LLM Serving Engine', 'Feature Store v2'],
    likely_questions: ['How do you handle P99 latency SLA under burst traffic?'],
    key_stories: [
      {
        title: 'Zero Downtime Cluster Migration',
        problem: 'Legacy Redis cache was hitting OOM during peak traffic.',
        action: 'Re-architected pipeline using Redis cluster with consistent hashing.',
        result: 'Reduced P99 latency by 42% and zero OOM incidents.',
      },
    ],
    last_minute_review: ['Review Ray architecture diagram', 'Prepare questions about GPU allocation'],
  };

  const md = generateBattlecardMarkdown(mockCard, 'Staff ML Infrastructure Engineer', 'Acme AI');
  assert.ok(md.includes('NextRole Interview Day Battlecard: Staff ML Infrastructure Engineer at Acme AI'));
  assert.ok(md.includes('Kubernetes'));
  assert.ok(md.includes('Zero Downtime Cluster Migration'));
  assert.ok(md.includes('- [ ] Review Ray architecture diagram'));

  const plain = generateBattlecardPlainText(mockCard);
  assert.ok(plain.includes('NEXTROLE INTERVIEW BATTLECARD'));
  assert.ok(plain.includes('Ray / vLLM'));
});
