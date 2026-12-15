import CaseStudyPage from "@/components/case/CaseStudyPage";
import { caseStudyMetadata } from "@/data/caseStudies";

export const metadata = caseStudyMetadata("sunnies");

export default function Page() {
  return <CaseStudyPage slug="sunnies" />;
}
