
"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";

import {
  motion,
  useInView,
  useScroll,
  useSpring,
} from "framer-motion";

/* =========================================
   SKILLS DATA
========================================= */

const skills = [
  {
    category: "Programming",
    items: ["Python", "Java Basics", "JavaScript", "TypeScript", "SQL"],
  },
  {
    category: "Development",
    items: ["Next.js", "React", "FastAPI", "HTML", "CSS", "REST APIs"],
  },
  {
    category: "AI & Machine Learning",
    items: [
      "Machine Learning",
      "Scikit-learn",
      "PyTorch",
      "Numpy",
      "AI Integration",
      "RAG",
      "LLM",
    ],
  },
  {
    category: "Database & Tools",
    items: [
      "SQL",
      "PostgreSQL",
      "Git",
      "GitHub",
      "VS Code",
      "CodeCarbon",
      "Google Colab",
    ],
  },
];

/* =========================================
   PROJECTS DATA
========================================= */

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
      "PostgreSQL",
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

/* =========================================
   SOCIAL LINKS
========================================= */

const socialLinks = {
  LinkedIn: "https://www.linkedin.com/in/rohit-singh-1a2b3c4d5e/",
  github: "https://github.com/rohitsinghrs",
  leetcode: "https://leetcode.com/u/Rohit_leetcoder1/",
};

/* =========================================
   EDUCATION DATA
========================================= */

const education = [
  {
    number: "01",
    title: "Bachelor of Technology",
    course: "Computer Science and Engineering",
    institution: "Ajay Kumar Garg Engineering College",
    location: "Ghaziabad, Uttar Pradesh, India",
    type: "Undergraduate Degree",
    duration: "2024 - 2027",
    description:
      "Building expertise in computer science, software development, problem-solving and emerging technologies.",
  },
  {
    number: "02",
    title: "Diploma in Computer Science and Engineering",
    course: "Technical Education",
    institution: "Maharana Pratap Polytechnic College",
    location: "Gorakhpur, Uttar Pradesh, India",
    type: "Technical Education",
    duration: "2020 - 2023",
    description:
      "Developed technical knowledge and practical foundations for further studies in engineering.",
  },
  {
    number: "03",
    title: "Senior Secondary (12th)",
    course: "Class XII",
    institution: "Govt. GSVS Inter College",
    location: "Maharajganj, Uttar Pradesh, India",
    type: "Senior Secondary Education",
    duration: "2018 - 2020",
    description:
      "Strengthened analytical thinking and academic fundamentals.",
  },
  {
    number: "04",
    title: "Secondary Education (10th)",
    course: "Class X",
    institution: "Masish Sevashram High School",
    location: "Nichlaul, Uttar Pradesh, India",
    type: "Secondary Education",
    duration: "2016 - 2018",
    description:
      "Established the foundation for my academic and technical journey.",
  },
];

/* =========================================
   ANIMATION COMPONENT 01
   WORD BY WORD TEXT REVEAL
========================================= */

function AnimatedText({
  text,
  className = "",
  delay = 0,
}: {
  text: string;
  className?: string;
  delay?: number;
}) {
  const words = text.split(" ");

  return (
    <motion.span
      className={`animated-text ${className}`}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.4 }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: 0.075,
            delayChildren: delay,
          },
        },
      }}
    >
      {words.map((word, index) => (
        <motion.span
          key={`${word}-${index}`}
          className="animated-word"
          variants={{
            hidden: {
              opacity: 0,
              y: 35,
              rotateX: -35,
              filter: "blur(8px)",
            },
            visible: {
              opacity: 1,
              y: 0,
              rotateX: 0,
              filter: "blur(0px)",
              transition: {
                duration: 0.8,
                ease: [0.22, 1, 0.36, 1],
              },
            },
          }}
        >
          {word}
        </motion.span>
      ))}
    </motion.span>
  );
}

/* =========================================
   ANIMATION COMPONENT 02
   SCROLL REVEAL
========================================= */

function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{
        opacity: 0,
        y: 45,
        filter: "blur(8px)",
      }}
      whileInView={{
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
      }}
      viewport={{
        once: true,
        amount: 0.15,
      }}
      transition={{
        duration: 0.9,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </motion.div>
  );
}

/* =========================================
   ANIMATION COMPONENT 03
   NUMBER COUNTER
========================================= */

function Counter({
  value,
  suffix = "",
  label,
}: {
  value: number;
  suffix?: string;
  label: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  const visible = useInView(ref, {
    once: true,
    amount: 0.5,
  });

  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!visible) return;

    let frame = 0;
    let start: number | null = null;

    const duration = 1800;

    const animate = (timestamp: number) => {
      if (start === null) start = timestamp;

      const progress = Math.min(
        (timestamp - start) / duration,
        1
      );

      const eased = 1 - Math.pow(1 - progress, 4);

      setCount(Math.round(value * eased));

      if (progress < 1) {
        frame = requestAnimationFrame(animate);
      }
    };

    frame = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(frame);
  }, [visible, value]);

  return (
    <div className="animated-counter" ref={ref}>
      <div className="counter-number">
        {count.toLocaleString("en-IN")}
        <span>{suffix}</span>
      </div>

      <p>{label}</p>
    </div>
  );
}

/* =========================================
   ANIMATION COMPONENT 04
   MAGNETIC BUTTON
========================================= */

function MagneticButton({
  children,
  href,
}: {
  children: ReactNode;
  href: string;
}) {
  const [position, setPosition] = useState({ x: 0, y: 0 });

  return (
    <motion.a
      href={href}
      className="magnetic-button"
      style={{
        x: position.x,
        y: position.y,
      }}
      onMouseMove={(event) => {
        const rect = event.currentTarget.getBoundingClientRect();

        setPosition({
          x: (event.clientX - rect.left - rect.width / 2) * 0.12,
          y: (event.clientY - rect.top - rect.height / 2) * 0.12,
        });
      }}
      onMouseLeave={() => setPosition({ x: 0, y: 0 })}
      whileTap={{ scale: 0.96 }}
    >
      {children}
    </motion.a>
  );
}

/* =========================================
   MAIN HOME COMPONENT
========================================= */

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  /* Scroll progress animation */

  const { scrollYProgress } = useScroll();

  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <main className="portfolio">

      {/* SCROLL PROGRESS BAR */}

      <motion.div
        className="scroll-progress"
        style={{ scaleX }}
      />

      {/* =====================================
          NAVIGATION
      ===================================== */}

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

      {/* =====================================
          HERO SECTION
      ===================================== */}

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

        {/* CINEMATIC PORTRAIT */}

        <motion.div
          className="portrait-wrapper"
          initial={{
            opacity: 0,
            scale: 0.92,
            filter: "blur(15px)",
          }}
          animate={{
            opacity: 1,
            scale: 1,
            filter: "blur(0px)",
          }}
          transition={{
            duration: 1.8,
            ease: [0.16, 1, 0.3, 1],
          }}
        >

          <motion.div
            className="portrait-light"
            animate={{
              opacity: [0.25, 0.7, 0.4],
              scale: [0.9, 1.1, 0.9],
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />

          <motion.div
            className="portrait-glitch"
            animate={{
              opacity: [0, 0.7, 0, 0.25, 0],
              x: [0, -5, 4, 0],
            }}
            transition={{
              duration: 1.4,
              ease: "easeOut",
            }}
          />

          <Image
            src="/images/rohit-portrait-editorial.png"
            alt="Portrait of Rohit Singh"
            fill
            priority
            sizes="(max-width: 600px) 90vw, 500px"
            className="portrait-image"
          />

        </motion.div>

        {/* HERO CONTENT */}

        <div className="hero-content">

          <motion.p
            className="hero-kicker"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.8 }}
          >
            A HUMAN PERSPECTIVE ON TECHNOLOGY
          </motion.p>

          <h1 className="hero-title">
            <AnimatedText text="Rohit" />
            {" "}
            <em>
              <AnimatedText text="Singh" delay={0.25} />
            </em>
          </h1>

          <motion.p
            className="hero-description"
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.9 }}
          >
            I build intelligent products, explore emerging
            technologies, and turn ideas into practical solutions.
          </motion.p>

          <motion.div
            className="hero-actions"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.8 }}
          >

            <a
              href="#projects"
              className="hero-button hero-button-primary"
            >
              Explore my work
              <span>↓</span>
            </a>

            <a
              href="#contact"
              className="hero-button hero-button-secondary"
            >
              Start a conversation
              <span>↗</span>
            </a>

          </motion.div>

          <motion.a
            href="#about"
            className="scroll-indicator"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5 }}
          >
            <span className="scroll-line" />
            SCROLL TO EXPLORE
          </motion.a>

        </div>

        <div className="hero-bottomline">
          <span>CURIOUS BY NATURE.</span>
          <span>BUILT THROUGH EXPERIMENTATION.</span>
        </div>

      </section>

      {/* =====================================
          ABOUT SECTION
      ===================================== */}

      <section className="section about-section" id="about">

        <div className="section-heading">
          <span className="section-index">01 — ABOUT ME</span>
          <span className="heading-line" />
        </div>

        <div className="about-layout">

          <div className="about-main">

            <h2 className="section-title">
              <AnimatedText text="Technology with purpose." />
              <br />
              <em>
                <AnimatedText text="Ideas with impact." delay={0.2} />
              </em>
            </h2>

            <Reveal delay={0.15}>
              <p className="body-copy">
                I am a Computer Science Engineering student
                interested in software development, artificial
                intelligence and data-driven technologies.
              </p>
            </Reveal>

            <Reveal delay={0.25}>
              <p className="body-copy">
                I enjoy exploring complex problems, experimenting
                with emerging technologies and building practical
                applications that solve real-world challenges.
              </p>
            </Reveal>

            <Reveal delay={0.35}>
              <p className="body-copy">
                My approach combines curiosity, continuous learning
                and a focus on creating useful digital experiences.
              </p>
            </Reveal>

          </div>

          <Reveal delay={0.2}>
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
          </Reveal>

        </div>

      </section>

      {/* =====================================
          ANIMATED STATISTICS
      ===================================== */}

      <section className="stats-section">

        <div className="stats-grid">

          <Reveal>
            <Counter
              value={3}
              suffix="+"
              label="FEATURED PROJECTS"
            />
          </Reveal>

          <Reveal delay={0.15}>
            <Counter
              value={4}
              suffix=""
              label="TECHNOLOGY DOMAINS"
            />
          </Reveal>

          <Reveal delay={0.3}>
            <Counter
              value={1}
              suffix=""
              label="RESEARCH DIRECTION"
            />
          </Reveal>

        </div>

      </section>

      {/* =====================================
          EXPERTISE / SKILLS
      ===================================== */}

      <section className="section skills-section" id="skills">

        <div className="section-heading">
          <span className="section-index">02 — EXPERTISE</span>
          <span className="heading-line" />
        </div>

        <h2 className="section-title">
          <AnimatedText text="Tools for turning" />
          <br />
          <em>
            <AnimatedText text="ideas into reality." delay={0.2} />
          </em>
        </h2>

        <Reveal delay={0.15}>
          <p className="section-intro">
            Technologies and tools I use while exploring,
            developing and experimenting with digital solutions.
          </p>
        </Reveal>

        <div className="skills-grid">

          {skills.map((skill, index) => (
            <motion.article
              className="skill-card"
              key={skill.category}
              initial={{ opacity: 0, y: 45 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.8,
                delay: index * 0.12,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{
                y: -7,
                transition: { duration: 0.3 },
              }}
            >

              <span className="skill-number">
                0{index + 1}
              </span>

              <h3>{skill.category}</h3>

              <div className="skill-list">
                {skill.items.map((item) => (
                  <motion.span
                    key={item}
                    whileHover={{ scale: 1.06 }}
                  >
                    {item}
                  </motion.span>
                ))}
              </div>

            </motion.article>
          ))}

        </div>

      </section>

      {/* =====================================
          PROJECTS
      ===================================== */}

      <section className="section projects-section" id="projects">

        <div className="section-heading">
          <span className="section-index">03 — SELECTED WORK</span>
          <span className="heading-line" />
        </div>

        <h2 className="section-title">
          <AnimatedText text="Ideas becoming" />
          <br />
          <em>
            <AnimatedText text="real projects." delay={0.2} />
          </em>
        </h2>

        <Reveal delay={0.15}>
          <p className="section-intro">
            A selection of my development and research work.
          </p>
        </Reveal>

        <div className="projects-grid">

          {projects.map((project, index) => (
            <motion.article
              className="project-card"
              key={project.number}
              initial={{
                opacity: 0,
                y: 65,
                rotateX: 5,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
                rotateX: 0,
              }}
              viewport={{
                once: true,
                amount: 0.2,
              }}
              transition={{
                duration: 0.85,
                delay: index * 0.12,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{
                y: -9,
                transition: { duration: 0.3 },
              }}
            >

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

              <div className="project-link">

                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Explore repository <span>↗</span>
                </a>

                {project.live && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Live demo <span>↗</span>
                  </a>
                )}

              </div>

            </motion.article>
          ))}

        </div>

      </section>

      {/* =====================================
          RESEARCH
      ===================================== */}

      <section className="section research-section" id="research">

        <div className="section-heading">
          <span className="section-index">04 — RESEARCH</span>
          <span className="heading-line" />
        </div>

        <div className="research-layout">

          <Reveal>
            <div>
              <p className="research-tag">
                CURRENT RESEARCH DIRECTION
              </p>

              <h2 className="section-title">
                <AnimatedText text="Exploring" />
                <br />
                <em>
                  <AnimatedText text="Green AI." delay={0.2} />
                </em>
              </h2>
            </div>
          </Reveal>

          <Reveal delay={0.2}>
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
          </Reveal>

        </div>

      </section>

      {/* =====================================
          EDUCATION
      ===================================== */}

      <section className="section education-section" id="education">

        <div className="section-heading">
          <span className="section-index">05 — EDUCATION</span>
          <span className="heading-line" />
        </div>

        <h2 className="section-title">
          <AnimatedText text="The learning" />
          <br />
          <em>
            <AnimatedText text="journey." delay={0.2} />
          </em>
        </h2>

        <div className="education-grid">

          {education.map((item, index) => (
            <motion.div
              className="education-card"
              key={item.number}
              initial={{
                opacity: 0,
                y: 50,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{
                once: true,
                amount: 0.2,
              }}
              transition={{
                duration: 0.8,
                delay: index * 0.12,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{
                y: -6,
                transition: { duration: 0.3 },
              }}
            >

              <span className="education-label">
                ACADEMIC JOURNEY / {item.number}
              </span>

              <h2>{item.title}</h2>

              <h3>{item.course}</h3>

              <p className="education-institute">
                {item.institution}
              </p>

              <p>{item.location}</p>

              <div className="education-meta">
                <span>{item.type}</span>
                <span>{item.duration}</span>
              </div>

              <span className="education-note">
                {item.description}
              </span>

            </motion.div>
          ))}

        </div>

      </section>

      {/* =====================================
          CONTACT
      ===================================== */}

      <section className="contact-section" id="contact">

        <div className="contact-inner">

          <span className="section-index">
            06 — LET'S CONNECT
          </span>

          <Reveal delay={0.1}>
            <h2>
              <AnimatedText text="Have an idea?" />
              <br />
              <em>
                <AnimatedText
                  text="Let's make it happen."
                  delay={0.2}
                />
              </em>
            </h2>
          </Reveal>

          <Reveal delay={0.25}>
            <p>
              Interested in software engineering, AI, research
              or exciting opportunities? Let's connect.
            </p>
          </Reveal>

          <Reveal delay={0.35}>
            <MagneticButton href={socialLinks.github}>
              Connect on GitHub <span>↗</span>
            </MagneticButton>
          </Reveal>

          <div className="social-links">

            <a
              href={socialLinks.LinkedIn}
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn ↗
            </a>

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

      {/* =====================================
          FOOTER
      ===================================== */}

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
