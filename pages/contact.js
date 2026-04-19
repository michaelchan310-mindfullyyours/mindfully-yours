import Layout from '../components/Layout'

export default function Contact() {
  return (
    <Layout>
      <div className="pt-32 pb-24 px-6 max-w-lg mx-auto">
        <h1 className="text-5xl font-serif mb-8 text-center">Reach Out</h1>
        <form className="space-y-6">
          <div>
            <label className="block text-xs uppercase tracking-widest text-stone-400 mb-2">Name</label>
            <input type="text" className="w-full bg-white border border-stone-200 px-4 py-3 rounded-lg focus:outline-none focus:border-stone-900" />
          </div>
          <div>
            <label className="block text-xs uppercase tracking-widest text-stone-400 mb-2">Email</label>
            <input type="email" className="w-full bg-white border border-stone-200 px-4 py-3 rounded-lg focus:outline-none focus:border-stone-900" />
          </div>
          <div>
            <label className="block text-xs uppercase tracking-widest text-stone-400 mb-2">Message</label>
            <textarea rows="5" className="w-full bg-white border border-stone-200 px-4 py-3 rounded-lg focus:outline-none focus:border-stone-900"></textarea>
          </div>
          <button className="w-full py-4 bg-stone-900 text-white rounded-lg font-bold hover:bg-stone-700 transition">Send Message</button>
        </form>
      </div>
    </Layout>
  )
}
