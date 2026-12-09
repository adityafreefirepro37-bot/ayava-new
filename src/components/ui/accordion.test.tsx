import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "./accordion";

function renderAccordion() {
  return render(
    <Accordion type="single" collapsible>
      <AccordionItem value="a">
        <AccordionTrigger>Open item</AccordionTrigger>
        <AccordionContent>First panel</AccordionContent>
      </AccordionItem>
      <AccordionItem value="b" disabled>
        <AccordionTrigger>Disabled item</AccordionTrigger>
        <AccordionContent>Second panel</AccordionContent>
      </AccordionItem>
    </Accordion>,
  );
}

describe("Accordion", () => {
  it("wraps each trigger in a heading and toggles aria-expanded", () => {
    renderAccordion();
    const trigger = screen.getByRole("button", { name: "Open item" });
    expect(trigger.closest("h3")).not.toBeNull();
    expect(trigger).toHaveAttribute("aria-expanded", "false");
    fireEvent.click(trigger);
    expect(trigger).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByText("First panel")).toBeVisible();
  });

  it("disabled items are disabled, styled as disabled and do not open", () => {
    renderAccordion();
    const trigger = screen.getByRole("button", { name: "Disabled item" });
    expect(trigger).toBeDisabled();
    expect(trigger.className).toContain("disabled:opacity-50");
    fireEvent.click(trigger);
    expect(trigger).toHaveAttribute("aria-expanded", "false");
  });
});
