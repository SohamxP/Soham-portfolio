// Read-only public Chess.com data. No API key, credentials or streak inference.
const TTL = 12 * 60 * 60 * 1000;
const RETRY_DELAY = 10 * 60 * 1000;
const memory = new Map();
const pending = new Map();
const attempts = new Map();
const cacheKey = username => 'personal-chess-v1:' + username.toLowerCase();
export function readChessCache(username) {
  if(!username) return null;
  const key=cacheKey(username);
  if(memory.has(key)) return memory.get(key);
  try {
    const value=JSON.parse(localStorage.getItem(key) || 'null');
    if(value && typeof value.fetchedAt==='string' && Array.isArray(value.ratings)) {
      memory.set(key,value); return value;
    }
  } catch { /* browser storage optional */ }
  return null;
}
function store(username,value) {
  const key=cacheKey(username);
  memory.set(key,value);
  try { localStorage.setItem(key,JSON.stringify(value)); } catch { /* storage optional */ }
}
async function getJson(url) {
  const controller=new AbortController();
  const timeout=setTimeout(()=>controller.abort(),6000);
  try {
    const response=await fetch(url,{signal:controller.signal,credentials:'omit',referrerPolicy:'no-referrer'});
    if(!response.ok) throw new Error('Chess.com request failed: '+response.status);
    return await response.json();
  } finally { clearTimeout(timeout); }
}
function safeAvatar(value) {
  try {
    const url=new URL(value);
    return url.protocol==='https:' && (url.hostname==='chess.com' || url.hostname.endsWith('.chess.com') || url.hostname==='chesscomfiles.com' || url.hostname.endsWith('.chesscomfiles.com')) ? url.href : '';
  } catch { return ''; }
}
export function loadChessProfile(username) {
  if(!username) return Promise.resolve(null);
  const key=cacheKey(username), cached=readChessCache(username);
  const age=cached ? Date.now()-Date.parse(cached.fetchedAt) : Infinity;
  if(cached && age>=0 && age<TTL) return Promise.resolve(cached);
  if(pending.has(key)) return pending.get(key);
  if(Date.now()-(attempts.get(key)||0)<RETRY_DELAY) return Promise.resolve(cached);
  attempts.set(key,Date.now());
  const task=(async()=>{
    const base='https://api.chess.com/pub/player/'+encodeURIComponent(username.toLowerCase());
    // Serial requests avoid the public API's parallel-request rate limit.
    // Keep the last successful complete snapshot if refresh fails.
    try {
      const profile=await getJson(base);
      const stats=await getJson(base+'/stats');
      const ratings=[['Rapid','chess_rapid'],['Blitz','chess_blitz'],['Bullet','chess_bullet']].flatMap(([label,field])=>{
        const rating=stats[field]?.last?.rating;
        return Number.isFinite(rating) && rating>0 ? [{label,rating}] : [];
      });
      const value={avatar:safeAvatar(profile.avatar),ratings,fetchedAt:new Date().toISOString()};
      store(username,value);
      return value;
    } catch { return cached; }
  })().finally(()=>pending.delete(key));
  pending.set(key,task);
  return task;
}
