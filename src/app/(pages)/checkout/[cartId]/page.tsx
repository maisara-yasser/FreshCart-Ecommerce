import Loading from "@/components/ui/Loading";
import Checkout from "@/features/Checkout/components/Checkout";
import { Suspense } from "react";


export default async function page({ params }: { params: Promise<{ cartId: string }> }) {

    const { cartId } = await params;
    return (
        <Suspense fallback={<Loading/>}>
            <Checkout cartId={cartId} />
        </Suspense>
    )
}
