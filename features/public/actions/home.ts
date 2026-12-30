
'use server';

import { headers } from 'next/headers';
import { ContactSchema, ContactInput } from '@/features/public/schemas/home';

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;
const contactRateLimit = new Map<string, number[]>();

function isRateLimited(clientKey: string): boolean {
    const now = Date.now();
    const recent = (contactRateLimit.get(clientKey) ?? []).filter(
        (timestamp) => now - timestamp < RATE_LIMIT_WINDOW_MS,
    );

    if (recent.length >= RATE_LIMIT_MAX_REQUESTS) {
        contactRateLimit.set(clientKey, recent);
        return true;
    }

    recent.push(now);
    contactRateLimit.set(clientKey, recent);
    return false;
}

export async function SendTelegramMessage(data: ContactInput) {
    const validationResult = ContactSchema.safeParse(data);

    if (!validationResult.success) {
        return {
            success: false,
            message: 'Invalid input data. Please check your fields.',
        };
    }

    const { name, email, subject, message, website } = validationResult.data;

    // Honeypot triggered by automated bots — return success silently without sending.
    if (website && website.trim().length > 0) {
        return {
            success: true,
            message: 'Message sent successfully!',
        };
    }

    const requestHeaders = await headers();
    const forwardedFor = requestHeaders.get('x-forwarded-for');
    const clientIp =
        forwardedFor?.split(',')[0]?.trim() ||
        requestHeaders.get('x-real-ip') ||
        'unknown';

    if (isRateLimited(clientIp)) {
        return {
            success: false,
            message: 'Too many messages sent. Please wait a few minutes and try again.',
        };
    }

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
