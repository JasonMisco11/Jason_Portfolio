"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type FormEvent } from "react";
import type { Answer } from "@/content/answers";
import { site } from "@/content/site";
import { scriptedResponder } from "@/lib/chat";
import { Icon, type IconName } from "./icons";
import { asset } from "@/lib/asset";

const topics: { label: string; icon: IconName; question: string }[] = [
  { label: "Me", icon: "me", question: "Who are you?" },
  { label: "Projects", icon: "projects", question: "What have you built?" },
  { label: "Skills", icon: "skills", question: "What’s your stack?" },
  { label: "Experience", icon: "experience", question: "Where have you worked?" },
  { label: "Location", icon: "location", question: "Where are you based?" },
  { label: "Contact", icon: "contact", question: "How can I contact you?" },
];

type Message = { id: number; from: "visitor"; text: string } | { id: number; from: "jason"; answer: Answer };

// Swap this for a Responder that calls an API to use a real model.
const respond = scriptedResponder;

export function Chat() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [draft, setDraft] = useState("");
  const [waiting, setWaiting] = useState(false);
  const logRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const nextId = useRef(0);

  const chatting = messages.length > 0;
  const last = messages.at(-1);
  const followUps = !waiting && last?.from === "jason" ? (last.answer.followUps ?? []) : [];

  useEffect(() => {
    const log = logRef.current;
    const question = [...(log?.querySelectorAll<HTMLElement>("[data-question]") ?? [])].at(-1);
    // Keep the latest question at the top, so a long answer reads from its start.
    if (log && question) log.scrollTop = question.offsetTop - 20;
  }, [messages, waiting]);

  async function ask(question: string) {
    const text = question.trim();
    if (!text || waiting) return;
    setDraft("");
    setMessages((all) => [...all, { id: nextId.current++, from: "visitor", text }]);
    setWaiting(true);
    const answer = await respond(text);
    setMessages((all) => [...all, { id: nextId.current++, from: "jason", answer }]);
    setWaiting(false);
  }

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    void ask(draft);
  }

  function clear() {
    setMessages([]);
    inputRef.current?.focus();
  }

  return (
    <section id="top" className="relative flex min-h-svh flex-col items-center justify-center px-5 pt-24 pb-14">
      <div className="aura" aria-hidden="true" />

      <div className="relative flex w-full flex-col items-center text-center">
        <p className="text-xl font-medium tracking-tight sm:text-2xl">Hey, I&rsquo;m Jason 👋</p>
        <h1
          className={`display mt-2 transition-[font-size] duration-500 ${
            chatting ? "text-[clamp(1.75rem,4vw,2.5rem)]" : "text-[clamp(2.75rem,8.4vw,6rem)]"
          }`}
        >
          {site.role}
        </h1>

        {!chatting && (
          <>
            <p className="lede mt-5 max-w-[36rem]">{site.intro}</p>
            <Image
              src={asset("/images/jason.webp")}
              alt="Portrait of Jason Asamoah"
              width={560}
              height={560}
              preload
              className="mt-8 size-40 rounded-full sm:size-48"
            />
          </>
        )}

        {chatting && (
          <div className="glass mt-6 w-full max-w-[42rem] rounded-[1.75rem] text-left">
            <div className="flex items-center justify-between border-b border-line px-5 py-3">
              <span className="flex items-center gap-3 font-medium">
                <Image src={asset("/images/jason.webp")} alt="" width={36} height={36} className="size-9 rounded-full" />
                Jason
              </span>
              <button type="button" onClick={clear} className="text-link px-2 py-1 text-[0.9375rem]">
                Clear chat
              </button>
            </div>
            <div
              ref={logRef}
              role="log"
              aria-label="Conversation"
              tabIndex={0}
              className="relative flex h-[min(24rem,42svh)] flex-col gap-3 overflow-y-auto overscroll-contain rounded-b-[1.75rem] px-5 py-5"
            >
              {messages.map((message) =>
                message.from === "visitor" ? (
                  <p
                    key={message.id}
                    data-question
                    className="bubble-in max-w-[82%] self-end rounded-[1.25rem] rounded-br-md bg-solid px-4 py-2.5 text-on-solid"
                  >
                    <span className="sr-only">You asked: </span>
                    {message.text}
                  </p>
                ) : (
                  <div
                    key={message.id}
                    className="bubble-in max-w-[88%] self-start rounded-[1.25rem] rounded-bl-md bg-tile px-4 py-2.5"
                  >
                    <p>{message.answer.text}</p>
                    {message.answer.links && (
                      <p className="mt-1.5 flex flex-wrap gap-x-5 gap-y-1 pb-0.5">
                        {message.answer.links.map((link) => (
                          <a key={link.href} href={link.href} className="text-link font-medium">
                            {link.label}
                          </a>
                        ))}
                      </p>
                    )}
                  </div>
                ),
              )}
              {waiting && (
                <div className="bubble-in flex gap-1.5 self-start rounded-[1.25rem] rounded-bl-md bg-tile px-4 py-4">
                  <span className="sr-only">Jason is typing</span>
                  {[0, 1, 2].map((i) => (
                    <span
                      key={i}
                      className="dot size-2 rounded-full bg-muted"
                      style={{ animationDelay: `${i * 0.16}s` }}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {followUps.length > 0 && (
          <div className="-mx-5 -mb-4 flex max-w-[100vw] gap-2 self-stretch overflow-x-auto px-5 pt-4 pb-6 [scrollbar-width:none] sm:justify-center">
            {followUps.map((question) => (
              <button
                key={question}
                type="button"
                onClick={() => ask(question)}
                className="glass glass-press min-h-11 shrink-0 rounded-full px-4 text-[0.9375rem]"
              >
                {question}
              </button>
            ))}
          </div>
        )}

        <form
          onSubmit={onSubmit}
          className="glass mt-6 flex w-full max-w-[38rem] items-center rounded-full p-1.5 pl-6 focus-within:outline-3 focus-within:outline-offset-3 focus-within:outline-link"
        >
          <input
            ref={inputRef}
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            aria-label="Ask me anything"
            placeholder="Ask me anything"
            autoComplete="off"
            maxLength={300}
            className="min-w-0 flex-1 bg-transparent py-2.5 text-lg outline-none placeholder:text-muted"
          />
          <button
            type="submit"
            aria-label="Send question"
            className="grid size-12 shrink-0 place-items-center rounded-full bg-solid text-on-solid transition-transform active:scale-90"
          >
            <Icon name="send" />
          </button>
        </form>

        {!chatting && (
          <div className="mt-5 grid w-full max-w-[24rem] grid-cols-3 gap-2.5 sm:max-w-[46rem] sm:grid-cols-6">
            {topics.map((topic) => (
              <button
                key={topic.label}
                type="button"
                onClick={() => ask(topic.question)}
                className="glass glass-press flex flex-col items-center gap-1.5 rounded-[1.375rem] py-4 text-[0.9375rem] font-medium"
              >
                <Icon name={topic.icon} />
                {topic.label}
              </button>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
