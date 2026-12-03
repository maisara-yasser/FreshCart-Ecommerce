import { JWT } from "next-auth/jwt"
import NextAuth, { User } from "next-auth"


declare module "next-auth" {
    /**
     * Returned by `useSession`, `getSession` and received as a prop on the `SessionProvider` React Context
     */
    interface User {
        id: string,
        name: string,
        email: string,
        token: string
    }
    interface Session {
        user: {
            id: string,
            name: string,
            email: string,
            token: string
        }
    }
}
declare module "next-auth/jwt" {
    /** Returned by the `jwt` callback and `getToken`, when using JWT sessions */
    interface JWT extends User { }
}