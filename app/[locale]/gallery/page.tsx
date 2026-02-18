'use client';

import { useState } from 'react';
import Image from 'next/image';
import { useTranslations, useLocale } from 'next-intl';
import galleryData from '@/data/gallery.json';
import Modal from '@/components/ui/Modal';

const categories = ['all', 'wardrobe-sliding', 'wardrobe-built-in', 'closet', 'kitchen'];

export default function GalleryPage() {
    const t = useTranslations();
    const locale = useLocale();
    const [selectedCategory, setSelectedCategory] = useState('all');
    const [lightboxOpen, setLightboxOpen] = useState(false);
    const [selectedProject, setSelectedProject] = useState<any>(null);
    const [selectedImageIndex, setSelectedImageIndex] = useState(0);

    const filteredProjects =
        selectedCategory === 'all'
            ? galleryData.projects
            : galleryData.projects.filter((p) => p.category === selectedCategory);

    const openLightbox = (project: any, imageIndex: number) => {
        setSelectedProject(project);
        setSelectedImageIndex(imageIndex);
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
        <div className="py-12">
            <div className="container-custom">
                <h1 className="text-5xl font-heading font-bold text-primary text-center mb-12">
                    {t('gallery.title')}
                </h1>

                {/* Category Filter */}
                <div className="flex flex-wrap justify-center gap-4 mb-12">
                    {categories.map((category) => (
                        <button
                            key={category}
                            onClick={() => setSelectedCategory(category)}
                            className={`px-6 py-2 rounded-full font-medium transition-all ${selectedCategory === category
                                ? 'bg-accent text-white shadow-md'
                                : 'bg-white text-text hover:bg-gray-100'
                                }`}
                        >
                            {t(`categories.${category}`)}
                        </button>
                    ))}
                </div>

                {/* Gallery Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {filteredProjects.map((project) =>
                        project.images.map((image, imageIndex) => (
                            <div
                                key={`${project.id}-${imageIndex}`}
                                className="group relative aspect-square overflow-hidden rounded-lg shadow-md cursor-pointer hover:shadow-xl transition-shadow"
                                onClick={() => openLightbox(project, imageIndex)}
                            >
                                <Image
                                    src={image}
                                    alt={project.title[locale as 'pl' | 'ru' | 'uk']}
                                    fill
                                    className="object-cover group-hover:scale-110 transition-transform duration-300"
                                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                />
                                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all flex items-end p-4">
                                    <div className="text-white opacity-0 group-hover:opacity-100 transition-opacity">
                                        <h3 className="font-heading font-semibold text-lg">
                                            {project.title[locale as 'pl' | 'ru' | 'uk']}
                                        </h3>
                                    </div>
                                </div>
                            </div>
                        ))
                    )}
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
                                        <span className="font-semibold">{t('gallery.materials')}:</span>{' '}
                                        {selectedProject.materials}
                                    </p>
                                    <p>
                                        <span className="font-semibold">{t('gallery.date')}:</span>{' '}
                                        {selectedProject.date}
                                    </p>
                                </div>
                            </div>
                        </div>
                    )}
                </Modal>
            </div>
        </div>
    );
}
