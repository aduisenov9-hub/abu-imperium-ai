const TelegramBot = require("node-telegram-bot-api");

const TOKEN = process.env.BOT_TOKEN;

if (!TOKEN) {
  console.error("BOT_TOKEN табылган жок!");
  process.exit(1);
}

const bot = new TelegramBot(TOKEN, { polling: true });

bot.onText(/\/start/, (msg) => {
  bot.sendMessage(
    msg.chat.id,
    "👑 ABU IMPERIUM AI\n\nКош келиңиз!\n\nМенюну көрүү үчүн .menu жазыңыз."
  );
});

bot.on("message", (msg) => {
  if (!msg.text) return;

  const command = msg.text.trim().toLowerCase();

  if (command === ".menu") {
    bot.sendMessage(
      msg.chat.id,
      "👑 ABU IMPERIUM AI — БАШКЫ МЕНЮ\n\n" +
      "🤖 .ai — AI жардамчы\n" +
      "🌐 .translate — Котормочу\n" +
      "👤 .profile — Профиль\n" +
      "🎮 .game — Оюндар\n" +
      "📊 .stats — Статистика\n" +
      "⚙️ .settings — Жөндөөлөр\n" +
      "❓ .help — Жардам"
    );
  }

  if (command === ".help") {
    bot.sendMessage(msg.chat.id, "Жардам үчүн .menu командасын жазыңыз.");
  }

  if (command === ".ai") {
    bot.sendMessage(msg.chat.id, "🤖 AI жардамчы азырынча даярдалып жатат.");
  }

  if (command === ".translate") {
    bot.sendMessage(msg.chat.id, "🌐 Котормочу азырынча даярдалып жатат.");
  }

  if (command === ".profile") {
    bot.sendMessage(msg.chat.id, "👤 Сиздин Telegram профилиңиз.");
  }

  if (command === ".game") {
    bot.sendMessage(msg.chat.id, "🎮 Оюндар жакында кошулат.");
  }

  if (command === ".stats") {
    bot.sendMessage(msg.chat.id, "📊 Статистика азырынча даярдалууда.");
  }

  if (command === ".settings") {
    bot.sendMessage(msg.chat.id, "⚙️ Жөндөөлөр жакында кошулат.");
  }
});

bot.on("polling_error", (error) => {
  console.error("Telegram катасы:", error.message);
});

console.log("👑 ABU IMPERIUM AI ишке даяр!");
