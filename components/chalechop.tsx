import Image from "next/image";
import { projects } from "@/content/site";
import { DemoVideo } from "./demo-video";
import { PaymentDemo } from "./payment-demo";
import { asset } from "@/lib/asset";

const roles = [
  { name: "Customers", does: "order and pay" },
  { name: "Vendors", does: "sell their food" },
  { name: "Riders", does: "deliver it" },
  { name: "Admins", does: "run the platform" },
];

export function ChaleChop() {
  const project = projects.chalechop;

  return (
    <section id="work" aria-labelledby="chalechop-title" className="overflow-clip bg-band">
      <div id="chalechop" className="wrap grid items-center gap-x-16 gap-y-14 py-24 md:grid-cols-[1.2fr_1fr] md:py-36">
        <div>
          <h2 id="chalechop-title" className="display text-[clamp(3.25rem,10vw,7rem)] text-chop">
            ChaleChop
          </h2>
          <p className="lede mt-6 max-w-[31rem]">{project.summary}</p>
          <dl className="mt-10 grid max-w-[27rem] grid-cols-2 gap-x-8 gap-y-5">
            {roles.map((role) => (
              <div key={role.name}>
                <dt className="text-xl font-semibold tracking-tight">{role.name}</dt>
                <dd className="text-muted">{role.does}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3">
            <a href={project.link!.href} className="solid-button">
              {project.link!.label}
            </a>
            <a href="#payments" className="text-link">
              See how payments work
            </a>
          </div>
          <p className="mt-8 text-[0.9375rem] text-muted">Built with {project.stack.join(", ")}</p>
        </div>

        <div className="relative mx-auto w-full max-w-[27rem] pb-14 md:pb-20">
          <div className="device phone-rise ml-auto w-[58%]">
            <div>
              <Image
                src={asset("/images/chalechop-order.webp")}
                alt="ChaleChop’s order page, with a tool that finds food for a budget of 30, 50 or 100 cedis"
                width={780}
                height={1688}
                className="w-full"
              />
            </div>
          </div>
          <div className="device phone-rise absolute bottom-0 left-0 w-[58%]">
            <div>
              <Image
                src={asset("/images/chalechop.webp")}
                alt="ChaleChop’s home page, headed Chale, chop, with meals and groceries brought to students on campus"
                width={780}
                height={1688}
                className="w-full"
              />
            </div>
          </div>
        </div>
      </div>

      {project.video && (
        <div className="wrap pb-24">
          <DemoVideo video={project.video} />
        </div>
      )}

      <div id="payments" className="wrap pb-24 md:pb-36">
        <h3 className="display max-w-[15ch] text-[clamp(2.25rem,5.6vw,4rem)]">Built for payments that go wrong.</h3>
        <p className="lede mt-5 max-w-[36rem] text-muted">
          The vendor accepts first, then the customer pays, and only then does cooking start. Pick a case to see what
          happens when something slips.
        </p>
        <PaymentDemo />
      </div>
    </section>
  );
}
