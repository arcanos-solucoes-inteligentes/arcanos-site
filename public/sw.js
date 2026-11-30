// Service Worker auto-limpante para o domínio institucional (arcanossolucoes.com).
// Celulares que acessaram o app antes da separação de domínios podem ter um SW
// antigo em cache; este arquivo assume o controle, limpa os caches e se desregistra.
self.addEventListener("install", () => {
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      try {
        const keys = await caches.keys();
        await Promise.all(keys.map((key) => caches.delete(key)));
      } catch {
        // best-effort
      }

      try {
        await self.registration.unregister();
      } catch {
        // best-effort
      }

      try {
        const clientsList = await self.clients.matchAll({ type: "window" });
        for (const client of clientsList) {
          if ("navigate" in client) {
            client.navigate(client.url).catch(() => {});
          }
        }
      } catch {
        // best-effort
      }
    })(),
  );
});
