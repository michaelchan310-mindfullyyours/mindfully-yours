import { getServiceSupabase } from '../../../backend/supabaseClient'
import { getSignedPlaybackUrl } from '../../../backend/muxService'

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' })

  const { userId, contentId, playbackId } = req.body
  const supabase = getServiceSupabase()

  try {
    // 1. Process the coin deduction and grant access in the DB
    // This calls the stored procedure I wrote earlier
    const { error: unlockError } = await supabase.rpc('process_unlock', {
      p_user_id: userId,
      p_content_id: contentId
    })

    if (unlockError) {
      return res.status(400).json({ error: unlockError.message })
    }

    // 2. Generate the secure Mux playback URL
    const signedUrl = getSignedPlaybackUrl(playbackId)

    return res.status(200).json({ 
      success: true, 
      playbackUrl: signedUrl 
    })
  } catch (error) {
    console.error('Unlock error:', error)
    return res.status(500).json({ error: 'Internal server error' })
  }
}
