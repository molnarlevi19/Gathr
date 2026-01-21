import {ChevronDown} from 'lucide-react';
import {useQuery} from '@tanstack/react-query';
import {useState} from "react";
import createEventCategoryQueryOptions from '@/client/src/queryOptions/createEventCategoryQueryOptions.ts';
import createEventLocationQueryOptions from '@/client/src/queryOptions/createEventLocationQueryOptions.ts';
import type {EventSearch} from "@common/zod/zod.ts";
import {useTranslation} from "react-i18next";

interface FilterBarProps {
    filters: EventSearch;
    onUpdate: (newFilters: Partial<EventSearch>) => void;
}

const DEFAULT_PAGE = 1;
function FilterBar({filters, onUpdate}: FilterBarProps) {
    const {t} = useTranslation();
    const [draft, setDraft] = useState<EventSearch>(filters);
    const {data: categories} = useQuery(createEventCategoryQueryOptions());
    const {data: locations} = useQuery(createEventLocationQueryOptions());

    const setField = (field: keyof EventSearch, value: string) => {
        setDraft((prev) => ({...prev, [field]: value}));
    };

    const handleSearch = () => {
        onUpdate(draft);
    };

    const handleClear = () => {
        const cleared: EventSearch = {
            page: DEFAULT_PAGE,
            title: '',
            category: '',
            location: '',
            start_date: '',
            end_date: ''
        };
        setDraft(cleared);
        onUpdate(cleared);
    };

    const inputStyle = 'appearance-none rounded-full border-2 border-slate-800 px-4 py-2 text-gray-600 focus:outline-none focus:border-black w-full';
    const selectWrapper = 'relative flex items-center w-full';

    return (
        <div className="w-full max-w-7xl px-4 py-8">
            <div className="flex flex-wrap items-center gap-4 mb-6">
                <h2 className="text-2xl font-bold text-gray-900">{t('ui.page.index.whats_happening')}</h2>
                <div className={`${selectWrapper} max-w-xs`}>
                    <select
                        value={draft.location}
                        onChange={(e) => setField('location', e.target.value)}
                        className={`${inputStyle} cursor-pointer`}
                    >
                        <option value="">{t('ui.page.index.all_location')}</option>
                        {locations?.map((loc: string) => (
                            <option key={loc} value={loc}>{loc}</option>
                        ))}
                    </select>
                    <ChevronDown className="absolute right-3 pointer-events-none w-4 h-4"/>
                </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
                <input
                    type="text"
                    value={draft.title}
                    placeholder="Event name"
                    className={`${inputStyle} flex-1 min-w-50`}
                    onChange={(e) => setField('title', e.target.value)}
                />

                <div className={`${selectWrapper} flex-1 min-w-50`}>
                    <select
                        value={draft.category}
                        onChange={(e) => setField('category', e.target.value)}
                        className={`${inputStyle} cursor-pointer`}
                    >
                        <option value="">{t('ui.page.index.all_categories')}</option>
                        {categories?.map((cat: string) => (
                            <option key={cat} value={cat}>{cat}</option>
                        ))}
                    </select>
                    <ChevronDown className="absolute right-3 pointer-events-none w-4 h-4"/>
                </div>

                <input
                    type="date"
                    value={draft.start_date}
                    onChange={(e) => setField('start_date', e.target.value)}
                    className={`${inputStyle} flex-1 min-w-37.5`}
                />

                <input
                    type="date"
                    value={draft.end_date}
                    onChange={(e) => setField('end_date', e.target.value)}
                    className={`${inputStyle} flex-1 min-w-37.5`}
                />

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
