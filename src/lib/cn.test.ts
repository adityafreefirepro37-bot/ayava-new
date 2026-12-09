import { describe, expect, it } from "vitest";
import { cn } from "./cn";

describe("cn", () => {
  it("keeps a custom font size next to a text colour", () => {
    expect(cn("text-heading-lg", "text-fg")).toBe("text-heading-lg text-fg");
  });

  it("lets a later size or radius override an earlier one", () => {
    expect(cn("text-body", "text-caption")).toBe("text-caption");
    expect(cn("rounded-md", "rounded-panel")).toBe("rounded-panel");
  });

  it("keeps a brand gradient next to a background colour", () => {
    expect(cn("bg-surface", "bg-gradient-brand")).toBe("bg-surface bg-gradient-brand");
  });

  it("dedupes glow levels", () => {
    expect(cn("glow-sm", "glow-md")).toBe("glow-md");
  });
});
