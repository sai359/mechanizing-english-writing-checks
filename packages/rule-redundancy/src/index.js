"use strict";
const normalizeOptions = require("./options");

function escapeRegExp(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

module.exports = function ruleRedundancy(context, options = {}) {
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
              `Strunk Rule 22: Possible redundancy ("${ph}"). Consider simplifying.`,
              { index: m.index }
            )
          );
        }
      }
    },
  };
};
