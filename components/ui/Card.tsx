import Image from 'next/image';
import { ReactNode } from 'react';

interface CardProps {
    children: ReactNode;
    className?: string;
    image?: string;
    imageAlt?: string;
    onClick?: () => void;
}

export default function Card({
    children,
    className = '',
    image,
    imageAlt = '',
    onClick,
}: CardProps) {
    return (
        <div
            className={`bg-white rounded-lg shadow-md overflow-hidden transition-transform duration-200 hover:shadow-xl hover:-translate-y-1 ${onClick ? 'cursor-pointer' : ''
                } ${className}`}
            onClick={onClick}
        >
            {image && (
                <div className="relative w-full h-64">
                    <Image
                        src={image}
                        alt={imageAlt}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                </div>
            )}
            <div className="p-6">{children}</div>
        </div>
    );
}
