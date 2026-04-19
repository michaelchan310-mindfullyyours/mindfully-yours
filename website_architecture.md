# Website Information Architecture (Sitemap) & User Flow

## 1. Sitemap

- **Home (`/`)**: 
  - **Hero Section**: Full-screen immersive "Living Photo" and Soundscape from a random pilot region.
  - **The Vision**: Brief text about "Connecting the World through Serenity."
  - **Founding Five Showcase**: Featured content from Iceland, Namibia, Peru, China, and Oman.
  - **How it Works**: Info for both "Experience Seekers" and "Ambient Creators."
  - **Call to Action (CTA)**: "Start Exploring" vs. "Become a Creator."
- **Explore (`/explore`)**:
  - **Interactive Global Map**: Pins for all verified content.
  - **Filters**: Mood, Region, Sound Type (e.g., Water, Wind, Cultural).
- **Creator Portal (`/creators`)**:
  - **Why Join?**: Benefits and impact.
  - **Guidelines**: Technical standards for Submission.
  - **Apply to Pilot**: Simple application form for the Founding Five phase.
- **Experience Player (`/play/[content-id]`)**:
  - **Fullscreen Media Player**: High-res visual with layered binaural audio.
  - **Creator Attribution**: Meet the creator and read the "Story of the Place."
  - **Tip/Support Creator**: Direct integration with Stripe.

## 2. Core User Flow

### A. The Experience Seeker
1. Lands on **Home** -> Impressed by Hero "Living Photo" and Sound.
2. Clicks **"Start Exploring"** -> Lands on **Explore Map**.
3. Selects **Iceland Waterfall** pin -> Enters **Experience Player**.
4. Enjoys content -> Optionally **Tips Creator** or Shares.

### B. The Ambient Creator
1. Lands on **Home** -> Interested in sharing their local beauty.
2. Clicks **"Become a Creator"** -> Lands on **Creator Portal**.
3. Reads **Guidelines** -> Clicks **"Apply to Pilot"**.
4. Fills out form -> Submitted for Review.
