import { useState } from "react";
import { motion } from "framer-motion";
import { profile } from "../data/profile";

const inputClass =
  "w-full rounded-xl border border-neutral-200 bg-white px-4 py-3 outline-none transition placeholder:text-neutral-400 focus:border-blue-500 dark:border-neutral-800 dark:bg-neutral-900 dark:focus:border-blue-400";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("idle"); // idle | sending | sent

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

   const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus("sending");
        try {
        const res = await fetch(profile.formEndpoint, {
            method: "POST",
            headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
            },
            body: JSON.stringify(form),
        });
        if (res.ok) {
            setStatus("sent");
            setForm({ name: "", email: "", message: "" });
        } else {
            setStatus("error");
        }
        } catch {
        setStatus("error");
        }
    };
  return (
    <section id="contact" className="scroll-mt-20 px-6 py-16">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6 }}
        className="mx-auto max-w-2xl text-center"
      >
        <h2 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
          Get In Touch<span className="text-blue-500">.</span>
        </h2>
        <p className="mt-4 text-neutral-600 dark:text-neutral-400">
          Get in touch or shoot me an email directly at{" "}
          <a
            href={`mailto:${profile.email}`}
            className="font-semibold text-neutral-900 hover:text-blue-500 dark:text-white"
          >
            {profile.email}
          </a>
        </p>

        <form
          onSubmit={handleSubmit}
          className="mt-10 space-y-5 rounded-2xl border border-neutral-200 bg-neutral-50 p-6 text-left sm:p-8 dark:border-neutral-800 dark:bg-neutral-900/50"
        >
          <div>
            <label htmlFor="name" className="mb-2 block text-sm font-medium">
              Name
            </label>
            <input
              id="name"
              name="name"
              required
              value={form.name}
              onChange={handleChange}
              placeholder="Your name"
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="email" className="mb-2 block text-sm font-medium">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              value={form.email}
              onChange={handleChange}
              placeholder="your.email@example.com"
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="message" className="mb-2 block text-sm font-medium">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              rows={5}
              required
              value={form.message}
              onChange={handleChange}
              placeholder="How can I help you?"
              className={inputClass}
            />
          </div>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            disabled={status === "sending"}
            className="w-full rounded-xl bg-black py-3 font-semibold text-white disabled:opacity-60 dark:bg-white dark:text-black"
          >
            {status === "sending" ? "Sending..." : "Send Message"}
          </motion.button>

          {status === "sent" && (
            <p className="text-center text-sm text-green-600">
              Thanks! Your message has been sent.
            </p>
          )}
            {status === "error" && (
                <p className="text-center text-sm text-red-500">
                Something went wrong. Please try again or email me directly.
                </p>
            )}
        </form>
      </motion.div>
    </section>
  );
}