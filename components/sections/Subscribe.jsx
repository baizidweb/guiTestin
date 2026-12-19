"use client";

import { useState } from "react";

export default function Subscribe() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    setMessage("Thanks for your interest! Email subscriptions are not connected yet.");
    setEmail("");
  }

  return (
    <section className="bg-indigo-600 py-14 sm:py-16">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-8 px-4 text-center sm:px-6 lg:flex-row lg:justify-between lg:px-8 lg:text-left">
        <div className="max-w-xl text-white">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-indigo-200">
            Stay in the loop
          </p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
            Get updates in your inbox.
          </h2>
          <p className="mt-3 text-sm leading-6 text-indigo-100 sm:text-base">
            Subscribe to receive our latest news, updates, and occasional offers.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="w-full max-w-lg"
        >
          <div className="flex flex-col gap-3 rounded-lg bg-white p-2 sm:flex-row">
            <label htmlFor="subscribe-email" className="sr-only">
              Email address
            </label>
            <input
              id="subscribe-email"
              type="email"
              value={email}
              onChange={(event) => {
                setEmail(event.target.value);
                setMessage("");
              }}
              placeholder="Enter your email address"
              autoComplete="email"
              required
              className="min-w-0 flex-1 rounded-md border border-neutral-200 bg-white px-4 py-3 text-sm text-neutral-900 outline-none placeholder:text-neutral-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
            />
            <button
              type="submit"
              className="cursor-pointer rounded-md bg-neutral-950 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-neutral-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
            >
              Subscribe
            </button>
          </div>
          <p
            aria-live="polite"
            className="mt-3 min-h-5 text-left text-xs text-indigo-100"
          >
            {message || "No spam. Unsubscribe whenever you like."}
          </p>
        </form>
      </div>
    </section> 
  );
}
