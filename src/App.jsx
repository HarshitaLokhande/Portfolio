import useTheme from "./hooks/useTheme";
import Navbar from "./components/Navbar";
import ThemeToggle from "./components/ThemeToggle";
import SocialBar from "./components/SocialBar";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Toolbox from "./sections/Toolbox";
import Contact from "./sections/Contact";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import ScrollProgress from "./components/ScrollProgress";
import Background3D from "./components/Background3D";
import Projects from "./sections/Projects";
import { profile } from "./data/profile";

export default function App() {
  const { theme, toggleTheme } = useTheme();
 

  return (
    <>
      <Background3D />
      <ScrollProgress />
      <Navbar />
      <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
      <SocialBar />

      <main>
        <Hero />
        <About />
        <Toolbox />
        <Projects />
        <Contact />
      </main>

      <footer className="border-t border-neutral-200 py-8 pb-24 text-center text-sm text-neutral-500 dark:border-neutral-800">
        <div className="mb-4 flex justify-center gap-6 lg:hidden">
          <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub">
            <FaGithub size={22} />
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
            <FaLinkedinIn size={22} />
          </a>
          <a href={`mailto:${profile.email}`} aria-label="Email">
            <MdEmail size={22} />
          </a>
        </div>
        © 2026 Harshita Lokhande. All rights reserved.
      </footer>
    </>
  );
}