import { BsArrowRepeat } from "react-icons/bs";
import { FaRegEye, FaRegHeart } from "react-icons/fa6";

export default function ProductIconButton() {
  return (
    <>
      <button className="productIconBtnStyle hover:text-red-500">
        <FaRegHeart />
      </button>
      <button className="productIconBtnStyle hover:text-emerald-500">
        <BsArrowRepeat />
      </button>
      <button className="productIconBtnStyle hover:text-emerald-500">
        <FaRegEye />
      </button>
    </>
  );
}
