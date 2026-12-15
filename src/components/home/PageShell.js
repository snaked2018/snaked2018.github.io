import SiteNav from "./SiteNav";
import SiteFooter from "./SiteFooter";

// The framed, themed page used by every route: outer ground, rounded panel,
// sticky nav and footer. Pages put their sections inside.
export default function PageShell({ children }) {
  return (
    <div className="rr relative z-10 min-h-screen bg-rr-bg p-2 text-rr-ink transition-colors md:p-4">
      <div className="mx-auto max-w-[1400px] overflow-clip rounded-[20px] border border-rr-line bg-rr-surface md:rounded-[28px]">
        <SiteNav />
        <main>{children}</main>
        <SiteFooter />
      </div>
    </div>
  );
}
