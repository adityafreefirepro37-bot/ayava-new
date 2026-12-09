import {
  ArrowRight,
  BarChart3,
  Bell,
  Bot,
  Building2,
  GraduationCap,
  HeartPulse,
  Inbox,
  Megaphone,
  Palette,
  Plus,
  Search,
  ShoppingBag,
  Sparkles,
  Trash2,
} from "lucide-react";
import Link from "next/link";
import {
  FeatureCard,
  IndustryCard,
  InsightCard,
  PortfolioCard,
  ServiceCard,
  TestimonialCard,
} from "@/components/cards";
import { Divider } from "@/components/layout/divider";
import { Grid } from "@/components/layout/grid";
import { Stack } from "@/components/layout/stack";
import { Surface } from "@/components/layout/surface";
import { AnnouncementBar, Breadcrumbs, Navbar, type NavItem } from "@/components/navigation";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button, IconButton, TextLink } from "@/components/ui/button";
import { Carousel } from "@/components/ui/carousel";
import { EmptyState } from "@/components/ui/empty-state";
import { ProgressBar } from "@/components/ui/progress-bar";
import { Skeleton } from "@/components/ui/skeleton";
import { StatusIndicator } from "@/components/ui/status-indicator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Tooltip } from "@/components/ui/tooltip";
import { Heading, Paragraph } from "@/components/ui/typography";
import {
  FlowWave,
  GeometricMotif,
  GlowFrame,
  GradientBackground,
  GradientText,
  LayeredPanel,
} from "@/components/visual";
import type { VerifiedTestimonial } from "@/types/content";
import {
  DrawerDemo,
  DropdownDemo,
  FormDemo,
  ModalDemo,
  MotionDemo,
  PopoverDemo,
  ToastDemo,
} from "./demos";
import { DemoBlock, SampleTag, ShowcaseSection } from "./showcase-section";

/* Every link in the showcase points at a real section of this page. */
export const showcaseNav: NavItem[] = [
  {
    type: "menu",
    label: "Foundations",
    groups: [
      {
        title: "Foundations",
        links: [
          {
            label: "Colour",
            href: "#colour",
            description: "Logo-derived palette and semantic tokens",
          },
          { label: "Typography", href: "#typography", description: "Sora and Inter, fluid scale" },
          { label: "Tokens", href: "#tokens", description: "Spacing, radius, depth, breakpoints" },
        ],
      },
      {
        title: "Brand",
        links: [
          {
            label: "Visual elements",
            href: "#visual",
            description: "Waves, light, panels, motifs",
          },
          { label: "Motion", href: "#motion", description: "Presets and reduced motion" },
        ],
      },
    ],
  },
  {
    type: "menu",
    label: "Components",
    groups: [
      {
        title: "Actions and navigation",
        links: [
          { label: "Buttons", href: "#buttons" },
          { label: "Navigation", href: "#navigation" },
        ],
      },
      {
        title: "Content",
        links: [
          { label: "Cards", href: "#cards" },
          { label: "Data display", href: "#data" },
        ],
      },
      {
        title: "Input and overlays",
        links: [
          { label: "Forms", href: "#forms" },
          { label: "Interaction", href: "#interaction" },
        ],
      },
    ],
  },
  { type: "link", label: "Light surfaces", href: "#light" },
];

export function ShowcaseHeader() {
  return (
    <Navbar
      items={showcaseNav}
      action={{ label: "View tokens", href: "#tokens" }}
      homeHref="/design-system"
      announcement={
        <AnnouncementBar link={{ label: "Jump to forms", href: "#forms" }}>
          Development-only showcase. It returns 404 in production builds.
        </AnnouncementBar>
      }
    />
  );
}

export function ButtonsSection() {
  return (
    <ShowcaseSection
      id="buttons"
      eyebrow="Components"
      title="Buttons and links"
      description="One primary gradient action per view. Buttons act; links navigate. Every control is at least 44px tall on touch screens."
      tone="secondary"
    >
      <DemoBlock title="Variants">
        <Stack direction="row" wrap gap="3" align="center">
          <Button trailingIcon={<ArrowRight />}>Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="link">Link style</Button>
        </Stack>
      </DemoBlock>
      <div className="grid gap-8 lg:grid-cols-2">
        <DemoBlock title="Sizes">
          <Stack direction="row" wrap gap="3" align="center">
            <Button size="sm">Small</Button>
            <Button size="md">Medium</Button>
            <Button size="lg">Large</Button>
          </Stack>
        </DemoBlock>
        <DemoBlock title="States">
          <Stack direction="row" wrap gap="3" align="center">
            <Button disabled>Disabled</Button>
            <Button variant="secondary" disabled>
              Disabled
            </Button>
            <Button loading>Saving</Button>
          </Stack>
        </DemoBlock>
        <DemoBlock
          title="Icon buttons"
          note="Each has an accessible name (also shown as a tooltip title)."
        >
          <Stack direction="row" wrap gap="3" align="center">
            <IconButton label="Search" icon={<Search />} />
            <IconButton label="Notifications" icon={<Bell />} variant="secondary" />
            <IconButton label="Add item" icon={<Plus />} variant="outline" />
            <IconButton label="Create with AI" icon={<Sparkles />} variant="primary" />
            <IconButton label="Delete (disabled)" icon={<Trash2 />} variant="secondary" disabled />
          </Stack>
        </DemoBlock>
        <DemoBlock title="Links">
          <Paragraph>
            Inline <TextLink href="#typography">text link</TextLink> inside a paragraph, and an{" "}
            <TextLink href="https://nextjs.org" external>
              external link
            </TextLink>{" "}
            that announces it opens a new tab.
          </Paragraph>
          <div className="mt-4">
            <Button asChild variant="outline">
              <Link href="#cards">Button-styled link</Link>
            </Button>
          </div>
        </DemoBlock>
      </div>
    </ShowcaseSection>
  );
}

export function NavigationSection() {
  return (
    <ShowcaseSection
      id="navigation"
      eyebrow="Components"
      title="Navigation"
      description="The header above is the live Navbar: announcement bar, mega menus from 1024px, a drawer below. Resize the window to switch between them."
    >
      <DemoBlock title="Breadcrumbs">
        <Breadcrumbs
          items={[
            { label: "Design system", href: "/design-system" },
            { label: "Components", href: "#buttons" },
            { label: "Navigation" },
          ]}
        />
      </DemoBlock>
      <DemoBlock title="Announcement bar variants" className="grid gap-4 p-0 md:p-0">
        <AnnouncementBar dismissible={false}>Sample announcement without a link.</AnnouncementBar>
        <AnnouncementBar link={{ label: "Sample link", href: "#navigation" }}>
          Sample announcement with a link and a dismiss button.
        </AnnouncementBar>
      </DemoBlock>
    </ShowcaseSection>
  );
}

const sampleTestimonial: VerifiedTestimonial = {
  quote:
    "Sample quote used to review the card layout. Real testimonials render only from verified records.",
  author: "Sample Name",
  role: "Role",
  organisation: "Organisation",
  verification: {
    source: "Design-system showcase sample: not a testimonial",
    verifiedOn: "2026-12-04",
  },
};

export function CardsSection() {
  return (
    <ShowcaseSection
      id="cards"
      eyebrow="Components"
      title="Cards"
      description="All cards share one shell. Linked cards are a single tab stop with a stretched link. Images use a neutral placeholder until real photography is supplied."
      tone="secondary"
    >
      <SampleTag />
      <DemoBlock title="Service cards">
        <Grid columns="3">
          <ServiceCard
            title="Sample service"
            description="One or two sentences on what the service delivers and for whom."
            icon={<Megaphone />}
            highlights={["Capability one", "Capability two", "Capability three"]}
            href="#cards"
          />
          <ServiceCard
            title="Sample service"
            description="Card without a link: no hover lift, no call to action."
            icon={<Palette />}
          />
          <ServiceCard
            title="A much longer sample service name that wraps"
            description="Long titles wrap with balanced lines and never overflow the card."
            icon={<BarChart3 />}
            href="#cards"
          />
        </Grid>
      </DemoBlock>
      <DemoBlock title="Industry cards">
        <Grid columns="4" gap="4">
          <IndustryCard
            name="Sample industry"
            summary="One-line summary."
            icon={<ShoppingBag />}
            href="#cards"
          />
          <IndustryCard
            name="Sample industry"
            summary="One-line summary."
            icon={<HeartPulse />}
            href="#cards"
          />
          <IndustryCard
            name="Sample industry"
            summary="One-line summary."
            icon={<GraduationCap />}
            href="#cards"
          />
          <IndustryCard
            name="Sample industry"
            summary="One-line summary."
            icon={<Building2 />}
            href="#cards"
          />
        </Grid>
      </DemoBlock>
      <div className="grid gap-8 lg:grid-cols-3">
        <DemoBlock
          title="Portfolio card"
          note="Results render only from verified metrics; none are shown here."
        >
          <PortfolioCard
            title="Sample project title"
            client="Client name"
            category="Category"
            summary="Short summary of the brief and the work delivered."
            href="#cards"
          />
        </DemoBlock>
        <DemoBlock title="Insight card">
          <InsightCard
            title="Sample article title that may run to two lines"
            href="#cards"
            category="Guide"
            excerpt="Short excerpt clamped to three lines so cards keep an even height in a grid."
            publishedOn="2026-12-04"
            readingMinutes={6}
          />
        </DemoBlock>
        <DemoBlock title="Testimonial card" note="Requires a verification record by type.">
          <TestimonialCard testimonial={sampleTestimonial} />
        </DemoBlock>
      </div>
      <DemoBlock title="Feature cards">
        <Grid columns="3">
          <FeatureCard
            step={1}
            title="Discover"
            description="Process step with a gradient step number."
          />
          <FeatureCard
            step={2}
            title="Design"
            description="Sample description for the second step."
            tone="panel"
          />
          <FeatureCard
            icon={<Bot />}
            title="Feature with icon"
            description="Benefit or pillar card without a step number."
          />
        </Grid>
      </DemoBlock>
    </ShowcaseSection>
  );
}

export function InteractionSection() {
  return (
    <ShowcaseSection
      id="interaction"
      eyebrow="Components"
      title="Interaction"
      description="Built on Radix primitives: keyboard support, focus management and ARIA come from tested code, styled with Ayava tokens."
    >
      <Grid columns="2" gap="8">
        <DemoBlock title="Modal, drawer, popover">
          <Stack direction="row" wrap gap="3">
            <ModalDemo />
            <DrawerDemo />
            <PopoverDemo />
          </Stack>
        </DemoBlock>
        <DemoBlock title="Dropdown and tooltip">
          <Stack direction="row" wrap gap="3" align="center">
            <DropdownDemo />
            <Tooltip content="Tooltips add a hint; they never hold essential information.">
              <Button variant="ghost">Hover or focus me</Button>
            </Tooltip>
          </Stack>
        </DemoBlock>
      </Grid>
      <DemoBlock title="Toast">
        <ToastDemo />
      </DemoBlock>
      <Grid columns="2" gap="8">
        <DemoBlock title="Accordion">
          <Accordion type="single" collapsible defaultValue="one">
            <AccordionItem value="one">
              <AccordionTrigger>First question</AccordionTrigger>
              <AccordionContent>
                Answer text. Triggers sit inside headings so the page outline stays intact.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="two">
              <AccordionTrigger>Second question</AccordionTrigger>
              <AccordionContent>
                Arrow keys move between triggers; Enter or Space toggles.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="three">
              <AccordionTrigger>
                Third question with a longer label that wraps on small screens
              </AccordionTrigger>
              <AccordionContent>
                Content height animates only when motion is allowed.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </DemoBlock>
        <DemoBlock title="Tabs">
          <Tabs defaultValue="a">
            <TabsList aria-label="Sample tabs">
              <TabsTrigger value="a">Overview</TabsTrigger>
              <TabsTrigger value="b">Details</TabsTrigger>
              <TabsTrigger value="c" disabled>
                Disabled
              </TabsTrigger>
            </TabsList>
            <TabsContent value="a">
              <Paragraph size="sm">
                Underline tabs for sections. Arrow keys move between tabs.
              </Paragraph>
            </TabsContent>
            <TabsContent value="b">
              <Paragraph size="sm">Second panel content.</Paragraph>
            </TabsContent>
          </Tabs>
          <Divider className="my-6" />
          <Tabs defaultValue="m">
            <TabsList variant="pill" aria-label="Sample segmented control">
              <TabsTrigger value="m">Monthly</TabsTrigger>
              <TabsTrigger value="y">Yearly</TabsTrigger>
            </TabsList>
            <TabsContent value="m">
              <Paragraph size="sm">Pill variant for segmented choices.</Paragraph>
            </TabsContent>
            <TabsContent value="y">
              <Paragraph size="sm">Second segment.</Paragraph>
            </TabsContent>
          </Tabs>
        </DemoBlock>
      </Grid>
      <DemoBlock
        title="Carousel"
        note="No autoplay. Swipe, scroll, use the buttons, or focus the track and press the arrow keys."
      >
        <Carousel label="Sample carousel" perView="3">
          {Array.from({ length: 6 }, (_, i) => (
            <FeatureCard
              key={i}
              step={i + 1}
              title={`Slide ${i + 1}`}
              description="Sample slide content."
            />
          ))}
        </Carousel>
      </DemoBlock>
    </ShowcaseSection>
  );
}

export function FormsSection() {
  return (
    <ShowcaseSection
      id="forms"
      eyebrow="Components"
      title="Forms"
      description="Labels are always visible. Hints and errors are linked to their control, errors are announced, and the first invalid field receives focus."
      tone="secondary"
    >
      <Surface padding="lg" radius="panel">
        <FormDemo />
      </Surface>
    </ShowcaseSection>
  );
}

export function DataSection() {
  return (
    <ShowcaseSection
      id="data"
      eyebrow="Components"
      title="Data display"
      description="Status is never colour alone: every state carries text."
    >
      <Grid columns="2" gap="8">
        <DemoBlock title="Badges">
          <Stack direction="row" wrap gap="2">
            <Badge>Neutral</Badge>
            <Badge tone="brand">Brand</Badge>
            <Badge tone="success">Success</Badge>
            <Badge tone="warning">Warning</Badge>
            <Badge tone="error">Error</Badge>
            <Badge tone="info">Info</Badge>
          </Stack>
        </DemoBlock>
        <DemoBlock title="Avatars" note="Initials unless a real, consented photo exists.">
          <Stack direction="row" wrap gap="3" align="center">
            <Avatar name="Sample Person" size="sm" />
            <Avatar name="Another Sample" />
            <Avatar name="Third" size="lg" />
          </Stack>
        </DemoBlock>
        <DemoBlock title="Status indicators">
          <Stack gap="3">
            <StatusIndicator status="online" pulse />
            <StatusIndicator status="busy" />
            <StatusIndicator status="away" />
            <StatusIndicator status="offline" />
            <StatusIndicator status="error" />
            <StatusIndicator status="not-configured" label="Integration not configured" />
          </Stack>
        </DemoBlock>
        <DemoBlock title="Progress">
          <Stack gap="6">
            <ProgressBar label="Sample progress" value={64} />
            <ProgressBar label="Indeterminate" value={null} />
          </Stack>
        </DemoBlock>
        <DemoBlock title="Skeleton">
          <div role="status" aria-busy="true" className="grid gap-3">
            <span className="sr-only">Loading sample content</span>
            <Skeleton className="h-36 w-full rounded-lg" />
            <Skeleton className="h-5 w-3/4" />
            <Skeleton className="h-4 w-1/2" />
          </div>
        </DemoBlock>
        <DemoBlock title="Empty state">
          <EmptyState
            icon={<Inbox />}
            title="No items yet"
            description="Explains what will appear here and how it gets created."
            action={
              <Button asChild variant="secondary" size="sm">
                <Link href="#forms">Go to forms</Link>
              </Button>
            }
          />
        </DemoBlock>
      </Grid>
    </ShowcaseSection>
  );
}

export function VisualSection() {
  return (
    <ShowcaseSection
      id="visual"
      eyebrow="Brand"
      title="Visual elements"
      description="Flowing cyan-to-green waves, ambient light, glow outlines, layered panels and geometric motifs. Decorative layers are hidden from assistive tech and clipped so they never cause sideways scrolling."
      tone="secondary"
    >
      <Grid columns="2" gap="8">
        <DemoBlock title="Gradient background: wave" className="p-0 md:p-0">
          <GradientBackground
            variant="wave"
            className="grid min-h-64 place-items-center rounded-panel p-6"
          >
            <Heading as="p" size="lg" className="text-center">
              Waves sit <GradientText>behind</GradientText> content
            </Heading>
          </GradientBackground>
        </DemoBlock>
        <DemoBlock title="Gradient background: grid" className="p-0 md:p-0">
          <GradientBackground
            variant="grid"
            className="grid min-h-64 place-items-center rounded-panel p-6"
          >
            <Paragraph className="text-center">
              Ambient light with a fading technology grid.
            </Paragraph>
          </GradientBackground>
        </DemoBlock>
        <DemoBlock title="Glow frame">
          <GlowFrame className="bg-surface p-6">
            <Heading as="p" size="sm">
              Featured panel
            </Heading>
            <Paragraph size="sm">
              Gradient hairline plus a soft glow. One or two per view.
            </Paragraph>
          </GlowFrame>
        </DemoBlock>
        <DemoBlock title="Layered panel">
          <div className="pr-3 pb-3">
            <LayeredPanel>
              <Heading as="p" size="sm">
                Layered panel
              </Heading>
              <Paragraph size="sm">
                Opaque layers, so text contrast never depends on the background.
              </Paragraph>
            </LayeredPanel>
          </div>
        </DemoBlock>
        <DemoBlock title="Geometric motifs">
          <div className="grid grid-cols-3 gap-3">
            {(["grid", "dots", "rings"] as const).map((v) => (
              <div
                key={v}
                className="border-border relative isolate grid h-32 place-items-end overflow-hidden rounded-lg border p-2"
              >
                <GeometricMotif variant={v} className="opacity-100" />
                <code className="text-fg-muted font-mono text-caption">{v}</code>
              </div>
            ))}
          </div>
        </DemoBlock>
        <DemoBlock title="Flow wave and brand band" className="grid gap-4">
          <div className="h-32 overflow-hidden rounded-lg">
            <FlowWave />
          </div>
          <GradientBackground variant="band" className="rounded-lg p-5">
            <p className="text-body-sm font-semibold">Brand band: midnight text on the gradient.</p>
          </GradientBackground>
        </DemoBlock>
      </Grid>
    </ShowcaseSection>
  );
}

export function MotionSection() {
  return (
    <ShowcaseSection
      id="motion"
      eyebrow="Brand"
      title="Motion"
      description="Opacity and transform only, 200–560ms, no scroll-jacking, no autoplay. Every preset respects the operating system's reduce-motion setting."
    >
      <DemoBlock title="Presets">
        <MotionDemo />
      </DemoBlock>
    </ShowcaseSection>
  );
}

export function LightSection() {
  return (
    <ShowcaseSection
      id="light"
      eyebrow="Themes"
      title="Light surfaces"
      description="Bright editorial sections (like the About reference) switch to the light tokens with data-theme. Brand colours become darker inks to keep 4.5:1 text contrast."
      tone="light"
    >
      <Grid columns="3">
        <ServiceCard
          title="Card on a light surface"
          description="Same component, light tokens."
          icon={<Sparkles />}
          highlights={["Ink text", "Teal accent"]}
          href="#light"
        />
        <Surface padding="lg" className="grid content-start gap-4">
          <Heading as="h3" size="sm">
            Controls
          </Heading>
          <Stack direction="row" wrap gap="3">
            <Button>Primary</Button>
            <Button variant="outline">Outline</Button>
          </Stack>
          <Stack direction="row" wrap gap="2">
            <Badge tone="brand">Brand</Badge>
            <Badge tone="success">Success</Badge>
            <Badge tone="error">Error</Badge>
          </Stack>
        </Surface>
        <Surface padding="lg" className="grid content-start gap-3">
          <Heading as="h3" size="sm">
            Text on paper
          </Heading>
          <Paragraph size="sm">
            Secondary ink on paper, with a <TextLink href="#light">teal link</TextLink> and{" "}
            <GradientText className="font-semibold">ink gradient text</GradientText>.
          </Paragraph>
          <StatusIndicator status="online" />
        </Surface>
      </Grid>
    </ShowcaseSection>
  );
}
