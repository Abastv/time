import express from "express";

const app = express();
let lastCategoryChange = Date.now();

// Функция для форматирования времени
function formatTime(ms) {
  const hours = Math.floor(ms / 3600000);
  const minutes = Math.floor((ms % 3600000) / 60000);
  const seconds = Math.floor((ms % 60000) / 1000);
  return `${hours}ч ${minutes}м ${seconds}с`;
}

// API: возвращает сколько времени идёт категория
app.get("/category-time", (req, res) => {
  const diffMs = Date.now() - lastCategoryChange;
  res.send(formatTime(diffMs));
});

// API: сброс категории (только для модеров и стримера)
app.get("/reset-category", (req, res) => {
  const userLevel = req.query.userLevel || "viewer";
  if (["moderator", "owner"].includes(userLevel)) {
    lastCategoryChange = Date.now();
    res.send("✅ Таймер категории сброшен!");
  } else {
    res.send("❌ У вас нет прав сбрасывать таймер.");
  }
});

app.listen(3000, () => {
  console.log("Сервер запущен на порту 3000");
});
