export const registerInputFields = [
    {
        name: 'email',
        label: 'auth.register.email',
        type: 'text',
        placeholder: 'email@domain.com',
        autoComplete: 'on',
        required: true,
    },
    {
        name: 'first_name',
        label: 'auth.register.first_name',
        type: 'text',
        placeholder: 'First name',
    },
    {
        name: 'last_name',
        label: 'auth.register.last_name',
        type: 'text',
        placeholder: 'Last name',
    },
    {
        name: 'password',
        label: 'auth.register.password',
        type: 'password',
        placeholder: '**********',
        required: true,
    },
    {
        name: 'password_confirmation',
        label: 'auth.register.password_confirmation',
        type: 'password',
        placeholder: '**********',
        required: true,
    },
] as const;
