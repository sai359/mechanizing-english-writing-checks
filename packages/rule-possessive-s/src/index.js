/**
 * Strunk Rule 1 (conservative heuristic):
 *   Use ’s for singular possessives.
 *
 * Why conservative?
 *   A naïve rule that flags any `s'` creates many false positives because
 *   plural possessives are correctly written as apostrophe-only (e.g., "students' common room").
 *
 * This implementation therefore targets a more reliable singular case:
 *   Proper names ending in 's' written as `James'` instead of `James's`.
 *
 * Examples:
 *   - Flag: "James' book"  -> suggest "James's book"
 *   - Do NOT flag: "students' common room" (plural possessive)
 *
 * Limitation:
 *   Higher precision, lower recall (won't catch all possessive mistakes).
 */
const { forEachMatch } = require("textlint-rule-strunk-shared");

function normalizeOptions(options) {
  const o = (options && typeof options === "object") ? options : {};
  return {
    enabled: o.enabled !== false,
    // Allow experiments to tune plural-guard list (conservative default).
    pluralGuardWords: Array.isArray(o.pluralGuardWords)
      ? o.pluralGuardWords
      : ["Students", "Teachers", "Parents", "Workers"]
  };
}

module.exports = function rule(context, options) {
  const { Syntax, RuleError, report } = context;

  // Proper-name heuristic: Capitalized word ending with 's' + apostrophe only.
  // Guard list: some plural common nouns may be capitalized at sentence start (e.g., "Students' ..."),
// which would otherwise look like a proper name. This keeps the rule conservative.
// (We prefer a small, explicit guard list rather than risk widespread false positives.)
const ruleOptions = normalizeOptions(options);

  const PLURAL_GUARD_WORDS = new Set(ruleOptions.pluralGuardWords);

const PROPER_NAME_S_APOSTROPHE_RE = /\b([A-Z][a-z]+s)'(?=\s|[\.,;:!\?\)]|$)/g;

  return {
    [Syntax.Str](node) {
      if (!ruleOptions.enabled) return;
      const text = node.value;

      forEachMatch(text, PROPER_NAME_S_APOSTROPHE_RE, (m) => {
  const token = m[1]; // captured word without apostrophe
  if (PLURAL_GUARD_WORDS.has(token)) return;
        report(
          node,
          new RuleError("Strunk Rule 1: Use ’s for singular possessives (e.g., “James’s”).", {
            index: m.index
          })
        );
      });
    }
  };
};
