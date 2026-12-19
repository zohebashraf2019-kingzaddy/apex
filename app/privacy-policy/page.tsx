import type { Metadata } from "next";
import Legal from "@/components/Legal";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Privacy Policy", alternates: { canonical: "/privacy-policy" } };

export default function Page() {
  return (
    <Legal title="Privacy Policy" slug="privacy-policy">
      <p>Last updated: <span>[date of publication]</span></p>
      <p>{site.name} (&ldquo;we,&rdquo; &ldquo;us&rdquo;) respects your privacy. This policy explains what information we collect through this website and how we use it.</p>
      <h2>Information we collect</h2>
      <ul>
        <li>Contact details you provide: name, company, email address, phone number and property address.</li>
        <li>Project details: requested services, project size, budget preference, preferred dates, descriptions and photos you upload.</li>
        <li>Optional analytics data (pages visited, device type) only if you accept analytics cookies.</li>
      </ul>
      <h2>How we use information</h2>
      <ul>
        <li>To respond to estimate requests, schedule consultations and provide services.</li>
        <li>To send transactional text messages if you opt in (see our SMS Terms).</li>
        <li>To improve our website and services.</li>
      </ul>
      <p>We do not sell your personal information. We do not share your mobile number or SMS opt-in consent with third parties for marketing purposes.</p>
      <h2>Service providers</h2>
      <p>We use trusted providers to operate our business, such as website hosting, email delivery and our customer management platform (Jobber). They may process information on our behalf only to provide those services.</p>
      <h2>Your choices</h2>
      <p>You may request access to, correction of, or deletion of your personal information by contacting us at <a href={`mailto:${site.email}`}>{site.email}</a> or {site.phone}.</p>
      <h2>Contact</h2>
      <p>{site.name}, {site.address.street}, {site.address.city}, {site.address.stateLong} {site.address.zip}.</p>
    </Legal>
  );
}
