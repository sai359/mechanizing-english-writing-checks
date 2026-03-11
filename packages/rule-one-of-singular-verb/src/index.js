"use strict";

/**
 * Strunk Rule 9 (heuristic):
 * After "one of", the verb should usually be singular ("is/was"), not plural ("are/were").
 *
 * False positive guard:
 * Do NOT flag cases like "one of those who are ..." (relative clause after "who").
 */
module.exports = function ruleOneOfSingularVerb(context, options = {}) {
  const { Syntax, report, getSource } = context;

  const defaults = {
    guardRelativeClause: true,
    windowSize: 80,
    relativeMarkers: ["who", "that", "which"],
    pluralVerbs: ["are", "were"],
  };

  const cfg = Object.assign({}, defaults, options);

  function escapeRegExp(s) {
    return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }

  return {
    [Syntax.Str](node) {
      const text = getSource(node);
      const lower = text.toLowerCase();

      const target = "one of";
      let idx = 0;

      while ((idx = lower.indexOf(target, idx)) !== -1) {
        const start = idx;
        const slice = text.slice(start, start + cfg.windowSize);
        const sliceLower = slice.toLowerCase();

        if (cfg.guardRelativeClause) {
          const markersRe = new RegExp("\\b(" + cfg.relativeMarkers.map(escapeRegExp).join("|") + ")\\b", "i");
          if (markersRe.test(sliceLower)) {
            idx = start + target.length;
            continue;
          }
        }

        const verbsRe = new RegExp("\\b(" + cfg.pluralVerbs.map(escapeRegExp).join("|") + ")\\b", "i");
        const m = verbsRe.exec(sliceLower);
        if (m) {
          report(
            node,
            new context.RuleError('Strunk Rule 9: After "one of", the verb should usually be singular (is/was).', {
              index: start + m.index,
            })
          );
        }

        idx = start + target.length;
      }
    },
  };
};
