import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPage, listSlugs } from "@/lib/pages";
import { ThemePage } from "@/components/sites/autocare/ThemePage";

type Props = { params: Promise<{ slug: string[] }> };

export const dynamicParams = false;

export async function generateStaticParams() {
  return (await listSlugs()).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const page = await getPage((await params).slug);
  return { title: page?.title, description: page?.description };
}

export default async function CatchAll({ params }: Props) {
  const page = await getPage((await params).slug);
  if (!page) notFound();
  return <ThemePage page={page} />;
}
