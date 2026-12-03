---
name: Mote Desktop
description: An illumination-led product story that brings colorful Hue control into the desktop workflow.
colors:
  graphite-night: "#0b0c0b"
  mineral-white: "#f2f2ed"
  text-on-dark: "#f5f5f1"
  text-on-light: "#121410"
  ink: "#10120f"
  signal-orange: "#ff4500"
  signal-orange-strong: "#a83200"
  muted-on-dark: "#a9ada6"
  muted-on-light: "#5e625b"
  panel-dark: "#181a18"
  panel-light: "#e5e6df"
  line-dark: "#30332f"
  line-light: "#c7c9c1"
  daylight-field: "#ecece6"
  scene-focus: "#e7f06a"
  scene-golden: "#ffb342"
  scene-sunset: "#ff7d6b"
  scene-aurora: "#71e0cf"
  widget-violet: "#5123bc"
  widget-magenta: "#d72be8"
  widget-teal: "#0b6269"
  widget-blue: "#123c68"
typography:
  display:
    fontFamily: "Geist Variable, sans-serif"
    fontSize: "clamp(3.6rem, 4.4vw, 4.5rem)"
    fontWeight: 700
    lineHeight: 0.94
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Geist Variable, sans-serif"
    fontSize: "clamp(2.8rem, 3.6vw, 3.6rem)"
    fontWeight: 700
    lineHeight: 0.98
    letterSpacing: "-0.035em"
  title:
    fontFamily: "Geist Variable, sans-serif"
    fontSize: "clamp(2.6rem, 4vw, 4rem)"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "-0.035em"
  body:
    fontFamily: "Geist Variable, sans-serif"
    fontSize: "1.05rem"
    fontWeight: 400
    lineHeight: 1.72
  label:
    fontFamily: "Geist Variable, sans-serif"
    fontSize: "0.72rem"
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: "0.08em"
  interface:
    fontFamily: "Geist Variable, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 500
    lineHeight: 1.5
rounded:
  control: "0.7rem"
  nav: "0.75rem"
  media: "1rem"
  glass: "1.15rem"
  panel: "1.2rem"
  pill: "999px"
spacing:
  xs: "0.35rem"
  sm: "0.5rem"
  md: "1rem"
  lg: "1.5rem"
  xl: "2rem"
  section: "5rem"
components:
  primary-action:
    backgroundColor: "{colors.signal-orange}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "0 1.15rem"
    height: "3rem"
  navigation-link:
    textColor: "{colors.muted-on-dark}"
    rounded: "{rounded.nav}"
    padding: "0 0.75rem"
    height: "2.75rem"
  scene-option:
    backgroundColor: "{colors.panel-dark}"
    textColor: "{colors.text-on-dark}"
    rounded: "{rounded.control}"
    padding: "0.65rem"
    height: "4.2rem"
  capture-frame:
    rounded: "{rounded.panel}"
    padding: "3rem 3rem 0"
---

# Design System: Mote Desktop

## Overview

**Creative North Star: "The Master Dimmer"**

Mote Desktop turns the page itself into an illumination control. One continuous mineral-light canvas shifts gently in temperature and brightness as colorful Hue state emerges through a working control and real product captures. The interactive lighting chapter is the brightest point. The visual world is direct, calm, and technically precise without feeling sterile.

The system uses Geist Variable across display, reading, and interface roles. Solid controls, sparse technical ticks, functional glass, and minimally rounded product frames keep the interface grounded while light, color, and authentic Mote screens supply the emotion. Ornament never competes with product evidence.

**Key Characteristics:**

- A continuous mineral-light field with softly overlapping tonal transitions.
- Oversized Geist headlines paired with quieter Geist body and control text.
- Neon orange used as a scarce signal for actions, state, focus, and brand rhythm.
- Functional glass reserved for the sticky navigation veil and compact contextual labels.
- Real, colorful Mote captures presented as the primary proof of the product.

## Colors

The palette moves between graphite night and mineral daylight, with neon orange acting as electrical current and Hue-derived color appearing inside demonstrations and product evidence.

### Primary

- **Neon Orange:** The system signal for primary actions, active controls, visible focus, selection, the brand bars, and the scrollbar thumb. It should feel powered, not decorative. Dark ink is used on orange for accessible text contrast.

### Secondary

- **Hue Scene Color:** The interactive scene control may introduce focused yellow, amber, coral, and aqua. These colors belong to live lighting state, glows, the controlled room wash, and the ambient field described under Hue Ambient Light rather than to page chrome, type, or control surfaces.

### Neutral

- **Graphite Night:** The dark canvas and deepest structural surfaces.
- **Mineral White:** The single site canvas, preserving a soft, non-clinical character.
- **Daylight Field:** The brightest atmospheric area, attached to the interactive lighting chapter and fading gradually into its neighbors.
- **Dark Interface Neutrals:** Graphite remains inside product captures, the scene lab, and other evidence-bearing surfaces where it creates useful contrast.

### Named Rules

**The Current, Not Paint Rule.** Neon orange marks energy, selection, focus, or action; it does not fill large decorative areas.

**The Product Owns Color Rule.** Saturated amber, coral, aqua, violet, and blue belong primarily to real Mote screens, scene state, or the framing atmosphere immediately around them.

## Typography

**Display Font:** Geist Variable (with sans-serif fallback)

**Body Font:** Geist Variable (with sans-serif fallback)

**Label Font:** Geist Variable (with sans-serif fallback)
**Embedded Interface Font:** Geist Variable (matching the Mote Desktop application)

**Character:** Geist Variable gives the site and embedded product controls one precise, contemporary typographic texture. Weight, scale, tracking, and measure distinguish product storytelling from explanatory and interface roles. Tight display tracking and short line lengths create conviction without resorting to all-caps spectacle.

### Hierarchy

- **Display:** Bold, tightly tracked, and compact; reserved for the opening statement, with enough measure for short phrases rather than isolated words.
- **Headline:** Bold and balanced; used for major chapter statements and calls to action, usually held to ten to twelve characters.
- **Title:** Bold and direct; used for individual product-capture stories.
- **Body:** Regular Geist with generous leading; explanatory passages generally stop around 28–32rem rather than spanning the canvas.
- **Label:** Small interface and technical copy; uppercase with tracked lettering only for explicit interaction hints. Numeric readouts use tabular figures.

### Named Rules

**The One Family Rule.** Geist serves every role; scale, weight, spacing, and measure create the distinction between product story, site explanation, and embedded controls.

## Layout

The desktop composition is editorial but follows one stable reading edge. The fixed header spans the viewport while its contents, hero copy, story sections, and footer align to one 80rem grid with shared 1.5–3rem responsive gutters. Atmospheric media can expand to 96rem, the hero background remains broadly inset, and readable utility pages stop at 44rem. The opening message sits beside a large, real Mote window that serves as the primary dashboard proof. Dashboard, settings, and bridge-setup evidence share one changing media surface with a stacked selector. Room controls, the scene library, light placement, and widget setup repeat that same dependable selector-to-media relationship.

Section rhythm is compact and deliberate, typically 4–5rem vertically, so the edge of the previous or next chapter remains visible during ordinary scrolling. Broad, overlapping gradients and spacing distinguish the narrative chapters without divider rules. Multi-image stories place selectors on the left and the changing image on the right, with a 0.65/1.35 selector-to-media split. The document order follows the same read, choose, inspect sequence.

At 64rem and below, the hero typography tightens. At 50rem and below, the header compacts, the secondary brand word becomes visually hidden, the hero image scales within the available width, all major sections become one column, scene options become a two-column grid, and gallery selectors become horizontally scrollable strips above their active media. At 35rem and below, navigation and panel padding tighten and calls to action stack. The page remains usable from a 320px viewport.

### Hero Focus Sequence

The opening copy is deliberately more compact than the product evidence beneath it. A large dashboard capture follows in normal document flow, centered in a wide stage while remaining contained at every viewport width. The frame, warm illumination, and compact caption give the image context without surrounding annotations competing with or colliding with the interface.

**The Evidence Leads Rule.** When space tightens, preserve the real product image, functional controls, and readable copy; remove peripheral annotation first.

## Elevation & Depth

The system is tonal and atmospheric at rest, then selectively lifted around product-bearing surfaces. The header uses a translucent, borderless glass veil whose tint and blur fade into the page. Product windows and interactive panels use broad, low-contrast shadows, while color halos explain the light-producing product rather than merely decorating the page.

### Shadow Vocabulary

- **Navigation Veil:** A masked 8px blur that preserves visible page detail while dissolving into the page without a rim or shadow.
- **Product Lift:** Large offset shadows under Mote captures and the scene lab so the evidence reads as a physical window above the page.
- **Context Capsule:** A smaller soft shadow beneath the hero capture caption.
- **Hue Emission:** Colored blur and glow radiate from scene state, lamp light, and the widget atmosphere; they never replace legible control boundaries.
- **Hue Ambient Light:** A small number of very large, low-opacity Hue lights sit behind the whole page, drifting slowly. They are the room the product is used in, not an effect applied to it: they stay behind every surface, carry no contrast of their own, and are removed under forced colors.

### Named Rules

**The Earned Glass Rule.** Backdrop blur belongs to floating functional chrome and compact contextual labels, not to every surface.

## Shapes

The overall form language is controlled and minimally rounded. Large frames and glass chrome use gently softened corners, compact controls use tighter radii, and pills are reserved for primary actions, switches, captions, and the small brand-bar ends. Real screenshots are clipped inside darker framing fields, with their top corners softened and lower edge allowed to disappear into the frame.

Thin dividers and one-pixel strokes establish structure without creating a card grid. The brand bars, room geometry, and real application controls supply the rectilinear counterpoint.

**The Radius Has a Job Rule.** Use medium rounding for containers, tighter rounding for controls, and full pills only for singular actions or binary state.

## Components

### Buttons

- **Shape:** The primary action is a compact full pill; scene choices are compact rounded rectangles; the power control is a true switch pill; widget choices are full-width text rows separated by one-pixel rules.
- **Primary:** Citron background, dark ink text, 3rem minimum height, and compact horizontal padding. It is a link when it navigates and a button when it changes state.
- **Hover / Focus:** Fine-pointer hover slightly brightens the primary action. Pressed controls scale to 97%. Every interactive element receives the shared 2px neon-orange focus outline with a 4px offset.
- **Secondary / Ghost:** Navigation stays translucent and muted until hover, focus, or current-page state raises its contrast.

### Chips

- **Style:** Scene choices are four compact state tiles with a colored dot, label, dark panel fill, and quiet border.
- **State:** The selected scene takes its border from the active scene color and lifts its fill and text contrast. Fine-pointer hover strengthens only the border. On narrow screens the four choices resolve into two columns.

### Cards / Containers

- **Corner Style:** Scene lab and capture frames use the large panel radius; embedded screenshot corners are slightly tighter.
- **Background:** Dark tonal surfaces carry the interactive demo and widget media. The surrounding page remains light, while dashboard, settings, and bridge-setup screenshots receive warm, blue, and violet framing gradients keyed to their content.
- **Shadow Strategy:** Use Product Lift only for the primary evidence-bearing surface.
- **Border:** Dividers and low-contrast one-pixel borders clarify structure; avoid boxed feature-card repetition.
- **Internal Padding:** Capture frames use generous top and side padding on desktop and halve it on narrow screens.

### Inputs / Fields

- **Style:** The brightness range spans the panel width and inherits the current scene color as its native accent.
- **Focus:** The global neon-orange outline remains visible around keyboard-focused inputs and controls.
- **Disabled:** Turning the workspace off disables the range, changes the cursor to not-allowed, and lowers opacity while preserving the last chosen brightness for restoration.

### Navigation

The header is a full-width glass veil fixed to the top edge, with brand and primary links aligned to the page grid. Its translucent mineral surface and backdrop blur fade vertically into the page without a border, shadow, or visible bottom edge.

### Scene Lab

The signature control is explicitly illustrative but functionally real: a dark desktop-style widget overlays a furnished workspace scene with two monitors, a desk lamp, a floor lamp, and an ambient light strip. Scene tiles, a brightness range, and an accessible power switch update the room wash and visible light sources. Registered custom properties for scene color, wash, and intensity allow those changes to interpolate smoothly over 220ms. Power and scene buttons expose switch and pressed state through ARIA.

### Product Capture Frame

Use authentic Mote imagery with descriptive alternative text, explicit intrinsic dimensions, and lazy loading below the hero. The first capture is fetched at high priority. The light website presents dark application captures for strong product contrast. Framing color should support the visible screen without recoloring or obscuring it.

### Product Story Switcher

Related screenshots share one bordered stage: the active product capture on the left and concise persistent choices on the right. Selection moves a two-pixel orange current and swaps only the media, preserving the reader's place. On narrow screens the choices become a horizontally scrollable strip below the media that deliberately exposes the next option, and the current moves to the bottom edge of the selected choice, against the media it belongs to, rather than staying on a left edge it no longer shares with it. On phone widths the switcher gives way entirely to the same carousel the story sections use: a strip of choices under a stage is unreadable at that width, and the carousel carries the identical views as swipeable cards.

### Deep Control Gallery

Four real Mote application states share one large evidence surface: room controls, the Hue scene gallery, screen sampling, and 3D room placement. A persistent four-choice index swaps the image while keeping every view discoverable. The index uses hairline structure rather than independent cards, and collapses from four columns to two and then one as space tightens.

### Widget Showcase

Three related widget stories share one evidence surface instead of repeating three page sections. A large real screenshot leads on the left over a vivid teal-to-blue-to-violet illumination field; three persistent text buttons stack on the right. Clicking a row swaps the screenshot, exposes pressed state, and moves a one-pixel neon-orange indicator. The image transition uses a short opacity, blur, and vertical settle; reduced motion makes the swap effectively immediate. On narrow screens, image and choices stack in DOM order.

## Do's and Don'ts

### Do:

- **Do** let the page progress from graphite to mineral-white as a scroll-level illumination story.
- **Do** reserve neon orange for powered, selected, focused, or actionable moments.
- **Do** use real Mote captures as the dominant evidence and give each one a content-aware color frame.
- **Do** preserve visible keyboard focus, semantic control state, forced-color borders, and descriptive image alternatives.
- **Do** reduce transitions to effectively instantaneous timing and disable smooth scrolling when reduced motion is requested.
- **Do** keep the site in its single mineral-light presentation and let dark product UI provide contrast.
- **Do** treat ambient Hue light as the ground the page sits on, holding it behind every legible surface and letting the reader's motion preference stop it.

### Don't:

- **Don't** turn the story into a generic stack of same-sized feature cards.
- **Don't** spread glass blur across ordinary content surfaces or use it without a functional reason.
- **Don't** put colorful Hue gradients on content surfaces, type, or controls. Ambient Hue light belongs behind the page, where nothing legible is painted on it.
- **Don't** flatten Geist into one undifferentiated weight and size or use display styling for dense interface copy.
- **Don't** hide essential interaction, navigation, or product evidence at mobile sizes; remove peripheral annotation first.
- **Don't** animate scene changes, presses, or smooth scrolling when the user requests reduced motion.

### Selected frosted header refinement (September 2026)

The header now uses one slim floating mineral-white glass bar, inset 20px on desktop, with a 64px minimum height, 16px corners, a fine translucent rim and a restrained downward shadow. A 10px backdrop blur and 58% mineral-white tint let the underlying page show through while supporting readable dark navigation. The original icon and wordmark remain left; Features, Support and the compact orange primary action sit right. At narrow phone widths the links form a second row below the brand and action. The header action reads Get Mote Free and links to the Microsoft Store listing. This supersedes the earlier navigation veil and bracketed navigation descriptions.

### Ambient light and the single close (September 2026)

The site canvas is no longer flat. Four very large Hue lights — amber, magenta, aqua and blue — are fixed to the viewport behind every page, with their centers off screen so only the falloff reaches the reader. They drift on slow, unequal cycles, hold still under reduced motion, and disappear under forced colors. Every page surface still paints its own ground over them, so no text ever sits on unmanaged color. The opening panel carries cool light at its left edge alongside the warm light it already had.

The page's close and the site footer are one band rather than two. A single graphite surface, lit from inside by the same four colors screened over it, carries the call to action, the brand, the legal links and the copyright, and it now ends every page rather than only the homepage. This supersedes the separate closing section and thin footer rule.

The homepage argues rather than catalogs. Its PC Sync section shows two views — what drives the lights, and where the lights are — and its third tile links through to the features page for the screens it no longer shows. Captures are not repeated across the two pages: where both pages cover a capability, each shows a different real screen.

### Crossing between pages (September 2026)

Moving between pages is one motion, not three. A navigation runs inside a view transition: the page being left is held while the page being entered rises ten pixels and fades over it, both halves on the same 320ms curve so the browser's plus-lighter blending stays complementary and the middle of the crossing never washes out. The header is named out of that snapshot and holds still — it is the one thing a navigation does not change, and left in the page's snapshot its own bottom edge doubles against the copy of itself ten pixels below. Under reduced motion the transition's animations are dropped, which ends it on its first frame: the page still changes, it just does not travel to get there.

The scroll reset is instant and happens underneath that crossing, where it is never seen. The stylesheet asks for smooth scrolling so in-page anchors glide, and a navigation left on the default behavior inherited it: the reader watched the page they were leaving scroll itself back up before the next one arrived, and the animation was interrupted by the incoming page besides. Restoration, reset and hash landings are all taken instantly now. Going back still returns the reader to where they were.

The closing band's Compare Free and Pro goes to the top of the features page rather than to the comparison heading. Aimed at the anchor it worked exactly as asked and that was the problem: the reader left the bottom of one page and arrived four fifths of the way down another they had never seen, scrollbar already near its end, with nothing to say they had gone anywhere. The features page opens with its own jump to the comparison, so the table is still one move away and signposted by the page itself.

The header is frosted from the first pixel rather than only once scrolled. Dark navigation used to sit straight on whatever ran under the bar; a light mineral-white tint over a real blur keeps the page legible through it while flattening the detail the type has to compete with. Scrolling deepens the tint and brings the hairline up from nothing, so the bar still reads as an edge only once there is content above it.

The homepage's PC Sync section is three views and no way out. Every tile is a screen — what drives the lights from the PC, the Hue Play HDMI Sync Box that can drive the same area instead, and where each light of that area sits in the placement model — so every tile behaves the same way. The earlier third tile linked through to the features page, which broke the section open right where the reader was still reading it. Showing the Sync Box here is the one place a capture is shared between the two pages: the section's own opening sentence promises it, and the alternative was a tile that does something other than what it sits beside. This supersedes the paragraph above it.

### The phone header and its centred openings (September 2026)

The header is one row tall at every width. Below 50rem the two page links leave
the bar for a menu under it, opened by a button that draws as two rules and
crosses into an X while the panel is up; the brand stays left, and Get Mote Free
stays in the bar beside the button. The one thing a reader came to do is not put
behind a burger, and the second row the links used to form below 35rem — which
cost a third of a phone's first screen before any page had spoken — is gone.
This supersedes the two-row phone header described above.

The open panel is glass like the bar it hangs from — a deeper blur and a light
tint, not a white sheet — so the page stays visible behind it as something out
of focus, which is what says the panel is over the page rather than a page of
its own. It closes on a navigation, on Escape, and on a widening past the
breakpoint that puts the links back in the bar.

Below 40rem the page and section openings are centred: the hero's title, its
paragraph and its buttons, the homepage's section heads with the carousel arrows
under them, and every subpage's title and standfirst. On a phone that copy is
the full width of the page rather than a column beside something, and a ragged
left edge with nothing to its right reads as a stray margin instead of an
alignment. The hero title comes down with it — a line that fills a desktop
column has to be read three or four lines deep on a phone, and the smaller size
buys back the space the old one took from the paragraph beneath it. Feature
blocks and their lists stay left: a centred heading over a bulleted list is a
heading that has left its own content.

### The blur that was never there (September 2026)

The header's backdrop blur had been asked for repeatedly and had never once
rendered: what showed was a flat white wash over perfectly sharp text. The
property was set, `backdrop-filter: blur(16px)`, on the pseudo-element that
carried the bar's tint — and it was on the wrong element. The header carries
`view-transition-name`, which makes it a backdrop root, so a backdrop-filter on
anything inside the header can only sample what the header itself paints, which
is nothing. The blur was compositing an empty backdrop, faithfully, forever.

The tint and the blur now sit on the bar itself, where the backdrop is the page
behind it, and the pseudo-element is left holding only the hairline. The blur is
slight — 4px, enough to soften what runs under the bar so the type on it has an
edge, not enough to hide the page; the open phone menu takes it to 18px, where
the page behind reads as colour and shape rather than as words. Tint carries the
rest: 40% mineral white at rest, 62% once something has scrolled under the bar,
and 55% under the open menu, which is lower than the bar it hangs from on
purpose. Anything that overrides the bar's surface — the home page's short-
viewport rule — now sets it on the header too, or it sets nothing at all.

That was one of two reasons the blur had never been seen. The other only ever
showed in production: the property was authored twice, once plain and once
`-webkit-` prefixed, and the build's minifier collapsed the pair down to the
prefixed declaration alone — which Blink has since dropped, so every shipped
build served a bar that no current Chrome would blur, while dev served the
authored file and blurred correctly. Vendor prefixes are the build's to write.
It adds them from its own browser targets; a hand-written prefix here only takes
that decision away from it, and takes it wrongly.

### The header waits for the scroll (September 2026)

At the top of every page the header is only its contents: no tint, blur,
hairline, shadow, or other visible container. As soon as the reader scrolls,
the existing 66% mineral-white tint, 4px backdrop blur, and quiet bottom
hairline resolve over 360ms on a gentle ease-in-out curve, with the hairline
following 80ms behind the glass. Opening the phone menu still creates
its stronger glass surface at the top because those links need a readable
ground. This supersedes the resting frost and short-viewport homepage exception
above.

### The features page stops being a metronome (September 2026)

The catalog was eight blocks between 421 and 464 pixels tall, alternating sides
on a two-block cycle while the frame colour cycled on three, so the combination
repeated every six and read as drift rather than pattern. Everything on it
weighed the same: PC Sync, which is the reason to buy Mote Pro, took exactly as
much of the page as choosing a window behaviour. Both the side and the frame
colour are now written per feature rather than derived from a position, because
with graded weights there is no position left to derive them from.

Features are worth different amounts of page. Two are hero blocks: the home
dashboard, which is what the application is, and PC Sync, which is what Pro is.
A hero stacks rather than alternating — its copy runs across the top in two
columns and the capture takes a stage of its own beneath, because a capture that
size beside its copy leaves the copy in a column too narrow to read. Four are
ordinary two-column blocks. The two setup features, bridges and preferences,
share one two-up row and say their whole piece in the summary; a bullet list
under them would have made the pair as tall as the blocks they were compressed
out of.

The captures are cropped now rather than fitted. A whole 1402-pixel window
inside a 24rem height cap painted about 396 pixels wide — a megabyte of
screenshot rendered too small to read a label on. They take the crop the home
page's switcher already used: scaled to the stage's width and held to its top,
so the window's lower edge runs out of the frame instead of the whole thing
shrinking to fit. A hero capture now paints at about 890 pixels and a standard
one at about 615. The stage is capped at 60rem however wide the page gets, since
past that the capture would be painted above the width it was taken at, and an
upscaled screenshot of small interface text is worse than a smaller sharp one.
The one portrait capture, the widget stack, is fitted rather than cropped —
cropping a stack of widgets only removes one — and takes a squarer stage so
being fitted does not cost it the width.

The media column is the wide one whichever side it is on. Reordering alone put a
left-side capture into the narrow column, which the old catalog did too; a
fitted capture never filled its column, so it never showed.

The tier is a badge rather than a caption. At 0.72rem of muted uppercase it was
the quietest mark on a page whose whole axis it is. Free is an outline, Mote Pro
carries the signal colour, two badges mean the feature is in both tiers, and the
same badges head the comparison's columns.

The comparison opens the page rather than closing it. It sat about five thousand
pixels down behind a small muted jump link, which put the one thing a reader
weighing the two tiers came for behind the entire catalog; it now sits directly
under the standfirst, and the catalog beneath it has something to be evidence
for. The jump link is gone because there is nothing left to jump to. This also
finishes the closing band's Compare Free and Pro, which goes to the top of the
features page: it now lands on the comparison itself rather than near it, and
supersedes the note above that the page opens with its own jump to the table.

The comparison is marks rather than sentences. Every cell used to be a clause —
"Lights, rooms, zones, scenes, devices, and entertainment areas" set against
"Same Hue controls as Free" — which is a table you have to read rather than one
you can scan, and which needed 44rem of width to lay out, so the page's most
wanted content arrived on a phone behind a horizontal scrollbar. Six broad rows
became ten specific ones, each answered with a tick, a dash, or a word or two,
and the table now lays out fixed so a long name wraps inside its column instead
of the table growing past the screen. The scroll region it used to need is gone
with the need for it.

It also ends somewhere. The table stopped and dropped the reader into the
catalog with nothing to act on; a footer row now carries Get Mote Free under the
Free column and, under Pro, the fact that it is a one-time purchase and not yet
buyable. On a phone the tier columns are about a hundred pixels — a column for a
tick, not for a button — so below 40rem that footer row alone leaves the column
grid and stacks, while the tick rows above it stay in it.

### The Hue setup guide reads as a manual (September 2026)

The Windows Hue guide uses a quieter, opaque mineral ground local to its body.
Its shared header and closing footer retain their existing behavior and styling;
this reading surface does not replace the site's illumination-led world. The
guide has a narrower container (72rem) with the shared responsive gutters. Its
opening pairs the title and introduction, then a desktop index (12rem) sits
beside the article with a generous gap (4.5rem).

Geist shifts into a reading hierarchy: the title is compact and moderately bold
(`clamp(2.5rem, 4.5vw, 4.1rem)`, weight 650), section headings are smaller
(`clamp(1.6rem, 2.25vw, 2rem)`), and step headings use 1.25rem. Body text uses
1rem with 1.75 leading, and step paragraphs stop at 70ch. The prerequisites
occupy one softly rounded, slightly darker mineral block before the numbered
setup sequence. Orange continues to identify the download action, links, and
the current index entry.

At desktop widths (64rem and above), the index is sticky below the header and
tracks the current section with an orange rule, stronger text, and
`aria-current="location"`. Below that breakpoint it moves above the article
inside initially collapsed native details. Below 40rem the opening stacks,
the title becomes 2.65rem, and figures extend into the step-number gutter to
preserve useful image width. Troubleshooting uses native details by symptom,
with the bridge-discovery answer initially open. Keyboard focus, anchor
clearance, and reduced-motion behavior remain part of the reading experience.

Authentic dark Mote captures illustrate bridge selection and room controls;
their provenance remains in `public/product/PROVENANCE.md`. The bridge image
(960 × 1061) uses a deliberate crop (1.75 aspect ratio, 1.45 below 40rem), with
its object position at center 48% to retain the relevant setup interface. The
room-control capture (1402 × 1122) retains its full proportions. Both have
descriptive alternatives and short captions. Finish review disposition: ship.

### The guide keeps its light (September 2026)

The guide's mineral body is transparent again, revealing the shared animated
Hue background. The requirements panel uses a 65% mineral tint so that color
remains visible behind the readable text. This supersedes the opaque guide
surface above. The four step markers are filled signal orange with a soft glow
and joined by a thin orange line. Each connector stops just short of the next
marker and the final step ends the line. On phones, images stay inside the
content column so the connected number rail remains visible alongside them.

### The features page becomes a bento (December 2026)

The catalog blocks are gone. The dashboard opens the page as the one large
spotlight, everyday control and setup are bento tiles, PC Sync is a dark band of
its own, and automations are light cards. A tile shows its title, one line and
a real capture; the full list opens over the capture with the tile's toggle.
Opening is click, tap or Enter only, never hover, so the button and what is shown
always agree, and closed details stay out of the tab order. Escape closes them.

The comparison closes the page again, by the owner's choice. This supersedes the
September note that it opens the page. The page keeps an outlined jump to it
under the standfirst, and every link that promises the comparison, the closing
band's included, now goes to `#compare` rather than to the top. Landing on the
table is no longer the disorientation the earlier note describes, because the
reader asked for it and the table is what they see.

Tiles collapse to one column at 58rem and below, where two narrow columns left
captures floating in empty space. Demo clips carry a pause button, and a clip
pauses while its tile's details cover it.
