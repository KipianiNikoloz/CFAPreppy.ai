import Link from "next/link";
import { createMockExam } from "@/lib/exam/mock-exam";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { PageGrid, Stack } from "@/components/surface";

export default function MockPage() {
  const exam = createMockExam("readiness-mock");

  return (
    <PageGrid>
      <Stack>
        <Card>
          <CardHeader>
            <CardDescription>Full mock generator</CardDescription>
            <CardTitle>Strict Level I simulation</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-4 md:grid-cols-3">
            <div className="rounded-md border border-border bg-secondary/45 p-4">
              <p className="text-sm text-muted-foreground">Total questions</p>
              <p className="mt-2 text-2xl font-semibold">{exam.totalQuestions}</p>
            </div>
            <div className="rounded-md border border-border bg-secondary/45 p-4">
              <p className="text-sm text-muted-foreground">Sessions</p>
              <p className="mt-2 text-2xl font-semibold">2 x 90</p>
            </div>
            <div className="rounded-md border border-border bg-secondary/45 p-4">
              <p className="text-sm text-muted-foreground">Timer</p>
              <p className="mt-2 text-2xl font-semibold">135m</p>
            </div>
            <div className="md:col-span-3">
              <Button asChild>
                <Link href="/app/mock/session?seed=readiness-mock&session=1">Start session 1</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </Stack>
      <Stack>
        <Card>
          <CardHeader>
            <CardDescription>Blueprint allocation</CardDescription>
            <CardTitle>Generated snapshot</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-2">
            {exam.distribution.map((allocation) => (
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
