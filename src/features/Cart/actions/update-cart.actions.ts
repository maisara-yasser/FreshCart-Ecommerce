'use server';

import { UpdateCartVars } from "@/interfaces/cart/cart.interface";
import { getTokenFun } from "@/utils/getTokenFun";


export async function UpdateCountCart({ productId, count }: UpdateCartVars) {

    const token = await getTokenFun();

    if (!token)
        throw new Error('unauthorized');

    const data = await fetch(`${process.env.PUBLIC_API_V2}/cart/${productId}`, {
        method: 'put',
        headers: {
            'content-type': 'application/json',
            token: token
        },
        body: JSON.stringify({ count }),
    })

    if (!data.ok)
        throw new Error('unauthorized');

    return data.json();
}