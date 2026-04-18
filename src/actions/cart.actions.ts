"use server"

import { getUserToken } from "@/lib/server-utils";


export async function getUserCart() {
    try {

        const token =  await getUserToken()
        
        const resp = await fetch(`https://ecommerce.routemisr.com/api/v2/cart`, {
            method: "GET",
            headers:{
                "Content-Type":"application/json",
                token:token as string,
            },
        });

        const data = await resp.json();

        if (!resp.ok) {
            throw new Error(data.message  || "Failed to fetch cart items");
        }

        return {
            ...data,
            status:true
        }

    } catch (error) {
        return {
            error,
            status:false
        }
    }
}

export async function addToCart(productId:string) {
    try {

        const token =  await getUserToken()
        
        const resp = await fetch(`https://ecommerce.routemisr.com/api/v2/cart`, {
            method: "POST",
            headers:{
                "Content-Type":"application/json",
                token:token as string,
            },
            body:JSON.stringify({productId})
        });

        const data = await resp.json();

        if (!resp.ok) {
            throw new Error(data.message  || "Failed to add itam to cart");
        }

        return {
            ...data,
            status:true
        }

    } catch (error) {
        return {
            error,
            status:false
        }
    }
}