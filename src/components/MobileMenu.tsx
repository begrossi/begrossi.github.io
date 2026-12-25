"use client";

import { useState } from "react";
import Link from "next/link";
import { navLinks } from "@/data/nav";

const bar = "block h-px w-5 bg-fg transition-[transform,opacity]";

export default function MobileMenu() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        className="flex h-9 w-9 cursor-pointer flex-col items-center justify-center gap-1.5 lg:hidden"
        onClick={() => setOpen((v) => !v)}
        aria-label="Toggle menu"
        aria-expanded={open}
      >
        <span className={`${bar} ${open ? "translate-y-[7px] rotate-45" : ""}`} />
        <span className={`${bar} ${open ? "opacity-0" : ""}`} />
        <span className={`${bar} ${open ? "-translate-y-[7px] -rotate-45" : ""}`} />
      </button>

      {open && (
        <div className="fixed inset-x-0 top-16 z-40 border-b border-line bg-paper py-2 lg:hidden">
          {navLinks.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              onClick={() => setOpen(false)}
              className="flex h-11 items-center px-6 text-fg transition-colors hover:bg-raised"
            >
              {label}
            </Link>
          ))}
        </div>
      )}
    </>
  );
}
