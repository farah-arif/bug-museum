"use client";
import { useState } from "react";

type Props = { options: string[]; answer: number; lesson: string };

export default function Diagnose({ options, answer, lesson }: Props) {
  const [picked, setPicked] = useState<number | null>(null);
  const done = picked !== null;

  return (
    <section className="placard">
      <h2>What caused it?</h2>
      {options.map((option, i) => (
        <button key={option} disabled={done} className={done && i === answer ? "right" : done && i === picked ? "wrong" : ""} onClick={() => setPicked(i)}>
          {option}
        </button>
      ))}
      {done && (
        <div role="status">
          <p><strong>{picked === answer ? "Correct diagnosis." : `Not this time. The cause: ${options[answer]}.`}</strong></p>
          <p>{lesson}</p>
          <button onClick={() => setPicked(null)}>Try again</button>
        </div>
      )}
    </section>
  );
}
