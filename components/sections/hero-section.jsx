export default function HeroSection() {
  return (
    <section className="relative isolate overflow-hidden bg-neutral-950 text-white">
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 Warning: The class `bg-[radial-gradient(ellipse_at_top_right,_rgba(99,102,241,0.28),_transparent_55%)]` can be written as `bg-[radial-gradient(ellipse_at_top_right,rgba(99,102,241,0.28),transparent_55%)]`"
      />

      <div className="mx-auto grid min-h-155 max-w-7xl items-center gap-14 px-4 py-24 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-28">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium tracking-wide text-indigo-200">
            <span className="size-1.5 rounded-full bg-indigo-400" />A fresh
            start for your next project
          </span>

          <h1 className="mt-7 text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
            Turn your next big idea into
            <span className="block text-indigo-300">something real.</span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-8 text-neutral-300 sm:text-lg">
            A flexible foundation to build, experiment, and bring your ideas to
            life. Start with the essentials and shape the experience as you go.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#get-started"
              className="inline-flex min-h-12 items-center justify-center rounded-lg bg-indigo-500 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-indigo-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-300"
            >
              Get started
            </a>
            <a
              href="#about"
              className="inline-flex min-h-12 items-center justify-center rounded-lg border border-white/20 px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-white/40 hover:bg-white/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Explore more
            </a>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-lg">
          <div className="absolute -inset-5 -z-10 rounded-3xl bg-indigo-500/15 blur-3xl" />
          <div className="rounded-2xl border border-white/10 bg-white/[0.06] p-5 shadow-2xl shadow-black/30 backdrop-blur sm:p-7">
            <div className="flex items-center gap-2 border-b border-white/10 pb-5">
              <span className="size-2.5 rounded-full bg-rose-400" />
              <span className="size-2.5 rounded-full bg-amber-300" />
              <span className="size-2.5 rounded-full bg-emerald-400" />
              <span className="ml-auto text-xs text-neutral-400">
                Your next idea
              </span>
            </div>

            <div className="py-10">
              <div className="mb-4 h-2.5 w-20 rounded-full bg-indigo-400/80" />
              <div className="h-4 w-4/5 rounded-full bg-white/80" />
              <div className="mt-3 h-4 w-3/5 rounded-full bg-white/25" />
              <div className="mt-8 grid grid-cols-2 gap-3">
                <div className="h-24 rounded-xl border border-white/10 bg-indigo-400/15" />
                <div className="h-24 rounded-xl border border-white/10 bg-white/5" />
              </div>
              <div className="mt-3 h-28 rounded-xl border border-white/10 bg-gradient-to-br from-indigo-400/20 to-transparent" />
            </div>

            <div className="flex items-center justify-between border-t border-white/10 pt-5">
              <span className="text-xs text-neutral-400">
                Built one step at a time
              </span>
              <span className="rounded-full bg-indigo-400/15 px-3 py-1 text-xs font-medium text-indigo-200">
                Ready to build
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
