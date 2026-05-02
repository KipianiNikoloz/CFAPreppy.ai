import Link from "next/link";
import { FlagIcon, TimerIcon } from "lucide-react";
import { createMockExam } from "@/lib/exam/mock-exam";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { PageGrid, Stack } from "@/components/surface";

export default async function MockSessionPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const seed = typeof params.seed === "string" ? params.seed : "readiness-mock";
  const sessionNumber = params.session === "2" ? 2 : 1;
  const exam = createMockExam(seed);
  const session = exam.sessions[sessionNumber - 1];

  return (
    <PageGrid>
      <Stack>
        <Card>
          <CardHeader>
            <div className="flex items-start justify-between gap-3">
              <div>
                <CardDescription>Mock exam session {sessionNumber}</CardDescription>
                <CardTitle>Question snapshot</CardTitle>
              </div>
              <Badge>
                <TimerIcon data-icon="inline-start" />
                135:00
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            {session.questions.slice(0, 8).map((question, index) => (
              <div key={question.id} className="rounded-md border border-border bg-secondary/40 p-4">
                <div className="flex items-center justify-between gap-3">
                  <p className="text-sm font-medium">Question {index + 1}</p>
                  <Button variant="outline" size="sm">
                    <FlagIcon data-icon="inline-start" />
                    Flag
                  </Button>
                </div>
                <p className="mt-3 text-sm leading-6">{question.stem}</p>
                <div className="mt-3 grid gap-2">
                  {question.choices.map((choice) => (
                    <button key={choice.id} className="rounded-md border border-border p-3 text-left text-sm transition-colors hover:bg-secondary">
                      {choice.id}. {choice.text}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </Stack>
      <Stack>
        <Card>
          <CardHeader>
            <CardDescription>Navigator</CardDescription>
            <CardTitle>90-question session</CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-6 gap-2">
            {session.questions.slice(0, 90).map((question, index) => (
              <div key={question.id} className="flex size-9 items-center justify-center rounded-md border border-border bg-secondary text-xs">
                {index + 1}
              </div>
            ))}
          </CardContent>
        </Card>
        <Button asChild>
          <Link href="/app/analytics">Submit and view analytics</Link>
        </Button>
      </Stack>
    </PageGrid>
  );
}
