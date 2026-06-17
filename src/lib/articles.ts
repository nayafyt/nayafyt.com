// Articles are pulled from Medium's RSS feed at build time (see Writing.tsx,
// an async Server Component). Because the site is a static export, this runs
// once during `next build` and the result is baked into the static HTML — so
// the articles are crawlable/SEO-friendly with no runtime dependency on Medium.
// A scheduled rebuild (.github/workflows/deploy.yml) keeps the list current.

export type Article = {
  title: string;
  link: string;
  date: string; // pre-formatted, e.g. "Jun 10, 2026"
  description: string; // plain-text excerpt
  tags: string[];
};

const FEED_URL = "https://medium.com/feed/@nayafyt";
const PROFILE_URL = "https://medium.com/@nayafyt";
const MAX_ARTICLES = 6;

export { PROFILE_URL };

function unwrapCdata(value: string): string {
  const match = value.match(/^\s*<!\[CDATA\[([\s\S]*?)\]\]>\s*$/);
  return match ? match[1] : value;
}

function firstTag(block: string, name: string): string | null {
  const re = new RegExp(`<${name}(?:\\s[^>]*)?>([\\s\\S]*?)</${name}>`);
  const match = block.match(re);
  return match ? unwrapCdata(match[1]).trim() : null;
}

function allTags(block: string, name: string): string[] {
  const re = new RegExp(`<${name}(?:\\s[^>]*)?>([\\s\\S]*?)</${name}>`, "g");
  const out: string[] = [];
  for (const match of block.matchAll(re)) {
    const value = unwrapCdata(match[1]).trim();
    if (value) out.push(value);
  }
  return out;
}

function stripHtml(html: string): string {
  return html
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&#39;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/\s+/g, " ")
    .trim();
}

function excerpt(text: string, max = 160): string {
  if (text.length <= max) return text;
  return text.slice(0, max).replace(/\s+\S*$/, "") + "…";
}

function formatDate(pubDate: string | null): string {
  if (!pubDate) return "";
  const date = new Date(pubDate);
  if (isNaN(date.getTime())) return "";
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export async function getArticles(): Promise<Article[]> {
  try {
    const res = await fetch(FEED_URL);
    if (!res.ok) throw new Error(`Medium feed responded ${res.status}`);
    const xml = await res.text();

    const items = xml.match(/<item>([\s\S]*?)<\/item>/g) ?? [];
    const articles: Article[] = items.map((item) => {
      const content = firstTag(item, "content:encoded") ?? "";
      return {
        title: firstTag(item, "title") ?? "Untitled",
        link: (firstTag(item, "link") ?? PROFILE_URL).split("?")[0],
        date: formatDate(firstTag(item, "pubDate")),
        description: excerpt(stripHtml(content)),
        tags: allTags(item, "category").slice(0, 4),
      };
    });

    return articles.slice(0, MAX_ARTICLES);
  } catch (err) {
    // Fail safe: never break the build over a transient feed hiccup.
    console.warn("[articles] Could not fetch Medium feed:", err);
    return [];
  }
}
