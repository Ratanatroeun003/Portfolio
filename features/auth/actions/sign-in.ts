'use server'

import { signIn } from "@/auth"
import { SignInInput, signInSchema } from "../schemas/sign-in"
import { AuthError } from "next-auth"

export const handleMagicLink = async (data: SignInInput) => {
    const parsed = signInSchema.safeParse(data)
    if (!parsed.success) {
        return { error: parsed.error.issues[0].message }
    }
    if (parsed.data.email !== process.env.ADMIN_EMAIL) {
        return { error: 'You are not authorized to sign in.' }
    }
    try {
        await signIn('resend', {
            ...parsed.data,
            redirectTo: '/dashboard',
            redirect: false

        })
        return { success: 'Check your email for the login link.' };
    } catch (err) {
        if (err instanceof AuthError) {
            return { error: 'Something went wrong. Please try again.' }
        }
        throw err
    }
}