/**
 * Strunk Rule 4 (heuristic):
 *   Place a comma before a coordinating conjunction joining independent clauses.
 *
 * Mechanization strategy:
 *   - Detect conjunction tokens (and/but/or/nor/for/so/yet).
 *   - If not preceded by a comma, report.
 *
 * Limitation:
 *   - Does not verify independent clauses (can over-flag).
 */
const { forEachMatch } = require("textlint-rule-strunk-shared");

function normalizeOptions(options) {
  const o = (options && typeof options === "object") ? options : {};
  return {
    enabled: o.enabled !== false,
    // Allow experiments to tune which conjunctions are checked.
    conjunctions: Array.isArray(o.conjunctions)
      ? o.conjunctions.map(String)
      : ["and", "but", "or", "nor", "for", "so", "yet"]
  };
}

module.exports = function rule(context, options) {
  const { Syntax, RuleError, report } = context;
  const ruleOptions = normalizeOptions(options);
  const COORD_CONJ_RE = new RegExp(`\\b(${ruleOptions.conjunctions.join("|")})\\b`, "gi");

  return {
    [Syntax.Str](node) {
      if (!ruleOptions.enabled) return;
      const text = node.value;

      forEachMatch(text, COORD_CONJ_RE, (m) => {
        const before = text.slice(0, m.index).trimEnd();
        if (!before) return;
        if (before.endsWith(",")) return;

        report(
          node,
          new RuleError(
            "Strunk Rule 4: Consider a comma before a coordinating conjunction joining independent clauses.",
            { index: m.index }
          )
        );
      });
    }
  };
};
