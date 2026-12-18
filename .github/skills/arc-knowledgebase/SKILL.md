---
name: arc-knowledgebase
description: Use when documenting or updating ARC concepts, standards, tools, services, and workflows in the NFDI4Plants Knowledgebase. Consult the relevant ARC ecosystem repository; ARCitISA is the main user tool, not the scope of the whole Knowledgebase.
---

# ARC Knowledgebase

Maintain accurate, connected documentation for the ARC ecosystem in this repository. The Knowledgebase covers ARC concepts and practices as well as tools and services. ARCitISA is the main user-facing ARC editor, but it is only one part of that ecosystem.

## Repositories and what to verify

- Knowledgebase: https://github.com/nfdi4plants/nfdi4plants.knowledgebase — inspect nearby pages, shared components, and existing terminology before editing.
- ARCitISA: https://github.com/nfdi4plants/ARCitISA — the main user tool. Verify current UI labels, navigation, and editor behavior against its source. For desktop navigation, inspect `src/Electron/src/Renderer/App.fs` and related renderer/components.
- ARCtrl: https://github.com/nfdi4plants/ARCtrl — ARC read/write and manipulation library for .NET, JavaScript, and Python. Consult its README, docs, and relevant source for API behavior, data types, and serialization details; do not infer UI behavior from the library.
- ARChigator 3.0: https://github.com/nfdi4plants/archigator3.0 — consult this application for current ARC publication/submission flows and related UI or API behavior. Its README may not describe every workflow; inspect relevant docs and source, and keep unverified deployment details out of user instructions.
- Select the source repository according to the subject. An application is authoritative for its own current behavior; a library is evidence for its own API; neither alone defines every ARC concept or standard. Follow relevant links from the Knowledgebase to normative specifications when documenting requirements.

## Documentation workflow

- Identify whether the requested topic is an ARC concept/standard, a library capability, or an app/service workflow, then verify it against the appropriate source above.
- Keep changes scoped to the requested content. The Knowledgebase still contains historical ARCitect instructions: ARCitISA has replaced ARCitect as the current editor, but do not globally replace historical product references or rewrite legacy pages unless asked.
- Use exact, current product and UI labels. Distinguish what users see in an app from underlying ARC data semantics and from service-side publication behavior.
- Link to relevant Knowledgebase pages and source references where they help readers continue; do not invent behavior or claim details that were not verified.

## ARCitISA UI and icons

- Prefer existing ARCitISA documentation under `src/content/docs/arcitisa/` for current editor workflows.
- Import app-specific SVG icon components from `@components/arcitisa/Icons` and use them inline as `<Icons.Name />`.
- Do not use the legacy ARCitect `QIcon` (Quasar) for current ARCitISA controls. Verify the icon identifier and label in the ARCitISA source, then map the Fluent UI System Icon in `src/components/arcitisa/Icons.tsx`. Include the source icon name and upstream file path in a short code comment; reuse an existing matching icon when possible.
- Example: `src/Electron/src/Renderer/App.fs` defines the `Validation packages` sidebar control with `swt:fluent--clipboard-checkmark-24-regular`. The local component is `Icons.ValidationPackages`; use it beside that label. Verify the rest of the workflow against current source rather than copying old ARCitect steps.
