// O app mudou de endereço: limpa o que ficou guardado e leva para o novo
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.startsWith('estudio-')) await caches.delete(k);
  await self.clients.claim(); const l = await self.clients.matchAll({ type: 'window' }); await self.registration.unregister();
  for (const c of l) c.navigate('https://estudiostopall.github.io/').catch(() => {});
})()));
