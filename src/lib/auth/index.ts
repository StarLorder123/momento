import { NextAuthOptions } from "next-auth";
import { PrismaAdapter } from "@auth/prisma-adapter";
import { prisma } from "@/lib/prisma";
import CredentialsProvider from "next-auth/providers/credentials";
import WeChatProvider from "@/lib/auth/providers/wechat";
import AlipayProvider from "@/lib/auth/providers/alipay";

export const authOptions: NextAuthOptions = {
  adapter: PrismaAdapter(prisma),
  providers: [
    WeChatProvider({
      clientId: process.env.WECHAT_CLIENT_ID!,
      clientSecret: process.env.WECHAT_CLIENT_SECRET!,
    }),
    AlipayProvider({
      clientId: process.env.ALIPAY_CLIENT_ID!,
      clientSecret: process.env.ALIPAY_APP_PRIVATE_KEY!,
    }),
    CredentialsProvider({
      name: "Guest",
      credentials: {},
      authorize() {
        return null;
      },
    }),
  ],
  pages: {
    signIn: "/login",
    error: "/login",
  },
  session: {
    strategy: "jwt",
  },
  callbacks: {
    async session({ session, token }) {
      if (token.sub) {
        session.user.id = token.sub;
      }
      return session;
    },
  },
};
