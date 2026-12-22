import { motion } from "framer-motion";
import { profile } from "../data/profile";

function renderBold(text) {
  return text.split("**").map((part, i) =>
    i % 2 === 1 ? (
      <strong key={i} className="font-semibold text-neutral-900 dark:text-white">
        {part}
      </strong>
    ) : (
      part
    )
  );
}

export default function About() {
  return (
    <section id="about" className="scroll-mt-20 px-6 pb-12 pt-28">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6 }}
        className="mx-auto max-w-2xl"
      >
        <h2 className="text-center text-4xl font-extrabold tracking-tight sm:text-5xl">
          About Me<span className="text-blue-500">.</span>
        </h2>

        <p className="mt-8 text-left sm:text-justify text-base leading-relaxed text-neutral-600 sm:text-lg dark:text-neutral-400">
          {renderBold(profile.about)}
          <br />
          If you have a question, project idea, collaboration opportunity, or
          just want to connect, feel free to{" "}
          <a
            href="#contact"
            className="text-blue-500 transition hover:underline"
          >
            reach out!
          </a>
        </p>
      </motion.div>
    </section>
  );
}