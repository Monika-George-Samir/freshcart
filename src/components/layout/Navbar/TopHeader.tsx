"use client";
import { FaTruck } from "react-icons/fa";
import { FaGift } from "react-icons/fa6";
import { FaPhoneAlt } from "react-icons/fa";
import { LuMail } from "react-icons/lu";
import Link from "next/link";
import { FiUser } from "react-icons/fi";
import { FaSignOutAlt } from "react-icons/fa";

import { signOut } from "next-auth/react";
import { toast } from "sonner";

export default function TopHeader() {
  function logoutHandler() {
    toast.success("Logged out successfully");
    signOut({ callbackUrl: "/" });
  }

  return (
    <section className="hidden lg:block border-b border-[#F3F4F6] w-full h-10 py-2.5">
      <div className="container flex items-center justify-between">
        <div className="flex gap-6">
          <div className="flex items-center gap-2">
            <FaTruck className="w-3.75 h-3 text-[#16A34A]" />
            <span className="text-[#6A7282] text-[14px] leading-5 font-medium">
              Free Shipping on Orders 500 EGP
            </span>
          </div>
          <div className="flex items-center gap-2">
            <FaGift className="w-3.75 h-3 text-[#16A34A]" />
            <span className="text-[#6A7282] text-[14px] leading-5 font-medium">
              New Arrivals Daily
            </span>
          </div>
        </div>
        <div className="flex gap-6">
          <a
            href="tel:+18001234567"
            className="flex items-center gap-2 text-[#6A7282] hover:text-[#16A34A] transition-all"
          >
            <FaPhoneAlt className="w-3.75 h-3" />
            <span className="text-[14px] leading-5 font-medium">
              +1 (800) 123-4567
            </span>
          </a>
          <a
            href="mailto:support@freshcart.com"
            className="flex items-center gap-2 text-[#6A7282] hover:text-[#16A34A] transition-all"
          >
            <LuMail className="w-3.75 h-3" />
            <span className="text-[14px] leading-5 font-medium">
              support@freshcart.com
            </span>
          </a>
          <span className="w-px h-4 bg-gray-200"></span>
          <div className="flex gap-4">
            <Link
              href={"/"}
              className="flex items-center gap-2 text-[#4A5565] hover:text-[#16A34A] transition-all"
            >
              <FiUser className="w-3.75 h-3" />
              Monika
            </Link>
            <button
              onClick={logoutHandler}
              className="flex items-center gap-2 text-[#4A5565] hover:text-red-500 transition-all cursor-pointer"
            >
              <FaSignOutAlt className="w-3.75 h-3" />
              Sign Out
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}  
