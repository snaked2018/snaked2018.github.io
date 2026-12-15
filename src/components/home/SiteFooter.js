import siteData from "@/data/siteData.json";

export default function SiteFooter() {
  const { personal, business } = siteData;
  return (
    <footer className="flex flex-wrap justify-between gap-x-8 gap-y-3 px-5 pb-7 pt-6 font-mono text-xs tracking-[0.04em] text-rr-faint md:px-8">
      <span>
        © {new Date().getFullYear()} {personal.name.toUpperCase()} · {business.name.toUpperCase()}
      </span>
      <span>BASED IN THE {personal.location.toUpperCase()} · WORKING WORLDWIDE</span>
    </footer>
  );
}
