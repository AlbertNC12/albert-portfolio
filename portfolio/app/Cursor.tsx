"use client";

import { useEffect, useRef } from "react";

export default function Cursor() {
  const follower = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ring = follower.current;
    if (!ring) return;
    const enabled = matchMedia("(any-hover: hover) and (any-pointer: fine) and (prefers-reduced-motion: no-preference)");
    let x = 0, y = 0, targetX = 0, targetY = 0;
    let frame = 0;
    let visible = false;

    function hide() {
      cancelAnimationFrame(frame);
      frame = 0;
      visible = false;
      ring!.style.opacity = "0";
    }

    function draw() {
      x += (targetX - x) * 0.26;
      y += (targetY - y) * 0.26;
      ring!.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      frame = Math.hypot(targetX - x, targetY - y) > 0.2 ? requestAnimationFrame(draw) : 0;
    }

    function move(event: PointerEvent) {
      if (!enabled.matches || event.pointerType !== "mouse") return hide();
      targetX = event.clientX;
      targetY = event.clientY;
      if (!visible) {
        x = targetX;
        y = targetY;
        visible = true;
      }
      ring!.dataset.active = String(event.target instanceof Element &&
        !!event.target.closest("a[href], button, summary"));
      ring!.style.opacity = "1";
      if (!frame) draw();
    }

    function leave(event: PointerEvent) {
      if (!event.relatedTarget) hide();
    }

    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerout", leave);
    window.addEventListener("blur", hide);
    window.addEventListener("keydown", hide);
    enabled.addEventListener("change", hide);
    return () => {
      hide();
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerout", leave);
      window.removeEventListener("blur", hide);
      window.removeEventListener("keydown", hide);
      enabled.removeEventListener("change", hide);
    };
  }, []);

  return <div ref={follower} className="cursor-follower" aria-hidden="true" />;
}
