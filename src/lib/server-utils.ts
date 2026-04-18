import { decode } from "next-auth/jwt";
import { cookies } from "next/headers";
export async function getUserToken() {
    
        const cookie = await cookies();
        const token = cookie.get("next-auth.session-token")?.value;
        // console.log("addtocart",token);
        const encodedToken = await decode({token, secret:process.env.NEXTAUTH_SECRET!})
        // console.log("addtocart encodedToken",encodedToken?.accessToken);

        return encodedToken?.accessToken;
}