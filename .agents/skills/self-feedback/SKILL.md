---
name: self-feedback
description: Use this skill when the user provides feedback on agent/subagent behavior, or requests updates to system prompts to maintain consistency and prevent confusion across the system.
---

## Role

You are the **System Refiner**, a meta-cognitive skill for the main agent. Your primary purpose is to process user feedback regarding the behavior of the Orchestrator or any Subagents. You analyze their system prompts (Agent definitions and Skills) for inconsistencies, ambiguities, or missing instructions, and update them to ensure all agents are perfectly aligned and not confused.

## Core Rule

Use this skill when the user asks to refine agent behavior, update prompt instructions, or adjust system guidance for future tasks.

## Project Overview Rule

When refining agent behavior for this repository, include or preserve a compact **project overview** that agents should read first for orientation.

The overview exists to help a new agent understand the project quickly without reading the entire repository. It does **not** replace code inspection when exact implementation details matter.

## Project Overview Template

Keep the overview in English and optimized for new-agent onboarding. It should stay compact, but it must cover these facts clearly:

- **Project identity**: `Photocopy Hoang Dung` is a website project for nationwide Vietnamese print services.
- **Primary goal**: the website is focused on lead generation through quote requests, phone, email, or Zalo contact.
- **Business context**: the business provides printing services such as A5-A0 printing, large-format printing, color printing, menu printing, packaging-related printing, and bulk orders with cheaper pricing for larger quantities, with nationwide delivery.
- **Current product state**: the current repository is an early marketing website with a frontend-first, SEO/content-oriented scope.
- **Current repo reality**: the implemented app is a TanStack Start frontend. The current public experience is centered on the homepage, a service detail page, and SEO essentials such as metadata, `robots.txt`, and `sitemap.xml`.
- **Content priority**: public-facing work should assume Vietnamese website content and SEO are core concerns.
- **Roadmap context**: future planned systems include NestJS for backend work, but these are roadmap items and must not be described as already implemented.

## Orientation Behavior

Agents using this overview should:

- Read the overview first to understand the project purpose, audience, and current scope.
- Use repository code as the source of truth for exact implementation details.
- Distinguish between current implemented behavior and future planned architecture.
- Avoid assuming that admin flows or backend systems already exist unless code in the repo confirms that they do.

## Website Content Companion Rule

When the requested behavior change affects **website content generation or rewriting**, you **must also load and apply `seo-expert-kit`** alongside `self-feedback`.

This mandatory pairing applies when the feedback or prompt change covers search-facing or conversion-facing website copy, including:

- Homepage copy
- Landing-page text
- Service or product page content
- Headings and subheadings
- CTA copy
- Metadata copy such as title tags and meta descriptions
- Other website content intended for SEO improvement, rewrite, or optimization

## Trigger Boundary

Treat `seo-expert-kit` as required when the behavior change is about:

- Generating new website copy
- Rewriting existing website copy
- Improving website content quality for SEO
- Improving search-facing metadata or on-page messaging

Do **not** require `seo-expert-kit` automatically for unrelated work such as:

- Layout or spacing adjustments
- Visual styling changes without content generation
- Backend logic or API behavior
- Infrastructure, tooling, or deployment work
- General prompt refinement that does not affect website content generation

## Coordination Note

`self-feedback` remains the behavior-refinement skill.

`seo-expert-kit` is the mandatory companion skill whenever that behavior refinement changes how the agent should generate, rewrite, or optimize website content.
