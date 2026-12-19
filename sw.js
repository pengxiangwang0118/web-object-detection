// Cache the application, local model and TensorFlow.js for subsequent offline use.
// All local URLs are resolved against the service worker scope, including on GitHub Pages.
const CACHE_PREFIX = 'web-object-detection-';
const CACHE_NAME = CACHE_PREFIX + 'v1';
const LOCAL_ASSETS = [
  './',
  './index.html',
  './knowledge_base.json',
  './models/yolov8n_web_model/model.json',
  './models/yolov8n_web_model/group1-shard1of4.bin',
  './models/yolov8n_web_model/group1-shard2of4.bin',
  './models/yolov8n_web_model/group1-shard3of4.bin',
  './models/yolov8n_web_model/group1-shard4of4.bin',
];
const TFJS_URLS = [
  'https://cdn.jsdelivr.net/npm/@tensorflow/tfjs@4.10.0/dist/tf.min.js',
  'https://unpkg.com/@tensorflow/tfjs@4.10.0/dist/tf.min.js',
  'https://cdnjs.cloudflare.com/ajax/libs/tensorflow/4.10.0/tf.min.js',
];

async function cacheTfjs(cache, url) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 12000);
  try {
    await cache.add(new Request(url, {mode: 'cors', cache: 'reload', signal: controller.signal}));
  } finally {
    clearTimeout(timeout);
  }
}

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    await cache.addAll(LOCAL_ASSETS.map(path => new Request(new URL(path, self.registration.scope), {cache: 'reload'})));
    const results = await Promise.allSettled(TFJS_URLS.map(url => cacheTfjs(cache, url)));
    if (!results.some(result => result.status === 'fulfilled')) {
      throw new Error('TensorFlow.js could not be cached for offline use');
    }
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const names = await caches.keys();
    await Promise.all(names.filter(name => name.startsWith(CACHE_PREFIX) && name !== CACHE_NAME).map(name => caches.delete(name)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  const scope = new URL(self.registration.scope);
  const isLocal = url.origin === scope.origin && url.pathname.startsWith(scope.pathname);
  if (!isLocal && !TFJS_URLS.includes(request.url)) return;
  event.respondWith(request.mode === 'navigate' ? networkFirst(request) : cacheFirst(request));
});

async function networkFirst(request) {
  const cache = await caches.open(CACHE_NAME);
  try {
    const response = await fetch(request);
    if (response.ok) await cache.put(request, response.clone());
    return response;
  } catch (error) {
    return (await cache.match(request)) || (await cache.match(new URL('./index.html', self.registration.scope).href)) ||
      new Response('The application is unavailable offline.', {status: 503});
  }
}

async function cacheFirst(request) {
  const cache = await caches.open(CACHE_NAME);
  const cached = await cache.match(request);
  if (cached) return cached;
  try {
    const response = await fetch(request);
    if (response.ok) await cache.put(request, response.clone());
    return response;
  } catch (error) {
    return new Response('This resource is unavailable offline.', {status: 503});
  }
}
