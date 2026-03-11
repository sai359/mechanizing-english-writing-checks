const { RuleError, forEachMatch } = require("textlint-rule-strunk-shared");
const { getNlpSentences } = require("textlint-rule-strunk-shared-nlp");

function normalizeOptions(options) {
  const o = (options && typeof options === "object") ? options : {};
  return {
    enabled: o.enabled !== false,
    mode: o.mode === "nlp" ? "nlp" : "baseline",
    baseline: Object.assign({ requireBy: false }, o.baseline || {}),
    nlp: Object.assign({ provider: "compromise", cache: true, requireBy: false }, o.nlp || {})
  };
}

const BE_VERB_PAST_PART_RE = /\b(am|is|are|was|were|be|been|being)\b\s+(?:\w+(?:ed|en|wn|pt|rt|lt)\b|made\b|done\b|seen\b|known\b|given\b|taken\b|built\b|bought\b|brought\b|found\b|kept\b|left\b|lost\b|paid\b|said\b|sold\b|sent\b|shown\b|told\b|won\b|written\b)/gi;

function findBaseline(text, opts) {
  const issues = [];
  forEachMatch(text, BE_VERB_PAST_PART_RE, (m) => {
    if (opts.requireBy) {
      const tail = text.slice(m.index, Math.min(text.length, m.index + 80)).toLowerCase();
      if (!tail.includes(" by ")) return;
    }
    issues.push({ index: m.index });
  });
  return issues;
}

function findNlp(text, opts) {
  const issues = [];
  const sentences = getNlpSentences(text, opts);
  sentences.forEach((s) => {
    const localIssues = findBaseline(s.text, { requireBy: opts.requireBy });
    localIssues.forEach((iss) => issues.push({ index: s.startIndex + iss.index }));
  });
  return issues;
}

module.exports = function rule(context, options) {
  const { Syntax, report } = context;
  const ruleOptions = normalizeOptions(options);

  return {
    [Syntax.Str](node) {
      if (!ruleOptions.enabled) return;
      const text = node.value;
      const issues = ruleOptions.mode === "nlp" ? findNlp(text, ruleOptions.nlp) : findBaseline(text, ruleOptions.baseline);
      issues.forEach((iss) => report(node, new context.RuleError("Strunk (Hard): Possible passive voice construction detected.", { index: iss.index })));
    }
  };
};
