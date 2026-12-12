// Unit tests for the pathway finder logic (src/lib/finder.ts). No browser needed.
// Every goal × stage × timeline combination (4 × 3 × 3 = 36) must produce a complete recommendation.
import { test, expect } from '@playwright/test';
import { consult, finder, services } from '../src/data/site';
import { recommend } from '../src/lib/finder';

const goals = finder.questions[0].options.map((o) => o.value);
const stages = finder.questions[1].options.map((o) => o.value);
const timelines = finder.questions[2].options.map((o) => o.value);

test.describe('recommend(): every answer combination', () => {
  for (const goal of goals) {
    for (const stage of stages) {
      for (const timeline of timelines) {
        test(`${goal} / ${stage} / ${timeline}`, () => {
          const rec = recommend({ goal, stage, timeline });
          const service = services.find((s) => s.key === goal)!;

          expect(rec.service).toBe(service);
          expect(rec.advice).toBe(finder.advice[stage as keyof typeof finder.advice]);
          expect(rec.timeline).toBe(finder.timelineNote[timeline as keyof typeof finder.timelineNote]);
          expect(rec.interest).toBe(consult.interestByService[goal]);
          expect(consult.interests).toContain(rec.interest);
          expect(rec.summary).toContain(service.title);
          expect(rec.summary).toContain('Pathway finder:');
        });
      }
    }
  }

  test('every goal maps to a service and a form interest', () => {
    expect(goals.length).toBe(4);
    for (const goal of goals) {
      expect(services.some((s) => s.key === goal)).toBe(true);
      expect(consult.interestByService[goal]).toBeTruthy();
    }
  });

  test('unknown or missing answers throw instead of guessing', () => {
    expect(() => recommend({ goal: 'nope', stage: 'ready', timeline: 'soon' })).toThrow();
    expect(() => recommend({ goal: 'study', stage: 'ready', timeline: 'never' })).toThrow();
  });
});
