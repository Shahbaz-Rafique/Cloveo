import logo from "../assets/Logo.webp";

export default function TermsConditions() {
  return (
    <div className="max-w-5xl mx-auto px-6 py-12">
      <div className="flex justify-center mb-5">
        <img src={logo} alt="Logo" />
      </div>
      <h1 className="text-4xl font-bold mb-6">Terms & Conditions</h1>
      <p className="text-gray-600 mb-10">Last updated: January 2026</p>

      <Section title="1. Acceptance of Terms">
        By accessing or using Cloveo, you agree to be bound by these Terms and
        Conditions. If you do not agree, you may not use the platform.
      </Section>

      <Section title="2. Platform Overview">
        Cloveo is a microtask platform where users can earn money by completing
        content creation, voting, moderation, and posting tasks according to
        specific requirements.
      </Section>

      <Section title="3. User Responsibilities">
        Users agree to:
        <ul className="list-disc ml-6 mt-2 space-y-1">
          <li>Follow all task instructions accurately</li>
          <li>Provide honest and high-quality submissions</li>
          <li>Not manipulate voting or moderation systems</li>
          <li>Comply with Reddit’s rules and policies</li>
        </ul>
      </Section>

      <Section title="4. Earnings & Payments">
        Earnings are task-based and subject to approval. Cloveo reserves the
        right to reject submissions that do not meet quality standards. Payments
        may be delayed for verification or fraud prevention.
      </Section>

      <Section title="5. Voting & Moderation Rules">
        Users participating in voting or moderation must act honestly. Repeated
        incorrect or malicious actions may result in suspension or permanent
        ban.
      </Section>

      <Section title="6. Account Suspension">
        We reserve the right to suspend or terminate accounts for:
        <ul className="list-disc ml-6 mt-2 space-y-1">
          <li>Fraudulent behavior</li>
          <li>Abuse of platform systems</li>
          <li>Violation of these terms</li>
        </ul>
      </Section>

      <Section title="7. Intellectual Property">
        Content submitted to Cloveo may be used for platform operations,
        testing, automation, and analysis. Users retain original ownership
        unless otherwise specified.
      </Section>

      <Section title="8. Limitation of Liability">
        Cloveo is provided “as is”. We are not liable for lost earnings, account
        restrictions, or third-party platform actions.
      </Section>

      <Section title="9. Changes to Terms">
        We may update these Terms at any time. Continued use of the platform
        constitutes acceptance of the revised terms.
      </Section>

      <Section title="10. Contact Information">
        For questions regarding these Terms, contact us at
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
