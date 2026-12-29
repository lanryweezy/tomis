import Link from 'next/link';

const legalSections = [
  {
    title: 'Terms of Service',
    href: '/terms',
    content:
      'These terms govern your use of the TOMIS website and purchases made through tomis.fit. An order is confirmed once payment is verified or Pay on Delivery is accepted. TOMIS may update these terms as the store evolves.',
  },
  {
    title: 'Privacy Policy',
    href: '/privacy',
    content:
      'We collect only the details you provide to fulfil orders and support your account, including your name, email, phone number, and delivery address. We never sell personal data. Card and bank payment credentials are processed securely by Flutterwave or Paystack and are never stored by TOMIS.',
  },
  {
    title: 'Cookie Policy',
    href: '/cookies',
    content:
      'Essential browser storage keeps your shopping bag, saved wishlist, theme preference, and checkout progress working smoothly. You can clear or restrict browser storage at any time in your browser settings.',
  },
  {
    title: 'Return & Exchange Policy',
    href: '/returns',
    content:
      'Unworn items with original tags attached can be returned or exchanged for a different size within 14 days of delivery. Contact hello@tomis.ng or WhatsApp +234 903 396 7809 with your order number to start a return.',
  },
  {
    title: 'Shipping Policy',
    href: '/shipping',
    content:
      'Lagos delivery takes 1-2 working days and nationwide delivery across all 36 states and the FCT takes 2-5 working days. Standard delivery is free on orders of ₦50,000 or more.',
  },
  {
    title: 'Refund Policy',
    href: '/returns',
    content:
      'Approved refunds are returned to your original payment method (Flutterwave, Paystack, or bank transfer for Pay on Delivery orders) within 5-7 working days of inspection.',
  },
];

export default function LegalPage() {
  return (
    <section style={{ padding: 'clamp(4rem, 8vw, 6.5rem) 0', backgroundColor: 'var(--bg-primary)' }}>
      <div style={{ maxWidth: '820px', margin: '0 auto', padding: '0 1.5rem' }}>
        <span className="section-eyebrow">TOMIS Policies</span>
        <h1
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(2.25rem, 6vw, 3.5rem)',
            lineHeight: 1.05,
            marginTop: '0.5rem',
            marginBottom: '1rem',
          }}
        >
          Legal & Store Policies
        </h1>
        <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary)', lineHeight: 1.7, marginBottom: '2.5rem' }}>
          Clear policies covering orders, payments via Flutterwave and Paystack, Nigerian nationwide delivery, and 14-day returns.
        </p>

        <div style={{ borderTop: '1px solid var(--border)' }}>
          {legalSections.map(item => (
            <details
              key={item.title}
              style={{
                borderBottom: '1px solid var(--border)',
                padding: '1.35rem 0',
              }}
            >
              <summary
                style={{
                  fontSize: '1.08rem',
                  fontWeight: 500,
                  color: 'var(--text-primary)',
                  cursor: 'pointer',
                  listStyle: 'none',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '1rem',
                }}
              >
                <span>{item.title}</span>
                <span aria-hidden="true" style={{ fontSize: '1.2rem', color: 'var(--text-muted)' }}>+</span>
              </summary>
              <p style={{ marginTop: '0.9rem', fontSize: '0.93rem', color: 'var(--text-secondary)', lineHeight: 1.75 }}>
                {item.content}
              </p>
              <Link
                href={item.href}
                style={{
                  display: 'inline-block',
                  marginTop: '0.75rem',
                  fontSize: '0.78rem',
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  color: 'var(--text-primary)',
                  textDecoration: 'underline',
                  textUnderlineOffset: '4px',
                }}
              >
                Read full policy
              </Link>
            </details>
          ))}
        </div>

        <div style={{ marginTop: '2.5rem', display: 'flex', gap: '1.25rem', flexWrap: 'wrap' }}>
          <Link href="/shop" className="btn-primary">
            Shop Collection
          </Link>
          <Link href="/support" className="btn-secondary">
            Contact Support
          </Link>
        </div>
      </div>
    </section>
  );
}
