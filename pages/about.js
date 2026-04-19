import Layout from '../components/Layout'

export default function About() {
  return (
    <Layout>
      <div className="pt-32 pb-24 px-6 max-w-4xl mx-auto">
        <h1 className="text-5xl font-serif mb-8 text-center">Our Mission</h1>
        <p className="text-xl text-stone-600 font-light leading-relaxed mb-8">
          Mindfully Yours was born from a simple observation: the world is getting louder, but the places of true silence still exist. Our mission is to bridge the gap between people seeking stillness and the local creators who live in the world's most peaceful landscapes.
        </p>
        <div className="bg-stone-100 p-12 rounded-3xl mb-12">
          <h2 className="text-2xl font-bold mb-4 font-serif">Mindfully Yours, Personally Delivered</h2>
          <p className="text-stone-500 font-light italic">
            "We believe that experiencing a distant landscape's authentic sound and light can restore balance to the modern mind."
          </p>
        </div>
      </div>
    </Layout>
  )
}
