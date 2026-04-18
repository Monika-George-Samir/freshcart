"use client";

import Image from "next/image";
import cartIcon from "@/assets/images/cartIcon.png";
import heart from "@/assets/images/heart.svg";
import cart from "@/assets/images/cart.svg";
import menu from "@/assets/images/menu.svg";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useCart } from "@/context/CartContext";
import { useEffect } from "react";
import { getUserCart } from "@/actions/cart.actions";
import { signOut } from "next-auth/react";

export default function Navbar() {
  const {numOfCartItems, updateNumOfCartItems} = useCart();

  useEffect(() => {
    getUserCart().then((res)=> {console.log("navbar",res);
    
      updateNumOfCartItems(res.numOfCartItems)} )
  }, [])
  

  function logoutHandler() {
    signOut({callbackUrl:"/"})
  }
  return (
    <section className="h-16 flex items-center justify-between mx-4">
      <div>
        <Link href={"/"}> 
          <Image src={cartIcon} alt="cart icon"/>
        </Link>
      </div>
      <div className="flex items-center">
        <Link href={"/"} className="relative">
        <Badge className="absolute -top-2 -inset-e-2 z-10 w-4.5 h-4.5 bg-[#FB2C36] rounded-full">3</Badge>
        <Image src={heart} alt="wishlist icon"/>
        </Link>
        <Link href={"/cart"} className="relative ms-[26.5px] me-4.5">
        {numOfCartItems > 0 && <Badge className="absolute -top-2 -inset-e-2 z-10 w-4.5 h-4.5 bg-[#16A34A] rounded-full">{numOfCartItems}</Badge>}
        <Image src={cart} alt="cart icon"/>
        </Link>
        <Button className="w-10 h-10 rounded-full bg-[#16A34A] flex justify-center items-center cursor-pointer">
          <Image src={menu} alt="menu icon"/>
        </Button>
        <Button onClick={logoutHandler}>
          logout
        </Button>
      </div>
    </section>
  )
}
