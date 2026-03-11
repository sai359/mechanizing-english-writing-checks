"use strict";
const normalizeOptions = require("./options");

module.exports = function ruleWhichThat(context, options = {}) {
  const { Syntax, report, getSource, RuleError } = context;
  const cfg = normalizeOptions(options);

  return {
    [Syntax.Str](node) {
      const text = getSource(node);

      if (cfg.flagWhichWithoutComma) {
        const re = /\bwhich\b/gi;
        let m;
        while ((m = re.exec(text)) !== null) {
          const left = text.slice(Math.max(0, m.index - 30), m.index);
          if (!/,\s*$/.test(left)) {
            report(
              node,
              new RuleError(
                'Strunk Rule 11: Consider using "that" for restrictive clauses (heuristic: "which" without comma).',
                { index: m.index }
              )
            );
          }
        }
      }

      if (cfg.flagThatWithComma) {
        const re2 = /,\s+that\b/gi;
        let m2;
        while ((m2 = re2.exec(text)) !== null) {
          report(
            node,
            new RuleError(
              'Strunk Rule 11: Consider using "which" for nonrestrictive clauses (heuristic: ", that").',
              { index: m2.index + 2 }
            )
          );
        }
      }
    },
  };
};
