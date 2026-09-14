"use client";

import Image from "next/image";
import FreshCart from "@/assets/images/FreshCart.svg";
import heart from "@/assets/images/heart.svg";
import cart from "@/assets/images/cart.svg";
import menu from "@/assets/images/menu.svg";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useCart } from "@/context/CartContext";
import { useEffect } from "react";
import { getUserCart } from "@/actions/cart.actions";
import { FaRegIdCard } from "react-icons/fa6";

import {
  SettingsIcon,
  UserIcon,
} from "lucide-react";
import { FaSignOutAlt } from "react-icons/fa";
import { FaRegAddressBook } from "react-icons/fa";
import { FaBoxOpen } from "react-icons/fa";
import { GoHeart } from "react-icons/go";


import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export default function MainNavbar() {
  const { numOfCartItems, updateNumOfCartItems } = useCart();

  useEffect(() => {
    getUserCart().then((res) => {
      console.log("navbar", res);

      updateNumOfCartItems(res.numOfCartItems);
    });
  }, []);

  return (
    <section className="container h-16 flex items-center justify-between sticky top-0 z-40 bg-white ">
      <div>
        <Link href={"/"}>
          <Image src={FreshCart} alt="FreshCart Logo" />
        </Link>
      </div>
      <div className="flex items-center gap-1">
        <Link
          href={"/"}
          className="relative p-2.5 rounded-full hover:bg-gray-100 transition-all group"
        >
          <Badge className="absolute top-px right-0.5 z-10 w-4.5 h-4.5 bg-[#FB2C36] rounded-full text-[10px] font-bold ring-2 ring-white">
            3
          </Badge>
          <Image src={heart} alt="wishlist icon" className="w-6.25 h-5" />
        </Link>
        <Link
          href={"/cart"}
          className="relative p-2.5 rounded-full hover:bg-gray-100 transition-all group"
        >
          {numOfCartItems > 0 && (
            <Badge className="absolute top-px right-0.5 z-10 w-4.5 h-4.5 bg-[#16A34A] rounded-full text-[10px] font-bold ring-2 ring-white">
              {numOfCartItems}
            </Badge>
          )}
          <Image src={cart} alt="cart icon" />
        </Link>
        <Button className="lg:hidden w-10 h-10 rounded-full bg-[#16A34A] flex justify-center items-center cursor-pointer ml-1 hover:bg-[#016630] transition-all">
          <Image src={menu} alt="menu icon" />
        </Button>

        <div className="hidden lg:block relative">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                className="cursor-pointer p-2.5 rounded-full text-[#6A7282] hover:text-[#16A34A] data-[state=open]:text-[#4A5565] data-[state=open]:bg-transparent focus:outline-none focus:ring-0  focus-visible:ring-0 transition-all w-10 h-10"
              >
                <FaRegIdCard className="w-6.25 h-5" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="py-2">
            <DropdownMenuSeparator />
              <DropdownMenuItem className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-600 focus:bg-[#F0FDF4] transition-colors cursor-pointer group">
                <UserIcon className="text-gray-600" />
                <span className="group-hover:text-[#16A34A]">My Profile</span>
              </DropdownMenuItem>
              <DropdownMenuItem className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-600 focus:bg-[#F0FDF4] transition-colors cursor-pointer group">
                <FaBoxOpen className="text-gray-600"/>
                <span className="group-hover:text-[#16A34A]">My Orders</span>
              </DropdownMenuItem>
              <DropdownMenuItem className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-600  focus:bg-[#F0FDF4] transition-colors cursor-pointer group">
                <GoHeart className="text-gray-600"/>
                <span className="group-hover:text-[#16A34A]">My Wishlist</span>
              </DropdownMenuItem>
              <DropdownMenuItem className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-600 focus:bg-[#F0FDF4] transition-colors cursor-pointer group">
                <FaRegAddressBook className="text-gray-600"/>
                <span className="group-hover:text-[#16A34A]">Addresses</span>
              </DropdownMenuItem>
              <DropdownMenuItem className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-600 focus:bg-[#F0FDF4] transition-colors cursor-pointer group">
                <SettingsIcon className="text-gray-600" />
                <span className="group-hover:text-[#16A34A]">Settings</span>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem variant="destructive" >
                <FaSignOutAlt  />
                Sign Out
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </section>
  );
}
