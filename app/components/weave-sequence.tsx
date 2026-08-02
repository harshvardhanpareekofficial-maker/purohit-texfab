"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { siteAsset } from "../site-path";

const chapters = [
  {
    number: "01",
    label: "The brief",
    title: "Every run begins as a set of decisions.",
    copy: "End use, composition, construction, width, weight, handfeel, and quantity give the fabric its direction.",
  },
  {
    number: "02",
    label: "The weave",
    title: "Thousands of crossings become one surface.",
    copy: "Warp tension, weft insertion, density, and machine control turn a technical specification into repeatable cloth.",
  },
  {
    number: "03",
    label: "The handover",
    title: "Cloth leaves the loom with somewhere to go.",
    copy: "The finished construction is prepared for its next stage—processing, cutting, garmenting, or product manufacture.",
  },
];

export function WeaveSequence() {
  const sectionRef = useRef<HTMLElement>(null);
  const [chapter, setChapter] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    let raf = 0;

    const update = () => {
      const rect = section.getBoundingClientRect();
      const travel = Math.max(1, rect.height - window.innerHeight);
      const progress = Math.min(1, Math.max(0, -rect.top / travel));
      section.style.setProperty("--sequence", progress.toFixed(4));
      section.style.setProperty("--sequence-pct", `${progress * 100}%`);
      section.style.setProperty("--sequence-shift", `${(1 - progress) * 5}vw`);
      section.style.setProperty("--sequence-scale", `${0.91 + progress * 0.09}`);
      section.style.setProperty("--fabric-height", `${80 + progress * window.innerHeight * 0.48}px`);
      const nextChapter = progress < 0.34 ? 0 : progress < 0.68 ? 1 : 2;
      setChapter((current) => current === nextChapter ? current : nextChapter);
      raf = 0;
    };

    const requestUpdate = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate, { passive: true });
    update();

    return () => {
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section className="weave-sequence" ref={sectionRef} data-chapter={chapter}>
      <div className="weave-sequence-sticky">
        <div className="sequence-grid" aria-hidden="true" />
        <div className="sequence-progress" aria-hidden="true">
          <span>RUN / 001</span>
          <i><b /></i>
          <span>100%</span>
        </div>

        <div className="sequence-machine" aria-hidden="true">
          <span className="sequence-machine-index">JAT<br />910</span>
          <Image
            src={siteAsset("/images/jat910-machine.png")}
            alt=""
            width={1000}
            height={336}
          />
          <div className="sequence-fabric">
            <i />
          </div>
        </div>

        <div className="sequence-copy shell">
          {chapters.map((item, index) => (
            <article className={chapter === index ? "is-active" : ""} key={item.number}>
              <div className="sequence-label">
                <span>{item.number}</span>
                <span>{item.label}</span>
              </div>
              <h2>{item.title}</h2>
              <p>{item.copy}</p>
            </article>
          ))}
        </div>

        <div className="sequence-readout" aria-hidden="true">
          <span>FABRIC RUN</span>
          <strong>{String(chapter + 1).padStart(2, "0")} / 03</strong>
        </div>
      </div>
    </section>
  );
}
