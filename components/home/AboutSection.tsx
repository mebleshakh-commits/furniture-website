import { useTranslations, useLocale } from 'next-intl';
import contentData from '@/data/content.json';

export default function AboutSection() {
    const locale = useLocale();
    const { home } = contentData;

    return (
        <section className="py-20 bg-white">
            <div className="container-custom">
                <div className="max-w-4xl mx-auto text-center">
                    <h2 className="text-4xl font-heading font-bold text-primary mb-6">
                        {home.about.title[locale as 'pl' | 'ru' | 'uk']}
                    </h2>
                    <p className="text-lg text-gray-700 leading-relaxed">
                        {home.about.text[locale as 'pl' | 'ru' | 'uk']}
                    </p>
                </div>
            </div>
        </section>
    );
}
