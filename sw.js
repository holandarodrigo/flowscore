// FlowScore Service Worker - v2
// index.html: copia guardada primeiro, atualiza em segundo plano (novidade na abertura seguinte)
// img/, icones, fontes e SDK Firebase: cache primeiro (arquivos estaveis)
// Ao trocar uma imagem mantendo o mesmo nome, incremente CACHE_NAME.

const CACHE_NAME = 'flowscore-v4';

const SHELL = [
  './',
  './index.html',
  './manifest.json',
  './icon_192.png',
  './icon_512.png',
  './icon-maskable-192.png',
  './icon-maskable-512.png',
  './apple-touch-icon.png'
];

const EXTERNAL = [
  'https://www.gstatic.com/firebasejs/10.7.1/firebase-app-compat.js',
  'https://www.gstatic.com/firebasejs/10.7.1/firebase-auth-compat.js',
  'https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore-compat.js'
];

const IMAGES = [
  './img/splash_1.webp',
  './img/splash_2.webp',
  './img/splash_3.webp',
  './img/splash_4.webp',
  './img/splash_5.webp',
  './img/logo_flowscore.webp',
  './img/src.png',
  './img/src_2.webp',
  './img/src_3.webp',
  './img/src_4.webp',
  './img/src_5.webp',
  './img/src_6.webp',
  './img/rocket_icon.webp',
  './img/missao_icon_0.webp',
  './img/missao_icon_1.webp',
  './img/missao_icon_2.webp',
  './img/missao_icon_3.webp',
  './img/missao_icon_4.webp',
  './img/missao_icon_5.webp',
  './img/casa_icon_0.webp',
  './img/casa_icon_1.webp',
  './img/casa_icon_2.webp',
  './img/casa_icon_3.webp',
  './img/casa_icon_4.webp',
  './img/casa_icon_5.webp',
  './img/pepino_icon_0.webp',
  './img/pepino_icon_1.webp',
  './img/pepino_icon_2.webp',
  './img/pepino_icon_3.webp',
  './img/pepino_icon_4.webp',
  './img/pepino_icon_5.webp',
  './img/treino_icon_0.webp',
  './img/treino_icon_2.webp',
  './img/devsis_cd_icon.webp',
  './img/devsis_out_icon.webp',
  './img/meditacao.webp',
  './img/sono.webp',
  './img/refeicao.webp',
  './img/naofumar.webp',
  './img/leitura.webp',
  './img/hobbie.webp',
  './img/podcast.webp',
  './img/estudo.webp',
  './img/espiritualidade.webp',
  './img/projpessoal.webp',
  './img/cdadm.webp',
  './img/cdcriativo.webp',
  './img/dmprod.webp',
  './img/dmmentoria.webp',
  './img/lazer.webp',
  './img/samuel.webp',
  './img/familia.webp',
  './img/luna.webp',
  './img/desenvolver_samuel.webp',
  './img/casa.webp',
  './img/financeiro_p.webp',
  './img/trade.webp',
  './img/plantao_prf.webp',
  './img/pistola.webp',
  './img/pistolaespecial.webp',
  './img/r357.webp',
  './img/r357especial.webp',
  './img/escopeta.webp',
  './img/escopetaespecial.webp',
  './img/fuzil.webp',
  './img/fuzilespecial.webp',
  './img/rifle50.webp',
  './img/rifle50especial.webp',
  './img/rpg.webp',
  './img/tanque.webp',
  './img/caca.webp',
  './img/portaavioes.webp',
  './img/img.webp',
  './img/img_2.webp',
  './img/img_3.webp',
  './img/img_4.webp',
  './img/img_5.webp',
  './img/img_6.webp',
  './img/img_7.webp',
  './img/img_8.webp',
  './img/img_9.webp',
  './img/img_10.webp',
  './img/img_11.webp',
  './img/img_12.webp',
  './img/img_13.webp',
  './img/img_14.webp',
  './img/img_15.webp',
  './img/img_16.webp',
  './img/img_17.webp',
  './img/img_18.webp',
  './img/img_19.webp',
  './img/img_20.webp',
  './img/fs_img_star.png',
  './img/fs_avatar1.jpg',
  './img/fs_avatar2.jpg',
  './img/fs_avatar3.jpg',
  './img/fs_img_eagle.png',
  './img/fs_img_oakleaf.png',
  './img/fs_img_goldbar.png',
  './img/fs_img_chev2.png',
  './img/fs_img_chev3.png',
  './img/fs_newmed_m3.webp',
  './img/fs_newmed_m5.webp',
  './img/fs_newmed_m8.webp',
  './img/fs_newmed_m12.webp',
  './img/fs_newmed_m15.webp',
  './img/fs_newmed_meta.webp',
  './img/fs_newmed_s5.webp',
  './img/fs_newmed_s10.webp',
  './img/fs_newmed_s15.webp',
  './img/fs_newmed_s20.webp',
  './img/fs_newmed_s25.webp',
  './img/fs_newmed_sol.webp',
  './img/fs_newmed_sem.webp',
  './img/fs_newmed_mes.webp',
  './img/fs_newmed_ano.webp',
  './img/fs_newmed_rec.webp',
  './img/fs_rankphoto_neg1.webp',
  './img/fs_rankphoto_0.webp',
  './img/fs_rankphoto_1.webp',
  './img/fs_rankphoto_2.webp',
  './img/fs_rankphoto_3.webp',
  './img/fs_rankphoto_4.webp',
  './img/fs_rankphoto_5.webp',
  './img/fs_rankphoto_6.webp',
  './img/fs_rankphoto_7.webp',
  './img/fs_rankphoto_8.webp',
  './img/fs_rankphoto_9.webp',
  './img/fs_rankphoto_10.webp',
  './img/fs_rankphoto_11.webp',
  './img/fs_rankphoto_12.webp',
  './img/fs_rankphoto_13.webp',
  './img/fs_rankphoto_14.webp',
  './img/fs_rankphoto_15.webp',
  './img/fs_rankphoto_16.webp',
  './img/fs_rankphoto_17.webp',
  './img/fs_rankphoto_18.webp',
  './img/fs_rankphoto_19.webp'
];

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    // allSettled: um arquivo com erro nao derruba a instalacao inteira
    await Promise.allSettled(SHELL.concat(IMAGES).map(u => cache.add(u)));
    await Promise.allSettled(EXTERNAL.map(u =>
      fetch(new Request(u, { mode: 'no-cors' })).then(r => cache.put(u, r))));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)));
    await self.clients.claim();
  })());
});

function isFirebaseData(url) {
  return url.hostname.includes('firestore') ||
         url.hostname.includes('identitytoolkit') ||
         url.hostname.includes('securetoken') ||
         url.hostname.includes('firebaseio') ||
         url.hostname.includes('firebasestorage');
}

// Abertura rapida: responde na hora com a copia guardada e atualiza em segundo plano
// (a versao nova aparece na abertura seguinte). Sem copia guardada, vai na rede.
async function staleWhileRevalidate(event) {
  const request = event.request;
  const cache = await caches.open(CACHE_NAME);
  const cached = await cache.match(request, { ignoreSearch: true }) ||
                 (request.mode === 'navigate' ? await cache.match('./index.html') : null);
  const update = fetch(request).then(resp => {
    if (resp && resp.ok) {
      cache.put(request, resp.clone());
      if (request.mode === 'navigate') cache.put('./index.html', resp.clone());
    }
    return resp;
  }).catch(() => null);
  if (cached) {
    event.waitUntil(update);
    return cached;
  }
  return (await update) || Response.error();
}

async function cacheFirst(request) {
  const cache = await caches.open(CACHE_NAME);
  const hit = await cache.match(request);
  if (hit) return hit;
  const resp = await fetch(request);
  if (resp && (resp.ok || resp.type === 'opaque')) cache.put(request, resp.clone());
  return resp;
}

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (isFirebaseData(url)) return;                       // dados: sempre rede

  const sameOrigin = url.origin === self.location.origin;
  if (req.mode === 'navigate' || (sameOrigin && /\/(index\.html)?$/.test(url.pathname)) ||
      (sameOrigin && url.pathname.endsWith('manifest.json'))) {
    event.respondWith(staleWhileRevalidate(event));
    return;
  }
  if (sameOrigin || url.hostname === 'www.gstatic.com' ||
      url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') {
    event.respondWith(cacheFirst(req));
  }
});

self.addEventListener('push', event => {
  if (!event.data) return;
  const data = event.data.json();
  event.waitUntil(
    self.registration.showNotification(data.title || 'FlowScore', {
      body: data.body || 'Hora de registrar sua rotina!',
      icon: './icon_192.png',
      badge: './icon_192.png',
      vibrate: [100, 50, 100],
      data: { url: data.url || './' }
    })
  );
});

self.addEventListener('notificationclick', event => {
  event.notification.close();
  event.waitUntil(clients.openWindow(event.notification.data.url));
});
