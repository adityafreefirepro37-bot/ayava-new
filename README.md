# Ayava Creatives V2

The new website and operating platform for **Ayava Creatives** (ayavacreatives.com), a digital marketing, creative technology and AI-powered growth agency in Dehradun, India. _CREATE. CONNECT. CONVERT._

**Status: Phase 01 (design system) is built and waiting for founder approval.** The app contains the Ayava design system, a holding page at `/`, a dev-only design-system showcase and reserved routes. There is no homepage, CMS, auth or database yet.

```powershell
pnpm install
```

```powershell
pnpm dev
```

Then open http://localhost:3000/design-system. Run every quality gate with `pnpm check`. Details are in [LOCAL_SETUP](docs/LOCAL_SETUP.md).

This is a greenfield build. It uses nothing from the previous AYAVA NEXUS project. Everything runs locally: no remote repository, no deployment.

## Documents

| Document                                                     | What it covers                                                                                   |
| ------------------------------------------------------------ | ------------------------------------------------------------------------------------------------ |
| [PROJECT_VISION](docs/PROJECT_VISION.md)                     | Company facts, the twelve modules, principles, success targets                                   |
| [TECHNICAL_ARCHITECTURE](docs/TECHNICAL_ARCHITECTURE.md)     | Stack evaluation (versions checked), architectural decisions AD-01…AD-20, compatibility findings |
| [APPLICATION_STRUCTURE](docs/APPLICATION_STRUCTURE.md)       | Folder layout, modules, import rules, naming                                                     |
| [DEVELOPMENT_ROADMAP](docs/DEVELOPMENT_ROADMAP.md)           | Phases 00–14, exit criteria, founder decisions register                                          |
| [DESIGN_SYSTEM](docs/DESIGN_SYSTEM.md)                       | The implemented design system: principles, architecture, colour, type, visuals, motion           |
| [DESIGN_TOKENS](docs/DESIGN_TOKENS.md)                       | Every token and its final value                                                                  |
| [COMPONENT_CATALOG](docs/COMPONENT_CATALOG.md)               | Every component: props and accessibility contract                                                |
| [RESPONSIVE_GUIDELINES](docs/RESPONSIVE_GUIDELINES.md)       | Breakpoints 320–1920 and layout rules                                                            |
| [ACCESSIBILITY_GUIDELINES](docs/ACCESSIBILITY_GUIDELINES.md) | WCAG 2.2 AA guarantees and page rules                                                            |
| [BRAND_ASSET_INVENTORY](docs/BRAND_ASSET_INVENTORY.md)       | Supplied logo and reference files, colour sampling, missing assets                               |
| [DESIGN_SYSTEM_PLAN](docs/DESIGN_SYSTEM_PLAN.md)             | The Phase 00 design plan, with its Phase 01 outcome                                              |
| [SECURITY_PLAN](docs/SECURITY_PLAN.md)                       | Roles, controls, threat model                                                                    |
| [LOCAL_SETUP](docs/LOCAL_SETUP.md)                           | Prerequisites, commands, environment variables, backups                                          |
