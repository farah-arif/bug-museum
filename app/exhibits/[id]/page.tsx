import Link from "next/link";
import { notFound } from "next/navigation";
import Diagnose from "@/components/Diagnose";
import { getExhibit, getExhibits } from "@/lib/data";

export function generateStaticParams() {
  return getExhibits().map((e) => ({ id: e.id }));
}

export default async function ExhibitPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const exhibit = getExhibit(id);
  if (!exhibit) notFound();

  return (
    <article>
      <h1>{exhibit.name}</h1>
      <p>{exhibit.year}, {exhibit.type.toLowerCase()} failure</p>
      <p className="lead">{exhibit.story}</p>
      <Diagnose key={exhibit.id} options={exhibit.options} answer={exhibit.answer} lesson={exhibit.lesson} />
      <Link href="/exhibits">Back to all exhibits</Link>
    </article>
  );
}
