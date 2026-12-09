import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { FormField } from "./form-field";
import { Input } from "./input";
import { Textarea } from "./textarea";

describe("FormField", () => {
  it("labels the control and links the hint", () => {
    render(
      <FormField label="Email" hint="We reply within a day.">
        <Input type="email" />
      </FormField>,
    );
    const input = screen.getByLabelText("Email");
    expect(input).toHaveAccessibleDescription("We reply within a day.");
    expect(input).not.toHaveAttribute("aria-invalid");
  });

  it("marks the control invalid and describes it with the error", () => {
    render(
      <FormField label="Email" hint="Hint text." error="Enter an email address.">
        <Input type="email" />
      </FormField>,
    );
    const input = screen.getByLabelText("Email");
    expect(input).toHaveAttribute("aria-invalid", "true");
    expect(input).toHaveAccessibleDescription("Hint text. Enter an email address.");
  });

  it("exposes required state to assistive tech and in the label", () => {
    render(
      <FormField label="Name" required>
        <Textarea />
      </FormField>,
    );
    const textarea = screen.getByRole("textbox", { name: /Name/ });
    expect(textarea).toBeRequired();
    expect(screen.getByText("(required)")).toHaveClass("sr-only");
  });

  it("keeps an explicit id and describedby from the control", () => {
    render(
      <>
        <p id="extra">Extra help.</p>
        <FormField label="Company" id="company" hint="Optional.">
          <Input aria-describedby="extra" />
        </FormField>
      </>,
    );
    const input = screen.getByLabelText("Company");
    expect(input).toHaveAttribute("id", "company");
    expect(input).toHaveAccessibleDescription("Extra help. Optional.");
  });
});
