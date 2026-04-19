import Layout from '../components/Layout'
import Link from 'next/link'
import { useState } from 'react'

export default function Explore() {
  const [coins] = useState(12) // Mock balance for UI

  const regions = [
    { id: 'iceland', title: 'Skógafoss Mist', mood: 'The eternal roar of the primal North.', category: 'Water', region: 'Iceland', img: 'https://images.unsplash.com/photo-1504109586057-7a2ae83d1338?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80', badge: 'Soundscape + HDR' },
    { id: 'namibia', title: 'Sossusvlei Sands', mood: 'Where the desert wind whispers to the sky.', category: 'Wind', region: 'Namibia', img: 'https://images.unsplash.com/photo-1473580044384-7ba9967e16a0?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80', badge: 'Binaural Audio' },
    { id: 'peru', title: 'Sacred Valley Stream', mood: 'The rhythmic pulse of the high Andes.', category: 'Water', region: 'Peru', img: 'https://images.unsplash.com/photo-1526392060635-9d6019884377?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80', badge: '4K Living Photo' },
    { id: 'china', title: 'Shangri-La Chimes', mood: 'The soft echo of ancient serenity.', category: 'Culture', region: 'China', img: 'https://images.unsplash.com/photo-1523733566447-739343940176?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80', badge: 'Ambient Culture' },
    { id: 'oman', title: 'Jabal Akhdar Silence', mood: 'The profound stillness of the stone giants.', category: 'Silence', region: 'Oman', img: 'https://images.unsplash.com/photo-1549410183-999321308a7f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80', badge: 'Deep Silence' },
  ]

  return (
    <Layout>
      {/* Coin Balance Nav Addition */}
      <div className="fixed top-4 right-44 z-[60] hidden md:flex items-center space-x-4">
        <div className="flex flex-col items-end">
          <span className="text-[10px] font-bold text-stone-900 tracking-widest uppercase">{coins} MINDFUL COINS</span>
          <Link href="/wallet" className="text-[9px] text-stone-400 hover:text-stone-600 underline uppercase tracking-tighter">Buy More</Link>
        </div>
      </div>

      {/* Header */}
      <header className="pt-32 pb-16 px-6 bg-white border-b border-stone-100">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-5xl md:text-6xl mb-4 font-serif">Explore the World</h1>
          <p className="text-xl text-stone-500 font-light max-w-2xl">
            Browse immersive content from our founding creators. Filter by mood or region to find your perfect state of serenity.
          </p>
          
          {/* Filters */}
          <div className="mt-12 flex flex-wrap gap-4">
            <button className="px-6 py-2 bg-stone-900 text-white rounded-full text-xs uppercase tracking-widest">All Regions</button>
            {['Iceland', 'Namibia', 'Peru', 'China', 'Oman'].map(r => (
              <button key={r} className="px-6 py-2 bg-white border border-stone-200 text-stone-600 rounded-full text-xs uppercase tracking-widest hover:border-stone-400 transition">
                {r}
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* Grid Content */}
      <main className="py-16 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {regions.map((item) => (
            <Link key={item.id} href={`/player?region=${item.id}`} className="group cursor-pointer">
              <div className="relative overflow-hidden rounded-3xl aspect-video mb-6 shadow-xl">
                <img src={item.img} alt={item.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-all"></div>
                <div className="absolute bottom-6 left-6 text-white">
                  <span className="text-[10px] uppercase tracking-[0.2em] bg-white/20 px-3 py-1 rounded-full backdrop-blur-sm">
                    {item.badge}
                  </span>
                </div>
              </div>
              <h3 className="text-2xl font-bold mb-2 font-serif">{item.title}</h3>
              <p className="text-stone-500 font-light italic mb-4">"{item.mood}"</p>
              <div className="flex items-center space-x-2 text-xs uppercase tracking-widest text-stone-400">
                <span>{item.region}</span>
                <span>•</span>
                <span>{item.category}</span>
              </div>
            </Link>
          ))}
        </div>
      </main>
    </Layout>
  )
}
