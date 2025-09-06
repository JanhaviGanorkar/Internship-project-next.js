import NextAuth from "next-auth";
import GitHubProvider from "next-auth/providers/github";
import { db } from "../../../../db/index";
import { users } from "../../../../db/schema";
import { eq } from "drizzle-orm";

export const authOptions = {
  providers: [
    GitHubProvider({
      clientId: process.env.GITHUB_ID ?? "",
      clientSecret: process.env.GITHUB_SECRET ?? "",
    }),
  ],
  callbacks: {
    async signIn({ user }: { user: { name?: string | null; email?: string | null } }) {
      try {
        const existing = await db
          .select()
          .from(users)
          .where(eq(users.email, user.email!));

        if (existing.length === 0) {
          await db.insert(users).values({
            name: user.name!,
            email: user.email!,
          });
        }
        return true;
      } catch (err) {
        console.error("SignIn callback error:", err);
        return false;
      }
    },
  },
};

const handler = NextAuth(authOptions);

export const GET = handler;
export const POST = handler;