import { ExternalLink, Lightbulb } from "lucide-react";
import { projects } from "@/lib/data";

export default function Projects() {
  return (
    <section id="projects" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="animate-on-scroll">
          <h2 className="text-3xl sm:text-4xl font-bold gradient-text inline-block">Projects</h2>
          <div className="mt-3 w-16 h-1 rounded-full bg-[var(--color-heading)]" />
        </div>

        <div className="mt-12 grid sm:grid-cols-2 gap-6 stagger-children">
          {projects.map((project, i) => (
            <a
              key={i}
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="animate-on-scroll group glass-card rounded-2xl p-6 flex flex-col"
            >
              <div className="flex items-start justify-between gap-3">
                <h3 className="text-lg font-semibold text-[var(--color-primary)] group-hover:text-[var(--color-accent)] transition-colors duration-200">
                  {project.title}
                </h3>
                <ExternalLink
                  size={16}
                  className="shrink-0 mt-1 text-[var(--color-text-muted)] group-hover:text-[var(--color-accent)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-200"
                />
              </div>

              <p className="mt-2 text-sm text-[var(--color-text-muted)] leading-relaxed">
                {project.description}
              </p>

              <div className="mt-4 flex items-start gap-2 px-3 py-2.5 rounded-lg pill-gradient flex-1">
                <Lightbulb
                  size={14}
                  className="text-[var(--color-accent)] mt-0.5 shrink-0"
                />
                <p className="text-xs text-[var(--color-accent)] leading-relaxed italic">
                  {project.highlight}
                </p>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="glass px-2 py-1 text-xs rounded-md text-[var(--color-text-muted)] font-medium"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
