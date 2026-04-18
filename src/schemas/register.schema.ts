import * as z from 'zod';


export const defaultValues = {
  email: "",
  name: "",
  password: "",
  rePassword:"",
  phone:""
};


export const registerSchema = z.object({
  name:z.string().nonempty().min(3).max(15),
  email: z.email({error:"Invalid Email"}),
  password: z.string().nonempty({error:"Password is required"}),
  rePassword: z.string().nonempty({error:"Password is required"}),
  phone:z.string().regex(/^(002)?01[0125][0-9]{8}$/)
}).refine((data)=> {
  if(data.password === data.rePassword){
    return true;
  }else {
    return false;
  }
},{error: "Passwords are not matched", path:["rePassword"]})