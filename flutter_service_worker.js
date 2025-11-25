'use strict';
const MANIFEST = 'flutter-app-manifest';
const TEMP = 'flutter-temp-cache';
const CACHE_NAME = 'flutter-app-cache';

const RESOURCES = {"flutter.js": "24bc71911b75b5f8135c949e27a2984e",
"icons/Icon-512.png": "96e752610906ba2a93c65f8abe1645f1",
"icons/Icon-maskable-512.png": "301a7604d45b3e739efc881eb04896ea",
"icons/Icon-192.png": "ac9a721a12bbc803b44f645561ecb1e1",
"icons/Icon-maskable-192.png": "c457ef57daa1d16f64b27b786ec2ea3c",
"manifest.json": "6273af3b43748db340020724bf688a69",
"index.html": "8e418a03fa94355c35bd89c20596c851",
"/": "8e418a03fa94355c35bd89c20596c851",
"assets/shaders/stretch_effect.frag": "40d68efbbf360632f614c731219e95f0",
"assets/shaders/ink_sparkle.frag": "ecc85a2e95f5e9f53123dcaf8cb9b6ce",
"assets/AssetManifest.bin.json": "590a880982afda07dff7096cedd8178a",
"assets/assets/images/phonet.jpg": "1afcfcb5cdbc94fd82e282ce6c564239",
"assets/assets/images/banner.avif": "6a8b5f2a872933af381ba25b741f2e6a",
"assets/assets/images/background1.webp": "26924a1ab2aa8064106d3c91fd00f89a",
"assets/assets/images/beautyt.jpg": "0a9c9cbb512196f1b33bb18e37d214ae",
"assets/assets/images/repairt.jpg": "5e8fa215b48187153e5351aad2cc2633",
"assets/assets/images/carpenter.png": "45a02882d21c7804fdee011f33752423",
"assets/assets/images/other.jpg": "e394ead9596a37d7b60b5893db592e98",
"assets/assets/images/image01.jpeg": "03f832681d94cafc49f35d577833cdbe",
"assets/assets/images/hammer.jpg": "83be367c647255899d688e77f6f99171",
"assets/assets/images/Flame%2520Retardant%2520Shirt.jpg": "a7de75b488ef15d5bcb9e3a1ef9bc995",
"assets/assets/images/painter.jpg": "75597d63ed9bec1234dd7aa02d1d42da",
"assets/assets/images/enternu.jpg": "1f33b224935c4553624c3f4b1dce3bc3",
"assets/assets/images/background2.webp": "a6c58e34d20d27f7940bb5a68b812c82",
"assets/assets/images/salman.jpeg": "a0d735a7325db7586fc4ffe826cf2915",
"assets/assets/images/painttool.jpg": "2a6e6dbea6753ccc12134e36f27ad178",
"assets/assets/images/background4.webp": "ad6d2eaa41768d9fc5edb026b22fc756",
"assets/assets/images/phone.jpg": "ae3f99bb64ffe4f58c621f24045e6f0b",
"assets/assets/images/othertool.webp": "4a5712f062cc1cb1bd67865d0e678e95",
"assets/assets/images/electrician.jpeg": "3974086ea3b3aaf11fae752c70937df8",
"assets/assets/images/Pliers.jpg": "955f824cee0addc98896cd2e345be1c7",
"assets/assets/images/gardeningt.jpg": "9aec9b548ea100419051565c04a008b3",
"assets/assets/images/logo.png": "e04778acf2b3655cc2b9a47a1b0a090f",
"assets/assets/images/plumbingt.jpg": "e91a79a5d31438ae6c6b0fcba0e786f6",
"assets/assets/images/muhammed.jpeg": "c31b39e59b7e228c499707c987b5ea61",
"assets/assets/images/background3.webp": "13d83f5d0ab5df7a8a1f18fbbb275259",
"assets/assets/images/sarukan.jpeg": "f647f16dd549987a9eda380e29265497",
"assets/assets/images/gardener.jpg": "1d701cd8f559c60ed60741f0b52f4850",
"assets/assets/images/service_image.jpg": "73d9e142c06b682944c5f1ba3f5ab1e5",
"assets/assets/images/carpenter.jpg": "4391b8668b529979c006819cc0f673f0",
"assets/assets/images/background.webp": "94c150a6587a5bfcdfe87c6483bec8f5",
"assets/assets/images/toolsbanner.webp": "015517a2191fbd2993a3851bf2801e77",
"assets/assets/images/repairer.jpg": "7306a5434c2f17610b210eebeaa02c71",
"assets/assets/images/Screwdrivers.jpg": "fe4af8f989a824623a5f6ccd2749788f",
"assets/assets/images/beautician.jpg": "9f1ac0276ef53f5c39c2e6c55dc3e717",
"assets/assets/images/image02.jpeg": "73d9e142c06b682944c5f1ba3f5ab1e5",
"assets/assets/images/Wire%2520Stripper.jpeg": "c46e6459770656a4f7f85ef3f9cc7271",
"assets/assets/images/electrotool.png": "a4bcbc85429f61cd7f2330e5e8aec6e8",
"assets/assets/images/Plumber.jpg": "8c41c5fd044e10dec400fccb4d0b6e22",
"assets/fonts/MaterialIcons-Regular.otf": "981cd577b5a4ba94778a780ff1e90afa",
"assets/NOTICES": "5498e774f469494ca7ada612e4e9cab7",
"assets/packages/cupertino_icons/assets/CupertinoIcons.ttf": "33b7d9392238c04c131b6ce224e13711",
"assets/packages/flutter_map/lib/assets/flutter_map_logo.png": "208d63cc917af9713fc9572bd5c09362",
"assets/packages/quickalert/assets/confirm.gif": "bdc3e511c73e97fbc5cfb0c2b5f78e00",
"assets/packages/quickalert/assets/error.gif": "c307db003cf53e131f1c704bb16fb9bf",
"assets/packages/quickalert/assets/success.gif": "dcede9f3064fe66b69f7bbe7b6e3849f",
"assets/packages/quickalert/assets/loading.gif": "ac70f280e4a1b90065fe981eafe8ae13",
"assets/packages/quickalert/assets/warning.gif": "f45dfa3b5857b812e0c8227211635cc4",
"assets/packages/quickalert/assets/info.gif": "90d7fface6e2d52554f8614a1f5deb6b",
"assets/FontManifest.json": "dc3d03800ccca4601324923c0b1d6d57",
"assets/AssetManifest.bin": "36f606d3741cb931517edae54af135d7",
"canvaskit/chromium/canvaskit.wasm": "a726e3f75a84fcdf495a15817c63a35d",
"canvaskit/chromium/canvaskit.js": "a80c765aaa8af8645c9fb1aae53f9abf",
"canvaskit/chromium/canvaskit.js.symbols": "e2d09f0e434bc118bf67dae526737d07",
"canvaskit/skwasm_heavy.wasm": "b0be7910760d205ea4e011458df6ee01",
"canvaskit/skwasm_heavy.js.symbols": "0755b4fb399918388d71b59ad390b055",
"canvaskit/skwasm.js": "8060d46e9a4901ca9991edd3a26be4f0",
"canvaskit/canvaskit.wasm": "9b6a7830bf26959b200594729d73538e",
"canvaskit/skwasm_heavy.js": "740d43a6b8240ef9e23eed8c48840da4",
"canvaskit/canvaskit.js": "8331fe38e66b3a898c4f37648aaf7ee2",
"canvaskit/skwasm.wasm": "7e5f3afdd3b0747a1fd4517cea239898",
"canvaskit/canvaskit.js.symbols": "a3c9f77715b642d0437d9c275caba91e",
"canvaskit/skwasm.js.symbols": "3a4aadf4e8141f284bd524976b1d6bdc",
"favicon.png": "5dcef449791fa27946b3d35ad8803796",
"flutter_bootstrap.js": "07535eab4266e22a6c6d7a28c7597d82",
"version.json": "120d04b10d6b916443942c810cde755e",
"main.dart.js": "ae9049e20b1736688aea639b75221932"};
// The application shell files that are downloaded before a service worker can
// start.
const CORE = ["main.dart.js",
"index.html",
"flutter_bootstrap.js",
"assets/AssetManifest.bin.json",
"assets/FontManifest.json"];

// During install, the TEMP cache is populated with the application shell files.
self.addEventListener("install", (event) => {
  self.skipWaiting();
  return event.waitUntil(
    caches.open(TEMP).then((cache) => {
      return cache.addAll(
        CORE.map((value) => new Request(value, {'cache': 'reload'})));
    })
  );
});
// During activate, the cache is populated with the temp files downloaded in
// install. If this service worker is upgrading from one with a saved
// MANIFEST, then use this to retain unchanged resource files.
self.addEventListener("activate", function(event) {
  return event.waitUntil(async function() {
    try {
      var contentCache = await caches.open(CACHE_NAME);
      var tempCache = await caches.open(TEMP);
      var manifestCache = await caches.open(MANIFEST);
      var manifest = await manifestCache.match('manifest');
      // When there is no prior manifest, clear the entire cache.
      if (!manifest) {
        await caches.delete(CACHE_NAME);
        contentCache = await caches.open(CACHE_NAME);
        for (var request of await tempCache.keys()) {
          var response = await tempCache.match(request);
          await contentCache.put(request, response);
        }
        await caches.delete(TEMP);
        // Save the manifest to make future upgrades efficient.
        await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
        // Claim client to enable caching on first launch
        self.clients.claim();
        return;
      }
      var oldManifest = await manifest.json();
      var origin = self.location.origin;
      for (var request of await contentCache.keys()) {
        var key = request.url.substring(origin.length + 1);
        if (key == "") {
          key = "/";
        }
        // If a resource from the old manifest is not in the new cache, or if
        // the MD5 sum has changed, delete it. Otherwise the resource is left
        // in the cache and can be reused by the new service worker.
        if (!RESOURCES[key] || RESOURCES[key] != oldManifest[key]) {
          await contentCache.delete(request);
        }
      }
      // Populate the cache with the app shell TEMP files, potentially overwriting
      // cache files preserved above.
      for (var request of await tempCache.keys()) {
        var response = await tempCache.match(request);
        await contentCache.put(request, response);
      }
      await caches.delete(TEMP);
      // Save the manifest to make future upgrades efficient.
      await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
      // Claim client to enable caching on first launch
      self.clients.claim();
      return;
    } catch (err) {
      // On an unhandled exception the state of the cache cannot be guaranteed.
      console.error('Failed to upgrade service worker: ' + err);
      await caches.delete(CACHE_NAME);
      await caches.delete(TEMP);
      await caches.delete(MANIFEST);
    }
  }());
});
// The fetch handler redirects requests for RESOURCE files to the service
// worker cache.
self.addEventListener("fetch", (event) => {
  if (event.request.method !== 'GET') {
    return;
  }
  var origin = self.location.origin;
  var key = event.request.url.substring(origin.length + 1);
  // Redirect URLs to the index.html
  if (key.indexOf('?v=') != -1) {
    key = key.split('?v=')[0];
  }
  if (event.request.url == origin || event.request.url.startsWith(origin + '/#') || key == '') {
    key = '/';
  }
  // If the URL is not the RESOURCE list then return to signal that the
  // browser should take over.
  if (!RESOURCES[key]) {
    return;
  }
  // If the URL is the index.html, perform an online-first request.
  if (key == '/') {
    return onlineFirst(event);
  }
  event.respondWith(caches.open(CACHE_NAME)
    .then((cache) =>  {
      return cache.match(event.request).then((response) => {
        // Either respond with the cached resource, or perform a fetch and
        // lazily populate the cache only if the resource was successfully fetched.
        return response || fetch(event.request).then((response) => {
          if (response && Boolean(response.ok)) {
            cache.put(event.request, response.clone());
          }
          return response;
        });
      })
    })
  );
});
self.addEventListener('message', (event) => {
  // SkipWaiting can be used to immediately activate a waiting service worker.
  // This will also require a page refresh triggered by the main worker.
  if (event.data === 'skipWaiting') {
    self.skipWaiting();
    return;
  }
  if (event.data === 'downloadOffline') {
    downloadOffline();
    return;
  }
});
// Download offline will check the RESOURCES for all files not in the cache
// and populate them.
async function downloadOffline() {
  var resources = [];
  var contentCache = await caches.open(CACHE_NAME);
  var currentContent = {};
  for (var request of await contentCache.keys()) {
    var key = request.url.substring(origin.length + 1);
    if (key == "") {
      key = "/";
    }
    currentContent[key] = true;
  }
  for (var resourceKey of Object.keys(RESOURCES)) {
    if (!currentContent[resourceKey]) {
      resources.push(resourceKey);
    }
  }
  return contentCache.addAll(resources);
}
// Attempt to download the resource online before falling back to
// the offline cache.
function onlineFirst(event) {
  return event.respondWith(
    fetch(event.request).then((response) => {
      return caches.open(CACHE_NAME).then((cache) => {
        cache.put(event.request, response.clone());
        return response;
      });
    }).catch((error) => {
      return caches.open(CACHE_NAME).then((cache) => {
        return cache.match(event.request).then((response) => {
          if (response != null) {
            return response;
          }
          throw error;
        });
      });
    })
  );
}
