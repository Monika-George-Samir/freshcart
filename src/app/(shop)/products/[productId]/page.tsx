import { getProductDetails } from "@/services/products.service";
import { SingleProduct } from "@/types/response.type";
import Image from "next/image";
import star from "@/assets/images/Star-filled.svg";
import greenDot from "@/assets/images/green-dot.svg";
import ProductSlider from "@/components/products/ProductSlider/ProductSlider";

interface ProductDetailsProps {
  params: Promise<{ productId: string }>;
}

export default async function ProductDetails({ params }: ProductDetailsProps) {
  const { productId } = await params;
  // console.log(productId);

  const product: SingleProduct = await getProductDetails(productId);
  // console.log(product);
  const productItem = product.data;

  return (
    <section className="py-10 px-4">
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-3 md:gap-8 items-start">
          <div className="bg-white rounded-[12px] md:col-span-1 p-4">
            <ProductSlider images={productItem.images}/>
          </div>
          <div className="bg-white rounded-[12px] md:col-span-2 p-4">
            <div className="font-medium text-[12px] flex gap-2 mb-4">
              <span className="text-[#15803D] px-3 py-1.5 bg-[#F0FDF4] rounded-full ">
                {productItem.category.name}
              </span>
              <span className="text-[#364153] px-3 py-1.5 bg-[#F3F4F6] rounded-full ">
                {productItem.brand.name}
              </span>
            </div>
            <h2 className="text-[#101828] font-bold text-[30px] md:leading-9 mb-3">
              {productItem.title}
            </h2>
            <div className="flex gap-3 mb-4">
              <ul className="flex">
                <li>
                  <Image src={star} alt="star" />
                </li>
                <li>
                  <Image src={star} alt="star" />
                </li>
                <li>
                  <Image src={star} alt="star" />
                </li>
                <li>
                  <Image src={star} alt="star" />
                </li>
                <li>
                  <Image src={star} alt="star" />
                </li>
              </ul>
              <div className="font-medium text-[14px] text-[#4A5565] ">
                <span className="me-1">{productItem.ratingsAverage}</span>
                <span>({productItem.ratingsQuantity})</span>
              </div>
            </div>
            <div className="flex gap-3 items-center mb-6">
              <span className="text-[#101828] font-bold text-[30px]">
                {productItem.priceAfterDiscount ?? productItem.price} EGP
              </span>
              {productItem.priceAfterDiscount && (
                <span className="line-through font-medium text-lg text-gray-400">
                  {productItem.price} EGP
                </span>
              )}
              {productItem.priceAfterDiscount && (
                <span className="bg-red-500 text-white text-sm px-3 py-1 rounded-full font-medium">
                  Save
                  {Math.round(
                    ((productItem.price - productItem.priceAfterDiscount) /
                      productItem.price) *
                      100,
                  )}
                  %
                </span>
              )}
            </div>
            <div className="bg-[#F0FDF4] px-3 py-1.5 rounded-full font-medium text-[14px] text-[#008236] w-fit flex gap-1.5 mb-6">
              <Image src={greenDot} alt="green dot" />
              <span> In Stock</span>
            </div>
            <div className=""></div>
          </div>
        </div>
      </div>
    </section>
  );
}
