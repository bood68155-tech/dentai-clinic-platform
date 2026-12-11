import { NewPatientsPage, newPatientsMetadata } from "@/components/pages/new-patients";

export const metadata = newPatientsMetadata("en");

export default function Page() {
  return <NewPatientsPage lang="en" />;
}
