import Link from "next/link";
import { getDemoAnalytics } from "@/lib/analytics/demo-state";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function ReviewPage() {
  const { reviewQueue } = getDemoAnalytics();

  return (
    <Card>
      <CardHeader>
        <CardDescription>Review center</CardDescription>
        <CardTitle>Prioritized weak items</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-3">
        {reviewQueue.slice(0, 12).map((item) => (
          <div key={item.question.id} className="rounded-md border border-border bg-secondary/45 p-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-sm font-medium">{item.reason}</p>
                <p className="mt-1 text-sm text-muted-foreground">{item.question.stem}</p>
              </div>
              <Badge variant="outline">P{item.priority}</Badge>
            </div>
          </div>
        ))}
        <Button asChild>
          <Link href="/app/practice/session?count=20&seed=review-mode">Start review-mode practice</Link>
        </Button>
      </CardContent>
    </Card>
  );
}
