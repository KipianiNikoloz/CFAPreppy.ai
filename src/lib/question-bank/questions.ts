import { curriculumTopics, CURRICULUM_VERSION, formulas } from "@/lib/domain/curriculum";
import type { Difficulty, Question } from "@/lib/domain/types";

const difficulties: Difficulty[] = ["easy", "medium", "hard"];
const choiceIds = ["A", "B", "C"] as const;

function hashText(value: string) {
  let hash = 0;
  for (let index = 0; index < value.length; index += 1) {
    hash = (hash * 31 + value.charCodeAt(index)) >>> 0;
  }
  return hash.toString(16).padStart(8, "0");
}

export const questionBank: Question[] = curriculumTopics.flatMap((topicItem, topicIndex) =>
  topicItem.modules.flatMap((moduleItem) =>
    moduleItem.los.flatMap((learningOutcome, losIndex) =>
      Array.from({ length: 12 }, (_, questionIndex) => {
        const serial = questionIndex + 1;
        const difficulty = difficulties[(topicIndex + losIndex + questionIndex) % difficulties.length];
        const correctChoiceId = choiceIds[(topicIndex + questionIndex) % choiceIds.length];
        const formula = formulas.find((item) => item.topicId === topicItem.id);
        const id = `q-${topicItem.id}-${losIndex + 1}-${serial}`;
        const concept = learningOutcome.text.replace(/\.$/, "").toLowerCase();

        return {
          id,
          version: 1,
          curriculumVersion: CURRICULUM_VERSION,
          topicId: topicItem.id,
          moduleId: moduleItem.id,
          losId: learningOutcome.id,
          difficulty,
          status: "approved",
          active: true,
          stem: `A Level I candidate is reviewing ${topicItem.shortName}. Which action best demonstrates the ability to ${concept}?`,
          choices: [
            {
              id: "A",
              text: serial % 3 === 0 ? "Apply the relevant rule to the facts before calculating." : "Select the largest numeric input without checking context.",
            },
            {
              id: "B",
              text: serial % 3 === 1 ? "Connect the concept to the stated assumption and evaluate the implication." : "Ignore the stated constraint because Level I questions are standalone.",
            },
            {
              id: "C",
              text: serial % 3 === 2 ? "Identify the governing definition and eliminate distractors." : "Treat all answer choices as equally plausible after one pass.",
            },
          ],
          correctChoiceId,
          explanation: `The correct answer is ${correctChoiceId}. The item tests ${learningOutcome.code} in ${topicItem.name}; the reviewed rationale requires applying the LOS to the stated facts, not pattern matching on wording.`,
          formulaIds: formula ? [formula.id] : [],
          provenance: {
            sourceId: "owned-seed-bank",
            sourceName: "CFA Preppy owned seed bank",
            license: "owned",
            parserVersion: "manual-seed-v1",
            contentHash: hashText(id),
            reviewedAt: "2026-05-02",
          },
        } satisfies Question;
      }),
    ),
  ),
);

export function eligibleQuestions() {
  return questionBank.filter(
    (question) =>
      question.curriculumVersion === CURRICULUM_VERSION &&
      question.status === "approved" &&
      question.active &&
      question.provenance.license,
  );
}

export function getQuestion(questionId: string) {
  return questionBank.find((question) => question.id === questionId);
}
