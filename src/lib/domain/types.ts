export type Difficulty = "easy" | "medium" | "hard";
export type QuestionStatus = "candidate" | "approved" | "rejected";
export type UserRole = "learner" | "admin";

export type CurriculumTopic = {
  id: string;
  name: string;
  shortName: string;
  weightMin: number;
  weightMax: number;
  modules: LearningModule[];
};

export type LearningModule = {
  id: string;
  topicId: string;
  title: string;
  los: LearningOutcome[];
};

export type LearningOutcome = {
  id: string;
  moduleId: string;
  code: string;
  text: string;
};

export type Formula = {
  id: string;
  topicId: string;
  label: string;
  expression: string;
  note: string;
};

export type Provenance = {
  sourceId: string;
  sourceName: string;
  license: "owned" | "approved";
  parserVersion: string;
  contentHash: string;
  reviewedAt: string;
};

export type QuestionChoice = {
  id: "A" | "B" | "C";
  text: string;
};

export type Question = {
  id: string;
  version: number;
  curriculumVersion: string;
  topicId: string;
  moduleId: string;
  losId: string;
  difficulty: Difficulty;
  status: QuestionStatus;
  active: boolean;
  stem: string;
  choices: QuestionChoice[];
  correctChoiceId: QuestionChoice["id"];
  explanation: string;
  formulaIds: string[];
  provenance: Provenance;
};

export type PracticeRequest = {
  seed: string;
  count: number;
  topicId?: string;
  difficulty?: Difficulty;
  mode?: "topic" | "stratified" | "review";
};

export type PracticeSet = {
  id: string;
  seed: string;
  questions: Question[];
  distribution: TopicAllocation[];
};

export type TopicAllocation = {
  topicId: string;
  label: string;
  count: number;
  weight: number;
};

export type ResponseRecord = {
  questionId: string;
  selectedChoiceId: QuestionChoice["id"];
  confidence: 1 | 2 | 3 | 4 | 5;
  secondsSpent: number;
  flagged?: boolean;
};

export type ScoreSummary = {
  correct: number;
  total: number;
  accuracy: number;
  byTopic: Array<TopicAllocation & { correct: number; accuracy: number }>;
};

export type MockExam = {
  id: string;
  seed: string;
  totalQuestions: 180;
  sessions: MockExamSession[];
  distribution: TopicAllocation[];
};

export type MockExamSession = {
  sessionNumber: 1 | 2;
  durationMinutes: 135;
  questions: Question[];
};

export type MasterySnapshot = {
  topicId: string;
  label: string;
  mastery: number;
  confidenceGap: number;
  recommendation: string;
};

export type ReviewQueueItem = {
  question: Question;
  reason: string;
  priority: number;
};
