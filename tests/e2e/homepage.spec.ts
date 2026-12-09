import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { open, plannedRoutes, widths } from "./helpers";

const WCAG_TAGS = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];

/* Section headings 03–15 in the approved order (01, 02 and 16 are checked by landmark). */
const SECTION_HEADINGS = [
  /Grow Your Brand with Strategy, Creativity and AI-Powered Marketing/,
  /Growing Brands Across Industries/,
  /We Build Brands, Experiences and Growth Systems\./,
  /A Complete Growth Ecosystem\./,
  /Selected Work\./,
  /Industries We Work With\./,
  /Built Different\. Built to Connect\./,
  /A Structured Process for Sustainable Growth\./,
  /AI-Enabled Growth for Modern Brands\./,
  /What We Measure, and Why\./,
  /In Our Clients' Words\./,
  /Ideas, Insights and Growth Resources\./,
  /Ready to Create What's Next\?/,
];

/* Top-level sections of main that are labelled by a heading, in document order. */
async function sectionHeadings(page: Page) {
  return page.evaluate(() =>
    [...document.querySelectorAll("main section[aria-labelledby]")]
      .filter((section) => !section.parentElement?.closest("section[aria-labelledby]"))
      .map((section) => {
        const heading = document.getElementById(section.getAttribute("aria-labelledby") ?? "");
        return (heading?.textContent ?? "").replace(/\s+/g, " ").trim();
      }),
  );
}

test.describe("homepage structure", () => {
  test("renders all 16 sections in the approved order", async ({ page }) => {
    await open(page, "/");
    /* 01 announcement, 02 navigation */
    const announcement = page.getByRole("region", { name: "Announcement" });
    const banner = page.getByRole("banner");
    await expect(announcement).toBeVisible();
    await expect(banner).toBeVisible();
    /* 03–15 */
    const headings = await sectionHeadings(page);
    expect(headings).toHaveLength(SECTION_HEADINGS.length);
    SECTION_HEADINGS.forEach((pattern, i) =>
      expect(headings[i], `section ${i + 3}`).toMatch(pattern),
    );
    /* 16 footer, after main */
    const footer = page.getByRole("contentinfo");
    await expect(footer).toBeVisible();
    const order = await page.evaluate(() => {
      const pos = (sel: string) => {
        const el = document.querySelector(sel);
        return el ? [...document.querySelectorAll("body *")].indexOf(el) : -1;
      };
      return [pos("[aria-label='Announcement']"), pos("header"), pos("main"), pos("footer")];
    });
    expect(order).toEqual([...order].sort((a, b) => a - b));
    expect(order.every((n) => n >= 0)).toBe(true);
  });

  test("shows the locked copy, services, industries and process", async ({ page }) => {
    await open(page, "/");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(
      "Grow Your Brand with Strategy, Creativity and AI-Powered Marketing",
    );
    await expect(
      page.getByText(
        "A full-stack digital marketing agency for enterprise and high-growth brands. We blend strategy, creativity, data and AI to drive measurable business growth — from awareness to revenue.",
      ),
    ).toBeVisible();
    await expect(page.locator("#services li a")).toHaveCount(15);
    await expect(page.locator("#industries li a")).toHaveCount(10);
    await expect(page.locator("#process ol > li h3")).toHaveCount(5);
    await expect(page.getByText("Measurement areas, not results")).toBeVisible();
    await expect(
      page.getByText(
        "Let's explore how strategy, creativity and technology can help your business move forward.",
      ),
    ).toBeVisible();
  });

  test("hero matches reference 02 with real links and counted facts", async ({ page }) => {
    await open(page, "/");
    const hero = page.locator("section[aria-labelledby='hero-heading']");
    await expect(hero.getByText("Enterprise Digital Marketing Agency")).toBeVisible();
    await expect(hero.getByRole("link", { name: "Book a Free Strategy Call" })).toHaveAttribute(
      "href",
      "/contact#consultation",
    );
    await expect(hero.getByRole("link", { name: "See How We Work" })).toHaveAttribute(
      "href",
      "/#process",
    );
    /* facts are counted from the site's own content, never client numbers */
    const glance = hero.getByRole("list", { name: "Ayava at a glance" });
    await expect(glance.getByRole("listitem")).toHaveCount(4);
    const facts = await glance.locator("[data-fact]").evaluateAll((items) =>
      items.map((item) => ({
        value: item.querySelector("[data-fact-value]")?.textContent?.trim(),
        label: item.querySelector("[data-fact-label]")?.textContent?.trim(),
      })),
    );
    expect(facts).toEqual([
      { value: "15", label: "Core services" },
      { value: "10", label: "Industries" },
      { value: "5", label: "Stage process" },
      { value: "7", label: "Measurement areas" },
    ]);
    await expect(hero.getByText(/\d+\s*[+%]/)).toHaveCount(0);
    /* the dashboard is decorative and says so */
    const visual = hero.locator("[aria-hidden='true']").filter({ hasText: "Example layout" });
    await expect(visual.first()).toBeAttached();
  });

  test("trust strip matches reference 03 with the founder-confirmed clients and partners", async ({
    page,
  }) => {
    await open(page, "/");
    const trust = page.locator("section[aria-labelledby='trust-heading']");
    await expect(trust.getByRole("heading", { level: 2 })).toHaveText(
      "Growing Brands Across Industries",
    );
    await expect(
      trust.getByText("From D2C and Retail to Healthcare, Education and Real Estate."),
    ).toBeVisible();
    const clients = trust.getByRole("list", { name: "Clients" }).getByRole("img");
    await expect(clients).toHaveCount(6);
    for (const name of [
      "WoodenCarvora",
      "Aar Craft",
      "FineTax Consultancy",
      "GSTLogic.com",
      "Dreamland Athletics",
      "Nextep Ventures",
    ])
      await expect(trust.getByRole("img", { name, exact: true })).toBeVisible();
    await expect(
      trust.getByRole("heading", { name: "Our Technology & Platform Partners" }),
    ).toBeVisible();
    const partners = trust.getByRole("list", { name: "Partners" }).getByRole("listitem");
    await expect(partners).toHaveText([
      "MetaMarketing Partner",
      "GooglePartner",
      "ShopifyPartner",
      "AWSPartner",
      "AdobePartner",
      "",
    ]);
    /* Hostinger shows its official badge, named for assistive technology */
    await expect(trust.getByRole("img", { name: "Hostinger Partner" })).toBeVisible();
    /* no unverified trademark marks */
    await expect(trust.getByText("®")).toHaveCount(0);
  });

  test("structured data names the organisation and nothing unverified", async ({ page }) => {
    await open(page, "/");
    const json = await page.locator('script[type="application/ld+json"]').textContent();
    const data = JSON.parse(json ?? "{}");
    expect(data).toEqual({
      "@context": "https://schema.org",
      "@type": "Organization",
      name: "Ayava Creatives",
      slogan: "Create. Connect. Convert.",
      description: expect.stringContaining("Ayava Creatives combines strategy"),
    });
  });

  test("has no WCAG 2.2 AA violations with menus and states exercised", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    await open(page, "/");
    await page.getByRole("button", { name: "Services", exact: true }).click();
    await expect(page.getByRole("link", { name: "Meta Advertising" }).first()).toBeVisible();
    /* Radix NavigationMenu renders a visually hidden focus proxy
     * (<span aria-hidden tabindex="0">) beside an open trigger. It never keeps
     * focus: it forwards Tab into the menu panel, which the mega-menu test below
     * asserts. Only that node is excluded; the rest of the page is scanned. */
    const withMenu = await new AxeBuilder({ page })
      .withTags(WCAG_TAGS)
      .exclude('header nav span[aria-hidden="true"][tabindex="0"]')
      .analyze();
    expect(withMenu.violations.map((v) => v.id)).toEqual([]);
  });
});

test.describe("homepage interactions", () => {
  test("announcement shows its badge and action, and can be dismissed", async ({ page }) => {
    await open(page, "/");
    const announcement = page.getByRole("region", { name: "Announcement" });
    await expect(announcement.getByText("What's New")).toBeVisible();
    await expect(announcement).toContainText(
      "Launch Offer: Get a Free Digital Marketing Audit + Strategy Plan for Your Business!",
    );
    await expect(
      announcement.getByText("Free Digital Marketing Audit + Strategy Plan", { exact: true }),
    ).toBeVisible();
    await expect(announcement.getByRole("link", { name: "Book a Strategy Call" })).toHaveAttribute(
      "href",
      "/contact#consultation",
    );
    await announcement.getByRole("button", { name: "Dismiss announcement" }).click();
    await expect(announcement).toHaveCount(0);
  });

  test("header is sticky and turns solid after scrolling", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    await open(page, "/");
    const bar = page.locator("[data-header-bar]");
    const background = () => bar.evaluate((el) => getComputedStyle(el).backgroundColor);
    expect(await background()).toBe("rgba(0, 0, 0, 0)");
    await page.mouse.wheel(0, 1800);
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(1000);
    await expect.poll(background).not.toBe("rgba(0, 0, 0, 0)");
    await expect(bar).toHaveAttribute("data-solid", "true");
    const box = await page.locator("header").boundingBox();
    expect(box?.y).toBe(0);
  });

  test("header matches reference 01a: Home is current, utilities and CTA are present", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await open(page, "/");
    const banner = page.getByRole("banner");
    const nav = banner.getByRole("navigation", { name: "Main" });
    await expect(nav.getByRole("link", { name: "Home" })).toHaveAttribute("aria-current", "page");
    for (const name of ["Services", "Industries", "Resources"])
      await expect(nav.getByRole("button", { name, exact: true })).toBeVisible();
    for (const name of ["Work", "About"])
      await expect(nav.getByRole("link", { name, exact: true })).toBeVisible();
    await expect(banner.getByRole("button", { name: "Search the site" })).toBeVisible();
    await expect(banner.getByRole("button", { name: "Client Portal" })).toBeVisible();
    await expect(banner.getByRole("link", { name: "Book a Strategy Call" })).toHaveAttribute(
      "href",
      "/contact#consultation",
    );
    await expect(banner.locator('[data-logo="lockup"]:visible')).toHaveCount(1);
  });

  test("Resources menu lists real sections and the resources page", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    await open(page, "/");
    const trigger = page.getByRole("banner").getByRole("button", { name: "Resources" });
    await trigger.focus();
    await page.keyboard.press("Enter");
    await expect(trigger).toHaveAttribute("aria-expanded", "true");
    for (const [name, href] of [
      ["Insights", "/#insights"],
      ["Our process", "/#process"],
      ["AI and technology", "/#ai"],
      ["What we measure", "/#performance"],
      ["All resources", "/resources"],
    ] as const)
      await expect(page.getByRole("banner").getByRole("link", { name })).toHaveAttribute(
        "href",
        href,
      );
    await page.keyboard.press("Escape");
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
  });

  test("site search finds content, links to it and closes with Escape", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    await open(page, "/");
    const button = page.getByRole("banner").getByRole("button", { name: "Search the site" });
    await button.click();
    const dialog = page.getByRole("dialog", { name: "Search the site" });
    await expect(dialog).toBeVisible();
    const field = dialog.getByRole("searchbox", { name: "Search services, industries and pages" });
    await expect(field).toBeFocused();
    await field.fill("real estate");
    await expect(dialog.getByRole("status")).toHaveText("1 result");
    await expect(dialog.getByRole("link", { name: /Real Estate/ })).toHaveAttribute(
      "href",
      "/industries/real-estate",
    );
    await field.fill("zzzz");
    await expect(dialog.getByRole("status")).toHaveText('No results for "zzzz".');
    const axe = await new AxeBuilder({ page }).withTags(WCAG_TAGS).analyze();
    expect(axe.violations.map((v) => v.id)).toEqual([]);
    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
    await expect(button).toBeFocused();

    await button.click();
    await page.getByRole("searchbox").fill("process");
    await page
      .getByRole("dialog")
      .getByRole("link", { name: /Our process/ })
      .click();
    await expect(page.getByRole("dialog")).toBeHidden();
    await expect(page).toHaveURL(/#process$/);
  });

  test("Client Portal explains it is not available yet, without a dead link", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await open(page, "/");
    const button = page.getByRole("banner").getByRole("button", { name: "Client Portal" });
    await button.click();
    const notice = page.getByRole("dialog");
    await expect(notice.getByText("Not available yet")).toBeVisible();
    await expect(notice.getByRole("link", { name: "Contact us" })).toHaveAttribute(
      "href",
      "/contact",
    );
    await page.keyboard.press("Escape");
    await expect(notice).toBeHidden();
    await expect(button).toBeFocused();
  });

  test("Services and Industries mega menus open, link correctly and close with Escape", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    await open(page, "/");
    for (const [menu, link, href] of [
      [
        "Services",
        "AI Automation and Business Systems",
        "/services/ai-automation-and-business-systems",
      ],
      ["Industries", "Hospitality and Tourism", "/industries/hospitality-and-tourism"],
    ] as const) {
      const trigger = page.getByRole("banner").getByRole("button", { name: menu, exact: true });
      /* Opened from the keyboard: a mouse click also arms Radix's hover-open
       * timer, which can reopen the menu if Escape lands within its delay. */
      await trigger.focus();
      await page.keyboard.press("Enter");
      await expect(trigger).toHaveAttribute("aria-expanded", "true");
      const item = page.getByRole("banner").getByRole("link", { name: link });
      await expect(item).toBeVisible();
      await expect(item).toHaveAttribute("href", href);
      /* Tab from the open trigger passes through the focus proxy into the panel */
      await page.keyboard.press("Tab");
      await expect
        .poll(() =>
          page.evaluate(() => {
            const el = document.activeElement;
            return el?.tagName === "A" && !!el.closest("header nav [data-state='open']");
          }),
        )
        .toBe(true);
      await page.keyboard.press("Escape");
      await expect(trigger).toHaveAttribute("aria-expanded", "false");
      await expect(trigger).toBeFocused();
    }
  });

  test("mobile drawer opens, expands a menu and closes with Escape", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await open(page, "/");
    const button = page.getByRole("button", { name: "Open menu" });
    await button.click();
    const drawer = page.getByRole("dialog", { name: "Menu" });
    await expect(drawer).toBeVisible();
    await drawer.getByRole("button", { name: "Industries" }).click();
    await expect(drawer.getByRole("link", { name: "Real Estate" })).toBeVisible();
    await expect(drawer.getByRole("link", { name: "Book a Strategy Call" })).toHaveAttribute(
      "href",
      "/contact#consultation",
    );
    await page.keyboard.press("Escape");
    await expect(drawer).toBeHidden();
    await expect(button).toBeFocused();
  });

  test("service filter narrows the grid and announces the result", async ({ page }) => {
    await open(page, "/");
    const filter = page.getByRole("group", { name: "Filter services by category" });
    await filter.getByRole("button", { name: /Web and commerce/ }).click();
    await expect(page.locator("#services li a")).toHaveCount(2);
    await expect(page.getByText("Showing 2 services in Web and commerce")).toBeAttached();
    await filter.getByRole("button", { name: /All services/ }).click();
    await expect(page.locator("#services li a")).toHaveCount(15);
  });

  test("newsletter validates accessibly and never fakes success", async ({ page }) => {
    await open(page, "/");
    const footer = page.getByRole("contentinfo");
    const email = footer.getByRole("textbox", { name: /Email address/ });
    const submit = footer.getByRole("button", { name: /Subscribe/ });
    await submit.click();
    await expect(email).toBeFocused();
    await expect(email).toHaveAttribute("aria-invalid", "true");
    await expect(email).toHaveAccessibleDescription("Enter your email address.");
    await email.fill("not-an-email");
    await submit.click();
    await expect(email).toHaveAccessibleDescription(
      "Enter an email address in the format name@example.com.",
    );
    await email.fill("name@example.com");
    await submit.click();
    await expect(footer.getByText("Newsletter not configured")).toBeVisible();
    await expect(footer.getByText(/not saved or sent/)).toBeVisible();
    await expect(footer.getByText(/subscribed|thank you/i)).toHaveCount(0);
  });

  test("footer matches the founder's reference with honest placeholders (FD-18)", async ({
    page,
  }) => {
    await open(page, "/");
    const footer = page.getByRole("contentinfo");
    for (const name of ["Company", "Services", "Industries", "Resources"]) {
      await expect(footer.getByRole("navigation", { name })).toBeVisible();
    }
    await expect(footer.getByText("We're Hiring")).toBeVisible();
    await expect(footer.getByRole("link", { name: "View All Industries" })).toHaveAttribute(
      "href",
      "/#industries",
    );

    /* social icons: all five shown, only WhatsApp is a link (no profile URLs supplied yet) */
    const socials = footer.getByRole("list", { name: "Social media" });
    await expect(socials.getByRole("listitem")).toHaveCount(5);
    await expect(socials.getByRole("link")).toHaveCount(1);
    await expect(socials.getByRole("link", { name: /WhatsApp/ })).toHaveAttribute(
      "href",
      "https://wa.me/917456892345",
    );
    await expect(
      socials.getByRole("img", { name: /LinkedIn: profile link coming soon/ }),
    ).toBeVisible();

    /* action bar: the company profile is not a link until the PDF exists */
    const actions = footer.getByRole("list", { name: "Get started" });
    await expect(actions.getByRole("link", { name: /Book a Free\s*Consultation/ })).toHaveAttribute(
      "href",
      "/contact#consultation",
    );
    await expect(actions.getByText("Company Profile")).toBeVisible();
    await expect(actions.getByRole("link", { name: /Company Profile/ })).toHaveCount(0);
    await expect(actions.getByText("Coming soon")).toBeVisible();

    /* provisional contact details sit only in elements marked data-provisional */
    await expect(footer.locator("[data-provisional]")).toHaveCount(4);
    await expect(footer.getByRole("link", { name: "hello@ayavacreatives.com" })).toHaveAttribute(
      "href",
      "mailto:hello@ayavacreatives.com",
    );

    await expect(footer.getByRole("navigation", { name: "Legal" }).getByRole("link")).toHaveText([
      "Privacy Policy",
      "Terms of Service",
      "Cookies Policy",
      "Refund Policy",
      "Sitemap",
    ]);
    await expect(footer.getByText("India (IN)")).toBeVisible();
  });

  test("skip link moves focus past the header into main", async ({ page }) => {
    await open(page, "/");
    await page.keyboard.press("Tab");
    await expect(page.getByRole("link", { name: "Skip to main content" })).toBeFocused();
    await page.keyboard.press("Enter");
    await page.keyboard.press("Tab");
    expect(
      await page.evaluate(() => document.querySelector("main")?.contains(document.activeElement)),
    ).toBe(true);
  });
});

test.describe("links", () => {
  test("no '#' links, every anchor target exists, every internal link resolves", async ({
    page,
    request,
  }) => {
    /* visits every route in one test; slow() triples the time limit, the checks are unchanged */
    test.slow();
    await open(page, "/");
    const hrefs = await page
      .locator("a[href]")
      .evaluateAll((links) => [...new Set(links.map((a) => a.getAttribute("href") ?? ""))]);
    expect(hrefs.length).toBeGreaterThan(30);
    expect(hrefs.filter((h) => h === "" || h === "#" || h.startsWith("javascript:"))).toEqual([]);
    /* the founder's provisional contact links (FD-18) are the only non-internal ones */
    const external = [
      "tel:+917456892345",
      "mailto:hello@ayavacreatives.com",
      "https://wa.me/917456892345",
    ];
    for (const href of hrefs) {
      if (external.includes(href)) continue;
      expect(href, "only internal links until verified external profiles exist").toMatch(/^[/#]/);
      const [path, hash] = href.split("#");
      if (path) {
        const response = await request.get(path);
        expect(response.status(), href).toBe(200);
      }
      if (hash && (!path || path === "/")) {
        await expect(page.locator(`[id="${hash}"]`), href).toHaveCount(1);
      }
    }
  });

  test("planned pages say so honestly and the contact page has the consultation anchor", async ({
    page,
  }) => {
    /* visits every route in one test; slow() triples the time limit, the checks are unchanged */
    test.slow();
    for (const route of plannedRoutes) {
      await open(page, route);
      await expect(page.getByText("Page in preparation"), route).toBeVisible();
      await expect(page.locator("h1"), route).toHaveCount(1);
    }
    await open(page, "/contact");
    await expect(page.locator("#consultation")).toBeVisible();
    await expect(page.getByText("Enquiry form not available yet")).toBeVisible();
  });

  test("an unknown service slug is a 404", async ({ page }) => {
    const response = await page.goto("/services/not-a-real-service");
    expect(response?.status()).toBe(404);
  });
});

test.describe("rendered text contains no unverified claims", () => {
  test("no reference stats, client names, contact details, offers or ratings", async ({ page }) => {
    await open(page, "/");
    /* the founder-confirmed launch offer (FD-08) is allowed in its exact wording only */
    /* verified client names (FD-17) may appear only inside the trust strip, and the
       provisional contact details (FD-18) only in the footer elements marked data-provisional */
    const outsideTrust = await page.evaluate(() => {
      const hidden = [
        ...document.querySelectorAll<HTMLElement>(
          "section[aria-labelledby='trust-heading'], footer [data-provisional]",
        ),
      ];
      for (const el of hidden) el.style.display = "none";
      const body = document.body.innerText;
      for (const el of hidden) el.style.display = "";
      return body;
    });
    const text = ["Launch Offer: Get a ", "Free Digital Marketing Audit + Strategy Plan"].reduce(
      (body, phrase) => body.replaceAll(phrase, ""),
      outsideTrust,
    );
    for (const pattern of [
      /\d+\s*\+\s*(brands|projects|clients|years|awards)/i,
      /WoodenCarvora|FineTax|GSTLogic|Dreamland|Nextep|Aar Craft/i,
      /\+91|hello@ayavacreatives|248001/i,
      /launch offer|free audit/i,
      /★|\b4\.[89]\b/,
    ]) {
      expect(text).not.toMatch(pattern);
    }
  });
});

for (const width of widths) {
  test.describe(`homepage at ${width}px`, () => {
    test.use({ viewport: { width, height: 900 } });

    test("no horizontal overflow and targets meet 24px", async ({ page }) => {
      await open(page, "/");
      const result = await page.evaluate(() => {
        const vw = document.documentElement.clientWidth;
        const small: string[] = [];
        for (const el of document.querySelectorAll<HTMLElement>(
          "button, a, input, [role='button']",
        )) {
          if (el.closest("[aria-hidden='true']") || el.classList.contains("sr-only")) continue;
          const style = getComputedStyle(el);
          const rect = el.getBoundingClientRect();
          if (rect.width === 0 || style.visibility === "hidden") continue;
          /* the skip link is visually hidden until focused */
          if (el.textContent?.trim() === "Skip to main content") continue;
          /* card title links stretch over the whole card with ::after: the card is the target */
          if (getComputedStyle(el, "::after").position === "absolute") continue;
          if (rect.width < 24 || rect.height < 24)
            small.push(
              `${el.tagName} "${el.textContent?.trim().slice(0, 30)}" ${Math.round(rect.width)}x${Math.round(rect.height)}`,
            );
        }
        return { scroll: document.documentElement.scrollWidth, vw, small };
      });
      expect(result.scroll).toBeLessThanOrEqual(result.vw);
      expect(result.small).toEqual([]);
    });
  });
}
