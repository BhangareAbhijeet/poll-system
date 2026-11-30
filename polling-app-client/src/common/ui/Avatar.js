import React from 'react';

export default function Avatar(props) {
    const { className = '', backgroundColor, children } = props;
    return (
        <span
            className={`inline-flex shrink-0 items-center justify-center rounded-xl font-bold text-white ${className}`}
            style={{ backgroundColor }}
            aria-hidden="true"
        >
            {children}
        </span>
    );
}
