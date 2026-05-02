import { describe, expect, it } from "vitest";
import { parseAppEnv } from "@/lib/env";

describe("parseAppEnv", () => {
  it("accepts valid public Supabase configuration", () => {
    const parsed = parseAppEnv({
      NEXT_PUBLIC_APP_URL: "http://localhost:3000",
      NEXT_PUBLIC_SUPABASE_URL: "https://example.supabase.co",
      NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: "sb_publishable_example",
    });

    expect(parsed.success).toBe(true);
  });

  it("reports missing Supabase public configuration", () => {
    const parsed = parseAppEnv({
      NEXT_PUBLIC_APP_URL: "http://localhost:3000",
    });

    expect(parsed.success).toBe(false);
    if (!parsed.success) {
      expect(parsed.error.issues.map((issue) => issue.path.join("."))).toContain(
        "NEXT_PUBLIC_SUPABASE_URL",
      );
    }
  });
});
