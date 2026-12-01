/**
 * Notification on a new feedback report or Mac waitlist signup.
 *
 * The channel is a single secret holding a URL, because every option worth
 * having — Discord, Slack, Telegram, ntfy, a personal endpoint — is reachable
 * that way, and none of them need an account this Worker has to hold
 * credentials for. Cloudflare's own `send_email` binding was
 * rejected: it wants Email Routing enabled on the zone, which would replace
 * motedesktop.com's MX records and take support@motedesktop.com down too.
 *
 * Notification is best-effort by design. A failed webhook must never fail a
 * submission — the row is already durable in D1 by the time this runs.
 */

export type NotifyFormat = "telegram" | "discord" | "slack" | "ntfy" | "json";

export interface NotifyEnv {
  NOTIFY_WEBHOOK_URL?: string;
  /** Where a channel that needs one delivers, e.g. a Telegram chat id. */
  NOTIFY_TARGET?: string;
  NOTIFY_FORMAT?: string;
}

export interface Notice {
  title: string;
  text: string;
  /** ntfy emoji tags. */
  tags: string;
}

export interface NotifyInput {
  reportId: string;
  category: string;
  message: string;
  contactEmail: string | null;
  appVersion: string | null;
  source: string;
  diagnosticsCode?: string | null;
  hasDiagnostics?: boolean;
}

const PREVIEW_LIMIT = 1500;

export function feedbackNotice(input: NotifyInput): Notice {
  const preview =
    input.message.length > PREVIEW_LIMIT
      ? `${input.message.slice(0, PREVIEW_LIMIT)}…`
      : input.message;

  const text = [
    `New ${input.category} feedback — ${input.reportId}`,
    `from ${input.source}${input.appVersion ? ` v${input.appVersion}` : ""}`,
    input.contactEmail ? `reply to: ${input.contactEmail}` : "no reply requested",
    input.hasDiagnostics
      ? `diagnostics attached${input.diagnosticsCode ? `: ${input.diagnosticsCode}` : ""}`
      : "no diagnostics",
    "",
    preview,
  ].join("\n");
  return {
    title: `Mote feedback — ${input.category}`,
    text,
    tags: input.category === "bug" ? "beetle" : "bulb",
  };
}

function payloadFor(format: NotifyFormat, { title, text }: Notice, target?: string) {
  switch (format) {
    case "telegram":
      // Telegram caps a message at 4096 characters and wants the chat id in the
      // body rather than the URL, so the bot token can stay the whole of the
      // secret URL and the destination travels separately.
      return {
        body: JSON.stringify({ chat_id: target, text: text.slice(0, 4000) }),
        json: true,
      };
    case "discord":
      // Discord rejects a message body over 2000 characters outright.
      return { body: JSON.stringify({ content: text.slice(0, 1990) }), json: true };
    case "slack":
      return { body: JSON.stringify({ text }), json: true };
    case "ntfy":
      // ntfy takes the message as the raw body and the rest as headers.
      return { body: text, json: false };
    case "json":
      return { body: JSON.stringify({ title, text }), json: true };
  }
}

export async function notify(env: NotifyEnv, notice: Notice): Promise<void> {
  const url = env.NOTIFY_WEBHOOK_URL;
  const format = (env.NOTIFY_FORMAT as NotifyFormat) ?? "json";
  const target = env.NOTIFY_TARGET;
  if (!url) return;
  // Telegram has nowhere to deliver without a chat id, so a half-configured
  // channel stays silent rather than failing on every submission.
  if (format === "telegram" && !target) return;

  const { body, json } = payloadFor(format, notice, target);
  const headers: Record<string, string> = {
    "content-type": json ? "application/json" : "text/plain; charset=utf-8",
  };

  if (format === "ntfy") {
    headers["title"] = notice.title;
    headers["tags"] = notice.tags;
  }

  // Best-effort, but never silent. A failed notification must not fail the
  // submission — the report is already stored — yet a channel that has quietly
  // stopped delivering is invisible until someone notices it went quiet. The failure goes to the Worker log so `wrangler tail` can show
  // it. The URL is never logged: it carries the bot token.
  try {
    const response = await fetch(url, { method: "POST", headers, body });

    if (!response.ok) {
      const detail = await response.text().catch(() => "");
      console.error(`notify(${format}) rejected: HTTP ${response.status} ${detail.slice(0, 300)}`);
    }
  } catch (error) {
    console.error(
      `notify(${format}) failed: ${error instanceof Error ? error.message : String(error)}`,
    );
  }
}
