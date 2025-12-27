// /app/api/auth/[...nextauth]/route.ts
import NextAuth, { NextAuthOptions, Session } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import GoogleProvider from "next-auth/providers/google";
import GitHubProvider from "next-auth/providers/github";
import { authService } from "@/app/services/api/authService";

// Types
interface NestUser {
  id: string;
  name: string;
  email: string;
  token: string;
}

interface ResponseType {
  token: string;
  user?: {
    id: string;
    name: string;
    email: string;
  };
}

interface JWTToken extends Record<string, any> {
  accessToken?: string;
  id?: string;
}

interface AuthSession extends Session {
  user: {
    id: string;
    name: string;
    email: string;
    token?: string;
  };
}

// 🔐 NextAuth Configuration
export const authOptions: NextAuthOptions = {
  providers: [
    // ✅ Credentials Provider (Your custom API)
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials): Promise<NestUser | null> {
        if (!credentials?.email || !credentials?.password) {
          throw new Error("Email and password are required");
        }

        try {
          // Development mode: allow demo login or any credentials
          if (process.env.NODE_ENV === 'development') {
            if (credentials.email === 'admin@radio2pir.com' && credentials.password === 'admin123') {
              return {
                id: 'demo-user-1',
                name: 'Admin User',
                email: 'admin@radio2pir.com',
                token: 'demo-jwt-token-12345'
              };
            }
            // Allow any credentials in development
            return {
              id: `user-${Date.now()}`,
              name: credentials.email.split('@')[0],
              email: credentials.email,
              token: `dev-token-${Date.now()}`
            };
          }

          // Production: use actual backend
          const data = await authService.login({
            email: credentials.email,
            password: credentials.password,
          });

          if (!data?.token || !data.user) {
            throw new Error("Invalid login response from server");
          }

          const { id, name, email } = data.user;
          if (!id || !name || !email) {
            throw new Error("Incomplete user data received from server");
          }

          return { id, name, email, token: data.token };
        } catch (error: any) {
          console.error('Authentication error:', error);
          // Throw the error so NextAuth can handle it properly
          throw new Error(error.message || "Authentication failed");
        }
      },
    }),

    // ✅ Google Login
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),

    // ✅ GitHub Login
    GitHubProvider({
      clientId: process.env.GITHUB_CLIENT_ID!,
      clientSecret: process.env.GITHUB_CLIENT_SECRET!,
    }),
  ],

  pages: {
    signIn: "/admin/login", // Your custom login page
  },

  session: { strategy: "jwt" },
  jwt: { secret: process.env.NEXTAUTH_SECRET },

  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        const u = user as NestUser;
        token.id = u.id;
        token.name = u.name;
        token.email = u.email;
        if ((user as NestUser)?.token) {
          token.accessToken = (user as NestUser).token;
        }
      }
      return token;
    },

    async session({ session, token }) {
      const s = session as AuthSession;
      s.user = {
        id: token.id as string,
        name: token.name as string,
        email: token.email as string,
        token: token.accessToken as string,
      };
      return s;
    },
  },
  // Events run after successful sign in. Use signIn event to upsert social users in backend.
  events: {
    async signIn({ user, account, profile, isNewUser }) {
      console.log("🎉 [NextAuth] Sign in event:", {
        provider: account?.provider,
        email: (user as any)?.email,
        isNewUser
      });

      try {
        // Only act for OAuth providers (not credentials)
        if (account && account.provider && account.provider !== 'credentials') {
          const providerId = (profile as any)?.sub || (profile as any)?.id || undefined;
          const payload = {
            provider: account.provider,
            providerId,
            email: (user as any)?.email || (profile as any)?.email,
            name: (user as any)?.name || (profile as any)?.name,
            accessToken: account.access_token,
            // optionally include avatar
            avatar: (profile as any)?.picture || (profile as any)?.avatar_url,
          };

          console.log('📡 [NextAuth] Upserting social user to backend:', { provider: payload.provider, email: payload.email });

          const result = await authService.socialUpsert(payload);
          console.log('📋 [NextAuth] Social upsert result:', result);

          // If backend returned a token and user, you might want to attach it to the token via jwt callback.
          // NextAuth events cannot modify the token, but jwt callback will run after sign-in and receives user param
          // For credentials provider we already return token on authorize(). For OAuth, NextAuth sets user from profile.
        }
      } catch (err) {
        console.error('💥 [NextAuth] Social upsert failed:', err);
      }
    }
  },
};

export const GET = NextAuth(authOptions);
export const POST = NextAuth(authOptions);
