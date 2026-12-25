import { createFileRoute, Link } from "@tanstack/react-router";
import { useId, useRef, useState, type PointerEvent, type ReactNode } from "react";
import { LoopingDemo } from "../components/looping-demo";
import { ProductCapture } from "../components/product-capture";
import { storeUrl } from "../lib/links";
import { pageHead } from "../lib/seo";
import featuresStyles from "../features.css?url";

type Tier = "Free" | "Mote Pro";
type Frame = "amber" | "magenta" | "aqua" | "violet";

type TileMedia =
  | {
      kind: "capture";
      src: string;
      alt: string;
      width: number;
      height: number;
      /** How wide the tile paints it, for the browser's pick of encode. */
      sizes: string;
    }
  | { kind: "demo"; src: string; poster: string; label: string; width: number; height: number };

/**
 * The tile face carries a title and summary. Its toggle reveals the details.
 */
type Tile = {
  id: string;
  tiers: Tier[];
  title: string;
  summary: string;
  details: string[];
  frame: Frame;
  media: TileMedia;
  more?: { to: "/features/desktop-widgets/" | "/features/pc-sync/"; label: string };
};

const controlTiles: Tile[] = [
  {
    id: "room-control",
    tiers: ["Free"],
    title: "Room and light control",
    summary: "Scenes and individual lights for a room, in the same view.",
    details: [
      "Scene tiles and per-light controls side by side",
      "A color inspector for precise color and white temperature",
      "Controls for lights, rooms, zones, and devices",
      "Set up what Hue switches, dimmers, and motion sensors do, and group a multi-light fixture into one card",
    ],
    frame: "magenta",
    media: {
      kind: "capture",
      src: "/product/mote-space-controls-dark.png",
      alt: "The Studio zone with scene tiles, individual light controls, and a color inspector with a color wheel",
      width: 1402,
      height: 1122,
      sizes:
        "auto, (max-width: 37.5rem) calc(100vw - 6rem), (max-width: 46rem) calc(92vw - 3rem), (max-width: 58rem) 33rem, (max-width: 62rem) calc(55vw - 4rem), 49rem",
    },
  },
  {
    id: "taskbar",
    tiers: ["Free", "Mote Pro"],
    title: "Taskbar quick controls",
    summary: "Dim one lamp or a whole room from the Windows taskbar. Shown with Pro.",
    details: [
      "Drag Mote’s icon out of the hidden icons menu so it stays visible next to the clock, then click it",
      "Click a room or zone to control individual lights. Click the palette for scenes",
      "Choose one room or zone for free. In Customize, click the icon to pick the Mote logo, a light bulb or the mascot",
      "With Pro, reorder rooms and zones, choose which sliders, scenes and lights start open, and customize the Screen tab separately",
    ],
    frame: "violet",
    media: {
      kind: "demo",
      src: "/product/mote-taskbar-flyout-demo",
      poster: "/product/derived/mote-taskbar-flyout-demo-920.webp",
      label:
        "Mote opens from the taskbar. Studio is dimmed, two scenes are tried, the desk lamp is turned down, and the Screen tab dims the display before returning to its schedule",
      width: 460,
      height: 720,
    },
  },
  {
    id: "widgets",
    tiers: ["Free", "Mote Pro"],
    title: "Desktop widgets",
    summary: "Keep the controls you use most beside your work. Shown with Mote Pro.",
    // Free is one widget with one target, since 2026-09-18. Sourced from the
    // Free/Pro feature matrix in mote-desktop, which gates both the count and the
    // composition under the `advanced_widgets` capability.
    details: [
      "Name each widget so it is easy to recognize later",
      "Free includes one widget with one room, zone, or light",
      "Fold into the free Cartoon mascot, pill, or bubble, with optional animation and facing direction",
      "Stacking or fading, expansion direction, and auto-collapse",
      "Mote Pro adds Low poly, Pixel art, Paper, and Watercolor mascot styles",
      "Mote Pro adds as many widgets as you like, each with several controls or a whole toggle group",
      "Mote Pro adds open and collapsed sizes, theme, corners, translucent tiles, placement, pinning, and always-on-top",
    ],
    frame: "amber",
    media: {
      kind: "demo",
      src: "/product/mote-widget-mascot-demo",
      poster: "/product/derived/mote-widget-mascot-demo-960.webp",
      label:
        "A Mote widget dims a room, folds into its animated mascot, and opens again with a click",
      width: 600,
      height: 460,
    },
    more: { to: "/features/desktop-widgets/", label: "All widget options" },
  },
  {
    id: "screen-comfort",
    tiers: ["Free", "Mote Pro"],
    title: "Screen comfort",
    summary: "Make your screen warmer or dimmer for free. With Pro, let it change with the sun.",
    details: [
      "On a supported SDR display, turn off Windows Night light and click the sun on Home to adjust warmth and brightness",
      "With Pro, set your own hours or follow sunrise and sunset. Preview the day on the chart",
      "Pro adds keyboard shortcuts, settings for automations and a Screen tab on the taskbar",
    ],
    frame: "amber",
    media: {
      kind: "capture",
      src: "/product/mote-screen-comfort-dark.png",
      alt: "Mote Pro’s Screen comfort chart with a cooler day and a warmer, dimmer evening starting at 8 PM",
      width: 692,
      height: 914,
      sizes: "auto, (max-width: 58rem) 70vw, 22rem",
    },
  },
  {
    id: "scenes",
    tiers: ["Free"],
    title: "Hue scenes",
    summary: "Build the scenes a room should have, and reach them in one click.",
    details: [
      "Create a scene from the colors a room is showing now, or from the gallery",
      "Edit, delete, and preview your own scenes without leaving the desktop",
      "Run supported dynamic scenes that move through their palette on their own",
      "Copy scenes to another room or zone and adapt them to the lights there",
      "Recall a scene by opening its room or zone from the dashboard, or from a widget’s quick scenes",
    ],
    frame: "aqua",
    media: {
      kind: "capture",
      src: "/product/mote-scene-gallery-dark.png",
      alt: "Hue scene gallery with colorful preset palettes grouped by mood",
      width: 1402,
      height: 1122,
      sizes:
        "auto, (max-width: 37.5rem) calc((100vw - 6rem) * 1.6), (max-width: 40rem) calc(147.2vw - 4.8rem), (max-width: 58rem) 43rem, 38rem",
    },
  },
];

const setupTiles: Tile[] = [
  {
    id: "sync-box",
    tiers: ["Free", "Mote Pro"],
    title: "Hue Play HDMI Sync Box",
    summary: "Drive the same entertainment area from a Sync Box instead of your PC.",
    details: [
      "Pick which HDMI source the box follows",
      "Video, Game, and Music styles with an intensity setting",
      "Fine-tune how strongly the entertainment lights react",
      "One Sync Box is free; pair more and switch between them with Mote Pro",
    ],
    frame: "magenta",
    media: {
      kind: "capture",
      src: "/product/mote-sync-hdmi-box-dark.png",
      alt: "Mote Desktop Sync Box screen with a choice of HDMI sources",
      width: 989,
      height: 1108,
      sizes:
        "auto, (max-width: 40rem) calc(92vw - 3rem), (max-width: 62rem) 39rem, (max-width: 85rem) calc(32vw - 4rem), 24rem",
    },
  },
  {
    id: "hardware",
    tiers: ["Free", "Mote Pro"],
    title: "Hue Bridges",
    summary: "Pair the Hue Bridge Pro or classic bridge you already own.",
    details: [
      "Choose a Hue Bridge Pro or a classic Hue Bridge found on your network",
      "Pair using the bridge link button",
      "Free saves one bridge; Mote Pro switches among several",
    ],
    frame: "aqua",
    media: {
      kind: "capture",
      src: "/product/mote-bridge-dark.png",
      alt: "Hue Bridge Pro and classic Hue Bridge choices, with Back and Continue buttons",
      width: 960,
      height: 1061,
      sizes:
        "auto, (max-width: 37.5rem) calc((100vw - 6rem) * 1.7), (max-width: 40rem) calc(156.4vw - 5.1rem), (max-width: 58rem) 51rem, 35rem",
    },
  },
  {
    id: "preferences",
    tiers: ["Free"],
    title: "App preferences",
    summary: "Live in the tray, start with Windows, keep saved data on your PC.",
    details: [
      "Light, dark, or system appearance",
      "Close to the tray instead of quitting, and reopen from the tray icon",
      "Start with Windows and open straight into the tray",
      "Connection details, preferences, layouts, and widgets stay on your PC",
    ],
    frame: "amber",
    media: {
      kind: "capture",
      src: "/product/mote-settings-theme-dark.png",
      alt: "Mote Desktop General settings, showing appearance and window behavior options",
      width: 960,
      height: 1061,
      sizes:
        "auto, (max-width: 40rem) calc(92vw - 3rem), (max-width: 58rem) 29rem, (max-width: 62rem) calc(46vw - 4rem), (max-width: 85rem) calc(32vw - 4rem), 24rem",
    },
  },
];

/** Every automation since app 0.6.0; mirrors mote-desktop's PlanOverview. */
const automations = [
  {
    name: "On-air light",
    trigger: "Calls",
    detail:
      "Chosen lights turn a color, a white, or a scene while any app uses your microphone or camera, then go back when the call ends.",
    tone: "signal",
  },
  {
    name: "Stepping away",
    trigger: "Lock and sleep",
    detail:
      "When the PC locks or sleeps, lights turn off, dim, or set a scene, and return when you unlock it.",
    tone: "blue",
  },
  {
    name: "Focus sessions",
    trigger: "Focus",
    detail:
      "Pick a rhythm, lights, and a vibe; the lights keep time through focus blocks and breaks.",
    tone: "citron",
  },
  {
    name: "Presence",
    trigger: "Home Wi-Fi",
    detail:
      "When every chosen phone has left the home Wi-Fi for ten minutes, lights turn off; when someone is back, a scene comes on.",
    tone: "aqua",
  },
  {
    name: "Calendar",
    trigger: "Events",
    detail:
      "Add a Google, Outlook, or iCloud calendar by its iCal address. A rule reads each event’s title, time, and busy status, and lights change around the ones that match.",
    tone: "magenta",
  },
] as const;

/** Mode wording from the PC Sync page, which traces it to the feature matrix. */
/**
 * One capability a row. `true` is included, `false` is not, and a string is
 * used only where the tiers differ by amount rather than by presence.
 */
type ComparisonValue = boolean | string;

const comparisonRows: { name: string; free: ComparisonValue; pro: ComparisonValue }[] = [
  { name: "Rooms, zones, lights, and scenes", free: true, pro: true },
  { name: "Devices and entertainment areas", free: true, pro: true },
  { name: "Color and white temperature inspector", free: true, pro: true },
  { name: "PC Sync: Video, Games, and Music", free: true, pro: true },
  { name: "Entertainment area setup and testing", free: true, pro: true },
  { name: "Hue Play HDMI Sync Box", free: "One box", pro: "Multiple" },
  { name: "Hue Bridges", free: "One", pro: "Multiple" },
  // Free is one widget since 2026-09-18; what one widget may hold is the row
  // below it.
  { name: "Desktop widgets", free: "One", pro: "Unlimited" },
  { name: "Multiple controls in one widget", free: false, pro: true },
  { name: "Mascot, pill, or bubble; fold and auto‑collapse options", free: true, pro: true },
  { name: "Mascot styles", free: "Cartoon", pro: "All five" },
  { name: "Widget theme, size, corners, and placement", free: false, pro: true },
  { name: "Taskbar quick controls", free: "One room or zone", pro: "All, custom layout" },
  { name: "Screen warmth and brightness", free: "Manual", pro: "Manual or scheduled" },
  { name: "Screen tab and screen shortcuts", free: false, pro: true },
  { name: "Dashboard layout", free: "Standard", pro: "Custom" },
  { name: "Global keyboard shortcuts", free: false, pro: true },
  // Every automation since app 0.6.0. Mirrors the in-app comparison in
  // mote-desktop's PlanOverview, which matches it from app 0.12.0.
  { name: "Automations: calls, locking, focus, presence, and calendar", free: false, pro: true },
];

/**
 * A tick, a dash, or a short value. The glyph is hidden from assistive
 * technology and the word is given instead.
 */
function ComparisonCell({ value }: { value: ComparisonValue }) {
  if (typeof value === "string") return <>{value}</>;

  return (
    <>
      <span aria-hidden="true">{value ? "✓" : "—"}</span>
      <span className="sr-only">{value ? "Included" : "Not included"}</span>
    </>
  );
}

function TierBadges({ tiers }: { tiers: readonly Tier[] }) {
  return (
    <ul className="feature-tiers">
      {tiers.map((tier) => (
        <li
          className={tier === "Mote Pro" ? "feature-tier feature-tier--pro" : "feature-tier"}
          key={tier}
        >
          {tier}
        </li>
      ))}
    </ul>
  );
}

function TileMediaView({ media }: { media: TileMedia }) {
  if (media.kind === "demo") {
    return (
      <LoopingDemo
        src={media.src}
        poster={media.poster}
        label={media.label}
        width={media.width}
        height={media.height}
      />
    );
  }

  return (
    <ProductCapture
      src={media.src}
      alt={media.alt}
      width={media.width}
      height={media.height}
      sizes={media.sizes}
    />
  );
}

/**
 * Details open within the media area, below the tile heading. A mouse opens
 * them by hovering the tile in the multi-column grid; touch and keyboard use
 * the toggle. Both drive the same state, so the toggle always tells the truth.
 */
function BentoTile({ tile }: { tile: Tile }) {
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const detailsId = useId();
  const headingId = `${tile.id}-title`;

  // Below this width details open in flow, so hover would make the page jump.
  const hoverOpens = (event: PointerEvent<HTMLElement>) =>
    event.pointerType === "mouse" && window.matchMedia("(width > 58rem)").matches;

  return (
    <article
      id={tile.id}
      className="bento-tile"
      data-frame={tile.frame}
      aria-labelledby={headingId}
      onPointerEnter={(event) => {
        if (hoverOpens(event)) setOpen(true);
      }}
      onPointerLeave={(event) => {
        if (hoverOpens(event)) setOpen(false);
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          event.stopPropagation();
          setOpen(false);
          toggleRef.current?.focus();
        }
      }}
    >
      <div className="bento-tile__head">
        <TierBadges tiers={tile.tiers} />
        <h3 id={headingId}>{tile.title}</h3>
        <p>{tile.summary}</p>
        <button
          ref={toggleRef}
          type="button"
          className="bento-tile__toggle"
          aria-expanded={open}
          aria-controls={detailsId}
          aria-label={`${open ? "Hide" : "Show"} details for ${tile.title}`}
          onClick={() => setOpen((value) => !value)}
        >
          <span aria-hidden="true" />
        </button>
        {tile.more && (
          <Link className="bento-tile__more" to={tile.more.to}>
            {tile.more.label} <span aria-hidden="true">→</span>
          </Link>
        )}
      </div>
      <div className="bento-tile__body">
        <div className="bento-tile__details" id={detailsId} inert={!open}>
          <ul>
            {tile.details.map((detail) => (
              <li key={detail}>{detail}</li>
            ))}
          </ul>
        </div>
        <div className="bento-tile__media" data-kind={tile.media.kind}>
          <TileMediaView media={tile.media} />
        </div>
      </div>
    </article>
  );
}

function SectionHead({
  id,
  eyebrow,
  title,
  children,
}: {
  id: string;
  eyebrow?: ReactNode;
  title: string;
  children?: ReactNode;
}) {
  return (
    <header className="features-section__head">
      {eyebrow}
      <h2 id={id}>{title}</h2>
      {children && <p>{children}</p>}
    </header>
  );
}

function DashboardSpotlight() {
  return (
    <section id="dashboard" className="spotlight" aria-labelledby="dashboard-title">
      <div className="spotlight__copy">
        <TierBadges tiers={["Free", "Mote Pro"]} />
        <h2 id="dashboard-title">Your rooms and zones, in one window</h2>
        <p>
          The home dashboard gives each room and zone a card. Switch or dim it there, or open it for
          its scenes, lights, and color.
        </p>
      </div>
      <figure className="spotlight__stage" data-frame="amber">
        <ProductCapture
          src="/product/mote-dashboard-dark.png"
          alt="Mote Desktop dashboard in Custom layout, with All lights, Rooms, and Zones controls"
          width={960}
          height={1061}
          sizes="(max-width: 37.5rem) calc(100vw - 4.5rem), (max-width: 68.5rem) 88vw, (max-width: 100rem) calc(63rem - 4vw), 59rem"
          load="eager"
        />
      </figure>
      <dl className="spotlight__facts">
        <div>
          <dt>All lights</dt>
          <dd>One switch for the whole home. Open the card for individual lights.</dd>
        </div>
        <div>
          <dt>On each room and zone</dt>
          <dd>A power switch and a brightness slider, on a card tinted by its lights.</dd>
        </div>
        <div>
          <dt>Your layout</dt>
          <dd>
            Free lists rooms first or zones first. Mote Pro lets you reorder cards and save a custom
            layout, as shown.
          </dd>
        </div>
      </dl>
    </section>
  );
}

function PcSyncSpotlight() {
  return (
    <section id="pc-sync" className="sync-band" aria-labelledby="pc-sync-title">
      <div className="sync-band__inner">
        <div className="sync-band__copy">
          <TierBadges tiers={["Free"]} />
          <h2 id="pc-sync-title">PC Sync</h2>
          <p className="sync-band__lead">
            Your Hue lights follow the video, game, or music playing on your PC.
          </p>

          <ul className="sync-band__facts">
            <li>Video and Games follow the screen; choose which part each light follows</li>
            <li>Music follows the sound your PC plays, never the microphone</li>
            <li>Set up the entertainment area and place its lights in a 3D view</li>
            <li>Processing happens on your PC; captured pixels and audio are not uploaded</li>
          </ul>

          <Link className="sync-band__more" to="/features/pc-sync/">
            How PC Sync works <span aria-hidden="true">→</span>
          </Link>
        </div>
        <figure className="sync-band__stage">
          <ProductCapture
            src="/product/mote-sync-placement-screen-dark.png"
            alt="Mote Desktop light placement screen with numbered sampling regions on a display outline and a list of lights"
            width={1298}
            height={1121}
            sizes="(max-width: 37.5rem) calc(100vw - 6rem), (max-width: 62rem) 82vw, (max-width: 95rem) 42.5vw, 40.5rem"
          />
        </figure>
      </div>
    </section>
  );
}

function AutomationsSection() {
  return (
    <section id="automations" className="features-section" aria-labelledby="automations-title">
      <SectionHead
        id="automations-title"
        eyebrow={<TierBadges tiers={["Mote Pro"]} />}
        title="Automations"
      >
        Lights that follow what you are doing on the PC, and put themselves back afterwards.
      </SectionHead>
      <ul className="automation-grid">
        {automations.map((automation) => (
          <li key={automation.name} className="automation-tile" data-tone={automation.tone}>
            <span className="automation-tile__trigger">{automation.trigger}</span>
            <h3>{automation.name}</h3>
            <p>{automation.detail}</p>
          </li>
        ))}
        <li className="automation-tile automation-tile--next">
          <span className="automation-tile__trigger">Your idea</span>
          <h3>What should be next?</h3>
          <p>
            Tell me what your lights should react to. Press Feedback in the app and the idea comes
            straight to me.
          </p>
        </li>
      </ul>
    </section>
  );
}

function ComparisonSection() {
  return (
    <section id="compare" className="features-section" aria-labelledby="comparison-title">
      <SectionHead id="comparison-title" title="Free and Mote Pro">
        Both tiers share the same Hue control. Pro expands the workflow rather than holding back
        everyday functionality. Every Pro feature is free to try for 14 days from the moment you
        pair your first bridge, then a one-time Microsoft Store purchase made inside the app, not a
        subscription.
      </SectionHead>
      <div className="tier-panel">
        <table className="tier-table">
          <thead>
            <tr>
              <th scope="col">Feature</th>
              <th scope="col">
                <span className="feature-tier">Free</span>
              </th>
              <th scope="col">
                <span className="feature-tier feature-tier--pro">Mote Pro</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {comparisonRows.map((row) => (
              <tr key={row.name}>
                <th scope="row">{row.name}</th>
                <td>
                  <ComparisonCell value={row.free} />
                </td>
                <td className="tier-table__pro">
                  <ComparisonCell value={row.pro} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="tier-panel__actions">
          <a className="site-cta" href={storeUrl("web-compare")} target="_blank" rel="noreferrer">
            Get Mote Free
          </a>
          <p>
            No login or credit card required to try Mote Pro for 14 days. To keep it, buy it inside
            the app.
          </p>
        </div>
      </div>
    </section>
  );
}

function FeaturesPage() {
  return (
    <main id="main" className="features-page">
      <header className="features-intro">
        <h1>Everything Mote Desktop does</h1>
        <p>
          Mote keeps Philips Hue lights, rooms, zones, and scenes available while you use your PC.
          Everyday control, manual screen adjustments and PC Sync are free. Mote Pro adds screen
          schedules, multiple bridges and Sync Boxes, advanced widgets, custom dashboard layouts,
          global shortcuts, and automations, and all of it is free to try for 14 days.
        </p>
        <nav className="features-jump" aria-label="On this page">
          <a href="#everyday">Everyday control</a>
          <a href="#pc-sync">PC Sync</a>
          <a href="#automations">Automations</a>
          <a href="#setup">Setup</a>
          <a href="#compare" className="features-jump__compare">
            Compare Free and Pro
          </a>
        </nav>
      </header>

      <DashboardSpotlight />

      <section id="everyday" className="features-section" aria-labelledby="everyday-title">
        <SectionHead id="everyday-title" title="Control from anywhere on your desktop">
          From a full room view to a switch beside the clock.
        </SectionHead>
        <div className="bento bento--control">
          {controlTiles.map((tile) => (
            <BentoTile tile={tile} key={tile.id} />
          ))}
        </div>
      </section>

      <PcSyncSpotlight />

      <AutomationsSection />

      <section id="setup" className="features-section" aria-labelledby="setup-title">
        <SectionHead id="setup-title" title="Bridges, Sync Boxes, and app settings" />
        <div className="bento bento--setup">
          {setupTiles.map((tile) => (
            <BentoTile tile={tile} key={tile.id} />
          ))}
        </div>
      </section>

      <ComparisonSection />
    </main>
  );
}

export const Route = createFileRoute("/features")({
  head: () => {
    const head = pageHead({
      title: "Features — Mote Desktop",
      description:
        "Every Mote Desktop feature, from the home dashboard and desktop widgets to PC Sync and automations, with a full Free and Mote Pro comparison.",
      path: "/features",
    });
    return { ...head, links: [...head.links, { rel: "stylesheet", href: featuresStyles }] };
  },
  component: FeaturesPage,
});
