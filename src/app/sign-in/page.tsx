import { ShieldCheckIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function SignInPage() {
  return (
    <main className="flex min-h-svh items-center justify-center bg-background p-4 text-foreground">
      <Card className="w-full max-w-md">
        <CardHeader>
          <div className="mb-4 flex size-10 items-center justify-center rounded-md bg-primary text-primary-foreground">
            <ShieldCheckIcon data-icon />
          </div>
          <CardDescription>Free account required</CardDescription>
          <CardTitle>CFA Preppy</CardTitle>
        </CardHeader>
        <CardContent>
          <form action="/api/auth/sign-in" method="post" className="flex flex-col gap-4">
            <label className="flex flex-col gap-2 text-sm">
              Email
              <input
                className="h-10 rounded-md border border-input bg-background px-3 text-foreground outline-none focus:ring-2 focus:ring-ring"
                name="email"
                defaultValue="candidate@cfapreppy.local"
                type="email"
                required
              />
            </label>
            <label className="flex flex-col gap-2 text-sm">
              Role
              <select
                className="h-10 rounded-md border border-input bg-background px-3 text-foreground outline-none focus:ring-2 focus:ring-ring"
                name="role"
                defaultValue="learner"
              >
                <option value="learner">Learner</option>
                <option value="admin">Admin reviewer</option>
              </select>
            </label>
            <Button type="submit">Continue</Button>
            <p className="text-xs text-muted-foreground">
              CFA Preppy is not affiliated with or endorsed by CFA Institute. V1 is Level I only and uses reviewed bank-first questions.
            </p>
          </form>
        </CardContent>
      </Card>
    </main>
  );
}
