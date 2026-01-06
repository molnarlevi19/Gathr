type LoginFormValues = {
    email: string;
    password: string;
};

export type LoginInputField = {
    name: keyof LoginFormValues;
    label: string;
    type: string;
    placeholder: string;
    autoComplete?: string;
    required?: boolean;
};
