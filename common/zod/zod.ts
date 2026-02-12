import {z} from '../../client/src/zod';

type ZodIssue = {
    path: any[];
    message: string;
}

export const eventSearchSchema = z.object({
    page: z.coerce.number().catch(1),
    title: z.string().optional().catch(''),
    category: z.string().optional().catch(''),
    location: z.string().optional().catch(''),
    start_date: z.string().optional().catch(''),
    end_date: z.string().optional().catch(''),
});

export const fundraiserSearchSchema = z.object({
    page: z.coerce.number().catch(1),
    title: z.string().optional().catch(''),
    start_date: z.string().optional().catch(''),
    end_date: z.string().optional().catch(''),
});

const zodSchemas = (t: (key: string) => string) => {
    const passwordSchema = z
        .string()
        .min(8, {message: t('auth.zod.errors.password_min_length')})
        .refine((password: string) => /[A-Z]/.test(password), {
            message: t('auth.zod.errors.password_uppercase'),
        })
        .refine((password: string) => /[0-9]/.test(password), {
            message: t('auth.zod.errors.password_number'),
        })
        .refine((password: string) => /[`!@#$%^&*()_\-+=§\[\]{};':"\\|,.<>\/?~ ]/.test(password), {
            message: t('auth.zod.errors.password_special'),
        });

    const baseOrganizationSchema = z.object({
        name: z.string()
            .min(3, {message: t('auth.zod.errors.org_name_min_length')})
            .max(50, {message: t('auth.zod.errors.org_name_max_length')}),
        contact_name: z.string()
            .min(3, {message: t('auth.zod.errors.org_contact_name_min_length')})
            .max(50, {message: t('auth.zod.errors.org_contact_name_max_length')}),
        contact_number: z.e164()
            .min(3, {message: t('auth.zod.errors.org_contact_phone_min_length')})
            .max(50, {message: t('auth.zod.errors.org_contact_phone_max_length')}),
        address: z.string()
            .min(3, {message: t('auth.zod.errors.org_address_min_length')})
            .max(50, {message: t('auth.zod.errors.org_address_max_length')}),
        story: z.string().trim()
            .min(6, {message: t('auth.zod.errors.org_story_min_length')})
            .max(5000, {message: t('auth.zod.errors.org_story_max_length')}),
        website: z.url({message: t('auth.zod.errors.org_website_invalid')})
            .min(3, {message: t('auth.zod.errors.org_website_min_length')})
            .max(50, {message: t('auth.zod.errors.org_website_max_length')}),
        organization_type: z.number({message: t('auth.zod.errors.org_type_required')}),
    });

    const baseEventSchema = z.object({
        title: z.string()
            .min(3, {message: t('auth.zod.errors.event_title_min_length')})
            .max(50, {message: t('auth.zod.errors.event_name_max_length')}),
        category: z.string(),
        description: z.string()
            .min(3, {message: t('auth.zod.errors.event_desc_min_length')})
            .max(50, {message: t('auth.zod.errors.event_contact_name_max_length')}),
        is_public: z.boolean(),
        organization_id: z.number(),
    });

    const baseFundraiserSchema = z.object({
        title: z.string()
            .min(3, {message: t('auth.zod.errors.fundraiser_title_min_length')})
            .max(50, {message: t('auth.zod.errors.fundraiser_name_max_length')}),
        story: z.string()
            .min(3, {message: t('auth.zod.errors.fundraiser_desc_min_length')})
            .max(50, {message: t('auth.zod.errors.fundraiser_contact_name_max_length')}),
        goal_amount: z.number(),
        start_date: z.string().pipe(z.coerce.date()),
        end_date: z.string().pipe(z.coerce.date()),
        status: z.string(),
        currency_code: z.string(),
        organization_id: z.number(),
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
                .email({message: t('auth.zod.errors.email_required')})
                .min(3, {message: t('auth.zod.errors.password_min_length')})
                .max(255, {message: t('auth.zod.errors.password_max_length')}),
            password: passwordSchema,
        }),

        userSchema: z.object({
            email: z.email().max(255, {message: t('auth.zod.errors.password_min_length')}),
            name: z.string().min(2, {message: t('auth.zod.errors.password_max_length')}),
            password: passwordSchema,
        }),

        email: z.object({
            email: z.email().max(255, {message: t('auth.zod.errors.password_min_length')}),
        }),

        organizationSchema: baseOrganizationSchema,
        updateOrganizationSchema: baseOrganizationSchema.partial(),

        eventSchema: baseEventSchema,
        updateEventSchema: baseEventSchema
            .omit({organization_id: true})
            .partial(),

        fundraiserSchema: baseFundraiserSchema,
        updateFundraiserSchema: baseFundraiserSchema
            .omit({currency_code: true})
            .partial(),
    }
};

export type ZodSchemas = ReturnType<typeof zodSchemas>;
export type UpdateEventInput = z.infer<ZodSchemas['updateEventSchema']>;
export type UpdateFundraiserInput = z.infer<ZodSchemas['updateFundraiserSchema']>;
export type EventSearch = z.infer<typeof eventSearchSchema>;
export type FundraiserSearch = z.infer<typeof fundraiserSearchSchema>;

export default zodSchemas;
export type {ZodIssue};
