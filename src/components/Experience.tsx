import { experience } from "@/lib/data";

export default function Experience() {
  return (
    <section id="experience" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="animate-on-scroll">
          <h2 className="text-3xl sm:text-4xl font-bold gradient-text inline-block">Experience</h2>
          <div className="mt-3 w-16 h-1 rounded-full bg-[var(--color-heading)]" />
        </div>

        <div className="mt-12 space-y-8">
          {experience.map((exp, i) => (
            <div
              key={i}
              className="animate-on-scroll glass-card rounded-2xl p-8"
            >
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
                <div>
                  <h3 className="text-xl font-semibold text-[var(--color-primary)]">
                    {exp.role}
                  </h3>
                  <p className="text-[var(--color-accent)] font-semibold">
                    {exp.company}
                  </p>
                  <p className="text-sm text-[var(--color-text-muted)]">
                    {exp.location}
                  </p>
                  {exp.note && (
                    <p className="text-sm text-[var(--color-text-muted)] italic mt-1">
                      {exp.note}
                    </p>
                  )}
                </div>
                <span className="text-sm text-[var(--color-text-muted)] font-medium whitespace-nowrap sm:ml-4">
                  {exp.period}
                </span>
              </div>

              <ul className="mt-6 space-y-3">
                {exp.points.map((point, j) => (
                  <li
                    key={j}
                    className="text-[var(--color-text-muted)] leading-relaxed relative pl-4 before:content-[''] before:absolute before:left-0 before:top-[10px] before:w-1.5 before:h-1.5 before:rounded-full before:bg-[var(--color-accent)]"
                  >
                    {point}
                  </li>
                ))}
              </ul>

              {exp.technologies && (
                <div className="mt-6 flex flex-wrap gap-2">
                  {exp.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="pill-gradient px-3 py-1 text-xs rounded-full font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
