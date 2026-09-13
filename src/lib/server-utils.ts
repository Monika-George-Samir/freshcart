import { decode } from "next-auth/jwt";
import { cookies } from "next/headers";
export async function getUserToken() {
    
        const cookie = await cookies();
        const token = cookie.get("next-auth.session-token")?.value;

        if (!token) return null;
        // console.log("addtocart",token);
        const decodedToken = await decode({token, secret:process.env.NEXTAUTH_SECRET!})
        // console.log("addtocart decodedToken",decodedToken?.accessToken);

        return decodedToken?.accessToken;
}