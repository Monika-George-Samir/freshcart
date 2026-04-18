import { loginSchema } from "@/schemas/login.schema";
import z from "zod";

export type LoginPayloadType = z.infer<typeof loginSchema>
