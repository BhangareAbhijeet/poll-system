import React from 'react';

const variants = {
    primary: 'bg-brand-600 text-white shadow-sm hover:bg-brand-700 focus:ring-brand-200',
    secondary: 'bg-brand-50 text-brand-700 hover:bg-brand-100 focus:ring-brand-100',
    outline: 'border border-slate-200 bg-white text-slate-700 hover:border-brand-300 hover:text-brand-700 focus:ring-brand-100',
    subtle: 'bg-slate-50 text-slate-600 hover:bg-slate-100 focus:ring-slate-100',
    ghost: 'bg-transparent text-slate-600 hover:bg-slate-100 focus:ring-slate-100'
};

const sizes = {
    small: 'min-h-9 px-3 text-xs',
    medium: 'min-h-10 px-4 text-sm',
    large: 'min-h-11 px-5 text-sm'
};

export default function Button(props) {
    const {
        variant = 'primary',
        size = 'medium',
        as: Element = 'button',
        className = '',
        type = 'button',
        disabled = false,
        children,
        ...buttonProps
    } = props;

    return (
        <Element
            {...buttonProps}
            {...(Element === 'button' ? { type, disabled } : {})}
            className={`inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-colors focus:outline-none focus:ring-4 disabled:cursor-not-allowed disabled:opacity-60 ${variants[variant]} ${sizes[size]} ${className}`}
        >
            {children}
        </Element>
    );
}
