import React from 'react';

export function RadioGroup(props) {
    const { value, onChange, className = '', children } = props;
    return (
        <div role="radiogroup" className={className}>
            {React.Children.map(children, child => React.cloneElement(child, {
                checked: value === child.props.value,
                onChange
            }))}
        </div>
    );
}

export function Radio(props) {
    const { value, checked, onChange, children, className = '' } = props;
    return (
        <label className={`flex cursor-pointer items-center gap-3 ${className}`}>
            <input
                type="radio"
                value={value}
                checked={checked}
                onChange={onChange}
                className="h-4 w-4 shrink-0 accent-brand-600"
            />
            <span className="min-w-0 overflow-hidden text-ellipsis">{children}</span>
        </label>
    );
}
