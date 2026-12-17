import { useEffect, useRef } from "react";
import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";

const EASE = [0.16, 1, 0.3, 1];
const MASK = { hidden: { y: "105%" }, show: { y: 0, transition: { duration: 1.1, ease: EASE } } };

/* Edit this paragraph, the scroll effect adapts to any length. */
const TEXT =
  "I'm a third-year Artificial Intelligence and Machine Learning student at Thakur College of Engineering and Technology, Mumbai. I write, wire up and debug my full-stack apps and APIs myself, from the React screen to the database. I solve DSA problems in Java on LeetCode and GeeksforGeeks, and I use Python at an intermediate level. I'm looking for a paid, part-time remote web development internship, 15 to 25 hours a week, starting January 2027.";

const WORDS = TEXT.split(" ");

function Word({ word, index, progress }) {
  const total = WORDS.length;
  const start = index / total;
  const end = Math.min(1, (index + 4) / total);
  const opacity = useTransform(progress, [start, end], [0.15, 1]);

  return (
    <motion.span style={{ opacity }} className="mr-[0.28em] inline-block">
      {word}
    </motion.span>
  );
}

function Count({ to, decimals = 0 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-15%" });
  const reduce = useReducedMotion();
  const value = useMotionValue(0);
  const text = useTransform(value, (n) => n.toFixed(decimals));

  useEffect(() => {
    if (!inView) return;
    if (reduce) value.set(to);
    else animate(value, to, { duration: 1.8, ease: EASE });
  }, [inView, reduce, to, value]);

  return <motion.span ref={ref}>{text}</motion.span>;
}

const FACTS = [
  { to: 8.85, decimals: 2, label: "CGPA at TCET" },
  { to: 4, label: "live web projects" },
  { to: 3, label: "hackathons" },
];

export default function About() {
  const textRef = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: textRef,
    offset: ["start 0.85", "end 0.5"],
  });

  return (
    <section id="about" className="bg-cream text-espresso">
      <div className="grid gap-10 px-6 py-32 md:grid-cols-[1fr_2.2fr] md:gap-16 md:px-14 md:py-48">
        <div className="self-start md:sticky md:top-32">
          <motion.h2
            initial={reduce ? false : "hidden"}
            whileInView="show"
            viewport={{ once: true, margin: "-10%" }}
            className="overflow-hidden pb-2 font-display text-[clamp(4rem,9vw,9rem)] leading-none"
          >
            <motion.span className="block" variants={MASK}>
              About
            </motion.span>
          </motion.h2>
        </div>

        <div>
          <p
            ref={textRef}
            aria-label={TEXT}
            className="font-serif text-[clamp(1.75rem,3.2vw,3rem)] leading-[1.2]"
          >
            {reduce
              ? TEXT
              : WORDS.map((w, i) => <Word key={i} word={w} index={i} progress={scrollYProgress} />)}
          </p>

          <dl className="mt-20 grid grid-cols-3 gap-6 border-t border-espresso/20 pt-8">
            {FACTS.map((f) => (
              <div key={f.label}>
                <dt className="font-display text-[clamp(2.5rem,6vw,5rem)] leading-none">
                  <Count to={f.to} decimals={f.decimals} />
                </dt>
                <dd className="mt-3 font-serif text-lg leading-snug text-bark">{f.label}</dd>
              </div>
            ))}
          </dl>

          <p className="mt-12 max-w-xl font-serif text-lg leading-relaxed text-bark">
            B.Tech in AI and ML, expected 2028. Completed Dr. Angela Yu\'s Complete Full-Stack Web Development
            Bootcamp on Udemy.
          </p>
        </div>
      </div>
    </section>
  );
}