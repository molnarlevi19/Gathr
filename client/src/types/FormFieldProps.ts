import type {FieldError, FieldValues, Path, UseFormRegister} from 'react-hook-form';

export type FormFieldProps<T extends FieldValues> = {
    type: string;
    placeholder: string;
    label: string;
    name: Path<T>;
    register: UseFormRegister<T>;
    error: FieldError | undefined;
    required?: boolean;
    autoComplete?: string;
};
