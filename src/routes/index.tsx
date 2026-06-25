import { createFileRoute } from "@tanstack/react-router";
import { motion, useInView, useScroll, useSpring, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import {
  FiGithub, FiLinkedin, FiMail, FiDownload, FiArrowRight, FiArrowUpRight,
  FiMapPin, FiSend, FiExternalLink, FiCheckCircle,
} from "react-icons/fi";
import {
  SiDocker, SiKubernetes, SiTerraform, SiJenkins, SiHelm,
  SiReact, SiPython, SiNodedotjs, SiLinux, SiGit,
} from "react-icons/si";
import { FaJava, FaServer, FaAws } from "react-icons/fa";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Madhusudhan Dasari — DevOps & Cloud Engineer" },
      {
        name: "description",
        content:
          "Portfolio of Madhusudhan Dasari — aspiring DevOps engineer building scalable cloud infrastructure with AWS, Docker, Kubernetes and Terraform.",
      },
      { property: "og:title", content: "Madhusudhan Dasari — DevOps & Cloud Engineer" },
      { property: "og:description", content: "Building scalable cloud infrastructure and shipping high-performance apps." },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Portfolio,
});

const NAV = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "journey", label: "Journey" },
  { id: "contact", label: "Contact" },
];

const fadeUp: import("framer-motion").Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

function Section({ id, eyebrow, title, subtitle, children }: {
  id: string; eyebrow?: string; title: string; subtitle?: string; children: React.ReactNode;
}) {
  return (
    <section id={id} className="section-pad relative">
      <div className="container-page">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          variants={{ show: { transition: { staggerChildren: 0.08 } } }}
          className="mb-12 max-w-3xl"
        >
          {eyebrow && (
            <motion.p variants={fadeUp} className="mb-3 inline-flex items-center gap-2 rounded-full glass px-3 py-1 text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
              <span className="size-1.5 rounded-full bg-gradient-brand" /> {eyebrow}
            </motion.p>
          )}
          <motion.h2 variants={fadeUp} className="text-3xl font-bold sm:text-4xl md:text-5xl">
            {title}
          </motion.h2>
          {subtitle && (
            <motion.p variants={fadeUp} className="mt-4 text-base text-muted-foreground sm:text-lg">
              {subtitle}
            </motion.p>
          )}
        </motion.div>
        {children}
      </div>
    </section>
  );
}

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all ${scrolled ? "py-2" : "py-4"}`}>
      <div className="container-page">
        <nav className={`flex items-center justify-between rounded-2xl px-4 py-3 transition-all ${scrolled ? "glass-strong" : ""}`}>
          <a href="#top" className="flex items-center gap-2 font-display text-base font-bold">
            <span className="grid size-8 place-items-center rounded-lg bg-gradient-brand text-primary-foreground">MD</span>
            <span className="hidden sm:inline">Madhusudhan</span>
          </a>
          <ul className="hidden items-center gap-1 md:flex">
            {NAV.map(n => (
              <li key={n.id}>
                <a href={`#${n.id}`} className="rounded-lg px-3 py-2 text-sm text-muted-foreground transition hover:bg-white/5 hover:text-foreground">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-2">
            <a href="#contact" className="hidden rounded-lg bg-gradient-brand px-4 py-2 text-sm font-semibold text-primary-foreground transition hover:opacity-90 sm:inline-flex">
              Let's talk
            </a>
            <button
              aria-label="Toggle menu"
              onClick={() => setOpen(o => !o)}
              className="grid size-10 place-items-center rounded-lg glass md:hidden"
            >
              <span className="relative block h-3 w-4">
                <span className={`absolute left-0 top-0 h-0.5 w-4 bg-foreground transition ${open ? "translate-y-1.5 rotate-45" : ""}`} />
                <span className={`absolute bottom-0 left-0 h-0.5 w-4 bg-foreground transition ${open ? "-translate-y-1 -rotate-45" : ""}`} />
              </span>
            </button>
          </div>
        </nav>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }}
            className="mt-2 grid gap-1 rounded-2xl glass-strong p-3 md:hidden"
          >
            {NAV.map(n => (
              <a key={n.id} href={`#${n.id}`} onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm text-muted-foreground hover:bg-white/5 hover:text-foreground">
                {n.label}
              </a>
            ))}
          </motion.div>
        )}
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-32 sm:pt-40">
      <div className="absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" />
      <div className="pointer-events-none absolute -top-32 left-1/2 size-[600px] -translate-x-1/2 rounded-full bg-gradient-brand opacity-20 blur-3xl" />
      <div className="container-page relative">
        <motion.div initial="hidden" animate="show"
          variants={{ show: { transition: { staggerChildren: 0.1 } } }}
          className="mx-auto max-w-4xl text-center">
          <motion.div variants={fadeUp} className="mx-auto inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-medium text-muted-foreground">
            <span className="relative flex size-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400/60" />
              <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
            </span>
            Open to DevOps & Cloud Engineering roles
          </motion.div>
          <motion.h1 variants={fadeUp} className="mt-6 text-4xl font-bold leading-[1.05] sm:text-6xl md:text-7xl">
            Madhusudhan <span className="text-gradient">Dasari</span>
          </motion.h1>
          <motion.p variants={fadeUp} className="mx-auto mt-5 max-w-2xl font-mono text-sm text-muted-foreground sm:text-base">
            DevOps Engineer · Cloud Engineer · Full Stack Developer
          </motion.p>
          <motion.p variants={fadeUp} className="mx-auto mt-6 max-w-2xl text-lg text-foreground/85 sm:text-xl">
            Building <span className="text-gradient font-semibold">scalable cloud infrastructure</span>, automating deployments, and shipping high-performance web applications.
          </motion.p>
          <motion.div variants={fadeUp} className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <a href="#projects" className="group inline-flex items-center gap-2 rounded-xl bg-gradient-brand px-5 py-3 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/30 transition hover:-translate-y-0.5">
              View Projects <FiArrowRight className="transition group-hover:translate-x-0.5" />
            </a>
            <a href="/resume.pdf" download className="inline-flex items-center gap-2 rounded-xl glass px-5 py-3 text-sm font-semibold transition hover:bg-white/10">
              <FiDownload /> Download Resume
            </a>
            <a href="#contact" className="inline-flex items-center gap-2 rounded-xl border border-white/10 px-5 py-3 text-sm font-semibold transition hover:bg-white/5">
              Contact Me
            </a>
          </motion.div>
          <motion.div variants={fadeUp} className="mt-8 flex items-center justify-center gap-3 text-muted-foreground">
            {[
              { href: "https://github.com/", icon: FiGithub, label: "GitHub" },
              { href: "https://linkedin.com/", icon: FiLinkedin, label: "LinkedIn" },
              { href: "mailto:madhusudhan.dasari@example.com", icon: FiMail, label: "Email" },
            ].map(s => (
              <a key={s.label} href={s.href} aria-label={s.label}
                className="grid size-10 place-items-center rounded-xl glass transition hover:-translate-y-0.5 hover:text-foreground">
                <s.icon />
              </a>
            ))}
          </motion.div>
        </motion.div>

        {/* Marquee */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}
          className="mx-auto mt-20 max-w-5xl">
          <p className="mb-4 text-center text-xs uppercase tracking-[0.25em] text-muted-foreground">Tech I work with</p>
          <div className="relative overflow-hidden rounded-2xl glass py-5 [mask-image:linear-gradient(to_right,transparent,black_15%,black_85%,transparent)]">
            <motion.div
              className="flex gap-12 whitespace-nowrap text-2xl text-muted-foreground"
              animate={{ x: ["0%", "-50%"] }}
              transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
            >
              {[...Array(2)].flatMap((_, i) => [
                <FaAws key={`a${i}`} />, <SiDocker key={`d${i}`} />, <SiKubernetes key={`k${i}`} />,
                <SiTerraform key={`t${i}`} />, <SiJenkins key={`j${i}`} />, <SiHelm key={`h${i}`} />,
                <SiLinux key={`l${i}`} />, <SiReact key={`r${i}`} />, <SiPython key={`p${i}`} />,
                <SiNodedotjs key={`n${i}`} />, <SiGit key={`g${i}`} />, <FaJava key={`v${i}`} />,
              ])}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function About() {
  const points = [
    "Designing reliable cloud infrastructure on AWS",
    "Containerization with Docker & orchestration via Kubernetes",
    "Infrastructure as Code using Terraform",
    "CI/CD pipelines with Jenkins & AWS CodePipeline",
    "Full-stack web development with React & Node.js",
    "Linux administration & shell automation",
  ];
  return (
    <Section id="about" eyebrow="About me" title="Automating the boring. Scaling the rest."
      subtitle="I'm a Computer Science Engineering student turning into a DevOps engineer. I love the intersection of code, cloud, and automation — turning fragile manual processes into reproducible, observable systems."
    >
      <div className="grid gap-6 lg:grid-cols-5">
        <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}
          className="rounded-2xl glass p-6 lg:col-span-3">
          <p className="text-base leading-relaxed text-foreground/85">
            My focus is building <span className="text-gradient font-semibold">scalable, secure and well-instrumented systems</span>. I work
            with AWS, Docker, Kubernetes and Terraform to ship infrastructure that is repeatable and recoverable — and I balance that with
            modern React/Node development so I can ship the full stack end to end.
          </p>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            I care about clean Git history, useful dashboards, fast feedback loops, and infrastructure you can read like prose.
            Outside of work, I'm constantly exploring new cloud services and contributing to side projects.
          </p>
          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {[
              { k: "Role", v: "DevOps Intern" },
              { k: "Focus", v: "Cloud · CI/CD" },
              { k: "Location", v: "Andhra Pradesh, IN" },
            ].map(i => (
              <div key={i.k} className="rounded-xl border border-white/10 bg-white/5 px-4 py-3">
                <div className="text-xs uppercase tracking-wider text-muted-foreground">{i.k}</div>
                <div className="mt-1 text-sm font-medium">{i.v}</div>
              </div>
            ))}
          </div>
        </motion.div>
        <motion.ul variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}
          className="grid gap-2 rounded-2xl glass p-6 lg:col-span-2">
          {points.map(p => (
            <li key={p} className="flex items-start gap-3 rounded-lg px-3 py-2.5 text-sm transition hover:bg-white/5">
              <FiCheckCircle className="mt-0.5 shrink-0 text-[color:var(--color-brand-2)]" />
              <span>{p}</span>
            </li>
          ))}
        </motion.ul>
      </div>
    </Section>
  );
}

const SKILL_GROUPS: { title: string; icon: React.ElementType; items: string[] }[] = [
  { title: "Cloud", icon: FaAws, items: ["AWS EC2", "S3", "IAM", "VPC", "Lambda", "CloudFormation"] },
  { title: "DevOps", icon: SiDocker, items: ["Docker", "Kubernetes", "Terraform", "Helm", "Jenkins", "AWS CodePipeline", "AWS CodeBuild"] },
  { title: "Programming", icon: SiPython, items: ["JavaScript", "Python", "Java", "Bash"] },
  { title: "Frontend", icon: SiReact, items: ["React.js", "HTML5", "CSS3", "Context API", "React Router"] },
  { title: "Backend", icon: FaServer, items: ["Node.js", "REST APIs", "SQL", "NoSQL"] },
  { title: "Tools", icon: SiGit, items: ["Git", "GitHub", "Linux", "VS Code", "Postman", "Jira", "Confluence"] },
];

function Skills() {
  return (
    <Section id="skills" eyebrow="Toolbox" title="Technical skills"
      subtitle="A pragmatic mix of cloud, DevOps and full-stack tooling I reach for daily.">
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {SKILL_GROUPS.map((g, i) => (
          <motion.div key={g.title}
            initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.05 }}
            className="group relative overflow-hidden rounded-2xl glass p-6 transition hover:-translate-y-1 hover:glow-ring"
          >
            <div className="absolute -right-12 -top-12 size-40 rounded-full bg-gradient-brand opacity-0 blur-3xl transition group-hover:opacity-30" />
            <div className="relative flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="grid size-10 place-items-center rounded-xl bg-white/5 text-[color:var(--color-brand-2)]">
                  <g.icon className="text-lg" />
                </span>
                <h3 className="font-display text-lg font-semibold">{g.title}</h3>
              </div>
              <span className="font-mono text-xs text-muted-foreground">0{i + 1}</span>
            </div>
            <div className="relative mt-5 flex flex-wrap gap-2">
              {g.items.map(item => (
                <span key={item} className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 text-xs text-foreground/85">
                  {item}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

function Experience() {
  const achievements = [
    "Reduced deployment effort with automated pipelines",
    "Improved system reliability through IaC adoption",
    "Built cloud infrastructure solutions on AWS",
  ];
  const stack = ["AWS", "Linux", "Git & GitHub", "CI/CD", "Kubernetes", "Amazon EKS", "Terraform", "Agile Scrum"];
  return (
    <Section id="experience" eyebrow="Experience" title="Where I've built things"
      subtitle="Hands-on time with production-style infrastructure and team workflows.">
      <div className="relative">
        <div className="absolute left-4 top-2 bottom-2 w-px bg-gradient-to-b from-[color:var(--color-brand)] via-[color:var(--color-brand-2)] to-transparent md:left-1/2" />
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative md:grid md:grid-cols-2 md:gap-10">
          <div className="pl-12 md:pl-0 md:pr-10 md:text-right">
            <div className="absolute left-2 top-1 grid size-5 place-items-center rounded-full bg-background ring-2 ring-[color:var(--color-brand)] md:left-1/2 md:-translate-x-1/2">
              <span className="size-1.5 rounded-full bg-gradient-brand" />
            </div>
            <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Internship</p>
            <h3 className="mt-2 font-display text-2xl font-bold">DevOps Intern</h3>
            <p className="mt-1 text-base text-[color:var(--color-brand-2)]">Farm To Plate</p>
            <p className="mt-2 text-sm text-muted-foreground">Cloud infrastructure · CI/CD · Kubernetes</p>
          </div>
          <div className="mt-6 pl-12 md:mt-0 md:pl-10">
            <div className="rounded-2xl glass p-6">
              <ul className="grid gap-2 text-sm">
                {achievements.map(a => (
                  <li key={a} className="flex items-start gap-2">
                    <FiCheckCircle className="mt-0.5 shrink-0 text-[color:var(--color-brand-2)]" />
                    <span>{a}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-5 flex flex-wrap gap-2">
                {stack.map(s => (
                  <span key={s} className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 text-xs">{s}</span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </Section>
  );
}

const PROJECTS = [
  {
    title: "YouTube Clone",
    blurb: "Pixel-faithful YouTube experience with live search, dynamic UI and clean routing.",
    tags: ["React.js", "YouTube Data API", "Context API", "Responsive"],
    features: ["Video Search", "Dynamic UI", "Routing", "State Management"],
    github: "https://github.com/",
    demo: "#",
  },
  {
    title: "Real-Time YouTube Downloader",
    blurb: "Flask app that streams downloads with multi-quality options and live progress.",
    tags: ["Python", "Flask", "yt-dlp"],
    features: ["Multi-quality downloads", "Real-time progress", "Robust error handling"],
    github: "https://github.com/",
    demo: "#",
  },
  {
    title: "Image → Pencil Sketch",
    blurb: "Converts photos into hand-drawn pencil sketches using image processing.",
    tags: ["Python", "OpenCV", "NumPy"],
    features: ["Image processing", "Edge detection", "High-res optimization"],
    github: "https://github.com/",
    demo: "#",
  },
];

function Projects() {
  return (
    <Section id="projects" eyebrow="Featured work" title="Projects I'm proud of"
      subtitle="A small sample of the things I've shipped while learning the craft.">
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {PROJECTS.map((p, i) => (
          <motion.article key={p.title}
            initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.07 }}
            className="group relative flex flex-col overflow-hidden rounded-2xl glass p-6 transition hover:-translate-y-1 hover:glow-ring"
          >
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[color:var(--color-brand-2)] to-transparent opacity-0 transition group-hover:opacity-100" />
            <div className="mb-4 flex items-center justify-between">
              <span className="font-mono text-xs text-muted-foreground">/ project-{String(i + 1).padStart(2, "0")}</span>
              <span className="rounded-full border border-white/10 bg-white/[0.04] px-2 py-0.5 text-[10px] uppercase tracking-widest text-muted-foreground">Shipped</span>
            </div>
            <h3 className="font-display text-xl font-semibold">{p.title}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{p.blurb}</p>
            <ul className="mt-4 grid gap-1.5 text-sm">
              {p.features.map(f => (
                <li key={f} className="flex items-center gap-2 text-foreground/80">
                  <span className="size-1 rounded-full bg-[color:var(--color-brand-2)]" /> {f}
                </li>
              ))}
            </ul>
            <div className="mt-5 flex flex-wrap gap-1.5">
              {p.tags.map(t => (
                <span key={t} className="rounded-md border border-white/10 bg-white/[0.04] px-2 py-0.5 text-[11px] text-foreground/80">{t}</span>
              ))}
            </div>
            <div className="mt-6 flex items-center gap-2">
              <a href={p.github} className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm font-medium transition hover:bg-white/10">
                <FiGithub /> GitHub
              </a>
              <a href={p.demo} className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-gradient-brand px-3 py-2 text-sm font-semibold text-primary-foreground transition hover:opacity-90">
                <FiExternalLink /> Live
              </a>
            </div>
          </motion.article>
        ))}
      </div>

      {/* Upcoming highlight */}
      <motion.div
        initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="relative mt-8 overflow-hidden rounded-2xl border border-white/10 p-8"
        style={{ background: "linear-gradient(135deg, color-mix(in oklab, var(--color-brand) 25%, transparent), color-mix(in oklab, var(--color-brand-2) 20%, transparent))" }}
      >
        <div className="absolute -right-20 -top-20 size-72 rounded-full bg-gradient-brand opacity-30 blur-3xl" />
        <div className="relative grid gap-6 md:grid-cols-[1fr_auto] md:items-center">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-[color:var(--color-brand-2)]">Upcoming project</p>
            <h3 className="mt-2 font-display text-2xl font-bold sm:text-3xl">Eco Ride — Trajectory-Based Carpool Matching</h3>
            <p className="mt-3 max-w-2xl text-sm text-foreground/85 sm:text-base">
              A smarter carpooling system that matches riders by route trajectory rather than just origin/destination, designed to cut commute emissions at scale.
            </p>
          </div>
          <span className="inline-flex w-fit items-center gap-2 rounded-xl glass-strong px-4 py-2 text-sm font-semibold">
            In progress <FiArrowUpRight />
          </span>
        </div>
      </motion.div>
    </Section>
  );
}

function Journey() {
  const steps = [
    { label: "Linux", icon: SiLinux },
    { label: "Git", icon: SiGit },
    { label: "AWS", icon: FaAws },
    { label: "Docker", icon: SiDocker },
    { label: "Kubernetes", icon: SiKubernetes },
    { label: "Terraform", icon: SiTerraform },
    { label: "CI/CD", icon: SiJenkins },
    { label: "DevOps Engineer", icon: FaServer },
  ];
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const progress = useSpring(scrollYProgress, { stiffness: 80, damping: 20 });
  const width = useTransform(progress, [0.1, 0.9], ["0%", "100%"]);

  return (
    <Section id="journey" eyebrow="The path" title="My DevOps journey"
      subtitle="A roadmap of the skills I've built — and the engineer I'm becoming.">
      <div ref={ref} className="relative rounded-2xl glass p-6 sm:p-10">
        <div className="relative h-1 w-full overflow-hidden rounded-full bg-white/5">
          <motion.div style={{ width }} className="h-full bg-gradient-brand" />
        </div>
        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-8">
          {steps.map((s, i) => (
            <motion.div key={s.label}
              initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ delay: i * 0.06, duration: 0.4 }}
              className="group flex flex-col items-center text-center"
            >
              <div className="grid size-14 place-items-center rounded-2xl glass transition group-hover:-translate-y-1 group-hover:glow-ring">
                <s.icon className="text-xl text-[color:var(--color-brand-2)]" />
              </div>
              <p className="mt-3 text-xs font-medium">{s.label}</p>
              <p className="font-mono text-[10px] text-muted-foreground">step {i + 1}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
}

function Certifications() {
  const items = [
    { title: "AWS Learning", desc: "Core services, IAM, networking & deployment fundamentals." },
    { title: "DevOps Training", desc: "CI/CD pipelines, configuration management & monitoring." },
    { title: "Cloud Computing", desc: "Architectures, scalability and high-availability patterns." },
    { title: "Linux Administration", desc: "Shell scripting, systemd, networking & security basics." },
    { title: "Infrastructure Automation", desc: "Terraform, Helm and reproducible environments." },
  ];
  return (
    <Section id="certs" eyebrow="Continuous learning" title="Certifications & training"
      subtitle="A snapshot of the structured learning behind the toolbox.">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((c, i) => (
          <motion.div key={c.title}
            initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ delay: i * 0.05 }}
            className="rounded-2xl glass p-5 transition hover:-translate-y-1"
          >
            <div className="flex items-center gap-3">
              <span className="grid size-9 place-items-center rounded-lg bg-gradient-brand text-primary-foreground">
                <FiCheckCircle />
              </span>
              <h3 className="font-display text-base font-semibold">{c.title}</h3>
            </div>
            <p className="mt-3 text-sm text-muted-foreground">{c.desc}</p>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const start = performance.now();
    const dur = 1400;
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / dur);
      setVal(Math.round(to * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, to]);
  return <span ref={ref}>{val}{suffix}</span>;
}

function Stats() {
  const stats = [
    { label: "Projects completed", value: 12, suffix: "+" },
    { label: "Technologies learned", value: 30, suffix: "+" },
    { label: "Cloud services used", value: 15, suffix: "+" },
    { label: "GitHub repositories", value: 25, suffix: "+" },
  ];
  return (
    <section className="section-pad">
      <div className="container-page">
        <div className="grid gap-4 rounded-3xl glass-strong p-6 sm:grid-cols-2 sm:p-10 lg:grid-cols-4">
          {stats.map(s => (
            <div key={s.label} className="text-center">
              <div className="font-display text-4xl font-bold sm:text-5xl">
                <span className="text-gradient"><Counter to={s.value} suffix={s.suffix} /></span>
              </div>
              <p className="mt-2 text-sm text-muted-foreground">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [sent, setSent] = useState(false);
  return (
    <Section id="contact" eyebrow="Get in touch" title="Let's build something reliable"
      subtitle="Open to internships, DevOps & cloud roles, and interesting collaborations.">
      <div className="grid gap-6 lg:grid-cols-5">
        <div className="space-y-4 lg:col-span-2">
          {[
            { icon: FiMail, label: "Email", value: "madhusudhan.dasari@example.com", href: "mailto:madhusudhan.dasari@example.com" },
            { icon: FiLinkedin, label: "LinkedIn", value: "linkedin.com/in/madhusudhan", href: "https://linkedin.com/" },
            { icon: FiGithub, label: "GitHub", value: "github.com/madhusudhan", href: "https://github.com/" },
            { icon: FiMapPin, label: "Location", value: "Andhra Pradesh, India" },
          ].map(c => (
            <a key={c.label} href={c.href ?? "#"}
              className="flex items-center gap-4 rounded-2xl glass p-4 transition hover:-translate-y-0.5 hover:bg-white/10">
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-gradient-brand text-primary-foreground">
                <c.icon />
              </span>
              <div className="min-w-0">
                <div className="text-xs uppercase tracking-widest text-muted-foreground">{c.label}</div>
                <div className="truncate text-sm font-medium">{c.value}</div>
              </div>
            </a>
          ))}
        </div>
        <form
          onSubmit={e => { e.preventDefault(); setSent(true); }}
          className="rounded-2xl glass p-6 lg:col-span-3"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="grid gap-1.5">
              <span className="text-xs uppercase tracking-widest text-muted-foreground">Name</span>
              <input required className="rounded-lg border border-white/10 bg-white/5 px-3 py-2.5 text-sm outline-none transition focus:border-[color:var(--color-brand)] focus:bg-white/[0.07]" placeholder="Your name" />
            </label>
            <label className="grid gap-1.5">
              <span className="text-xs uppercase tracking-widest text-muted-foreground">Email</span>
              <input required type="email" className="rounded-lg border border-white/10 bg-white/5 px-3 py-2.5 text-sm outline-none transition focus:border-[color:var(--color-brand)] focus:bg-white/[0.07]" placeholder="you@company.com" />
            </label>
          </div>
          <label className="mt-4 grid gap-1.5">
            <span className="text-xs uppercase tracking-widest text-muted-foreground">Subject</span>
            <input className="rounded-lg border border-white/10 bg-white/5 px-3 py-2.5 text-sm outline-none transition focus:border-[color:var(--color-brand)] focus:bg-white/[0.07]" placeholder="What's this about?" />
          </label>
          <label className="mt-4 grid gap-1.5">
            <span className="text-xs uppercase tracking-widest text-muted-foreground">Message</span>
            <textarea required rows={5} className="resize-none rounded-lg border border-white/10 bg-white/5 px-3 py-2.5 text-sm outline-none transition focus:border-[color:var(--color-brand)] focus:bg-white/[0.07]" placeholder="Tell me a little about the role or project…" />
          </label>
          <button type="submit" className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-brand px-5 py-3 text-sm font-semibold text-primary-foreground transition hover:opacity-90 sm:w-auto">
            {sent ? (<>Sent <FiCheckCircle /></>) : (<>Send message <FiSend /></>)}
          </button>
          {sent && <p className="mt-3 text-xs text-emerald-400">Thanks! I'll get back to you shortly.</p>}
        </form>
      </div>
    </Section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-white/10 py-10">
      <div className="container-page flex flex-col items-center justify-between gap-4 text-sm text-muted-foreground sm:flex-row">
        <div className="flex items-center gap-2">
          <span className="grid size-7 place-items-center rounded-md bg-gradient-brand text-xs font-bold text-primary-foreground">MD</span>
          <span className="font-medium text-foreground">Madhusudhan Dasari</span>
          <span>· DevOps & Cloud Engineer</span>
        </div>
        <div className="flex items-center gap-3">
          <a href="https://github.com/" aria-label="GitHub" className="rounded-md p-2 transition hover:bg-white/5 hover:text-foreground"><FiGithub /></a>
          <a href="https://linkedin.com/" aria-label="LinkedIn" className="rounded-md p-2 transition hover:bg-white/5 hover:text-foreground"><FiLinkedin /></a>
          <a href="mailto:madhusudhan.dasari@example.com" aria-label="Email" className="rounded-md p-2 transition hover:bg-white/5 hover:text-foreground"><FiMail /></a>
        </div>
        <p>© {new Date().getFullYear()} Madhusudhan Dasari. All rights reserved.</p>
      </div>
    </footer>
  );
}

function Portfolio() {
  return (
    <div className="relative min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Journey />
        <Certifications />
        <Stats />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
