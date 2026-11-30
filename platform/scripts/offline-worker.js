/* Generated build configuration is prepended by check-export.mjs. */
const PREFIX="origin-offline-"+self.registration.scope+"-";
const current=PREFIX+ORIGIN_OFFLINE_RELEASE+"-";
self.addEventListener("install",()=>{ /* No downloads without a learner's request. */ });
self.addEventListener("activate",event=>event.waitUntil(self.clients.claim()));
function scoped(url){return url.origin===self.location.origin&&url.href.startsWith(self.registration.scope)}
async function saved(request){
 for(const academy of ["junior","advanced"]){
  const name=current+academy;
  if(!(await caches.has(name)))continue;
  const cache=await caches.open(name);
  if(!await cache.match(new URL(".offline-complete",self.registration.scope)))continue;
  const hit=await cache.match(request);if(hit)return hit;
  if(request.mode==="navigate"&&new URL(request.url).pathname===new URL(self.registration.scope).pathname){const home=await cache.match(self.registration.scope);if(home)return home}
 }
 return undefined;
}
self.addEventListener("fetch",event=>{
 const req=event.request,url=new URL(req.url);
 if(req.method!=="GET"||!scoped(url))return;
 event.respondWith((async()=>{
  try{return await fetch(req)}catch{
   const hit=await saved(req);
   if(hit)return hit;
   return new Response("This resource is not saved for offline use. Reconnect to the internet.",{status:503,headers:{"Content-Type":"text/plain; charset=utf-8"}});
  }
 })());
});
