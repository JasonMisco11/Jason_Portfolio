import { expect, test } from "@playwright/test";
import { entries, fallback } from "../content/answers";
import { findAnswer } from "../lib/chat";
import { toGift } from "../lib/gift";

const idOf = (question: string) => entries.find((entry) => entry === findAnswer(question))?.id ?? "fallback";

const expected: Record<string, string> = {
  "Who are you?": "me",
  "What have you built?": "projects",
  "What's your stack?": "skills",
  "Do you know React?": "skills",
  "Where have you worked?": "experience",
  "Where are you based?": "location",
  "What time zone are you in?": "location",
  "Are you available?": "availability",
  "How can I contact you?": "contact",
  "Tell me about ChaleChop": "chalechop",
  "How do you handle failed payments?": "payments",
  "What is BTF Workspace?": "btf",
  "Can I get a smart business card?": "card",
  "Do you make NFC cards?": "card",
  "Hi, can I see your resume?": "resume",
  "Are you AI?": "site",
  "What did you study?": "education",
  "hello": "hello",
  "What's the meaning of life?": "fallback",
  "Which hill is highest?": "fallback",
};

for (const [question, id] of Object.entries(expected)) {
  test(`answers "${question}" with ${id}`, () => expect(idOf(question)).toBe(id));
}

test("every suggested question has a written answer", () => {
  const suggested = [...entries, fallback].flatMap((entry) => entry.followUps ?? []);
  expect(suggested.filter((question) => findAnswer(question) === fallback)).toEqual([]);
});

test("GIFT output escapes special characters", () => {
  expect(toGift("Is 1=1?", "{yes}", ["no", " "])).toBe("::Is 1\\=1?::\nIs 1\\=1? {\n  =\\{yes\\}\n  ~no\n}");
});
