"use client";

import { useState, type FormEvent } from "react";
import ScrollReveal from "./ScrollReveal";

type FormData = {
  name: string;
  email: string;
  projectType: string;
  budget: string;
  message: string;
};

type FormErrors = Partial<Record<keyof FormData, string>>;

const projectTypes = [
  "AI & Machine Learning",
  "Web Development",
  "Data & Analytics",
  "Consulting & Strategy",
  "Other",
];

const budgetRanges = [
  "Under $5K",
  "$5K\u2013$15K",
  "$15K\u2013$50K",
  "$50K+",
  "Not sure yet",
];

const initialData: FormData = {
  name: "",
  email: "",
  projectType: "",
  budget: "",
  message: "",
};

export default function ContactForm() {
  const [data, setData] = useState<FormData>(initialData);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  function validate(): FormErrors {
    const errs: FormErrors = {};

    if (!data.name.trim()) {
      errs.name = "Name is required.";
    }

    if (!data.email.trim()) {
      errs.email = "Email is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
      errs.email = "Please enter a valid email address.";
    }

    if (!data.message.trim()) {
      errs.message = "Message is required.";
    } else if (data.message.trim().length < 20) {
      errs.message = "Please write at least 20 characters.";
    }

    return errs;
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);

    if (Object.keys(errs).length === 0) {
      setSubmitted(true);
    }
  }

  function update(field: keyof FormData, value: string) {
    setData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  }

  const inputBase =
    "w-full rounded-xl border-2 border-[#f8f3e9] bg-white px-5 py-4 text-navy placeholder:text-gray-400 transition-colors duration-200 focus:border-blue focus:outline-none";

  const labelBase =
    "mb-2 block text-sm font-semibold uppercase tracking-wide text-navy";

  if (submitted) {
    return (
      <ScrollReveal>
        <div className="rounded-3xl bg-white p-10 shadow-sm">
          <div className="rounded-2xl border border-emerald-200 bg-emerald-50 px-8 py-12 text-center">
            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100">
              <svg
                className="h-8 w-8 text-emerald-600"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4.5 12.75l6 6 9-13.5"
                />
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-navy">
              Thanks! We&apos;ll be in touch soon.
            </h3>
            <p className="mt-3 text-navy/60">
              We typically respond within 24 hours.
            </p>
          </div>
        </div>
      </ScrollReveal>
    );
  }

  return (
    <ScrollReveal>
      <form
        onSubmit={handleSubmit}
        noValidate
        className="rounded-3xl bg-white p-10 shadow-sm"
      >
        <div className="space-y-6">
          {/* Name */}
          <div>
            <label htmlFor="name" className={labelBase}>
              Name
            </label>
            <input
              id="name"
              type="text"
              required
              placeholder="Your full name"
              value={data.name}
              onChange={(e) => update("name", e.target.value)}
              className={inputBase}
            />
            {errors.name && (
              <p className="mt-1.5 text-sm text-red-500">{errors.name}</p>
            )}
          </div>

          {/* Email */}
          <div>
            <label htmlFor="email" className={labelBase}>
              Email
            </label>
            <input
              id="email"
              type="email"
              required
              placeholder="you@company.com"
              value={data.email}
              onChange={(e) => update("email", e.target.value)}
              className={inputBase}
            />
            {errors.email && (
              <p className="mt-1.5 text-sm text-red-500">{errors.email}</p>
            )}
          </div>

          {/* Two-col: Project Type & Budget */}
          <div className="grid gap-6 sm:grid-cols-2">
            {/* Project Type */}
            <div>
              <label htmlFor="projectType" className={labelBase}>
                Project Type
              </label>
              <select
                id="projectType"
                value={data.projectType}
                onChange={(e) => update("projectType", e.target.value)}
                className={`${inputBase} appearance-none bg-[url('data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2020%2020%22%20fill%3D%22%2309294d%22%3E%3Cpath%20fill-rule%3D%22evenodd%22%20d%3D%22M5.23%207.21a.75.75%200%20011.06.02L10%2011.168l3.71-3.938a.75.75%200%20111.08%201.04l-4.25%204.5a.75.75%200%2001-1.08%200l-4.25-4.5a.75.75%200%2001.02-1.06z%22%20clip-rule%3D%22evenodd%22%2F%3E%3C%2Fsvg%3E')] bg-[length:1.25rem] bg-[right_1rem_center] bg-no-repeat pr-12`}
              >
                <option value="">Select a type</option>
                {projectTypes.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </div>

            {/* Budget Range */}
            <div>
              <label htmlFor="budget" className={labelBase}>
                Budget Range
              </label>
              <select
                id="budget"
                value={data.budget}
                onChange={(e) => update("budget", e.target.value)}
                className={`${inputBase} appearance-none bg-[url('data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2020%2020%22%20fill%3D%22%2309294d%22%3E%3Cpath%20fill-rule%3D%22evenodd%22%20d%3D%22M5.23%207.21a.75.75%200%20011.06.02L10%2011.168l3.71-3.938a.75.75%200%20111.08%201.04l-4.25%204.5a.75.75%200%2001-1.08%200l-4.25-4.5a.75.75%200%2001.02-1.06z%22%20clip-rule%3D%22evenodd%22%2F%3E%3C%2Fsvg%3E')] bg-[length:1.25rem] bg-[right_1rem_center] bg-no-repeat pr-12`}
              >
                <option value="">Select a range</option>
                {budgetRanges.map((range) => (
                  <option key={range} value={range}>
                    {range}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Message */}
          <div>
            <label htmlFor="message" className={labelBase}>
              Message
            </label>
            <textarea
              id="message"
              required
              rows={5}
              placeholder="Tell us about your project, goals, and timeline..."
              value={data.message}
              onChange={(e) => update("message", e.target.value)}
              className={`${inputBase} resize-none`}
            />
            {errors.message && (
              <p className="mt-1.5 text-sm text-red-500">{errors.message}</p>
            )}
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full rounded-xl bg-blue py-4 font-semibold text-white transition-colors duration-200 hover:bg-navy cursor-pointer"
          >
            Send Message
          </button>
        </div>
      </form>
    </ScrollReveal>
  );
}
