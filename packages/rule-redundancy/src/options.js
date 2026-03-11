"use strict";
module.exports = function normalizeOptions(options = {}) {
  return {
    phrases: Array.isArray(options.phrases) ? options.phrases : [
      "final outcome",
      "basic fundamentals",
      "past history",
      "future plans",
      "end result"
    ],
    caseInsensitive: options.caseInsensitive !== false,
    debug: options.debug === true,
  };
};
