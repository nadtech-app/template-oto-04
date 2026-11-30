import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPage } from "@/lib/pages";
import { ThemePage } from "@/components/sites/autocare/ThemePage";

export async function generateMetadata(): Promise<Metadata> {
  const page = await getPage();
  return { title: page?.title, description: page?.description };
}

export default async function Home() {
  const page = await getPage();
  if (!page) notFound();
  return <ThemePage page={page} />;
}
