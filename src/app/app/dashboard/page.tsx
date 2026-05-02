import Link from "next/link";
import { CalendarClockIcon, CheckCircle2Icon, LibraryIcon, SigmaIcon, TargetIcon } from "lucide-react";
import { getDemoAnalytics } from "@/lib/analytics/demo-state";
import { formulas } from "@/lib/domain/curriculum";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { PageGrid, Stack } from "@/components/surface";
import { TopicBars } from "@/components/topic-bars";

export default function DashboardPage() {
  const analytics = getDemoAnalytics();
  const weakest = analytics.mastery.slice(0, 3);

  return (
    <PageGrid>
      <Stack>
        <section className="grid gap-4 md:grid-cols-3">
          <Card>
            <CardHeader>
              <CardDescription>Readiness</CardDescription>
              <CardTitle>{analytics.score.accuracy}%</CardTitle>
            </CardHeader>
            <CardContent>
              <Progress value={analytics.score.accuracy} />
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardDescription>Review Queue</CardDescription>
              <CardTitle>{analytics.reviewQueue.length} items</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              Highest priority: {analytics.reviewQueue[0]?.question.id ?? "none"}
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardDescription>Study Streak</CardDescription>
              <CardTitle>{analytics.streakDays} days</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              {analytics.studyMinutes} focused minutes this week
            </CardContent>
          </Card>
        </section>

        <Card>
          <CardHeader>
            <div className="flex items-start justify-between gap-3">
              <div>
                <CardDescription>Next study block</CardDescription>
                <CardTitle>{weakest[0]?.label ?? "Ethics"} recovery drill</CardTitle>
              </div>
              <Badge>Priority</Badge>
            </div>
          </CardHeader>
          <CardContent className="grid gap-3 md:grid-cols-3">
            {[
              { title: "Read", description: weakest[0]?.recommendation ?? "Review the guide.", icon: LibraryIcon, href: "/app/study" },
              { title: "Drill", description: "Generate 20 reviewed questions.", icon: TargetIcon, href: "/app/practice" },
              { title: "Time", description: "Check mock session pacing.", icon: CalendarClockIcon, href: "/app/mock" },
            ].map((block) => (
              <Link key={block.title} href={block.href} className="rounded-md border border-border bg-secondary/50 p-4 transition-colors hover:bg-secondary">
                <div className="flex items-center justify-between gap-3">
                  <block.icon data-icon />
                  <Badge variant="secondary">Open</Badge>
                </div>
                <h2 className="mt-4 text-sm font-semibold">{block.title}</h2>
                <p className="mt-1 text-sm text-muted-foreground">{block.description}</p>
              </Link>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardDescription>Topic readiness</CardDescription>
            <CardTitle>Weak-area map</CardTitle>
          </CardHeader>
          <CardContent>
            <TopicBars rows={analytics.mastery.slice(0, 6)} />
          </CardContent>
        </Card>
      </Stack>

      <Stack>
        <Card>
          <CardHeader>
            <CardDescription>Session status</CardDescription>
            <CardTitle>Today&apos;s plan</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-3">
            <div className="flex items-center gap-3 rounded-md border border-border bg-secondary/50 p-3">
              <CheckCircle2Icon data-icon />
              <div>
                <p className="text-sm font-medium">Guide release loaded</p>
                <p className="text-xs text-muted-foreground">Level I only</p>
              </div>
            </div>
            <div className="flex items-center gap-3 rounded-md border border-border bg-secondary/50 p-3">
              <TargetIcon data-icon />
              <div>
                <p className="text-sm font-medium">Bank-first practice</p>
                <p className="text-xs text-muted-foreground">Reviewed questions only</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardDescription>Formula desk</CardDescription>
            <CardTitle>Active references</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-3">
            {formulas.slice(0, 3).map((formula) => (
              <div key={formula.id} className="rounded-md border border-border bg-muted/35 p-3">
                <div className="flex items-center gap-2 text-sm font-medium">
                  <SigmaIcon data-icon />
                  {formula.label}
                </div>
                <p className="mt-2 font-mono text-sm">{formula.expression}</p>
              </div>
            ))}
          </CardContent>
        </Card>

        <Button asChild>
          <Link href="/app/onboarding">Update study profile</Link>
        </Button>
      </Stack>
    </PageGrid>
  );
}
