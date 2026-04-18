import { BsArrowRepeat } from "react-icons/bs";
import { FaRegEye, FaRegHeart } from "react-icons/fa6";

export default function ProductIconButton() {
  return (
    <>
      <button className="bg-white w-8 h-8 rounded-full cursor-pointer flex items-center justify-center transition shadow-sm text-gray-600 hover:text-red-500">
        <FaRegHeart />
      </button>
      <button className="bg-white w-8 h-8 rounded-full cursor-pointer flex items-center justify-center transition shadow-sm text-gray-600 hover:text-emerald-500">
        <BsArrowRepeat />
      </button>
      <button className="bg-white w-8 h-8 rounded-full cursor-pointer flex items-center justify-center transition shadow-sm text-gray-600 hover:text-emerald-500">
        <FaRegEye />
      </button>
    </>
  );
}
