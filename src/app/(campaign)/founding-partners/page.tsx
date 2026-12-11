import type React from "react";
/* eslint-disable react/no-unescaped-entities */
import type { Metadata } from "next";
import { foundingPartners, site } from "@/config/site";
import { founders, teamNamed } from "@/content/team";
import { ApplicationForm } from "./ApplicationForm";
import "./founding-partners.css";

export const metadata: Metadata = {
  title: "Founding Partners: four Port Harcourt businesses, free",
  description:
    "314 Creative is choosing four Port Harcourt businesses for a free Founding Starter: brand essentials, a one-page website and a content starter kit.",
  openGraph: {
    title: "Founding Partners, by 314 Creative",
    description: "Four Port Harcourt businesses get a new brand, website and content. Free.",
  },
};

export default function FoundingPartnersPage() {
  const missing = [
    !site.whatsapp && "the WhatsApp number",
    !foundingPartners.closingDate && "the closing date",
    !foundingPartners.decisionDate && "the decision date",
    !process.env.APPLICATIONS_ENDPOINT && "the application connection",
    !teamNamed && "the team's names",
  ].filter(Boolean) as string[];

  return (
    <div className="fp">
      {missing.length > 0 && (
        <div className="draft">Draft for founders&apos; review. Still to add: {missing.join(", ")}.</div>
      )}

      <header className="band hero">
        <div className="wrap">
          <nav className="nav" aria-label="Main">
            <a className="mark" href="#top" id="top">314 <span>Creative, Port Harcourt</span></a>
            <div className="navlinks">
              <a href="#included">What's included</a>
              <a href="#return">What we ask</a>
              <a href="#questions">Questions</a>
              <a className="btn sun" href="#apply">Apply</a>
            </div>
          </nav>
          <div className="top">
            <h1>Four Port Harcourt businesses get a new brand, website and content. Free.</h1>
            <div className="side">
              <div className="places">
                <p className="sr-only">{foundingPartners.places} places, all open for applications.</p>
                <ol className="tags" aria-hidden="true">
                  {Array.from({ length: foundingPartners.places }, (_, i) => (
                    <li key={i} style={{ "--i": i } as React.CSSProperties}>
                      <span className="no">0{i + 1}</span>
                      <span className="st">Open</span>
                    </li>
                  ))}
                </ol>
                <p className="places-h" aria-hidden="true">
                  {foundingPartners.places} places · selection open
                </p>
              </div>
              <div>
              <p className="lede">We're a new studio of three: a brand designer, a developer and a content creator. We're choosing our first four founding partners and doing a Founding Starter package at no cost, in exchange for your time, honest feedback and permission to show the results.</p>
              {foundingPartners.closingDate && (
                <p className="lede" style={{ marginTop: "12px", fontWeight: 700 }}>Applications close {foundingPartners.closingDate}.</p>
              )}
              <div className="ctas">
                <a className="btn sun" href="#apply">Apply for a spot</a>
                <a className="btn ghost" href="#included">See what's included</a>
              </div>
              </div>
            </div>
          </div>
          <div className="scene" role="img" aria-label="Illustration of a small restaurant shopfront with a new signboard, a phone showing its website, and three social media posts beside it.">
            <svg viewBox="150 0 900 440" preserveAspectRatio="xMidYMax meet" id="shop">
              <defs>
                <linearGradient id="glass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#d9f1ee"/><stop offset="1" stopColor="#9fd0cb"/></linearGradient>
                <linearGradient id="scr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffffff"/><stop offset="1" stopColor="#f6eef1"/></linearGradient>
                <pattern id="stripe" width="60" height="10" patternUnits="userSpaceOnUse"><rect width="30" height="10" fill="#ffb627"/><rect x="30" width="30" height="10" fill="#ffffff"/></pattern>
              </defs>
              <rect x="-400" y="404" width="2000" height="60" fill="#a8103f"/>
              <ellipse cx="560" cy="406" rx="360" ry="10" fill="#8e0d36"/>
              {/* building */}
              <rect x="300" y="120" width="520" height="286" fill="#0e5e63"/>
              <rect x="790" y="120" width="30" height="286" fill="#0a4a4e"/>
              <rect x="300" y="120" width="520" height="5" fill="#2b8a8f"/>
              {/* signboard */}
              <g>
                <rect x="330" y="46" width="460" height="92" rx="8" fill="#ffffff"/>
                <rect x="330" y="128" width="460" height="10" rx="4" fill="#eadde3"/>
                <circle cx="388" cy="92" r="28" fill="#ffb627"/>
                <path d="M374 98 q14 14 28 0" stroke="#2a0f1c" strokeWidth="5" fill="none" strokeLinecap="round"/>
                <circle cx="379" cy="84" r="4" fill="#2a0f1c"/><circle cx="397" cy="84" r="4" fill="#2a0f1c"/>
                <text x="430" y="112" className="sign" fontSize="62" fill="#2a0f1c" textLength="330" lengthAdjust="spacingAndGlyphs">Ibi's Kitchen</text>
              </g>
              <g id="oldsign">
                <rect x="330" y="46" width="460" height="92" rx="4" fill="#b9aeb3"/>
                <rect x="342" y="58" width="436" height="68" fill="none" stroke="#8d8287" strokeWidth="2" strokeDasharray="6 5"/>
                <text x="560" y="101" textAnchor="middle" fontFamily="Times New Roman,serif" fontSize="27" fill="#5e5357">IBI KITCHEN &amp; CATERING SERVICES</text>
              </g>
              {/* awning */}
              <path d="M300 160 h520 v34 q-26 22 -52 0 q-26 22 -52 0 q-26 22 -52 0 q-26 22 -52 0 q-26 22 -52 0 q-26 22 -52 0 q-26 22 -52 0 q-26 22 -52 0 q-26 22 -52 0 q-26 22 -52 0 z" fill="url(#stripe)"/>
              <rect x="300" y="160" width="520" height="6" fill="#e09a14"/>
              {/* window */}
              <rect x="330" y="232" width="270" height="150" rx="4" fill="url(#glass)"/>
              <path d="M330 232 h120 l-80 150 h-40 z" fill="#ffffff" opacity=".35"/>
              <rect x="330" y="352" width="270" height="30" fill="#0a4a4e"/>
              <ellipse cx="400" cy="350" rx="34" ry="10" fill="#ffffff"/><circle cx="400" cy="342" r="16" fill="#e0742a"/>
              <ellipse cx="490" cy="350" rx="34" ry="10" fill="#ffffff"/><circle cx="490" cy="342" r="16" fill="#f0c43c"/>
              <rect x="548" y="318" width="24" height="34" rx="4" fill="#c8174f"/>
              {/* door */}
              <rect x="640" y="232" width="120" height="174" rx="3" fill="#2a0f1c"/>
              <rect x="652" y="246" width="96" height="70" rx="2" fill="url(#glass)" opacity=".85"/>
              <circle cx="744" cy="336" r="5" fill="#ffb627"/>
              <rect x="660" y="262" width="60" height="14" rx="7" fill="#c8174f"/><text x="690" y="273" textAnchor="middle" fontSize="10" fontWeight="700" fill="#fff" fontFamily="sans-serif">OPEN</text>
              {/* posts: content */}
              <g className="pop p1"><g transform="translate(168 200) rotate(-8)">
                <rect x="6" y="8" width="118" height="118" rx="10" fill="#8e0d36"/>
                <rect width="118" height="118" rx="10" fill="#ffffff"/>
                <circle cx="59" cy="52" r="30" fill="#e0742a"/><circle cx="59" cy="52" r="18" fill="#ffb627"/>
                <rect x="16" y="94" width="70" height="9" rx="4" fill="#2a0f1c"/>
              </g></g>
              <g className="pop p2"><g transform="translate(206 268) rotate(5)">
                <rect x="6" y="8" width="118" height="118" rx="10" fill="#8e0d36"/>
                <rect width="118" height="118" rx="10" fill="#0e5e63"/>
                <text x="16" y="56" fontFamily="Big Shoulders Display,sans-serif" fontWeight="900" fontSize="30" fill="#ffffff" textLength="86" lengthAdjust="spacingAndGlyphs">New menu</text>
                <rect x="16" y="72" width="54" height="9" rx="4" fill="#ffb627"/>
              </g></g>
              {/* phone: website */}
              <g className="pop p3"><g transform="translate(866 150)">
                <ellipse cx="86" cy="258" rx="92" ry="9" fill="#8e0d36"/>
                <rect width="172" height="252" rx="26" fill="#2a0f1c"/>
                <rect x="10" y="12" width="152" height="228" rx="18" fill="url(#scr)"/>
                <rect x="10" y="12" width="152" height="38" rx="18" fill="#c8174f"/><rect x="10" y="32" width="152" height="18" fill="#c8174f"/>
                <circle cx="32" cy="31" r="9" fill="#ffb627"/>
                <rect x="48" y="27" width="56" height="8" rx="4" fill="#ffffff"/>
                <rect x="22" y="62" width="128" height="70" rx="10" fill="#0e5e63"/>
                <circle cx="86" cy="97" r="22" fill="#e0742a"/><circle cx="86" cy="97" r="12" fill="#ffb627"/>
                <rect x="22" y="144" width="100" height="9" rx="4" fill="#2a0f1c"/>
                <rect x="22" y="160" width="128" height="7" rx="3" fill="#cdb6c0"/>
                <rect x="22" y="173" width="110" height="7" rx="3" fill="#cdb6c0"/>
                <rect className="pulse" x="22" y="194" width="128" height="32" rx="16" fill="#1fa855"/>
                <rect x="44" y="206" width="84" height="8" rx="4" fill="#ffffff"/>
              </g></g>
              {/* labels */}
              <text className="lab" x="808" y="64">Brand</text>
              <path d="M806 72 h-14" stroke="#fff" strokeWidth="2"/>
              <text className="lab" x="1048" y="140" textAnchor="end">Website</text>
              <text className="lab" x="180" y="176">Content</text>
            </svg>
          </div>
          {/* <p className="note scene-note">Illustration. Ibi&apos;s Kitchen is a made-up business, not a client.</p> */}
        </div>
        <div className="cut zig back to-sun" aria-hidden="true"></div><div className="cut zig to-bg" aria-hidden="true"></div>
      </header>

      <main id="main">
      <section className="band" id="included" aria-labelledby="inc-h">
        <div className="wrap">
          <div className="intro">
            <h2 id="inc-h">The Founding Starter</h2>
            <p>Three things that usually come from three different suppliers, made by one team so they look and work as one. Deliberately focused, so all four partners get the same care.</p>
          </div>
          <div className="grid3">
            <article className="offer">
              <h3>Brand essentials</h3>
              <p>A clear, consistent look that you can use everywhere, from your signboard to your WhatsApp profile.</p>
              <ul><li>Your existing logo, refined (a new one only if you have none)</li><li>Colours and typefaces</li><li>A one-page brand sheet your printer can follow</li></ul>
            </article>
            <article className="offer">
              <h3>A one-page website</h3>
              <p>Built for how your customers actually find you: on a phone, often on mobile data.</p>
              <ul><li>About, offer, location and contact on one fast page</li><li>One working feature: WhatsApp ordering, a booking link or a menu</li><li>Set up so you can find it on Google</li></ul>
            </article>
            <article className="offer">
              <h3>A content starter kit</h3>
              <p>Material for your social pages, in your new brand, that you can keep using after we finish.</p>
              <ul><li>A half-day shoot: about 20 edited photos and 3 short videos</li><li>6 post templates you can reuse</li><li>A one-page posting guide</li></ul>
            </article>
          </div>
        </div>
        <div className="cut scallop back to-teal-l" aria-hidden="true"></div><div className="cut scallop to-teal" aria-hidden="true"></div>
      </section>

      <section className="band ask" id="return" aria-labelledby="ask-h">
        <div className="wrap">
          <div className="intro">
            <h2 id="ask-h">What we ask in return</h2>
            <p>No money for our work. This is the full trade, written down so there are no surprises.</p>
          </div>
          <ul className="asklist">
            <li><b>About four hours of your time</b><span>A kick-off visit, one review, a sign-off and a 60-day check-in, across five weeks.</span></li>
            <li><b>Quick replies and access</b><span>Answers to review requests within three working days, and access to your premises for the shoot and to your logo files and social pages.</span></li>
            <li><b>Permission to show the work</b><span>On our website and social pages, with your business named.</span></li>
            <li><b>Your numbers, before and after</b><span>Enquiries, bookings or orders, now and 60 days after launch, so we can both see what changed.</span></li>
            <li><b>Honest feedback</b><span>Including what didn't work for you. It's how we get better.</span></li>
            <li><b>Optional, never required</b><span>Two introductions and a testimonial, only if you're genuinely happy. We'll never write a testimonial for you or publish one you didn't approve.</span></li>
          </ul>
          <p className="own">You own the final logo, website content and posts. If you need a domain name or hosting, you pay the provider directly; it's usually a small yearly fee, and we'll recommend affordable options.</p>
        </div>
        <div className="cut slant back to-sun" aria-hidden="true"></div><div className="cut slant to-bg" aria-hidden="true"></div>
      </section>

      <section className="band" aria-labelledby="how-h">
        <div className="wrap">
          <h2 id="how-h">How it works</h2>
          <ol className="steps">
            <li><b>Apply</b><span>Five minutes with the form below.</span></li>
            <li><b>We visit</b><span>A short meeting at your business so we understand it properly.</span></li>
            <li><b>Selection</b><span>We choose four, with a mix of sectors, and tell every applicant either way.</span></li>
            <li><b>Five weeks of work</b><span>Two partners at a time, so each gets our full attention.</span></li>
            <li><b>Launch</b><span>Your brand, site and content go live together.</span></li>
            <li><b>60-day check-in</b><span>We look at the results with you and publish only what's true.</span></li>
          </ol>
        </div>
        <div className="cut bumps to-panel" aria-hidden="true"></div>
      </section>

      <section className="band team" aria-labelledby="team-h">
        <div className="wrap">
          <div className="intro">
            <h2 id="team-h">Who you'll work with</h2>
            <p>We're new, and we'd rather say so. You'll deal directly with the three people doing the work, not an account manager passing messages.</p>
          </div>
          <div className="people">
            <div className="person">
              <svg viewBox="0 0 72 72" aria-hidden="true"><rect width="72" height="72" rx="18" fill="#c8174f"/><circle cx="36" cy="36" r="18" fill="none" stroke="#fff" strokeWidth="5"/><rect x="33" y="14" width="6" height="44" fill="#ffb627"/></svg>
              <div><b>{founders[0].name ? `${founders[0].name}, ` : ""}{founders[0].campaignRole}</b><span>Builds identities: logos, colour, type and the rules that keep a brand consistent.</span></div>
            </div>
            <div className="person">
              <svg viewBox="0 0 72 72" aria-hidden="true"><rect width="72" height="72" rx="18" fill="#0e5e63"/><rect x="22" y="12" width="28" height="48" rx="6" fill="none" stroke="#fff" strokeWidth="5"/><rect x="29" y="48" width="14" height="5" rx="2" fill="#ffb627"/></svg>
              <div><b>{founders[1].name ? `${founders[1].name}, ` : ""}{founders[1].campaignRole}</b><span>Builds web and mobile apps for startups, brands and businesses.</span></div>
            </div>
            <div className="person">
              <svg viewBox="0 0 72 72" aria-hidden="true"><rect width="72" height="72" rx="18" fill="#ffb627"/><rect x="14" y="22" width="34" height="28" rx="6" fill="#2a0f1c"/><path d="M48 31 l12 -7 v24 l-12 -7z" fill="#2a0f1c"/></svg>
              <div><b>{founders[2].name ? `${founders[2].name}, ` : ""}{founders[2].campaignRole}</b><span>Plans, shoots and edits social content that people actually stop for.</span></div>
            </div>
          </div>
        </div>
        <div className="cut zig to-bg" aria-hidden="true"></div>
      </section>

      <section className="band" aria-labelledby="fit-h">
        <div className="wrap fit">
          <div>
            <h2 id="fit-h">Who should apply</h2>
            <ul className="ticks">
              <li>You run a business with real, paying customers in or near Port Harcourt.</li>
              <li>You make decisions yourself, or can get them made within a few days.</li>
              <li>Your brand and online presence haven't kept up with your business.</li>
              <li>You're willing to share simple before-and-after numbers.</li>
            </ul>
            <div className="sectors" aria-label="Example sectors"><span>Restaurants</span><span>Salons and spas</span><span>Clinics</span><span>Fashion</span><span>Real estate</span><span>Logistics</span><span>Schools</span><span>Events</span></div>
          </div>
          <div id="questions">
            <h2>Questions</h2>
            <details><summary>Why is it free?</summary><p>We're a new studio and need real work to show. Doing four projects properly is worth more to us than forty done quickly. After this first group, our projects are paid.</p></details>
            <details><summary>What's the catch?</summary><p>There isn't a hidden one. The trade is the list above: some of your time, honest feedback and permission to show the work.</p></details>
            <details><summary>Who owns the work?</summary><p>You own the final deliverables. We keep unused concepts and working files, and the right to show the finished work in our portfolio and social pages. Either side can stop with written notice, and you keep whatever is finished.</p></details>
            <details><summary>Do I need a website already?</summary><p>No. Many of our partners will be starting from an Instagram page and a WhatsApp number, and that's fine.</p></details>
            <details><summary>What happens after five weeks?</summary><p>You keep everything. If you'd like ongoing content or updates, we can discuss a paid arrangement, with no obligation.</p></details>
            <details><summary>Can we get more than the Starter?</summary><p>Yes, as a paid project at our founding rate: more pages, a new identity, or more content. The free Starter stays the same for all four partners.</p></details>
            <details><summary>What if I'm not selected?</summary><p>We'll tell you, and we'll keep your application for our next group, when projects are paid at a founding rate.</p></details>
          </div>
        </div>
        <div className="cut wave back to-hib" aria-hidden="true"></div><div className="cut wave to-plum" aria-hidden="true"></div>
      </section>

      <ApplicationForm whatsapp={site.whatsapp} decisionDate={foundingPartners.decisionDate} />
      </main>

      <footer className="band" style={{paddingBlock:"28px"}}>
        <div className="wrap"><span>314 Creative, Port Harcourt, Rivers State</span><span>Founding partner programme, first group of four</span></div>
      </footer>
    </div>
  );
}
