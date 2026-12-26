"use client";

import { useState } from "react";
import { toGift } from "@/lib/gift";

export function GiftDemo() {
  const [question, setQuestion] = useState("What is the capital of Ghana?");
  const [correct, setCorrect] = useState("Accra");
  const [wrong, setWrong] = useState("Kumasi, Tamale");

  return (
    <div className="grid gap-3 md:grid-cols-2 md:gap-8">
      <div className="grid content-start gap-3">
        <label className="grid gap-1 text-[0.9375rem]">
          Question
          <input className="field !bg-tile" value={question} onChange={(e) => setQuestion(e.target.value)} />
        </label>
        <div className="grid gap-3 sm:grid-cols-2">
          <label className="grid gap-1 text-[0.9375rem]">
            Right answer
            <input className="field !bg-tile" value={correct} onChange={(e) => setCorrect(e.target.value)} />
          </label>
          <label className="grid gap-1 text-[0.9375rem]">
            Wrong answers
            <input className="field !bg-tile" value={wrong} onChange={(e) => setWrong(e.target.value)} />
          </label>
        </div>
      </div>
      <pre
        aria-label="GIFT output"
        tabIndex={0}
        className="mt-1 min-h-44 md:mt-0 overflow-x-auto rounded-2xl bg-[#1d1d1f] p-5 font-mono text-[0.875rem] leading-relaxed text-[#f5f5f7]"
      >
        {toGift(question, correct, wrong.split(","))}
      </pre>
    </div>
  );
}
