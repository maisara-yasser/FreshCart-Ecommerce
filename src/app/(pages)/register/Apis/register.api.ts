'use server';// with method { "POST" , "PUT" , "DELETE" , "PATCH" }  you can use this function to call the api from server side
// use server => fetch in server , more secure than client side fetch

import { registerSchemaType } from "../schema/register.schema";



export async function signUp(data: registerSchemaType) {
    try {

        const payload = await fetch(`${process.env.NEXT_BASE_URL}/auth/signup`, {
            method: "post",
            headers: {
                'content-type': 'application/json',
            },
            body: JSON.stringify(data)
        })

        if (!payload.ok) throw new Error('failed ' + payload.statusText);

        
        return payload.ok;
    } catch (error) {
        throw error
    }
}
