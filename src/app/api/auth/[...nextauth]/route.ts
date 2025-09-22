import NextAuth from "next-auth";
import {NextAuthOptions} from "next-auth"
import Credentials from "next-auth/providers/credentials"
import{ jwtDecode} from"jwt-decode"

interface DecodedToken {
  id: string;
  iat?: number;
  exp?: number;
}
interface AuthUser {
  id: string;
  name: string;
  email: string;
  cridtoken: string;
}


export const nextAuthConfig: NextAuthOptions = {
  providers: [
    Credentials({
      name: "frash cart",
      credentials: {
        email: { label: "email", type: "text" },
        password: { label: "password", type: "password" },
      },
      authorize: async (credentials) => {
        if (!credentials?.email || !credentials?.password) return null;

        const response = await fetch(
          "https://ecommerce.routemisr.com/api/v1/auth/signin",
          {
            method: "POST",
            body: JSON.stringify(credentials),
            headers: { "Content-Type": "application/json" },
          }
        );

        const finalResponse = await response.json();

        if (finalResponse.message === "success") {
          const decodedObj: DecodedToken = jwtDecode(finalResponse.token);

          const user: AuthUser = {
            id: decodedObj.id,
            name: finalResponse.user.name,
            email: finalResponse.user.email,
            cridtoken: finalResponse.token,
          };

          return user;
        }

        return null;
      },
    }),
  ],

  pages: {
    signIn: "/login",
  },

  callbacks: {
    async jwt({ token, user }) {
      if (user) {
      
        token.cridtoken = (user as AuthUser).cridtoken;
        token.userId = user.id;
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.userId as string;
        session.user.cridtoken = token.cridtoken as string;
      }
      return session;
    },
  },

  session: {
    maxAge: 60 * 60 * 24 * 7,
  },
};


const nexthandler = NextAuth(nextAuthConfig);
export { nexthandler as GET, nexthandler as POST };

declare module "next-auth" {
  interface Session {
    user: {
      id: string;
      name: string;
      email: string;
      cridtoken: string;
    };
  }

  interface User {
    id: string;
    name: string;
    email: string;
    cridtoken: string;
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    userId: string;
    cridtoken: string;
  }
}
