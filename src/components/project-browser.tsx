"use client";

import { useState } from "react";
import { ProjectCards, type ProjectCardEntry } from "@/components/cards";

export function ProjectBrowser({ projects }: { projects: ProjectCardEntry[] }) {
  const [category, setCategory] = useState("");
  const categories = [...new Set(projects.flatMap((project) => [project.category, ...(project.additionalCategories ?? [])]))].sort();
  const entries = category ? projects.filter((project) => project.category === category || project.additionalCategories?.includes(category)) : projects;
  return <>
    <div className="filter-bar" aria-label="Filter projects by sector">
      <button type="button" aria-pressed={category === ""} onClick={() => setCategory("")}>All projects</button>
      {categories.map((item) => <button type="button" key={item} aria-pressed={category === item} onClick={() => setCategory(item)}>{item}</button>)}
    </div>
    <p className="results-count" aria-live="polite">{entries.length} {entries.length === 1 ? "project" : "projects"}</p>
    <ProjectCards entries={entries} />
  </>;
}
