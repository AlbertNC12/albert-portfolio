import ProjectArt from "./ProjectArt";
import Closing from "./Closing";
import Showcase from "./Showcase";
import Motion from "./Motion";
import { Inventory, Research, Background } from "./Chapters";
const work = [
  {name:"KitaBisa", field:"Computer vision", description:"A sign-language learning platform that scores gestures in real time. I built the vision service, backend and interface from the design team’s concepts.", url:"https://github.com/AlbertNC12/KitaBisa"},
  {name:"Formula 1 API", field:"Backend engineering", description:"A Python API for exploring drivers, constructors and championship standings across Formula 1 seasons dating back to 1950.", url:"https://github.com/AlbertNC12/F1API"},
  {name:"URL Shortener", field:"Backend engineering", description:"A compact link service built with Go, Redis and Docker for fast storage and retrieval.", url:"https://github.com/AlbertNC12/urlshortener"}
];

export default function Home() {
  return <main id="top"><Motion/><div aria-hidden="true" className="progress"/>
    <header className="flex items-center justify-between"><a className="brand" href="#top" aria-label="Albert Nicholas Chandra home">anc<span>.</span></a><nav className="flex items-center gap-6"><a href="#work">Work</a><a className="experience-link" href="#experience">Experience</a><a className="outline" href="mailto:albert.nicholaschandra@gmail.com">Get in touch ↗</a></nav></header>
    <Showcase/>
    <Inventory/><section className="work" id="work"><p className="label">Project portfolio</p><h2>Selected <em>work.</em></h2>{work.map((p,i)=><a className="project" key={p.name} href={p.url}><ProjectArt index={i}/><div><small>{p.field}</small><h3>{p.name}</h3></div><p>{p.description}</p><span aria-hidden="true">↗</span></a>)}</section>
    <Research/><Background/><Closing/>
  </main>;
}


