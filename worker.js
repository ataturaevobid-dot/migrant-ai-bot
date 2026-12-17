
const TELEGRAM_API = "https://api.telegram.org";

export default {
  async fetch(request, env) {
    if (request.method === "GET") {
      return new Response("MIGRANT AI ishlayapti!");
    }

    if (request.method !== "POST") {
      return new Response("Method not allowed", { status: 405 });
    }

    try {
      const update = await request.json();
      const message = update.message;

      if (!message || !message.chat) {
        return new Response("OK");
      }

      const chatId = message.chat.id;
      const text = message.text || "";

      let answer = "Kerakli xizmatni menyudan tanlang.";

      const keyboard = {
        keyboard: [
          ["📄 Rasmni PDF qilish", "📰 Migrant yangiliklari"],
          ["📚 Saxarova testlari", "💳 Patent to‘lovi"],
          ["🔍 Zapret tekshirish", "🤖 AI yordamchi"],
          ["🌐 Tilni tanlash", "ℹ️ Yordam"]
        ],
        resize_keyboard: true
      };

      if (text === "/start") {
        answer =
          "Assalomu alaykum! MIGRANT AI botiga xush kelibsiz! 🇺🇿\n\n" +
          "Biz Rossiyadagi migrantlarga yordam beramiz.\n\n" +
          "Kerakli xizmatni tanlang:";
      } else if (text === "📄 Rasmni PDF qilish") {
        answer = "PDF xizmatini tayyorlayapmiz. Rasm yuborish imkoniyati keyingi bosqichda qo‘shiladi.";
      } else if (text === "📰 Migrant yangiliklari") {
        answer = "Rossiyadagi migratsiya yangiliklari bo‘limi tez orada ishga tushadi.";
      } else if (text === "📚 Saxarova testlari") {
        answer = "Saxarova imtihoniga tayyorgarlik bo‘limi tez orada qo‘shiladi.";
      } else if (text === "💳 Patent to‘lovi") {
        answer = "Patent to‘lovi va muddatlari haqida ma'lumot berish xizmatini tayyorlayapmiz.";
      } else if (text === "🔍 Zapret tekshirish") {
        answer = "Zapret va reestrni tekshirishda faqat rasmiy davlat xizmatlaridan foydalanamiz.";
      } else if (text === "🤖 AI yordamchi") {
        answer = "AI yordamchi tez orada ishga tushadi. Savollaringizga bir nechta tilda javob berishni rejalashtiryapmiz.";
      } else if (text === "🌐 Tilni tanlash") {
        answer = "Tillar: 🇺🇿 O‘zbekcha\n🇷🇺 Русский\n🇹🇯 Тоҷикӣ\n🇰🇬 Кыргызча\n🇰🇿 Қазақша";
      } else if (text === "ℹ️ Yordam") {
        answer = "MIGRANT AI — migrantlarga yordam beruvchi bepul platforma.";
      }

      await fetch(`${TELEGRAM_API}/bot${env.BOT_TOKEN}/sendMessage`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: chatId,
          text: answer,
          reply_markup: keyboard
        })
      });

      return new Response("OK");
    } catch (error) {
      return new Response("Server error", { status: 500 });
    }
  }
};
