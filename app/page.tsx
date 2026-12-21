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
            <span>Outbound system <b>/</b> commercial plumbing</span>
            <span>Named buyers, not generic inboxes</span>
            <span>For contractors across the United States</span>
          </div>
        </div>
        <div className="wrap">
          <div className="hero-grid">
            <div>
              <h1 className="h1 rv">
                Reach the people who manage{' '}
                <span className="hero-accent">approved vendor lists.</span>
              </h1>
              <p className="hero-sub rv" data-d="1">
                We help commercial plumbers reach local facility managers, ask about
                becoming an approved or backup vendor and follow up. You get interested
                replies with a clear next step.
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
                  <b>PlumFlow · Opportunity handover</b>
                  <span>Example</span>
                </div>
                <div className="tk-body">
                  <div className="tk-row"><small>Contact</small><span>Dana Whitfield</span></div>
                  <div className="tk-row"><small>Title</small><span>Facilities Manager</span></div>
                  <div className="tk-row"><small>Company</small><span>Harborview Hotels · 3 sites</span></div>
                  <div className="tk-row"><small>Asked for</small><span>Vendor onboarding forms</span></div>
                  <div className="tk-row"><small>Came from</small><span>Follow-up 2</span></div>
                  <div className="tk-row"><small>Next step</small><span>Call Tue 10am</span></div>
                  <div className="tk-stamp">Meeting handed over</div>
                </div>
              </div>
            </div>
          </div>

          {/* Signature animation: a buyer moving through the system */}
          <div className="pipeline rv" data-d="3">
            <div className="pipe-stages">
              <div className="pipe-line"><i /></div>
              {[
                ['Found', 'The person who hires the plumber'],
                ['Written', 'About their building'],
                ['Followed up', 'Up to three times'],
                ['Interested', 'A buyer replies'],
                ['Handoff', 'Contact and next step'],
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
          <p className="eyebrow rv">Built over almost a year. Tested live, not bought off the shelf.</p>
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
          <span className="eyebrow rv">Why outreach fails</span>
          <h2 className="h2 rv" data-d="1" style={{ maxWidth: 640, margin: '18px 0 14px' }}>
            Most plumbing companies give up on outbound before it works.
          </h2>
          <p className="lead rv" data-d="2" style={{ maxWidth: 560, marginBottom: 52 }}>
            Your work is good. Your prices are fair. The problem is how the
            outreach gets done.
          </p>
          <div className="grid-3">
            {([
              [UserX, 'The wrong people get the email', 'Bought lists are full of realtors, HR staff and accountants. None of them hire a plumber. Every email to them is wasted, and it hurts your email reputation too.'],
              [MailX, 'One email, then nothing', 'Most opportunities come from the second, third or fourth email. If you send one and stop, you miss most of them.'],
              [Clock, 'Nobody owns it', "You're on the tools, running crews and taking emergency calls. Outreach is the first thing that gets dropped. It's also the thing that fills your schedule next month."],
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
            PlumFlow handles your outbound from start to finish and{' '}
            <span style={{ color: 'var(--accent)' }}>passes interested buyers to you.</span>
          </h2>
          <p className="lead rv" data-d="2" style={{ maxWidth: 600, marginBottom: 48 }}>
            PlumFlow was built for one job: winning commercial plumbing
            contracts. It does every step below. There&apos;s nothing for you to
            learn or manage.
          </p>
          <div className="grid-2" style={{ gap: 14 }}>
            {([
              [Search, 'PlumFlow finds the buyers.', "It looks at real commercial buildings in your service area and finds the person who hires the plumber. That's usually a facilities manager, an operations director or the owner. It checks each email address before writing a word. Realtors, HR and generic inboxes are left out."],
              [PenLine, 'PlumFlow writes each email for that person.', "Each email is about that person's building and their kind of business. It reads like a note from your company, because it goes out under your name."],
              [Send, 'PlumFlow sends and follows up.', 'Emails go out from your own mailboxes, at a measured pace. Each buyer gets a first email and up to three follow-ups over about three weeks. The moment someone replies, the follow-ups stop.'],
              [BadgeCheck, 'PlumFlow asks to get you approved.', "Most commercial buyers only use plumbers on their approved vendor list. If you're not on it, you never hear about the work. So PlumFlow's emails ask the buyer to add you as an approved or backup vendor. These are the emails that get the most replies."],
              [CalendarCheck, 'PlumFlow shares the next step.', 'When a buyer replies interested, asks for pricing or agrees to a call, PlumFlow sends it to you. You get the name, the company and the next step. You take the call and close the work.'],
              [FileText, 'PlumFlow sends you a weekly report.', 'A short email every week: who was contacted, who replied and what turned into an opportunity.'],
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
          <h2 className="h2">From three hotels to one vendor contact</h2>
          <details open>
            <summary>1. Find the person responsible for plumbing</summary>
            <p>Three hotels in your service area share a facilities manager. We verify the contact and tailor the message to the sites your crew can cover.</p>
          </details>
          <details>
            <summary>2. Ask about backup coverage</summary>
            <p>Hi Dana, do your three hotels share a backup plumber for after-hours drain calls? Our team covers all three locations. Who handles new vendor applications?</p>
          </details>
          <details>
            <summary>3. Review the reply and handoff</summary>
            <p>After the second follow-up, Dana asks for an insurance certificate and a Tuesday call. Outreach stops. Your team receives the request, contact details and next step. Vendor approval is still pending.</p>
          </details>
          <details>
            <summary>4. See the weekly report entry</summary>
            <p>Harborview Hotels · Facilities manager · Interested after follow-up 2 · Send insurance certificate and confirm Tuesday’s call.</p>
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
              ['PlumFlow starts.', 'It finds the buyers, writes, sends and follows up. You get a report every week, and a handoff for every qualified opportunity.'],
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
            Which buildings could your team service next?
          </h2>
          <p className="lead rv" data-d="1" style={{ maxWidth: 560, margin: '0 auto 36px' }}>
            Book a 30-minute call to review your territory, target buyers and pricing.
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
