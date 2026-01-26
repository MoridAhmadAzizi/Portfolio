import React, { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { Calculator, CircuitBoardIcon, Code, Facebook, GitGraphIcon, LampDeskIcon, Languages, Laptop, Laptop2Icon, Mail, MapPinMinus, Phone, SearchCheck, Send, Star } from "lucide-react";
import Media from "./Media";

function cx(...classes) {
  return classes.filter(Boolean).join(" ");
}

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0 },
};

const scaleIn = {
  hidden: { opacity: 0, scale: 0.98, y: 14 },
  show: { opacity: 1, scale: 1, y: 0 },
};

function useTypewriter(words, { typeSpeed = 85, deleteSpeed = 45, delay = 1200 } = {}) {
  const [text, setText] = useState("");
  const [wordIndex, setWordIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (!words?.length) return;
    const current = words[wordIndex % words.length];

    const tick = () => {
      const next = isDeleting
        ? current.substring(0, text.length - 1)
        : current.substring(0, text.length + 1);

      setText(next);

      if (!isDeleting && next === current) {
        setTimeout(() => setIsDeleting(true), delay);
        return;
      }

      if (isDeleting && next === "") {
        setIsDeleting(false);
        setWordIndex((p) => (p + 1) % words.length);
      }
    };

    const t = setTimeout(tick, isDeleting ? deleteSpeed : typeSpeed);
    return () => clearTimeout(t);
  }, [text, isDeleting, wordIndex, words, typeSpeed, deleteSpeed, delay]);

  return text;
}

const Icon = {
  Home: (props) => (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v6H4a1 1 0 0 1-1-1v-9.5Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
    </svg>
  ),
  User: (props) => (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d="M12 12a4.5 4.5 0 1 0-4.5-4.5A4.5 4.5 0 0 0 12 12Z"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <path
        d="M4.5 21a7.5 7.5 0 0 1 15 0"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  ),
  List: (props) => (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d="M8 6h13M8 12h13M8 18h13"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M3.5 6h.5M3.5 12h.5M3.5 18h.5"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  ),
  Briefcase: (props) => (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d="M9 7V6a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v1"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <path
        d="M4 8h16a1 1 0 0 1 1 1v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9a1 1 0 0 1 1-1Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path d="M3 13h18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  ),
  Message: (props) => (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path d="M7 8h10M7 12h7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path
        d="M21 12a8 8 0 0 1-8 8H7l-4 2 1.2-3.6A8 8 0 1 1 21 12Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
    </svg>
  ),
  Menu: (props) => (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d="M4 6h16M4 12h16M4 18h16"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  ),
  X: (props) => (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d="M6 6l12 12M18 6L6 18"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  ),
  Sun: (props) => (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d="M12 18a6 6 0 1 0-6-6 6 6 0 0 0 6 6Z"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <path
        d="M12 2v2M12 20v2M4 12H2M22 12h-2M5 5l1.5 1.5M17.5 17.5 19 19M19 5l-1.5 1.5M6.5 17.5 5 19"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  ),
  Moon: (props) => (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d="M21 13.2A8.5 8.5 0 0 1 10.8 3 7.5 7.5 0 1 0 21 13.2Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
    </svg>
  ),
  Palette: (props) => (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d="M12 3a9 9 0 0 0 0 18h2.5a2.5 2.5 0 0 0 0-5H14a2 2 0 0 1 0-4h3a4 4 0 0 0 0-8h-5Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M7.5 10.5h.01M6 13.5h.01M8.5 15.5h.01"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  ),
  Search: (props) => (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d="M10.5 18a7.5 7.5 0 1 1 0-15 7.5 7.5 0 0 1 0 15Z"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <path d="M16.3 16.3 21 21" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  ),
  Link: (props) => (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d="M10 13a5 5 0 0 0 7.07 0l1.41-1.41a5 5 0 0 0-7.07-7.07L10.2 4.66"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M14 11a5 5 0 0 0-7.07 0L5.52 12.4a5 5 0 0 0 7.07 7.07l1.2-1.2"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  ),
  Github: (props) => (
    <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
    </svg>
  ),
  ChevronLeft: (props) => (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path d="M15 6 9 12l6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  ChevronRight: (props) => (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path d="m9 6 6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
};

function SectionTitle({ title, subtitle }) {
  return (
    <div className="mb-10">
      <div className="inline-block">
        <h2 className="text-3xl sm:text-4xl font-bold">{title}</h2>
        <div className="mt-3">
          <span className="block h-1 w-14 rounded bg-(--accent)" />
          <span className="mt-2 block h-1 w-8 rounded bg-(--accent)" />
        </div>
      </div>
      {subtitle && <p className="mt-4 text-sm text-(--subtext)">{subtitle}</p>}
    </div>
  );
}

function SkillCard({ title, list }) {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45 }}
      className="rounded-2xl p-6 sm:p-8"
    >
      <h3 className="text-xl font-semibold">{title}</h3>
      <div className="mt-5 space-y-4">
        {list.map((s) => (
          <div key={s.name}>
            <div className="flex items-center justify-between">
              <p className="text-sm font-semibold">{s.name}</p>
              <p className="text-xs text-(--subtext)">{s.value}%</p>
            </div>
            <div className="mt-2 h-2 rounded-full bg-(--muted) overflow-hidden">
              <div className="h-full rounded-full bg-(--accent)" style={{ width: `${s.value}%` }} />
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

function TimelineCard({ title, items }) {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45 }}
      className="rounded-2xl border border-(--border) bg-(--panel) p-6 sm:p-8 shadow-soft"
    >
      <h3 className="text-xl font-semibold">{title}</h3>

      <div className="mt-6 relative pl-6">
        <div className="absolute left-2 top-0 bottom-0 w-0.5 bg-(--accent) opacity-80" />
        <div className="space-y-6">
          {items.map((it, idx) => (
            <div key={`${it.title}-${idx}`} className="relative">
              <div className="absolute -left-5 top-1.5 h-3 w-3 rounded-full bg-(--accent)" />
              <p className="text-xs text-(--subtext)">{it.date}</p>
              <h4 className="mt-1 font-semibold">{it.title}</h4>
              <p className="mt-2 text-sm text-(--subtext) leading-relaxed text-justify">{it.text}</p>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

function Input({ label, value, onChange, placeholder, type = "text", required }) {
  return (
    <div>
      <label className="block text-sm font-semibold mb-2">{label}</label>
      <input
        type={type}
        value={value}
        required={required}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className={cx(
          "w-full rounded-xl border bg-(--input-bg) px-4 py-3 text-(--text) placeholder:text-(--placeholder) outline-none transition",
          "border-(--border-strong) focus:border-(--accent) focus:ring-2 focus:ring-(--accent)/30"
        )}
      />
    </div>
  );
}

function SidebarContent({ activeId, sections, onNav, onCopy, mobileClose }) {
  return (
    <div className="relative h-full w-full">
      <div className="mt-2">
        <div className="relative inline-block logoFrame px-5 py-3">
          <button onClick={() => onNav("home")} className="text-2xl font-semibold tracking-[0.25em] text-(--text) ">
            <span className="accent text-3xl font-bold font-['clicker']">
              H
            </span>
            yfarest
          </button>
        </div>
      </div>
      <Media />

      <nav className="mt-10">
        <ul className="space-y-2">
          {sections.map((s) => {
            const SIcon = s.icon;
            const active = activeId === s.id;
            return (
              <li key={s.id}>
                <button
                  onClick={() => onNav(s.id)}
                  className={cx(
                    "w-full flex items-center gap-3 rounded-lg px-3 py-1.5 text-left border transition",
                    active ? "bg-(--soft) border-(--border)" : "border-transparent hover:bg-(--soft) hover:border-(--border)"
                  )}
                >
                  <span className={cx("h-5 w-5", active ? "text-(--accent)" : "text-(--text)")}>
                    <SIcon className="h-5 w-5" />
                  </span>
                  <span className={cx("text-lg font-semibold", active ? "text-(--accent)" : "text-(--text)")}>
                    {s.label}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </nav>



      {mobileClose && (
        <button
          onClick={mobileClose}
          className="mt-6 w-full rounded-xl border border-(--border) bg-(--soft) px-4 py-3 text-sm hover:opacity-90 transition"
        >
          Close
        </button>
      )}
    </div>
  );
}

function PortfolioControls({ categories, selected, onSelect, query, setQuery, resultCount }) {
  return (
    <div className="mb-8 flex flex-col gap-4">
      <div className="flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between">
        <div className="relative w-full sm:max-w-md">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-(--subtext)">
            <Icon.Search className="h-5 w-5" />
          </span>
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search projects (title, tech, category...)"
            className={cx(
              "w-full rounded-xl border bg-(--input-bg) pl-11 pr-4 py-3 text-sm text-(--text) outline-none transition",
              "border-(--border-strong) placeholder:text-(--placeholder)",
              "focus:border-(--accent) border-2"
            )}
          />
        </div>

      </div>

      <div className="flex flex-wrap gap-2">
        {categories.map((c) => {
          const active = c === selected;
          return (
            <button
              key={c}
              onClick={() => onSelect(c)}
              className={cx(
                "rounded-full border px-4 py-2 text-xs font-semibold transition",
                active
                  ? "border-transparent bg-(--accent) text-white shadow-[0_12px_30px_rgba(0,0,0,.18)]"
                  : "border-(--border) bg-(--soft) text-(--text) hover:opacity-90"
              )}
            >
              {c}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function ProjectModal({ project, onClose }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (!project) return;
    setIndex(0);

    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [project]);

  if (!project) return null;

  const images = project.images?.length ? project.images : [project.img];
  const next = () => setIndex((p) => (p + 1) % images.length);
  const prev = () => setIndex((p) => (p - 1 + images.length) % images.length);

  const openLink = (url, label) => {
    if (!url) {
      toast.error(`${label} link not available`);
      return;
    }
    window.open(url, "_blank", "noopener,noreferrer");
    toast.info(`Opening ${label}...`);
  };

  return (
    <motion.div
      className="fixed inset-0 z-80 flex items-center justify-center px-4 py-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      aria-modal="true"
      role="dialog"
    >
      <div className="absolute inset-0 bg-black/70" onClick={onClose} />

      <motion.div
        variants={scaleIn}
        initial="hidden"
        animate="show"
        exit="hidden"
        transition={{ duration: 0.22, ease: "easeOut" }}
        className="relative z-10 w-full max-w-5xl overflow-hidden rounded-2xl border border-(--border) bg-(--panel) shadow-soft"
      >
        <div className="flex items-start justify-between gap-4 border-b border-(--border) px-5 sm:px-7 py-5">
          <div>
            <h3 className="text-xl sm:text-2xl font-semibold">{project.title}</h3>
            <p className="mt-1 text-sm text-(--subtext)">{project.subtitle}</p>
          </div>

          <button
            onClick={onClose}
            className="rounded-xl border border-(--border) bg-(--soft) p-2 hover:opacity-90 transition"
            aria-label="Close modal"
          >
            <Icon.X className="h-5 w-5" />
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 px-5 sm:px-7 py-6">
          <div className="lg:col-span-7">
            <div className="relative overflow-hidden rounded-lg border border-(--border) bg-(--soft)">
              <div className="absolute inset-0 bg-linear-to-t from-black/40 via-black/0 to-transparent pointer-events-none" />

              <AnimatePresence mode="wait">
                <motion.img
                  key={images[index]}
                  src={images[index]}
                  alt={`${project.title} screenshot ${index + 1}`}
                  initial={{ opacity: 0, scale: 1.01 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.99 }}
                  transition={{ duration: 0.18 }}
                  className="h-[230px] sm:h-[330px] w-full object-cover"
                />
              </AnimatePresence>

              {images.length > 1 && (
                <>
                  <button
                    onClick={prev}
                    className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full border border-white/15 bg-black/35 p-2 hover:bg-black/50 transition"
                    aria-label="Previous"
                  >
                    <Icon.ChevronLeft className="h-6 w-6 text-white" />
                  </button>

                  <button
                    onClick={next}
                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full border border-white/15 bg-black/35 p-2 hover:bg-black/50 transition"
                    aria-label="Next"
                  >
                    <Icon.ChevronRight className="h-6 w-6 text-white" />
                  </button>
                </>
              )}

              {images.length > 1 && (
                <div className="absolute bottom-3 right-3 rounded-full border border-white/15 bg-black/35 px-3 py-1 text-xs text-white">
                  {index + 1} / {images.length}
                </div>
              )}
            </div>

            {images.length > 1 && (
              <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
                {images.map((src, i) => {
                  const active = i === index;
                  return (
                    <button
                      key={src + i}
                      onClick={() => setIndex(i)}
                      className={cx(
                        "relative h-14 w-20 shrink-0 overflow-hidden rounded-xl border transition",
                        active ? "border-(--accent) shadow-[0_0_0_2px_rgba(0,0,0,0.05)]" : "border-(--border) hover:opacity-90"
                      )}
                      aria-label={`Thumbnail ${i + 1}`}
                    >
                      <img
                        src={src}
                        alt="thumbnail"
                        className="h-full w-full object-cover  opacity-95"
                    
                      />
                      {active && <span className="absolute inset-0 ring-2 ring-(--accent)" />}
                    </button>
                  );
                })}
              </div>
            )}

            <div className="mt-4 flex flex-wrap gap-2">
              {(project.stack || []).map((t) => (
                <span key={t} className="rounded-full border border-(--border) bg-(--soft) px-3 py-1 text-xs text-(--subtext)">
                  {t}
                </span>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <h4 className="text-base font-semibold">About this project</h4>
            <p className="mt-2 text-sm text-(--subtext) leading-relaxed text-justify">{project.description}</p>

            <div className="mt-5 rounded-2xl border border-(--border) bg-(--soft) p-4">
              <h5 className="text-sm font-semibold">Key Features</h5>
              <ul className="mt-3 space-y-2 text-sm text-(--subtext)">
                {(project.features || []).map((f) => (
                  <li key={f} className="flex gap-2">
                    <span className="mt-1.5 h-2 w-2 rounded-full bg-(--accent) shrink-0" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-5 flex flex-wrap gap-3">
              <button
                onClick={() => openLink(project.live, "Live Demo")}
                className="btn-accent inline-flex items-center gap-2 px-6 py-3 text-white font-semibold text-sm"
              >
                <Icon.Link className="h-5 w-5" />
                Live Demo
              </button>

              <button
                onClick={() => openLink(project.github, "GitHub")}
                className="inline-flex items-center gap-2 rounded-full border border-(--border) bg-(--soft) px-6 py-3 text-sm font-semibold hover:opacity-90 transition"
              >
                <Icon.Github className="h-5 w-5" />
                GitHub Repo
              </button>
            </div>

            <p className="mt-3 text-xs text-(--subtext)">
              Tip: Press <span className="text-(--accent) font-semibold">ESC</span> to close,{" "}
              <span className="text-(--accent) font-semibold">← →</span> to navigate.
            </p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

/**
 * ✅ Top Right Buttons + Palette Panel
 * - closes on outside click
 * - better UI and glow
 */
function TopRightControls({ dark, onToggleMode, paletteOpen, setPaletteOpen, palette, accent, onAccent }) {
  const panelRef = useRef(null);

  // ✅ Click outside to close palette panel
  useEffect(() => {
    if (!paletteOpen) return;

    const onDown = (e) => {
      const panel = panelRef.current;
      if (!panel) return;

      // if click is outside the panel, close it
      if (!panel.contains(e.target)) setPaletteOpen(false);
    };

    window.addEventListener("mousedown", onDown);
    return () => window.removeEventListener("mousedown", onDown);
  }, [paletteOpen, setPaletteOpen]);

  return (
    <>
      <div className="fixed top-3 right-4 z-70 flex  items-center gap-2">
        {/* Mode Button */}
        <button
          onClick={onToggleMode}
          className={cx(
            "rounded-full border border-(--border) bg-(--panel)/90 backdrop-blur p-2 shadow-soft transition",
            "hover:shadow-[0_10px_30px_rgba(0,0,0,.18)] hover:-translate-y-px"
          )}
          aria-label="Toggle mode"
          title="Toggle mode"
        >
          <div className="flex items-center gap-2 text-sm font-semibold">
            {dark ? <Icon.Sun className="h-5 w-5" /> : <Icon.Moon className="h-5 w-5" />}
          </div>
        </button>

        {/* Palette Button */}
        <button
          onClick={() => setPaletteOpen((p) => !p)}
          className={cx(
            "rounded-full border border-(--border) bg-(--panel)/90 backdrop-blur p-2 shadow-soft transition",
            "hover:shadow-[0_10px_30px_rgba(0,0,0,.18)] hover:-translate-y-px"
          )}
          aria-label="Theme colors"
          title="Theme colors"
        >
          <div className="flex items-center gap-2 text-sm font-semibold">
            <Icon.Palette className="h-5 w-5" />
          </div>
        </button>
      </div>

      <AnimatePresence>
        {paletteOpen && (
          <motion.div
            ref={panelRef}
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.18 }}
            className="fixed top-16 right-4 z-70 w-[250px] rounded-xl border border-(--border) bg-(--panel)/95 backdrop-blur p-4 shadow-soft"
          >
            <div className="flex items-center justify-between">
              <p className="text-sm font-semibold">Theme Colors</p>
              <button
                onClick={() => setPaletteOpen(false)}
                className="rounded-lg border border-(--border) bg-(--soft) p-1.5 hover:opacity-90 transition"
                aria-label="Close palette"
              >
                <Icon.X className="h-4 w-4" />
              </button>
            </div>
            <div className="mt-3 grid grid-cols-5 gap-2">
              {palette.map((p) => {
                const active = p.value === accent;
                return (
                  <button
                    key={p.name}
                    onClick={() => onAccent(p.value)}
                    className={cx(
                      "relative h-9 w-9 rounded-full border transition hover:scale-105",
                      active ? "border-transparent" : "border-(--border)"
                    )}
                    style={{ background: p.value }}
                    aria-label={p.name}
                    title={p.value}
                  >
                    {active && (
                      <>
                        <span className="absolute inset-0 rounded-full ring-2 ring-(--accent)" />
                        <span className="absolute -inset-1 rounded-full opacity-40 blur-xs" style={{ background: p.value }} />
                      </>
                    )}
                  </button>
                );
              })}
            </div>

          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default function App() {
  // ✅ Palette
  const palette = useMemo(
    () => [
      { name: "color-1", value: "#ec1839" },
      { name: "color-2", value: "#fa5b0f" },
      { name: "color-3", value: "#37b182" },
      { name: "color-4", value: "#1854b4" },
      { name: "color-5", value: "#f021b2" },
    ],
    []
  );

  // ✅ Default mode: LIGHT
  const [dark, setDark] = useState(false);

  // ✅ Accent default
  const [accent, setAccent] = useState(palette[0].value);

  // ✅ Load theme from localStorage on first render
  useEffect(() => {
    try {
      const savedMode = localStorage.getItem("portfolio_mode");
      const savedAccent = localStorage.getItem("portfolio_accent");

      if (savedMode === "dark") setDark(true);
      if (savedMode === "light") setDark(false);

      if (savedAccent) setAccent(savedAccent);
    } catch {
      // ignore
    }
  }, []);

  // ✅ Save theme to localStorage
  useEffect(() => {
    try {
      localStorage.setItem("portfolio_mode", dark ? "dark" : "light");
    } catch {
      // ignore
    }
  }, [dark]);

  // ✅ Save accent to localStorage
  useEffect(() => {
    try {
      localStorage.setItem("portfolio_accent", accent);
    } catch {
      // ignore
    }
  }, [accent]);

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);

  const typeText = useTypewriter(["Web Designer", "Graphic Designer"], {
    typeSpeed: 85,
    deleteSpeed: 45,
    delay: 1200,
  });

  const sections = useMemo(
    () => [
      { id: "home", label: "Home", icon: Icon.Home },
      { id: "about", label: "About", icon: Icon.User },
      { id: "services", label: "Services", icon: Icon.List },
      { id: "portfolio", label: "Portfolio", icon: Icon.Briefcase },
      { id: "contact", label: "Contact", icon: Icon.Message },
    ],
    []
  );

  const [activeId, setActiveId] = useState("home");

  const projects = useMemo(
    () => [
      {
        id: "p1",
        title: "Student Submiting System",
        subtitle: "Created with React and Tailwind CSS",
        category: "Web",
        img: "/assets/images/Ramin.PNG",
        images: ["/assets/images/Ramin.PNG"],
        live: "https://student-manager.pages.dev/",
        github: "",
        stack: ["React JS", "Tailwind CSS", "Supabase"],
        description:
          "This is a private application used by a teacher to have the information of those students who graduted from university ",
        features: ["Fully responsive layout", "Clean sections and spacing", "Fast loading simple UI", "Export XLSX"],
      },
      {
        id: "p2",
        title: "School project",
        subtitle: "Create by HTML , CSS and Vanilla JS",
        category: "Web",
        img: "/assets/images/school.PNG",
        images: ["/assets/images/school-1.PNG","/assets/images/school.PNG", "/assets/images/school-2.PNG", "/assets/images/school-3.PNG"],
        live: "https://enqalab.netlify.app/",
        github: "",
        stack: ["HTML", "CSS", "JavaScript"],
        description:
          "A full responisve website for one of the best school in Herat for showing its all achivements and its activities plus other things.",
        features: ["Modern web theme UI", "Hero section + call to action", "Section-based layout", "Mobile friendly"],
      },
      {
        id: "p3",
        title: "CV Builder",
        subtitle: "Create with React and CSS",
        category: "Web",
        img: "/assets/images/Cv.PNG",
        images: ["/assets/images/Cv.PNG","/assets/images/cv-1.PNG","/assets/images/cv-2.PNG"],
        live: "https://moridahmad-portfolio.netlify.app/Portfolios/Multi%20Picture/Pic_1/index.html",
        github: "",
        stack: ["React", "CSS","React to PDF"],
        description:
          "A website built to take the information of user and then within sec gives a clean Resume.",
        features: ["Clean Export", "Readable typography", "Responsive grid", "Professional layout"],
      },
      {
        id: "p4",
        title: "Department website",
        subtitle: "Create with React , tailwind CSS and frame motion",
        category: "Web",
        img: "/assets/images/uni.PNG",
        images: ["/assets/images/uni-1.PNG","/assets/images/uni-2.PNG","/assets/images/un-4.PNG","/assets/images/uni.PNG"],
        live: "https://moridahmad-portfolio.netlify.app/Portfolios/Multi%20Picture/Pic_1/index.html",
        github: "",
        stack: ["React", "CSS","Frame motion","React to PDF","PostgreSQL","Node JS","Express JS","Firebase"],
        description:
          "Still under work",
        features: ["Clean Export", "Readable typography", "Responsive grid", "Professional layout","Stylish Transition"],
      },
      {
        id: "p5",
        title: "Mobile Appliation",
        subtitle: "Create with Flutter,Object Box and firebase",
        category: "Mobile App",
        img: "/assets/images/app.png",
        images: ["/assets/images/app-1.png","/assets/images/app.png"],
        live: "https://moridahmad-portfolio.netlify.app/Portfolios/Multi%20Picture/Pic_1/index.html",
        github: "",
        stack: ["Flutter", "FireStore","Object Box","Cubit"],
        description:
          "Still under work",
        features: ["Clean UI", "Readable typography", "Responsive grid", "Professional layout","Varient Sign in method","Safe data storage"],
      },
    ],
    []
  );

  const categories = useMemo(() => {
    const unique = Array.from(new Set(projects.map((p) => p.category)));
    return ["All", ...unique];
  }, [projects]);

  const [selectedCategory, setSelectedCategory] = useState("All");
  const [query, setQuery] = useState("");
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((p) => {
      const matchCategory = selectedCategory === "All" || p.category === selectedCategory;
      if (!q) return matchCategory;

      const haystack = [p.title, p.subtitle, p.category, ...(p.stack || []), p.description, ...(p.features || [])]
        .join(" ")
        .toLowerCase();

      return matchCategory && haystack.includes(q);
    });
  }, [projects, selectedCategory, query]);

  const skillsLeft = useMemo(
    () => [
      { name: "CSS", value: 76 },
      { name: "HTML", value: 90 },
      { name: "JavaScript", value: 40 },
      {name: "React Vite", value: 70},
      {name: "Tailwind CSS", value: 80},
      {name: "Flutter", value: 50},
      {name: "PosgreSQL", value: 80},
            { name: "ICDL", value: 85 },



    ],
    []
  );

  const skillsRight = useMemo(
    () => [
      { name: "Illustrator", value: 60 },
      { name: "QuickBooks", value: 80 },
      { name: "ZohoBooks", value: 70 },
      { name: "English", value: 80 },
      { name: "PhotoShop", value: 70 },
      { name: "Corel Draw", value: 75 },
      {name: "Firebase", value: 40},
      {name: "Supabase", value: 60},
    ],
    []
  );

  const education = useMemo(
    () => [
      {
        date: "2019 - 2024",
        title: "English Journey",
        text: "Completed courses including Speak Now, Intercom and Top Notch to improve speaking, listening, pronunciation, grammar, and conversational confidence.",
      },
      {
        date: "2024/01/15 - 2024/05/30",
        title: "ICDL",
        text: "Completed training in computer fundamentals, MS Office, file organization, and internet usage for modern office environments.",
      },
      {
        date: "2024/11/12 - 2025/01/11",
        title: "Graphic Design",
        text: "Learned design principles using Photoshop, CorelDRAW and Illustrator with a focus on branding, layout, and visual storytelling.",
      },
      {
        date: "2025/06/12 - 2025/08/01",
        title: "Accountant",
        text: "Hands-on experience with QuickBooks and Zoho Books managing invoices, expenses, and reports while automating daily accounting tasks.",
      },
      {
        date: "2025/07/21 - Ongoing",
        title: "Full Stack Course (Ongoing)",
        text: "Improving skills beyond basics with deeper study of JavaScript and upcoming backend + frameworks.",
      },
    ],
    []
  );

  const experience = useMemo(
    () => [
      {
        date: "2025/06/12 - Ongoing",
        title: "Motmain Market",
        text: "Handling daily financial transactions and bookkeeping with transparency and responsibility; focusing on sincerity and long-term value.",
      },
      {
        date: "2024/11/12 - 2025/03/05",
        title: "Maharat Printing Press",
        text: "Designed flyers, posters, and promotional materials under deadlines while maintaining creativity and accuracy.",
      },
      {
        date: "2022/03/12 - Ongoing",
        title: "Nab Azhar TOEFL House & Andisha Tawana",
        text: "Teaching English for beginner/intermediate learners with interactive methods; emphasizing speaking confidence and practical grammar.",
      },
      {
        date: "2025/06/25 - Ongoing",
        title: "Coding Team",
        text: "Contributed to multiple projects, improved teamwork, communication, time management, and real-world problem solving.",
      },
    ],
    []
  );

  const services = useMemo(
    () => [
      { title: "Accountant", desc: "Creating company files for different industries using QuickBooks and Zoho Books.", icon: <Calculator size={30} /> },
      { title: "General Computer Skills", desc: "Creating professional CVs, slides, databases in Excel/Access and more.", icon: <Laptop2Icon size={30}/> },
      { title: "Graphic Design", desc: "UI design, business card design, packaging, posters, book covers, and more.", icon: <GitGraphIcon size={30}/> },
      { title: "Web Design", desc: "Designing user-friendly and fully responsive UI for modern websites.", icon: <Code size={30}/> },
      { title: "Research Support", desc: "Gathering and organizing information to support writing and documentation.", icon:<LampDeskIcon size={30}/> },
      { title: "English Language Instructor", desc: "Structured learning paths to help students improve language skills.", icon: <Languages size={30}/> },
    ],
    []
  );

  const contactInfo = useMemo(
    () => [
      { title: "Call Us On", value: "+93 773 412 021",icon: <Phone size={22} className="mb-3 text-(--accent)"/> },
      { title: "Location", value: "Afghanistan, Herat", icon: <MapPinMinus size={22} className="mb-3 text-(--accent)"/> },
      { title: "Email", value: "moridahmad.876@gmail.com", icon: <Mail size={22} className="mb-3 text-(--accent)"/> },
      { title: "Telegram", value: "@Morid001",icon: <Send size={22} className="mb-3 text-(--accent)"  /> },
    ],
    []
  );

  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [sending, setSending] = useState(false);

  // IntersectionObserver
  useEffect(() => {
    const ids = sections.map((s) => s.id);
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean);

    const obs = new IntersectionObserver(
      (entries) => {
        const top = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => (b.intersectionRatio || 0) - (a.intersectionRatio || 0))[0];
        if (top?.target?.id) setActiveId(top.target.id);
      },
      { threshold: [0.2, 0.35, 0.5, 0.65] }
    );

    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, [sections]);

  useEffect(() => {
    const handler = () => {
      if (window.innerWidth >= 1024) setSidebarOpen(false);
    };
    window.addEventListener("resize", handler);
    return () => window.removeEventListener("resize", handler);
  }, []);

  // close palette on scroll
  useEffect(() => {
    const onScroll = () => setPaletteOpen(false);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: "smooth", block: "start" });
    setSidebarOpen(false);
  };

  const onToggleTheme = () => {
    setDark((p) => !p);
  };

  const onChangeAccent = (color) => {
    setAccent(color);
  };

  const copyToClipboard = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
      toast.success("Copied to clipboard.");
    } catch {
      toast.error("Copy failed. Please copy manually.");
    }
  };

  const submitContact = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.subject || !form.message) {
      toast.error("Please fill all fields.");
      return;
    }

    setSending(true);
    try {
      const endpoint = "https://formspree.io/f/xgvznglp";
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name: form.name,
          _replyto: form.email,
          subject: form.subject,
          message: form.message,
        }),
      });

      if (!res.ok) {
        toast.error("Message not sent. Please try again.");
        return;
      }

      toast.success("Message sent successfully!");
      setForm({ name: "", email: "", subject: "", message: "" });
    } catch {
      toast.error("Network error. Please try again.");
    } finally {
      setSending(false);
    }
  };

  /**
   * ✅ Better UI Variables:
   * - border stronger in light mode
   * - inputs are clearer in light mode
   */
  const pageStyle = useMemo(() => {
    if (!dark) {
      // LIGHT MODE
      return {
        "--accent": accent,
        "--bg": "#f6f7fb",
        "--panel": "#ffffff",
        "--soft": "rgba(15,23,42,0.04)",
        "--muted": "rgba(15,23,42,0.08)",
        "--text": "#0f172a",
        "--subtext": "#334155",
        "--placeholder": "rgba(15,23,42,0.45)",
        "--border": "rgba(15,23,42,0.10)",
        "--border-strong": "rgba(15,23,42,0.20)",
        "--input-bg": "#ffffff",
      };
    }

    // DARK MODE
    return {
      "--accent": accent,
      "--bg": "#151515",
      "--panel": "#222222",
      "--soft": "rgba(255,255,255,0.05)",
      "--muted": "#393939",
      "--text": "#ffffff",
      "--subtext": "#e9e9e9",
      "--placeholder": "rgba(255,255,255,0.45)",
      "--border": "rgba(255,255,255,0.08)",
      "--border-strong": "rgba(255,255,255,0.14)",
      "--input-bg": "rgba(255,255,255,0.04)",
    };
  }, [accent, dark]);

  return (
    <div style={pageStyle} className="min-h-screen w-full bg-(--bg) text-(--text)">
      <style>{`
        html { scroll-behavior: smooth; }
        .accent { color: var(--accent); }
        .shadow-soft { box-shadow: 0 0 20px rgba(48,46,77,0.12); }

        .btn-accent{
          background: var(--accent);
          border-radius: 999px;
          transition: transform .2s ease, opacity .2s ease, box-shadow .2s ease;
          box-shadow: 0 10px 30px rgba(0,0,0,.20);
        }
        .btn-accent:hover { transform: translateY(-1px) scale(1.02); opacity: .97; }

        .logoFrame::before {
          content:"";
          position:absolute;
          width:20px;height:20px;
          left:0;bottom:0;
          border-left:5px solid var(--accent);
          border-bottom:5px solid var(--accent);
        }
        .logoFrame::after {
          content:"";
          position:absolute;
          width:20px;height:20px;
          right:0;top:0;
          border-right:5px solid var(--accent);
          border-top:5px solid var(--accent);
        }

        .photoFrame::before{
          content:"";
          position:absolute;
          width:80px;height:80px;
          left:-30px;top:-32px;
          border-left:10px solid var(--accent);
          border-top:10px solid var(--accent);
        }
        .photoFrame::after{
          content:"";
          position:absolute;
          width:80px;height:80px;
          right:-30px;bottom:-32px;
          border-right:10px solid var(--accent);
          border-bottom:10px solid var(--accent);
        }
      `}</style>

      <ToastContainer position="top-right" autoClose={2200} newestOnTop theme={dark ? "dark" : "light"} />

      {/* ✅ TOP RIGHT Controls */}
      <TopRightControls
        dark={dark}
        onToggleMode={() => {
          onToggleTheme();
          setPaletteOpen(false);
        }}
        paletteOpen={paletteOpen}
        setPaletteOpen={setPaletteOpen}
        palette={palette}
        accent={accent}
        onAccent={onChangeAccent}
      />

      {/* Mobile Top bar */}
      <div className="lg:hidden sticky top-0 z-50 border-b border-(--border) bg-(--panel)/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <button
            onClick={() => setSidebarOpen((p) => !p)}
            className="inline-flex items-center gap-2 rounded-lg border border-(--border) bg-(--soft) px-3 py-2 text-sm"
          >
            {sidebarOpen ? <Icon.X className="h-5 w-5" /> : <Icon.Menu className="h-5 w-5" />}
            Menu
          </button>
        </div>
      </div>

      <div className="mx-auto flex max-w-[1400px]">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:flex w-[250px] text-center shrink-0 border-r border-(--border) bg-(--panel) fixed left-0 top-0 h-screen px-6 py-8">
          <SidebarContent activeId={activeId} sections={sections} onNav={scrollTo} onCopy={copyToClipboard} />
        </aside>

        {/* Mobile Sidebar */}
        <AnimatePresence>
          {sidebarOpen && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="lg:hidden fixed inset-0 z-60">
              <div className="absolute inset-0 bg-black/60" onClick={() => setSidebarOpen(false)} />
              <motion.aside
                initial={{ x: -320 }}
                animate={{ x: 0 }}
                exit={{ x: -320 }}
                transition={{ type: "spring", stiffness: 260, damping: 28 }}
                className="absolute left-0 top-0 h-full w-[300px] bg-(--panel) border-r border-(--border) p-6"
              >
                <SidebarContent
                  activeId={activeId}
                  sections={sections}
                  onNav={scrollTo}
                  onCopy={copyToClipboard}
                  mobileClose={() => setSidebarOpen(false)}
                />
              </motion.aside>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Main */}
        <main className="w-full lg:pl-[270px]">
          {/* HOME */}
          <section id="home" className="min-h-screen px-4 sm:px-6 lg:px-10">
            <div className="mx-auto max-w-6xl pt-16 pb-20">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                <motion.div
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.55 }}
                  className="lg:col-span-7"
                >
                  <h3 className="text-2xl sm:text-3xl font-semibold">
                    Hello, my name is{" "}
                    <span className="accent font-semibold" style={{ fontFamily: "'Clicker Script', cursive" }}>
                      Morid Ahmad Azizi
                    </span>
                  </h3>

                  <h3 className="mt-4 text-2xl sm:text-3xl font-semibold">
                    I&apos;m a <span className="accent">{typeText}</span>
                    <span className="ml-1 opacity-70">|</span>
                  </h3>

                  <p className="mt-5 text-base sm:text-lg text-(--subtext) leading-relaxed">
                    I am a web designer with extensive experience for over 2 years. My expertise is to create web
                    design, graphic design, and many more...
                  </p>

                  <div className="mt-8 mb-8 flex flex-wrap items-center gap-3">
                    <a
                      href="https://mail.google.com/mail/?view=cm&fs=1&to=moridahmad.876@gmail.com&su=Hiring%20Inquiry&body=Hi%20Morid%20Ahmad,%0AI%E2%80%99m%20interested%20in%20working%20with%20you."
                      target="_blank"
                      rel="noreferrer"
                      className="btn-accent px-7 py-3 text-white font-semibold text-lg"
                      onClick={() => toast.info("Opening email...")}
                    >
                      Hire Me
                    </a>

                    <button
                      onClick={() => copyToClipboard("moridahmad.876@gmail.com")}
                      className="rounded-full border border-(--border) bg-(--soft) px-7 py-3 text-(--text) font-semibold text-lg hover:opacity-90 transition"
                    >
                      Copy Email
                    </button>
                  </div>
                </motion.div>

                <motion.div
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.6, delay: 0.05 }}
                  className="lg:col-span-5 relative"
                >
                  <div className="photoFrame relative mx-auto w-[260px] sm:w-[320px]">
                    <div className="rounded-lg overflow-hidden border border-(--border) bg-(--soft)">
                      <img
                        src="/Image.jpg"
                        alt="Morid Ahmad Azizi"
                        className="h-[350px] sm:h-[420px] w-full object-cover"
                        onError={(e) => {
                          e.currentTarget.src =
                            "/Image.jpg";
                        }}
                      />
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </section>

          {/* ABOUT */}
          <section id="about" className="min-h-screen px-4 sm:px-6 lg:px-10">
            <div className="mx-auto max-w-6xl pt-16 pb-20">
              <SectionTitle title="About Me" />

              <div className="grid grid-cols-1 gap-8">
                <motion.div
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.55 }}
                  className="rounded-2xl p-6 sm:p-8 "
                >
                  <h3 className="text-xl sm:text-2xl font-semibold">
                    I&apos;m Morid Ahmad Azizi and <span className="accent">Web Developer</span>
                  </h3>

                  <p className="mt-4 text-(--subtext) leading-relaxed">
                    I&apos;m a 17-year-old tech enthusiast and creative learner from Afghanistan. With a strong passion
                    for both design and technology, I’ve built skills including HTML, CSS, JavaScript, QuickBooks,
                    Zoho Books, and the full Adobe Suite.
                  </p>

                  <div className="mt-6 flex flex-wrap gap-3">
                    <a
                      href="/My-CV.pdf"
                      download
                      className="btn-accent px-7 py-3 text-white font-semibold text-base"
                      onClick={() => toast.success("Downloading CV...")}
                    >
                      Download CV
                    </a>

                    <a
                      href="https://mail.google.com/mail/?view=cm&fs=1&to=moridahmad.876@gmail.com&su=Hiring%20Inquiry&body=Hi%20Morid%20Ahmad,%0AI%E2%80%99m%20interested%20in%20working%20with%20you."
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-full border border-(--border) bg-(--soft) px-7 py-3 text-(--text) font-semibold hover:opacity-90 transition"
                      onClick={() => toast.info("Opening email...")}
                    >
                      Hire Me
                    </a>
                  </div>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <SkillCard title="Skills" list={skillsLeft} />
                  <SkillCard title="More Skills" list={skillsRight} />
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <TimelineCard title="Education" items={education} />
                  <TimelineCard title="Experience" items={experience} />
                </div>
              </div>
            </div>
          </section>

          {/* SERVICES */}
          <section id="services" className="min-h-screen px-4 sm:px-6 lg:px-10">
            <div className="mx-auto max-w-6xl pt-16 pb-20">
              <SectionTitle title="Services" subtitle="What I can do for you with quality and responsibility." />

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {services.map((s, idx) => (
                  <motion.div
                    key={s.title}
                    variants={fadeUp}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.48, delay: idx * 0.03 }}
                    className="rounded-xl border border-(--border) bg-(--panel) p-6 text-center shadow-soft  transition group"
                  >
                    <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-(--accent) transition">
                      <span className="text-white font-bold group-hover:scale-80 group-hover:text-white  transition">{s.icon}</span>
                    </div>
                    <h4 className="text-lg font-semibold">{s.title}</h4>
                    <p className="mt-3 text-sm text-(--subtext) leading-relaxed">{s.desc}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          {/* PORTFOLIO */}
          <section id="portfolio" className="min-h-screen px-4 sm:px-6 lg:px-10">
            <div className="mx-auto max-w-6xl pt-16 pb-20">
              <SectionTitle title="Portfolio" subtitle="Filter by category, search projects, and open any project." />

              <PortfolioControls
                categories={categories}
                selected={selectedCategory}
                onSelect={(c) => {
                  setSelectedCategory(c);
                }}
                query={query}
                setQuery={setQuery}
                resultCount={filteredProjects.length}
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProjects.map((p, idx) => (
                  <motion.button
                    type="button"
                    key={p.id}
                    variants={fadeUp}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.48, delay: idx * 0.03 }}
                    onClick={() => {
                      setSelectedProject(p);
                    }}
                    className="group text-left rounded-xl border border-(--border) bg-(--panel) overflow-hidden shadow-soft hover:translate-y-[-3px] transition"
                  >
                    <div className="relative aspect-16/10 bg-(--soft) overflow-hidden">
                      <img
                        src={p.img}
                        alt={p.title}
                        className="h-full w-full object-cover opacity-95 group-hover:opacity-100 transition"
                      />
                      <div className="absolute inset-0 bg-linear-to-t from-black/55 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition" />
                      <div className="absolute bottom-3 left-3 right-3">
                        <div className="flex items-center justify-between gap-3">
                          <span className="rounded-full bg-black/45 border border-white/15 px-3 py-1 text-xs text-white">
                            {p.category}
                          </span>
                          <span className="rounded-full bg-(--accent)/90 px-3 py-1 text-xs font-semibold text-white">
                            View Details
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="p-5">
                      <h4 className="font-semibold text-base">{p.title}</h4>
                      <p className="mt-1 text-sm text-(--subtext)">{p.subtitle}</p>
                    </div>
                  </motion.button>
                ))}
              </div>

              {filteredProjects.length === 0 && (
                <div className="mt-10 rounded-2xl border border-(--border) bg-(--soft) p-8 text-center">
                  <p className="text-sm text-(--subtext)">No projects found. Try changing filter or search term.</p>
                </div>
              )}
            </div>
          </section>

          {/* CONTACT */}
          <section id="contact" className="min-h-screen px-4 sm:px-6 lg:px-10">
            <div className="mx-auto max-w-6xl pt-16">
              <SectionTitle title="Contact Me" subtitle="I’m very responsive to messages." />

              <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {contactInfo.map((c) => (
                  <motion.div
                    key={c.title}
                    variants={fadeUp}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.45 }}
                    className="rounded-xl border border-(--border) bg-(--panel) p-3 flex flex-col justify-center items-center shadow-soft"
                  >
                    {c.icon}
                    <h4 className="font-semibold">{c.title}</h4>
                    <p className="text-sm text-(--subtext)">{c.value}</p>
                  </motion.div>
                ))}
              </div>

              <motion.form
                onSubmit={submitContact}
                variants={fadeUp}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5 }}
                className="mt-10 rounded-2xl border border-(--border) bg-(--panel) p-6 sm:p-8 shadow-soft"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input
                    label="Name"
                    value={form.name}
                    onChange={(v) => setForm((p) => ({ ...p, name: v }))}
                    placeholder="Name"
                    type="text"
                    required
                  />
                  <Input
                    label="Email"
                    value={form.email}
                    onChange={(v) => setForm((p) => ({ ...p, email: v }))}
                    placeholder="Email"
                    type="email"
                    required
                  />
                </div>

                <div className="mt-4">
                  <Input
                    label="Subject"
                    value={form.subject}
                    onChange={(v) => setForm((p) => ({ ...p, subject: v }))}
                    placeholder="Subject"
                    type="text"
                    required
                  />
                </div>

                <div className="mt-4">
                  <label className="block text-sm font-semibold mb-2">Message</label>
                  <textarea
                    value={form.message}
                    onChange={(e) => setForm((p) => ({ ...p, message: e.target.value }))}
                    placeholder="Message"
                    required
                    className={cx(
                      "w-full rounded-xl border bg-(--input-bg) px-4 py-3 text-(--text) outline-none transition min-h-[140px]",
                      "border-(--border-strong) placeholder:text-(--placeholder)",
                      "focus:border-(--accent) focus:ring-2 focus:ring-(--accent)/30"
                    )}
                  />
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="submit"
                    disabled={sending}
                    className={cx("btn-accent px-7 py-3 text-white font-semibold text-base", sending && "opacity-70")}
                  >
                    {sending ? "Sending..." : "Send Message"}
                  </button>

                  <div className="text-xs text-(--subtext)">
                    Or email:{" "}
                    <button
                      type="button"
                      onClick={() => copyToClipboard("moridahmad.876@gmail.com")}
                      className="text-(--accent) font-semibold hover:underline"
                    >
                      moridahmad.876@gmail.com
                    </button>
                  </div>
                </div>
              </motion.form>

              <Media />
              <footer className="mt-2 pb-6 text-center text-sm text-(--subtext)">
                © {new Date().getFullYear()} Morid Ahmad Azizi — Portfolio
              </footer>
            </div>
          </section>
        </main>
      </div>
      <AnimatePresence>
        {selectedProject && <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />}
      </AnimatePresence>
    </div>
  );
}
