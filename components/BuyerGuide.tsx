const questions = [
  ['What counts toward my guarantee?', 'A buyer expresses interest, requests pricing or agrees to a call through email or LinkedIn. A booked meeting is one possible outcome. The buyer decides whether to approve you or award work.'],
  ['What if we miss the 90-day target?', 'PlumFlow keeps working without a service fee until you reach your plan’s target. Confirm the start date and how opportunities are counted in your agreement.'],
  ['How soon can a buyer respond?', 'Setup usually takes about a week. A buyer can reply to the first email or a follow-up over the next three weeks. There is no fixed date for the first response.'],
  ['What happens when a buyer requests paperwork?', 'We hand you the contact and request. Your team supplies licensing, insurance and any other documents the buyer requires.'],
  ['How do you manage email reputation?', 'We verify addresses, pace sending from your mailboxes and stop follow-ups on reply. No sender can guarantee inbox placement.'],
  ['Is my territory exclusive?', 'Ask about overlapping coverage on your call. Confirm any exclusivity in writing before signing.'],
  ['Do I need software or extra subscriptions?', 'There is no dashboard to learn. We manage outreach and email weekly reports. Confirm mailbox and domain costs in your quote.'],
  ['Who owns the data?', 'Your data stays yours. PlumFlow retains its system. Confirm mailbox access and export arrangements in your agreement.'],
  ['How does cancellation work?', 'The initial commitment is three months, followed by monthly service. Your signed agreement specifies notice and exit terms.'],
  ['How is this different from buying leads?', 'We approach named decision-makers in your service area under your company name about service needs and maintenance agreements. You handle pricing and close the work.'],
];

export default function BuyerGuide() {
  return <section className="sec" id="faq">
    <div className="wrap pf-info">
      <span className="eyebrow">Before you book</span>
      <h2 className="h2">Questions from contractors</h2>
      {questions.map(([q,a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}
      <h2 className="h3" style={{marginTop:48}}>Meet Zeeshan Zafar, founder of PlumFlow</h2>
      <p>I built PlumFlow to help commercial plumbers grow beyond one-off jobs. A call about a clogged kitchen drain can lead to a conversation about quarterly maintenance across a restaurant group. My team helps you start those conversations while you run your crews.</p>
      <p><a href="mailto:info@plumflow.io">Email the PlumFlow team</a></p>
    </div>
  </section>;
}
