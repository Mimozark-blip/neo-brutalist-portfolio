"use client";

import { MotionConfig, motion } from "motion/react";

const easeOut = [0.22, 1, 0.36, 1];

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: easeOut },
  },
};

const staggerChildren = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.13, delayChildren: 0.08 },
  },
};

const projects = [
  {
    number: "01",
    name: "EYBook Creator",
    type: "AI-POWERED EBOOK PLATFORM",
    description:
      "A web application concept for creating, organizing, and exporting eBooks with the help of AI.",
    stack: ["React", "Node.js", "MongoDB", "Gemini API"],
    className: "project-visual--ebook",
    status: "IN DEVELOPMENT",
  },
  {
    number: "02",
    name: "HILpmerce",
    type: "MULTI-CHANNEL COMMERCE",
    description:
      "A seller-focused control center concept for managing products, inventory, and orders across channels.",
    stack: ["React", "Express", "MongoDB", "Tailwind"],
    className: "project-visual--commerce",
    status: "IN DEVELOPMENT",
  },
  {
    number: "03",
    name: "Portfolio Playground",
    type: "CREATIVE DEVELOPMENT",
    description:
      "A space for exploring expressive interfaces, useful interactions, and distinctive visual systems.",
    stack: ["Next.js", "JavaScript", "CSS"],
    className: "project-visual--playground",
    status: "ONGOING EXPLORATION",
  },
];

const skills = [
  "JavaScript",
  "React",
  "Next.js",
  "Node.js",
  "Express",
  "MongoDB",
  "REST APIs",
  "Tailwind CSS",
  "Git",
  "Postman",
  "HTML & CSS",
  "Responsive UI",
];

function ArrowUpRight({ className = "" }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      viewBox="0 0 20 20"
      fill="none"
    >
      <path
        d="M4.5 15.5 15 5M6 5h9v9"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="square"
      />
    </svg>
  );
}

function Starburst({ className = "" }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      viewBox="0 0 120 120"
      fill="currentColor"
    >
      <path d="M60 0 69 39 101 10 81 48 120 60 81 69 110 101 72 81 60 120 51 81 19 110 39 72 0 60 39 51 10 19 48 39Z" />
    </svg>
  );
}

function SectionHeading({ eyebrow, title, note, dark = false }) {
  return (
    <motion.div
      className={`section-heading${dark ? " section-heading--dark" : ""}`}
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.25 }}
    >
      <div>
        <p className="eyebrow"><span className="eyebrow-dot" />{eyebrow}</p>
        <h2>{title}</h2>
      </div>
      {note ? <p className="section-note">{note}</p> : null}
    </motion.div>
  );
}

function ProjectVisual({ className, number }) {
  return (
    <div className={`project-visual ${className}`} aria-hidden="true">
      {className === "project-visual--ebook" ? (
        <>
          <div className="ebook-orbit" />
          <div className="ebook-window">
            <div className="window-bar"><i /><i /><i /></div>
            <div className="ebook-window-content">
              <span className="mini-label">YOUR NEXT CHAPTER</span>
              <strong>Ideas into<br />BOOKS.</strong>
              <div className="mini-lines"><i /><i /><i /></div>
            </div>
          </div>
          <div className="visual-sticker">AI ✳</div>
          <div className="visual-index">{number} / 03</div>
        </>
      ) : className === "project-visual--commerce" ? (
        <>
          <div className="commerce-card commerce-card--back"><span>ORDERS</span><b>1,284</b><i>↗ 12.8%</i></div>
          <div className="commerce-card commerce-card--front"><span>REVENUE OVERVIEW</span><div className="chart-bars"><i /><i /><i /><i /><i /><i /><i /></div><b>₱125,480</b></div>
          <div className="commerce-sticker">SELL<br />SMARTER.</div>
          <div className="visual-index">{number} / 03</div>
        </>
      ) : (
        <>
          <div className="playground-grid" />
          <div className="playground-type">MAKE<br /><span>IT</span><br />MATTER.</div>
          <div className="playground-shape playground-shape--circle" />
          <div className="playground-shape playground-shape--block" />
          <div className="visual-index">{number} / 03</div>
        </>
      )}
    </div>
  );
}

export default function HomePage() {
  return (
    <MotionConfig reducedMotion="user">
      <main>
      <motion.div
        className="announcement-bar"
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: easeOut }}
      >
        <span className="announcement-pulse" />
        OPEN TO WORK & COLLABORATION
        <span className="announcement-year">2026 EDITION</span>
      </motion.div>

      <motion.header
        className="site-header"
        initial={{ opacity: 0, y: -18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: 0.08, ease: easeOut }}
      >
        <a className="brand-mark" href="#top" aria-label="Fahil Namia home">
          <span>FN</span><b>FAHIL NAMIA.</b>
        </a>
        <nav className="main-nav" aria-label="Main navigation">
          <a href="#about">ABOUT</a>
          <a href="#skills">SKILLS</a>
          <a href="#work">WORK</a>
          <a href="#experience">EXPERIENCE</a>
        </nav>
        <a className="button button--small button--ink" href="#contact">
          LET&apos;S TALK <ArrowUpRight />
        </a>
      </motion.header>

      <section className="hero dot-pattern" id="top">
        <div className="hero-inner page-wrap">
          <motion.div className="hero-copy" variants={staggerChildren} initial="hidden" animate="visible">
            <motion.p className="hero-kicker" variants={fadeUp}><span className="kicker-line" /> DEVELOPER / PROBLEM SOLVER / CREATOR</motion.p>
            <motion.h1 variants={fadeUp}>
              MAKING<br />
              THE WEB<br />
              <span className="hero-highlight">WORK.</span>
            </motion.h1>
            <motion.div className="hero-bottom-row" variants={fadeUp}>
              <p className="hero-description">
                Hey, I&apos;m Fahil — a developer who enjoys turning ideas into
                useful, thoughtful, and engaging digital experiences.
              </p>
              <a className="button button--dark" href="#work">
                EXPLORE MY WORK <ArrowUpRight />
              </a>
            </motion.div>
          </motion.div>

          <motion.div
            className="hero-art-motion-shell"
            initial={{ opacity: 0, x: 42, rotate: 3 }}
            animate={{ opacity: 1, x: 0, rotate: 0 }}
            transition={{ duration: 0.8, delay: 0.28, ease: easeOut }}
          >
            <div className="hero-art" aria-label="Abstract geometric artwork">
              <div className="hero-art-topline"><span>INDEPENDENT THINKING.</span><span>BUILT WITH PURPOSE.</span></div>
              <div className="hero-art-frame">
                <div className="hero-art-circle" />
                <div className="hero-art-square" />
                <div className="hero-art-star"><Starburst /></div>
                <div className="hero-art-cross hero-art-cross--one">+</div>
                <div className="hero-art-cross hero-art-cross--two">+</div>
                <div className="hero-art-caption">DESIGN<br />MEETS<br />FUNCTION.</div>
                <div className="hero-art-sticker">GOOD<br />IDEAS<br />AHEAD ↗</div>
                <div className="hero-art-index">FIG. 001 — ALWAYS BUILDING</div>
              </div>
              <div className="hero-art-bottomline"><span>RIZAL, PHILIPPINES</span><span>SCROLL TO EXPLORE ↓</span></div>
            </div>
          </motion.div>
        </div>
        <div className="hero-side-label">DIGITAL CRAFT / 001</div>
      </section>

      <motion.section
        className="intro-strip"
        aria-label="Introduction"
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.5, ease: easeOut }}
      >
        <div className="intro-track">
          <span>IDEAS INTO INTERFACES</span><Starburst /><span>THOUGHTFUL BY DESIGN</span><Starburst /><span>BUILT TO BE USEFUL</span><Starburst /><span>IDEAS INTO INTERFACES</span>
        </div>
      </motion.section>

      <section className="about-section section-pad" id="about">
        <div className="page-wrap">
          <SectionHeading
            eyebrow="A LITTLE ABOUT ME / 01"
            title={<>NOT JUST CODE.<br /><span className="text-outline">A LITTLE CURIOSITY.</span></>}
            note="I like understanding how things work, why they matter, and how to make them better."
          />
          <motion.div className="about-grid" variants={staggerChildren} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }}>
            <motion.div className="about-statement-card hard-card" variants={fadeUp}>
              <div className="card-topline"><span>THE SHORT VERSION</span><span>✳ 001</span></div>
              <p className="about-statement">I turn <span>problems</span> into practical digital experiences.</p>
              <div className="about-card-bottom"><span>COMPUTER ENGINEERING</span><span>✳</span><span>WEB DEVELOPMENT</span></div>
            </motion.div>
            <motion.div className="about-copy" variants={fadeUp}>
              <p className="about-lead">I&apos;m Fahil Namia, a Computer Engineering graduate with a strong interest in web development.</p>
              <p>I enjoy building applications from the ground up — shaping the interface, connecting the pieces behind it, and making sure the result feels clear and easy to use.</p>
              <p>My current focus is on JavaScript, React, and the MERN stack. I&apos;m always learning, experimenting, and looking for opportunities to build something meaningful.</p>
              <a className="text-link" href="#contact">MORE ABOUT MY JOURNEY <ArrowUpRight /></a>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <section className="skills-section section-pad" id="skills">
        <div className="page-wrap">
          <SectionHeading
            eyebrow="MY TOOLKIT / 02"
            title={<>TOOLS I USE.<br /><span className="sage-highlight">THINGS I BUILD.</span></>}
            note="A growing toolkit for designing, developing, and shipping web experiences."
            dark
          />
          <motion.div className="skills-layout" variants={staggerChildren} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }}>
            <motion.div className="skills-intro" variants={fadeUp}>
              <div className="skills-symbol"><Starburst /></div>
              <p>CURIOUS BY DEFAULT.<br />ALWAYS IN PROGRESS.</p>
              <span>LEARN / BUILD / REPEAT ↻</span>
            </motion.div>
            <motion.div className="skill-tags" variants={staggerChildren}>
              {skills.map((skill, index) => (
                <motion.span
                  className={`skill-tag${index % 4 === 0 ? " skill-tag--accent" : ""}`}
                  key={skill}
                  variants={fadeUp}
                  whileHover={{ x: 3, y: 3, transition: { duration: 0.16 } }}
                >
                  <b>{String(index + 1).padStart(2, "0")}</b>{skill}
                </motion.span>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      <section className="work-section section-pad" id="work">
        <div className="page-wrap">
          <SectionHeading
            eyebrow="SELECTED PROJECTS / 03"
            title={<>LESS TALK.<br /><span className="text-outline">MORE MAKING.</span></>}
            note="A selection of projects and product ideas I’ve been working on."
          />
          <motion.div className="projects-list" variants={staggerChildren} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.12 }}>
            {projects.map((project) => (
              <motion.article
                className="project-card"
                key={project.number}
                variants={fadeUp}
                whileHover={{ x: 4, y: 4, boxShadow: "0px 0px 0px #000000" }}
                transition={{ type: "spring", stiffness: 360, damping: 28 }}
              >
                <ProjectVisual className={project.className} number={project.number} />
                <div className="project-info">
                  <div className="project-meta"><span>{project.type}</span><span>{project.status}</span></div>
                  <h3>{project.name}</h3>
                  <p>{project.description}</p>
                  <div className="project-stack">
                    {project.stack.map((item) => <span key={item}>{item}</span>)}
                  </div>
                  <div className="project-bottom"><span>PROJECT {project.number}</span><span className="project-arrow" aria-hidden="true"><ArrowUpRight /></span></div>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="experience-section section-pad" id="experience">
        <div className="page-wrap">
          <SectionHeading
            eyebrow="THE JOURNEY SO FAR / 04"
            title={<>LEARNING BY<br /><span className="sage-highlight">DOING.</span></>}
            note="Every role, project, and experiment adds another useful perspective."
            dark
          />
          <motion.div className="timeline" variants={staggerChildren} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.15 }}>
            <motion.div className="timeline-item" variants={fadeUp}>
              <div className="timeline-date">PROFESSIONAL EXPERIENCE<br />2025 — 2026</div>
              <div className="timeline-marker"><span /></div>
              <div className="timeline-content">
                <span className="timeline-type">PRODUCTION / DATA OPERATIONS</span>
                <h3>Data Annotator</h3>
                <p className="timeline-company">Flipside Digital Content Company, Inc.</p>
                <p>Worked in a production environment with a focus on accurate data annotation, consistency, and following structured project guidelines.</p>
              </div>
            </motion.div>
            <motion.div className="timeline-item" variants={fadeUp}>
              <div className="timeline-date">EDUCATION<br />COMPLETED</div>
              <div className="timeline-marker"><span /></div>
              <div className="timeline-content">
                <span className="timeline-type">ACADEMIC BACKGROUND</span>
                <h3>Computer Engineering</h3>
                <p className="timeline-company">Bachelor of Science</p>
                <p>Built a foundation in computing, technical problem-solving, and the systems behind the technology we use every day.</p>
              </div>
            </motion.div>
            <motion.div className="timeline-item timeline-item--current" variants={fadeUp}>
              <div className="timeline-date">CURRENT FOCUS<br />2026 — ONWARD</div>
              <div className="timeline-marker"><span /></div>
              <div className="timeline-content">
                <span className="timeline-type">CONTINUOUS LEARNING</span>
                <h3>Building for the Web</h3>
                <p className="timeline-company">Frontend & Full-Stack Development</p>
                <p>Developing practical applications, improving my craft, and deepening my experience with modern JavaScript technologies.</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <section className="contact-section dot-pattern" id="contact">
        <div className="page-wrap contact-inner">
          <div className="contact-topline"><span>HAVE A GOOD ONE IN MIND?</span><span>LET&apos;S MAKE IT REAL ↘</span></div>
          <motion.div className="contact-main" variants={staggerChildren} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.25 }}>
            <motion.div variants={fadeUp}>
              <p className="eyebrow"><span className="eyebrow-dot" /> YOUR NEXT MOVE STARTS HERE</p>
              <h2>LET&apos;S BUILD<br /><span>SOMETHING</span><br />USEFUL.</h2>
            </motion.div>
            <motion.div className="contact-aside" variants={fadeUp}>
              <p>Have an idea, an opportunity, or just want to talk about building for the web? My inbox is open.</p>
              {/* Replace the placeholder email below with your real email address. */}
              <a className="button button--dark contact-button" href="mailto:replace-with-your-email@example.com">
                SAY HELLO <ArrowUpRight />
              </a>
              <span className="contact-note">GOOD CONVERSATIONS START SOMEWHERE.</span>
            </motion.div>
          </motion.div>
          <motion.div
            className="contact-stamp"
            initial={{ opacity: 0, scale: 0.7, rotate: -18 }}
            whileInView={{ opacity: 1, scale: 1, rotate: 12 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 220, damping: 14, delay: 0.2 }}
          ><Starburst /><span>LET&apos;S<br />GO!</span></motion.div>
        </div>
      </section>

      <motion.footer
        className="site-footer"
        initial={{ opacity: 0, y: 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.55, ease: easeOut }}
      >
        <div className="page-wrap footer-inner">
          <a className="brand-mark brand-mark--footer" href="#top"><span>FN</span><b>FAHIL NAMIA.</b></a>
          <p>DESIGNED WITH INTENTION. BUILT WITH CURIOSITY.</p>
          <a className="back-to-top" href="#top">BACK TO TOP ↑</a>
          <small>© 2026 FAHIL NAMIA. ALL RIGHTS RESERVED.</small>
        </div>
      </motion.footer>
      </main>
    </MotionConfig>
  );
}
