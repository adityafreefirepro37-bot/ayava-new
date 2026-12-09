import { notFound } from "next/navigation";

/**
 * Development-only routes (the design-system showcase and route reservations)
 * call this first. In a production build NODE_ENV is "production", so the
 * route renders the 404 page and is never publicly reachable.
 */
export const isDevelopment = process.env.NODE_ENV !== "production";

export function assertDevelopment(): void {
  if (!isDevelopment) notFound();
}
