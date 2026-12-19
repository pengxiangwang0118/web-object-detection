# V12 Web Object Detection

Real-time browser-based object detection web application powered by **YOLOv8n (TensorFlow.js)** and **DeepSeek AI**, featuring a 25-class knowledge base, theme switching, bounding-box styling, and offline Service Worker caching.

## Live Demo

- GitHub Pages: `https://pengxiangwang0118.github.io/v12-detection/`

## Files

- `index.html`: Single-page web application with webcam/image detection UI and AI integration.
- `knowledge_base.json`: 25-class object knowledge base consumed by the UI.
- `sw.js`: Service Worker for offline asset and model caching.

## Planned Updates

- Full English localization of `index.html`, `knowledge_base.json`, and `sw.js`.
- Copy `yolov8n_web_model/` binary shards from `object-detection` into `models/yolov8n_web_model/` via local `git`.
