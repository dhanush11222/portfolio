import { FiLinkedin, FiMail } from "react-icons/fi";
import { profile } from "../data/portfolio";

export default function SocialRail() {
  return (
    <div className="hidden lg:flex flex-col items-center gap-4 fixed left-8 bottom-0 z-40 after:content-[''] after:w-px after:h-24 after:bg-neutral-700">
      <a
        href={profile.linkedin}
        target="_blank"
        rel="noreferrer"
        aria-label="LinkedIn"
        className="text-neutral-400 hover:text-purple-400 hover:-translate-y-1 transition-all"
      >
        <FiLinkedin size={18} />
      </a>
      <a
        href={`mailto:${profile.email}`}
        aria-label="Email"
        className="text-neutral-400 hover:text-purple-400 hover:-translate-y-1 transition-all"
      >
        <FiMail size={18} />
      </a>
    </div>
  );
}
