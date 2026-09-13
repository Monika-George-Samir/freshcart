"use client"
import { addToCart } from "@/actions/cart.actions";
import { Button } from "@/components/ui/button";
import { useCart } from "@/context/CartContext";
import { ComponentProps } from "react";
import { toast } from "sonner";

interface AddToCartBtnProps extends ComponentProps<typeof Button>{
  productId : string
}

export default function AddToCartButton({productId , ...props}: AddToCartBtnProps) {

  const {updateNumOfCartItems} = useCart();

    async function addProductToCart(productId:string) {
        console.log("added",productId);
        const res = await addToCart(productId);
        console.log(res);
        if (res.status) {
          toast.success(res.message)
          updateNumOfCartItems(res.numOfCartItems)
        }else{
          // toast.error(res.error.message)
          toast.error("You are not logged in. Please login to get access")
        }
    }
  return (
    <Button onClick={()=> addProductToCart(productId)} {...props}>
      {props.children}
    </Button>
  );
}
