import { ServicesPage, servicesMetadata } from "@/components/pages/services";

export const metadata = servicesMetadata("en");

export default function Page() {
  return <ServicesPage lang="en" />;
}
