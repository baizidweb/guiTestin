export default function Header() {
  return (
    <header className="border-b border-neutral-200 bg-indigo-600">
      <div className="container mx-auto flex items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <a href="/" className="text-xl font-bold tracking-tight text-white">
          GUI Testin
        </a>

        <nav aria-label="Main navigation" className="flex items-center gap-5 text-sm font-medium text-white sm:gap-8">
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
