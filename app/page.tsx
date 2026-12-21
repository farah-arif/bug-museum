import Link from "next/link";
import { getExhibits } from "@/lib/data";

export const dynamic = "force-dynamic"; // read the env variable on each request

export default function Home() {
  const curatorNote = process.env.CURATOR_NOTE ?? "The curator has not left a note yet.";
  return (
    <>
      <h1>Every bug here really happened.</h1>
      <p className="lead">Read what went wrong, guess the cause, then see what it teaches the rest of us.</p>
      <Link href="/exhibits" className="button">Visit the {getExhibits().length} exhibits</Link>
      <blockquote>{curatorNote}</blockquote>
    </>
  );
}
