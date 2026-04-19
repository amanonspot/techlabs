import { TECH_STACK } from "@/lib/content";
import { Tag } from "@/components/ui/Tag";

export function TechStack() {
  return (
    <section className="container py-16">
      <h2 className="text-3xl font-medium">Technology stack</h2>
      <div className="mt-6 flex flex-wrap gap-2">
        {TECH_STACK.map((tool) => (
          <Tag key={tool.name}>{tool.name}</Tag>
        ))}
      </div>
    </section>
  );
}
