const testimonials = [
  {
    quote:
      "The experience feels clear and effortless. I found what I needed quickly, and everything worked just as expected.",
    name: "Alex Morgan",
    role: "Sample customer",
    initials: "AM",
  },
  {
    quote:
      "A thoughtful experience from the first visit. The layout is simple, polished, and easy to navigate on any device.",
    name: "Sarah Chen",
    role: "Sample customer",
    initials: "SC",
  },
  {
    quote:
      "The attention to detail really stands out. It feels welcoming without making the experience complicated.",
    name: "James Wilson",
    role: "Sample customer",
    initials: "JW",
  },
];

export default function TestimonialsSection() {
  return (
    <section className="bg-neutral-50 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold tracking-wider text-indigo-600 uppercase">
            Testimonials
          </span>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-neutral-950 sm:text-4xl">
            Good experiences speak for themselves.
          </h2>
          <p className="mt-4 text-base leading-7 text-neutral-600">
            A few words about what makes an experience worth coming back to.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial) => (
            <figure
              key={testimonial.name}
              className="flex h-full flex-col rounded-lg border border-neutral-200 bg-white p-6 sm:p-8"
            >
              <div
                aria-label="5 out of 5 stars"
                className="text-lg tracking-widest text-amber-500"
              >
                ★★★★★
              </div>
              <blockquote className="mt-5 flex-1 text-base leading-7 text-neutral-700">
                “{testimonial.quote}”
              </blockquote>
              <figcaption className="mt-8 flex items-center gap-3 border-t border-neutral-100 pt-5">
                <div className="flex size-11 shrink-0 items-center justify-center rounded-full bg-indigo-50 text-sm font-semibold text-indigo-700">
                  {testimonial.initials}
                </div>
                <div>
                  <p className="text-sm font-semibold text-neutral-950">
                    {testimonial.name}
                  </p>
                  <p className="mt-0.5 text-xs text-neutral-500">
                    {testimonial.role}
                  </p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
        <p className="mt-6 text-center text-xs text-neutral-400">
          Sample testimonials — replace with verified customer feedback before launch.
        </p>
      </div>
    </section>
  );
}
