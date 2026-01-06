import {createFileRoute, Link, useRouter} from '@tanstack/react-router';
import zodSchemas from '@common/zod/zod.ts';
import {z} from '../../zod.ts';
import {type SubmitHandler, useForm} from 'react-hook-form';
import {zodResolver} from '@hookform/resolvers/zod';
import {useAuthStore} from '../../stores/authStore.ts';
import InputField from '../../components/form/InputField.tsx';
import {loginInputFields} from '../../components/form/loginInputFields.ts';
import {REGISTER, ROOT} from '@common/constants/routeNames.ts';
import {LOGIN_FAIL} from '@common/constants/errors.ts';
import {
    ACCESS_ACCOUNT,
    FORGOT_PASSWORD,
    SIGN_IN,
    SIGN_UP,
    SUBMIT,
} from '@common/constants/constants.ts';
import type {LoginInputField} from '@/client/src/types/LoginInputField.ts';

type LoginSearch = {
    redirect?: string;
};

export const Route = createFileRoute('/_guest/login')({
    component: RouteComponent,
    validateSearch: (search: Record<string, unknown>): LoginSearch => {
        return {
            redirect: (search.redirect as string) || undefined,
        };
    },
});

const userLoginSchema = zodSchemas().loginSchema;
type FormFields = z.infer<typeof userLoginSchema>;

function RouteComponent() {
    const router = useRouter();
    const {redirect: redirectTo} = Route.useSearch();

    const {
        register,
        handleSubmit,
        formState: {errors},
        setError,
    } = useForm<FormFields>({
        resolver: zodResolver(userLoginSchema),
        mode: 'onChange',
        defaultValues: {
            email: '',
            password: '',
        },
    });

    const onSubmit: SubmitHandler<FormFields> = async (data): Promise<void> => {
        const result = await useAuthStore.getState().actions.login(data);

        if (!result.success && result.response?.errors) {
            Object.entries(result.response.errors).forEach(([field, message]) => {
                if (field in data) {
                    setError(field as keyof FormFields, {
                        type: 'server',
                        message: message as string,
                    });
                }
            });
            return;
        }

        if (!result.success) {
            setError('root', {
                type: 'server',
                message: result.response?.message || LOGIN_FAIL,
            });
            return;
        }

        await router.navigate({to: redirectTo});
    };

    return (
        <div className="flex justify-center py-6 px-4 sm:px-6 lg:px-8">
            <div className="max-w-md w-full bg-white rounded-lg shadow-xl overflow-hidden">
                <div className="h-2 bg-[#4a6fa5] w-full"></div>
                <div className="p-8">
                    <div className="text-center mb-8">
                        <h2 className="text-3xl font-bold text-slate-800">{SIGN_IN}</h2>
                        <p className="mt-2 text-sm text-slate-500">{ACCESS_ACCOUNT}</p>
                    </div>

                    <form className="space-y-6" onSubmit={handleSubmit(onSubmit)}>
                        <div className="space-y-4">
                            {loginInputFields.map((input: LoginInputField) => (
                                <InputField
                                    key={input.name}
                                    type={input.type}
                                    placeholder={input.placeholder}
                                    label={input.label}
                                    name={input.name}
                                    register={register}
                                    error={errors[input.name as keyof FormFields]}
                                    required={input.required}
                                    autoComplete={input.autoComplete}
                                />
                            ))}
                        </div>

                        <div className="flex items-center justify-between mt-4">
                            <Link
                                to={REGISTER}
                                className="text-sm font-medium text-[#4a6fa5] hover:text-cyan-600 transition-colors"
                            >
                                {SIGN_UP}
                            </Link>
                            <Link
                                to={ROOT}
                                className="text-sm font-medium text-slate-400 hover:text-slate-600 transition-colors"
                            >
                                {FORGOT_PASSWORD}
                            </Link>
                        </div>

                        <button
                            type="submit"
                            className="w-full btn bg-cyan-400 hover:bg-cyan-500 border-none text-white text-lg font-normal h-12 mt-6 shadow-sm"
                        >
                            {SUBMIT}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}
