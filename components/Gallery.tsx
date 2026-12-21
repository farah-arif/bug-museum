"use client";
import Link from "next/link";
import { useState } from "react";
import type { Exhibit } from "@/lib/data";

export default function Gallery({ exhibits }: { exhibits: Exhibit[] }) {
  const [query, setQuery] = useState("");
  const [type, setType] = useState("All");
  const types = ["All", ...new Set(exhibits.map((e) => e.type))];
  const shown = exhibits.filter(
    (e) =>
      (type === "All" || e.type === type) &&
      `${e.name} ${e.story} ${e.year}`.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <>
      <input aria-label="Search exhibits" placeholder="Search by name, year or word" value={query} onChange={(e) => setQuery(e.target.value)} />
      <div className="filters">
        {types.map((t) => (
          <button key={t} aria-pressed={t === type} onClick={() => setType(t)}>{t}</button>
        ))}
      </div>
      {shown.length === 0 && <p>No exhibit matches. Try another word or choose All.</p>}
      <ul className="wall">
        {shown.map((e) => (
          <li key={e.id}>
            <Link href={`/exhibits/${e.id}`}>
              <strong>{e.name}</strong>
              <span>{e.year}, {e.type.toLowerCase()}</span>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
