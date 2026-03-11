const { getNlpSentences } = require("textlint-rule-strunk-shared-nlp");

function findIssues({ text, options }) {
  const issues = [];
  const sentences = getNlpSentences(text, options.nlp);

  sentences.forEach((s) => {
    const t0 = s.tokens[0] ? s.tokens[0].text : "";
    if (!/^[A-Z][a-z]+ing$/.test(t0)) return;
    const commaTok = s.tokens.find((t, i) => i < 12 && t.text.includes(","));
    if (!commaTok) return;

    const afterCommaIndex = s.tokens.findIndex((t) => t.startIndex >= commaTok.endIndex);
    if (afterCommaIndex >= 0 && s.tokens[afterCommaIndex] && s.tokens[afterCommaIndex].norm === "the") {
      issues.push({ index: s.startIndex, message: "Strunk (Hard/NLP): Possible dangling participle (token-based)." });
    }
  });

  return issues;
}
module.exports = { findIssues };
