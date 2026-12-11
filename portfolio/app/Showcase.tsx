"use client";
import AstronautReveal from "./AstronautReveal";
import { lightBackground, dimBackground } from "./pointerBackground";

import { useEffect, useRef, useState } from "react";

const slides = [
  { role: "Software developer", title: "Albert Nicholas Chandra", image: "/albert-headshot-wavy.webp", alt: "Albert Nicholas Chandra", body: "" },
  { role: "Career interest", title: "Cloud engineer", image: "/albert-cloud.webp", alt: "Illustrated portrait of Albert at a cloud monitoring workstation", body: "I’m interested in using Azure and Terraform to define infrastructure in code and keep cloud environments reproducible." },
  { role: "Career interest", title: "Network engineer", image: "/albert-network.webp", alt: "Illustrated portrait of Albert inspecting a network rack", body: "I want to understand how traffic moves between services, how to diagnose a dropped connection and how to design reliable networks." },
  { role: "Career interest", title: "Backend developer", image: "/albert-backend.webp", alt: "Illustrated portrait of Albert at a developer workstation", body: "I use Python and Go to build APIs. I enjoy designing endpoints and deciding how a service should validate, store and return data." }
];

export default function Showcase() {
  const track = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  useEffect(() => {
    function update() {
      if (!track.current || !panel.current) return;
      const distance = track.current.offsetHeight - panel.current.offsetHeight;
      const progress = -track.current.getBoundingClientRect().top / Math.max(1, distance);
      setActive(Math.max(0, Math.min(slides.length - 1, Math.round(progress * (slides.length - 1)))));
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => { window.removeEventListener("scroll", update); window.removeEventListener("resize", update); };
  }, []);

  function select(index: number) {
    if (!track.current || !panel.current) return;
    const start = window.scrollY + track.current.getBoundingClientRect().top;
    const step = (track.current.offsetHeight - panel.current.offsetHeight) / (slides.length - 1);
    window.scrollTo({top: start + index * step, behavior: "instant"});
  }

  const slide = slides[active];
  return <div ref={track} className="showcase-track"><section ref={panel} onPointerMove={lightBackground} onPointerLeave={dimBackground} className="hero showcase-panel pointer-background" aria-label="Portfolio introduction and career interests">
    <div className="slashes" aria-hidden="true"/>
    <div className="portrait">{slides.map((s,i)=><img key={s.image} src={s.image} alt={s.alt} aria-hidden={i!==active} className={i===active?"showcase-visible":""}/>)}{active===0 && <AstronautReveal/>}</div>
    <div className="hero-title"><p className="label">{slide.role}</p>
      <h1 id="name" className={active ? "sr-only" : undefined}><span>Albert</span><span>Nicholas</span><span>Chandra</span></h1>
      {active>0 && <div key={slide.title} className="showcase-copy"><h2>{slide.title}</h2><p>{slide.body}</p></div>}
    </div>
    <div className="hero-foot"><div className="slide-controls" aria-label="Choose a slide">{slides.map((s,i)=><button key={s.title} type="button" aria-label={s.title} aria-pressed={i===active} onClick={()=>select(i)}>{String(i+1).padStart(2,"0")}</button>)}</div><a href="#work">Explore work <b>↓</b></a><p>Based in<br/>Jakarta, Indonesia</p></div>
  </section></div>;
}
