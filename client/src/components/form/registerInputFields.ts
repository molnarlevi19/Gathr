export const registerInputFields = [
    {
        name: 'email',
        label: 'Email',
        type: 'text',
        placeholder: 'email@domain.com',
        autoComplete: 'on',
        required: true,
    },
    {
        name: 'first_name',
        label: 'First Name',
        type: 'text',
        placeholder: 'First name',
    },
    {
        name: 'last_name',
        label: 'Last Name',
        type: 'text',
        placeholder: 'Last name',
    },
    {
        name: 'password',
        label: 'Password',
        type: 'password',
        placeholder: '**********',
        required: true,
    },
    {
        name: 'password_confirmation',
        label: 'Password Confirmation',
        type: 'password',
        placeholder: '**********',
        required: true,
    },
] as const;
