function findIssues({ text }) {
  const issues = [];
  const patterns = [
    { re: /\b(He|She|It)\s+are\b/g, msg: "singular subject with plural verb ('are')" },
    { re: /\b(They|We|You)\s+is\b/g, msg: "plural subject with singular verb ('is')" }
  ];
  patterns.forEach(({ re, msg }) => {
    let m;
    while ((m = re.exec(text)) !== null) issues.push({ index: m.index, message: `Strunk (Hard): ${msg}.` });
  });
  return issues;
}
module.exports = { findIssues };
