import { useEffect, useState } from "react";

const navItems = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" }
];

const focusCards = [
  {
    number: "01",
    title: "Frontend",
    description: "Responsive layouts, transitions, animation, and polished UI styling"
  },
  {
    number: "02",
    title: "Programming",
    description: "Python and C++ projects built around logic and practical learning"
  },
  {
    number: "03",
    title: "Systems",
    description: "Structured problem solving through management and game-based projects"
  }
];

const projects = [
  {
    title: "Python Based Chess Game",
    description:
      "A strategy-focused Python project that handles chess movement, game rules, turn management, and interactive gameplay.",
    image: "/assets/chess-banner.svg",
    alt: "Chess board and pieces representing a Python chess game",
    type: "Console Game",
    language: "Python",
    status: "Runs Locally",
    overview:
      "A Python-based chess project focused on game rules, movement control, and turn-based interaction.",
    stack: ["Python", "Game Logic", "Turn Handling"],
    features: [
      "Built the movement logic for different chess pieces and the turn-based play flow.",
      "Focused on rule handling, interactive gameplay, and logical condition checks."
    ],
    learning: [
      "Strengthened my understanding of structured programming and problem solving.",
      "Improved my ability to model real game behavior using Python."
    ]
  },
  {
    title: "Hangman Game {Guess The Word} in C++",
    description:
      "A guessing-word game that helped me practice loops, conditions, strings, and player interaction using C++.",
    image: "/assets/guess-word-banner.svg",
    alt: "Wooden letter blocks representing a guessing word game",
    type: "Console Game",
    language: "C++",
    status: "Runs Locally",
    overview:
      "A C++ terminal game where the player guesses a hidden word through repeated attempts and logic-based feedback.",
    stack: ["C++", "Strings", "Console App"],
    features: [
      "Created a word guessing flow using loops, conditionals, and string comparisons.",
      "Handled user attempts, repeated guesses, and result messaging in the terminal."
    ],
    learning: [
      "Improved my comfort with core C++ syntax and game-style program structure.",
      "Practiced breaking gameplay into simple reusable logic steps."
    ]
  },
  {
    title: "Car Selling Website",
    description:
      "A responsive website for showcasing vehicles, pricing, and product details through a modern browsing experience.",
    image: "/assets/car-banner.svg",
    alt: "Modern sports car representing a car selling website",
    type: "Web Project",
    language: "HTML, CSS, JavaScript",
    status: "Frontend Prototype",
    overview:
      "A modern car selling website concept designed to display vehicles, pricing, and product highlights in a user-friendly layout.",
    stack: ["HTML", "CSS", "JavaScript"],
    features: [
      "Designed a product-style layout for listing cars with pricing and highlights.",
      "Worked on UI presentation, responsive structure, and card-based browsing."
    ],
    learning: [
      "Practiced turning a business idea into a clean web interface.",
      "Improved my understanding of responsive layout and visual hierarchy."
    ]
  },
  {
    title: "Maze Runner Game",
    description:
      "A logic-heavy maze project built around path movement, obstacles, and navigation-based gameplay decisions.",
    image: "/assets/maze-banner.svg",
    alt: "Top view of a maze representing a maze runner game",
    type: "Logic Game",
    language: "Programming Logic",
    status: "Runs Locally",
    overview:
      "A maze-based project centered on movement rules, path navigation, and player progression through obstacles.",
    stack: ["Game Logic", "Navigation", "Obstacle Rules"],
    features: [
      "Built a maze-based game focused on movement, path restrictions, and goal finding.",
      "Used logic-driven rules to control progression through a maze environment."
    ],
    learning: [
      "Improved my thinking around player interactions and game decision flow.",
      "Learned how to design simple game mechanics around navigation."
    ]
  },
  {
    title: "Hospital Management System",
    description:
      "A structured software system for handling records, workflows, and organized hospital data management.",
    image: "/assets/hospital-banner.svg",
    alt: "Doctors using a digital screen representing a hospital management system",
    type: "Management System",
    language: "Software Design",
    status: "Runs Locally",
    overview:
      "A structured hospital management system concept focused on records, workflows, and organized data handling.",
    stack: ["System Design", "Records", "Workflow Logic"],
    features: [
      "Planned and organized hospital-related records and information flow.",
      "Focused on structured modules for management tasks and system behavior."
    ],
    learning: [
      "Learned how software can support real-world operations with clarity and structure.",
      "Strengthened my ability to think about software in terms of workflows and modules."
    ]
  }
];

const skills = [
  "HTML",
  "CSS",
  "JavaScript",
  "React",
  "Python",
  "C++",
  "Responsive Design",
  "Problem Solving",
  "UI Styling",
  "Software Fundamentals"
];

const skillBars = [
  { name: "HTML", value: 92 },
  { name: "CSS", value: 88 },
  { name: "JavaScript", value: 80 },
  { name: "React", value: 76 },
  { name: "Python", value: 85 },
  { name: "C++", value: 78 }
];

const counterTargets = [
  { value: 5, suffix: "+", label: "Projects Built", icon: "PRJ" },
  { value: 3, suffix: "", label: "Core Focus Areas", icon: "SKL" },
  { value: 100, suffix: "%", label: "Learning Commitment", icon: "GRW" }
];

const objectiveKeywords = [
  {
    word: "frontend development",
    tip: "Building responsive interfaces, polished layouts, and user-focused web experiences."
  },
  {
    word: "programming logic",
    tip: "Solving problems step by step through conditions, structures, and clear thinking."
  },
  {
    word: "software design",
    tip: "Organizing features, workflows, and systems into maintainable project structures."
  },
  {
    word: "real projects",
    tip: "Learning by building practical applications instead of only studying theory."
  },
  {
    word: "digital solutions",
    tip: "Creating useful software experiences that solve real user or business needs."
  }
];

function AnimatedCounter({ value, suffix, label, active }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!active) {
      return;
    }

    let start = 0;
    const duration = 1200;
    const stepTime = Math.max(16, Math.floor(duration / value));

    const timer = window.setInterval(() => {
      start += 1;
      setCount(start);

      if (start >= value) {
        window.clearInterval(timer);
      }
    }, stepTime);

    return () => window.clearInterval(timer);
  }, [active, value]);

  return (
    <div>
      <strong>
        {count}
        {suffix}
      </strong>
      <span>{label}</span>
    </div>
  );
}

function TypewriterText({ text, active }) {
  const [displayText, setDisplayText] = useState("");

  useEffect(() => {
    if (!active) {
      setDisplayText("");
      return;
    }

    let index = 0;
    const timer = window.setInterval(() => {
      index += 1;
      setDisplayText(text.slice(0, index));

      if (index >= text.length) {
        window.clearInterval(timer);
      }
    }, 24);

    return () => window.clearInterval(timer);
  }, [active, text]);

  return <>{displayText}</>;
}

function App() {
  const emailAddress = "sahilsoni8672@gmail.com";
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("about");
  const [theme, setTheme] = useState("dark");
  const [openProject, setOpenProject] = useState(null);
  const [statsActive, setStatsActive] = useState(false);
  const [objectiveActive, setObjectiveActive] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showTopButton, setShowTopButton] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });
  const [formStatus, setFormStatus] = useState({
    state: "idle",
    message: ""
  });

  useEffect(() => {
    const revealElements = document.querySelectorAll(".reveal");
    const sections = document.querySelectorAll("main section, header.hero");

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.15 }
    );

    revealElements.forEach((element) => revealObserver.observe(element));

    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        threshold: 0.45,
        rootMargin: "-10% 0px -35% 0px"
      }
    );

    sections.forEach((section) => sectionObserver.observe(section));

    return () => {
      revealObserver.disconnect();
      sectionObserver.disconnect();
    };
  }, []);

  useEffect(() => {
    document.body.dataset.theme = theme;
  }, [theme]);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0;
      setScrollProgress(progress);
      setShowTopButton(scrollTop > 500);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const statsSection = document.querySelector(".stats-panel");
    if (!statsSection) {
      return;
    }

    const statsObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setStatsActive(true);
          }
        });
      },
      { threshold: 0.45 }
    );

    statsObserver.observe(statsSection);

    return () => statsObserver.disconnect();
  }, []);

  useEffect(() => {
    const objectiveSection = document.querySelector("#objective");
    if (!objectiveSection) {
      return;
    }

    const objectiveObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setObjectiveActive(true);
          }
        });
      },
      { threshold: 0.35 }
    );

    objectiveObserver.observe(objectiveSection);

    return () => objectiveObserver.disconnect();
  }, []);

  useEffect(() => {
    const cursorDot = document.querySelector(".cursor-dot");
    const cursorRing = document.querySelector(".cursor-ring");

    if (!cursorDot || !cursorRing || window.matchMedia("(max-width: 560px)").matches) {
      return;
    }

    const linkTargets = document.querySelectorAll("a, button, .project-link, .skill-pill");
    const fieldTargets = document.querySelectorAll("input, textarea");
    const magneticTargets = document.querySelectorAll(".magnetic");
    let targetX = 0;
    let targetY = 0;
    let ringX = 0;
    let ringY = 0;
    let rafId = 0;

    const animateRing = () => {
      ringX += (targetX - ringX) * 0.18;
      ringY += (targetY - ringY) * 0.18;
      cursorRing.style.left = `${ringX}px`;
      cursorRing.style.top = `${ringY}px`;
      rafId = window.requestAnimationFrame(animateRing);
    };

    const moveCursor = (event) => {
      const { clientX, clientY } = event;
      cursorDot.style.left = `${clientX}px`;
      cursorDot.style.top = `${clientY}px`;
      targetX = clientX;
      targetY = clientY;
    };

    const createRipple = (event) => {
      const ripple = document.createElement("span");
      ripple.className = "click-ripple";
      ripple.style.left = `${event.clientX}px`;
      ripple.style.top = `${event.clientY}px`;
      document.body.appendChild(ripple);

      window.setTimeout(() => ripple.remove(), 650);
    };

    const activateLinkHover = () => {
      cursorRing.classList.add("cursor-hover", "cursor-link");
      cursorRing.classList.remove("cursor-field");
    };

    const activateFieldHover = () => {
      cursorRing.classList.add("cursor-hover", "cursor-field");
      cursorRing.classList.remove("cursor-link");
    };

    const deactivateHover = () => {
      cursorRing.classList.remove("cursor-hover", "cursor-link", "cursor-field");
    };

    linkTargets.forEach((target) => {
      target.addEventListener("mouseenter", activateLinkHover);
      target.addEventListener("mouseleave", deactivateHover);
    });

    fieldTargets.forEach((target) => {
      target.addEventListener("mouseenter", activateFieldHover);
      target.addEventListener("mouseleave", deactivateHover);
    });

    magneticTargets.forEach((target) => {
      const handleMagneticMove = (event) => {
        const rect = target.getBoundingClientRect();
        const offsetX = (event.clientX - rect.left - rect.width / 2) * 0.14;
        const offsetY = (event.clientY - rect.top - rect.height / 2) * 0.14;
        target.style.transform = `translate(${offsetX}px, ${offsetY}px)`;
      };

      const resetMagnetic = () => {
        target.style.transform = "";
      };

      target._magMove = handleMagneticMove;
      target._magLeave = resetMagnetic;
      target.addEventListener("mousemove", handleMagneticMove);
      target.addEventListener("mouseleave", resetMagnetic);
    });

    window.addEventListener("pointermove", moveCursor);
    window.addEventListener("pointerdown", createRipple);
    rafId = window.requestAnimationFrame(animateRing);

    return () => {
      window.cancelAnimationFrame(rafId);

      linkTargets.forEach((target) => {
        target.removeEventListener("mouseenter", activateLinkHover);
        target.removeEventListener("mouseleave", deactivateHover);
      });

      fieldTargets.forEach((target) => {
        target.removeEventListener("mouseenter", activateFieldHover);
        target.removeEventListener("mouseleave", deactivateHover);
      });

      magneticTargets.forEach((target) => {
        target.removeEventListener("mousemove", target._magMove);
        target.removeEventListener("mouseleave", target._magLeave);
        target.style.transform = "";
        delete target._magMove;
        delete target._magLeave;
      });

      window.removeEventListener("pointermove", moveCursor);
      window.removeEventListener("pointerdown", createRipple);
    };
  }, [theme]);

  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({
      ...current,
      [name]: value
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setFormStatus({
      state: "loading",
      message: "Saving your message..."
    });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to save your message.");
      }

      setFormStatus({
        state: "success",
        message: "Message saved successfully in MongoDB."
      });

      setFormData({
        name: "",
        email: "",
        message: ""
      });
    } catch (error) {
      setFormStatus({
        state: "error",
        message: error.message || "Something went wrong while saving your message."
      });
    }
  };

  const closeFormPopup = () => {
    setFormStatus({
      state: "idle",
      message: ""
    });
  };

  const handleSpotlightMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--spot-x", `${event.clientX - rect.left}px`);
    event.currentTarget.style.setProperty("--spot-y", `${event.clientY - rect.top}px`);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <div className="scroll-progress" style={{ width: `${scrollProgress}%` }} aria-hidden="true"></div>
      <div className="cursor-dot" aria-hidden="true"></div>
      <div className="cursor-ring" aria-hidden="true"></div>

      <div className="page-shell">
        <header className="hero" id="home">
        <nav className="navbar">
          <a className="brand" href="#home" aria-label="Sahil portfolio home">
            <span className="brand-mark">S</span>
            <span className="brand-text">
              <strong>Sahil Soni</strong>
              <small>Fresher Developer</small>
            </span>
          </a>

          <button
            className="menu-toggle"
            type="button"
            aria-label="Toggle navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>

          <div className="nav-actions">
            <button
              type="button"
              className="theme-toggle magnetic"
              onClick={() => setTheme((current) => (current === "dark" ? "light" : "dark"))}
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
            >
              {theme === "dark" ? "Light Mode" : "Dark Mode"}
            </button>

            <div className={`nav-links ${menuOpen ? "open" : ""}`}>
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className={activeSection === item.href.slice(1) ? "active" : ""}
                  onClick={() => setMenuOpen(false)}
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>
        </nav>

        <div className="hero-content">
          <p className="eyebrow reveal">CODE | CREATE | GROW</p>
          <h1 className="reveal">Building practical digital experiences as a fresher developer.</h1>
          <p className="hero-copy reveal">
            I'm Sahil, an entry-level developer focused on clean interfaces, problem solving,
            and project-based learning across Python, C++, web development, and software systems.
          </p>

          <div className="hero-actions reveal">
            <a
              className="btn btn-accent magnetic"
              href="Sahil_Resume.pdf"
              download="Sahil_Resume.pdf"
            >
              Download Resume
            </a>
            <a className="btn btn-primary magnetic" href="#projects">
              View Projects
            </a>
            <a className="btn btn-secondary magnetic" href="#contact">
              Let's Connect
            </a>
          </div>
        </div>

        <div className="hero-watermark" aria-hidden="true">
          <span>SAHIL</span>
          <span>PORTFOLIO</span>
        </div>

        <div className="hero-cards reveal">
          {focusCards.map((card) => (
            <article className="mini-card" key={card.title}>
              <span>{card.number}</span>
              <h2>{card.title}</h2>
              <p>{card.description}</p>
            </article>
          ))}
        </div>
        </header>

        <main>
          <section className="about section" id="about">
          <div className="section-heading reveal">
            <p className="section-tag">About Me</p>
            <h2>Fresh perspective, practical mindset, and strong interest in building useful software.</h2>
          </div>

          <div className="about-grid">
            <article className="about-panel reveal">
              <p>
                I am Sahil, a fresher developer who enjoys turning ideas into working projects.
                My journey so far includes games, management systems, and web experiences that
                helped me strengthen programming logic, design fundamentals, and problem solving.
              </p>
            </article>

            <article className="about-panel reveal stats-panel">
              {counterTargets.map((counter) => (
                <div className="stat-item" key={counter.label}>
                  <span className="stat-icon">{counter.icon}</span>
                  <AnimatedCounter
                    value={counter.value}
                    suffix={counter.suffix}
                    label={counter.label}
                    active={statsActive}
                  />
                </div>
              ))}
            </article>
          </div>
          </section>

        <section className="objective section" id="objective">
          <div className="section-heading reveal">
            <p className="section-tag">Career Objective</p>
            <h2>
              <TypewriterText
                text="Starting strong with curiosity, consistency, and a real interest in learning on the job."
                active={objectiveActive}
              />
              <span className="type-caret" aria-hidden="true"></span>
            </h2>
          </div>

          <div className="objective-panel reveal">
            <p>
              I am looking for an opportunity where I can begin my professional journey as a
              fresher developer, contribute to meaningful work, and continue building strong skills
              in{" "}
              <span className="keyword-tip" data-tip={objectiveKeywords[0].tip}>
                frontend development
              </span>
              ,{" "}
              <span className="keyword-tip" data-tip={objectiveKeywords[1].tip}>
                programming logic
              </span>
              , and{" "}
              <span className="keyword-tip" data-tip={objectiveKeywords[2].tip}>
                software design
              </span>
              .
            </p>
            <p>
              My goal is to grow in a team environment where I can learn from{" "}
              <span className="keyword-tip" data-tip={objectiveKeywords[3].tip}>
                real projects
              </span>{" "}
              and create useful{" "}
              <span className="keyword-tip" data-tip={objectiveKeywords[4].tip}>
                digital solutions
              </span>
              .
            </p>
          </div>
        </section>

        <section className="projects section" id="projects">
          <div className="section-heading reveal">
            <p className="section-tag">Featured Work</p>
            <h2>Projects that reflect my learning, creativity, and developer mindset.</h2>
          </div>

          <div className="project-grid">
            {projects.map((project) => (
              <article
                className="project-card reveal spotlight-card"
                key={project.title}
                onMouseMove={handleSpotlightMove}
              >
                <img src={project.image} alt={project.alt} />
                <div className="project-content">
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className="project-meta">
                    <span>{project.type}</span>
                    <span>{project.language}</span>
                    <span>{project.status}</span>
                  </div>
                  <button
                    type="button"
                    className={`project-link magnetic ${openProject === project.title ? "open" : ""}`}
                    onClick={() =>
                      setOpenProject((current) => (current === project.title ? null : project.title))
                    }
                    aria-expanded={openProject === project.title}
                  >
                    {openProject === project.title ? "Hide Details" : "Project Details"}
                  </button>

                  <div
                    className={`project-dropdown ${openProject === project.title ? "open" : ""}`}
                    aria-hidden={openProject === project.title ? "false" : "true"}
                  >
                    <div className="project-dropdown-inner">
                      <div className="detail-block">
                        <p className="section-tag">Overview</p>
                        <p>{project.overview}</p>
                      </div>

                      <div className="detail-block">
                        <p className="section-tag">Tech Stack</p>
                        <div className="modal-stack">
                          {project.stack.map((item) => (
                            <span key={item}>{item}</span>
                          ))}
                        </div>
                      </div>

                      <div className="detail-block">
                        <p className="section-tag">Features</p>
                        <div className="modal-points">
                          {project.features.map((item) => (
                            <p key={item}>{item}</p>
                          ))}
                        </div>
                      </div>

                      <div className="detail-block">
                        <p className="section-tag">Learning</p>
                        <div className="modal-points">
                          {project.learning.map((item) => (
                            <p key={item}>{item}</p>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
          </section>

          <section className="skills section" id="skills">
          <div className="section-heading reveal">
            <p className="section-tag">Skills</p>
            <h2>Core areas I'm growing in as a fresher developer.</h2>
          </div>

          <div className="skills-wrap">
            {skills.map((skill) => (
              <div
                className="skill-pill reveal"
                key={skill}
                data-tip={`Used across my portfolio projects to strengthen practical development skills.`}
              >
                {skill}
              </div>
            ))}
          </div>

          <div className="skill-bars reveal">
            {skillBars.map((skill) => (
              <div className="skill-bar-card spotlight-card" key={skill.name} onMouseMove={handleSpotlightMove}>
                <div className="skill-bar-head">
                  <strong>{skill.name}</strong>
                  <span>{skill.value}%</span>
                </div>
                <div className="skill-bar-track">
                  <div className="skill-bar-fill" style={{ width: `${skill.value}%` }}></div>
                </div>
              </div>
            ))}
          </div>
          </section>

          <section className="contact section" id="contact">
          <div className="section-heading reveal">
            <p className="section-tag">Contact Us</p>
            <h2>Send a message or connect with me directly.</h2>
          </div>

          <div className="contact-grid">
            <div className="contact-panel reveal">
              <h3>Let's build something meaningful.</h3>
              <p>
                I'm open to internships, entry-level roles, and collaborative opportunities where
                I can learn, contribute, and grow as a developer.
              </p>

              <div className="contact-links">
                <a className="contact-link magnetic" href={`mailto:${emailAddress}`}>
                  {emailAddress}
                </a>
                <a
                  className="contact-link magnetic"
                  href="https://www.linkedin.com/in/sahil-soni-75a063319/"
                  target="_blank"
                  rel="noreferrer"
                >
                  LinkedIn Profile
                </a>
              </div>
            </div>

            <form className="contact-form contact-panel reveal" onSubmit={handleSubmit}>
              <label>
                <span>Name</span>
                <input
                  type="text"
                  name="name"
                  placeholder="Enter your name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  className={formData.name ? "filled" : ""}
                />
              </label>

              <label>
                <span>Email</span>
                <input
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  className={formData.email ? "filled" : ""}
                />
              </label>

              <label>
                <span>Message</span>
                <textarea
                  name="message"
                  placeholder="Write your message here"
                  rows="6"
                  value={formData.message}
                  onChange={handleInputChange}
                  required
                  className={formData.message ? "filled" : ""}
                ></textarea>
              </label>

              <button
                className="btn btn-primary magnetic"
                type="submit"
                disabled={formStatus.state === "loading"}
              >
                {formStatus.state === "loading" ? "Sending..." : "Send Message"}
              </button>
            </form>
          </div>
          </section>
        </main>
      </div>

      {formStatus.state !== "idle" && formStatus.state !== "loading" ? (
        <div className="status-popup-backdrop" onClick={closeFormPopup}>
          <div
            className={`status-popup ${formStatus.state}`}
            onClick={(event) => event.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label="Form submission status"
          >
            <button
              type="button"
              className="status-popup-close magnetic"
              onClick={closeFormPopup}
              aria-label="Close popup"
            >
              ×
            </button>
            <span className="status-popup-tag">
              {formStatus.state === "success" ? "Message Sent" : "Submission Error"}
            </span>
            <h3>
              {formStatus.state === "success"
                ? "Your message was saved successfully."
                : "Something stopped the message from saving."}
            </h3>
            <p>{formStatus.message}</p>
            <button className="btn btn-primary magnetic" type="button" onClick={closeFormPopup}>
              Close
            </button>
          </div>
        </div>
      ) : null}

      {showTopButton ? (
        <button className="back-to-top magnetic" type="button" onClick={scrollToTop}>
          Top
        </button>
      ) : null}
    </>
  );
}

export default App;
