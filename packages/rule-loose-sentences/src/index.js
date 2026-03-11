function normalizeOptions(options) {
  const o = (options && typeof options === "object") ? options : {};
  return {
    enabled: o.enabled !== false,
    andThreshold: Number.isFinite(o.andThreshold) ? o.andThreshold : 3
  };
}

module.exports = function rule(context, options) {
  const { Syntax, RuleError, report } = context;
  const ruleOptions = normalizeOptions(options);
  const AND_THRESHOLD = ruleOptions.andThreshold;
  const AND_RE = /\band\b/gi;

  return {
    [Syntax.Str](node) {
      if (!ruleOptions.enabled) return;
      const count = (node.value.match(AND_RE) || []).length;
      if (count >= AND_THRESHOLD) {
        report(node, new RuleError("Strunk Rule 14: Sentence may be loose/over-coordinated (many 'and'). Consider revising.", { index: 0 }));
      }
    }
  };
};
