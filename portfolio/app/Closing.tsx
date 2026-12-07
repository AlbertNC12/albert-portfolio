"use client";
import { lightBackground, dimBackground } from "./pointerBackground";
export default function Closing() {
  return <footer onPointerMove={lightBackground} onPointerLeave={dimBackground} className="closing pointer-background" aria-labelledby="closing-title">
    <div className="slashes" aria-hidden="true"/>
    <img className="closing-signature" src="/albert-signature.svg" width="505" height="302" alt="Albert’s handwritten signature" />
    <h2 id="closing-title">Lets build <em>Together</em></h2>
    <div className="closing-grid">
      <nav className="closing-links" aria-label="Explore the portfolio">
        <small>Explore</small>
        <a href="#work">Selected work</a>
        <a href="#experience">Experience</a>
      </nav>
      <div className="closing-portrait">
        <img src="/albert-headshot-wavy.webp" alt="Albert Nicholas Chandra" loading="lazy" />
        <a className="cv-button" href="/resume.pdf" download>Download my CV ↓</a>
      </div>
      <nav className="closing-links" aria-label="Contact Albert">
        <small>Connect</small>
        <a href="mailto:albert.nicholaschandra@gmail.com">Email me ↗</a>
        <a href="https://github.com/AlbertNC12">GitHub ↗</a>
      </nav>
    </div>
    <div className="closing-base"><span>Albert Nicholas Chandra · Jakarta</span><a href="#top">Back to top ↑</a></div>
  </footer>;
}
