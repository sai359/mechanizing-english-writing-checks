function normalizeOptions(options) {
  const o = (options && typeof options === "object") ? options : {};
  return {
    enabled: o.enabled !== false,
    phrases: Array.isArray(o.phrases) ? o.phrases.map(String) : null
  };
}

module.exports = function rule(context, options) {
  const { Syntax, RuleError, report } = context;

  const ruleOptions = normalizeOptions(options);

  const WORDY_PHRASES = ruleOptions.phrases ?? [
    "in order to",
    "due to the fact that",
    "at this point in time",
    "in the event that",
    "for the purpose of"
  ];

  return {
    [Syntax.Str](node) {
      if (!ruleOptions.enabled) return;
      const lower = node.value.toLowerCase();
      for (const phrase of WORDY_PHRASES) {
        const idx = lower.indexOf(phrase);
        if (idx === -1) continue;
        report(node, new RuleError(`Strunk Rule 13: Omit needless words (consider removing: "${phrase}").`, { index: idx }));
      }
    }
  };
};
