const { forEachMatch } = require("textlint-rule-strunk-shared");

function normalizeOptions(options) {
  const o = (options && typeof options === "object") ? options : {};
  return {
    enabled: o.enabled !== false,
    words: Array.isArray(o.words) ? o.words.map(String) : ["very", "really", "quite", "things", "stuff"]
  };
}

module.exports = function rule(context, options) {
  const { Syntax, RuleError, report } = context;
  const ruleOptions = normalizeOptions(options);
  const VAGUE_WORD_RE = new RegExp(`\\b(${ruleOptions.words.join("|")})\\b`, "gi");

  return {
    [Syntax.Str](node) {
      if (!ruleOptions.enabled) return;
      const text = node.value;
      forEachMatch(text, VAGUE_WORD_RE, (m) => {
        report(node, new RuleError("Strunk Rule 16: Replace vague word with a more specific term.", { index: m.index }));
      });
    }
  };
};
