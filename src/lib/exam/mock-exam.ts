import type { MockExam } from "@/lib/domain/types";
import { createPracticeSet } from "@/lib/practice/sampler";

export function createMockExam(seed: string): MockExam {
  const practiceSet = createPracticeSet({
    seed,
    count: 180,
    mode: "stratified",
  });

  return {
    id: `mock-${seed}`,
    seed,
    totalQuestions: 180,
    distribution: practiceSet.distribution,
    sessions: [
      {
        sessionNumber: 1,
        durationMinutes: 135,
        questions: practiceSet.questions.slice(0, 90),
      },
      {
        sessionNumber: 2,
        durationMinutes: 135,
        questions: practiceSet.questions.slice(90, 180),
      },
    ],
  };
}
