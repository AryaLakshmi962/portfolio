
import React, { useEffect, useState, useRef } from "react";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import {
  ArrowDownRight,
  ArrowUpRight,
  ArrowRight,
  Github,
  Linkedin,
  Mail,
  Menu,
  X,
  Code2,
  BrainCircuit,
  Database,
  Globe,
  Terminal,
  Layers,
  ExternalLink,
  Sparkles,
  ChevronUp,
  CalendarDays
} from "lucide-react";

const projects = [
  {
    number: '01',
    category: 'FRONTEND DEVELOPMENT',
    title: 'E-Commerce UI',
    image: '/assets/projects/01-ecommerce-ui.png',
    description:
      'A modern React and Vite e-commerce frontend featuring product browsing, cart management, discount codes, multi-step checkout, payment success and inventory tracking.',
    tags: ['React', 'Vite', 'JavaScript', 'CSS'],
    icon: Globe,
    github: 'https://github.com/AryaLakshmi962/ecommerce-ui'
  },
  {
    number: '02',
    category: 'DATA SCIENCE',
    title: 'Data Scientist Assistant',
    image: '/assets/projects/02-data-scientist-assistant.png',
    description:
      'A Python-based assistant designed to simplify data science workflows, particularly dataset cleaning and preparation, making datasets easier to work with.',
    tags: ['Python', 'Data Cleaning', 'Data Processing'],
    icon: BrainCircuit,
    github: 'https://github.com/AryaLakshmi962/data-scientist-assistant'
  },
  {
    number: '03',
    category: 'FULL-STACK DEVELOPMENT',
    title: 'EventJet - Event Booking System',
// EventJet
    image: '/assets/projects/03-eventjet-booking-system.png',    description:
      'A full-stack event booking and management application built with Flask and MySQL. Includes role-based access for guests, users, organizers and administrators, event booking, seat management and dashboards.',
    tags: ['Python', 'Flask', 'MySQL', 'JavaScript', 'bcrypt'],
    icon: CalendarDays,
    github: 'https://github.com/AryaLakshmi962/EventBooking'
  },
  {
    number: '04',
    category: 'PYTHON AUTOMATION',
    title: 'Inventory Reorder Alert',
    image: '/assets/projects/04-inventory-reorder-alert.png',
    description:
      'A Python automation tool that reads inventory CSV data, identifies products requiring restocking, assigns urgency levels and generates console and CSV reports with suggested reorder quantities.',
    tags: ['Python', 'CSV', 'Automation', 'Data Processing'],
    icon: Database,
    github: 'https://github.com/AryaLakshmi962/inventory-reorder-alert'
  },
  {
    number: '05',
    category: 'CLOUD COMPUTING / MICROSERVICES',
    title: 'Smart E-Commerce Checkout',
    image: '/assets/projects/05-smart-ecommerce-checkout.png',
    description:
      'A backend microservices checkout workflow connecting cart, discount, payment and inventory services using Flask, MySQL, Docker and RabbitMQ for asynchronous event messaging.',
    tags: ['Python', 'Flask', 'MySQL', 'RabbitMQ', 'Docker'],
    icon: Layers,
    github: 'https://github.com/AryaLakshmi962/smart-ecommerce-checkout'
  },
  {
    number: '06',
    category: 'CYBERSECURITY / HEALTHCARE',
    title: 'Secure Patient Records API',
// Secure Patient Records API
image: '/assets/projects/06-secure-patient-records-api.png',    description:
      'A secure healthcare microservice demonstrating Keycloak role-based access control, TLS encryption, AES-256 encryption at rest, Docker containerization and a Jenkins CI/CD pipeline.',
    tags: ['Python', 'Flask', 'MySQL', 'Keycloak', 'Docker', 'Jenkins'],
    icon: BrainCircuit,
    github: 'https://github.com/AryaLakshmi962/Secure-Health-Api'
  }
];


const services = [
  { n: '01', icon: BrainCircuit, title: 'AI & Machine Learning', text: 'Building data-driven applications, exploring predictive models, NLP workflows and practical AI integrations.' },
  { n: '02', icon: Terminal, title: 'Python Backend Development', text: 'Developing backend logic, Django and Flask applications, REST API integrations and database-connected services.' },
  { n: '03', icon: Layers, title: 'Full-Stack Development', text: 'Creating responsive web interfaces and connecting frontend experiences with backend services.' },
  { n: '04', icon: Database, title: 'Data Science & Analytics', text: 'Preparing, analysing and transforming data to uncover patterns and support informed decisions.' },
]

const skillGroups = [
  { title: 'AI, ML & DATA SCIENCE', icon: BrainCircuit, items: ['Artificial Intelligence', 'Machine Learning', 'Generative AI — learning', 'LLMs — learning', 'Natural Language Processing', 'Computer Vision', 'Scikit-learn', 'Pandas', 'NumPy', 'Matplotlib', 'Seaborn', 'Data Analysis', 'Feature Engineering'] },
  { title: 'PYTHON & BACKEND', icon: Terminal, items: ['Python', 'Django', 'Flask', 'REST API Development', 'Backend Development', 'OOP', 'JWT Authentication concepts', 'API Integration', 'Business Logic', 'Java', 'PHP'] },
  { title: 'FRONTEND & MOBILE', icon: Code2, items: ['HTML5', 'CSS3', 'JavaScript', 'React — learning', 'Bootstrap', 'Tailwind CSS', 'Flutter', 'Dart', 'Responsive Design'] },
  { title: 'DATABASES & TOOLS', icon: Database, items: ['MySQL', 'MongoDB basics', 'SQL', 'Git', 'GitHub', 'VS Code', 'Postman', 'Docker fundamentals', 'Linux fundamentals'] },
]

const arsenal = [
  ['LANGUAGES', 'Python', 'JavaScript', 'Java', 'PHP', 'SQL', 'Dart'],
  ['FRAMEWORKS', 'Django', 'Flask', 'React', 'Flutter', 'Bootstrap', 'Tailwind CSS'],
  ['DATA & AI', 'Pandas', 'NumPy', 'Scikit-learn', 'Matplotlib', 'Seaborn', 'NLP'],
  ['DEVELOPER TOOLS', 'Git', 'GitHub', 'VS Code', 'Postman', 'Docker', 'MySQL'],
]

function useReveal() {
  useEffect(() => {
    const nodes = document.querySelectorAll('[data-reveal]')
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        }
      })
    }, { threshold: 0.13 })
    nodes.forEach((node) => observer.observe(node))
    return () => observer.disconnect()
  }, [])
}

function useCounters() {
  useEffect(() => {
    const nodes = document.querySelectorAll('[data-count]')
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return
        const node = entry.target
        const target = Number(node.dataset.count)
        const start = performance.now()
        const duration = 1300
        const tick = (now) => {
          const progress = Math.min((now - start) / duration, 1)
          node.textContent = Math.floor(target * (1 - Math.pow(1 - progress, 3)))
          if (progress < 1) requestAnimationFrame(tick)
        }
        requestAnimationFrame(tick)
        observer.unobserve(node)
      })
    }, { threshold: 0.6 })
    nodes.forEach((node) => observer.observe(node))
    return () => observer.disconnect()
  }, [])
}

function Header() {
  const [open, setOpen] = useState(false)
  const links = [['Home', '#home'], ['Projects', '#projects'], ['About', '#about'], ['Services', '#services'], ['Skills', '#skills'], ['Contact', '#contact']]
  return <header className="site-header">
    <a className="brand" href="#home" aria-label="Arya Lakshmi home"><span className="brand-mark">A<span>.</span></span><span className="brand-copy">ARYA LAKSHMI<small>AI / SOFTWARE</small></span></a>
    <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label="Toggle navigation">{open ? <X/> : <Menu/>}</button>
    <nav className={open ? 'main-nav nav-open' : 'main-nav'}>
      {links.map(([label, href]) => <a key={label} href={href} onClick={() => setOpen(false)}>{label}</a>)}
      <a className="nav-contact" href="#contact" onClick={() => setOpen(false)}>LET'S TALK <ArrowUpRight size={15}/></a>
    </nav>
  </header>
}


function Hero() {
  const [isShattering, setIsShattering] = useState(false);

  useEffect(() => {
    let shatterTimer;
    let restoreTimer;

    const runShatterEffect = () => {
      setIsShattering(true);

      // Restore the portrait after 2 seconds
      restoreTimer = window.setTimeout(() => {
        setIsShattering(false);
      }, 2000);

      // Repeat the shatter after 10 seconds
      shatterTimer = window.setTimeout(runShatterEffect, 10000);
    };

    // First shatter starts after 10 seconds
    shatterTimer = window.setTimeout(runShatterEffect, 10000);

    return () => {
      window.clearTimeout(shatterTimer);
      window.clearTimeout(restoreTimer);
    };
  }, []);

  return (
    <section className="athul-hero" id="home">

      {/* Background effects */}
      <div className="athul-glow athul-glow-one"></div>
      <div className="athul-glow athul-glow-two"></div>

      <div className="athul-particles">
        {Array.from({ length: 18 }, (_, i) => (
          <span key={i} style={{ "--i": i }} />
        ))}
      </div>

      <div className="athul-hero-inner">

        {/* LEFT SIDE */}
        <div className="athul-intro">

          <div className="athul-eyebrow">
            <span className="athul-live-dot"></span>
            PORTFOLIO / 2026
            <span className="athul-divider"></span>
            KERALA, INDIA
          </div>

          <p className="athul-pre-title">
            AI / ML ENGINEER <span>+</span> PYTHON DEVELOPER
          </p>

          <h1 className="athul-name">
            ARYA
            <br />
            <span>LAKSHMI.</span>
          </h1>

          <div className="athul-role">
            <span>I'm an</span>
            <strong>AI/ML Engineer</strong>
            <span>&</span>
            <strong className="red-text">
              Python Backend Developer
            </strong>
          </div>

          <p className="athul-description">
            I build intelligent applications, scalable backend
            systems and data-driven solutions. Passionate about
            Python, Machine Learning and creating technology
            that solves real-world problems.
          </p>

          <div className="athul-socials">
            <a
              href="https://github.com/AryaLakshmi962"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              <Github size={17} />
            </a>

            <a
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <Linkedin size={17} />
            </a>

            <a
              href="mailto:YOUR_EMAIL@gmail.com"
              aria-label="Email"
            >
              <Mail size={17} />
            </a>
          </div>

          <div className="athul-actions">
            <a href="#contact" className="athul-hire">
              HIRE ME <ArrowUpRight size={16} />
            </a>

            <a
              href="/assets/Arya_Lakshmi_CV.pdf"
              target="_blank"
              rel="noreferrer"
              className="athul-resume"
            >
              VIEW RÉSUMÉ <ArrowUpRight size={16} />
            </a>
          </div>

          <div className="athul-tech">
            <span>MY FOCUS</span>
            <div>
              <b>PYTHON</b>
              <i>·</i>
              <b>AI / ML</b>
              <i>·</i>
              <b>DJANGO</b>
              <i>·</i>
              <b>BACKEND</b>
            </div>
          </div>

        </div>

        {/* RIGHT SIDE - CINEMATIC PORTRAIT */}
        <div className="athul-portrait-area">

          <div className="athul-red-circle"></div>
          <div className="athul-red-ring"></div>

          <div className="athul-image-frame cinematic-frame">

            <div className="cinematic-top">
              <span>01 / ARYA LAKSHMI</span>
              <span className="cinematic-status">
                ● AVAILABLE
              </span>
            </div>

            <div
              className={`cinematic-photo ${
                isShattering ? "is-shattering" : ""
              }`}
            >

              {/* Original image */}
              <img
                src="/assets/arya-profile.jpg"
                alt="Arya Lakshmi"
                className="athul-portrait"
              />

              {/* Lighting overlays */}
              <div className="photo-dark-overlay"></div>
              <div className="photo-red-overlay"></div>
              <div className="photo-light-sweep"></div>
              <div className="photo-grain"></div>

              {/* 48 image fragments */}
              <div className="shard-grid" aria-hidden="true">
                {Array.from({ length: 48 }, (_, i) => {
                  const col = i % 6;
                  const row = Math.floor(i / 6);

                  const angle = (i * 137.5) * Math.PI / 180;
                  const distance = 100 + (i % 7) * 35;

                  const x = Math.cos(angle) * distance;
                  const y = Math.sin(angle) * distance;

                  const rotate = ((i * 37) % 100) - 50;

                  return (
                    <span
                      key={i}
                      className="image-shard"
                      style={{
                        "--x": `${x}px`,
                        "--y": `${y}px`,
                        "--rotate": `${rotate}deg`,
                        "--delay": `${(i % 8) * 0.035}s`,
                        "--col": col,
                        "--row": row,
                      }}
                    />
                  );
                })}
              </div>

              {/* Red particle explosion */}
              <div className="shatter-particles" aria-hidden="true">
                {Array.from({ length: 30 }, (_, i) => {
                  const angle = (i / 30) * Math.PI * 2;
                  const distance = 100 + (i % 5) * 35;

                  return (
                    <span
                      key={i}
                      style={{
                        "--particle-x": `${Math.cos(angle) * distance}px`,
                        "--particle-y": `${Math.sin(angle) * distance}px`,
                        "--particle-index": i,
                      }}
                    />
                  );
                })}
              </div>

            </div>

            <div className="cinematic-bottom">
              <span>AI / SOFTWARE ENGINEER</span>
              <span>KERALA, INDIA ↗</span>
            </div>

          </div>

          {/* Floating technology cards */}
          <div className="athul-floating-card athul-card-one">
            <Code2 size={19} />
            <div>
              <strong>PYTHON</strong>
              <small>DJANGO / FLASK</small>
            </div>
          </div>

          <div className="athul-floating-card athul-card-two">
            <BrainCircuit size={19} />
            <div>
              <strong>AI / MACHINE LEARNING</strong>
              <small>NLP / DATA / LLMs</small>
            </div>
          </div>

          <div className="athul-floating-card athul-card-three">
            <Database size={19} />
            <div>
              <strong>BACKEND</strong>
              <small>APIs / DATABASES</small>
            </div>
          </div>

          <div className="athul-photo-caption">
            BUILDING IDEAS INTO REALITY
            <ArrowUpRight size={14} />
          </div>

        </div>
      </div>

      <a href="#stats" className="athul-scroll">
        <span>↓</span>
        SCROLL TO EXPLORE
      </a>

    </section>
  );
}




function Stats() {
  return <section className="stats-band section-shell" id="stats">
    <div className="stat" data-reveal><strong><span data-count="7">0</span><em>+</em></strong><small>PROJECTS & PRACTICE</small></div>
    <div className="stat" data-reveal><strong><span data-count="10">0</span><em>+</em></strong><small>TECHNOLOGIES EXPLORED</small></div>
    <div className="stat" data-reveal><strong><span data-count="2">0</span></strong><small>CORE DEVELOPMENT TRACKS</small></div>
  </section>
}

function SectionHeading({eyebrow, title, accent}) {
  return <div className="section-heading" data-reveal><p>{eyebrow}</p><h2>{title} <span>{accent}</span></h2><div className="heading-rule"/></div>
}



function Projects() {
  const sectionRef = useRef(null);

  
useEffect(() => {
  gsap.registerPlugin(ScrollTrigger);

  const section = sectionRef.current;
  if (!section) return;

  const cards = gsap.utils.toArray(
    section.querySelectorAll(".project-cinematic-card")
  );

  if (window.innerWidth <= 768) return;

  const positions = [
    { x: -900, y: -500, rotation: -50 },
    { x: 900, y: -450, rotation: 45 },
    { x: 1000, y: 500, rotation: 60 },
    { x: -900, y: 450, rotation: -45 },
    { x: 100, y: -800, rotation: 70 },
    { x: -200, y: 800, rotation: -65 },
  ];

  const ctx = gsap.context(() => {
    gsap.set(cards, {
      opacity: 0,
      scale: 0.55,
      transformOrigin: "center center",
    });

    const timeline = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: "top 70%",
        toggleActions: "play none none reverse",
        once: false,
      },
    });

    timeline.to(cards, {
      x: 0,
      y: 0,
      rotation: 0,
      scale: 1,
      opacity: 1,
      duration: 1.5,
      stagger: 0.12,
      ease: "power4.out",
      clearProps: "transform",
    });
  }, section);

  return () => ctx.revert();
}, []);

  return (
    <section
      ref={sectionRef}
      className="content-section projects-section section-shell"
      id="projects"
    >
      <div className="project-cinematic-heading">
        <p className="project-eyebrow">SELECTED WORK / 01</p>
        <h2>PROJECTS <span>& PRACTICE</span></h2>
        <div className="project-heading-line"><span /></div>
        <p className="project-intro">
          A collection of ideas, experiments and applications built through creativity, code and continuous learning.
        </p>
      </div>

      <div className="project-grid cinematic-project-grid">
        {projects.map((project, index) => {
          const Icon = project.icon;

          return (
            <article
              className="project-card project-cinematic-card"
              key={project.number}
              style={{ "--project-index": index }}
            >
              <div className="project-card-top">
                <span>{project.number} / {project.category}</span>
                <Icon size={23} />
              </div>

              <div className="project-image-wrapper cinematic-image-wrapper">
                <div className="project-image-overlay" />
                <img
                  src={project.image}
                  alt={`${project.title} project preview`}
                  className="project-image cinematic-project-image"
                  loading="lazy"
                />
                <span className="project-image-number">
                  {project.number}
                </span>
              </div>

              <div className="project-info">
                <h3>{project.title}</h3>
                <p>{project.description}</p>

                <div className="tag-list">
                  {project.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </div>

              <a
                className="project-card-foot"
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>EXPLORE PROJECT</span>
                <Github size={17} />
              </a>

              <div className="project-card-glow" />
            </article>
          );
        })}
      </div>

      <div className="project-bottom-line">
        <span>DESIGN / DEVELOPMENT / INNOVATION</span>
        <span>06 SELECTED PROJECTS</span>
      </div>
    </section>
  );
}



function About() {
  return (
    <section
      className="content-section about-section section-shell"
      id="about"
    >
      <SectionHeading
        eyebrow="A LITTLE ABOUT ME / 02"
        title="ABOUT"
        accent="ARYA"
      />

      <div className="about-layout">
        <div className="about-image" data-reveal>
          <img
            src="/assets/arya-about.jpg"
            alt="Arya Lakshmi"
            className="about-profile-image"
          />
          <span>ARYA LAKSHMI / DEVELOPER</span>
        </div>

        <div className="about-copy" data-reveal>
          <p className="about-big">
            Curious by nature.<br />
            <span>Building with purpose.</span>
          </p>

          <p>
            I'm Arya Lakshmi, a Master of Computer Applications (MCA)
            student with an interest in AI/ML engineering and Python
            backend development.
          </p>

          <p>
            I enjoy learning how intelligent systems work, developing
            application backends, working with data and turning ideas
            into useful software. My project experience includes Python,
            Django, Flutter, machine learning and web technologies.
          </p>

          <div className="education-line">
            <span>EDUCATION</span>
            <div>
              <b>Master of Computer Applications (MCA)</b>
              <small>
                LEAD College (Autonomous), Palakkad · 2025–2027
              </small>
            </div>
          </div>

          <div className="education-line">
            <span>PREVIOUS</span>
            <div>
              <b>Bachelor of Computer Applications (BCA)</b>
              <small>
                College of Applied Science, Mavelikkara · Graduated 2025
              </small>
            </div>
          </div>

          <a
            className="text-link"
            href="/assets/Arya_Lakshmi_CV.pdf"
            target="_blank"
            rel="noreferrer"
          >
            MORE ABOUT MY JOURNEY
            <ArrowUpRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}


function Services() {
  return <section className="content-section services-section section-shell" id="services">
    <SectionHeading eyebrow="WHAT I WORK ON / 03" title="SERVICES" accent="& FOCUS"/>
    <div className="service-grid">{services.map(({n,icon:Icon,title,text})=><article className="service-card" data-reveal key={n}><div className="service-top"><span>{n} / CAPABILITY</span><Icon size={25}/></div><h3>{title}</h3><p>{text}</p><span className="service-arrow"><ArrowUpRight size={19}/></span></article>)}</div>
  </section>
}

function Skills() {
  return <section className="content-section skills-section section-shell" id="skills">
    <SectionHeading eyebrow="WHAT I WORK WITH / 04" title="TECHNICAL" accent="SKILLS"/>
    <div className="skills-grid">{skillGroups.map(({title,icon:Icon,items},i)=><article className="skill-card" data-reveal key={title}><div className="skill-card-head"><Icon size={22}/><span>0{i+1}</span></div><h3>{title}</h3><div className="skill-pills">{items.map(item=><span key={item}>{item}</span>)}</div></article>)}</div>
  </section>
}

function Arsenal() {
  return <section className="content-section arsenal-section section-shell" id="arsenal">
    <SectionHeading eyebrow="MY DEVELOPMENT TOOLKIT / 05" title="MY" accent="ARSENAL"/>
    <div className="arsenal-list">{arsenal.map(([title,...items],i)=><div className="arsenal-row" data-reveal key={title}><span className="arsenal-index">0{i+1}</span><h3>{title}</h3><div>{items.map(item=><span key={item}>{item}</span>)}</div></div>)}</div>
    <p className="learning-note"><Sparkles size={16}/> Continuously learning and expanding my toolkit — some technologies listed are currently areas of exploration.</p>
  </section>
}

function Contact() {
  return <section className="contact-section section-shell" id="contact">
    <div className="contact-inner" data-reveal><p className="section-eyebrow">HAVE A PROJECT OR OPPORTUNITY?</p><h2>LET'S BUILD<br/><span>WHAT'S NEXT.</span></h2><p className="contact-copy">I'm open to learning opportunities, internships and conversations around AI/ML and Python backend development.</p>
      <div className="contact-actions"><a className="button button-primary" href="mailto:aryalakshmi@example.com">GET IN TOUCH <Mail size={17}/></a><a className="social-link" href="https://github.com/AryaLakshmi962" target="_blank" rel="noreferrer"><Github/> GITHUB <ExternalLink size={14}/></a><a className="social-link" href="https://www.linkedin.com/" target="_blank" rel="noreferrer"><Linkedin/> LINKEDIN <ExternalLink size={14}/></a></div>
    </div>
    <footer className="site-footer"><a className="footer-brand" href="#home">ARYA<span>.</span></a><span>DESIGNED & BUILT WITH CURIOSITY</span><a href="#home">BACK TO TOP <ChevronUp size={14}/></a><small>© {new Date().getFullYear()} ARYA LAKSHMI</small></footer>
  </section>
}

function App() {
  useReveal();
  useCounters();

  const [progress, setProgress] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  // Short cinematic intro loader and pointer-following red spotlight.
  useEffect(() => {
    const loaderTimer = window.setTimeout(() => setIsLoading(false), 1250);

    const moveSpotlight = (event) => {
      document.documentElement.style.setProperty('--pointer-x', `${event.clientX}px`);
      document.documentElement.style.setProperty('--pointer-y', `${event.clientY}px`);
    };

    window.addEventListener('pointermove', moveSpotlight, { passive: true });

    return () => {
      window.clearTimeout(loaderTimer);
      window.removeEventListener('pointermove', moveSpotlight);
    };
  }, []);

  useEffect(() => {
    const update = () => {
      const max =
        document.documentElement.scrollHeight - window.innerHeight;

      setProgress(
        max > 0 ? (window.scrollY / max) * 100 : 0
      );
    };

    window.addEventListener("scroll", update, {
      passive: true
    });

    update();

    return () => {
      window.removeEventListener("scroll", update);
    };
  }, []);

  return (
    <>
      <div className={`cinematic-loader ${isLoading ? '' : 'is-loaded'}`} aria-hidden={!isLoading}>
        <div className="loader-content">
          <div className="loader-mark">A<span>.</span></div>
          <div className="loader-caption">ARYA LAKSHMI / PORTFOLIO</div>
          <div className="loader-track"><span /></div>
        </div>
      </div>

      <div className="scroll-progress" style={{ width: `${progress}%` }} />
      <div className="noise-overlay" />
      <div className="cinematic-spotlight" aria-hidden="true" />
      <div className="ambient-particles" aria-hidden="true">
        {Array.from({ length: 22 }, (_, i) => (
          <span
            key={i}
            style={{
              '--particle-left': `${(i * 47) % 100}%`,
              '--particle-top': `${(i * 31) % 100}%`,
              '--particle-size': `${2 + (i % 3)}px`,
              '--particle-duration': `${5 + (i % 5)}s`,
              '--particle-delay': `${(i % 8) * -0.7}s`
            }}
          />
        ))}
      </div>

      <Header />

      <main>
        <Hero />
        <Stats />
        <Projects />
        <About />
        <Services />
        <Skills />
        <Arsenal />
        <Contact />
      </main>
    </>
  );
}
export default App;