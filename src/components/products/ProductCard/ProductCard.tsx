import ProductIconButton from "@/components/home/Products/ProductIconButton/ProductIconButton";
import Image from "next/image";
import Link from "next/link";
import fullStar from '@/assets/images/Star-filled.svg'
import emptyStar from '@/assets/images/empty-star.svg'
import halfStar from '@/assets/images/half-star.svg'
import { Product } from "@/interfaces/products.interface";
import { FaPlus } from "react-icons/fa6";
import AddToCartButton from "../AddToCartButton/AddToCartButton";


interface ProductCardProps {
    product : Product
}

export default function ProductCard({product}: ProductCardProps) {
  return (
    <div key={product._id}
              className="bg-white rounded-[8px] border border-[#E5E7EB] hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300"
            >
              <div className="relative w-full h-60 bg-white rounded-[8px]">
                <Image
                  src={product.imageCover}
                  alt={product.title}
                  // width={356}
                  // height={240}
                  fill
                  sizes="300px"
                  className="object-contain"
                />
                <div className="absolute top-3 left-3">
                  {product.priceAfterDiscount && <span className="w-11 h-6 bg-[#FB2C36] flex justify-center items-center text-white text-[12px] font-medium rounded">
                    -{Math.round(((product.price - product.priceAfterDiscount) / product.price) * 100)}%
                  </span>}
                </div>
                <div className="absolute top-3 right-3 flex flex-col space-y-2">
                  <ProductIconButton />
                </div>
              </div>
              <div className="p-4">
                <p className="text-[12px] font-medium text-[#6A7282]">{product.category.name}</p>
                <h3 className="text-[16px] font-medium text-[#364153] line-clamp-2 mb-1.5" title={product.title}>
                    <Link href={`products/${product._id}`}>{product.title}</Link>
                </h3>
                <div className="flex gap-2 mb-3.5">
                   <div className="flex gap-0.5">
                    {
                      [1, 2, 3, 4, 5].map((starNumber)=> {
                        let starImage = emptyStar
                        if (product.ratingsAverage >= starNumber) {
                          starImage = fullStar;
                        }else if(product.ratingsAverage >= starNumber - 0.5){
                          starImage = halfStar;
                        }
                        return (<Image key={starNumber} src={starImage} alt="star" width={16} height={16} className="w-auto h-auto"/>)
                      }
                    )
                    }
                   </div>
                   <div className="text-[12px] text-[#6A7282]">
                    <span className="me-1">{product.ratingsAverage}</span>
                    <span>({product.ratingsQuantity})</span>
                   </div>
                </div>
                <div className="flex justify-between">
                    <div className="flex gap-1">
                      <span className={`${product.priceAfterDiscount ? "text-[#16A34A]" : "text-[#1E2939]"} font-bold text-[18px]`}>{product.priceAfterDiscount ? product.priceAfterDiscount : product.price} EGP</span>
                      {product.priceAfterDiscount &&<span className="text-[14px] text-[#6A7282] font-medium line-through">{product.price} EGP</span>}
                    </div>
                    {/* <Button className="w-10 h-10 rounded-full bg-[#16A34A] cursor-pointer">
                      <FaPlus />
                    </Button> */}
                    <AddToCartButton productId={product._id} className="w-10 h-10 rounded-full bg-[#16A34A] cursor-pointer" >
                      <FaPlus />
                    </AddToCartButton>
                </div>
              </div>
            </div>
  )
}
