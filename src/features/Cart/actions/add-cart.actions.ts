'use server';

import { getTokenFun } from "@/utils/getTokenFun";

export async function addToCart(productId: string) {

    const token = await getTokenFun();

    if (!token)
        throw new Error('unauthorized');

    const data = await fetch(`${process.env.PUBLIC_API_V2}/cart`, {
        method: 'post',
        headers: {
            'content-type': 'application/json',
            token: token,
        },
        body: JSON.stringify({ productId }),
    })

    if (!data.ok)
        throw new Error('unauthorized');

    return data.json();
}