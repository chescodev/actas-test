import NextAuth, { type DefaultSession } from "next-auth";
import MicrosoftEntraID from "next-auth/providers/microsoft-entra-id";

export type AppUser = {
  name: string;
  email: string;
  jobTitle: string;
  department: string;
};

declare module "next-auth" {
  interface Session {
    user: DefaultSession["user"] & AppUser;
  }

  interface Profile {
    jobTitle?: string;
    department?: string;
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    jobTitle?: string;
    department?: string;
  }
}

export const { handlers, auth, signIn, signOut } = NextAuth({
  trustHost: true,
  session: { strategy: "jwt" },
  providers: [
    MicrosoftEntraID({
      clientId: process.env.AUTH_MICROSOFT_ENTRA_ID_ID,
      clientSecret: process.env.AUTH_MICROSOFT_ENTRA_ID_SECRET,
      issuer: process.env.AUTH_MICROSOFT_ENTRA_ID_ISSUER
    })
  ],
  callbacks: {
    jwt({ token, profile }) {
      if (profile) {
        token.jobTitle = profile.jobTitle;
        token.department = profile.department;
      }
      return token;
    },
    session({ session, token }) {
      session.user.name = session.user.name ?? "";
      session.user.email = session.user.email ?? "";
      session.user.jobTitle = token.jobTitle ?? "No especificado";
      session.user.department = token.department ?? "No especificado";
      return session;
    }
  }
});
