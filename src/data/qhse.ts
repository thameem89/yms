export const policyDocuments = {
  quality: "/policies/quality-policy.pdf",
  hse: "/policies/hse-policy.pdf",
};

export const qhse = [
  { title: "Quality", text: "Standardized procedures and regular audits help YMS control its work and identify opportunities for improvement across engineering, fabrication and site delivery." },
  { title: "Health", text: "YMS assesses workplace health hazards and uses occupational-health monitoring for relevant personnel to identify issues early." },
  { title: "Safety", text: "YMS applies its safety rules to employees, subcontractors and visitors. Site teams use briefings and work procedures to address risks and prevent incidents." },
  { title: "Security", text: "Site security procedures help protect personnel and facilities." },
  { title: "Environment", text: "YMS monitors the environmental impact of its activities and sets improvement targets. Its environmental procedures support consistent reporting and review." },
] as const;
