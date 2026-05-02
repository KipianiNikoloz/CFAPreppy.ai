import { z } from "zod";

export const approvedSources = [
  {
    id: "owned-seed-bank",
    name: "CFA Preppy owned seed bank",
    license: "owned",
    allowedHosts: ["local.cfa-preppy"],
  },
  {
    id: "approved-editorial",
    name: "Approved editorial submissions",
    license: "approved",
    allowedHosts: ["editorial.cfa-preppy"],
  },
] as const;

const candidateSchema = z.object({
  sourceId: z.string(),
  url: z.string().url(),
  stem: z.string().min(12),
  choices: z.array(z.string().min(1)).length(3),
  correctChoiceIndex: z.number().int().min(0).max(2),
  explanation: z.string().min(12),
  topicId: z.string().min(1),
  losId: z.string().min(1),
});

export type ImportCandidateInput = z.infer<typeof candidateSchema>;

export function validateImportCandidate(input: ImportCandidateInput) {
  const parsed = candidateSchema.safeParse(input);
  if (!parsed.success) {
    return {
      ok: false as const,
      errors: parsed.error.issues.map((issue) => issue.message),
    };
  }

  const source = approvedSources.find((item) => item.id === parsed.data.sourceId);
  if (!source) {
    return {
      ok: false as const,
      errors: ["Source is not allowlisted."],
    };
  }

  const host = new URL(parsed.data.url).host;
  if (!(source.allowedHosts as readonly string[]).includes(host)) {
    return {
      ok: false as const,
      errors: [`Host ${host} is not approved for ${source.name}.`],
    };
  }

  return {
    ok: true as const,
    status: "candidate" as const,
    reviewRequired: true,
    source,
  };
}
