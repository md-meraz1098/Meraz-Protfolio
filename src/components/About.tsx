import Reveal from "./Reveal";

export default function About() {
  return (
    <section id="about" className="py-28 sm:py-36">
      <div className="section-container">
        <div className="grid grid-cols-1 md:grid-cols-[auto_1fr] gap-8 md:gap-16 items-start">
          <Reveal>
            <h2 className="text-sm font-medium uppercase tracking-[0.2em] text-accent whitespace-nowrap">
              About Me
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="text-2xl sm:text-3xl font-medium leading-relaxed text-foreground">
              I build functional, premium-feeling websites that don&apos;t
              just work — they feel intentional. My focus is on{" "}
              <span className="text-muted">
                e-commerce experiences that convert
              </span>
              , with clean interfaces, fast load times, and the small
              details — smooth transitions, thoughtful spacing, reliable
              checkouts — that make a product feel finished. I care as much
              about how a site performs under the hood as how it feels to
              use.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
