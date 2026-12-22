import useTheme from "./hooks/useTheme";
import Navbar from "./components/Navbar";
import ThemeToggle from "./components/ThemeToggle";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Contact from "./sections/Contact";
import SocialBar from "./components/SocialBar";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { profile } from "./data/profile";
import Toolbox from "./sections/Toolbox";

export default function App() {
  const { theme, toggleTheme } = useTheme();

  return (
    <>
      <Navbar />
      <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
      <SocialBar />

      <main>
        <Hero />
        <About />
        <Toolbox />
        <section id="projects" className="flex min-h-screen items-center justify-center">
          <h2 className="text-4xl font-bold">Projects</h2>
        </section>
        <Contact />
          <footer className="border-t border-neutral-200 py-8 text-center text-sm text-neutral-500 dark:border-neutral-800">
            <div className="mb-4 flex justify-center gap-6 md:hidden">
              <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><FaGithub size={22} /></a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><FaLinkedinIn size={22} /></a>
              <a href={`mailto:${profile.email}`} aria-label="Email"><MdEmail size={22} /></a>
            </div>
            © 2026 Harshita Lokhande. All rights reserved.
          </footer>
      </main>
    </>
  );
}