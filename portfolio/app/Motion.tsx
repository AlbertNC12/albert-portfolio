"use client";
import { useEffect } from "react";

export default function Motion() {
  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("arrived");
        observer.unobserve(entry.target);
      }
    }, {threshold: 0.12});
    const timeline = document.querySelector(".history");
    timeline?.classList.add("timeline-ready");
    document.querySelectorAll(".chapter article,.chapter h2,.scanner,.project").forEach(node => observer.observe(node));
    return () => { observer.disconnect(); timeline?.classList.remove("timeline-ready"); };
  }, []);
  return null;
}
