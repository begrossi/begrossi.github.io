"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { navLinks } from "@/data/nav";

export default function NavLinks() {
  const pathname = usePathname();

  return (
    <div className="hidden items-center gap-1 lg:flex">
      {navLinks.map(({ href, label }) => {
        const active = pathname === href;
        return (
          <Link
            key={href}
            href={href}
            aria-current={active ? "page" : undefined}
            className={`rounded-lg px-3 py-1.5 text-sm transition-colors hover:bg-raised hover:text-fg ${
              active ? "bg-raised text-fg" : "text-fg-2"
            }`}
          >
            {label}
          </Link>
        );
      })}
    </div>
  );
}
