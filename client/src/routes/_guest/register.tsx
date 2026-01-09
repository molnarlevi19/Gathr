import {type AnyRouter, createFileRoute, Link, useRouter} from '@tanstack/react-router';
import {zodResolver} from '@hookform/resolvers/zod';
import zodSchemas from '@common/zod/zod.ts';
import InputField from '../../components/form/InputField.tsx';
import {type SubmitHandler, useForm} from 'react-hook-form';
import {z} from '../../zod.ts';
import {useAuthStore} from '../../stores/authStore.ts';
import 'react-toastify/dist/ReactToastify.css';
import {registerInputFields} from '../../components/form/registerInputFields.ts';
import {REGISTRATION_FAIL} from '@common/constants/errors.ts';
import {COMPANY_NAME} from '@common/constants/constants.ts';
import type {RegisterInputField} from '@/client/src/types/RegisterInputField.ts';
import {redirect} from '@/client/src/utils/utils.ts';
import {LOGIN} from '@common/constants/routeNames.ts';
import {useTranslation} from 'react-i18next';
import {useMemo} from 'react';

export const Route = createFileRoute('/_guest/register')({
    component: RouteComponent,
});

function RouteComponent() {
    const {t} = useTranslation();
    const router: AnyRouter = useRouter();

    const userRegisterSchema = useMemo(() => zodSchemas(t).registerSchema, [t]);
    type FormFields = z.infer<typeof userRegisterSchema>;

    const {
        register,
        handleSubmit,
        formState: {errors},
        setError,
    } = useForm<FormFields>({
        resolver: zodResolver(userRegisterSchema),
        mode: 'onChange',
        defaultValues: {
            email: '',
            password: '',
            password_confirmation: '',
        },
    });

    const onSubmit: SubmitHandler<FormFields> = async (data) => {
        const registerResult = await useAuthStore.getState().actions.register(data);

        if (!registerResult.success && registerResult.response?.errors) {
            Object.entries(registerResult.response.errors).forEach(
                ([field, message]: [string, string]): void => {
                    if (field in data) {
                        setError(field as keyof FormFields, {
                            type: 'server',
                            message: message as string,
                        });
                    }
                }
            );
            return;
        }

        if (!registerResult.success) {
            setError('root', {
                type: 'server',
                message: registerResult.response?.message || REGISTRATION_FAIL,
            });
            return;
        }

        await useAuthStore.getState().actions.login({email: data.email, password: data.password});

        await redirect(router);
    };

    return (
        <div className="flex min-h-screen">
            <div className="hidden lg:flex w-1/3 bg-cyan-800 flex-col items-center justify-center relative overflow-hidden group px-12 text-center">
                <div className="absolute w-64 h-64 bg-cyan-400/20 blur-[80px] rounded-full opacity-0 group-hover:opacity-200 transition-opacity duration-700 pointer-events-none"></div>
                <h1 className="relative z-10 text-6xl lg:text-8xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white via-cyan-50 to-cyan-200 drop-shadow-xl select-none font-sans">
                    {COMPANY_NAME}
                </h1>
                <div className="relative z-10 mt-8 space-y-3 animate-fade-in-up">
                    <p className="text-cyan-50 text-xl font-semibold tracking-wide drop-shadow-sm">
                        {t('auth.register.company_tag')}
                    </p>
                    <p className="text-cyan-200/80 text-sm font-medium leading-relaxed max-w-xs mx-auto">
                        {t('auth.register.company_second_tag')}
                    </p>
                </div>
            </div>
            <div className="w-full lg:w-2/3 flex items-center justify-center relative bg-slate-50 overflow-hidden px-4">
                <div className="absolute -top-24 -right-24 w-96 h-96 bg-cyan-200 rounded-full mix-blend-multiply filter blur-[128px] opacity-40 animate-blob pointer-events-none"></div>
                <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-blue-200 rounded-full mix-blend-multiply filter blur-[128px] opacity-40 animate-blob animation-delay-2000 pointer-events-none"></div>

                <div className="max-w-md w-full bg-white rounded-lg shadow-xl overflow-hidden relative z-10">
                    <div className="h-2 bg-[#4a6fa5] w-full"></div>

                    <div className="p-8">
                        <h1 className="text-3xl font-bold text-center mb-8 text-slate-800">
                            {t('auth.register.registration')}
                        </h1>

                        <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
                            {registerInputFields.map((input: RegisterInputField) => (
                                <InputField
                                    key={input.name}
                                    type={input.type}
                                    placeholder={input.placeholder}
                                    label={t(input.label)}
                                    name={input.name}
                                    register={register}
                                    error={errors[input.name as keyof FormFields]}
                                    required={input.required}
                                    autoComplete={input.autoComplete}
                                />
                            ))}

                            <div className="mt-6">
                                <Link
                                    to={LOGIN}
                                    className="text-sm font-medium text-[#4a6fa5] hover:text-cyan-600 transition-colors"
                                >
                                    {t('auth.register.already_registered')}
                                </Link>
                            </div>

                            <div className="pt-4">
                                <button
                                    type="submit"
                                    className="btn btn-primary bg-cyan-400 hover:bg-cyan-500 border-none btn-lg text-lg font-normal h-14 w-full shadow-lg shadow-cyan-800/20"
                                >
                                    {t('general.submit')}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
}
