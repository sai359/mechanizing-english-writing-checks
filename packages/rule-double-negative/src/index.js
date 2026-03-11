"use strict";
const normalizeOptions = require("./options");

function escapeRegExp(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

module.exports = function ruleDoubleNegative(context, options = {}) {
  const { Syntax, report, getSource, RuleError } = context;
  const cfg = normalizeOptions(options);
  const negRe = new RegExp("\\b(" + cfg.negators.map(escapeRegExp).join("|") + ")\\b", "i");

  return {
    [Syntax.Str](node) {
      const text = getSource(node);
      const lower = text.toLowerCase();

      const firstNeg = /\b(?:not|\w+n't)\b/i.exec(lower);
      if (!firstNeg) return;

      const slice = lower.slice(firstNeg.index + firstNeg[0].length, firstNeg.index + firstNeg[0].length + cfg.windowSize);
      const m2 = negRe.exec(slice);
      if (m2) {
        report(
          node,
          new RuleError(
            "Strunk Rule 17: Possible double negative detected. Consider rewriting to a single negation.",
            { index: firstNeg.index }
          )
        );
      }
    },
  };
};
