import Layout from '../components/Layout'

export default function Creators() {
  return (
    <Layout>
      <div className="pt-32 pb-24 px-6 max-w-4xl mx-auto text-center">
        <h1 className="text-5xl font-serif mb-8">Join the Collective</h1>
        <p className="text-xl text-stone-600 font-light leading-relaxed mb-12">
          Are you a photographer, sound recordist, or local guide with a passion for your home's serenity? We are looking for Ambient Creators to join our founding network.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
          <div className="p-8 border border-stone-200 rounded-3xl">
            <h3 className="text-xl font-bold mb-4 font-serif">70% Revenue Share</h3>
            <p className="text-stone-500 font-light">Receive the majority of every unlock. We believe in supporting local talent directly.</p>
          </div>
          <div className="p-8 border border-stone-200 rounded-3xl">
            <h3 className="text-xl font-bold mb-4 font-serif">Global Exposure</h3>
            <p className="text-stone-500 font-light">Showcase your work to a worldwide audience of wellness seekers.</p>
          </div>
        </div>
        <button className="mt-16 px-12 py-5 bg-stone-900 text-white rounded-full font-bold hover:bg-stone-700 transition text-lg">
          Apply Now
        </button>
      </div>
    </Layout>
  )
}
