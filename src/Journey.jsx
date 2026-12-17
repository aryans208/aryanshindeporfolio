import { useRef } from "react";
import { motion, useReducedMotion, useScroll } from "framer-motion";

const EASE = [0.16, 1, 0.3, 1];
const NODE = { hidden: { scale: 0 }, show: { scale: 1, transition: { duration: 0.6, ease: EASE } } };
const CONTENT = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: EASE } },
};
const MASK = { hidden: { y: "105%" }, show: { y: 0, transition: { duration: 1.1, ease: EASE } } };

const ENTRIES = [
  {
    title: "B.Tech, Artificial Intelligence and Machine Learning",
    place: "Thakur College of Engineering and Technology, Mumbai",
    detail: "Third year, CGPA 8.85, graduating in 2028. I also attend the college's tech seminars.",
  },
  {
    title: "Web development intern",
    place: "Ascent Lab",
    detail: "Built and delivered Campus Cart, a full-stack web app in React and Node.js, from planning to delivery.",
  },
  {
    title: "Software team member",
    place: "Vyom Voyage, TCET college club",
    detail: "Developing flight and telemetry software for the IN-SPACe CANSAT 2026 student satellite.",
  },
  {
    title: "Hardware technician",
    place: "Vyom Voyage, earlier role",
    detail: "Researched TARS, the robot from Interstellar, and contributed to hardware for a prototype inspired by it.",
  },
  {
    title: "AWS Hackathon, Round 2",
    place: "Project: CodeLingo",
    detail: "Built a gamified platform that makes learners plan their logic before writing code.",
  },
  {
    title: "Smart India Hackathon and L.R. Tiwari College Hackathon",
    place: "Hackathons",
    detail: "Qualified through Round 2 of SIH, and took part in the inter-college hackathon at L.R. Tiwari.",
  },
  {
    title: "Full-Stack Web Development Bootcamp",
    place: "Dr. Angela Yu, Udemy, 2026",
    detail: "Completed the course and earned the certificate.",
  },
  {
    title: "School and entrance results",
    place: "MHT-CET, Class 10 and Class 12",
    detail: "96 percentile in MHT-CET, 92.20% in Class 10 and 85.6% in Class 12.",
  },
];

export default function Journey() {
  const listRef = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 0.7", "end 0.5"] });

  return (
    <section id="journey" className="bg-roast text-cream">
      <div className="grid gap-10 px-6 py-32 md:grid-cols-[1fr_2fr] md:gap-16 md:px-14 md:py-48">
        <div className="self-start md:sticky md:top-32">
          <motion.h2
            initial={reduce ? false : "hidden"}
            whileInView="show"
            viewport={{ once: true, margin: "-10%" }}
            className="overflow-hidden pb-2 font-display text-[clamp(4rem,9vw,9rem)] leading-none"
          >
            <motion.span className="block" variants={MASK}>
              Journey
            </motion.span>
          </motion.h2>
          <p className="mt-6 max-w-xs font-serif text-xl italic leading-snug text-cream/70">
            Education, practice and the events that shaped how I build.
          </p>
        </div>

        <div ref={listRef} className="relative">
          {/* the line fills as you scroll */}
          <div aria-hidden="true" className="absolute bottom-2 left-[7px] top-2 w-px bg-cream/15">
            <motion.div
              style={{ scaleY: reduce ? 1 : scrollYProgress }}
              className="h-full origin-top bg-gold"
            />
          </div>

          <ol>
            {ENTRIES.map((e) => (
              <motion.li
                key={e.title}
                initial={reduce ? false : "hidden"}
                whileInView="show"
                viewport={{ once: true, margin: "-20%" }}
                className="relative pb-16 pl-12 last:pb-0"
              >
                <motion.span
                  aria-hidden="true"
                  variants={NODE}
                  className="absolute left-0 top-2 h-[15px] w-[15px] rotate-45 bg-gold"
                />
                <motion.div variants={CONTENT}>
                  <h3 className="font-serif text-[clamp(1.75rem,3vw,2.75rem)] leading-tight">{e.title}</h3>
                  <p className="mt-2 font-serif text-lg italic text-gold">{e.place}</p>
                  <p className="mt-4 max-w-xl font-serif text-lg leading-relaxed text-cream/70">{e.detail}</p>
                </motion.div>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}