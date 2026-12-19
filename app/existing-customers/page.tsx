import type { Metadata } from "next";
import { ExistingCustomers } from "@/components/blocks";
import { PageHero } from "@/components/ui";

export const metadata: Metadata = {
  title: "Existing Customers — Client Login",
  description: "Sign in to the Apex Landscaping Client Hub to view quotes, approve estimates, view invoices, make payments and manage service requests.",
  alternates: { canonical: "/existing-customers" },
};

export default function Page() {
  return (
    <>
      <PageHero eyebrow="Existing customers" title="Manage your service online." image="/images/projects/front-lawn-irrigation.webp" crumbs={[{ name: "Existing Customers", href: "/existing-customers" }]} />
      <ExistingCustomers />
    </>
  );
}
