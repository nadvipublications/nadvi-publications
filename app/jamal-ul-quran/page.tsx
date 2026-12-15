import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, BookOpen, Download, Bookmark, Copy } from "lucide-react";
import styles from "./page.module.css";

const origin = "https://www.nadvipublications.online";
const url = `${origin}/jamal-ul-quran`;
const image = `${origin}/jamal-ul-quran-social-v1.png`;
const title = "Jamal ul Quran: Balochi Quran";
const description = "Read the Holy Quran in Arabic with Balochi translation. Download Jamal ul Quran by Nadvi Publications from Google Play and the Apple App Store.";
export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: url },
  openGraph: {
    type: "website", siteName: "Nadvi Publications", title, description, url,
    images: [{ url: image, secureUrl: image, type: "image/png", width: 1200, height: 630,
      alt: "Original Jamal ul Quran app logo — Arabic Quran with Balochi translation" }],
  },
  twitter: { card: "summary_large_image", title, description, images: [image] },
};
const appleUrl = "https://apps.apple.com/app/id6845934112";
const playUrl = "https://play.google.com/store/apps/details?id=com.nadvipublications.alquran";

export default function JamalUlQuranPage() {
  return <div className={styles.page}>
    <a className={styles.skip} href="#quran-app">Skip to app download</a>
    <header className={styles.header}>
      <Link href="/" aria-label="Nadvi Publications home">
        {/* Original publisher artwork, preserved at its original aspect ratio. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/nadvi-publications-logo-new.png" width="285" height="76" alt="Nadvi Publications — مکتبہ ندوی" />
      </Link>
      <Link className={styles.back} href="/"><ArrowLeft size={16} aria-hidden="true" /> Back to website</Link>
    </header>
    <main id="quran-app" className={styles.main}>
      <div className={styles.hero}>
        <div className={styles.logoPanel}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className={styles.appLogo} src="/jamal-ul-quran-logo.svg" width="333" height="247" alt="جمال القرآن — Jamal ul Quran" fetchPriority="high" />
        </div>
        <div className={styles.copy}>
          <span className={styles.eyebrow}>The Holy Qur&apos;an Translation in Your Own Language</span>
          <h1 lang="bal" dir="rtl">جمال القرآن : بلوچی رجانک</h1>
          <p className={styles.englishName}>Jamal ul Quran: Balochi Rajank</p>
          <p className={styles.urduIntro} lang="bal" dir="rtl">پاکیں کلام ءِ آسان ءُ واناکیں بلوچی رجانک ءَ وتی موبائل ءِ سرا بِہ وان اِت<br />اللہ ءِ پاکیں کلام ءَ وتی ماتی زبان ءَ بوان اِت، سرپد بِۃ بئیت، ءُ گوں وتی سیاد ءُ عزیزاں شئیر بِہ کَن اِت</p>
          <p className={styles.englishIntro}>Read the Holy Quran in Arabic with its Balochi translation. A thoughtful reading companion from Nadvi Publications.</p>
          <a className={styles.download} href={playUrl}>
            <Download size={23} aria-hidden="true" />
            <span><strong lang="ur" dir="rtl">Google Play سے ڈاؤنلوڈ کریں</strong><small>Get it on Google Play · Android</small></span>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className={styles.playLogo} src="/google-play-prism.svg" width="34" height="34" alt="" aria-hidden="true" />
          </a>
          <a className={styles.download} href={appleUrl}><Download size={23} aria-hidden="true" /><span><strong>Download on the App Store</strong><small>iPhone · iPad</small></span></a>
          <p className={styles.installNote} lang="en" dir="ltr">Choose your store above to install the app.</p>
          <p className={styles.projectCredit} lang="en" dir="ltr">A Project of Nadvi Publications</p>
        </div>
      </div>
      <section className={styles.features} aria-label="App features">
        <article><BookOpen aria-hidden="true" /><p>Arabic Quran text with Balochi translation</p></article>
        <article><Bookmark aria-hidden="true" /><p>Bookmarks for your reading</p></article>
        <article><Copy aria-hidden="true" /><p>Share verses and their translation</p></article>
      </section>

      <section className={styles.support} aria-labelledby="support-title">
        <span className={styles.eyebrow}>USE FIRST · CHOOSE YOUR OWN PRICE</span>
        <h2 id="support-title">A complete Quran companion, freely available</h2>
        <p>Download and use Jamal ul Quran first. If you find it valuable, you can choose an amount to support its ongoing development, hosting and maintenance. There is no fixed app price or required payment. All existing reading and listening features remain available whether or not you pay.</p>
        <p lang="ur" dir="rtl">جمال القرآن ڈاؤنلوڈ کریں اور مکمل ایپ مفت استعمال کریں۔ اگر آپ چاہیں تو اس کی ترقی، دیکھ بھال اور ہوسٹنگ کے لیے اپنی پسند کی رقم ادا کرسکیں گے۔ ادائیگی لازمی نہیں اور ایپ کی سہولتیں سب کے لیے مفت رہیں گی۔</p>
        <div className={styles.notice}><strong>Online payments are not yet available.</strong> We are preparing a one-time, pay-what-you-want checkout, subject to provider approval. No payment is taken on this page and there are no automatic recurring charges.</div>
        <h3>About the developer</h3>
        <p>Jamal ul Quran is personally managed by Jamal Abdul Nasir Baluch under the Nadvi Publications name. The project is not presented as an incorporated company or registered charity.</p>
        <h3>Contact and payment enquiries</h3>
        <p>Email <a href="mailto:support@nadvipublications.online">support@nadvipublications.online</a> for app support, payment questions or refund requests. Please do not email card details or passwords.</p>
        <div className={styles.policyLinks}><Link href="/jamal-ul-quran/terms">App and payment terms</Link><Link href="/privacy-policy">App privacy</Link><Link href="/website-privacy">Website and payment privacy</Link></div>
      </section>
    </main>
    <footer className={styles.footer}><span>Nadvi Publications / <span lang="ur" dir="rtl">مکتبہ ندوی</span></span><Link href="/jamal-ul-quran/terms">Terms of Service</Link><Link href="/privacy-policy">Privacy Policy</Link></footer>
  </div>;
}
