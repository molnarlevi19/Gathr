import type {FormFieldProps} from '../../types/FormFieldProps.ts';
import type {FieldValues} from 'react-hook-form';

const InputField = <T extends FieldValues>({
    type,
    placeholder,
    label,
    name,
    register,
    error,
    required = false,
    autoComplete = 'off',
}: FormFieldProps<T>) => (
    <div className="mb-2">
        <fieldset className="fieldset w-full">
            <legend className="fieldset-legend text-black text-xl font-semibold">
                {label}
                {required && <span className="text-red-500">*</span>}
            </legend>
            <input
                {...register(name)}
                type={type}
                className="w-full p-4 text-lg border border-gray-300 rounded-lg dark:border-gray-600 focus:ring-2 text-black focus:ring-cyan-500 outline-none transition-all"
                placeholder={placeholder}
                autoComplete={autoComplete}
            />
        </fieldset>
        {error && (
            <span className="text-red-500 text-base mt-2 block font-medium">{error.message}</span>
        )}
    </div>
);

export default InputField;
