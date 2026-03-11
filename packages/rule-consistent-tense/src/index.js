function normalizeOptions(options) {
  const o = (options && typeof options === "object") ? options : {};
  return {
    enabled: o.enabled !== false,
    pastAux: Array.isArray(o.pastAux) ? o.pastAux.map(String) : ["was", "were", "did", "had"],
    presentAux: Array.isArray(o.presentAux) ? o.presentAux.map(String) : ["is", "are", "does", "has"]
  };
}

module.exports = function rule(context, options) {
  const { Syntax, RuleError, report } = context;
  const ruleOptions = normalizeOptions(options);
  const PAST_AUX_RE = new RegExp(`\\b(${ruleOptions.pastAux.join("|")})\\b`, "i");
  const PRESENT_AUX_RE = new RegExp(`\\b(${ruleOptions.presentAux.join("|")})\\b`, "i");

  return {
    [Syntax.Str](node) {
      if (!ruleOptions.enabled) return;
      const text = node.value;
      if (PAST_AUX_RE.test(text) && PRESENT_AUX_RE.test(text)) {
        report(node, new RuleError("Strunk Rule 21: Tense may be inconsistent. Keep the summary in one tense.", { index: 0 }));
      }
    }
  };
};
