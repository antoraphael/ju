# Juliana's Little Christmas World

A playful Christmas surprise built with React, Vite and Framer Motion.

## Run locally
1. Install Node.js (LTS).
2. In this folder run `npm install`.
3. Run `npm run dev` and open the local URL shown.
4. Run `npm run build` to create the deployable `dist` folder.

## Add your own media
Put files in these exact locations:
- `public/photos/photo-1.jpg` through `photo-4.jpg`
- `public/photos/favourite.jpg`
- `public/media/christmas-song.mp3` (background music)
- `public/media/voice-message.mp3` (your own recorded message)
- `public/media/memory-video.mp4` (optional video)

Replace the sample letter in `src/main.jsx` in the `letter` constant. The text-to-speech button reads that exact letter. Background music pauses when the read-aloud or voice message starts. Browsers generally require a user tap before music can start.

## Free hosting
Run `npm run build`, then upload the generated `dist` folder to https://app.netlify.com/drop or deploy the repository to https://vercel.com/new. Use the resulting public URL in your Abeto gift message.

Use music and photos/videos you own or have permission to share. Avoid placing private voice recordings or personal images on a public URL unless you're comfortable with anyone who has the link accessing them.
