const { loadCompromiseProvider } = require("./providers/compromise");

function loadProvider(key) {
  switch (key) {
    case "compromise":
      return loadCompromiseProvider();
    default:
      throw new Error(`Unknown NLP provider: ${key}`);
  }
}

module.exports = { loadProvider };
