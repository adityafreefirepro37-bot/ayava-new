import Link from "next/link";
import { Logo } from "@/components/brand/logo";
import { Container } from "@/components/layout/container";
import { Heading, Paragraph } from "@/components/ui/typography";

export default function NotFound() {
  return (
    <main id="main" className="flex min-h-dvh items-center py-16">
      <Container size="md" className="grid justify-items-start gap-6">
        <Logo variant="wordmark" height={32} />
        <Heading as="h1" size="lg">
          Page not found
        </Heading>
        <Paragraph>The page you asked for does not exist or is not available.</Paragraph>
        <Link
          href="/"
          className="text-accent-text rounded-xs font-medium underline underline-offset-4"
        >
          Go to the home page
        </Link>
      </Container>
    </main>
  );
}
