// Pathway finder logic. Pure functions, so the recommendation can be checked without a browser.
import { consult, finder, services } from '../data/site';

export type Answers = { goal?: string; stage?: string; timeline?: string };
export type Stage = keyof typeof finder.advice;
export type Timeline = keyof typeof finder.timelineNote;

export interface Recommendation {
  service: (typeof services)[number];
  advice: string;
  timeline: string;
  interest: string;
  summary: string;
}

export function recommend(a: Required<Answers>): Recommendation {
  const service = services.find((s) => s.key === a.goal);
  const advice = finder.advice[a.stage as Stage];
  const timeline = finder.timelineNote[a.timeline as Timeline];
  const interest = consult.interestByService[a.goal];
  if (!service || !advice || !timeline || !interest) {
    throw new Error(`Unknown pathway answers: ${JSON.stringify(a)}`);
  }
  const label = (q: (typeof finder.questions)[number], v: string) =>
    q.options.find((o) => o.value === v)?.label ?? v;
  const [qGoal, qStage, qTime] = finder.questions;
  const summary = `Pathway finder: ${label(qGoal, a.goal)}; ${label(qStage, a.stage)}; ${label(qTime, a.timeline)}. Suggested: ${service.title}.`;
  return { service, advice, timeline, interest, summary };
}
