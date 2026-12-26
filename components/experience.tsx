import { education, experience, skills } from "@/content/site";

export function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="bg-band py-24 md:py-36">
      <div className="wrap">
        <h2 id="experience-title" className="display text-[clamp(2.5rem,6.6vw,4.75rem)]">
          Experience
        </h2>
        <div className="mt-12 divide-y divide-line border-y border-line">
          {experience.map((job) => (
            <article key={job.company} className="grid gap-x-12 gap-y-4 py-9 md:grid-cols-[1fr_1.6fr]">
              <div>
                <h3 className="text-[1.5rem] leading-tight font-semibold tracking-[-0.025em]">{job.company}</h3>
                <p className="mt-1.5">{job.role}</p>
                <p className="text-muted">
                  {job.dates}, {job.place}
                </p>
              </div>
              <ul className="grid max-w-[38rem] gap-3">
                {job.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </article>
          ))}
          <article className="grid gap-x-12 gap-y-4 py-9 md:grid-cols-[1fr_1.6fr]">
            <h3 className="text-[1.5rem] leading-tight font-semibold tracking-[-0.025em]">{education.school}</h3>
            <p>
              {education.degree}
              <span className="block text-muted">{education.dates}</span>
            </p>
          </article>
        </div>

        <h2 id="skills" className="display mt-24 text-[clamp(2.5rem,6.6vw,4.75rem)] md:mt-36">
          Skills
        </h2>
        <dl className="mt-10 grid gap-x-12 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((group) => (
            <div key={group.group}>
              <dt className="text-xl font-semibold tracking-tight">{group.group}</dt>
              <dd className="mt-1.5 text-muted">{group.items.join(", ")}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
