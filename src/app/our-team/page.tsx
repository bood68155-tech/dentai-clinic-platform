import { OurTeamPage, ourTeamMetadata } from "@/components/pages/our-team";

export const metadata = ourTeamMetadata("en");

export default function Page() {
  return <OurTeamPage lang="en" />;
}
