"use strict";

const { parse } = require("@textlint/text-to-ast");

class TextProcessor {
  availableExtensions() {
    return [".txt", ".text"];
  }

  processor(_ext) {
    return {
      preProcess(text, _filePath) {
        return parse(text);
      },
      postProcess(messages, filePath) {
        return { messages, filePath };
      },
    };
  }
}

module.exports = {
  Processor: TextProcessor,
};
