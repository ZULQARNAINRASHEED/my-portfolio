import { motion } from "framer-motion";

function App() {
  const skills = [
    "Laravel",
    "PHP",
    "React",
    "JavaScript",
    "MySQL",
    "REST APIs",
    "Git & GitHub",
    "HTML & CSS",
  ];

  const projects = [
    {
      number: "01",
      title: "Dukaan Pro",
      category: "Full Stack / Inventory",
      text: "A complete inventory management system for managing products, stock, sales and daily store operations.",
      tech: ["Laravel", "PHP", "MySQL"],
      image: "/projects/dukaan-pro.png",
      live: "https://dukaan-pro.netlify.app/",
      github: "https://github.com/ZULQARNAINRASHEED/dukaan-pro-frontend",
      status: "Live",
    },
    {
      number: "02",
      title: "Resume Builder",
      category: "AI / Full Stack",
      text: "An AI-powered resume builder that helps users create professional resumes with intelligent content generation.",
      tech: ["React", "Laravel", "Gemini API"],
      image: "/projects/resume-builder.png",
      live: "https://resume-builder-production-zr.netlify.app/",
      github: "https://github.com/ZULQARNAINRASHEED/resume-builder-production",
      status: "Live",
    },
    {
      number: "03",
      title: "Foodies Hub",
      category: "Web Application",
      text: "A modern food-focused web application with a clean and responsive user interface.",
      tech: ["React", "JavaScript", "CSS"],
      image: "/projects/foodies-hub.png",
      live: "https://foodiies-hub.netlify.app/",
      github: "#",
      status: "Live",
    },
    {
      number: "04",
      title: "Shoes Store",
      category: "E-Commerce",
      text: "A responsive shoe store website designed to provide a modern online shopping experience.",
      tech: ["React", "JavaScript", "CSS"],
      image: "/projects/shoes-store.png",
      live: "https://shoees-storees.netlify.app/",
      github: "#",
      status: "Live",
    },
    {
      number: "05",
      title: "Concordia College",
      category: "Education Website",
      text: "A responsive college website focused on presenting educational information through a clean interface.",
      tech: ["React", "JavaScript", "CSS"],
      image: "/projects/concordia-college.png",
      live: "https://concordiacollegge.netlify.app/",
      github: "#",
      status: "Live",
    },
    {
      number: "06",
      title: "Survey Form",
      category: "Web Application",
      text: "A clean and responsive survey form interface designed for collecting user information.",
      tech: ["React", "JavaScript", "CSS"],
      image: "/projects/survey-form.png",
      live: "https://srveeyform.netlify.app/",
      github: "#",
      status: "Live",
    },
    {
      number: "07",
      title: "Todo App",
      category: "Productivity App",
      text: "A simple and responsive task management application for organizing daily tasks.",
      tech: ["React", "JavaScript", "CSS"],
      image: "/projects/todo-app.png",
      live: "https://toodoossapp.netlify.app/",
      github: "#",
      status: "Live",
    },
    {
      number: "08",
      title: "Tic Tac Toe",
      category: "Game",
      text: "A responsive browser-based Tic Tac Toe game built with a simple and interactive interface.",
      tech: ["React", "JavaScript", "CSS"],
      image: "/projects/tic-tac-toe.png",
      live: "https://tiictactoeee.netlify.app/",
      github: "#",
      status: "Live",
    },
  ];

  const services = [
    {
      title: "Web Development",
      text: "Modern and responsive websites for businesses and personal brands.",
    },
    {
      title: "Laravel Development",
      text: "Powerful backend systems, APIs and database-driven applications.",
    },
    {
      title: "React Development",
      text: "Fast and interactive frontend experiences with React.",
    },
  ];

  return (
    <div className="app">

      {/* ================= NAVBAR ================= */}
{/* ================= NAVBAR ================= */}

<nav className="portfolio-navbar">

  <div className="nav-container">

    <a href="#home" className="nav-logo">
      Z<span>.</span>
    </a>

    <div className="nav-links">

      <a href="#home">Home</a>
      <a href="#about">About</a>
      <a href="#skills">Skills</a>
      <a href="#projects">Projects</a>
      <a href="#services">Services</a>
      <a href="#contact">Contact</a>

    </div>

    <a
      href="#contact"
      className="nav-cta"
    >
      Let's Talk
      <span>↗</span>
    </a>

  </div>

</nav>
      {/* ================= HERO ================= */}

      <section id="home" className="hero">

        <motion.div
          className="hero-orb orb-one"
          animate={{
            x: [0, 30, 0],
            y: [0, -30, 0],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        <motion.div
          className="hero-orb orb-two"
          animate={{
            x: [0, -25, 0],
            y: [0, 25, 0],
          }}
          transition={{
            duration: 7,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        <motion.div
          className="hero-content"
          initial={{ opacity: 0, x: -70 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{
            duration: 0.9,
            ease: "easeOut",
          }}
        >

          <motion.div
            className="availability"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <span className="status-dot"></span>
            Available for new projects
          </motion.div>

          <p className="hero-small">
            HELLO, I'M
          </p>

          <h1>
            Zulqarnain<span>.</span>
          </h1>

          <h2>
            Full Stack
            <span> Laravel & React </span>
            Developer
          </h2>

          <p className="hero-description">
            I build modern, responsive and scalable web applications
            with clean interfaces, powerful backends and smooth user
            experiences.
          </p>

          <div className="hero-buttons">

            <motion.a
              href="#projects"
              className="primary-button"
              whileHover={{
                y: -4,
                scale: 1.02,
              }}
              whileTap={{
                scale: 0.97,
              }}
            >
              View My Work
              <span>→</span>
            </motion.a>

            <motion.a
              href="#contact"
              className="secondary-button"
              whileHover={{
                y: -4,
              }}
              whileTap={{
                scale: 0.97,
              }}
            >
              Contact Me
            </motion.a>

          </div>

          <div className="social-links">

            <a
              href="https://github.com/ZULQARNAINRASHEED/"
              className="social-button"
              aria-label="GitHub"
            >
              GH
            </a>

            <a
              href="https://www.linkedin.com/in/malik-zulqarnain-rasheed-378357378/"
              className="social-button"
              aria-label="LinkedIn"
            >
              in
            </a>

            <a
              href="#contact"
              className="social-button"
              aria-label="Email"
            >
              @
            </a>

          </div>

        </motion.div>

        {/* ================= HERO CODE CARD ================= */}

        <motion.div
          className="hero-visual"
          initial={{
            opacity: 0,
            scale: 0.7,
            x: 50,
          }}
          animate={{
            opacity: 1,
            scale: 1,
            x: 0,
          }}
          transition={{
            duration: 1,
            delay: 0.25,
            ease: "easeOut",
          }}
        >

          <motion.div
            className="developer-card"
            animate={{
              y: [0, -12, 0],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >

            <div className="card-top">

              <div className="window-dots">
                <span></span>
                <span></span>
                <span></span>
              </div>

              <span className="card-title">
                developer.jsx
              </span>

            </div>

            <div className="code-area">

              <p>
                <span className="code-purple">
                  const
                </span>{" "}
                developer = {"{"}
              </p>

              <p className="code-indent">
                name:{" "}
                <span className="code-green">
                  "Zulqarnain"
                </span>,
              </p>

              <p className="code-indent">
                role:{" "}
                <span className="code-green">
                  "Full Stack Developer"
                </span>,
              </p>

              <p className="code-indent">
                skills: [
              </p>

              <p className="code-indent-two">
                <span className="code-green">
                  "Laravel"
                </span>,
              </p>

              <p className="code-indent-two">
                <span className="code-green">
                  "React"
                </span>,
              </p>

              <p className="code-indent-two">
                <span className="code-green">
                  "MySQL"
                </span>
              </p>

              <p className="code-indent">
                ],
              </p>

              <p>
                {"};"}
              </p>

              <div className="code-cursor"></div>

            </div>

          </motion.div>

          <motion.div
            className="floating-badge badge-one"
            animate={{
              y: [0, -10, 0],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
            }}
          >
            <strong>React</strong>
            <span>Frontend</span>
          </motion.div>

          <motion.div
            className="floating-badge badge-two"
            animate={{
              y: [0, 10, 0],
            }}
            transition={{
              duration: 3.5,
              repeat: Infinity,
            }}
          >
            <strong>Laravel</strong>
            <span>Backend</span>
          </motion.div>

        </motion.div>

      </section>

      {/* ================= ABOUT ================= */}

<section id="about" className="about-section">

  <div className="about-container">

    <motion.div
      className="about-left"
      initial={{ opacity: 0, x: -50 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7 }}
    >

      <div className="about-label">
        <span></span>
        ABOUT ME
      </div>

      <h2>
        I build digital
        <br />
        experiences that
        <span> matter.</span>
      </h2>

      <p className="about-intro">
        I'm a Full Stack Developer focused on building
        modern, responsive and scalable web applications.
      </p>

      <p>
        My main focus is Laravel and React. I enjoy working
        on both frontend interfaces and backend systems,
        turning ideas into functional products that people
        can actually use.
      </p>

      <p>
        From simple websites to complete inventory systems
        and AI-powered applications, I like learning new
        technologies and using them to solve real problems.
      </p>

      <a
        href="#contact"
        className="primary-button about-button"
      >
        Let's Work Together
        <span>→</span>
      </a>

    </motion.div>


    <motion.div
      className="about-right"
      initial={{ opacity: 0, x: 50 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7, delay: 0.15 }}
    >

      <div className="about-main-card">

        <div className="about-card-top">

          <div className="mini-dots">
            <span></span>
            <span></span>
            <span></span>
          </div>

          <span>
            developer.js
          </span>

        </div>

        <div className="about-code">

          <p>
            <span className="about-purple">
              const
            </span>{" "}
            developer = {"{"}
          </p>

          <p className="about-indent">
            name:{" "}
            <span className="about-green">
              "Zulqarnain"
            </span>,
          </p>

          <p className="about-indent">
            role:{" "}
            <span className="about-green">
              "Full Stack Developer"
            </span>,
          </p>

          <p className="about-indent">
            frontend:{" "}
            <span className="about-green">
              "React"
            </span>,
          </p>

          <p className="about-indent">
            backend:{" "}
            <span className="about-green">
              "Laravel"
            </span>,
          </p>

          <p className="about-indent">
            database:{" "}
            <span className="about-green">
              "MySQL"
            </span>
          </p>

          <p>
            {"};"}
          </p>

        </div>

      </div>


      <div className="about-stats-new">

        <motion.div
          className="about-stat"
          whileHover={{ y: -6 }}
        >
          <strong>08+</strong>
          <span>Projects Built</span>
        </motion.div>

        <motion.div
          className="about-stat"
          whileHover={{ y: -6 }}
        >
          <strong>08</strong>
          <span>Live Projects</span>
        </motion.div>

        <motion.div
          className="about-stat"
          whileHover={{ y: -6 }}
        >
          <strong>02</strong>
          <span>Full Stack Apps</span>
        </motion.div>

      </div>

    </motion.div>

  </div>

</section>

     {/* ================= SKILLS ================= */}

<section id="skills" className="skills-section">

  <div className="skills-container">

    <motion.div
      className="skills-heading"
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7 }}
    >
      <div className="about-label">
        <span></span>
        MY TOOLKIT
      </div>

      <h2>
        Technologies I
        <span> work with.</span>
      </h2>

      <p>
        I use modern technologies to build responsive
        interfaces, powerful backends and complete
        full-stack applications.
      </p>
    </motion.div>


    <div className="skills-showcase">

      {[
        {
          name: "React",
          short: "RE",
          type: "Frontend",
          level: "Advanced",
        },
        {
          name: "Laravel",
          short: "LA",
          type: "Backend",
          level: "Advanced",
        },
        {
          name: "PHP",
          short: "PH",
          type: "Backend",
          level: "Intermediate",
        },
        {
          name: "JavaScript",
          short: "JS",
          type: "Frontend",
          level: "Advanced",
        },
        {
          name: "MySQL",
          short: "MY",
          type: "Database",
          level: "Intermediate",
        },
        {
          name: "HTML & CSS",
          short: "</>",
          type: "Frontend",
          level: "Advanced",
        },
        {
          name: "REST APIs",
          short: "API",
          type: "Backend",
          level: "Intermediate",
        },
        {
          name: "Git & GitHub",
          short: "GH",
          type: "Tools",
          level: "Intermediate",
        },
      ].map((skill, index) => (

        <motion.div
          className="skill-item"
          key={skill.name}
          initial={{
            opacity: 0,
            y: 25,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            duration: 0.5,
            delay: index * 0.07,
          }}
          whileHover={{
            y: -7,
          }}
        >

          <div className="skill-icon">
            {skill.short}
          </div>

          <div className="skill-info">

            <h3>
              {skill.name}
            </h3>

            <span>
              {skill.type}
            </span>

          </div>

          <div className="skill-level">
            {skill.level}
          </div>

        </motion.div>

      ))}

    </div>

  </div>

</section>

      {/* ================= PROJECTS ================= */}

      <section
        id="projects"
        className="section projects-section"
      >

        <motion.div
          className="section-title"
          initial={{
            opacity: 0,
            y: 30,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
          }}
        >

          <p>
            MY RECENT WORK
          </p>

          <h2>
            Featured Projects
          </h2>

          <span className="section-subtitle">
            A selection of projects I've built using
            modern web technologies.
          </span>

        </motion.div>

        <div className="projects-list">

          {projects.map((project, index) => (

            <motion.article
              className="project-card-new"
              key={project.title}
              initial={{
                opacity: 0,
                y: 60,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{
                once: true,
                margin: "-80px",
              }}
              transition={{
                duration: 0.7,
                delay: index * 0.08,
              }}
            >

              {/* Project Preview */}

              <div className="project-preview">

                <div className="browser-bar">

                  <div className="browser-dots">

                    <span></span>
                    <span></span>
                    <span></span>

                  </div>

                  <div className="browser-address">
                    {project.title
                      .toLowerCase()
                      .replaceAll(" ", "-")}
                  </div>

                </div>

                <div className="project-screen">

                  <img
                    src={project.image}
                    alt={project.title}
                    onError={(e) => {
                      e.currentTarget.style.display =
                        "none";

                      if (
                        e.currentTarget.nextElementSibling
                      ) {
                        e.currentTarget.nextElementSibling.style.display =
                          "flex";
                      }
                    }}
                  />

                  <div className="project-placeholder">

                    <span className="placeholder-number">
                      {project.number}
                    </span>

                    <span className="placeholder-code">
                      &lt;/
                      {project.title
                        .split(" ")[0]}
                      &gt;
                    </span>

                  </div>

                </div>

              </div>

              {/* Project Details */}

              <div className="project-details">

                <div className="project-heading">

                  <span className="project-number">
                    {project.number}
                  </span>

                  <div>

                    <span className="project-category">
                      {project.category}
                    </span>

                    <h3>
                      {project.title}
                    </h3>

                    <div className="project-status">

                      <span
                        className={
                          project.status === "Live"
                            ? "status-live"
                            : "status-backend"
                        }
                      ></span>

                      {project.status}

                    </div>

                  </div>

                </div>

                <p className="project-description">
                  {project.text}
                </p>

                <div className="project-tech">

                  {project.tech.map((item) => (

                    <span key={item}>
                      {item}
                    </span>

                  ))}

                </div>

                <div className="project-actions">

                  {project.live ? (

                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-live"
                    >
                      Live Demo
                      <span>↗</span>
                    </a>

                  ) : (

                    <span className="project-private">
                      Backend not deployed
                    </span>

                  )}

                  {project.github !== "#" && (

                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-github"
                    >
                      GitHub
                      <span>↗</span>
                    </a>

                  )}

                </div>

              </div>

            </motion.article>

          ))}

        </div>

      </section>

      {/* ================= SERVICES ================= */}

      {/* ================= SERVICES ================= */}

<section id="services" className="services-section">

  <div className="services-container">

    <motion.div
      className="services-heading"
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7 }}
    >

      <div className="about-label">
        <span></span>
        WHAT I DO
      </div>

      <h2>
        Turning ideas into
        <span> real products.</span>
      </h2>

      <p>
        Whether you need a modern website, a complete
        web application or a powerful backend system,
        I can help turn your idea into something functional.
      </p>

    </motion.div>


    <div className="services-showcase">

      {[
        {
          number: "01",
          title: "Frontend Development",
          text: "Modern, responsive and interactive interfaces built with React and clean frontend technologies.",
          tags: ["React", "JavaScript", "Responsive UI"],
        },

        {
          number: "02",
          title: "Backend Development",
          text: "Reliable backend systems, authentication, APIs and database-driven applications using Laravel.",
          tags: ["Laravel", "PHP", "MySQL"],
        },

        {
          number: "03",
          title: "Full Stack Applications",
          text: "Complete web applications combining modern frontend experiences with powerful backend systems.",
          tags: ["React", "Laravel", "REST API"],
        },

      ].map((service, index) => (

        <motion.div
          className="service-item"
          key={service.title}
          initial={{
            opacity: 0,
            y: 40,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            duration: 0.6,
            delay: index * 0.12,
          }}
          whileHover={{
            y: -8,
          }}
        >

          <div className="service-number">
            {service.number}
          </div>

          <div className="service-content">

            <h3>
              {service.title}
            </h3>

            <p>
              {service.text}
            </p>

            <div className="service-tags">

              {service.tags.map((tag) => (
                <span key={tag}>
                  {tag}
                </span>
              ))}

            </div>

          </div>

          <div className="service-arrow">
            ↗
          </div>

        </motion.div>

      ))}

    </div>

  </div>

</section>
  {/* ================= CONTACT ================= */}

<section id="contact" className="contact-section-new">

  <div className="contact-container">

    <motion.div
      className="contact-left"
      initial={{ opacity: 0, x: -45 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7 }}
    >

      <div className="about-label">
        <span></span>
        GET IN TOUCH
      </div>

      <h2>
        Let's build
        <span> something great.</span>
      </h2>

      <p>
        Have an idea, a project or just want to
        talk about development? I'd love to hear
        from you.
      </p>

      <div className="contact-details">

        {/* EMAIL */}

        <a
  href="https://mail.google.com/mail/?view=cm&fs=1&to=zulqarnainrasheed2008@gmail.com&su=Project%20Inquiry&body=Hello%20Zulqarnain%2C%0A%0AI%20would%20like%20to%20discuss%20a%20project%20with%20you."
  target="_blank"
  rel="noopener noreferrer"
  className="contact-detail"
>

          <div className="contact-icon">
            @
          </div>

          <div>
            <span>Email</span>

            <strong>
              zulqarnainrasheed2008@gmail.com
            </strong>
          </div>

        </a>


        {/* GITHUB */}

        <a
          href="https://github.com/ZULQARNAINRASHEED/"
          target="_blank"
          rel="noopener noreferrer"
          className="contact-detail"
        >

          <div className="contact-icon">
            GH
          </div>

          <div>
            <span>GitHub</span>

            <strong>
              View my GitHub
            </strong>
          </div>

        </a>


        {/* LINKEDIN */}

        <a
          href="https://www.linkedin.com/in/malik-zulqarnain-rasheed-378357378/"
          target="_blank"
          rel="noopener noreferrer"
          className="contact-detail"
        >

          <div className="contact-icon">
            in
          </div>

          <div>
            <span>LinkedIn</span>

            <strong>
              Connect with me
            </strong>
          </div>

        </a>

      </div>

    </motion.div>


    {/* RIGHT SIDE */}

    <motion.div
      className="contact-right"
      initial={{
        opacity: 0,
        x: 45,
      }}
      whileInView={{
        opacity: 1,
        x: 0,
      }}
      viewport={{
        once: true,
      }}
      transition={{
        duration: 0.7,
        delay: 0.15,
      }}
    >

      <div className="contact-card">

        <div className="contact-card-top">

          <div className="contact-window-dots">

            <span></span>
            <span></span>
            <span></span>

          </div>

          <span>
            let's-connect
          </span>

        </div>


        <div className="contact-card-body">

          <span className="contact-code-purple">
            const
          </span>{" "}

          <span className="contact-code-white">
            message
          </span>{" "}

          <span className="contact-code-purple">
            =
          </span>

          <br />

          <span className="contact-code-white">
            "Let's build something
          </span>

          <br />

          <span className="contact-code-green">
            great together!"
          </span>

          <br />
          <br />

          <span className="contact-code-purple">
            return
          </span>{" "}

          <span className="contact-code-white">
            message;
          </span>

          <span className="contact-cursor"></span>

        </div>

      </div>


      {/* START A CONVERSATION */}

      <motion.a
  href="https://mail.google.com/mail/?view=cm&fs=1&to=zulqarnainrasheed2008@gmail.com&su=Let's%20Work%20Together&body=Hello%20Zulqarnain%2C%0A%0AI%20found%20your%20portfolio%20and%20would%20like%20to%20discuss%20a%20project%20with%20you."
  target="_blank"
  rel="noopener noreferrer"
  className="contact-main-button"
  whileHover={{
    y: -5,
    scale: 1.02,
  }}
  whileTap={{
    scale: 0.97,
  }}
>
        Start a Conversation

        <span>
          →
        </span>

      </motion.a>

    </motion.div>

  </div>

</section>

    </div>
  );
}

export default App;
