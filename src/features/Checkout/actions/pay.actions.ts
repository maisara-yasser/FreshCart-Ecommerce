'use server';

import {  ShippingAddressType } from "@/interfaces/checkout/checkout.interface";
import { getTokenFun } from "@/utils/getTokenFun";


export async function onlinePayment(cartId: string, shippingAddress: ShippingAddressType) {

    const token = await getTokenFun();

    if (!token)
        throw new Error('unauthorized');

    const data = await fetch(`${process.env.PUBLIC_API}/orders/checkout-session/${cartId}?url=${process.env.NEXTAUTH_URL}`, {
        method: 'post',
        body: JSON.stringify(shippingAddress),
        headers: {
            'content-type': 'application/json',
            token
        }
    });

    if (!data.ok)
        throw new Error('unauthorized');

    return data.json();
}