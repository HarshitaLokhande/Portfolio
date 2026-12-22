import useTheme from "./hooks/useTheme";
import Navbar from "./components/Navbar";
import ThemeToggle from "./components/ThemeToggle";
import Hero from "./sections/Hero";
import About from "./sections/About";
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
        <section id="contact" className="flex min-h-screen items-center justify-center">
          <h2 className="text-4xl font-bold">Contact</h2>
        </section>
      </main>
    </>
  );
}