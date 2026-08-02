import type { Metadata } from "next";
import { Footer, Header, PageHero } from "../components/site-shell";
import { BriefBuilder } from "./brief-builder";

export const metadata: Metadata = {
  title: "Fabric Inquiry",
  description: "Prepare a clear cotton or cotton-blend fabric inquiry for Purohit Texfab in Ichalkaranji.",
};

export default function ContactPage() {
  return (
    <>
      <Header />
      <main>
        <PageHero
          eyebrow="Contact"
          title="Bring us the brief."
          intro="The better the starting information, the faster a fabric conversation becomes useful. Build a clean inquiry below."
        />
        <section className="contact-section shell">
          <aside>
            <p className="eyebrow">Visit / locate</p>
            <h2>Ichalkaranji,<br />Maharashtra</h2>
            <p>Kolhapur district<br />Maharashtra 416115<br />India</p>
            <a className="text-link" href="https://maps.google.com/?q=Ichalkaranji+Maharashtra+416115" target="_blank" rel="noreferrer">
              Open in Maps <span>↗</span>
            </a>
            <div className="contact-note">
              <span>A useful first message includes</span>
              <ul>
                <li>End use</li>
                <li>Composition and weave</li>
                <li>Target GSM and width</li>
                <li>Quantity and timeline</li>
                <li>Reference sample, if available</li>
              </ul>
            </div>
          </aside>
          <div className="contact-form-wrap">
            <p className="eyebrow">Fabric inquiry builder</p>
            <h2>Turn your requirement<br />into a clear brief.</h2>
            <p className="form-intro">
              This tool prepares a copyable, downloadable inquiry. No details
              are sent or stored by this website.
            </p>
            <BriefBuilder />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
