import {createFileRoute} from '@tanstack/react-router';
import {fetchData} from '@/client/src/utils/utils.ts';
import {UNKNOWN_ERROR} from '@common/constants/errors.ts';
import {toast} from 'react-toastify';
import {useTranslation} from 'react-i18next';
import InputField from '@/client/src/components/form/InputField.tsx';
import {useForm} from 'react-hook-form';
import {zodResolver} from '@hookform/resolvers/zod';
import {z} from '@/client/src/zod.ts';
import {useMemo} from 'react';
import zodSchemas from '@common/zod/zod.ts';
import {USEFORM_MODE_ONCHANGE} from "@common/constants/constants.ts";
import {BASE_USER_API, SEND_VERIFY_EMAIL_API} from "@common/constants/routeNames.ts";

export const Route = createFileRoute('/verify-email/')({
    component: RouteComponent,
});

function RouteComponent() {
    const {t} = useTranslation();

    const emailSchema = useMemo(() => zodSchemas(t).email, [t]);
    type FormFields = z.infer<typeof emailSchema>;

    const {
        register,
        handleSubmit,
        formState: {errors, isSubmitting},
    } = useForm<FormFields>({
        resolver: zodResolver(emailSchema),
        mode: USEFORM_MODE_ONCHANGE,
        defaultValues: {
            email: '',
        },
    });

    const verifyEmail = async (data: FormFields) => {
        try {
            const response: Response = await fetchData(
                `${BASE_USER_API}${SEND_VERIFY_EMAIL_API}`,
                data
            );

            if (!response.ok) {
                const errorJson = await response.json();
                toast.error(errorJson.message || UNKNOWN_ERROR);
                return;
            }

            const json = await response.json();
            toast.success(json.message);
        } catch (error) {
            console.error('Error during verifying email: ', error);
            toast.error(t('ui.page.profile.download_report_fail'));
        }
    };

    return (
        <div className="min-h-[50vh] flex items-center justify-center py-12 px-4">
            <div className="w-full max-w-sm space-y-8">
                <form className="mt-8 space-y-6" onSubmit={handleSubmit(verifyEmail)}>
                    <div className="rounded-md space-y-4">
                        <InputField
                            type="email"
                            placeholder="email@verify.com"
                            label={t('ui.page.verify_email.label')}
                            name="email"
                            register={register}
                            error={errors.email}
                            required={true}
                            autoComplete="email"
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={isSubmitting}
                        className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-gray-400"
                    >
                        {isSubmitting
                            ? t('ui.common.sending')
                            : t('ui.page.verify_email.submit_button')}
                    </button>
                </form>
            </div>
        </div>
    );
}
