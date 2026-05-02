import { getDemoAnalytics } from "@/lib/analytics/demo-state";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { TopicBars } from "@/components/topic-bars";
import { PageGrid, Stack } from "@/components/surface";

export default function AnalyticsPage() {
  const analytics = getDemoAnalytics();

  return (
    <PageGrid>
      <Stack>
        <Card>
          <CardHeader>
            <CardDescription>Exam readiness</CardDescription>
            <CardTitle>{analytics.score.accuracy}% current score estimate</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-4 md:grid-cols-3">
            <div className="rounded-md border border-border bg-secondary/45 p-4">
              <p className="text-sm text-muted-foreground">Correct</p>
              <p className="mt-2 text-2xl font-semibold">{analytics.score.correct}/{analytics.score.total}</p>
            </div>
            <div className="rounded-md border border-border bg-secondary/45 p-4">
              <p className="text-sm text-muted-foreground">Study time</p>
              <p className="mt-2 text-2xl font-semibold">{analytics.studyMinutes}m</p>
            </div>
            <div className="rounded-md border border-border bg-secondary/45 p-4">
              <p className="text-sm text-muted-foreground">Review queue</p>
              <p className="mt-2 text-2xl font-semibold">{analytics.reviewQueue.length}</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardDescription>Mastery snapshots</CardDescription>
            <CardTitle>What to study next</CardTitle>
          </CardHeader>
          <CardContent>
            <TopicBars rows={analytics.mastery} />
          </CardContent>
        </Card>
      </Stack>
      <Stack>
        <Card>
          <CardHeader>
            <CardDescription>Recommendations</CardDescription>
            <CardTitle>Next blocks</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-3">
            {analytics.mastery.slice(0, 4).map((row) => (
              <div key={row.topicId} className="rounded-md border border-border bg-secondary/45 p-3">
                <p className="text-sm font-medium">{row.label}</p>
                <p className="mt-1 text-xs text-muted-foreground">{row.recommendation}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      </Stack>
    </PageGrid>
  );
}
