import React from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowUpRight,
  BriefcaseBusiness,
  Code2,
  Database,
  Download,
  GraduationCap,
  Headphones,
  Mail,
  MapPin,
  Phone,
  Server,
  ShieldCheck,
  Sparkles,
  TestTube2,
  Wrench
} from "lucide-react";
import "./styles.css";

const portfolio = {
  name: "John Vincent O. Refran",
  title: "Software Engineer / Application Support Developer",
  location: "Marikina City, Philippines",
  phone: "0931-814-1120",
  email: "jvrefran12@gmail.com",
  photoUrl: "/profile-photo.jpg",
  resumeUrl: "/john-vincent-o-refran-resume.pdf",
  summary:
    "A software engineer and application support professional focused on building, maintaining, testing, and supporting web systems. John brings practical experience across frontend development, backend APIs, databases, incident handling, monitoring, troubleshooting, and customer-facing support.",
  skillGroups: [
    {
      label: "Frontend",
      icon: Code2,
      skills: ["Vue.js", "ReactJS", "AngularJS", "JavaScript", "TypeScript"]
    },
    {
      label: "Backend & APIs",
      icon: Server,
      skills: ["Laravel", "Node.js", "NestJS", "REST APIs"]
    },
    {
      label: "Databases",
      icon: Database,
      skills: ["MySQL", "SQL", "NoSQL"]
    },
    {
      label: "Tools",
      icon: Wrench,
      skills: ["Git", "Bitbucket", "Jira", "Postman", "Insomnia", "New Relic"]
    },
    {
      label: "Testing",
      icon: TestTube2,
      skills: ["Unit testing", "Integration testing", "Regression testing", "UAT"]
    },
    {
      label: "Support",
      icon: Headphones,
      skills: ["Incident management", "Troubleshooting", "Networking", "Customer support"]
    }
  ],
  highlights: [
    {
      title: "Application Support & Operations",
      text:
        "Supports live systems through incident triage, issue investigation, monitoring, customer coordination, and practical troubleshooting across application and network concerns."
    },
    {
      title: "Software Development",
      text:
        "Works across frontend and backend stacks, contributing to web interfaces, REST API integrations, system maintenance, and improvements for production workflows."
    },
    {
      title: "Quality & Release Support",
      text:
        "Assists with test execution, regression checks, UAT support, defect tracking, documentation, and handoffs that keep application changes reliable."
    }
  ],
  education: {
    degree: "BS Information Technology",
    school: "Pamantasan ng Lungsod ng Marikina",
    years: "2014-2018"
  }
};

function ProfilePhoto({ size = "large" }) {
  const [imageFailed, setImageFailed] = React.useState(false);
  const className = `profile-photo profile-photo--${size}`;

  if (!portfolio.photoUrl || imageFailed) {
    return (
      <div className={className} aria-label={`${portfolio.name} profile initials`}>
        JR
      </div>
    );
  }

  return (
    <img
      className={className}
      src={portfolio.photoUrl}
      alt={`${portfolio.name} profile`}
      onError={() => setImageFailed(true)}
    />
  );
}

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero__content">
        <p className="eyebrow">
          <Sparkles size={16} aria-hidden="true" />
          Portfolio
        </p>
        <h1>{portfolio.name}</h1>
        <p className="hero__title">{portfolio.title}</p>
        <p className="hero__summary">{portfolio.summary}</p>
        <div className="hero__actions" aria-label="Primary actions">
          <a className="button button--primary" href={`mailto:${portfolio.email}`}>
            <Mail size={18} aria-hidden="true" />
            Email John
          </a>
          <a className="button button--secondary" href={portfolio.resumeUrl} target="_blank" rel="noreferrer">
            <Download size={18} aria-hidden="true" />
            Resume
          </a>
        </div>
      </div>
      <aside className="profile-panel" aria-label="Contact details">
        <ProfilePhoto />
        <div>
          <p className="profile-panel__name">{portfolio.name}</p>
          <p className="profile-panel__role">Clean code. Calm support. Reliable systems.</p>
        </div>
        <ul className="contact-list">
          <li>
            <MapPin size={17} aria-hidden="true" />
            <span>{portfolio.location}</span>
          </li>
          <li>
            <Phone size={17} aria-hidden="true" />
            <a href={`tel:${portfolio.phone.replaceAll("-", "")}`}>{portfolio.phone}</a>
          </li>
          <li>
            <Mail size={17} aria-hidden="true" />
            <a href={`mailto:${portfolio.email}`}>{portfolio.email}</a>
          </li>
        </ul>
      </aside>
    </section>
  );
}

function SkillGroups() {
  return (
    <section className="section" id="skills" aria-labelledby="skills-heading">
      <div className="section__heading">
        <p className="eyebrow">
          <Code2 size={16} aria-hidden="true" />
          Technical toolkit
        </p>
        <h2 id="skills-heading">Skills that cover build, test, and support work.</h2>
      </div>
      <div className="skills-grid">
        {portfolio.skillGroups.map((group) => {
          const Icon = group.icon;
          return (
            <article className="skill-card" key={group.label}>
              <div className="skill-card__header">
                <span className="icon-badge">
                  <Icon size={20} aria-hidden="true" />
                </span>
                <h3>{group.label}</h3>
              </div>
              <div className="tag-row">
                {group.skills.map((skill) => (
                  <span className="tag" key={skill}>
                    {skill}
                  </span>
                ))}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

function ExperienceHighlights() {
  return (
    <section className="section section--split" id="experience" aria-labelledby="experience-heading">
      <div className="section__heading">
        <p className="eyebrow">
          <BriefcaseBusiness size={16} aria-hidden="true" />
          Experience
        </p>
        <h2 id="experience-heading">Hands-on experience across application delivery and live support.</h2>
      </div>
      <div className="timeline">
        {portfolio.highlights.map((item) => (
          <article className="timeline-item" key={item.title}>
            <span className="timeline-item__marker" aria-hidden="true" />
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function Education() {
  return (
    <section className="education-band" id="education" aria-labelledby="education-heading">
      <div className="education-band__icon">
        <GraduationCap size={30} aria-hidden="true" />
      </div>
      <div>
        <p className="eyebrow">Education</p>
        <h2 id="education-heading">{portfolio.education.degree}</h2>
        <p>
          {portfolio.education.school} <span aria-hidden="true">|</span> {portfolio.education.years}
        </p>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="contact-section" id="contact" aria-labelledby="contact-heading">
      <div>
        <p className="eyebrow">
          <ShieldCheck size={16} aria-hidden="true" />
          Available for opportunities
        </p>
        <h2 id="contact-heading">Let&apos;s talk about software engineering, support, or QA-focused roles.</h2>
      </div>
      <div className="contact-actions">
        <a className="button button--primary" href={`mailto:${portfolio.email}`}>
          <Mail size={18} aria-hidden="true" />
          {portfolio.email}
        </a>
        <a className="button button--secondary" href={portfolio.resumeUrl} target="_blank" rel="noreferrer">
          <ArrowUpRight size={18} aria-hidden="true" />
          View Resume
        </a>
      </div>
    </section>
  );
}

function App() {
  return (
    <>
      <header className="site-header">
        <a href="#home" className="brand" aria-label={`${portfolio.name} home`}>
          <span>JR</span>
          Portfolio
        </a>
        <nav aria-label="Portfolio sections">
          <a href="#skills">Skills</a>
          <a href="#experience">Experience</a>
          <a href="#education">Education</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>
      <main>
        <Hero />
        <SkillGroups />
        <ExperienceHighlights />
        <Education />
        <Contact />
      </main>
      <footer className="site-footer">
        <p>Built for {portfolio.name}. Focused, responsive, and ready for recruiters.</p>
      </footer>
    </>
  );
}

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
