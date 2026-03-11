/**
 * Strunk Rule 10 (heuristic):
 *   Prefer the active voice.
 *
 * Mechanization strategy:
 *   Detect a passive-like surface pattern:
 *     (be-verb) + (past participle-ish word ending in -ed or -en) + optional "by ..."
 *
 * Note:
 *   Existing textlint plugins also implement passive voice detection; evaluation will compare them later.
 */
const { forEachMatch } = require("textlint-rule-strunk-shared");

function normalizeOptions(options) {
  const o = (options && typeof options === "object") ? options : {};
  return {
    enabled: o.enabled !== false,
    // If true, require a 'by' phrase to reduce false positives.
    requireBy: o.requireBy === true
  };
}

module.exports = function rule(context, options) {
  const { Syntax, RuleError, report } = context;

  const ruleOptions = normalizeOptions(options);

  const PASSIVE_LIKE_RE =
    /\b(am|is|are|was|were|be|been|being)\b\s+(?:\w+\s+)?(\w+(?:ed|en))\b(?:\s+by\b)?/gi;

  return {
    [Syntax.Str](node) {
      if (!ruleOptions.enabled) return;
      const text = node.value;
      forEachMatch(text, PASSIVE_LIKE_RE, (m) => {
        if (ruleOptions.requireBy) {
          const tail = text.slice(m.index, Math.min(text.length, m.index + 80)).toLowerCase();
          if (!tail.includes(" by ")) return;
        }
        report(node, new RuleError("Strunk Rule 10: Prefer active voice over passive voice when possible.", { index: m.index }));
      });
    }
  };
};
