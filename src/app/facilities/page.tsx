import { ButtonLink } from "@/components/actions";
import { Gallery } from "@/components/gallery";
import { Photo } from "@/components/photo";
import { ContactBand, PageHero, SectionLabel } from "@/components/visual";
import { company } from "@/data/company";
import { facilities } from "@/data/facilities";
import { pageMetadata } from "@/lib/seo";

const intro = `Steel fabrication, CNC beam processing and protective finishing at our ${company.industrialCity} facility.`;
const image = "facility-office";
export const metadata = pageMetadata("Fabrication Facilities in Dubai", intro, "/facilities", image);

export default function Facilities() {
  return <>
    <PageHero title="Built for precision. Equipped for scale." label="Facilities" intro={intro} href="/facilities" image={image} alt={`Exterior of the YMS Engineering factory in ${company.industrialCity}`} />
    <section className="section wrap">
      <div className="site-facts">
        <div><SectionLabel>{company.industrialCity}</SectionLabel><h2>Engineering and production on one site</h2><ButtonLink href="/facilities/machinery-equipment" variant="dark" withIcon={false}>Machinery &amp; Equipment</ButtonLink></div>
        <div><strong>{company.fabricationCapacity.limit} <small>{company.fabricationCapacity.unit}</small></strong><p>Fabrication capacity. {company.fabricationCapacity.qualifier}</p><p>{company.facilityArea.value.toLocaleString("en-US")} sq ft site · DM Plot {company.plot}</p></div>
      </div>
      <div className="facility-list">{facilities.map(({ title, photos, text }) => <article className="split facility-item" key={title}>
        {photos.length === 1
          ? <div className="detail-photo"><Photo image={photos[0].image} alt={photos[0].caption} sizes="(max-width: 760px) 100vw, 50vw" /></div>
          : <div className="facility-photos"><Gallery entries={photos} thumbnailSizes="(max-width: 760px) 100vw, (max-width: 1150px) 50vw, 25vw" /></div>}
        <div><h3>{title}</h3><p>{text}</p></div>
      </article>)}</div>
    </section>
    <ContactBand />
  </>;
}
