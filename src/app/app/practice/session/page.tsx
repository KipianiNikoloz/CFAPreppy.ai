import { createPracticeSet, InventoryError } from "@/lib/practice/sampler";
import type { Difficulty } from "@/lib/domain/types";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { PageGrid, Stack } from "@/components/surface";

export default async function PracticeSessionPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const count = Number(params.count ?? 20);
  const topic = typeof params.topic === "string" && params.topic.length > 0 ? params.topic : undefined;
  const difficulty = typeof params.difficulty === "string" && params.difficulty.length > 0 ? (params.difficulty as Difficulty) : undefined;
  const seed = typeof params.seed === "string" ? params.seed : "today-focus";

  const result = (() => {
    try {
      return {
        ok: true as const,
        set: createPracticeSet({
          seed,
          count,
          topicId: topic,
          difficulty,
          mode: topic ? "topic" : "stratified",
        }),
      };
    } catch (error) {
      return {
        ok: false as const,
        message: error instanceof InventoryError ? error.message : "Practice generation failed.",
      };
    }
  })();

  if (!result.ok) {
    return (
      <Card>
        <CardHeader>
          <CardDescription>Constraint failure</CardDescription>
          <CardTitle>Insufficient inventory</CardTitle>
        </CardHeader>
        <CardContent className="text-sm text-muted-foreground">{result.message}</CardContent>
      </Card>
    );
  }

  const { set } = result;

  return (
    <PageGrid>
      <Stack>
        <Card>
          <CardHeader>
            <CardDescription>Practice session</CardDescription>
            <CardTitle>{set.questions.length} reviewed questions</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            {set.questions.slice(0, 12).map((question, index) => (
              <div key={question.id} className="rounded-md border border-border bg-secondary/40 p-4">
                <div className="flex items-start justify-between gap-3">
                  <p className="text-sm font-medium">Question {index + 1}</p>
                  <Badge variant="secondary">{question.difficulty}</Badge>
                </div>
                <p className="mt-3 text-sm leading-6">{question.stem}</p>
                <div className="mt-3 grid gap-2">
                  {question.choices.map((choice) => (
                    <div key={choice.id} className="rounded-md border border-border p-3 text-sm">
                      {choice.id}. {choice.text}
                    </div>
                  ))}
                </div>
                <details className="mt-3 text-sm">
                  <summary className="cursor-pointer text-primary">Show explanation</summary>
                  <p className="mt-2 text-muted-foreground">{question.explanation}</p>
                </details>
              </div>
            ))}
          </CardContent>
        </Card>
      </Stack>
      <Stack>
        <Card>
          <CardHeader>
            <CardDescription>Distribution preview</CardDescription>
            <CardTitle>Topic allocation</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-2">
            {set.distribution.map((allocation) => (
              <div key={allocation.topicId} className="flex items-center justify-between text-sm">
                <span>{allocation.label}</span>
                <Badge variant="outline">{allocation.count}</Badge>
              </div>
            ))}
          </CardContent>
        </Card>
      </Stack>
    </PageGrid>
  );
}
