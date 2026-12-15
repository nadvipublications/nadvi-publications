import { BookOpen } from "lucide-react";

export default function About() {
  return (
    <div className="about-page">
      <section className="about-intro">
        <span className="eyebrow">ABOUT NADVI PUBLICATIONS</span>
        <h1>Books across languages and borders</h1>
        <p>Nadvi Publications is an independent multilingual publishing house bringing meaningful books, enduring ideas, and distinctive voices to readers in Balochi, Urdu, Persian, and English. We preserve cultural memory, support original scholarship, and carry valuable literature to new generations.</p>
        <p>This website currently presents our published Balochi Quran translation and All India Baloch Conference book, alongside the Jamal ul Quran mobile app. For book availability and publishing enquiries, please contact us.</p>
      </section>
      <aside className="about-principle">
        <BookOpen />
        <blockquote>Every language carries the identity of its people.</blockquote>
        <span>NADVI PUBLICATIONS</span>
      </aside>
    </div>
  );
}
