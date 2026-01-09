export const loginInputFields = [
    {
        name: 'email',
        label: 'auth.login.email',
        type: 'text',
        placeholder: 'email@domain.com',
        autoComplete: 'on',
        required: true,
    },
    {
        name: 'password',
        label: 'auth.login.password',
        type: 'password',
        placeholder: '**********',
        required: true,
    },
] as const;
