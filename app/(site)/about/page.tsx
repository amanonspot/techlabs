import { CtaBanner } from "@/components/sections/CtaBanner";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata({
  title: "About",
  description: "Meet the team and mission behind SpotoTechLabs.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <section className="container py-16">
        <h1 className="text-4xl font-semibold">About SpotoTechLabs</h1>
        <p className="mt-3 max-w-3xl text-[var(--text-secondary)]">
          We combine product thinking, engineering rigor, and growth systems to drive measurable business outcomes.
        </p>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          <article className="card p-5">
            <h2 className="text-xl font-medium">Mission</h2>
            <p className="mt-2 text-sm text-[var(--text-secondary)]">
              Help ambitious teams remove digital friction and unlock growth through better systems.
            </p>
          </article>
          <article className="card p-5">
            <h2 className="text-xl font-medium">Culture</h2>
            <p className="mt-2 text-sm text-[var(--text-secondary)]">
              Outcome-first, transparent process, and close partnership with internal stakeholders.
            </p>
          </article>
        </div>
      </section>
      <CtaBanner />
    </>
  );
}
