import Image from "next/image";
import { ContactBand, PageHero } from "@/components/visual";
import { pageMetadata } from "@/lib/seo";

const intro = "The principles guiding how YMS Engineering designs, fabricates and installs structural steel across the UAE and GCC.";
export const metadata = pageMetadata("Mission & Vision", intro, "/mission-vision", "facility-office");

export default function MissionVision() {
  return <>
    <PageHero title="Mission & vision" label="Mission / Vision" intro={intro} href="/mission-vision" />
    <section className="section light-section" aria-labelledby="managing-directors-message">
      <div className="wrap">
        <div className="section-top"><h2 id="managing-directors-message">Managing Director’s message</h2></div>
        <div className="split align-start">
          <figure className="feature-photo director-portrait">
            <div><Image src="/media/babu-k-lonappan.jpg" width={627} height={341} alt="Babu K Lonappan seated at his desk" unoptimized /></div>
            <figcaption><strong>Babu K Lonappan</strong><br />Managing Director</figcaption>
          </figure>
          <blockquote>
            <p>With the grace of God, we have relied on the knowledge that hard work and perseverance is only followed by success.</p>
            <p>Since 1984, we have strived to serve the market with the most economically demanding service with unique quality that has not been experienced before.</p>
            <p>We enhance our operations and look for improvement to ensure that consistency and positive experience will be present for our customers, partners, suppliers and employees. Leveraging synergies across YMS Engineering and associate companies aided us in achieving a result of world class services in the UAE and the GCC. We will continue to operate in this competitive market knowing our uniqueness, clear vision and strategy that is valued by our customers.</p>
            <p>I would like to take this opportunity to say that by putting your trust in our hands, motivates us to strive for excellence and to deliver you with the best services, solutions and applications, that will not let you down.</p>
          </blockquote>
        </div>
      </div>
    </section>
    <section className="section wrap split align-start">
      <div>
        <h2>Our mission</h2>
        <p>Deliver structural steel projects from design to erection with attention to quality, safety and client requirements.</p>
      </div>
      <div>
        <h2>Our vision</h2>
        <p>Be a trusted structural steel partner across the UAE and GCC by improving how we work and taking responsibility through project completion and beyond.</p>
      </div>
    </section>
    <ContactBand />
  </>;
}
