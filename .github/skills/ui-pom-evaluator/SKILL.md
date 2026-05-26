---
name: ui-pom-evaluator
description: Evaluate UI E2E test automation structure, recognize Page Object Model patterns, and recommend correct locator placement without breaking existing project structure.
---

This skill analyzes the current Playwright UI automation structure and helps place web element locators into the right page objects.

Use this skill when you want:
- an evaluation of existing page objects and spec files in a UI E2E project
- guidance on which locators belong inside page objects versus the test layer
- recommendations that preserve the current project layout and existing `pages/`/`tests/` organization
- POM-based improvements without wholesale refactoring

What this skill does:
1. Inspect `pages/**/*.ts` to identify page objects, base pages, and shared page classes.
2. Inspect `tests/**/*.spec.ts` to understand how test flows use page objects and locators.
3. Recognize POM responsibilities:
   - page object classes own locators for the page they model
   - page object classes expose actions and assertions through methods whenever possible
   - tests should orchestrate behavior using page object APIs, not raw selector details
4. Recommend moving locators into the page object that best owns that portion of the page.
5. Preserve the current structure by keeping existing `pages/` classes and spec naming patterns.

Quality criteria:
- Locators should live in page objects when they represent page state, page actions, or reusable page elements.
- Page objects should encapsulate navigation and commonly used interactions.
- Tests should avoid `page.locator(...)` unless it is a temporary check for something that cannot be modeled yet.
- Locator placement should follow the page hierarchy and component responsibility.

Typical outputs from this skill:
- a list of locator ownership recommendations by page object and test file
- POM improvement suggestions, such as creating a dedicated page object if a test touches a new page area
- advice on when to move a locator from a test to `HomePage`, `CareersPage`, `DepartmentsCareerPage`, or a department-specific page object
- notes on keeping the spec file structure stable and not renaming existing test files

Example prompts to try with this skill:
- "Review my Playwright page objects and tell me which locators should move from `tests/apply-job.spec.ts` into `pages/`."
- "Analyze my current POM structure and suggest where to add missing locator definitions."
- "Help me keep the existing project structure while improving locator placement and page object responsibilities."
- "Write given test scenario code upon given user prompt by respecting current project structure and POM patterns."
