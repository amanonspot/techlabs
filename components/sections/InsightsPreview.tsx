import type { BlogArticle } from "@/types";
import { BlogCard } from "@/components/cards/BlogCard";

interface InsightsPreviewProps {
  posts: BlogArticle[];
}

export function InsightsPreview({ posts }: InsightsPreviewProps) {
  return (
    <section className="container py-16">
      <h2 className="text-3xl font-medium">Insights</h2>
      <div className="mt-8 grid gap-4 lg:grid-cols-3">
        {posts.map((post) => (
          <BlogCard key={post._id} item={post} />
        ))}
      </div>
    </section>
  );
}
