"use client";
import { useEffect, useRef } from "react";

export default function GalleryControls() {
  const controls = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const track = controls.current?.closest<HTMLElement>(".gallery-track");
    const panel = track?.querySelector<HTMLElement>(".story-gallery");
    const rail = track?.querySelector<HTMLElement>(".story-rail");
    if (!track || !panel || !rail) return;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let travel = 0;
    let pinTop = 0;
    function sync() {
      if (!travel) return;
      rail!.scrollLeft = Math.min(travel, Math.max(0, pinTop - track!.getBoundingClientRect().top));
    }
    function measure() {
      travel = motion.matches ? 0 : rail!.scrollWidth - rail!.clientWidth;
      pinTop = Math.min(0, window.innerHeight - panel!.offsetHeight);
      track!.style.setProperty("--gallery-travel", travel + "px");
      track!.style.setProperty("--gallery-top", pinTop + "px");
      sync();
    }
    function horizontalScroll() {
      if (!travel) return;
      const progress = pinTop - track!.getBoundingClientRect().top;
      if (progress >= -1 && progress <= travel + 1 && Math.abs(progress - rail!.scrollLeft) > 2) {
        window.scrollBy({top: rail!.scrollLeft - progress, behavior: "instant"});
      }
    }
    const observer = new ResizeObserver(measure);
    observer.observe(panel);
    measure();
    window.addEventListener("resize", measure);
    window.addEventListener("scroll", sync, {passive:true});
    rail.addEventListener("scroll", horizontalScroll, {passive:true});
    motion.addEventListener("change", measure);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", sync);
      rail.removeEventListener("scroll", horizontalScroll);
      motion.removeEventListener("change", measure);
    };
  }, []);
  function move(direction: number) {
    const rail = controls.current?.closest("section")?.querySelector<HTMLElement>(".story-rail");
    if (!rail) return;
    const stops = [0, ...Array.from(rail.querySelectorAll("article")).slice(1).map(card =>
      Math.min(rail.scrollWidth - rail.clientWidth, card.offsetLeft - parseFloat(getComputedStyle(rail).paddingLeft))
    )];
    const target = direction > 0 ? stops.find(x => x > rail.scrollLeft + 2) ?? stops[stops.length - 1] : stops.reverse().find(x => x < rail.scrollLeft - 2) ?? 0;
    const track = rail.closest<HTMLElement>(".gallery-track");
    if (track && parseFloat(track.style.getPropertyValue("--gallery-travel")) > 0) {
      window.scrollTo({top: window.scrollY + track.getBoundingClientRect().top - parseFloat(track.style.getPropertyValue("--gallery-top")) + target, behavior: "smooth"});
      return;
    }
    rail.scrollTo({left: target, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth"});
  }
  return <div ref={controls} className="gallery-controls"><button aria-label="Previous experience" onClick={()=>move(-1)}>←</button><button aria-label="Next experience" onClick={()=>move(1)}>→</button></div>;
}
