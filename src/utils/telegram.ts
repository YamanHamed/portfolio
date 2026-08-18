// src/utils/telegram.ts

interface ContactFormData {
  name: string;
  email: string;
  message: string;
}

export const sendTelegramMessage = async (
  data: ContactFormData,
): Promise<boolean> => {
  // Supports both Vite (import.meta.env) and Create React App (process.env)
  const token = import.meta.env?.VITE_TELEGRAM_BOT_TOKEN;

  const chatId = import.meta.env?.VITE_TELEGRAM_CHAT_ID;

  if (!token || !chatId) {
    console.error(
      "Telegram bot token or chat ID is missing in environment variables.",
    );
    return false;
  }

  const text = `
📩 *رسالة جديدة من موقعك الشخصي*

👤 *الاسم:* ${data.name}
📧 *البريد الإلكتروني:* ${data.email}
💬 *الرسالة:*
${data.message}

⏰ *الوقت:* ${new Date().toLocaleString("en-US", { timeZone: "Asia/Damascus" })}
🆔 *رقم الطلب:* \`${Date.now()}\`
  `.trim();

  try {
    const response = await fetch(
      `https://api.telegram.org/bot${token}/sendMessage`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          chat_id: chatId,
          text: text,
          parse_mode: "Markdown",
        }),
      },
    );

    return response.ok;
  } catch (error) {
    console.error("Error sending message to Telegram:", error);
    return false;
  }
};
