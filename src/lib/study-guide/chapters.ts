import { readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import { CURRICULUM_VERSION, curriculumTopics } from "@/lib/domain/curriculum";

export type GuideBlock =
  | { type: "heading"; level: 2 | 3; text: string }
  | { type: "paragraph"; text: string }
  | { type: "formula"; label: string; expression: string; note: string }
  | { type: "callout"; title: string; text: string }
  | { type: "example"; title: string; text: string }
  | { type: "trap"; title: string; text: string }
  | { type: "takeaway"; title: string; items: string[] }
  | { type: "practice"; title: string; text: string; href: string };

export type GuideChapter = {
  slug: string;
  title: string;
  curriculumVersion: string;
  topicId: string;
  module: string;
  los: string[];
  progress: number;
  order: number;
  summary: string;
  blocks: GuideBlock[];
};

export type GuideValidationResult = {
  ok: boolean;
  missingTopics: string[];
  missingLos: string[];
  invalidChapters: Array<{ slug: string; reason: string }>;
};

const contentDirectory = path.join(process.cwd(), "src", "content", "study-guide", "level-i");

type Frontmatter = Record<string, string | string[]>;

function parseFrontmatter(raw: string) {
  if (!raw.startsWith("---")) {
    throw new Error("Guide chapter is missing frontmatter.");
  }

  const end = raw.indexOf("\n---", 3);
  if (end === -1) {
    throw new Error("Guide chapter frontmatter is not closed.");
  }

  const frontmatter = raw.slice(3, end).trim();
  const body = raw.slice(end + 4).trim();
  const data: Frontmatter = {};
  let currentListKey: string | undefined;

  for (const line of frontmatter.split(/\r?\n/)) {
    if (!line.trim()) continue;

    const listItem = line.match(/^\s+-\s+(.+)$/);
    if (listItem && currentListKey) {
      const current = data[currentListKey];
      data[currentListKey] = [...(Array.isArray(current) ? current : []), stripQuotes(listItem[1])];
      continue;
    }

    const match = line.match(/^([A-Za-z0-9_-]+):\s*(.*)$/);
    if (!match) {
      throw new Error(`Invalid frontmatter line: ${line}`);
    }

    const [, key, value] = match;
    if (!value) {
      data[key] = [];
      currentListKey = key;
    } else {
      data[key] = stripQuotes(value);
      currentListKey = undefined;
    }
  }

  return { data, body };
}

function stripQuotes(value: string) {
  return value.trim().replace(/^["']|["']$/g, "");
}

function requiredString(data: Frontmatter, key: string) {
  const value = data[key];
  if (typeof value !== "string" || value.length === 0) {
    throw new Error(`Guide chapter is missing required field: ${key}`);
  }
  return value;
}

function requiredList(data: Frontmatter, key: string) {
  const value = data[key];
  if (!Array.isArray(value) || value.length === 0) {
    throw new Error(`Guide chapter is missing required list: ${key}`);
  }
  return value;
}

function parseGuideBlocks(body: string): GuideBlock[] {
  const blocks: GuideBlock[] = [];
  const paragraph: string[] = [];
  const lines = body.split(/\r?\n/);

  const flushParagraph = () => {
    const text = paragraph.join(" ").trim();
    if (text) blocks.push({ type: "paragraph", text });
    paragraph.length = 0;
  };

  for (let index = 0; index < lines.length; index += 1) {
    const line = lines[index];
    const trimmed = line.trim();

    if (!trimmed) {
      flushParagraph();
      continue;
    }

    const heading = trimmed.match(/^(#{2,3})\s+(.+)$/);
    if (heading) {
      flushParagraph();
      blocks.push({ type: "heading", level: heading[1].length as 2 | 3, text: heading[2] });
      continue;
    }

    const directive = trimmed.match(/^:::(formula|callout|example|trap|takeaway|practice)\s*(.*)$/);
    if (directive) {
      flushParagraph();
      const [, type, title] = directive;
      const directiveLines: string[] = [];

      index += 1;
      while (index < lines.length && lines[index].trim() !== ":::") {
        directiveLines.push(lines[index]);
        index += 1;
      }

      blocks.push(parseDirective(type, title.trim(), directiveLines));
      continue;
    }

    paragraph.push(trimmed);
  }

  flushParagraph();
  return blocks;
}

function parseDirective(type: string, title: string, lines: string[]): GuideBlock {
  const text = lines.join("\n").trim();

  if (type === "formula") {
    const [expressionLine = "", ...noteLines] = lines.map((line) => line.trim()).filter(Boolean);
    const note = noteLines.join(" ").replace(/^Note:\s*/i, "");
    return { type, label: title, expression: expressionLine, note };
  }

  if (type === "takeaway") {
    const items = lines.map((line) => line.trim()).filter((line) => line.startsWith("- ")).map((line) => line.slice(2));
    return { type, title: title || "Key takeaways", items };
  }

  if (type === "practice") {
    const [hrefLine = "", ...copyLines] = lines.map((line) => line.trim()).filter(Boolean);
    return { type, title, href: hrefLine.replace(/^href:\s*/i, ""), text: copyLines.join(" ") };
  }

  if (type === "callout" || type === "example" || type === "trap") {
    return { type, title, text: text.replace(/\s+/g, " ") };
  }

  throw new Error(`Unsupported guide block directive: ${type}`);
}

function parseGuideChapter(raw: string): GuideChapter {
  const { data, body } = parseFrontmatter(raw);
  const chapter: GuideChapter = {
    slug: requiredString(data, "slug"),
    title: requiredString(data, "title"),
    curriculumVersion: requiredString(data, "curriculumVersion"),
    topicId: requiredString(data, "topicId"),
    module: requiredString(data, "module"),
    los: requiredList(data, "los"),
    progress: Number(requiredString(data, "progress")),
    order: Number(requiredString(data, "order")),
    summary: requiredString(data, "summary"),
    blocks: parseGuideBlocks(body),
  };

  validateChapterShape(chapter);
  return chapter;
}

function validateChapterShape(chapter: GuideChapter) {
  if (chapter.curriculumVersion !== CURRICULUM_VERSION) {
    throw new Error(`${chapter.slug} uses ${chapter.curriculumVersion}; expected ${CURRICULUM_VERSION}.`);
  }
  if (!Number.isFinite(chapter.order) || !Number.isFinite(chapter.progress)) {
    throw new Error(`${chapter.slug} has invalid numeric metadata.`);
  }
  if (!chapter.blocks.some((block) => block.type === "formula" || block.type === "example")) {
    throw new Error(`${chapter.slug} must include at least one formula or worked example.`);
  }
  if (!chapter.blocks.some((block) => block.type === "trap")) {
    throw new Error(`${chapter.slug} must include at least one common trap.`);
  }
  if (!chapter.blocks.some((block) => block.type === "takeaway")) {
    throw new Error(`${chapter.slug} must include key takeaways.`);
  }
}

function loadGuideChapters() {
  return readdirSync(contentDirectory)
    .filter((fileName) => fileName.endsWith(".mdx"))
    .map((fileName) => parseGuideChapter(readFileSync(path.join(contentDirectory, fileName), "utf8")))
    .sort((first, second) => first.order - second.order);
}

export const guideChapters: GuideChapter[] = loadGuideChapters();

export function getGuideChapter(slug: string) {
  return guideChapters.find((chapter) => chapter.slug === slug);
}

export function validateGuideCoverage(chapters: GuideChapter[] = guideChapters): GuideValidationResult {
  const chapterTopics = new Set(chapters.map((chapter) => chapter.topicId));
  const chapterLos = new Set(chapters.flatMap((chapter) => chapter.los));
  const knownTopics = new Set(curriculumTopics.map((topic) => topic.id));
  const knownLos = new Set(curriculumTopics.flatMap((topic) => topic.modules).flatMap((moduleItem) => moduleItem.los).map((learningOutcome) => learningOutcome.id));

  const missingTopics = curriculumTopics.map((topic) => topic.id).filter((topicId) => !chapterTopics.has(topicId));
  const missingLos = [...knownLos].filter((losId) => !chapterLos.has(losId));
  const invalidChapters = chapters.flatMap((chapter) => {
    const issues: string[] = [];
    if (!knownTopics.has(chapter.topicId)) issues.push(`unknown topic ${chapter.topicId}`);
    for (const losId of chapter.los) {
      if (!knownLos.has(losId)) issues.push(`unknown LOS ${losId}`);
    }
    return issues.map((reason) => ({ slug: chapter.slug, reason }));
  });

  return {
    ok: missingTopics.length === 0 && missingLos.length === 0 && invalidChapters.length === 0,
    missingTopics,
    missingLos,
    invalidChapters,
  };
}
