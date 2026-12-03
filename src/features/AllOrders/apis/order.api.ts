
export async function getOrders(userId: string) {
    const data = await fetch(`https://ecommerce.routemisr.com/api/v1/orders/user/${userId}`);

    if (!data.ok)
        throw new Error("Failed to fetch orders");

    return data.json();
}