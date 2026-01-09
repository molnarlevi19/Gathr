import {z} from '../../client/src/zod';

type ZodIssue = {
    path: any[];
    message: string;
}

const zodSchemas = (t: (key: string) => string) => {
    const passwordSchema = z
        .string()
        .min(8, { message: t('auth.zod.errors.password_min_length') })
        .refine((password: string) => /[A-Z]/.test(password), {
            message: t('auth.zod.errors.password_uppercase'),
        })
        .refine((password: string) => /[0-9]/.test(password), {
            message: t('auth.zod.errors.password_number'),
        })
        .refine((password: string) => /[`!@#$%^&*()_\-+=§\[\]{};':"\\|,.<>\/?~ ]/.test(password), {
            message: t('auth.zod.errors.password_special'),
        });

    return {
        registerSchema: z.object({
            first_name: z.string().optional(),
            last_name: z.string().optional(),
            email: z
                .email({ message: t('auth.zod.errors.email_required') })
                .min(3, { message: t('auth.zod.errors.password_min_length') })
                .max(255, { message: t('auth.zod.errors.password_max_length') }),
            password: passwordSchema,
            password_confirmation: z
                .string()
        }).refine((data): boolean => data.password === data.password_confirmation, {
            message: t('auth.zod.errors.password_match'),
            path: ["password_confirmation"],
        }),

        loginSchema: z.object({
            email: z
                .email({ message: t('auth.zod.errors.email_required') })
                .min(3, { message: t('auth.zod.errors.password_min_length') })
                .max(255, { message: t('auth.zod.errors.password_max_length') }),
            password: passwordSchema,
        }),

        userSchema: z.object({
            email: z.email().max(255, { message: t('auth.zod.errors.password_min_length') }),
            name: z.string().min(2, { message: t('auth.zod.errors.password_max_length') }),
            password: passwordSchema,
        }),
    }
};

export default zodSchemas;
export type {ZodIssue};
