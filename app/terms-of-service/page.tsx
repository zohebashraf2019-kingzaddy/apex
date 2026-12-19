import type { Metadata } from "next";
import Legal from "@/components/Legal";
import { site } from "@/lib/site";
import { ESTIMATE_DISCLAIMER } from "@/lib/estimate";

export const metadata: Metadata = { title: "Terms of Service", alternates: { canonical: "/terms-of-service" } };

export default function Page() {
  return (
    <Legal title="Terms of Service" slug="terms-of-service">
      <p>By using this website you agree to these terms.</p>
      <h2>Website content</h2>
      <p>Content on this site is for general information. Service availability, timelines and descriptions may change. Images labeled &ldquo;Concept rendering&rdquo; are promotional concepts and do not depict completed {site.name} projects.</p>
      <h2>Estimates and planning tools</h2>
      <p>{ESTIMATE_DISCLAIMER} Budget selections in our estimator reflect customer preferences, not our prices. The Outdoor Space Visualizer is a conceptual planning tool, not an engineering drawing.</p>
      <h2>Consultation requests</h2>
      <p>Requested consultation dates are subject to confirmation by our team. Submitting a request does not create a contract.</p>
      <h2>Third-party links</h2>
      <p>Links to third-party sites such as our Client Hub (Jobber), Google, Yelp, Facebook and Instagram are governed by those sites&apos; terms.</p>
      <h2>Contact</h2>
      <p>Questions? Contact us at <a href={`mailto:${site.email}`}>{site.email}</a> or {site.phone}.</p>
    </Legal>
  );
}
