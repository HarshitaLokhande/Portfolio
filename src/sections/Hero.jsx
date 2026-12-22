import { motion } from "framer-motion";
import {
  SiReact,
  SiJavascript,
  SiTailwindcss,
  SiNodedotjs,
  SiMongodb,
  SiGit,
  SiPython,
  SiPandas,
  SiNumpy,
  SiJupyter,
} from "react-icons/si";
import { profile } from "../data/profile";

const floatingIcons = [
  { Icon: SiReact, color: "#61DAFB", pos: "top-[12%] left-[2%]", delay: 0 },
  { Icon: SiJavascript, color: "#F7DF1E", pos: "top-[4%] right-[8%]", delay: 0.6 },
  { Icon: SiTailwindcss, color: "#38BDF8", pos: "top-[44%] left-[-4%]", delay: 1.2 },
  { Icon: SiNodedotjs, color: "#339933", pos: "top-[38%] right-[-2%]", delay: 0.3 },
  { Icon: SiMongodb, color: "#47A248", pos: "bottom-[14%] left-[4%]", delay: 0.9 },
  { Icon: SiGit, color: "#F05032", pos: "bottom-[8%] right-[2%]", delay: 1.5 },
  { Icon: SiPython, color: "#3776AB", pos: "top-[28%] left-[-8%]", delay: 0.4 },
  { Icon: SiPandas, color: "#E70488", pos: "top-[20%] right-[-8%]", delay: 1.0 },
  { Icon: SiNumpy, color: "#4DABCF", pos: "bottom-[34%] right-[-10%]", delay: 1.8 },
  { Icon: SiJupyter, color: "#F37626", pos: "bottom-[32%] left-[-8%]", delay: 2.1 },
];

export default function Hero() {
  return (
    <section
      id="home"
      className="flex min-h-screen flex-col items-center overflow-x-clip px-6 pt-32 text-center sm:pt-36"
    >
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
      >
        <p className="text-base tracking-[0.2em] sm:text-xl">
          Hello, I'm {profile.name}
        </p>
        <h1 className="mt-2 text-4xl font-extrabold tracking-tight sm:text-6xl lg:text-7xl">
          <span className="text-blue-500">{profile.roleHighlight}</span>{" "}
          <span className="text-neutral-500 dark:text-neutral-400">
            {profile.roleRest}
          </span>
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-sm text-neutral-600 sm:text-base dark:text-neutral-400">
          {profile.tagline}
        </p>
      </motion.div>

      <div className="relative mt-12 w-72 sm:mt-14 sm:w-[26rem]">
        <motion.img
          src="/photo.png"
          alt={profile.name}
          onError={(e) => (e.currentTarget.style.display = "none")}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mx-auto w-[75%]"
        />

        {floatingIcons.map(({ Icon, color, pos, delay }, i) => (
          <motion.div
            key={i}
            className={`absolute ${pos}`}
            animate={{ y: [0, -14, 0] }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
              delay,
            }}
          >
            <Icon color={color} className="h-7 w-7 sm:h-11 sm:w-11" />
          </motion.div>
        ))}
      </div>
    </section>
  );
}