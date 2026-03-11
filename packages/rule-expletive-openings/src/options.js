"use strict";
module.exports = function normalizeOptions(options = {}) {
  return {
    patterns: Array.isArray(options.patterns) ? options.patterns : ["there is", "there are", "it is"],
    ignoreWeather: options.ignoreWeather !== false,
    debug: options.debug === true,
  };
};
