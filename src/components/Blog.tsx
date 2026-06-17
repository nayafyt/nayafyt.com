import { ArrowUpRight } from "lucide-react";
import { getArticles, PROFILE_URL } from "@/lib/articles";

export default async function Writing() {
  const articles = await getArticles();

  return (
    <section id="blog" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="animate-on-scroll">
          <h2 className="text-3xl sm:text-4xl font-bold gradient-text inline-block">Blog</h2>
          <div className="mt-3 w-16 h-1 rounded-full bg-[var(--color-heading)]" />
          <p className="mt-4 text-sm text-[var(--color-text-muted)]">
            Articles I&apos;ve published on Medium.
          </p>
        </div>

        {articles.length === 0 ? (
          <div className="mt-12 animate-on-scroll glass-card rounded-2xl p-8 text-center">
            <p className="text-sm text-[var(--color-text-muted)]">
              My latest articles live on Medium.
            </p>
            <a
              href={PROFILE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-[var(--color-accent)] hover:underline"
            >
              Read on Medium <ArrowUpRight size={15} />
            </a>
          </div>
        ) : (
          <>
            <div className="mt-12 flex flex-col gap-5 stagger-children">
              {articles.map((article) => (
                <a
                  key={article.link}
                  href={article.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="animate-on-scroll group relative flex flex-col sm:flex-row sm:items-center gap-5 rounded-2xl p-6 glass-card overflow-hidden"
                >
                  {/* Accent strip that grows in on hover */}
                  <span className="absolute left-0 top-0 h-full w-1 gradient-bar scale-y-0 group-hover:scale-y-100 origin-top transition-transform duration-300" />

                  <div className="flex-1 min-w-0">
                    <div className="flex items-baseline gap-3 flex-wrap">
                      <h3 className="text-lg sm:text-xl font-semibold text-[var(--color-primary)] group-hover:text-[var(--color-accent)] transition-colors duration-200">
                        {article.title}
                      </h3>
                      {article.date && (
                        <span className="text-xs text-[var(--color-text-muted)] shrink-0">
                          {article.date}
                        </span>
                      )}
                    </div>

                    <p className="mt-2 text-sm text-[var(--color-text-muted)] leading-relaxed line-clamp-2">
                      {article.description}
                    </p>

                    {article.tags.length > 0 && (
                      <div className="mt-3 flex flex-wrap gap-2">
                        {article.tags.map((tag) => (
                          <span
                            key={tag}
                            className="pill-gradient px-2 py-1 text-xs rounded-md font-medium"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  <ArrowUpRight
                    size={22}
                    className="shrink-0 self-end sm:self-center text-[var(--color-text-muted)] group-hover:text-[var(--color-accent)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-200"
                  />
                </a>
              ))}
            </div>

            <div className="mt-8 animate-on-scroll">
              <a
                href={PROFILE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--color-accent)] hover:underline"
              >
                View all on Medium <ArrowUpRight size={15} />
              </a>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
