import Link from "next/link";

export default function NotFound() {
  return (
    <>
      <h1>404: this exhibit is missing.</h1>
      <p className="lead">The address may be mistyped, or the page was never built.</p>
      <Link href="/exhibits" className="button">Browse the exhibits</Link>
    </>
  );
}
