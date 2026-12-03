import Loading from "@/components/ui/Loading";
import ProductDetailsCom from "@/features/ProductsDetails/ProductDetailsCom";
import { Suspense } from "react";

type PageProps = {
  params: Promise<{id:string;}>;
};

export default async function page({params}:PageProps) {
  // const {id} = await params
  return (
    <div>
      <Suspense fallback={<Loading/>}>
        <ProductDetailsCom params={params}></ProductDetailsCom>
      </Suspense>
    </div>
  )
}
