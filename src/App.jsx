import useTheme from "./hooks/useTheme";

export default function App() {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-6">
      <h1 className="text-5xl font-bold text-blue-500">
        Theme: {theme} 🦖
      </h1>
      <button
        onClick={toggleTheme}
        className="px-6 py-3 rounded-full bg-black text-white dark:bg-white dark:text-black font-medium"
      >
        Toggle theme
      </button>
    </div>
  )
}