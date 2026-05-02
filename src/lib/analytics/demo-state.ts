import { questionBank } from "@/lib/question-bank/questions";
import type { ResponseRecord } from "@/lib/domain/types";
import { scoreResponses, buildMasterySnapshots, buildReviewQueue } from "@/lib/analytics/scoring";

export const demoResponses: ResponseRecord[] = questionBank.slice(0, 80).map((question, index) => ({
  questionId: question.id,
  selectedChoiceId: index % 4 === 0 ? "A" : question.correctChoiceId,
  confidence: ((index % 5) + 1) as ResponseRecord["confidence"],
  secondsSpent: 58 + (index % 50),
  flagged: index % 9 === 0,
}));

export function getDemoAnalytics() {
  const questions = questionBank.slice(0, 80);
  const score = scoreResponses(questions, demoResponses);
  const mastery = buildMasterySnapshots(score);
  const reviewQueue = buildReviewQueue(questions, demoResponses);

  return {
    score,
    mastery,
    reviewQueue,
    studyMinutes: 142,
    streakDays: 6,
    examDate: "2026-08-22",
  };
}
