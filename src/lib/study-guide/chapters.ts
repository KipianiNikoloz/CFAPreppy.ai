export type GuideBlock =
  | { type: "paragraph"; text: string }
  | { type: "formula"; label: string; expression: string; note: string }
  | { type: "callout"; title: string; text: string }
  | { type: "example"; title: string; text: string };

export type GuideChapter = {
  slug: string;
  title: string;
  topicId: string;
  module: string;
  los: string[];
  progress: number;
  blocks: GuideBlock[];
};

export const guideChapters: GuideChapter[] = [
  {
    slug: "ethics-standards-applications",
    title: "Ethics: Standards And Applications",
    topicId: "ethics",
    module: "Standards and applications",
    los: ["ethics-m1-1", "ethics-m1-2", "ethics-m1-3"],
    progress: 72,
    blocks: [
      {
        type: "paragraph",
        text: "Ethics questions reward disciplined fact matching. Start with the duty, identify the stakeholder, and decide whether the standard creates a prohibition, disclosure requirement, or reasonable-basis test.",
      },
      {
        type: "callout",
        title: "Common trap",
        text: "Do not assume client permission cures every conflict. Some conflicts require disclosure, some require consent, and some conduct remains prohibited.",
      },
      {
        type: "example",
        title: "Suitability workflow",
        text: "A recommendation is suitable only after the advisor understands the client profile, investment constraints, and portfolio-level effect.",
      },
    ],
  },
  {
    slug: "fsa-liquidity-quality",
    title: "FSA: Liquidity And Reporting Quality",
    topicId: "fsa",
    module: "Reporting quality and statement analysis",
    los: ["fsa-m1-1", "fsa-m1-2", "fsa-m1-3"],
    progress: 58,
    blocks: [
      {
        type: "paragraph",
        text: "Financial statement analysis links accounting classification to economic interpretation. Ratios are not answers by themselves; the exam usually asks what changed, why it changed, and whether the change improves comparability.",
      },
      {
        type: "formula",
        label: "Current ratio",
        expression: "Current ratio = Current assets / Current liabilities",
        note: "Higher is not always better; excess inventory or receivables can weaken quality.",
      },
      {
        type: "callout",
        title: "Review signal",
        text: "When a question names a policy choice, pause before calculating. FIFO/LIFO, capitalization, and depreciation assumptions often drive the answer.",
      },
    ],
  },
  {
    slug: "portfolio-capm-risk",
    title: "Portfolio: CAPM And Risk",
    topicId: "portfolio",
    module: "Portfolio risk, return, and planning",
    los: ["portfolio-m1-1", "portfolio-m1-2", "portfolio-m1-3"],
    progress: 66,
    blocks: [
      {
        type: "paragraph",
        text: "Portfolio questions often separate total risk from systematic risk. Diversification reduces unsystematic risk, while beta measures sensitivity to market risk.",
      },
      {
        type: "formula",
        label: "CAPM",
        expression: "E(R_i) = R_f + beta_i [E(R_m) - R_f]",
        note: "Use beta for systematic risk. Standard deviation measures total risk.",
      },
      {
        type: "example",
        title: "Interpretation",
        text: "A beta above one implies the asset should require a higher expected return than the market risk premium alone would suggest.",
      },
    ],
  },
];

export function getGuideChapter(slug: string) {
  return guideChapters.find((chapter) => chapter.slug === slug);
}
