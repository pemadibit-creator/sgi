// SGI: service worker mínimo. Permite instalar o app na tela do celular e mostrar os alertas do SGI.
// Não guarda dados: tudo vem sempre do servidor.
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',()=>{});
// toque no alerta: abre (ou traz para frente) o SGI na tela do aviso
self.addEventListener('notificationclick',e=>{
  e.notification.close();
  const tela=(e.notification.data||{}).tela;
  e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(cs=>{
    const c=cs.find(x=>x.url.includes(self.registration.scope));
    if(c){if(tela)c.postMessage({tela});return c.focus()}
    return self.clients.openWindow(self.registration.scope);
  }));
});
