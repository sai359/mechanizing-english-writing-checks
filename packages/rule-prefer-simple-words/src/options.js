"use strict";
module.exports = function normalizeOptions(options = {}) {
  return {
    replacements: Array.isArray(options.replacements) ? options.replacements : [
      { from: "utilize", to: "use" },
      { from: "prior to", to: "before" },
      { from: "commence", to: "begin" },
      { from: "terminate", to: "end" },
      { from: "in the vicinity of", to: "near" }
    ],
    caseInsensitive: options.caseInsensitive !== false,
    debug: options.debug === true,
  };
};
