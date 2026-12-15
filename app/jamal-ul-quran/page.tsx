import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, BookOpen, Headphones, Smartphone, Search, Settings2, HeartHandshake, Mail, Phone, MapPin } from "lucide-react";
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
    type: "website", siteName: "Jamal ul Quran", title, description, url,
    images: [{ url: image, secureUrl: image, type: "image/png", width: 1200, height: 630,
      alt: "Original Jamal ul Quran app logo — Arabic Quran with Balochi translation" }],
  },
  twitter: { card: "summary_large_image", title, description, images: [image] },
};
const appleUrl = "https://apps.apple.com/app/id6845934112";
const playUrl = "https://play.google.com/store/apps/details?id=com.nadvipublications.alquran";


const features=[
 {Icon:BookOpen,title:"Read in Arabic & Balochi",text:"Keep the Arabic text and Balochi translation together, or choose Arabic-only reading. Browse by Surah or Juz."},
 {Icon:Headphones,title:"Listen and follow",text:"Listen to recitation with verse highlighting and playback controls. Balochi audio is available for selected Surahs; availability varies by Surah."},
 {Icon:Settings2,title:"Make reading comfortable",text:"Adjust reading settings, save bookmarks and return to your reading. Explore the 15-line and 16-line Quran readers."},
 {Icon:Search,title:"Find, save and share",text:"Search the text, revisit bookmarked passages and share selected verses or duas with others."},
];
const faqs=[
 ["Is the complete app free?","Yes. You can download and use Jamal ul Quran without paying. Support payments are optional and do not unlock extra app features."],
 ["Is Balochi audio available for every Surah?","Balochi translation audio is available for selected Surahs and is being expanded. Audio availability can differ between Surahs and reading modes."],
 ["Can I read and listen offline?","Reading and downloaded resources can be used offline. Audio and additional reading resources need an internet connection for their initial download. Store downloads, updates and external links also need a connection."],
 ["Where do I download the app?","Use the official Google Play button for Android or the App Store button for iPhone on this page. Screenshots below show the Android app; appearance can vary by platform and version."],
 ["How do support payments work?","We are preparing a one-time, choose-your-own-price payment option. Online payments are not yet available. If activated after provider approval, the checkout will show the amount and currency before you confirm. There is no automatic recurring charge."],
 ["How can I report a text or audio issue?","Email support@nadvipublications.online with the Surah and Ayah number, or the Dua title, and a short description. A screenshot can help us review the issue."],
];
export default function JamalUlQuranPage(){return <div className={styles.page}>
 <a className={styles.skip} href="#quran-app">Skip to app download</a>
 <header className={styles.header}><Link href="/jamal-ul-quran" className={styles.brand}><Image src="/jamal-ul-quran-logo.svg" width={78} height={59} alt="Jamal ul Quran logo"/><span>Jamal ul Quran<small>Quran with Balochi Translation</small></span></Link><nav aria-label="App navigation"><a href="#features">Explore</a><a href="#screenshots">Inside the app</a><a href="#contact">Contact</a></nav><Link href="#contact" className={styles.publisherLink}>App support <ArrowUpRight size={15}/></Link></header>
 <main id="quran-app">
 <section className={styles.hero}>
  <div className={styles.heroCopy}><span className={styles.eyebrow}>THE QURAN, CLOSER TO YOUR EVERYDAY</span><div className={styles.heroBrand}><Image className={styles.heroWordmark} src="/jamal-ul-quran-logo.svg" width={333} height={247} alt="جمال القرآن — Jamal ul Quran" priority/><p><strong>Jamal ul Quran</strong><span>a Project of Nadvi Publications</span></p></div><h1>Read. Listen.<br/><em>Understand in Balochi.</em></h1><p className={styles.intro}>A Quran companion for Balochi-speaking readers. Bring Arabic reading, Balochi translation, recitation and duas together on your phone.</p><p className={styles.balochi} lang="bal" dir="rtl"><span>پاکیں کلام ءِ آسان ءُ واناکیں بلوچی رجانک ءَ</span><span>وتی موبائل ءِ سرا بِہ وان اِت</span></p><div className={styles.storeButtons}><a href={appleUrl} aria-label="Download Jamal ul Quran on the App Store"><Image className={styles.appleBadge} src="/store-badges/app-store.svg" width={120} height={40} alt="Download on the App Store" unoptimized/></a><a href={playUrl} aria-label="Get Jamal ul Quran on Google Play"><Image className={styles.playBadge} src="/store-badges/google-play.png" width={154} height={60} alt="Get it on Google Play" unoptimized/></a></div><p className={styles.freeNote}>Free to download and use · Android &amp; iPhone</p></div>
  <div className={styles.heroVisual}><div className={styles.visualHalo}/><div className={styles.phone}><Image src="/quran-app/reading.webp" alt="Actual Android app screen showing Surah Al-Fatiha with Arabic text and Balochi translation" width={640} height={1422} priority sizes="(max-width:700px) 265px, 300px"/></div><div className={styles.visualCaption}><span>جمال القرآن : بلوچی رجانک</span><small>Arabic text. Meaning in your own language.</small></div></div>
 </section>
 <div className={styles.introStrip}><span>QURAN READING</span><i/><span>BALOCHI TRANSLATION</span><i/><span>RECITATION &amp; DUAS</span></div>
 <section id="features" className={styles.section}><div className={styles.sectionHeading}><span className={styles.eyebrow}>MADE FOR YOUR DAILY READING</span><h2>One place to read,<br/>reflect and return to.</h2><p>Choose the reading experience that suits you, with the Quran and its Balochi meaning at the heart of the app.</p></div><div className={styles.featureGrid}>{features.map(({Icon,title,text})=><article key={title}><Icon size={27} strokeWidth={1.5}/><h3>{title}</h3><p>{text}</p></article>)}</div></section>
 <section id="screenshots" className={styles.gallerySection}><div className={styles.sectionHeading}><span className={styles.eyebrow}>A LOOK INSIDE</span><h2>The real app.<br/>A familiar reading experience.</h2><p>Actual Android screenshots. Layout and controls may vary by version and device.</p></div><div className={styles.gallery}>{[{src:"reading",title:"Arabic with Balochi meaning",text:"Keep the translation close as you read."},{src:"mushaf",title:"A traditional page view",text:"Explore Quran reading in the 15-line reader."},{src:"duas",title:"Duas for everyday life",text:"Read Arabic duas with Balochi text."}].map(item=><figure key={item.src}><div className={styles.screenFrame}><Image src={`/quran-app/${item.src}.webp`} width={640} height={1422} alt={item.title+" — actual app screenshot"} sizes="(max-width:700px) 78vw, 280px"/></div><figcaption><h3>{item.title}</h3><p>{item.text}</p></figcaption></figure>)}</div></section>
 <section className={styles.aboutSection}><div><span className={styles.eyebrow}>THE PEOPLE BEHIND THE PROJECT</span><h2>Jamal ul Quran.<br/>Nadvi Publications.</h2></div><div><p>The Balochi translation, Jamal al-Qur’an, is the work of Jamal Abdul Nasir Nadvi. This app brings Quran reading and Balochi translation to Android and iPhone. This website is dedicated to the Jamal ul Quran digital application.</p><p>The app is personally managed by <strong>Jamal Abdul Nasir Baluch</strong> through Nadvi Publications. Your feedback helps us review corrections and improve the experience.</p><p className={styles.brandRelationship}>Jamal ul Quran is a project of Nadvi Publications, personally managed by Jamal Abdul Nasir Baluch.</p><a href="#contact">Contact the app developer <ArrowUpRight size={17}/></a></div></section>
 <section id="support" className={styles.support}><HeartHandshake size={32} strokeWidth={1.4}/><span className={styles.eyebrow}>USE FIRST · CHOOSE YOUR OWN PRICE</span><h2>Help this work continue.</h2><p>Download and use the complete app first. If it is valuable to you, you can choose an amount to support its development, hosting and maintenance. There is no fixed app price or required payment.</p><p lang="ur" dir="rtl">جمال القرآن مکمل مفت استعمال کریں۔ اگر آپ چاہیں تو اس کی ترقی اور دیکھ بھال کے لیے اپنی پسند کی رقم ادا کرسکیں گے۔ ادائیگی لازمی نہیں، سہولتیں سب کے لیے مفت رہیں گی۔</p><div className={styles.notice}><strong>Online payments are not yet available.</strong><span>Checkout is being prepared, subject to provider approval. No payment is taken on this page. No automatic recurring charges.</span></div><Link href="/jamal-ul-quran/terms">Read app and payment terms <ArrowUpRight size={16}/></Link></section>
 <section className={styles.faqSection}><div className={styles.sectionHeading}><span className={styles.eyebrow}>BEFORE YOU BEGIN</span><h2>A few helpful answers.</h2></div><div className={styles.faq}>{faqs.map(([q,a])=><details key={q}><summary>{q}<span aria-hidden="true">+</span></summary><p>{a}</p></details>)}</div></section>
 <section id="contact" className={styles.contact}><div><span className={styles.eyebrow}>WE WOULD LIKE TO HEAR FROM YOU</span><h2>Questions, corrections<br/>or a little help?</h2><p>Contact the person managing Jamal ul Quran for app assistance and payment enquiries.</p><p><strong>Jamal Abdul Nasir Baluch</strong><br/>Jamal ul Quran · Nadvi Publications</p></div><address><a href="mailto:support@nadvipublications.online"><Mail size={20}/><span><small>Email</small>support@nadvipublications.online</span></a><a href="https://wa.me/923432922442"><Phone size={20}/><span><small>Phone / WhatsApp</small>+92 343 2922442</span></a><div><MapPin size={22}/><span><small>Postal address</small>Mehrab Kahan Essa Khan Road Nawa Lane Street No. 22 Lyari Karachi, Pakistan</span></div></address></section>
 </main><footer className={styles.footer}><div><Image src="/jamal-ul-quran-logo.svg" width={54} height={40} alt=""/><span>Jamal ul Quran<small>A project of Nadvi Publications</small></span></div><nav aria-label="Policies"><Link href="/jamal-ul-quran/terms">Terms &amp; payments</Link><Link href="/privacy-policy">App privacy</Link><Link href="/website-privacy">Website privacy</Link><a href="#contact">Contact</a></nav><p>© 2026 Jamal Abdul Nasir Baluch · Nadvi Publications. All rights reserved.</p><p className={styles.storeCredit}>Apple and the Apple logo are trademarks of Apple Inc. Google Play and the Google Play logo are trademarks of Google LLC.</p></footer>
 </div>}
