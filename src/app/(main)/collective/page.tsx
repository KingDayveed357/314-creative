import type { Metadata } from "next";
import { site } from "@/config/site";
import { replyTime, roles, terms, unconfirmed } from "@/content/collective";
import { CollectiveForm } from "./CollectiveForm";

export const metadata: Metadata = {
  title: "Creative collective",
  description:
    "314 Creative works with a small number of creatives on real, paid projects. Roles, terms and how to apply, stated plainly.",
};

export default function CollectivePage() {
  const pending = unconfirmed();

  return (
    <>
      {pending.length > 0 && (
        <div className="bg-sun px-5 py-3 text-[15px]">
          <div className="mx-auto max-w-site">
            <b>Draft for founders&apos; review.</b> Not yet confirmed: {pending.join(", ")}.
          </div>
        </div>
      )}

      <section className="bg-ink pt-16 pb-18 text-white md:pt-22 md:pb-24">
        <div className="wrap grid items-end gap-6 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-7">
            <p className="mb-4 text-[15px] text-white/80">The 314 Creative collective</p>
            <h1 className="type-display text-[40px] md:text-[clamp(44px,5.6vw,80px)]">
              Make work that holds up. Get paid for it.
            </h1>
          </div>
          <p className="text-white/85 md:col-span-5">
            We&apos;re looking for a small number of creatives to work with on real projects. This is
            project work, not a job, and we&apos;ll be straight with you about what that means.
          </p>
        </div>
      </section>

      <section className="wrap grid gap-8 pt-16 pb-14 md:grid-cols-12 md:pt-22 md:pb-18" aria-labelledby="roles-h">
        <h2 id="roles-h" data-reveal="mask" className="type-display text-[32px] md:col-span-4 md:text-[40px]">
          Roles we&apos;re looking for
        </h2>
        <ul data-stagger="" className="grid gap-x-8 text-[17px] sm:grid-cols-2 md:col-span-8">
          {roles.list.map((r) => (
            <li key={r.name} className="border-t-2 border-ink py-4">
              <b>{r.name}</b>
              <p className="mt-1 text-[15px] text-muted">{r.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-concrete py-16 md:py-22" aria-labelledby="terms-h">
        <div className="wrap grid gap-8 md:grid-cols-12">
          <h2 id="terms-h" data-reveal="mask" className="type-display text-[32px] md:col-span-4 md:text-[40px]">
            The terms, plainly
          </h2>
          <dl className="grid gap-x-8 gap-y-7 text-[16px] sm:grid-cols-2 md:col-span-8">
            {terms.map((t) => (
              <div key={t.title}>
                <dt className="text-[19px] font-bold">{t.title}</dt>
                <dd className="mt-1.5 text-muted">
                  {t.text || "[Who owns the work and what you can show in your portfolio. To be written with a lawyer.]"}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="wrap grid gap-10 pt-16 pb-18 md:grid-cols-12 md:gap-8 md:pt-22 md:pb-24" aria-labelledby="apply-h">
        <div className="md:col-span-5">
          <h2 id="apply-h" data-reveal="mask" className="type-display text-[32px] md:text-[40px]">
            Apply
          </h2>
          <p className="mt-4.5 text-muted">
            Takes about three minutes. We reply to everyone{replyTime ? ` within ${replyTime}` : ""}, whatever
            the answer.
          </p>
        </div>
        <CollectiveForm whatsapp={site.whatsapp} replyTime={replyTime} />
      </section>
    </>
  );
}
