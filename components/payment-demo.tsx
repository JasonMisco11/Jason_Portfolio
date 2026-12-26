"use client";

import { useState } from "react";

type Step = { title: string; detail: string; tone?: "wait" | "refund" | "done" };

const cases: { id: string; label: string; steps: Step[] }[] = [
  {
    id: "normal",
    label: "All goes well",
    steps: [
      { title: "The customer orders", detail: "Nothing is charged yet." },
      { title: "The vendor accepts", detail: "Only now can the customer pay. The vendor can also say no." },
      { title: "The payment is verified", detail: "The callback is checked first. An unverified message changes nothing." },
      { title: "Cooking starts", detail: "The vendor never cooks for an order that hasn't been paid.", tone: "done" },
    ],
  },
  {
    id: "cancelled",
    label: "The vendor can't make it",
    steps: [
      { title: "The vendor accepts", detail: "The order looks fine, so the customer can pay." },
      { title: "The customer pays", detail: "By mobile money or card, through Paystack." },
      { title: "The vendor has to cancel", detail: "The order can't be made after all.", tone: "wait" },
      { title: "The customer is refunded", detail: "They get the full amount back.", tone: "refund" },
    ],
  },
  {
    id: "late",
    label: "The webhook is late",
    steps: [
      { title: "The customer pays", detail: "The vendor has accepted, but Paystack's confirmation hasn't arrived yet." },
      { title: "ChaleChop holds on", detail: "A 12-minute window stays open for the late webhook.", tone: "wait" },
      { title: "The webhook arrives", detail: "It's verified like any other before the order moves." },
      { title: "The payment is caught", detail: "It isn't lost just because the message was slow.", tone: "done" },
    ],
  },
];

const tones = {
  wait: "bg-[#ffd60a] text-black",
  refund: "bg-chop text-black",
  done: "bg-[#30d158] text-black",
};

export function PaymentDemo() {
  const [active, setActive] = useState(cases[0]);

  return (
    <div className="mt-10 rounded-[2rem] bg-tile p-5 sm:p-9">
      <div role="group" aria-label="Payment case" className="flex flex-wrap gap-1 rounded-[1.5rem] bg-band p-1 sm:w-fit">
        {cases.map((item) => (
          <button
            key={item.id}
            type="button"
            aria-pressed={item.id === active.id}
            onClick={() => setActive(item)}
            className="min-h-11 grow rounded-full px-5 font-medium text-muted transition-colors hover:text-ink aria-pressed:bg-solid aria-pressed:text-on-solid"
          >
            {item.label}
          </button>
        ))}
      </div>

      <ol key={active.id} aria-live="polite" className="mt-9 grid gap-7 md:grid-cols-4 md:gap-6">
        {active.steps.map((step, i) => (
          <li
            key={step.title}
            className="step-in relative grid grid-cols-[2.25rem_1fr] gap-x-4 md:block"
            style={{ animationDelay: `${i * 0.22}s` }}
          >
            {i < active.steps.length - 1 && (
              <span
                aria-hidden="true"
                className="absolute top-11 -bottom-5 left-[1.0625rem] w-0.5 rounded-full bg-line md:top-[1.0625rem] md:-right-3 md:bottom-auto md:left-12 md:h-0.5 md:w-auto"
              />
            )}
            <span
              className={`grid size-9 place-items-center rounded-full font-semibold ${
                step.tone ? tones[step.tone] : "bg-band"
              }`}
            >
              {i + 1}
            </span>
            <div className="md:mt-5">
              <p className="text-lg leading-snug font-semibold tracking-tight">{step.title}</p>
              <p className="mt-1.5 text-muted">{step.detail}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
