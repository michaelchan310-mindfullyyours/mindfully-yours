import Layout from '../components/Layout'
import Link from 'next/link'

export default function Home() {
  return (
    <Layout>
      {/* Hero Section */}
      <header className="h-screen flex items-center justify-center text-center relative overflow-hidden bg-stone-900">
        <div 
          className="absolute inset-0 z-0 opacity-60 bg-cover bg-center"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1506744038136-46273834b3fb?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80')" }}
        ></div>
        <div className="z-10 px-6">
          <h1 className="text-5xl md:text-7xl text-white mb-6 font-serif">Experience the World's Silence</h1>
          <p className="text-xl md:text-2xl text-white/90 font-light max-w-2xl mx-auto mb-10">
            Authentic soundscapes and living photos from local creators across the globe.
          </p>
          <div className="flex flex-col md:flex-row gap-4 justify-center">
            <Link href="/explore" className="px-10 py-4 bg-white text-stone-900 rounded-full font-semibold hover:bg-stone-100 transition shadow-xl">
              Start Your Journey
            </Link>
            <Link href="/creators" className="px-10 py-4 bg-transparent border border-white text-white rounded-full font-semibold hover:bg-white/10 transition">
              Join the Creators
            </Link>
          </div>
        </div>
        {/* Audio Control Hint */}
        <div className="absolute bottom-10 left-10 flex items-center space-x-3 text-white/70">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 animate-pulse" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
          </svg>
          <span className="text-xs uppercase tracking-widest">Ambient Sound: Icelandic Coast</span>
        </div>
      </header>

      {/* The Vision */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <span className="text-stone-400 text-xs uppercase tracking-[0.3em] mb-4 block">The Vision</span>
          <h2 className="text-4xl md:text-5xl mb-8 leading-tight font-serif">Connecting the world through the restorative power of nature.</h2>
          <p className="text-lg text-stone-600 font-light leading-relaxed">
            We gather content developers from every corner of the earth to share the raw beauty of their homes. From the rustle of Yunnan tea leaves to the profound silence of Omani deserts, we bring the world’s most peaceful moments to your screen and speakers.
          </p>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24 px-6 bg-stone-50 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
            <div className="text-center md:text-left">
              <div className="text-5xl font-light text-stone-200 mb-6">01</div>
              <h3 className="text-2xl font-bold mb-4">Discover the Map</h3>
              <p className="text-stone-500 font-light leading-relaxed">Explore a global grid of verified serene locations. Filter by mood, sound type, or geographic region.</p>
            </div>
            <div className="text-center md:text-left">
              <div className="text-5xl font-light text-stone-200 mb-6">02</div>
              <h3 className="text-2xl font-bold mb-4">Immerse Yourself</h3>
              <p className="text-stone-500 font-light leading-relaxed">Enter our full-screen immersive player featuring high-bitrate HDR visuals and spatial binaural audio.</p>
            </div>
            <div className="text-center md:text-left">
              <div className="text-5xl font-light text-stone-200 mb-6">03</div>
              <h3 className="text-2xl font-bold mb-4">Support Local</h3>
              <p className="text-stone-500 font-light leading-relaxed">Connect with the creator behind the content. Read the story of the place and support their work directly.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Founding Five Showcase */}
      <section className="py-24 px-6 bg-stone-50">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-end mb-16">
            <div>
              <span className="text-stone-400 text-xs uppercase tracking-[0.3em] mb-2 block">Pilot Phase</span>
              <h2 className="text-4xl font-bold font-serif">The Founding Five</h2>
            </div>
            <Link href="/explore" className="text-stone-500 border-b border-stone-300 pb-1 hover:text-stone-900 transition">
              View All Regions
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8">
            {[
              { name: 'Iceland', mood: 'Elemental & Primal', img: 'https://images.unsplash.com/photo-1504109586057-7a2ae83d1338?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', slug: 'iceland' },
              { name: 'Namibia', mood: 'Vast & Eternal', img: 'https://images.unsplash.com/photo-1473580044384-7ba9967e16a0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', slug: 'namibia' },
              { name: 'Peru', mood: 'Mystical & Lush', img: 'https://images.unsplash.com/photo-1526392060635-9d6019884377?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', slug: 'peru' },
              { name: 'China', mood: 'Serene & Cultural', img: 'https://images.unsplash.com/photo-1523733566447-739343940176?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', slug: 'china' },
              { name: 'Oman', mood: 'Silent & Majestic', img: 'https://images.unsplash.com/photo-1549410183-999321308a7f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', slug: 'oman' },
            ].map((region) => (
              <Link key={region.slug} href={`/player?region=${region.slug}`} className="group cursor-pointer">
                <div className="overflow-hidden rounded-2xl aspect-[3/4] mb-4 shadow-lg">
                  <img src={region.img} alt={region.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                </div>
                <h3 className="text-xl font-bold mb-1 font-serif">{region.name}</h3>
                <p className="text-stone-500 text-sm font-light">{region.mood}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Creator CTA */}
      <section className="py-32 px-6 bg-stone-900 text-white overflow-hidden relative">
        <div className="max-w-4xl mx-auto text-center z-10 relative">
          <h2 className="text-4xl md:text-6xl mb-8 font-serif">Share your world's serenity.</h2>
          <p className="text-xl text-stone-400 font-light mb-12">
            Are you a local content developer? Join our global network of Ambient Creators and help the world find its balance.
          </p>
          <Link href="/creators" className="px-12 py-5 bg-white text-stone-900 rounded-full font-bold hover:bg-stone-200 transition text-lg">
            Apply as an Ambient Creator
          </Link>
        </div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-stone-800 rounded-full blur-[100px] opacity-30 -mr-48 -mt-48"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-stone-800 rounded-full blur-[100px] opacity-30 -ml-48 -mb-48"></div>
      </section>
    </Layout>
  )
}
