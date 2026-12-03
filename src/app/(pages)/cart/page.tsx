import { Suspense } from "react";
import CartCom from "../../../features/Cart/components/CartCom";
import Loading from "@/components/ui/Loading";

export default function CartPage() {
  return <>
      <Suspense fallback={<Loading/>}>
        <CartCom />
      </Suspense>
      </>;
}
