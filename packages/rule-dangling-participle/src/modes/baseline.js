function findIssues({ text, options }) {
  const issues = [];
  const re = options.baseline.requireComma
    ? /(?:^|[\.!\?]\s+)([A-Z][a-z]+ing)\b[^,\n]{0,80},\s+the\s+\w+/g
    : /(?:^|[\.!\?]\s+)([A-Z][a-z]+ing)\b.{0,120}\bthe\s+\w+/g;

  let m;
  while ((m = re.exec(text)) !== null) {
    issues.push({ index: m.index, message: "Strunk (Hard): Possible dangling participle. Ensure the introductory phrase modifies the subject." });
  }
  return issues;
}
module.exports = { findIssues };
