import React from "react";
import type { Metadata } from "next";
import { getNewsBySlug } from "@/lib/directus";
import { parseMarkdown } from "@/lib/markdown-utils";
import { notFound } from "next/navigation";
import { NewsPost } from "@/components/news/news-post";

export const dynamic = 'force-dynamic'; // @NextJS

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = await getNewsBySlug(slug);
  if (!post) return {};
  return { title: post.title, ...(post.excerpt ? { description: post.excerpt } : {}) };
}

export default async function NewsPostPage({ params }: { params: Promise<{ slug: string }> }): Promise<React.JSX.Element> {
  const { slug } = await params;
  const post = await getNewsBySlug(slug);
  if (!post) return notFound();

  const html = await parseMarkdown(post.content);

  return <NewsPost post={post} htmlContent={html} />;
}
