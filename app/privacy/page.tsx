export const metadata = { title: 'Privacy Policy · Zi Wei Chart', description: 'Zi Wei Chart Privacy Policy' };

export default function PrivacyPage() {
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
        <h1 style={{ fontSize: 28, fontWeight: 600, marginBottom: 8 }}>Privacy Policy</h1>
        <p style={{ fontSize: 12, color: 'var(--tx-3)', marginBottom: 32 }}>Last updated: April 2026</p>

      <h2 style={{ fontSize: 18, marginTop: 32, marginBottom: 12 }}>1. Information We Collect</h2>
      <p>To provide charting and interpretation services, we may collect:</p>
      <ul style={{ paddingLeft: 24 }}>
        <li><strong>Chart essentials</strong>：Name (optional), Gregorian birth date, birth hour, gender and birthplace longitude</li>
        <li><strong>Account information (after registration)</strong>：Phone number (for SMS verification and membership)</li>
        <li><strong>Interaction data</strong>：Your clicks, page views and chart history on the site</li>
        <li><strong>Feedback</strong>：Your accurate/inaccurate ratings and written feedback on readings</li>
        <li><strong>Payment information</strong>：Membership or single-service purchases are processed by third-party payment providers (Alipay / WeChat Pay); this platform does not store full card numbers or passwords</li>
      </ul>

      <h2 style={{ fontSize: 18, marginTop: 32, marginBottom: 12 }}>2. How We Use Information</h2>
      <ul style={{ paddingLeft: 24 }}>
        <li>Chart data is used only for this reading and your account’s chart history</li>
        <li>Your phone number is used for registration, login and order notices</li>
        <li>Feedback is used to improve content quality (aggregated after anonymization)</li>
        <li>Aggregated data may be used for research and platform optimization</li>
      </ul>

      <h2 style={{ fontSize: 18, marginTop: 32, marginBottom: 12 }}>3. Information Sharing and Third Parties</h2>
      <p>We do not share your personal information with third parties except as follows:</p>
      <ul style={{ paddingLeft: 24 }}>
        <li>Payment providers (Alipay / WeChat Pay): process order settlement</li>
        <li>SMS providers (e.g. Alibaba Cloud SMS): send verification codes</li>
        <li>Cloud providers (e.g. Vercel / Cloudflare / Alibaba Cloud): infrastructure</li>
        <li>AI interpretation services (e.g. Anthropic Claude): process your free-form Q&A (anonymized)</li>
        <li>Judicial or government authorities upon lawful legal requests</li>
      </ul>

      <h2 style={{ fontSize: 18, marginTop: 32, marginBottom: 12 }}>4. Information Security</h2>
      <p>We use industry-standard technical and managerial measures to protect your information (HTTPS encryption, encrypted storage, access control). Please note that internet transmission cannot be guaranteed 100% secure.</p>

      <h2 style={{ fontSize: 18, marginTop: 32, marginBottom: 12 }}>5. Your Rights</h2>
      <ul style={{ paddingLeft: 24 }}>
        <li><strong>Access</strong>：You can view all your past charts and orders in your account center</li>
        <li><strong>Deletion</strong>：Contact support to delete a chart or close your account</li>
        <li><strong>Export</strong>：You may request an export of all your personal data</li>
      </ul>

      <h2 style={{ fontSize: 18, marginTop: 32, marginBottom: 12 }}>6. Cookies and Local Storage</h2>
      <p>This site uses cookies / localStorage to save your dark/light theme preference, recent chart history and membership login state. You can disable them in your browser, but some features may be affected.</p>

      <h2 style={{ fontSize: 18, marginTop: 32, marginBottom: 12 }}>7. Minors</h2>
      <p>Divination content on this platform is intended for adults 18 and over. Minors should use it with parental consent and must not use readings for major life decisions.</p>

      <h2 style={{ fontSize: 18, marginTop: 32, marginBottom: 12 }}>8. Policy Changes</h2>
      <p>This policy may be updated from time to time. Significant changes will be notified prominently. Continued use means you accept the updated version.</p>

        <p style={{ marginTop: 48, fontSize: 12, color: 'var(--tx-3)' }}>
          <a href="/terms" style={{ color: 'var(--ac)' }}>Terms of Service</a> · <a href="/" style={{ color: 'var(--ac)' }}>Back to Home</a>
        </p>
      </main>
    </>
  );
}
