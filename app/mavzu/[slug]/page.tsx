import React from "react";
import { TOPICS } from "@/lib/data";
import { TopicClient } from "./TopicClient";

export function generateStaticParams() {
  return TOPICS.map((t) => ({ slug: t.slug }));
}

export default async function TopicPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <TopicClient slug={slug} />;
}
