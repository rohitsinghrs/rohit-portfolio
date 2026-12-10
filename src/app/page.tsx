
"use client";

import { useState, useRef, useEffect } from "react";
import type { ReactNode } from "react";
import Image from "next/image";

import {
  ArrowDown,
  ArrowDownRight,
  ArrowUp,
  ArrowUpRight,
  Code2,
  Database,
  BrainCircuit,
  Layers3,
  Menu,
  X,
  GraduationCap,
  FlaskConical,
  Mail,
  FileText,
  Download,
} from "lucide-react";

import {
  FaGithub,
  FaLinkedinIn,
  FaInstagram,
} from "react-icons/fa";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/* =========================================
   PROJECTS
========================================= */

const projects = [
  {
    number: "01",
    name: "V-Fit AI",
    type: "AI · Fashion Technology · Full Stack",
    description:
      "An AI-powered fashion and shopping assistant concept designed to help users discover clothing and accessories through personalized recommendations and intelligent interactions.",
    stack: ["Next.js", "FastAPI", "PostgreSQL", "AI"],
    status: "In development",
    github: "https://github.com/rohitsinghrs/V-Fit-AI",
    live: "",
    visual: "vfit",
  },
  {
    number: "02",
    name: "AI WasteWise",
    type: "Artificial Intelligence · Sustainability",
    description:
      "An AI-based waste classification project designed to identify waste categories and support smarter disposal decisions through machine learning.",
    stack: ["Python", "TensorFlow", "MobileNetV2", "Streamlit", "FastAPI"],
    status: "In development",
    github: "https://github.com/rohitsinghrs/AI-WasteWise",
    live: "https://ai-wastewise-mjrh2un5zmbkth2ldsl3ha.streamlit.app/",
    visual: "waste",
  },
  {
    number: "03",
    name: "Green AI Benchmark",
    type: "Research · Machine Learning · Green Computing",
    description:
      "A research project exploring how machine-learning architectures and computational efficiency relate to energy consumption and carbon emissions across hardware environments.",
    stack: ["Python", "Scikit-learn", "CodeCarbon", "PyTorch"],
    status: "Research project",
    github: "https://github.com/rohitsinghrs/Green-AI-Carbon-Benchmark",
    live: "",
    visual: "green",
  },
];

/* =========================================
   SKILLS
========================================= */

const skillGroups = [
  {
    number: "01",
    title: "Programming",
    icon: Code2,
    skills: ["Python", "JavaScript", "TypeScript", "Java Basics", "SQL"],
  },
  {
    number: "02",
    title: "Development",
    icon: Layers3,
    skills: ["Next.js", "React", "FastAPI", "HTML", "CSS", "REST APIs"],
  },
  {
    number: "03",
    title: "AI & Machine Learning",
    icon: BrainCircuit,
    skills: ["Machine Learning", "Scikit-learn", "PyTorch", "NumPy", "LLMs", "RAG"],
  },
  {
    number: "04",
    title: "Tools & Database",
    icon: Database,
    skills: ["PostgreSQL", "Git", "GitHub", "VS Code", "Google Colab", "CodeCarbon"],
  },
];

/* =========================================
   EDUCATION
========================================= */

const education = [
  {
    period: "2024 — 2027",
    degree: "B.Tech — Computer Science & Engineering",
    institute: "Ajay Kumar Garg Engineering College",
    location: "Ghaziabad, Uttar Pradesh",
  },
  {
    period: "2020 — 2023",
    degree: "Diploma — Computer Science & Engineering",
    institute: "Maharana Pratap Polytechnic College",
    location: "India",
  },
  {
    period: "2018 — 2020",
    degree: "Senior Secondary Education",
    institute: "Govt. GSVS Inter College",
    location: "India",
  },
];

const navItems = [
  ["About", "#about"],
  ["Skills", "#skills"],
  ["Work", "#work"],
  ["Research", "#research"],
  ["Journey", "#journey"],
];

/* =========================================
   SECTION LABEL
========================================= */

function SectionLabel({
  number,
  children,
}: {
  number: string;
  children: ReactNode;
}) {
  return (
    <div className="section-label">
      <span>{number}</span>
      <span>{children}</span>
    </div>
  );
}

/* =========================================
   PROJECT VISUALS
========================================= */

function ProjectVisual({ type }: { type: string }) {
  if (type === "vfit") {
    return (
      <div className="project-visual vfit-visual">
        <div className="visual-topline">
          <span>V-FIT / AI STUDIO</span>
          <span>PERSONAL STYLE SYSTEM</span>
        </div>

        <div className="vfit-layout">
          <div className="vfit-side">
            <div className="visual-logo">v.</div>
            <span>DISCOVER</span>
            <span>YOUR STYLE</span>
            <span>COLLECTIONS</span>
            <span>PROFILE</span>
          </div>

          <div className="vfit-main">
            <div className="vfit-heading">
              <small>YOUR PERSONAL STYLE SPACE</small>
              <h3>Style meets intelligence.</h3>
              <p>Discover pieces that feel like you.</p>
            </div>

            <div className="vfit-products">
              <div className="fashion-card fashion-one">
                <span>01 / EDIT</span>
                <div className="fashion-shape" />
                <small>THE EVERYDAY EDIT</small>
              </div>

              <div className="fashion-card fashion-two">
                <span>02 / STYLE</span>
                <div className="fashion-shape" />
                <small>MODERN ESSENTIALS</small>
              </div>
            </div>
          </div>
        </div>

        <div className="visual-bottomline">
          <span>PERSONALIZED DISCOVERY</span>
          <span>V-FIT AI — CONCEPT</span>
        </div>
      </div>
    );
  }

  if (type === "waste") {
    return (
      <div className="project-visual waste-visual">
        <div className="visual-topline">
          <span>WASTEWISE / INTELLIGENCE</span>
          <span>SMARTER DISPOSAL</span>
        </div>

        <div className="waste-content">
          <div className="waste-heading">
            <small>AI-POWERED WASTE CLASSIFICATION</small>
            <h3>
              Make every
              <br />
              waste count.
            </h3>
            <p>Identify. Classify. Dispose responsibly.</p>
          </div>

          <div className="waste-dashboard">
            <div className="waste-dash-head">
              <span>Classification result</span>
              <span className="live-dot">● LIVE</span>
            </div>

            <div className="waste-object">
              <div className="waste-object-shape">♻</div>
            </div>

            <div className="waste-result">
              <small>DETECTED CATEGORY</small>
              <strong>Waste Analysis</strong>
              <span>AI-assisted identification</span>
            </div>

            <div className="waste-progress">
              <i />
            </div>
          </div>
        </div>

        <div className="visual-bottomline">
          <span>AI FOR A CLEANER FUTURE</span>
          <span>WASTEWISE / PROJECT</span>
        </div>
      </div>
    );
  }

  return (
    <div className="project-visual green-visual">
      <div className="visual-topline">
        <span>GREEN AI / RESEARCH LAB</span>
        <span>COMPUTING RESPONSIBLY</span>
      </div>

      <div className="green-content">
        <div>
          <small>MEASURING THE COST OF INTELLIGENCE</small>
          <h3>
            Build smarter.
            <br />
            Measure better.
          </h3>
          <p>Exploring energy-aware machine learning.</p>
        </div>

        <div className="green-chart">
          <div className="chart-caption">COMPUTATIONAL PROFILE</div>

          <div className="chart-bars">
            {[42, 70, 52, 88, 62, 96, 74, 48, 82, 58].map(
              (height, i) => (
                <i key={i} style={{ height: `${height}%` }} />
              )
            )}
          </div>

          <div className="chart-axis">
            <span>MODEL A</span>
            <span>MODEL B</span>
            <span>MODEL C</span>
          </div>
        </div>
      </div>

      <div className="visual-bottomline">
        <span>ENERGY · EFFICIENCY · EMISSIONS</span>
        <span>GREEN AI / STUDY</span>
      </div>
    </div>
  );
}

/* =========================================
   PROJECT CARD
========================================= */

function ProjectCard({
  project,
}: {
  project: (typeof projects)[number];
}) {
  return (
    <article className="project-card" data-reveal>
      <div className="project-preview">
        <ProjectVisual type={project.visual} />

        <span className="project-status">
          <i /> {project.status}
        </span>
      </div>

      <div className="project-info">
        <div className="project-meta">
          <span>{project.number} / SELECTED PROJECT</span>
          <span>2026</span>
        </div>

        <h3>{project.name}</h3>

        <p className="project-type">{project.type}</p>

        <p className="project-description">{project.description}</p>

        <div className="project-stack">
          {project.stack.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>

        <div className="project-links">
          <a href={project.github} target="_blank" rel="noreferrer">
            GitHub <ArrowUpRight size={16} />
          </a>

          {project.live ? (
            <a href={project.live} target="_blank" rel="noreferrer">
              Live preview <ArrowUpRight size={16} />
            </a>
          ) : (
            <span className="preview-only">PREVIEW / DEVELOPMENT</span>
          )}
        </div>
      </div>
    </article>
  );
}

/* =========================================
   MAIN HOME COMPONENT
========================================= */

export default function Home() {
  const root = useRef<HTMLDivElement>(null);

  const [menuOpen, setMenuOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);

  /* =========================================
     CONTACT MODAL: ESCAPE + SCROLL LOCK
  ========================================= */

  useEffect(() => {
    if (!contactOpen) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setContactOpen(false);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleEscape);
    };
  }, [contactOpen]);

  /* =========================================
     GSAP ANIMATIONS
  ========================================= */

  useGSAP(
    () => {
      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      if (reduceMotion) return;

      const intro = gsap.timeline({
        defaults: { ease: "power3.out" },
      });

      intro
        .from(".hero-eyebrow", {
          y: 20,
          opacity: 0,
          duration: 0.7,
        })
        .from(
          ".hero-title-line",
          {
            yPercent: 110,
            opacity: 0,
            duration: 1,
            stagger: 0.13,
          },
          "-=0.35"
        )
        .from(
          ".hero-description, .hero-actions, .hero-image-wrap",
          {
            y: 28,
            opacity: 0,
            duration: 0.8,
            stagger: 0.15,
          },
          "-=0.5"
        );

      gsap.utils
        .toArray<HTMLElement>("[data-reveal]")
        .forEach((element) => {
          gsap.fromTo(
            element,
            { y: 42, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.85,
              ease: "power3.out",
              scrollTrigger: {
                trigger: element,
                start: "top 88%",
                once: true,
              },
            }
          );
        });

      gsap.to(".orbit-system", {
        rotate: 360,
        duration: 55,
        ease: "none",
        repeat: -1,
      });

      gsap.to(".hero-orbit", {
        rotate: -360,
        duration: 70,
        ease: "none",
        repeat: -1,
      });
    },
    { scope: root }
  );

  return (
    <main ref={root}>
      <div className="site-grid" aria-hidden="true" />

      {/* =====================================
          NAVIGATION
      ===================================== */}

      <header className="navbar">
        <a href="#home" className="brand" aria-label="Rohit Singh home">
          <span className="brand-symbol">R.</span>
          <span>Rohit Singh</span>
        </a>

        <nav className={menuOpen ? "nav-links nav-open" : "nav-links"}>
          {navItems.map(([label, href]) => (
            <a
              key={label}
              href={href}
              onClick={() => setMenuOpen(false)}
            >
              {label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          className="nav-contact"
          onClick={() => setContactOpen(true)}
        >
          Let&apos;s talk <ArrowUpRight size={16} />
        </button>

        <button
          type="button"
          className="mobile-menu"
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </header>

      {/* =====================================
          HERO
      ===================================== */}

      <section className="hero section-shell" id="home">
        <div className="hero-copy">
          <div className="hero-eyebrow">
            <span className="availability-dot" />
            COMPUTER SCIENCE STUDENT · DEVELOPER · AI ENTHUSIAST
          </div>

          <h1
            className="hero-title"
            aria-label="Building ideas into intelligent digital experiences."
          >
            <span className="hero-title-line">Building</span>
            <span className="hero-title-line">Ideas Into</span>
            <span className="hero-title-line hero-title-accent">
              Intelligent
            </span>
            <span className="hero-title-line">Experiences.</span>
          </h1>

          <p className="hero-description">
            I&apos;m Rohit — a Computer Science student who enjoys building
            digital products, exploring AI, and turning complex ideas into
            useful experiences.
          </p>

          <div className="hero-actions">
            <a href="#work" className="button-primary">
              Explore my work <ArrowUpRight size={17} />
            </a>

            <a href="#about" className="button-text">
              More about me <ArrowDownRight size={17} />
            </a>
          </div>

          <div className="hero-bottom-note">
            <span>BASED IN INDIA</span>
            <span>OPEN TO LEARNING &amp; OPPORTUNITIES</span>
          </div>
        </div>

        <div className="hero-image-wrap">
          <div className="hero-orbit" aria-hidden="true" />

          <div className="hero-image-frame">
            <Image
              src="/images/Monochrome Bearded Profile Cutout.png"
              alt="Portrait of Rohit Singh"
              fill
              priority
              sizes="(max-width: 800px) 90vw, 48vw"
              className="hero-image"
            />

            <div className="image-index">ROHIT / 001</div>
          </div>

          <div className="hero-image-caption">
            <span>CURIOUS BY NATURE.</span>
            <span>BUILT THROUGH CODE.</span>
          </div>

          <div className="hero-side-label">
            DESIGN · CODE · RESEARCH
          </div>
        </div>

        <a href="#about" className="scroll-cue">
          <span>SCROLL TO EXPLORE</span>
          <ArrowDown size={15} />
        </a>
      </section>

      {/* =====================================
          MARQUEE
      ===================================== */}

      <div className="marquee" aria-label="Areas of interest">
        <div className="marquee-track">
          {Array.from({ length: 2 }).map((_, index) => (
            <div className="marquee-group" key={index}>
              <span>FULL-STACK DEVELOPMENT</span>
              <i />
              <span>ARTIFICIAL INTELLIGENCE</span>
              <i />
              <span>MACHINE LEARNING</span>
              <i />
              <span>GREEN COMPUTING</span>
              <i />
            </div>
          ))}
        </div>
      </div>

      {/* =====================================
          ABOUT
      ===================================== */}

      <section className="section-shell about-section" id="about">
        <SectionLabel number="01">ABOUT ME</SectionLabel>

        <div className="about-layout">
          <div className="about-copy" data-reveal>
            <h2 className="section-heading">
              I design, build, and explore the <em>possibilities</em> of
              technology.
            </h2>

            <p className="body-large">
              I&apos;m a final-year Computer Science Engineering student
              interested in full-stack development, artificial intelligence,
              and practical problem-solving.
            </p>

            <p className="body-muted">
              My focus is on creating useful applications, understanding how
              systems work behind the scenes, and experimenting with
              technology that can solve real-world problems.
            </p>

            <a href="#work" className="inline-link">
              Discover what I&apos;m building <ArrowUpRight size={17} />
            </a>
          </div>

          <div className="orbit-panel" data-reveal>
            <div className="orbit-caption">MY DIGITAL TOOLKIT</div>

            <div className="orbit-system">
              <div className="orbit-ring ring-one" />
              <div className="orbit-ring ring-two" />
              <div className="orbit-ring ring-three" />

              <div className="orbit-center">
                <span>R.</span>
                <small>BUILD / LEARN</small>
              </div>

              <div className="orbit-node node-react">REACT</div>
              <div className="orbit-node node-next">NEXT.JS</div>
              <div className="orbit-node node-python">PYTHON</div>
              <div className="orbit-node node-ai">AI / ML</div>
              <div className="orbit-node node-db">POSTGRESQL</div>
              <div className="orbit-node node-fast">FASTAPI</div>
            </div>

            <div className="orbit-footer">
              <span><i /> CURRENTLY BUILDING</span>
              <span>2026</span>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================
          SKILLS
      ===================================== */}

      <section className="section-shell skills-section" id="skills">
        <SectionLabel number="02">CAPABILITIES</SectionLabel>

        <div className="section-intro" data-reveal>
          <h2 className="section-heading">
            Tools I use to turn <em>ideas into reality.</em>
          </h2>

          <p className="body-muted">
            A growing toolkit across software development, data, and AI.
          </p>
        </div>

        <div className="skills-grid">
          {skillGroups.map((group) => {
            const Icon = group.icon;

            return (
              <article
                className="skill-card"
                key={group.number}
                data-reveal
              >
                <div className="skill-card-top">
                  <span>{group.number} / 04</span>
                  <Icon size={22} strokeWidth={1.5} />
                </div>

                <h3>{group.title}</h3>

                <div className="skill-tags">
                  {group.skills.map((skill) => (
                    <span key={skill}>{skill}</span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* =====================================
          PROJECTS
      ===================================== */}

      <section className="section-shell work-section" id="work">
        <SectionLabel number="03">SELECTED WORK</SectionLabel>

        <div className="work-heading" data-reveal>
          <div>
            <h2 className="section-heading">
              Projects built with <em>purpose.</em>
            </h2>

            <p className="body-muted">
              A selection of experiments, applications, and research work.
            </p>
          </div>

          <a
            href="https://github.com/rohitsinghrs"
            target="_blank"
            rel="noreferrer"
            className="github-link"
          >
            All repositories <ArrowUpRight size={17} />
          </a>
        </div>

        <div className="projects-list">
          {projects.map((project) => (
            <ProjectCard
              project={project}
              key={project.number}
            />
          ))}
        </div>
      </section>

      {/* =====================================
          RESEARCH
      ===================================== */}

      <section className="section-shell research-section" id="research">
        <SectionLabel number="04">RESEARCH &amp; EXPERIMENTS</SectionLabel>

        <div className="research-layout">
          <div className="research-copy" data-reveal>
            <div className="research-icon">
              <FlaskConical size={22} />
            </div>

            <h2 className="section-heading">
              Exploring the impact of <em>AI on our environment.</em>
            </h2>

            <p className="body-large">
              My Green AI research explores the relationship between machine
              learning architecture, computational efficiency, and energy
              consumption.
            </p>

            <p className="body-muted">
              The work focuses on careful measurement and comparison across
              hardware environments, with the aim of understanding how we can
              evaluate machine learning systems more responsibly.
            </p>

            <a
              href="https://github.com/rohitsinghrs/Green-AI-Carbon-Benchmark"
              target="_blank"
              rel="noreferrer"
              className="inline-link"
            >
              Explore research repository <ArrowUpRight size={17} />
            </a>
          </div>

          <div className="research-visual" data-reveal>
            <div className="research-visual-top">
              <span>GREEN AI / RESEARCH NOTE</span>
              <span>01 — 03</span>
            </div>

            <div className="research-visual-center">
              <div className="research-circle circle-a" />
              <div className="research-circle circle-b" />
              <div className="research-circle circle-c" />

              <div className="research-core">
                <BrainCircuit size={34} />
              </div>

              <span className="research-point point-a">ARCHITECTURE</span>
              <span className="research-point point-b">EFFICIENCY</span>
              <span className="research-point point-c">ENERGY</span>
            </div>

            <div className="research-visual-bottom">
              <span>MEASURE · COMPARE · UNDERSTAND</span>
              <span>GREEN COMPUTING</span>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================
          PROCESS
      ===================================== */}

      <section className="section-shell process-section" id="process">
        <SectionLabel number="05">HOW I BUILD</SectionLabel>

        <div className="process-heading" data-reveal>
          <h2 className="section-heading">
            From the first idea to a <em>working experience.</em>
          </h2>

          <p className="body-muted">
            A simple, iterative approach to solving problems.
          </p>
        </div>

        <div className="process-grid">
          {[
            ["01", "Understand", "Define the problem and identify what matters."],
            ["02", "Structure", "Break the idea into practical building blocks."],
            ["03", "Build", "Develop, test, and connect the pieces."],
            ["04", "Refine", "Improve usability, performance, and reliability."],
          ].map(([number, title, description]) => (
            <article className="process-card" key={number} data-reveal>
              <span>{number}</span>
              <h3>{title}</h3>
              <p>{description}</p>
              <ArrowDownRight size={19} />
            </article>
          ))}
        </div>
      </section>

      {/* =====================================
          EDUCATION
      ===================================== */}

      <section className="section-shell journey-section" id="journey">
        <SectionLabel number="06">EDUCATION &amp; JOURNEY</SectionLabel>

        <div className="journey-layout">
          <div className="journey-heading" data-reveal>
            <div className="journey-icon">
              <GraduationCap size={24} />
            </div>

            <h2 className="section-heading">
              Learning today.
              <br />
              <em>Building for tomorrow.</em>
            </h2>

            <p className="body-muted">
              My academic journey in computer science and engineering.
            </p>
          </div>

          <div className="education-list">
            {education.map((item, index) => (
              <article
                className="education-item"
                key={item.period}
                data-reveal
              >
                <span className="education-number">0{index + 1}</span>

                <div>
                  <span className="education-period">
                    {item.period}
                  </span>

                  <h3>{item.degree}</h3>
                  <p>{item.institute}</p>
                  <small>{item.location}</small>
                </div>

                <ArrowUpRight size={18} />
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================
          CONTACT SECTION
      ===================================== */}

      <section className="section-shell contact-section" id="contact">
        <div className="contact-card" data-reveal>
          <div className="contact-grid-bg" />

          <div className="contact-top">
            <span>LET&apos;S CONNECT</span>
            <span>ROHIT SINGH / 2026</span>
          </div>

          <div className="contact-main">
            <div>
              <p className="contact-kicker">HAVE AN IDEA?</p>

              <h2>
                Let&apos;s turn it into
                <br />
                something <em>meaningful.</em>
              </h2>
            </div>

            <button
              type="button"
              className="contact-cta"
              onClick={() => setContactOpen(true)}
            >
              <span>Let&apos;s work together</span>

              <span className="contact-arrow">
                <ArrowUpRight size={21} />
              </span>
            </button>
          </div>

          <div className="contact-bottom">
            <span>DEVELOPMENT · AI · RESEARCH</span>
            <span>AVAILABLE FOR OPPORTUNITIES</span>
          </div>
        </div>

        {/* SOCIAL LINKS */}

        <div className="contact-links">
          <a href="mailto:rs9544897@gmail.com" aria-label="Email">
            <Mail size={18} />
            Email
            <ArrowUpRight size={14} />
          </a>

          <a
            href="https://github.com/rohitsinghrs"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
          >
            <FaGithub size={18} />
            GitHub
            <ArrowUpRight size={14} />
          </a>

          <a
            href="https://www.linkedin.com/in/rohit-singh-1a2b3c4d5e/"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
          >
            <FaLinkedinIn size={18} />
            LinkedIn
            <ArrowUpRight size={14} />
          </a>

          <a
            href="https://www.instagram.com/_rohit.singh8/"
            target="_blank"
            rel="noreferrer"
            aria-label="Instagram"
          >
            <FaInstagram size={18} />
            Instagram
            <ArrowUpRight size={14} />
          </a>
        </div>
      </section>

      {/* =====================================
          FOOTER
      ===================================== */}

      <footer className="footer section-shell">
        <a href="#home" className="brand footer-brand">
          <span className="brand-symbol">R.</span>
          <span>Rohit Singh</span>
        </a>

        <p>Designed with curiosity. Built with code.</p>

        <a href="#home" className="back-top">
          BACK TO TOP <ArrowUp size={14} />
        </a>

        <span className="footer-copy">© 2026 ROHIT SINGH</span>
      </footer>

      {/* =====================================
          CONTACT MODAL
      ===================================== */}

      {contactOpen && (
        <div
          className="contact-modal-backdrop"
          onClick={() => setContactOpen(false)}
        >
          <div
            className="contact-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="contact-modal-title"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="contact-modal-grid" />

            <button
              type="button"
              className="contact-modal-close"
              onClick={() => setContactOpen(false)}
              aria-label="Close contact modal"
            >
              <X size={20} />
            </button>

            <div className="contact-modal-content">
              <div className="contact-modal-eyebrow">
                LET&apos;S CONNECT
              </div>

              <h2 id="contact-modal-title">
                What would you like
                <br />
                to do?
              </h2>

              <p className="contact-modal-description">
                Have a project, collaboration, or idea in mind?
                Choose a way to connect with me.
              </p>

              <div className="contact-modal-options">

                {/* EMAIL */}

                <a
                  href="https://mail.google.com/mail/?view=cm&fs=1&to=rs9544897%40gmail.com"
                  className="contact-modal-option"
                >
                  <span className="contact-modal-option-icon email-icon">
                    <Mail size={21} />
                  </span>

                  <span className="contact-modal-option-copy">
                    <strong>Send an email</strong>
                    <small>rs9544897@gmail.com</small>
                  </span>

                  <ArrowUpRight
                    size={19}
                    className="contact-modal-option-arrow"
                  />
                </a>

                {/* LINKEDIN */}

                <a
                  href="https://www.linkedin.com/in/rohit-singh-2b195a289/"
                  target="_blank"
                  rel="noreferrer"
                  className="contact-modal-option"
                >
                  <span className="contact-modal-option-icon linkedin-icon">
                    <FaLinkedinIn size={21} />
                  </span>

                  <span className="contact-modal-option-copy">
                    <strong>Connect on LinkedIn</strong>
                    <small>Professional profile</small>
                  </span>

                  <ArrowUpRight
                    size={19}
                    className="contact-modal-option-arrow"
                  />
                </a>

                {/* GITHUB */}

                <a
                  href="https://github.com/rohitsinghrs"
                  target="_blank"
                  rel="noreferrer"
                  className="contact-modal-option"
                >
                  <span className="contact-modal-option-icon github-icon">
                    <FaGithub size={21} />
                  </span>

                  <span className="contact-modal-option-copy">
                    <strong>View GitHub</strong>
                    <small>Projects &amp; source code</small>
                  </span>

                  <ArrowUpRight
                    size={19}
                    className="contact-modal-option-arrow"
                  />
                </a>

                {/* INSTAGRAM */}

                <a
                  href="https://www.instagram.com/_rohit.singh8/"
                  target="_blank"
                  rel="noreferrer"
                  className="contact-modal-option"
                >
                  <span className="contact-modal-option-icon instagram-icon">
                    <FaInstagram size={21} />
                  </span>

                  <span className="contact-modal-option-copy">
                    <strong>Instagram</strong>
                    <small>More from Rohit</small>
                  </span>

                  <ArrowUpRight
                    size={19}
                    className="contact-modal-option-arrow"
                  />
                </a>

                {/* RESUME */}

                <a
                  href="/Resume'.pdf"
                  target="_blank"
                  rel="noreferrer"
                  className="contact-modal-option resume-option"
                >
                  <span className="contact-modal-option-icon resume-icon">
                    <FileText size={21} />
                  </span>

                  <span className="contact-modal-option-copy">
                    <strong>View my Resume</strong>
                    <small>Professional experience &amp; education</small>
                  </span>

                  <ArrowUpRight
                    size={19}
                    className="contact-modal-option-arrow"
                  />
                </a>
              </div>

              {/* MODAL FOOTER */}

              <div className="contact-modal-footer">
                <span className="modal-availability">
                  <i />
                  AVAILABLE FOR PROJECTS
                </span>

                <a
                  href="/Resume'.pdf"
                  download="Rohit-Singh-Resume'.pdf"
                  className="modal-resume-download"
                >
                  <Download size={14} />
                  DOWNLOAD RESUME
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
