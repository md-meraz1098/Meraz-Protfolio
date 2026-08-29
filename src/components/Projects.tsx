import { ArrowUpRight } from "lucide-react";
import Reveal from "./Reveal";

const projects = [
  {
    title: "Meraz — Modern Clothing",
    description:
      "A full e-commerce site with a complete product catalog, cart, and checkout flow. Integrated bKash for local payments and automated email notifications for every order.",
    tech: ["Next.js", "Tailwind CSS", "bKash Payment", "Resend (Email)"],
    href: "https://meraz-cloting.vercel.app",
  },
  {
    title: "Belivers — Premium Fashion House",
    description:
      "A curated fashion e-commerce experience with smooth page transitions and a premium, minimal design language built to highlight the products.",
    tech: ["Next.js", "Tailwind CSS", "Framer Motion"],
    href: "https://belivers-store.vercel.app",
  },
  {
    title: "আঁচ ও কাষ্ঠ — Fine Dining Restaurant",
    description:
      "A premium restaurant website in Bengali with an elegant menu showcase, a table reservation system, a photo gallery, and integrated Google Maps for the location.",
    tech: ["Next.js", "Tailwind CSS", "Framer Motion"],
    href: "https://reataurant-site.vercel.app",
  },
  {
    title: "Multi-Vendor Marketplace",
    description:
      "A full-featured multi-vendor marketplace platform where sellers can list products and customers can browse, favorite, and contact sellers directly via WhatsApp. Features seller/customer authentication, a product management dashboard, and email-based password reset.",
    tech: ["Next.js", "React", "Tailwind CSS", "MongoDB", "Mongoose", "Resend"],
    href: "https://marketplace-qub900.vercel.app",
  },
  {
    title: "ONE 7 | Exclusive Attar",
    description:
      "A luxury attar e-commerce website featuring hand-blended fragrances, a product collection, shopping cart, and bKash payment integration.",
    tech: ["Next.js", "React", "Tailwind CSS", "MongoDB", "Resend"],
    href: "https://perfium-tan.vercel.app",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-28 sm:py-36 border-t border-border">
      <div className="section-container">
        <Reveal>
          <h2 className="text-sm font-medium uppercase tracking-[0.2em] text-accent">
            Selected Work
          </h2>
          <p className="mt-4 max-w-2xl text-2xl sm:text-3xl font-medium text-foreground">
            Projects built end-to-end, from storefront to checkout.
          </p>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project, i) => (
            <Reveal key={project.title} delay={i * 0.12}>
              <a
                href={project.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full flex-col justify-between rounded-2xl border border-border bg-surface p-8 transition-all hover:border-accent/50 hover:bg-surface-2"
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="text-xl font-semibold tracking-tight">
                      {project.title}
                    </h3>
                    <ArrowUpRight
                      size={22}
                      className="shrink-0 text-muted transition-all group-hover:text-accent group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </div>
                  <p className="mt-4 text-muted leading-relaxed">
                    {project.description}
                  </p>
                </div>

                <div className="mt-8">
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="rounded-full border border-border bg-background/60 px-3 py-1 text-xs text-muted"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-accent">
                    View Live Site
                    <ArrowUpRight
                      size={14}
                      className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </span>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
