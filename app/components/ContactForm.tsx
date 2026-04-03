"use client";

import { useState, type FormEvent } from "react";
import ScrollReveal from "./ScrollReveal";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";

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

const inputClassName =
  "h-12 rounded-xl border-cream focus:border-blue bg-white text-navy placeholder:text-gray-400";

const labelClassName =
  "text-sm font-semibold text-navy uppercase tracking-wider mb-2";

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

  if (submitted) {
    return (
      <ScrollReveal>
        <Card className="rounded-2xl border-0 shadow-sm">
          <CardContent className="p-8 lg:p-10">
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
                Thanks! We&apos;ll be in touch within 24 hours.
              </h3>
              <p className="mt-3 text-navy/60">
                We&apos;ll review your message and get back to you shortly.
              </p>
            </div>
          </CardContent>
        </Card>
      </ScrollReveal>
    );
  }

  return (
    <ScrollReveal>
      <Card className="rounded-2xl border-0 shadow-sm">
        <CardContent className="p-8 lg:p-10">
          <form onSubmit={handleSubmit} noValidate className="space-y-6">
            {/* Name */}
            <div className="space-y-2">
              <Label htmlFor="name" className={labelClassName}>
                Name
              </Label>
              <Input
                id="name"
                type="text"
                required
                placeholder="Your full name"
                value={data.name}
                onChange={(e) => update("name", e.target.value)}
                className={inputClassName}
              />
              {errors.name && (
                <p className="text-sm text-red-500">{errors.name}</p>
              )}
            </div>

            {/* Email */}
            <div className="space-y-2">
              <Label htmlFor="email" className={labelClassName}>
                Email
              </Label>
              <Input
                id="email"
                type="email"
                required
                placeholder="you@company.com"
                value={data.email}
                onChange={(e) => update("email", e.target.value)}
                className={inputClassName}
              />
              {errors.email && (
                <p className="text-sm text-red-500">{errors.email}</p>
              )}
            </div>

            {/* Two-col: Project Type & Budget */}
            <div className="grid gap-6 sm:grid-cols-2">
              {/* Project Type */}
              <div className="space-y-2">
                <Label className={labelClassName}>Project Type</Label>
                <Select
                  value={data.projectType}
                  onValueChange={(val) => update("projectType", val ?? "")}
                >
                  <SelectTrigger className="w-full h-12 rounded-xl border-cream focus:border-blue bg-white text-navy">
                    <SelectValue placeholder="Select a type" />
                  </SelectTrigger>
                  <SelectContent>
                    {projectTypes.map((type) => (
                      <SelectItem key={type} value={type}>
                        {type}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Budget Range */}
              <div className="space-y-2">
                <Label className={labelClassName}>Budget Range</Label>
                <Select
                  value={data.budget}
                  onValueChange={(val) => update("budget", val ?? "")}
                >
                  <SelectTrigger className="w-full h-12 rounded-xl border-cream focus:border-blue bg-white text-navy">
                    <SelectValue placeholder="Select a range" />
                  </SelectTrigger>
                  <SelectContent>
                    {budgetRanges.map((range) => (
                      <SelectItem key={range} value={range}>
                        {range}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Message */}
            <div className="space-y-2">
              <Label htmlFor="message" className={labelClassName}>
                Message
              </Label>
              <Textarea
                id="message"
                required
                placeholder="Tell us about your project, goals, and timeline..."
                value={data.message}
                onChange={(e) => update("message", e.target.value)}
                className={`${inputClassName} min-h-[120px]`}
              />
              {errors.message && (
                <p className="text-sm text-red-500">{errors.message}</p>
              )}
            </div>

            {/* Submit */}
            <Button
              type="submit"
              variant="default"
              className="w-full h-12 rounded-xl bg-blue hover:bg-navy text-white font-semibold text-base cursor-pointer"
            >
              Send Message
            </Button>
          </form>
        </CardContent>
      </Card>
    </ScrollReveal>
  );
}
