import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function OnboardingPage() {
  return (
    <Card>
      <CardHeader>
        <CardDescription>Study profile</CardDescription>
        <CardTitle>Onboarding</CardTitle>
      </CardHeader>
      <CardContent>
        <form className="grid gap-4 md:grid-cols-2">
          <label className="flex flex-col gap-2 text-sm">
            Exam date
            <input className="h-10 rounded-md border border-input bg-background px-3" type="date" defaultValue="2026-08-22" />
          </label>
          <label className="flex flex-col gap-2 text-sm">
            Target score
            <input className="h-10 rounded-md border border-input bg-background px-3" type="number" defaultValue="72" />
          </label>
          <label className="flex flex-col gap-2 text-sm">
            Weekly study hours
            <input className="h-10 rounded-md border border-input bg-background px-3" type="number" defaultValue="9" />
          </label>
          <label className="flex flex-col gap-2 text-sm">
            Diagnostic preference
            <select className="h-10 rounded-md border border-input bg-background px-3" defaultValue="adaptive">
              <option value="adaptive">Adaptive weak-area diagnostic</option>
              <option value="blueprint">Blueprint-weighted diagnostic</option>
            </select>
          </label>
          <div className="md:col-span-2">
            <Button type="button">Profile captured</Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
