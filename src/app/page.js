import PageShell from "@/components/home/PageShell";
import Hero from "@/components/home/Hero";
import About from "@/components/home/About";
import Work from "@/components/home/Work";
import Services from "@/components/home/Services";
import Journey from "@/components/home/Journey";
import ContactCta from "@/components/home/ContactCta";

export default function Home() {
  return (
    <PageShell>
      <Hero />
      <About />
      <Work />
      <Services />
      <Journey />
      <ContactCta />
    </PageShell>
  );
}
