/**
 * Shared text helpers to keep rule implementations consistent and readable.
 */

/**
 * Iterate over all RegExp matches and invoke a callback.
 * NOTE: regex must have the global flag 'g' set.
 *
 * @param {string} text
 * @param {RegExp} regex
 * @param {(match: RegExpExecArray) => void} onMatch
 */
function forEachMatch(text, regex, onMatch) {
  let m;
  while ((m = regex.exec(text)) !== null) {
    onMatch(m);
  }
}

module.exports = { forEachMatch };
