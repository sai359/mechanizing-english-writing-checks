"use strict";
module.exports = function normalizeOptions(options = {}) {
  return {
    negators: Array.isArray(options.negators) ? options.negators : ["not","no","never","nothing","none","nobody","nowhere"],
    windowSize: Number.isFinite(options.windowSize) ? options.windowSize : 40,
    debug: options.debug === true,
  };
};
