function safeRequire(name) {
  try {
    // eslint-disable-next-line import/no-dynamic-require, global-require
    return require(name);
  } catch (e) {
    const msg =
      `NLP provider "${name}" is not installed.\n` +
      `Install it with: npm install ${name}\n` +
      `Then re-run textlint with mode="nlp".`;
    const err = new Error(msg);
    err.cause = e;
    throw err;
  }
}

function loadCompromiseProvider() {
  const nlp = safeRequire("compromise");

  function toSentences(text) {
    const doc = nlp(text);
    const sentences = doc.sentences().out("array");

    let cursor = 0;
    return sentences.map((s) => {
      const startIndex = text.indexOf(s, cursor);
      const endIndex = startIndex >= 0 ? startIndex + s.length : cursor + s.length;
      cursor = Math.max(endIndex, cursor);

      const terms = nlp(s).terms().out("array");
      let innerCursor = 0;
      const tokens = terms.map((t) => {
        const localStart = s.indexOf(t, innerCursor);
        const localEnd = localStart >= 0 ? localStart + t.length : innerCursor + t.length;
        innerCursor = Math.max(localEnd, innerCursor);
        const base = startIndex >= 0 ? startIndex : 0;
        return {
          text: t,
          norm: String(t).toLowerCase(),
          tag: "",
          startIndex: base + Math.max(localStart, 0),
          endIndex: base + Math.max(localEnd, 0)
        };
      });

      return {
        text: s,
        startIndex: Math.max(startIndex, 0),
        endIndex: Math.max(endIndex, 0),
        tokens
      };
    });
  }

  return { toSentences };
}

module.exports = { loadCompromiseProvider };
