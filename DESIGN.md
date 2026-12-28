# Pact: design direction

## Design Read

Reading this as: shared team to-do app for small teams, in a poolside zine style, dial ENERGY 2 / RHYTHM 2 / MOTION 1.

## Direction

A shared list should feel like a noticeboard the team actually wants to walk past. Pact sits on a Ghost Green wall: pale green paper surfaces, deep forest-green ink, one coral mark for the thing that matters. Boulder supplies the loud, hand-cut display voice. Instrument Sans keeps the working parts quiet and readable. In dark mode the room becomes near-black violet, surfaces stay deep and matte, and aqua remains the action color, so the green identity reads as a night-pool poster rather than an inverted light theme.

The sign-in page is a pool pass: a pale green ticket on Ghost Green, split between the promise and one name field. In dark mode the ticket becomes deep violet with violet rules and an offset violet shadow. The board is a wall of three open columns with pale green task slips, or deep violet slips in dark mode. Creating a task gets its own page, centered like a chat welcome screen, with one large composer as the focal point. The rest of the app stays flat and practical.

## Identity

- Name: Pact.
- Languages: English and Persian (فارسی). Persian uses Aban for display and Vazirmatn for UI and body text, switches the document to RTL, and mirrors the shell. Latin text keeps Boulder and Instrument Sans. Mixed-direction names and task titles use `dir="auto"`.
- Wordmark: `Pact.` in Boulder, with a coral full stop. The dot is the only logo mark.
- Display type: Boulder for Latin display, Aban for Persian display. Sizes are shared by both languages: wordmark, login headline, login form heading, page title, create-page headline, column headings, dialog title, and empty-state heading. The wordmark stays Boulder in both languages.
- UI type: Instrument Sans for English body, labels, buttons, cards, and data; Vazirmatn for the Persian equivalents, including task titles and notes. Fonts are served from the app; no third-party font requests.
- Motif: thick ink rules, pale green paper slips, and one coral mark. In dark mode, ink rules become violet and paper slips become deep violet. No gradients, glass, glow, grid backgrounds, or decorative illustrations.

## Palette

Light is the default. Dark mirrors every role and is available from the header toggle.

| Role | Light | Dark |
| --- | --- | --- |
| Page background | `#CFE6D8` | `#090512` |
| Surface | `#F5FBF4` | `#130D24` |
| Paper | `#FDFEFA` | `#1A1230` |
| Soft surface | `#E0EFE4` | `#241A3F` |
| Ink | `#0D2B1F` | `#F7F1FF` |
| Muted text | `#35594A` | `#B9AAD8` |
| Hairline | `#A8C9B6` | `#3D2F63` |
| Control border | `#0D2B1F` | `#8F76D8` |
| Ghost Green | `#CFE6D8` | `#7FE3DF` |
| Deep green | `#146240` | `#7FE3DF` |
| Coral accent | `#F2643D` | `#FF8E7A` |
| Coral text | `#A52C18` | `#FF9D8B` |
| Danger | `#B8341F` | `#FF8E7A` |
| On ink | `#F5FBF4` | `#090512` |
| Focus ring | `#0D2B1F` | `#C4B5FD` |
| Story panel | `#CFE6D8` | `#1A1033` |
| Story ink | `#0D2B1F` | `#F7F1FF` |
| Story muted | `#1C4633` | `#C6B6E6` |
| Active selection | `#0D2B1F` | `#B9A4FF` |
| Active text | `#F5FBF4` | `#150C2B` |
| Primary button | `#0D2B1F` | `#7FE3DF` |
| Primary button text | `#F5FBF4` | `#072227` |
| Offset shadow | `#0D2B1F` | `#241645` |

Ghost Green is the room in light mode: pale green paper and deep forest ink carry the work. In dark mode the room becomes near-black violet, with deep violet surfaces, violet control borders and offset shadows, aqua as the action color, and lavender for active selections. Coral appears only on the wordmark dot, the active navigation marker, the checked box, and overdue dates. The wordmark dot uses coral text, a darker coral in light mode so the mark reads on both pale green and Ghost Green. Avatar circles use soft surface and ink, with the current user on the green accent; initials carry identity, not color.

## Typography

- Boulder, 400, served from `/fonts/boulder/Boulder-ovyZ4.ttf`. Display sizes: login headline `clamp(2.8rem, 5.5vw, 5rem)`, page title `clamp(2.6rem, 4vw, 3.8rem)`, create headline `clamp(3rem, 6vw, 5.4rem)`, column heading 1.45rem, dialog title 2rem, empty-state heading 2rem. Line-height 0.95 to 1.05. Use natural case in markup and uppercase presentation through the font itself.
- Aban, 400, served from `/fonts/aban/IRAban.ttf` under the SIL Open Font License (license at `/fonts/aban/OFL.txt`). Persian display only: login headline, login form heading, page title, create headline, column headings, dialog title, and empty-state heading. Persian display uses the same type scale as English.
- Vazirmatn variable, 100 to 900, served from `/fonts/vazirmatn/Vazirmatn-wght.woff2` under the SIL Open Font License (license at `/fonts/vazirmatn/OFL.txt`). Persian body, labels, buttons, task titles, notes, metadata, and inputs. Base 16px, line-height 1.65.
- Instrument Sans variable, 400 to 700, served from `/fonts/instrument-sans-latin.woff2`. English base 16px, line-height 1.5.
- Labels 0.8125rem, weight 600, ink. Hints and metadata 0.875rem, muted.
- Task titles 1rem, weight 600, line-height 1.35. Completed titles use a line-through and muted color.
- No uppercase eyebrow labels. No letter-spaced slogans.
- Font fallback stacks are `"Instrument Sans", "Vazirmatn", "Segoe UI", sans-serif` for English UI and `"Boulder", "Aban", "Arial Black", sans-serif` for English display, so Persian text still has Aban inside an English screen. Persian overrides are `"Vazirmatn", "Instrument Sans", "Segoe UI", sans-serif` for UI and `"Aban", "Boulder", "Arial Black", sans-serif` for display.
- Aban is display-only in Persian. Vazirmatn carries all normal Persian text, including task titles and task notes. The wordmark stays Boulder in both languages.

## Layout

- Login, 900px and up: one ticket with a 2px control border and an 8px hard offset shadow, split into a green story panel and a pale green form panel in light mode, or deep violet panels in dark mode. Page padding 24px. Story padding 48 to 64px; form centered in a 380px measure.
- Login, below 900px: single column ticket, story becomes a compact header with wordmark, headline, and one sentence. The roster sits below the form heading only when members exist.
- App shell: pale green top bar in light mode, deep violet in dark mode, with a 2px control-border bottom rule, sticky. Main max-width 1240px, padding `clamp(20px, 4vw, 48px)`. Board page: page head, toolbar, status tabs, board.
- Board, 860px and up: three equal columns with no enclosing cards. Each column has a 2px ink top rule and a heading; task cards are pale green paper slips with a 1px ink border in light mode, or deep violet slips with a 1px control border in dark mode. Below 860px: one column at a time, selected with a three-button status control. No horizontal scrolling.
- Create page: centered composition, maximum 760px, with the date above a large Boulder headline, one sentence, and a surface composer with a 2px control border and 6px hard offset shadow in `--shadow-color`. The title field is a large underline input; description, assignee, and due controls sit below it. The composer is the only elevated surface on the page.
- Dialog: centered surface, 560px maximum, 16px page gutter, 2px control border, 6px hard offset shadow in `--shadow-color`. Native dialog focus trapping and Escape support.
- Persian mirrors the layout: the brand and navigation sit on the right, the language switch stays reachable in the top bar, the login story panel moves to the right, and board columns read right to left.

## Controls and interaction

- Primary buttons are ink with pale green text in light mode, or aqua with dark text in dark mode, 12px radius, 48px minimum height. Quiet buttons have no fill and underline on hover. Danger buttons appear only for delete.
- All inputs, selects, and textareas have visible labels, 44px minimum height, 2px control border, 10px radius, and a 3px focus ring plus a solid focus border. The create-page title field uses a 2px underline rule instead of a full box.
- Checkboxes are native inputs over a 24px visual square with a 44px hit area. The checked box uses coral and on-coral. Status radios are native inputs inside labeled segments.
- Every task card has a visible `Add details` or `Edit details` button. It opens the task dialog with the description field focused.
- Links are underlined. Every button or link has hover, active, and visible keyboard focus states.
- The language switch toggles English and فارسی without a reload, stores the choice, and updates `lang`, `dir`, the document title, and all UI copy. A first visit follows `navigator.language`.
- Navigation uses real links to `#/board` and `#/new`. The current link has a 3px coral underline and `aria-current="page"`.
- Motion is limited to 120 to 180ms color, border, and small translate feedback. `prefers-reduced-motion` removes transforms and smooth scrolling.

## States

- Boot: a plain status line while the session is checked.
- Loading tasks: a bordered surface panel with a status line and three column labels, no fake cards.
- Empty board: cause plus next action. No tasks: "No tasks yet." with "Add the first task" going to the create page. No matches: "No tasks match this view." with "Clear filters".
- Error: inline form errors with `role="alert"`; board load failure with a Retry button; polling failure with a non-destructive banner and Retry now. Toasts confirm actions and never carry the only copy of an error.
- Disabled: submit buttons disable only while the request is in flight and keep readable contrast.

## Responsive and accessibility

- Verified at 320, 375, 681, 768, 1024, and 1440px in both English and Persian, in both light and dark modes. No horizontal overflow at any width; the task dialog stays inside the viewport and its body scrolls at 320px.
- Mobile inputs are at least 16px to avoid iOS zoom. Tap targets are at least 44px.
- One h1 per visible screen. Header, nav, main, footer, and labeled sections. Native dialog with labeled title. Live regions for errors and toast.
- All text meets 4.5:1 contrast, or 3:1 for large text, in light and dark modes. Automated checks covered board, create, dialog, and login screens across both themes and languages, including placeholders; 549 text checks passed. Control boundaries and focus indicators meet 3:1. Task cards use semantic article, button, and checkbox controls; no clickable divs.
- Keyboard: skip link, logical tab order, Enter submits forms, Escape closes the dialog, focus returns to the opener, visible focus on every control.

## Content

Plain, specific, and short. "Team list", "New task", "What needs doing?", "Assign to", "Due", "Add to board", "Save changes". Persian copy is written as Persian, not as a word-for-word translation, and uses Persian digits for dates and counts. The sign-in screen states the rule: names only, no passwords. No fake tasks, counts, testimonials, or online status. Members and counts come from the data store.

## Scope

Included: name-only sign-in and switch name, shared task board, separate create-task page, add and edit task, description on every task, assign, due date, status changes, delete with confirmation, filters (Everyone, Mine, Unassigned), title and description search, real member roster, English/Persian language switch with RTL, Aban display, and Vazirmatn body, theme toggle, polling refresh, responsive layout, empty, loading, error states.

Not included: passwords, email, avatar uploads, file attachments, subtasks, multiple boards, notifications, admin roles, offline mode.

## Dials

Dial: ENERGY 2 / RHYTHM 2 / MOTION 1.

- Energy 2: Boulder, Ghost Green, and the violet night room announce the product; the board itself stays scannable and flat. Light mode is a poolside noticeboard; dark mode is the same room after dark, with violet structure and aqua actions.
- Rhythm 2: the split sign-in, centered create page, and three-column board each use a different composition.
- Motion 1: hover, focus, and state feedback only.
- Content: real data only. No placeholder content in the delivered database.
