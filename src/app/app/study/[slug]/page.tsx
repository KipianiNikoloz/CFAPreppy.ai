import { notFound } from "next/navigation";
import Link from "next/link";
import { AlertTriangleIcon, CheckCircle2Icon, LightbulbIcon, LinkIcon, SigmaIcon } from "lucide-react";
import { getGuideChapter, guideChapters } from "@/lib/study-guide/chapters";
import { getLos } from "@/lib/domain/curriculum";
import { Badge } from "@/components/ui/badge";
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
  const learningOutcomes = chapter.los.map((losId) => getLos(losId)).filter((learningOutcome) => learningOutcome !== undefined);

  return (
    <PageGrid>
      <Stack>
        <Card>
          <CardHeader>
            <CardDescription>{chapter.module}</CardDescription>
            <CardTitle>{chapter.title}</CardTitle>
            <p className="text-sm text-muted-foreground">{chapter.summary}</p>
          </CardHeader>
          <CardContent className="flex flex-col gap-5">
            <Progress value={chapter.progress} />
            {chapter.blocks.map((block, index) => {
              if (block.type === "heading") {
                const Heading = block.level === 2 ? "h2" : "h3";
                return (
                  <Heading key={`${block.type}-${index}`} className="text-base font-semibold text-foreground">
                    {block.text}
                  </Heading>
                );
              }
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
              if (block.type === "callout" || block.type === "trap") {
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
              if (block.type === "takeaway") {
                return (
                  <div key={`${block.type}-${index}`} className="rounded-md border border-border bg-secondary/50 p-4">
                    <div className="flex items-center gap-2 text-sm font-medium">
                      <CheckCircle2Icon data-icon />
                      {block.title}
                    </div>
                    <ul className="mt-3 grid gap-2 text-sm text-muted-foreground">
                      {block.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                );
              }
              if (block.type === "practice") {
                return (
                  <div key={`${block.type}-${index}`} className="rounded-md border border-border bg-muted/35 p-4">
                    <div className="flex items-center gap-2 text-sm font-medium">
                      <LinkIcon data-icon />
                      {block.title}
                    </div>
                    <p className="mt-2 text-sm text-muted-foreground">{block.text}</p>
                    <Button asChild className="mt-3" size="sm">
                      <Link href={block.href}>Open practice</Link>
                    </Button>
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
            <CardDescription>Coverage</CardDescription>
            <CardTitle>Learning outcomes</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-3">
            {learningOutcomes.map((learningOutcome) => (
              <div key={learningOutcome.id} className="rounded-md border border-border bg-muted/35 p-3">
                <Badge variant="secondary">LOS {learningOutcome.code}</Badge>
                <p className="mt-2 text-sm text-muted-foreground">{learningOutcome.text}</p>
              </div>
            ))}
          </CardContent>
        </Card>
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
