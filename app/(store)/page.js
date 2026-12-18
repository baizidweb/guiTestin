import Container from "@/components/ui/container";

export default function HomePage() {
  return (
    <Container>
      <section className="flex min-h-[65vh] flex-col items-center justify-center py-20 text-center">
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-neutral-500">
          Next.js starter
        </p>
        <h1 className="max-w-3xl text-4xl font-bold tracking-tight text-neutral-950 sm:text-5xl">
          A clean start for your next idea.
        </h1>
        <p className="mt-5 max-w-xl text-base leading-7 text-neutral-600">
          Your application foundation is ready. Build your product experience
          on top of this simple, responsive starting point.
        </p>
      </section>
    </Container>
  );
}
