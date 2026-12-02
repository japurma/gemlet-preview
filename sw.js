'use strict';
// Service worker: caches the app shell so the board opens offline.
// Bump VERSION with every release so phones pick up the new files.
//
// CHANNEL matches channel.js. The preview copy of the app has caches of its own
// ("gemlet-preview-…"), and each channel only ever reads and deletes caches with its own
// prefix, so a preview build cannot touch the real app's offline files (or the other way
// round) even when both are served from the same web address.
const CHANNEL = 'preview';
const VERSION = 'm4.0-2026-12-02.1';
const PREFIX = CHANNEL === 'preview' ? 'gemlet-preview-' : 'bead-board-';
const CACHE = PREFIX + VERSION;
const SHELL = [
  './', './index.html', './styles.css', './cozy.css', './app.js', './model.js', './calendar.js', './store.js', './templates.js', './backup.js', './rewards.js', './extras.js', './ics.js', './todos.js', './packs.js',
  './channel.js', './words.js', './sample.js',
  './manifest.webmanifest', './icons/icon-180.png', './icons/icon-192.png', './icons/icon-512.png',
];

self.addEventListener('install', event => event.waitUntil(
  // cache: 'reload' skips the browser's HTTP cache, so a new version never stores old files.
  caches.open(CACHE).then(cache => cache.addAll(SHELL.map(u => new Request(u, { cache: 'reload' }))))
    .then(() => self.skipWaiting())));

self.addEventListener('activate', event => event.waitUntil(
  caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith(PREFIX) && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim())));

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return;
  if (request.mode === 'navigate') {
    event.respondWith(caches.open(CACHE).then(async cache =>
      (await cache.match('./index.html')) || fetch(request)));
    return;
  }
  // Only this version's cache, so an update never mixes files from two versions (review F5).
  event.respondWith(caches.open(CACHE).then(cache => cache.match(request, { ignoreSearch: true })).then(hit => hit || fetch(request)));
});
