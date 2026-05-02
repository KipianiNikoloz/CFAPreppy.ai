import { describe, expect, it } from "vitest";
import { validateImportCandidate } from "@/lib/importer/importer";

const candidate = {
  sourceId: "owned-seed-bank",
  url: "https://local.cfa-preppy/imports/q1.json",
  stem: "Which action best satisfies the reviewed standard?",
  choices: ["Apply the rule", "Ignore provenance", "Publish immediately"],
  correctChoiceIndex: 0,
  explanation: "The reviewed rule must be applied to the stated facts.",
  topicId: "ethics",
  losId: "ethics-m1-1",
};

describe("import candidate validation", () => {
  it("requires allowlisted sources", () => {
    const result = validateImportCandidate({ ...candidate, sourceId: "unknown" });
    expect(result.ok).toBe(false);
  });

  it("keeps valid imports in candidate review state", () => {
    const result = validateImportCandidate(candidate);
    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.status).toBe("candidate");
      expect(result.reviewRequired).toBe(true);
    }
  });
});
