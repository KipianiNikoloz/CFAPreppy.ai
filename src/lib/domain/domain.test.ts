import { describe, expect, it } from "vitest";
import { curriculumTopics } from "@/lib/domain/curriculum";
import { questionBank } from "@/lib/question-bank/questions";

describe("domain seed data", () => {
  it("keeps v1 scoped to CFA Level I topic inventory", () => {
    expect(curriculumTopics).toHaveLength(10);
    expect(curriculumTopics.every((topic) => topic.modules.length > 0)).toBe(true);
  });

  it("only seeds reviewed owned or approved questions", () => {
    expect(questionBank.length).toBeGreaterThanOrEqual(180);
    expect(questionBank.every((question) => question.status === "approved")).toBe(true);
    expect(questionBank.every((question) => question.provenance.sourceId.length > 0)).toBe(true);
  });
});
