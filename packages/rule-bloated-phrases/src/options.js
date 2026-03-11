"use strict";
module.exports = function normalizeOptions(options = {}) {
  return {
    phrases: Array.isArray(options.phrases) ? options.phrases : [
      "in the event that",
      "at this point in time",
      "with regard to",
      "due to the fact that",
      "for the purpose of"
    ],
    caseInsensitive: options.caseInsensitive !== false,
    debug: options.debug === true,
  };
};
