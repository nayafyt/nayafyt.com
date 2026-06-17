import { volunteer } from "@/lib/data";

export default function Volunteer() {
  return (
    <section className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="animate-on-scroll">
          <h2 className="text-3xl sm:text-4xl font-bold gradient-text inline-block">Volunteer Experience</h2>
          <div className="mt-3 w-16 h-1 rounded-full bg-[var(--color-heading)]" />
        </div>

        <div className="mt-12 grid sm:grid-cols-2 gap-6 stagger-children">
          {volunteer.map((vol, i) => (
            <div
              key={i}
              className="animate-on-scroll glass-card rounded-2xl p-6"
            >
              <div>
                <div>
                  <h3 className="text-lg font-semibold text-[var(--color-primary)]">
                    {vol.org}
                  </h3>
                  <p className="text-sm text-[var(--color-accent)] font-medium">
                    {vol.role}
                  </p>
                  {vol.period && (
                    <p className="text-sm text-[var(--color-text-muted)]">
                      {vol.period}
                    </p>
                  )}
                  <p className="mt-2 text-sm text-[var(--color-text-muted)] leading-relaxed">
                    {vol.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
