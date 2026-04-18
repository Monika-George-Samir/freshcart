import { registerSchema } from "@/schemas/register.schema";
import z from "zod";

export type RegisterPayloadType = z.infer<typeof registerSchema>
