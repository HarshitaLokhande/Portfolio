import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { profile } from "../data/profile";

const socials = [
  { label: "GitHub", href: profile.github, Icon: FaGithub },
  { label: "LinkedIn", href: profile.linkedin, Icon: FaLinkedinIn },
  { label: "Email", href: `mailto:${profile.email}`, Icon: MdEmail },
];

export default function SocialBar() {
  return (
    <aside className="fixed right-6 top-1/2 z-40 hidden -translate-y-1/2 flex-col gap-5 md:flex">
      {socials.map(({ label, href, Icon }) => (
        <a
          key={label}
          href={href}
          target={label === "Email" ? undefined : "_blank"}
          rel="noreferrer"
          aria-label={label}
          className="text-neutral-500 transition hover:-translate-y-0.5 hover:text-blue-500 dark:text-neutral-400 dark:hover:text-blue-400"
        >
          <Icon size={26} />
        </a>
      ))}
    </aside>
  );
}