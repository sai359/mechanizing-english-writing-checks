const { getNlpSentences } = require("textlint-rule-strunk-shared-nlp");

function findIssues({ text, options }) {
  const issues = [];
  const sentences = getNlpSentences(text, options.nlp);
  sentences.forEach((s) => {
    const toks = s.tokens.map((t) => t.text);
    for (let i = 0; i < toks.length - 1; i++) {
      const a = toks[i], b = toks[i + 1];
      const idx = s.tokens[i].startIndex;
      if ((a === "He" || a === "She" || a === "It") && b === "are") issues.push({ index: idx, message: "Strunk (Hard/NLP): singular pronoun with 'are'." });
      if ((a === "They" || a === "We" || a === "You") && b === "is") issues.push({ index: idx, message: "Strunk (Hard/NLP): plural pronoun with 'is'." });
    }
  });
  return issues;
}
module.exports = { findIssues };
