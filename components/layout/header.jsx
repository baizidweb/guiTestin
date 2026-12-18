export default function Header() {
  return (
    <header className="border-b border-neutral-200 bg-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <a href="/" className="text-xl font-bold tracking-tight text-neutral-900">
          GUI Testin
        </a>

        <nav aria-label="Main navigation" className="flex items-center gap-5 text-sm font-medium text-neutral-600 sm:gap-8">
          <a href="/" className="transition-colors hover:text-indigo-600">
            Home
          </a>
          <a href="#about" className="transition-colors hover:text-indigo-600">
            About
          </a>
          <a href="#contact" className="transition-colors hover:text-indigo-600">
            Contact
          </a>
        </nav>
      </div>
    </header>
  );
}
