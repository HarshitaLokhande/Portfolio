import { useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";
import { motion } from "framer-motion";

const links = [
  { label: "About", href: "#about" },
  { label: "Toolbox", href: "#toolbox" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-neutral-200 bg-neutral-50/80 backdrop-blur dark:border-neutral-800 dark:bg-neutral-950/80">
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
        <div className="flex items-center gap-10">
          <a href="#home" className="text-2xl font-extrabold tracking-tight">
            HL.
          </a>

          <ul className="hidden items-center gap-8 md:flex">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="tracking-wide text-neutral-600 transition-colors hover:text-blue-500 dark:text-neutral-400 dark:hover:text-blue-400"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <motion.a
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          href="/cv.pdf"
          download
          className="hidden rounded-full bg-black px-5 py-2.5 text-sm font-semibold text-white md:block dark:bg-white dark:text-black"
        >
          Download CV
        </motion.a>

        <button
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
          className="p-2 md:hidden"
        >
          {open ? <FiX size={26} /> : <FiMenu size={26} />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-neutral-200 px-6 pb-6 md:hidden dark:border-neutral-800">
          <ul className="flex flex-col gap-4 pt-4">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block text-lg text-neutral-700 dark:text-neutral-300"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="/cv.pdf"
            download
            className="mt-5 block rounded-full bg-black py-3 text-center font-semibold text-white dark:bg-white dark:text-black"
          >
            Download CV
          </a>
        </div>
      )}
    </header>
  );
}