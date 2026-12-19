# V12 Web Object Detection

Real-time browser-based object detection web application powered by **YOLOv8n (TensorFlow.js)** and **DeepSeek AI**, featuring a 25-class knowledge base, theme switching, bounding-box styling, and offline Service Worker caching.

## Live Demo

- GitHub Pages: https://pengxiangwang0118.github.io/web-object-detection/

## Files

- `index.html`: Single-page web application with webcam/image detection UI and AI integration.
- `knowledge_base.json`: 25-class object knowledge base consumed by the UI.
- `sw.js`: Service Worker for offline asset and model caching.
- `models/yolov8n_web_model/`: Local TensorFlow.js model and weight shards.
- `MODEL_NOTICES.md`: Attribution and model license information.

## Usage

Open the demo over HTTPS or serve this directory from `localhost`. On the first online visit, the service worker caches the app, model, and an available TensorFlow.js CDN for later offline use. Offline availability depends on browser storage and a completed initial cache; DeepSeek analysis and QR-code generation require an internet connection.

The optional DeepSeek API key is stored in the browser. AI requests send the key and the selected image to DeepSeek; only provide a key and images you intend to send to that service.

## Model License

The imported model's metadata identifies it as an Ultralytics YOLOv8n model under GPL-3.0. See [MODEL_NOTICES.md](MODEL_NOTICES.md) and the included model license text.
