import { useTranslations, useLocale } from 'next-intl';
import { Link } from '@/i18n/routing';
import contentData from '@/data/content.json';

export default function Footer() {
    const t = useTranslations('footer');
    const tNav = useTranslations('nav');
    const locale = useLocale();
    const { company } = contentData;

    return (
        <footer className="bg-primary text-white mt-20">
            <div className="container-custom py-12">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* Company Info */}
                    <div>
                        <h3 className="text-xl font-heading font-bold mb-4 text-accent">
                            {company.name}
                        </h3>
                        <p className="text-gray-300 text-sm">
                            {company.phone}
                        </p>
                        <p className="text-gray-300 text-sm">
                            {company.email}
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-xl font-heading font-bold mb-4 text-accent">
                            {t('menu')}
                        </h3>
                        <ul className="space-y-2">
                            <li>
                                <Link href="/" className="text-gray-300 hover:text-accent transition-colors">
                                    {tNav('home')}
                                </Link>
                            </li>
                            <li>
                                <Link href="/gallery" className="text-gray-300 hover:text-accent transition-colors">
                                    {tNav('gallery')}
                                </Link>
                            </li>
                            <li>
                                <Link href="/about" className="text-gray-300 hover:text-accent transition-colors">
                                    {tNav('about')}
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h3 className="text-xl font-heading font-bold mb-4 text-accent">
                            {t('contact')}
                        </h3>
                        <p className="text-gray-300 text-sm">
                            {company.address[locale as 'pl' | 'ru' | 'uk']}
                        </p>
                    </div>
                </div>

                <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400 text-sm">
                    © {new Date().getFullYear()} {company.name}. {t('rights')}.
                </div>
            </div>
        </footer>
    );
}
