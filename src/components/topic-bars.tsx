import { Progress } from "@/components/ui/progress";
import type { MasterySnapshot } from "@/lib/domain/types";

export function TopicBars({ rows }: { rows: MasterySnapshot[] }) {
  return (
    <div className="flex flex-col gap-4">
      {rows.map((row) => (
        <div key={row.topicId} className="grid gap-2">
          <div className="flex items-center justify-between gap-3 text-sm">
            <span>{row.label}</span>
            <span className="text-muted-foreground">{row.mastery}%</span>
          </div>
          <Progress value={row.mastery} />
        </div>
      ))}
    </div>
  );
}
