import CaseStudyPage from "@/components/case/CaseStudyPage";
import { caseStudyMetadata } from "@/data/caseStudies";

export const metadata = caseStudyMetadata("crm");

export default function Page() {
  return <CaseStudyPage slug="crm" />;
}
