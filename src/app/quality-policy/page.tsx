import { PageHero } from "@/components/visual";
import { policyDocuments } from "@/data/qhse";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("Quality Policy", "Read the YMS Engineering LLC quality statement and commitment to continual improvement.", "/quality-policy");

export default function QualityPolicy() {
  return <><PageHero title="Quality policy" label="Quality Policy" href="/quality-policy" /><section className="section wrap legal-content">
    <h2>Quality statement</h2>
    <p>YMS is committed to meeting client and regulatory requirements safely and efficiently. The policy sets objectives for product quality, timely delivery, employee training and continual improvement of the Quality Management System.</p>
    <p><a href={policyDocuments.quality}>Read the signed Quality Policy (PDF)</a></p>
  </section></>;
}
