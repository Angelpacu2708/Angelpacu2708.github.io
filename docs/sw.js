// Una versión antigua de "Mis gastos" se publicó aquí con su propio service worker.
// Este archivo lo sustituye y se da de baja solo. No borra cachés: la app real
// (/FinanceApp/) usa el mismo nombre de caché y la necesita para funcionar sin conexión.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => {
  e.waitUntil(self.registration.unregister());
});
