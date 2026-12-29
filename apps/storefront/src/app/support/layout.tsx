import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Client Care, FAQ & Cotton Care Guide',
  description:
    'Get help with TOMIS sizing, Lagos and nationwide Nigerian delivery, Flutterwave and Paystack payments, 14-day returns, and 140 GSM cotton care.',
  alternates: {
    canonical: 'https://tomis.fit/support',
  },
  openGraph: {
    title: 'Client Care & FAQ | TOMIS',
    description: 'Sizing advice, Nigerian delivery timelines, payment methods, 14-day returns, and garment care.',
    url: 'https://tomis.fit/support',
    images: [{ url: '/og-image.jpg', width: 1200, height: 630, alt: 'TOMIS Client Care' }],
  },
};

export default function SupportLayout({ children }: { children: React.ReactNode }) {
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'What is the TOMIS signature half-collar?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Our mandarin half-collar silhouette removes traditional collar bulk for a sharp, breathable neckline tailored for boardrooms, dinners, and Lagos heat.',
        },
      },
      {
        '@type': 'Question',
        name: 'How much does delivery cost and when is shipping free?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Lagos Standard delivery is ₦1,500 (1-2 working days) and Nationwide Standard is ₦2,500 (2-5 working days). Both are FREE on orders of ₦50,000 or more.',
        },
      },
      {
        '@type': 'Question',
        name: 'Which payment methods does TOMIS accept?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'TOMIS accepts online payments via Flutterwave (Visa, Mastercard, Verve, Bank Transfer, and USSD), Paystack where enabled, and Pay on Delivery.',
        },
      },
      {
        '@type': 'Question',
        name: 'Can I return or exchange my shirt?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Yes. Unworn shirts with original tags attached can be returned or exchanged for a different size within 14 days of delivery.',
        },
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      {children}
    </>
  );
}
