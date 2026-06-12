"use client";

import Link from "next/link";

const LINKS: Array<[string, string]> = [
  ["About", "/#about"],
  ["Missions", "/#missions"],
  ["Galaxy", "/#galaxy"],
  ["Crew", "/#crew"],
  ["Contact", "/#contact"],
];

export default function Navigation() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 flex items-center justify-between px-8 py-5 backdrop-blur-sm">
      <Link
        href="/"
        data-magnetic
        className="font-display text-lg font-bold tracking-[0.3em]"
      >
        NOVA<span className="text-aurora-cyan">*</span>
      </Link>
      <nav className="hidden gap-8 md:flex">
        {LINKS.map(([label, href]) => (
          <Link
            key={label}
            href={href}
            data-magnetic
            className="text-sm uppercase tracking-widest text-star-white/60 transition-colors hover:text-aurora-cyan"
          >
            {label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
