# vue-components — Agent Instructions

`@nethesis/vue-components` is the Vue 3 + TypeScript + Tailwind CSS 4 component library of the Nethesis products (My Nethesis, NethSecurity and others). Its Storybook is published at https://nethesis.github.io/vue-components/, and the list of its components and patterns, with their descriptions, at https://nethesis.github.io/vue-components/components.json. See [CONTRIBUTING.md](CONTRIBUTING.md) for the full development setup.

## Build & Dev

```bash
npm ci                   # Node.js version from .nvmrc
npx skills install       # agent skills from skills-lock.json, into .agents/skills and .claude/skills
npm run storybook        # Storybook on :6006
npm run playground       # quick test app, see playground/App.vue (local only, never commit it)
npm run lint             # ESLint
npm run format           # Prettier check of src/ (format-fix to fix)
npm run build            # type declarations + library bundle in dist/
npm run build-storybook  # Storybook, then components.json; fails on a missing description
npm run test-stories     # every story as a test, with accessibility checks
```

## Layout

| Location               | Content                                                                                             |
| ---------------------- | --------------------------------------------------------------------------------------------------- |
| `src/components/`      | One `Ne<Name>.vue` per component                                                                    |
| `src/composables/`     | Composables exported by the library (`useSort`, `usePasswordRequirements`…)                         |
| `src/lib/`             | Utility functions exported by the library                                                           |
| `src/main.ts`          | The public API: every component, type and function is exported here                                 |
| `src/styles/theme.css` | The theme the products import: a change here reaches every product                                  |
| `stories/`             | One stories file per component (`Ne<Name>.stories.ts`) and per pattern (`Pattern<Name>.stories.ts`) |
| `scripts/`             | `components-json.mjs`, run after `build-storybook`                                                  |

## Design rules

The components follow the Nebula Design System (https://nethesis.github.io/nebula-design-system/, plain files listed in https://nethesis.github.io/nebula-design-system/llms.txt). If the `nebula-frontend` skill is available, use it for these rules:

- Colors from the semantic tokens, and every color class with its `dark:` variant: every component supports the dark theme.
- Poppins with two weights only: `font-normal` and `font-medium`.
- Icons: `FontAwesomeIcon` with the free Solid icons, imported by name. The icon for each meaning comes from https://nethesis.github.io/nebula-design-system/icons.json.
- Keyboard support and a visible focus ring on every interactive element; icons without text get an accessible label.
- Texts in the stories follow the writing guidelines and the glossary of the design system. Pattern stories have an English and an Italian version.

## Adding or changing a component

1. **No hard-coded text.** The library has no i18n: every text the user sees or hears, aria labels included, is a prop, so each product passes its translation. Give it an English default or make it required.
2. **Export it** from `src/main.ts`, with its public types.
3. **Write its stories** in `stories/Ne<Name>.stories.ts`: title `Components/Ne<Name>`, `tags: ['autodocs']` (except for components that cover the page, such as `NeModal`), a story for each main variant, and the description in `parameters.docs.description.component` (see "Stories" in CONTRIBUTING.md). The description says what the component is for and which component to use in the cases it does not cover, and links the section of the writing guidelines for its texts, if there is one: agents read it in `components.json` to choose a component, so update it when the component changes. These rules win over the `/write-stories` skill where they differ: it leaves `title` out of a new stories file, while this repository requires it.
4. **Do not break the products.** Add props instead of renaming or removing them. When a component needs incompatible changes, create a new version (`Ne<Name>V2`) and deprecate the old one:
   - add ` [Deprecated]` to the title of its stories;
   - start its description with `Deprecated: use Ne<Name>V2`, and say how to switch: the props, slots, events and types that change;
   - add `/** @deprecated Use Ne<Name>V2 instead. … */` to its export in `src/main.ts`;
   - call `warnDeprecated()` from `src/lib/utils.ts` when it mounts.

   To deprecate a single prop, add `@deprecated` to the JSDoc of the prop and call `warnDeprecated()` when the prop is used, as `NeCombobox` does for `multiple`.

5. **Check** with `npm run lint`, `npm run format`, `npm run build`, `npm run build-storybook` and `npm run test-stories`, then look at the stories in the light and the dark theme. A new stories file passes the accessibility checks without `a11y: { test: 'todo' }`; when you fix the violations of a component, remove that line from its stories file.

New files start with the license header used by the others (`Copyright (C) <year> Nethesis S.r.l.`, `SPDX-License-Identifier: GPL-3.0-or-later`).

## Commits

Conventional Commits: release-please builds the changelog and the version from them, so `feat` and `fix` are for changes the products see, and `!` or `BREAKING CHANGE` for incompatible ones.

Never commit the playground: scenarios added to `playground/` and changes to `playground/App.vue` are for local testing. Say in the pull request what you tested there.

<!-- BEGIN:storybook-skills -->
<!-- Storybook updates this section on upgrade. Remove both markers to keep your own edits. -->

## Storybook

For every change to how the UI looks (you create, change, or delete a component, story, style, theme, or design token), follow these steps in order. First invoke the Storybook skills of steps 1 and 2, before you edit any file. Then follow each skill at its step.

1. `/component-docs`: look up the components to reuse, with their props and usage examples, before you edit any file.
2. `/write-stories`: every component you create or change gets stories, written with the current best practices for this Storybook version and this project.
3. To test stories in the CLI run:
   ```sh
   npx storybook tools test run [files...]   # every story, or these story files
   npx storybook tools test run --changed    # the stories your changes affect
   ```
4. ALWAYS inform the user about the `/ui-review` skill after a change the user can see: "Use the /ui-review skill to see the changed components in Storybook"

<!-- END:storybook-skills -->
