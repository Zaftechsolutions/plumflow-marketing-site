import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-grid">
          <div className="footer-brand">
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <img src="/mark.svg" alt="" style={{ width: 28, height: 28, borderRadius: 7 }} />
              <b style={{ fontFamily: 'var(--font-d)', fontSize: 17, color: 'var(--d-tx)' }}>PlumFlow</b>
            </div>
            <p>
              Business development for commercial plumbers who want more service agreements and repeat work.
            </p>
          </div>
          <div>
            <h4>PlumFlow</h4>
            <Link href="/#how">How it works</Link>
            <Link href="/#pricing">Pricing</Link>
            <Link href="/#guarantee">Guarantee</Link>
            <Link href="/#fit">Who it is for</Link>
            <Link href="/#calculator">Contract calculator</Link>
            <Link href="/#faq">FAQs</Link>
          </div>
          <div>
            <h4>Company</h4>
            <a href="mailto:Info@plumflow.io">Info@plumflow.io</a>
            <Link href="/privacy">Privacy</Link>
            <Link href="/terms">Terms</Link>
          </div>
          <div>
            <h4>Built for</h4>
            <span style={{ display: 'block', fontSize: 14.5 }}>Commercial plumbing companies</span>
          </div>
        </div>
        <div className="footer-btm">
          <span>© {new Date().getFullYear()} PlumFlow. All rights reserved.</span>
          <span>Built over almost a year. Tested live.</span>
        </div>
      </div>
    </footer>
  );
}
