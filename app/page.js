
export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50 text-gray-900">
      <section className="bg-indigo-600 px-6 py-24 text-white">
        <div className="mx-auto max-w-6xl">
          <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-indigo-200">
            Welcome to GuiTestin
          </p>
          <h1 className="max-w-3xl text-4xl font-bold tracking-tight sm:text-6xl">
            Build something amazing with us.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-indigo-100">
            Discover useful resources, explore new ideas, and enjoy a simple
            experience designed around you.
          </p>
          <a
            href="#explore"
            className="mt-8 inline-flex rounded-lg bg-white px-6 py-3 font-semibold text-indigo-700 transition hover:bg-indigo-50"
          >
            Explore now
          </a>
        </div>
      </section>

      <section id="explore" className="mx-auto max-w-6xl px-6 py-20">
        <div className="mb-10">
          <h2 className="text-3xl font-bold">Explore what we offer</h2>
          <p className="mt-3 text-gray-600">
            Everything you need to get started.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[
            {
              title: "Simple Experience",
              description:
                "Enjoy a clean and easy-to-use experience across devices.",
            },
            {
              title: "Quality Content",
              description:
                "Explore useful information and carefully organized resources.",
            },
            {
              title: "Always Improving",
              description:
                "We continuously work to make things better for everyone.",
            },
          ].map((item) => (
            <article
              key={item.title}
              className="rounded-lg border border-gray-200 bg-white p-7 transition hover:border-indigo-300 hover:shadow-md"
            >
              <h3 className="text-xl font-semibold">{item.title}</h3>
              <p className="mt-3 leading-7 text-gray-600">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="border-t border-gray-200 bg-white px-6 py-16 text-center">
        <h2 className="text-2xl font-bold">Ready to get started?</h2>
        <p className="mt-3 text-gray-600">
          Take the next step and explore more.
        </p>
        <a
          href="#explore"
          className="mt-6 inline-flex rounded-lg bg-indigo-600 px-6 py-3 font-semibold text-white transition hover:bg-indigo-700"
        >
          Get started
        </a>
      </section>
    </main>
>>>>>>> AI/gpt
  );
}