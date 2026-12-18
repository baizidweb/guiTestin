import Link from "next/link";
import Container from "@/components/ui/container";

export default function SiteHeader() {
  return (
    <header className="border-b border-neutral-200 bg-white">
      <Container className="flex h-16 items-center justify-between gap-6">
        <Link
          href="/"
          className="text-lg font-bold tracking-tight text-neutral-950"
        >
          GUI Testin
        </Link>
        <nav aria-label="Main navigation" className="flex items-center gap-5">
          <Link
            href="/"
            className="text-sm text-neutral-600 transition hover:text-neutral-950"
          >
            Home
          </Link>
        </nav>
      </Container>
    </header>
  );
}
