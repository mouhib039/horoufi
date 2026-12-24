/* حروفي الصغيرة — offline cache */
var CACHE = 'horoufi-v2';

var CORE = ['./', './index.html', './styles.css', './app.js', './manifest.webmanifest'];

/* recorded voice clips: precached so the app speaks offline from the first visit */
var AUDIO = [
    './audio/l01-name.mp3', './audio/l01-sound.mp3', './audio/l01-word.mp3', './audio/l02-name.mp3',
    './audio/l02-sound.mp3', './audio/l02-word.mp3', './audio/l03-name.mp3', './audio/l03-sound.mp3',
    './audio/l03-word.mp3', './audio/l04-name.mp3', './audio/l04-sound.mp3', './audio/l04-word.mp3',
    './audio/l05-name.mp3', './audio/l05-sound.mp3', './audio/l05-word.mp3', './audio/l06-name.mp3',
    './audio/l06-sound.mp3', './audio/l06-word.mp3', './audio/l07-name.mp3', './audio/l07-sound.mp3',
    './audio/l07-word.mp3', './audio/l08-name.mp3', './audio/l08-sound.mp3', './audio/l08-word.mp3',
    './audio/l09-name.mp3', './audio/l09-sound.mp3', './audio/l09-word.mp3', './audio/l10-name.mp3',
    './audio/l10-sound.mp3', './audio/l10-word.mp3', './audio/l11-name.mp3', './audio/l11-sound.mp3',
    './audio/l11-word.mp3', './audio/l12-name.mp3', './audio/l12-sound.mp3', './audio/l12-word.mp3',
    './audio/l13-name.mp3', './audio/l13-sound.mp3', './audio/l13-word.mp3', './audio/l14-name.mp3',
    './audio/l14-sound.mp3', './audio/l14-word.mp3', './audio/l15-name.mp3', './audio/l15-sound.mp3',
    './audio/l15-word.mp3', './audio/l16-name.mp3', './audio/l16-sound.mp3', './audio/l16-word.mp3',
    './audio/l17-name.mp3', './audio/l17-sound.mp3', './audio/l17-word.mp3', './audio/l18-name.mp3',
    './audio/l18-sound.mp3', './audio/l18-word.mp3', './audio/l19-name.mp3', './audio/l19-sound.mp3',
    './audio/l19-word.mp3', './audio/l20-name.mp3', './audio/l20-sound.mp3', './audio/l20-word.mp3',
    './audio/l21-name.mp3', './audio/l21-sound.mp3', './audio/l21-word.mp3', './audio/l22-name.mp3',
    './audio/l22-sound.mp3', './audio/l22-word.mp3', './audio/l23-name.mp3', './audio/l23-sound.mp3',
    './audio/l23-word.mp3', './audio/l24-name.mp3', './audio/l24-sound.mp3', './audio/l24-word.mp3',
    './audio/l25-name.mp3', './audio/l25-sound.mp3', './audio/l25-word.mp3', './audio/l26-name.mp3',
    './audio/l26-sound.mp3', './audio/l26-word.mp3', './audio/l27-name.mp3', './audio/l27-sound.mp3',
    './audio/l27-word.mp3', './audio/l28-name.mp3', './audio/l28-sound.mp3', './audio/l28-word.mp3',
    './audio/n00.mp3', './audio/n01.mp3', './audio/n02.mp3', './audio/n03.mp3',
    './audio/n04.mp3', './audio/n05.mp3', './audio/n06.mp3', './audio/n07.mp3',
    './audio/n08.mp3', './audio/n09.mp3', './audio/n10.mp3', './audio/p-bravo.mp3',
    './audio/p-mazyan.mp3', './audio/p-trace.mp3', './audio/p-tryagain.mp3', './audio/p-welcome.mp3',
    './audio/p-write.mp3',
];

self.addEventListener('install', function (e) {
  e.waitUntil(
    caches.open(CACHE).then(function (c) {
      var jobs = CORE.concat(AUDIO).map(function (u) {
        return c.add(new Request(u, { cache: 'reload' })).catch(function () {});
      });
      return Promise.all(jobs);
    }).then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function (e) {
  e.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.filter(function (k) { return k !== CACHE; })
        .map(function (k) { return caches.delete(k); }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') return;
  var url;
  try { url = new URL(req.url); } catch (err) { return; }
  if (url.origin !== self.location.origin) return;

  // voice clips never change: serve from cache first, fill the cache on the way through
  if (url.pathname.indexOf('/audio/') !== -1) {
    e.respondWith(
      caches.match(req).then(function (hit) {
        if (hit) return hit;
        return fetch(req).then(function (res) {
          if (res && res.ok) {
            var copy = res.clone();
            caches.open(CACHE).then(function (c) { c.put(req, copy); }).catch(function () {});
          }
          return res;
        });
      })
    );
    return;
  }

  e.respondWith(
    fetch(req).then(function (res) {
      if (res && res.ok) {
        var copy = res.clone();
        caches.open(CACHE).then(function (c) { c.put(req, copy); }).catch(function () {});
      }
      return res;
    }).catch(function () {
      return caches.match(req).then(function (hit) {
        if (hit) return hit;
        if (req.mode === 'navigate') return caches.match('./index.html');
        return new Response('', { status: 504, statusText: 'offline' });
      });
    })
  );
});
