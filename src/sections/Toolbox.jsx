import { useState } from "react";
import { motion } from "framer-motion";
import { toolbox } from "../data/toolbox";

function SkillIcon({ Icon, img, short, color }) {
  const [failed, setFailed] = useState(false);

  if (Icon) return <Icon size={22} color={color} />;

  if (img && !failed) {
    return (
      <img
        src={img}
        alt=""
        loading="lazy"
        onError={() => setFailed(true)}
        className="h-[22px] w-[22px] object-contain"
      />
    );
  }

  return (
    <span className="text-xs font-bold" style={{ color }}>
      {short}
    </span>
  );
}
const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06 } },
};

const item = {
  hidden: { opacity: 0, y: 20, scale: 0.95 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.4 } },
};
export default function Toolbox() {
  return (
    <section id="toolbox" className="scroll-mt-20 px-6 pb-20 pt-16">
      <div className="mx-auto max-w-5xl">
        <h2 className="text-center text-4xl font-extrabold tracking-tight sm:text-5xl">
          My Toolbox<span className="text-blue-500">.</span>
        </h2>

        <div className="mt-16 space-y-12">
          {toolbox.map((group) => (
            <div key={group.category}>
              <div className="mb-5 flex items-center gap-3">
                <span className="h-2.5 w-2.5 rounded-full bg-blue-500" />
                <h3 className="text-xl font-bold sm:text-2xl">
                  {group.category}
                </h3>
                <span className="text-sm text-neutral-400">
                  {group.skills.length}
                </span>
              </div>

              <motion.div
                variants={container}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.2 }}
                className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5"
              >
                {group.skills.map((skill) => (
                  <motion.div
                    key={skill.name}
                    variants={item}
                    className="flex items-center gap-3 rounded-xl border border-neutral-200 bg-white px-4 py-3 transition hover:-translate-y-0.5 hover:border-blue-500 hover:shadow-md dark:border-neutral-800 dark:bg-neutral-900 dark:hover:border-blue-400"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-neutral-100 dark:bg-neutral-800">
                      <SkillIcon {...skill} />
                    </span>
                    <span className="text-sm font-medium sm:text-base">
                      {skill.name}
                    </span>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}