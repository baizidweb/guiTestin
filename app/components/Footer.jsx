const footerGroups = [
  {
    title: "Explore",
    links: [
      { label: "Home", href: "/" },
      { label: "Discover", href: "/#explore" },
    ],
  },
  {
    title: "Company",
    links: [{ label: "About us", href: "/about" }],
  },
  {
    title: "Support",
    links: [
      { label: "Get started", href: "/#explore" },
      { label: "About GuiTestin", href: "/about" },
    ],
  },
  {
    title: "Quick links",
    links: [
      { label: "Home", href: "/" },
      { label: "About us", href: "/about" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-300">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-x-8 gap-y-10 px-6 py-14 sm:grid-cols-4 lg:grid-cols-6 lg:gap-x-10 lg:py-16">
        <div className="col-span-2 sm:col-span-4 lg:col-span-2">
          <a
            href="/"
            className="inline-flex text-2xl font-bold tracking-tight text-white transition hover:text-indigo-300"
          >
            GuiTestin<span className="text-indigo-400">.</span>
          </a>
          <p className="mt-4 max-w-sm text-sm leading-7 text-slate-400">
            A simple place to explore ideas, discover useful resources, and
            find a better way to get started.
          </p>
          <a
            href="/#explore"
            className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-white transition hover:text-indigo-300"
          >
            Explore more
            <span aria-hidden="true">→</span>
          </a>
        </div>

        {footerGroups.map((group) => (
          <nav key={group.title} aria-label={group.title}>
            <h2 className="text-sm font-semibold text-white">{group.title}</h2>
            <ul className="mt-5 space-y-3">
              {group.links.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-slate-400 transition hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-6 py-5 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} GuiTestin. All rights reserved.</p>
          <p>Made with care.</p>
        </div>
      </div>
    </footer>
  );
}
