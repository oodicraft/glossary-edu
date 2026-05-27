type RawDictionaryModule = Record<string, string>;

export type GlossaryEntry = {
  slug: string;
  term: string;
  description: string;
  html: string;
};

const rawEntries = import.meta.glob("../../dictionary/*.md", {
  eager: true,
  query: "?raw",
  import: "default",
}) as RawDictionaryModule;

export const glossaryEntries: GlossaryEntry[] = Object.entries(rawEntries)
  .map(([path, raw]) => {
    const term = path.split("/").at(-1)!.replace(/\.md$/, "");
    const { description, body } = parseDictionaryEntry(raw);

    return {
      slug: slugify(term),
      term,
      description,
      html: renderDictionaryMarkdown(body),
    };
  })
  .sort((a, b) => a.term.localeCompare(b.term));

export const glossaryBySlug = new Map(
  glossaryEntries.map((entry) => [entry.slug, entry])
);

function parseDictionaryEntry(raw: string) {
  const frontmatter = raw.match(/^---\n([\s\S]*?)\n---\n?/);
  const body = frontmatter
    ? raw.slice(frontmatter[0].length).trim()
    : raw.trim();
  const description =
    frontmatter?.[1].match(/^description:\s*(.+)$/m)?.[1].trim() ?? "";

  return {
    description,
    body,
  };
}

function renderDictionaryMarkdown(markdown: string) {
  const html: string[] = [];
  let listItems: string[] = [];

  const flushList = () => {
    if (listItems.length === 0) return;
    html.push(`<ul>${listItems.join("")}</ul>`);
    listItems = [];
  };

  for (const line of markdown.split(/\n+/)) {
    const trimmed = line.trim();
    if (!trimmed) {
      flushList();
      continue;
    }

    if (trimmed.startsWith("- ")) {
      listItems.push(`<li>${renderInline(trimmed.slice(2))}</li>`);
      continue;
    }

    flushList();

    if (trimmed.startsWith("> ")) {
      html.push(`<blockquote>${renderInline(trimmed.slice(2))}</blockquote>`);
    } else {
      html.push(`<p>${renderInline(trimmed)}</p>`);
    }
  }

  flushList();
  return html.join("");
}

function renderInline(value: string) {
  return escapeHtml(value)
    .replace(
      /\[([^\]]+)\]\(\.\/([^)]+)\)/g,
      (_match, label: string, target: string) => {
        const term = decodeURIComponent(target.replace(/\.md$/, ""));
        return `<a href="/glossary?term=${slugify(term)}">${label}</a>`;
      }
    )
    .replace(/`([^`]+)`/g, "<code>$1</code>")
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
    .replace(/\*([^*]+)\*/g, "<em>$1</em>")
    .replace(/_([^_]+)_/g, "<em>$1</em>");
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}
