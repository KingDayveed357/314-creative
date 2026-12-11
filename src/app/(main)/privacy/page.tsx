import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { site, whatsappLink } from "@/config/site";
import { privacyFacts, retention, unconfirmedPrivacy } from "@/content/privacy";

export const metadata: Metadata = {
  title: "Privacy",
  description:
    "What 314 Creative collects through its forms, why, where it's kept, for how long, and what you can ask us to do with it.",
};

/** A fact the founders still have to supply: shown, never invented. */
function Fill({ value, label }: { value: string; label: string }) {
  if (value) return <>{value}</>;
  return <span className="bg-sun/60 px-1 font-bold">[{label}]</span>;
}

const sections = [
  { id: "who", title: "Who we are" },
  { id: "collect", title: "What we collect" },
  { id: "why", title: "Why, and on what basis" },
  { id: "where", title: "Where it's kept and who sees it" },
  { id: "keep", title: "How long we keep it" },
  { id: "rights", title: "What you can ask us" },
  { id: "cookies", title: "Cookies and tracking" },
  { id: "changes", title: "Changes to this notice" },
] as const;

function Section({ id, children }: { id: (typeof sections)[number]["id"]; children: ReactNode }) {
  const n = sections.findIndex((s) => s.id === id);
  return (
    <section id={id} aria-labelledby={`${id}-h`} className="scroll-mt-28 border-t border-ink pt-8 pb-12">
      <h2 id={`${id}-h`} className="text-[24px] font-bold md:text-[28px]">
        <span className="mr-3 text-cobalt">{String(n + 1).padStart(2, "0")}</span>
        {sections[n].title}
      </h2>
      <div className="mt-5 space-y-4 [&_li]:ml-5 [&_li]:list-disc [&_li]:pl-1 [&_ul]:space-y-2">{children}</div>
    </section>
  );
}

const forms = [
  {
    name: "Founding Partner application",
    where: "/founding-partners",
    fields:
      "business name and sector, your name, WhatsApp number, where the business is online, an email address if you give one, and the challenge you describe",
  },
  {
    name: "Project enquiry",
    where: "/contact",
    fields:
      "your name and business, an email address or WhatsApp number, your situation, what you need, your timing and budget range, and anything else you tell us",
  },
  {
    name: "Collective application",
    where: "/collective",
    fields:
      "your name, discipline, a link to your portfolio, an email address or WhatsApp number, and, if you give them, your available hours and city",
  },
];

export default function PrivacyPage() {
  const pending = unconfirmedPrivacy();
  const wa = whatsappLink();
  const host = privacyFacts.hostingProvider;

  return (
    <>
      {pending.length > 0 && (
        <div className="bg-sun px-5 py-3 text-[15px]">
          <div className="mx-auto max-w-site">
            <b>Draft for founders&apos; and legal review.</b> Not yet confirmed: {pending.join(", ")}.
          </div>
        </div>
      )}

      <section className="wrap grid gap-8 pt-16 pb-12 md:grid-cols-12 md:pt-22 md:pb-16">
        <div className="md:col-span-7">
          <h1 className="type-display text-[48px] md:text-[clamp(56px,7vw,104px)]">Privacy</h1>
          <p className="mt-6 max-w-[32em] text-[19px]">
            What we collect through this website, why, where it&apos;s kept, for how long, and what you
            can ask us to do with it. In plain words.
          </p>
          <p className="mt-4 text-[15px] text-muted">
            Last updated: <Fill value={privacyFacts.lastUpdated} label="DATE" />
          </p>
        </div>
        <aside className="self-end bg-concrete p-6 md:col-span-5 md:p-8" aria-labelledby="short-h">
          <h2 id="short-h" className="font-bold">The short version</h2>
          <ul className="mt-3 space-y-2 [&_li]:ml-5 [&_li]:list-disc [&_li]:pl-1">
            <li>We only collect what you type into our forms.</li>
            <li>We use it to reply to you and to assess what you sent. Nothing else.</li>
            <li>We never sell it, never use it for advertising, and never add you to a mailing list.</li>
            <li>No advertising cookies or tracking.</li>
            <li>Ask us any time to see, correct or delete what we hold.</li>
          </ul>
        </aside>
      </section>

      <div className="wrap grid gap-8 pb-20 md:grid-cols-12">
        <nav aria-label="On this page" className="hidden md:col-span-3 md:block">
          <ol className="sticky top-28 space-y-2 text-[15px]">
            {sections.map((s, i) => (
              <li key={s.id}>
                <a href={`#${s.id}`} className="hover:text-cobalt hover:underline">
                  <span className="mr-2 text-muted">{String(i + 1).padStart(2, "0")}</span>
                  {s.title}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <article className="max-w-[44em] md:col-span-8 md:col-start-5">
          <Section id="who">
            <p>
              This website belongs to 314 Creative (
              <Fill value={privacyFacts.legalName} label="REGISTERED BUSINESS NAME" />
              ), a brand, website and content studio in Port Harcourt, Nigeria. We decide how the
              information you send us is used, which makes us its &ldquo;data controller&rdquo; under
              Nigeria&apos;s Data Protection Act 2023.
            </p>
            <p>
              Address: <Fill value={privacyFacts.address} label="ADDRESS" />. For anything about your
              data, email <Fill value={site.email} label="EMAIL" />
              {wa && (
                <>
                  {" "}
                  or{" "}
                  <a href={wa} className="font-bold underline">
                    message us on WhatsApp
                  </a>
                </>
              )}
              . You can also reply to any confirmation email we&apos;ve sent you.
            </p>
          </Section>

          <Section id="collect">
            <p>We collect only what you type into one of our three forms:</p>
            <ul>
              {forms.map((f) => (
                <li key={f.name}>
                  <b>
                    <Link href={f.where} className="underline">
                      {f.name}
                    </Link>
                    :
                  </b>{" "}
                  {f.fields}.
                </li>
              ))}
            </ul>
            <p>
              With each one we record when it arrived and give it a reference number. As we review it,
              we add our own notes and a status, such as &ldquo;Contacted&rdquo; or &ldquo;Not
              selected&rdquo;.
            </p>
            <p>
              If a form can&apos;t reach us and you send your details on WhatsApp instead, that message
              is handled by WhatsApp under its own terms, and we keep it as part of the same record.
            </p>
            <p>
              We don&apos;t ask for sensitive information such as health, religion or finances, and the
              forms are meant for adults. Please don&apos;t send anyone else&apos;s details without
              their permission.
            </p>
          </Section>

          <Section id="why">
            <p>We use what you send for one purpose: to deal with what you sent it for. That means:</p>
            <ul>
              <li>assessing your application or enquiry;</li>
              <li>replying to you, and keeping in touch about that one thing;</li>
              <li>if we agree to work together, preparing and running that project.</li>
            </ul>
            <p>
              The law requires a lawful basis for each use. We rely on your <b>consent</b>, which you
              give with the tick box on each form, and on the <b>steps you ask us to take before a
              contract</b>, such as preparing a recommendation. For keeping the forms free of spam and
              the site secure, we rely on our <b>legitimate interest</b> in running a safe website.
            </p>
            <p>
              We don&apos;t make automated decisions about you: a founder reads every application and
              enquiry. We won&apos;t use your details for marketing unless you separately ask us to.
            </p>
          </Section>

          <Section id="where">
            <p>
              Your submission travels from this website to a private Google spreadsheet in the
              studio&apos;s Google account, and a notification email goes to the founders. If you gave
              an email address, Google&apos;s mail service also sends you a confirmation.
            </p>
            <p>
              Only the three founders can open these records. The studio account is protected with
              two-step verification. If we bring a collaborator onto your project, we share only what
              that work needs, and only after you&apos;ve agreed to work with us.
            </p>
            <p>
              We use three services to do this, and they handle your data on our behalf:
            </p>
            <ul>
              <li>
                <b>Google</b>, which stores the spreadsheet and sends the emails.
              </li>
              <li>
                <b>
                  <Fill value={host} label="HOSTING PROVIDER" />
                </b>
                , which runs this website. Like any web host, it keeps short-lived technical logs, such
                as IP addresses and browser types, to keep the site working and secure.
              </li>
              <li>
                <b>Cloudflare Turnstile</b>, which checks that a form is being sent by a person, not an
                automated program. It runs only on pages with a form and looks at technical signals such
                as your IP address and browser, not what you type.
              </li>
            </ul>
            <p>
              These providers may store data on servers outside Nigeria. By sending a form, you agree
              to that transfer, which is needed to reply to you. We choose providers with recognised
              security and data protection standards. We never sell or rent your data, and we share it
              with no one else unless the law requires us to.
            </p>
          </Section>

          <Section id="keep">
            <p>We keep records only as long as we need them:</p>
            <dl className="divide-y divide-ink/20 border-y border-ink/20">
              {retention.map((r) => (
                <div key={r.what} className="grid gap-1 py-4 md:grid-cols-[13em_1fr] md:gap-6">
                  <dt className="font-bold">{r.what}</dt>
                  <dd>{r.keep}</dd>
                </div>
              ))}
            </dl>
            <p>When we delete a record, we delete it from the spreadsheet and from our inboxes.</p>
          </Section>

          <Section id="rights">
            <p>Under Nigeria&apos;s Data Protection Act 2023, you can ask us to:</p>
            <ul>
              <li>show you what we hold about you, and give you a copy;</li>
              <li>correct anything that&apos;s wrong or out of date;</li>
              <li>delete your details;</li>
              <li>stop or limit how we use them;</li>
              <li>send your details to you or someone else in a usable format.</li>
            </ul>
            <p>
              You can also withdraw your consent at any time. It doesn&apos;t affect what we did before
              you withdrew it, but we&apos;ll stop and delete your record unless we must keep it, for
              example for a contract we&apos;ve signed with you.
            </p>
            <p>
              To do any of this, contact us as shown under &ldquo;Who we are&rdquo; and include your
              reference number if you have it. We&apos;ll act within {privacyFacts.requestDays} days,
              and we may ask you to confirm who you are first.
            </p>
            <p>
              If you&apos;re unhappy with how we&apos;ve handled your data, please tell us first so we
              can put it right. You also have the right to complain to the{" "}
              <a href="https://ndpc.gov.ng" className="font-bold underline" rel="noopener">
                Nigeria Data Protection Commission
              </a>
              .
            </p>
          </Section>

          <Section id="cookies">
            <p>
              This website doesn&apos;t use advertising cookies, tracking pixels or social media
              trackers, and our fonts are served from our own site.
            </p>
            <p>
              The one exception is the security check on our three form pages. To tell people from
              automated programs, Cloudflare Turnstile receives technical signals from your browser,
              such as your IP address and browser type, and may set a cookie needed for that check.
              Cloudflare describes these as strictly necessary, and explains its handling in its{" "}
              <a href="https://www.cloudflare.com/turnstile-privacy-policy/" className="font-bold underline" rel="noopener">
                Turnstile privacy addendum
              </a>
              .
            </p>
            <p>
              If we add visitor statistics later, we&apos;ll use a service that counts visits without
              cookies or personal profiles, and we&apos;ll update this notice first.
            </p>
          </Section>

          <Section id="changes">
            <p>
              If we change how we handle your data, we&apos;ll update this page and the date at the top.
              If a change affects information you&apos;ve already sent us, we&apos;ll tell you before
              it applies.
            </p>
          </Section>
        </article>
      </div>
    </>
  );
}
