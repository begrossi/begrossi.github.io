import { linkedIn } from "@/data/nav";
import Icon from "./Icon";

const links = [
  { href: linkedIn, label: "LinkedIn" },
  { href: "https://github.com/begrossi", label: "GitHub" },
];

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="wrap flex flex-wrap items-center justify-between gap-4 py-8 text-sm text-fg-3">
        <span>© {new Date().getFullYear()} Bruno Grossi</span>
        <div className="flex items-center gap-6">
          {links.map(({ href, label }) => (
            <a
              key={href}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 transition-colors hover:text-accent"
            >
              {label}
              <Icon name="arrow-up-right" />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
