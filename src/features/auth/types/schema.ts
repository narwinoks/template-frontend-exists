import { z } from "zod";

export const loginSchema = z.object({
    username: z
        .string()
        .min(1, { message: "Username wajib diisi" })
        .min(3, { message: "Username minimal 3 karakter" }),
    password: z
        .string()
        .min(1, { message: "Password wajib diisi" })
        .min(6, { message: "Password minimal 6 karakter" }),
});

export type LoginFormData = z.infer<typeof loginSchema>;