import Loading from "@/components/ui/Loading";
import OrderCom from "@/features/AllOrders/components/OrderCom";
import { getTokenFun } from "@/utils/getTokenFun";
import { jwtDecode } from "jwt-decode";
import { Suspense } from "react";

export default async function page() {

    const token = await getTokenFun();

    if (!token)
        throw new Error("User is not authenticated");

    const userToken = jwtDecode<{ id: string }>(token);
    return (
        <div>
            {/* <Suspense fallback={<Loading /> }> */}
                <OrderCom UID={userToken.id} />
            {/* </Suspense> */}
        </div>
    )
}
