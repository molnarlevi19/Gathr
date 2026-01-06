type RegisterFormValues = {
    email: string;
    password: string;
    password_confirmation: string;
    first_name?: string;
    last_name?: string;
};

export type RegisterInputField = {
    name: keyof RegisterFormValues;
    label: string;
    type: string;
    placeholder: string;
    autoComplete?: string;
    required?: boolean;
};
