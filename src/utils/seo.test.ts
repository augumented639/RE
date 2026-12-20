import test from 'node:test';
import assert from 'node:assert/strict';
import { FAQ_ITEMS, RESUME_GUIDES } from '../data/seoContent';
import {
  buildFaqSchema,
  buildGuideSchema,
  buildWebAppSchema,
  filterFaqItems,
} from './seo';

test('filterFaqItems filters by category and search query', () => {
  const atsItems = filterFaqItems(FAQ_ITEMS, '', 'ATS & AI Screening');
  assert.ok(atsItems.length >= 3);
  assert.ok(atsItems.every((i) => i.category === 'ATS & AI Screening'));

  const aiMatches = filterFaqItems(FAQ_ITEMS, 'generic', 'All');
  assert.ok(aiMatches.length >= 1);
  assert.ok(aiMatches.some((i) => i.id === 'do-recruiters-reject-ai'));

  const authenticMatches = filterFaqItems(FAQ_ITEMS, 'authentic', 'All');
  assert.ok(authenticMatches.some((i) => i.id === 'avoid-generic-ai-tone'));

  const empty = filterFaqItems(FAQ_ITEMS, 'nonexistent-xyz-token', 'All');
  assert.equal(empty.length, 0);
});

test('buildFaqSchema generates valid Schema.org FAQPage JSON-LD', () => {
  const schema = buildFaqSchema(FAQ_ITEMS) as {
    '@type': string;
    mainEntity: Array<{ '@type': string; name: string; acceptedAnswer: { text: string } }>;
  };
  assert.equal(schema['@type'], 'FAQPage');
  assert.equal(schema.mainEntity.length, FAQ_ITEMS.length);
  assert.equal(schema.mainEntity[0]['@type'], 'Question');
  assert.ok(schema.mainEntity[0].acceptedAnswer.text.length > 20);
});

test('buildWebAppSchema and buildGuideSchema output expected structured data fields', () => {
  const appSchema = buildWebAppSchema('https://foliodraft.example/') as {
    '@type': string;
    name: string;
  };
  assert.equal(appSchema['@type'], 'WebApplication');
  assert.equal(appSchema.name, 'FolioDraft');

  const guideSchema = buildGuideSchema(
    RESUME_GUIDES[0],
    'https://foliodraft.example/?view=guides&guide=resume-vs-cv-guide',
  ) as {
    '@type': string;
    headline: string;
  };
  assert.equal(guideSchema['@type'], 'Article');
  assert.equal(guideSchema.headline, RESUME_GUIDES[0].title);
});
