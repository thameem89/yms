import { ProjectBrowser } from "@/components/project-browser";
import { ContactBand, PageHero, SectionLabel } from "@/components/visual";
import { projectPortfolio } from "@/data/projects";
import { pageMetadata } from "@/lib/seo";

const intro = "High-rise steel buildings / towers, bridge works, industrial structures, and architectural metalwork. Explore YMS Engineering’s scope on each project.";
const leadPhoto = "projects/city-walk-bridge-gantry/night-lift";
export const metadata = pageMetadata("Structural Steel Projects", intro, "/projects", leadPhoto);

export default function Projects() {
  return <>
    <PageHero title="Structural steel projects" label="Projects" intro={intro} href="/projects" image={leadPhoto} alt="Steel bridge gantry being installed at City Walk at night" photoCaption="City Walk Bridge Gantry during nighttime installation" />
    <section className="section wrap"><SectionLabel>Project portfolio</SectionLabel><h2>Explore our work</h2><ProjectBrowser projects={projectPortfolio.map(({ slug, name, category, additionalCategories, location, image, imageAlt, scope }) => ({ slug, name, category, additionalCategories, location, image, imageAlt, scope }))} /></section>
    <ContactBand />
  </>;
}
