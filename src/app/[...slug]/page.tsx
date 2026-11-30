import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { pages } from "@/components/sites/autocare/data";
import { ContentPage } from "@/components/sites/autocare/storefront";

type Props = { params: Promise<{ slug: string[] }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(pages).filter((path) => path !== "/search").map((path) => ({ slug: path.slice(1).split("/") }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const page = pages["/" + slug.join("/")];
  return page ? { title: page.title, description: page.description } : {};
}

export default async function ContentRoute({ params }: Props) {
  const { slug } = await params;
  const path = "/" + slug.join("/");
  const page = pages[path];
  if (!page) notFound();
  return <ContentPage page={page} path={path} />;
}
