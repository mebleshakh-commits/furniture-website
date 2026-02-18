'use client';

import { useTranslations } from 'next-intl';
import { Link, usePathname } from '@/i18n/routing';
import { useState } from 'react';

const locales = [
    { code: 'pl', name: 'PL' },
    { code: 'ru', name: 'RU' },
    { code: 'uk', name: 'UK' },
];

export default function Header() {
    const t = useTranslations('nav');
    const pathname = usePathname();
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [currentLocale, setCurrentLocale] = useState('pl');

    const navigation = [
        { name: t('home'), href: '/' },
        { name: t('gallery'), href: '/gallery' },
        { name: t('about'), href: '/about' },
        { name: t('contact'), href: '/#contact' },
    ];

    return (
        <header className="bg-white shadow-sm sticky top-0 z-50">
            <nav className="container-custom py-4">
                <div className="flex items-center justify-between">
                    {/* Logo */}
                    <Link href="/" className="text-2xl font-heading font-bold text-primary">
                        Premium Meble
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center space-x-8">
                        {navigation.map((item) => (
                            <Link
                                key={item.name}
                                href={item.href}
                                className="text-text hover:text-accent transition-colors font-medium"
                            >
                                {item.name}
                            </Link>
                        ))}
                    </div>

                    {/* Language Switcher & Mobile Menu Button */}
                    <div className="flex items-center space-x-4">
                        {/* Language Switcher */}
                        <div className="flex items-center space-x-2">
                            {locales.map((locale) => (
                                <Link
                                    key={locale.code}
                                    href={pathname}
                                    locale={locale.code as any}
                                    className={`px-2 py-1 text-sm font-medium transition-colors ${currentLocale === locale.code
                                            ? 'text-accent'
                                            : 'text-text hover:text-accent'
                                        }`}
                                    onClick={() => setCurrentLocale(locale.code)}
                                >
                                    {locale.name}
                                </Link>
                            ))}
                        </div>

                        {/* Mobile Menu Button */}
                        <button
                            className="md:hidden p-2"
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                            aria-label="Toggle menu"
                        >
                            <svg
                                className="w-6 h-6"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                {mobileMenuOpen ? (
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M6 18L18 6M6 6l12 12"
                                    />
                                ) : (
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M4 6h16M4 12h16M4 18h16"
                                    />
                                )}
                            </svg>
                        </button>
                    </div>
                </div>

                {/* Mobile Menu */}
                {mobileMenuOpen && (
                    <div className="md:hidden mt-4 pb-4 space-y-3">
                        {navigation.map((item) => (
                            <Link
                                key={item.name}
                                href={item.href}
                                className="block text-text hover:text-accent transition-colors font-medium"
                                onClick={() => setMobileMenuOpen(false)}
                            >
                                {item.name}
                            </Link>
                        ))}
                    </div>
                )}
            </nav>
        </header>
    );
}
