import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { NewsletterForm, validateEmail } from "./newsletter-form";

describe("validateEmail", () => {
  it.each([
    ["", "Enter your email address."],
    ["   ", "Enter your email address."],
    ["name", "Enter an email address in the format name@example.com."],
    ["name@example", "Enter an email address in the format name@example.com."],
    ["na me@example.com", "Enter an email address in the format name@example.com."],
    ["name@example.com", null],
  ])("%j → %j", (value, expected) => {
    expect(validateEmail(value)).toBe(expected);
  });
});

describe("NewsletterForm", () => {
  const submit = () => fireEvent.click(screen.getByRole("button", { name: /Subscribe/ }));
  const field = () => screen.getByRole("textbox", { name: /Email address/ });

  it("an empty submit shows a linked error, marks the field invalid and focuses it", () => {
    render(<NewsletterForm />);
    submit();
    expect(field()).toHaveAttribute("aria-invalid", "true");
    expect(field()).toHaveAccessibleDescription("Enter your email address.");
    expect(field()).toHaveFocus();
    expect(screen.queryByText(/not configured/i)).toBeNull();
  });

  it("an invalid address shows the format error", () => {
    render(<NewsletterForm />);
    fireEvent.change(field(), { target: { value: "name@" } });
    submit();
    expect(field()).toHaveAccessibleDescription(
      "Enter an email address in the format name@example.com.",
    );
  });

  it("a valid address reports NOT_CONFIGURED honestly and never claims success", () => {
    render(<NewsletterForm />);
    fireEvent.change(field(), { target: { value: "name@example.com" } });
    submit();
    expect(field()).not.toHaveAttribute("aria-invalid");
    expect(screen.getByText("Newsletter not configured")).toBeInTheDocument();
    expect(screen.getByText(/your address was not saved or sent/)).toBeInTheDocument();
    expect(screen.queryByText(/subscribed|thank you|success/i)).toBeNull();
  });
});
