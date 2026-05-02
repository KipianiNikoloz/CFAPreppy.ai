import { z } from "zod";

const envSchema = z.object({
  NEXT_PUBLIC_APP_URL: z.string().url().default("http://localhost:3000"),
  NEXT_PUBLIC_SUPABASE_URL: z.string().url({
    message: "NEXT_PUBLIC_SUPABASE_URL must be a valid Supabase project URL.",
  }),
  NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: z.string().min(1, {
    message: "NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY is required.",
  }),
  SUPABASE_SERVICE_ROLE_KEY: z.string().min(1).optional(),
});

export type AppEnv = z.infer<typeof envSchema>;

export function parseAppEnv(values: NodeJS.ProcessEnv | Record<string, string | undefined>) {
  return envSchema.safeParse(values);
}

export function getAppEnv(): AppEnv {
  const parsed = parseAppEnv(process.env);

  if (!parsed.success) {
    const message = parsed.error.issues
      .map((issue) => `${issue.path.join(".")}: ${issue.message}`)
      .join("; ");

    throw new Error(`Invalid CFA Preppy environment: ${message}`);
  }

  return parsed.data;
}

export function getSupabasePublicConfig() {
  const env = getAppEnv();

  return {
    url: env.NEXT_PUBLIC_SUPABASE_URL,
    publishableKey: env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
  };
}
