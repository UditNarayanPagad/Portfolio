"use client";

import { useState } from "react";
import { motion, MotionConfig } from "framer-motion";
import {
  FiArrowDown,
  FiArrowUpRight,
  FiGithub,
  FiCopy,
  FiCheck,
  FiArrowUp,
  FiBox,
  FiLayers,
  FiMessageSquare,
} from "react-icons/fi";

const github = "https://github.com/UditNarayanPagad";
const email = "uditnarayanpagad@gmail.com";
const projects = [
  {
    title: "StockSync",
    repo: "StockSync",
    icon: FiBox,
    summary:
      "Track inventory across warehouses, from supplier receipts and stock reservations to transfers and customer deliveries.",
    stack: ["React", "TypeScript", "Express", "MongoDB"],
  },
  {
    title: "WorkSphere",
    repo: "workSphere",
    icon: FiLayers,
    summary:
      "Invite teammates into a workspace, assign tasks on project boards and follow progress through comments, notifications and analytics.",
    stack: ["TypeScript", "React", "Express", "MongoDB"],
  },
  {
    title: "Synchronous",
    repo: "Synchronous_chatApp",
    icon: FiMessageSquare,
    summary:
      "A real-time chat app that uses Socket.IO to deliver messages between connected users without a page refresh.",
    stack: ["Socket.IO", "Node.js", "React", "MongoDB"],
  },
];

const layers = [
  { label: "Data", tools: "MongoDB", color: "#203145", edge: "#101b28" },
  {
    label: "API",
    tools: "Node.js / Express",
    color: "#fffdf7",
    edge: "#c4c8c7",
  },
  { label: "UI", tools: "React / Next.js", color: "#ff622e", edge: "#cf3c14" },
];

function Stack() {
  const [active, select] = useState(2);
  return (
    <figure>
      <svg viewBox="0 0 480 430" aria-hidden="true">
        <defs>
          <pattern
            id="dots"
            width="17"
            height="17"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="2" cy="2" r="1" fill="#a5adb1" />
          </pattern>
          <path
            id="tile"
            d="M73 0 Q61 -7 73 -14 L226 -93 Q240 -100 254 -93 L407 -14 Q419 -7 407 0 L254 79 Q240 86 226 79Z"
          />
        </defs>
        <rect width="480" height="430" fill="url(#dots)" opacity=".65" />
        <use href="#tile" y="333" fill="#182737" opacity=".12" />
        <path
          d="M73 114V320 M407 114V320 M240 180V410"
          stroke="currentColor"
          strokeDasharray="4 5"
        />
        {layers.map(({ color, edge, label }, i) => (
          <g
            key={label}
            transform={`translate(0 ${310 - i * 92})`}
            onClick={() => select(i)}
            style={{ cursor: "pointer" }}
          >
            <motion.g
              animate={{ y: active === i ? -16 : 0 }}
              transition={{ type: "spring", stiffness: 180, damping: 15 }}
            >
              <g stroke="#182737" strokeWidth="2">
                <path
                  fill={edge}
                  d="M67 -7V15Q67 19 73 22L226 101Q240 108 254 101L407 22Q413 19 413 15V-7Z"
                />
                <use href="#tile" fill={color} />
              </g>
              <path
                d="M240 83V105L407 22Q413 19 413 15V-7L407 0Z"
                opacity=".15"
              />
              {[0, 1, 2].map((n) => (
                <circle
                  key={n}
                  cx={366 + 12 * n}
                  cy={33 - 6 * n}
                  r="3"
                  fill={active === i ? "#fff" : "#ff642e"}
                  stroke="#182737"
                />
              ))}
              {i === 2 && (
                <g
                  className="float"
                  fill="none"
                  stroke="white"
                  strokeWidth="11"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M202 -30L163 -10L202 10M278 -30L317 -10L278 10M255 -43L225 23" />
                </g>
              )}
            </motion.g>
          </g>
        ))}
      </svg>
      <figcaption>
        {layers.map(({ label }, i) => (
          <button
            key={label}
            aria-pressed={i === active}
            onClick={() => select(i)}
          >
            {label}
          </button>
        ))}
        <span aria-live="polite">{layers[active].tools}</span>
      </figcaption>
    </figure>
  );
}

export default function Page() {
  const [status, setStatus] = useState("");
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setStatus("Copied");
    } catch {
      setStatus("Select the email to copy manually");
    }
    setTimeout(() => setStatus(""), 3000);
  }
  return (
    <MotionConfig reducedMotion="user">
      <header id="top">
        <a className="mark" href="#top">
          UNP<span>.</span>
        </a>
        <nav>
          <a href="#work">Work</a>
          <a href="#about">About</a>
          <a href="#contact">
            Contact <FiArrowUpRight />
          </a>
        </nav>
      </header>
      <main>
        <section className="hero">
          <div className="intro">
            <small>Full-stack developer</small>
            <h1>
              Udit Narayan
              <br />
              Pagad<span>.</span>
            </h1>
            <p>
              I build web apps that help teams manage stock, organize work and
              stay connected in real time.
            </p>
            <div className="actions">
              <a className="primary" href="#work">
                View work <FiArrowDown />
              </a>
              <a href={github}>
                <FiGithub /> GitHub <FiArrowUpRight />
              </a>
            </div>
          </div>
          <Stack />
        </section>
        <section id="work">
          <small>01 / Portfolio</small>
          <h2>
            Selected work<span>.</span>
          </h2>
          {projects.map(({ title, repo, icon: Icon, summary, stack }) => (
            <motion.a
              className="project"
              key={repo}
              href={github + "/" + repo}
              initial={{ y: 20 }}
              whileInView={{ y: 0 }}
              viewport={{ once: true }}
            >
              <Icon className="symbol" />
              <div>
                <h3>{title}</h3>
                <p>{summary}</p>
                <div className="tags">
                  {stack.map((tool) => (
                    <span key={tool}>{tool}</span>
                  ))}
                </div>
              </div>
              <strong>
                Source <FiArrowUpRight />
              </strong>
            </motion.a>
          ))}
        </section>
        <section id="about">
          <small>02 / About me</small>
          <h2>
            From UI to API<span>.</span>
          </h2>
          <p>
            I’m Udit, a full-stack developer working with TypeScript and
            JavaScript. I use React and Next.js for interfaces, Node.js and
            Express for APIs, and MongoDB for data.
          </p>
          <p>
            I like working on problems where timing matters. In StockSync, that
            means keeping track of reserved inventory as items move between
            warehouses. In Synchronous, it means getting messages to people as
            they arrive.
          </p>
        </section>
        <section id="contact">
          <small>03 / Contact</small>
          <h2>
            Let’s talk<span>.</span>
          </h2>
          <div className="email">
            <a href={"mailto:" + email}>
              {email} <FiArrowUpRight />
            </a>
            <button aria-label="Copy email address" onClick={copyEmail}>
              {status === "Copied" ? <FiCheck /> : <FiCopy />}
            </button>
          </div>
          <div role="status">{status}</div>
        </section>
      </main>
      <footer>
        <a href={github}>
          <FiGithub /> GitHub
        </a>
        <a href="#top">
          Back to top <FiArrowUp />
        </a>
      </footer>
    </MotionConfig>
  );
}
