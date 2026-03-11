"use strict";
module.exports = function normalizeOptions(options = {}) {
  return {
    flagWhichWithoutComma: options.flagWhichWithoutComma !== false,
    flagThatWithComma: options.flagThatWithComma !== false,
    debug: options.debug === true,
  };
};
