import { describe, expect, it } from "vitest";
import { createMockExam } from "@/lib/exam/mock-exam";
import { createPracticeSet } from "@/lib/practice/sampler";

describe("deterministic sampling", () => {
  it("returns the same practice set for the same seed and filters", () => {
    const first = createPracticeSet({ seed: "alpha", count: 12, topicId: "ethics" });
    const second = createPracticeSet({ seed: "alpha", count: 12, topicId: "ethics" });

    expect(first.questions.map((question) => question.id)).toEqual(
      second.questions.map((question) => question.id),
    );
  });

  it("creates a strict Level I mock exam split into two timed sessions", () => {
    const exam = createMockExam("mock-alpha");

    expect(exam.totalQuestions).toBe(180);
    expect(exam.sessions).toHaveLength(2);
    expect(exam.sessions[0].questions).toHaveLength(90);
    expect(exam.sessions[1].questions).toHaveLength(90);
    expect(exam.sessions.every((session) => session.durationMinutes === 135)).toBe(true);
  });
});
