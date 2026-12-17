"use client";

import { useEffect, useState } from "react";

const navigation = [
  { label: "Home", href: "/" },
  { label: "Explore", href: "/#explore" },
  { label: "About", href: "/#about" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 24);

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 border-b border-indigo-500 bg-white transition-shadow duration-300 motion-reduce:transition-none ${
        isScrolled ? "shadow-lg shadow-indigo-950/10" : "shadow-none"
      }`}
    >
      <div
        className={`mx-auto flex max-w-6xl items-center justify-between px-6 transition-[height] duration-300 ease-in-out motion-reduce:transition-none ${
          isScrolled ? "h-14 sm:h-16" : "h-16 sm:h-20"
        }`}
      >
        <a
          href="/"
          className="inline-flex items-center gap-2 rounded-lg text-xl font-bold tracking-tight text-black transition hover:text-indigo-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-indigo-600"
          aria-label="GuiTestin home"
        >
          <span className="grid size-9 place-items-center rounded-lg bg-indigo-600 text-base font-extrabold text-white">
            G
          </span>
          <span>
            GuiTestin<span className="text-indigo-200">.</span>
          </span>
        </a>

        <nav aria-label="Main navigation" className="hidden items-center gap-8 md:flex">
          {navigation.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-sm font-medium text-indigo-500 transition-colors duration-200 hover:text-indigo-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-4 focus-visible:ring-offset-indigo-600"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:block">
          <a
            href="/#explore"
            className="inline-flex items-center justify-center rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-indigo-700 transition-colors duration-200 hover:bg-indigo-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-indigo-600"
          >
            Get started
            <span aria-hidden="true" className="ml-2">→</span>
          </a>
        </div>

        <details className="group relative md:hidden">
          <summary className="flex size-10 cursor-pointer list-none items-center justify-center rounded-lg border border-white/40 text-white transition-colors duration-200 hover:bg-indigo-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white [&::-webkit-details-marker]:hidden">
            <span className="sr-only">Open navigation menu</span>
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              className="size-5 group-open:hidden"
            >
              <path strokeLinecap="round" d="M4 7h16M4 12h16M4 17h16" />
            </svg>
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              className="hidden size-5 group-open:block"
            >
              <path strokeLinecap="round" d="m6 6 12 12M18 6 6 18" />
            </svg>
          </summary>

          <nav
            aria-label="Mobile navigation"
            className="absolute right-0 top-12 w-64 rounded-lg border border-slate-200 bg-white p-2 shadow-xl"
          >
            {navigation.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="block rounded-md px-4 py-3 text-sm font-medium text-slate-700 transition-colors duration-200 hover:bg-indigo-50 hover:text-indigo-700"
              >
                {item.label}
              </a>
            ))}
            <a
              href="/#explore"
              className="mt-2 flex items-center justify-center rounded-lg bg-indigo-600 px-4 py-3 text-sm font-semibold text-white transition-colors duration-200 hover:bg-indigo-700"
            >
              Get started
              <span aria-hidden="true" className="ml-2">→</span>
            </a>
          </nav>
        </details>
      </div>
    </header>
  );
}
