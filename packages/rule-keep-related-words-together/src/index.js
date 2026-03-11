/**
 * Strunk Rule 20 (heuristic):
 *   Keep related words together.
 *
 * Mechanization strategy:
 *   - Flag ambiguous patterns like: "Only he said ..."
 *
 * Options:
 *   - enabled: boolean (default true)
 *   - subjects: array of pronouns/subjects to check (default ["I","we","you","he","she","they"])
 *   - includeProperNouns: boolean (default true) — if true, also matches capitalized proper nouns.
 */
function normalizeOptions(options) {
  const o = (options && typeof options === "object") ? options : {};
  return {
    enabled: o.enabled !== false,
    subjects: Array.isArray(o.subjects) ? o.subjects.map(String) : ["I", "we", "you", "he", "she", "they"],
    includeProperNouns: o.includeProperNouns !== false
  };
}

function escapeRegExp(str) {
  // Escapes: . * + ? ^ $ { } ( ) | [ ] \
  return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

const { forEachMatch } = require("textlint-rule-strunk-shared");

module.exports = function rule(context, options) {
  const { Syntax, RuleError, report } = context;
  const ruleOptions = normalizeOptions(options);

  const subj = ruleOptions.subjects.map(escapeRegExp).join("|");
  const proper = ruleOptions.includeProperNouns ? "|[A-Z][a-z]+" : "";
  const ONLY_SUBJECT_VERB_RE = new RegExp(`\\bOnly\\s+(${subj}${proper})\\s+\\w+`, "g");

  return {
    [Syntax.Str](node) {
      if (!ruleOptions.enabled) return;
      const text = node.value;
      forEachMatch(text, ONLY_SUBJECT_VERB_RE, (m) => {
        report(
          node,
          new RuleError("Strunk Rule 20: 'Only' may be misplaced. Move it next to the word it modifies.", {
            index: m.index
          })
        );
      });
    }
  };
};
