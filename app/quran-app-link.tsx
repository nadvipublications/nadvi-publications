import Link from "next/link";
import styles from "./jamal-ul-quran/page.module.css";
export default function QuranAppLink() {
  return <Link href="/jamal-ul-quran" className={styles.homeCallout}>
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img src="/jamal-ul-quran-logo.svg" width="125" height="93" alt="Jamal ul Quran app logo" />
    <div><strong>Jamal ul Quran<br />Balochi Rajank</strong><p>Read and listen with Balochi translation. Available for Android and iPhone.</p></div>
    <span>Download the app →</span>
  </Link>;
}
