"use client";

import { useState, type FormEvent } from "react";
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

const labelClassName =
  "text-xs font-medium tracking-[0.15em] uppercase text-navy/60 mb-2";

const inputClassName =
  "h-11 rounded-lg border-navy/10 bg-white focus:border-blue text-navy placeholder:text-navy/30";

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
      <div className="border-t border-navy/10 pt-8">
        <p className="text-navy">
          Thank you. We&apos;ll be in touch within one business day.
        </p>
      </div>
    );
  }

  return (
    <div className="border-t border-navy/10 pt-8">
      <form onSubmit={handleSubmit} noValidate className="space-y-6">
        {/* Name */}
        <div>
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
            <p className="text-red-600 text-xs mt-1">{errors.name}</p>
          )}
        </div>

        {/* Email */}
        <div>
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
            <p className="text-red-600 text-xs mt-1">{errors.email}</p>
          )}
        </div>

        {/* Project Type */}
        <div>
          <Label className={labelClassName}>Project Type</Label>
          <Select
            value={data.projectType}
            onValueChange={(val) => update("projectType", val ?? "")}
          >
            <SelectTrigger className="w-full h-11 rounded-lg border-navy/10">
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
        <div>
          <Label className={labelClassName}>Budget Range</Label>
          <Select
            value={data.budget}
            onValueChange={(val) => update("budget", val ?? "")}
          >
            <SelectTrigger className="w-full h-11 rounded-lg border-navy/10">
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

        {/* Message */}
        <div>
          <Label htmlFor="message" className={labelClassName}>
            Message
          </Label>
          <Textarea
            id="message"
            required
            placeholder="Tell us about your project, goals, and timeline..."
            value={data.message}
            onChange={(e) => update("message", e.target.value)}
            className="min-h-[140px] rounded-lg border-navy/10 bg-white focus:border-blue text-navy placeholder:text-navy/30"
          />
          {errors.message && (
            <p className="text-red-600 text-xs mt-1">{errors.message}</p>
          )}
        </div>

        {/* Submit */}
        <Button
          type="submit"
          variant="default"
          className="w-full h-11 rounded-lg bg-navy hover:bg-navy/90 text-white text-sm font-medium tracking-wide uppercase cursor-pointer"
        >
          Send Message
        </Button>
      </form>
    </div>
  );
}
