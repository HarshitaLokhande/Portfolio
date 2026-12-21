import { FiMoon, FiSun } from "react-icons/fi";

export default function ThemeToggle({ theme, toggleTheme }) {
  return (
    <button
      onClick={toggleTheme}
      aria-label="Toggle theme"
      className="fixed bottom-6 left-6 z-50 rounded-full border border-neutral-200 bg-white p-3 text-neutral-900 shadow-sm transition hover:scale-110 dark:border-neutral-800 dark:bg-neutral-900 dark:text-white"
    >
      {theme === "dark" ? <FiSun size={22} /> : <FiMoon size={22} />}
    </button>
  );
}