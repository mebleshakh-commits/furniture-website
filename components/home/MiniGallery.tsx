'use client';

import { useState } from 'react';
import Image from 'next/image';
import { useTranslations, useLocale } from 'next-intl';
import { Link } from '@/i18n/routing';
import galleryData from '@/data/gallery.json';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Modal from '@/components/ui/Modal';

export default function MiniGallery() {
    const t = useTranslations('gallery');
    const locale = useLocale();
    const projects = galleryData.projects.slice(0, 3);

    const [lightboxOpen, setLightboxOpen] = useState(false);
    const [selectedProject, setSelectedProject] = useState<any>(null);
    const [selectedImageIndex, setSelectedImageIndex] = useState(0);

    const openLightbox = (project: any) => {
        setSelectedProject(project);
        setSelectedImageIndex(0);
        setLightboxOpen(true);
    };

    const nextImage = () => {
        if (selectedProject) {
            setSelectedImageIndex((prev) =>
                prev < selectedProject.images.length - 1 ? prev + 1 : 0
            );
        }
    };

    const prevImage = () => {
        if (selectedProject) {
            setSelectedImageIndex((prev) =>
                prev > 0 ? prev - 1 : selectedProject.images.length - 1
            );
        }
    };

    return (
        <section className="py-20 bg-white">
            <div className="container-custom">
                <div className="flex justify-between items-center mb-12">
                    <h2 className="text-4xl font-heading font-bold text-primary">
                        {t('title')}
                    </h2>
                    <Link href="/gallery">
                        <Button variant="outline">{t('viewAll')}</Button>
                    </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {projects.map((project) => (
                        <Card
                            key={project.id}
                            image={project.images[0]}
                            imageAlt={project.title[locale as 'pl' | 'ru' | 'uk']}
                            onClick={() => openLightbox(project)}
                        >
                            <h3 className="text-xl font-heading font-semibold text-primary mb-2">
                                {project.title[locale as 'pl' | 'ru' | 'uk']}
                            </h3>
                            <p className="text-gray-600 text-sm">
                                {project.description[locale as 'pl' | 'ru' | 'uk']}
                            </p>
                        </Card>
                    ))}
                </div>

                {/* Lightbox */}
                <Modal isOpen={lightboxOpen} onClose={() => setLightboxOpen(false)}>
                    {selectedProject && (
                        <div className="relative">
                            <div className="relative w-full h-[80vh]">
                                <Image
                                    src={selectedProject.images[selectedImageIndex]}
                                    alt={selectedProject.title[locale as 'pl' | 'ru' | 'uk']}
                                    fill
                                    className="object-contain"
                                    sizes="100vw"
                                />
                            </div>

                            {/* Navigation Arrows */}
                            {selectedProject.images.length > 1 && (
                                <>
                                    <button
                                        onClick={prevImage}
                                        className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/50 text-white p-3 rounded-full hover:bg-black/75 transition-all"
                                        aria-label="Previous image"
                                    >
                                        <svg
                                            className="w-6 h-6"
                                            fill="none"
                                            stroke="currentColor"
                                            viewBox="0 0 24 24"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth={2}
                                                d="M15 19l-7-7 7-7"
                                            />
                                        </svg>
                                    </button>
                                    <button
                                        onClick={nextImage}
                                        className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/50 text-white p-3 rounded-full hover:bg-black/75 transition-all"
                                        aria-label="Next image"
                                    >
                                        <svg
                                            className="w-6 h-6"
                                            fill="none"
                                            stroke="currentColor"
                                            viewBox="0 0 24 24"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth={2}
                                                d="M9 5l7 7-7 7"
                                            />
                                        </svg>
                                    </button>
                                </>
                            )}

                            {/* Project Info */}
                            <div className="bg-white p-6">
                                <h2 className="text-2xl font-heading font-bold text-primary mb-2">
                                    {selectedProject.title[locale as 'pl' | 'ru' | 'uk']}
                                </h2>
                                <p className="text-gray-700 mb-4">
                                    {selectedProject.description[locale as 'pl' | 'ru' | 'uk']}
                                </p>
                                <div className="flex gap-6 text-sm text-gray-600">
                                    <p>
                                        <span className="font-semibold">{t('materials')}:</span>{' '}
                                        {selectedProject.materials}
                                    </p>
                                    <p>
                                        <span className="font-semibold">{t('date')}:</span>{' '}
                                        {selectedProject.date}
                                    </p>
                                </div>
                            </div>
                        </div>
                    )}
                </Modal>
            </div>
        </section>
    );
}
