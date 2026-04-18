"use client"
import { addToCart } from "@/actions/cart.actions";
import { Button } from "@/components/ui/button";
import { useCart } from "@/context/CartContext";
import { toast } from "sonner";

export default function AddToCartButton({productId , ...props}) {

  const {updateNumOfCartItems} = useCart();

    async function addProductToCart(productId:string) {
        console.log("added",productId);
        const res = await addToCart(productId);
        console.log(res);
        if (res.status) {
          toast.success(res.message)
          updateNumOfCartItems(res.numOfCartItems)
        }else{
          toast.error(res.error.message)
        }
    }
  return (
    <Button onClick={()=> addProductToCart(productId)} {...props}>
      {props.children}
    </Button>
  );
}
