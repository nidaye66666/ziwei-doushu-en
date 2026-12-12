export const metadata = { title: 'Terms of Service · Zi Wei Chart', description: 'Zi Wei Chart Terms of Service and User Agreement' };

export default function TermsPage() {
  return (
    <>
      <header style={{ position: 'sticky', top: 0, zIndex: 50, background: 'var(--bg-0)', borderBottom: '1px solid var(--bdr)', padding: '14px 24px', display: 'flex', alignItems: 'center', gap: '16px' }}>
        <a href="/" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '13px', color: 'var(--tx-3)', textDecoration: 'none' }}>
          <span style={{ fontSize: '16px' }}>‹</span>
          <span>Back to Home</span>
        </a>
        <div style={{ width: '1px', height: '20px', background: 'var(--bdr-med)' }} />
        <span style={{ fontSize: '12px', color: 'var(--ac)', letterSpacing: '0.2em' }}>Zi Wei Chart</span>
      </header>
      <main style={{ maxWidth: 800, margin: '0 auto', padding: '60px 24px 80px', color: 'var(--tx-1)', lineHeight: 1.8 }}>
        <h1 style={{ fontSize: 28, fontWeight: 600, marginBottom: 8 }}>Terms of Service</h1>
        <p style={{ fontSize: 12, color: 'var(--tx-3)', marginBottom: 32 }}>Last updated: April 2026</p>

      <h2 style={{ fontSize: 18, marginTop: 32, marginBottom: 12 }}>1. Service Overview</h2>
      <p>Zi Wei Chart ("the Platform") provides chart casting and interpretation based on Ni Haixia’s Tian Ji Zi Wei Dou Shu system. All content is for reference only,<strong>and is not medical, investment, legal, psychological or major life-decision advice</strong>。</p>

      <h2 style={{ fontSize: 18, marginTop: 32, marginBottom: 12 }}>2. User Conduct</h2>
      <p>By using the Platform you agree to:</p>
      <ul style={{ paddingLeft: 24 }}>
        <li>use the Platform only for lawful, personal reference</li>
        <li>not redistribute Platform content for commercial sale, reposting or public release</li>
        <li>not engage in behavior that disrupts normal operation</li>
        <li>submit accurate birth information; the Platform is not liable for reading errors caused by incorrect data</li>
      </ul>

      <h2 style={{ fontSize: 18, marginTop: 32, marginBottom: 12 }}>3. Intellectual Property and Prohibitions · Anti-Scraping and Anti-Training</h2>
      <p style={{ background: 'rgba(168,50,40,0.06)', border: '1px solid rgba(168,50,40,0.2)', padding: 16, borderRadius: 8 }}>
        <strong>All divination content, the knowledge base (including all interpretation text for 14 major stars × 12 palaces × gender × Four Transformations × decade and annual fortunes), UI design, algorithm integration and case library are original to or lawfully compiled by the Platform.</strong><br/><br/>
        The following are strictly prohibited; violators will be subject to civil and criminal liability:<br/>
        ① scraping Platform content by crawlers, scripts, bulk API calls or any other technical means;<br/>
        ② using generated readings, text or API responses **to train any machine learning model** (including but not limited to LLMs, divination models and text-generation models);<br/>
        ③ reselling or publishing generated content on other sites, apps or social accounts;<br/>
        ④ decompiling, copying or modifying front-end or back-end code to offer similar services independently.<br/><br/>
        Output text carries a fingerprint watermark; copied or trained outputs can be detected and traced. Upon violation, the Platform may claim <strong>RMB 1,000,000 per violation</strong>, and reserves the right to litigate and cooperate with public-security investigations.
      </p>

      <h2 style={{ fontSize: 18, marginTop: 32, marginBottom: 12 }}>4. Disclaimer</h2>
      <p>Platform content is compiled from traditional Zi Wei Dou Shu and the Ni Haixia system,<strong>and does not guarantee 100% accuracy</strong>. Destiny is shaped by Heaven, Earth and Man; output is for self-understanding only and should be viewed rationally, without over-reliance on any single judgment.</p>
      <p>The Platform is not liable for any consequences arising from use of its content (including but not limited to poor decisions, psychological effects or relationship changes).</p>

      <h2 style={{ fontSize: 18, marginTop: 32, marginBottom: 12 }}>5. Changes and Termination</h2>
      <p>The Platform reserves the right to adjust, suspend or terminate any part of its services at any time. Significant changes will be notified in-site or by email.</p>

      <h2 style={{ fontSize: 18, marginTop: 32, marginBottom: 12 }}>6. Governing Law and Dispute Resolution</h2>
      <p>These terms are governed by the laws of the People’s Republic of China. Disputes should be resolved amicably; failing that, they shall be submitted to a competent people’s court where the operator is located.</p>

      <h2 style={{ fontSize: 18, marginTop: 32, marginBottom: 12 }}>7. Contact</h2>
      <p>For questions, please contact support via the WeChat or email published on the Platform.</p>

        <p style={{ marginTop: 48, fontSize: 12, color: 'var(--tx-3)' }}>
          <a href="/privacy" style={{ color: 'var(--ac)' }}>Privacy Policy</a> · <a href="/" style={{ color: 'var(--ac)' }}>Back to Home</a>
        </p>
      </main>
    </>
  );
}
