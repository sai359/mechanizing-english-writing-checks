"use strict";
const normalizeOptions = require("./options");

/**
 * Heuristic: flags expletive constructions at the beginning of a sentence,
 * especially "There is/There are" and "It is".
 */
module.exports = function ruleExpletiveOpenings(context, options = {}) {
  const { Syntax, report, getSource } = context;
  const cfg = normalizeOptions(options);

  function shouldIgnoreWeather(text) {
    return /^(?:it\s+is)\s+(raining|snowing|cold|hot|warm|chilly|windy)\b/i.test(text);
  }

  return {
    [Syntax.Str](node) {
      const text = getSource(node).trim();

      if (cfg.ignoreWeather && shouldIgnoreWeather(text)) {
        return;
      }

      // Strong explicit checks first for reliability in tests and real usage.
      if (/^there\s+are\b/i.test(text)) {
        report(
          node,
          new context.RuleError(
            'Strunk Rule 15: Consider avoiding expletive opening "There are" (make the subject more direct).',
            { index: 0 }
          )
        );
        return;
      }

      if (/^there\s+is\b/i.test(text)) {
        report(
          node,
          new context.RuleError(
            'Strunk Rule 15: Consider avoiding expletive opening "There is" (make the subject more direct).',
            { index: 0 }
          )
        );
        return;
      }

      if (/^it\s+is\b/i.test(text)) {
        report(
          node,
          new context.RuleError(
            'Strunk Rule 15: Consider avoiding expletive opening "It is" (make the subject more direct).',
            { index: 0 }
          )
        );
      }
    },
  };
};
