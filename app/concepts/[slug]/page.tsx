import { notFound } from "next/navigation";
import { concepts, getConcept } from "../concepts";
import ConceptView from "../../_components/ConceptView";

export function generateStaticParams() {
  return concepts.map((c) => ({ slug: c.slug }));
}

export default function ConceptPage({ params }: { params: { slug: string } }) {
  const concept = getConcept(params.slug);
  if (!concept) notFound();
  return <ConceptView concept={concept} />;
}
