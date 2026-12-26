import { site } from "@/content/site";

export function Contact() {
  return (
    <footer id="contact" className="py-28 text-center md:py-44">
      <div className="wrap">
        <h2 className="display text-[clamp(3rem,10vw,7rem)]">Let&rsquo;s talk.</h2>
        <p className="lede mx-auto mt-6 max-w-[32rem] text-muted">{site.availability}</p>
        <a href={`mailto:${site.email}`} className="solid-button mt-9 text-lg">
          Email me
        </a>
        <p className="mt-8 flex flex-wrap justify-center gap-x-8 gap-y-3">
          {site.resume && (
            <a href={site.resume} className="text-link">
              CV
            </a>
          )}
          <a href={site.github} className="text-link">
            GitHub
          </a>
          <a href={site.linkedin} className="text-link">
            LinkedIn
          </a>
        </p>
      </div>
    </footer>
  );
}
