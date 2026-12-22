import useTheme from "./hooks/useTheme";
import Navbar from "./components/Navbar";
import ThemeToggle from "./components/ThemeToggle";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Contact from "./sections/Contact";
import Toolbox from "./sections/Toolbox";

export default function App() {
  const { theme, toggleTheme } = useTheme();

  return (
    <>
      <Navbar />
      <ThemeToggle theme={theme} toggleTheme={toggleTheme} />

      <main>
        <Hero />
        <About />
        <Toolbox />
        <section id="projects" className="flex min-h-screen items-center justify-center">
          <h2 className="text-4xl font-bold">Projects</h2>
        </section>
        <Contact />
          <footer className="border-t border-neutral-200 py-8 text-center text-sm text-neutral-500        dark:border-neutral-800">
            © 2027 Harshita Lokhande. All rights reserved.
          </footer>
      </main>
    </>
  );
}