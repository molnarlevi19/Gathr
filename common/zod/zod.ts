import {z} from '../../server/src/zod';

type ZodIssue = {
    path: any[];
    message: string;
}

const zodSchemas = () => ({
    registerSchema: z.object({
        email: z.email().max(255),
        password: passwordSchema,
        password_confirmation: z
            .string()
    }).refine(data => data.password === data.password_confirmation, {
        message: "Passwords must match",
        path: ["password_confirmation"],
    }),

    loginSchema: z.object({
        email: z.email().max(255),
        password: passwordSchema,
    }),

    userSchema: z.object({
        email: z.email().max(255),
        name: z.string().min(2),
        password: passwordSchema,
    }),
});

const passwordSchema = z
    .string()
    .min(8)
    .refine((password: string) => /[A-Z]/.test(password), {
        message: "Add one uppercase",
    })
    .refine((password: string) => /[0-9]/.test(password), {
        message: "Add one number",
    })
    .refine((password: string) => /[`!@#$%^&*()_\-+=§\[\]{};':"\\|,.<>\/?~ ]/.test(password), {
        message: "Add one special character",
    });

export default zodSchemas;
export type {ZodIssue};
