import React from 'react';

export default function Textarea(props) {
    const { className = '', ...textareaProps } = props;
    const invalidClass = textareaProps['aria-invalid']
        ? 'border-rose-300 focus:border-rose-500 focus:ring-rose-100'
        : '';
    return (
        <textarea
            {...textareaProps}
            className={`block w-full resize-y rounded-xl border border-slate-200 bg-white px-3.5 py-3 text-sm text-ink shadow-sm transition placeholder:text-slate-400 focus:border-brand-500 focus:outline-none focus:ring-4 focus:ring-brand-100 ${invalidClass} ${className}`}
        />
    );
}
