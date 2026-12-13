
import { cacheLife } from "next/cache";
export async function getCurrentDate() {
    'use cache'
    cacheLife('days')
    const now = new Date()
    return now.toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
    });
}