import {Link} from '@tanstack/react-router';
import {useTranslation} from 'react-i18next';

function NavigateButton({title, to}: {title: string; to: string}) {
    const {t} = useTranslation();

    return (
        <>
            <div className="">
                <Link
                    to={to}
                    className="btn btn-primary bg-cyan-900 hover:bg-green-500 border-none btn-lg text-lg font-normal h-14 shadow-lg shadow-green-900/20"
                >
                    {t(title)}
                </Link>
            </div>
        </>
    );
}

export default NavigateButton;
