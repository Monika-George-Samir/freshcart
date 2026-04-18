import { FaArrowRightLong } from "react-icons/fa6";

interface SectionTitleProps {
  titlep1: string;
  titlep2: string;
}

export default function SectionTitle({ titlep1, titlep2 }: SectionTitleProps) {
  return (
    <div className="flex flex-col sm:flex-row justify-between sm:items-center mb-8">
      <div className="flex items-center gap-3 my-8">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-800 ps-5 relative before:content-[''] before:w-1.5 before:h-8 before:bg-linear-to-b  before:from-emerald-500 before:to-emerald-700 before:absolute before:top-1/2 before:inset-s-0 before:-translate-y-1/2 before:rounded-full">
          {titlep1}
          <span className="text-[#009966]">{titlep2}</span>
        </h2>
      </div>
      <button className="text-emerald-600 hover:text-emerald-700 font-medium flex items-center cursor-pointer">
        View All Categories
        <FaArrowRightLong />
      </button>
    </div>
  );
}
