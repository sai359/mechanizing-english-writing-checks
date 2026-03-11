"use strict";
module.exports = function normalizeOptions(options = {}) {
  return {
    intensifiers: Array.isArray(options.intensifiers) ? options.intensifiers : ["very","really","quite","extremely"],
    maxPerSentence: Number.isFinite(options.maxPerSentence) ? options.maxPerSentence : 1,
    debug: options.debug === true,
  };
};
