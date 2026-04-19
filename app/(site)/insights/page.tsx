import { BlogCard } from "@/components/cards/BlogCard";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { getAllPosts } from "@/lib/sanity/fetch";
import { buildMetadata } from "@/lib/metadata";

export const revalidate = 60;

export const metadata = buildMetadata({
  title: "Insights",
  description: "Articles on product, growth, and digital systems execution.",
  path: "/insights",
});

export default async function InsightsPage() {
  const posts = await getAllPosts();

  return (
    <>
      <section className="container py-16">
        <h1 className="text-4xl font-semibold">Insights</h1>
        <div className="mt-8 grid gap-4 lg:grid-cols-3">
          {posts.map((post) => (
            <BlogCard key={post._id} item={post} />
          ))}
        </div>
      </section>
      <CtaBanner />
    </>
  );
}
