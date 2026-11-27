import test from 'node:test';
import assert from 'node:assert/strict';
import { generateCareerTrajectory } from './trajectory';
import { DEMO_ANALYSIS_FIXTURE } from '../mocks/fixtures';

test('generateCareerTrajectory generates tailored projects and certifications', () => {
  const result = generateCareerTrajectory(DEMO_ANALYSIS_FIXTURE);

  assert.ok(result.currentTier.title);
  assert.ok(result.bridgeProjects.length >= 2);
  assert.ok(result.certifications.length >= 2);
  assert.ok(result.compensationBands.length === 3);
  assert.ok(result.negotiationTalkingPoints.length > 0);
  const firstProj = result.bridgeProjects[0];
  assert.ok(firstProj.title);
  assert.ok(firstProj.bridgesSkill);
  assert.ok(firstProj.resumeBulletToUnlock);
  assert.ok(firstProj.architecture.length > 0);
  assert.equal(result.compensationBands[0].percentile, 'P50');
  assert.equal(result.compensationBands[2].percentile, 'P90');
});
