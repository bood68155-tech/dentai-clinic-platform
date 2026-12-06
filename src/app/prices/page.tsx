import { PricesPage, pricesMetadata } from "@/components/pages/prices";

export const metadata = pricesMetadata("en");

export default function Page() {
  return <PricesPage lang="en" />;
}
