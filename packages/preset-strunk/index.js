/**
 * textlint preset entrypoint.
 *
 * Users enable via:
 *   { "rules": { "preset-strunk": true } }
 *
 * Each rule is namespaced as: strunk-<ruleNumber>-<slug>
 */
module.exports = {
  rules: {
    "strunk-01-possessive-s": require("textlint-rule-strunk-01-possessive-s"),
    "strunk-04-comma-conjunction": require("textlint-rule-strunk-04-comma-conjunction"),
    "strunk-09-one-of-singular-verb": require("textlint-rule-strunk-09-one-of-singular-verb"),
    "strunk-10-active-voice": require("textlint-rule-strunk-10-active-voice"),
    "strunk-13-omit-needless-words": require("textlint-rule-strunk-13-omit-needless-words"),
    "strunk-14-loose-sentences": require("textlint-rule-strunk-14-loose-sentences"),
    "strunk-16-vague-words": require("textlint-rule-strunk-16-vague-words"),
    "strunk-19-dont-break-sentences": require("textlint-rule-strunk-19-dont-break-sentences"),
    "strunk-20-keep-related-words-together": require("textlint-rule-strunk-20-keep-related-words-together"),
    "strunk-21-consistent-tense": require("textlint-rule-strunk-21-consistent-tense")
  },
  rulesConfig: {
    "strunk-01-possessive-s": { "enabled": true },
    "strunk-04-comma-conjunction": { "enabled": true },
    "strunk-09-one-of-singular-verb": { "enabled": true, "guardEnabled": true, "windowChars": 120 },
    "strunk-10-active-voice": { "enabled": true, "requireBy": false },
    "strunk-13-omit-needless-words": { "enabled": true },
    "strunk-14-loose-sentences": { "enabled": true, "andThreshold": 3 },
    "strunk-16-vague-words": { "enabled": true },
    "strunk-19-dont-break-sentences": { "enabled": true },
    "strunk-20-keep-related-words-together": { "enabled": true },
    "strunk-21-consistent-tense": { "enabled": true },
    "strunk-22-passive-voice-advanced": { "enabled": false, "mode": "baseline" },
    "strunk-23-subject-verb-agreement": { "enabled": false, "mode": "baseline" },
    "strunk-24-dangling-participle": { "enabled": false, "mode": "baseline" }
  }
};
