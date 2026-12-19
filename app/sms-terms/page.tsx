import type { Metadata } from "next";
import Legal from "@/components/Legal";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "SMS Privacy & Terms", alternates: { canonical: "/sms-terms" } };

export default function Page() {
  return (
    <Legal title="SMS Privacy & Terms" slug="sms-terms">
      <h2>Program description</h2>
      <p>If you opt in on our estimate request form, {site.name} may send transactional text messages to the number you provide, such as appointment reminders, scheduling confirmations and service-related updates.</p>
      <h2>Consent</h2>
      <p>Consent to receive text messages is optional and is not a condition of requesting an estimate or purchasing services.</p>
      <h2>Frequency and costs</h2>
      <p>Message frequency varies. Message and data rates may apply.</p>
      <h2>Opting out and help</h2>
      <p>Reply <strong>STOP</strong> to any message to unsubscribe. Reply <strong>HELP</strong> for assistance, or contact us at {site.phone} or <a href={`mailto:${site.email}`}>{site.email}</a>.</p>
      <h2>Privacy</h2>
      <p>We do not sell or share your mobile phone number or SMS consent with third parties or affiliates for marketing purposes. See our <a href="/privacy-policy">Privacy Policy</a>.</p>
      <p>Carriers are not liable for delayed or undelivered messages.</p>
    </Legal>
  );
}
