import Image from "next/image";
import type { ReactNode } from "react";
import { cardRequests, projects, site, type Project } from "@/content/site";
import { DemoVideo } from "./demo-video";
import { GiftDemo } from "./gift-demo";
import { NfcDemo } from "./nfc-demo";
import { asset } from "@/lib/asset";

export function Projects() {
  return (
    <section aria-labelledby="projects-title" className="py-24 md:py-36">
      <div className="wrap">
        <h2 id="projects-title" className="display text-[clamp(2.5rem,6.6vw,4.75rem)]">
          More things I&rsquo;ve built.
        </h2>
        <div className="mt-12 grid gap-5 md:grid-cols-6">
          <Card project={projects["btf-workspace"]} className="md:col-span-6" />
          <Card project={projects["btf-website"]} className="md:col-span-4">
            <Image
              src={asset("/images/btf-website.webp")}
              alt="The BTF Educational Consult home page, headed Building a Future-Ready Education System"
              width={1440}
              height={900}
              className="w-full rounded-2xl border border-line"
            />
          </Card>
          <Card project={projects["btf-app"]} className="md:col-span-2">
            <Image
              src={asset("/images/btf-app.webp")}
              alt="The BTF app’s Learn screen, with a study assistant and a mathematics course in progress"
              width={600}
              height={1304}
              className="mx-auto w-full max-w-[13rem] rounded-[1.75rem] border border-line"
            />
          </Card>
          <Card project={projects.joseph} className="md:col-span-3">
            <Image
              src={asset("/images/joseph.webp")}
              alt="The Joseph Initiative home page, headed Preparation leading to purposeful placement"
              width={1440}
              height={900}
              className="w-full rounded-2xl border border-line"
            />
          </Card>
          <Card project={projects.saf} className="md:col-span-3">
            <Image
              src={asset("/images/saf-interior.webp")}
              alt="The SAF Interior home page, with photos of a kitchen and window blinds"
              width={1440}
              height={900}
              className="w-full rounded-2xl border border-line"
            />
          </Card>
          <Card project={projects.gift} className="md:col-span-6">
            <GiftDemo />
          </Card>
          <Card project={projects.nfc} className="md:col-span-6">
            <div className="grid items-center gap-12 md:grid-cols-2">
              <NfcDemo />
              <CardRequest />
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}

function CardRequest() {
  return (
    <div id="smart-card">
      <h4 className="text-2xl leading-tight font-semibold tracking-[-0.03em]">Request a smart business card</h4>
      <p className="mt-2 text-muted">Who is it for? Your choice opens an email to me with the details to fill in.</p>
      <ul className="mt-5 grid gap-3">
        {cardRequests.map((request) => (
          <li key={request.label}>
            <a href={request.href} className="block rounded-2xl bg-tile px-5 py-4 transition-opacity hover:opacity-75">
              <span className="block text-lg font-semibold tracking-tight">{request.label}</span>
              <span className="text-muted">{request.detail}</span>
            </a>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-[0.9375rem] text-muted">
        No email app? Write to <span className="font-medium break-words text-ink select-all">{site.email}</span>.
      </p>
    </div>
  );
}

function Card({ project, className, children }: { project: Project; className: string; children?: ReactNode }) {
  const links = [project.link, project.playStore, project.link2].filter((link) => link !== undefined);

  return (
    <article className={`flex flex-col rounded-[2rem] bg-band p-6 sm:p-8 ${className}`}>
      <h3 className="text-[1.75rem] leading-tight font-semibold tracking-[-0.03em]">{project.name}</h3>
      <p className="mt-2 max-w-[38rem] text-muted">{project.summary}</p>
      {(children || project.video) && (
        <div className="flex grow flex-col justify-center py-7 last:pb-0">
          {project.video ? <DemoVideo video={project.video} /> : children}
        </div>
      )}
      {(links.length > 0 || project.stack.length > 1) && (
        <div className="flex flex-wrap justify-between gap-x-6 gap-y-2 text-[0.9375rem]">
          {links.length > 0 && (
            <div className="flex flex-wrap gap-x-6 gap-y-2">
              {links.map((link) => (
                <a key={link.href} href={link.href} className="text-link font-medium">
                  {link.label}
                </a>
              ))}
            </div>
          )}
          {project.stack.length > 1 && <p className="text-muted">{project.stack.join(", ")}</p>}
        </div>
      )}
    </article>
  );
}
