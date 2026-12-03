import Image from "next/image";
import { ButtonLink } from "@/components/actions";
import { Photo } from "@/components/photo";
import { ContactBand, PageHero, SectionLabel } from "@/components/visual";
import { company, principles, process, sectors } from "@/data/company";
import { mediaPath } from "@/lib/media";
import { pageMetadata } from "@/lib/seo";

const intro = `More than 30 years of structural steel experience, with a factory and in-house design team in ${company.industrialCity}.`;
export const metadata = pageMetadata("About YMS Engineering", intro, "/about", "facilities/workshop");

export default function About() {
  return <>
    <PageHero title="Structural steel engineering and fabrication" label="About" intro={intro} href="/about" image="facilities/workshop" alt="YMS fabrication workshop with overhead cranes" />
    <section className="section wrap split">
      <div><SectionLabel>Who we are</SectionLabel><h2>One team from design to erection</h2>
        <p className="lead">YMS Engineering LLC grew out of Yousuf Machines &amp; Structurals LLC as an expanded structural steel division.</p>
        <p>We work on hot-rolled structural steel and pre-engineered buildings across the UAE and GCC. Our projects span high-rise, residential, commercial, infrastructure and industrial work.</p>
        <p>Our in-house technical team works with clients, consultants and main contractors to coordinate design, fabrication, abrasive blasting, painting, fireproofing and installation.</p>
        <p>Our head office and factory share a site in {company.industrialCity}, with steel fabrication workshops, CNC machinery, dedicated finishing booths and space for storage and dispatch.</p>
        <ButtonLink href="/facilities" variant="dark">Explore Our Facilities</ButtonLink>
      </div>
      <figure className="feature-photo"><div><Photo image="facility-office" alt="YMS Engineering office and factory building" sizes="(max-width: 760px) 100vw, 50vw" /></div><figcaption>{company.industrialCity}, Dubai</figcaption></figure>
    </section>
    <section className="section dark-section"><div className="wrap"><SectionLabel>What we do</SectionLabel><h2>From design to handover</h2><ol className="process-line">{process.map((stage) => <li key={stage}>{stage}</li>)}</ol></div></section>
    <section className="section wrap split align-start"><div><SectionLabel>Markets</SectionLabel><h2>Industries we serve</h2><p>Our teams work across building and infrastructure sectors, with the scope adapted to each project.</p><ButtonLink href="/projects" variant="dark">Explore Our Projects</ButtonLink></div><ul className="sector-list">{sectors.map((sector) => <li key={sector}>{sector}</li>)}</ul></section>
    <section className="section light-section" id="organization"><div className="wrap">
      <div className="section-top"><h2>Organizational chart</h2></div>
      <Image className="organization-chart-image" src={mediaPath("company/organizational-chart")} width={1280} height={720} alt="YMS Engineering organizational chart showing management, quality, safety, and operations reporting lines" unoptimized />
      <details className="organization-chart-text">
        <summary>Read the reporting structure</summary>
        <p>The General Manager / Executive Director reports to the Managing Director. The Assistant General Manager and Operations Manager report to the General Manager / Executive Director.</p>
        <h3>Assistant General Manager</h3>
        <ul>
          <li>Design Engineer<ul><li>Tekla Detailing Engineers</li></ul></li>
          <li>Business Development Manager<ul><li>Estimation &amp; Design Engineer</li><li>Quantity Surveyors</li></ul></li>
          <li>Sr. Accountant<ul><li>Human Resources Executive</li><li>Administrator</li><li>Stores In-Charge</li></ul></li>
          <li>Sr. IT Admin &amp; Digital Marketing Executive</li>
        </ul>
        <h3>Quality and safety</h3>
        <p>The chart connects both roles to the Assistant General Manager and Operations Manager.</p>
        <ul><li>Sr. QA/QC Engineer<ul><li>Inspectors</li></ul></li><li>HSE Advisor</li></ul>
        <h3>Operations Manager</h3>
        <ul>
          <li>Production Engineer<ul><li>Production Superintendent<ul>
            <li>Production Supervisor<ul><li>Fabricators, Welders, Fitters, Machine Operators, Grinders and Gas Cutters</li></ul></li>
            <li>Painting &amp; Blasting Supervisor<ul><li>Painters, Blasters and Painting Helpers</li></ul></li>
          </ul></li></ul></li>
          <li>Procurement Engineer</li>
          <li>Projects Manager<ul><li>Project Engineers<ul><li>Project In-Charge<ul><li>Erection Team</li></ul></li></ul></li></ul></li>
        </ul>
      </details>
    </div></section>
    <section className="section"><div className="wrap"><SectionLabel>Our approach</SectionLabel><h2>How we work with clients</h2><div className="responsibility-grid">{principles.map(({ title, text }) => <article key={title}><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>
    <ContactBand />
  </>;
}
