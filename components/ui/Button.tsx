import { ReactNode } from 'react';

interface ButtonProps {
    children: ReactNode;
    onClick?: () => void;
    variant?: 'primary' | 'secondary' | 'outline';
    type?: 'button' | 'submit' | 'reset';
    className?: string;
    disabled?: boolean;
}

export default function Button({
    children,
    onClick,
    variant = 'primary',
    type = 'button',
    className = '',
    disabled = false,
}: ButtonProps) {
    const baseStyles = 'px-6 py-3 rounded-lg font-medium transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed';

    const variants = {
        primary: 'bg-accent text-white hover:opacity-90 shadow-md hover:shadow-lg',
        secondary: 'bg-primary text-white hover:opacity-90',
        outline: 'border-2 border-accent text-accent hover:bg-accent hover:text-white',
    };

    return (
        <button
            type={type}
            onClick={onClick}
            disabled={disabled}
            className={`${baseStyles} ${variants[variant]} ${className}`}
        >
            {children}
        </button>
    );
}
