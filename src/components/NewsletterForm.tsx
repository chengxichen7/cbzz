"use client";

import { useState } from "react";

export function NewsletterForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "done" | "error">("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const email = new FormData(e.currentTarget).get("email");
    setStatus("loading");
    const res = await fetch("/api/newsletter", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    }).catch(() => null);
    setStatus(res?.ok ? "done" : "error");
  }

  if (status === "done") {
    return <p className="mt-5 text-sm font-medium text-brand">Thanks! Check your inbox for your welcome code.</p>;
  }

  return (
    <form onSubmit={onSubmit} className="mt-5 flex gap-2">
      <label htmlFor="newsletter-email" className="sr-only">
        Email address
      </label>
      <input
        id="newsletter-email"
        name="email"
        type="email"
        required
        placeholder="you@example.com"
        className="min-w-0 flex-1 rounded-full border border-stone bg-white px-4 py-2.5 text-sm outline-none focus:border-brand"
      />
      <button className="btn btn-primary !px-5 !py-2.5" disabled={status === "loading"}>
        Subscribe
      </button>
      {status === "error" && <p className="sr-only" role="alert">Something went wrong.</p>}
    </form>
  );
}
