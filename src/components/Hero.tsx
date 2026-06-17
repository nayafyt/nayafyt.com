import { MapPin, ArrowDown } from "lucide-react";
import Image from "next/image";
import { personalInfo } from "@/lib/data";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-6 pt-24 overflow-hidden">
      <div className="relative max-w-3xl mx-auto text-center">
        <div className="animate-on-scroll flex justify-center mb-8">
          <div className="relative w-32 h-32 sm:w-40 sm:h-40 rounded-full overflow-hidden border border-[var(--color-border)]">
            <Image
              src="/naya.jpeg"
              alt="Naya Fytali"
              fill
              className="object-cover"
              priority
            />
          </div>
        </div>

        <div className="animate-on-scroll">
          <div className="glass inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm text-[var(--color-text-muted)] mb-8">
            <MapPin size={14} className="text-[var(--color-accent)]" />
            {personalInfo.location}
          </div>
        </div>

        <h1 className="animate-on-scroll text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight leading-tight">
          <span className="gradient-text">{personalInfo.name}</span>
        </h1>

        <p className="animate-on-scroll mt-6 text-xl sm:text-2xl text-[var(--color-text-muted)] font-light max-w-2xl mx-auto leading-relaxed">
          Software Engineer - into web apps, ML and anything with a
          good algorithm.
        </p>

        <div className="animate-on-scroll mt-10 flex items-center justify-center gap-4 flex-wrap">
          <a
            href="#contact"
            className="btn-solid px-8 py-3 rounded-xl font-medium"
          >
            Get in Touch
          </a>
          <a
            href="#projects"
            className="btn-glass px-8 py-3 rounded-xl font-medium"
          >
            View My Work
          </a>
        </div>

        <div className="animate-on-scroll mt-20">
          <a
            href="#about"
            aria-label="Scroll to about section"
            className="glass inline-flex items-center justify-center w-10 h-10 rounded-full text-[var(--color-text-muted)] hover:text-[var(--color-accent)] transition-colors duration-200 animate-bounce"
          >
            <ArrowDown size={18} />
          </a>
        </div>
      </div>
    </section>
  );
}
