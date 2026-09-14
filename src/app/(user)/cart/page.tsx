import { getUserCart } from "@/actions/cart.actions";
import { CartResponse } from "@/interfaces/cart.interface";
import Link from "next/link";
import whiteCart from "@/assets/images/white-cart.svg";
import Image from "next/image";
import { FaBoxOpen } from "react-icons/fa6";

export default async function CartPage() {
  const cartDetails: CartResponse = await getUserCart();
  console.log(cartDetails);
  const products = cartDetails?.data?.products || [];

  return (
    <section className="mx-4">
      {products.length > 0 ? (
        <>
          <div className="mb-4">
            <p className="font-medium text-[14px] leading-5 text-[#6A7282]">
              <Link href={"/"} className="hover:text-[#16A34A] transition">
                Home
              </Link>{" "}
              / <span className="text-[#101828]">Shopping Cart</span>
            </p>
          </div>

          <div className="flex items-center gap-3 mb-2">
            <div className="w-12 h-12 rounded-[12px] bg-linear-to-r from-[#16A34A] to-[#15803D] flex justify-center items-center">
              <Image src={whiteCart} alt="White Cart" />
            </div>
            <p className="text-3xl font-bold text-[#101828] leading-9">
              Shopping Cart
            </p>
          </div>
          <p className="text-[16px] font-medium text-[#6A7282] mb-8">
            You have{" "}
            <span className="font-semibold text-[#16A34A]">
              {cartDetails.numOfCartItems} items
            </span>{" "}
            in your cart
          </p>

          <div className="row">
            {products.map((product) => (
              <div key={product.product._id} className="bg-white rounded-[16px] shadow-[0_1px_2px_-1px_rgba(0,0,0,0.1),0_1px_3px_0_rgba(0,0,0,0.1)] p-5.25 mb-4">
                  <div className="flex gap-6">
                    <figure className="w-32 h-32 p-3 rounded-[12px] border border-[#F3F4F6] bg-[linear-gradient(45deg,#FFFFFF_0%,#F3F4F6_50%,#FFFFFF_100%)] flex justify-center items-center mb-[21.25px]">
                        <Image src={product.product.imageCover} alt={product.product.title} width={102} height={102} className="object-contain"/>
                    </figure>
                    <div>
                      <p className="text-[18px] font-semibold text-[#101828] loading-[29.25px] mb-[7.6px]">{product.product.title}</p>
                      <div className="mb-2">
                        <div className="w-29.5 h-6 py-1 px-2.5 bg-[#F0FDF4] rounded-full text-[12px] text-[#15803D] flex justify-center items-center">{product.product.category.name}</div>

                      </div>
                      <p className="text-[18px] font-bold text-[#16A34A] loading-[28px] mb-4.5">{product.price} EGP<span className="text-[#99A1AF] text-[12px] font-medium ms-2">per unit</span></p>
                      <div>
                        <div className="w-30.5 h-10.5 bg-[#F9FAFB] rounded-[12px] border border-[#E5E7EB]">
                            
                        </div>
                      </div>
                    </div>
                  </div>
              </div>
            ))}
          </div>
        </>
      ) : (
        <section className="flex flex-col justify-center items-center">
          <div className="w-32 h-32 rounded-full bg-slate-100 flex justify-center items-center mb-7">
            <FaBoxOpen className="text-4xl text-gray-500" />
          </div>
          <p className="text-2xl font-bold mb-3">Your cart is empty</p>
          <p className="text-[20px] font-medium text-[#6A7282]">
            Looks like you haven&apos;t added anything to your cart yet. Start
            exploring our products!
          </p>
        </section>
      )}
    </section>
  );
}
