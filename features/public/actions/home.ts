
'use server';

import { ContactSchema, ContactInput } from '@/features/public/schemas/home';

export async function SendTelegramMessage(data: ContactInput) {
    const validationResult = ContactSchema.safeParse(data);

    if (!validationResult.success) {
        return {
            success: false,
            message: 'Invalid input data. Please check your fields.',
        };
    }

    const { name, email, subject, message } = validationResult.data;

    const botToken = process.env.TELEGRAM_BOT_TOKEN;
    const chatId = process.env.TELEGRAM_CHAT_ID;

    if (!botToken || !chatId) {
        console.error('Telegram environment variables missing.');

        return {
            success: false,
            message: 'Server configuration error. Please try again later.',
        };
    }

    const textMessage = [
        '📬 New Portfolio Message',
        '',
        `👤 Name: ${name}`,
        `📧 Email: ${email}`,
        `📌 Subject: ${subject}`,
        '',
        '💬 Message:',
        message,
    ].join('\n');

    try {
        const response = await fetch(
            `https://api.telegram.org/bot${botToken}/sendMessage`,
            {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    chat_id: chatId,
                    text: textMessage,
                }),
                signal: AbortSignal.timeout(15000),
            },
        );

        const resData = await response.json();

        if (!response.ok || !resData.ok) {
            console.error('Telegram API Error:', resData);

            return {
                success: false,
                message: 'Failed to send your message. Please try again.',
            };
        }

        return {
            success: true,
            message: 'Message sent successfully!',
        };
    } catch (error) {
        console.error('SendTelegramMessage Error:', error);

        return {
            success: false,
            message: 'Unable to connect. Please try again later.',
        };
    }
}
