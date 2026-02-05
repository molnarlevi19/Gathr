import {createFileRoute} from '@tanstack/react-router';
import {fetchData} from '@/client/src/utils/utils.ts';
import {toast} from 'react-toastify';
import {useState} from 'react';
import {DownloadIcon, Loader2} from 'lucide-react';
import {UNKNOWN_ERROR} from '@common/constants/errors.ts';
import {useTranslation} from 'react-i18next';
import {REPORT_DOWNLOAD_API} from '@common/constants/routeNames.ts';

export const Route = createFileRoute('/_authenticated/profile/')({
    component: RouteComponent,
});

function RouteComponent() {
    const {t} = useTranslation();
    const [isDownloading, setIsDownloading] = useState(false);

    const downloadFinancialReport = async (): Promise<void> => {
        setIsDownloading(true);

        try {
            const response = await fetchData(REPORT_DOWNLOAD_API, undefined, {
                method: 'GET',
            });
            if (!response.ok) toast.error(UNKNOWN_ERROR);

            const blob: Blob = await response.blob();

            const url: string = window.URL.createObjectURL(blob);
            const link: HTMLAnchorElement = document.createElement('a');
            link.href = url;
            link.download = t('ui.page.profile.financial_report_name');
            document.body.appendChild(link);
            link.click();

            link.remove();
            window.URL.revokeObjectURL(url);
        } catch (error) {
            console.error('Error during downloading report: ', error);
            toast.error(t('ui.page.profile.download_report_fail'));
        } finally {
            setIsDownloading(false);
        }
    };

    const buttonLabel = isDownloading
        ? t('ui.page.profile.report_generate')
        : t('ui.page.profile.download_report_title');
    const ButtonIcon = isDownloading ? Loader2 : DownloadIcon;

    return (
        <div>
            <div>
                <button
                    onClick={downloadFinancialReport}
                    disabled={isDownloading}
                    className="cursor-pointer inline-flex items-center px-5 py-2.5 bg-cyan-600 hover:bg-cyan-700 text-white text-sm font-medium rounded-lg transition-colors duration-200 ease-in-out shadow-sm"
                >
                    <ButtonIcon className={`w-5 h-5 mr-2 ${isDownloading ? 'animate-spin' : ''}`} />
                    <span>{buttonLabel}</span>
                </button>
            </div>
        </div>
    );
}
