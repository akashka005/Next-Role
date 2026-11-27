export interface ValidationResult {
  valid: boolean;
  error?: string;
}

const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB
const ALLOWED_EXTENSIONS = ['.pdf', '.docx', '.txt'];

export function validateResumeFile(file: { name: string; size: number } | null | undefined): ValidationResult {
  if (!file) {
    return { valid: false, error: 'Please select a resume file to upload.' };
  }

  const nameLower = file.name.toLowerCase();
  const hasValidExt = ALLOWED_EXTENSIONS.some((ext) => nameLower.endsWith(ext));

  if (!hasValidExt) {
    return {
      valid: false,
      error: 'Invalid file format. Only PDF, DOCX, and TXT files are accepted.',
    };
  }

  if (file.size > MAX_FILE_SIZE) {
    return {
      valid: false,
      error: `File size exceeds the 10 MB limit (${(file.size / (1024 * 1024)).toFixed(1)} MB).`,
    };
  }

  if (file.size === 0) {
    return {
      valid: false,
      error: 'The uploaded file is empty (0 bytes).',
    };
  }

  return { valid: true };
}

export function validateJobDraft(job: {
  title?: string;
  company?: string;
  description?: string;
}): ValidationResult {
  if (!job.description || job.description.trim().length === 0) {
    return { valid: false, error: 'Job description is required.' };
  }

  if (job.description.trim().length < 30) {
    return {
      valid: false,
      error: 'Job description is too brief. Provide at least 30 characters for meaningful analysis.',
    };
  }

  return { valid: true };
}

export function calculateSkillMatchRate(
  strongMatchesCount: number,
  partialMatchesCount: number,
  missingSkillsCount: number
): number {
  const total = strongMatchesCount + partialMatchesCount + missingSkillsCount;
  if (total === 0) return 0;
  const score = ((strongMatchesCount * 1.0 + partialMatchesCount * 0.5) / total) * 100;
  return Math.round(score);
}
