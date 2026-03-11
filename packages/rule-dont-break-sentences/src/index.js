const { forEachMatch } = require("textlint-rule-strunk-shared");

function normalizeOptions(options) {
  const o = (options && typeof options === "object") ? options : {};
  return {
    enabled: o.enabled !== false,
    starters: Array.isArray(o.starters) ? o.starters.map(String) : ["And", "But"]
  };
}

module.exports = function rule(context, options) {
  const { Syntax, RuleError, report } = context;
  const ruleOptions = normalizeOptions(options);
  const SENTENCE_START_CONJ_RE = new RegExp(`(?:^|[\\.\\?!]\\s+)(${ruleOptions.starters.join("|")})\\b`, "g");

  return {
    [Syntax.Str](node) {
      if (!ruleOptions.enabled) return;
      const text = node.value;
      forEachMatch(text, SENTENCE_START_CONJ_RE, (m) => {
        report(node, new RuleError("Strunk Rule 19: Avoid breaking sentences. Consider joining with the previous sentence.", { index: m.index }));
      });
    }
  };
};
