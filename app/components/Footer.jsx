const footerLinks = [
  { label: "Home", href: "/" },
  { label: "About us", href: "/about" },
];

export default function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-slate-400">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-10 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <a
            href="/"
            className="text-lg font-bold tracking-tight text-gray-900"
          >
            GuiTestin
          </a>
          <p className="mt-2 max-w-sm text-sm leading-6 text-gray-600">
            A simple place to explore ideas and useful resources.
          </p>
        </div>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap gap-x-6 gap-y-3"
        >
          {footerLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-gray-600 transition hover:text-indigo-600"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>

      <div className="border-t border-gray-100 px-6 py-4">
        <p className="mx-auto max-w-6xl text-xs text-gray-500">
          GuiTestin. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
