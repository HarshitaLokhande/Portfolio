import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { FaGithub } from "react-icons/fa";
import { FiChevronDown, FiExternalLink, FiImage, FiX } from "react-icons/fi";
import { projects } from "../data/projects";

function Lightbox({ src, title, onClose }) {
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 z-[80] flex cursor-zoom-out items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
    >
      <button
        onClick={onClose}
        aria-label="Close image"
        className="absolute right-5 top-5 rounded-full bg-white/10 p-2 text-white transition hover:bg-white/20"
      >
        <FiX size={24} />
      </button>
      <motion.img
        initial={{ scale: 0.92, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.92, opacity: 0 }}
        transition={{ duration: 0.25 }}
        src={src}
        alt={`${title} screenshot enlarged`}
        onClick={(e) => e.stopPropagation()}
        className="max-h-[90vh] max-w-full cursor-default rounded-xl object-contain shadow-2xl"
      />
    </motion.div>
  );
}

function ProjectImage({ src, title }) {
  const [failed, setFailed] = useState(false);
  const [zoomed, setZoomed] = useState(false);

  if (!src || failed) {
    return (
      <div className="flex aspect-video w-full flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-neutral-300 bg-white text-neutral-400 dark:border-neutral-700 dark:bg-neutral-900">
        <FiImage size={32} />
        <span className="text-sm">Screenshot coming soon</span>
      </div>
    );
  }

  return (
    <>
      <button
        onClick={() => setZoomed(true)}
        aria-label={`Enlarge ${title} screenshot`}
        className="group relative block w-full cursor-zoom-in overflow-hidden rounded-2xl"
      >
        <img
          src={src}
          alt={`${title} screenshot`}
          loading="lazy"
          onError={() => setFailed(true)}
          className="w-full rounded-2xl border border-neutral-200 object-cover shadow-lg transition duration-300 group-hover:scale-[1.02] dark:border-neutral-800"
        />
        <span className="absolute bottom-3 right-3 rounded-full bg-black/70 px-3 py-1 text-xs font-medium text-white opacity-0 transition group-hover:opacity-100">
          Click to enlarge
        </span>
      </button>

      {createPortal(
        <AnimatePresence>
          {zoomed && (
            <Lightbox src={src} title={title} onClose={() => setZoomed(false)} />
          )}
        </AnimatePresence>,
        document.body
      )}
    </>
  );
}

function DeepDive({ data, onClose }) {
  const [openIndex, setOpenIndex] = useState(0);

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 z-[70] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
    >
      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 30, scale: 0.97 }}
        transition={{ duration: 0.25 }}
        onClick={(e) => e.stopPropagation()}
        className="flex max-h-[85vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl bg-white text-neutral-900 shadow-2xl dark:bg-neutral-900 dark:text-neutral-100"
      >
        <div className="flex items-start justify-between gap-4 border-b border-neutral-200 p-6 dark:border-neutral-800">
          <div>
            <p className="text-xs font-semibold tracking-widest text-blue-500">
              DEEP DIVE
            </p>
            <h3 className="mt-1 text-xl font-bold sm:text-2xl">{data.heading}</h3>
            <p className="mt-1 text-sm text-neutral-500">{data.subtitle}</p>
          </div>
          <button
            onClick={onClose}
            aria-label="Close"
            className="rounded-full p-1 text-neutral-400 transition hover:text-neutral-900 dark:hover:text-white"
          >
            <FiX size={22} />
          </button>
        </div>

        <div className="overflow-y-auto px-6">
          {data.sections.map((section, i) => {
            const isOpen = openIndex === i;
            return (
              <div
                key={section.title}
                className="border-b border-neutral-200 last:border-b-0 dark:border-neutral-800"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? -1 : i)}
                  className="flex w-full items-center justify-between gap-4 py-4 text-left font-semibold"
                >
                  {section.title}
                  <FiChevronDown
                    className={`shrink-0 transition-transform ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <ul className="list-disc space-y-2 pb-5 pl-5 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
                        {section.points.map((p) => (
                          <li key={p}>{p}</li>
                        ))}
                      </ul>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        <div className="border-t border-neutral-200 py-3 text-center text-xs text-neutral-400 dark:border-neutral-800">
          Built by Harshita Lokhande · Portfolio Project
        </div>
      </motion.div>
    </motion.div>
  );
}

function ProjectCard({ project, index }) {
  const [open, setOpen] = useState(false);
  const reversed = index % 2 === 1;

  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6 }}
      className="grid items-center gap-8 md:grid-cols-2 md:gap-12"
    >
      <div className={reversed ? "md:order-2" : ""}>
        <ProjectImage src={project.image} title={project.title} />
      </div>

      <div className={reversed ? "md:order-1" : ""}>
        <div className="flex flex-wrap items-center gap-3">
          <h3 className="text-2xl font-bold sm:text-3xl">
            <span className="text-blue-500">#{index + 1}</span> {project.title}
          </h3>
          {project.live && (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-semibold tracking-wide text-blue-600 dark:border-blue-900 dark:bg-blue-950 dark:text-blue-400">
              <span className="h-1.5 w-1.5 rounded-full bg-blue-500" />
              LIVE
            </span>
          )}
        </div>

        <p className="mt-4 leading-relaxed text-neutral-600 dark:text-neutral-400">
          {project.description}
        </p>

        {project.deepDive && (
          <button
            onClick={() => setOpen(true)}
            className="mt-2 font-medium text-blue-500 hover:underline"
          >
            Read more
          </button>
        )}

        <div className="mt-5 flex flex-wrap gap-2.5">
          {project.tech.map((t) => (
            <span
              key={t}
              className="rounded-full border border-neutral-200 bg-white px-4 py-1.5 text-sm font-medium shadow-sm dark:border-neutral-800 dark:bg-neutral-900"
            >
              {t}
            </span>
          ))}
        </div>

        <div className="mt-7 flex flex-wrap gap-4">
          {project.live && (
            <motion.a
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              href={project.live}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2.5 rounded-full bg-neutral-950 px-7 py-3.5 font-semibold text-white shadow-lg shadow-black/20 dark:bg-white dark:text-black dark:shadow-white/10"
            >
              <FiExternalLink size={18} /> Live Demo
            </motion.a>
          )}
          {project.github && (
            <motion.a
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2.5 rounded-full border border-neutral-200 bg-white px-7 py-3.5 font-semibold shadow-md shadow-black/5 transition-shadow hover:shadow-lg dark:border-neutral-700 dark:bg-neutral-900"
            >
              <FaGithub size={18} /> GitHub
            </motion.a>
          )}
        </div>
      </div>

      {createPortal(
        <AnimatePresence>
          {open && (
            <DeepDive data={project.deepDive} onClose={() => setOpen(false)} />
          )}
        </AnimatePresence>,
        document.body
      )}
    </motion.article>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="scroll-mt-20 px-6 py-16">
      <div className="mx-auto max-w-5xl">
        <h2 className="text-center text-4xl font-extrabold tracking-tight sm:text-5xl">
          Projects<span className="text-blue-500">.</span>
        </h2>

        <div className="mt-16 space-y-24">
          {projects.map((project, i) => (
            <ProjectCard key={project.title} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}