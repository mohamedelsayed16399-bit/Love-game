// مسودة service worker محلية — دورة تطوير ثانية في حلقة 2026-11-30_0359 (مشتقة من قائمة ملفات المصدر الحقيقي، لم تُختبر بالتشغيل)
// المشروع: Love-game | الكاش: love-game-<CACHE_VERSION> | CORE من لقطة المصدر الحقيقي (sources/Love-game/) فقط
// عند أي تحديث للملفات: غيّر قيمة CACHE_VERSION عشان الكاش القديم يتنضف والتحديث يوصل للمستخدمين
const CACHE_VERSION = '2026-12-06-5';
const CACHE = 'love-game-' + CACHE_VERSION;
const PREFIX = 'love-game-';
function isOwnCache(k) { return k.startsWith(PREFIX) && k !== CACHE; }
const CORE = ['./', './index.html'];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(CORE)).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter(isOwnCache).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => { e.respondWith(caches.match(e.request).then((r) => r || fetch(e.request).catch(() => caches.match('./index.html')))); });
// offline fallback: عند فشل الشبكة يُقدَّم index.html من الكاش إن وُجد (offline)
