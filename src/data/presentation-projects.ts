import photoInventory from "@/data/presentation-photos.json";
import type { Project, ProjectPhoto } from "@/data/projects";

type PresentationSlug = keyof typeof photoInventory;
type PresentationProject = Omit<Project, "slug" | "source" | "image" | "imageAlt" | "hero" | "photos">;

function presentationProject(
  slug: PresentationSlug,
  facts: PresentationProject,
  cardPhoto: string,
  heroPhoto = cardPhoto,
): Project {
  // Every image key in the slide inventory has a corresponding optimized media entry.
  const photos = photoInventory[slug] as ProjectPhoto[];
  const card = photos.find(({ image }) => image.endsWith("/" + cardPhoto));
  const hero = photos.find(({ image }) => image.endsWith("/" + heroPhoto));
  if (!card || !hero) throw new Error("Missing presentation photo for " + slug);
  return { ...facts, slug, image: card.image, imageAlt: card.caption, hero, photos, source: "presentation" };
}

export const presentationProjects = [
  presentationProject("al-habtoor-tower", {
    name: "Al Habtoor Tower",
    category: "High-rise",
    location: "Al Habtoor City, Dubai",
    client: "Dubai National Investment",
    consultant: "MAK",
    contractor: "China Railway",
    facts: { "Floor configuration": "3B + G + 7P + 76 + R", "Development status": "Completed" },
    overview: "A residential tower at Al Habtoor City. YMS worked on selected primary steel elements and temporary works for piling operations.",
    scope: "Steel columns and beams, outrigger embedments, plunge columns and piling propping.",
    scopeItems: [
      "Main structural elements, including steel columns and beams.",
      "Steel embedments for outriggers.",
      "Plunge columns.",
      "Propping systems for moving piling equipment.",
    ],
  }, "steel-fabrication", "tower-render"),
  presentationProject("damac-bay-2", {
    name: "DAMAC Bay 2",
    category: "High-rise",
    location: "Dubai Harbour, Dubai",
    client: "DAMAC",
    consultant: "AE7",
    contractor: "Draieh & ABC Contracting",
    overview: "A waterfront tower development in Dubai Harbour. YMS’s package covers specified composite columns, roof structures and embedded plates.",
    scope: "Concrete-filled composite columns, roof steel and embedded plates.",
    scopeItems: [
      "Design, supply, fireproofing and installation of specified concrete-filled circular hollow section (CHS) composite columns and roof steel structures.",
      "Supply and installation of embedded plates in beams, shear walls and outriggers.",
    ],
  }, "embedded-steel-plates", "tower-render"),
  presentationProject("25hours-heimat", {
    name: "25hours Heimat",
    category: "High-rise",
    location: "Downtown Dubai",
    client: "East West Developers",
    consultant: "Lacasa",
    contractor: "Naresco Contracting LLC",
    overview: "A residential tower in Downtown Dubai. YMS’s steel package includes composite column elements and components for the tower’s lateral system.",
    scope: "Encased composite columns, shear plates and outriggers.",
    scopeItems: ["Encased composite columns.", "Shear plates.", "Outriggers."],
  }, "installation-crew", "tower-render"),
  presentationProject("al-habtoor-grand-residences", {
    name: "Al Habtoor Grand Residences",
    category: "High-rise",
    location: "Dubai Marina, Dubai",
    client: "Dubai National Investment",
    consultant: "MAK",
    contractor: "China Railway",
    facts: { "Floor configuration": "2B + G + 6P + 2MEP + 47 + R" },
    overview: "A residential tower at the Al Habtoor Grand Resort. YMS’s fabrication work covered selected main structural elements.",
    scope: "Main structural elements, including steel beams and columns.",
    scopeItems: ["Main structural steel elements.", "Steel beams and columns fabricated at the YMS facility."],
  }, "crane-lift", "tower-construction"),
  presentationProject("burj-azizi-site-bridge", {
    name: "Burj Azizi Site Bridge",
    category: "Infrastructure",
    location: "Sheikh Zayed Road, Dubai",
    client: "Azizi Developments",
    consultant: "AE7",
    contractor: "Gardinia Contracting",
    facts: { "Clear span": "41 metres" },
    overview: "A steel bridge with a 41-metre clear span at the Burj Azizi construction site.",
    scope: "Design, fabrication, painting and installation of the 41-metre steel site bridge.",
    scopeItems: ["Steel bridge design.", "Fabrication and painting.", "Bridge installation at the Burj Azizi site."],
  }, "bridge-lift", "bridge-site"),
  presentationProject("city-walk-bridge-gantry", {
    name: "City Walk Bridge Gantry",
    category: "Infrastructure",
    location: "City Walk, Dubai",
    client: "RTA",
    consultant: "CDM Smith",
    contractor: "Kabri Contracting",
    overview: "A steel bridge gantry package for RTA at City Walk, with nighttime installation over the roadway.",
    scope: "Design, supply and installation of a steel bridge gantry.",
    scopeItems: ["Steel bridge gantry design and supply.", "On-site gantry installation."],
  }, "night-lift"),
  presentationProject("danube-diamondz", {
    name: "Danube Diamondz",
    category: "High-rise",
    client: "Danube Developers",
    consultant: "NEB",
    contractor: "Beijing Emirates",
    overview: "A residential tower project with a YMS package covering structural shear plates.",
    scope: "Shear plates.",
    scopeItems: ["Structural steel shear plates."],
  }, "site-shear-plates", "shear-plate-installation"),
  presentationProject("arabian-ranches-3", {
    name: "Arabian Ranches 3",
    category: "Residential",
    client: "Emaar",
    consultant: "Mirage",
    contractor: "Naresco",
    facts: { "Project scale": "228 villas" },
    overview: "A 228-villa package at Arabian Ranches 3 covering steel handrails and boundary fencing.",
    scope: "Engineering, fabrication, painting and installation of steel handrails and boundary fencing.",
    scopeItems: ["Engineering and fabrication of steel handrails and boundary fencing.", "Painting and installation of the steel handrails and fencing."],
  }, "stair-handrail", "villa-railings"),
  presentationProject("nad-al-sheba-gardens", {
    name: "Nad Al Sheba Gardens",
    category: "Residential",
    client: "Dubai Holding",
    consultant: "Conin",
    contractor: "Intermass",
    facts: { "Project scale": "176 villas" },
    overview: "A steel staircase package for 176 villas at Nad Al Sheba Gardens.",
    scope: "Fabrication, painting and installation of steel staircases.",
    scopeItems: ["Fabrication of steel staircase structures.", "Painting and on-site installation."],
  }, "steel-staircase", "development-render"),
  presentationProject("oxygen-gym-al-khawaneej", {
    name: "Oxygen Gym, Al Khawaneej",
    category: "Commercial",
    location: "Al Khawaneej",
    client: "Oxygen The Muscle Factory",
    consultant: "Target",
    contractor: "Naresco Contracting",
    facts: { "Cantilever truss": "30 metres" },
    overview: "A gym in Al Khawaneej with a 30-metre cantilever truss and a separate steel fit-out scope.",
    scope: "30-metre cantilever truss, protective finishes and steel fit-out.",
    scopeItems: [
      "Design, fabrication and installation of a 30-metre cantilever truss.",
      "Surface preparation, painting and fireproofing.",
      "Engineering, fabrication and installation of steel fit-out.",
    ],
  }, "cantilever-truss", "gym-exterior"),
  presentationProject("dubai-marina-mall", {
    name: "Dubai Marina Mall",
    category: "Commercial",
    location: "Dubai Marina, Dubai",
    client: "Emaar",
    consultant: "Meinhardt Singapore",
    contractor: "ALEC Contracting",
    overview: "Selected structural steel packages at Dubai Marina Mall, including steelwork at the skylight and Gourmet Tower.",
    scope: "Steel skylight structure, Gourmet Tower crown and GRP support steelwork.",
    scopeItems: ["Steel skylight structure.", "Gourmet Tower crown.", "Glass-reinforced plastic (GRP) support steelwork."],
  }, "tower-crown", "mall-exterior"),
  presentationProject("al-reem-mall-abu-dhabi", {
    name: "Al Reem Mall",
    category: "Commercial",
    location: "Abu Dhabi",
    client: "NREC",
    consultant: "Dewan",
    contractor: "Ghantoot",
    overview: "YMS delivered selected structural steel packages at Al Reem Mall in Abu Dhabi.",
    scope: "Engineering, supply and installation of structural steelwork.",
    scopeItems: ["Engineering, supply and installation of various structural steel works at the mall."],
  }, "entrance-steelwork", "canopy-steelwork"),
  presentationProject("petrojet-peb-workshop-habshan", {
    name: "Petrojet PEB Workshop",
    category: "Industrial",
    location: "Habshan",
    contractor: "Petrojet",
    overview: "A pre-engineered building (PEB) workshop in Habshan.",
    scope: "Structural design, steel fabrication and erection for the pre-engineered workshop.",
    scopeItems: ["PEB structural design.", "PEB steel fabrication.", "PEB steel erection."],
  }, "workshop-erection", "workshop-frame"),
  presentationProject("dubai-district-cooling-plant", {
    name: "District Cooling Plant 1",
    category: "Utilities",
    location: "Dubai",
    owner: "Catalyst Enterprises LLC",
    contractor: "Al Tayer Stocks LLC",
    overview: "A district cooling plant with a YMS scope covering structural steel works.",
    scope: "Structural steel works.",
    scopeItems: ["Structural steel works for District Cooling Plant 1."],
  }, "plant-exterior"),
  presentationProject("warsan-substation", {
    name: "Warsan Substation",
    category: "Utilities",
    location: "Warsan Accommodation",
    owner: "Dubai Electricity and Water Authority (DEWA)",
    consultant: "Derby Design",
    contractor: "Al Naboodah Contracting Co. LLC",
    overview: "A 132/11 kV DEWA substation at Warsan Accommodation.",
    scope: "Structural steel and miscellaneous metal works.",
    scopeItems: ["Structural and miscellaneous metal works for the substation."],
  }, "substation-exterior"),
  presentationProject("circlex-substation", {
    name: "Circlex Substation",
    category: "Utilities",
    owner: "Dubai Electricity and Water Authority (DEWA)",
    consultant: "Poyry Switzerland Limited, Dubai Branch",
    contractor: "AG Power",
    overview: "A 132/11 kV substation for Dubai Electricity and Water Authority.",
    scope: "Structural metal works.",
    scopeItems: ["Structural metal works for the substation."],
  }, "substation-render"),
  presentationProject("dubai-international-airport-concourse", {
    name: "Dubai International Airport Concourse IV",
    category: "Aviation",
    location: "Dubai",
    client: "DAEP",
    consultant: "Dar Al Handasah",
    contractor: "ALEC",
    overview: "YMS carried out steel fabrication, erection and fireproofing for the Concourse IV package.",
    scope: "Steel fabrication, steel erection and fireproofing.",
    scopeItems: ["Structural steel fabrication.", "Steel erection.", "Fireproofing."],
  }, "concourse-steelwork"),
  presentationProject("palm-jumeirah-water-treatment-plant", {
    name: "Palm Jumeirah Water Treatment Plant",
    category: "Utilities",
    location: "Palm Jumeirah, Dubai",
    client: "Palm Water",
    contractor: "ACWA Emirates",
    overview: "Piperack structure for the water treatment plant at Palm Jumeirah.",
    scope: "Piperack structure.",
  }, "piperack-frame", "piperack-steelwork"),
];

export const presentationPortfolio = presentationProjects.map((project) => {
  const render = project.photos?.find(({ image }) => image.endsWith("/tower-render"));
  const photo = render ?? (project.slug === "burj-azizi-site-bridge" ? project.hero : undefined);
  return photo ? { ...project, image: photo.image, imageAlt: photo.caption } : project;
});

export const signatureProjects = presentationPortfolio.slice(0, 6);
