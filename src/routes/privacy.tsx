import { createFileRoute } from "@tanstack/react-router";
import { PageIntro } from "../components/page-intro";
import { ProseContents } from "../components/prose-contents";
import {
  LEGAL_EFFECTIVE_DATE,
  MICROSOFT_PRIVACY_URL,
  PUBLISHER,
  SUPPORT_EMAIL,
} from "../lib/legal";
import { pageHead } from "../lib/seo";

// Ordered as the reader's questions arrive: who is asking, what stays here,
// what leaves, and only then the housekeeping.
const sections = [
  { id: "who", label: "Who this policy is from" },
  { id: "on-your-device", label: "What Mote stores on your PC" },
  { id: "local-network", label: "What travels on your local network" },
  { id: "screen-comfort", label: "Screen comfort and location" },
  { id: "pc-sync", label: "PC Sync, screen capture, and audio" },
  { id: "automations", label: "Automations, the microphone, and the camera" },
  { id: "internet", label: "When Mote reaches the internet" },
  { id: "not-included", label: "What Mote does not do" },
  { id: "website", label: "This website" },
  { id: "mac-interest", label: "Mac interest list" },
  { id: "store", label: "The Microsoft Store" },
  { id: "in-app-feedback", label: "Feedback you send from the app" },
  { id: "support-email", label: "Email you send to support" },
  { id: "children", label: "Children" },
  { id: "your-rights", label: "Your rights" },
  { id: "changes", label: "Changes to this policy" },
] as const;

const supportHref = `mailto:${SUPPORT_EMAIL}`;

function PrivacyPage() {
  return (
    <main id="main" className="page-shell">
      <PageIntro title="Privacy policy">
        <p>
          Mote Desktop controls Hue hardware over your local network. Nearly everything it knows
          about your lighting stays on your PC. This policy covers the few things that leave it,
          what this website measures, and who receives what.
        </p>
        <p className="prose-effective">Effective {LEGAL_EFFECTIVE_DATE}</p>
      </PageIntro>

      <article className="prose-page">
        <ProseContents sections={sections} />

        <section>
          <h2 id="who">Who this policy is from</h2>
          <p>
            Mote Desktop is published by {PUBLISHER}, an individual, who decides what the
            application and this website do with the information described here. It covers the Mote
            Desktop application for Windows and the motedesktop.com website. Questions about it go
            to{" "}
            <a className="footer-link" href={supportHref}>
              {SUPPORT_EMAIL}
            </a>
            .
          </p>
          <p>
            Mote has no accounts. There is nothing to sign in to, so there is no profile held about
            you, and no way to tie a copy of Mote to a person.
          </p>
        </section>

        <section>
          <h2 id="on-your-device">What Mote stores on your PC</h2>
          <p>
            Mote keeps what it needs to reconnect to your Hue hardware and to restore how you left
            the application. All of it stays on your PC:
          </p>
          <ul>
            <li>Hue Bridge and Hue Play HDMI Sync Box connection details</li>
            <li>Application preferences, including appearance and window behavior</li>
            <li>Your dashboard layout and the widgets you have configured</li>
            <li>
              The automations you have set up, including selected presence devices and calendar
              rules
            </li>
            <li>The names of the rooms, zones, lights, and scenes your bridge reports</li>
            <li>When this copy of Mote started its Mote Pro trial, and when it last ran</li>
          </ul>
          <p>
            The credentials Mote is issued when you pair with a bridge or a Sync Box are held in the
            Windows credential store rather than in a settings file. The trial dates are kept both
            in Mote&apos;s settings folder and in the credential store, so that reinstalling Mote
            does not start a second trial. None of this is sent to the publisher: the trial is
            counted on your PC, with no account and no check against a server.
          </p>
          <p>
            Removing a saved bridge or Sync Box in Mote&apos;s settings is what clears it.
            Uninstalling the application may deliberately leave your preferences and credentials
            behind, so that reinstalling or upgrading does not silently erase a setup you spent time
            on. The trial dates are left behind on purpose, for the reason above. They record only
            when a trial began and when Mote last ran, and they can be removed like any other entry
            in Windows Credential Manager. If you want everything else gone, remove the saved bridge
            and your widgets inside Mote first.
          </p>
        </section>

        <section>
          <h2 id="local-network">What travels on your local network</h2>
          <p>
            Control is direct. When you change a light, the command goes from your PC to your Hue
            Bridge or Sync Box across your own network, and the state Mote shows you comes back the
            same way. It is not relayed through the publisher, and it does not need an internet
            connection.
          </p>
          <p>
            Anything else on your network that can already reach your bridge sees that traffic the
            way it would from any other Hue client. Mote does not open your bridge to the internet.
          </p>
        </section>

        <section>
          <h2 id="screen-comfort">Screen comfort and location</h2>
          <p>
            You can adjust your screen or schedule changes at fixed times without sharing your
            location. To follow sunrise and sunset, enter coordinates yourself or choose Use my
            location. Only when you choose that button does Mote ask Windows for your precise
            location. Windows location services are covered by{" "}
            <a className="footer-link" href={MICROSOFT_PRIVACY_URL}>
              Microsoft’s privacy statement
            </a>
            .
          </p>
          <p>
            Mote saves the coordinates you choose with your screen settings on this PC. It
            calculates sunrise and sunset locally and does not send your coordinates to me. To
            remove them, clear the location field in the sunrise and sunset settings and save.
          </p>
        </section>

        <section>
          <h2 id="pc-sync">PC Sync, screen capture, and audio</h2>
          <p>
            PC Sync follows what is on your display or coming out of your speakers. To do that it
            reads captured display frames or the system-audio loopback while sync is running, and
            reduces them to the color and brightness values sent to your entertainment area.
          </p>
          <p>
            That reduction happens on your PC. Captured pixels and audio are not written to disk,
            not kept past the frame they came from, and not uploaded anywhere. What leaves your PC
            is lighting output — the same kind of instruction any other Hue command carries.
          </p>
        </section>

        <section>
          <h2 id="automations">Automations, the microphone, and the camera</h2>
          <p>
            The on-air light, a Mote Pro automation, changes your lights while an app is using your
            microphone or camera. To know when that is, Mote reads the record Windows keeps of which
            apps are using them — the same record behind the microphone and camera indicators in the
            taskbar. It learns an app&apos;s name and whether it is capturing, nothing more. Mote
            never opens your microphone or camera and never receives any audio or video.
          </p>
          <p>
            The away automation reacts to this PC locking, unlocking, sleeping, and waking. Both run
            only on your PC and send nothing anywhere. The one thing either keeps is what you
            choose: apps you tell the on-air light to ignore are saved with your automation
            settings.
          </p>
          <p>
            If you set up presence, Mote looks for devices on your home network and saves the names,
            network addresses, and device identifiers you select. It checks for those devices while
            Mote is running to decide whether someone is home. These checks stay on your local
            network; Mote does not send the device list to the publisher.
          </p>
          <p>
            If you connect a calendar, Mote requests the iCal address you provide from its calendar
            provider over HTTPS. That provider receives the request from your PC and may see your IP
            address. Mote keeps the address in the Windows credential store and the connection name
            and rules in local settings. It reads event details to match your rules but does not
            save event content or send it to the publisher.
          </p>
        </section>

        <section>
          <h2 id="internet">When Mote reaches the internet</h2>
          <p>
            Mote may contact Signify&apos;s Hue discovery service at discovery.meethue.com when it
            cannot find a bridge on your local network. That request comes from your PC, so Signify
            receives your IP address and returns the bridges seen on your connection. Signify&apos;s
            own privacy terms cover what they do with it.
          </p>
          <p>
            Opening a website, privacy, terms, support, or release-note link from inside Mote hands
            the address to your default browser; nothing about the visit comes back to the
            application. Updates are delivered by the Microsoft Store, not by Mote. Mote asks the
            Microsoft Store whether this copy owns Mote Pro and whether an update is waiting; those
            questions go to Microsoft, not to the publisher.
          </p>
        </section>

        <section>
          <h2 id="not-included">What Mote does not do</h2>
          <p>
            The application has no Mote accounts, no advertising, no automatic analytics, no
            automatic crash uploads, and no session replay. Nothing is uploaded unless you fill in
            the feedback form or open a diagnostics report and press Send. Mote does not send the
            publisher your Hue names, bridge or Sync Box addresses, credentials, screenshots,
            captured frames, audio, clipboard contents, or file paths.
          </p>
          <p>
            Nothing about your lighting or your PC is sold, rented, or handed to advertisers or data
            brokers. There is nothing collected to sell.
          </p>
        </section>

        <section>
          <h2 id="website">This website</h2>
          <p>
            motedesktop.com is a static site hosted on Cloudflare Pages. Delivering and protecting
            it means Cloudflare processes the ordinary details of each request — IP address,
            approximate location, browser, and the page asked for — as the site&apos;s hosting
            provider.
          </p>
          <p>
            Visits are measured with Cloudflare Web Analytics, which counts page views so the
            publisher can tell whether the site does its job. It records no custom events, so it
            cannot see which links you follow. It sets no cookies, stores no identifier on your
            device, and builds no profile of you across sites or visits. The site sets no cookies of
            its own either, which is why it never asks you to accept any.
          </p>
        </section>

        <section>
          <h2 id="mac-interest">Mac interest list</h2>
          <p>
            If you opt in, {PUBLISHER} uses your email to gauge interest in a possible macOS version
            of Mote Desktop and to email you about it. Your address is not used for anything else,
            and signing up is optional and does not affect the Windows app. Resend, an email
            delivery service, sends the emails, starting with a signup confirmation, and so
            processes your address for that purpose. When you sign up, the publisher gets a private
            notification with your address through a messaging app.
          </p>
          <p>
            Your email, the time and version of your consent, and your personal unsubscribe key are
            stored with Cloudflare. Short-lived, hashed network counters help limit spam signups.
          </p>
          <p>
            Every email has an unsubscribe link, and unsubscribing deletes your entry. When you
            unsubscribe you can say why by ticking a few boxes; that answer is stored without your
            email. Until then it is kept. If the publisher decides not to build a Mac version, the
            whole list is deleted.
          </p>
        </section>

        <section>
          <h2 id="store">The Microsoft Store</h2>
          <p>
            Mote Desktop is distributed through the Microsoft Store. Your Store account, the
            download, and a Mote Pro purchase are handled by Microsoft under the{" "}
            <a
              className="footer-link"
              href={MICROSOFT_PRIVACY_URL}
              target="_blank"
              rel="noreferrer"
            >
              Microsoft privacy statement
            </a>
            . The publisher never sees your payment details.
          </p>
          <p>
            Microsoft gives the publisher aggregated reports about the listing: install and
            acquisition counts, ratings, reliability data, and the reviews people choose to leave.
            Individual visitors cannot be picked out of the aggregate figures. A review shows
            whatever nickname you have set in the Store, because you chose to publish it there.
          </p>
          <p>
            Links from this site to the Store carry a short campaign tag naming the button you used
            — the header, the hero, the footer, the feature comparison, or the setup guide. It
            identifies the link, not you, and it reaches the publisher only inside those same
            aggregated reports.
          </p>
        </section>

        <section>
          <h2 id="in-app-feedback">Feedback you send from the app</h2>
          <p>
            Mote has a feedback form in its title bar and under Settings. It sends nothing until you
            press Send. When you do, your message is delivered to a Cloudflare Worker on this domain
            and stored in a Cloudflare D1 database in the European Union, together with the
            application version, the platform, the release channel, and the time. You get back a
            short reference such as <code>f_abc123</code> so you can quote the report later.
          </p>
          <p>
            A report can also carry diagnostics: when an error screen offers Send diagnostics, and
            when you leave Include diagnostics ticked in the feedback form. Diagnostics are a short
            technical summary of what Mote tried recently and how each step ended — for example,
            that a search of your network found no bridge after three seconds — along with facts
            about your PC's network setup: whether the network is marked public or private, whether
            Windows Firewall allows or blocks Mote, whether a VPN is active, whether your PC and the
            device Mote was reaching are on the same subnet, and the Windows version. They also say
            which plan Mote is on: Free, the trial, an ended trial, or Mote Pro. They are made of
            fixed codes, counts, and yes-or-no answers; they never contain names, addresses,
            identifiers, or credentials, and the hosted endpoint refuses any that do. Mote keeps
            them only in memory while it runs and sends them only with a report you send. You can
            expand the form to read exactly what will be sent first.
          </p>
          <p>
            Before your message leaves your PC, Mote removes text that looks like an email address,
            a phone number, an IP or bridge address, a Hue resource identifier, a credential, or a
            Windows file path, and replaces each with a placeholder. The form says so, and the
            hosted endpoint repeats the same pass on arrival. It is a safety net rather than a
            guarantee: please still leave personal details out of the message.
          </p>
          <p>
            The email field is optional and empty by default. Leave it blank and no address is sent
            or stored. Fill it in and it is attached to that one report, used only to answer you or
            to tell you what happened to it, and never used for a newsletter, for product
            announcements, for analytics, or to recognise you across reports. It is deleted ninety
            days after the report is resolved, or after twelve months, whichever comes first, and
            the message text is kept without it. Ask for it to be deleted sooner and it will be.
          </p>
          <p>
            No account, device identifier, or installation identifier is sent. Your IP address is
            not stored: it is combined with a daily-rotating secret and hashed to count submissions
            per connection, and those counters expire on their own. Feedback is private and is not
            published anywhere.
          </p>
        </section>

        <section>
          <h2 id="support-email">Email you send to support</h2>
          <p>
            If you email{" "}
            <a className="footer-link" href={supportHref}>
              {SUPPORT_EMAIL}
            </a>
            , the publisher receives your address, your message, and anything you attach, and uses
            them only to answer you, to fix what you reported, and to meet legal obligations. The
            mailbox for motedesktop.com is hosted by Domeneshop, a Norwegian domain and email
            provider.
          </p>
          <p>
            Your email is kept until the thing you reported is resolved and for ninety days after
            that, or for at most twelve months with no further activity — whichever comes first —
            and is then deleted. Ask for it to be deleted sooner and it will be. Please do not send
            Hue application keys, entertainment credentials, Sync Box tokens, bridge addresses,
            captured PC Sync content, or unrelated personal information; support does not need them.
          </p>
        </section>

        <section>
          <h2 id="children">Children</h2>
          <p>
            Mote Desktop controls lighting hardware and is not directed at children. The publisher
            does not knowingly collect personal information from anyone under 13, and there is no
            account, profile, or messaging feature through which a child could supply any.
          </p>
        </section>

        <section>
          <h2 id="your-rights">Your rights</h2>
          <p>
            Because Mote holds nothing about you beyond the email you choose to send, most requests
            resolve quickly. Write to{" "}
            <a className="footer-link" href={supportHref}>
              {SUPPORT_EMAIL}
            </a>{" "}
            to ask for a copy of your support correspondence, to have it corrected, or to have it
            deleted before the retention period is up.
          </p>
          <p>
            Depending on where you live you may also have a statutory right to object to or restrict
            how that correspondence is used, to receive it in a portable form, and to complain to
            your national data protection authority. Anything Mote stored on your own PC is already
            yours: it is in your hands, not the publisher&apos;s.
          </p>
        </section>

        <section>
          <h2 id="changes">Changes to this policy</h2>
          <p>
            This page carries the date its current wording took effect. If what Mote or this site
            does with information changes, the wording and that date change with it, and a material
            change is called out in the application&apos;s release notes rather than left for you to
            notice. The version published here is always the one in force.
          </p>
          <p>
            Questions, corrections, and requests all go to{" "}
            <a className="footer-link" href={supportHref}>
              {SUPPORT_EMAIL}
            </a>
            .
          </p>
        </section>
      </article>
    </main>
  );
}

export const Route = createFileRoute("/privacy")({
  head: () =>
    pageHead({
      title: "Privacy policy — Mote Desktop",
      description:
        "What Mote Desktop keeps on your PC, what leaves it, what this website measures, and who receives what.",
      path: "/privacy",
    }),
  component: PrivacyPage,
});
