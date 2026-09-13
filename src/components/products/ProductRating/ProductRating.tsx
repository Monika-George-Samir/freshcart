import Image from "next/image";
import fullStar from "@/assets/images/Star-filled.svg";
import emptyStar from "@/assets/images/empty-star.svg";
import halfStar from "@/assets/images/half-star.svg";
import { Product } from "@/interfaces/products.interface";

interface ProductRatingProps {
  product: Product;
  isProductDetails?: boolean;
}

export default function ProductRating({
  product,
  isProductDetails = true,
}: ProductRatingProps) {
  return (
    <>
      <div className={`flex items-center ${isProductDetails ? "mb-4 gap-3.5" : "mb-3.5 gap-2.5"}`}>
        <div className="flex gap-0.5">
          {[1, 2, 3, 4, 5].map((starNumber) => {
            let starImage = emptyStar;
            if (product.ratingsAverage >= starNumber) {
              starImage = fullStar;
            } else if (product.ratingsAverage >= starNumber - 0.5) {
              starImage = halfStar;
            }
            return (
              <Image
                key={starNumber}
                src={starImage}
                alt="star"
                width={16}
                height={16}
                className="w-auto h-auto"
              />
            );
          })}
        </div>
        <div className={isProductDetails ? "font-medium text-[14px] text-[#4A5565]" : "text-[12px] text-[#6A7282]"}>
          <span className="me-1">{product.ratingsAverage}</span>
          <span>({product.ratingsQuantity}{isProductDetails ? " reviews" : ""})</span>
        </div>
      </div>
    </>
  );
}
