import { getProductDetails } from "@/services/products.service";
import { SingleProduct } from "@/types/response.type";
import Image from "next/image";
import greenDot from "@/assets/images/green-dot.svg";
import ProductSlider from "@/components/products/ProductSlider/ProductSlider";
import ProductRating from "@/components/products/ProductRating/ProductRating";
import { Button } from "@/components/ui/button";
import { AiOutlineMinus } from "react-icons/ai";
import { FiPlus } from "react-icons/fi";
import { Input } from "@/components/ui/input";
import { IoCart } from "react-icons/io5";
import { HiMiniBolt } from "react-icons/hi2";
import AddToCartButton from "@/components/products/AddToCartButton/AddToCartButton";


interface ProductDetailsProps {
  params: Promise<{ productId: string }>;
}

export default async function ProductDetails({ params }: ProductDetailsProps) {
  const { productId } = await params;
  // console.log(productId);

  const product: SingleProduct = await getProductDetails(productId);
  console.log(product);
  const productItem = product.data;

  return (
    <section className="py-10 px-4">
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-3 md:gap-8 items-start sticky top-4">
          <div className="bg-white rounded-[12px] md:col-span-1 p-4 border border-gray-100 shadow-sm w-full">
            <ProductSlider images={productItem.images} />
          </div>
          <div className="bg-white rounded-[12px] md:col-span-2 p-4 border border-gray-100 shadow-sm w-full">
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
            <ProductRating product={productItem} />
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
            <div className="border-t border-t-[#F3F4F6] pt-5 font-medium text-[#4A5565] leading-6.5 mb-6">
              {productItem.description}
            </div>
            <div className="mb-6">
              <span className="text-[14px] text-[#364153] font-medium leading-5 mb-2">
                Quantity
              </span>
              <div className="flex items-center gap-4">
                <div className="flex border-2 border-[#E5E7EB] rounded-[8px] h-12.5 items-center">
                  <Button variant="ghost" size="icon" className="w-12.75 px-4 pt-3.75 pb-4.25 h-full rounded-none hover:text-[#008236]">
                    <AiOutlineMinus />
                  </Button>
                  <Input type="number" className="w-16 h-full text-center text-lg! border-none focus-visible:ring-0 p-0 text-[#364153] font-medium" />
                  <Button variant="ghost" size="icon" className="w-12.75 px-4 pt-3.75 pb-4.25 h-full rounded-none hover:text-[#008236]">
                    <FiPlus />
                  </Button>
                </div>
                <span className="text-[14px] text-[#6A7282] font-medium leading-5">
                  {productItem.quantity} available
                </span>
              </div>
            </div>
            <div className="bg-[#F9FAFB] p-4 rounded-[8px] flex justify-between items-center mb-6">
                <span className="text-[#4A5565] font-medium">Total Price:</span>
                <span className="text-[#16A34A] text-[24px] font-bold">0</span>
            </div>
            <div className="flex gap-3 w-full text-white mb-6">
              <AddToCartButton productId={productItem._id} className="prodDetailsBtn bg-[#16A34A] hover:bg-[#15803D] shadow-[0_4px_6px_-4px_#16A34A40,0_10px_15px_-3px_#16A34A40] transition-all">
                <IoCart className="w-5"/>
                  Add to cart
              </AddToCartButton>
              <Button className="prodDetailsBtn bg-[#101828] hover:bg-gray-800 transition-all">
                  <HiMiniBolt />
                  Buy Now
              </Button>
            </div>
            <div>

            </div>
          </div>
        </div>
      </div>
    </section>
  );
}


