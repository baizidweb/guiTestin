import Link from "next/link";

const categories = [
  {
    number: "01",
    name: "Everyday essentials",
    description: "Useful products selected to make everyday life a little easier.",
  },
  {
    number: "02",
    name: "New arrivals",
    description: "Explore the latest additions to our growing collection.",
  },
  {
    number: "03",
    name: "Popular picks",
    description: "Discover customer favourites and products worth a closer look.",
  },
];

const benefits = [
  {
    title: "Carefully selected",
    description: "A simple collection focused on quality and everyday usefulness.",
  },
  {
    title: "Easy shopping",
    description: "A clean, straightforward experience from browsing to checkout.",
  },
  {
    title: "Here to help",
    description: "We want every visit to feel clear, comfortable, and helpful.",
  },
];

export default function HomePage() {
  return (
    <main className="flex-1 bg-white text-slate-900">
      <section className="bg-slate-950 text-white">
        <div className="mx-auto grid min-h-[480px] max-w-7xl items-center gap-10 px-5 py-20 sm:px-8 lg:grid-cols-[1.2fr_0.8fr] lg:px-10">
          <div className="max-w-2xl">
            <p className="mb-5 text-sm font-semibold uppercase tracking-[0.25em] text-amber-300">
              Welcome to GuiTestin
            </p>
            <h1 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Find something you&apos;ll love.
            </h1>
            <p className="mt-6 max-w-xl text-base leading-7 text-slate-300 sm:text-lg">
              Discover a thoughtfully presented collection of everyday
              essentials. Browse at your own pace and enjoy a simple shopping
              experience.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link
                href="#categories"
                className="inline-flex min-h-12 items-center justify-center rounded-lg bg-amber-400 px-6 text-sm font-semibold text-slate-950 transition hover:bg-amber-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-300"
              >
                Explore collection
              </Link>
              <Link
                href="/about"
                className="inline-flex min-h-12 items-center justify-center rounded-lg border border-white/30 px-6 text-sm font-semibold text-white transition hover:border-white hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                About us
              </Link>
            </div>
          </div>

          <div className="relative mx-auto flex aspect-square w-full max-w-sm items-center justify-center rounded-2xl border border-white/10 bg-gradient-to-br from-slate-800 to-slate-900 p-8">
            <div className="absolute inset-5 rounded-xl border border-dashed border-amber-300/30" />
            <div className="text-center">
              <span className="text-7xl" aria-hidden="true">✦</span>
              <p className="mt-5 text-sm font-semibold uppercase tracking-[0.2em] text-amber-300">
                Made for everyday
              </p>
              <p className="mt-2 text-sm text-slate-300">
                Discover your next favourite.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-10">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-amber-700">
            Browse our store
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
            A little something for everyone
          </h2>
          <p className="mt-4 leading-7 text-slate-600">
            Start exploring with these featured collections. More products and
            categories can be added as the store grows.
          </p>
        </div>

        <div id="categories" className="mt-9 grid gap-5 md:grid-cols-3">
          {categories.map((category) => (
            <article
              key={category.number}
              className="rounded-xl border border-slate-200 bg-slate-50 p-6 transition hover:-translate-y-1 hover:border-amber-300 hover:bg-white hover:shadow-lg"
            >
              <span className="text-sm font-semibold text-amber-700">
                {category.number}
              </span>
              <h3 className="mt-5 text-xl font-semibold">{category.name}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                {category.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="border-y border-slate-200 bg-slate-50">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-10">
          <div className="text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-amber-700">
              The GuiTestin experience
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight">
              Shopping made simple
            </h2>
          </div>

          <div className="mt-10 grid gap-8 md:grid-cols-3">
            {benefits.map((benefit) => (
              <div key={benefit.title} className="text-center">
                <h3 className="text-lg font-semibold">{benefit.title}</h3>
                <p className="mx-auto mt-2 max-w-xs text-sm leading-6 text-slate-600">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 text-center sm:px-8 lg:px-10">
        <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
          Ready to explore?
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-slate-600">
          Take a look around and get to know what GuiTestin has to offer.
        </p>
        <Link
          href="#categories"
          className="mt-7 inline-flex min-h-11 items-center justify-center rounded-lg bg-slate-900 px-6 text-sm font-semibold text-white transition hover:bg-slate-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-slate-900"
        >
          Browse collections
        </Link>
      </section>
    </main>
  );
}
