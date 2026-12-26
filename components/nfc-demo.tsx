"use client";

import Image from "next/image";
import { useState } from "react";
import { site } from "@/content/site";
import { asset } from "@/lib/asset";

export function NfcDemo() {
  const [open, setOpen] = useState(false);

  return (
    <div className="flex flex-col items-center gap-9">
      <div className="relative h-72 w-52">
        <div className="device absolute inset-x-4 top-0 h-72 !rounded-[1.9rem] !p-1.5">
          <div className="grid h-full place-items-center !rounded-[1.55rem] bg-white text-center text-[#1d1d1f]">
            <div className={`transition-opacity duration-500 ${open ? "opacity-100 delay-200" : "opacity-0"}`} aria-hidden={!open}>
              <Image src={asset("/images/jason.webp")} alt="" width={64} height={64} className="mx-auto size-16 rounded-full" />
              <p className="mt-2 font-semibold tracking-tight">{site.name}</p>
              <p className="text-sm text-[#636368]">Software engineer</p>
              <p className="mt-3 grid gap-1.5 text-sm font-medium">
                {["Email", "GitHub", "LinkedIn"].map((label) => (
                  <span key={label} className="rounded-full bg-[#f0f0f3] px-8 py-1">
                    {label}
                  </span>
                ))}
              </p>
            </div>
          </div>
        </div>
        <div
          aria-hidden="true"
          className={`absolute -bottom-2 left-0 flex h-28 w-44 items-end rounded-2xl bg-[linear-gradient(135deg,#f49a4e,#d9743a)] p-4 font-semibold tracking-tight text-black shadow-xl transition-transform duration-500 ease-out ${
            open ? "translate-x-20 translate-y-6 rotate-6 scale-[0.6]" : "-rotate-6"
          }`}
        >
          {site.name}
        </div>
      </div>
      <button type="button" onClick={() => setOpen(!open)} className="solid-button relative">
        {open ? "Take the card away" : "Tap the card"}
      </button>
      <p className="sr-only" role="status">
        {open ? "The phone now shows Jason's profile with contact links." : ""}
      </p>
    </div>
  );
}
