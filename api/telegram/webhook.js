const OPERATOR_CHAT_ID = "24893284342"; // Operator chat ID

export default async function handler(req, res) {
  if (req.method === "POST") {
    const body = req.body;

    // ✅ Tugma bosilganda keladigan callback_query
    if (body.callback_query) {
      const callback = body.callback_query;
      const user = callback.from;

      // 1. Postni operatorga forward qilish
      await fetch(
        `https://api.telegram.org/bot${process.env.TELEGRAM_BOT_TOKEN}/forwardMessage`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            chat_id: OPERATOR_CHAT_ID,
            from_chat_id: callback.message.chat.id,
            message_id: callback.message.message_id,
          }),
        }
      );

      // 2. Operatorga foydalanuvchi haqida info yuborish
      await fetch(
        `https://api.telegram.org/bot${process.env.TELEGRAM_BOT_TOKEN}/sendMessage`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            chat_id: OPERATOR_CHAT_ID,
            text: `📩 Yangi buyurtma!\n\n👤 Foydalanuvchi: ${user.first_name} (@${user.username || "yo'q"})\n🆔 ID: ${user.id}\n\n📦 Yuqoridagi postni buyurtma qildi.`,
          }),
        }
      );

      // 3. Foydalanuvchiga alert ko‘rsatish
      await fetch(
        `https://api.telegram.org/bot${process.env.TELEGRAM_BOT_TOKEN}/answerCallbackQuery`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            callback_query_id: callback.id,
            text: "✅ Buyurtmangiz operatorga yuborildi!",
            show_alert: true,
          }),
        }
      );
    }

    res.status(200).send("ok");
  } else {
    res.status(200).send("GET ishlayapti!");
  }
}
