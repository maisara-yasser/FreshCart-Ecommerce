import { getProducts } from "./apis/products.api";
import ProductItem from "./components/ProductItem";
import EmptyProducts from "./components/EmptyProducts";

export default async function Products() {

  const response = await getProducts();

  return (
    <>
      {response.data.length > 0 ?(
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {response.data.map((prod) => (
            <ProductItem key={prod._id} prod={prod} />
          ))}
        </div>
      ) : <EmptyProducts />}
    </>
  );
}
