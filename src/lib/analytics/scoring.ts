import { getTopic } from "@/lib/domain/curriculum";
import type { MasterySnapshot, Question, ResponseRecord, ReviewQueueItem, ScoreSummary } from "@/lib/domain/types";

export function scoreResponses(questions: Question[], responses: ResponseRecord[]): ScoreSummary {
  const responseMap = new Map(responses.map((response) => [response.questionId, response]));
  const correct = questions.filter((question) => responseMap.get(question.id)?.selectedChoiceId === question.correctChoiceId).length;

  const byTopic = questions.reduce<ScoreSummary["byTopic"]>((rows, question) => {
    const topic = getTopic(question.topicId);
    const existing = rows.find((row) => row.topicId === question.topicId);
    const isCorrect = responseMap.get(question.id)?.selectedChoiceId === question.correctChoiceId;
    if (existing) {
      existing.count += 1;
      existing.correct += isCorrect ? 1 : 0;
      existing.accuracy = Math.round((existing.correct / existing.count) * 100);
      return rows;
    }

    rows.push({
      topicId: question.topicId,
      label: topic?.shortName ?? question.topicId,
      count: 1,
      weight: topic ? (topic.weightMin + topic.weightMax) / 2 : 0,
      correct: isCorrect ? 1 : 0,
      accuracy: isCorrect ? 100 : 0,
    });
    return rows;
  }, []);

  return {
    correct,
    total: questions.length,
    accuracy: questions.length === 0 ? 0 : Math.round((correct / questions.length) * 100),
    byTopic,
  };
}

export function buildMasterySnapshots(score: ScoreSummary): MasterySnapshot[] {
  return score.byTopic
    .map((topic) => {
      const mastery = Math.round(topic.accuracy * 0.75 + Math.min(topic.count, 20));
      const confidenceGap = Math.max(0, 78 - mastery);
      return {
        topicId: topic.topicId,
        label: topic.label,
        mastery: Math.min(100, mastery),
        confidenceGap,
        recommendation:
          mastery < 65
            ? "Read the guide section, then drill reviewed questions."
            : "Use timed practice and flag confidence gaps.",
      };
    })
    .sort((left, right) => left.mastery - right.mastery);
}

export function buildReviewQueue(questions: Question[], responses: ResponseRecord[]): ReviewQueueItem[] {
  const responseMap = new Map(responses.map((response) => [response.questionId, response]));

  return questions
    .map((question) => {
      const response = responseMap.get(question.id);
      const missed = response?.selectedChoiceId !== question.correctChoiceId;
      const lowConfidence = (response?.confidence ?? 3) <= 2;
      const priority = (missed ? 60 : 0) + (lowConfidence ? 25 : 0) + (response?.flagged ? 20 : 0);

      return {
        question,
        reason: missed ? "Missed question" : lowConfidence ? "Low-confidence answer" : "Flagged for review",
        priority,
      };
    })
    .filter((item) => item.priority > 0)
    .sort((left, right) => right.priority - left.priority);
}
