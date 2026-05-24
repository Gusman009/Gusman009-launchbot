const { logMessage } = require("./utils/logger");

setInterval(() => {
  const time = new Date().toLocaleTimeString();

  console.log("Watcher running at:", time);

  logMessage("Watcher checked at " + time);
}, 5000);
