import Link from "next/link";

export const metadata = {
  title: "Terms & Conditions | ReputationWarrior",
  description: "Terms and Conditions for ReputationWarrior",
};

export default function TermsAndConditions() {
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
        <h1 className="text-4xl md:text-5xl font-medium tracking-tight mb-4">Terms & Conditions</h1>
        <p className="text-white/50 mb-12">Last Updated: March 2026</p>

        <div className="space-y-8 text-white/70 leading-relaxed">
          <section>
            <h2 className="text-2xl font-medium text-white mb-4">1. Acceptance of Terms</h2>
            <p>
              By accessing or using the services provided by ReputationWarrior ("Company," "we," "us," or "our") through the website reputationwarrior.co, you agree to be bound by these Terms and Conditions. If you do not agree to these terms, please do not use our services.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-medium text-white mb-4">2. Description of Services</h2>
            <p>
              ReputationWarrior specializes in reputation management and the removal of defamatory, false, or policy-violating reviews from Google Business Profiles for law firms and legal professionals. We utilize proprietary strategies and deep knowledge of Google's Terms of Service to escalate and remove damaging content.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-medium text-white mb-4">3. Pay-for-Performance Model</h2>
            <p>
              We operate on a strict pay-for-performance model. You will only be invoiced for our review removal services if and when the targeted review is successfully and permanently removed from your Google Business Profile. If we are unable to remove the review, you owe us nothing for the removal attempt.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-medium text-white mb-4">4. Client Responsibilities</h2>
            <p className="mb-3">To ensure the best possible outcome, clients agree to:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Provide accurate and truthful information regarding the reviews in question.</li>
              <li>Refrain from engaging third-party reputation management services simultaneously for the same reviews, as this can interfere with our escalation processes.</li>
              <li>Promptly pay invoices within the agreed-upon timeframe once a successful removal has been verified.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-medium text-white mb-4">5. No Guarantee of Specific Results</h2>
            <p>
              While we have an industry-leading success rate, Google is a third-party entity with its own internal policies and review boards. ReputationWarrior cannot guarantee the removal of any specific review. Our guarantee is solely that you will not be charged if a removal is unsuccessful.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-medium text-white mb-4">6. Intellectual Property</h2>
            <p>
              All content, methodologies, escalation frameworks, and materials available on our website and utilized in our services are the intellectual property of ReputationWarrior. You may not copy, reproduce, or distribute our proprietary methods or website content without express written permission.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-medium text-white mb-4">7. Limitation of Liability</h2>
            <p>
              To the maximum extent permitted by law, ReputationWarrior shall not be liable for any indirect, incidental, special, consequential, or punitive damages, including without limitation, loss of profits, data, use, goodwill, or other intangible losses, resulting from your access to or use of or inability to access or use the services.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-medium text-white mb-4">8. Governing Law</h2>
            <p>
              These Terms shall be governed and construed in accordance with the laws of the United States, without regard to its conflict of law provisions.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-medium text-white mb-4">9. Contact Information</h2>
            <p>
              If you have any questions about these Terms, please contact us at:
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
