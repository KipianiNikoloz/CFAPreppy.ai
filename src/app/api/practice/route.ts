import { NextResponse, type NextRequest } from "next/server";
import type { Difficulty } from "@/lib/domain/types";
import { createPracticeSet, InventoryError } from "@/lib/practice/sampler";

export function GET(request: NextRequest) {
  const topicId = request.nextUrl.searchParams.get("topic") || undefined;
  const difficulty = (request.nextUrl.searchParams.get("difficulty") || undefined) as Difficulty | undefined;
  const count = Number(request.nextUrl.searchParams.get("count") ?? 20);
  const seed = request.nextUrl.searchParams.get("seed") ?? "api-practice";

  try {
    const set = createPracticeSet({
      topicId,
      difficulty,
      count,
      seed,
      mode: topicId ? "topic" : "stratified",
    });
    return NextResponse.json({
      id: set.id,
      questions: set.questions.map((question) => question.id),
      distribution: set.distribution,
    });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof InventoryError ? error.message : "Practice generation failed." },
      { status: 422 },
    );
  }
}
