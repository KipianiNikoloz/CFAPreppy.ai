import { notFound } from "next/navigation";
import Link from "next/link";
import { AlertTriangleIcon, LightbulbIcon, SigmaIcon } from "lucide-react";
import { getGuideChapter, guideChapters } from "@/lib/study-guide/chapters";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { PageGrid, Stack } from "@/components/surface";

export function generateStaticParams() {
  return guideChapters.map((chapter) => ({ slug: chapter.slug }));
}

export default async function GuideChapterPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const chapter = getGuideChapter(slug);
  if (!chapter) notFound();

  return (
    <PageGrid>
      <Stack>
        <Card>
          <CardHeader>
            <CardDescription>{chapter.module}</CardDescription>
            <CardTitle>{chapter.title}</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-5">
            <Progress value={chapter.progress} />
            {chapter.blocks.map((block, index) => {
              if (block.type === "formula") {
                return (
                  <div key={`${block.type}-${index}`} className="rounded-md border border-border bg-muted/35 p-4">
                    <div className="flex items-center gap-2 text-sm font-medium">
                      <SigmaIcon data-icon />
                      {block.label}
                    </div>
                    <p className="mt-3 font-mono text-sm">{block.expression}</p>
                    <p className="mt-2 text-sm text-muted-foreground">{block.note}</p>
                  </div>
                );
              }
              if (block.type === "callout") {
                return (
                  <div key={`${block.type}-${index}`} className="rounded-md border border-border bg-secondary/50 p-4">
                    <div className="flex items-center gap-2 text-sm font-medium">
                      <AlertTriangleIcon data-icon />
                      {block.title}
                    </div>
                    <p className="mt-2 text-sm text-muted-foreground">{block.text}</p>
                  </div>
                );
              }
              if (block.type === "example") {
                return (
                  <div key={`${block.type}-${index}`} className="rounded-md border border-border bg-secondary/50 p-4">
                    <div className="flex items-center gap-2 text-sm font-medium">
                      <LightbulbIcon data-icon />
                      {block.title}
                    </div>
                    <p className="mt-2 text-sm text-muted-foreground">{block.text}</p>
                  </div>
                );
              }
              return (
                <p key={`${block.type}-${index}`} className="text-sm leading-7 text-foreground">
                  {block.text}
                </p>
              );
            })}
          </CardContent>
        </Card>
      </Stack>
      <Stack>
        <Card>
          <CardHeader>
            <CardDescription>Linked workflow</CardDescription>
            <CardTitle>Practice this reading</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-3">
            <Button asChild>
              <Link href={`/app/practice/session?topic=${chapter.topicId}&count=12&seed=${chapter.slug}`}>
                Generate related set
              </Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/app/review">Add weak concepts to review</Link>
            </Button>
          </CardContent>
        </Card>
      </Stack>
    </PageGrid>
  );
}
