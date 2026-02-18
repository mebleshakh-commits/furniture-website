'use client';

import { useState } from 'react';
import { useTranslations, useLocale } from 'next-intl';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import Button from '@/components/ui/Button';
import contentData from '@/data/content.json';

const contactSchema = z.object({
    name: z.string().min(2, 'Name is required'),
    email: z.string().email('Invalid email'),
    phone: z.string().min(6, 'Phone is required'),
    message: z.string().min(10, 'Message must be at least 10 characters'),
});

type ContactFormData = z.infer<typeof contactSchema>;

export default function ContactSection() {
    const t = useTranslations('contact');
    const locale = useLocale();
    const { company } = contentData;
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitStatus, setSubmitStatus] = useState<'success' | 'error' | null>(null);

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm<ContactFormData>({
        resolver: zodResolver(contactSchema),
    });

    const onSubmit = async (data: ContactFormData) => {
        setIsSubmitting(true);
        setSubmitStatus(null);

        try {
            const response = await fetch('/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data),
            });

            if (response.ok) {
                setSubmitStatus('success');
                reset();
            } else {
                setSubmitStatus('error');
            }
        } catch (error) {
            setSubmitStatus('error');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <section id="contact" className="py-20 bg-background">
            <div className="container-custom">
                <div className="max-w-4xl mx-auto">
                    <h2 className="text-4xl font-heading font-bold text-primary text-center mb-12">
                        {t('title')}
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                        {/* Contact Info */}
                        <div>
                            <h3 className="text-2xl font-heading font-semibold text-primary mb-6">
                                {t('companyInfo')}
                            </h3>
                            <div className="space-y-4 text-gray-700">
                                <p className="flex items-center">
                                    <span className="font-semibold mr-2">{t('phoneLabel')}:</span>
                                    {company.phone}
                                </p>
                                <p className="flex items-center">
                                    <span className="font-semibold mr-2">{t('emailLabel')}:</span>
                                    {company.email}
                                </p>
                                <p>
                                    <span className="font-semibold block mb-1">{t('addressLabel')}:</span>
                                    {company.address[locale as 'pl' | 'ru' | 'uk']}
                                </p>
                            </div>
                        </div>

                        {/* Contact Form */}
                        <div>
                            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                                <div>
                                    <input
                                        {...register('name')}
                                        type="text"
                                        placeholder={t('namePlaceholder')}
                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
                                    />
                                    {errors.name && (
                                        <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
                                    )}
                                </div>

                                <div>
                                    <input
                                        {...register('email')}
                                        type="email"
                                        placeholder={t('emailPlaceholder')}
                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
                                    />
                                    {errors.email && (
                                        <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
                                    )}
                                </div>

                                <div>
                                    <input
                                        {...register('phone')}
                                        type="tel"
                                        placeholder={t('phonePlaceholder')}
                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
                                    />
                                    {errors.phone && (
                                        <p className="text-red-500 text-sm mt-1">{errors.phone.message}</p>
                                    )}
                                </div>

                                <div>
                                    <textarea
                                        {...register('message')}
                                        rows={4}
                                        placeholder={t('messagePlaceholder')}
                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent resize-none"
                                    />
                                    {errors.message && (
                                        <p className="text-red-500 text-sm mt-1">{errors.message.message}</p>
                                    )}
                                </div>

                                <Button type="submit" disabled={isSubmitting} className="w-full">
                                    {isSubmitting ? t('sending') : t('send')}
                                </Button>

                                {submitStatus === 'success' && (
                                    <p className="text-green-600 text-center">{t('success')}</p>
                                )}
                                {submitStatus === 'error' && (
                                    <p className="text-red-600 text-center">{t('error')}</p>
                                )}
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
