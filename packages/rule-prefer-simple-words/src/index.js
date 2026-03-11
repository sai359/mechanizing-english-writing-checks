"use strict";
const normalizeOptions = require("./options");

function escapeRegExp(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function buildPattern(from) {
  const trimmed = String(from).trim();
  // If it's a single word, allow a few common English suffixes so "utilized" matches "utilize".
  if (!/\s/.test(trimmed)) {
    return `\\b${escapeRegExp(trimmed)}(?:d|s|ing)?\\b`;
  }
  return `\\b${escapeRegExp(trimmed)}\\b`;
}

/**
 * Strunk-style simplification: flags 'fancy' words/phrases and suggests simpler alternatives.
 */
module.exports = function rulePreferSimpleWords(context, options = {}) {
  const { Syntax, report, getSource } = context;
  const cfg = normalizeOptions(options);

  return {
    [Syntax.Str](node) {
      const text = getSource(node);
      const flags = cfg.caseInsensitive ? "gi" : "g";

      for (const rep of cfg.replacements) {
        const re = new RegExp(buildPattern(rep.from), flags);
        let m;
        while ((m = re.exec(text)) !== null) {
          report(
            node,
            new context.RuleError(
              `Strunk Rule 12: Prefer simpler wording. Consider "${rep.to}" instead of "${m[0]}".`,
              { index: m.index }
            )
          );
        }
      }
    },
  };
};
