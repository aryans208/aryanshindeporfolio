import { useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

const EASE = [0.16, 1, 0.3, 1];
const MASK = { hidden: { y: "105%" }, show: { y: 0, transition: { duration: 1.1, ease: EASE } } };

/* ---------- small illustrations (swap for real screenshots when you have them) ---------- */

function WaveVisual({ items }) {
  const reduce = useReducedMotion();
  const bars = Array.from({ length: 30 }, (_, i) => ({ h: 25 + ((i * 37) % 70), d: 1.1 + ((i * 13) % 9) / 10 }));

  return (
    <div className="flex h-full w-full flex-col justify-between p-10">
      <div aria-hidden="true" className="flex h-44 items-center gap-[5px]">
        {bars.map((b, i) => (
          <motion.span
            key={i}
            className="block w-full bg-cream/80"
            style={{ height: `${b.h}%` }}
            animate={reduce ? undefined : { scaleY: [1, 0.35, 1] }}
            transition={{ duration: b.d, repeat: Infinity, ease: "easeInOut", delay: (i % 7) * 0.08 }}
          />
        ))}
      </div>
      <Steps items={items} />
    </div>
  );
}

function Steps({ items }) {
  return (
    <ul>
      {items.map((t) => (
        <li key={t} className="flex items-center gap-4 border-t border-cream/15 py-4 font-serif text-xl">
          <span aria-hidden="true" className="h-1.5 w-1.5 rotate-45 bg-gold" />
          {t}
        </li>
      ))}
    </ul>
  );
}

function StepsVisual({ items }) {
  return (
    <div className="flex h-full w-full flex-col justify-center p-10">
      <Steps items={items} />
    </div>
  );
}

/* ---------- data ---------- */

const PROJECTS = [
  {
    title: "PulseAPI",
    category: "Full-Stack & APIs",
    kind: "API monitoring and incident dashboard",
    blurb:
      "Runs scheduled health checks, stores results in MySQL, detects incidents and tracks outage duration. JWT-secured API. Monitors are managed from interactive dashboards, and status pages show each service's health at a glance.",
    tech: ["React", "Node.js", "Express", "MySQL", "node-cron", "JWT"],
    links: [{"label": "Live demo", "href": "https://pulseapi-2.onrender.com"}, {"label": "GitHub", "href": "https://github.com/aryans208/pulseapi"}],
    bg: "bg-roast",
    items: ["Scheduled checks", "Incident detection", "Status pages"],
    Visual: WaveVisual,
  },
  {
    title: "CodeLingo",
    category: "AI/ML & Hackathons",
    kind: "Gamified developer learning platform",
    blurb:
      "Thinking Lock™ keeps the editor locked until you pick an approach, defend its complexity and get AI feedback. Built for an AWS hackathon (Round 2). Hearts, streaks, leagues, learning tracks and Find the Bug challenges keep practice regular.",
    tech: ["React", "Vite", "Node.js", "Express", "MongoDB", "AWS Amplify"],
    links: [{"label": "Live demo", "href": "https://main.d2srqbduh1zy1a.amplifyapp.com"}],
    bg: "bg-cocoa",
    items: ["Choose an approach", "Justify its complexity", "Get AI feedback", "Write the code"],
    Visual: StepsVisual,
  },
  {
    title: "HireFlow",
    category: "Full-Stack & APIs",
    kind: "Full-stack job portal",
    blurb:
      "Candidates search jobs, apply and upload resumes. Recruiters post jobs and manage applications from their own dashboard. Each role has its own sign-in flow, data lives in a relational MySQL database, and the frontend and backend are deployed separately.",
    tech: ["React", "Vite", "Node.js", "Express", "MySQL"],
    links: [{"label": "Live demo", "href": "https://hireflow-frontend-dk6r.onrender.com"}, {"label": "GitHub", "href": "https://github.com/aryans208/hireflow"}],
    bg: "bg-bark",
    items: ["Candidate and recruiter sign-in", "Job search and applications", "Role-based dashboards"],
    Visual: StepsVisual,
  },
  {
    title: "KindBridge",
    category: "Full-Stack & APIs",
    kind: "NGO donation platform",
    blurb:
      "NGOs post donation needs; donors browse them and pledge support. Spring Boot REST APIs, deployed on Render. An activity dashboard tracks what is happening on the platform, and the responsive UI covers browsing needs, viewing details and managing donations.",
    tech: ["React", "Vite", "Java", "Spring Boot", "REST APIs", "H2"],
    links: [{"label": "Live demo", "href": "https://kindbridge-2.onrender.com"}, {"label": "GitHub", "href": "https://github.com/aryans208/kindbridge"}],
    bg: "bg-roast",
    items: ["NGO posts a need", "Donor pledges support", "Dashboard tracks activity"],
    Visual: StepsVisual,
  },
  {
    title: "CANSAT 2026",
    category: "Systems & Hardware",
    kind: "Vyom Voyage software team",
    blurb:
      "Building flight and telemetry software for the IN-SPACe CANSAT 2026 student satellite initiative. I work as a software team member in our college club, building the software side of the satellite.",
    tech: ["Flight software", "Telemetry"],
    links: [],
    bg: "bg-cocoa",
    items: ["Flight software", "Telemetry software"],
    Visual: StepsVisual,
  },
  {
    title: "Lunar rover",
    category: "Systems & Hardware",
    kind: "TARS-inspired prototype",
    blurb:
      "Worked as a hardware technician on early research and a partial prototype of a lunar robot inspired by TARS. The team studied how TARS from Interstellar is designed and began building a partial prototype, and I contributed on the hardware side.",
    tech: ["Hardware", "Prototyping", "Research"],
    links: [],
    bg: "bg-bark",
    items: ["Research", "Hardware prototyping"],
    Visual: StepsVisual,
  },
];

const FILTERS = ["All", ...new Set(PROJECTS.map((p) => p.category))];

/* ---------- card ---------- */

function Card({ p, index, total, progress }) {
  // while the next card slides over this one, shrink and dim it
  const isLast = index === total - 1;
  const start = isLast ? 0 : index / (total - 1);
  const end = isLast ? 1 : (index + 1) / (total - 1);
  const scale = useTransform(progress, [start, end], [1, isLast ? 1 : 0.92]);
  const dim = useTransform(progress, [start, end], [0, isLast ? 0 : 0.6]);
  const { Visual } = p;

  return (
    <div className="sticky top-0 flex h-[100svh] items-center px-4 pb-6 pt-24 md:px-10">
      <motion.article
        style={{ scale, transformOrigin: "50% 0%" }}
        className={`relative grid h-full max-h-[760px] w-full grid-cols-1 overflow-hidden text-cream md:grid-cols-[1.1fr_1fr] ${p.bg} [clip-path:polygon(0_0,calc(100%-28px)_0,100%_28px,100%_100%,0_100%)]`}
      >
        <div className="flex flex-col justify-between overflow-y-auto p-6 md:p-14">
          <div>
            <p className="font-serif text-xl italic text-gold">{p.kind}</p>
            <h3 className="mt-4 font-display text-[clamp(2.25rem,5vw,5rem)] leading-[0.95]">{p.title}</h3>
            <p className="mt-6 max-w-md font-serif text-sm leading-relaxed text-cream/75 md:text-lg">{p.blurb}</p>
          </div>

          <div>
            <ul className="flex flex-wrap gap-2">
              {p.tech.map((t) => (
                <li key={t} className="border border-cream/25 px-3 py-1 font-serif text-sm text-cream/80">
                  {t}
                </li>
              ))}
            </ul>
            <div className="mt-6 flex gap-8">
              {p.links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex items-center gap-2 border-b border-cream/40 pb-1 font-serif text-lg transition-colors hover:border-gold hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cream"
                >
                  {l.label}
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 14 14"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    aria-hidden="true"
                    className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  >
                    <path d="M3 11 11 3M4.5 3H11v6.5" />
                  </svg>
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="hidden bg-black/20 md:block">
          <Visual items={p.items} />
        </div>

        <motion.div
          aria-hidden="true"
          style={{ opacity: dim }}
          className="pointer-events-none absolute inset-0 z-10 bg-espresso"
        />
      </motion.article>
    </div>
  );
}

/* ---------- section ---------- */

export default function Projects() {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const [filter, setFilter] = useState("All");
  const shown = PROJECTS.filter((p) => filter === "All" || p.category === filter);

  return (
    <section id="projects" className="bg-cream text-espresso">
      <div className="px-6 pb-16 pt-28 md:px-14 md:pb-24 md:pt-40">
        <motion.h2
          initial={reduce ? false : "hidden"}
          whileInView="show"
          viewport={{ once: true, margin: "-10%" }}
          className="overflow-hidden pb-2 font-display text-[clamp(4rem,13vw,13rem)] leading-none"
        >
          <motion.span className="block" variants={MASK}>
            Selected work
          </motion.span>
        </motion.h2>
        <p className="mt-6 max-w-md font-serif text-xl leading-relaxed text-bark">
          Web apps, a hackathon build, and space software and hardware.
        </p>
        <div role="group" aria-label="Filter projects" className="mt-8 flex flex-wrap gap-2">
          {FILTERS.map((f) => (
            <button
              key={f}
              type="button"
              aria-pressed={filter === f}
              onClick={() => setFilter(f)}
              className={`cursor-pointer border border-espresso/30 px-4 py-2 font-serif text-base focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-espresso ${
                filter === f ? "bg-espresso text-cream" : "hover:bg-espresso/10"
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div ref={ref} className="relative">
        {shown.map((p, i) => (
          // the filter is part of the key so each card's scroll ranges reset
          <Card key={`${filter}-${p.title}`} p={p} index={i} total={shown.length} progress={scrollYProgress} />
        ))}
      </div>

      <div className="h-24 md:h-40" />
    </section>
  );
}