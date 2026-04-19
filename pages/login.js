import Layout from '../components/Layout'
import { useState } from 'react'

export default function Login() {
  const [email, setEmail] = useState('')

  const handleLogin = (e) => {
    e.preventDefault()
    alert('This would trigger Supabase Auth for: ' + email)
  }

  const handleGoogleLogin = () => {
    alert('This would trigger Supabase Google OAuth login.')
  }

  return (
    <Layout>
      <div className="pt-40 pb-24 px-6 max-w-md mx-auto">
        <div className="bg-white p-10 rounded-3xl shadow-xl border border-stone-100 text-center">
          <h1 className="text-3xl font-serif mb-2">Welcome Back</h1>
          <p className="text-stone-400 text-sm font-light mb-10 uppercase tracking-widest">Sign in to your serenity</p>
          
          <form onSubmit={handleLogin} className="space-y-4 text-left">
            <div>
              <label className="block text-[10px] uppercase tracking-widest text-stone-400 mb-2 px-1">Email Address</label>
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full bg-stone-50 border border-stone-200 px-5 py-4 rounded-2xl focus:outline-none focus:border-stone-900 transition"
                required
              />
            </div>
            <button className="w-full py-4 bg-stone-900 text-white rounded-2xl font-bold hover:bg-stone-700 transition shadow-lg">
              Continue with Email
            </button>
          </form>

          <div className="my-8 flex items-center">
            <div className="flex-1 border-t border-stone-100"></div>
            <span className="px-4 text-[10px] text-stone-300 uppercase tracking-widest">or</span>
            <div className="flex-1 border-t border-stone-100"></div>
          </div>

          <button 
            onClick={handleGoogleLogin}
            className="w-full py-4 bg-white border border-stone-200 text-stone-900 rounded-2xl font-bold hover:bg-stone-50 transition flex items-center justify-center space-x-3"
          >
            <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" alt="Google" className="h-5 w-5" />
            <span>Sign in with Google</span>
          </button>

          <p className="mt-10 text-[10px] text-stone-400 uppercase tracking-[0.2em] leading-relaxed">
            By signing in, you agree to our <br />
            <a href="/terms" className="underline hover:text-stone-600">Terms</a> and <a href="/privacy" className="underline hover:text-stone-600">Privacy Policy</a>
          </p>
        </div>
      </div>
    </Layout>
  )
}
