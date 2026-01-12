import {createFileRoute} from '@tanstack/react-router';
import {ABOUT_ROUTE} from '@common/constants/routeNames.ts';
import Together_01 from '../assets/images/together_01_about.jpg';
import Together_02 from '../assets/images/together_02_about.jpg';
import {useTranslation} from 'react-i18next';

export const Route = createFileRoute(ABOUT_ROUTE)({
    component: RouteComponent,
});

const VALUES = [
    {
        title: 'ui.page.about.values_section_main_01',
        description: 'ui.page.about.values_section_sub_01',
    },
    {
        title: 'ui.page.about.values_section_main_02',
        description: 'ui.page.about.values_section_sub_02',
    },
    {
        title: 'ui.page.about.values_section_main_03',
        description: 'ui.page.about.values_section_sub_03',
    },
    {
        title: 'ui.page.about.values_section_main_04',
        description: 'ui.page.about.values_section_sub_04',
    },
    {
        title: 'ui.page.about.values_section_main_05',
        description: 'ui.page.about.values_section_sub_05',
    },
    {
        title: 'ui.page.about.values_section_main_06',
        description: 'ui.page.about.values_section_sub_06',
    },
];

const FEATURES = [
    'ui.page.about.main_sub_1',
    'ui.page.about.main_sub_2',
    'ui.page.about.main_sub_3',
    'ui.page.about.main_sub_4',
];

const CREATOR = 'Levente Molnár';
const JOB_TITLE = 'CEO';
const INITIALS = 'LM';

function RouteComponent() {
    const {t} = useTranslation();

    return (
        <>
            <div>
                <div>
                    <div className="items-center px-32 pt-16 pb-32 gap-10 bg-gradient-to-b from-cyan-500 to-transparent">
                        <h2 className="text-5xl lg:text-7xl mx-auto font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-base-100 to-sky-800 drop-shadow-xl select-none font-sans p-4">
                            {t('ui.page.about.main_tag')}
                        </h2>
                        <div className="p-24">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16">
                                {FEATURES.map((feature) => (
                                    <div key={feature} className="flex flex-col gap-4">
                                        <h5 className="text-xl lg:text-2xl text-gray-900 font-medium leading-relaxed">
                                            {t(feature)}
                                        </h5>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                <div className="flex flex-col lg:flex-row items-center p-8 lg:p-32 gap-10">
                    <div className="flex flex-col lg:w-2/3">
                        <h2 className="text-4xl lg:text-6xl font-black text-black drop-shadow-xl mb-6">
                            {t('ui.page.about.second_section_main')}
                        </h2>
                        <h5 className="text-xl lg:text-2xl text-gray-700 max-w-3xl">
                            {t('ui.page.about.second_section_sub')}
                        </h5>
                    </div>
                    <div className="w-1/3 text-gray-700 flex justify-end">
                        <div className="bg-gray-200 h-64 w-full flex items-center justify-center rounded-xl">
                            <img
                                src={Together_01}
                                alt="together image"
                                className="h-full w-full object-cover rounded-xl [mask-image:radial-gradient(ellipse_at_center,black_50%,transparent_100%)]"
                            />
                        </div>
                    </div>
                </div>

                <div className="p-24 pb-0 bg-gradient-to-b from-transparent to-cyan-500">
                    <div className="mb-12">
                        <h2 className="text-4xl lg:text-6xl font-black text-black drop-shadow-xl mb-6">
                            {t('ui.page.about.third_section_main')}
                        </h2>
                        <h5 className="text-xl lg:text-2xl text-gray-700 max-w-3xl">
                            {t('ui.page.about.third_section_sub')}
                        </h5>
                    </div>

                    <div className="relative -mb-32 translate-y-16">
                        <div className="bg-cyan-500 h-80 w-full flex items-center justify-center rounded-3xl shadow-2xl overflow-hidden">
                            <img
                                src={Together_02}
                                alt="together image"
                                className="h-full w-full object-cover [mask-image:linear-gradient(to_bottom,black_80%,transparent_100%)] opacity-95"
                            />
                        </div>
                    </div>
                </div>

                <div className="items-center p-32 gap-10">
                    <div className="w-2/3 py-16">
                        <h2 className="text-4xl lg:text-6xl font-black text-black drop-shadow-xl mb-6 pt-12">
                            {t('ui.page.about.fourth_section_main')}
                        </h2>
                        <h5 className="text-xl lg:text-2xl text-gray-700 max-w-3xl">
                            {t('ui.page.about.fourth_section_sub')}
                        </h5>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {VALUES.map((value) => (
                            <div key={value.title}>
                                <h2 className="text-4xl lg:text-4xl font-black text-black drop-shadow-xl mb-6">
                                    {t(value.title)}
                                </h2>
                                <h5 className="text-xl lg:text-2xl text-gray-700 max-w-3xl">
                                    {t(value.description)}
                                </h5>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="items-center px-32 pb-16 gap-10 bg-gradient-to-b from-transparent via-cyan-500 to-cyan-500">
                    <div className="py-16">
                        <h2 className="text-4xl lg:text-6xl font-black text-black drop-shadow-xl mb-6">
                            {t('ui.page.about.team_main')}
                        </h2>
                        <h5 className="text-xl lg:text-2xl text-gray-700 max-w-3xl">
                            {t('ui.page.about.team_sub')}
                        </h5>
                    </div>
                    <div className="flex flex-col items-start gap-4">
                        <div className="avatar avatar-placeholder">
                            <div className="bg-neutral text-neutral-content w-24 rounded-full">
                                <span className="text-3xl">{INITIALS}</span>
                            </div>
                        </div>
                        <h5 className="text-black text-xl pt-4">{CREATOR}</h5>
                        <h6 className="text-black text-l">{JOB_TITLE}</h6>
                    </div>
                </div>
            </div>
        </>
    );
}
