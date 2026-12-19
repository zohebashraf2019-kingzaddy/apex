import type { Metadata } from "next";
import Legal from "@/components/Legal";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Accessibility Statement", alternates: { canonical: "/accessibility" } };

export default function Page() {
  return (
    <Legal title="Accessibility Statement" slug="accessibility">
      <p>{site.name} is committed to making our website usable for everyone. We aim to meet the Web Content Accessibility Guidelines (WCAG) 2.2 Level AA.</p>
      <h2>Measures we take</h2>
      <ul>
        <li>Keyboard-accessible navigation, menus, forms and galleries, with a skip-to-content link.</li>
        <li>Descriptive alternative text for project photographs.</li>
        <li>Reduced-motion support: animations and background video are minimized when your device requests it, and the hero video can be paused.</li>
        <li>Sufficient color contrast and visible focus indicators.</li>
      </ul>
      <h2>Feedback</h2>
      <p>If you have trouble using any part of this site, please call {site.phone} or email <a href={`mailto:${site.email}`}>{site.email}</a> and we&apos;ll help you directly.</p>
    </Legal>
  );
}
