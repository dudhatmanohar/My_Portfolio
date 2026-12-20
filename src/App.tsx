import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowDown, ArrowUpRight, BriefcaseBusiness, Check,
  Code2, Database, Download, GraduationCap, Layers3, Linkedin,
  Mail, MapPin, Menu, Moon, Phone, Server, ShieldCheck, Sun, X,
  Workflow, Wrench, Terminal
} from "lucide-react";
import { experience, profile, projects, skills } from "./data";

const fade = { hidden: { opacity: 0, y: 22 }, show: { opacity: 1, y: 0, transition: { duration: 0.55 } } };

function SectionHeading({ eyebrow, title, copy }: { eyebrow: string; title: string; copy?: string }) {
  return <div className="section-heading"><span className="eyebrow">{eyebrow}</span><h2>{title}</h2>{copy && <p>{copy}</p>}</div>;
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [light, setLight] = useState(false);
  const [filter, setFilter] = useState("All");
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [sent, setSent] = useState(false);

  const nav = ["About", "Experience", "Skills", "Projects", "Education", "Contact"];
  const filteredProjects = filter === "All" ? projects : projects.filter(p => p.type === filter);
  const resumeHref = "/resume.pdf";

  function handleContact(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const subject = encodeURIComponent(form.subject || "Portfolio enquiry");
    const body = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setSent(true);
  }

  return (
    <div className={light ? "app light" : "app"}>
      <div className="ambient ambient-one" /><div className="ambient ambient-two" />
      <header className="topbar">
        <a className="brand" href="#home" aria-label="Manohar Dudhat home"><span className="brand-mark">MD</span><span>manohar<span className="brand-dot">.</span></span></a>
        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          {nav.map(item => <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setMenuOpen(false)}>{item}</a>)}
        </nav>
        <div className="nav-actions">
          <button className="icon-button" onClick={() => setLight(!light)} aria-label="Toggle theme">{light ? <Moon size={17}/> : <Sun size={17}/>}</button>
          <a className="button button-small button-outline" href={resumeHref} download="Manohar_Dudhat_Java_Backend_Developer_Resume.pdf"><Download size={15}/> Resume</a>
          <button className="icon-button mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen ? <X/> : <Menu/>}</button>
        </div>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <motion.div className="hero-copy" initial="hidden" animate="show" variants={fade}>
            <div className="availability"><span className="pulse" /> OPEN TO OPPORTUNITIES <span className="availability-line" /></div>
            <p className="hero-kicker">JAVA BACKEND DEVELOPER <span> / </span> BENGALURU, INDIA</p>
            <h1>Building reliable<br/><span className="gradient-text">backend systems.</span></h1>
            <p className="hero-description">Hi, I'm <strong>Manohar Dudhat</strong> — a Java Backend Developer focused on building scalable applications, secure REST APIs and maintainable services with Java and Spring Boot.</p>
            <div className="hero-tags"><span><Code2 size={14}/> Java & Spring Boot</span><span><Workflow size={14}/> Microservices</span><span><BriefcaseBusiness size={14}/> 2+ years experience</span></div>
            <div className="hero-buttons">
              <a className="button button-primary" href={resumeHref} download="Manohar_Dudhat_Java_Backend_Developer_Resume.pdf"><Download size={17}/> Download Resume</a>
              <a className="button button-ghost" href="#contact">Contact Me <ArrowUpRight size={17}/></a>
            </div>
            <div className="hero-socials"><a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={17}/> LinkedIn <ArrowUpRight size={13}/></a><a href={`mailto:${profile.email}`}><Mail size={17}/> Email <ArrowUpRight size={13}/></a></div>
          </motion.div>
          <motion.div className="hero-visual" initial={{opacity:0, scale:.96}} animate={{opacity:1, scale:1}} transition={{duration:.7, delay:.15}}>
            <div className="visual-orbit orbit-a"/><div className="visual-orbit orbit-b"/>
            <div className="code-window">
              <div className="window-bar"><div className="window-dots"><i/><i/><i/></div><span>Developer.java</span><span className="window-status">● LIVE</span></div>
              <div className="code-content">
                <div className="code-line"><span className="line-no">01</span><span><b className="code-purple">public class</b> <b className="code-yellow">Developer</b> {"{"}</span></div>
                <div className="code-line"><span className="line-no">02</span><span className="indent"><b className="code-purple">private</b> String name = <b className="code-green">"Manohar"</b>;</span></div>
                <div className="code-line"><span className="line-no">03</span><span className="indent"><b className="code-purple">private</b> String role = <b className="code-green">"Java Developer"</b>;</span></div>
                <div className="code-line"><span className="line-no">04</span><span className="indent"><b className="code-purple">private</b> String[] skills = {"{"}</span></div>
                <div className="code-line"><span className="line-no">05</span><span className="indent2 code-green">"Spring Boot", "Microservices",</span></div>
                <div className="code-line"><span className="line-no">06</span><span className="indent2 code-green">"REST APIs", "MySQL"</span></div>
                <div className="code-line"><span className="line-no">07</span><span className="indent">{"};"}</span></div>
                <div className="code-line"><span className="line-no">08</span><span className="indent"><b className="code-purple">boolean</b> building = <b className="code-orange">true</b>;</span></div>
                <div className="code-line"><span className="line-no">09</span><span>{"}"}</span></div>
                <div className="code-cursor">▍</div>
              </div>
              <div className="window-footer"><span><span className="green-dot"/> Java</span><span>UTF-8</span><span>Spaces: 4</span></div>
            </div>
            <div className="float-card float-java"><span className="float-icon java-icon">☕</span><span><b>Java 8 / 17</b><small>Backend development</small></span></div>
            <div className="float-card float-spring"><span className="float-icon spring-icon"><Layers3 size={18}/></span><span><b>Spring Boot</b><small>REST · JPA · Security</small></span></div>
            <div className="hero-visual-caption"><span className="caption-line"/> ENGINEERING WITH PURPOSE</div>
          </motion.div>
          <a className="scroll-cue" href="#about"><span>SCROLL TO EXPLORE</span><ArrowDown size={14}/></a>
        </section>

        <section className="section-wrap about-section" id="about">
          <SectionHeading eyebrow="01 / ABOUT ME" title="Engineering with clarity." copy="A backend-focused developer who enjoys turning requirements into dependable software."/>
          <div className="about-grid">
            <motion.div className="about-copy" variants={fade} initial="hidden" whileInView="show" viewport={{once:true}}>
              <p className="lead">I’m a <span className="text-accent">Java Backend Developer</span> with 2+ years of professional experience designing, developing and maintaining backend applications.</p>
              <p>My core work includes Java, Spring Boot, Spring Data JPA, Hibernate, REST APIs and relational databases. I have hands-on experience implementing authentication and authorization with Spring Security and JWT, working with microservices components, and integrating backend services with frontend applications.</p>
              <p>I value clean, reusable code, thoughtful API design, effective testing and collaborative delivery. I’m continuously strengthening my engineering fundamentals and exploring modern backend practices.</p>
              <div className="about-note"><span className="note-mark">“</span><span>Build it clean. Make it reliable. Keep learning.</span></div>
            </motion.div>
            <div className="about-highlights">
              <div className="highlight-card"><div className="highlight-icon"><BriefcaseBusiness size={19}/></div><strong>2+ years</strong><span>Professional experience</span></div>
              <div className="highlight-card"><div className="highlight-icon"><Server size={19}/></div><strong>Backend first</strong><span>Java & Spring ecosystem</span></div>
              <div className="highlight-card"><div className="highlight-icon"><Workflow size={19}/></div><strong>Microservices</strong><span>Distributed application patterns</span></div>
              <div className="highlight-card"><div className="highlight-icon"><MapPin size={19}/></div><strong>Bengaluru</strong><span>India · Open to opportunities</span></div>
            </div>
          </div>
        </section>

        <section className="section-wrap experience-section" id="experience">
          <SectionHeading eyebrow="02 / EXPERIENCE" title="Where I've contributed." copy="Professional experience building and maintaining backend applications."/>
          <motion.div className="experience-card" variants={fade} initial="hidden" whileInView="show" viewport={{once:true}}>
            <div className="experience-rail"><div className="company-monogram">VC</div><div className="rail-line"/></div>
            <div className="experience-main">
              <div className="experience-top"><div><span className="eyebrow">PROFESSIONAL EXPERIENCE</span><h3>Java Backend Developer</h3><p className="company-name">Veritas Communications Pvt. Ltd.</p></div><span className="date-pill">JUL 2024 — PRESENT</span></div>
              <ul className="experience-list">{experience.map((item, i) => <li key={i}><Check size={15}/><span>{item}</span></li>)}</ul>
              <div className="experience-stack"><span>Java</span><span>Spring Boot</span><span>Spring Data JPA</span><span>Hibernate</span><span>MySQL</span><span>JWT</span><span>JUnit</span><span>Docker</span></div>
            </div>
          </motion.div>
        </section>

        <section className="section-wrap skills-section" id="skills">
          <SectionHeading eyebrow="03 / TOOLKIT" title="Technologies I work with." copy="A practical toolkit across backend engineering, data, security and delivery."/>
          <div className="skills-grid">{skills.map((group, i) => {
            const icons = [<Code2/>, <ShieldCheck/>, <Database/>, <Wrench/>, <Terminal/>];
            return <motion.div className="skill-card" key={group.title} variants={fade} initial="hidden" whileInView="show" viewport={{once:true}} transition={{delay:i*.06}}>
              <div className="skill-card-head"><span className="skill-icon">{icons[i]}</span><h3>{group.title}</h3></div>
              <div className="skill-tags">{group.items.map(item => <span key={item}>{item}</span>)}</div>
            </motion.div>;
          })}</div>
        </section>

        <section className="section-wrap projects-section" id="projects">
          <SectionHeading eyebrow="04 / SELECTED WORK" title="Projects that show the craft." copy="A closer look at backend systems and application features I've worked on."/>
          <div className="project-filters">{["All", "Microservices", "Backend + Full Stack"].map(f => <button key={f} className={filter===f ? "filter active" : "filter"} onClick={()=>setFilter(f)}>{f}</button>)}</div>
          <div className="projects-grid">{filteredProjects.map((project, i) => <motion.article className="project-card" key={project.number} variants={fade} initial="hidden" whileInView="show" viewport={{once:true}}>
            <div className="project-topline"><span className="project-number">{project.number} / PROJECT</span><span className="project-type">{project.type}</span></div>
            <div className="project-visual">
              {i===0 ? <div className="architecture"><div className="arch-node gateway"><Workflow size={18}/><span>API Gateway</span></div><div className="arch-connectors"><i/><i/><i/></div><div className="arch-services"><span><Server/>Customer</span><span><Database/>Product</span><span><Layers3/>Order</span></div><div className="arch-caption">EUREKA SERVICE DISCOVERY</div></div> : <div className="property-visual"><div className="property-building"><div/><div/><div/><div/><div/><div/></div><div className="property-base"/></div>}
            </div>
            <h3>{project.title}</h3><p className="project-description">{project.description}</p>
            <div className="project-feature-list">{project.features.map(f=><div key={f}><Check size={14}/>{f}</div>)}</div>
            <div className="project-stack">{project.stack.map(s=><span key={s}>{s}</span>)}</div>
            <div className="project-bottom"><span>PROJECT OVERVIEW</span><span className="project-arrow"><ArrowUpRight size={17}/></span></div>
          </motion.article>)}</div>
          <p className="project-footnote">Repository and live-demo links can be added once the project URLs are available.</p>
        </section>

        <section className="section-wrap expertise-section">
          <SectionHeading eyebrow="05 / HOW I ADD VALUE" title="What I bring to a team."/>
          <div className="expertise-grid">
            <div className="expertise-card"><span className="expertise-number">01</span><Code2/><h3>Backend development</h3><p>Maintainable Java applications, REST API design, reusable service layers and robust exception handling.</p></div>
            <div className="expertise-card"><span className="expertise-number">02</span><Workflow/><h3>Microservices</h3><p>Service discovery, API Gateway, inter-service communication and distributed application concepts.</p></div>
            <div className="expertise-card"><span className="expertise-number">03</span><Database/><h3>Data engineering</h3><p>Relational data modelling, JPA/Hibernate, SQL queries and database performance fundamentals.</p></div>
            <div className="expertise-card"><span className="expertise-number">04</span><ShieldCheck/><h3>Security & testing</h3><p>JWT authentication, role-based authorization, unit testing and API verification.</p></div>
          </div>
        </section>

        <section className="section-wrap education-section" id="education">
          <SectionHeading eyebrow="06 / EDUCATION" title="Strong foundations."/>
          <div className="education-card"><div className="education-icon"><GraduationCap size={25}/></div><div className="education-info"><span className="eyebrow">BACHELOR'S DEGREE</span><h3>Bachelor of Engineering — Information Technology</h3><p>Sinhgad College of Engineering, Pune · SPPU</p></div><div className="education-meta"><strong>8.98 <small>/ 10</small></strong><span>CGPA</span><span className="education-years">2020 — 2024</span></div></div>
        </section>

        <section className="contact-section" id="contact">
          <div className="section-wrap contact-wrap">
            <SectionHeading eyebrow="07 / GET IN TOUCH" title="Let's build something reliable." copy="Open to Java Backend Developer and Java Full Stack Developer opportunities. If you're hiring or would like to connect, I'd be glad to hear from you."/>
            <div className="contact-grid">
              <div className="contact-details">
                <a className="contact-method" href={`mailto:${profile.email}`}><span><Mail/></span><div><small>EMAIL ME</small><strong>{profile.email}</strong></div><ArrowUpRight/></a>
                <a className="contact-method" href="tel:+919096770543"><span><Phone/></span><div><small>CALL ME</small><strong>+91 9096770543</strong></div><ArrowUpRight/></a>
                <a className="contact-method" href={profile.linkedin} target="_blank" rel="noreferrer"><span><Linkedin/></span><div><small>CONNECT ON LINKEDIN</small><strong>linkedin.com/in/manohar-dudhat</strong></div><ArrowUpRight/></a>
                <div className="contact-location"><MapPin size={17}/> Based in Bengaluru, India</div>
              </div>
              <form className="contact-form" onSubmit={handleContact}>
                <div className="form-row"><label>Your name<input required value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="Enter your name"/></label><label>Email address<input required type="email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} placeholder="you@company.com"/></label></div>
                <label>Subject<input required value={form.subject} onChange={e=>setForm({...form,subject:e.target.value})} placeholder="Job opportunity / Collaboration"/></label>
                <label>Message<textarea required rows={4} value={form.message} onChange={e=>setForm({...form,message:e.target.value})} placeholder="Tell me a little about the opportunity..."/></label>
                <button className="button button-primary submit-button" type="submit">Send Message <ArrowUpRight size={17}/></button>
                {sent && <p className="form-note">Your email app should open with the message pre-filled. Thank you for reaching out.</p>}
                <p className="form-note">This form opens your default email application; no message is stored on this website.</p>
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer section-wrap"><a className="brand" href="#home"><span className="brand-mark">MD</span><span>manohar<span className="brand-dot">.</span></span></a><p>Designed & built with care by Manohar Dudhat.</p><div className="footer-right"><span>© {new Date().getFullYear()} · Bengaluru, India</span><a href="#home" aria-label="Back to top"><ArrowUpRight size={17}/></a></div></footer>
    </div>
  );
}