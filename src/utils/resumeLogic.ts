import type {
  CompletionReport,
  ResumeData,
  SectionKey,
  TemplateCategory,
  TemplateDefinition,
  ValidationErrors,
} from '../types/resume';

export function createId(prefix = 'item'): string {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
}

export function isValidEmail(email: string): boolean {
  if (!email.trim()) return true;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

export function isValidUrl(url: string): boolean {
  const trimmed = url.trim();
  if (!trimmed) return true;
  if (trimmed.startsWith('http://') || trimmed.startsWith('https://')) {
    try {
      new URL(trimmed);
      return true;
    } catch {
      return false;
    }
  }
  return /^[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}(\/.*)?$/.test(trimmed);
}

export function normalizeUrl(url: string): string {
  const trimmed = url.trim();
  if (!trimmed) return '';
  if (trimmed.startsWith('http://') || trimmed.startsWith('https://')) {
    return trimmed;
  }
  return `https://${trimmed}`;
}

export function validateResumeData(resume: ResumeData): ValidationErrors {
  const errors: ValidationErrors = {};
  if (!resume.personal.fullName.trim()) {
    errors.fullName = 'Full name is required for your resume header.';
  }
  if (resume.personal.email.trim() && !isValidEmail(resume.personal.email)) {
    errors.email = 'Enter a valid email address (for example, name@domain.com).';
  }
  if (
    resume.personal.phone.trim() &&
    resume.personal.phone.replace(/\D/g, '').length < 7
  ) {
    errors.phone = 'Enter a valid phone number with at least 7 digits.';
  }
  if (resume.personal.linkedin.trim() && !isValidUrl(resume.personal.linkedin)) {
    errors.linkedin = 'Enter a valid LinkedIn URL (for example, linkedin.com/in/yourname).';
  }
  if (resume.personal.portfolio.trim() && !isValidUrl(resume.personal.portfolio)) {
    errors.portfolio = 'Enter a valid website URL (for example, yoursite.com).';
  }
  return errors;
}

export function calculateCompletion(resume: ResumeData): CompletionReport {
  const checks: Array<{ label: string; done: boolean }> = [
    { label: 'Full name', done: resume.personal.fullName.trim().length > 1 },
    { label: 'Professional title', done: resume.personal.jobTitle.trim().length > 1 },
    { label: 'Email address', done: resume.personal.email.trim().length > 0 && isValidEmail(resume.personal.email) },
    { label: 'Phone number', done: resume.personal.phone.replace(/\D/g, '').length >= 7 },
    { label: 'Location', done: resume.personal.location.trim().length > 1 },
    { label: 'Professional summary', done: resume.summary.trim().length >= 30 },
    { label: 'Work experience or internship', done: resume.experience.length > 0 || resume.internships.length > 0 },
    { label: 'Education entry', done: resume.education.length > 0 },
    { label: 'At least 3 skills', done: resume.skills.length >= 3 },
    { label: 'Projects or certifications', done: resume.projects.length > 0 || resume.certifications.length > 0 },
  ];

  const completedCount = checks.filter((c) => c.done).length;
  const totalCount = checks.length;
  const percentage = Math.round((completedCount / totalCount) * 100);
  const missingItems = checks.filter((c) => !c.done).map((c) => c.label);

  return { percentage, completedCount, totalCount, missingItems };
}

export function reorderSections(
  order: SectionKey[],
  fromIndex: number,
  toIndex: number,
): SectionKey[] {
  if (
    fromIndex < 0 ||
    toIndex < 0 ||
    fromIndex >= order.length ||
    toIndex >= order.length ||
    fromIndex === toIndex
  ) {
    return order.slice();
  }
  const next = order.slice();
  const [moved] = next.splice(fromIndex, 1);
  next.splice(toIndex, 0, moved);
  return next;
}

export function filterTemplates(
  templates: TemplateDefinition[],
  query: string,
  category: TemplateCategory | 'All',
  atsOnly: boolean,
): TemplateDefinition[] {
  const q = query.trim().toLowerCase();
  return templates.filter((tpl) => {
    if (atsOnly && !tpl.atsFriendly) return false;
    if (category !== 'All' && tpl.category !== category) return false;
    if (!q) return true;
    return (
      tpl.name.toLowerCase().includes(q) ||
      tpl.category.toLowerCase().includes(q) ||
      tpl.description.toLowerCase().includes(q) ||
      tpl.bestFor.toLowerCase().includes(q)
    );
  });
}

export function serializeResumeJson(resume: ResumeData): string {
  return JSON.stringify(
    {
      schema: 'foliodraft-resume-v1',
      exportedAt: new Date().toISOString(),
      resume,
    },
    null,
    2,
  );
}

export function parseImportedResumeJson(
  raw: string,
  fallbackResume: ResumeData,
): { resume: ResumeData; error?: undefined } | { resume?: undefined; error: string } {
  try {
    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== 'object') {
      return { error: 'The selected file does not contain valid JSON object data.' };
    }
    const candidate =
      'resume' in parsed && (parsed as Record<string, unknown>).resume && typeof (parsed as Record<string, unknown>).resume === 'object'
        ? ((parsed as Record<string, unknown>).resume as Partial<ResumeData>)
        : (parsed as Partial<ResumeData>);

    if (!candidate.personal || typeof candidate.personal !== 'object') {
      return { error: 'Missing required "personal" section in resume JSON.' };
    }

    const merged: ResumeData = {
      ...fallbackResume,
      ...candidate,
      id: createId('draft'),
      updatedAt: new Date().toISOString(),
      personal: {
        ...fallbackResume.personal,
        ...candidate.personal,
      },
      customization: {
        ...fallbackResume.customization,
        ...(candidate.customization || {}),
        visibleSections: {
          ...fallbackResume.customization.visibleSections,
          ...(candidate.customization?.visibleSections || {}),
        },
        sectionOrder:
          Array.isArray(candidate.customization?.sectionOrder) &&
          candidate.customization!.sectionOrder.length > 0
            ? candidate.customization!.sectionOrder
            : fallbackResume.customization.sectionOrder,
      },
      experience: Array.isArray(candidate.experience) ? candidate.experience : fallbackResume.experience,
      education: Array.isArray(candidate.education) ? candidate.education : fallbackResume.education,
      skills: Array.isArray(candidate.skills) ? candidate.skills : fallbackResume.skills,
      projects: Array.isArray(candidate.projects) ? candidate.projects : fallbackResume.projects,
      certifications: Array.isArray(candidate.certifications) ? candidate.certifications : fallbackResume.certifications,
      achievements: Array.isArray(candidate.achievements) ? candidate.achievements : fallbackResume.achievements,
      internships: Array.isArray(candidate.internships) ? candidate.internships : fallbackResume.internships,
      awards: Array.isArray(candidate.awards) ? candidate.awards : fallbackResume.awards,
      volunteer: Array.isArray(candidate.volunteer) ? candidate.volunteer : fallbackResume.volunteer,
      hobbies: Array.isArray(candidate.hobbies) ? candidate.hobbies : fallbackResume.hobbies,
      references: Array.isArray(candidate.references) ? candidate.references : fallbackResume.references,
      publications: Array.isArray(candidate.publications) ? candidate.publications : fallbackResume.publications,
      customSections: Array.isArray(candidate.customSections) ? candidate.customSections : fallbackResume.customSections,
    };

    return { resume: merged };
  } catch {
    return { error: 'Could not parse JSON. Make sure the file is valid FolioDraft JSON.' };
  }
}

export function parseResumeTextFallback(
  rawText: string,
  baseResume: ResumeData,
): ResumeData {
  const lines = rawText
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);

  const fullText = lines.join(' ');
  const emailMatch = fullText.match(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i);
  const phoneMatch = fullText.match(/(?:\+?\d[\d\s\-()]{7,}\d)/);
  const linkedinMatch = fullText.match(/(?:https?:\/\/)?(?:www\.)?linkedin\.com\/in\/[A-Za-z0-9\-_%]+/i);
  const portfolioMatch = fullText.match(/(?:https?:\/\/)?(?:www\.)?(?:github\.com\/[A-Za-z0-9\-_]+|[a-z0-9-]+\.(?:dev|io|me|design|com)\/?[^\s]*)/i);

  const likelyName = lines.find((line) => line.length >= 3 && line.length <= 48 && !line.includes('@') && !/\d{4}/.test(line)) || baseResume.personal.fullName;
  const nameIndex = lines.indexOf(likelyName);
  const likelyTitle =
    nameIndex >= 0 && lines[nameIndex + 1] && lines[nameIndex + 1].length <= 64 && !lines[nameIndex + 1].includes('@')
      ? lines[nameIndex + 1]
      : baseResume.personal.jobTitle;

  const summaryStart = lines.findIndex((line) => /^(summary|profile|objective|about)\b/i.test(line));
  const summaryLines =
    summaryStart >= 0
      ? lines
          .slice(summaryStart + 1, summaryStart + 5)
          .filter((l) => !/^(experience|education|skills|projects|certifications)\b/i.test(l))
      : [];

  return {
    ...baseResume,
    id: createId('imported'),
    draftName: `${likelyName} — Imported`,
    updatedAt: new Date().toISOString(),
    personal: {
      ...baseResume.personal,
      fullName: likelyName,
      jobTitle: likelyTitle,
      email: emailMatch ? emailMatch[0] : baseResume.personal.email,
      phone: phoneMatch ? phoneMatch[0].trim() : baseResume.personal.phone,
      linkedin: linkedinMatch ? linkedinMatch[0] : baseResume.personal.linkedin,
      portfolio:
        portfolioMatch && (!linkedinMatch || portfolioMatch[0] !== linkedinMatch[0])
          ? portfolioMatch[0]
          : baseResume.personal.portfolio,
    },
    summary: summaryLines.length > 0 ? summaryLines.join(' ') : lines.slice(0, 6).join(' ').slice(0, 320),
  };
}

export function splitBulletLines(text: string): string[] {
  return text
    .split(/\r?\n/)
    .map((line) => line.replace(/^[•\-*]\s*/, '').trim())
    .filter(Boolean);
}

export function getSafeFilename(name: string, ext: string): string {
  const cleaned = (name || 'resume')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return `${cleaned || 'resume'}.${ext}`;
}
