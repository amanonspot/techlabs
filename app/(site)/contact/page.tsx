import { ContactForm } from "@/components/forms/ContactForm";
import { CalendlyEmbed } from "@/components/forms/CalendlyEmbed";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata({
  title: "Contact",
  description: "Book a strategy call and share your growth goals.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <section className="container py-16">
      <h1 className="text-4xl font-semibold">Book a strategy call</h1>
      <p className="mt-3 max-w-3xl text-[var(--text-secondary)]">
        Tell us where your business is stuck and we will send a practical roadmap within 24 hours.
      </p>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <div className="surface p-6">
          <h2 className="text-xl font-medium">Contact details</h2>
          <p className="mt-3 text-sm text-[var(--text-secondary)]">India · GCC · UK · US</p>
          <p className="mt-2 text-sm text-[var(--text-secondary)]">hello@spototechlabs.com</p>
          <p className="mt-2 text-sm text-[var(--text-secondary)]">We respond within 24 hours</p>
          <div className="mt-6">
            <ContactForm />
          </div>
        </div>

        <div className="surface p-2">
          <CalendlyEmbed />
        </div>
      </div>
    </section>
  );
}
