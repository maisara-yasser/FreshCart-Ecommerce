import { cookies } from "next/headers";
import { decode } from "next-auth/jwt";

export async function getTokenFun() {
    const cookie = await cookies()

    const cookieName = process.env.NODE_ENV === "production" ? "__Secure-next-auth.session-token" : "next-auth.session-token";
    const authCookies = cookie.get(cookieName)?.value
    console.log("authCookies: ", authCookies);

    const decodesToken = await decode({
        secret: process.env.NEXTAUTH_SECRET!,
        token: authCookies
    });

    // console.log("DecodesToken", decodesToken);
    return decodesToken?.token
}