import { approvedSources } from "@/lib/importer/importer";
import { questionBank } from "@/lib/question-bank/questions";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { PageGrid, Stack } from "@/components/surface";

export default function AdminQuestionsPage() {
  return (
    <PageGrid>
      <Stack>
        <Card>
          <CardHeader>
            <CardDescription>Question bank</CardDescription>
            <CardTitle>Reviewed inventory</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-3">
            {questionBank.slice(0, 16).map((question) => (
              <div key={question.id} className="rounded-md border border-border bg-secondary/40 p-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-sm font-medium">{question.id}</p>
                    <p className="mt-1 text-sm text-muted-foreground">{question.stem}</p>
                  </div>
                  <Badge>{question.status}</Badge>
                </div>
                <p className="mt-2 text-xs text-muted-foreground">
                  Provenance: {question.provenance.sourceName} / {question.provenance.contentHash}
                </p>
              </div>
            ))}
          </CardContent>
        </Card>
      </Stack>
      <Stack>
        <Card>
          <CardHeader>
            <CardDescription>Allowlist</CardDescription>
            <CardTitle>Approved sources</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-3">
            {approvedSources.map((source) => (
              <div key={source.id} className="rounded-md border border-border bg-secondary/45 p-3">
                <p className="text-sm font-medium">{source.name}</p>
                <p className="mt-1 text-xs text-muted-foreground">{source.allowedHosts.join(", ")}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      </Stack>
    </PageGrid>
  );
}
