/* Só recebe os avisos. Não guarda páginas em cache, para a app abrir sempre na versão mais recente. */
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('push', function (e) {
  var d = {};
  try { d = e.data ? e.data.json() : {}; } catch (x) { d = {}; }
  /* bolinha vermelha no ícone; sai quando a app abre */
  if (self.navigator.setAppBadge) e.waitUntil(self.navigator.setAppBadge(1).catch(function () {}));
  e.waitUntil(self.registration.showNotification(d.titulo || 'Falta o teu wellness', {
    body: d.corpo || 'São quatro toques.', icon: 'icon-atleta.png?v=2', tag: d.etiqueta || 'wellness', lang: 'pt-PT'
  }));
});
self.addEventListener('notificationclick', function (e) {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window' }).then(function (cs) {
    for (var i = 0; i < cs.length; i++) if (/\/(index\.html)?([?#].*)?$/.test(cs[i].url) && 'focus' in cs[i]) return cs[i].focus();
    return self.clients.openWindow('./');
  }));
});
