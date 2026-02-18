import { useTranslations, useLocale } from 'next-intl';
import contentData from '@/data/content.json';

export default function ProcessSection() {
    const locale = useLocale();
    const { home } = contentData;

    return (
        <section className="py-20 bg-background">
            <div className="container-custom">
                <h2 className="text-4xl font-heading font-bold text-primary text-center mb-12">
                    {home.process.title[locale as 'pl' | 'ru' | 'uk']}
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {home.process.steps.map((step, index) => (
                        <div key={index} className="text-center">
                            <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4">
                                {index + 1}
                            </div>
                            <h3 className="text-xl font-heading font-semibold text-primary mb-3">
                                {step.title[locale as 'pl' | 'ru' | 'uk']}
                            </h3>
                            <p className="text-gray-700">
                                {step.description[locale as 'pl' | 'ru' | 'uk']}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
