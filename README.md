# Web Object Detection (V12)

[![Live Demo](https://img.shields.io/badge/Demo-GitHub%20Pages-success)](https://pengxiangwang0118.github.io/web-object-detection/)
[![TensorFlow.js](https://img.shields.io/badge/TensorFlow.js-4.10.0-FF6F00?logo=tensorflow&logoColor=white)](https://www.tensorflow.org/js)
[![Model](https://img.shields.io/badge/Model-YOLOv8n%20(COCO%2080)-00ADD8)](models/yolov8n_web_model/metadata.yaml)

A zero-backend, browser-based object detection Progressive Web App (PWA) powered by a vendored **Ultralytics YOLOv8n (TensorFlow.js)** model, offline **Service Worker** caching, a 25-class local knowledge base, Web Speech API readout, and optional **DeepSeek AI** visual analysis.

**Live Demo:** https://pengxiangwang0118.github.io/web-object-detection/

## Table of Contents

- [Key Features](#key-features)
- [Model Specifications](#model-specifications)
- [Repository Layout](#repository-layout)
- [Inference & Caching Architecture](#inference--caching-architecture)
- [Local Development](#local-development)
- [DeepSeek AI & Privacy](#deepseek-ai--privacy)
- [Browser Compatibility & Deployment](#browser-compatibility--deployment)
- [Model License & Notices](#model-license--notices)

## Key Features

- **Client-Side Real-Time Inference:** Runs YOLOv8n directly in the browser via TensorFlow.js (`@tensorflow/tfjs@4.10.0`) on webcam streams (`getUserMedia`) and uploaded images with Non-Maximum Suppression (NMS) post-processing.
- **Offline-Ready PWA Caching (`sw.js`):** Pre-caches the application shell, local knowledge base, all YOLOv8n weight shards, and an available TensorFlow.js CDN bundle (`jsDelivr`, `unpkg`, or `cdnjs`) inside cache `web-object-detection-v2`.
- **25-Class Local Knowledge Base (`knowledge_base.json`):** Provides structured entries (`title`, `sub`, `desc`) for 25 common classes: `person`, `bicycle`, `car`, `motorcycle`, `bus`, `truck`, `boat`, `bird`, `cat`, `dog`, `horse`, `cow`, `elephant`, `chair`, `couch`, `tv`, `laptop`, `keyboard`, `cell phone`, `bottle`, `cup`, `book`, `clock`, `umbrella`, and `backpack`.
- **Voice Readout & UI Controls:** Includes Web Speech API (`speechSynthesis`) narration, light/dark theme switching (`data-theme`), customizable bounding-box styles (`boxStyle`), and QR-code sharing helpers.
- **Optional DeepSeek AI Analysis:** Supports direct browser-to-API requests to `https://api.deepseek.com/chat/completions` (`deepseek-flash`) when the user provides their own API key.

## Model Specifications

Verified from `models/yolov8n_web_model/metadata.yaml`:

| Property | Value |
| :--- | :--- |
| Architecture | Ultralytics YOLOv8n (`v8.0.57`) |
| Task | Object Detection (`detect`) |
| Input Size | `640 × 640` (`batch: 1`, `stride: 32`) |
| Classes | 80 COCO classes (`0: person` … `79: toothbrush`) |
| Format | TensorFlow.js (`model.json` + 4 binary shards, ~12.8 MB) |
| Model License | GPL-3.0 (`models/yolov8n_web_model/LICENSE.GPL-3.0.txt`) |

## Repository Layout

```text
web-object-detection/
├── README.md
├── MODEL_NOTICES.md                     # Attribution & MIT/GPL-3.0 notices
├── index.html                           # Single-page UI, TF.js pipeline & DeepSeek client
├── knowledge_base.json                  # 25-class structured object reference
├── sw.js                                # Service Worker (cache: web-object-detection-v2)
├── .gitattributes
└── models/
    └── yolov8n_web_model/
        ├── .gitkeep
        ├── model.json                   # TF.js graph topology
        ├── group1-shard1of4.bin         # Weight shard 1 (4.19 MB)
        ├── group1-shard2of4.bin         # Weight shard 2 (4.19 MB)
        ├── group1-shard3of4.bin         # Weight shard 3 (4.19 MB)
        ├── group1-shard4of4.bin         # Weight shard 4 (0.19 MB)
        ├── metadata.yaml                # Input dimensions, stride & 80 COCO class names
        └── LICENSE.GPL-3.0.txt          # Full GPL-3.0 license text for the model weights
```

## Inference & Caching Architecture

1. **Asset & Model Loading:** On first online load, `sw.js` registers against the current scope (supporting GitHub Pages subpath hosting), fetches all local assets (`./`, `./index.html`, `./knowledge_base.json`, `model.json`, and all 4 shards), and caches the first reachable TensorFlow.js 4.10.0 CDN script with a 12-second abort timeout per mirror.
2. **Fetch Strategy:** Navigation requests use **network-first** caching so updates propagate when online; local model shards, JSON data, and CDN scripts use **cache-first** lookup for low-latency offline startup.
3. **Detection Pipeline (`index.html`):** Webcam frames or uploaded images are preprocessed to `640 × 640`, executed through the local `models/yolov8n_web_model/model.json` graph, filtered with NMS, drawn onto an overlay canvas using the selected `boxStyle`, and optionally enriched by `knowledge_base.json` cards or `speechSynthesis` audio.

## Local Development

Serve the repository over HTTP (or HTTPS for mobile webcam access). Opening `index.html` directly via `file://` blocks Service Worker registration and `fetch()` calls for `model.json`.

**Using Python 3:**

```bash
git clone https://github.com/pengxiangwang0118/web-object-detection.git
cd web-object-detection
python3 -m http.server 8000
# Open http://localhost:8000
```

**Using Node.js:**

```bash
npx serve .
```

## DeepSeek AI & Privacy

- Standard object detection, bounding-box rendering, knowledge-base lookups, and speech readout execute **100% locally in the browser** without transmitting camera frames to any backend server.
- DeepSeek AI analysis is **optional**. Entering a DeepSeek API key stores it in browser `localStorage`; triggering an AI analysis request sends the selected image and key directly from your browser to `https://api.deepseek.com/chat/completions`. Only configure a key and send images you intend to share with DeepSeek.

## Browser Compatibility & Deployment

- **Browser Requirements:** Modern Chromium, Firefox, or Safari with WebGL/Canvas support, `getUserMedia` camera permissions (HTTPS or `localhost` required), and Service Worker support for offline mode.
- **Offline Caveat:** Offline availability depends on browser storage quotas and completing one online visit so `sw.js` finishes caching all shards and TensorFlow.js. DeepSeek analysis and QR-code generation require an active internet connection.
- **GitHub Pages Deployment:** Configured to serve directly from the `master` branch root (`/`) at `https://pengxiangwang0118.github.io/web-object-detection/`. All asset paths in `sw.js` and `index.html` are relative so subpath hosting works cleanly.

## Model License & Notices

The vendored YOLOv8n model weights and metadata originate from **Ultralytics** under **GPL-3.0** (`models/yolov8n_web_model/LICENSE.GPL-3.0.txt`). Additional copyright and attribution notices preserved from the archived `object-detection` repository are documented in [MODEL_NOTICES.md](MODEL_NOTICES.md).
