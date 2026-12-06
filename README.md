<p align="center">
  <img src="icon.svg" width="96" alt="mello STUDIO logo"/>
</p>

<h1 align="center">mello STUDIO</h1>

<p align="center">
  <b>26 free creator tools for thumbnails, cutouts, captions, banners and more.</b><br/>
  Everything runs in your browser. Your files never leave your device.
</p>

<p align="center">
  <a href="https://mello-plum.vercel.app"><img src="https://img.shields.io/badge/Live%20demo-mello--plum.vercel.app-74e4ff?style=for-the-badge&logo=vercel&logoColor=white" alt="Live demo"/></a>
  <img src="https://img.shields.io/badge/PWA-installable-5a0fc8?style=for-the-badge&logo=pwa&logoColor=white" alt="PWA"/>
  <img src="https://img.shields.io/badge/Works-offline-2ea44f?style=for-the-badge" alt="Works offline"/>
  <img src="https://img.shields.io/badge/Uploads-none-black?style=for-the-badge" alt="No uploads"/>
</p>

<p align="center">
  <a href="https://mello-plum.vercel.app"><b>Open mello STUDIO →</b></a>
  &nbsp;·&nbsp;
  <a href="#features">Features</a>
  &nbsp;·&nbsp;
  <a href="#getting-started">Run locally</a>
  &nbsp;·&nbsp;
  <a href="https://github.com/Harishanandan07/mello/issues">Report a bug</a>
</p>

---

## Overview

mello STUDIO is a toolkit for YouTubers, streamers and social media creators. It covers the small jobs that usually mean juggling five different websites: making a thumbnail, cutting out a background, resizing for every platform, trimming a clip, adding captions.

It's a single static web app with no backend, no accounts and no uploads. Images, video and audio are processed on your own device with Canvas, WebAssembly and an AI model that ships with the app.

## Features

### YouTube and thumbnails
| Tool | What it does |
| --- | --- |
| **Thumbnail maker** | 1280×720 canvas with big outlined text, cutouts, arrows, circles and a safe-zone check |
| **A/B thumbnail compare** | Preview two thumbnails side by side in a YouTube-style feed before you pick one |
| **Banner maker** | Channel art and headers for YouTube, X, LinkedIn, Twitch and Facebook |

### Photo editing
| Tool | What it does |
| --- | --- |
| **Background remover** | AI cutouts of people, plus a plain-background mode for objects |
| **Image resizer** | Exact sizes for YouTube, Shorts, Instagram, LinkedIn and X |
| **Image compressor** | Smaller JPG and WebP files with a quality slider |
| **Crop to ratio** | Drag to frame 16:9, 9:16, 1:1, 4:5 or 3:1 crops |
| **Image converter** | Convert between JPG, PNG and WebP |
| **Watermark** | Stamp your handle or logo on any image |
| **Brightness and contrast** | Brighten, add contrast, warm up or fade a photo, with one-tap looks |
| **Blur a region** | Pixelate or blur faces, names and numbers |

### Social posts
| Tool | What it does |
| --- | --- |
| **Instagram templates** | Ready-sized Instagram post designs |
| **Collage maker** | 2 to 6 photos in a clean grid for posts and stories |
| **Reel cover maker** | 9:16 cover with guides for the grid crop and caption area |
| **Profile picture maker** | Round profile photo with a clean background and a ring |
| **Meme maker** | Classic top and bottom text, or a modern caption above the picture |

### Video and audio
| Tool | What it does |
| --- | --- |
| **Video trimmer** | Cut a video down to the part you want |
| **Video captions** | Write captions, burn them into the video, or export an SRT file |
| **Frame extractor** | Grab sharp full-size stills from any video |
| **Video to GIF** | Turn a short clip into a shareable GIF |
| **Audio trimmer** | Trim songs, voice notes or a video's sound, with fades |

### Design and documents
| Tool | What it does |
| --- | --- |
| **Colour palette** | Pick colours from any image and copy the hex codes |
| **Gradient generator** | Smooth gradient backgrounds with copyable CSS |
| **Contrast checker** | Check text readability against WCAG ratios, with a one-click fix |
| **Mockup maker** | Put a screenshot in a browser, laptop, phone or tablet frame |
| **Image to PDF** | Combine photos and screenshots into one PDF |

Every tool also shows a short creator tip, such as safe zones, file-size limits or readability targets.

## Highlights

- **Private by design.** No server, no uploads, no tracking. Files stay on your device.
- **On-device AI.** Background removal runs [MODNet](https://github.com/ZHKKKe/MODNet) through [ONNX Runtime Web](https://onnxruntime.ai/) (WASM + SIMD), served from `ai/`.
- **Installable and offline.** A web app manifest and service worker let you install mello like an app and keep using it with no connection.
- **Light and dark themes**, plus favourites and recently used tools for quick access.
- **Zero build step.** Plain HTML, CSS and JavaScript. Open it and it runs.

## Tech stack

| Area | Technology |
| --- | --- |
| App | Vanilla HTML, CSS, JavaScript (single `index.html`) |
| Graphics | HTML Canvas 2D |
| AI | MODNet (quantized ONNX) + ONNX Runtime Web |
| Video and audio | MediaRecorder, Web Audio API |
| GIF encoding | [gifenc](https://github.com/mattdesl/gifenc) |
| Offline | Service Worker + Cache Storage, Web App Manifest |

## Getting started

There's nothing to install or build. You just need a local web server, because service workers and WASM don't work from `file://`.

```bash
git clone https://github.com/Harishanandan07/mello.git
cd mello

# any static server works, for example:
python -m http.server 8000
# or
npx serve .
```

Then open <http://localhost:8000>.

## Deployment

mello is a static site, so it deploys to any static host as-is. The live version runs on Vercel at **<https://mello-plum.vercel.app>**, and every push to `main` redeploys it automatically.

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2FHarishanandan07%2Fmello)

**Vercel (manual)**
1. Import the repo at [vercel.com/new](https://vercel.com/new).
2. Framework preset: **Other**. Leave the build command and output directory empty.
3. Deploy.

The same goes for Netlify, Cloudflare Pages and GitHub Pages: point them at the repo root, with no build step.

## Project structure

```
mello/
├── index.html              # the whole app: UI, styles and all 26 tools
├── sw.js                   # service worker: offline cache, cache-first AI files
├── manifest.webmanifest    # PWA metadata (name, colours, icon)
├── icon.svg                # app icon
└── ai/
    ├── model_quantized.onnx        # MODNet portrait matting model
    ├── ort.wasm.min.js             # ONNX Runtime Web
    ├── ort-wasm-simd-threaded.mjs
    └── ort-wasm-simd-threaded.wasm
```

## How caching works

- **The app** is fetched from the network first, so updates show up straight away, with the cache as a fallback when offline.
- **AI files** (about 18 MB) are cached on first use and then always served from the cache, since they never change.
- **Fonts** use stale-while-revalidate, so text looks right offline.

## Acknowledgements

- [MODNet](https://github.com/ZHKKKe/MODNet): portrait matting model (Apache-2.0)
- [ONNX Runtime Web](https://github.com/microsoft/onnxruntime): in-browser inference (MIT)
- [gifenc](https://github.com/mattdesl/gifenc): GIF encoder (MIT)

## License

No license has been chosen yet, so all rights are reserved by the author. Open an issue if you'd like to use the code.

---

<p align="center">Built by <a href="https://github.com/Harishanandan07">Harishanandan07</a></p>
