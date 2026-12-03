import { getSingleProduct } from "./api/productDetails.api";
import ProductDetailsView from "./components/ProductDetailsView";
import RelatedProductsHeading from "./components/RelatedProductsHeading";
import RelatedProduct from "../RelatedProduct/RelatedProduct";

type PageProps = { params: Promise<{ id: string }> };

export default async function ProductDetailsCom({ params }: PageProps) {
  const { id } = await params;
  const { data: product } = await getSingleProduct(id);

  return (
    <>
      <ProductDetailsView product={product} />
      <section className="container max-w-7xl mb-10 mt-2">
        <RelatedProductsHeading />
        <RelatedProduct catId={product.category._id} />
      </section>
    </>
  );
}
