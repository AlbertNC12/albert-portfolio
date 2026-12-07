import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import {
  ChevronDown,
  Code2,
  Copy,
  ExternalLink,
  FileText,
  Mail,
  MapPin,
  Menu,
  Server,
  Terminal,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  additionalProjects,
  email,
  filters,
  github,
  linkedin,
  projects,
  resume,
  skills,
} from "@/lib/portfolio";
import portfolioCss from "../portfolio.css?url";

const title = "Albert Nicholas Chandra | Engineering Portfolio";
const description =
  "BINUS University computer science undergraduate focused on backend engineering, cloud-native infrastructure, DevOps, and application security.";
const navigation = [
  ["home", "Home"],
  ["projects", "Projects"],
  ["skills", "Skills"],
  ["experience", "Experience"],
  ["contact", "Contact"],
] as const;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { name: "theme-color", content: "#07090e" },
    ],
    links: [{ rel: "stylesheet", href: portfolioCss }],
  }),
  component: Portfolio,
});

function Navigation() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("home");
  const header = useRef<HTMLElement>(null);
  const menu = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const mobile = window.matchMedia("(max-width: 680px)");
    const resetMenu = () => setMenuOpen(false);
    const onPointerDown = (event: PointerEvent) => {
      if (event.target instanceof Node && !header.current?.contains(event.target)) resetMenu();
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && menu.current?.getAttribute("aria-expanded") === "true") {
        resetMenu();
        menu.current.focus();
      }
    };
    const sections = navigation.map(([id]) => document.getElementById(id)).reverse();
    let frame = 0;
    const updateActive = () => {
      frame = 0;
      const offset = (header.current?.offsetHeight ?? 0) + 26;
      const atBottom =
        window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 3;
      const current = sections.find(
        (section) => section && section.getBoundingClientRect().top <= offset,
      );
      setActive(atBottom ? "contact" : (current?.id ?? "home"));
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(updateActive);
    };
    const resize = new ResizeObserver(schedule);
    const main = document.getElementById("main");
    if (main) resize.observe(main);
    mobile.addEventListener("change", resetMenu);
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    schedule();
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      mobile.removeEventListener("change", resetMenu);
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  return (
    <header className="site-header" ref={header}>
      <div className="wrap header-inner">
        <a className="brand" href="#home" aria-label="Albert Nicholas Chandra, home">
          <img src="/favicon.svg" width={34} height={34} alt="" />
          <span>Albert Chandra</span>
        </a>
        <button
          className="menu-toggle"
          ref={menu}
          type="button"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          aria-controls="site-nav"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X className="icon" /> : <Menu className="icon" />}
        </button>
        <nav id="site-nav" aria-label="Main navigation">
          {navigation.map(([id, label]) => (
            <a
              key={id}
              href={`#${id}`}
              className={id === "contact" ? "nav-contact" : undefined}
              aria-current={active === id ? "location" : undefined}
              onClick={() => {
                if (menuOpen) document.getElementById(id)?.focus({ preventScroll: true });
                setMenuOpen(false);
              }}
            >
              {label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}

const commands = {
  whoami: ["Albert Nicholas Chandra", "B.Sc. Computer Science", "BINUS University · Jakarta, ID"],
  stack: ["Go · Python · SQL", "FastAPI · Django · Redis", "Docker · Terraform · Azure"],
  focus: ["Backend engineering", "Cloud-native infrastructure · DevOps", "Application security"],
};
type Command = keyof typeof commands;

function ProfileTerminal() {
  const [command, setCommand] = useState<Command>("whoami");
  const [first, ...rest] = commands[command];
  return (
    <div className="terminal" aria-label="Interactive engineering profile">
      <div className="terminal-bar">
        <span className="terminal-dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span>albert@portfolio</span>
        <Terminal className="icon" />
      </div>
      <div className="terminal-body">
        <p className="command">
          <span>$</span> {command}
        </p>
        <div className="terminal-output" aria-live="polite">
          <p>
            <strong>{first}</strong>
          </p>
          {rest.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </div>
        <div className="terminal-controls" role="group" aria-label="Terminal commands">
          {(Object.keys(commands) as Command[]).map((item) => (
            <button
              key={item}
              type="button"
              aria-pressed={command === item}
              onClick={() => setCommand(item)}
            >
              {item}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function Hero() {
  return (
    <section id="home" className="hero" aria-labelledby="hero-title" tabIndex={-1}>
      <span className="anchor-alias" id="top" />
      <span className="anchor-alias" id="about" />
      <div className="hero-art" aria-hidden="true" />
      <div className="wrap hero-inner">
        <div>
          <p className="status">
            <span /> System online <b>//</b> Jakarta, ID
          </p>
          <h1 id="hero-title">
            Albert Nicholas
            <br />
            <em>Chandra.</em>
          </h1>
          <p className="hero-role">
            Backend <span>·</span> Cloud-Native <span>·</span> Security
          </p>
          <p className="hero-summary">
            Computer Science undergraduate at BINUS University, focused on backend engineering,
            cloud-native infrastructure, DevOps, and application security.
          </p>
          <div className="actions">
            <a className="button primary" href="#projects">
              Explore Projects <ChevronDown className="icon" />
            </a>
            <a className="button secondary" href={resume}>
              <FileText className="icon" /> View Resume
            </a>
          </div>
        </div>
        <ProfileTerminal />
      </div>
    </section>
  );
}

function Tags({ items }: { items: string[] }) {
  return (
    <ul className="tags" aria-label="Technologies">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

type Project = (typeof projects)[number];
type Filter = (typeof filters)[number]["id"];

function Projects() {
  const [filter, setFilter] = useState<Filter>("all");
  const [selected, setSelected] = useState<Project | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const dialogTrigger = useRef<HTMLButtonElement>(null);
  const visibleProjects = projects.filter(
    (project) => filter === "all" || project.categories.includes(filter),
  );

  useEffect(() => {
    if (selected && dialog.current && !dialog.current.open) dialog.current.showModal();
  }, [selected]);

  return (
    <section
      className="section wrap projects"
      id="projects"
      aria-labelledby="projects-title"
      tabIndex={-1}
    >
      <span className="anchor-alias" id="work" />
      <div className="project-heading">
        <div className="section-heading">
          <p className="eyebrow">
            <Code2 className="icon" /> Selected work
          </p>
          <h2 id="projects-title">
            Featured Projects<span>.</span>
          </h2>
        </div>
        <div className="filters" role="group" aria-label="Filter projects">
          {filters.map(({ id, label }) => (
            <button
              key={id}
              type="button"
              aria-pressed={filter === id}
              onClick={() => setFilter(id)}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
      <p className="sr-only" role="status">
        {visibleProjects.length} {visibleProjects.length === 1 ? "project" : "projects"} shown.
      </p>
      <div className="project-grid">
        {visibleProjects.map((project) => {
          const { title, label, icon: Icon, accent, description, stack, highlight, link } = project;
          return (
            <article className={`project-card glass ${accent ?? ""}`} key={title} data-reveal>
              <div className="card-top">
                <div className="icon-tile">
                  <Icon className="icon" />
                </div>
                <span className="card-category">{label}</span>
              </div>
              <h3>{title}</h3>
              <p>{description}</p>
              <Tags items={stack} />
              <div className="card-footer">
                <span>{highlight}</span>
                <div className="project-links">
                  {link && (
                    <a href={link.href} aria-label={`${link.label} for ${title}`}>
                      {link.label}
                    </a>
                  )}
                  <Button
                    type="button"
                    variant="project"
                    size="project"
                    aria-haspopup="dialog"
                    aria-label={`Details for ${title}`}
                    onClick={(event) => {
                      dialogTrigger.current = event.currentTarget;
                      setSelected(project);
                    }}
                  >
                    Details
                  </Button>
                </div>
              </div>
            </article>
          );
        })}
      </div>
      <details className="more-projects glass">
        <summary>More projects</summary>
        <ul>
          {additionalProjects.map(({ title, description, href, label }) => (
            <li key={title}>
              <strong>{title}</strong>
              <p>{description}</p>
              <a href={href} aria-label={`${label} for ${title}`}>
                {label}
              </a>
            </li>
          ))}
        </ul>
      </details>
      <dialog
        className="project-dialog"
        ref={dialog}
        aria-labelledby="project-dialog-title"
        onClose={() => {
          setSelected(null);
          dialogTrigger.current?.focus({ preventScroll: true });
        }}
        onClick={(event) => {
          if (event.target !== event.currentTarget) return;
          const { left, top, right, bottom } = event.currentTarget.getBoundingClientRect();
          const { clientX, clientY } = event;
          if (clientX < left || clientX > right || clientY < top || clientY > bottom)
            event.currentTarget.close();
        }}
      >
        {selected && (
          <>
            <div className="dialog-top">
              <p className="eyebrow">{selected.label}</p>
              <form method="dialog">
                <button type="submit" className="dialog-close" aria-label="Close project details">
                  <X className="icon" />
                </button>
              </form>
            </div>
            <h2 id="project-dialog-title">{selected.title}</h2>
            <p>{selected.details}</p>
            <Tags items={selected.stack} />
            {selected.link && (
              <a className="button secondary" href={selected.link.href}>
                {selected.link.label} <ExternalLink className="icon" />
              </a>
            )}
          </>
        )}
      </dialog>
    </section>
  );
}

function Skills() {
  return (
    <section className="section wrap" id="skills" aria-labelledby="skills-title" tabIndex={-1}>
      <div className="section-heading" data-reveal>
        <p className="eyebrow">
          <Server className="icon" /> Engineering toolkit
        </p>
        <h2 id="skills-title">
          Technical Stack<span>.</span>
        </h2>
      </div>
      <div className="skills-grid">
        {skills.map(({ title, icon: Icon, items }) => (
          <article className="skill-card glass" key={title} data-reveal>
            <div className="icon-tile">
              <Icon className="icon" />
            </div>
            <h3>{title}</h3>
            <Tags items={items} />
          </article>
        ))}
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section
      className="section wrap experience"
      id="experience"
      aria-labelledby="experience-title"
      tabIndex={-1}
    >
      <div className="section-heading" data-reveal>
        <p className="eyebrow">
          <Terminal className="icon" /> Career log
        </p>
        <h2 id="experience-title">
          Experience<span>.</span>
        </h2>
      </div>
      <ol className="timeline">
        <li className="glass" data-reveal>
          <span className="timeline-type">Education</span>
          <h3>BINUS University</h3>
          <p>B.Sc. Computer Science · Enrichment Program 3+1</p>
        </li>
        <li className="glass" data-reveal>
          <span className="timeline-type">Research</span>
          <h3>IEEE Co-Author</h3>
          <p>Hybrid CNN-LSTM phishing detection manuscript.</p>
        </li>
        <li className="glass" data-reveal>
          <span className="timeline-type">Milestones</span>
          <h3>Certifications &amp; Milestones</h3>
          <ul>
            <li>
              <a href="https://www.hackerrank.com/certificates/68a72216831b">
                HackerRank Go (Basic)
              </a>
            </li>
            <li>
              <a href="https://shorturl.at/OHfkM">HP LIFE AI for Business Professionals</a>
            </li>
            <li>
              <a href="https://tinyurl.com/2efys3ax">NASA Space Apps Challenge</a>
            </li>
          </ul>
          <details className="career-details">
            <summary>Additional credentials and volunteering</summary>
            <ul>
              <li>
                <a href="https://shorturl.at/9cG0G">HackerRank Python</a>
              </li>
              <li>
                <a href="https://shorturl.at/O9Z6j">Oracle Databases for Developers: Foundations</a>
              </li>
              <li>
                <a href="https://shorturl.at/L9EED">HP AI for Beginners</a>
              </li>
              <li>
                <a href="https://student-activity.binus.ac.id/himti/">HIMTI BINUS</a> · Peer
                teaching and academic support
              </li>
              <li>
                <a href="https://tinyurl.com/mrkx2ab5">KMBD Dhammavaddhana</a> · Teaching and
                community events
              </li>
            </ul>
          </details>
        </li>
      </ol>
    </section>
  );
}

function Contact() {
  const [toast, setToast] = useState("");
  const timer = useRef<number>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  async function copyEmail() {
    window.clearTimeout(timer.current);
    try {
      await navigator.clipboard.writeText(email);
      setToast("Email address copied.");
    } catch {
      setToast("Clipboard unavailable. You can select the email address in the contact card.");
    }
    timer.current = window.setTimeout(() => setToast(""), 3200);
  }

  return (
    <section className="section wrap" id="contact" aria-labelledby="contact-title" tabIndex={-1}>
      <div className="contact-card glass" data-reveal>
        <div>
          <p className="eyebrow">
            <Mail className="icon" /> Contact
          </p>
          <h2 id="contact-title">
            Initiate Connection<span>.</span>
          </h2>
          <p>
            <a className="email-address" href={`mailto:${email}`}>
              {email}
            </a>
          </p>
        </div>
        <div className="contact-links">
          <button className="button primary" type="button" onClick={copyEmail}>
            <Copy className="icon" /> Copy email
          </button>
          <a className="button secondary" href={github}>
            GitHub <ExternalLink className="icon" />
          </a>
          <a className="button secondary" href={linkedin}>
            LinkedIn <ExternalLink className="icon" />
          </a>
        </div>
      </div>
      <div className="toast" role="status" aria-atomic="true">
        {toast}
      </div>
    </section>
  );
}

function Portfolio() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const animated = Array.from(document.querySelectorAll("[data-reveal]"));
    const observer = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        target.classList.remove("reveal-pending");
        observer.unobserve(target);
      }
    });
    for (const item of animated) {
      if (item.getBoundingClientRect().top >= window.innerHeight) {
        item.classList.add("reveal-pending");
        observer.observe(item);
      }
    }
    return () => {
      observer.disconnect();
      for (const item of animated) item.classList.remove("reveal-pending");
    };
  }, []);

  return (
    <div className="portfolio">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Navigation />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Projects />
        <Skills />
        <Experience />
        <Contact />
      </main>
      <footer className="site-footer">
        <div className="wrap footer-inner">
          <span>Albert Nicholas Chandra</span>
          <span>
            <MapPin className="icon" /> Jakarta, Indonesia
          </span>
          <a href="#home">Back to top</a>
        </div>
      </footer>
    </div>
  );
}
