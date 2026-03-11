"use strict";
const normalizeOptions = require("./options");

function escapeRegExp(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

module.exports = function ruleBloatedPhrases(context, options = {}) {
  const { Syntax, report, getSource, RuleError } = context;
  const cfg = normalizeOptions(options);
  const flags = cfg.caseInsensitive ? "gi" : "g";

  return {
    [Syntax.Str](node) {
      const text = getSource(node);
      for (const ph of cfg.phrases) {
        const re = new RegExp("\\b" + escapeRegExp(ph) + "\\b", flags);
        let m;
        while ((m = re.exec(text)) !== null) {
          report(
            node,
            new RuleError(
              `Strunk Rule 23: Consider replacing bloated phrase "${ph}" with a simpler alternative.`,
              { index: m.index }
            )
          );
        }
      }
    },
  };
};
