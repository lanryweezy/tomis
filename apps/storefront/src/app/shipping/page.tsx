import InfoPage from '@/components/InfoPage';

export default function ShippingPage() {
  return (
    <InfoPage
      eyebrow="Customer Care"
      title="SHIPPING & DELIVERY"
      intro="We deliver across all 36 Nigerian states and the FCT, with clear delivery windows and complimentary standard shipping on orders of ₦50,000 or more."
      sections={[
        {
          title: 'Delivery windows',
          items: [
            'Lagos Standard: 1-2 working days (₦1,500, or FREE on orders ₦50,000+).',
            'Lagos Express: Same-day or next-day courier (₦3,000).',
            'Nationwide Standard: 2-5 working days (₦2,500, or FREE on orders ₦50,000+).',
            'Nationwide Express: 1-3 working days via air freight (₦5,000).',
            'Orders are processed Monday to Friday, 9am to 5pm WAT.',
          ],
        },
        {
          title: 'Complimentary shipping',
          paragraphs: [
            'Orders of ₦50,000 or more (two or more Signature Half-Collar Shirts) qualify automatically for free standard delivery in Lagos and nationwide. Exact shipping rates are shown at checkout before payment.',
          ],
        },
        {
          title: 'Tracking and support',
          paragraphs: [
            'Order confirmation and dispatch updates are sent to the email and phone number provided at checkout. If your delivery is delayed or you need to update an address, contact hello@tomis.ng or WhatsApp +234 903 396 7809 with your order reference.',
          ],
        },
      ]}
    />
  );
}
