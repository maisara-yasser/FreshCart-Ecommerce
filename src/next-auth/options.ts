
import type { NextAuthOptions } from 'next-auth';
import Credentials from 'next-auth/providers/credentials';
import { jwtDecode } from 'jwt-decode';

export const authOptions: NextAuthOptions = {
    providers: [
        Credentials({
            name: 'Login',
            credentials: {
                email: { label: 'email', placeholder: 'type your email...' },
                password: { label: 'password', placeholder: 'type your password' }
            },
            // fire with login
            authorize: async (credentials) => {
                //return null, {}, throw
                try {
                    const res = await fetch(`${process.env.NEXT_BASE_URL}/auth/signin`, {
                        method: "POST",
                        body: JSON.stringify({
                            email: credentials?.email,
                            password: credentials?.password
                        }),
                        headers: {
                            'content-type': 'application/json'
                        }
                    })
                    const payload = await res.json();
                    const userToken = jwtDecode<{ id: string; email: string; name: string }>(payload.token);

                    if (!res.ok)
                        throw new Error('incorrect email or password', payload.message);
                    // user
                    return {
                        id: userToken.id,
                        email: payload.user.email,
                        name: payload.user.name,
                        token: payload.token
                    };
                } catch (error) {
                    throw (error as Error).message;
                }
            }
        }),
    ],

    callbacks: {
        jwt: ({ token, user }) => {
            if (user) {
                token.id = user.id
                token.token = user.token
            }
            console.log("tokenJwt",token);
            
            return token
        },
        session: ({ session, token }) => {
            if (token) {
                session.user.name = token.name as string
            }
            console.log("session", session);
            return session
        },
    },
    pages: {
        error: '/api/auth/signin',
        signIn: '/login'
    }
}

// access token

// next token