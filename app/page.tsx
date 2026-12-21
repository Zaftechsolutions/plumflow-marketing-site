import ContractCalculator from '@/components/ContractCalculator';
import BuyerGuide from '@/components/BuyerGuide';
import { UserX, MailX, Clock, Search, PenLine, Send, BadgeCheck, CalendarCheck, FileText, ArrowRight, Check, X } from 'lucide-react';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import Fx from '@/components/Fx';
import BookDemoButton from '@/components/BookDemoButton';

export const metadata = { alternates: { canonical: 'https://www.plumflow.io/' } };

export default function Home() {
  return (
    <>
      <Fx />
      <Nav />

      {/* ── HERO ── */}
      <header className="hero">
        {/* Decorative only. muted + playsInline are what let mobile browsers
            autoplay at all; without them iOS silently refuses. The poster
            covers the gap before the first frame, and reduced-motion users
            never load the video, they keep the still. */}
        <video
          className="hero-video"
          poster="/hero-poster.webp"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden
          tabIndex={-1}
        >
          <source src="/hero.mp4" type="video/mp4" />
        </video>
        <div className="spec-strip" aria-hidden>
          <div className="spec-strip-in">
            <span>Business development <b>/</b> commercial plumbing</span>
            <span>Service agreements and repeat work</span>
            <span>For contractors across the United States</span>
          </div>
        </div>
        <div className="wrap">
          <div className="hero-grid">
            <div>
              <h1 className="h1 rv">
                Turn More Commercial Buildings Into{' '}
                <span className="hero-accent">Long-Term Revenue.</span>
              </h1>
              <p className="hero-sub rv" data-d="1">
                PlumFlow helps commercial plumbing companies win new accounts and grow recurring service revenue.
                We start conversations with property and facility managers about maintenance agreements,
                repairs and multi-site work your crews can take on.
              </p>
              <div className="hero-ctas rv" data-d="2">
                <BookDemoButton className="btn btn-copper">
                  Book a 30-minute call <ArrowRight size={16} />
                </BookDemoButton>
              </div>
              <p className="hero-note rv" data-d="2" style={{ color: 'var(--d-tx-3)' }}>
                From $1,500 a month · No setup fee · Three-month minimum
              </p>
            </div>

            {/* A handover ticket: what the client actually receives */}
            <div className="ticket-stack rv" data-d="2" aria-hidden>
              <div className="ticket-behind" />
              <div className="ticket">
                <div className="tk-hd">
                  <b>PlumFlow · Account opportunity</b>
                  <span>Example</span>
                </div>
                <div className="tk-body">
                  <div className="tk-row"><small>Contact</small><span>Dana Whitfield</span></div>
                  <div className="tk-row"><small>Title</small><span>Facilities Manager</span></div>
                  <div className="tk-row"><small>Company</small><span>Harborview Hotels · 3 sites</span></div>
                  <div className="tk-row"><small>Asked for</small><span>Quarterly drain service quote</span></div>
                  <div className="tk-row"><small>Scope</small><span>3 hotels · 4 visits each year</span></div>
                  <div className="tk-row"><small>Next step</small><span>Call Tue 10am</span></div>
                  <div className="tk-stamp">Pricing requested</div>
                </div>
              </div>
            </div>
          </div>

          {/* Signature animation: a buyer moving through the system */}
          <div className="pipeline rv" data-d="3">
            <div className="pipe-stages">
              <div className="pipe-line"><i /></div>
              {[
                ['Territory', 'Where your crews work'],
                ['Accounts', 'Properties that fit'],
                ['Service', 'Work you want to grow'],
                ['Interest', 'A buyer responds'],
                ['Next step', 'Your team takes over'],
              ].map(([name, sub], i) => (
                <div key={name} className={`pipe-stage${i === 4 ? ' hot' : ''}`}>
                  <div className="pipe-dot" />
                  <div className="pipe-name">{name}</div>
                  <div className="pipe-sub">{sub}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </header>

      {/* ── PROOF BAR ── */}
      <section className="sec-tight">
        <div className="wrap">
          <p className="eyebrow rv">Building your commercial pipeline</p>
          <div className="grid-3" style={{ marginTop: 32 }}>
            {[
              ['Weekly reports', 'See who we contacted, who replied and which buyers took the next step.'],
              ['58% from follow-ups', 'Most opportunities come after the first email. PlumFlow follows up every time.'],
              ['11 days', 'The median time from the first email to an opportunity.'],
            ].map(([title, body], i) => (
              <div key={title} className="card rv" data-d={String(i + 1)}>
                <h3 className="h3" style={{ marginBottom: 8 }}>{title}</h3>
                <p style={{ fontSize: 15, color: 'var(--tx-2)', lineHeight: 1.65 }}>{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PROBLEM ── */}
      <section className="sec dark dark-grid">
        <div className="wrap">
          <span className="eyebrow rv">Growing beyond referrals</span>
          <h2 className="h2 rv" data-d="1" style={{ maxWidth: 640, margin: '18px 0 14px' }}>
            A busy week doesn’t tell you what’s booked next quarter.
          </h2>
          <p className="lead rv" data-d="2" style={{ maxWidth: 560, marginBottom: 52 }}>
            When your crews are handling urgent calls, who’s talking to the property manager
            about the next maintenance agreement?
          </p>
          <div className="grid-3">
            {([
              [UserX, 'The same customers keep calling', 'Referrals bring good work, but they rarely let you choose the next account, neighborhood or type of property.'],
              [MailX, 'A repair stays a one-off job', 'A restaurant may need a drain cleared today and preventive service every quarter. Those are two different conversations.'],
              [Clock, 'Renewal dates slip by', 'A facility manager may be happy with their plumber today. Knowing when they review service agreements gives you a reason to reconnect.'],
            ] as const).map(([Icon, title, body], i) => (
              <div key={title} className="card rv" data-d={String(i + 1)}>
                <div className="icon-tile"><Icon size={20} /></div>
                <h3 className="h3" style={{ marginBottom: 10 }}>{title}</h3>
                <p style={{ fontSize: 15, color: 'var(--d-tx-2)', lineHeight: 1.7 }}>{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHAT PLUMFLOW DOES ── */}
      <section className="sec" id="how">
        <div className="wrap">
          <span className="eyebrow rv">What PlumFlow does</span>
          <h2 className="h2 rv" data-d="1" style={{ maxWidth: 720, margin: '18px 0 14px' }}>
            We develop new accounts.{' '}
            <span style={{ color: 'var(--accent)' }}>You quote and close the work.</span>
          </h2>
          <p className="lead rv" data-d="2" style={{ maxWidth: 600, marginBottom: 48 }}>
            Tell us which services are profitable for you and where your trucks already run.
            We build a list of nearby accounts around that work and manage the outreach for you.
            
          </p>
          <div className="grid-2" style={{ gap: 14 }}>
            {([
              [Search, 'Choose the right properties.', 'We look for buildings in your service area that match the work you want, from restaurants with recurring drain needs to apartment portfolios.'],
              [PenLine, 'Reach the person who awards the work.', 'We identify the manager responsible for plumbing service, verify their email and write to them under your company name.'],
              [Send, 'Keep conversations moving.', 'We follow up by email up to three times over roughly three weeks. Automated follow-ups stop when a buyer responds.'],
              [BadgeCheck, 'Find a way into the account.', 'Some properties need a backup plumber before they consider a service agreement. Where approval is required, we ask how your team can qualify.'],
              [CalendarCheck, 'Know what the buyer wants.', 'When a manager shows interest, requests pricing or agrees to a call, we share the contact, the request and the next step. Your team handles the estimate.'],
              [FileText, 'Review opportunities each week.', 'See who we contacted, who responded and which conversations became qualified opportunities. Compare them with your estimates and won jobs.'],
            ] as const).map(([Icon, title, body], i) => (
              <div key={title} className="card rv" data-d={String((i % 2) + 1)} style={{ display: 'flex', gap: 18, padding: 24 }}>
                <div className="icon-tile" style={{ marginBottom: 0, flexShrink: 0 }}><Icon size={19} /></div>
                <div>
                  <h3 className="h3" style={{ marginBottom: 6 }}>{title}</h3>
                  <p style={{ fontSize: 14.5, color: 'var(--tx-2)', lineHeight: 1.65 }}>{body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec-tight" id="example">
        <div className="wrap pf-info">
          <span className="eyebrow">Illustrative walkthrough · Fictional hotel group</span>
          <h2 className="h2">One hotel group. Twelve potential service visits a year.</h2>
          <details open>
            <summary>1. Find the person responsible for plumbing</summary>
            <p>Three hotels in your service area share a facilities manager. We verify the contact and tailor the message to the sites your crew can cover.</p>
          </details>
          <details>
            <summary>2. Ask about quarterly drain service</summary>
            <p>Hi Dana, do you schedule drain cleaning across all three hotel kitchens together? Our crews cover each location. Would a quarterly service quote for all three be useful?</p>
          </details>
          <details>
            <summary>3. Turn interest into a pricing conversation</summary>
            <p>Dana requests pricing and suggests a Tuesday call. We pass the request to your team. You confirm access, drain counts and service hours before quoting.</p>
          </details>
          <details>
            <summary>4. Estimate the recurring work</summary>
            <p>Three hotels at four visits each would mean 12 scheduled visits per year if you win the agreement. Multiply 12 by your price per visit to estimate annual revenue, then subtract your direct costs to estimate gross profit.</p>
          </details>
        </div>
      </section>
      <ContractCalculator />

      {/* ── PRICING + GUARANTEE ── */}
      <section className="sec" id="pricing">
        <div className="wrap">
          <div className="grid-2" style={{ gap: 28, alignItems: 'start' }}>
            <div className="plan rv" data-d="1">
              <span className="eyebrow">Pricing</span>
              <h3 style={{ margin: '18px 0 10px' }}>One monthly fee. No setup fee. No charge per lead.</h3>
              <div className="stat-big" style={{ color: 'var(--ink)', margin: '22px 0 6px' }}>
                <span style={{ fontSize: '0.4em', fontFamily: 'var(--font-b)', fontWeight: 500, color: 'var(--tx-3)', letterSpacing: 0 }}>From </span>
                $1,500
                <span style={{ fontSize: '0.4em', fontFamily: 'var(--font-b)', fontWeight: 500, color: 'var(--tx-3)', letterSpacing: 0 }}> a month</span>
              </div>
              <p style={{ fontSize: 15, color: 'var(--tx-2)', lineHeight: 1.7, marginTop: 16 }}>
                Your price depends on the size of your territory and how many
                companies PlumFlow contacts for you each month. You&apos;ll get
                exact pricing on the call.
              </p>
              <p style={{ marginTop: 18 }}>
                Three months minimum ($4,500 at the starting rate), then month to month.
              </p>
            </div>

            <div className="plan hl rv" data-d="2" id="guarantee">
              <span className="plan-tag">Guarantee</span>
              <h3 style={{ margin: '6px 0 10px' }}>Your opportunities in 90 days, or PlumFlow works free.</h3>
              <p style={{ fontSize: 15, color: 'var(--tx-2)', lineHeight: 1.7 }}>
                Each plan comes with a number of qualified opportunities in the
                first 90 days:
              </p>
              <ul>
                <li><Check size={16} /> <span><b>Starter:</b> 3 qualified opportunities</span></li>
                <li><Check size={16} /> <span><b>Growth:</b> 6 qualified opportunities</span></li>
                <li><Check size={16} /> <span><b>Premium:</b> 10 qualified opportunities</span></li>
              </ul>
              <p style={{ fontSize: 15, color: 'var(--tx-2)', lineHeight: 1.7 }}>
                If you don&apos;t get them, PlumFlow keeps working for free until
                you do.
              </p>
              <p style={{ fontSize: 15, color: 'var(--tx-2)', lineHeight: 1.7, marginTop: 14 }}>
                A qualified opportunity is a buyer who replies interested, asks
                for pricing or agrees to a call. They come from email and
                LinkedIn combined. Meetings, vendor approvals and contracts are not guaranteed.
              </p>
              <p style={{ fontSize: 13.5, color: 'var(--tx-3)', lineHeight: 1.65, marginTop: 14 }}>
                PlumFlow only takes on companies it can help. If your territory
                is too small to find enough buyers, you&apos;ll hear that on the
                first call, before you sign anything.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── WHO THIS IS FOR ── */}
      <section className="sec" id="fit" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <span className="eyebrow rv">Who this is for</span>
          <h2 className="h2 rv" data-d="1" style={{ maxWidth: 680, margin: '18px 0 40px' }}>
            Built for commercial plumbers who want more maintenance contracts.
          </h2>
          <div className="grid-2" style={{ gap: 28, alignItems: 'start' }}>
            <div className="card rv" data-d="1">
              <h3 className="h3" style={{ marginBottom: 14 }}>PlumFlow is a good fit if:</h3>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 12 }}>
                {[
                  'You do commercial service and maintenance, maintenance agreements, backflow testing or drain work.',
                  'You have at least five staff and capacity for more commercial work.',
                  'You have a license and insurance, and the paperwork a buyer needs to approve you.',
                  'Someone on your team can take a meeting within one business day.',
                ].map(t => (
                  <li key={t} style={{ display: 'flex', gap: 10, fontSize: 15, color: 'var(--tx-2)', lineHeight: 1.6 }}>
                    <Check size={17} style={{ color: 'var(--accent)', flexShrink: 0, marginTop: 3 }} /> {t}
                  </li>
                ))}
              </ul>
              <p style={{ fontSize: 15, color: 'var(--tx-2)', lineHeight: 1.7, marginTop: 20 }}>
                Most of the companies that fit get their work from word of mouth
                and repeat customers. They have no sales rep and no one doing
                outreach. They want to be the plumber a building calls first,
                not the one somebody finds during a flood.
              </p>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
              <div className="card rv" data-d="2">
                <h3 className="h3" style={{ marginBottom: 14 }}>It&apos;s not a fit if:</h3>
                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 12 }}>
                  {[
                    'You only do residential work.',
                    'You have fewer than 5 staff.',
                    "You can't commit for 3 months.",
                    'You want guaranteed signed contracts. Your team closes the contracts.',
                  ].map(t => (
                    <li key={t} style={{ display: 'flex', gap: 10, fontSize: 15, color: 'var(--tx-2)', lineHeight: 1.6 }}>
                      <X size={17} style={{ color: 'var(--tx-3)', flexShrink: 0, marginTop: 3 }} /> {t}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="card rv" data-d="3">
                <h3 className="h3" style={{ marginBottom: 14 }}>What PlumFlow does not do</h3>
                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 12 }}>
                  {[
                    "PlumFlow doesn't close the sale. You do.",
                    "PlumFlow doesn't do the plumbing work.",
                    "PlumFlow doesn't guarantee signed contracts.",
                    "PlumFlow doesn't send to generic inboxes like info@ or contact@. It only writes to named people in the right roles.",
                  ].map(t => (
                    <li key={t} style={{ display: 'flex', gap: 10, fontSize: 15, color: 'var(--tx-2)', lineHeight: 1.6 }}>
                      <X size={17} style={{ color: 'var(--tx-3)', flexShrink: 0, marginTop: 3 }} /> {t}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── HOW TO START ── */}
      <section className="sec dark dark-grid" id="start">
        <div className="wrap">
          <span className="eyebrow rv">How to start</span>
          <h2 className="h2 rv" data-d="1" style={{ margin: '18px 0 44px' }}>Three steps.</h2>
          <div className="grid-3">
            {[
              ['Book a 30-minute call.', "You talk through your territory, your services and the work you want. If PlumFlow isn't a good fit, you'll hear it on the call."],
              ['PlumFlow is set up for you.', 'Once you sign, PlumFlow is set up for your territory, your target companies and your services. Your sending mailboxes are set up too. This takes about a week.'],
              ['Start pursuing new accounts.', 'We run outreach and report on opportunities each week. Your team follows up with interested buyers, quotes the work and tracks new revenue.'],
            ].map(([title, body], i) => (
              <div key={title} className="card rv" data-d={String(i + 1)}>
                <div className="step-num" style={{ marginBottom: 16 }}>{i + 1}</div>
                <h3 className="h3" style={{ marginBottom: 10 }}>{title}</h3>
                <p style={{ fontSize: 15, color: 'var(--d-tx-2)', lineHeight: 1.7 }}>{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <BuyerGuide />
      <section className="sec" style={{ textAlign: 'center' }}>
        <div className="wrap">
          <h2 className="h2" style={{marginBottom:18}}>
            Which commercial accounts would you like to win next?
          </h2>
          <p className="lead rv" data-d="1" style={{ maxWidth: 560, margin: '0 auto 36px' }}>
            In 30 minutes, we’ll review your service area, the work you want more of and what it would cost to pursue those accounts.
          </p>
          <div className="rv" data-d="2">
            <BookDemoButton className="btn btn-copper">
              Book a 30-minute call <ArrowRight size={16} />
            </BookDemoButton>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
