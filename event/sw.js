// 電波が切れても画面を開けるように、最後の版を電話に残す。Squareからの戻りの中身は残さない
var C='nawod-kaikei-page-5';
self.addEventListener('install',function(e){e.waitUntil(caches.open(C).then(function(c){return c.add('./')}).then(function(){return self.skipWaiting()}))});
self.addEventListener('activate',function(e){e.waitUntil(self.clients.claim())});
self.addEventListener('fetch',function(e){
 if(e.request.mode!=='navigate')return;
 e.respondWith(new Promise(function(ok){
  var done=0,old=function(){return caches.match('./').then(function(r){if(r&&!done){done=1;ok(r)}return r})};
  var t=setTimeout(old,3000);
  fetch(e.request).then(function(r){clearTimeout(t);if(r.ok&&!new URL(e.request.url).search){var k=r.clone();caches.open(C).then(function(c){c.put('./',k)})}if(!done){done=1;ok(r)}},
   function(){clearTimeout(t);old().then(function(r){if(!r&&!done){done=1;ok(Response.error())}})})}))});
