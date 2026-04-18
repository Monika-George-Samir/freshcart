"use client";
import { loginSchema, defaultValues } from "@/schemas/login.schema";
import { LoginPayloadType } from "@/types/login.type";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";

import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
// import { loginHandler } from "@/actions/login.action";
import { signIn } from "next-auth/react";
import { toast } from "sonner";
import { useRouter } from "next/navigation";



export default function LoginPage() {
  const router = useRouter()
  const { handleSubmit, control } = useForm<LoginPayloadType>({
    defaultValues,
    resolver: zodResolver(loginSchema),
    mode:"onChange"
  });



  async function onLoginSubmit(formValues: LoginPayloadType) {
  console.log(formValues);

const resp = await signIn("credentials", {...formValues, redirect:false, callbackUrl:"/"});
console.log(resp);

if (resp?.ok) {
  toast.success("welcome");
  router.push("/")
}else{
  toast.error(resp?.error)
}

//   const data = await loginHandler(formValues);
//   console.log(data);

//   if (data.message === "success") {
//     alert("welcome")
//   }else{
//     alert(data.error)
//   }
}


  return (
    <section className="py-12">
      <div className="container">
        <form onSubmit={handleSubmit(onLoginSubmit)}>

          <FieldGroup>
          {/* *********** Email ****************** */}
            <Controller
              name="email"
              control={control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor={field.name}>Email</FieldLabel>
                  <Input
                    {...field}
                    id={field.name}
                    aria-invalid={fieldState.invalid}
                    placeholder="Enter your email"
                    autoComplete="off"
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
          {/* *********** Password ****************** */}
            <Controller
              name="password"
              control={control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor={field.name}>Password</FieldLabel>
                  <Input
                    {...field}
                    id={field.name}
                    aria-invalid={fieldState.invalid}
                    placeholder="Enter your password"
                    autoComplete="off"
                    type="password"
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
          <Button type="submit">Login</Button>
          </FieldGroup>

        </form>
      </div>
    </section>
  );
}
