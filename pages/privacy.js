import Layout from '../components/Layout'

export default function Privacy() {
  return (
    <Layout>
      <div className="pt-32 pb-24 px-6 max-w-4xl mx-auto">
        <h1 className="text-4xl font-serif mb-8">Privacy Policy</h1>
        <div className="prose prose-stone max-w-none text-stone-600 font-light leading-relaxed space-y-8">
          <section>
            <h2 className="text-xl font-bold text-stone-900 mb-4 uppercase tracking-widest">1. Information We Collect</h2>
            <p>
              We collect information to provide a better experience for our community:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>Account Information:</strong> Your email address and name when you register via Gmail or email login.</li>
              <li><strong>Transaction Data:</strong> Payment details are processed securely through Stripe. We do not store your full credit card information on our servers.</li>
              <li><strong>Usage Data:</strong> We track which content you unlock and stream to ensure fair compensation for our Creators and to optimize our video delivery via Mux.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-stone-900 mb-4 uppercase tracking-widest">2. How We Use Information</h2>
            <p>
              We use your data to:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Manage your "Mindful Coins" balance and content unlocks.</li>
              <li>Deliver high-fidelity video streams to your device.</li>
              <li>Communicate platform updates and Creator spotlights (you may opt-out at any time).</li>
              <li>Prevent fraud and ensure the security of our ledger system.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-stone-900 mb-4 uppercase tracking-widest">3. Third-Party Services</h2>
            <p>
              We partner with industry-leading services to power our platform:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>Supabase:</strong> For secure database management and authentication.</li>
              <li><strong>Mux:</strong> For high-performance video hosting and streaming.</li>
              <li><strong>Stripe:</strong> For all payment processing and creator payouts.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-stone-900 mb-4 uppercase tracking-widest">4. Your Rights (GDPR & CCPA)</h2>
            <p>
              Depending on your location, you have the right to:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Access the personal data we hold about you.</li>
              <li>Request the correction or deletion of your personal data.</li>
              <li>Object to the processing of your data for marketing purposes.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-stone-900 mb-4 uppercase tracking-widest">5. Cookies</h2>
            <p>
              We use cookies to maintain your login session and to understand how you interact with our "Living Windows." You can manage cookie preferences through your browser settings.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-stone-900 mb-4 uppercase tracking-widest">6. Data Security</h2>
            <p>
              We implement technical and organizational measures to protect your data, including encryption of sensitive information and restricted access to our backend infrastructure.
            </p>
          </section>

          <p className="pt-8 text-xs text-stone-400 italic">Last Updated: April 19, 2026</p>
        </div>
      </div>
    </Layout>
  )
}
