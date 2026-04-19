import { useState } from 'react'

export default function UnlockButton({ contentId, playbackId, currentCoins, onUnlocked }) {
  const [loading, setLoading] = useState(false)

  const handleUnlock = async () => {
    if (currentCoins < 1) {
      alert("Insufficient Mindful Coins")
      return
    }

    setLoading(true)
    try {
      const response = await fetch('/api/wallet/unlock', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: 'user-id-from-auth', // Replace with real Auth ID
          contentId,
          playbackId
        })
      })

      const data = await response.json()
      if (data.success) {
        onUnlocked(data.playbackUrl)
      } else {
        alert(data.error)
      }
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <button 
      onClick={handleUnlock}
      disabled={loading}
      className="px-8 py-4 bg-white text-black rounded-full font-bold uppercase tracking-widest hover:bg-stone-200 transition"
    >
      {loading ? 'Unlocking...' : 'Unlock with 1 Mindful Coin'}
    </button>
  )
}
