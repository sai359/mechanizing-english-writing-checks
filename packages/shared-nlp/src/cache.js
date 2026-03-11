const CACHE = new Map();
function getFromCache(key) { return CACHE.get(key); }
function putInCache(key, value) { CACHE.set(key, value); }
module.exports = { getFromCache, putInCache };
