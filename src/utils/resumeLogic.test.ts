import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateCompletion,
  filterTemplates,
  getSafeFilename,
  isValidEmail,
  isValidUrl,
  parseImportedResumeJson,
  parseResumeTextFallback,
  reorderSections,
  serializeResumeJson,
  splitBulletLines,
  validateResumeData,
} from './resumeLogic';
import type { ResumeData, SectionKey, TemplateDefinition } from '../types/resume';

function createBaseResume(): ResumeData {
  return {
    id: 'test-1',
    draftName: 'Test Resume',
    templateId: 'modern-indigo',
    updatedAt: '2026-01-01T00:00:00.000Z',
    personal: {
      fullName: 'Ananya Verma',
      jobTitle: 'Staff Engineer',
      email: 'ananya@example.com',
      phone: '+1 415 555 0198',
      location: 'San Francisco, CA',
      linkedin: 'linkedin.com/in/ananyaverma',
      portfolio: 'ananyaverma.dev',
      photoUrl: '',
    },
    summary: 'Experienced software engineer building distributed systems and resilient cloud applications for 8 years.',
    experience: [
      {
        id: 'exp-1',
        company: 'Northstar Systems',
        role: 'Senior Engineer',
        location: 'San Francisco, CA',
        startDate: '2022',
        endDate: 'Present',
        current: true,
        responsibilities: '- Built API gateway\n- Led team of 5',
        achievements: 'Cut p99 latency by 42%',
      },
    ],
    education: [
      {
        id: 'edu-1',
        institution: 'UC Berkeley',
        degree: 'B.S.',
        fieldOfStudy: 'Computer Science',
        startDate: '2014',
        endDate: '2018',
        grade: '3.9 GPA',
      },
    ],
    skills: [
      { id: 's1', name: 'TypeScript', category: 'technical', level: 5 },
      { id: 's2', name: 'React', category: 'technical', level: 5 },
      { id: 's3', name: 'Go', category: 'technical', level: 4 },
    ],
    projects: [
      {
        id: 'p1',
        name: 'TraceKit',
        role: 'Creator',
        techStack: 'TypeScript, OpenTelemetry',
        link: 'github.com/ananya/tracekit',
        startDate: '2024',
        endDate: '2025',
        description: 'Open-source tracing toolkit.',
      },
    ],
    certifications: [],
    achievements: [],
    internships: [],
    awards: [],
    volunteer: [],
    hobbies: ['Photography'],
    references: [],
    publications: [],
    customSections: [],
    customization: {
      primaryColor: '#312e81',
      secondaryColor: '#4f46e5',
      fontFamily: 'Plus Jakarta Sans',
      fontSize: 10,
      headingStyle: 'underline',
      sectionSpacing: 16,
      lineSpacing: 1.45,
      pageMargin: 36,
      showPhoto: true,
      showSkillProficiency: true,
      visibleSections: {
        summary: true,
        experience: true,
        education: true,
        skills: true,
        projects: true,
        certifications: false,
        achievements: false,
        internships: false,
        awards: false,
        volunteer: false,
        hobbies: false,
        references: false,
        publications: false,
        custom: false,
      },
      sectionOrder: ['summary', 'experience', 'education', 'skills', 'projects', 'certifications', 'achievements', 'internships', 'awards', 'volunteer', 'hobbies', 'references', 'publications', 'custom'],
    },
  };
}

test('email and URL validators handle valid and invalid inputs', () => {
  assert.equal(isValidEmail('user@example.com'), true);
  assert.equal(isValidEmail('not-an-email'), false);
  assert.equal(isValidUrl('linkedin.com/in/demo'), true);
  assert.equal(isValidUrl('https://portfolio.dev/work'), true);
  assert.equal(isValidUrl('not a url'), false);
});

test('validateResumeData flags missing name and malformed contact fields', () => {
  const r = createBaseResume();
  assert.deepEqual(validateResumeData(r), {});

  r.personal.fullName = '';
  r.personal.email = 'bad';
  r.personal.phone = '123';
  const errors = validateResumeData(r);
  assert.ok(errors.fullName);
  assert.ok(errors.email);
  assert.ok(errors.phone);
});

test('calculateCompletion computes 100% for complete resume and identifies missing fields', () => {
  const full = createBaseResume();
  const report = calculateCompletion(full);
  assert.equal(report.percentage, 100);
  assert.equal(report.missingItems.length, 0);

  full.summary = '';
  full.education = [];
  const partial = calculateCompletion(full);
  assert.equal(partial.percentage, 80);
  assert.ok(partial.missingItems.includes('Professional summary'));
  assert.ok(partial.missingItems.includes('Education entry'));
});

test('reorderSections moves sections without mutating original array', () => {
  const order: SectionKey[] = ['summary', 'experience', 'education', 'skills'];
  const moved = reorderSections(order, 3, 1);
  assert.deepEqual(moved, ['summary', 'skills', 'experience', 'education']);
  assert.deepEqual(order, ['summary', 'experience', 'education', 'skills']);
});

test('filterTemplates filters by search query, category, and ATS flag', () => {
  const list: TemplateDefinition[] = [
    {
      id: 't1',
      name: 'Apex ATS',
      category: 'ATS-Friendly',
      family: 'career',
      layoutVariant: 'ats',
      atsFriendly: true,
      supportsPhoto: false,
      description: 'Single column clean layout',
      bestFor: 'Tech and corporate applications',
      defaultPrimary: '#111827',
      defaultSecondary: '#374151',
      defaultFont: 'DM Sans',
      defaultHeadingStyle: 'underline',
    },
    {
      id: 't2',
      name: 'Studio Color',
      category: 'Creative',
      family: 'industry',
      layoutVariant: 'creative',
      atsFriendly: false,
      supportsPhoto: true,
      description: 'Bold asymmetric editorial layout',
      bestFor: 'Designers and art directors',
      defaultPrimary: '#4f46e5',
      defaultSecondary: '#7c3aed',
      defaultFont: 'Outfit',
      defaultHeadingStyle: 'accent-rule',
    },
  ];

  assert.equal(filterTemplates(list, '', 'All', true).length, 1);
  assert.equal(filterTemplates(list, 'designers', 'All', false)[0].id, 't2');
  assert.equal(filterTemplates(list, '', 'Creative', false).length, 1);
  assert.equal(filterTemplates(list, 'missing', 'All', false).length, 0);
});

test('JSON serialization and import round-trip cleanly and reject invalid payloads', () => {
  const base = createBaseResume();
  const serialized = serializeResumeJson(base);
  const parsed = parseImportedResumeJson(serialized, base);
  assert.equal(parsed.error, undefined);
  assert.equal(parsed.resume?.personal.fullName, 'Ananya Verma');

  const bad = parseImportedResumeJson('{invalid json', base);
  assert.ok(bad.error);
});

test('parseResumeTextFallback extracts name, email, phone, and summary hints', () => {
  const base = createBaseResume();
  const sampleText = [
    'David Miller',
    'Product Marketing Manager',
    'david.miller@mail.com | +1 650 555 2411 | linkedin.com/in/davidmiller',
    'Summary',
    'Growth-oriented marketer with 6 years launching B2B software products globally.',
  ].join('\n');

  const parsed = parseResumeTextFallback(sampleText, base);
  assert.equal(parsed.personal.fullName, 'David Miller');
  assert.equal(parsed.personal.jobTitle, 'Product Marketing Manager');
  assert.equal(parsed.personal.email, 'david.miller@mail.com');
  assert.ok(parsed.personal.linkedin.includes('davidmiller'));
  assert.ok(parsed.summary.includes('Growth-oriented marketer'));
});

test('splitBulletLines and getSafeFilename clean output strings', () => {
  assert.deepEqual(splitBulletLines('• One\n- Two\n\n* Three'), ['One', 'Two', 'Three']);
  assert.equal(getSafeFilename('Ananya Verma Resume!', 'pdf'), 'ananya-verma-resume.pdf');
});
