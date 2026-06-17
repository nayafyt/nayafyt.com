import { education } from "@/lib/data";

export default function Education() {
  return (
    <section id="education" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="animate-on-scroll">
          <h2 className="text-3xl sm:text-4xl font-bold gradient-text inline-block">Education</h2>
          <div className="mt-3 w-16 h-1 rounded-full bg-[var(--color-heading)]" />
        </div>

        <div className="mt-12 space-y-6">
          {education.map((edu, i) => (
            <div
              key={i}
              className="animate-on-scroll glass-card rounded-2xl p-8"
            >
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
                <div>
                  <h3 className="text-xl font-semibold text-[var(--color-primary)]">
                    {edu.institution}
                  </h3>
                  <p className="text-[var(--color-text-muted)]">
                    {edu.degree}
                  </p>
                  {edu.note && (
                    <p className="text-sm text-[var(--color-accent)] mt-1 font-medium">
                      {edu.note}
                    </p>
                  )}
                </div>
                <span className="text-sm text-[var(--color-text-muted)] font-medium whitespace-nowrap sm:ml-4">
                  {edu.period}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
