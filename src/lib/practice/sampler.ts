import { curriculumTopics, getTopic, midpointWeight } from "@/lib/domain/curriculum";
import type { PracticeRequest, PracticeSet, Question, TopicAllocation } from "@/lib/domain/types";
import { eligibleQuestions } from "@/lib/question-bank/questions";
import { shuffleDeterministic } from "@/lib/practice/random";

export class InventoryError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "InventoryError";
  }
}

export function allocateByBlueprint(count: number): TopicAllocation[] {
  const totalWeight = curriculumTopics.reduce((sum, topic) => sum + midpointWeight(topic), 0);
  const base = curriculumTopics.map((topic) => {
    const exact = (midpointWeight(topic) / totalWeight) * count;
    return {
      topicId: topic.id,
      label: topic.shortName,
      count: Math.floor(exact),
      weight: midpointWeight(topic),
      remainder: exact - Math.floor(exact),
    };
  });

  let remaining = count - base.reduce((sum, allocation) => sum + allocation.count, 0);
  const byRemainder = [...base].sort((left, right) => right.remainder - left.remainder);
  for (const allocation of byRemainder) {
    if (remaining <= 0) break;
    allocation.count += 1;
    remaining -= 1;
  }

  return base.map((allocation) => ({
    topicId: allocation.topicId,
    label: allocation.label,
    count: allocation.count,
    weight: allocation.weight,
  }));
}

function filterInventory(request: PracticeRequest) {
  return eligibleQuestions().filter((question) => {
    if (request.topicId && question.topicId !== request.topicId) return false;
    if (request.difficulty && question.difficulty !== request.difficulty) return false;
    return true;
  });
}

export function createPracticeSet(request: PracticeRequest): PracticeSet {
  const count = Math.min(Math.max(request.count, 1), 180);
  const inventory = filterInventory({ ...request, count });

  if (request.mode === "stratified" && !request.topicId) {
    const distribution = allocateByBlueprint(count);
    const selected: Question[] = [];

    for (const allocation of distribution) {
      const topicInventory = shuffleDeterministic(
        inventory.filter((question) => question.topicId === allocation.topicId),
        `${request.seed}:${allocation.topicId}`,
      );
      if (topicInventory.length < allocation.count) {
        throw new InventoryError(`Insufficient reviewed inventory for ${allocation.label}.`);
      }
      selected.push(...topicInventory.slice(0, allocation.count));
    }

    return {
      id: `practice-${request.seed}-${count}`,
      seed: request.seed,
      questions: shuffleDeterministic(selected, `${request.seed}:final`),
      distribution,
    };
  }

  if (inventory.length < count) {
    const topicName = request.topicId ? getTopic(request.topicId)?.shortName ?? request.topicId : "all topics";
    throw new InventoryError(`Need ${count} reviewed questions for ${topicName}; only ${inventory.length} are available.`);
  }

  const selected = shuffleDeterministic(inventory, request.seed).slice(0, count);
  const distribution = selected.reduce<TopicAllocation[]>((allocations, question) => {
    const existing = allocations.find((allocation) => allocation.topicId === question.topicId);
    if (existing) {
      existing.count += 1;
      return allocations;
    }

    const topic = getTopic(question.topicId);
    allocations.push({
      topicId: question.topicId,
      label: topic?.shortName ?? question.topicId,
      count: 1,
      weight: topic ? midpointWeight(topic) : 0,
    });
    return allocations;
  }, []);

  return {
    id: `practice-${request.seed}-${count}`,
    seed: request.seed,
    questions: selected,
    distribution,
  };
}
