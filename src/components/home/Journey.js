import siteData from "@/data/siteData.json";

export default function Journey() {
  const jobs = siteData.personal.experience;
  const firstYear = jobs[jobs.length - 1]?.year;
  const span = new Date().getFullYear() - Number(firstYear);

  return (
    <section id="journey" className="flex scroll-mt-24 flex-wrap gap-12 border-t border-rr-line px-5 py-24 md:px-8 md:py-28">
      <div className="flex flex-[1_1_420px] flex-col gap-[18px]">
        <p className="font-mono text-xs tracking-[0.08em] text-rr-faint">(04) JOURNEY</p>
        <h2 className="text-[clamp(40px,4vw,56px)] font-normal leading-[1.02] tracking-[-0.045em]">From game servers to full-stack.</h2>
        <p className="max-w-[380px] text-rr-muted">
          {span} years of shipping — from hosting private game servers to building web apps and stores for national brands.
        </p>
      </div>

      <ol className="min-w-0 flex-[999_1_620px] rounded-[22px] border border-rr-line bg-rr-card px-5 py-2 md:px-7">
        {jobs.map((job, i) => (
          <li key={`${job.year}-${job.company}`} className={`flex flex-wrap gap-x-7 gap-y-2 py-6 ${i < jobs.length - 1 ? "border-b border-rr-line" : ""}`}>
            <span className={`w-16 flex-none font-mono text-sm ${i === 0 ? "text-rr-accent-text" : "text-rr-faint"}`}>{job.year}</span>
            <div className="flex min-w-0 flex-[1_1_380px] flex-col gap-1">
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <h3 className="text-[21px] font-medium tracking-[-0.02em]">{job.role ?? job.title}</h3>
                <span className="text-[15px] text-rr-muted">@ {job.company === "--" ? "Freelance" : job.company}</span>
              </div>
              <p className="text-[15px] text-rr-muted">{job.summary ?? job.description}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
