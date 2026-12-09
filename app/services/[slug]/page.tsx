import { getLocale } from "@/src/i18n/server";
import { translate } from "@/src/i18n/messages";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { services } from "@/src/data/services";
import { ServiceDetail } from "../service-view";

import { CompetitionDetail } from "../competition-detail";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }));
}

async function resolveService({ params }: Props) {
  const { slug } = await params;
  return services.find(service => service.slug === slug) ?? notFound();
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const service = await resolveService(props);
  const locale = await getLocale();
  return { title: translate(locale, service.name) + " | EasyKids Robotics", description: translate(locale, service.summary) };
}

export default async function Page(props: Props) {
  const service = await resolveService(props);
  return service.slug === "competitions" ? <CompetitionDetail service={service} /> : <ServiceDetail service={service} />;
}
