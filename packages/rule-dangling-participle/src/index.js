const { RuleError } = require("textlint-rule-strunk-shared");
const baseline = require("./modes/baseline");
const nlpMode = require("./modes/nlp");

function normalizeOptions(options) {
  const o = (options && typeof options === "object") ? options : {};
  return {
    enabled: o.enabled !== false,
    mode: o.mode === "nlp" ? "nlp" : "baseline",
    baseline: Object.assign({ requireComma: true }, o.baseline || {}),
    nlp: Object.assign({ provider: "compromise", cache: true }, o.nlp || {})
  };
}

module.exports = function rule(context, options) {
  const { Syntax, report } = context;
  const ruleOptions = normalizeOptions(options);
  const findIssues = ruleOptions.mode === "nlp" ? nlpMode.findIssues : baseline.findIssues;

  return {
    [Syntax.Str](node) {
      if (!ruleOptions.enabled) return;
      const issues = findIssues({ text: node.value, options: ruleOptions });
      issues.forEach((iss) => report(node, new context.RuleError(iss.message, { index: iss.index })));
    }
  };
};
