"use client";

import { useEffect, useRef } from "react";

export function FabricCursor() {
  const rollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const roll = rollRef.current;
    if (!roll || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let targetX = window.innerWidth - 72;
    let targetY = 120;
    let currentX = targetX;
    let currentY = targetY;
    let rotation = 0;
    let pointerSeen = false;
    let frame = 0;

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      pointerSeen = true;
      targetX = event.clientX;
      targetY = event.clientY;
    };

    const onScroll = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const progress = window.scrollY / maxScroll;
      rotation = progress * 1080;
      roll.style.setProperty("--scroll-progress", `${progress}`);

      if (!pointerSeen || window.innerWidth < 760) {
        targetX = window.innerWidth - 34;
        targetY = 86 + progress * Math.max(120, window.innerHeight - 172);
      }
    };

    const animate = () => {
      currentX += (targetX - currentX) * 0.13;
      currentY += (targetY - currentY) * 0.13;
      roll.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) translate(-50%, -50%) rotate(${rotation}deg)`;
      frame = requestAnimationFrame(animate);
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    onScroll();
    frame = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div className="fabric-cursor" ref={rollRef} aria-hidden="true">
      <span className="fabric-tail" />
      <span className="fabric-roll">
        <i />
      </span>
    </div>
  );
}
