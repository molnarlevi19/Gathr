import {CalendarOff} from 'lucide-react';
import {useTranslation} from 'react-i18next';

interface EmptyProps {
    title: string;
    description: string;
    onClearFilters: () => void;
}

function NoContent({title, description, onClearFilters}: EmptyProps) {
    const {t} = useTranslation();

    return (
        <div className="flex flex-col items-center justify-center py-20 px-4 text-center bg-gray-200 rounded-3xl border-2 border-dashed border-gray-300">
            <div className="bg-gray-100 p-4 rounded-full mb-6">
                <CalendarOff className="text-gray-400" size={48} />
            </div>

            <h3 className="text-2xl font-bold text-slate-800 mb-2">{t(title)}</h3>
            <p className="text-gray-600 max-w-md mb-8">{t(description)}</p>

            <button
                onClick={onClearFilters}
                className="bg-slate-800 text-white font-medium py-3 px-8 rounded-full hover:bg-black transition-all shadow-md active:scale-95"
            >
                {t('general.no_content_clear')}
            </button>
        </div>
    );
}

export default NoContent;
