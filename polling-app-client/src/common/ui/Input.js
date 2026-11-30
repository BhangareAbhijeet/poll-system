import React from 'react';

export default function Input(props) {
    const { className = '', ...inputProps } = props;
    const invalidClass = inputProps['aria-invalid']
        ? 'border-rose-300 focus:border-rose-500 focus:ring-rose-100'
        : '';
    return (
        <input
            {...inputProps}
            className={`block w-full rounded-xl border border-slate-200 bg-white px-3.5 py-3 text-sm text-ink shadow-sm transition placeholder:text-slate-400 focus:border-brand-500 focus:outline-none focus:ring-4 focus:ring-brand-100 ${invalidClass} ${className}`}
        />
    );
}
