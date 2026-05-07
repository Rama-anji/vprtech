"use client";

import type { FormEvent } from "react";
import { useState } from "react";

type FormState = {
  name: string;
  email: string;
  phone: string;
  message: string;
};

const initialState: FormState = {
  name: "",
  email: "",
  phone: "",
  message: "",
};

export function ContactForm({ compact = false }: { compact?: boolean }) {
  const [form, setForm] = useState(initialState);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  function updateField(field: keyof FormState, value: string) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  async function submitForm(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setStatus("error");
      setFeedback("Name, email, and message are required.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setStatus("error");
      setFeedback("Please enter a valid email address.");
      return;
    }

    setStatus("loading");
    setFeedback("");

    const response = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    const data = await response.json().catch(() => ({ message: "Something went wrong." }));

    if (!response.ok) {
      setStatus("error");
      setFeedback(data.message ?? "Something went wrong.");
      return;
    }

    setStatus("success");
    setFeedback(data.message ?? "Thank you. Your message has been sent.");
    setForm(initialState);
  }

  return (
    <form onSubmit={submitForm} className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition-all duration-300 hover:shadow-xl">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="grid gap-2 text-sm font-medium text-slate-700">
          Name
          <input
            value={form.name}
            onChange={(event) => updateField("name", event.target.value)}
            className="rounded-2xl border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-blue-500"
            placeholder="Your name"
            autoComplete="name"
          />
        </label>
        <label className="grid gap-2 text-sm font-medium text-slate-700">
          Email
          <input
            value={form.email}
            onChange={(event) => updateField("email", event.target.value)}
            type="email"
            className="rounded-2xl border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-blue-500"
            placeholder="you@company.com"
            autoComplete="email"
          />
        </label>
        <label className={`grid gap-2 text-sm font-medium text-slate-700 ${compact ? "sm:col-span-2" : ""}`}>
          Phone
          <input
            value={form.phone}
            onChange={(event) => updateField("phone", event.target.value)}
            className="rounded-2xl border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-blue-500"
            placeholder="+1 555 0100"
            autoComplete="tel"
          />
        </label>
      </div>
      <label className="mt-5 grid gap-2 text-sm font-medium text-slate-700">
        Message
        <textarea
          value={form.message}
          onChange={(event) => updateField("message", event.target.value)}
          className="min-h-36 rounded-2xl border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-blue-500"
          placeholder="Tell us about your goals"
        />
      </label>
      <button
        type="submit"
        disabled={status === "loading"}
        className="mt-6 rounded-full bg-[#0A1628] px-7 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-60"
      >
        {status === "loading" ? "Sending..." : "Submit"}
      </button>
      {feedback ? (
        <p className={`mt-4 text-sm ${status === "success" ? "text-emerald-600" : "text-red-600"}`} role="status">
          {feedback}
        </p>
      ) : null}
    </form>
  );
}
