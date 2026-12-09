"use client";

import { ArrowRight, Search } from "lucide-react";
import Link from "next/link";
import { useId, useRef, useState } from "react";
import { Modal, ModalContent, ModalTrigger } from "@/components/ui/modal";
import { controlBase } from "@/components/forms/input";
import { cn } from "@/lib/cn";
import { searchSite, type SearchEntry, type SearchGroup } from "@/content/site/search";

const groups: readonly SearchGroup[] = ["Services", "Industries", "On this site"];
const suggestions = ["SEO", "Website", "Real estate", "Process", "AI"];

/**
 * Header search (reference 01a): a dialog that searches the site's own
 * content, services, industries and sections, entirely in the browser.
 * Nothing is sent anywhere.
 */
export function SiteSearch() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const id = useId();
  const field = useRef<HTMLInputElement>(null);
  const results = searchSite(query);
  const hasQuery = query.trim().length > 0;

  const close = () => setOpen(false);

  return (
    <Modal
      open={open}
      onOpenChange={(next) => {
        setOpen(next);
        if (!next) setQuery("");
      }}
    >
      <ModalTrigger asChild>
        <button
          type="button"
          aria-label="Search the site"
          className="text-fg hover:bg-hover inline-flex size-11 items-center justify-center rounded-pill transition-ui"
        >
          <Search aria-hidden="true" className="size-5 xl:size-6" />
        </button>
      </ModalTrigger>
      <ModalContent
        title="Search the site"
        size="lg"
        className="max-w-[42rem] md:top-24 md:translate-y-0"
        onOpenAutoFocus={(event) => {
          /* start in the search field, not on the close button */
          event.preventDefault();
          field.current?.focus();
        }}
      >
        <div className="grid gap-5">
          <div className="relative">
            <label htmlFor={`${id}-q`} className="sr-only">
              Search services, industries and pages
            </label>
            <Search
              aria-hidden="true"
              className="text-fg-muted pointer-events-none absolute top-1/2 left-3.5 size-5 -translate-y-1/2"
            />
            <input
              ref={field}
              id={`${id}-q`}
              type="search"
              autoComplete="off"
              placeholder="Search services, industries and pages"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              aria-describedby={`${id}-count`}
              className={cn(controlBase, "min-h-12 py-2 pl-11")}
            />
          </div>

          <p
            id={`${id}-count`}
            role="status"
            aria-live="polite"
            className="text-fg-muted text-caption"
          >
            {hasQuery
              ? results.length === 0
                ? `No results for "${query.trim()}".`
                : `${results.length} ${results.length === 1 ? "result" : "results"}`
              : "Try one of these:"}
          </p>

          {!hasQuery ? (
            <ul className="flex flex-wrap gap-2">
              {suggestions.map((term) => (
                <li key={term}>
                  <button
                    type="button"
                    onClick={() => setQuery(term)}
                    className="border-border-brand text-fg hover:bg-selected min-h-9 rounded-pill border px-3.5 text-body-sm transition-ui pointer-coarse:min-h-11"
                  >
                    {term}
                  </button>
                </li>
              ))}
            </ul>
          ) : null}

          {groups.map((group) => {
            const items = results.filter((entry) => entry.group === group);
            if (items.length === 0) return null;
            return (
              <section key={group} aria-labelledby={`${id}-${group.replace(/\s/g, "")}`}>
                <h3
                  id={`${id}-${group.replace(/\s/g, "")}`}
                  className="text-fg-muted text-micro mb-2 font-semibold tracking-eyebrow uppercase"
                >
                  {group}
                </h3>
                <ul className="grid gap-1">
                  {items.map((entry) => (
                    <ResultLink key={entry.href} entry={entry} onSelect={close} />
                  ))}
                </ul>
              </section>
            );
          })}
        </div>
      </ModalContent>
    </Modal>
  );
}

function ResultLink({ entry, onSelect }: { entry: SearchEntry; onSelect: () => void }) {
  return (
    <li>
      <Link
        href={entry.href}
        onClick={onSelect}
        className="hover:bg-hover focus-visible:bg-hover group -mx-3 flex items-center justify-between gap-4 rounded-md px-3 py-2.5 transition-ui"
      >
        <span className="grid gap-0.5">
          <span className="text-fg text-body-sm font-semibold">{entry.title}</span>
          <span className="text-fg-muted text-caption">{entry.description}</span>
        </span>
        <ArrowRight
          aria-hidden="true"
          className="text-accent-text size-4 shrink-0 transition-transform group-hover:translate-x-0.5"
        />
      </Link>
    </li>
  );
}
