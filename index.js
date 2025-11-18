const TelegramBot  = require("node-telegram-bot-api")

const token = "8230701287:AAEgM4MhcEoDMyCs2X_3t_QS6KaXtdwlp_E"

// 🔄 включаем polling (бот будет слушать обновления)
const bot = new TelegramBot(token, { polling: true });

// 🧠 временное хранилище данных пользователей
const userData = {};

// команда /start
bot.onText(/\/start/, (msg) => {
  const chatId = msg.chat.id;
  userData[chatId] = {}; // создаём запись для пользователя

  bot.sendMessage(chatId, "Введите свой никнейм:");
  userData[chatId].step = "nickname";
});

// обработка всех сообщений
bot.on("message", (msg) => {
  const chatId = msg.chat.id;
  const text = msg.text;

  // если пользователь не начал через /start — игнорируем
  if (!userData[chatId] || !userData[chatId].step) return;

  const step = userData[chatId].step;

  if (step === "nickname") {
    userData[chatId].nickname = text;
    userData[chatId].step = "mmr";
    bot.sendMessage(chatId, "Благодарю, введите далее свой ммр:");
  }
  else if (step === "mmr") {
    userData[chatId].mmr = text;
    userData[chatId].step = "roles";
    bot.sendMessage(chatId, "Введите роль/роли, на которых готовы играть:");
  }
  else if (step === "roles") {
    userData[chatId].roles = text;
    userData[chatId].step = "done";

    bot.sendMessage(chatId, "Спасибо! Данные сохранены ✅");

    // ✉️ теперь отправляем всё тебе (владельцу)
    const myTelegramId = 279997506; // <-- сюда вставь свой Telegram ID (объясню ниже, как его узнать)
    const info = `🧾 Новая анкета:
👤 Никнейм: ${userData[chatId].nickname}
🏅 ММР: ${userData[chatId].mmr}
🎮 Роли: ${userData[chatId].roles}
🆔 Telegram: @${msg.from.username || "нет username"}`;

    bot.sendMessage(myTelegramId, info);
  }
});