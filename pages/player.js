import { useState, useEffect } from 'react'
import { useRouter } from 'next/router'
import Link from 'next/link'
import { ChevronLeft, Share2, Heart, Play, Pause, Clock, Volume2 } from 'lucide-react'

const regions = {
  iceland: {
    title: 'Skógafoss Mist',
    img: 'https://images.unsplash.com/photo-1504109586057-7a2ae83d1338?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80',
    story: 'Captured in the golden hour, where the mist of the waterfall meets the primal earth. The sound is a low-frequency hum that grounds the soul.',
    creator: 'Elena Frost'
  },
  namibia: {
    title: 'Sossusvlei Sands',
    img: 'https://images.unsplash.com/photo-1473580044384-7ba9967e16a0?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80',
    story: 'The sound of sand shifting against sand. A rhythmic, abrasive yet soothing whisper that speaks of eternity and silence.',
    creator: 'Kofi Abara'
  },
  peru: {
    title: 'Sacred Valley Stream',
    img: 'https://images.unsplash.com/photo-1526392060635-9d6019884377?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80',
    story: 'Flowing from the Andean peaks, this stream carries the memory of the mountains. Its bubbling is the heartbeat of the valley.',
    creator: 'Sofia Mendez'
  },
  china: {
    title: 'Shangri-La Chimes',
    img: 'https://images.unsplash.com/photo-1523733566447-739343940176?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80',
    story: 'The wind catching the ritual chimes of the mountain monastery. A sacred intersection of nature and culture.',
    creator: 'Li Wei'
  },
  oman: {
    title: 'Jabal Akhdar Silence',
    img: 'https://images.unsplash.com/photo-1549410183-999321308a7f?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80',
    story: 'In the heart of the Green Mountain, the silence is so heavy it feels like a physical presence. Perfect for deep meditation.',
    creator: 'Ahmed Al-Said'
  }
};

export default function Player() {
  const router = useRouter()
  const { region } = router.query
  const [data, setData] = useState(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [isUnlocked, setIsUnlocked] = useState(false)
  const [coins, setCoins] = useState(12)
  const [showTimer, setShowTimer] = useState(false)
  const [activeTimer, setActiveTimer] = useState(null)

  useEffect(() => {
    if (region && regions[region]) {
      setData(regions[region])
    } else {
      setData(regions.iceland)
    }
  }, [region])

  if (!data) return null

  const handleUnlock = () => {
    if (coins > 0) {
      setCoins(coins - 1)
      setIsUnlocked(true)
      alert('Experience Unlocked! You now have permanent access to this content.')
    } else {
      alert('Insufficient Mindful Coins.')
    }
  }

  return (
    <div className="fixed inset-0 bg-black text-white overflow-hidden">
      {/* Background with Blur for Locked State */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center transition-all duration-1000"
        style={{ 
          backgroundImage: `url('${data.img}')`,
          filter: isUnlocked ? 'none' : 'blur(20px)'
        }}
      ></div>
      <div className="absolute inset-0 z-0 bg-radial-gradient from-transparent to-black/50 pointer-events-none"></div>

      {/* Top Nav */}
      <nav className="fixed top-0 w-full z-20 px-10 py-8 flex justify-between items-center bg-gradient-to-b from-black/50 to-transparent">
        <div className="flex items-center space-x-8">
          <div className="hidden lg:flex items-center space-x-3 bg-white/10 backdrop-blur-xl px-5 py-2 rounded-full border border-white/10">
            <span className="text-[10px] uppercase tracking-[0.2em] font-bold">{coins} Mindful Coins</span>
          </div>
          <Link href="/explore" className="flex items-center space-x-2 text-white/70 hover:text-white transition group">
            <ChevronLeft className="h-5 w-5 group-hover:-translate-x-1 transition" />
            <span className="text-xs uppercase tracking-[0.2em]">Back</span>
          </Link>
        </div>
        <div className="text-center">
          <h1 className="text-3xl font-bold tracking-tight font-serif">{data.title}</h1>
          <p className="text-xs uppercase tracking-[0.4em] text-white/60 mt-1">Founding Five Collection</p>
        </div>
        <div className="flex space-x-6 text-white/70">
          <button className="hover:text-white transition"><Share2 className="h-5 w-5" /></button>
          <button className="hover:text-white transition"><Heart className="h-5 w-5" /></button>
        </div>
      </nav>

      {/* Side Info */}
      <div className="fixed left-10 top-1/2 -translate-y-1/2 z-20 space-y-12">
        <div className="rotate-180" style={{ writingMode: 'vertical-rl' }}>
          <p className="text-xs uppercase tracking-[0.5em] text-white/40">The Story of the Place</p>
        </div>
        <div className="max-w-xs space-y-6">
          <div className="bg-white/10 backdrop-blur-md border border-white/20 p-8 rounded-3xl mb-6">
            <p className="text-sm font-light leading-relaxed text-white/80">{data.story}</p>
            <div className="mt-8 pt-8 border-t border-white/10 flex items-center space-x-4">
              <div className="w-10 h-10 rounded-full bg-stone-700"></div>
              <div>
                <p className="text-[10px] uppercase tracking-widest text-white/40">Ambient Creator</p>
                <p className="text-xs font-bold">{data.creator}</p>
              </div>
            </div>
          </div>
          
          {!isUnlocked ? (
            <div className="space-y-4">
              <button 
                onClick={handleUnlock}
                className="w-full py-5 bg-white text-stone-900 rounded-full text-xs uppercase tracking-[0.3em] hover:bg-stone-200 transition duration-500 font-bold shadow-2xl flex items-center justify-center space-x-3"
              >
                <span>Unlock with 1 Mindful Coin</span>
              </button>
              <p className="text-[9px] text-center uppercase tracking-widest text-white/40 italic">70% goes directly to the creator.</p>
            </div>
          ) : (
            <button className="w-full py-4 bg-white/10 backdrop-blur-md border border-white/20 rounded-full text-xs uppercase tracking-[0.2em] hover:bg-white hover:text-black transition duration-500 font-bold">
              Support Creator
            </button>
          )}
        </div>
      </div>

      {/* Media Controls */}
      <div className="fixed bottom-10 left-1/2 -translate-x-1/2 z-10 w-90% max-w-3xl">
        <div className="bg-white/10 backdrop-blur-md border border-white/20 px-10 py-6 rounded-full flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="flex space-x-1 items-end h-4">
              <div className="w-1 bg-white/40 animate-pulse h-2"></div>
              <div className="w-1 bg-white/60 animate-pulse h-4"></div>
              <div className="w-1 bg-white/40 animate-pulse h-3"></div>
            </div>
            <span className="text-[10px] uppercase tracking-widest text-white/60">Spatial Audio Active</span>
          </div>

          <button 
            onClick={() => setIsPlaying(!isPlaying)}
            className="w-16 h-16 bg-white rounded-full flex items-center justify-center text-black shadow-2xl hover:scale-105 transition"
          >
            {isPlaying ? <Pause className="h-8 w-8" /> : <Play className="h-8 w-8 ml-1" />}
          </button>

          <div className="flex items-center space-x-6">
            <div className="relative">
              <button 
                onClick={() => setShowTimer(!showTimer)}
                className="text-white/60 hover:text-white transition flex items-center space-x-2"
              >
                <Clock className="h-5 w-5" />
                <span className="text-[10px] uppercase tracking-widest hidden md:block">
                  {activeTimer ? `${activeTimer}m` : 'Timer'}
                </span>
              </button>
              {showTimer && (
                <div className="absolute bottom-12 right-0 bg-stone-900 border border-white/10 p-4 rounded-2xl w-40 space-y-2">
                  {[15, 30, 60].map(m => (
                    <button 
                      key={m} 
                      onClick={() => { setActiveTimer(m); setShowTimer(false); }}
                      className="w-full text-left text-xs text-white/60 hover:text-white py-1"
                    >
                      {m} Minutes
                    </button>
                  ))}
                  <button 
                    onClick={() => { setActiveTimer(null); setShowTimer(false); }}
                    className="w-full text-left text-xs text-white/40 border-t border-white/10 pt-2"
                  >
                    Cancel
                  </button>
                </div>
              )}
            </div>
            <div className="flex items-center space-x-3">
              <Volume2 className="h-5 w-5 text-white/60" />
              <div className="w-24 h-1 bg-white/20 rounded-full relative overflow-hidden">
                <div className="absolute inset-0 bg-white w-2/3"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
