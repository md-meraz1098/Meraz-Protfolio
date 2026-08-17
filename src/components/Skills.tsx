import Reveal from "./Reveal";

const skills = [
  "Next.js",
  "React",
  "Tailwind CSS",
  "Framer Motion",
  "Resend (Email)",
  "Payment Integration",
  "Responsive Design",
];

export default function Skills() {
  return (
    <section id="skills" className="py-28 sm:py-36 border-t border-border">
      <div className="section-container">
        <Reveal>
          <h2 className="text-sm font-medium uppercase tracking-[0.2em] text-accent">
            Skills &amp; Tools
          </h2>
          <p className="mt-4 max-w-2xl text-2xl sm:text-3xl font-medium text-foreground">
            The stack I use to ship reliable, good-looking products.
          </p>
        </Reveal>

        <div className="mt-14 flex flex-wrap gap-3">
          {skills.map((skill, i) => (
            <Reveal key={skill} delay={i * 0.05}>
              <span className="inline-flex items-center rounded-full border border-border bg-surface px-5 py-2.5 text-sm text-foreground transition-colors hover:border-accent/50 hover:text-accent">
                {skill}
              </span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
