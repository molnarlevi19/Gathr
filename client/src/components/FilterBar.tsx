import {ChevronDown} from 'lucide-react';
import {type ChangeEvent, useState} from 'react';
import {useTranslation} from 'react-i18next';
import type {FilterFieldConfig} from '@/client/src/types/FilterSearchConfig.ts';
import {DEFAULT_START_PAGE} from '@common/constants/constants.ts';

type FilterValue = string | number | boolean | undefined;
interface FilterBarProps<T extends Record<string, FilterValue>> {
    filters: T;
    fields: FilterFieldConfig[];
    onUpdate: (newFilters: Partial<T>) => void;
}

function FilterBar<T extends Record<string, FilterValue>>({
    filters,
    fields,
    onUpdate,
}: FilterBarProps<T>) {
    const {t} = useTranslation();
    const [draft, setDraft] = useState<T>(filters);

    const setField = (field: keyof T, value: string): void => {
        setDraft((prev: T) => ({...prev, [field]: value}));
    };

    const handleSearch: () => void = (): void => {
        onUpdate(draft);
    };

    const handleClear: () => void = (): void => {
        const cleared: T = Object.keys(draft).reduce((acc: T, key: string): T => {
            acc[key as keyof T] = (key === 'page' ? DEFAULT_START_PAGE : '') as T[keyof T];
            return acc;
        }, {} as T);
        setDraft(cleared);
        onUpdate(cleared);
    };

    const inputStyle =
        'appearance-none rounded-full border-2 border-slate-800 px-4 py-2 text-gray-600 focus:outline-none focus:border-black w-full';
    const selectWrapper = 'relative flex items-center w-full';

    const renderField = (field: FilterFieldConfig) => {
        const value: T[keyof T] = draft[field.name as keyof T];

        switch (field.type) {
            case 'text':
                return (
                    <input
                        key={field.name}
                        type="text"
                        value={value as string}
                        placeholder={
                            field.placeholder
                                ? t(field.placeholder)
                                : field.label
                                  ? t(field.label)
                                  : ''
                        }
                        className={`${inputStyle} flex-1 min-w-50`}
                        onChange={(e: ChangeEvent<HTMLInputElement>): void =>
                            setField(field.name as keyof T, e.target.value)
                        }
                    />
                );

            case 'select':
                return (
                    <div key={field.name} className={`${selectWrapper} flex-1 min-w-50`}>
                        <select
                            value={value as string}
                            onChange={(e: ChangeEvent<HTMLSelectElement>): void =>
                                setField(field.name as keyof T, e.target.value)
                            }
                            className={`${inputStyle} cursor-pointer`}
                        >
                            <option value="">
                                {field.placeholder ? t(field.placeholder) : field.label}
                            </option>
                            {field.options?.map((option: string) => (
                                <option key={option} value={option}>
                                    {option}
                                </option>
                            ))}
                        </select>
                        <ChevronDown className="absolute right-3 pointer-events-none w-4 h-4" />
                    </div>
                );

            case 'date':
                return (
                    <input
                        key={field.name}
                        type="date"
                        value={value as string}
                        onChange={(e: ChangeEvent<HTMLInputElement>): void =>
                            setField(field.name as keyof T, e.target.value)
                        }
                        className={`${inputStyle} flex-1 min-w-37.5`}
                    />
                );

            default:
                return null;
        }
    };

    return (
        <div className="w-full max-w-7xl px-4 py-8">
            <div className="flex flex-wrap items-center gap-4 mb-6">
                <h2 className="text-2xl font-bold text-gray-900">{t('general.whats_happening')}</h2>
            </div>

            <div className="flex flex-wrap items-center gap-3">
                {fields.map(renderField)}

                <div className="flex items-center gap-3 ml-auto">
                    <button
                        onClick={handleSearch}
                        className="bg-[#6366f1] text-white font-medium py-2 px-8 rounded-full hover:bg-[#4f46e5] transition-colors"
                    >
                        {t('general.search')}
                    </button>
                    <button
                        onClick={handleClear}
                        className="border-2 border-slate-800 py-2 px-8 rounded-full font-medium hover:bg-slate-100 transition-colors"
                    >
                        {t('general.clear')}
                    </button>
                </div>
            </div>
        </div>
    );
}

export default FilterBar;
