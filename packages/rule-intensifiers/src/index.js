"use strict";
const normalizeOptions = require("./options");

function escapeRegExp(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

module.exports = function ruleIntensifiers(context, options = {}) {
  const { Syntax, report, getSource, RuleError } = context;
  const cfg = normalizeOptions(options);
  const re = new RegExp("\\b(" + cfg.intensifiers.map(escapeRegExp).join("|") + ")\\b", "gi");

  return {
    [Syntax.Str](node) {
      const text = getSource(node);
      const matches = text.match(re) || [];
      if (matches.length > cfg.maxPerSentence) {
        report(
          node,
          new RuleError(
            `Strunk Rule 18: Too many intensifiers (${matches.length}). Consider removing or replacing them.`,
            { index: 0 }
          )
        );
      }
    },
  };
};
