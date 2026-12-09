
"use client";

import Image from "next/image";
import { useState } from "react";

const skills = [
  {
    category: "Programming",
    items: ["Python","Java Basics", "JavaScript", "TypeScript", "SQL"],
  },
  {
    category: "Development",
    items: ["Next.js", "React", "FastAPI", "HTML", "CSS", "REST APIs"],
  },
  {
    category: "AI & Machine Learning",
    items: ["Machine Learning", "Scikit-learn", "PyTorch", "Numpy", "AI Integration", "RAG", "LLM"],
  },
  {
    category: "Database & Tools",
    items: ["SQL", "PostgreSQL", "Git", "GitHub", "VS Code", "CodeCarbon", "Google Colab"],
  },
];

const projects = [
  {
    number: "01",
    title: "V-Fit AI",
    category: "AI · Fashion Technology · Full Stack",
    description:
      "An AI-powered fashion and shopping assistant concept designed to help users discover clothing and accessories through personalized recommendations and intelligent interactions.",
    technologies: ["Next.js", "FastAPI", "PostgreSQL", "AI"],
    status: "In Development",
    github: "https://github.com/rohitsinghrs/V-Fit-AI",
  },

{
  number: "02",
  title: "AI WasteWise",
  category: "AI · Machine Learning · Sustainability · Full Stack",
  description:
    "An AI-powered waste classification and smart waste management platform that identifies waste materials from images and provides responsible disposal recommendations to promote sustainable consumption.",
  technologies: [
    "Python",
    "TensorFlow",
    "MobileNetV2",
    "Streamlit",
    "FastAPI",
    "PostgreSQL"
  ],
  status: "In Development",
  github: "https://github.com/rohitsinghrs/AI-WasteWise",
  live: "https://ai-wastewise-mjrh2un5zmbkth2ldsl3ha.streamlit.app/",
},

  {
    number: "03",
    title: "Green AI Benchmark",
    category: "Research · Machine Learning · Sustainability",
    description:
      "An empirical research project investigating the relationship between machine learning architectures, computational efficiency and energy consumption across CPU and GPU environments.",
    technologies: ["Python", "Scikit-learn", "CodeCarbon", "GPU"],
    status: "Research Project",
    github: "https://github.com/rohitsinghrs/Green-AI-Carbon-Benchmark",
  },
];

const socialLinks = {
  LinkedIn: "https://www.linkedin.com/in/rohit-singh-1a2b3c4d5e/",
  github: "https://github.com/rohitsinghrs",
  leetcode: "https://leetcode.com/u/Rohit_leetcoder1/",
};

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <main className="portfolio">

      {/* NAVIGATION */}

      <header className="navbar">
        <div className="nav-container">

          <a href="#home" className="brand" onClick={closeMenu}>
            Rohit Singh<span>.</span>
          </a>

          <button
            className="menu-toggle"
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? "CLOSE −" : "MENU +"}
          </button>

          <nav className={`nav-links ${menuOpen ? "nav-open" : ""}`}>
            <a href="#projects" onClick={closeMenu}>Work</a>
            <a href="#about" onClick={closeMenu}>About</a>
            <a href="#skills" onClick={closeMenu}>Expertise</a>
            <a href="#research" onClick={closeMenu}>Research</a>

            <a
              href="#contact"
              className="nav-contact"
              onClick={closeMenu}
            >
              Let's talk <span>↗</span>
            </a>
          </nav>

        </div>
      </header>

      {/* HERO SECTION */}

      <section className="hero" id="home">

        <div className="hero-grain" />

        <div className="hero-topline">
          <span>
            <i className="availability-dot" />
            ENGINEER · DEVELOPER · BUILDER
          </span>

          <span>BASED IN INDIA · THINKING BEYOND</span>
        </div>

        <div className="hero-side-info">
          <span className="side-number">01 / PRESENCE</span>
          <span className="side-plus">+</span>
          <span>SOFTWARE ENGINEERING</span>
          <span>ARTIFICIAL INTELLIGENCE</span>
          <span>DATA & RESEARCH</span>
        </div>

        {/* YOUR PORTRAIT */}

        <div className="portrait-wrapper">
          <div className="portrait-light" />

          <Image
            src="/images/rohit-portrait-editorial.png"
            alt="Portrait of Rohit Singh"
            fill
            priority
            sizes="(max-width: 600px) 90vw, 500px"
            className="portrait-image"
          />
        </div>

        {/* HERO CONTENT */}

        <div className="hero-content">

          <p className="hero-kicker">
            A HUMAN PERSPECTIVE ON TECHNOLOGY
          </p>

          <h1 className="hero-title">
            Rohit <em>Singh</em>
          </h1>

          <p className="hero-description">
            I build intelligent products, explore emerging
            technologies, and turn ideas into practical solutions.
          </p>

          <div className="hero-actions">

            <a href="#projects" className="hero-button hero-button-primary">
              Explore my work
              <span>↓</span>
            </a>

            <a href="#contact" className="hero-button hero-button-secondary">
              Start a conversation
              <span>↗</span>
            </a>

          </div>

          <a href="#about" className="scroll-indicator">
            <span className="scroll-line" />
            SCROLL TO EXPLORE
          </a>

        </div>

        <div className="hero-bottomline">
          <span>CURIOUS BY NATURE.</span>
          <span>BUILT THROUGH EXPERIMENTATION.</span>
        </div>

      </section>

      {/* ABOUT SECTION */}

      <section className="section about-section" id="about">

        <div className="section-heading">
          <span className="section-index">01 — ABOUT ME</span>
          <span className="heading-line" />
        </div>

        <div className="about-layout">

          <div className="about-main">

            <h2 className="section-title">
              Technology with purpose.
              <br />
              <em>Ideas with impact.</em>
            </h2>

            <p className="body-copy">
              I am a Computer Science Engineering student
              interested in software development, artificial
              intelligence and data-driven technologies.
            </p>

            <p className="body-copy">
              I enjoy exploring complex problems, experimenting
              with emerging technologies and building practical
              applications that solve real-world challenges.
            </p>

            <p className="body-copy">
              My approach combines curiosity, continuous learning
              and a focus on creating useful digital experiences.
            </p>

          </div>

          <aside className="about-details">

            <div className="detail-item">
              <span>NAME</span>
              <strong>Rohit Singh</strong>
            </div>

            <div className="detail-item">
              <span>EDUCATION</span>
              <strong>B.Tech — Computer Science and Engineering</strong>
            </div>

            <div className="detail-item">
              <span>INSTITUTION</span>
              <strong>Ajay Kumar Garg Engineering College</strong>
            </div>

            <div className="detail-item">
              <span>LOCATION</span>
              <strong>Uttar Pradesh, India</strong>
            </div>

            <div className="detail-item">
              <span>AREAS OF INTEREST</span>
              <strong>Software · AI · Data</strong>
            </div>

          </aside>

        </div>

      </section>

      {/* EXPERTISE / SKILLS */}

      <section className="section skills-section" id="skills">

        <div className="section-heading">
          <span className="section-index">02 — EXPERTISE</span>
          <span className="heading-line" />
        </div>

        <h2 className="section-title">
          Tools for turning
          <br />
          <em>ideas into reality.</em>
        </h2>

        <p className="section-intro">
          Technologies and tools I use while exploring,
          developing and experimenting with digital solutions.
        </p>

        <div className="skills-grid">

          {skills.map((skill, index) => (
            <article className="skill-card" key={skill.category}>

              <span className="skill-number">
                0{index + 1}
              </span>

              <h3>{skill.category}</h3>

              <div className="skill-list">
                {skill.items.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>

            </article>
          ))}

        </div>

      </section>

      {/* PROJECTS */}

      <section className="section projects-section" id="projects">

        <div className="section-heading">
          <span className="section-index">03 — SELECTED WORK</span>
          <span className="heading-line" />
        </div>

        <h2 className="section-title">
          Ideas becoming
          <br />
          <em>real projects.</em>
        </h2>

        <p className="section-intro">
          A selection of my development and research work.
        </p>

        <div className="projects-grid">

          {projects.map((project) => (
            <article className="project-card" key={project.number}>

              <div className="project-top">
                <span>PROJECT / {project.number}</span>
                <span className="project-status">
                  {project.status}
                </span>
              </div>

              <p className="project-category">
                {project.category}
              </p>

              <h3>{project.title}</h3>

              <p className="project-description">
                {project.description}
              </p>

              <div className="project-technologies">
                {project.technologies.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>

              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="project-link"
              >
                Explore repository <span>↗</span>
              </a>

            </article>
          ))}

        </div>

      </section>

      {/* RESEARCH */}

      <section className="section research-section" id="research">

        <div className="section-heading">
          <span className="section-index">04 — RESEARCH</span>
          <span className="heading-line" />
        </div>

        <div className="research-layout">

          <div>
            <p className="research-tag">CURRENT RESEARCH DIRECTION</p>

            <h2 className="section-title">
              Exploring
              <br />
              <em>Green AI.</em>
            </h2>
          </div>

          <div className="research-content">

            <p className="body-copy">
              Investigating how machine learning architecture
              and computational efficiency relate to energy
              consumption and carbon emissions.
            </p>

            <p className="body-copy">
              The work explores empirical benchmarking across
              CPU and GPU environments, with a focus on
              responsible and energy-aware computing.
            </p>

            <a
              href="https://github.com/rohitsinghrs/Green-AI-Carbon-Benchmark"
              target="_blank"
              rel="noopener noreferrer"
              className="text-link"
            >
              Explore research repository <span>↗</span>
            </a>

          </div>

        </div>

      </section>

      

{/* EDUCATION */}

<section className="section education-section" id="education">

  <div className="section-heading">
    <span className="section-index">05 — EDUCATION</span>
    <span className="heading-line" />
  </div>

  <div className="education-grid">

    {/* B.TECH */}
    <div className="education-card">
      <span className="education-label">ACADEMIC JOURNEY / 01</span>
      <h2>Bachelor of Technology</h2>
      <h3>Computer Science and Engineering</h3>
      <p className="education-institute">
        Ajay Kumar Garg Engineering College
      </p>
      <p>Ghaziabad, Uttar Pradesh, India</p>

      <div className="education-meta">
        <span>Undergraduate Degree</span>
        <span>2024 - 2027</span>
      </div>

      <span className="education-note">
        Building expertise in computer science, software development,
        problem-solving and emerging technologies.
      </span>
    </div>

    {/* DIPLOMA */}
    <div className="education-card">
      <span className="education-label">ACADEMIC JOURNEY / 02</span>
      <h2>Diploma in Computer Science and Engineering</h2>
      <h3>Technical Education</h3>
      <p className="education-institute">
        Maharana Pratap Polytechnic College
      </p>
      <p>Gorakhpur, Uttar Pradesh, India</p>

      <div className="education-meta">
        <span>Technical Education</span>
        <span>2020 - 2023</span>
      </div>

      <span className="education-note">
        Developed technical knowledge and practical foundations
        for further studies in engineering.
      </span>
    </div>

    {/* 12TH */}
    <div className="education-card">
      <span className="education-label">ACADEMIC JOURNEY / 03</span>
      <h2>Senior Secondary (12th)</h2>
      <h3>Class XII</h3>
      <p className="education-institute">
        Govt. GSVS Inter College
      </p>
      <p>Maharajganj, Uttar Pradesh, India</p>

      <div className="education-meta">
        <span>Senior Secondary Education</span>
        <span>2018 - 2020</span>
      </div>

      <span className="education-note">
        Strengthened analytical thinking and academic fundamentals.
      </span>
    </div>

    {/* 10TH */}
    <div className="education-card">
      <span className="education-label">ACADEMIC JOURNEY / 04</span>
      <h2>Secondary Education (10th)</h2>
      <h3>Class X</h3>
      <p className="education-institute">
        Masish Sevashram High School
      </p>
      <p>Nichlaul, Uttar Pradesh, India</p>

      <div className="education-meta">
        <span>Secondary Education</span>
        <span>2016 - 2018</span>
      </div>

      <span className="education-note">
        Established the foundation for my academic and technical journey.
      </span>
    </div>

  </div>

</section>


      {/* CONTACT */}

      <section className="contact-section" id="contact">

        <div className="contact-inner">

          <span className="section-index">06 — LET'S CONNECT</span>

          <h2>
            Have an idea?
            <br />
            <em>Let's make it happen.</em>
          </h2>

          <p>
            Interested in software engineering, AI, research
            or exciting opportunities? Let's connect.
          </p>

          <a
            href={socialLinks.github}
            target="_blank"
            rel="noopener noreferrer"
            className="contact-button"
          >
            Connect on GitHub <span>↗</span>
          </a>

          <div className="social-links">

            <a
              href={socialLinks.github}
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub ↗
            </a>

            <a
              href={socialLinks.leetcode}
              target="_blank"
              rel="noopener noreferrer"
            >
              LeetCode ↗
            </a>

          </div>

        </div>

      </section>

      {/* FOOTER */}

      <footer className="footer">

        <a href="#home" className="footer-brand">
          Rohit Singh<span>.</span>
        </a>

        <span>© 2026 ROHIT SINGH</span>

        <a href="#home" className="back-to-top">
          BACK TO TOP ↑
        </a>

      </footer>

    </main>
  );
}
