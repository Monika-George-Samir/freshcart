import * as z from 'zod';


export const defaultValues = {
  email: "",
  password: "",
};


export const loginSchema = z.object({
  email: z.email({error:"Invalid Email"}),
  password: z.string().nonempty({error:"Password is required"})
})