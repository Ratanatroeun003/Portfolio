import NextAuth from "next-auth";
import { PrismaAdapter } from "@auth/prisma-adapter";
import { prisma } from "@/lib/prisma";
import Resend from "next-auth/providers/resend"
export const { handlers, signIn, signOut, auth } = NextAuth({
  pages: {
    signIn: '/sign-in',
    error: '/sign-in'
  },
  adapter: PrismaAdapter(prisma),
  session: {
    strategy: "jwt",
    maxAge: 8 * 60 * 60,
    updateAge: 60 * 60
  },
  providers: [
    Resend({
      from: process.env.EMAIL_FROM ?? 'onboarding@resend.dev',
    }),
  ],
  callbacks: {
    signIn({ user }) {
      const adminEmail = process.env.ADMIN_EMAIL;
      if (!adminEmail || !user.email) return false;
      return user.email.toLowerCase() === adminEmail.toLowerCase();
    },
  },
});