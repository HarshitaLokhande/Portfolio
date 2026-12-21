import useTheme from "./hooks/useTheme";
import Navbar from "./components/Navbar";
import ThemeToggle from "./components/ThemeToggle";

export default function App() {
  const { theme, toggleTheme } = useTheme();

  return (
    <>
      <Navbar />
      <ThemeToggle theme={theme} toggleTheme={toggleTheme} />

      <main>
        <section id="home" className="flex min-h-screen items-center justify-center pt-20">
          <h1 className="text-5xl font-bold text-blue-500">Hero 🦖</h1>
        </section>
        <section id="about" className="flex min-h-screen items-center justify-center">
          <h2 className="text-4xl font-bold">About</h2>
        </section>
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