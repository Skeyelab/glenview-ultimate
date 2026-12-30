import React from "react";
import type { Metadata } from "next";
import { getNewsList } from "@/lib/directus";
import { NewsHeader } from "@/components/news/news-header";
import { NewsList } from "@/components/news/news-list";

export const dynamic = 'force-dynamic'; // @NextJS

export const metadata: Metadata = {
  title: "News",
  description: "News from Glenview Ultimate, the youth ultimate frisbee club in Glenview, IL.",
};

export default async function NewsIndex(): Promise<React.JSX.Element> {
  const posts = await getNewsList();

  return (
    <div className="space-y-6">
      <NewsHeader />
      <NewsList posts={posts} />
    </div>
  );
}
