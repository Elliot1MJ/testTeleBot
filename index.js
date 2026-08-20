require("dotenv").config();

const TelegramBot = require("node-telegram-bot-api");

const token = process.env.BOT_TOKEN;

if (!token) {
  throw new Error("BOT_TOKEN is required. Add it to your environment or .env file.");
}

const bot = new TelegramBot(token, { polling: true });

bot.onText(/\/start/, (msg) => {
  const chatId = msg.chat.id;
  const firstName = msg.from?.first_name || "صديقي";

  bot.sendMessage(chatId, `أهلاً ${firstName}! 👋\nمرحباً بك في البوت.`);
});

bot.on("polling_error", (error) => {
  console.error("Polling error:", error.message);
});

console.log("Telegram bot is running...");
