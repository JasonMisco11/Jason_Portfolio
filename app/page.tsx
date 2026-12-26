import { Chat } from "@/components/chat";
import { ChaleChop } from "@/components/chalechop";
import { Contact } from "@/components/contact";
import { Experience } from "@/components/experience";
import { Nav } from "@/components/nav";
import { Projects } from "@/components/projects";
import { site } from "@/content/site";

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  jobTitle: site.role,
  url: site.url,
  sameAs: [site.github, site.linkedin],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, "\\u003c") }}
      />
      <Nav />
      <main>
        <Chat />
        <ChaleChop />
        <Projects />
        <Experience />
      </main>
      <Contact />
    </>
  );
}
