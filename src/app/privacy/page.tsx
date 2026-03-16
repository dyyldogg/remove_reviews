import Link from "next/link";

export const metadata = {
  title: "Privacy Policy | ReputationWarrior",
  description: "Privacy Policy for ReputationWarrior",
};

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-black text-white selection:bg-white/20">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-4 py-4 md:px-12 md:py-6 bg-black/80 backdrop-blur-md border-b border-white/10">
        <Link href="/" className="text-xl md:text-2xl tracking-tight" style={{ fontFamily: "'Times New Roman', Times, serif" }}>
          ReputationWarrior
        </Link>
        <Link href="/" className="text-sm font-medium text-white/70 hover:text-white transition-colors">
          Back to Home
        </Link>
      </nav>

      {/* Content */}
      <main className="px-6 md:px-12 pt-40 pb-32 max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-medium tracking-tight mb-4">Privacy Policy</h1>
        <p className="text-white/50 mb-12">Last Updated: March 2026</p>

        <div className="space-y-8 text-white/70 leading-relaxed">
          <section>
            <h2 className="text-2xl font-medium text-white mb-4">1. Introduction</h2>
            <p>
              Welcome to ReputationWarrior ("we," "our," or "us"). We respect your privacy and are committed to protecting your personal data. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website (reputationwarrior.co) or use our review removal and reputation management services.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-medium text-white mb-4">2. Information We Collect</h2>
            <p className="mb-3">We may collect the following types of information:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>Contact Information:</strong> Name, email address, phone number, and law firm name when you request an audit or contact us.</li>
              <li><strong>Business Information:</strong> Links to your Google Business Profile, details about specific reviews, and other publicly available information required to perform our services.</li>
              <li><strong>Usage Data:</strong> Information about how you interact with our website, including IP addresses, browser types, and pages visited, collected through cookies and similar tracking technologies.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-medium text-white mb-4">3. How We Use Your Information</h2>
            <p className="mb-3">We use the collected information for the following purposes:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>To provide, operate, and maintain our reputation management services.</li>
              <li>To communicate with you, including sending service updates, invoices, and audit reports.</li>
              <li>To analyze and improve our website functionality and user experience.</li>
              <li>To comply with legal obligations and enforce our Terms and Conditions.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-medium text-white mb-4">4. Information Sharing and Disclosure</h2>
            <p>
              We do not sell, trade, or rent your personal information to third parties. We strictly maintain attorney-client confidentiality standards regarding the firms we work with. We may share your information only in the following situations:
            </p>
            <ul className="list-disc pl-6 space-y-2 mt-3">
              <li>With trusted service providers who assist us in operating our website and conducting our business (e.g., hosting providers, payment processors).</li>
              <li>If required to do so by law or in response to valid requests by public authorities.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-medium text-white mb-4">5. Data Security</h2>
            <p>
              We implement appropriate technical and organizational security measures to protect your personal information from unauthorized access, disclosure, alteration, or destruction. However, please be aware that no method of transmission over the internet or electronic storage is 100% secure.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-medium text-white mb-4">6. Your Data Rights</h2>
            <p>
              Depending on your location, you may have the right to access, correct, update, or delete the personal information we hold about you. If you wish to exercise these rights, please contact us using the information provided below.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-medium text-white mb-4">7. Changes to This Privacy Policy</h2>
            <p>
              We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page and updating the "Last Updated" date.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-medium text-white mb-4">8. Contact Us</h2>
            <p>
              If you have any questions about this Privacy Policy or our data practices, please contact us at:
              <br /><br />
              <strong>Email:</strong> legal@reputationwarrior.co<br />
              <strong>Website:</strong> reputationwarrior.co
            </p>
          </section>
        </div>
      </main>

      {/* Simple Footer */}
      <footer className="px-6 md:px-12 py-8 border-t border-white/10 text-center">
        <p className="text-white/40 text-sm">© 2026 ReputationWarrior. All Rights Reserved.</p>
      </footer>
    </div>
  );
}
