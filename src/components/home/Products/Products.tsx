import SectionTitle from "@/components/shared/SectionTitle/SectionTitle";
import { getProducts } from "@/services/products.service";
import { ProductsResponse } from "@/types/response.type";
import ProductCard from "@/components/products/ProductCard/ProductCard";

export default async function Products() {
  const products: ProductsResponse = await getProducts();
  console.log(products);

  return (
    <section className="py-12">
      <div className="container">
        <SectionTitle titlep1="Featured " titlep2="Products" />

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {products.data.map((product) => (
            <ProductCard key={product._id} product={product}/>
          ))}
        </div>
      </div>
    </section>
  );
}
