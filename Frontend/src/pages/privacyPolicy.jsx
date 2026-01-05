import logo from "../assets/Logo.webp";

export default function PrivacyPolicy() {
  return (
    <div className="max-w-5xl mx-auto px-6 py-12">
      <div className="flex justify-center mb-5">
        <img src={logo} alt="Logo" />
      </div>

      <h1 className="text-4xl font-bold mb-6">Privacy Policy</h1>
      <p className="text-gray-600 mb-10">Last updated: January 2026</p>

      <Section title="1. Introduction">
        Cloveo (“we”, “our”, or “us”) values your privacy. This Privacy Policy
        explains how we collect, use, store, and protect your personal
        information when you use our platform.
      </Section>

      <Section title="2. Information We Collect">
        We may collect the following information:
        <ul className="list-disc ml-6 mt-2 space-y-1">
          <li>Email address and account credentials</li>
          <li>Username and profile details</li>
          <li>Earnings and task activity</li>
          <li>Payment and payout information</li>
          <li>Device and usage data</li>
        </ul>
      </Section>

      <Section title="3. How We Use Your Information">
        Your information is used to:
        <ul className="list-disc ml-6 mt-2 space-y-1">
          <li>Provide and operate the platform</li>
          <li>Process payments and withdrawals</li>
          <li>Prevent fraud and abuse</li>
          <li>Improve system performance and user experience</li>
        </ul>
      </Section>

      <Section title="4. Payments & Financial Data">
        Payment processing is handled by third-party providers (e.g. PayPal). We
        do not store full financial details on our servers.
      </Section>

      <Section title="5. Content & Activity Monitoring">
        To maintain quality and prevent abuse, we may review content, voting
        behavior, moderation actions, and task submissions.
      </Section>

      <Section title="6. Data Sharing">
        We do not sell your personal data. Information may be shared only:
        <ul className="list-disc ml-6 mt-2 space-y-1">
          <li>With payment providers</li>
          <li>To comply with legal obligations</li>
          <li>To enforce platform rules</li>
        </ul>
      </Section>

      <Section title="7. Data Security">
        We implement industry-standard security measures to protect your
        information. However, no system is 100% secure.
      </Section>

      <Section title="8. Your Rights">
        You have the right to:
        <ul className="list-disc ml-6 mt-2 space-y-1">
          <li>Access your personal data</li>
          <li>Request corrections or deletion</li>
          <li>Close your account at any time</li>
        </ul>
      </Section>

      <Section title="9. Changes to This Policy">
        We may update this Privacy Policy from time to time. Continued use of
        the platform indicates acceptance of the updated policy.
      </Section>

      <Section title="10. Contact Us">
        If you have any questions, please contact us at
        <span className="font-medium"> support@cloveo.com</span>.
      </Section>
    </div>
  );
}

/* ---------------- Component ---------------- */

function Section({ title, children }) {
  return (
    <div className="mb-8">
      <h2 className="text-2xl font-semibold mb-3">{title}</h2>
      <p className="text-gray-700 leading-relaxed">{children}</p>
    </div>
  );
}
