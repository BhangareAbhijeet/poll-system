import React from 'react';

export default function Select(props) {
    const { className = '', children, ...selectProps } = props;
    return (
        <select
            {...selectProps}
            className={`rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-ink shadow-sm focus:border-brand-500 focus:outline-none focus:ring-4 focus:ring-brand-100 ${className}`}
        >
            {children}
        </select>
    );
}
