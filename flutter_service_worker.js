'use strict';
const MANIFEST = 'flutter-app-manifest';
const TEMP = 'flutter-temp-cache';
const CACHE_NAME = 'flutter-app-cache';

const RESOURCES = {"assets/AssetManifest.bin": "d09bc4e09ce61cec2b7b1f1d7ed09509",
"assets/AssetManifest.bin.json": "14a63eb362894997a5a294d1a987f64a",
"assets/assets/1.png": "d9cb3660724d8f45108b070e980b244e",
"assets/assets/Apple.png": "3d80be5c6070c90224d485813b78e258",
"assets/assets/Baby.png": "f4fe5ba58b00f6c3b83ae4db7549f797",
"assets/assets/bag.png": "9ffc99820d696ab42873c85ce57f3df9",
"assets/assets/bahk.png": "778f81deb0351ee894008411307b5a17",
"assets/assets/ban.png": "f0dd8c733d06f43334245f5d7afd1f63",
"assets/assets/basket.png": "9ffc99820d696ab42873c85ce57f3df9",
"assets/assets/Beef.png": "3bf4910029d17df19d63f4c5845253b2",
"assets/assets/Bengali.png": "4b61186ddd105a529b11a96a502d5494",
"assets/assets/Beverages.png": "79378363ba8078584739d151ac0ba69e",
"assets/assets/Beverges.png": "c2584e496dc663d4ce2dc5566d7cc3c2",
"assets/assets/bird.png": "c7ea71be702b94033126636b76297948",
"assets/assets/bluetooth.png": "3d9f32ccef5b8384a081c562c93a3bfe",
"assets/assets/bold.png": "5825104e6d7101e260119b5d06024e37",
"assets/assets/box.png": "1c796b70d77b0483f3d163fae94d8ef7",
"assets/assets/BREAD%2520BIN.png": "b56f10afdd80c9b6d782bc51d40f20d4",
"assets/assets/bread.png": "83675407136c38381be7f1b7f676b149",
"assets/assets/broccoli.png": "cc0d93267da0ef3acbe89b2162bb4b53",
"assets/assets/Button.png": "af7e4708af09fd9e1a3698c4fbb665df",
"assets/assets/bx_wifi.png": "1faf64f9f60f9f10cb0f85fcbdc15543",
"assets/assets/calendar.png": "276b6bcc89ac61ff0c207403ef9b32e0",
"assets/assets/carbon.png": "3c55571a2a5241e9f1e4cdfa0df030db",
"assets/assets/card.png": "00c4d901de46760e6b424766fdde39ab",
"assets/assets/carrot.png": "c594ed158244239bb9ccb4dcec9d2146",
"assets/assets/cart.png": "eb58d633764f52b5874c51df485fa71f",
"assets/assets/coca.png": "f4d39ef8dbcafd9da357567f7c853629",
"assets/assets/Cofe.png": "58ffc44eef27a4e080e7e67eef317df1",
"assets/assets/Coin.png": "95c20df3c1e39bbf3d172cfe7b0d77cc",
"assets/assets/coke.png": "cb839a597f94d6dc27ab404d33246db6",
"assets/assets/Cola.png": "dc90f006ec5f3587b4c0f6f0535d4ecb",
"assets/assets/contact.png": "1dec2a3c5e2d0b93c7c7be85e67683bb",
"assets/assets/Dairy.png": "aaf1b350b516f2148bcf9052fbc9127c",
"assets/assets/Desserts.png": "675cdb192d9609fa0fb460c7cac3993b",
"assets/assets/edite.png": "d3eee5171fc6aaf1f2b0593b01d2329a",
"assets/assets/eight.png": "8f75df0195a167bb87f64609e02e284d",
"assets/assets/English.png": "f48b9b888c030dd6bd2b626f7b710b2d",
"assets/assets/face.png": "1d6c0217196cff0c531b725e50222081",
"assets/assets/Facebook.png": "4509cd8d03f448f0a2a10c495c587a08",
"assets/assets/fase.png": "471774b026c98de4ba248851d4f231fe",
"assets/assets/fer.png": "0aaeb76f709818da6721ae8b7a8bc2d9",
"assets/assets/five.png": "a9710327cb156757b41c7ad42b344b4d",
"assets/assets/fla.png": "af1051669f9acb1a4aadfeabe5a4d480",
"assets/assets/Flag.png": "96918695835bf3999db59add13e9a9ac",
"assets/assets/flag.zip": "3e215d8e32e9a9aeb843eedf599751c2",
"assets/assets/food.png": "285a81738cb4b963a7736d9aa587c626",
"assets/assets/four.png": "d1bdd17e064237385703dbeeebb3afb9",
"assets/assets/Frame%252026.png": "0aaeb76f709818da6721ae8b7a8bc2d9",
"assets/assets/French.png": "f2b371b0c0e9e2347c187992f6321c64",
"assets/assets/Fruits.png": "eaf32f9219f4b97991f7ad8f6cde1872",
"assets/assets/German.png": "80d2e4fe78511589e545ec3ec7cf4ab4",
"assets/assets/Gifts.png": "5858daac90b91b999c1f7d3bbc4841fc",
"assets/assets/girl.png": "9d88f07445bbd7606c07cab17ed20ddd",
"assets/assets/Gmail.png": "a3bf28430b0f9b3188e2aefff307afef",
"assets/assets/google.png": "8d0f6723d3984f8b2ed85ffc82948114",
"assets/assets/green-fresh-broccoli.png": "cc0d93267da0ef3acbe89b2162bb4b53",
"assets/assets/Groceries.png": "3f68c0468a8adcb5b96853981886615c",
"assets/assets/Grocery.png": "d7c7fd83edf853cbf9cd2193c1a33f31",
"assets/assets/heart.png": "c0bdb33e25cddb12689bee0958bb93b5",
"assets/assets/Hindi.png": "276a4455dfec4fa149a31946b245e1c0",
"assets/assets/Hold.png": "6cd66fac03f3a23fbaba54d952cbd74d",
"assets/assets/HotChocolate.png": "0ab07e41f61072fb4deec37bca7ae658",
"assets/assets/Icon.png": "76f4d2b6ab00674a5d7682daa1426fa0",
"assets/assets/img.png": "d66e870c3960f4d89c72ceca54dca060",
"assets/assets/img_1.png": "b5498dac91f92075b1974ec14ed70680",
"assets/assets/img_2.png": "b5498dac91f92075b1974ec14ed70680",
"assets/assets/Italian.png": "4d804d8c5db4575a65f4eeeecd6c6f57",
"assets/assets/Japanese.png": "d30b8e5115cf66abc7baf53c22f99f34",
"assets/assets/Javanese.png": "1180d4b26b76b1ec9b45ff9c3052551b",
"assets/assets/Juice.png": "001b4a12040cb3f544c683b97848f14a",
"assets/assets/Key.png": "d1a802c9fa6d3bc7593730192c551651",
"assets/assets/Korean.png": "fe9f36e92ab790ea70f529d126ce42b5",
"assets/assets/lg.png": "fed7c86a9d902ceda9002585b6fef9ea",
"assets/assets/line.png": "6c60fc14ce311fab8faf10f2b6a95ffc",
"assets/assets/List.png": "eab4a2da30f466b6209752b2712f9b5c",
"assets/assets/location.png": "cfaf62270645264106a423e4a9643efb",
"assets/assets/Logo.png": "1612ca7f07f4a1848c11074ff6454d6e",
"assets/assets/logout.png": "8851abfdf1d71dc6a0723ba1815634c2",
"assets/assets/man.png": "795dcac5200bc14cf004ab4d9d0c1121",
"assets/assets/Man1.png": "7ea18c6baad0f8ded5efd169ab6b9470",
"assets/assets/map.png": "9d91aac349fbb471296593dccac16127",
"assets/assets/Marathi.png": "6c529c033c6f4bba6b5645cd7f5d5d79",
"assets/assets/mark.png": "e2867b4954b8fdc4f851fdafca0e3387",
"assets/assets/master.png": "035ef237636bc2609da8f9b95be7d405",
"assets/assets/Meals.png": "71d52c71f4e5e0df7555f6ef5ba64bb3",
"assets/assets/Meat.png": "7b49f7130738c6c1d16dff49207706e8",
"assets/assets/med.png": "4e032da917aa18a45607399a537970ef",
"assets/assets/Medicine.png": "c8479991782d718e2d57a185998ea597",
"assets/assets/Meets.png": "7b49f7130738c6c1d16dff49207706e8",
"assets/assets/MixedBlackCoffee.png": "348205e54b83ec17076122ff1ceff224",
"assets/assets/MIxedBlackCoffee2.png": "f638b04207f7fc27d8b2bc505e1e3763",
"assets/assets/MixedBlackCoffee3.png": "39463954fd66e64bf42ad8db0219aa2d",
"assets/assets/nine.png": "04586560de8ea04ce87db79c9f035012",
"assets/assets/Notifications.png": "4482345e20853954be0cc5f509d47199",
"assets/assets/Oil.png": "39fc5a3626aa48d1a08c05cb853428b4",
"assets/assets/one.png": "012ffdee44e094ead3e7edf7ba88cd18",
"assets/assets/one1.png": "a967f03ac249ee9c1b2cce99a074cf0a",
"assets/assets/Orange.png": "e4367b298e708f45ac6415ff7573f1db",
"assets/assets/pay.png": "74e39371c7d950f8603d3492b1ad4c85",
"assets/assets/peach.png": "276bf6456652465e4e80269150d666d0",
"assets/assets/phone.png": "8c6a04ada03da474f51a9239fd7ea598",
"assets/assets/pikcture.png": "dcfdd9477108bed0fb26e272a85c8b6b",
"assets/assets/pizza.png": "4b2daa63c0d96f42fed042b553f1d9e6",
"assets/assets/plane.png": "50bc9dffea6d00e6d1905bd38b7dfa0b",
"assets/assets/Plus.png": "e09e4022424a3310d3e2bca9c3f82593",
"assets/assets/regular.png": "bd56b53d2b92f18845beec98e1b4b9b7",
"assets/assets/Russian.png": "a1b35a083a53833a46a2cce3c35c6a41",
"assets/assets/security.png": "f5c7234d528e90fa04403f4439f90a56",
"assets/assets/seven.png": "e3979e613dc6232a8a133c55014557ca",
"assets/assets/sign.png": "429f1097d4bd6fed4eaf70c90f19a953",
"assets/assets/six.png": "2feac3e681f05d7346111ba5bd0acaea",
"assets/assets/sn.png": "57bc9ac55d6aab487cb698c2631d5aaf",
"assets/assets/Snacks.png": "f1c1bfbe0f012bb47068ac1cde6706f0",
"assets/assets/Spanish.png": "2785d03c8193313646b2039014c1127e",
"assets/assets/Sprite.png": "8a6440a21e36fd80b9f6310414aa06b1",
"assets/assets/sun.png": "e2332648818eb906938135b28ef5e27a",
"assets/assets/support.png": "2134dfef88b30961cb766e836d6b0e85",
"assets/assets/terms.png": "3e9f73854db81ec836b2b0556f0223f7",
"assets/assets/text.png": "82e4d68b0ada4b93a8cb87cb615bc206",
"assets/assets/three.png": "4251a854e68c3570453b3d6bf3766eea",
"assets/assets/Ticket.png": "9452fe209f31bd3450bd5a69213550e5",
"assets/assets/toggle.png": "8d4df82fdc37a9a2ceac9bbf8235ab63",
"assets/assets/top.png": "24b82ede69c224c85f5acfc5977cb001",
"assets/assets/Transactions.png": "4b065caf5be747f298e169f1df4afd9a",
"assets/assets/two.png": "c7635702703d3e6af784e58a55b615aa",
"assets/assets/vc.png": "eb58d633764f52b5874c51df485fa71f",
"assets/assets/vec.png": "0b9db7972d5751203d2fc54e36613fab",
"assets/assets/vector.png": "5273257c81bfb5bd1922bdae8ffb55ae",
"assets/assets/Vegan.png": "bd4bcf3d4bbeefe8659d6878248d2ff0",
"assets/assets/visa.png": "8596d9cbf953e0b1bbe68e58957c85a1",
"assets/assets/voice.png": "f5b6225f1565fb8efeeba5b757912ba1",
"assets/assets/wifi.png": "1faf64f9f60f9f10cb0f85fcbdc15543",
"assets/FontManifest.json": "dc3d03800ccca4601324923c0b1d6d57",
"assets/fonts/MaterialIcons-Regular.otf": "b1e7673ddd83b7e52e7d11c15fe36b7b",
"assets/NOTICES": "c096ecb69cbb0d17d0bf5243e00525f9",
"assets/packages/cupertino_icons/assets/CupertinoIcons.ttf": "33b7d9392238c04c131b6ce224e13711",
"assets/shaders/ink_sparkle.frag": "ecc85a2e95f5e9f53123dcaf8cb9b6ce",
"assets/shaders/stretch_effect.frag": "40d68efbbf360632f614c731219e95f0",
"canvaskit/canvaskit.js": "8331fe38e66b3a898c4f37648aaf7ee2",
"canvaskit/canvaskit.js.symbols": "a3c9f77715b642d0437d9c275caba91e",
"canvaskit/canvaskit.wasm": "9b6a7830bf26959b200594729d73538e",
"canvaskit/chromium/canvaskit.js": "a80c765aaa8af8645c9fb1aae53f9abf",
"canvaskit/chromium/canvaskit.js.symbols": "e2d09f0e434bc118bf67dae526737d07",
"canvaskit/chromium/canvaskit.wasm": "a726e3f75a84fcdf495a15817c63a35d",
"canvaskit/skwasm.js": "8060d46e9a4901ca9991edd3a26be4f0",
"canvaskit/skwasm.js.symbols": "3a4aadf4e8141f284bd524976b1d6bdc",
"canvaskit/skwasm.wasm": "7e5f3afdd3b0747a1fd4517cea239898",
"canvaskit/skwasm_heavy.js": "740d43a6b8240ef9e23eed8c48840da4",
"canvaskit/skwasm_heavy.js.symbols": "0755b4fb399918388d71b59ad390b055",
"canvaskit/skwasm_heavy.wasm": "b0be7910760d205ea4e011458df6ee01",
"favicon.png": "5dcef449791fa27946b3d35ad8803796",
"flutter.js": "24bc71911b75b5f8135c949e27a2984e",
"flutter_bootstrap.js": "155548c82c3a017f6b2258ae23375884",
"icons/Icon-192.png": "ac9a721a12bbc803b44f645561ecb1e1",
"icons/Icon-512.png": "96e752610906ba2a93c65f8abe1645f1",
"icons/Icon-maskable-192.png": "c457ef57daa1d16f64b27b786ec2ea3c",
"icons/Icon-maskable-512.png": "301a7604d45b3e739efc881eb04896ea",
"index.html": "b3ac18a339ff722c9855a47c18781824",
"/": "b3ac18a339ff722c9855a47c18781824",
"main.dart.js": "89bcfd1b05ede204b8497905b8480379",
"manifest.json": "d82887f113432b4b5d993191e1a58c7c",
"version.json": "140fe6951f41b220f2909b82f37044df"};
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
