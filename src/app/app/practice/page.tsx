import { curriculumTopics } from "@/lib/domain/curriculum";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { PageGrid, Stack } from "@/components/surface";

export default function PracticePage() {
  return (
    <PageGrid>
      <Stack>
        <Card>
          <CardHeader>
            <CardDescription>Problem set generator</CardDescription>
            <CardTitle>Generate deterministic practice</CardTitle>
          </CardHeader>
          <CardContent>
            <form action="/app/practice/session" className="grid gap-4 md:grid-cols-2">
              <label className="flex flex-col gap-2 text-sm">
                Topic
                <select name="topic" className="h-10 rounded-md border border-input bg-background px-3">
                  <option value="">Blueprint stratified</option>
                  {curriculumTopics.map((topic) => (
                    <option key={topic.id} value={topic.id}>
                      {topic.name}
                    </option>
                  ))}
                </select>
              </label>
              <label className="flex flex-col gap-2 text-sm">
                Questions
                <input name="count" className="h-10 rounded-md border border-input bg-background px-3" type="number" min="5" max="60" defaultValue="20" />
              </label>
              <label className="flex flex-col gap-2 text-sm">
                Difficulty
                <select name="difficulty" className="h-10 rounded-md border border-input bg-background px-3">
                  <option value="">Mixed</option>
                  <option value="easy">Easy</option>
                  <option value="medium">Medium</option>
                  <option value="hard">Hard</option>
                </select>
              </label>
              <label className="flex flex-col gap-2 text-sm">
                Seed
                <input name="seed" className="h-10 rounded-md border border-input bg-background px-3" defaultValue="today-focus" />
              </label>
              <div className="md:col-span-2">
                <Button type="submit">Generate set</Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </Stack>
      <Stack>
        <Card>
          <CardHeader>
            <CardDescription>Sampling rules</CardDescription>
            <CardTitle>Bank-first constraints</CardTitle>
          </CardHeader>
          <CardContent className="text-sm leading-6 text-muted-foreground">
            Sets sample only approved, active, Level I questions with provenance. Stratified mode follows midpoint blueprint weights and fails clearly if inventory is insufficient.
          </CardContent>
        </Card>
      </Stack>
    </PageGrid>
  );
}
