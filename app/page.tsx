import Image from "next/image";
import Link from "next/link";
import { LoomHero } from "./components/loom-hero";
import { Footer, Header, InquiryCta } from "./components/site-shell";
import { WeaveSequence } from "./components/weave-sequence";
import { siteAsset } from "./site-path";

const strengths = [
  {
    number: "01",
    title: "Material clarity",
    copy: "Cotton and cotton-blend woven fabrics, discussed through construction, feel, weight, width, and end use.",
  },
  {
    number: "02",
    title: "Production thinking",
    copy: "A practical, mill-minded approach that turns a buyer brief into an aligned fabric programme.",
  },
  {
    number: "03",
    title: "Direct dialogue",
    copy: "Fewer layers between the requirement and the loom—so specifications stay clear as work moves forward.",
  },
];

const applications = [
  ["Shirting", "Balanced woven bases for everyday and elevated apparel."],
  ["Bottom weights", "Structured cotton and blend constructions for durable use."],
  ["Uniforms", "Repeatable, purpose-led fabrics for institutional programmes."],
  ["Made-to-brief", "Constructions aligned around your sample or specification."],
];

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <LoomHero />

        <section className="intro section shell special-intro">
          <div className="section-marker">
            <span>01</span><span>The textile mind</span>
          </div>
          <div className="intro-copy">
            <p className="kicker">Not material. A system of crossings.</p>
            <h2>
              We take loose threads, precise instructions, and machine rhythm
              and turn them into a surface you can build on.
            </h2>
            <div className="intro-detail">
              <p>
                Purohit Texfab is a weaving enterprise rooted in Ichalkaranji.
                The company works with cotton and cotton-blend constructions,
                translating real product briefs into fabric programmes.
              </p>
              <Link className="text-link" href="/about">Our story <span>↗</span></Link>
            </div>
          </div>
        </section>

        <WeaveSequence />

        <section className="facts-band">
          <div className="shell facts-grid">
            <div><strong>1984</strong><span>Established</span></div>
            <div><strong>Cotton</strong><span>Core material</span></div>
            <div><strong>Small</strong><span>MSME enterprise</span></div>
            <div><strong>ICH</strong><span>Made in Ichalkaranji</span></div>
          </div>
        </section>

        <section className="technology-showcase">
          <div className="technology-image">
            <Image
              src={siteAsset("/images/jat910-2025.jpg")}
              alt="Toyota JAT910 air-jet loom"
              fill
              sizes="(max-width: 900px) 100vw, 58vw"
            />
            <span>NEW-GENERATION AIR-JET SYSTEM</span>
            <div className="technology-crosshair" aria-hidden="true" />
          </div>
          <div className="technology-copy">
            <p className="eyebrow">The machine language</p>
            <h2>Speed is useful.<br />Control is everything.</h2>
            <p>
              The Toyota JAT910 represents the newer generation of air-jet
              weaving: engineered around high-speed production, lower
              vibration, reduced air use, and connected factory management.
            </p>
            <a
              className="text-link"
              href="https://textile-machinery.toyota-industries.com/en/products/JAT910/index.html"
              target="_blank"
              rel="noreferrer"
            >
              Explore the JAT910 <span>↗</span>
            </a>
            <div className="technology-data" aria-hidden="true">
              <span><b>01</b> INSERT</span>
              <span><b>02</b> BEAT</span>
              <span><b>03</b> TAKE-UP</span>
            </div>
          </div>
        </section>

        <section className="section shell">
          <div className="section-marker">
            <span>02</span><span>How we work</span>
          </div>
          <div className="split-heading">
            <h2>Built around the brief.<br />Measured in the fabric.</h2>
            <p>
              Good manufacturing starts before the first pick. We make room
              for the questions that matter: what the fabric must do, how it
              should feel, and what consistency means for your programme.
            </p>
          </div>
          <div className="strength-grid">
            {strengths.map((item) => (
              <article className="strength-card" key={item.number}>
                <span>{item.number}</span>
                <div className="weave-mark" aria-hidden="true" />
                <h3>{item.title}</h3>
                <p>{item.copy}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="image-story">
          <div className="image-story-photo">
            <Image
              src={siteAsset("/images/fabric-close.jpg")}
              alt="Close view of a woven fabric structure"
              fill
              sizes="(max-width: 800px) 100vw, 50vw"
            />
          </div>
          <div className="image-story-copy">
            <p className="eyebrow">Every thread has a job</p>
            <h2>From construction to character.</h2>
            <p>
              A fabric is more than a fibre label. Yarn count, weave,
              density, weight, width, and finishing route work together to
              create its performance and handfeel.
            </p>
            <Link className="button button-dark" href="/capabilities">
              See fabric capabilities <span>↗</span>
            </Link>
          </div>
        </section>

        <section className="section shell applications">
          <div className="section-marker">
            <span>03</span><span>Applications</span>
          </div>
          <div className="applications-head">
            <h2>Fabric with a clear next step.</h2>
            <p>Start with an end use, a reference sample, or a technical brief.</p>
          </div>
          <div className="application-list">
            {applications.map(([title, copy], index) => (
              <Link href="/contact" className="application-row" key={title}>
                <span className="application-index">0{index + 1}</span>
                <h3>{title}</h3>
                <p>{copy}</p>
                <span className="application-arrow">↗</span>
              </Link>
            ))}
          </div>
        </section>

        <InquiryCta />
      </main>
      <Footer />
    </>
  );
}
