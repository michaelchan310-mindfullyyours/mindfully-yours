import Layout from '../components/Layout'

export default function Terms() {
  return (
    <Layout>
      <div className="pt-32 pb-24 px-6 max-w-4xl mx-auto">
        <h1 className="text-4xl font-serif mb-8">Terms of Service</h1>
        <div className="prose prose-stone max-w-none text-stone-600 font-light leading-relaxed space-y-8">
          <section>
            <h2 className="text-xl font-bold text-stone-900 mb-4 uppercase tracking-widest">1. Acceptance of Terms</h2>
            <p>
              By accessing or using the Mindfully Yours platform ("Platform"), you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our services.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-stone-900 mb-4 uppercase tracking-widest">2. Mindful Coins & Transactions</h2>
            <p>
              Our platform operates on a credit-based system called "Mindful Coins." 
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>Pricing:</strong> Mindful Coins are typically sold at $0.99 USD per coin, though bundle pricing may vary.</li>
              <li><strong>Usage:</strong> One (1) Mindful Coin unlocks permanent access to a single "Living Window" experience.</li>
              <li><strong>Refunds:</strong> Mindful Coins are digital credits and are non-refundable once purchased. Unlocked content access is permanent to your account and cannot be exchanged back for coins.</li>
              <li><strong>Currency:</strong> All transactions are processed in USD.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-stone-900 mb-4 uppercase tracking-widest">3. User-Generated Content</h2>
            <p>
              Our platform features content submitted by "Ambient Creators."
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>Ownership:</strong> Creators retain full copyright and ownership of their original visual and audio content.</li>
              <li><strong>License:</strong> By uploading content, Creators grant Mindfully Yours a non-exclusive, worldwide, royalty-free license to host, stream, display, and distribute the content to users who have unlocked it.</li>
              <li><strong>Revenue Split:</strong> The platform operates on a 70% Creator / 30% Platform split. This split applies to the net revenue received from Mindful Coin redemptions.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-stone-900 mb-4 uppercase tracking-widest">4. User Conduct</h2>
            <p>
              Users agree not to:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Record, download, or redistribute the immersive content without explicit written permission.</li>
              <li>Attempt to scrape data or bypass our "Locked Experience" security measures.</li>
              <li>Use the platform for any illegal or unauthorized purposes.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-stone-900 mb-4 uppercase tracking-widest">5. Disclaimer of Warranties</h2>
            <p>
              Mindfully Yours provides atmospheric soundscapes and visuals for wellbeing purposes. We do not provide medical advice or guarantee specific therapeutic outcomes. The service is provided "as is" and "as available."
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-stone-900 mb-4 uppercase tracking-widest">6. Limitation of Liability</h2>
            <p>
              To the maximum extent permitted by law, Mindfully Yours shall not be liable for any indirect, incidental, or consequential damages resulting from your use of the platform.
            </p>
          </section>

          <p className="pt-8 text-xs text-stone-400 italic">Last Updated: April 19, 2026</p>
        </div>
      </div>
    </Layout>
  )
}
