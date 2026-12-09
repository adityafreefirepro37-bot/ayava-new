import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Button, IconButton, TextLink } from "./button";

describe("Button", () => {
  it("defaults to type=button so it never submits a form by accident", () => {
    render(<Button>Save</Button>);
    expect(screen.getByRole("button", { name: "Save" })).toHaveAttribute("type", "button");
  });

  it("runs its handler on click and is focusable (native button)", () => {
    const onClick = vi.fn();
    render(<Button onClick={onClick}>Go</Button>);
    const button = screen.getByRole("button", { name: "Go" });
    fireEvent.click(button);
    button.focus();
    expect(onClick).toHaveBeenCalledTimes(1);
    expect(button).toHaveFocus();
  });

  it("is disabled and aria-busy while loading, and ignores clicks", () => {
    const onClick = vi.fn();
    render(
      <Button loading onClick={onClick}>
        Saving
      </Button>,
    );
    const button = screen.getByRole("button", { name: "Saving" });
    fireEvent.click(button);
    expect(button).toBeDisabled();
    expect(button).toHaveAttribute("aria-busy", "true");
    expect(onClick).not.toHaveBeenCalled();
  });

  it("renders the child element with asChild (links stay links)", () => {
    render(
      <Button asChild>
        <a href="/contact">Contact</a>
      </Button>,
    );
    const link = screen.getByRole("link", { name: "Contact" });
    expect(link).toHaveAttribute("href", "/contact");
    expect(screen.queryByRole("button")).toBeNull();
  });
});

describe("IconButton", () => {
  it("has an accessible name from its label", () => {
    render(<IconButton label="Search" icon={<svg />} />);
    expect(screen.getByRole("button", { name: "Search" })).toBeInTheDocument();
  });
});

describe("TextLink", () => {
  it("marks external links and announces the new tab", () => {
    render(
      <TextLink href="https://example.com" external>
        Docs
      </TextLink>,
    );
    const link = screen.getByRole("link", { name: "Docs (opens in a new tab)" });
    expect(link).toHaveAttribute("target", "_blank");
    expect(link).toHaveAttribute("rel", "noopener noreferrer");
  });
});
