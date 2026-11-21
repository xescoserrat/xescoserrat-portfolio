import type { Metadata } from "next";
import { SiteHeader } from "../../../../components/site-header";
import { Breadcrumbs } from "../../../../components/breadcrumbs";
import { MediaGallery } from "../../../../components/media-gallery";
import { rapportMedia } from "../../../../content/rapport-media";

const title = "Print Rapports — Francesc Serrat";
const description = "A curated selection of original textile patterns by Francesc Serrat: florals, geometric rhythms, conversational motifs and botanical textures.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/work/prints/rapports/" },
  openGraph: { title, description, url: "/work/prints/rapports/", images: ["/images/rapports/01-rose-vines.webp"] },
};

export default function RapportsPage() {
  return (
    <>
      <SiteHeader />
      <main id="main-content" className="collection-page">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Prints", href: "/work/prints" }, { label: "Print Rapports" }]} />
        <header className="collection-heading">
          <p className="eyebrow">Francesc Serrat / Surface pattern design</p>
          <h1>Print Rapports</h1>
          <p>A selection of original textile patterns exploring florals, geometric rhythms, conversational motifs and botanical textures.</p>
        </header>
        <MediaGallery className="rapport-gallery" media={rapportMedia} title="Print Rapports" priority />
      </main>
    </>
  );
}
