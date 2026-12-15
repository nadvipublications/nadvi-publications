import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Website Privacy and Analytics",
  description: "How optional Google Analytics measurement works on the Jamal ul Quran website.",
  alternates: { canonical: "/website-privacy" },
};

export default function WebsitePrivacy() {
  return <div className="privacy-shell">
    <header className="privacy-header"><Link href="/">Nadvi Digital Studio</Link><Link href="/">Back to website</Link></header>
    <main className="privacy-page"><article>
      <h1>Website privacy and analytics</h1>
      <p>This page describes analytics on the Jamal ul Quran website. For the Jamal ul Quran mobile application, read the <Link href="/privacy-policy">app privacy policy</Link>.</p>
      <p>Nadvi Digital Studio is the digital brand used by Jamal Abdul Nasir Baluch for Jamal ul Quran. The app is listed on Google Play under Nadvi Publications.</p><h2>Your choice</h2>
      <p>Google Analytics loads only after you choose “Allow analytics”. Rejecting analytics does not prevent you from browsing the website. We store your choice in your browser’s local storage. Use “Cookie preferences” to change it. Withdrawing permission reloads the page to stop analytics and removes this website’s Google Analytics cookies.</p>
      <h2>What analytics measures</h2>
      <p>If allowed, Google Analytics measures page views and interactions such as scrolling, outbound links and downloads, along with browser, device and approximate location information. Google receives technical information needed to process these visits. Analytics cookies help distinguish visits. We do not enable Google signals or advertising personalization in this website tag.</p>
      <p>See <a href="https://policies.google.com/technologies/partner-sites">how Google uses information from websites that use its services</a> and <a href="https://policies.google.com/privacy">Google’s privacy policy</a>.</p>
      <h2>Support and proposed online payments</h2>
      <p>For Jamal ul Quran support and payment enquiries, contact <a href="mailto:support@nadvipublications.online">support@nadvipublications.online</a>. We use the information you choose to send to answer your enquiry and resolve issues. Ask us to correct or delete correspondence; legal recordkeeping requirements may limit deletion.</p>
      <p>Online support checkout is not yet active. If enabled, it will open an external payment provider. That provider will process payment, billing and verification details under its own privacy notice. We may receive a payment reference, payer contact details, amount and status for support and accounting. We do not request full card details by email or store them on this website. The provider and its privacy notice will be identified before checkout is launched.</p>
      <h2>Other website storage and contact</h2>
      <p>Following a WhatsApp, Google Play or other external link takes you to a service with its own privacy practices. Contact us about this website at <a href="mailto:support@nadvipublications.online">support@nadvipublications.online</a>.</p>
    </article></main>
  </div>;
}
