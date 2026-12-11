"use client";
import { useRef } from "react";
import type { PointerEvent } from "react";

export default function AstronautReveal() {
  const previous = useRef<{x:number; y:number} | null>(null);

  function move(event: PointerEvent<HTMLDivElement>) {
    const layer = event.currentTarget;
    const rect = layer.getBoundingClientRect();
    const x = event.clientX - rect.left, y = event.clientY - rect.top;
    const last = previous.current ?? {x,y};
    const tailX = x + Math.max(-65, Math.min(65, (last.x - x) * .7));
    const tailY = y + Math.max(-65, Math.min(65, (last.y - y) * .7));
    previous.current = {x:tailX, y:tailY};
    layer.style.setProperty("--reveal-x", x + "px");
    layer.style.setProperty("--reveal-y", y + "px");
    layer.style.setProperty("--tail-x", tailX + "px");
    layer.style.setProperty("--tail-y", tailY + "px");
    layer.dataset.open = "true";
  }

  return <><img src="/helmet-wireframe.svg" alt="" aria-hidden="true" className="helmet-wireframe"/><div className="astronaut-reveal" aria-hidden="true" onPointerMove={move}
    onPointerLeave={event => {delete event.currentTarget.dataset.open; previous.current = null;}}>
    <img src="/astronaut.webp" alt="" className="liquid-astronaut"/>
  </div></>;
}
