import type { Metadata } from "next";
import Image from "next/image";
import { Footer, Header, InquiryCta, PageHero } from "../components/site-shell";
import { siteAsset } from "../site-path";

export const metadata: Metadata = {
  title: "About",
  description: "Learn about Purohit Texfab, a small weaving enterprise rooted in Ichalkaranji, Maharashtra.",
};

export default function AboutPage() {
  return (
    <>
      <Header />
      <main>
        <PageHero
          eyebrow="About us"
          title="Rooted in textile country."
          intro="Purohit Texfab belongs to Ichalkaranji—a city where manufacturing knowledge travels through workshops, markets, families, and generations."
        />

        <section className="about-lead shell">
          <div className="about-lead-copy">
            <p className="eyebrow">Our foundation</p>
            <h2>A focused enterprise with four decades of roots.</h2>
            <p>
              Public enterprise records trace Purohit Texfab to 11 October
              1984 and classify it as a small proprietary manufacturing
              enterprise. Its registered activity is the weaving of cotton
              and cotton-mixture fabrics.
            </p>
            <p>
              That history gives the company a clear place in
              Ichalkaranji&apos;s wider textile ecosystem—practical,
              entrepreneurial, and close to the realities of production.
            </p>
          </div>
          <div className="about-lead-image">
            <Image
              src={siteAsset("/images/jat910-machine.png")}
              alt="Toyota JAT910 air-jet loom"
              fill
              sizes="(max-width: 800px) 100vw, 50vw"
            />
            <span>NEW-GENERATION AIR-JET WEAVING</span>
          </div>
        </section>

        <section className="values">
          <div className="shell">
            <div className="section-marker section-marker-light"><span>01</span><span>What guides us</span></div>
            <div className="values-grid">
              <h2>Keep the work<br />close to the cloth.</h2>
              <div className="value-list">
                <article>
                  <span>01</span>
                  <h3>Clarity before complexity</h3>
                  <p>Define the important fabric variables early and keep the conversation understandable.</p>
                </article>
                <article>
                  <span>02</span>
                  <h3>Consistency as a discipline</h3>
                  <p>Treat repeatability as something designed into the process, not checked only at the end.</p>
                </article>
                <article>
                  <span>03</span>
                  <h3>Long-view partnerships</h3>
                  <p>Build buyer relationships around useful dialogue, realistic expectations, and programme learning.</p>
                </article>
              </div>
            </div>
          </div>
        </section>

        <section className="section shell city-section">
          <div className="section-marker"><span>02</span><span>Our city</span></div>
          <div className="city-grid">
            <div>
              <p className="big-location">16.70° N<br />74.46° E</p>
              <span>ICHALKARANJI, MAHARASHTRA</span>
            </div>
            <div>
              <h2>Made where fabric is a language.</h2>
              <p>
                Ichalkaranji sits in Maharashtra&apos;s Kolhapur district and
                is widely known for its textile and engineering industries.
                Its dense network of weaving, yarn, processing, and trading
                businesses makes the city an unusually connected place to
                build fabric.
              </p>
              <a className="text-link" href="https://maps.google.com/?q=Ichalkaranji+Maharashtra+416115" target="_blank" rel="noreferrer">
                Find Ichalkaranji <span>↗</span>
              </a>
            </div>
          </div>
        </section>

        <section className="sources shell" id="sources">
          <div className="section-marker"><span>03</span><span>Sources & credits</span></div>
          <div className="sources-copy">
            <h2>Built on public facts.<br />Clear about the imagery.</h2>
            <div>
              <p>
                Company facts are based on the public MSME profile aggregated
                by The Company Check and corroborating public listings.
              </p>
              <ul>
                <li>
                  <a href="https://www.thecompanycheck.com/org/purohit-texfab/f1e6b52a71" target="_blank" rel="noreferrer">
                    Purohit Texfab public enterprise profile ↗
                  </a>
                </li>
                <li>
                  <a href="https://commons.wikimedia.org/wiki/File:Fabric_close_up.jpg" target="_blank" rel="noreferrer">
                    Fabric macro by Mia Gaitanidis, CC BY-SA 4.0 ↗
                  </a>
                </li>
                <li>
                  <a href="https://textile-machinery.toyota-industries.com/en/products/JAT910/index.html" target="_blank" rel="noreferrer">
                    JAT910 product imagery © Toyota Industries Corporation ↗
                  </a>
                </li>
              </ul>
              <p className="source-note">
                Product and textile photography is used as representative
                visual material and is not presented as documentary imagery
                of Purohit Texfab&apos;s own facility.
              </p>
            </div>
          </div>
        </section>

        <InquiryCta />
      </main>
      <Footer />
    </>
  );
}
