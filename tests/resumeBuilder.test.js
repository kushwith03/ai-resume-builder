import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateATSScore } from '../src/services/atsService.js';
import { formatUrl, normalizeUrl, getInferredLabel } from '../src/utils/resumeHelpers.js';

test('calculateATSScore computes matching and missing JD keywords', () => {
  const resume = {
    summary: 'Software Engineer skilled in Java, Spring Boot, PostgreSQL, and React.',
    skills: [{ category: 'Backend', skills: 'Java, Spring Boot, Redis' }],
  };
  const jd = 'Looking for a Java Spring Boot developer with PostgreSQL and Docker experience.';
  const result = calculateATSScore(resume, jd);

  assert.ok(result.score > 0 && result.score < 100);
  assert.ok(result.matchingKeywords.includes('java'));
  assert.ok(result.matchingKeywords.includes('postgresql'));
  assert.ok(result.missingKeywords.includes('docker'));
});

test('calculateATSScore returns zero score when JD or resume is empty', () => {
  assert.deepEqual(calculateATSScore(null, 'Java developer'), {
    score: 0,
    matchingKeywords: [],
    missingKeywords: [],
  });
  assert.deepEqual(calculateATSScore({ summary: 'Java' }, ''), {
    score: 0,
    matchingKeywords: [],
    missingKeywords: [],
  });
});

test('resumeHelpers formatUrl, normalizeUrl, and getInferredLabel work cleanly', () => {
  assert.equal(formatUrl('https://github.com/kushwith03/'), 'github.com/kushwith03');
  assert.equal(normalizeUrl('github.com/kushwith03'), 'https://github.com/kushwith03');
  assert.equal(normalizeUrl('[GitHub](https://github.com/kushwith03)'), 'https://github.com/kushwith03');
  assert.equal(normalizeUrl(''), null);
  assert.equal(getInferredLabel('https://leetcode.com/u/kushwith_03/'), 'Link');
  assert.equal(getInferredLabel('https://linkedin.com/in/kushwith03'), 'LinkedIn');
  assert.equal(getInferredLabel('https://rkhushwith-portfolio.vercel.app'), 'Portfolio');
});
