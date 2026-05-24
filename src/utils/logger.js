const fs = require("fs");

function logMessage(message) {
  fs.appendFileSync(
    "./logs/bot.log",
    message + "\n"
  );
}

module.exports = {
  logMessage
};
