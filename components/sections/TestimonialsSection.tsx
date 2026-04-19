import type { Testimonial } from "@/types";
import { TestimonialCard } from "@/components/cards/TestimonialCard";

interface TestimonialsSectionProps {
  testimonials: Testimonial[];
}

export function TestimonialsSection({ testimonials }: TestimonialsSectionProps) {
  return (
    <section className="container py-16">
      <h2 className="text-3xl font-medium">What partners say</h2>
      <div className="mt-8 grid gap-4 lg:grid-cols-3">
        {testimonials.map((item) => (
          <TestimonialCard key={item._id} item={item} />
        ))}
      </div>
    </section>
  );
}
