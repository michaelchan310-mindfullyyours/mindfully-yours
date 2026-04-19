import Link from 'next/link'

export default function Layout({ children }) {
  return (
    <div className="min-h-screen bg-stone-50 text-stone-900 font-sans">
      <nav className="fixed w-full z-50 bg-white/80 backdrop-blur-md border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <Link href="/" className="text-2xl font-bold tracking-tighter text-stone-800 uppercase">
            MINDFULLY <span className="font-light italic text-stone-500">YOURS</span>
          </Link>
          <div className="hidden md:flex space-x-8 text-sm font-medium uppercase tracking-widest text-stone-600">
            <Link href="/about" className="hover:text-stone-900 transition">About</Link>
            <Link href="/explore" className="hover:text-stone-900 transition">Explore</Link>
            <Link href="/creators" className="hover:text-stone-900 transition">Creators</Link>
            <Link href="/contact" className="hover:text-stone-900 transition">Contact</Link>
            <Link href="/explore" className="px-6 py-2 bg-stone-900 text-white rounded-full hover:bg-stone-700 transition">
              Get Started
            </Link>
          </div>
        </div>
      </nav>
      <main>
        {children}
      </main>
      <footer className="py-24 px-6 bg-stone-50 border-t border-stone-200">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-20">
            <div className="col-span-2">
              <div className="text-2xl font-bold mb-6">MINDFULLY <span className="font-light italic text-stone-500">YOURS</span></div>
              <p className="text-stone-500 font-light max-w-sm leading-relaxed">
                Experience the world's most peaceful landscapes through the eyes and ears of those who call them home.
              </p>
            </div>
            <div>
              <h4 className="text-xs uppercase tracking-widest font-bold mb-6">Platform</h4>
              <ul className="space-y-4 text-stone-500 text-sm font-light">
                <li><Link href="/about" className="hover:text-stone-900 transition">Our Mission</Link></li>
                <li><Link href="/explore" className="hover:text-stone-900 transition">Explore Maps</Link></li>
                <li><Link href="/creators" className="hover:text-stone-900 transition">Become a Creator</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-xs uppercase tracking-widest font-bold mb-6">Newsletter</h4>
              <p className="text-xs text-stone-400 mb-4 tracking-widest">STAY SERENE</p>
              <div className="flex">
                <input type="email" placeholder="Your email" className="bg-white border border-stone-200 px-4 py-2 rounded-l-lg text-sm w-full focus:outline-none focus:border-stone-400 transition" />
                <button className="bg-stone-900 text-white px-4 py-2 rounded-r-lg text-sm hover:bg-stone-700 transition">Join</button>
              </div>
            </div>
          </div>
          <div className="pt-10 border-t border-stone-200 flex flex-col md:flex-row justify-between items-center text-stone-400 text-[10px] uppercase tracking-[0.3em]">
            <div className="flex space-x-12 mb-6 md:mb-0">
              <Link href="/privacy" className="hover:text-stone-900 transition">Privacy</Link>
              <Link href="/terms" className="hover:text-stone-900 transition">Terms</Link>
              <Link href="/contact" className="hover:text-stone-900 transition">Contact</Link>
            </div>
            <p>&copy; 2026 MINDFULLY YOURS. ALL RIGHTS RESERVED.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
ULLY YOURS. ALL RIGHTS RESERVED.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
