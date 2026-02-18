import { useTranslations, useLocale } from 'next-intl';
import contentData from '@/data/content.json';

export default function AboutPage() {
    const t = useTranslations('about');
    const locale = useLocale();
    const { about, company } = contentData;

    return (
        <div className="py-12">
            <div className="container-custom">
                <h1 className="text-5xl font-heading font-bold text-primary text-center mb-12">
                    {about.title[locale as 'pl' | 'ru' | 'uk']}
                </h1>

                <div className="max-w-4xl mx-auto space-y-12">
                    {/* Mission */}
                    <section className="bg-white p-8 rounded-lg shadow-md">
                        <h2 className="text-3xl font-heading font-semibold text-primary mb-4">
                            {t('mission')}
                        </h2>
                        <p className="text-lg text-gray-700 leading-relaxed">
                            {about.mission[locale as 'pl' | 'ru' | 'uk']}
                        </p>
                    </section>

                    {/* History */}
                    <section className="bg-white p-8 rounded-lg shadow-md">
                        <h2 className="text-3xl font-heading font-semibold text-primary mb-4">
                            {t('history')}
                        </h2>
                        <p className="text-lg text-gray-700 leading-relaxed">
                            {about.history[locale as 'pl' | 'ru' | 'uk']}
                        </p>
                    </section>

                    {/* Company Details */}
                    <section className="bg-white p-8 rounded-lg shadow-md">
                        <h2 className="text-3xl font-heading font-semibold text-primary mb-6">
                            {t('contactDetails')}
                        </h2>
                        <div className="space-y-3 text-gray-700">
                            <p>
                                <span className="font-semibold">{t('companyName')}:</span> {company.name}
                            </p>
                            <p>
                                <span className="font-semibold">{t('phone')}:</span> {company.phone}
                            </p>
                            <p>
                                <span className="font-semibold">{t('email')}:</span> {company.email}
                            </p>
                            <p>
                                <span className="font-semibold">{t('address')}:</span>{' '}
                                {company.address[locale as 'pl' | 'ru' | 'uk']}
                            </p>
                        </div>
                    </section>
                </div>
            </div>
        </div>
    );
}
