const crypto = require("crypto");
const { getFromCache, putInCache } = require("./cache");
const { loadProvider } = require("./providers");

function sha1(s) {
  return crypto.createHash("sha1").update(String(s)).digest("hex");
}

/**
 * @param {string} text
 * @param {{provider?: string, cache?: boolean}} [options]
 * @returns {Array<{text: string, startIndex: number, endIndex: number, tokens: Array<{text: string, norm: string, tag: string, startIndex: number, endIndex: number}>}>}
 */
function getNlpSentences(text, options = {}) {
  const providerKey = options.provider || "compromise";
  const useCache = options.cache !== false;

  const cacheKey = `${providerKey}:${sha1(text)}`;
  if (useCache) {
    const hit = getFromCache(cacheKey);
    if (hit) return hit;
  }

  const provider = loadProvider(providerKey);
  const sentences = provider.toSentences(text);

  if (useCache) putInCache(cacheKey, sentences);
  return sentences;
}

module.exports = { getNlpSentences };
