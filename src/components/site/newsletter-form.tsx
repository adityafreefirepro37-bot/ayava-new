"use client";

import { ArrowRight, Bell, FileText, Mail, Sparkles } from "lucide-react";
import { useId, useState, type FormEvent } from "react";
import { FormField } from "@/components/forms/form-field";
import { Input } from "@/components/forms/input";
import { StatusIndicator } from "@/components/ui/status-indicator";
import { GradientText } from "@/components/visual/gradient-text";
import { footerCopy } from "@/content/site/footer";
import { cn } from "@/lib/cn";

/* Deliberately simple: one @, something before it, a dot in the domain, no spaces. */
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateEmail(value: string): string | null {
  const email = value.trim();
  if (!email) return "Enter your email address.";
  if (!EMAIL.test(email)) return "Enter an email address in the format name@example.com.";
  return null;
}

const topicIcons = { sparkles: Sparkles, file: FileText, bell: Bell } as const;

/**
 * Footer newsletter sign-up (footer reference, FD-18). No email provider is
 * configured (NOT_CONFIGURED), so a valid address is NOT stored or sent
 * anywhere, and the form says exactly that. It never shows a "subscribed"
 * success state.
 */
export function NewsletterForm() {
  const id = useId();
  const [error, setError] = useState<string | null>(null);
  const [checked, setChecked] = useState(false);
  const copy = footerCopy.newsletter;

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const value = new FormData(event.currentTarget).get("email");
    const message = validateEmail(typeof value === "string" ? value : "");
    setError(message);
    setChecked(!message);
    if (message) document.getElementById(`${id}-email`)?.focus();
  }

  return (
    <form onSubmit={onSubmit} noValidate aria-labelledby={`${id}-title`} className="grid gap-5">
      <div className="grid gap-2">
        <p
          id={`${id}-title`}
          className="font-display text-fg text-heading-md leading-tight font-semibold"
        >
          {copy.titleStart} <GradientText>{copy.titleAccent}</GradientText>
        </p>
        <p className="text-fg-secondary text-body-sm">{copy.supporting}</p>
      </div>

      <FormField
        label={<span className="sr-only">Email address</span>}
        error={error}
        id={`${id}-email`}
        className="gap-0"
      >
        <div className="relative">
          <Mail
            aria-hidden="true"
            className="text-fg-secondary pointer-events-none absolute top-1/2 left-5 size-5 -translate-y-1/2"
          />
          <Input
            name="email"
            type="email"
            autoComplete="email"
            inputMode="email"
            placeholder="Enter your email address"
            className="bg-bg/60 2xl:text-body-sm min-h-14 rounded-full pr-15 pl-12"
            onChange={() => {
              if (checked) setChecked(false);
            }}
          />
          <button
            type="submit"
            aria-label="Subscribe"
            className="bg-gradient-cta text-fg-on-gradient transition-ui hover:glow-sm focus-visible:outline-focus-ring absolute top-1/2 right-1.5 inline-flex size-11 -translate-y-1/2 items-center justify-center rounded-full hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2"
          >
            <ArrowRight aria-hidden="true" className="size-5" />
          </button>
        </div>
      </FormField>

      <div aria-live="polite" aria-atomic="true" className="empty:hidden">
        {checked ? (
          <div className="border-border bg-surface grid gap-1.5 rounded-md border p-3">
            <StatusIndicator status="not-configured" label="Newsletter not configured" />
            <p className="text-fg-secondary text-caption">
              Newsletter sign-up is not set up yet, so your address was not saved or sent.
            </p>
          </div>
        ) : null}
      </div>

      <ul aria-label="What the newsletter covers" className="grid grid-cols-3">
        {copy.topics.map((topic, i) => {
          const Icon = topicIcons[topic.icon];
          return (
            <li
              key={topic.label}
              className={cn(
                "grid justify-items-center gap-2 px-2 text-center",
                i > 0 && "border-divider border-l",
              )}
            >
              <Icon aria-hidden="true" className="text-accent-text size-7" strokeWidth={1.5} />
              <span className="text-fg-secondary text-caption leading-snug">{topic.label}</span>
            </li>
          );
        })}
      </ul>
    </form>
  );
}
