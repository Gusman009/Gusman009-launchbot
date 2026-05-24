require("dotenv").config();

const axios = require("axios");

async function startBot() {
  try {
    console.log("Bot started...");

    setInterval(async () => {
      console.log("Checking market data...");

      try {
        const response = await axios.get(
          "https://api.coingecko.com/api/v3/ping"
        );

        console.log("API status:", response.data);
      } catch (err) {
        console.log("API request failed");
      }

    }, 10000);

  } catch (error) {
    console.log("Bot error:", error.message);
  }
}

startBot();
