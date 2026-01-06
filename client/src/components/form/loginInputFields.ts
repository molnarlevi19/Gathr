export const loginInputFields = [
    {
        name: 'email',
        label: 'Email',
        type: 'text',
        placeholder: 'email@domain.com',
        autoComplete: 'on',
        required: true,
    },
    {
        name: 'password',
        label: 'Password',
        type: 'password',
        placeholder: '**********',
        required: true,
    },
] as const;
