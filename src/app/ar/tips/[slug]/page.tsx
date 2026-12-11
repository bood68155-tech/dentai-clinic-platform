import type { Metadata } from "next";

import { TipArticlePage, tipMetadata } from "@/components/pages/tips";
import { TIPS } from "@/lib/tips";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return TIPS.map((tip) => ({ slug: tip.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  return tipMetadata("ar", slug);
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  return <TipArticlePage lang="ar" slug={slug} />;
}
