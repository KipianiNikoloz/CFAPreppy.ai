import Link from "next/link";
import { BookOpenIcon, LayersIcon, SigmaIcon } from "lucide-react";
import { guideChapters } from "@/lib/study-guide/chapters";
import { curriculumTopics, formulas } from "@/lib/domain/curriculum";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { PageGrid, Stack } from "@/components/surface";

export default function StudyGuidePage() {
  const chaptersByTopic = curriculumTopics.map((topic) => ({
    topic,
    chapters: guideChapters.filter((chapter) => chapter.topicId === topic.id),
  }));

  return (
    <PageGrid>
      <Stack>
        <Card>
          <CardHeader>
            <CardDescription>Guide release</CardDescription>
            <CardTitle>Level I Study Guide</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-3">
            {chaptersByTopic.map(({ topic, chapters }) => (
              <section key={topic.id} className="rounded-md border border-border bg-secondary/25 p-3">
                <div className="mb-3 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2 text-sm font-medium">
                    <LayersIcon data-icon />
                    {topic.name}
                  </div>
                  <Badge variant="secondary">{chapters.length} chapter</Badge>
                </div>
                <div className="grid gap-3">
                  {chapters.map((chapter) => (
                    <Link key={chapter.slug} href={`/app/study/${chapter.slug}`} className="rounded-md border border-border bg-background/45 p-4 transition-colors hover:bg-secondary">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <div className="flex items-center gap-2 text-sm font-medium">
                            <BookOpenIcon data-icon />
                            {chapter.title}
                          </div>
                          <p className="mt-1 text-sm text-muted-foreground">{chapter.summary}</p>
                        </div>
                        <Badge variant="secondary">{chapter.los.length} LOS</Badge>
                      </div>
                      <div className="mt-4">
                        <Progress value={chapter.progress} />
                      </div>
                    </Link>
                  ))}
                </div>
              </section>
            ))}
          </CardContent>
        </Card>
      </Stack>
      <Stack>
        <Card>
          <CardHeader>
            <CardDescription>Formula bank</CardDescription>
            <CardTitle>Core references</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-3">
            {formulas.map((formula) => (
              <div key={formula.id} className="rounded-md border border-border bg-muted/35 p-3">
                <div className="flex items-center gap-2 text-sm font-medium">
                  <SigmaIcon data-icon />
                  {formula.label}
                </div>
                <p className="mt-2 font-mono text-sm">{formula.expression}</p>
                <p className="mt-2 text-xs text-muted-foreground">{formula.note}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      </Stack>
    </PageGrid>
  );
}
