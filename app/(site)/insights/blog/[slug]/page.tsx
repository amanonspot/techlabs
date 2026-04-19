import { notFound } from "next/navigation";

import { InlineCtaForm } from "@/components/forms/InlineCtaForm";
import { PortableTextRenderer } from "@/components/ui/PortableTextRenderer";
import { getAllPosts, getPostBySlug } from "@/lib/sanity/fetch";
import { buildMetadata } from "@/lib/metadata";

interface BlogDetailPageProps {
  params: { slug: string };
}

export const revalidate = 60;

export async function generateStaticParams() {
  const posts = await getAllPosts();
  return posts.map((post) => ({ slug: post.slug.current }));
}

export async function generateMetadata({ params }: BlogDetailPageProps) {
  const post = await getPostBySlug(params.slug);

  if (!post) {
    return buildMetadata({
      title: "Insight",
      description: "Insight detail",
      path: `/insights/blog/${params.slug}`,
    });
  }

  return buildMetadata({
    title: post.title,
    description: post.excerpt || "Insight detail",
    path: `/insights/blog/${params.slug}`,
  });
}

export default async function BlogDetailPage({ params }: BlogDetailPageProps) {
  const post = await getPostBySlug(params.slug);

  if (!post) {
    notFound();
  }

  return (
    <article className="container py-16">
      <h1 className="text-4xl font-semibold">{post.title}</h1>
      <p className="mt-3 text-[var(--text-secondary)]">{post.excerpt}</p>
      {post.body ? <PortableTextRenderer value={post.body} /> : <p className="mt-8 text-[var(--text-secondary)]">Content coming soon.</p>}
      <InlineCtaForm />
    </article>
  );
}
