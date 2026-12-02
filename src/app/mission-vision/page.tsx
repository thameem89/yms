import { ContactBand, PageHero } from "@/components/visual";
import { pageMetadata } from "@/lib/seo";

const intro = "The principles guiding how YMS Engineering designs, fabricates and installs structural steel across the UAE and GCC.";
export const metadata = pageMetadata("Mission & Vision", intro, "/mission-vision", "facility-office");

export default function MissionVision() {
  return <>
    <PageHero title="Mission & vision" label="Mission / Vision" intro={intro} href="/mission-vision" />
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
