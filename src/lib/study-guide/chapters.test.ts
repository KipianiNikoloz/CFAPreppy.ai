import { describe, expect, it } from "vitest";
import { curriculumTopics, CURRICULUM_VERSION } from "@/lib/domain/curriculum";
import { guideChapters, validateGuideCoverage } from "@/lib/study-guide/chapters";

describe("study guide corpus", () => {
  it("loads MDX-backed chapters for the active Level I curriculum", () => {
    expect(guideChapters).toHaveLength(curriculumTopics.length);
    expect(guideChapters.every((chapter) => chapter.curriculumVersion === CURRICULUM_VERSION)).toBe(true);
  });

  it("covers every current topic and learning outcome", () => {
    const coverage = validateGuideCoverage();

    expect(coverage.ok).toBe(true);
    expect(coverage.missingTopics).toEqual([]);
    expect(coverage.missingLos).toEqual([]);
    expect(coverage.invalidChapters).toEqual([]);
  });

  it("keeps each chapter semantically useful for web and PDF releases", () => {
    for (const chapter of guideChapters) {
      expect(chapter.blocks.some((block) => block.type === "heading")).toBe(true);
      expect(chapter.blocks.some((block) => block.type === "formula" || block.type === "example")).toBe(true);
      expect(chapter.blocks.some((block) => block.type === "trap")).toBe(true);
      expect(chapter.blocks.some((block) => block.type === "takeaway")).toBe(true);
      expect(chapter.blocks.some((block) => block.type === "practice")).toBe(true);
    }
  });
});
