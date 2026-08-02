"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { siteAsset } from "../site-path";

export function LoomHero() {
  const rootRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const canvas = canvasRef.current;
    if (!root || !canvas) return;

    const context = canvas.getContext("2d");
    if (!context) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let pointerX = 0.5;
    let pointerY = 0.46;
    let currentX = pointerX;
    let currentY = pointerY;
    let frame = 0;

    const resize = () => {
      const rect = root.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const setScroll = () => {
      const rect = root.getBoundingClientRect();
      const progress = Math.min(1, Math.max(0, -rect.top / Math.max(1, rect.height)));
      root.style.setProperty("--hero-scroll", progress.toFixed(4));
      root.style.setProperty("--hero-shift", `${-progress * 80}px`);
      root.style.setProperty("--hero-type-shift", `${-progress * 70}px`);
      root.style.setProperty("--hero-field-opacity", `${1 - progress * 0.8}`);
    };

    const onPointerMove = (event: PointerEvent) => {
      const rect = root.getBoundingClientRect();
      if (event.clientY < rect.top || event.clientY > rect.bottom) return;
      pointerX = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width));
      pointerY = Math.min(1, Math.max(0, (event.clientY - rect.top) / rect.height));
    };

    const draw = (time: number) => {
      currentX += (pointerX - currentX) * 0.055;
      currentY += (pointerY - currentY) * 0.055;
      root.style.setProperty("--pointer-x", currentX.toFixed(4));
      root.style.setProperty("--pointer-y", currentY.toFixed(4));
      root.style.setProperty("--pointer-left", `${currentX * 100}%`);
      root.style.setProperty("--pointer-top", `${currentY * 100}%`);
      root.style.setProperty("--machine-x", `${(currentX - 0.5) * 34}px`);
      root.style.setProperty("--machine-y", `${(currentY - 0.5) * 22}px`);
      root.style.setProperty("--machine-ry", `${(currentX - 0.5) * 7}deg`);
      root.style.setProperty("--machine-rx", `${(0.5 - currentY) * 4}deg`);
      root.style.setProperty("--shuttle-rotate", `${(currentX - 0.5) * 18}deg`);

      context.clearRect(0, 0, width, height);
      const t = reducedMotion ? 0 : time * 0.00045;
      const focusX = currentX * width;
      const focusY = currentY * height;
      const spacing = width < 680 ? 26 : 34;

      for (let x = -spacing; x < width + spacing; x += spacing) {
        context.beginPath();
        for (let y = 0; y <= height; y += 18) {
          const dx = x - focusX;
          const dy = y - focusY;
          const distance = Math.sqrt(dx * dx + dy * dy);
          const influence = Math.max(0, 1 - distance / 280);
          const bend = Math.sin(y * 0.018 + x * 0.025 + t * 3) * (2 + influence * 13);
          const pointX = x + bend + (dx < 0 ? -1 : 1) * influence * 11;
          if (y === 0) context.moveTo(pointX, y);
          else context.lineTo(pointX, y);
        }
        context.strokeStyle = "rgba(255,255,255,.115)";
        context.lineWidth = 1;
        context.stroke();
      }

      for (let y = 98; y < height; y += 38) {
        context.beginPath();
        for (let x = 0; x <= width; x += 24) {
          const distance = Math.abs(x - focusX);
          const influence = Math.max(0, 1 - distance / 250);
          const pointY = y + Math.sin(x * 0.025 + t * 5 + y) * (1.2 + influence * 5);
          if (x === 0) context.moveTo(x, pointY);
          else context.lineTo(x, pointY);
        }
        context.strokeStyle = y % 76 === 22
          ? "rgba(255,79,70,.28)"
          : "rgba(255,255,255,.055)";
        context.lineWidth = y % 76 === 22 ? 1.4 : 1;
        context.stroke();
      }

      frame = requestAnimationFrame(draw);
    };

    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("scroll", setScroll, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    resize();
    setScroll();
    frame = requestAnimationFrame(draw);

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", setScroll);
      window.removeEventListener("pointermove", onPointerMove);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section className="loom-hero" ref={rootRef}>
      <canvas className="loom-thread-field" ref={canvasRef} aria-hidden="true" />
      <div className="loom-perspective-grid" aria-hidden="true" />

      <div className="loom-rail loom-rail-left" aria-hidden="true">
        <span>PUROHIT / TEXFAB / ICH</span>
        <i />
        <b>001</b>
      </div>

      <div className="loom-hud loom-hud-left" aria-hidden="true">
        <span className="hud-label">WEAVE CONTROL</span>
        <div><span>WARP</span><i><b style={{ width: "84%" }} /></i><em>84</em></div>
        <div><span>WEFT</span><i><b style={{ width: "71%" }} /></i><em>71</em></div>
        <div><span>AIR</span><i><b style={{ width: "92%" }} /></i><em>92</em></div>
      </div>

      <div className="loom-hud loom-hud-right" aria-hidden="true">
        <span>LIVE / LOOM 910</span>
        <strong>ICH · 16.70° N</strong>
        <small>THREAD FIELD ACTIVE</small>
      </div>

      <div className="loom-hero-type" aria-hidden="true">
        <span>WEAVE</span>
        <span>THE NEXT</span>
      </div>

      <div className="loom-machine-wrap" aria-hidden="true">
        <div className="loom-machine-glow" />
        <Image
          src={siteAsset("/images/jat910-machine.png")}
          alt=""
          width={1000}
          height={336}
          priority
          className="loom-machine"
        />
        <div className="woven-output">
          <span />
          <span />
          <span />
        </div>
        <div className="loom-scanline" />
      </div>

      <div className="loom-shuttle" aria-hidden="true">
        <i />
        <span>WEFT</span>
      </div>

      <div className="loom-hero-content shell">
        <p className="loom-superline">Cotton &amp; cotton-blend weaving · Ichalkaranji</p>
        <div className="loom-hero-bottom">
          <p>
            Fabric engineered through construction, control, and four decades
            of textile instinct.
          </p>
          <Link href="/capabilities" className="loom-explore">
            <span>Enter the mill</span>
            <i aria-hidden="true">↘</i>
          </Link>
        </div>
      </div>

      <div className="loom-ticker" aria-hidden="true">
        <div>
          <span>PUROHIT TEXFAB</span>
          <span>WARP / WEFT / REPEAT</span>
          <span>EST. 1984</span>
          <span>ICHALKARANJI</span>
          <span>PUROHIT TEXFAB</span>
          <span>WARP / WEFT / REPEAT</span>
        </div>
      </div>
    </section>
  );
}
