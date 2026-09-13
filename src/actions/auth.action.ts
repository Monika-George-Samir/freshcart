"use server"
import { LoginPayloadType } from "@/types/login.type";
import { cookies } from "next/headers";


export async function loginHandler(formValues:LoginPayloadType) {
    try {
        const res = await fetch("https://ecommerce.routemisr.com/api/v1/auth/signin",{
            method:"POST",
            body:JSON.stringify(formValues),
            headers:{
                "Content-Type" : "application/json"
            }
        })
        const data = await res.json();
        if (!res.ok) {
            throw new Error(data.message || "Invalid Credentials");
        }

        const cookie = await cookies();
        cookie.set("user-token", data.token,{
             maxAge:60 * 60 * 24 * 7 ,
             httpOnly:true,
        })

        return data

    } catch (error) {
        // console.log(error);
        return error
    }
}


export async function registerHandler(formValues:LoginPayloadType) {
    try {
        const res = await fetch("https://ecommerce.routemisr.com/api/v1/auth/signup",{
            method:"POST",
            body:JSON.stringify(formValues),
            headers:{
                "Content-Type" : "application/json"
            }
        })
        const data = await res.json();
        if (!res.ok) {
            throw new Error(data.message || "Invalid Credentials");
        }

  
        return {
            ...data,
            ok:true
        }

    } catch (error) {
        console.log(error);
        return {
            error,
            ok:false
        }
    }
}