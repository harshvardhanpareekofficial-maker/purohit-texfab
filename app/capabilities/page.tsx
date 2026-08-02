import type { Metadata } from "next";
import Image from "next/image";
import { Footer, Header, InquiryCta, PageHero } from "../components/site-shell";
import { siteAsset } from "../site-path";

export const metadata: Metadata = {
  title: "Fabric Capabilities",
  description: "Explore cotton and cotton-blend woven fabric capabilities from Purohit Texfab in Ichalkaranji.",
};

const constructions = [
  {
    name: "Plain weaves",
    tag: "VERSATILE",
    copy: "Clean, balanced constructions that can serve shirting, linings, uniforms, and broad everyday applications.",
    specs: ["Cotton / blends", "Light to medium weights", "Finish-ready"],
  },
  {
    name: "Structured weaves",
    tag: "DURABLE",
    copy: "More pronounced construction and body for bottom weights, workwear, utility, and purpose-led programmes.",
    specs: ["Twill-led options", "Medium weights", "Performance-minded"],
  },
  {
    name: "Brief-led development",
    tag: "CUSTOM",
    copy: "A conversation that begins with your reference, end use, or target parameters and works towards an aligned construction.",
    specs: ["Reference matching", "Specification alignment", "Buyer-defined end use"],
  },
];

const process = [
  ["01", "Share the brief", "Send the end use, composition, width, weight, construction, reference, and target quantity you know."],
  ["02", "Align the construction", "Review the important variables together and identify what needs to be sampled or confirmed."],
  ["03", "Confirm the fabric", "Evaluate the agreed reference or sample against the programme requirement."],
  ["04", "Plan the run", "Align commercial terms, production expectations, packing, and dispatch before moving ahead."],
];

export default function CapabilitiesPage() {
  return (
    <>
      <Header />
      <main>
        <PageHero
          eyebrow="Capabilities"
          title="Made to become something."
          intro="Woven cotton and cotton-blend fabrics shaped around real end uses—not abstract catalogues."
        />

        <section className="section shell">
          <div className="section-marker"><span>01</span><span>Fabric directions</span></div>
          <div className="capability-intro">
            <h2>Start with performance.<br />Build the construction.</h2>
            <p>
              The right conversation is specific: composition, weave, weight,
              width, handfeel, colour or finishing route, quantity, and final
              application. These directions are starting points for that
              conversation.
            </p>
          </div>
          <div className="construction-grid">
            {constructions.map((item, index) => (
              <article className="construction-card" key={item.name}>
                <div className={`fabric-swatch swatch-${index + 1}`} aria-hidden="true" />
                <div className="construction-card-head">
                  <span>{item.tag}</span><span>0{index + 1}</span>
                </div>
                <h3>{item.name}</h3>
                <p>{item.copy}</p>
                <ul>
                  {item.specs.map((spec) => <li key={spec}>{spec}</li>)}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="capability-feature">
          <div className="capability-feature-copy">
            <p className="eyebrow eyebrow-light">The structure matters</p>
            <h2>The difference lives between the threads.</h2>
            <p>
              Warp and weft density influence cover, drape, strength, weight,
              and surface character. Aligning these variables early helps a
              fabric move cleanly into its next manufacturing stage.
            </p>
            <a
              className="text-link text-link-light"
              href="https://www.toyota-industries.com/news/2022/11/28/005456/"
              target="_blank"
              rel="noreferrer"
            >
              About the JAT910 <span>↗</span>
            </a>
          </div>
          <div className="capability-feature-image">
            <Image
              src={siteAsset("/images/jat910-2025.jpg")}
              alt="Toyota JAT910 air-jet loom product image"
              fill
              sizes="(max-width: 800px) 100vw, 50vw"
            />
          </div>
        </section>

        <section className="section shell process-section">
          <div className="section-marker"><span>02</span><span>Working process</span></div>
          <div className="process-heading">
            <h2>A clearer route<br />from idea to fabric.</h2>
            <p>
              Every programme differs, but a disciplined handover keeps
              important decisions visible.
            </p>
          </div>
          <div className="process-list">
            {process.map(([number, title, copy]) => (
              <article key={number}>
                <span>{number}</span>
                <h3>{title}</h3>
                <p>{copy}</p>
              </article>
            ))}
          </div>
        </section>

        <InquiryCta />
      </main>
      <Footer />
    </>
  );
}
