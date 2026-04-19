import Mux from '@mux/mux-node'

const { Video } = new Mux(
  process.env.MUX_TOKEN_ID,
  process.env.MUX_TOKEN_SECRET
)

/**
 * Generates a Signed URL for a locked asset.
 * This should only be called AFTER verifying the user has spent a Mindful Coin.
 */
export function getSignedPlaybackUrl(playbackId) {
  const token = Mux.JWT.sign(playbackId, {
    keyId: process.env.MUX_SIGNING_KEY_ID,
    keySecret: process.env.MUX_SIGNING_KEY_PRIVATE_KEY,
    type: 'video',
    expiration: '1h' // Link expires in 1 hour
  })

  return `https://stream.mux.com/${playbackId}.m3u8?token=${token}`
}
