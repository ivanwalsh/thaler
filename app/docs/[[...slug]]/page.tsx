import { notFound } from 'next/navigation';
import { ENDPOINT_BY_ID, ENDPOINTS } from '@/lib/endpoints';
import DocsClient from './DocsClient';

interface Props {
  params: { slug?: string[] };
}

export function generateStaticParams() {
  return ENDPOINTS.map((ep) => ({
    slug: [ep.tag.toLowerCase(), ep.id],
  }));
}

export default function DocsPage({ params }: Props) {
  const slug = params.slug ?? [];
  const endpointId = slug[slug.length - 1] ?? ENDPOINTS[0].id;
  const endpoint = ENDPOINT_BY_ID[endpointId];

  if (!endpoint) notFound();

  return <DocsClient endpoint={endpoint} />;
}
