"use client";

import {
  Copy,
  Download,
  LogOut,
  MoreHorizontal,
  RotateCcw,
  Settings,
  SlidersHorizontal,
} from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";
import {
  Checkbox,
  FormError,
  FormField,
  Input,
  RadioGroup,
  Select,
  Switch,
  Textarea,
} from "@/components/forms";
import { Button } from "@/components/ui/button";
import { Drawer, DrawerClose, DrawerContent, DrawerTrigger } from "@/components/ui/drawer";
import {
  Dropdown,
  DropdownCheckboxItem,
  DropdownContent,
  DropdownItem,
  DropdownLabel,
  DropdownSeparator,
  DropdownTrigger,
} from "@/components/ui/dropdown";
import { Modal, ModalClose, ModalContent, ModalTrigger } from "@/components/ui/modal";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { useToast, type ToastTone } from "@/components/ui/toast";
import { Reveal, Stagger, StaggerItem, type PresetName } from "@/design-system/animations";

export function ModalDemo() {
  return (
    <Modal>
      <ModalTrigger asChild>
        <Button variant="secondary">Open modal</Button>
      </ModalTrigger>
      <ModalContent
        title="Modal title"
        description="Focus is trapped inside. Escape, the close button or either action closes it."
        footer={
          <>
            <ModalClose asChild>
              <Button variant="ghost">Cancel</Button>
            </ModalClose>
            <ModalClose asChild>
              <Button>Confirm</Button>
            </ModalClose>
          </>
        }
      >
        <p className="text-fg-secondary text-body-sm">
          Sample body content. Dialogs hold one focused task; keep them short and scroll the body,
          not the page, when content grows.
        </p>
      </ModalContent>
    </Modal>
  );
}

export function DrawerDemo() {
  return (
    <Drawer>
      <DrawerTrigger asChild>
        <Button variant="secondary" leadingIcon={<SlidersHorizontal />}>
          Open drawer
        </Button>
      </DrawerTrigger>
      <DrawerContent
        title="Filters"
        description="Side sheet for secondary tasks. Same focus behaviour as a modal."
        footer={
          <DrawerClose asChild>
            <Button fullWidth>Done</Button>
          </DrawerClose>
        }
      >
        <div className="grid gap-2">
          <Checkbox label="Sample option one" defaultChecked />
          <Checkbox label="Sample option two" />
          <Switch label="Sample setting" />
        </div>
      </DrawerContent>
    </Drawer>
  );
}

export function DropdownDemo() {
  const [compact, setCompact] = useState(false);
  return (
    <Dropdown>
      <DropdownTrigger asChild>
        <Button variant="secondary" trailingIcon={<MoreHorizontal />}>
          Actions
        </Button>
      </DropdownTrigger>
      <DropdownContent>
        <DropdownLabel>Sample actions</DropdownLabel>
        <DropdownItem>
          <Copy aria-hidden="true" /> Duplicate
        </DropdownItem>
        <DropdownItem>
          <Download aria-hidden="true" /> Export
        </DropdownItem>
        <DropdownItem disabled>
          <Settings aria-hidden="true" /> Settings (disabled)
        </DropdownItem>
        <DropdownSeparator />
        <DropdownCheckboxItem checked={compact} onCheckedChange={(v) => setCompact(v === true)}>
          Compact view
        </DropdownCheckboxItem>
        <DropdownSeparator />
        <DropdownItem destructive>
          <LogOut aria-hidden="true" /> Destructive action
        </DropdownItem>
      </DropdownContent>
    </Dropdown>
  );
}

export function PopoverDemo() {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline">Open popover</Button>
      </PopoverTrigger>
      <PopoverContent>
        <p className="text-fg text-body-sm font-semibold">Popover</p>
        <p className="text-fg-secondary mt-1 text-body-sm">
          Non-modal panel anchored to its trigger. It can hold interactive content; Escape closes
          it.
        </p>
      </PopoverContent>
    </Popover>
  );
}

const toastSamples: Record<ToastTone, { title: string; description: string }> = {
  info: { title: "Information", description: "A neutral update for the user." },
  success: { title: "Saved", description: "Sample success message." },
  warning: { title: "Check this", description: "Sample warning message." },
  error: {
    title: "Something failed",
    description: "Errors stay for 10 seconds and are announced assertively.",
  },
};

export function ToastDemo() {
  const toast = useToast();
  return (
    <div className="flex flex-wrap gap-3">
      {(Object.keys(toastSamples) as ToastTone[]).map((tone) => (
        <Button
          key={tone}
          variant="secondary"
          size="sm"
          onClick={() => toast({ ...toastSamples[tone], tone })}
        >
          Show {tone} toast
        </Button>
      ))}
    </div>
  );
}

/** Local validation only: nothing is submitted or sent anywhere. */
export function FormDemo() {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [done, setDone] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const formRef = useRef<HTMLFormElement>(null);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const next: Record<string, string> = {};
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    if (!name) next.name = "Enter your name.";
    if (!email) next.email = "Enter your email address.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      next.email = "Enter an email address like name@example.com.";
    if (!data.get("topic")) next.topic = "Choose a topic.";
    setErrors(next);
    setDone(Object.keys(next).length === 0);
    setAttempt((n) => n + 1);
  }

  /* After the errors have rendered, move focus to the first invalid field. */
  useEffect(() => {
    if (attempt === 0) return;
    formRef.current?.querySelector<HTMLElement>("[aria-invalid='true']")?.focus();
  }, [attempt]);

  return (
    <form
      ref={formRef}
      noValidate
      onSubmit={onSubmit}
      className="grid gap-5"
      aria-describedby="form-demo-note"
    >
      <p id="form-demo-note" className="text-fg-muted text-caption">
        Demo form: validates in the browser only. Nothing is submitted or stored.
      </p>
      <div className="grid gap-5 md:grid-cols-2">
        <FormField label="Name" required error={errors.name}>
          <Input name="name" autoComplete="name" />
        </FormField>
        <FormField label="Email" required hint="We use this to reply." error={errors.email}>
          <Input name="email" type="email" autoComplete="email" inputMode="email" />
        </FormField>
      </div>
      <FormField label="Topic" required error={errors.topic}>
        <Select
          name="topic"
          options={[
            { value: "a", label: "Sample topic A" },
            { value: "b", label: "Sample topic B" },
            { value: "c", label: "Unavailable topic", disabled: true },
          ]}
        />
      </FormField>
      <FormField label="Message" hint="Optional.">
        <Textarea name="message" />
      </FormField>
      <RadioGroup
        legend="Preferred contact"
        name="contact"
        defaultValue="email"
        orientation="horizontal"
        options={[
          { value: "email", label: "Email" },
          { value: "phone", label: "Phone" },
        ]}
      />
      <Checkbox
        name="updates"
        label="Sample consent checkbox"
        description="Helper text sits under the label."
      />
      <FormField label="Disabled input">
        <Input disabled defaultValue="Not editable" />
      </FormField>
      <FormError>
        {Object.keys(errors).length > 0 ? "Fix the highlighted fields and try again." : null}
      </FormError>
      <div className="flex flex-wrap items-center gap-4">
        <Button type="submit">Validate form</Button>
        <p aria-live="polite" className="text-success text-body-sm">
          {done ? "All fields are valid (nothing was sent)." : ""}
        </p>
      </div>
    </form>
  );
}

const motionPresets: PresetName[] = [
  "fadeIn",
  "fadeUp",
  "slideInLeft",
  "slideInRight",
  "scaleReveal",
];

export function MotionDemo() {
  const [run, setRun] = useState(0);
  return (
    <div className="grid gap-6">
      <div className="flex flex-wrap items-center gap-3">
        <Button
          variant="secondary"
          size="sm"
          leadingIcon={<RotateCcw />}
          onClick={() => setRun((n) => n + 1)}
        >
          Replay
        </Button>
        <p className="text-fg-muted text-caption">
          With “reduce motion” on, content appears without movement.
        </p>
      </div>
      <div key={run} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {motionPresets.map((preset, i) => (
          <Reveal key={preset} preset={preset} trigger="mount" delay={i * 0.06}>
            <div className="border-border bg-surface grid h-24 place-items-center rounded-lg border">
              <code className="text-fg-secondary font-mono text-caption">{preset}</code>
            </div>
          </Reveal>
        ))}
      </div>
      <Stagger key={`s-${run}`} className="grid grid-cols-3 gap-3 sm:grid-cols-6">
        {Array.from({ length: 6 }, (_, i) => (
          <StaggerItem key={i}>
            <div className="bg-gradient-panel border-border-brand grid h-14 place-items-center rounded-md border">
              <span className="text-fg-muted text-caption">stagger {i + 1}</span>
            </div>
          </StaggerItem>
        ))}
      </Stagger>
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="border-border bg-surface rounded-lg border p-5 transition-ui motion-safe:hover:-translate-y-1 hover:border-border-brand hover:glow-sm">
          <p className="text-fg text-body-sm font-semibold">Hover lift</p>
          <p className="text-fg-muted text-caption">
            −4px on hover (pointer only), no layout shift.
          </p>
        </div>
        <div className="bg-gradient-brand animate-gradient-shift text-fg-on-gradient rounded-lg bg-size-[200%_100%] p-5">
          <p className="text-body-sm font-semibold">Gradient movement</p>
          <p className="text-caption">12s drift; stops under reduced motion.</p>
        </div>
      </div>
    </div>
  );
}
