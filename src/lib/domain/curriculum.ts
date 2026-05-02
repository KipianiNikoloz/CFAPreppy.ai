import type { CurriculumTopic, Formula } from "@/lib/domain/types";

export const CURRICULUM_VERSION = "2026-level-i-v1";

const los = (moduleId: string, code: string, text: string) => ({
  id: `${moduleId}-${code.toLowerCase().replaceAll(".", "-")}`,
  moduleId,
  code,
  text,
});

const topic = (
  id: string,
  name: string,
  shortName: string,
  weightMin: number,
  weightMax: number,
  moduleTitle: string,
  losTexts: string[],
): CurriculumTopic => {
  const moduleId = `${id}-m1`;

  return {
    id,
    name,
    shortName,
    weightMin,
    weightMax,
    modules: [
      {
        id: moduleId,
        topicId: id,
        title: moduleTitle,
        los: losTexts.map((text, index) => los(moduleId, `${index + 1}`, text)),
      },
    ],
  };
};

export const curriculumTopics: CurriculumTopic[] = [
  topic("ethics", "Ethical and Professional Standards", "Ethics", 15, 20, "Standards and applications", [
    "Apply the Code and Standards to professional conduct cases.",
    "Distinguish duties to clients, employers, and capital markets.",
    "Evaluate conflicts, suitability, and performance presentation issues.",
  ]),
  topic("quant", "Quantitative Methods", "Quant", 6, 9, "Time value, statistics, and probability", [
    "Calculate time value of money measures.",
    "Interpret descriptive statistics and probability concepts.",
    "Evaluate sampling, estimation, and hypothesis tests.",
  ]),
  topic("economics", "Economics", "Econ", 6, 9, "Micro, macro, and currency foundations", [
    "Analyze demand, supply, and market structures.",
    "Interpret macroeconomic growth and business cycle indicators.",
    "Evaluate monetary, fiscal, and currency effects.",
  ]),
  topic("fsa", "Financial Statement Analysis", "FSA", 11, 14, "Reporting quality and statement analysis", [
    "Analyze income statement, balance sheet, and cash flow information.",
    "Evaluate inventories, long-lived assets, taxes, and liabilities.",
    "Assess financial reporting quality and ratio implications.",
  ]),
  topic("corporate-issuers", "Corporate Issuers", "Corp", 6, 9, "Capital budgeting and governance", [
    "Evaluate capital budgeting decisions.",
    "Analyze cost of capital and leverage decisions.",
    "Assess corporate governance and stakeholder management.",
  ]),
  topic("equity", "Equity Investments", "Equity", 11, 14, "Markets, indexes, and valuation", [
    "Classify equity securities and market structures.",
    "Analyze industry, company, and valuation inputs.",
    "Apply equity valuation models and multiples.",
  ]),
  topic("fixed-income", "Fixed Income", "FI", 11, 14, "Debt instruments and risk", [
    "Describe fixed-income instrument features.",
    "Calculate bond prices, yields, and duration measures.",
    "Evaluate credit risk and structured product basics.",
  ]),
  topic("derivatives", "Derivatives", "Deriv", 5, 8, "Derivative markets and valuation basics", [
    "Explain forwards, futures, options, and swaps.",
    "Calculate basic derivative payoffs and values.",
    "Assess derivative risk management use cases.",
  ]),
  topic("alternatives", "Alternative Investments", "Alts", 7, 10, "Alternative assets and structures", [
    "Describe real estate, private capital, and commodity investments.",
    "Evaluate alternative investment fees, risks, and liquidity.",
    "Compare alternative investments with traditional assets.",
  ]),
  topic("portfolio", "Portfolio Management", "PM", 8, 12, "Portfolio risk, return, and planning", [
    "Calculate portfolio risk and return measures.",
    "Apply diversification and CAPM concepts.",
    "Evaluate planning, IPS, and behavioral considerations.",
  ]),
];

export const formulas: Formula[] = [
  {
    id: "capm",
    topicId: "portfolio",
    label: "Capital Asset Pricing Model",
    expression: "E(R_i) = R_f + beta_i [E(R_m) - R_f]",
    note: "Links systematic risk to expected return.",
  },
  {
    id: "current-ratio",
    topicId: "fsa",
    label: "Current Ratio",
    expression: "Current ratio = Current assets / Current liabilities",
    note: "A liquidity measure sensitive to working-capital classification.",
  },
  {
    id: "duration-price",
    topicId: "fixed-income",
    label: "Approximate Price Change",
    expression: "%Delta P ≈ -Duration_mod × Delta yield",
    note: "Convexity matters for larger yield changes.",
  },
  {
    id: "future-value",
    topicId: "quant",
    label: "Future Value",
    expression: "FV = PV(1 + r)^n",
    note: "Compounding frequency changes the effective rate.",
  },
];

export function getTopic(topicId: string) {
  return curriculumTopics.find((topicItem) => topicItem.id === topicId);
}

export function getLos(losId: string) {
  return curriculumTopics
    .flatMap((topicItem) => topicItem.modules)
    .flatMap((moduleItem) => moduleItem.los)
    .find((learningOutcome) => learningOutcome.id === losId);
}

export function midpointWeight(topicItem: CurriculumTopic) {
  return (topicItem.weightMin + topicItem.weightMax) / 2;
}
